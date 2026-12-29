export const id = 336;
export const ids = [336];
export const modules = {
  43594: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => yG,
      h: () => gu
    });
    const Xk = "0.9.4",
      Sk = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Xk
      };
    var Tk = Sk;
    const wk = "$early_access_features",
      ik = "$active_feature_flags",
      Gk = "$feature_flag_details",
      Vk = "$feature_flag_errors",
      Yk = "$feature_flag_evaluated_at",
      dk = "$feature_flag_request_id",
      uk = "$minimal_flag_called_events",
      Kk = "$enabled_feature_flags",
      Qk = "$stored_group_properties",
      Jk = "$stored_person_properties",
      Pk = "$flag_call_reported",
      xk = "$flag_call_reported_session_id",
      ck = "$feature_flag_payloads",
      Ak = "$override_feature_flags",
      yk = "$override_feature_flag_payloads",
      Uk = "visibilitychange",
      Rk = "$people_distinct_id",
      lk = "distinct_id",
      pk = "$device_id",
      nk = "$device_model",
      fk = "__alias",
      Zk = "__cmpns",
      ak = "$fbc",
      qk = "$fbc_persistence",
      bk = "$fbp",
      rk = "$fbp_persistence",
      Mk = "__timers",
      jk = "$autocapture_disabled_server_side",
      Lk = "$heatmaps_enabled_server_side",
      zk = "$exception_capture_enabled_server_side",
      hk = "$error_tracking_suppression_rules",
      Dk = "$error_tracking_capture_extension_exceptions",
      Ek = "$web_vitals_enabled_server_side",
      sk = "$dead_clicks_enabled_server_side",
      Ik = "$product_tours_enabled_server_side",
      tk = "$logs_capture_enabled_server_side",
      Wk = "$web_vitals_allowed_metrics",
      Hk = "$session_recording_remote_config",
      vk = "$session_recording_enabled_server_side",
      mk = "$replay_sample_rate",
      Ok = "$replay_override_sampling",
      gk = "$replay_override_linked_flag",
      Nk = "$replay_override_url_trigger",
      Bk = "$replay_override_event_trigger",
      Fk = "$sesid",
      ke = "$session_is_sampled",
      ee = "$session_past_minimum_duration",
      Ce = "$session_recording_url_trigger_activated_session",
      Xe = "$session_recording_event_trigger_activated_session",
      Se = "$debug_first_full_snapshot_timestamp",
      oe = "$sess_rec_flush_size",
      Te = "$groups",
      we = "$surveys",
      ie = "$surveys_loaded_at",
      Ge = "$surveys_activated",
      Ve = "$surveys_activated_session",
      Ye = "$surveys_activated_timestamps",
      de = "ph_product_tours",
      ue = "$product_tours_activated",
      Ke = "$product_tours_activated_session",
      Qe = "$conversations_widget_session_id",
      Je = "$conversations_ticket_id",
      Pe = "$conversations_widget_state",
      xe = "$conversations_user_traits",
      ce = "$user_state",
      Ae = "$client_session_props",
      ye = "$capture_rate_limit",
      Ue = "$initial_campaign_params",
      Re = "$initial_referrer_info",
      le = "$initial_person_info",
      pe = "$epp",
      ne = "$posthog_cookieless",
      fe = "$cookieless_mode",
      Ze = "$sdk_debug_extensions_init_method",
      ae = "$sdk_debug_extensions_init_time_ms",
      qe = "$sdk_debug_recording_script_not_loaded",
      be = "$sdk_debug_replay_stale_config",
      re = "$sdk_debug_replay_event_trigger_status",
      Me = "$sdk_debug_replay_linked_flag_trigger_status",
      je = "$sdk_debug_replay_matched_recording_trigger_groups",
      Le = "$sdk_debug_replay_pending_trigger_conditions",
      ze = "$sdk_debug_replay_remote_trigger_matching_config",
      he = "$sdk_debug_replay_trigger_groups_count",
      De = "$sdk_debug_replay_url_trigger_status",
      Ee = "$session_recording_start_reason",
      se = "PostHog loadExternalDependency extension not found.",
      Ie = "anonymous",
      te = "identified",
      We = "identified_only",
      He = "beforeunload",
      ve = "$pageview",
      me = "$pageleave",
      Oe = "$identify",
      ge = "$groupidentify",
      Ne = "u" > typeof window ? window : void 0,
      Be = "u" > typeof globalThis ? globalThis : Ne,
      Fe = null == Be ? void 0 : Be.navigator,
      kC = null == Be ? void 0 : Be.document,
      eC = null == Be ? void 0 : Be.location,
      CC = null == Be ? void 0 : Be.fetch,
      XC = (null == Be ? void 0 : Be.XMLHttpRequest) && "withCredentials" in new Be.XMLHttpRequest ? Be.XMLHttpRequest : void 0,
      SC = null == Be ? void 0 : Be.AbortController,
      oC = null == Be ? void 0 : Be.CompressionStream,
      TC = null == Fe ? void 0 : Fe.userAgent,
      wC = "undefined" != typeof globalThis ? globalThis : Ne;
    wC && "undefined" == typeof self && (wC.self = wC), wC && "undefined" == typeof File && (wC.File = function() {});
    const iC = null != Ne ? Ne : {};
    var GC = function(kk) {
        return kk.AnonymousId = "anonymous_id", kk.DistinctId = "distinct_id", kk.Props = "props", kk.EnablePersonProcessing = "enable_person_processing", kk.PersonMode = "person_mode", kk.FeatureFlagDetails = "feature_flag_details", kk.FeatureFlags = "feature_flags", kk.FeatureFlagPayloads = "feature_flag_payloads", kk.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", kk.BootstrapFeatureFlags = "bootstrap_feature_flags", kk.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", kk.OverrideFeatureFlags = "override_feature_flags", kk.Queue = "queue", kk.AiQueue = "ai_queue", kk.AiCaptureQueue = "ai_capture_queue", kk.LogsQueue = "logs_queue", kk.OptedOut = "opted_out", kk.SessionId = "session_id", kk.SessionStartTimestamp = "session_start_timestamp", kk.SessionLastTimestamp = "session_timestamp", kk.PersonProperties = "person_properties", kk.GroupProperties = "group_properties", kk.InstalledAppBuild = "installed_app_build", kk.InstalledAppVersion = "installed_app_version", kk.SessionReplay = "session_replay", kk.PushRegistered = "push_registered", kk.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", kk.SurveyLastSeenDate = "survey_last_seen_date", kk.SurveysInProgress = "surveys_in_progress", kk.SurveysSeen = "surveys_seen", kk.Surveys = "surveys", kk.RemoteConfig = "remote_config", kk.FlagsEndpointWasHit = "flags_endpoint_was_hit", kk.DeviceId = "device_id", kk
      }({}),
      VC = function(kk) {
        return kk.GZipJS = "gzip-js", kk.Base64 = "base64", kk
      }({});
    const YC = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      dC = ["token"];

    function uC(kk, ek) {
      return -1 !== kk.indexOf(ek)
    }
    const KC = function(kk) {
        return kk.trim()
      },
      QC = function(kk) {
        return kk.replace(/^\$/, "")
      };

    function JC(kk) {
      var ek;
      const Ck = [];
      return null !== (ek = JSON.stringify(kk, (function(kk, ek) {
        if ("bigint" == typeof ek) return ek.toString();
        if ("function" != typeof ek && "symbol" != typeof ek) {
          if (ek instanceof Error) return {
            name: ek.name,
            message: ek.message,
            stack: ek.stack
          };
          if (ek && "object" == typeof ek) {
            for (; Ck.length > 0 && Ck[Ck.length - 1] !== this;) Ck.pop();
            if (Ck.includes(ek)) return "[Circular]";
            Ck.push(ek)
          }
          return ek
        }
      }))) && void 0 !== ek ? ek : "null"
    }
    const PC = Object.prototype,
      xC = PC.hasOwnProperty,
      cC = PC.toString,
      AC = Array.isArray || function(kk) {
        return "[object Array]" === cC.call(kk)
      },
      yC = kk => "function" == typeof kk,
      UC = kk => kk === Object(kk) && !AC(kk),
      RC = kk => {
        if (UC(kk)) {
          for (const ek in kk)
            if (xC.call(kk, ek)) return !1;
          return !0
        }
        return !1
      },
      lC = kk => void 0 === kk,
      pC = kk => "[object String]" == cC.call(kk),
      nC = kk => pC(kk) && 0 === kk.trim().length,
      fC = kk => null === kk,
      ZC = kk => lC(kk) || fC(kk),
      aC = kk => "[object Number]" == cC.call(kk) && kk == kk,
      qC = kk => aC(kk) && kk > 0,
      bC = kk => "[object Boolean]" === cC.call(kk),
      rC = kk => uC(YC, kk),
      MC = kk => uC(dC, kk);

    function jC(kk) {
      return null === kk || "object" != typeof kk
    }

    function LC(kk, ek) {
      return {}.toString.call(kk) === `[object ${ek}]`
    }

    function zC(kk) {
      switch ({}.toString.call(kk)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return DC(kk, Error)
      }
    }

    function hC(kk) {
      return "u" > typeof Event && DC(kk, Event)
    }

    function DC(kk, ek) {
      try {
        return kk instanceof ek
      } catch (kk) {
        return !1
      }
    }
    const EC = [!0, "true", 1, "1", "yes"],
      sC = kk => uC(EC, kk),
      IC = [!1, "false", 0, "0", "no"];

    function tC(kk, ek, Ck, Xk, Sk, Tk, wk) {
      try {
        var ik = kk[Tk](wk),
          Gk = ik.value
      } catch (kk) {
        return void Ck(kk)
      }
      ik.done ? ek(Gk) : Promise.resolve(Gk).then(Xk, Sk)
    }

    function WC(kk) {
      return function() {
        var ek = this,
          Ck = arguments;
        return new Promise((function(Xk, Sk) {
          var Tk = kk.apply(ek, Ck);

          function wk(kk) {
            tC(Tk, Xk, Sk, wk, ik, "next", kk)
          }

          function ik(kk) {
            tC(Tk, Xk, Sk, wk, ik, "throw", kk)
          }
          wk(void 0)
        }))
      }
    }
    const HC = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      vC = new Map,
      mC = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!kk) return !1;
        const Ck = function(kk, ek) {
            let Ck = "";
            for (let Xk = 0; ek.length > Xk; Xk++) {
              const kk = ek[Xk];
              Ck += kk.length + ":" + kk
            }
            return kk.length + ":" + kk + "|" + ek.length + ":" + Ck
          }(kk, ek),
          Xk = vC.get(Ck);
        if (void 0 !== Xk) return Xk;
        const Sk = kk.toLowerCase(),
          Tk = HC.concat(ek).some((kk => -1 !== Sk.indexOf(kk.toLowerCase())));
        return 256 > vC.size || vC.clear(), vC.set(Ck, Tk), Tk
      };

    function OC(kk, ek, Ck, Xk, Sk) {
      return ek > Ck && (Xk.warn("min cannot be greater than max."), ek = Ck), aC(kk) ? kk > Ck ? (Xk.warn(" cannot be  greater than max: " + Ck + ". Using max value instead."), Ck) : ek > kk ? (Xk.warn(" cannot be less than min: " + ek + ". Using min value instead."), ek) : kk : (Xk.warn(" must be a number. using max or fallback. max: " + Ck + ", fallback: " + Sk), OC(null != Sk ? Sk : Ck, ek, Ck, Xk))
    }
    var gC = class {
      constructor(kk) {
        this._buckets = {}, this._onBucketRateLimited = kk._onBucketRateLimited, this._bucketSize = OC(kk.bucketSize, 0, 100, kk._logger), this._refillRate = OC(kk.refillRate, 0, this._bucketSize, kk._logger), this._refillInterval = OC(kk.refillInterval, 0, 864e5, kk._logger)
      }
      _applyRefill(kk, ek) {
        const Ck = Math.floor((ek - kk.lastAccess) / this._refillInterval);
        Ck > 0 && (kk.tokens = Math.min(kk.tokens + Ck * this._refillRate, this._bucketSize), kk.lastAccess = kk.lastAccess + Ck * this._refillInterval)
      }
      consumeRateLimit(kk) {
        var ek;
        const Ck = Date.now(),
          Xk = String(kk);
        let Sk = this._buckets[Xk];
        return Sk ? this._applyRefill(Sk, Ck) : (Sk = {
          tokens: this._bucketSize,
          lastAccess: Ck
        }, this._buckets[Xk] = Sk), 0 === Sk.tokens || (Sk.tokens--, 0 === Sk.tokens && (null === (ek = this._onBucketRateLimited) || void 0 === ek || ek.call(this, kk)), 0 === Sk.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const NC = "Mobile",
      BC = "Android",
      FC = "Tablet",
      kX = "Android Tablet",
      eX = "iPad",
      CX = "Apple Watch",
      XX = "Safari",
      SX = "BlackBerry",
      oX = "Samsung Internet",
      TX = "Chrome",
      wX = "Chrome iOS",
      iX = "Internet Explorer",
      GX = "Internet Explorer Mobile",
      VX = "Opera",
      YX = "Microsoft Edge",
      dX = "Firefox",
      uX = "Firefox iOS",
      KX = "Nintendo",
      QX = "PlayStation",
      JX = "Xbox",
      PX = "Android Mobile",
      xX = "Mobile Safari",
      cX = "Windows",
      AX = "Windows Phone",
      yX = "Nokia",
      UX = "Ouya",
      RX = "Generic " + NC.toLowerCase(),
      lX = "Generic " + FC.toLowerCase(),
      pX = "Konqueror",
      nX = "Oculus Browser",
      fX = "Vivaldi",
      ZX = "Yandex",
      aX = "Whale",
      qX = "DuckDuckGo",
      bX = "Pale Moon",
      rX = "Waterfox",
      MX = "Brave",
      jX = "Claude",
      LX = "Codex",
      zX = "ChatGPT",
      hX = "Google Search App",
      DX = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      EX = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      sX = new RegExp(JX, "i"),
      IX = new RegExp("PlayStation \\w+", "i"),
      tX = new RegExp("Nintendo \\w+", "i"),
      WX = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      HX = {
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
      vX = function(kk, ek, Ck, Xk) {
        ek = ek || "";
        const Sk = function(kk) {
          return (null == kk ? void 0 : kk.brave) ? MX : null
        }(Ck);
        return Sk || ((null == Xk ? void 0 : Xk.detectGoogleSearchApp) && uC(kk, "GSA/") ? hX : uC(kk, " OPR/") && uC(kk, "Mini") ? "Opera Mini" : uC(kk, " OPR/") ? VX : WX.test(kk) ? SX : uC(kk, "IEMobile") || uC(kk, "WPDesktop") ? GX : uC(kk, "OculusBrowser") ? nX : uC(kk, "SamsungBrowser") ? oX : uC(kk, "Edge") || uC(kk, "Edg/") ? YX : uC(kk, "Vivaldi/") ? fX : uC(kk, "YaBrowser/") ? ZX : uC(kk, "Whale/") ? aX : uC(kk, "DuckDuckGo/") || uC(kk, "Ddg/") ? qX : uC(kk, "Claude/") ? jX : uC(kk, "Codex/") ? LX : uC(kk, "ChatGPT/") ? zX : uC(kk, "FBIOS") ? "Facebook Mobile" : uC(kk, "UCWEB") || uC(kk, "UCBrowser") ? "UC Browser" : uC(kk, "CriOS") ? wX : uC(kk, "CrMo") || uC(kk, TX) ? TX : uC(kk, BC) && uC(kk, XX) ? PX : uC(kk, "FxiOS") ? uX : uC(kk.toLowerCase(), pX.toLowerCase()) ? pX : uC(kk, "Brave/") ? MX : ((kk, ek) => ek && uC(ek, "Apple") || function(kk) {
          return uC(kk, XX) && !uC(kk, TX) && !uC(kk, BC)
        }(kk))(kk, ek) ? uC(kk, NC) ? xX : XX : uC(kk, "PaleMoon/") ? bX : uC(kk, "Waterfox/") ? rX : uC(kk, dX) ? dX : uC(kk, "MSIE") || uC(kk, "Trident/") ? iX : uC(kk, "Gecko") ? dX : "")
      },
      mX = {
        [GX]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [YX]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [TX]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [wX]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [XX]: [DX],
        [xX]: [DX],
        [VX]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [dX]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [uX]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [pX]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [SX]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), DX],
        [PX]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [oX]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [nX]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [fX]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [ZX]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [aX]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [MX]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [jX]: [EX],
        [LX]: [EX],
        [zX]: [EX],
        [qX]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [bX]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [rX]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [hX]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [iX]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      OX = function(kk, ek, Ck, Xk) {
        const Sk = vX(kk, ek, Ck, Xk),
          Tk = mX[Sk];
        if (lC(Tk)) return null;
        for (let wk = 0; Tk.length > wk; wk++) {
          const ek = kk.match(Tk[wk]);
          if (ek) return parseFloat(ek[ek.length - 2])
        }
        return null
      },
      gX = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), kk => [JX, kk && kk[1] || ""]],
        [new RegExp(KX, "i"), [KX, ""]],
        [new RegExp(QX, "i"), [QX, ""]],
        [WX, [SX, ""]],
        [new RegExp(cX, "i"), (kk, ek) => {
          if (/Phone/.test(ek) || /WPDesktop/.test(ek)) return [AX, ""];
          if (new RegExp(NC).test(ek) && !/IEMobile\b/.test(ek)) return ["Windows Mobile", ""];
          const Ck = /Windows NT ([0-9.]+)/i.exec(ek);
          if (Ck && Ck[1]) {
            let kk = HX[Ck[1]] || "";
            return /arm/i.test(ek) && (kk = "RT"), [cX, kk]
          }
          return [cX, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, kk => kk && kk[3] ? ["iOS", [kk[3], kk[4], kk[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, kk => {
          let ek = "";
          return kk && kk.length >= 3 && (ek = lC(kk[2]) ? kk[3] : kk[2]), ["watchOS", ek]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), kk => kk && kk[2] ? [BC, [kk[2], kk[3], kk[4] || "0"].join(".")] : [BC, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, kk => {
          const ek = ["Mac OS X", ""];
          return kk && kk[1] && (ek[1] = [kk[1], kk[2], kk[3] || "0"].join(".")), ek
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      NX = function(kk) {
        for (let ek = 0; gX.length > ek; ek++) {
          const [Ck, Xk] = gX[ek], Sk = Ck.exec(kk), Tk = Sk && (yC(Xk) ? Xk(Sk, kk) : Xk);
          if (Tk) return Tk
        }
        return ["", ""]
      },
      BX = function(kk) {
        return tX.test(kk) ? KX : IX.test(kk) ? QX : sX.test(kk) ? JX : new RegExp(UX, "i").test(kk) ? UX : new RegExp("(Windows Phone|WPDesktop)", "i").test(kk) ? AX : /iPad/.test(kk) ? eX : /iPod/.test(kk) ? "iPod Touch" : /iPhone/.test(kk) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(kk) ? CX : WX.test(kk) ? SX : /(kobo)\s(ereader|touch)/i.test(kk) ? "Kobo" : new RegExp(yX, "i").test(kk) ? yX : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(kk) || /(kf[a-z]+)( bui|\)).+silk\//i.test(kk) ? "Kindle Fire" : /(Android|ZTE)/i.test(kk) ? new RegExp(NC).test(kk) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(kk) || /pixel[\daxl ]{1,6}/i.test(kk) && !/pixel c/i.test(kk) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(kk) || /lmy47v/i.test(kk) && !/QTAQZ3/i.test(kk) ? BC : kX : new RegExp("(pda|Mobile)", "i").test(kk) ? RX : new RegExp(FC, "i").test(kk) && !new RegExp("Tablet pc", "i").test(kk) ? lX : ""
      },
      FX = function(kk, ek) {
        var Ck;
        const Xk = BX(kk);
        return Xk === eX || Xk === kX || "Kobo" === Xk || "Kindle Fire" === Xk || Xk === lX ? FC : Xk === KX || Xk === JX || Xk === QX || Xk === UX ? "Console" : Xk === CX ? "Wearable" : Xk ? NC : "Android" === (null == ek ? void 0 : ek.userAgentDataPlatform) && (null !== (Ck = null == ek ? void 0 : ek.maxTouchPoints) && void 0 !== Ck ? Ck : 0) > 0 ? 600 > Math.min(null !== (Sk = null == ek ? void 0 : ek.screenWidth) && void 0 !== Sk ? Sk : 0, null !== (Tk = null == ek ? void 0 : ek.screenHeight) && void 0 !== Tk ? Tk : 0) / (null !== (wk = null == ek ? void 0 : ek.devicePixelRatio) && void 0 !== wk ? wk : 1) ? NC : FC : "Desktop";
        var Sk, Tk, wk
      },
      kS = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      eS = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", kS],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", kS],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", kS],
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
      CS = "[Truncated]",
      XS = "[Unserializable]";

    function SS(kk) {
      let ek = "";
      for (let Ck = 0; kk.length > Ck; Ck++) {
        const Xk = kk.charCodeAt(Ck);
        if (55296 > Xk || Xk > 56319) ek += 56320 > Xk || Xk > 57343 ? kk[Ck] : "\ufffd";
        else {
          const Xk = kk.charCodeAt(Ck + 1);
          56320 > Xk || Xk > 57343 ? ek += "\ufffd" : (ek += kk[Ck] + kk[Ck + 1], Ck++)
        }
      }
      return ek
    }

    function oS(kk, ek) {
      if (!ek) return kk;
      let Ck = [];
      try {
        Ck = Object.keys(ek)
      } catch (kk) {
        Ck = []
      }
      for (const Xk of Ck) {
        let Ck;
        try {
          Ck = ek[Xk]
        } catch (kk) {
          Ck = XS
        }
        Object.defineProperty(kk, Xk, {
          value: Ck,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return kk
    }
    Date, Date;
    const TS = 3e5;
    var wS = class {
      record(kk) {
        if ("too-large" === kk.kind) return;
        if ("retry-later" !== kk.kind) return void this.reset();
        if (!kk.retryAfterMs) return;
        const ek = this.isOpen(),
          Ck = Date.now(),
          Xk = Math.min(kk.retryAfterMs, TS);
        if (!ek) return this._installedAt = Ck, void(this._until = Ck + Xk);
        this._until = Math.max(this._until, Math.min(Ck + Xk, this._installedAt + TS))
      }
      remainingMs() {
        const kk = Date.now();
        if (this._installedAt - 5e3 > kk) return this.reset(), 0;
        const ek = Math.min(TS, Math.max(0, this._until - kk));
        return 0 === ek && this.reset(), ek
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
    const iS = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function GS(kk, ek) {
      return "string" == typeof(Ck = kk) && iS.test(Ck) ? kk : ek();
      var Ck
    }

    function VS(kk, ek) {
      const Ck = new Error(ek);
      try {
        Object.defineProperty(Ck, "name", {
          value: kk,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (kk) {}
      return Ck
    }

    function YS(kk) {
      return kk ? kk.split("#")[0] : kk
    }

    function dS(kk) {
      try {
        return kk()
      } catch (kk) {
        return
      }
    }

    function uS(kk, ek) {
      const Ck = setTimeout(kk, ek);
      return null != Ck && Ck.unref && (null == Ck || Ck.unref()), Ck
    }

    function KS(kk, ek, Ck) {
      return QS.apply(this, arguments)
    }

    function QS() {
      return (QS = WC((function*(kk, ek, Ck) {
        let Xk;
        try {
          return yield Promise.race([kk, new Promise(((kk, Sk) => {
            Xk = uS((() => {
              try {
                null == Ck || Ck(), kk()
              } catch (kk) {
                Sk(kk)
              }
            }), ek)
          }))])
        } finally {
          clearTimeout(Xk)
        }
      }))).apply(this, arguments)
    }

    function JS(kk) {
      return JS = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, JS(kk)
    }

    function PS(kk, ek, Ck) {
      return (ek = function(kk) {
        var ek = function(kk) {
          if ("object" != JS(kk) || !kk) return kk;
          var ek = kk[Symbol.toPrimitive];
          if (void 0 !== ek) {
            var Ck = ek.call(kk, "string");
            if ("object" != JS(Ck)) return Ck;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(kk)
        }(kk);
        return "symbol" == JS(ek) ? ek : ek + ""
      }(ek)) in kk ? Object.defineProperty(kk, ek, {
        value: Ck,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[ek] = Ck, kk
    }

    function xS(kk, ek) {
      var Ck = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var Xk = Object.getOwnPropertySymbols(kk);
        ek && (Xk = Xk.filter((function(ek) {
          return Object.getOwnPropertyDescriptor(kk, ek).enumerable
        }))), Ck.push.apply(Ck, Xk)
      }
      return Ck
    }

    function cS(kk) {
      for (var ek = 1; arguments.length > ek; ek++) {
        var Ck = null != arguments[ek] ? arguments[ek] : {};
        ek % 2 ? xS(Object(Ck), !0).forEach((function(ek) {
          PS(kk, ek, Ck[ek])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(Ck)) : xS(Object(Ck)).forEach((function(ek) {
          Object.defineProperty(kk, ek, Object.getOwnPropertyDescriptor(Ck, ek))
        }))
      }
      return kk
    }
    let AS, yS, US, RS;

    function lS(kk) {
      var ek;
      const Ck = globalThis._posthogChunkIds,
        Xk = globalThis._debugIds;
      if (!Ck && !Xk) return;
      const Sk = Ck ? Object.keys(Ck) : [],
        Tk = Xk ? Object.keys(Xk) : [];
      if (RS && pS(Ck, Sk, yS) && pS(Xk, Tk, US)) return RS;
      yS = Ck ? cS({}, Ck) : void 0, US = Xk ? cS({}, Xk) : void 0, RS = {}, null !== (ek = AS) && void 0 !== ek || (AS = {});
      const wk = (ek, Ck) => {
        for (const Sk of ek) {
          const ek = Ck[Sk];
          if (!ek) continue;
          const Tk = null == AS ? void 0 : AS[Sk];
          if (Tk) {
            RS[Tk] = ek;
            continue
          }
          const wk = kk(Sk);
          for (let kk = wk.length - 1; kk >= 0; kk--) {
            var Xk;
            const Ck = null === (Xk = wk[kk]) || void 0 === Xk ? void 0 : Xk.filename;
            if (Ck) {
              RS[Ck] = ek, AS[Sk] = Ck;
              break
            }
          }
        }
      };
      return Xk && wk(Tk, Xk), Ck && wk(Sk, Ck), RS
    }

    function pS(kk, ek, Ck) {
      return kk && Ck ? ek.length === Object.keys(Ck).length && ek.every((ek => kk[ek] === Ck[ek])) : kk === Ck
    }
    var nS = class {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = kk, this.stackParser = ek, this.modifiers = Ck
      }
      buildFromUnknown(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ck = ek && ek.mechanism || {
            handled: !0,
            type: "generic"
          },
          Xk = this.buildCoercingContext(Ck, ek, 0).apply(kk),
          Sk = this.buildParsingContext(ek),
          Tk = this.parseStacktrace(Xk, Sk);
        return {
          $exception_list: this.convertToExceptionList(Tk, Ck),
          $exception_level: "error"
        }
      }
      modifyFrames(kk) {
        var ek = this;
        return WC((function*() {
          for (const Ck of kk) Ck.stacktrace && Ck.stacktrace.frames && AC(Ck.stacktrace.frames) && (Ck.stacktrace.frames = yield ek.applyModifiers(Ck.stacktrace.frames));
          return kk
        }))()
      }
      coerceFallback(kk) {
        var ek;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (ek = kk.syntheticException) || void 0 === ek ? void 0 : ek.stack,
          synthetic: !0
        }
      }
      parseStacktrace(kk, ek) {
        var Ck;
        let Xk, Sk;
        if (null != kk.cause && (Xk = this.parseStacktrace(kk.cause, ek)), "" != kk.stack && null != kk.stack) try {
          Sk = this.applyChunkIds(this.stackParser(kk.stack, kk.synthetic ? ek.skipFirstLines : 0), ek.chunkIdMap)
        } catch (kk) {}
        return cS(cS({}, kk), {}, {
          cause: Xk,
          stack: Sk,
          errors: null === (Ck = kk.errors) || void 0 === Ck ? void 0 : Ck.map((kk => this.parseStacktrace(kk, ek)))
        })
      }
      applyChunkIds(kk, ek) {
        return kk.map((kk => (kk.filename && ek && (kk.chunk_id = ek[kk.filename]), kk)))
      }
      applyCoercers(kk, ek) {
        for (const Ck of this.coercers)
          if (Ck.match(kk)) return Ck.coerce(kk, ek);
        return this.coerceFallback(ek)
      }
      applyModifiers(kk) {
        var ek = this;
        return WC((function*() {
          let Ck = kk;
          for (const kk of ek.modifiers) Ck = yield kk(Ck);
          return Ck
        }))()
      }
      convertToExceptionList(kk, ek) {
        const Ck = [],
          Xk = (kk, Sk, Tk) => {
            var wk;
            const ik = Ck.length,
              Gk = void 0 === Sk ? cS(cS({
                type: "string" == typeof ek.type && ek.type.length > 0 ? ek.type : "generic"
              }, "boolean" == typeof ek.handled ? {
                handled: ek.handled
              } : void 0 === ek.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof ek.synthetic ? ek.synthetic : kk.synthetic,
                exception_id: ik
              }) : {
                type: "chained",
                source: Tk,
                synthetic: kk.synthetic,
                exception_id: ik,
                parent_id: Sk
              },
              Vk = {
                type: kk.type,
                value: kk.value,
                mechanism: Gk
              };
            kk.stack && (Vk.stacktrace = {
              type: "raw",
              frames: kk.stack
            }), Ck.push(Vk), kk.cause && Xk(kk.cause, ik, "cause");
            for (const ek of null !== (wk = kk.errors) && void 0 !== wk ? wk : []) Xk(ek, ik, "member")
          };
        return Xk(kk), Ck
      }
      buildParsingContext(kk) {
        var ek;
        return {
          chunkIdMap: lS(this.stackParser),
          skipFirstLines: null !== (ek = kk.skipFirstLines) && void 0 !== ek ? ek : 1
        }
      }
      getAggregateErrors(kk) {
        try {
          if (zC(kk)) {
            let Ck = Object.getPrototypeOf(kk);
            for (let Xk = 0; Ck && 100 > Xk; Xk++) {
              var ek;
              const Xk = null === (ek = Object.getOwnPropertyDescriptor(Ck, "constructor")) || void 0 === ek ? void 0 : ek.value;
              if ("function" == typeof Xk && "AggregateError" === Xk.name) {
                const ek = kk.errors;
                return AC(ek) ? ek : void 0
              }
              Ck = Object.getPrototypeOf(Ck)
            }
          }
        } catch (kk) {}
      }
      buildCoercingContext(kk, ek) {
        var Ck = this;
        let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Sk = 0,
          Tk = 0,
          wk = !1;
        const ik = new Set,
          Gk = [],
          Vk = {},
          Yk = function(kk, ek) {
            let Xk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Yk = dk(ek, Xk),
              uk = Yk.apply;
            if (Yk.apply = ek => {
                Gk.push(kk);
                try {
                  return uk(ek)
                } finally {
                  Gk.pop()
                }
              }, Xk > 4 || Xk > 0 && -1 !== Gk.indexOf(kk)) return Ck.coerceFallback(Yk);
            const Kk = "object" == typeof kk && null !== kk || "function" == typeof kk;
            if (0 === Xk && Sk >= 50 || Kk && ik.has(kk)) return;
            Kk && ik.add(kk), 0 === Xk && Sk++;
            const Qk = Ck.getAggregateErrors(kk);
            let Jk, Pk;
            wk || (wk = !!Qk);
            try {
              if (Jk = Ck.applyCoercers(kk, Yk), !Jk) throw Vk
            } catch (kk) {
              if (kk === Vk) return void(0 === Xk && Sk--);
              if (!wk) throw kk;
              Jk = Ck.coerceFallback(Yk)
            }
            if (!Qk || Sk >= 50) return Jk;
            try {
              Pk = Qk.length
            } catch (kk) {
              return Jk
            }
            if (!Number.isInteger(Pk) || 0 > Pk || Pk > 4294967295) return Jk;
            const xk = [];
            for (let wk = 0; 50 > Sk && 1e3 > Tk && Pk > wk; wk++) {
              let Xk;
              Tk++;
              try {
                Xk = Yk.next(Qk[wk])
              } catch (kk) {
                Sk++, Xk = Ck.coerceFallback(dk(ek + 1))
              }
              Xk && xk.push(Xk)
            }
            return cS(cS({}, Jk), {}, {
              errors: xk
            })
          },
          dk = function(Ck) {
            let Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return cS(cS({}, ek), {}, {
              syntheticException: 0 == Ck ? ek.syntheticException : void 0,
              mechanism: 0 == Ck ? kk : {},
              apply(kk) {
                const ek = Yk(kk, Ck, Xk + 1);
                if (!ek) throw Vk;
                return ek
              },
              next: kk => Yk(kk, Ck + 1)
            })
          },
          uk = dk(Xk);
        return cS(cS({}, uk), {}, {
          apply: kk => {
            var ek;
            return null !== (ek = Yk(kk, Xk)) && void 0 !== ek ? ek : this.coerceFallback(uk)
          }
        })
      }
    };
    const fS = /^([a-z][a-z0-9.+-]+):/i,
      ZS = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function aS(kk) {
      if (!kk || "<anonymous>" === kk) return !1;
      const ek = fS.exec(kk);
      return !ek || ZS.includes(ek[1].toLowerCase())
    }

    function qS(kk, ek, Ck, Xk, Sk) {
      const Tk = {
        platform: kk,
        filename: ek,
        function: "<anonymous>" === Ck ? "?" : Ck,
        in_app: aS(ek)
      };
      return lC(Xk) || (Tk.lineno = Xk), lC(Sk) || (Tk.colno = Sk), Tk
    }
    const bS = (kk, ek) => {
        const Ck = -1 !== kk.indexOf("safari-extension"),
          Xk = -1 !== kk.indexOf("safari-web-extension");
        return Ck || Xk ? [-1 !== kk.indexOf("@") ? kk.split("@")[0] : "?", Ck ? `safari-extension:${ek}` : `safari-web-extension:${ek}`] : [kk, ek]
      },
      rS = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      MS = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      jS = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      LS = (kk, ek) => {
        const Ck = rS.exec(kk);
        if (Ck) {
          const [, kk, Xk, Sk] = Ck;
          return qS(ek, kk, "?", +Xk, +Sk)
        }
        const Xk = MS.exec(kk);
        if (Xk) {
          if (Xk[2] && 0 === Xk[2].indexOf("eval")) {
            const kk = jS.exec(Xk[2]);
            kk && (Xk[2] = kk[1], Xk[3] = kk[2], Xk[4] = kk[3])
          }
          const [kk, Ck] = bS(Xk[1] || "?", Xk[2]);
          return qS(ek, Ck, kk, Xk[3] ? +Xk[3] : void 0, Xk[4] ? +Xk[4] : void 0)
        }
      },
      zS = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      hS = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      DS = (kk, ek) => {
        const Ck = zS.exec(kk);
        if (Ck) {
          if (Ck[3] && Ck[3].indexOf(" > eval") > -1) {
            const kk = hS.exec(Ck[3]);
            kk && (Ck[1] = Ck[1] || "eval", Ck[3] = kk[1], Ck[4] = kk[2], Ck[5] = "")
          }
          let kk = Ck[3],
            Xk = Ck[1] || "?";
          return [Xk, kk] = bS(Xk, kk), qS(ek, kk, Xk, Ck[4] ? +Ck[4] : void 0, Ck[5] ? +Ck[5] : void 0)
        }
      },
      ES = /\(error: (.*)\)/;

    function sS(kk, ek) {
      return kk.filename === ek.filename && kk.function === ek.function && kk.module === ek.module && kk.lineno === ek.lineno && kk.colno === ek.colno
    }

    function IS(kk) {
      for (let ek = 1; 10 >= ek; ek++) {
        const Ck = kk.length - 2 * ek;
        if (0 > Ck) break;
        let Xk = !0;
        for (let Sk = 0; ek > Sk; Sk++)
          if (!sS(kk[Ck + Sk], kk[Ck + ek + Sk])) {
            Xk = !1;
            break
          } if (Xk) {
          for (let Xk = 0; ek > Xk; Xk++) kk[Ck + Xk] = kk[Ck + ek + Xk];
          return kk.length = Ck + ek, {
            start: Ck,
            length: ek
          }
        }
      }
    }

    function tS(kk, ek) {
      const Ck = ek.start + ek.length,
        Xk = HS(kk, ek);
      Xk && kk.splice(Ck + Xk === kk.length ? Ck : ek.start, Xk)
    }

    function WS(kk, ek) {
      let Ck = ek.start;
      for (; Ck > 0 && sS(kk[Ck - 1], kk[Ck - 1 + ek.length]);) Ck--;
      return ek.start - Ck
    }

    function HS(kk, ek) {
      const Ck = ek.start + ek.length;
      let Xk = Ck;
      for (; kk.length > Xk && sS(kk[Xk], kk[Xk - ek.length]);) Xk++;
      return Xk - Ck
    }

    function vS(kk, ek) {
      const Ck = ek[0];
      let Xk = kk.length - (Ck ? WS(kk, Ck) : 0);
      for (const Sk of ek) Xk -= HS(kk, Sk);
      return Xk
    }

    function mS(kk, ek, Ck) {
      for (let Xk = 0; kk.length > Xk; Xk++) {
        const Sk = kk[(ek + Xk) % kk.length],
          Tk = kk[(Ck + Xk) % kk.length];
        if (Sk !== Tk) return Tk > Sk
      }
      return !1
    }
    var OS = class {
        match(kk) {
          return this.isDOMException(kk) || this.isDOMError(kk)
        }
        coerce(kk, ek) {
          const Ck = pC(kk.stack);
          return {
            type: this.getType(kk),
            value: this.getValue(kk),
            stack: Ck ? kk.stack : void 0,
            cause: kk.cause ? ek.next(kk.cause) : void 0,
            synthetic: !1
          }
        }
        getType(kk) {
          return this.isDOMError(kk) ? "DOMError" : "DOMException"
        }
        getValue(kk) {
          const ek = kk.name || (this.isDOMError(kk) ? "DOMError" : "DOMException");
          return kk.message ? `${ek}: ${kk.message}` : ek
        }
        isDOMException(kk) {
          return LC(kk, "DOMException")
        }
        isDOMError(kk) {
          return LC(kk, "DOMError")
        }
      },
      gS = class {
        match(kk) {
          return zC(kk)
        }
        coerce(kk, ek) {
          var Ck;
          const Xk = this.getStack(kk),
            Sk = void 0 === Xk ? null === (Ck = ek.syntheticException) || void 0 === Ck ? void 0 : Ck.stack : void 0,
            Tk = !!Sk;
          return {
            type: this.getType(kk),
            value: this.getMessage(kk, ek),
            stack: null != Xk ? Xk : Sk,
            cause: kk.cause ? ek.next(kk.cause) : void 0,
            synthetic: Tk
          }
        }
        getType(kk) {
          return kk.name || kk.constructor.name
        }
        getMessage(kk, ek) {
          const Ck = kk.message;
          return String(Ck.error && "string" == typeof Ck.error.message ? Ck.error.message : Ck)
        }
        getStack(kk) {
          try {
            const ek = kk.stacktrace;
            if ("string" == typeof ek && ek.length > 0) return ek;
            const Ck = kk.stack;
            return "string" == typeof Ck && Ck.length > 0 ? Ck : void 0
          } catch (kk) {
            return
          }
        }
      },
      NS = class {
        match(kk) {
          return !!LC(kk, "ErrorEvent") && (null != kk.error || this._hasUsableMessage(kk))
        }
        coerce(kk, ek) {
          var Ck;
          if (null != kk.error) return ek.apply(kk.error);
          const Xk = ek.apply(kk.message);
          return cS(cS({}, Xk), {}, {
            stack: null !== (Ck = this._buildLocationStack(kk)) && void 0 !== Ck ? Ck : Xk.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(kk) {
          return pC(kk.message) && kk.message.length > 0
        }
        _buildLocationStack(kk) {
          var ek, Ck;
          const Xk = kk,
            Sk = null !== (ek = Xk.lineno) && void 0 !== ek ? ek : 0,
            Tk = null !== (Ck = Xk.colno) && void 0 !== Ck ? Ck : 0;
          if (pC(Xk.filename) && 0 !== Xk.filename.length && 0 !== Sk) return `Error\n    at ${Xk.filename}:${Sk}:${Tk}`
        }
      };
    const BS = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var FS = class {
      match(kk) {
        return "string" == typeof kk
      }
      coerce(kk, ek) {
        var Ck;
        const [Xk, Sk] = this.getInfos(kk);
        return {
          type: null != Xk ? Xk : "Error",
          value: null != Sk ? Sk : kk,
          stack: null === (Ck = ek.syntheticException) || void 0 === Ck ? void 0 : Ck.stack,
          synthetic: !0
        }
      }
      getInfos(kk) {
        let ek = "Error",
          Ck = kk;
        const Xk = kk.match(BS);
        return Xk && (ek = Xk[1], Ck = Xk[2]), [ek, Ck]
      }
    };
    const ko = ["fatal", "error", "warning", "log", "info", "debug"];

    function eo(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Ck = Object.keys(kk);
      if (Ck.sort(), !Ck.length) return "[object has no keys]";
      for (let Xk = Ck.length; Xk > 0; Xk--) {
        const kk = Ck.slice(0, Xk).join(", ");
        if (ek >= kk.length) return Xk === Ck.length ? kk : kk.length > ek ? `${kk.slice(0,ek)}...` : kk
      }
      return ""
    }
    var Co = class {
        match(kk) {
          return "object" == typeof kk && null !== kk
        }
        coerce(kk, ek) {
          var Ck, Xk;
          const Sk = this.getErrorPropertyFromObject(kk);
          return Sk ? ek.apply(Sk) : {
            type: this.getType(kk),
            value: this.getValue(kk),
            stack: null !== (Ck = this.getStack(kk)) && void 0 !== Ck ? Ck : null === (Xk = ek.syntheticException) || void 0 === Xk ? void 0 : Xk.stack,
            level: this.isSeverityLevel(kk.level) ? kk.level : "error",
            synthetic: !0
          }
        }
        getType(kk) {
          if (hC(kk)) return kk.constructor.name;
          const ek = "name" in kk ? kk.name : void 0;
          return pC(ek) && !nC(ek) ? ek : "Error"
        }
        getValue(kk) {
          if ("name" in kk && "string" == typeof kk.name) {
            let ek = `'${kk.name}' captured as exception`;
            return "message" in kk && "string" == typeof kk.message && (ek += ` with message: '${kk.message}'`), ek
          }
          if ("message" in kk && "string" == typeof kk.message) return kk.message;
          const ek = this.getObjectClassName(kk);
          return `${ek&&"Object"!==ek?`'${ek}'`:"Object"} captured as exception with keys: ${eo(kk)}`
        }
        isSeverityLevel(kk) {
          return pC(kk) && !nC(kk) && ko.indexOf(kk) >= 0
        }
        getStack(kk) {
          try {
            return pC(kk.stacktrace) && kk.stacktrace.length > 0 ? kk.stacktrace : pC(kk.stack) && kk.stack.length > 0 ? kk.stack : void 0
          } catch (kk) {
            return
          }
        }
        getErrorPropertyFromObject(kk) {
          for (const ek in kk)
            if ({}.hasOwnProperty.call(kk, ek)) {
              const Ck = kk[ek];
              if (zC(Ck)) return Ck
            }
        }
        getObjectClassName(kk) {
          try {
            const ek = Object.getPrototypeOf(kk);
            return ek ? ek.constructor.name : void 0
          } catch (kk) {
            return
          }
        }
      },
      Xo = class {
        match(kk) {
          return hC(kk)
        }
        coerce(kk, ek) {
          var Ck;
          const Xk = kk.constructor.name;
          return {
            type: Xk,
            value: `${Xk} captured as exception with keys: ${eo(kk)}`,
            stack: null === (Ck = ek.syntheticException) || void 0 === Ck ? void 0 : Ck.stack,
            synthetic: !0
          }
        }
      },
      So = class {
        match(kk) {
          return jC(kk)
        }
        coerce(kk, ek) {
          var Ck;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(kk)}`,
            stack: null === (Ck = ek.syntheticException) || void 0 === Ck ? void 0 : Ck.stack,
            synthetic: !0
          }
        }
      },
      oo = class {
        match(kk) {
          return LC(kk, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(kk)
        }
        isCustomEventWrappingRejection(kk) {
          if (!hC(kk)) return !1;
          try {
            const ek = kk.detail;
            return null != ek && "object" == typeof ek && "reason" in ek
          } catch (kk) {
            return !1
          }
        }
        coerce(kk, ek) {
          var Ck;
          const Xk = this.getUnhandledRejectionReason(kk);
          return jC(Xk) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Xk)}`,
            stack: null === (Ck = ek.syntheticException) || void 0 === Ck ? void 0 : Ck.stack,
            synthetic: !0
          } : ek.apply(Xk)
        }
        getUnhandledRejectionReason(kk) {
          try {
            if ("reason" in kk) return kk.reason;
            if ("detail" in kk && null != kk.detail && "object" == typeof kk.detail && "reason" in kk.detail) return kk.detail.reason
          } catch (kk) {}
          return kk
        }
      };
    const To = "$message",
      wo = "$timestamp",
      io = new Set([To, wo]),
      Go = {
        enabled: !0,
        max_bytes: 32768
      };

    function Vo(kk) {
      var ek;
      return kk ? {
        enabled: null !== (ek = kk.enabled) && void 0 !== ek ? ek : Go.enabled,
        max_bytes: uo(kk.max_bytes, Go.max_bytes)
      } : cS({}, Go)
    }
    var Yo = class {
      constructor(kk) {
        this._entries = [], this._totalBytes = 0, this._config = Vo(kk)
      }
      setConfig(kk) {
        this._config = Vo(kk), this._trimToMaxBytes()
      }
      add(kk) {
        const ek = function(kk) {
          let ek;
          try {
            ek = JC(kk)
          } catch (kk) {
            return
          }
          try {
            const kk = JSON.parse(ek);
            if (!UC(kk)) return;
            const Ck = kk,
              Xk = Ck[To],
              Sk = Ck[wo];
            if (!pC(Xk) || 0 === Xk.trim().length) return;
            if (!pC(Sk) && !aC(Sk)) return;
            return {
              step: Ck,
              json: ek
            }
          } catch (kk) {
            return
          }
        }(kk);
        if (!ek) return;
        const Ck = function(kk) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(kk).length;
          const ek = encodeURIComponent(kk);
          let Ck = 0;
          for (let Xk = 0; ek.length > Xk; Xk++) "%" === ek[Xk] ? (Ck += 1, Xk += 2) : Ck += 1;
          return Ck
        }(ek.json);
        Ck > this._config.max_bytes || (this._entries.push({
          step: ek.step,
          bytes: Ck
        }), this._totalBytes += Ck, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((kk => kk.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const kk = this._entries.shift();
          kk && (this._totalBytes -= kk.bytes)
        }
      }
    };

    function uo(kk, ek) {
      if (!aC(kk) || 1 / 0 === kk || -1 / 0 === kk) return ek;
      const Ck = Math.floor(kk);
      return 0 > Ck ? ek : Ck
    }
    const Ko = kk => {
      if ("string" != typeof kk) return kk;
      try {
        return JSON.parse(kk)
      } catch (Sk) {
        return kk
      }
    };

    function Qo(kk) {
      return "string" == typeof kk || kk
    }

    function Jo(kk) {
      return "string" == typeof kk ? kk : void 0
    }
    const Po = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      xo = "NativeGzipValidationError",
      co = kk => kk.length >= 2 && 31 === kk[0] && 139 === kk[1],
      Ao = (kk, ek) => kk === VC.GZipJS || ek === VC.GZipJS || "gzip" === ek,
      yo = kk => !(!kk || "object" != typeof kk) && "NotReadableError" === ("name" in kk ? String(kk.name) : "");
    let Uo;
    const Ro = kk => {
        throw VS(xo, `Native gzip produced invalid output: ${kk}`)
      },
      po = (no = WC((function*(kk, ek) {
        18 > kk.size && Ro("too-short");
        const Ck = new Uint8Array(yield kk.slice(0, 10).arrayBuffer());
        co(Ck) && 8 === Ck[2] || Ro("invalid-header");
        const Xk = new DataView(yield kk.slice(kk.size - 8).arrayBuffer());
        Xk.getUint32(0, !0) !== (kk => {
          const ek = (() => {
            if (Uo) return Uo;
            Uo = [];
            for (let kk = 0; 256 > kk; kk++) {
              let ek = kk;
              for (let kk = 0; 8 > kk; kk++) ek = 1 & ek ? 3988292384 ^ ek >>> 1 : ek >>> 1;
              Uo[kk] = ek >>> 0
            }
            return Uo
          })();
          let Ck = 4294967295;
          for (let Xk = 0; kk.length > Xk; Xk++) Ck = ek[255 & (Ck ^ kk[Xk])] ^ Ck >>> 8;
          return (4294967295 ^ Ck) >>> 0
        })(ek) && Ro("invalid-crc");
        const Sk = ek.length >>> 0;
        Xk.getUint32(4, !0) !== Sk && Ro("invalid-size")
      })), function(kk, ek) {
        return no.apply(this, arguments)
      });
    var no;

    function fo() {
      return fo = WC((function*(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ck = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const ek = (new TextEncoder).encode(kk),
            Ck = new globalThis.CompressionStream("gzip"),
            Sk = Ck.writable.getWriter(),
            Tk = Sk.write(ek).then((() => Sk.close())).catch((Xk = WC((function*(kk) {
              try {
                yield Sk.abort(kk)
              } catch (kk) {}
              throw kk
            })), function(kk) {
              return Xk.apply(this, arguments)
            })),
            wk = new Response(Ck.readable).blob(),
            [ik] = yield Promise.all([wk, Tk]);
          return yield po(ik, ek), ik
        } catch (kk) {
          if (null == Ck ? void 0 : Ck.rethrow) throw kk;
          return ek && console.error("Failed to gzip compress data", kk), null
        }
        var Xk
      })), fo.apply(this, arguments)
    }

    function Zo(kk, ek) {
      if (null == kk) return {};
      var Ck, Xk, Sk = function(kk, ek) {
        if (null == kk) return {};
        var Ck = {};
        for (var Xk in kk)
          if ({}.hasOwnProperty.call(kk, Xk)) {
            if (ek.includes(Xk)) continue;
            Ck[Xk] = kk[Xk]
          } return Ck
      }(kk, ek);
      if (Object.getOwnPropertySymbols) {
        var Tk = Object.getOwnPropertySymbols(kk);
        for (Xk = 0; Tk.length > Xk; Xk++) ek.includes(Ck = Tk[Xk]) || {}.propertyIsEnumerable.call(kk, Ck) && (Sk[Ck] = kk[Ck])
      }
      return Sk
    }
    const ao = "[redacted]",
      qo = /^[A-Za-z0-9+/\n\r]+=*$/,
      bo = /^[A-Za-z0-9_-]+={0,2}$/,
      ro = /[-_]/,
      Mo = /^data:[^,\s]*;base64,/i,
      jo = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Lo = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      zo = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      ho = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Do = /[\s<>"]/,
      Eo = new RegExp(ho.source, "i"),
      so = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Io = new RegExp(`^${so.source}`, "i"),
      to = new RegExp(so.source, "gi"),
      Wo = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Ho = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      vo = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      mo = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Oo = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      go = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      No = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Bo = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Fo = /\d+/g,
      kT = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      eT = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function CT(kk) {
      return function(kk) {
        return zo.test(kk)
      }(kk) || Wo.test(kk) || Ho.test(kk)
    }

    function XT(kk) {
      return kk.split("&", 129).length > 128
    }

    function ST(kk, ek, Ck) {
      return CT(kk) || ek.includes(";") && function(kk) {
        return kk.split(";").some((kk => CT(kk.split("=", 1)[0])))
      }(ek) ? ao : Eo.test(ek) ? Ck ? VT(ek, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : ao : ek
    }

    function oT(kk, ek) {
      const Ck = new URLSearchParams;
      let Xk = !1,
        Sk = !1;
      for (const [Tk, wk] of new URLSearchParams(kk)) {
        const kk = YT(Tk),
          ik = YT(wk);
        Xk || (Xk = kk !== Tk || ik !== wk);
        const Gk = ST(kk, ik, ek);
        Xk || (Xk = Gk !== ik), Sk = CT(kk) || Gk !== ik, Ck.append(kk, Gk)
      }
      return {
        changed: Xk,
        lastFieldSensitive: Sk,
        serialized: Ck.toString()
      }
    }

    function TT(kk, ek) {
      if (!kk.includes("=")) return {
        value: wT(kk, ek),
        lastFieldSensitive: !1
      };
      const Ck = oT(kk, ek);
      return {
        value: Ck.changed ? Ck.serialized : kk,
        lastFieldSensitive: Ck.lastFieldSensitive
      }
    }

    function wT(kk, ek) {
      return ek ? VT(kk, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Eo.test(kk) ? ao : kk
    }

    function iT(kk, ek, Ck) {
      return "#" === kk ? !ek.fragment && (ek.fragment = !0) : "?" === kk && (ek.fragment ? "=" !== Ck && !ek.fragmentQuery && (ek.fragmentQuery = !0) : !ek.query && (ek.query = !0))
    }

    function GT(kk, ek) {
      var Ck;
      if (kk.length > 8192 && Io.test(kk)) return ao;
      const {
        address: Xk,
        suffix: Sk
      } = ek.stripPunctuation ? function(kk) {
        let ek = kk.length;
        for (; ek > 0 && ".,;:!?)]}'".includes(kk[ek - 1]);) ek--;
        return {
          address: kk.slice(0, ek),
          suffix: kk.slice(ek)
        }
      }(kk) : {
        address: kk,
        suffix: ""
      };
      let Tk;
      try {
        Tk = new URL(Xk)
      } catch (kk) {
        return ao + Sk
      }
      const wk = Tk.search.slice(1),
        ik = "" !== Tk.hash,
        Gk = function(kk) {
          const ek = kk.slice(1),
            Ck = ek.indexOf("?");
          return 0 > Ck ? {
            head: ek,
            tail: null
          } : {
            head: ek.slice(0, Ck),
            tail: ek.slice(Ck + 1)
          }
        }(Tk.hash);
      if (XT(wk) || XT(Gk.head) || XT(null !== (Ck = Gk.tail) && void 0 !== Ck ? Ck : "")) return ao + Sk;
      let Vk = !1;
      (Tk.username || Tk.password) && (Tk.username = ao, Tk.password = "", Vk = !0);
      const Yk = oT(wk, ek.allowNestedUrls);
      Yk.changed && (Tk.search = Yk.serialized, Vk = !0);
      const dk = TT(Gk.head, ek.allowNestedUrls),
        uk = null === Gk.tail ? null : (Kk = Gk.tail, dk.lastFieldSensitive ? {
          value: "" === Kk ? "" : ao,
          lastFieldSensitive: !0
        } : TT(Kk, ek.allowNestedUrls));
      var Kk;
      const Qk = null === uk ? dk.value : `${dk.value}?${uk.value}`;
      Qk !== Tk.hash.slice(1) && (Tk.hash = Qk, Vk = !0);
      const Jk = ik ? null != uk ? uk : dk : Yk;
      return (Vk ? YT(Tk.toString()) : Xk) + (Jk.lastFieldSensitive ? "" : Sk)
    }

    function VT(kk, ek) {
      return kk.replace(ho, (Ck => function(kk, ek) {
        const Ck = function(kk) {
          if (!kk.includes("://")) return [];
          const ek = [...kk.matchAll(to)].map((kk => kk.index)),
            Ck = [],
            Xk = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Sk = 0,
            Tk = !1,
            wk = "";
          for (let ik = 0; kk.length > ik && ek.length > Sk; ik++) {
            ek[Sk] === ik && (ik > 0 && "=" !== wk && Ck.push(ik), Sk++);
            const Gk = kk[ik];
            iT(Gk, Xk, wk) ? (wk = Gk, Tk = !0) : Tk && "=&".includes(Gk) && (wk = Gk)
          }
          return Ck
        }(kk);
        if (0 === Ck.length) return GT(kk, ek);
        let Xk = "",
          Sk = 0;
        for (const Tk of Ck) Xk += GT(kk.slice(Sk, Tk), cS(cS({}, ek), {}, {
          stripPunctuation: !1
        })), Sk = Tk;
        return Xk + GT(kk.slice(Sk), ek)
      }(Ck, cS(cS({}, ek), {}, {
        stripPunctuation: ek.stripPunctuation && Ck.length !== kk.length
      }))))
    }

    function YT(kk) {
      return kk.replace(Lo, ao)
    }

    function dT(kk) {
      let ek = 0,
        Ck = !1;
      for (let Xk = kk.length - 1; Xk >= 0; Xk--) {
        let Sk = kk.charCodeAt(Xk) - 48;
        if (0 > Sk || Sk > 9) return !1;
        Ck && (Sk *= 2, Sk > 9 && (Sk -= 9)), ek += Sk, Ck = !Ck
      }
      return ek % 10 == 0
    }

    function uT(kk) {
      const ek = [];
      for (let Tk = Fo.exec(kk); null !== Tk; Tk = Fo.exec(kk)) ek.push({
        digits: Tk[0],
        start: Tk.index,
        end: Tk.index + Tk[0].length
      });
      let Ck = "",
        Xk = 0,
        Sk = 0;
      for (; ek.length > Sk;) {
        let Tk = "",
          wk = -1;
        for (let kk = Sk; ek.length > kk && (Tk += ek[kk].digits, 19 >= Tk.length); kk++) Tk.length >= 13 && dT(Tk) && (wk = kk);
        0 > wk ? Sk++ : (Ck += kk.slice(Xk, ek[Sk].start) + ao, Xk = ek[wk].end, Sk = wk + 1)
      }
      return Ck + kk.slice(Xk)
    }
    const KT = {}.propertyIsEnumerable;

    function QT(kk, ek) {
      try {
        return xT(kk, ek, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (kk) {
        return []
      }
    }

    function JT(kk, ek, Ck, Xk) {
      if (0 >= Ck.remainingNodes) return {
        stringValue: CS
      };
      if (Ck.remainingNodes--, bC(kk)) return {
        boolValue: kk
      };
      if ("bigint" == typeof kk) return function(kk, ek) {
        const Ck = kk.toString(),
          Xk = BigInt("9223372036854775808");
        return kk >= Xk || -Xk > kk ? (null == ek || ek.debug(`Attribute ${Ck} is outside the int64 range; encoding it as a string`), {
          stringValue: Ck
        }) : {
          intValue: Ck
        }
      }(kk, ek);
      if ("number" == typeof kk) {
        if (!Number.isFinite(kk)) return {
          stringValue: String(kk)
        };
        if (Number.isInteger(kk)) {
          if (Number.isSafeInteger(kk)) return {
            intValue: String(kk)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(kk)
          };
          const Ck = BigInt(kk).toString();
          return kk >= 0x8000000000000000 || -0x8000000000000000 > kk ? (null == ek || ek.debug(`Attribute ${Ck} is outside the int64 range; encoding it as a string`), {
            stringValue: Ck
          }) : {
            intValue: Ck
          }
        }
        return {
          doubleValue: kk
        }
      }
      if ("string" == typeof kk) return {
        stringValue: SS(kk)
      };
      if ("function" == typeof kk) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof kk) return {
        stringValue: String(kk)
      };
      if ("object" == typeof kk && null !== kk) {
        if (Ck.ancestors.has(kk)) return {
          stringValue: "[Circular]"
        };
        if (Xk >= 20) return {
          stringValue: CS
        };
        if (kk instanceof Date) {
          const ek = kk.getTime(),
            Ck = Number.isFinite(ek) ? kk.toISOString() : String(kk);
          return {
            stringValue: "string" == typeof Ck ? SS(Ck) : String(Ck)
          }
        }
        Ck.ancestors.add(kk);
        try {
          try {
            const Sk = kk.toJSON;
            if ("function" == typeof Sk) return JT(Sk.call(kk), ek, Ck, Xk + 1)
          } catch (kk) {}
          return AC(kk) ? {
            arrayValue: {
              values: PT(kk, ek, Ck, Xk + 1)
            }
          } : {
            kvlistValue: {
              values: xT(kk, ek, Ck, Xk + 1)
            }
          }
        } finally {
          Ck.ancestors.delete(kk)
        }
      }
      return {
        stringValue: SS(String(kk))
      }
    }

    function PT(kk, ek, Ck, Xk) {
      const Sk = [],
        Tk = Math.min(kk.length, 1e3);
      let wk = 0;
      for (; Tk > wk && Ck.remainingNodes > 0; wk++) try {
        const Tk = wk in kk ? kk[wk] : void 0;
        if (ZC(Tk)) continue;
        Sk.push(JT(Tk, ek, Ck, Xk))
      } catch (kk) {
        Sk.push({
          stringValue: XS
        })
      }
      return kk.length > wk && Sk.push({
        stringValue: CS
      }), Sk
    }

    function xT(kk, ek, Ck, Xk) {
      const Sk = [];
      for (const Tk in kk)
        if (KT.call(kk, Tk)) {
          if (!Tk) {
            null == ek || ek.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Sk.length >= 1e3 || 0 >= Ck.remainingNodes) {
            null == ek || ek.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const wk = kk[Tk];
            if (fC(wk) || lC(wk)) continue;
            Sk.push({
              key: SS(Tk),
              value: JT(wk, ek, Ck, Xk)
            })
          } catch (kk) {
            Sk.push({
              key: SS(Tk),
              value: {
                stringValue: XS
              }
            })
          }
        } return Sk
    }

    function cT(kk, ek, Ck) {
      return cS(cS(cS(cS({}, oS({}, kk.resourceAttributes)), {}, {
        "service.name": kk.serviceName || "unknown_service"
      }, kk.environment && {
        "deployment.environment": kk.environment
      }), kk.serviceVersion && {
        "service.version": kk.serviceVersion
      }), {}, {
        "telemetry.sdk.name": ek,
        "telemetry.sdk.version": Ck
      })
    }
    const AT = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function yT(kk, ek) {
      const Ck = oS({}, kk),
        Xk = {};
      for (const Sk of AT)({}).hasOwnProperty.call(Ck, Sk) && (Xk[Sk] = Ck[Sk], delete Ck[Sk]);
      return [...QT(Ck, ek), ...QT(Xk, ek)]
    }
    const UT = {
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
      RT = {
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
      lT = RT.info;

    function pT(kk) {
      try {
        return SS(String(kk))
      } catch (kk) {
        return XS
      }
    }

    function nT(kk, ek, Ck, Xk) {
      const Sk = kk.level || "info",
        {
          text: Tk,
          number: wk
        } = RT[Sk] || lT,
        ik = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(kk) + "000000"
        }(aC(Xk) ? Xk : void 0),
        Gk = {};
      ek.distinctId && (Gk.posthogDistinctId = ek.distinctId), ek.sessionId && (Gk.sessionId = ek.sessionId), ek.windowId && (Gk["window.id"] = ek.windowId), ZC(ek.sessionStartTimestamp) || (Gk.sessionStartTimestamp = String(ek.sessionStartTimestamp)), ZC(ek.lastActivityTimestamp) || (Gk.lastActivityTimestamp = String(ek.lastActivityTimestamp)), ek.currentUrl && (Gk["url.full"] = ek.currentUrl), ek.screenName && (Gk["screen.name"] = ek.screenName), ek.appState && (Gk["app.state"] = ek.appState), ek.activeFeatureFlags && ek.activeFeatureFlags.length > 0 && (Gk.feature_flags = ek.activeFeatureFlags);
      const Vk = cS({}, Gk),
        Yk = kk.attributes;
      if (Yk) {
        let kk = [];
        try {
          kk = Object.keys(Yk)
        } catch (ek) {
          kk = []
        }
        for (const Ck of kk) {
          let kk;
          try {
            kk = Yk[Ck]
          } catch (ek) {
            kk = XS
          }
          Object.defineProperty(Vk, Ck, {
            value: kk,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const dk = {
        timeUnixNano: ik,
        observedTimeUnixNano: ik,
        severityNumber: wk,
        severityText: Tk,
        body: {
          stringValue: pT(kk.body)
        },
        attributes: QT(Vk, Ck)
      };
      return kk.trace_id && (dk.traceId = kk.trace_id), kk.span_id && (dk.spanId = kk.span_id), lC(kk.trace_flags) || (dk.flags = kk.trace_flags), dk
    }

    function fT(kk, ek, Ck) {
      return cT(kk, ek, Ck)
    }

    function ZT(kk, ek, Ck, Xk) {
      return {
        resourceLogs: [{
          resource: {
            attributes: yT(ek)
          },
          scopeLogs: [{
            scope: {
              name: Ck,
              version: Xk
            },
            logRecords: kk
          }]
        }]
      }
    }
    var aT = class {
      constructor(kk) {
        this._onFire = kk, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(kk) {
        this.clear(), this._firesAt = Date.now() + kk, this._timer = uS((() => {
          this._timer = void 0, this._onFire()
        }), kk)
      }
      armNoEarlierThan(kk) {
        this._timer && Date.now() + kk <= this._firesAt || this.arm(kk)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function qT() {
      return .75 + .5 * Math.random()
    }

    function bT(kk, ek, Ck, Xk) {
      const Sk = Math.min(Math.max(0, ek - 1), 6),
        Tk = kk * Math.pow(2, Sk);
      return Math.round((void 0 === Xk ? Tk : Math.min(Tk, Math.max(Xk, kk))) * Ck)
    }
    var rT = class {
      constructor(kk, ek, Ck, Xk, Sk) {
        let Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          wk = arguments.length > 6 ? arguments[6] : void 0;
        var ik;
        this._instance = kk, this._config = ek, this._logger = Ck, this._getContext = Xk, this._onReady = Sk, this._waitForStoragePersist = Tk, this._scopeName = wk, this._flushTimer = new aT((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new wS, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = ek.maxBufferSize, this._maxQueueSize = Math.max(null !== (ik = ek.maxQueueSize) && void 0 !== ik ? ik : ek.maxBufferSize, ek.maxBufferSize), this._flushIntervalMs = ek.flushIntervalMs, this._maxBatchRecordsPerPost = ek.maxBatchRecordsPerPost, this._rateCapWindowMs = ek.rateCapWindowMs, this._maxLogsPerInterval = ek.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(GC.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(kk, ek) {
        var Ck;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == kk ? void 0 : kk.body)) return;
        const Xk = this._runBeforeSend(kk);
        if (null === Xk) return;
        if (!Xk.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Sk = {
          record: nT(Xk, null !== (Ck = null == ek ? void 0 : ek.context) && void 0 !== Ck ? Ck : this._getContext(), this._logger, null == ek ? void 0 : ek.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Sk)))
      }
      _runBeforeSend(kk) {
        const ek = this._config.beforeSend;
        if (!ek) return kk;
        const Ck = AC(ek) ? ek : [ek];
        let Xk = kk;
        for (const Sk of Ck) try {
          const kk = Sk(Xk);
          if (!kk) return this._logger.info("Log was rejected in beforeSend function"), null;
          Xk = kk
        } catch (kk) {
          return this._logger.error("Error in beforeSend function for log:", kk), null
        }
        return Xk
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const kk = Date.now(),
          ek = kk - this._intervalWindowStart;
        return this._rateCapWindowMs > ek && ek >= 0 || (this._intervalWindowStart = kk, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var kk = this;
        return WC((function*() {
          if (!kk._instance.isDisabled) return kk._flushPromise || (kk._flushPromise = kk._flushInner().finally((() => {
            kk._flushPromise = null
          }))), kk._flushPromise
        }))()
      }
      _flushInner() {
        var kk = this;
        return WC((function*() {
          var ek;
          kk._flushTimer.clear();
          let Ck = null !== (ek = kk._instance.getPersistedProperty(GC.LogsQueue)) && void 0 !== ek ? ek : [];
          if (0 === Ck.length) return;
          const Xk = Ck.length;
          let Sk = 0;
          for (; Ck.length > 0 && Xk > Sk;) {
            var Tk, wk;
            const ek = kk._queueGeneration;
            kk._evictedSinceAdvance = 0;
            const Xk = Math.min(Ck.length, kk._maxBatchRecordsPerPost),
              ik = Ck.slice(0, Xk),
              Gk = ZT(ik.map((kk => kk.record)), kk._buildResourceAttributes(), null !== (Tk = kk._scopeName) && void 0 !== Tk ? Tk : kk._instance.getLibraryId(), kk._instance.getLibraryVersion()),
              Vk = yield kk._instance._sendLogsBatch(Gk);
            if (kk._queueGeneration !== ek) return;
            if ("too-large" === Vk.kind && ik.length > 1) kk._maxBatchRecordsPerPost = Math.max(1, Math.floor(ik.length / 2)), kk._logger.warn(`Logs batch of size ${ik.length} was too large for the ingestion endpoint, reducing batch size to ${kk._maxBatchRecordsPerPost}`);
            else {
              if (kk._retryAfter.record(Vk), kk._flushTimer.pending && kk._flushTimer.arm(Math.max(kk._flushIntervalMs, kk._retryAfter.remainingMs())), "retry-later" === Vk.kind) throw Vk.error;
              if ("too-large" === Vk.kind ? kk._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Vk.kind && kk._config.maxBatchRecordsPerPost > kk._maxBatchRecordsPerPost && (kk._maxBatchRecordsPerPost = Math.min(kk._config.maxBatchRecordsPerPost, kk._maxBatchRecordsPerPost + 1)), yield kk._persistQueueAdvance(ik.length), Ck = null !== (wk = kk._instance.getPersistedProperty(GC.LogsQueue)) && void 0 !== wk ? wk : [], Sk += ik.length, "fatal" === Vk.kind) throw Vk.error
            }
          }
        }))()
      }
      _persistQueueAdvance(kk) {
        var ek = this;
        return WC((function*() {
          var Ck;
          const Xk = Math.max(0, kk - ek._evictedSinceAdvance),
            Sk = null !== (Ck = ek._instance.getPersistedProperty(GC.LogsQueue)) && void 0 !== Ck ? Ck : [];
          ek._instance.setPersistedProperty(GC.LogsQueue, Sk.slice(Xk)), yield ek._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return fT(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(kk) {
        var ek;
        if (this._instance.optedOut) return;
        const Ck = null !== (ek = this._instance.getPersistedProperty(GC.LogsQueue)) && void 0 !== ek ? ek : [];
        this._maxQueueSize > Ck.length || (Ck.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Ck.push(kk), this._instance.setPersistedProperty(GC.LogsQueue, Ck), this._maxBufferSize > Ck.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(bT(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const kk = this._instance.getPersistedProperty(GC.LogsQueue);
        return !!kk && kk.length > 0
      }
      shutdown(kk) {
        var ek = this;
        return WC((function*() {
          ek._flushTimer.clear();
          const Ck = ek.flush().catch((() => {}));
          void 0 !== kk ? yield KS(Ck, kk): yield Ck
        }))()
      }
      flushWithTimeout(kk) {
        var ek = this;
        return WC((function*() {
          const Ck = ek.flush();
          yield KS(Ck, kk, (() => {
            Ck.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (kk => {
          this._consecutiveFlushFailures++, this._flushJitter = qT(), this._logger.error("PostHog logs flush failed:", kk)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const MT = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function jT(kk) {
      return String(kk) + "000000"
    }

    function LT(kk, ek, Ck, Xk) {
      let Sk = "";
      return Xk && (Sk = Object.keys(Xk).sort().map((kk => `${JSON.stringify(kk)}:${JSON.stringify(Xk[kk])}`)).join(",")), `${kk}\0${ek}\0${null!=Ck?Ck:""}\0${Sk}`
    }
    var zT = class {
      constructor(kk, ek, Ck) {
        this._instance = kk, this._config = ek, this._logger = Ck, this._series = new Map, this._flushTimer = new aT((() => this.flush().catch((kk => {
          this._logger.error("Metrics flush failed:", kk)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new wS, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ck = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: kk,
          type: "count",
          value: ek,
          unit: null == Ck ? void 0 : Ck.unit,
          attributes: null == Ck ? void 0 : Ck.attributes
        })
      }
      gauge(kk, ek, Ck) {
        this._capture({
          name: kk,
          type: "gauge",
          value: ek,
          unit: null == Ck ? void 0 : Ck.unit,
          attributes: null == Ck ? void 0 : Ck.attributes
        })
      }
      histogram(kk, ek, Ck) {
        this._capture({
          name: kk,
          type: "histogram",
          value: ek,
          unit: null == Ck ? void 0 : Ck.unit,
          attributes: null == Ck ? void 0 : Ck.attributes
        })
      }
      flush() {
        var kk = this;
        const ek = this._flushPromise,
          Ck = function() {
            var Ck = WC((function*() {
              ek && (yield ek.catch((() => {}))), yield kk._doFlush()
            }));
            return function() {
              return Ck.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Ck && (this._flushPromise = null)
          }));
        return this._flushPromise = Ck, Ck
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const kk = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(kk)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(kk) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const ek = this._runBeforeSend(kk);
        if (null === ek) return;
        if (!ek.name || "string" != typeof ek.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof ek.value || !Number.isFinite(ek.value)) return void this._logger.warn(`Dropping metric '${ek.name}': value must be a finite number`);
        if ("count" === ek.type && 0 > ek.value) return void this._logger.warn(`Dropping count '${ek.name}': counters are monotonic, value must be >= 0`);
        let Ck, Xk;
        try {
          Ck = ek.attributes ? cS({}, ek.attributes) : void 0, Xk = LT(ek.type, ek.name, ek.unit, Ck)
        } catch (kk) {
          return void this._logger.warn(`Dropping metric '${ek.name}': attributes could not be serialized`, kk)
        }
        let Sk = this._series.get(Xk);
        if (!Sk) {
          if (!this._admitNewSeries()) return;
          Sk = {
            name: ek.name,
            type: ek.type,
            unit: ek.unit,
            attributes: Ck,
            windowStartMs: Date.now()
          }, this._series.set(Xk, Sk)
        }
        const Tk = this._typeByName.get(ek.name);
        void 0 === Tk ? this._typeByName.set(ek.name, ek.type) : Tk === ek.type || this._typeCollisionWarned.has(ek.name) || (this._typeCollisionWarned.add(ek.name), this._logger.warn(`Metric name '${ek.name}' is already used as a ${Tk}; recording it as a ${ek.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Sk, ek.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(kk, ek) {
        switch (kk.type) {
          case "count":
            var Ck;
            kk.total = (null !== (Ck = kk.total) && void 0 !== Ck ? Ck : 0) + ek;
            break;
          case "gauge":
            kk.last = ek;
            break;
          case "histogram": {
            kk.hist || (kk.hist = {
              count: 0,
              sum: 0,
              min: ek,
              max: ek,
              bucketCounts: new Array(MT.length + 1).fill(0)
            });
            const Ck = kk.hist;
            Ck.count += 1, Ck.sum += ek, Ck.min = Math.min(Ck.min, ek), Ck.max = Math.max(Ck.max, ek), Ck.bucketCounts[function(kk, ek) {
              for (let Ck = 0; ek.length > Ck; Ck++)
                if (ek[Ck] >= kk) return Ck;
              return ek.length
            }(ek, MT)] += 1;
            break
          }
        }
      }
      _runBeforeSend(kk) {
        const ek = this._config.beforeSend;
        if (!ek) return kk;
        const Ck = AC(ek) ? ek : [ek];
        let Xk = kk;
        for (const Sk of Ck) try {
          const kk = Sk(Xk);
          if (!kk) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Xk = kk
        } catch (kk) {
          return this._logger.error("Error in beforeSend function for metric:", kk), null
        }
        return Xk
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(bT(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var kk = this;
        return WC((function*() {
          if (kk._flushTimer.clear(), 0 === kk._series.size) return;
          const ek = kk._series;
          kk._series = new Map, kk._seriesCapWarned = !1, kk._typeByName = new Map, kk._typeCollisionWarned = new Set;
          const Ck = kk._generation,
            Xk = yield kk._instance._sendMetricsBatch(kk._buildPayload(ek));
          if (Ck === kk._generation) switch (kk._retryAfter.record(Xk), "retry-later" === Xk.kind ? (kk._consecutiveFlushFailures++, kk._flushJitter = qT()) : (kk._consecutiveFlushFailures = 0, kk._flushJitter = 1), kk._flushTimer.pending && kk._flushTimer.arm(kk._nextFlushDelay()), Xk.kind) {
            case "ok":
              return;
            case "retry-later":
              return kk._mergeWindowBack(ek), void kk._flushTimer.armNoEarlierThan(kk._nextFlushDelay());
            case "too-large":
              return void kk._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void kk._logger.error("Failed to send metrics batch:", Xk.error)
          }
        }))()
      }
      _buildPayload(kk) {
        return ek = this._buildMetrics(kk), Ck = function(kk, ek, Ck) {
          return cT(kk, ek, Ck)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Xk = this._instance.getLibraryId(), Sk = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: yT(Ck)
            },
            scopeMetrics: [{
              scope: {
                name: Xk,
                version: Sk
              },
              metrics: ek
            }]
          }]
        };
        var ek, Ck, Xk, Sk
      }
      _buildMetrics(kk) {
        const ek = jT(Date.now()),
          Ck = new Map;
        for (const wk of kk.values()) {
          var Xk;
          const kk = LT(wk.type, wk.name, wk.unit, void 0);
          let ik = Ck.get(kk);
          ik || (ik = cS({
            name: wk.name
          }, wk.unit && {
            unit: wk.unit
          }), "count" === wk.type ? ik.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === wk.type ? ik.gauge = {
            dataPoints: []
          } : ik.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Ck.set(kk, ik));
          const Gk = QT(null !== (Xk = wk.attributes) && void 0 !== Xk ? Xk : {}, this._logger),
            Vk = jT(wk.windowStartMs);
          if ("count" === wk.type) {
            var Sk;
            const kk = {
              attributes: Gk,
              startTimeUnixNano: Vk,
              timeUnixNano: ek,
              asDouble: null !== (Sk = wk.total) && void 0 !== Sk ? Sk : 0
            };
            ik.sum.dataPoints.push(kk)
          } else if ("gauge" === wk.type) {
            var Tk;
            const kk = {
              attributes: Gk,
              timeUnixNano: ek,
              asDouble: null !== (Tk = wk.last) && void 0 !== Tk ? Tk : 0
            };
            ik.gauge.dataPoints.push(kk)
          } else wk.hist && ik.histogram.dataPoints.push({
            attributes: Gk,
            startTimeUnixNano: Vk,
            timeUnixNano: ek,
            count: wk.hist.count,
            sum: wk.hist.sum,
            min: wk.hist.min,
            max: wk.hist.max,
            bucketCounts: wk.hist.bucketCounts,
            explicitBounds: MT
          })
        }
        return Array.from(Ck.values())
      }
      _mergeWindowBack(kk) {
        for (const [Xk, Sk] of kk) {
          const kk = this._series.get(Xk);
          if (kk) switch (kk.windowStartMs = Math.min(kk.windowStartMs, Sk.windowStartMs), kk.type) {
            case "count":
              var ek, Ck;
              kk.total = (null !== (ek = kk.total) && void 0 !== ek ? ek : 0) + (null !== (Ck = Sk.total) && void 0 !== Ck ? Ck : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Sk.hist)
                if (kk.hist) {
                  kk.hist.count += Sk.hist.count, kk.hist.sum += Sk.hist.sum, kk.hist.min = Math.min(kk.hist.min, Sk.hist.min), kk.hist.max = Math.max(kk.hist.max, Sk.hist.max);
                  for (let ek = 0; kk.hist.bucketCounts.length > ek; ek++) kk.hist.bucketCounts[ek] += Sk.hist.bucketCounts[ek]
                } else kk.hist = Sk.hist
          } else this._admitNewSeries() && this._series.set(Xk, Sk)
        }
      }
    };
    const hT = function(kk) {
        let {
          debugEnabled: ek
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ck = {
          _log(Ck) {
            let Xk;
            try {
              Xk = typeof window > "u" ? void 0 : window
            } catch (kk) {
              return
            }
            for (var Tk = arguments.length, wk = new Array(Tk > 1 ? Tk - 1 : 0), ik = 1; ik < Tk; ik++) wk[ik - 1] = arguments[ik];
            Xk && (Sk.DEBUG || Xk.POSTHOG_DEBUG || ek) && !lC(Xk.console) && Xk.console && ("__rrweb_original__" in Xk.console[Ck] ? Xk.console[Ck].__rrweb_original__ : Xk.console[Ck])(kk, ...wk)
          },
          debug() {
            for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
            Ck._log("debug", ...ek)
          },
          info() {
            for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
            Ck._log("log", ...ek)
          },
          warn() {
            for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
            Ck._log("warn", ...ek)
          },
          error() {
            for (var kk = arguments.length, ek = new Array(kk), Xk = 0; Xk < kk; Xk++) ek[Xk] = arguments[Xk];
            Ck._log("error", ...ek)
          },
          critical() {
            for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
            console.error(kk, ...Ck)
          },
          uninitializedWarning(kk) {
            Ck.error(`You must initialize PostHog before calling ${kk}`)
          },
          createLogger: (ek, Ck) => hT(`${kk} ${ek}`, Ck)
        };
        return Ck
      },
      DT = hT("[PostHog.js]"),
      ET = DT.createLogger;

    function sT(kk, ek) {
      AC(kk) && kk.forEach(ek)
    }

    function IT(kk, ek) {
      if (!ZC(kk))
        if (AC(kk)) kk.forEach(ek);
        else if ((kk => kk instanceof FormData)(kk)) kk.forEach(((kk, Ck) => ek(kk, Ck)));
      else
        for (const Ck in kk) xC.call(kk, Ck) && ek(kk[Ck], Ck)
    }
    const tT = function(kk) {
      for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
      for (const Sk of Ck)
        for (const ek in Sk) void 0 !== Sk[ek] && (kk[ek] = Sk[ek]);
      return kk
    };

    function WT(kk) {
      const ek = Object.keys(kk);
      let Ck = ek.length;
      const Xk = new Array(Ck);
      for (; Ck--;) Xk[Ck] = [ek[Ck], kk[ek[Ck]]];
      return Xk
    }
    const HT = function(kk) {
        return function() {
          try {
            for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
            return kk.apply(this, Ck)
          } catch (kk) {
            DT.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), DT.critical(kk)
          }
        }
      },
      vT = function(kk) {
        const ek = {};
        return IT(kk, (function(kk, Ck) {
          (pC(kk) && kk.length > 0 || aC(kk)) && (ek[Ck] = kk)
        })), ek
      };

    function mT(kk) {
      const ek = cS({}, kk);
      for (const Ck of ["name", "message", "stack", "cause", "errors"]) try {
        Ck in kk && (ek[Ck] = kk[Ck])
      } catch (kk) {}
      return ek
    }
    const OT = ["herokuapp.com", "vercel.app", "netlify.app"];

    function gT(kk) {
      const ek = null == kk ? void 0 : kk.hostname;
      if (!pC(ek)) return !1;
      const Ck = ek.split(".").slice(-2).join(".");
      for (const Xk of OT)
        if (Ck === Xk) return !1;
      return !0
    }

    function NT(kk, ek, Ck, Xk) {
      const {
        capture: Sk = !1,
        passive: Tk = !0
      } = null != Xk ? Xk : {};
      null == kk || kk.addEventListener(ek, Ck, {
        capture: Sk,
        passive: Tk
      })
    }

    function BT(kk) {
      return "ph_toolbar_internal" === kk.name
    }
    const FT = kk => {
      if (kC) {
        try {
          const ek = kk + "=",
            Ck = kC.cookie.split(";").filter((kk => kk.length));
          for (let kk = 0; Ck.length > kk; kk++) {
            let Xk = Ck[kk];
            for (;
              " " == Xk.charAt(0);) Xk = Xk.substring(1, Xk.length);
            if (0 === Xk.indexOf(ek)) return decodeURIComponent(Xk.substring(ek.length, Xk.length))
          }
        } catch (kk) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(kk) {
      return 0 > kk ? Math.ceil(kk) : Math.floor(kk)
    }), Number.isInteger || (Number.isInteger = function(kk) {
      return aC(kk) && isFinite(kk) && Math.floor(kk) === kk
    });
    var kw = class kk {
        constructor(kk) {
          if (this.bytes = kk, 16 !== kk.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(ek, Ck, Xk, Sk) {
          if (!Number.isInteger(ek) || !Number.isInteger(Ck) || !Number.isInteger(Xk) || !Number.isInteger(Sk) || 0 > ek || 0 > Ck || 0 > Xk || 0 > Sk || ek > 0xffffffffffff || Ck > 4095 || Xk > 1073741823 || Sk > 4294967295) throw new RangeError("invalid field value");
          const Tk = new Uint8Array(16);
          return Tk[0] = ek / Math.pow(2, 40), Tk[1] = ek / Math.pow(2, 32), Tk[2] = ek / Math.pow(2, 24), Tk[3] = ek / Math.pow(2, 16), Tk[4] = ek / 256, Tk[5] = ek, Tk[6] = 112 | Ck >>> 8, Tk[7] = Ck, Tk[8] = 128 | Xk >>> 24, Tk[9] = Xk >>> 16, Tk[10] = Xk >>> 8, Tk[11] = Xk, Tk[12] = Sk >>> 24, Tk[13] = Sk >>> 16, Tk[14] = Sk >>> 8, Tk[15] = Sk, new kk(Tk)
        }
        toString() {
          let kk = "";
          for (let ek = 0; this.bytes.length > ek; ek++) kk = kk + (this.bytes[ek] >>> 4).toString(16) + (15 & this.bytes[ek]).toString(16), 3 !== ek && 5 !== ek && 7 !== ek && 9 !== ek || (kk += "-");
          if (36 !== kk.length) throw new Error("Invalid UUIDv7 was generated");
          return kk
        }
        clone() {
          return new kk(this.bytes.slice(0))
        }
        equals(kk) {
          return 0 === this.compareTo(kk)
        }
        compareTo(kk) {
          for (let ek = 0; 16 > ek; ek++) {
            const Ck = this.bytes[ek] - kk.bytes[ek];
            if (0 !== Ck) return Math.sign(Ck)
          }
          return 0
        }
      },
      ew = class {
        generate() {
          const kk = this.generateOrAbort();
          if (!lC(kk)) return kk;
          {
            this._timestamp = 0;
            const kk = this.generateOrAbort();
            if (lC(kk)) throw new Error("Could not generate UUID after timestamp reset");
            return kk
          }
        }
        generateOrAbort() {
          const kk = (() => {
            const kk = Date.now();
            return aC(kk) && isFinite(kk) ? Math.min(Math.max(Math.floor(kk), 0), 0xffffffffffff) : 0
          })();
          if (kk > this._timestamp) this._timestamp = kk, this._resetCounter();
          else {
            if (this._timestamp >= kk + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return kw.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new Xw
        }
      };
    let Cw = kk => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let ek = 0; kk.length > ek; ek++) kk[ek] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return kk
    };
    Ne && !lC(Ne.crypto) && crypto.getRandomValues && (Cw = kk => crypto.getRandomValues(kk));
    var Xw = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (Cw(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Sw;
    const ow = () => Tw().toString(),
      Tw = () => (Sw || (Sw = new ew)).generate();
    let ww = "";
    const iw = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Gw = null;
    const Vw = {
      _is_supported() {
        if (!fC(Gw)) return Gw;
        if (Gw = !1, kC) try {
          const kk = `__ph_cookie_support_${ow()}`;
          Vw._set(kk, "xyz"), Gw = '"xyz"' === FT(kk), Vw._remove(kk)
        } catch (Xk) {
          Gw = !1
        }
        return Gw
      },
      _error(kk) {
        DT.error("cookieStore error: " + kk)
      },
      _get: FT,
      _parse(kk) {
        let ek;
        try {
          ek = JSON.parse(Vw._get(kk)) || {}
        } catch (kk) {}
        return ek
      },
      _set(kk, ek, Ck, Xk, Sk) {
        if (!kC) return !1;
        try {
          let Tk = "",
            wk = "";
          const ik = function(kk, ek) {
            if (ek) {
              let ek = function(kk) {
                let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kC;
                if (ww) return ww;
                if (!ek) return "";
                if (["localhost", "127.0.0.1"].includes(kk)) return "";
                const Ck = kk.split(".");
                let Xk = Math.min(Ck.length, 8);
                const Sk = "dmn_chk_" + ow();
                for (; !ww && Xk--;) {
                  const kk = Ck.slice(Xk).join("."),
                    Tk = Sk + "=1;domain=." + kk + ";path=/";
                  ek.cookie = Tk + ";max-age=3", ek.cookie.includes(Sk) && (ek.cookie = Tk + ";max-age=0", ww = kk)
                }
                return ww
              }(kk);
              if (!ek) {
                const Ck = (kk => {
                  const ek = kk.match(iw);
                  return ek ? ek[0] : ""
                })(kk);
                Ck !== ek && DT.info("Warning: cookie subdomain discovery mismatch", Ck, ek), ek = Ck
              }
              return ek ? "; domain=." + ek : ""
            }
            return ""
          }(kC.location.hostname, Xk);
          if (Ck) {
            const kk = new Date;
            kk.setTime(kk.getTime() + 864e5 * Ck), Tk = "; expires=" + kk.toUTCString()
          }
          Sk && (wk = "; secure");
          const Gk = kk + "=" + encodeURIComponent(JSON.stringify(ek)) + Tk + "; SameSite=Lax; path=/" + ik + wk;
          return Gk.length > 3686.4 && DT.warn("cookieStore warning: large cookie, len=" + Gk.length), kC.cookie = Gk, !0
        } catch (kk) {
          return !1
        }
      },
      _remove(kk, ek) {
        if ((null == kC ? void 0 : kC.cookie) && (!ek || !fC(FT(kk)))) try {
          Vw._set(kk, "", -1, ek)
        } catch (kk) {
          return
        }
      }
    };
    let Yw = null;
    const dw = {
        _is_supported() {
          if (!fC(Yw)) return Yw;
          let kk = !0;
          if (lC(Ne)) kk = !1;
          else try {
            const ek = "__mplssupport__";
            dw._set(ek, "xyz"), '"xyz"' !== dw._get(ek) && (kk = !1), dw._remove(ek)
          } catch (Sk) {
            kk = !1
          }
          return kk || DT.error("localStorage unsupported; falling back to cookie store"), Yw = kk, kk
        },
        _error(kk) {
          DT.error("localStorage error: " + kk)
        },
        _get(kk) {
          try {
            return null == Ne ? void 0 : Ne.localStorage.getItem(kk)
          } catch (kk) {
            dw._error(kk)
          }
          return null
        },
        _parse(kk) {
          try {
            return JSON.parse(dw._get(kk)) || {}
          } catch (kk) {}
          return null
        },
        _set(kk, ek) {
          try {
            return null == Ne || Ne.localStorage.setItem(kk, JSON.stringify(ek)), !0
          } catch (kk) {
            dw._error(kk)
          }
          return !1
        },
        _remove(kk) {
          try {
            null == Ne || Ne.localStorage.removeItem(kk)
          } catch (kk) {
            dw._error(kk)
          }
        }
      },
      uw = [Jk, ik, Kk, Gk, ck, dk, Yk, Vk, Pk],
      Kw = [pk, lk, Fk, ke, pe, le, qk, ce],
      Qw = kk => kk + "_cpm",
      Jw = ["__proto__", "constructor", "prototype"],
      Pw = kk => {
        if (!UC(kk)) return {};
        const ek = {};
        return Object.keys(kk).forEach((Ck => {
          -1 === Jw.indexOf(Ck) && (ek[Ck] = kk[Ck])
        })), ek
      },
      xw = function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Ck = {};
        return [...Kw, ...ek].forEach((ek => {
          const Xk = kk[ek];
          lC(Xk) || fC(Xk) || "" === Xk || (Ck[ek] = Xk)
        })), Ck
      },
      Aw = kk => {
        let ek = 5381,
          Ck = 2166136261;
        for (let Xk = 0; kk.length > Xk; Xk++) {
          const Sk = kk.charCodeAt(Xk);
          ek = 33 * ek ^ Sk, Ck = Math.imul(Ck ^ Sk, 16777619)
        }
        return kk.length.toString(36) + "." + (ek >>> 0).toString(36) + "." + (Ck >>> 0).toString(36)
      },
      yw = (kk, ek) => ({
        p: ek,
        f: Aw(JSON.stringify(kk))
      }),
      Uw = (kk, ek) => {
        if (!ek) return {
          properties: [],
          isValid: !1
        };
        try {
          const Ck = Vw._parse(Qw(kk)),
            Xk = (null == Ck ? void 0 : Ck.f) === Aw(ek) && AC(Ck.p);
          return {
            properties: Xk ? Ck.p : [],
            isValid: Xk
          }
        } catch (kk) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      Rw = (kk, ek) => ek + "|" + (Vw._get(Qw(kk)) || ""),
      lw = {},
      pw = {
        _is_supported: () => !0,
        _error(kk) {
          DT.error("memoryStorage error: " + kk)
        },
        _get: kk => kk in lw ? lw[kk] : null,
        _parse: kk => kk in lw ? lw[kk] : null,
        _set: (kk, ek) => (lw[kk] = ek, !0),
        _remove(kk) {
          delete lw[kk]
        }
      };
    let nw = null;
    const fw = {
      _is_supported() {
        if (!fC(nw)) return nw;
        if (nw = !0, lC(Ne)) nw = !1;
        else try {
          const kk = "__support__";
          fw._set(kk, "xyz"), '"xyz"' !== fw._get(kk) && (nw = !1), fw._remove(kk)
        } catch (Xk) {
          nw = !1
        }
        return nw
      },
      _error(kk) {
        DT.error("sessionStorage error: ", kk)
      },
      _get(kk) {
        try {
          return null == Ne ? void 0 : Ne.sessionStorage.getItem(kk)
        } catch (kk) {
          fw._error(kk)
        }
        return null
      },
      _parse(kk) {
        try {
          return JSON.parse(fw._get(kk)) || null
        } catch (kk) {}
        return null
      },
      _set(kk, ek) {
        try {
          return null == Ne || Ne.sessionStorage.setItem(kk, JSON.stringify(ek)), !0
        } catch (kk) {
          fw._error(kk)
        }
        return !1
      },
      _remove(kk) {
        try {
          null == Ne || Ne.sessionStorage.removeItem(kk)
        } catch (kk) {
          fw._error(kk)
        }
      }
    };
    var Zw = class {
      constructor(kk) {
        this._instance = kk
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
      optInOut(kk) {
        this.sCk._set(this._storageKey, kk ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.sCk._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: kk,
          opt_out_capturing_cookie_prefix: ek,
          consent_persistence_name: Ck
        } = this._instance.config;
        return Ck || (ek ? ek + kk : "__ph_opt_in_out_" + kk)
      }
      get _storedConsent() {
        const kk = this.sCk._get(this._storageKey);
        return sC(kk) ? 1 : uC(IC, kk) ? 0 : -1
      }
      get sCk() {
        const kk = this._config.opt_out_capturing_persistence_type,
          ek = "localStorage" === kk ? dw : Vw,
          Ck = ek._is_supported() ? ek : pw;
        if (!this._persistentStore || this._persistentStore !== Ck) {
          this._persistentStore = Ck;
          const ek = "localStorage" === kk ? Vw : dw;
          ek._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(sC(ek._get(this._storageKey))), ek._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Fe ? void 0 : Fe.doNotTrack, null == Fe ? void 0 : Fe.msDoNotTrack, iC.doNotTrack, null == Fe ? void 0 : Fe.globalPrivacyControl].some((kk => sC(kk)))
      }
    };

    function aw(kk, ek) {
      var Ck;
      const Xk = null == kk || null === (Ck = kk.config) || void 0 === Ck ? void 0 : Ck.get_current_url;
      if (!yC(Xk)) return ek;
      try {
        const kk = Xk(ek);
        return pC(kk) && kk ? kk : ek
      } catch (kk) {
        return DT.error("Error in get_current_url, falling back to window.location.href", kk), ek
      }
    }

    function qw(kk) {
      var ek;
      return kk instanceof Element && ("__POSTHOG_TOOLBAR__" === kk.id || !!(null === (ek = kk.closest) || void 0 === ek ? void 0 : ek.call(kk, ".toolbar-global-fade-container")))
    }

    function bw(kk) {
      return !!kk && 1 === kk.nodeType
    }

    function rw(kk, ek) {
      return !!kk && !!kk.tagName && kk.tagName.toLowerCase() === ek.toLowerCase()
    }

    function Mw(kk) {
      return !!kk && 3 === kk.nodeType
    }

    function jw(kk) {
      return !!kk && 11 === kk.nodeType && bw(kk.host)
    }

    function Lw(kk) {
      return kk ? KC(kk).split(/\s+/) : []
    }

    function zw(kk, ek) {
      const Ck = function(kk) {
        var ek;
        const Ck = null == Ne || null === (ek = Ne.location) || void 0 === ek ? void 0 : ek.href;
        return lC(Ck) ? void 0 : aw(kk, Ck)
      }(ek);
      return !!(Ck && kk && kk.some((kk => Ck.match(kk))))
    }

    function hw(kk) {
      let ek = "";
      switch (typeof kk.className) {
        case "string":
          ek = kk.className;
          break;
        case "object":
          ek = (kk.className && "baseVal" in kk.className ? kk.className.baseVal : null) || kk.getAttribute("class") || "";
          break;
        default:
          ek = ""
      }
      return Lw(ek)
    }

    function Dw(kk) {
      return ZC(kk) ? null : KC(kk).split(/(\s+)/).filter((kk => Ji(kk))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Ew(kk) {
      let ek = "";
      return wi(kk) && !ii(kk) && kk.childNodes && kk.childNodes.length && IT(kk.childNodes, (function(kk) {
        var Ck;
        Mw(kk) && kk.textContent && (ek += null !== (Ck = Dw(kk.textContent)) && void 0 !== Ck ? Ck : "")
      })), KC(ek)
    }

    function sw(kk) {
      var ek;
      return lC(kk.target) ? kk.srcElement || null : (null === (ek = kk.target) || void 0 === ek ? void 0 : ek.shadowRoot) ? kk.composedPath()[0] || null : kk.target || null
    }
    const Iw = ["a", "button", "form", "input", "select", "textarea", "label"];

    function tw(kk, ek) {
      const Ck = kk.matches || kk.matchesSelector || kk.msMatchesSelector || kk.mozMatchesSelector || kk.webkitMatchesSelector || kk.oMatchesSelector;
      try {
        return !!Ck && Ck.call(kk, ek)
      } catch (kk) {
        return !1
      }
    }

    function Ww(kk, ek) {
      if (lC(ek)) return !0;
      for (const Ck of kk)
        if (ek.some((kk => tw(Ck, kk)))) return !0;
      return !1
    }

    function Hw(kk) {
      const ek = kk.parentNode;
      return !(!ek || !bw(ek)) && ek
    }
    const vw = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      mw = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Ow = [...mw, "+", "-", "\u2212", "\u2013"],
      gw = Ow.length + 10,
      Nw = ["button", "a", "input", "select", "textarea", "label"],
      Bw = ["button", "link", "tab", "menuitem", "option"],
      Fw = (kk, ek) => /[a-z0-9]/i.test(ek) ? uC(Ow, ek) ? new RegExp(`\\b${ek}\\b`).test(kk) : kk.includes(ek) : kk === ek,
      ki = kk => uC(Nw, kk.tagName.toLowerCase()) || uC(Bw, (kk.getAttribute("role") || "").toLowerCase());

    function ei(kk) {
      let ek = "",
        Ck = "";
      const Xk = kk => {
        bw(kk) && wi(kk) && !ii(kk) && (ek += ` ${Ew(kk)}`, Ck = Ck || kk.getAttribute("aria-label") || "", IT(kk.childNodes, Xk))
      };
      Xk(kk), ek = KC(ek.replace(/\s+/g, " "));
      const Sk = (Ji(ek) ? ek : "").toLowerCase(),
        Tk = kk.getAttribute("aria-label") || (Sk ? "" : Ck);
      return {
        safeText: Sk,
        ariaLabel: KC(Tk).toLowerCase()
      }
    }
    const Ci = [".ph-no-rageclick", ".ph-no-capture"],
      Xi = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function Si(kk, ek) {
      if (!Ne || oi(kk)) return !1;
      let Ck, Xk, Sk;
      var Tk, wk;
      if (bC(ek) ? (Ck = !!ek && Ci, Xk = void 0, Sk = !1) : (Ck = null !== (Tk = null == ek ? void 0 : ek.css_selector_ignorelist) && void 0 !== Tk ? Tk : Ci, Xk = null == ek ? void 0 : ek.content_ignorelist, Sk = null !== (wk = null == ek ? void 0 : ek.ignore_text_selection) && void 0 !== wk && wk), !1 === Ck) return !1;
      if (Sk && function(kk) {
          return !(!kk || !bw(kk)) && (!!rw(kk, "textarea") || (rw(kk, "input") ? uC(Xi, (kk.getAttribute("type") || "").toLowerCase()) : function(kk) {
            var ek;
            if (kk.isContentEditable) return !0;
            const Ck = null === (ek = kk.getAttribute) || void 0 === ek ? void 0 : ek.call(kk, "contenteditable");
            return "true" === Ck || "" === Ck
          }(kk)))
        }(kk)) return !1;
      const {
        targetElementList: ik
      } = Ti(kk, !1);
      return !(Xk && function(kk, ek) {
        let Ck, {
          safeText: Xk,
          ariaLabel: Sk
        } = ek;
        if (!0 === kk) Ck = mw;
        else {
          if (!AC(kk)) return !1;
          if (kk.length > gw) return DT.error(`[PostHog] content_ignorelist array cannot exceed ${gw} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Ck = kk.map((kk => kk.toLowerCase()))
        }
        return Ck.some((kk => Fw(Xk, kk) || Fw(Sk, kk)))
      }(Xk, function(kk, ek) {
        for (const Ck of ek)
          if (ki(Ck)) return ei(Ck);
        for (const Ck of ek) {
          try {
            if ("pointer" !== (null == Ne ? void 0 : Ne.getComputedStyle(Ck).getPropertyValue("cursor"))) break
          } catch (kk) {
            break
          }
          const ek = ei(Ck);
          if (ek.safeText || ek.ariaLabel) return ek
        }
        return ei(kk)
      }(kk, ik)) || Ww(ik, Ck))
    }
    const oi = kk => !kk || rw(kk, "html") || !bw(kk),
      Ti = (kk, ek) => {
        if (!Ne || oi(kk)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Ck = !1;
        const Xk = [kk];
        let Sk = kk;
        for (; Sk.parentNode && !rw(Sk, "body");) {
          if (jw(Sk.parentNode)) {
            Xk.push(Sk.parentNode.host), Sk = Sk.parentNode.host;
            continue
          }
          const Tk = Hw(Sk);
          if (!Tk) break;
          if (ek || Iw.indexOf(Tk.tagName.toLowerCase()) > -1) Ck = !0;
          else try {
            const kk = Ne.getComputedStyle(Tk);
            kk && "pointer" === kk.getPropertyValue("cursor") && (Ck = !0)
          } catch (kk) {}
          Xk.push(Tk), Sk = Tk
        }
        return {
          parentIsUsefulElement: Ck,
          targetElementList: Xk
        }
      };

    function wi(kk) {
      const ek = new Set;
      let Ck = 0;
      for (let Tk = kk; Tk.parentNode && !rw(Tk, "body"); Tk = Tk.parentNode) {
        if (Ck++ >= 1e3 || ek.has(Tk)) return !1;
        ek.add(Tk);
        const kk = hw(Tk);
        if (uC(kk, "ph-sensitive") || uC(kk, "ph-no-capture")) return !1
      }
      if (uC(hw(kk), "ph-include")) return !0;
      const Xk = kk.type || "";
      if (pC(Xk)) switch (Xk.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Sk = kk.name || kk.id || "";
      return !pC(Sk) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Sk.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function ii(kk) {
      return !!(rw(kk, "input") && !["button", "checkbox", "submit", "reset"].includes(kk.type) || rw(kk, "select") || rw(kk, "textarea") || "true" === kk.getAttribute("contenteditable"))
    }
    const Gi = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Vi = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Yi = [16, 15, 14, 13],
      di = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      ui = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Ki = /[0-9A-Za-z_]/;

    function Qi(kk) {
      let ek = 0,
        Ck = !1;
      for (let Xk = kk.length - 1; Xk >= 0; Xk--) {
        let Sk = kk.charCodeAt(Xk) - 48;
        Ck && (Sk *= 2, Sk > 9 && (Sk -= 9)), ek += Sk, Ck = !Ck
      }
      return ek % 10 == 0
    }

    function Ji(kk) {
      let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (ZC(kk)) return !1;
      if (pC(kk)) {
        if (kk = KC(kk), ek ? Gi.test((kk || "").replace(/[- ]/g, "")) : function(kk) {
            let ek;
            for (Vi.lastIndex = 0; ek = Vi.exec(kk);) {
              const kk = ek[2];
              if (!kk) continue;
              const Ck = kk.replace(/[- ]/g, "");
              for (let ek = 0; Ck.length > ek; ek++)
                for (const kk of Yi) {
                  const Xk = ek + kk;
                  if (Ck.length >= Xk) {
                    const kk = Ck.slice(ek, Xk);
                    if (Gi.test(kk) && Qi(kk)) return !0
                  }
                }
            }
            return !1
          }(kk)) return !1;
        if (ek ? di.test(kk) : function(kk) {
            let ek;
            for (ui.lastIndex = 0; ek = ui.exec(kk);) {
              const kk = ek[1],
                Ck = ek[3];
              if (!(kk && Ck && Ki.test(kk) && Ki.test(Ck))) return !0
            }
            return !1
          }(kk)) return !1
      }
      return !0
    }

    function Pi(kk) {
      let ek = Ew(kk);
      return ek = `${ek} ${xi(kk)}`.trim(), Ji(ek) ? ek : ""
    }

    function xi(kk) {
      let ek = "";
      return kk && kk.childNodes && kk.childNodes.length && IT(kk.childNodes, (function(kk) {
        var Ck;
        if (kk && "span" === (null === (Ck = kk.tagName) || void 0 === Ck ? void 0 : Ck.toLowerCase())) try {
          const Ck = Ew(kk);
          ek = `${ek} ${Ck}`.trim(), kk.childNodes && kk.childNodes.length && (ek = `${ek} ${xi(kk)}`.trim())
        } catch (kk) {
          DT.error("[AutoCapture]", kk)
        }
      })), ek
    }

    function ci(kk) {
      return kk.replace(/"|\\"/g, '\\"')
    }

    function Ai(kk) {
      const ek = kk.attr__class;
      if (ek) return AC(ek) ? ek : Lw(ek)
    }
    const yi = ET("[Dead Clicks]"),
      Ui = () => !0,
      Ri = kk => {
        var ek;
        const Ck = !!(null === (ek = kk.instance.persistence) || void 0 === ek ? void 0 : ek.get_property(sk)),
          Xk = kk.instance.config.capture_dead_clicks;
        return bC(Xk) ? Xk : !!UC(Xk) || Ck
      };
    var li = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(kk, ek, Ck) {
        this.instance = kk, this.isEnabled = ek, this.onCapture = Ck, this.startIfEnabledOrStop()
      }
      onRemoteConfig(kk) {
        if (!kk.ok) return;
        const ek = kk.config;
        "captureDeadClicks" in ek && (this.instance.persistence && this.instance.persistence.register({
          [sk]: ek.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(kk) {
        var ek, Ck, Xk;
        (null === (ek = iC.__PosthogExtensions__) || void 0 === ek ? void 0 : ek.initDeadClicksAutocapture) ? kk(): null === (Ck = iC.__PosthogExtensions__) || void 0 === Ck || null === (Xk = Ck.loadExternalDependency) || void 0 === Xk || Xk.call(Ck, this.instance, "dead-clicks-autocapture", (ek => {
          ek ? yi.error("failed to load script", ek) : kk()
        }))
      }
      _start() {
        var kk;
        if (kC) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (kk = iC.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.initDeadClicksAutocapture)) {
            const kk = UC(this.instance.config.capture_dead_clicks) ? cS({}, this.instance.config.capture_dead_clicks) : {};
            kk.__onCapture = this.onCapture, this.onCapture && (kk.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = iC.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, kk), this._lazyLoadedDeadClicksAutocapture.start(kC), yi.info("starting...")
          }
        } else yi.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, yi.info("stopping..."))
      }
    };
    const ni = ET("[SegmentIntegration]");

    function fi(kk, ek) {
      let Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Xk = kk.config.segment;
      if (!Xk) return ek();
      const {
        analytics: Sk,
        filterProperties: Tk
      } = (kk => yC(kk.register))(wk = Xk) ? {
        analytics: wk
      } : wk;
      var wk;
      ! function(kk, ek, Ck, Xk) {
        const Sk = ek => {
            const Sk = () => ek.anonymousId() || ow();
            kk.config.get_device_id = Sk, Xk && ek.id() && (kk.register({
              distinct_id: ek.id(),
              $device_id: Sk()
            }), kk.persistence.set_property(ce, te)), Ck(Xk ? void 0 : ek.anonymousId() || void 0)
          },
          Tk = ek.user();
        "then" in Tk && yC(Tk.then) ? Tk.then(Sk) : Sk(Tk)
      }(kk, Sk, (Ck => {
        Sk.register(function(kk, ek) {
          let {
            filterProperties: Ck
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || ni.warn("This browser does not have Promise support, and can not use the segment integration");
          const Xk = (Xk, Sk) => {
            if (!Sk) return Xk;
            const Tk = !!ek && Xk.event.anonymousId === ek && !Xk.event.userId;
            Tk || Xk.event.userId || Xk.event.anonymousId === kk.get_distinct_id() || (ni.info("No userId set, resetting PostHog"), kk.reset()), Tk || (ek = void 0), Xk.event.userId && Xk.event.userId !== kk.get_distinct_id() && (ni.info("UserId set, identifying with PostHog"), kk.identify(Xk.event.userId));
            let wk = kk.calculateEventProperties(Sk, Xk.event.properties);
            if (!ZC(Ck)) {
              const kk = Xk.event.properties || {},
                ek = {};
              for (const Ck of Object.keys(wk)) xC.call(kk, Ck) || (ek[Ck] = wk[Ck]);
              const Sk = ((kk, ek) => {
                const Ck = AC(kk) ? kk : [kk];
                let Xk = cS({}, ek);
                for (const Sk of Ck) try {
                  if (Xk = Sk(Xk), ZC(Xk)) return null
                } catch (kk) {
                  return ni.error("Error in Segment filterProperties:", kk), null
                }
                return Xk
              })(Ck, ek);
              if (ZC(Sk)) return Xk;
              wk = Sk
            }
            return Xk.event.properties = Object.assign({}, wk, Xk.event.properties), Xk
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: kk => Xk(kk, kk.event.event),
            page: kk => Xk(kk, ve),
            identify: kk => Xk(kk, Oe),
            screen: kk => Xk(kk, "$screen")
          }
        }(kk, Ck, {
          filterProperties: Tk
        })).then((() => {
          ek()
        }), (kk => {
          ni.error("Failed to register the Segment integration", kk), ek()
        }))
      }), Ck)
    }
    const Zi = "posthog-js";

    function ai(kk) {
      let {
        organization: ek,
        projectId: Ck,
        prefix: Xk,
        severityAllowList: Sk = ["error"],
        sendExceptionsToPostHog: Tk = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return wk => {
        var ik, Gk, Vk, Yk, dk;
        if ("*" !== Sk && !Sk.includes(wk.level) || !kk.__loaded) return wk;
        wk.tags || (wk.tags = {});
        const uk = kk.requestRouter.endpointFor("ui", `/project/${kk.config.token}/person/${kk.get_distinct_id()}`);
        wk.tags["PostHog Person URL"] = uk, kk.sessionRecordingStarted() && (wk.tags["PostHog Recording URL"] = kk.get_session_replay_url({
          withTimestamp: !0
        }));
        const Kk = (null === (ik = wk.exception) || void 0 === ik ? void 0 : ik.values) || [],
          Qk = Kk.map((kk => cS(cS({}, kk), {}, {
            stacktrace: kk.stacktrace ? cS(cS({}, kk.stacktrace), {}, {
              type: "raw",
              frames: (kk.stacktrace.frames || []).map((kk => cS(cS({}, kk), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Jk = {
            $exception_message: (null === (Gk = Kk[0]) || void 0 === Gk ? void 0 : Gk.value) || wk.message,
            $exception_type: null === (Vk = Kk[0]) || void 0 === Vk ? void 0 : Vk.type,
            $exception_level: wk.level,
            $exception_list: Qk,
            $sentry_event_id: wk.event_id,
            $sentry_exception: wk.exception,
            $sentry_exception_message: (null === (Yk = Kk[0]) || void 0 === Yk ? void 0 : Yk.value) || wk.message,
            $sentry_exception_type: null === (dk = Kk[0]) || void 0 === dk ? void 0 : dk.type,
            $sentry_tags: wk.tags
          };
        var Pk;
        return ek && Ck && (Jk.$sentry_url = (Xk || "https://sentry.io/organizations/") + ek + "/issues/?project=" + Ck + "&query=" + wk.event_id), Tk && (null === (Pk = kk.exceptions) || void 0 === Pk || Pk.sendExceptionEvent(Jk)), wk
      }
    }
    var qi = class {
        constructor(kk, ek, Ck, Xk, Sk, Tk) {
          this.name = Zi, this.setupOnce = function(wk) {
            wk(ai(kk, {
              organization: ek,
              projectId: Ck,
              prefix: Xk,
              severityAllowList: Sk,
              sendExceptionsToPostHog: null == Tk || Tk
            }))
          }
        }
      },
      bi = class {
        constructor(kk) {
          this._onSessionIdChange = (kk, ek, Ck) => {
            Ck && (Ck.noSessionId || Ck.activityTimeout || Ck.sessionPastMaximumLength || Ck.crossTabAdoption) && (DT.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: kk,
              changeReason: Ck
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = kk, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var kk;
          this._unsubscribeSessionId = null === (kk = this._instance.sessionManager) || void 0 === kk ? void 0 : kk.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var kk;
          null === (kk = this._unsubscribeSessionId) || void 0 === kk || kk.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(kk, ek) {
          var Ck;
          const Xk = this._previousPageViewProperties(kk, ek);
          return this._currentPageview = {
            pathname: null !== (Ck = null == Ne ? void 0 : Ne.location.pathname) && void 0 !== Ck ? Ck : "",
            pageViewId: ek,
            timestamp: kk
          }, this._instance.scrollManager.resetContext(), Xk
        }
        doPageLeave(kk) {
          var ek;
          return this._previousPageViewProperties(kk, null === (ek = this._currentPageview) || void 0 === ek ? void 0 : ek.pageViewId)
        }
        doEvent() {
          var kk;
          return {
            $pageview_id: null === (kk = this._currentPageview) || void 0 === kk ? void 0 : kk.pageViewId
          }
        }
        _previousPageViewProperties(kk, ek) {
          const Ck = this._currentPageview;
          if (!Ck) return {
            $pageview_id: ek
          };
          let Xk = {
            $pageview_id: ek,
            $prev_pageview_id: Ck.pageViewId
          };
          const Sk = this._instance.scrollManager.getContext();
          if (Sk && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: kk,
              lastScrollY: ek,
              maxScrollY: Ck,
              maxContentHeight: Tk,
              lastContentY: wk,
              maxContentY: ik
            } = Sk;
            if (!(lC(kk) || lC(ek) || lC(Ck) || lC(Tk) || lC(wk) || lC(ik))) {
              kk = Math.ceil(kk), ek = Math.ceil(ek), Ck = Math.ceil(Ck), Tk = Math.ceil(Tk), wk = Math.ceil(wk), ik = Math.ceil(ik);
              const Sk = kk > 1 ? OC(ek / kk, 0, 1, DT) : 1,
                Gk = kk > 1 ? OC(Ck / kk, 0, 1, DT) : 1,
                Vk = Tk > 1 ? OC(wk / Tk, 0, 1, DT) : 1,
                Yk = Tk > 1 ? OC(ik / Tk, 0, 1, DT) : 1;
              Xk = tT(Xk, {
                $prev_pageview_last_scroll: ek,
                $prev_pageview_last_scroll_percentage: Sk,
                $prev_pageview_max_scroll: Ck,
                $prev_pageview_max_scroll_percentage: Gk,
                $prev_pageview_last_content: wk,
                $prev_pageview_last_content_percentage: Vk,
                $prev_pageview_max_content: ik,
                $prev_pageview_max_content_percentage: Yk
              })
            }
          }
          return Ck.pathname && (Xk.$prev_pageview_pathname = Ck.pathname), Ck.timestamp && (Xk.$prev_pageview_duration = (kk.getTime() - Ck.timestamp.getTime()) / 1e3), Xk
        }
      };
    const ri = ["flags", "surveys"],
      Mi = {
        [Rk]: {
          exposure: "hidden"
        },
        [fk]: {
          exposure: "hidden"
        },
        [Zk]: {
          exposure: "hidden"
        },
        [Mk]: {
          exposure: "hidden"
        },
        [qk]: {
          exposure: "hidden"
        },
        [rk]: {
          exposure: "hidden"
        },
        [jk]: {
          exposure: "event"
        },
        [Lk]: {
          exposure: "hidden"
        },
        [tk]: {
          exposure: "hidden"
        },
        [zk]: {
          exposure: "event"
        },
        [hk]: {
          exposure: "hidden"
        },
        [Dk]: {
          exposure: "event"
        },
        [Ek]: {
          exposure: "event"
        },
        [sk]: {
          exposure: "event"
        },
        [Ik]: {
          exposure: "hidden"
        },
        [Wk]: {
          exposure: "event"
        },
        [Hk]: {
          exposure: "hidden"
        },
        [vk]: {
          exposure: "hidden"
        },
        [Fk]: {
          exposure: "hidden"
        },
        [ke]: {
          exposure: "event"
        },
        [mk]: {
          exposure: "event",
          shouldSkipFromEventProperties: kk => fC(kk)
        },
        [ee]: {
          exposure: "event"
        },
        [Ce]: {
          exposure: "event"
        },
        [Xe]: {
          exposure: "event"
        },
        [Se]: {
          exposure: "event"
        },
        [oe]: {
          exposure: "hidden"
        },
        [Kk]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ik]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [wk]: {
          exposure: "hidden"
        },
        [Gk]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ck]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [dk]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [uk]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ak]: {
          exposure: "hidden"
        },
        [yk]: {
          exposure: "hidden"
        },
        [Jk]: {
          exposure: "hidden"
        },
        [Qk]: {
          exposure: "hidden"
        },
        [we]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [ie]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Ge]: {
          exposure: "event"
        },
        [Ve]: {
          exposure: "hidden"
        },
        [Ye]: {
          exposure: "hidden"
        },
        [de]: {
          exposure: "hidden"
        },
        [ue]: {
          exposure: "hidden"
        },
        [Ke]: {
          exposure: "hidden"
        },
        [Qe]: {
          exposure: "event"
        },
        [Je]: {
          exposure: "event"
        },
        [Pe]: {
          exposure: "event"
        },
        [xe]: {
          exposure: "event"
        },
        [Pk]: {
          exposure: "hidden"
        },
        [xk]: {
          exposure: "hidden"
        },
        [Te]: {
          exposure: "event"
        },
        [Vk]: {
          exposure: "hidden"
        },
        [Yk]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [ce]: {
          exposure: "hidden"
        },
        [Ae]: {
          exposure: "hidden"
        },
        [ye]: {
          exposure: "hidden"
        },
        [Ue]: {
          exposure: "hidden"
        },
        [Re]: {
          exposure: "hidden"
        },
        [le]: {
          exposure: "hidden"
        },
        [pe]: {
          exposure: "hidden"
        },
        [Ok]: {
          exposure: "event"
        },
        [gk]: {
          exposure: "event"
        },
        [Nk]: {
          exposure: "event"
        },
        [Bk]: {
          exposure: "event"
        },
        [Ze]: {
          exposure: "event"
        },
        [ae]: {
          exposure: "event"
        },
        [qe]: {
          exposure: "hidden"
        },
        [be]: {
          exposure: "hidden"
        },
        [re]: {
          exposure: "hidden"
        },
        [Me]: {
          exposure: "hidden"
        },
        [je]: {
          exposure: "hidden"
        },
        [Le]: {
          exposure: "hidden"
        },
        [ze]: {
          exposure: "hidden"
        },
        [he]: {
          exposure: "hidden"
        },
        [De]: {
          exposure: "hidden"
        },
        [Ee]: {
          exposure: "event"
        }
      },
      ji = [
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
      Li = kk => {
        const ek = Mi[kk];
        if (ek) return ek;
        for (const [Ck, Xk] of ji)
          if (0 === kk.indexOf(Ck)) return Xk
      };

    function zi() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Xk) {
        return
      }
    }
    const Di = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Xk) {
          return !1
        }
      },
      Ei = (kk, ek) => kk >= ek && Di(),
      si = (kk, ek, Ck, Xk) => {
        if (0 === kk) {
          if (Di()) {
            const kk = ek + 1;
            return kk === Ck && Xk(), kk
          }
          return ek
        }
        return 0
      },
      Ii = (kk, ek) => {
        try {
          let Ck;
          return JSON.stringify(kk, ((kk, ek) => {
            var Xk;
            return zC(ek) ? (null !== (Xk = Ck) && void 0 !== Xk || (Ck = new WeakMap), Ck.has(ek) || Ck.set(ek, mT(ek)), Ck.get(ek)) : "bigint" == typeof ek ? ek.toString() : ek
          }), ek)
        } catch (ek) {
          return JC(kk)
        }
      },
      ti = kk => {
        const ek = null == kC ? void 0 : kC.createElement("a");
        return lC(ek) ? null : (ek.href = kk, ek)
      },
      Wi = function(kk, ek) {
        const Ck = ((kk.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Xk;
        for (let Sk = 0; Ck.length > Sk; Sk++) {
          const kk = Ck[Sk].split("=");
          if (kk[0] === ek) {
            Xk = kk;
            break
          }
        }
        if (!AC(Xk) || 2 > Xk.length) return "";
        {
          let kk = Xk[1];
          try {
            kk = decodeURIComponent(kk)
          } catch (ek) {
            DT.error("Skipping decoding for malformed query param: " + kk)
          }
          return kk.replace(/\+/g, " ")
        }
      },
      Hi = function(kk, ek, Ck) {
        if (!kk || !ek || !ek.length) return kk;
        const Xk = kk.split("#"),
          Sk = Xk[1],
          Tk = (Xk[0] || "").split("?"),
          wk = Tk[1],
          ik = Tk[0],
          Gk = (wk || "").split("&"),
          Vk = [];
        for (let dk = 0; Gk.length > dk; dk++) {
          const kk = Gk[dk].split("=");
          AC(kk) && (ek.includes(kk[0]) ? Vk.push(kk[0] + "=" + Ck) : Vk.push(Gk[dk]))
        }
        let Yk = ik;
        return null != wk && (Yk += "?" + Vk.join("&")), null != Sk && (Yk += "#" + Sk), Yk
      },
      vi = function(kk, ek) {
        const Ck = kk.match(new RegExp(ek + "=([^&]*)"));
        return Ck ? Ck[1] : null
      },
      mi = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Oi = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...mi],
      gi = "<masked>",
      Ni = ["li_fat_id"];

    function Bi(kk, ek, Ck) {
      if (!kC) return {};
      const Xk = ek ? [...mi, ...Ck || []] : [],
        Sk = Fi(Hi(kC.URL, Xk, gi), kk),
        Tk = function() {
          const kk = {};
          return IT(Ni, (function(ek) {
            const Ck = FT(ek);
            kk[ek] = Ck || null
          })), kk
        }();
      return tT(Tk, Sk)
    }

    function Fi(kk, ek) {
      const Ck = Oi.concat(ek || []),
        Xk = {};
      return IT(Ck, (function(ek) {
        const Ck = Wi(kk, ek);
        Xk[ek] = Ck || null
      })), Xk
    }

    function kG(kk) {
      const ek = function(kk) {
          return kk ? 0 === kk.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === kk.search("https?://(.*)bing.com") ? "bing" : 0 === kk.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === kk.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(kk),
        Ck = "yahoo" != ek ? "q" : "p",
        Xk = {};
      if (!fC(ek)) {
        Xk.$search_engine = ek;
        const kk = kC ? Wi(kC.referrer, Ck) : "";
        kk.length && (Xk.ph_keyword = kk)
      }
      return Xk
    }

    function eG() {
      return navigator.language || navigator.userLanguage
    }

    function CG() {
      const kk = eG();
      return "string" == typeof kk ? kk.split("-")[0] : void 0
    }
    const XG = "$direct";

    function SG() {
      return (null == kC ? void 0 : kC.referrer) || XG
    }

    function oG(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Xk = kk ? [...mi, ...ek || []] : [],
        Sk = Ck ? YS(null == eC ? void 0 : eC.href) : null == eC ? void 0 : eC.href,
        Tk = null == Sk ? void 0 : Sk.substring(0, 1e3);
      return {
        r: SG().substring(0, 1e3),
        u: Tk ? Hi(Tk, Xk, gi) : void 0
      }
    }

    function TG(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Ck;
      const {
        r: Xk,
        u: Sk
      } = kk, Tk = ek ? YS(Sk) : Sk, wk = {
        $referrer: Xk,
        $referring_domain: null == Xk ? void 0 : Xk == XG ? XG : null === (Ck = ti(Xk)) || void 0 === Ck ? void 0 : Ck.host
      };
      if (Tk) {
        wk.$current_url = Tk;
        const kk = ti(Tk);
        wk.$host = null == kk ? void 0 : kk.host, wk.$pathname = null == kk ? void 0 : kk.pathname;
        const ek = Fi(Tk);
        tT(wk, ek)
      }
      if (Xk) {
        const kk = kG(Xk);
        tT(wk, kk)
      }
      return wk
    }

    function wG() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Xk) {
        return
      }
    }
    const iG = {
        flags: Yk,
        surveys: ie
      },
      GG = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      VG = kk => `${kk}_cookie_identity_change_pending`,
      YG = kk => {
        let ek = "",
          Ck = 0;
        for (const Xk of kk) {
          const kk = encodeURIComponent(JSON.stringify(Xk).slice(1, -1)).length;
          if (Ck + kk > 1e3) break;
          ek += Xk, Ck += kk
        }
        return ek
      },
      dG = "main",
      uG = [Kk, ik, Gk, ck, dk, Yk, uk, Jk],
      KG = kk => -1 !== uG.indexOf(kk),
      QG = [qk, rk],
      JG = kk => -1 !== QG.indexOf(kk),
      PG = (kk, ek) => {
        try {
          return JSON.stringify(kk) === JSON.stringify(ek)
        } catch (Tk) {
          return kk === ek
        }
      },
      xG = kk => {
        if (!kk) return {};
        const ek = JSON.parse(kk);
        return UC(ek) ? ek : {}
      },
      cG = (kk, ek) => {
        IT(kk, ((Ck, Xk) => {
          const Sk = Li(Xk);
          Sk && "event" !== Sk.exposure || {}.hasOwnProperty.call(ek, Xk) || delete kk[Xk]
        }))
      };
    var AG = class {
      constructor(kk, ek) {
        let Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !kk.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = kk, this._ownsSplitStorage = Ck, this.props = {}, this._campaign_params_url = void 0, this._name = (kk => {
            let ek = "";
            return kk.token && (ek = kk.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), kk.persistence_name ? "ph_" + kk.persistence_name : "ph_" + ek + "_posthog"
          })(kk), this._disabled = kk.disable_persistence || !!ek, this.sCk = this._buildStorage(kk), this._splitStorage = this._resolveSplitStorage(kk), this.load(Xk), this._markLoadedCrossTabFeatureFlagChangesPending(), kk.debug && DT.info("Persistence loaded", kk.persistence, cS({}, this.props)), this.update_config(kk, kk, ek), this.save(), Ne) {
          const kk = () => this.flush();
          NT(Ne, "beforeunload", kk, {
            capture: !1
          }), NT(Ne, "pagehide", kk, {
            capture: !1
          }), this._onStorage = kk => {
            if (this._splitStorageEligible && (!kk.storageArea || kk.storageArea === (null == Ne ? void 0 : Ne.localStorage)) && kk.key)
              if (kk.key !== this._name) {
                if (this._splitStorage) {
                  const ek = ri.find((ek => kk.key === this._groupEntryName(ek)));
                  ek && this._syncCrossTabFeatureFlagProperties(kk.key, ek)
                }
              } else this._syncCrossTabFeatureFlagProperties(kk.key, dG)
          }, NT(Ne, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(kk) {
        Object.entries(kk).forEach((kk => {
          let [ek, Ck] = kk;
          const Xk = this._pendingCrossTabFeatureFlagChanges.get(ek);
          if (!KG(ek) || !0 === Xk) return;
          if (!0 === Ck) return void this._setCrossTabFeatureFlagChangesPending(ek, !0);
          const Sk = new Set(Xk || []);
          Ck.forEach((kk => Sk.add(kk))), Sk.size && this._setCrossTabFeatureFlagChangesPending(ek, Sk)
        }))
      }
      onCrossTabFeatureFlagChange(kk) {
        return this._crossTabFeatureFlagHandlers.add(kk), () => this._crossTabFeatureFlagHandlers.delete(kk)
      }
      destroy() {
        this._onStorage && Ne && (Ne.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(kk, ek) {
        let Ck, Xk, Sk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Xk = dw._get(kk), fC(Xk)) {
            const kk = this._slotWriteState(ek);
            return kk.storageValue = null, ek !== dG && (kk.persisted = !1), !1
          }
          Ck = xG(Xk)
        } catch (kk) {
          return !1
        }
        const Tk = ek === dG ? Ck : dw._parse(this._name);
        if (Tk && this._hasCrossTabFeatureFlagIdentityMismatch(Tk)) return !1;
        const wk = this._mergeCrossTabFeatureFlagProperties(Ck, ek, Sk);
        return ek === dG && this._splitStorage && !PG(this._partitionProps().main, Ck) || this._rememberCrossTabStorageFingerprint(Ck, ek, !0, Xk), wk
      }
      _hasCrossTabFeatureFlagIdentityMismatch(kk) {
        const ek = this.props[lk],
          Ck = kk[lk];
        return !lC(ek) && !lC(Ck) && ek !== Ck
      }
      _rememberCrossTabStorageFingerprint(kk, ek, Ck, Xk) {
        const Sk = this._slotWriteState(ek);
        Sk.storageValue = Xk, ek !== dG && (Sk.persisted = Ck);
        try {
          Sk.fingerprint = this._entryFingerprint(kk, ek)
        } catch (kk) {
          Sk.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(kk, ek, Ck) {
        let Xk = !1;
        return uG.forEach((Ck => {
          var Sk;
          const Tk = null === (Sk = Li(Ck)) || void 0 === Sk ? void 0 : Sk.storageGroup;
          if (ek === dG && this._splitStorage && Tk || ek !== dG && Tk !== ek) return;
          const wk = Ck in kk,
            ik = this._mergePendingCrossTabFeatureFlagChanges(Ck, wk ? kk[Ck] : void 0),
            Gk = this._pendingCrossTabFeatureFlagChanges.has(Ck) ? Ck in this.props : wk;
          Gk === Ck in this.props && PG(ik, this.props[Ck]) || (Gk ? this._setProp(Ck, ik, !1) : this._deleteProp(Ck, !1), Xk = !0)
        })), Xk && Ck && this._crossTabFeatureFlagHandlers.forEach((kk => kk())), Xk
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const kk = dw._get(this._name),
            ek = this._slotWriteState(dG);
          let Ck, Xk = !1,
            Sk = !1;
          if (kk !== ek.storageValue)
            if (fC(kk)) ek.storageValue = null;
            else {
              if (Ck = xG(kk), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Ck), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Sk = this._mergeCrossTabFeatureFlagProperties(Ck, dG, !1), !this._splitStorage || PG(this._partitionProps().main, Ck) ? this._rememberCrossTabStorageFingerprint(Ck, dG, !0, kk) : ek.storageValue = kk, Xk = !0
            } return this._splitStorage && ri.forEach((kk => {
            const ek = dw._get(this._groupEntryName(kk)),
              Tk = this._slotWriteState(kk),
              wk = Ck || {},
              ik = Xk && uG.some((ek => {
                var Ck;
                return (null === (Ck = Li(ek)) || void 0 === Ck ? void 0 : Ck.storageGroup) === kk && ek in wk
              }));
            if (ek === Tk.storageValue && !ik) return;
            if (fC(ek)) return Tk.storageValue = null, Tk.persisted = !1, void(ik && (Sk = this._mergeCrossTabFeatureFlagProperties(wk, kk, !1) || Sk));
            const Gk = xG(ek);
            Sk = this._mergeCrossTabFeatureFlagProperties(Gk, kk, !1) || Sk, this._rememberCrossTabStorageFingerprint(Gk, kk, !0, ek)
          })), Sk
        } catch (Xk) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(kk, ek) {
        this._pendingCrossTabFeatureFlagChanges.set(kk, ek);
        const Ck = Li(kk);
        (null == Ck ? void 0 : Ck.volatile) || (this._slotWriteState((this._splitStorage ? null == Ck ? void 0 : Ck.storageGroup : void 0) || dG).fingerprint = void 0, this._markGroupDirty(kk))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        uG.forEach((kk => this._pendingCrossTabFeatureFlagChanges.set(kk, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const kk = dw._get(this._name),
            ek = xG(kk);
          this._slotWriteState(dG).storageValue = kk, uG.forEach((kk => {
            var Ck;
            const Xk = this._splitStorage ? null === (Ck = Li(kk)) || void 0 === Ck ? void 0 : Ck.storageGroup : void 0,
              Sk = Xk ? dw._get(this._groupEntryName(Xk)) : null;
            if (Xk) {
              const kk = this._slotWriteState(Xk);
              kk.storageValue = Sk, kk.persisted = !fC(Sk)
            }
            const Tk = Xk && !fC(Sk) ? xG(Sk) : ek;
            kk in this.props ? this._markPendingCrossTabFeatureFlagChanges(kk, Tk[kk], this.props[kk]) : kk in Tk && this._setCrossTabFeatureFlagChangesPending(kk, !0)
          }))
        } catch (Xk) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(kk, ek) {
        const Ck = this._pendingCrossTabFeatureFlagChanges.get(kk);
        if (!Ck) return ek;
        if (!0 === Ck) return this.props[kk];
        if ("$active_feature_flags" === kk) {
          const Xk = new Set(AC(ek) ? ek : []),
            Sk = new Set(AC(this.props[kk]) ? this.props[kk] : []);
          return Ck.forEach((kk => Sk.has(kk) ? Xk.add(kk) : Xk.delete(kk))), Array.from(Xk)
        }
        const Xk = UC(ek) ? cS({}, ek) : {},
          Sk = UC(this.props[kk]) ? this.props[kk] : {};
        return Ck.forEach((kk => {
          kk in Sk ? Xk[kk] = Sk[kk] : delete Xk[kk]
        })), Xk
      }
      _markPendingCrossTabFeatureFlagChanges(kk, ek, Ck) {
        if (!KG(kk)) return;
        const Xk = this._pendingCrossTabFeatureFlagChanges.get(kk);
        if (!0 === Xk) return;
        let Sk = ek;
        if (this._splitStorageEligible) try {
          var Tk;
          const ek = this._splitStorage ? null === (Tk = Li(kk)) || void 0 === Tk ? void 0 : Tk.storageGroup : void 0,
            Ck = ek ? this._groupEntryName(ek) : this._name;
          Sk = xG(dw._get(Ck))[kk]
        } catch (kk) {}
        const wk = new Set(Xk || []);
        if ("$active_feature_flags" === kk) {
          if (!lC(ek) && !AC(ek) || !lC(Sk) && !AC(Sk) || !AC(Ck)) return void this._setCrossTabFeatureFlagChangesPending(kk, !0);
          const Xk = new Set(ek || []),
            Tk = new Set(Sk || []),
            ik = new Set(Ck);
          new Set([...Xk, ...ik]).forEach((kk => {
            Xk.has(kk) !== ik.has(kk) && wk.add(kk)
          })), wk.forEach((kk => {
            Tk.has(kk) === ik.has(kk) && wk.delete(kk)
          }))
        } else {
          if (!UC(Ck)) return void(PG(Sk, Ck) ? this._pendingCrossTabFeatureFlagChanges.delete(kk) : this._setCrossTabFeatureFlagChangesPending(kk, !0));
          {
            if (!lC(ek) && !UC(ek) || lC(ek) && RC(Ck) && lC(Sk)) return void this._setCrossTabFeatureFlagChangesPending(kk, !0);
            const Xk = UC(ek) ? ek : {},
              Tk = UC(Sk) ? Sk : {};
            new Set([...Object.keys(Xk), ...Object.keys(Ck)]).forEach((kk => {
              kk in Xk == kk in Ck && PG(Xk[kk], Ck[kk]) || wk.add(kk)
            })), wk.forEach((kk => {
              kk in Tk == kk in Ck && PG(Tk[kk], Ck[kk]) && wk.delete(kk)
            }))
          }
        }
        wk.size ? this._setCrossTabFeatureFlagChangesPending(kk, wk) : this._pendingCrossTabFeatureFlagChanges.delete(kk)
      }
      _saveDebounceMs() {
        var kk;
        const ek = null === (kk = this._config) || void 0 === kk ? void 0 : kk.persistence_save_debounce_ms;
        return aC(ek) && ek > 0 ? ek : 0
      }
      _rememberCurrentCookieProperties(kk) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (kk) try {
            const ek = xw(kk, this._config.cookie_persisted_properties || []),
              Ck = yw(ek, this._config.cookie_persisted_properties || []),
              Xk = JSON.stringify(ek) + "|" + JSON.stringify(Ck),
              Sk = Vw._get(this._name) || void 0;
            Sk && Rw(this._name, Sk) === Xk && (this._lastSeenCookiePropertiesFingerprint = Xk, this._lastSeenMainCookieValue = Sk)
          } catch (kk) {} else try {
            const kk = Vw._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = kk ? Rw(this._name, kk) : void 0, this._lastSeenMainCookieValue = kk
          } catch (kk) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(kk) {
        let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Ck || this._cookieSyncSuppressed || !kk.cookieWinsOnConflict || "localstorage+cookie" !== kk.persistence.toLowerCase()) return !1;
        try {
          ek = Vw._get(this._name) || void 0
        } catch (kk) {}
        if (!ek || ek === this._lastSeenMainCookieValue) return !1;
        const Xk = Rw(this._name, ek);
        let Sk;
        try {
          Sk = Pw(JSON.parse(ek))
        } catch (kk) {
          return !1
        }
        if ((Vw._get(this._name) || void 0) !== ek) return !1;
        this._lastSeenCookiePropertiesFingerprint = Xk, this._lastSeenMainCookieValue = ek;
        const Tk = Uw(this._name, ek),
          wk = [...Kw, ...Tk.properties],
          uk = {};
        if (Object.keys(Sk).forEach((kk => {
            const ek = Sk[kk];
            (lC(ek) || fC(ek) || "" === ek || "$user_state" === kk && "anonymous" !== ek && "identified" !== ek) && (uk[kk] = !0, delete Sk[kk])
          })), RC(Sk)) return !1;
        const xk = "distinct_id" in Sk || "anonymous" === Sk.$user_state || "identified" === Sk.$user_state,
          Ak = this.props,
          yk = Ak[lk],
          Uk = Ak[ce],
          Rk = tT({}, Ak);
        [...Kw, ...kk.cookie_persisted_properties || []].forEach((kk => {
          if (-1 !== wk.indexOf(kk) && !(kk in Sk) && !uk[kk] && (xk || "distinct_id" !== kk && "$user_state" !== kk)) {
            const ek = Rk[kk];
            (Tk.isValid || -1 === Kw.indexOf(kk) || !1 !== ek && 0 !== ek) && delete Rk[kk]
          }
        })), this.props = tT(Rk, Sk), uG.forEach((kk => {
          const ek = kk in this.props;
          kk in Ak === ek && PG(Ak[kk], this.props[kk]) || (ek ? this._markPendingCrossTabFeatureFlagChanges(kk, Ak[kk], this.props[kk]) : this._setCrossTabFeatureFlagChangesPending(kk, !0))
        })), !xk || "$user_state" in Sk || "$user_state" in this.props || this._setProp(ce, Ie);
        const pk = this.props[lk],
          nk = this.props[ce];
        return !xk || pk === yk && nk === Uk || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, fw._set(VG(this._name), !0), this._deleteProp(Jk), this._deleteProp(ik), this._deleteProp(Kk), this._deleteProp(Gk), this._deleteProp(ck), this._deleteProp(dk), this._deleteProp(Yk), this._deleteProp(Vk), this._deleteProp(Pk), "anonymous" !== nk || "identified" !== Uk && "anonymous" !== Sk.$user_state && (lC(yk) || pk === yk) || (cG(this.props, Sk), this._deleteProp(Qk)), "identified" === nk ? this.props.$user_id = pk : delete this.props.$user_id, this._deleteProp(fk)), !0
      }
      consumeCookieIdentityChange() {
        const kk = VG(this._name),
          ek = this._cookieIdentityChangePending || !!fw._get(kk);
        return this._cookieIdentityChangePending = !1, ek && fw._remove(kk), ek
      }
      _beginCookieSyncSuppression() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !kk || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (lC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[dG], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          kk ? this._publishSuppressedCookieSnapshot() : lC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(kk) {
        -1 === GG.indexOf(kk.persistence.toLowerCase()) && (DT.critical("Unknown persistence type " + kk.persistence + "; falling back to localStorage+cookie"), kk.persistence = "localStorage+cookie");
        const ek = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Xk = [...Kw, ...kk];
          return cS(cS({}, dw), {}, {
            _parse(kk) {
              try {
                let Tk, wk = {};
                try {
                  Tk = Vw._get(kk) || void 0, wk = Tk ? Pw(JSON.parse(Tk)) : {}
                } catch (kk) {}
                const ik = JSON.parse(dw._get(kk) || "{}");
                let Gk;
                if (ek) {
                  const ek = Uw(kk, Tk),
                    Ck = [...Kw, ...ek.properties],
                    Vk = {};
                  Object.keys(wk).forEach((kk => {
                    const ek = wk[kk];
                    fC(ek) || "" === ek || "$user_state" === kk && "anonymous" !== ek && "identified" !== ek || (Vk[kk] = ek)
                  }));
                  const Yk = "distinct_id" in Vk || "anonymous" === Vk.$user_state || "identified" === Vk.$user_state;
                  if (Object.keys(Vk).length > 0) {
                    var Sk;
                    const kk = ik[lk],
                      Tk = null !== (Sk = ik.$user_state) && void 0 !== Sk ? Sk : Ie;
                    Xk.forEach((kk => {
                      if (-1 !== Ck.indexOf(kk) && !(kk in wk) && (Yk || "distinct_id" !== kk && "$user_state" !== kk)) {
                        const Ck = ik[kk];
                        (ek.isValid || -1 === Kw.indexOf(kk) || !1 !== Ck && 0 !== Ck) && delete ik[kk]
                      }
                    })), !Yk || "$user_state" in wk || "$user_state" in ik || (ik[ce] = Ie), !Yk || ("distinct_id" in Vk ? Vk[lk] : ik[lk]) === kk && ("$user_state" in Vk ? Vk[ce] : ik[ce]) === Tk || (uw.forEach((kk => delete ik[kk])), "identified" === Vk.$user_state && "distinct_id" in Vk ? ik.$user_id = Vk[lk] : delete ik.$user_id, "identified" !== Vk.$user_state && (delete ik[Te], delete ik[Qk]), delete ik.__alias)
                  }
                  Gk = tT(ik, Vk)
                } else Gk = tT(wk, ik);
                return Ck() || dw._set(kk, Gk), Gk
              } catch (kk) {}
              return null
            },
            _set(Ck, Xk, Sk, Tk, wk, ik) {
              const Gk = dw._set(Ck, Xk, void 0, void 0, ik);
              try {
                const Vk = xw(Xk, kk);
                if (Object.keys(Vk).length) {
                  if (ek) {
                    const ek = Qw(Ck),
                      Yk = yw(Vk, kk);
                    if (Vw._set(ek, Yk, Sk, Tk, wk, ik), Vw._get(ek) !== JSON.stringify(Yk)) {
                      Vw._remove(ek, Tk);
                      const kk = xw(Xk);
                      return Vw._set(Ck, kk, Sk, Tk, wk, ik), Gk
                    }
                  }
                  Vw._set(Ck, Vk, Sk, Tk, wk, ik)
                }
              } catch (kk) {
                dw._error(kk)
              }
              return Gk
            },
            _remove(kk, ek) {
              try {
                null == Ne || Ne.localStorage.removeItem(kk), Vw._remove(kk, ek), Vw._remove(Qw(kk), ek)
              } catch (kk) {
                dw._error(kk)
              }
            }
          })
        }(kk.cookie_persisted_properties || [], kk.cookieWinsOnConflict, (() => !!this._disabled));
        let Ck, Xk = !1,
          Sk = !1;
        const Tk = kk.persistence.toLowerCase();
        return "localstorage" === Tk && dw._is_supported() ? (Ck = dw, Sk = !0) : "localstorage+cookie" === Tk && ek._is_supported() ? (Ck = ek, Sk = !0, Xk = !0) : "sessionstorage" === Tk && fw._is_supported() ? Ck = fw : "memory" === Tk ? Ck = pw : "cookie" === Tk && Vw._is_supported() ? (Ck = Vw, Xk = !0) : ek._is_supported() ? (Ck = ek, Sk = !0, Xk = !0) : Vw._is_supported() ? (Ck = Vw, Xk = !0) : Ck = pw, this._splitStorageEligible = Sk, this._storesIdentityInCookie = Xk, Ck
      }
      _groupEntryName(kk) {
        return `${this._name}__${kk}`
      }
      _resolveSplitStorage(kk) {
        return this._splitStorageEligible && !!kk.split_storage
      }
      properties() {
        const kk = {};
        return IT(this.props, ((ek, Ck) => {
          const Xk = Li(Ck);
          if (!Xk || "event" === Xk.exposure) {
            var Sk;
            if (null == Xk || null === (Sk = Xk.shouldSkipFromEventProperties) || void 0 === Sk ? void 0 : Sk.call(Xk, ek)) return;
            kk[Ck] = ek
          }
        })), kk
      }
      load() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !kk) return;
        const ek = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Ck = ek ? dw._parse(this._name) : null;
        let Xk = {};
        if (ek) try {
          Xk = Pw(Vw._parse(this._name)), IT(Xk, ((kk, ek) => {
            (lC(kk) || fC(kk) || "" === kk) && delete Xk[ek]
          }))
        } catch (kk) {}
        const Sk = this.sCk._parse(this._name);
        if (Sk && (this.props = tT({}, Sk)), this._splitStorage && this._loadGroupEntries(), ek && Sk) {
          var Tk, wk;
          const kk = null == Ck ? void 0 : Ck[lk],
            ek = null !== (Tk = null == Ck ? void 0 : Ck.$user_state) && void 0 !== Tk ? Tk : Ie,
            ik = Sk[lk],
            Gk = null !== (wk = Sk.$user_state) && void 0 !== wk ? wk : Ie;
          if (ik !== kk || Gk !== ek) {
            this._cookieIdentityChangePending = !0, this._disabled || fw._set(VG(this._name), !0);
            const Ck = tT({}, this.props);
            uw.forEach((kk => delete Ck[kk])), "anonymous" !== Gk || "identified" !== ek && "anonymous" !== Xk.$user_state && (lC(kk) || ik === kk) || (cG(Ck, Xk), delete Ck[Qk]), this.props = Ck;
            const Sk = new Set;
            uw.forEach((kk => {
              var ek;
              const Ck = null === (ek = Li(kk)) || void 0 === ek ? void 0 : ek.storageGroup;
              Ck && Sk.add(Ck)
            })), Sk.forEach((kk => {
              if (this._disabled) return;
              const ek = {};
              IT(this.props, ((Ck, Xk) => {
                var Sk;
                (null === (Sk = Li(Xk)) || void 0 === Sk ? void 0 : Sk.storageGroup) === kk && (ek[Xk] = Ck)
              })), RC(ek) ? (dw._remove(this._groupEntryName(kk)), this._slotState[kk] = {}) : dw._set(this._groupEntryName(kk), ek) && (this._slotState[kk] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(ek, kk)
              })
            }))
          }
        }
        fw._get(VG(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const kk of ri) {
          const ek = dw._parse(this._groupEntryName(kk));
          if (ek && !RC(ek)) {
            const Ck = this._slotWriteState(kk);
            Ck.persisted = !0, this._mainCarriesGroupKey(kk) || (Ck.fingerprint = this._entryFingerprint(ek, kk)), this._groupEntryIsStale(kk, ek) || tT(this.props, ek)
          }
        }
      }
      _mainCarriesGroupKey(kk) {
        return Object.keys(this.props).some((ek => {
          var Ck;
          return (null === (Ck = Li(ek)) || void 0 === Ck ? void 0 : Ck.storageGroup) === kk
        }))
      }
      _groupEntryIsStale(kk, ek) {
        const Ck = iG[kk];
        if (!Ck) return !1;
        const Xk = ek[Ck],
          Sk = this.props[Ck];
        return aC(Xk) && aC(Sk) && Sk > Xk
      }
      refreshKey(kk) {
        var ek;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(kk)) return;
        const Ck = this._splitStorage ? null === (ek = Li(kk)) || void 0 === ek ? void 0 : ek.storageGroup : void 0,
          Xk = Ck ? dw._parse(this._groupEntryName(Ck)) : this.sCk._parse(this._name);
        if (Xk && kk in Xk) this._setProp(kk, Xk[kk], !1);
        else {
          if (Ck) {
            const ek = this.sCk._parse(this._name);
            if (ek && kk in ek) return void this._setProp(kk, ek[kk], !1)
          }
          this._deleteProp(kk, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const kk = this._saveDebounceMs();
        kk > 0 ? lC(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), kk)) : this._writeNow()
      }
      flush() {
        lC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !kk) return;
        kk || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || QG.forEach((kk => this.refreshKey(kk))));
        const ek = !kk && !this._storageMigrationInProgress;
        ek || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Ck = !!ek && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && DT.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Ck && this._crossTabFeatureFlagHandlers.forEach((kk => kk())));
        const Xk = this._writeEntry(this.sCk, this._name, this.props, dG);
        "written" === Xk && this._rememberCurrentCookieProperties(this.props), "failed" !== Xk && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Ck && this._crossTabFeatureFlagHandlers.forEach((kk => kk()))
      }
      _writeNowSplit() {
        const {
          main: kk,
          groups: ek
        } = this._partitionProps(), Ck = this._writeEntry(this.sCk, this._name, kk, dG);
        "written" === Ck && this._rememberCurrentCookieProperties(kk), "failed" !== Ck && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), uG.forEach((kk => {
          var ek;
          (null === (ek = Li(kk)) || void 0 === ek ? void 0 : ek.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(kk)
        })));
        for (const Sk of ri) {
          var Xk;
          const kk = ek[Sk];
          if (RC(kk) && !(null === (Xk = this._slotState[Sk]) || void 0 === Xk ? void 0 : Xk.persisted)) {
            uG.forEach((kk => {
              var ek;
              (null === (ek = Li(kk)) || void 0 === ek ? void 0 : ek.storageGroup) === Sk && this._pendingCrossTabFeatureFlagChanges.delete(kk)
            }));
            continue
          }
          const Ck = this._writeEntry(dw, this._groupEntryName(Sk), kk, Sk);
          "failed" !== Ck && uG.forEach((kk => {
            const ek = Li(kk);
            (null == ek ? void 0 : ek.storageGroup) !== Sk || "written" !== Ck && ek.volatile || this._pendingCrossTabFeatureFlagChanges.delete(kk)
          }))
        }
      }
      _partitionProps() {
        const kk = {},
          ek = {
            flags: {},
            surveys: {}
          };
        return IT(this.props, ((Ck, Xk) => {
          var Sk;
          const Tk = null === (Sk = Li(Xk)) || void 0 === Sk ? void 0 : Sk.storageGroup;
          Tk ? ek[Tk][Xk] = Ck : kk[Xk] = Ck
        })), {
          main: kk,
          groups: ek
        }
      }
      _entryFingerprint(kk, ek) {
        if (ek === dG) return JSON.stringify(kk) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Ck = {};
        return IT(kk, ((kk, ek) => {
          var Xk;
          Ck[ek] = (null === (Xk = Li(ek)) || void 0 === Xk ? void 0 : Xk.volatile) ? "__volatile__" : kk
        })), JSON.stringify(Ck)
      }
      _writeEntry(kk, ek, Ck, Xk) {
        const Sk = this._slotWriteState(Xk);
        if (Xk !== dG && !Sk.qL && !lC(Sk.fingerprint)) return "skipped";
        let Tk;
        try {
          if (Tk = this._entryFingerprint(Ck, Xk), Tk === Sk.fingerprint) return Sk.qL = !1, "skipped"
        } catch (kk) {
          Tk = void 0
        }
        return kk._set(ek, Ck, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Sk.qL = !1, Xk !== dG && (Sk.persisted = !0), lC(Tk) || (Sk.fingerprint = Tk), this._splitStorageEligible && (Sk.storageValue = dw._get(ek)), "written") : (this._config.debug && DT.warn(`failed to persist storage entry "${ek}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: kk = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), lC(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.sCk._remove(this._name, !1), this.sCk._remove(this._name, !0), !kk && this._ownsSplitStorage)
          for (const ek of ri) dw._remove(this._groupEntryName(ek));
        kk ? delete this._slotState[dG] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(kk, ek, Ck) {
        if (UC(kk)) {
          this.syncCookieProperties(), lC(ek) && (ek = "None"), this._expire_days = lC(Ck) ? this._default_expiry : Ck;
          let Xk = !1;
          if (IT(kk, ((kk, Ck) => {
              this.props.hasOwnProperty(Ck) && this.props[Ck] !== ek || (this._setProp(Ck, kk), Xk = !0)
            })), Xk) return this.save(), !0
        }
        return !1
      }
      register(kk, ek) {
        if (UC(kk)) {
          this.syncCookieProperties(), this._expire_days = lC(ek) ? this._default_expiry : ek;
          let Ck = !1;
          if (IT(kk, ((ek, Xk) => {
              kk.hasOwnProperty(Xk) && (this.props[Xk] !== ek || UC(ek) || AC(ek)) && (this._setProp(Xk, ek), Ck = !0)
            })), Ck) return this.save(), !0
        }
        return !1
      }
      unregister(kk) {
        this.syncCookieProperties();
        const ek = "string" == typeof kk ? [kk] : kk;
        let Ck = !1;
        for (const Xk of ek) Xk in this.props && (this._deleteProp(Xk), Ck = !0);
        Ck && this.save()
      }
      update_campaign_params() {
        const kk = null == kC ? void 0 : kC.URL;
        if (kk === this._campaign_params_url) return;
        const ek = Bi(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Ck = !RC(vT(ek));
        return Ck && this.register(ek), this._campaign_params_url = kk, Ck ? ek : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const kk = null == kC ? void 0 : kC.referrer;
          return kk ? kG(kk) : {}
        }())
      }
      update_referrer_info() {
        var kk;
        this.register_once({
          $referrer: SG(),
          $referring_domain: (null == kC ? void 0 : kC.referrer) && (null === (kk = ti(kC.referrer)) || void 0 === kk ? void 0 : kk.host) || XG
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const kk = oG(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [le]: this._storesIdentityInCookie ? {
            r: YG(kk.r),
            u: kk.u ? YG(kk.u) : void 0
          } : kk
        }, void 0)
      }
      get_initial_props() {
        const kk = {};
        IT([Re, Ue], (ek => {
          const Ck = this.props[ek];
          Ck && IT(Ck, (function(ek, Ck) {
            kk["$initial_" + QC(Ck)] = ek
          }))
        }));
        const ek = this.props[le];
        if (ek) {
          const Ck = function(kk) {
            const ek = TG(kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Ck = {};
            return IT(ek, (function(kk, ek) {
              Ck[`$initial_${QC(ek)}`] = kk
            })), Ck
          }(ek, this._config.disable_capture_url_hashes);
          tT(kk, Ck)
        }
        return kk
      }
      safe_merge(kk) {
        return IT(this.props, (function(ek, Ck) {
          Ck in kk || (kk[Ck] = ek)
        })), kk
      }
      update_config(kk, ek, Ck) {
        const Xk = kk.persistence !== ek.persistence,
          Sk = !((kk, ek) => {
            if (kk.length !== ek.length) return !1;
            const Ck = [...kk].sort(),
              Xk = [...ek].sort();
            return Ck.every(((kk, ek) => kk === Xk[ek]))
          })(kk.cookie_persisted_properties || [], ek.cookie_persisted_properties || []),
          Tk = Xk || Sk,
          wk = kk.cookieWinsOnConflict !== ek.cookieWinsOnConflict,
          ik = kk.disable_persistence || !!Ck,
          Gk = !!this._disabled && !ik;
        ik || this._syncCookieProperties(ek, Gk), this._config = kk, !ik && (Xk || Sk || wk) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(cS(cS({}, kk), {}, {
          cookie_persisted_properties: ek.cookie_persisted_properties
        }), Gk));
        const Vk = Tk || wk ? this._buildStorage(kk) : this.sCk;
        this._truncateExistingPersonInfoForCookie();
        const Yk = this._resolveSplitStorage(kk),
          dk = Tk || Yk !== this._splitStorage,
          uk = !ik && (dk || kk.cross_subdomain_cookie !== this._cross_subdomain || kk.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Gk);
        this._storageMigrationInProgress = dk;
        try {
          if (this._default_expiry = this._expire_days = kk.cookie_expiration, this.set_disabled(ik), this.set_cross_subdomain(kk.cross_subdomain_cookie), this.set_secure(kk.secure_cookie), dk) {
            const kk = this.props;
            this.clear(), this.sCk = Vk, this._splitStorage = Yk, this.props = kk, this.save()
          } else wk && (this.sCk = Vk, ik || (delete this._slotState[dG], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, uk && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const kk = this.props[le];
        if (!this._storesIdentityInCookie || !UC(kk) || "string" != typeof kk.r) return;
        const ek = YG(kk.r),
          Ck = "string" == typeof kk.u ? YG(kk.u) : kk.u;
        ek === kk.r && Ck === kk.u || this._setProp(le, cS(cS({}, kk), {}, {
          r: ek,
          u: Ck
        }))
      }
      set_disabled(kk) {
        this._disabled = kk, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(kk) {
        kk !== this._cross_subdomain && (this._cross_subdomain = kk, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(kk) {
        kk !== this._secure && (this._secure = kk, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(kk, ek) {
        const Ck = this.props.__timers || {};
        Ck[kk] = ek, this._setProp(Mk, Ck), this.save()
      }
      remove_event_timer(kk) {
        const ek = this.props.__timers || {},
          Ck = ek[kk];
        return lC(Ck) || (delete ek[kk], this._setProp(Mk, ek), this.save()), Ck
      }
      get_property(kk) {
        return this.props[kk]
      }
      set_property(kk, ek) {
        this._setProp(kk, ek), this.save()
      }
      _setProp(kk, ek) {
        let Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Xk;
        const Sk = this.props[kk];
        this.props[kk] = ek, Ck && ("distinct_id" !== kk && "$user_state" !== kk || Sk === ek || (this._localIdentityChangePending = !0), JG(kk) && !PG(Sk, ek) && this._metaIdentifierChangePending.add(kk), this._markPendingCrossTabFeatureFlagChanges(kk, Sk, ek), (null === (Xk = Li(kk)) || void 0 === Xk ? void 0 : Xk.volatile) || this._markGroupDirty(kk))
      }
      _deleteProp(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[kk], ek && (KG(kk) && this._setCrossTabFeatureFlagChangesPending(kk, !0), JG(kk) && this._metaIdentifierChangePending.add(kk), this._markGroupDirty(kk))
      }
      _markGroupDirty(kk) {
        var ek;
        const Ck = null === (ek = Li(kk)) || void 0 === ek ? void 0 : ek.storageGroup;
        Ck && (this._slotWriteState(Ck).qL = !0)
      }
      _slotWriteState(kk) {
        return this._slotState[kk] || (this._slotState[kk] = {})
      }
    };
    const yG = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      UG = "events",
      RG = "cancelEvents",
      lG = "popover",
      pG = "api",
      nG = "widget",
      fG = "survey shown",
      ZG = "survey dismissed",
      aG = "survey sent",
      qG = "$survey_id",
      bG = "$survey_iteration",
      rG = "$survey_last_seen_date",
      MG = "popover",
      jG = "inline";

    function LG(kk) {
      let ek = !0;
      return {
        dispose() {
          if (ek) {
            ek = !1;
            const Ck = kk();
            Ck && yC(Ck.then) && Ck.then(void 0, (() => {}))
          }
        }
      }
    }
    const zG = "product tour shown",
      hG = "$product_tour_last_seen_date",
      DG = "$product_tour_type",
      EG = ET("[RateLimiter]");
    var sG = class {
      constructor(kk) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = kk => {
          const ek = kk.text;
          if (ek && ek.length) try {
            (JSON.parse(ek).quota_limited || []).forEach((kk => {
              EG.info(`${kk||"events"} is quota limited.`), this.serverLimits[kk] = (new Date).getTime() + 6e4
            }))
          } catch (kk) {
            return void EG.warn(`could not rate limit - continuing. Error: "${null==kk?void 0:kk.message}"`, {
              text: ek
            })
          }
        }, this.instance = kk, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var kk;
        return (null === (kk = this.instance.config.rate_limiting) || void 0 === kk ? void 0 : kk.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var kk;
        return Math.max((null === (kk = this.instance.config.rate_limiting) || void 0 === kk ? void 0 : kk.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var ek, Ck, Xk;
        const {
          captureEventsBurstLimit: Sk,
          captureEventsPerSecond: Tk
        } = this, wk = (new Date).getTime(), ik = null !== (ek = null === (Ck = this.instance.persistence) || void 0 === Ck ? void 0 : Ck.get_property("$capture_rate_limit")) && void 0 !== ek ? ek : {
          tokens: Sk,
          last: wk
        };
        ik.tokens += (wk - ik.last) / 1e3 * Tk, ik.last = wk, ik.tokens > Sk && (ik.tokens = Sk);
        const Gk = 1 > ik.tokens;
        if (Gk || kk || (ik.tokens = Math.max(0, ik.tokens - 1)), Gk && !kk) {
          const kk = (aC(ik.dropped) ? ik.dropped : 0) + 1;
          ik.dropped = kk, !this.lastEventRateLimited && this._captureWarning(kk) && (ik.dropped = 0)
        }
        return this.lastEventRateLimited = Gk, null === (Xk = this.instance.persistence) || void 0 === Xk || Xk.set_property("$capture_rate_limit", ik), {
          isRateLimited: Gk,
          remainingTokens: ik.tokens
        }
      }
      _isPropertyAllowed(kk) {
        const ek = this.instance.config.property_denylist;
        return !AC(ek) || !ek.includes(kk)
      }
      _triggeringPage() {
        var kk;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == eC ? void 0 : eC.pathname)) return `${null!==(kk=eC.origin)&&void 0!==kk?kk:""}${eC.pathname}`
      }
      _captureWarning(kk) {
        var ek, Ck;
        const {
          captureEventsBurstLimit: Xk,
          captureEventsPerSecond: Sk
        } = this, Tk = this._triggeringPage(), wk = this._isPropertyAllowed("$session_id") ? null === (ek = (Ck = this.instance).get_session_id) || void 0 === ek ? void 0 : ek.call(Ck) : void 0, ik = [`${kk} event(s) dropped since the last warning`, Tk ? `triggered on ${Tk}` : void 0, wk ? `session ${wk}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${ik}. Config is set to ${Sk} events per second and ${Xk} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(kk) {
        const ek = this.serverLimits[kk || "events"] || !1;
        return !1 !== ek && (new Date).getTime() < ek
      }
    };
    const IG = ET("[RemoteConfig]");
    var tG = class {
      constructor(kk) {
        this._instance = kk
      }
      get remoteConfig() {
        var kk;
        return null === (kk = iC._POSTHOG_REMOTE_CONFIG) || void 0 === kk || null === (kk = kk[this._instance.config.token]) || void 0 === kk ? void 0 : kk.config
      }
      _loadRemoteConfigJs(kk) {
        var ek, Ck, Xk;
        (null === (ek = iC.__PosthogExtensions__) || void 0 === ek ? void 0 : ek.loadExternalDependency) ? null === (Ck = iC.__PosthogExtensions__) || void 0 === Ck || null === (Xk = Ck.loadExternalDependency) || void 0 === Xk || Xk.call(Ck, this._instance, "remote-config", (() => kk(this.remoteConfig))): kk()
      }
      _loadRemoteConfigJSON(kk) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: kk
        })
      }
      load() {
        try {
          if (this.remoteConfig) return IG.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void IG.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((kk => {
            if (!kk) return IG.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((kk => {
              this._onRemoteConfig(kk.json, kk)
            }));
            this._onRemoteConfig(kk)
          }))
        } catch (Xk) {
          IG.error("Error loading remote config", Xk), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(kk, ek) {
        !kk && ek && (0 === ek.statusCode ? ek.error || IG.warn("Failed to fetch remote config from PostHog.") : IG.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(kk ? {
            ok: !0,
            config: kk
          } : {
            ok: !1
          })
        } catch (kk) {
          IG.error("Error applying remote config", kk)
        }
        if (!1 !== (null == kk ? void 0 : kk.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Ck;
          null === (Ck = this._instance.featureFlags) || void 0 === Ck || Ck.ensureFlagsLoaded()
        } catch (kk) {
          IG.error("Error loading feature flags", kk)
        }
      }
    };
    var WG = Uint8Array,
      HG = Uint16Array,
      vG = Uint32Array,
      mG = new WG([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      OG = new WG([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      gG = new WG([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      NG = function(kk, ek) {
        for (var Ck = new HG(31), Xk = 0; 31 > Xk; ++Xk) Ck[Xk] = ek += 1 << kk[Xk - 1];
        var Sk = new vG(Ck[30]);
        for (Xk = 1; 30 > Xk; ++Xk)
          for (var Tk = Ck[Xk]; Ck[Xk + 1] > Tk; ++Tk) Sk[Tk] = Tk - Ck[Xk] << 5 | Xk;
        return [Ck, Sk]
      },
      BG = NG(mG, 2),
      FG = BG[1];
    BG[0][28] = 258, FG[258] = 28;
    for (var kV = NG(OG, 0)[1], eV = new HG(32768), CV = 0; 32768 > CV; ++CV) {
      var XV = (43690 & CV) >>> 1 | (21845 & CV) << 1;
      eV[CV] = ((65280 & (XV = (61680 & (XV = (52428 & XV) >>> 2 | (13107 & XV) << 2)) >>> 4 | (3855 & XV) << 4)) >>> 8 | (255 & XV) << 8) >>> 1
    }
    var SV = function(kk, ek, Ck) {
        for (var Xk = kk.length, Sk = 0, Tk = new HG(ek); Xk > Sk; ++Sk) ++Tk[kk[Sk] - 1];
        var wk, ik = new HG(ek);
        for (Sk = 0; ek > Sk; ++Sk) ik[Sk] = ik[Sk - 1] + Tk[Sk - 1] << 1;
        if (Ck) {
          wk = new HG(1 << ek);
          var Gk = 15 - ek;
          for (Sk = 0; Xk > Sk; ++Sk)
            if (kk[Sk])
              for (var Vk = Sk << 4 | kk[Sk], Yk = ek - kk[Sk], dk = ik[kk[Sk] - 1]++ << Yk, uk = dk | (1 << Yk) - 1; uk >= dk; ++dk) wk[eV[dk] >>> Gk] = Vk
        } else
          for (wk = new HG(Xk), Sk = 0; Xk > Sk; ++Sk) wk[Sk] = eV[ik[kk[Sk] - 1]++] >>> 15 - kk[Sk];
        return wk
      },
      oV = new WG(288);
    for (CV = 0; 144 > CV; ++CV) oV[CV] = 8;
    for (CV = 144; 256 > CV; ++CV) oV[CV] = 9;
    for (CV = 256; 280 > CV; ++CV) oV[CV] = 7;
    for (CV = 280; 288 > CV; ++CV) oV[CV] = 8;
    var TV = new WG(32);
    for (CV = 0; 32 > CV; ++CV) TV[CV] = 5;
    var wV = SV(oV, 9, 0),
      iV = SV(TV, 5, 0),
      GV = function(kk) {
        return (kk / 8 | 0) + (7 & kk && 1)
      },
      VV = function(kk, ek, Ck) {
        (null == ek || 0 > ek) && (ek = 0), (null == Ck || Ck > kk.length) && (Ck = kk.length);
        var Xk = new(kk instanceof HG ? HG : kk instanceof vG ? vG : WG)(Ck - ek);
        return Xk.set(kk.subarray(ek, Ck)), Xk
      },
      YV = function(kk, ek, Ck) {
        var Xk = ek / 8 | 0;
        kk[Xk] |= Ck <<= 7 & ek, kk[Xk + 1] |= Ck >>> 8
      },
      dV = function(kk, ek, Ck) {
        var Xk = ek / 8 | 0;
        kk[Xk] |= Ck <<= 7 & ek, kk[Xk + 1] |= Ck >>> 8, kk[Xk + 2] |= Ck >>> 16
      },
      uV = function(kk, ek) {
        for (var Ck = [], Xk = 0; kk.length > Xk; ++Xk) kk[Xk] && Ck.push({
          s: Xk,
          f: kk[Xk]
        });
        var Sk = Ck.length,
          Tk = Ck.slice();
        if (!Sk) return [new WG(0), 0];
        if (1 == Sk) {
          var wk = new WG(Ck[0].s + 1);
          return wk[Ck[0].s] = 1, [wk, 1]
        }
        Ck.sort((function(kk, ek) {
          return kk.f - ek.f
        })), Ck.push({
          s: -1,
          f: 25001
        });
        var ik = Ck[0],
          Gk = Ck[1],
          Vk = 0,
          Yk = 1,
          dk = 2;
        for (Ck[0] = {
            s: -1,
            f: ik.f + Gk.f,
            l: ik,
            r: Gk
          }; Yk != Sk - 1;) ik = Ck[Ck[dk].f > Ck[Vk].f ? Vk++ : dk++], Gk = Ck[Vk != Yk && Ck[dk].f > Ck[Vk].f ? Vk++ : dk++], Ck[Yk++] = {
          s: -1,
          f: ik.f + Gk.f,
          l: ik,
          r: Gk
        };
        var uk = Tk[0].s;
        for (Xk = 1; Sk > Xk; ++Xk) Tk[Xk].s > uk && (uk = Tk[Xk].s);
        var Kk = new HG(uk + 1),
          Qk = KV(Ck[Yk - 1], Kk, 0);
        if (Qk > ek) {
          Xk = 0;
          var Jk = 0,
            Pk = Qk - ek,
            xk = 1 << Pk;
          for (Tk.sort((function(kk, ek) {
              return Kk[ek.s] - Kk[kk.s] || kk.f - ek.f
            })); Sk > Xk; ++Xk) {
            var ck = Tk[Xk].s;
            if (ek >= Kk[ck]) break;
            Jk += xk - (1 << Qk - Kk[ck]), Kk[ck] = ek
          }
          for (Jk >>>= Pk; Jk > 0;) {
            var Ak = Tk[Xk].s;
            ek > Kk[Ak] ? Jk -= 1 << ek - Kk[Ak]++ - 1 : ++Xk
          }
          for (; Xk >= 0 && Jk; --Xk) {
            var yk = Tk[Xk].s;
            Kk[yk] == ek && (--Kk[yk], ++Jk)
          }
          Qk = ek
        }
        return [new WG(Kk), Qk]
      },
      KV = function(kk, ek, Ck) {
        return -1 == kk.s ? Math.max(KV(kk.l, ek, Ck + 1), KV(kk.r, ek, Ck + 1)) : ek[kk.s] = Ck
      },
      QV = function(kk) {
        for (var ek = kk.length; ek && !kk[--ek];);
        for (var Ck = new HG(++ek), Xk = 0, Sk = kk[0], Tk = 1, wk = function(kk) {
            Ck[Xk++] = kk
          }, ik = 1; ek >= ik; ++ik)
          if (kk[ik] == Sk && ik != ek) ++Tk;
          else {
            if (!Sk && Tk > 2) {
              for (; Tk > 138; Tk -= 138) wk(32754);
              Tk > 2 && (wk(Tk > 10 ? Tk - 11 << 5 | 28690 : Tk - 3 << 5 | 12305), Tk = 0)
            } else if (Tk > 3) {
              for (wk(Sk), --Tk; Tk > 6; Tk -= 6) wk(8304);
              Tk > 2 && (wk(Tk - 3 << 5 | 8208), Tk = 0)
            }
            for (; Tk--;) wk(Sk);
            Tk = 1, Sk = kk[ik]
          } return [Ck.subarray(0, Xk), ek]
      },
      JV = function(kk, ek) {
        for (var Ck = 0, Xk = 0; ek.length > Xk; ++Xk) Ck += kk[Xk] * ek[Xk];
        return Ck
      },
      PV = function(kk, ek, Ck) {
        var Xk = Ck.length,
          Sk = GV(ek + 2);
        kk[Sk] = 255 & Xk, kk[Sk + 1] = Xk >>> 8, kk[Sk + 2] = 255 ^ kk[Sk], kk[Sk + 3] = 255 ^ kk[Sk + 1];
        for (var Tk = 0; Xk > Tk; ++Tk) kk[Sk + Tk + 4] = Ck[Tk];
        return 8 * (Sk + 4 + Xk)
      },
      xV = function(kk, ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk) {
        YV(ek, Yk++, Ck), ++Sk[256];
        for (var dk = uV(Sk, 15), uk = dk[0], Kk = dk[1], Qk = uV(Tk, 15), Jk = Qk[0], Pk = Qk[1], xk = QV(uk), ck = xk[0], Ak = xk[1], yk = QV(Jk), Uk = yk[0], Rk = yk[1], lk = new HG(19), pk = 0; ck.length > pk; ++pk) lk[31 & ck[pk]]++;
        for (pk = 0; Uk.length > pk; ++pk) lk[31 & Uk[pk]]++;
        for (var nk = uV(lk, 7), fk = nk[0], Zk = nk[1], ak = 19; ak > 4 && !fk[gG[ak - 1]]; --ak);
        var qk, bk, rk, Mk, jk = Vk + 5 << 3,
          Lk = JV(Sk, oV) + JV(Tk, TV) + wk,
          zk = JV(Sk, uk) + JV(Tk, Jk) + wk + 14 + 3 * ak + JV(lk, fk) + (2 * lk[16] + 3 * lk[17] + 7 * lk[18]);
        if (Lk >= jk && zk >= jk) return PV(ek, Yk, kk.subarray(Gk, Gk + Vk));
        if (YV(ek, Yk, 1 + (Lk > zk)), Yk += 2, Lk > zk) {
          qk = SV(uk, Kk, 0), bk = uk, rk = SV(Jk, Pk, 0), Mk = Jk;
          var hk = SV(fk, Zk, 0);
          for (YV(ek, Yk, Ak - 257), YV(ek, Yk + 5, Rk - 1), YV(ek, Yk + 10, ak - 4), Yk += 14, pk = 0; ak > pk; ++pk) YV(ek, Yk + 3 * pk, fk[gG[pk]]);
          Yk += 3 * ak;
          for (var Dk = [ck, Uk], Ek = 0; 2 > Ek; ++Ek) {
            var sk = Dk[Ek];
            for (pk = 0; sk.length > pk; ++pk) YV(ek, Yk, hk[Ik = 31 & sk[pk]]), Yk += fk[Ik], Ik > 15 && (YV(ek, Yk, sk[pk] >>> 5 & 127), Yk += sk[pk] >>> 12)
          }
        } else qk = wV, bk = oV, rk = iV, Mk = TV;
        for (pk = 0; ik > pk; ++pk)
          if (Xk[pk] > 255) {
            var Ik;
            dV(ek, Yk, qk[257 + (Ik = Xk[pk] >>> 18 & 31)]), Yk += bk[Ik + 257], Ik > 7 && (YV(ek, Yk, Xk[pk] >>> 23 & 31), Yk += mG[Ik]);
            var tk = 31 & Xk[pk];
            dV(ek, Yk, rk[tk]), Yk += Mk[tk], tk > 3 && (dV(ek, Yk, Xk[pk] >>> 5 & 8191), Yk += OG[tk])
          } else dV(ek, Yk, qk[Xk[pk]]), Yk += bk[Xk[pk]];
        return dV(ek, Yk, qk[256]), Yk + bk[256]
      },
      cV = new vG([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      AV = (new WG(0), function() {
        for (var kk = new vG(256), ek = 0; 256 > ek; ++ek) {
          for (var Ck = ek, Xk = 9; --Xk;) Ck = (1 & Ck && 3988292384) ^ Ck >>> 1;
          kk[ek] = Ck
        }
        return kk
      }()),
      yV = function(kk, ek, Ck) {
        for (; Ck; ++ek) kk[ek] = Ck, Ck >>>= 8
      };
    const UV = !!XC || !!CC,
      RV = new WeakMap,
      lV = "text/plain";
    let pV = 0,
      nV = !1;
    const fV = (kk, ek) => {
        const [Ck, Xk] = kk.split("#"), [Sk, Tk] = Ck.split("?");
        if (!Tk) return kk;
        const wk = Tk.split("&").filter((kk => kk.split("=")[0] !== ek)).join("&");
        return `${Sk}${wk?`?${wk}`:""}${Xk?`#${Xk}`:""}`
      },
      ZV = function(kk, ek) {
        let Ck = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Xk;
        const [Sk, Tk] = kk.split("?"), wk = cS({}, ek), ik = null !== (Xk = null == Tk ? void 0 : Tk.split("&").map((kk => {
          var ek;
          const [Xk, Sk] = kk.split("="), Tk = Ck && null !== (ek = wk[Xk]) && void 0 !== ek ? ek : Sk;
          return delete wk[Xk], `${Xk}=${Tk}`
        }))) && void 0 !== Xk ? Xk : [], Gk = function(kk) {
          let ek, Ck, Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Sk = [];
          return IT(kk, (function(kk, Xk) {
            lC(kk) || lC(Xk) || "undefined" === Xk || (ek = encodeURIComponent((kk => kk instanceof File)(kk) ? kk.name : kk.toString()), Ck = encodeURIComponent(Xk), Sk[Sk.length] = Ck + "=" + ek)
          })), Sk.join(Xk)
        }(wk);
        return Gk && ik.push(Gk), ik.length > 0 ? `${Sk}?${ik.join("&")}` : Sk
      },
      aV = kk => {
        if (kk._encodedBody) return kk._encodedBody;
        const {
          data: ek,
          compression: Ck
        } = kk;
        if (!ek) return;
        if (Ck === yG.GZipJS) {
          const kk = function(kk, ek) {
            void 0 === ek && (ek = {});
            var Ck = function() {
                var kk = 4294967295;
                return {
                  p(ek) {
                    for (var Ck = kk, Xk = 0; ek.length > Xk; ++Xk) Ck = AV[255 & Ck ^ ek[Xk]] ^ Ck >>> 8;
                    kk = Ck
                  },
                  d: () => 4294967295 ^ kk
                }
              }(),
              Xk = kk.length;
            Ck.p(kk);
            var Sk, Tk, wk, ik, Gk = (ik = 10 + ((Sk = ek).filename && Sk.filename.length + 1 || 0), function(kk, ek, Ck, Xk, Sk, Tk) {
                var wk = kk.length,
                  ik = new WG(Xk + wk + 5 * (1 + Math.floor(wk / 7e3)) + 8),
                  Gk = ik.subarray(Xk, ik.length - 8),
                  Vk = 0;
                if (!ek || 8 > wk)
                  for (var Yk = 0; wk >= Yk; Yk += 65535) {
                    var dk = Yk + 65535;
                    wk > dk ? Vk = PV(Gk, Vk, kk.subarray(Yk, dk)) : (Gk[Yk] = Tk, Vk = PV(Gk, Vk, kk.subarray(Yk, wk)))
                  } else {
                    for (var uk = cV[ek - 1], Kk = uk >>> 13, Qk = 8191 & uk, Jk = (1 << Ck) - 1, Pk = new HG(32768), xk = new HG(Jk + 1), ck = Math.ceil(Ck / 3), Ak = 2 * ck, yk = function(ek) {
                        return (kk[ek] ^ kk[ek + 1] << ck ^ kk[ek + 2] << Ak) & Jk
                      }, Uk = new vG(25e3), Rk = new HG(288), lk = new HG(32), pk = 0, nk = 0, fk = (Yk = 0, 0), Zk = 0, ak = 0; wk > Yk; ++Yk) {
                      var qk = yk(Yk),
                        bk = 32767 & Yk,
                        rk = xk[qk];
                      if (Pk[bk] = rk, xk[qk] = bk, Yk >= Zk) {
                        var Mk = wk - Yk;
                        if ((pk > 7e3 || fk > 24576) && Mk > 423) {
                          Vk = xV(kk, Gk, 0, Uk, Rk, lk, nk, fk, ak, Yk - ak, Vk), fk = pk = nk = 0, ak = Yk;
                          for (var jk = 0; 286 > jk; ++jk) Rk[jk] = 0;
                          for (jk = 0; 30 > jk; ++jk) lk[jk] = 0
                        }
                        var Lk = 2,
                          zk = 0,
                          hk = Qk,
                          Dk = bk - rk & 32767;
                        if (Mk > 2 && qk == yk(Yk - Dk))
                          for (var Ek = Math.min(Kk, Mk) - 1, sk = Math.min(32767, Yk), Ik = Math.min(258, Mk); sk >= Dk && --hk && bk != rk;) {
                            if (kk[Yk + Lk] == kk[Yk + Lk - Dk]) {
                              for (var tk = 0; Ik > tk && kk[Yk + tk] == kk[Yk + tk - Dk]; ++tk);
                              if (tk > Lk) {
                                if (Lk = tk, zk = Dk, tk > Ek) break;
                                var Wk = Math.min(Dk, tk - 2),
                                  Hk = 0;
                                for (jk = 0; Wk > jk; ++jk) {
                                  var vk = Yk - Dk + jk + 32768 & 32767,
                                    mk = vk - Pk[vk] + 32768 & 32767;
                                  mk > Hk && (Hk = mk, rk = vk)
                                }
                              }
                            }
                            Dk += (bk = rk) - (rk = Pk[bk]) + 32768 & 32767
                          }
                        if (zk) {
                          Uk[fk++] = 268435456 | FG[Lk] << 18 | kV[zk];
                          var Ok = 31 & FG[Lk],
                            gk = 31 & kV[zk];
                          nk += mG[Ok] + OG[gk], ++Rk[257 + Ok], ++lk[gk], Zk = Yk + Lk, ++pk
                        } else Uk[fk++] = kk[Yk], ++Rk[kk[Yk]]
                      }
                    }
                    Vk = xV(kk, Gk, Tk, Uk, Rk, lk, nk, fk, ak, Yk - ak, Vk)
                  }
                return VV(ik, 0, Xk + GV(Vk) + 8)
              }(Tk = kk, null == (wk = ek).level ? 6 : wk.level, null == wk.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Tk.length)))) : 12 + wk.mem, ik, 0, !0)),
              Vk = Gk.length;
            return function(kk, ek) {
              var Ck = ek.filename;
              if (kk[0] = 31, kk[1] = 139, kk[2] = 8, kk[8] = 2 > ek.level ? 4 : 9 == ek.level ? 2 : 0, kk[9] = 3, 0 != ek.mtime && yV(kk, 4, Math.floor(new Date(ek.mtime || Date.now()) / 1e3)), Ck) {
                kk[3] = 8;
                for (var Xk = 0; Ck.length >= Xk; ++Xk) kk[Xk + 10] = Ck.charCodeAt(Xk)
              }
            }(Gk, ek), yV(Gk, Vk - 8, Ck.d()), yV(Gk, Vk - 4, Xk), Gk
          }(function(kk) {
            var ek = kk.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(kk);
            for (var Ck = new WG(kk.length + (kk.length >>> 1)), Xk = 0, Sk = function(kk) {
                Ck[Xk++] = kk
              }, Tk = 0; ek > Tk; ++Tk) {
              if (Xk + 5 > Ck.length) {
                var wk = new WG(Xk + 8 + (ek - Tk << 1));
                wk.set(Ck), Ck = wk
              }
              var ik = kk.charCodeAt(Tk);
              128 > ik ? Sk(ik) : 2048 > ik ? (Sk(192 | ik >>> 6), Sk(128 | 63 & ik)) : ik > 55295 && 57344 > ik ? (Sk(240 | (ik = 65536 + (1047552 & ik) | 1023 & kk.charCodeAt(++Tk)) >>> 18), Sk(128 | ik >>> 12 & 63), Sk(128 | ik >>> 6 & 63), Sk(128 | 63 & ik)) : (Sk(224 | ik >>> 12), Sk(128 | ik >>> 6 & 63), Sk(128 | 63 & ik))
            }
            return VV(Ck, 0, Xk)
          }(Ii(ek)), {
            mtime: 0
          });
          return {
            contentType: lV,
            body: kk.buffer.slice(kk.byteOffset, kk.byteOffset + kk.byteLength),
            estimatedSize: kk.byteLength
          }
        }
        if (Ck === yG.Base64) {
          const kk = function(kk) {
              return kk ? btoa(encodeURIComponent(kk).replace(/%([0-9A-F]{2})/g, ((kk, ek) => String.fromCharCode(parseInt(ek, 16))))) : kk
            }(Ii(ek)),
            Ck = (kk => "data=" + encodeURIComponent("string" == typeof kk ? kk : Ii(kk)))(kk);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Ck,
            estimatedSize: new Blob([Ck]).size
          }
        }
        const Xk = Ii(ek);
        return {
          contentType: "application/json",
          body: Xk,
          estimatedSize: new Blob([Xk]).size
        }
      },
      qV = kk => {
        const ek = () => "sendBeacon" === kk.transport ? {
          url: ZV(kk.url, {
            compression: yG.Base64
          }),
          encodedBody: aV(cS(cS({}, kk), {}, {
            compression: yG.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: fV(kk.url, "compression"),
          encodedBody: aV(cS(cS({}, kk), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Ck;
        try {
          Ck = aV(kk)
        } catch (Ck) {
          if (Ao(kk.compression, Wi(kk.url, "compression"))) return DT.error("Failed to gzip request body, sending uncompressed payload", Ck), ek();
          throw Ck
        }
        return Ck && Ao(kk.compression, Wi(kk.url, "compression")) && !((Xk = Ck.body) instanceof ArrayBuffer ? co(new Uint8Array(Xk)) : ArrayBuffer.isView(Xk) && co(new Uint8Array(Xk.buffer, Xk.byteOffset, Xk.byteLength))) ? (nV = !0, ek()) : {
          url: kk.url,
          encodedBody: Ck
        };
        var Xk
      },
      bV = kk => {
        try {
          return qV(kk)
        } catch (Tk) {
          var ek;
          return DT.error(Tk), void(null === (ek = kk.callback) || void 0 === ek || ek.call(kk, {
            statusCode: 0,
            error: Tk
          }))
        }
      },
      rV = function() {
        var kk = WC((function*(kk) {
          const ek = yield function(kk) {
            return fo.apply(this, arguments)
          }(Ii(kk.data), Tk.DEBUG, {
            rethrow: !0
          });
          if (!ek) return kk;
          const Ck = yield ek.arrayBuffer();
          return cS(cS({}, kk), {}, {
            _encodedBody: {
              contentType: lV,
              body: Ck,
              estimatedSize: Ck.byteLength
            }
          })
        }));
        return function(ek) {
          return kk.apply(this, arguments)
        }
      }(),
      MV = /Failed to fetch|NetworkError|Load failed/i,
      jV = kk => "TypeError" === (null == kk ? void 0 : kk.name) && MV.test((null == kk ? void 0 : kk.message) || ""),
      LV = kk => {
        try {
          const ek = function(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof kk || !kk) return;
            const Ck = kk.trim(),
              Xk = /^\d+\s*,/.test(Ck) ? Ck.slice(0, Ck.indexOf(",")).trim() : Ck;
            if (/^\d+$/.test(Xk)) {
              const kk = 1e3 * Math.min(Number(Xk), 300);
              return kk > 0 ? kk : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Xk)) return;
            const Sk = /^\w{3} \w{3} /.test(Xk) ? Xk + " GMT" : Xk,
              Tk = Date.parse(Sk) - ek;
            return Number.isFinite(Tk) && Tk > 0 ? Math.min(Tk, TS) : void 0
          }(kk());
          return lC(ek) ? void 0 : Math.min(ek, 3e4)
        } catch (kk) {
          return
        }
      },
      zV = kk => {
        const ek = bV(kk);
        if (!ek) return;
        const Ck = new XC;
        RV.set(Ck, !0);
        const {
          url: Xk,
          encodedBody: Sk
        } = ek;
        Ck.open(kk.method || "GET", Xk, !0);
        const {
          contentType: Tk,
          body: wk
        } = null != Sk ? Sk : {};
        IT(kk.headers, (function(kk, ek) {
          Ck.setRequestHeader(ek, kk)
        })), Tk && Ck.setRequestHeader("Content-Type", Tk), kk.timeout && (Ck.timeout = kk.timeout), Ck.onreadystatechange = () => {
          if (4 === Ck.readyState) {
            var ek;
            const Xk = {
              statusCode: Ck.status,
              text: Ck.responseText
            };
            if (200 === Ck.status) try {
              Xk.json = JSON.parse(Ck.responseText)
            } catch (kk) {}
            null === (ek = kk.callback) || void 0 === ek || ek.call(kk, Xk, LV((() => Ck.getResponseHeader("Retry-After"))))
          }
        }, Ck.send(wk)
      },
      hV = kk => {
        const ek = bV(kk);
        if (!ek) return;
        const {
          url: Ck,
          encodedBody: Xk
        } = ek, {
          contentType: Sk,
          body: Tk,
          estimatedSize: wk
        } = null != Xk ? Xk : {}, ik = new Headers;
        IT(kk.headers, (function(kk, ek) {
          ik.append(ek, kk)
        })), Sk && ik.append("Content-Type", Sk);
        let Gk = null,
          Vk = !1;
        if (SC) {
          const ek = new SC;
          Gk = {
            signal: ek.signal,
            timeout: setTimeout((() => {
              Vk = !0;
              try {
                ek.abort(VS("AbortError", "PostHog request timed out" + ((Ck = kk.timeout) ? ` after ${Ck}ms` : "")))
              } catch (kk) {
                dk(kk)
              }
              var Ck
            }), kk.timeout)
          }
        }
        let Yk = !1;
        const dk = ek => {
          var Ck;
          Yk || (Yk = !0, Vk && "AbortError" === (null == ek ? void 0 : ek.name) || jV(ek) ? DT.warn(ek) : DT.error(ek), null === (Ck = kk.callback) || void 0 === Ck || Ck.call(kk, {
            statusCode: 0,
            error: ek
          }))
        };
        let uk = 0;
        const Kk = () => {
          pV -= uk, uk = 0, Gk && clearTimeout(Gk.timeout)
        };
        try {
          const ek = cS({
              method: (null == kk ? void 0 : kk.method) || "GET",
              headers: ik,
              referrerPolicy: "strict-origin",
              body: Tk,
              signal: null == Gk ? void 0 : Gk.signal
            }, kk.fetchOptions),
            Xk = null != wk ? wk : lC(Tk) ? 0 : void 0;
          ek.keepalive = "POST" === ek.method && !kk._keepaliveDisabled && !1 !== ek.keepalive && ek.body === Tk && !lC(Xk) && Xk >= 0 && 52428.8 > pV + Xk, ek.keepalive && (uk = Xk, pV += uk), CC(Ck, ek).then((ek => ek.text().then((Ck => {
            var Xk;
            if (Yk) return;
            const Sk = {
              statusCode: ek.status,
              text: Ck
            };
            if (200 === ek.status) try {
              Sk.json = JSON.parse(Ck)
            } catch (kk) {
              DT.error(kk)
            }
            Yk = !0, Kk(), null === (Xk = kk.callback) || void 0 === Xk || Xk.call(kk, Sk, LV((() => ek.headers.get("Retry-After"))))
          })))).catch((kk => {
            Kk(), dk(kk)
          })).finally(Kk)
        } catch (kk) {
          Kk(), dk(kk)
        }
      },
      DV = kk => {
        try {
          var ek;
          const {
            url: Ck,
            encodedBody: Xk
          } = qV(kk), {
            contentType: Sk,
            body: Tk,
            estimatedSize: wk
          } = null != Xk ? Xk : {};
          if (!Tk) return;
          const ik = Tk instanceof Blob ? Tk : new Blob([Tk], {
            type: Sk
          });
          if (Fe.sendBeacon(Ck, ik)) return;
          const Gk = AC(kk.data) ? kk.data : null === (ek = kk.data) || void 0 === ek ? void 0 : ek.batch;
          if (AC(Gk) && Gk.length > 1 && (null != wk ? wk : 0) > 16384) {
            const ek = Math.ceil(Gk.length / 2),
              Ck = ek => AC(kk.data) ? ek : cS(cS({}, kk.data), {}, {
                batch: ek
              });
            return DV(cS(cS({}, kk), {}, {
              data: Ck(Gk.slice(0, ek))
            })), void DV(cS(cS({}, kk), {}, {
              data: Ck(Gk.slice(ek))
            }))
          }
          DT.warn(`Beacon of ~${null!=wk?wk:0} bytes was rejected by the browser, falling back to ${CC?"fetch":"XHR"}`), CC ? hV(cS(cS({}, kk), {}, {
            _keepaliveDisabled: !0
          })) : zV(kk)
        } catch (kk) {
          DT.warn("Beacon send failed", kk)
        }
      },
      EV = (kk, ek, Ck, Xk) => {
        const Sk = "query" === Xk ? "POST" === ek ? "sent_at" : "_" : void 0;
        return ZV(Ck === yG.GZipJS ? fV(kk, "compression") : kk, cS(cS({}, Sk ? {
          [Sk]: Date.now().toString()
        } : {}), Ck === yG.GZipJS ? {} : {
          compression: Ck
        }))
      },
      sV = (() => {
        const kk = [];
        return CC && kk.push({
          transport: "fetch",
          method: hV
        }), XC && kk.push({
          transport: "XHR",
          method: zV
        }), (null == Fe ? void 0 : Fe.sendBeacon) && kk.push({
          transport: "sendBeacon",
          method: DV
        }), kk
      })();
    let IV = !UV && -1 === (null == TC ? void 0 : TC.indexOf("MSIE")) && -1 === (null == TC ? void 0 : TC.indexOf("Mozilla"));

    function tV(kk, ek, Ck) {
      var Xk, Sk, Tk;
      Ck && (ek = cS(cS({}, ek), {}, {
        callback: kk => Ck(kk)
      })), kk.__loaded ? IV ? kk.__request_queue.push(ek) : kk.rateLimiter.isServerRateLimited(ek.batchKey) ? ek.fireCallbackOnDrop && (null === (Sk = ek.callback) || void 0 === Sk || Sk.call(ek, {
        statusCode: 429
      })) : (ek.transport = ek.transport || kk.config.api_transport, ek.headers = cS(cS({}, kk.config.request_headers), ek.headers), ek.compression = "best-available" === ek.compression ? null !== (Xk = kk.compression) && void 0 !== Xk ? Xk : ek.compressionFallback : ek.compression, (lC(kk.config.disable_beacon) ? kk.config.__preview_disable_beacon : kk.config.disable_beacon) && (ek.disableTransport = ["sendBeacon"]), ek.fetchOptions = ek.fetchOptions || kk.config.fetch_options, ((kk, ek) => {
        var Ck, Xk, Sk;
        const Tk = cS(cS({}, kk), {}, {
          callback: null != ek ? ek : ek => {
            var Ck;
            return null === (Ck = kk.callback) || void 0 === Ck ? void 0 : Ck.call(kk, ek)
          }
        });
        Tk.timeout = Tk.timeout || 6e4;
        const wk = null !== (Ck = Tk.transport) && void 0 !== Ck ? Ck : "fetch";
        "sendBeacon" === wk && lC(Tk.compression) && Tk.data && (Tk.compression = yG.Base64), "POST" === Tk.method && Tk.data && ("capture-body" === Tk.timestampMode ? Tk.data = (kk => {
          var ek, Ck;
          const Xk = (AC(kk) ? kk : [kk]).map((kk => cS(cS({}, kk), kk.timestamp instanceof Date && !isNaN(kk.timestamp.getTime()) ? {
              timestamp: kk.timestamp.toISOString()
            } : {}))),
            Sk = Xk[0];
          return {
            api_key: null !== (ek = null == Sk || null === (Ck = Sk.properties) || void 0 === Ck ? void 0 : Ck.token) && void 0 !== ek ? ek : null == Sk ? void 0 : Sk.token,
            batch: Xk,
            sent_at: (new Date).toISOString()
          }
        })(Tk.data) : "body" === Tk.timestampMode && (Tk.data = function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return AC(kk) ? kk.map((kk => cS(cS({}, kk), {}, {
            sent_at: ek
          }))) : cS(cS({}, kk), {}, {
            sent_at: ek
          })
        }(Tk.data))), Tk.url = EV(Tk.url, Tk.method, Tk.compression, Tk.timestampMode);
        const ik = sV.filter((kk => !Tk.disableTransport || !kk.transport || !Tk.disableTransport.includes(kk.transport))),
          Gk = null !== (Xk = null === (Sk = function(kk, ek) {
            for (let Ck = 0; kk.length > Ck; Ck++)
              if (ek(kk[Ck])) return kk[Ck]
          }(ik, (kk => kk.transport === wk))) || void 0 === Sk ? void 0 : Sk.method) && void 0 !== Xk ? Xk : ik[0].method;
        if (!Gk) throw new Error("No available transport method");
        const Vk = kk => {
          try {
            Gk(kk)
          } catch (kk) {
            var ek;
            jV(kk) ? DT.warn(kk) : DT.error(kk), null === (ek = Tk.callback) || void 0 === ek || ek.call(Tk, {
              statusCode: 0,
              error: kk
            })
          }
        };
        "sendBeacon" !== wk && !Tk.preferSyncCompression && Tk.data && Tk.compression === yG.GZipJS && oC && "undefined" != typeof Promise && !nV ? rV(Tk).then((kk => {
          Vk(kk)
        })).catch((ek => {
          if (yo(ek)) return nV = !0, void Vk(cS(cS({}, Tk), {}, {
            compression: void 0,
            url: EV(kk.url, kk.method, void 0, kk.timestampMode)
          }));
          (kk => {
            if (!kk || "object" != typeof kk) return !1;
            const ek = "name" in kk ? String(kk.name) : "";
            return yo(kk) || ek === xo
          })(ek) && (nV = !0), Vk(Tk)
        })) : Vk(Tk)
      })(ek, ((Xk, Sk) => {
        var Tk, wk, ik;
        kk.rateLimiter.checkForLimiting(Xk), 400 > Xk.statusCode || null === (Tk = (wk = kk.config).on_request_error) || void 0 === Tk || Tk.call(wk, Xk), Ck ? Ck(Xk, Sk) : null === (ik = ek.callback) || void 0 === ik || ik.call(ek, Xk)
      }))) : ek.fireCallbackOnDrop && (null === (Tk = ek.callback) || void 0 === Tk || Tk.call(ek, {
        statusCode: 0
      }))
    }
    var WV = class {
      constructor(kk, ek) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = OC((null == ek ? void 0 : ek.flush_interval_ms) || 3e3, 250, 5e3, DT.createLogger("flush interval"), 3e3), this._sendRequest = kk
      }
      enqueue(kk) {
        this._queue.push(kk), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const kk = this._queue.length > 0 ? this._formatQueue() : {},
          ek = Object.values(kk);
        [...ek.filter((kk => 0 === kk.url.indexOf("/e"))), ...ek.filter((kk => 0 !== kk.url.indexOf("/e")))].map((kk => {
          this._sendRequestSafely(cS(cS({}, kk), {}, {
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
          const kk = this._formatQueue();
          for (const ek in kk) this._sendRequestSafely(kk[ek])
        }
      }
      _sendRequestSafely(kk, ek) {
        try {
          this._sendRequest(kk, ek)
        } catch (kk) {
          DT.error(kk)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const kk = {},
          ek = {};
        IT(this._queue, (Ck => {
          var Xk;
          const Sk = Ck,
            Tk = ((Sk ? Sk.batchKey : null) || Sk.url) + (Sk.batchGroup ? `:${Sk.batchGroup}` : "");
          lC(kk[Tk]) && (kk[Tk] = cS(cS({}, Sk), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), ek[Tk] = []), null === (Xk = kk[Tk].data) || void 0 === Xk || Xk.push(Sk.data), Sk.callback && ek[Tk].push(Sk.callback)
        }));
        for (const Ck in ek) {
          const Xk = ek[Ck];
          Xk.length && (kk[Ck].callback = kk => {
            for (const ek of Xk) ek(kk)
          })
        }
        return this._queue = [], kk
      }
    };
    const HV = ["retriesPerformedSoFar"];
    var vV = class {
        constructor(kk) {
          this._instance = kk, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!lC(Ne) && "onLine" in Ne.navigator) {
            if (this._areWeOnline = Ne.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, NT(Ne, "online", this._onlineListener), NT(Ne, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(kk, ek) {
          let {
            retriesPerformedSoFar: Ck
          } = kk, Xk = Zo(kk, HV);
          qC(Ck) && (Xk.url = ZV(Xk.url, {
            retry_count: Ck
          })), tV(this._instance, ek ? cS(cS({}, Xk), {}, {
            transport: ek
          }) : Xk, ((kk, ek) => {
            var Sk;
            if (200 !== kk.statusCode && (400 > kk.statusCode || kk.statusCode >= 500)) {
              if ((0 === kk.statusCode ? 3 : 10) > (null != Ck ? Ck : 0)) return void this._enqueue(cS({
                retriesPerformedSoFar: Ck
              }, Xk), ek);
              0 === kk.statusCode && DT.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Ck?Ck:0} retries.`)
            }
            null === (Sk = Xk.callback) || void 0 === Sk || Sk.call(Xk, kk)
          }))
        }
        _enqueue(kk, ek) {
          const Ck = kk.retriesPerformedSoFar || 0;
          kk.retriesPerformedSoFar = Ck + 1;
          const Xk = Math.max(function(kk) {
              const ek = 3e3 * Math.pow(2, kk),
                Ck = ek / 2,
                Xk = Math.min(18e5, ek),
                Sk = (Math.random() - .5) * (Xk - Ck);
              return Math.ceil(Xk + Sk)
            }(Ck), null != ek ? ek : 0),
            Sk = Date.now() + Xk;
          this._queue.push({
            retryAt: Sk,
            requestOptions: kk
          });
          let Tk = `Enqueued failed request for retry in ${Xk}`;
          navigator.onLine || (Tk += " (Browser is offline)"), DT.warn(Tk), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const kk = Date.now(),
            ek = [],
            Ck = this._queue.filter((Ck => kk > Ck.retryAt || (ek.push(Ck), !1)));
          if (this._queue = ek, Ck.length > 0)
            for (const {
                requestOptions: Xk
              }
              of Ck) this.retriableRequest(Xk)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, lC(Ne) || (this._onlineListener && (Ne.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (Ne.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: kk
            }
            of this._queue) try {
            this._instance._send_request(cS(cS({}, kk), {}, {
              callback: AC(kk.data) ? void 0 : kk.callback,
              transport: "sendBeacon"
            }))
          } catch (Xk) {
            DT.error(Xk)
          }
          this._queue = []
        }
      },
      mV = class {
        constructor(kk) {
          this._instance = kk, this._updateScrollData = () => {
            var kk, ek, Ck, Xk;
            this._context || (this._context = {});
            const Sk = this.scrollElement(),
              Tk = this.scrollY(),
              wk = Sk ? Math.max(0, Sk.scrollHeight - Sk.clientHeight) : 0,
              ik = Tk + ((null == Sk ? void 0 : Sk.clientHeight) || 0),
              Gk = (null == Sk ? void 0 : Sk.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Tk), this._context.maxScrollY = Math.max(Tk, null !== (kk = this._context.maxScrollY) && void 0 !== kk ? kk : 0), this._context.maxScrollHeight = Math.max(wk, null !== (ek = this._context.maxScrollHeight) && void 0 !== ek ? ek : 0), this._context.lastContentY = ik, this._context.maxContentY = Math.max(ik, null !== (Ck = this._context.maxContentY) && void 0 !== Ck ? Ck : 0), this._context.maxContentHeight = Math.max(Gk, null !== (Xk = this._context.maxContentHeight) && void 0 !== Xk ? Xk : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const kk = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), kk
        }
        startMeasuringScrollPosition() {
          NT(Ne, "scroll", this._updateScrollData, {
            capture: !0
          }), NT(Ne, "scrollend", this._updateScrollData, {
            capture: !0
          }), NT(Ne, "resize", this._updateScrollData)
        }
        scrollElement() {
          var kk;
          if (!this._scrollRoot) return null == Ne || null === (kk = Ne.document) || void 0 === kk ? void 0 : kk.documentElement;
          {
            const kk = AC(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Ck of kk) {
              var ek;
              const kk = null == Ne || null === (ek = Ne.document) || void 0 === ek ? void 0 : ek.querySelector(Ck);
              if (kk) return kk
            }
          }
        }
        _scrollPosition(kk) {
          var ek, Ck;
          const Xk = "y" === kk ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const kk = this.scrollElement();
            return kk && kk[Xk] || 0
          }
          return Ne ? "y" === kk ? Ne.scrollY || Ne.pageYOffset || (null === (ek = Ne.document) || void 0 === ek || null === (ek = ek.documentElement) || void 0 === ek ? void 0 : ek.scrollTop) || 0 : Ne.scrollX || Ne.pageXOffset || (null === (Ck = Ne.document) || void 0 === Ck || null === (Ck = Ck.documentElement) || void 0 === Ck ? void 0 : Ck.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const OV = kk => oG(null == kk ? void 0 : kk.config.mask_personal_data_properties, null == kk ? void 0 : kk.config.custom_personal_data_properties, null == kk ? void 0 : kk.config.disable_capture_url_hashes);
    var gV = class {
        constructor(kk, ek, Ck, Xk) {
          this._onSessionIdCallback = kk => {
            const ek = this._getStored();
            if (ek && ek.sessionId === kk) return;
            const Ck = {
              sessionId: kk,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Ae]: Ck
            })
          }, this._instance = kk, this._sessionIdManager = ek, this._persistence = Ck, this._sessionSourceParamGenerator = Xk || OV, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Ae]
        }
        getSetOnceProps() {
          var kk;
          const ek = null === (kk = this._getStored()) || void 0 === kk ? void 0 : kk.props;
          return ek ? "r" in ek ? TG(ek, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: ek.referringDomain,
            $pathname: ek.initialPathName,
            utm_source: ek.utm_source,
            utm_campaign: ek.utm_campaign,
            utm_medium: ek.utm_medium,
            utm_content: ek.utm_content,
            utm_term: ek.utm_term
          } : {}
        }
        getSessionProps() {
          const kk = {};
          return IT(vT(this.getSetOnceProps()), ((ek, Ck) => {
            "$current_url" === Ck && (Ck = "url"), kk[`$session_entry_${QC(Ck)}`] = ek
          })), kk
        }
      },
      NV = class {
        on(kk, ek) {
          return this._events[kk] || (this._events[kk] = []), this._events[kk].push(ek), () => {
            this._events[kk] = this._events[kk].filter((kk => kk !== ek))
          }
        }
        emit(kk, ek) {
          for (const Ck of this._events[kk] || []) Ck(ek);
          for (const Ck of this._events["*"] || []) Ck(kk, ek)
        }
        constructor() {
          this._events = {}
        }
      };
    const BV = ET("[SessionId]"),
      FV = 864e5;
    var kY = class {
      on(kk, ek) {
        return this._eventEmitter.on(kk, ek)
      }
      constructor(kk, ek, Ck) {
        var Xk;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new NV, this._sessionHasBeenIdleTooLong = (kk, ek) => !(!qC(kk) || !qC(ek)) && Math.abs(kk - ek) > this.sessionTimeoutMs, !kk.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === kk.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = kk.config, this._persistence = kk.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = ek || ow, this._windowIdGenerator = Ck || ow;
        const Sk = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * OC(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, BV.createLogger("session_idle_timeout_seconds"), 1800), kk.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Sk + "_window_id", this._primary_window_exists_storage_key = "ph_" + Sk + "_primary_window_exists", this._canUseSessionStorage()) {
          const kk = fw._parse(this._window_id_storage_key),
            ek = fw._parse(this._primary_window_exists_storage_key);
          kk && !ek ? this._windowId = kk : fw._remove(this._window_id_storage_key), fw._set(this._primary_window_exists_storage_key, !0)
        }(null === (Xk = this._config.bootstrap) || void 0 === Xk ? void 0 : Xk.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(kk) {
        return lC(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(kk), this._sessionId && kk(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((ek => ek !== kk))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && fw._is_supported()
      }
      _setWindowId(kk) {
        kk !== this._windowId && (this._windowId = kk, this._canUseSessionStorage() && fw._set(this._window_id_storage_key, kk))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? fw._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(kk) {
        const ek = this._lastPersistedActivityTimestamp;
        return !fC(ek) && !fC(kk) && 5e3 > Math.abs(kk - ek)
      }
      _setSessionId(kk, ek, Ck) {
        const Xk = ek !== this._sessionActivityTimestamp,
          Sk = !(kk !== this._sessionId || Ck !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Ck, this._sessionActivityTimestamp = ek, this._sessionId = kk, Sk && !Xk || Sk && this._isActivityChangeBelowGranularity(ek) || (this._lastPersistedActivityTimestamp = ek, this._persistence.register({
          [Fk]: [ek, kk, Ck]
        }))
      }
      _useCrossTabRefreshHardening() {
        var kk;
        const ek = null === (kk = this._config) || void 0 === kk ? void 0 : kk.persistence_save_debounce_ms;
        return qC(ek) && ek > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Fk) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var kk;
        if (fC(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, ek, Ck] = this._getSessionId();
        ek === this._sessionId && Ck === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Fk]: [this._sessionActivityTimestamp, null !== (kk = this._sessionId) && void 0 !== kk ? kk : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [kk] = this._getSessionId(), ek = qC(kk) ? kk : 0, Ck = qC(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(ek, Ck)
      }
      _isSessionIdleAfterCrossTabRefresh(kk) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(kk, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const kk = this._persistence.props[Fk];
        return AC(kk) && 2 === kk.length && kk.push(kk[0]), kk || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ck = function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Ck = (kk => {
              const ek = kk.replace(/-/g, "");
              if (32 !== ek.length) throw new Error("Not a valid UUID");
              if ("7" !== ek[12]) throw new Error("Not a UUIDv7");
              return parseInt(ek.substring(0, 12), 16)
            })(kk);
            return Ck > ek + 6e4 ? void BV.error("Bootstrap sessionID cannot be in the future") : Ck
          } catch (kk) {
            return void BV.error("Invalid sessionID in bootstrap", kk)
          }
        }(kk);
        return !lC(Ck) && (ek ? this._pendingBootstrapSession = {
          sessionId: kk,
          sessionStartTimestamp: Ck
        } : this._setSessionId(kk, (new Date).getTime(), Ck), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && Ne && (Ne.removeEventListener(He, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && fw._remove(this._primary_window_exists_storage_key)
        }, NT(Ne, He, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Xk = ek || (new Date).getTime(),
          Sk = this._sessionId;
        if (Ck) this._lastCookieSyncTimestamp = Xk;
        else if (fC(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Xk || Xk - this._lastCookieSyncTimestamp >= 1e3) {
          var Tk, wk;
          null === (Tk = (wk = this._persistence).syncCookieProperties) || void 0 === Tk || Tk.call(wk), this._lastCookieSyncTimestamp = Xk
        }
        let [, ik, Gk] = this._getSessionId();
        const Vk = !lC(Sk) && ik !== Sk,
          Yk = this._freshestActivityTimestamp();
        let dk = this._getWindowId();
        const uk = this._pendingBootstrapSession,
          Kk = !!uk && (uk.sessionStartTimestamp > Xk + 6e4 || Xk - uk.sessionStartTimestamp > FV),
          Qk = uk ? Kk : qC(Gk) && Math.abs(Xk - Gk) > FV;
        let Jk = !1,
          Pk = Vk,
          xk = !ik || !!uk;
        const ck = ik;
        let Ak = !xk && !kk && this._sessionHasBeenIdleTooLong(Xk, Yk);
        if (Ak && (Ak = this._isSessionIdleAfterCrossTabRefresh(Xk), Ak || BV.info("cross-tab refresh kept the session alive", {
            sessionId: ik
          }), [, ik, Gk] = this._getSessionId(), Ak || (xk = !ik || !!uk)), xk || Ak || Qk) {
          Pk = !1;
          const kk = uk && !Kk;
          ik = kk ? uk.sessionId : this._sessionIdGenerator(), dk = this._windowIdGenerator(), BV.info("new session ID assigned", {
            sessionId: ik,
            windowId: dk,
            bootstrapped: !!kk,
            changeReason: {
              noSessionId: xk,
              activityTimeout: Ak,
              sessionPastMaximumLength: Qk
            }
          }), Gk = kk ? uk.sessionStartTimestamp : Xk, this._pendingBootstrapSession = void 0, Jk = !0
        } else dk || (dk = this._windowIdGenerator(), Jk = !0), Pk = Pk || ik !== ck, Pk && (BV.info("adopted cross-tab session id", {
          sessionId: ik,
          windowId: dk
        }), Jk = !0);
        const yk = qC(Yk) && kk && !Qk ? Yk : Xk,
          Uk = qC(Gk) ? Gk : (new Date).getTime();
        this._setWindowId(dk), this._setSessionId(ik, yk, Uk), kk || this._resetIdleTimer();
        const Rk = {
          noSessionId: xk,
          activityTimeout: Ak,
          sessionPastMaximumLength: Qk,
          crossTabAdoption: Pk
        };
        return Jk && this._sessionIdChangedHandlers.forEach((kk => kk(ik, dk, Rk))), {
          sessionId: ik,
          windowId: dk,
          sessionStartTimestamp: Uk,
          changeReason: Jk ? Rk : void 0,
          lastActivityTimestamp: Yk
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const kk = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: kk
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const eY = function(kk, ek) {
      if (!kk) return !1;
      const Ck = kk.userAgent;
      if (Ck && mC(Ck, ek)) return !0;
      try {
        const Ck = null == kk ? void 0 : kk.userAgentData;
        if ((null == Ck ? void 0 : Ck.brands) && Ck.brands.some((kk => mC(null == kk ? void 0 : kk.brand, ek)))) return !0
      } catch (kk) {}
      return !!kk.webdriver
    };

    function CY() {
      return (CY = WC((function*() {
        const kk = null == Fe ? void 0 : Fe.userAgentData;
        if (null == kk ? void 0 : kk.getHighEntropyValues) try {
          const ek = yield kk.getHighEntropyValues(["model"]), Ck = null == ek ? void 0 : ek.model;
          return pC(Ck) && Ck.length > 0 ? Ck : void 0
        } catch (kk) {
          return void DT.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", kk)
        }
      }))).apply(this, arguments)
    }

    function XY(kk, ek) {
      let Ck = `$survey_${ek}/${kk.id}`;
      return kk.current_iteration && kk.current_iteration > 0 && (Ck = `$survey_${ek}/${kk.id}/${kk.current_iteration}`), Ck
    }

    function SY(kk) {
      var ek;
      return !!(null === (ek = kk.conditions) || void 0 === ek || null === (ek = ek.events) || void 0 === ek || null === (ek = ek.values) || void 0 === ek ? void 0 : ek.length)
    }
    const oY = (kk, ek) => {
        if (!(kk => {
            try {
              new RegExp(kk)
            } catch (kk) {
              return !1
            }
            return !0
          })(ek)) return !1;
        try {
          return new RegExp(ek).test(kk)
        } catch (kk) {
          return !1
        }
      },
      TY = kk => kk.toLowerCase(),
      wY = {
        exact: (kk, ek) => ek.some((ek => kk.some((kk => ek === kk)))),
        is_not: (kk, ek) => ek.every((ek => kk.every((kk => ek !== kk)))),
        regex: (kk, ek) => ek.some((ek => kk.some((kk => oY(ek, kk))))),
        not_regex: (kk, ek) => ek.every((ek => kk.every((kk => !oY(ek, kk))))),
        icontains: (kk, ek) => ek.map(TY).some((ek => kk.map(TY).some((kk => ek.includes(kk))))),
        not_icontains: (kk, ek) => ek.map(TY).every((ek => kk.map(TY).every((kk => !ek.includes(kk))))),
        gt: (kk, ek) => ek.some((ek => {
          const Ck = parseFloat(ek);
          return !isNaN(Ck) && kk.some((kk => Ck > parseFloat(kk)))
        })),
        lt: (kk, ek) => ek.some((ek => {
          const Ck = parseFloat(ek);
          return !isNaN(Ck) && kk.some((kk => Ck < parseFloat(kk)))
        }))
      };

    function iY(kk, ek) {
      return !kk || Object.entries(kk).every((kk => {
        let [Ck, Xk] = kk;
        const Sk = null == ek ? void 0 : ek[Ck];
        if (null == Sk) return !1;
        const Tk = wY[Xk.operator];
        return !!Tk && Tk(Xk.values.map(String), [String(Sk)])
      }))
    }

    function GY(kk, ek, Ck) {
      return Ii({
        distinct_id: kk,
        userPropertiesToSet: ek,
        userPropertiesToSetOnce: Ck
      })
    }
    const VY = "custom",
      YY = "i.posthog.com",
      dY = /^\/static\//,
      uY = ["/s/", "/e/", "/i/"];
    var KY = class {
      constructor(kk) {
        this._regionCache = {}, this.instance = kk
      }
      get apiHost() {
        const kk = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === kk ? "https://us.i.posthog.com" : kk
      }
      get flagsApiHost() {
        const kk = this.instance.config.flags_api_host;
        return kk ? kk.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var kk;
        let ek = null === (kk = this.instance.config.ui_host) || void 0 === kk ? void 0 : kk.replace(/\/$/, "");
        return ek || (ek = this.apiHost.replace(`.${YY}`, ".posthog.com")), "https://app.posthog.com" === ek ? "https://us.posthog.com" : ek
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : VY), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(kk) {
        if (!dY.test(kk)) return;
        const ek = this.instance.config.asset_host;
        return "string" == typeof ek && ek.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(kk) {
        const ek = ti(kk);
        return ek ? ek.protocol + "//" + ek.host + ek.pathname : void 0
      }
      _prepareEndpoint(kk, ek, Ck) {
        if ("ui" === kk) return Ck;
        let Xk = Ck;
        const Sk = this.instance.config.rewriteRequestPath;
        if (Sk) {
          var Tk;
          const kk = (null === (Tk = ti(Ck)) || void 0 === Tk ? void 0 : Tk.href) || Ck;
          Xk = Sk(new URL(kk)).toString()
        }
        if (Sk && "api" === kk && uY.some((kk => 0 === ek.indexOf(kk)))) {
          const kk = this._urlKey(Xk);
          if (kk) {
            const ek = this.apiHost;
            let Ck = this._ingestionEndpoints;
            (null == Ck ? void 0 : Ck.apiHost) === ek && Ck.rewriteRequestPath === Sk || (Ck = {
              apiHost: ek,
              rewriteRequestPath: Sk,
              urls: new Set
            }, this._ingestionEndpoints = Ck), Ck.urls.add(kk)
          }
        }
        return Xk
      }
      isIngestionEndpoint(kk) {
        const ek = this._ingestionEndpoints,
          Ck = this._urlKey(kk);
        return (null == ek ? void 0 : ek.apiHost) === this.apiHost && ek.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Ck && ek.urls.has(Ck)
      }
      endpointFor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (ek && (ek = "/" === ek[0] ? ek : `/${ek}`), "ui" === kk) return this._prepareEndpoint(kk, ek, this.uiHost + ek);
        if ("flags" === kk) return this._prepareEndpoint(kk, ek, this.flagsApiHost + ek);
        if ("assets" === kk) {
          const Ck = this._staticAssetHostOverride(ek);
          if (Ck) return this._prepareEndpoint(kk, ek, `${Ck}${ek}`)
        }
        if (this.region === VY) return this._prepareEndpoint(kk, ek, this.apiHost + ek);
        const Ck = YY + ek;
        switch (kk) {
          case "assets":
            return this._prepareEndpoint(kk, ek, `https://${this.region}-assets.${Ck}`);
          case "api":
            return this._prepareEndpoint(kk, ek, `https://${this.region}.${Ck}`)
        }
      }
    };
    const QY = ET("[Surveys]"),
      JY = kk => {
        try {
          const ek = (kk => ((kk, ek) => `seenSurvey_${function(kk){return kk.current_iteration&&kk.current_iteration>0?`${kk.id}_${kk.current_iteration}`:kk.id}(ek)}`)(0, kk))(kk);
          if (localStorage.getItem(ek)) return;
          localStorage.setItem(ek, "true")
        } catch (kk) {
          QY.error("Failed to persist survey seen state", kk)
        }
      },
      PY = [lG, nG, pG],
      xY = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: MG
      },
      cY = ET("[PostHog ExternalIntegrations]"),
      AY = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var yY = class {
      constructor(kk) {
        this._instance = kk
      }
      _loadScript(kk, ek) {
        var Ck, Xk;
        null === (Ck = iC.__PosthogExtensions__) || void 0 === Ck || null === (Xk = Ck.loadExternalDependency) || void 0 === Xk || Xk.call(Ck, this._instance, kk, (kk => {
          if (kk) return cY.error("failed to load script", kk);
          ek()
        }))
      }
      startIfEnabledOrStop() {
        var kk;
        for (const [Sk, Tk] of Object.entries(null !== (kk = this._instance.config.integrations) && void 0 !== kk ? kk : {})) {
          var ek, Ck, Xk;
          Tk && !(null === (ek = iC.__PosthogExtensions__) || void 0 === ek || null === (ek = ek.integrations) || void 0 === ek ? void 0 : ek[Sk]) && this._loadScript(AY[Sk], (() => {
            var kk;
            null === (kk = iC.__PosthogExtensions__) || void 0 === kk || null === (kk = kk.integrations) || void 0 === kk || null === (kk = kk[Sk]) || void 0 === kk || kk.start(this._instance)
          })), !Tk && (null === (Ck = iC.__PosthogExtensions__) || void 0 === Ck || null === (Ck = Ck.integrations) || void 0 === Ck ? void 0 : Ck[Sk]) && (null === (Xk = iC.__PosthogExtensions__) || void 0 === Xk || null === (Xk = Xk.integrations) || void 0 === Xk || null === (Xk = Xk[Sk]) || void 0 === Xk || Xk.stop())
        }
      }
    };
    const UY = "autocapture",
      RY = "featureFlags",
      lY = "logs",
      pY = "surveys";
    var nY = class {
        constructor(kk) {
          this._instance = kk
        }
        initialize() {}
        get(kk) {
          const ek = this._instance.persistence;
          if ("string" == typeof kk) return null == ek ? void 0 : ek.get_property(kk);
          const Ck = {};
          for (const Xk of kk) {
            const kk = null == ek ? void 0 : ek.get_property(Xk);
            lC(kk) || (Ck[Xk] = kk)
          }
          return Ck
        }
        set(kk, ek) {
          var Ck;
          null === (Ck = this._instance.persistence) || void 0 === Ck || Ck.register("string" == typeof kk ? {
            [kk]: ek
          } : kk)
        }
        remove(kk) {
          var ek;
          null === (ek = this._instance.persistence) || void 0 === ek || ek.unregister(kk)
        }
      },
      fY = class {
        constructor(kk) {
          this.instance = kk, this._logger = DT, this.kv = new nY(kk), this.onEvent = kk => LG(this.instance._addCaptureHook(((ek, Ck) => {
            if (Ck) try {
              kk({
                event: ek,
                properties: Ck.properties
              })
            } catch (kk) {
              this._logger.error("Browser extension event listener failed", kk)
            }
          }))), this.onRemoteConfig = kk => {
            const ek = ek => {
                try {
                  kk(ek)
                } catch (kk) {
                  this._logger.error("Browser extension remote config listener failed", kk)
                }
              },
              Ck = this.instance._internalEventEmitter.on("extensionsRemoteConfig", ek);
            return this.instance._lastRemoteConfig && ek(this.instance._lastRemoteConfig), LG(Ck)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var kk;
          return null !== (kk = this.instance.get_property("$device_id")) && void 0 !== kk ? kk : this.distinctId
        }
        get deviceId() {
          const kk = this.instance.get_property(pk);
          return "string" == typeof kk ? kk : void 0
        }
        get library() {
          return {
            name: Tk.LIB_NAME,
            version: Tk.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var kk, ek;
          return null !== (kk = null === (ek = this.instance.persistence) || void 0 === ek ? void 0 : ek.get_initial_props()) && void 0 !== kk ? kk : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var kk, ek, Ck, Xk, Sk;
            const Tk = null === (kk = this.instance.sessionManager) || void 0 === kk ? void 0 : kk.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (ek = null == Tk ? void 0 : Tk.sessionId) && void 0 !== ek ? ek : "",
              windowId: null !== (Ck = null == Tk ? void 0 : Tk.windowId) && void 0 !== Ck ? Ck : "",
              sessionStartTimestamp: null !== (Xk = null == Tk ? void 0 : Tk.sessionStartTimestamp) && void 0 !== Xk ? Xk : 0,
              lastActivityTimestamp: null !== (Sk = null == Tk ? void 0 : Tk.lastActivityTimestamp) && void 0 !== Sk ? Sk : 0
            }
          } catch (kk) {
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
          return yC(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(kk) {
          let ek;
          switch (kk) {
            case RY:
            case "featureFlagsCommon":
              ek = this.instance.featureFlags;
              break;
            case lY:
              ek = this.instance.logs;
              break;
            case pY:
              ek = this.instance.surveys;
              break;
            case UY:
              ek = this.instance.autocapture
          }
          return ek
        }
        capture(kk, ek, Ck) {
          Ck ? this.instance.capture(kk, ek, {
            timestamp: Ck.timestamp,
            uuid: Ck.uuid,
            $set: Ck.set,
            $set_once: Ck.setOnce
          }) : this.instance.capture(kk, ek)
        }
        registerDynamicEventProperties(kk) {
          return LG(this.instance._registerExtensionEventProperties(kk))
        }
        sendRequest(kk) {
          var ek = this;
          return WC((function*(kk) {
            let Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Xk;
            const Sk = null !== (Xk = Ck.target) && void 0 !== Xk ? Xk : "api",
              Tk = ek.instance.requestRouter.endpointFor(Sk, kk),
              wk = "api" === Sk && "/i/v1/logs" === kk,
              ik = {
                method: Ck.method,
                url: Ck.query ? ZV(Tk, Ck.query) : Tk,
                data: Ck.body,
                headers: Ck.headers,
                timeout: Ck.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Ck.transport,
                compression: Ck.compression,
                compressionFallback: "flags" === Ck.target && "best-available" === Ck.compression ? VC.Base64 : void 0,
                timestampMode: Ck.sentAt
              };
            return wk && (ik.batchKey = "logs"), "sendBeacon" === Ck.transport ? (ek.instance._send_request(ik), {
              statusCode: 202
            }) : new Promise((kk => {
              ik.callback = kk, ek.instance._send_request(ik)
            }))
          })).apply(this, arguments)
        }
      };
    const ZY = {};
    let aY = 0;
    const qY = () => {},
      bY = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      rY = "Surveys module not available",
      MY = "sanitize_properties is deprecated. Use before_send instead",
      jY = "Invalid value for property_denylist config: ",
      LY = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      zY = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      hY = kk => "$" === kk.charAt(0) && !uC(zY, kk),
      DY = /^[A-Za-z0-9_-]{1,400}$/,
      EY = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      sY = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      IY = ["token", "distinct_id", fe],
      tY = "posthog",
      WY = kk => {
        const ek = {};
        return kk && "unset" !== kk ? ("2025-11-30" > kk || (ek.strictMinimumDuration = !0), "2026-05-30" > kk || (ek.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > kk || (ek.streamNetworkBody = !0), "2026-08-30" > kk || (ek.captureJsonLd = !0), ek) : ek
      },
      HY = kk => {
        var ek;
        return cS({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: gT(null == kC ? void 0 : kC.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: qY,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != kk ? kk : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: eC && pC(null == eC ? void 0 : eC.search) && -1 !== eC.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == Ne || null === (ek = Ne.location) || void 0 === ek ? void 0 : ek.protocol),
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
          on_request_error(kk) {
            DT.error("Bad HTTP status: " + kk.statusCode + " " + kk.text)
          },
          get_device_id: kk => kk,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: We,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: qY
        }, (kk => ({
          rageclick: kk && kk >= "2026-05-30" ? {
            content_ignorelist: Ow,
            ignore_text_selection: !0
          } : !kk || "2025-11-30" > kk || {
            content_ignorelist: !0
          },
          capture_pageview: !kk || "2025-05-24" > kk || "history_change",
          session_recording: WY(kk),
          external_scripts_inject_target: kk && kk >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: kk && kk >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: kk && kk >= "2026-05-30" ? 250 : 0,
          split_storage: !(!kk || "2026-05-30" > kk),
          detect_google_search_app: !(!kk || "2026-05-30" > kk),
          disable_capture_url_hashes: !(!kk || "2026-06-25" > kk),
          cookieWinsOnConflict: !(!kk || "unset" === kk || "2026-08-29" > kk)
        }))(kk))
      },
      vY = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      mY = kk => {
        const ek = {};
        for (const [Sk, Tk] of vY) lC(kk[Sk]) || (ek[Tk] = kk[Sk]);
        const Ck = tT({}, ek, kk),
          Xk = kk.__preview_external_dependency_versioned_paths;
        return lC(Xk) || (lC(kk.strict_script_versioning) && (Ck.strict_script_versioning = !!Xk), pC(Xk) && lC(kk.asset_host) && (Ck.asset_host = Xk)), AC(kk.property_blacklist) && (lC(kk.property_denylist) ? Ck.property_denylist = kk.property_blacklist : AC(kk.property_denylist) ? Ck.property_denylist = [...kk.property_blacklist, ...kk.property_denylist] : DT.error(jY + kk.property_denylist)), Ck
      };
    var OY = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(kk) {
          DT.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = kk
        }
      },
      gY = class kk {
        _removeExtension(kk) {
          if (!kk) return;
          const ek = this._extensions.indexOf(kk); - 1 !== ek && this._extensions.splice(ek, 1)
        }
        _replaceExtension(kk, ek) {
          var Ck;
          return this._removeExtension(kk), this._extensions.push(ek), null === (Ck = ek.initialize) || void 0 === Ck || Ck.call(ek), ek
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const kk = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!kk && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let ek, Ck, Xk;
          kk ? (ek = `persistence is set to '${this.config.persistence}'`, Ck = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Xk = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (ek = "persistence is disabled (disable_persistence is true)", Ck = "on every page load", Xk = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${ek} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Ck}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Xk}`)
        }
        _syncCookielessIdentity() {
          const kk = this.persistence;
          if (!kk || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || kk.load(!0);
          const ek = this.get_distinct_id();
          if (!ek || "$posthog_cookieless" === ek) {
            const ek = this.config.get_device_id(ow());
            this.register({
              distinct_id: ek,
              $device_id: ek
            }), kk.set_property(ce, Ie)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var kk, ek;
          return null !== (kk = null === (ek = this.featureFlags) || void 0 === ek ? void 0 : ek.hasLoadedFlags) && void 0 !== kk && kk
        }
        get flagsEndpointWasHit() {
          var kk, ek;
          return null !== (kk = null === (ek = this.featureFlags) || void 0 === ek ? void 0 : ek.hasLoadedFlags) && void 0 !== kk && kk
        }
        constructor() {
          var ek;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new OY, this._personProcessingSetOncePropertiesSent = !1, this.version = Tk.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new NV, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = HY(), this.SentryIntegration = qi, this.sentryIntegration = kk => function(kk, ek) {
            const Ck = ai(kk, ek);
            return {
              name: Zi,
              processEvent: kk => Ck(kk)
            }
          }(this, kk), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new mV(this), this.pageViewManager = new bi(this), this.rateLimiter = new sG(this), this.requestRouter = new KY(this), this.consent = new Zw(this), this.externalIntegrations = new yY(this);
          const Ck = null !== (ek = kk.__defaultExtensionClasses) && void 0 !== ek ? ek : {};
          this.featureFlags = Ck.featureFlags && new Ck.featureFlags(this), this.toolbar = Ck.toolbar && new Ck.toolbar(this), this.surveys = Ck.surveys && new Ck.surveys(this), this.conversations = Ck.conversations && new Ck.conversations(this), this.logs = Ck.logs && new Ck.logs(this), this.metrics = Ck.metrics && new Ck.metrics(this), this.experiments = Ck.experiments && new Ck.experiments(this), this.exceptions = Ck.exceptions && new Ck.exceptions(this), this.people = {
            set: (kk, ek, Ck) => {
              const Xk = pC(kk) ? {
                [kk]: ek
              } : kk;
              this.setPersonProperties(Xk), null == Ck || Ck({})
            },
            set_once: (kk, ek, Ck) => {
              const Xk = pC(kk) ? {
                [kk]: ek
              } : kk;
              this.setPersonProperties(void 0, Xk), null == Ck || Ck({})
            }
          }, this.on("eventCaptured", (kk => DT.info(`send "${null==kk?void 0:kk.event}"`, kk)))
        }
        init(ek, Ck, Xk) {
          if (Xk && Xk !== tY) {
            var Sk;
            const Tk = null !== (Sk = ZY[Xk]) && void 0 !== Sk ? Sk : new kk;
            return Tk._init(ek, Ck, Xk), ZY[Xk] = Tk, ZY[tY][Xk] = Tk, Tk
          }
          return this._init(ek, Ck, Xk)
        }
        _init(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ck = arguments.length > 2 ? arguments[2] : void 0;
          var Xk, Sk, wk;
          const ik = pC(kk) ? kk.trim() : "";
          if (!ik) return DT.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Gk;
          if (this.__loaded) return ik !== (null === (Gk = this.config) || void 0 === Gk ? void 0 : Gk.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${ik}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = HY(ek.defaults), ek.debug = this._checkLocalStorageForDebug(ek.debug), this._originalUserConfig = ek, this._triggered_notifs = [], ek.person_profiles ? this._initialPersonProfilesConfig = ek.person_profiles : ek.process_person && (this._initialPersonProfilesConfig = ek.process_person);
          const Vk = HY(ek.defaults),
            Yk = mY(ek),
            dk = tT({}, Vk, Yk, {
              name: Ck,
              token: ik
            });
          UC(Vk.rageclick) && UC(Yk.rageclick) && (dk.rageclick = tT({}, Vk.rageclick, Yk.rageclick)), UC(Vk.session_recording) && UC(Yk.session_recording) && (dk.session_recording = tT({}, Vk.session_recording, Yk.session_recording)), this.set_config(dk), this.config.on_xhr_error && DT.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = ek.disable_compression ? void 0 : yG.GZipJS;
          const uk = this._is_persistence_disabled(),
            Kk = !this._inCookielessMode();
          if (this.persistence = new AG(this.config, uk, !0, Kk), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new AG(cS(cS({}, this.config), {}, {
              persistence: "sessionStorage"
            }), uk, !1, Kk), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !uk && fw._is_supported()) {
            const kk = fw._parse(this._sessionRegisteredPropertiesStorageKey);
            AC(kk) && kk.forEach((kk => {
              pC(kk) && this._sessionRegisteredPropKeys.add(kk)
            }))
          } else fw._remove(this._sessionRegisteredPropertiesStorageKey);
          const Qk = cS({}, this.persistence.props),
            Jk = cS({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new WV(((kk, ek) => this._send_retriable_request(kk, ek)), this.config.request_queue_config), this._retryQueue = new vV(this), this.__request_queue = [];
          const Pk = this._inCookielessMode();
          Pk || (this.sessionManager = new kY(this), this.sessionPropsManager = new gV(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((kk, ek, Ck) => {
            ((null == Ck ? void 0 : Ck.activityTimeout) || (null == Ck ? void 0 : Ck.sessionPastMaximumLength) || (null == Ck ? void 0 : Ck.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (DT.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Pk)
          }), 0)) : (DT.info("Initializing extensions synchronously"), this._initExtensions(Pk)), Tk.DEBUG = Tk.DEBUG || this.config.debug, Tk.DEBUG && DT.info("Starting in debug mode", {
            this: this,
            config: ek,
            thisC: cS({}, this.config),
            p: Qk,
            s: Jk
          }), this.config.identity_distinct_id && !(null === (Xk = ek.bootstrap) || void 0 === Xk ? void 0 : Xk.distinctID) && (ek.bootstrap = cS(cS({}, ek.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const xk = null === (Sk = ek.bootstrap) || void 0 === Sk ? void 0 : Sk.distinctID;
          if (this._hasStableInitialDistinctId = !!xk && !nC(xk), null === (wk = ek.bootstrap) || void 0 === wk ? void 0 : wk.distinctID) {
            const kk = ek.bootstrap.distinctID,
              Ck = this.get_distinct_id(),
              Xk = this.persistence.get_property(ce);
            if (ek.bootstrap.isIdentifiedID && null != Ck && Ck !== kk && "anonymous" === Xk) this.identify(kk);
            else if (ek.bootstrap.isIdentifiedID && null != Ck && Ck !== kk && "identified" === Xk) DT.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Ck = this.config.get_device_id(ow()),
                Xk = ek.bootstrap.isIdentifiedID ? Ck : kk;
              this.persistence.set_property(ce, ek.bootstrap.isIdentifiedID ? te : Ie), this.register({
                distinct_id: kk,
                $device_id: Xk
              })
            }
          }
          if (Pk) this.register_once({
            distinct_id: ne,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const kk = this.config.get_device_id(ow());
            this.register_once({
              distinct_id: kk,
              $device_id: kk
            }, ""), this.persistence.set_property(ce, Ie)
          }
          return NT(Ne, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), NT(Ne, "pageshow", (() => {
            var kk;
            this._isPageUnloading = !1, this._isShutdown || null === (kk = this._retryQueue) || void 0 === kk || kk.resume()
          })), ek.segment ? fi(this, (() => this._loaded())) : this._loaded(), yC(this.config._onCapture) && this.config._onCapture !== qY && (DT.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (kk => this.config._onCapture(kk.event, kk)))), this.config.ip && DT.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return CY.apply(this, arguments)
          }().then((kk => {
            kk && this.register({
              [nk]: kk
            })
          })).catch(qY), this
        }
        _isSharedExtension(kk) {
          const ek = kk;
          return pC(ek.name) && yC(ek.setup)
        }
        _enrollExtension(kk, ek) {
          var Ck = this;
          this._isSharedExtension(kk) ? ek.push(WC((function*() {
            try {
              yield kk.setup(Ck._getBrowserClientAdapter())
            } catch (Ck) {
              DT.error(`Failed to set up extension "${kk.name}"`, Ck);
              try {
                var ek;
                yield null === (ek = kk.dispose) || void 0 === ek ? void 0 : ek.call(kk)
              } catch (ek) {
                DT.error(`Failed to dispose extension "${kk.name}"`, ek)
              }
            }
          }))) : this._extensions.push(kk)
        }
        _enrollFeatureFlags() {
          var ek, Ck, Xk, Sk = this;
          const Tk = null !== (ek = null === (Ck = this.config.__extensionClasses) || void 0 === Ck ? void 0 : Ck.featureFlags) && void 0 !== ek ? ek : null === (Xk = kk.__defaultExtensionClasses) || void 0 === Xk ? void 0 : Xk.featureFlags;
          var wk, ik, Gk;
          if (Tk)
            if (this.featureFlags && this.featureFlags instanceof Tk || (null === (wk = this._featureFlagsReloadingUnsubscribe) || void 0 === wk || wk.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Tk(this)), yC(this.featureFlags.onReloading) && yC(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const kk = this.featureFlags;
                WC((function*() {
                  try {
                    yield kk.setup(Sk._getBrowserClientAdapter())
                  } catch (ek) {
                    DT.error("Failed to set up feature flags", ek);
                    const Xk = Sk._featureFlagsReloadingUnsubscribe;
                    Sk._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Xk || Xk()
                    } catch (kk) {
                      DT.error("Failed to unsubscribe feature flag reloading", kk)
                    }
                    try {
                      yield kk.dispose()
                    } catch (kk) {
                      DT.error("Failed to dispose feature flags", kk)
                    }
                  }
                }))()
              }
            } else null === (ik = (Gk = this.featureFlags).initialize) || void 0 === ik || ik.call(Gk)
        }
        _initExtensions(ek) {
          const Ck = performance.now(),
            Xk = cS(cS({}, kk.__defaultExtensionClasses), this.config.__extensionClasses),
            Sk = [];
          var Tk, wk, ik, Gk, Vk, Yk, dk, uk;
          Xk.exceptions && this._extensions.push(this.exceptions = null !== (Tk = this.exceptions) && void 0 !== Tk ? Tk : new Xk.exceptions(this)), Xk.historyAutocapture && this._extensions.push(this.historyAutocapture = new Xk.historyAutocapture(this)), Xk.tracingHeaders && this._extensions.push(this.tracingHeaders = new Xk.tracingHeaders(this)), Xk.siteApps && this._extensions.push(this.siteApps = new Xk.siteApps(this)), Xk.sessionRecording && !ek && this._extensions.push(this.sessionRecording = new Xk.sessionRecording(this)), this.config.disable_scroll_properties || Sk.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Xk.autocapture && this._enrollExtension(this.autocapture = new Xk.autocapture(this), Sk), Xk.surveys && this._enrollExtension(this.surveys = null !== (wk = this.surveys) && void 0 !== wk ? wk : new Xk.surveys(this), Sk), Xk.logs && this._enrollExtension(this.logs = null !== (ik = this.logs) && void 0 !== ik ? ik : new Xk.logs(this), Sk), Xk.metrics && this._extensions.push(this.metrics = null !== (Gk = this.metrics) && void 0 !== Gk ? Gk : new Xk.metrics(this)), Xk.conversations && this._extensions.push(this.conversations = null !== (Vk = this.conversations) && void 0 !== Vk ? Vk : new Xk.conversations(this)), Xk.productTours && this._extensions.push(this.productTours = new Xk.productTours(this)), Xk.heatmaps && this._extensions.push(this.heatmaps = new Xk.heatmaps(this)), Xk.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Xk.webVitalsAutocapture(this)), Xk.exceptionObserver && this._extensions.push(this.exceptionObserver = new Xk.exceptionObserver(this)), Xk.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Xk.deadClicksAutocapture(this, Ri)), Xk.toolbar && this._extensions.push(this.toolbar = null !== (Yk = this.toolbar) && void 0 !== Yk ? Yk : new Xk.toolbar(this)), Xk.experiments && this._extensions.push(this.experiments = null !== (dk = this.experiments) && void 0 !== dk ? dk : new Xk.experiments(this)), Xk.webMCP && this._extensions.push(this.webMCP = null !== (uk = this.webMCP) && void 0 !== uk ? uk : new Xk.webMCP(this)), this._extensions.forEach((kk => {
            kk.initialize && Sk.push((() => {
              var ek;
              null === (ek = kk.initialize) || void 0 === ek || ek.call(kk)
            }))
          })), Sk.push((() => {
            if (this._pendingRemoteConfig) {
              const kk = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((ek => {
                var Ck;
                return null === (Ck = ek.onRemoteConfig) || void 0 === Ck ? void 0 : Ck.call(ek, kk)
              }))
            }
          })), this._processInitTaskQueue(Sk, Ck)
        }
        _processInitTaskQueue(kk, ek) {
          for (; kk.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - ek >= 30 && kk.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(kk, ek)
            }), 0));
            const Ck = kk.shift();
            if (Ck) try {
              Ck()
            } catch (kk) {
              DT.error("Error initializing extension:", kk)
            }
          }
          const Ck = Math.round(performance.now() - ek);
          this.register_for_session({
            [Ze]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [ae]: Ck
          }), this.config.__preview_deferred_init_extensions && DT.info(`PostHog extensions initialized (${Ck}ms)`)
        }
        _onRemoteConfig(kk) {
          if (!kC || !kC.body) return DT.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(kk)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = kk), this._lastRemoteConfig = kk, this.compression = void 0, kk.ok) {
            var ek;
            const Ck = kk.config;
            Ck.supportedCompression && !this.config.disable_compression && (this.compression = uC(Ck.supportedCompression, yG.GZipJS) ? yG.GZipJS : uC(Ck.supportedCompression, yG.Base64) ? yG.Base64 : void 0), (null === (ek = Ck.analytics) || void 0 === ek ? void 0 : ek.endpoint) && (this.analyticsDefaultEndpoint = Ck.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : We
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", kk), this._extensions.forEach((ek => {
            var Ck;
            return null === (Ck = ek.onRemoteConfig) || void 0 === Ck ? void 0 : Ck.call(ek, kk)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (kk) {
            DT.critical("`loaded` function failed", kk)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == eC ? void 0 : eC.hostname)) {
            const kk = eC.hostname,
              ek = this.config.internal_or_test_user_hostname;
            ("string" == typeof ek ? kk === ek : ek.test(kk)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new tG(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var kk;
          this.is_capturing() && this.config.request_batching && (null === (kk = this._requestQueue) || void 0 === kk || kk.enable())
        }
        _dom_loaded() {
          this.is_capturing() && sT(this.__request_queue, (kk => this._send_retriable_request(kk))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var kk, ek, Ck, Xk, Sk, Tk;
          this._isPageUnloading = !0, null === (kk = this.surveys) || void 0 === kk || null === (ek = kk.handlePageUnload) || void 0 === ek || ek.call(kk), null === (Ck = this.metrics) || void 0 === Ck || Ck.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(me), null === (Xk = this.logs) || void 0 === Xk || Xk.flushLogs("sendBeacon"), null === (Sk = this._requestQueue) || void 0 === Sk || Sk.unload(), null === (Tk = this._retryQueue) || void 0 === Tk || Tk.unload()) : this._shouldCapturePageleave() && this.capture(me, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(kk) {
          tV(this, kk)
        }
        _send_retriable_request(kk, ek) {
          this._retryQueue ? this._retryQueue.retriableRequest(kk, ek) : this._send_request(ek ? cS(cS({}, kk), {}, {
            transport: ek
          }) : kk)
        }
        _execute_array(kk) {
          aY++;
          try {
            let ek;
            const Ck = [],
              Xk = [],
              Sk = [];
            sT(kk, (kk => {
              if (kk)
                if (ek = kk[0], AC(ek)) Sk.push(kk);
                else if (yC(kk)) try {
                kk.call(this)
              } catch (ek) {
                DT.error("Error executing queued PostHog call", kk, ek)
              } else AC(kk) && "alias" === ek ? Ck.push(kk) : AC(kk) && -1 !== ek.indexOf("capture") && yC(this[ek]) ? Sk.push(kk) : Xk.push(kk)
            }));
            const Tk = function(kk, ek) {
              sT(kk, (function(kk) {
                try {
                  if (AC(kk[0])) {
                    let Ck = ek;
                    IT(kk, (function(kk) {
                      Ck = Ck[kk[0]].apply(Ck, kk.slice(1))
                    }))
                  } else ek[kk[0]].apply(ek, kk.slice(1))
                } catch (ek) {
                  DT.error("Error executing queued PostHog call", kk, ek)
                }
              }))
            };
            Tk(Ck, this), Tk(Xk, this), Tk(Sk, this)
          } finally {
            aY--
          }
        }
        push(ek) {
          if (aY > 0 && AC(ek) && pC(ek[0])) {
            const Ck = kk.prototype[ek[0]];
            yC(Ck) && Ck.apply(this, ek.slice(1))
          } else this._execute_array([ek])
        }
        get _facebookClickIdChannel() {
          return {
            property: ak,
            persistenceKey: qk,
            cookieName: "_fbc",
            pattern: EY,
            register: (kk, ek) => {
              var Ck;
              return null === (Ck = this.persistence) || void 0 === Ck ? void 0 : Ck.register({
                [qk]: {
                  value: kk,
                  delivered: ek
                }
              })
            },
            unregister: () => {
              var kk;
              return null === (kk = this.persistence) || void 0 === kk ? void 0 : kk.unregister(qk)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: bk,
            persistenceKey: rk,
            cookieName: "_fbp",
            pattern: sY,
            register: (kk, ek) => {
              var Ck;
              return null === (Ck = this.persistence) || void 0 === Ck ? void 0 : Ck.register({
                [rk]: {
                  value: kk,
                  delivered: ek
                }
              })
            },
            unregister: () => {
              var kk;
              return null === (kk = this.persistence) || void 0 === kk ? void 0 : kk.unregister(rk)
            }
          }
        }
        _getPersistedMetaIdentifier(kk) {
          var ek;
          const Ck = null === (ek = this.persistence) || void 0 === ek ? void 0 : ek.get_property(kk.persistenceKey);
          return pC(Ck) && kk.pattern.test(Ck) ? {
            value: Ck,
            delivered: !1
          } : UC(Ck) && pC(Ck.value) && kk.pattern.test(Ck.value) ? {
            value: Ck.value,
            delivered: !0 === Ck.delivered
          } : void 0
        }
        _storeMetaIdentifier(kk, ek, Ck) {
          return ek === (null == Ck ? void 0 : Ck.value) ? {
            value: ek,
            pending: !Ck.delivered
          } : (kk.register(ek, !1), {
            value: ek,
            pending: !0
          })
        }
        _readMetaCookie(kk) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const ek = FT(kk.cookieName);
          return pC(ek) && kk.pattern.test(ek) ? ek : void 0
        }
        _updateFacebookClickId(kk, ek, Ck, Xk) {
          if (!this.persistence) return;
          const Sk = this._facebookClickIdChannel;
          this.persistence.refreshKey(Sk.persistenceKey);
          const Tk = this._getPersistedMetaIdentifier(Sk);
          if (Xk) return void Sk.unregister();
          if (Ck) return pC(ek) && EY.test(ek) ? this._storeMetaIdentifier(Sk, ek, Tk) : void Sk.unregister();
          const wk = pC(kk) && DY.test(kk) ? kk : void 0,
            ik = this._readMetaCookie(Sk);
          return ik && ((kk, ek, Ck) => {
            const Xk = kk.split(".");
            if (ek) return Xk[3] === ek;
            if (!Ck) return !0;
            const Sk = Ck.value.split(".");
            return Xk[3] === Sk[3] || Number(Xk[2]) > Number(Sk[2])
          })(ik, wk, Tk) ? this._storeMetaIdentifier(Sk, ik, Tk) : wk ? (null == Tk ? void 0 : Tk.value.split(".")[3]) === wk ? {
            value: Tk.value,
            pending: !Tk.delivered
          } : this._storeMetaIdentifier(Sk, `fb.1.${Date.now()}.${wk}`, Tk) : Tk ? {
            value: Tk.value,
            pending: !Tk.delivered
          } : void 0
        }
        _updateFacebookBrowserId(kk, ek, Ck) {
          if (!this.persistence) return;
          const Xk = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Xk.persistenceKey);
          const Sk = this._getPersistedMetaIdentifier(Xk);
          if (Ck) return void Xk.unregister();
          if (ek) return pC(kk) && sY.test(kk) ? this._storeMetaIdentifier(Xk, kk, Sk) : void Xk.unregister();
          const Tk = this._readMetaCookie(Xk);
          return Tk ? this._storeMetaIdentifier(Xk, Tk, Sk) : Sk ? {
            value: Sk.value,
            pending: !Sk.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(kk, ek) {
          if (!this.persistence) return;
          this.persistence.refreshKey(kk.persistenceKey);
          const Ck = this._getPersistedMetaIdentifier(kk);
          (null == Ck ? void 0 : Ck.value) !== ek || Ck.delivered || kk.register(ek, !0)
        }
        capture(kk, ek, Ck) {
          var Xk, Sk;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void DT.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (lC(kk) || !pC(kk)) return void DT.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === kk && this._inCookielessMode()) return;
          const Tk = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Tk && !this.config.__preview_capture_bot_pageviews) return;
          const wk = (null == Ck ? void 0 : Ck.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == wk ? void 0 : wk.isRateLimited) return void DT.critical("This capture call is ignored due to client rate limiting.");
          let ik;
          (null == ek ? void 0 : ek.$current_url) && !pC(null == ek ? void 0 : ek.$current_url) && (DT.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == ek || delete ek.$current_url), "$exception" !== kk || (null == Ck ? void 0 : Ck._originatedFromCaptureException) || DT.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (ik = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Gk = new Date,
            Vk = (null == Ck ? void 0 : Ck.timestamp) || Gk,
            Yk = GS(null == Ck ? void 0 : Ck.uuid, ow);
          let dk = {
            uuid: Yk,
            event: kk,
            properties: this.calculateEventProperties(kk, ek || {}, Vk, Yk)
          };
          "$pageview" === kk && this.config.__preview_capture_bot_pageviews && Tk && (dk.event = "$bot_pageview", dk.properties.$browser_type = "bot"), wk && (dk.properties.$lib_rate_limit_remaining_tokens = wk.remainingTokens);
          const uk = "$feature_flag_called" === kk && !1 === dk.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Ck ? void 0 : Ck.$set) && !uk && (dk.$set = null == Ck ? void 0 : Ck.$set);
          const Kk = UC(null == ek ? void 0 : ek.$set) ? ek.$set : void 0,
            Qk = AC(null == ek ? void 0 : ek.$unset) ? ek.$unset : [],
            Jk = (null == Ck ? void 0 : Ck.$unset) || [],
            Pk = kk => {
              var ek;
              const Xk = !!(null == Ck ? void 0 : Ck.$set) && kk in Ck.$set;
              return {
                hasProvided: Xk || !!Kk && kk in Kk,
                provided: Xk ? null == Ck || null === (ek = Ck.$set) || void 0 === ek ? void 0 : ek[kk] : null == Kk ? void 0 : Kk[kk],
                unset: -1 !== Qk.indexOf(kk) || -1 !== Jk.indexOf(kk)
              }
            },
            xk = Pk(ak),
            ck = Pk(bk),
            Ak = [{
              channel: this._facebookClickIdChannel,
              hasProvided: xk.hasProvided,
              update: this._updateFacebookClickId(null == ik ? void 0 : ik.fbclid, xk.provided, xk.hasProvided, xk.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: ck.hasProvided,
              update: this._updateFacebookBrowserId(ck.provided, ck.hasProvided, ck.unset)
            }];
          for (const {
              channel: ak,
              hasProvided: bk,
              update: rk
            }
            of Ak) rk && !0 === dk.properties.$process_person_profile && rk.pending && !bk && !uk && (dk.$set = cS({
            [ak.property]: rk.value
          }, dk.$set));
          const yk = null == Ck ? void 0 : Ck.$unset;
          yk && (dk.$unset = yk);
          const Uk = uk ? void 0 : this._calculate_set_once_properties(null == Ck ? void 0 : Ck.$set_once, kk !== ge, kk === Oe);
          if (Uk && (dk.$set_once = Uk), (null == Ck ? void 0 : Ck._noTruncate) || (Rk = this.config.properties_string_max_length, dk = function(kk, ek) {
              const Ck = new Set;
              return function kk(Xk, Sk) {
                if (Xk !== Object(Xk)) return ek ? ek(Xk) : Xk;
                if (Ck.has(Xk)) return;
                let Tk;
                if (Ck.add(Xk), AC(Xk)) Tk = [], sT(Xk, (ek => {
                  Tk.push(kk(ek))
                }));
                else {
                  const ek = {};
                  IT(zC(Xk) ? mT(Xk) : Xk, ((Xk, Sk) => {
                    Ck.has(Xk) || (ek[Sk] = kk(Xk, Sk))
                  })), Tk = ek
                }
                return Tk
              }(kk)
            }(dk, (kk => pC(kk) ? kk.slice(0, Rk) : kk))), dk.timestamp = Vk, lC(null == Ck ? void 0 : Ck.timestamp) || (dk.properties.$event_time_override_provided = !0, dk.properties.$event_time_override_system_time = Gk), uk && (dk.properties = function(kk) {
              let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Ck = {},
                Xk = ek => {
                  void 0 !== kk[ek] && (Ck[ek] = kk[ek])
                };
              return Po.forEach(Xk), ek.forEach(Xk), Ck
            }(dk.properties, IY)), kk === ZG || kk === aG) {
            const Ck = null == ek ? void 0 : ek[qG],
              Xk = null == ek ? void 0 : ek[bG];
            JY({
              id: Ck,
              current_iteration: Xk
            }), dk.$set = cS(cS({}, dk.$set), {}, {
              [XY({
                id: Ck,
                current_iteration: Xk
              }, kk === aG ? "responded" : "dismissed")]: !0
            })
          } else kk === fG && (dk.$set = cS(cS({}, dk.$set), {}, {
            [rG]: (new Date).toISOString()
          }));
          var Rk;
          if (kk === zG) {
            const kk = null == ek ? void 0 : ek[DG];
            kk && (dk.$set = cS(cS({}, dk.$set), {}, {
              [`${hG}/${kk}`]: (new Date).toISOString()
            }))
          }
          const lk = cS(cS({}, dk.properties.$set), dk.$set);
          if (RC(lk) || this.setPersonPropertiesForFlags(lk), !ZC(this.config.before_send)) {
            const kk = this._runBeforeSend(dk);
            if (!kk) return;
            dk = kk, dk.uuid = GS(dk.uuid, ow)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && hY(kk) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const pk = Ak.filter((kk => {
            let {
              channel: ek,
              update: Ck
            } = kk;
            var Xk, Sk, Tk;
            const wk = null !== (Xk = null === (Sk = dk.$set) || void 0 === Sk ? void 0 : Sk[ek.property]) && void 0 !== Xk ? Xk : UC(null === (Tk = dk.properties) || void 0 === Tk ? void 0 : Tk.$set) ? dk.properties.$set[ek.property] : void 0;
            return (null == Ck ? void 0 : Ck.pending) && wk === Ck.value
          }));
          this._internalEventEmitter.emit("eventCaptured", dk);
          const nk = null !== (Xk = null == Ck ? void 0 : Ck._url) && void 0 !== Xk ? Xk : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            fk = "recordings" === (null == Ck ? void 0 : Ck._batchKey) || /\/s\/(?:\?|$)/.test(nk),
            Zk = cS(cS(cS({
              method: "POST",
              url: nk,
              data: dk,
              compression: "best-available",
              preferSyncCompression: null == Ck ? void 0 : Ck.send_instantly,
              timestampMode: fk ? "body" : "capture-body",
              batchKey: null == Ck ? void 0 : Ck._batchKey
            }, fk && (null === (Sk = dk.properties) || void 0 === Sk ? void 0 : Sk.$session_id) ? {
              batchGroup: dk.properties.$session_id + (dk.properties.$window_id ? `-${dk.properties.$window_id}` : "")
            } : {}), (null == Ck ? void 0 : Ck.transport) ? {
              transport: Ck.transport
            } : {}), pk.length ? {
              fireCallbackOnDrop: !0,
              callback: kk => {
                if (kk.statusCode >= 200 && 300 > kk.statusCode)
                  for (const {
                      channel: ek,
                      update: Ck
                    }
                    of pk) this._markMetaIdentifierDelivered(ek, Ck.value)
              }
            } : {});
          if (!this.config.request_batching || Ck && !(null == Ck ? void 0 : Ck._batchKey) || (null == Ck ? void 0 : Ck.send_instantly)) {
            var qk;
            let kk;
            !Zk.transport && !Zk.callback && RC(null !== (qk = this.config.request_headers) && void 0 !== qk ? qk : {}) && this._isPageUnloading && (kk = "sendBeacon"), this._send_retriable_request(Zk, kk)
          } else this._requestQueue.enqueue(Zk);
          return dk
        }
        _addCaptureHook(kk) {
          return this.on("eventCaptured", (ek => kk(ek.event, ek)))
        }
        getExtension(kk) {
          var ek;
          return null === (ek = this._browserClientAdapter) || void 0 === ek ? void 0 : ek.getExtension(kk)
        }
        _getBrowserClientAdapter() {
          var kk;
          return null !== (kk = this._browserClientAdapter) && void 0 !== kk ? kk : this._browserClientAdapter = new fY(this)
        }
        _registerExtensionEventProperties(kk) {
          this._extensionEventPropertyProducers.push(kk);
          let ek = !0;
          return () => {
            if (!ek) return;
            ek = !1;
            const Ck = this._extensionEventPropertyProducers.indexOf(kk); - 1 !== Ck && this._extensionEventPropertyProducers.splice(Ck, 1)
          }
        }
        _processCookieIdentityChange() {
          let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ek, Ck, Xk;
          return !!(null === (ek = this.persistence) || void 0 === ek ? void 0 : ek.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Xk = this.sessionPersistence) || void 0 === Xk || Xk.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Ck = this.featureFlags) || void 0 === Ck || Ck.reset(), kk && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(kk, ek, Ck, Xk, Tk) {
          if (Ck = Ck || new Date, !this.persistence || !this.sessionPersistence) return ek;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const wk = Tk ? void 0 : this.persistence.remove_event_timer(kk);
          let ik = cS({}, ek);
          if (ik.token = this.config.token, ik.$config_defaults = this.config.defaults, this._inCookielessMode() && (ik[fe] = !0), "$snapshot" === kk) {
            const kk = cS(cS({}, this.persistence.properties()), this.sessionPersistence.properties());
            return ik.distinct_id = kk.distinct_id, (!pC(ik.distinct_id) && !aC(ik.distinct_id) || nC(ik.distinct_id)) && DT.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), ik
          }
          const Gk = function(kk, ek, Ck) {
            let Xk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Tk, wk, ik, Gk;
            if (!TC) return {};
            const Vk = kk ? [...mi, ...ek || []] : [],
              [Yk, dk] = NX(TC),
              [uk, Kk] = function(kk) {
                for (let ek = 0; eS.length > ek; ek++) {
                  const [Ck, Xk, Sk] = eS[ek], Tk = kk.match(Ck);
                  if (Tk) {
                    const ek = Sk && kk.match(Sk) || Tk;
                    return [Xk, (null == ek ? void 0 : ek[1]) || ""]
                  }
                }
                return ["", ""]
              }(TC),
              Qk = function() {
                const kk = "u" > typeof navigator ? navigator : void 0;
                return (null == kk ? void 0 : kk.brave) ? {
                  brave: !0
                } : {}
              }(),
              Jk = {};
            lC(Ck) || (Jk.detectGoogleSearchApp = Ck);
            const Pk = {},
              xk = null === (Tk = navigator) || void 0 === Tk || null === (Tk = Tk.userAgentData) || void 0 === Tk ? void 0 : Tk.platform,
              ck = null === (wk = navigator) || void 0 === wk ? void 0 : wk.maxTouchPoints,
              Ak = null == Ne || null === (ik = Ne.screen) || void 0 === ik ? void 0 : ik.width,
              yk = null == Ne || null === (Gk = Ne.screen) || void 0 === Gk ? void 0 : Gk.height,
              Uk = null == Ne ? void 0 : Ne.devicePixelRatio;
            lC(xk) || (Pk.userAgentDataPlatform = xk), lC(ck) || (Pk.maxTouchPoints = ck), lC(Ak) || (Pk.screenWidth = Ak), lC(yk) || (Pk.screenHeight = yk), lC(Uk) || (Pk.devicePixelRatio = Uk);
            const Rk = tT(vT({
              $os: Yk,
              $os_version: dk,
              $browser: vX(TC, navigator.vendor, Qk, Jk),
              $webview_app: uk,
              $webview_app_version: Kk,
              $device: BX(TC),
              $device_type: FX(TC, Pk),
              $timezone: zi(),
              $timezone_offset: wG()
            }), {
              $current_url: Hi(Xk ? YS(null == eC ? void 0 : eC.href) : null == eC ? void 0 : eC.href, Vk, gi),
              $host: null == eC ? void 0 : eC.host,
              $pathname: null == eC ? void 0 : eC.pathname,
              $raw_user_agent: TC.length > 1e3 ? TC.substring(0, 997) + "..." : TC,
              $browser_version: OX(TC, navigator.vendor, Qk, Jk),
              $browser_language: eG(),
              $browser_language_prefix: CG(),
              $screen_height: null == Ne ? void 0 : Ne.screen.height,
              $screen_width: null == Ne ? void 0 : Ne.screen.width,
              $viewport_height: null == Ne ? void 0 : Ne.innerHeight,
              $viewport_width: null == Ne ? void 0 : Ne.innerWidth,
              $lib: Sk.LIB_NAME,
              $lib_version: Sk.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Sk.SDK_DIST_CHANNEL && (Rk.$sdk_dist_channel = Sk.SDK_DIST_CHANNEL), Rk
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: kk,
              windowId: ek
            } = this.sessionManager.checkAndGetSessionAndWindowId(Tk, Ck.getTime(), !0);
            ik.$session_id = kk, ik.$window_id = ek
          }
          this.sessionPropsManager && tT(ik, this.sessionPropsManager.getSessionProps());
          try {
            var Vk;
            if (this.sessionRecording) {
              const ek = this.sessionRecording.sdkDebugProperties,
                Ck = !this._replayDebugPropertiesPaused && hY(kk);
              for (const kk in ek)(Ck || uC(LY, kk)) && (ik[kk] = ek[kk])
            }
            ik.$sdk_debug_retry_queue_size = null === (Vk = this._retryQueue) || void 0 === Vk ? void 0 : Vk.length
          } catch (kk) {
            ik.$sdk_debug_error_capturing_properties = String(kk)
          }
          let Yk;
          if (this.requestRouter.region === VY && (ik.$lib_custom_api_host = this.config.api_host), Yk = "$pageview" !== kk || Tk ? "$pageleave" !== kk || Tk ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Ck) : this.pageViewManager.doPageView(Ck, Xk), ik = tT(ik, Yk), "$pageview" === kk && kC && (ik.title = kC.title), !lC(wk)) {
            const kk = Ck.getTime() - wk;
            ik.$duration = parseFloat((kk / 1e3).toFixed(3))
          }
          TC && this.config.opt_out_useragent_filter && (ik.$browser_type = this._is_bot() ? "bot" : "browser");
          const dk = this.persistence.properties(),
            uk = this.sessionPersistence.properties(),
            Kk = ik.$groups,
            Qk = dk.$groups;
          UC(Kk) && !RC(Kk) && (ik.$groups = cS(cS({}, UC(Qk) ? Qk : {}), Kk)), IT(["$referrer", "$referring_domain"], (kk => {
            kk in dk && delete uk[kk]
          }));
          const Jk = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Sk of this._extensionEventPropertyProducers.slice()) try {
              tT(Jk, Sk())
            } catch (kk) {
              DT.error("Failed to produce browser extension event properties", kk)
            }
          ik = tT({}, Gk, dk, uk, cS(cS({}, Jk), ik)), ik.$is_identified = this._isIdentified(), AC(this.config.property_denylist) ? IT(this.config.property_denylist, (function(kk) {
            delete ik[kk]
          })) : DT.error(jY + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Pk = this.config.sanitize_properties;
          Pk && (DT.error(MY), ik = Pk(ik, kk));
          const xk = this._hasPersonProcessing();
          return ik.$process_person_profile = xk, xk && !Tk && this._requirePersonProcessing("_calculate_event_properties"), ik
        }
        _calculate_set_once_properties(kk) {
          let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Xk;
          if (!this.persistence || !this._hasPersonProcessing()) return kk;
          if (this._personProcessingSetOncePropertiesSent && !Ck) return kk;
          const Sk = this.persistence.get_initial_props(),
            Tk = null === (Xk = this.sessionPropsManager) || void 0 === Xk ? void 0 : Xk.getSetOnceProps();
          let wk = tT({}, Sk, Tk || {}, kk || {});
          const ik = this.config.sanitize_properties;
          return ik && (DT.error(MY), wk = ik(wk, "$set_once")), ek && (this._personProcessingSetOncePropertiesSent = !0), RC(wk) ? void 0 : wk
        }
        register(kk, ek) {
          var Ck;
          null === (Ck = this.persistence) || void 0 === Ck || Ck.register(kk, ek)
        }
        register_once(kk, ek, Ck) {
          var Xk;
          null === (Xk = this.persistence) || void 0 === Xk || Xk.register_once(kk, ek, Ck)
        }
        register_for_session(kk) {
          var ek, Ck;
          null === (ek = this.persistence) || void 0 === ek || ek.syncCookieProperties(), this._processCookieIdentityChange(), null === (Ck = this.sessionPersistence) || void 0 === Ck || Ck.register(kk), Object.keys(kk).forEach((kk => this._sessionRegisteredPropKeys.add(kk))), this._persistSessionRegisteredPropKeys()
        }
        unregister(kk) {
          var ek;
          null === (ek = this.persistence) || void 0 === ek || ek.unregister(kk)
        }
        unregister_for_session(kk) {
          var ek;
          null === (ek = this.sessionPersistence) || void 0 === ek || ek.unregister(kk), this._sessionRegisteredPropKeys.delete(kk), this._persistSessionRegisteredPropKeys()
        }
        _register_single(kk, ek) {
          this.register({
            [kk]: ek
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((kk => {
            var ek;
            null === (ek = this.sessionPersistence) || void 0 === ek || ek.unregister(kk)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var kk;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (kk = this.sessionPersistence) || void 0 === kk ? void 0 : kk._disabled) || !fw._is_supported()) return void fw._remove(this._sessionRegisteredPropertiesStorageKey);
          const ek = [];
          this._sessionRegisteredPropKeys.forEach((kk => ek.push(kk))), ek.length > 0 ? fw._set(this._sessionRegisteredPropertiesStorageKey, ek) : fw._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(kk, ek) {
          var Ck;
          return null === (Ck = this.featureFlags) || void 0 === Ck ? void 0 : Ck.getFeatureFlag(kk, ek)
        }
        getFeatureFlagPayload(kk) {
          var ek;
          return null === (ek = this.featureFlags) || void 0 === ek ? void 0 : ek.getFeatureFlagPayload(kk)
        }
        getFeatureFlagResult(kk, ek) {
          var Ck;
          return null === (Ck = this.featureFlags) || void 0 === Ck ? void 0 : Ck.getFeatureFlagResult(kk, ek)
        }
        getAllFeatureFlags() {
          var kk, ek;
          return null !== (kk = null === (ek = this.featureFlags) || void 0 === ek ? void 0 : ek.getAllFeatureFlags()) && void 0 !== kk ? kk : []
        }
        isFeatureEnabled(kk, ek) {
          var Ck, Xk;
          return null !== (Ck = null === (Xk = this.featureFlags) || void 0 === Xk ? void 0 : Xk.isFeatureEnabled(kk, ek)) && void 0 !== Ck ? Ck : null == ek ? void 0 : ek.defaultValue
        }
        reloadFeatureFlags() {
          var kk;
          null === (kk = this.featureFlags) || void 0 === kk || kk.reloadFeatureFlags()
        }
        updateFlags(kk, ek, Ck) {
          var Xk;
          null === (Xk = this.featureFlags) || void 0 === Xk || Xk.updateFlags(kk, ek, Ck)
        }
        updateEarlyAccessFeatureEnrollment(kk, ek, Ck) {
          var Xk;
          null === (Xk = this.featureFlags) || void 0 === Xk || Xk.updateEarlyAccessFeatureEnrollment(kk, ek, Ck)
        }
        getEarlyAccessFeatures(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ck = arguments.length > 2 ? arguments[2] : void 0;
          var Xk;
          return null === (Xk = this.featureFlags) || void 0 === Xk ? void 0 : Xk.getEarlyAccessFeatures(kk, ek, Ck)
        }
        on(kk, ek) {
          return this._internalEventEmitter.on(kk, ek)
        }
        onFeatureFlags(kk) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(kk) : (kk([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(kk) {
          return this.surveys ? this.surveys.onSurveysLoaded(kk) : (kk([], {
            isLoaded: !1,
            error: rY
          }), () => {})
        }
        onSessionId(kk) {
          var ek, Ck;
          return null !== (ek = null === (Ck = this.sessionManager) || void 0 === Ck ? void 0 : Ck.onSessionId(kk)) && void 0 !== ek ? ek : () => {}
        }
        getSurveys(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(kk, ek) : kk([], {
            isLoaded: !1,
            error: rY
          })
        }
        getActiveMatchingSurveys(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(kk, ek) : kk([], {
            isLoaded: !1,
            error: rY
          })
        }
        onActiveMatchingSurveysChanged(kk) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(kk) : (kk([], {
            isLoaded: !1,
            error: rY
          }), () => {})
        }
        renderSurvey(kk, ek) {
          var Ck;
          null === (Ck = this.surveys) || void 0 === Ck || Ck.renderSurvey(kk, ek)
        }
        displaySurvey(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xY;
          var Ck;
          null === (Ck = this.surveys) || void 0 === Ck || Ck.displaySurvey(kk, ek)
        }
        cancelPendingSurvey(kk) {
          var ek;
          null === (ek = this.surveys) || void 0 === ek || ek.cancelPendingSurvey(kk)
        }
        canRenderSurvey(kk) {
          var ek, Ck;
          return null !== (ek = null === (Ck = this.surveys) || void 0 === Ck ? void 0 : Ck.canRenderSurvey(kk)) && void 0 !== ek ? ek : {
            visible: !1,
            disabledReason: rY
          }
        }
        canRenderSurveyAsync(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Ck, Xk;
          return null !== (Ck = null === (Xk = this.surveys) || void 0 === Xk ? void 0 : Xk.canRenderSurveyAsync(kk, ek)) && void 0 !== Ck ? Ck : Promise.resolve({
            visible: !1,
            disabledReason: rY
          })
        }
        _validateIdentifyId(kk) {
          return !kk || nC(kk) ? (DT.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === kk ? (DT.critical(`The string "${kk}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(kk.toLowerCase()) && !["undefined", "null"].includes(kk.toLowerCase()) || (DT.critical(`The string "${kk}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(kk, ek, Ck) {
          if (!this.__loaded || !this.persistence) return DT.uninitializedWarning("posthog.identify");
          if (aC(kk) && (kk = kk.toString(), DT.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(kk)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Xk = this.get_distinct_id(),
            Sk = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Xk,
            Tk = this._processCookieIdentityChange(!1),
            wk = this.persistence._beginCookieSyncSuppression();
          let ik = !1;
          try {
            const Xk = this.get_distinct_id();
            this.register({
              $user_id: kk
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Xk
            }, ""), kk !== Xk && kk !== this.get_property("__alias") && (this.unregister(fk), this.register({
              distinct_id: kk
            }));
            const wk = (this.persistence.get_property("$user_state") || "anonymous") === Ie,
              Vk = kk !== Xk,
              Yk = !Vk && wk;
            if (Vk && wk) {
              var Gk;
              const Sk = this.config.reuseAnonymousId ? {
                distinct_id: kk
              } : {
                distinct_id: kk,
                $anon_distinct_id: Xk
              };
              this.persistence.set_property(ce, te), this.setPersonPropertiesForFlags({
                $set: ek || {},
                $set_once: Ck || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Sk, {
                $set: ek || {},
                $set_once: Ck || {}
              }) && (this._cachedPersonProperties = GY(kk, ek, Ck)), null === (Gk = this.featureFlags) || void 0 === Gk || Gk.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Xk)
            } else if (Yk) {
              this.persistence.set_property(ce, te);
              const Xk = ek || {},
                Sk = Ck || {};
              this.setPersonPropertiesForFlags({
                $set: Xk,
                $set_once: Sk
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Xk,
                $set_once: Sk
              }) && (this._cachedPersonProperties = GY(kk, ek, Ck))
            } else(ek || Ck) && this.setPersonProperties(ek, Ck);
            Vk || Sk || Tk ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Pk)) : Yk && (ek || Ck) && this.reloadFeatureFlags(), ik = !0
          } finally {
            wk && this.persistence._endCookieSyncSuppression(ik)
          }
        }
        setPersonProperties(kk, ek) {
          if (!kk && !ek) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Ck = GY(this.get_distinct_id(), kk, ek);
          this._cachedPersonProperties !== Ck ? (this.setPersonPropertiesForFlags({
            $set: kk || {},
            $set_once: ek || {}
          }, !0), this.capture("$set", {
            $set: kk || {},
            $set_once: ek || {}
          }) && (this._cachedPersonProperties = Ck)) : DT.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(kk) {
          var ek;
          const Ck = (AC(kk) ? kk : [kk]).filter((kk => pC(kk) && kk.length > 0));
          0 !== Ck.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (ek = this.featureFlags) || void 0 === ek || ek.unsetPersonPropertiesForFlags(Ck, !0), this.capture("$set", {
            $unset: Ck
          }), this._cachedPersonProperties = null)
        }
        group(kk, ek, Ck) {
          var Xk;
          if (!kk || !ek) return void DT.error("posthog.group requires a group type and group key");
          null === (Xk = this.persistence) || void 0 === Xk || Xk.syncCookieProperties(), this._processCookieIdentityChange();
          const Sk = this.getGroups(),
            Tk = Sk[kk] !== ek;
          if (Tk && this.resetGroupPropertiesForFlags(kk), this.register({
              $groups: cS(cS({}, Sk), {}, {
                [kk]: ek
              })
            }), (Tk || Ck) && this._hasPersonProcessing()) {
            const Xk = {
              $group_type: kk,
              $group_key: ek
            };
            Ck && (Xk.$group_set = Ck), this.capture(ge, Xk)
          }
          Ck && this.setGroupPropertiesForFlags({
            [kk]: Ck
          }), Tk && !Ck && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(kk) {
          let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Ck;
          null === (Ck = this.featureFlags) || void 0 === Ck || Ck.setPersonPropertiesForFlags(kk, ek)
        }
        resetPersonPropertiesForFlags() {
          let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var ek;
          null === (ek = this.featureFlags) || void 0 === ek || ek.resetPersonPropertiesForFlags(kk)
        }
        setGroupPropertiesForFlags(kk) {
          let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Ck;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Ck = this.featureFlags) || void 0 === Ck || Ck.setGroupPropertiesForFlags(kk, ek))
        }
        resetGroupPropertiesForFlags(kk) {
          var ek;
          null === (ek = this.featureFlags) || void 0 === ek || ek.resetGroupPropertiesForFlags(kk)
        }
        reset(kk) {
          const ek = bC(kk) ? kk : null == kk ? void 0 : kk.resetDeviceID,
            Ck = bC(kk) || null == kk ? void 0 : kk.bootstrap;
          this._reset(ek, !1, Ck)
        }
        _reset(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ck = arguments.length > 2 ? arguments[2] : void 0;
          var Xk, Sk, Tk, wk, ik, Gk;
          if (DT.info("reset"), !this.__loaded) return DT.uninitializedWarning("posthog.reset");
          const Vk = null == Ck ? void 0 : Ck.sessionID;
          this.config.bootstrap = Ck || (null === (Xk = this._originalUserConfig) || void 0 === Xk ? void 0 : Xk.bootstrap) || {}, null === (Sk = this.featureFlags) || void 0 === Sk || null === (Tk = Sk.updateConfig) || void 0 === Tk || Tk.call(Sk, this.config, this._shouldDisableFlags());
          const Yk = this.get_property(pk),
            dk = this.get_property(nk),
            uk = this.get_property(Hk);
          null === (wk = this.sessionRecording) || void 0 === wk || wk.flushBeforeIdentityReset();
          const Kk = this.is_capturing();
          ek || this.consent.reset(), ek || !Kk || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Qk = null === (ik = this.persistence) || void 0 === ik || null === (Gk = ik._beginCookieSyncSuppression) || void 0 === Gk ? void 0 : Gk.call(ik),
            Jk = this._isConsentTransition;
          this._isConsentTransition = Jk || ek;
          let Pk = !1;
          try {
            var xk, ck, Ak, yk, Uk, Rk, lk, fk, Zk, ak, qk, bk, rk;
            if (null === (xk = this.persistence) || void 0 === xk || xk.clear(), null === (ck = this.sessionPersistence) || void 0 === ck || ck.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), lC(uk) || null === (ak = this.persistence) || void 0 === ak || ak.register({
                $session_recording_remote_config: uk
              }), null === (Ak = this.surveys) || void 0 === Ak || Ak.reset(), null === (yk = this.featureFlags) || void 0 === yk || yk.reset(), null === (Uk = this.conversations) || void 0 === Uk || Uk.reset(), null === (Rk = this.logs) || void 0 === Rk || Rk.reset(), null === (lk = this.metrics) || void 0 === lk || lk.reset(), null === (fk = this.persistence) || void 0 === fk || fk.set_property("$user_state", "anonymous"), null === (Zk = this.sessionManager) || void 0 === Zk || Zk.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: ne,
              $device_id: null
            }, "");
            else {
              const ek = this.config.get_device_id(ow());
              this.register_once({
                distinct_id: ek,
                $device_id: kk ? ek : Yk
              }, ""), kk || lC(dk) || this.register({
                [nk]: dk
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Ck && (Ck.distinctID && !this._inCookielessMode() && (null === (rk = this.persistence) || void 0 === rk || rk.set_property("$user_state", Ck.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Ck.distinctID
              })), null === (qk = this.featureFlags) || void 0 === qk || qk.initialize(), !ZC(Vk) && !(null === (bk = this.sessionManager) || void 0 === bk ? void 0 : bk.setBootstrapSessionId(Vk, !0)))) {
              const kk = cS({}, Ck);
              delete kk.sessionID, this.config.bootstrap = kk
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Pk = !0
          } finally {
            var Mk, jk;
            this._isConsentTransition = Jk, Qk && (null === (Mk = this.persistence) || void 0 === Mk || null === (jk = Mk._endCookieSyncSuppression) || void 0 === jk || jk.call(Mk, Pk))
          }
          this.reloadFeatureFlags()
        }
        shutdown(kk) {
          var ek = this;
          return WC((function*() {
            if (!ek.__loaded) return void DT.uninitializedWarning("posthog.shutdown");
            ek._isShutdown = !0, clearTimeout(ek._extensionInitTimeout), ek._extensionInitTimeout = void 0;
            const kk = ek._featureFlagsReloadingUnsubscribe;
            ek._featureFlagsReloadingUnsubscribe = void 0;
            for (const Ck of [() => {
                var kk;
                return null === (kk = ek.sessionRecording) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = ek.logs) || void 0 === kk ? void 0 : kk.flushLogs("sendBeacon")
              }, () => {
                var kk;
                return null === (kk = ek.metrics) || void 0 === kk ? void 0 : kk.flush("sendBeacon")
              }, () => {
                var kk;
                return null === (kk = ek.metrics) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = ek.logs) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = ek.surveys) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = ek.autocapture) || void 0 === kk ? void 0 : kk.dispose()
              }, () => null == kk ? void 0 : kk(), () => {
                var kk;
                return null === (kk = ek._requestQueue) || void 0 === kk ? void 0 : kk.unload()
              }, () => {
                var kk;
                return null === (kk = ek._retryQueue) || void 0 === kk ? void 0 : kk.unload()
              }, () => {
                var kk;
                return null === (kk = ek.featureFlags) || void 0 === kk ? void 0 : kk.destroy()
              }, () => {
                var kk;
                return null === (kk = ek.persistence) || void 0 === kk ? void 0 : kk.destroy()
              }, () => {
                var kk;
                return null === (kk = ek.sessionPersistence) || void 0 === kk ? void 0 : kk.destroy()
              }]) try {
              const kk = Ck();
              kk && yC(kk.then) && kk.then(void 0, (kk => {
                DT.error("Error during shutdown", kk)
              }))
            } catch (kk) {
              DT.error("Error during shutdown", kk)
            }
          }))()
        }
        setIdentity(kk, ek) {
          var Ck;
          delete this.config.identity_claims, this.config.identity_distinct_id = kk, this.config.identity_hash = ek, this.alias(kk), null === (Ck = this.conversations) || void 0 === Ck || Ck._onIdentityChanged()
        }
        clearIdentity() {
          var kk;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (kk = this.conversations) || void 0 === kk || kk._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var kk, ek;
          return null !== (kk = null === (ek = this.sessionManager) || void 0 === ek ? void 0 : ek.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== kk ? kk : ""
        }
        get_session_replay_url(kk) {
          if (!this.sessionManager) return "";
          const {
            sessionId: ek,
            sessionStartTimestamp: Ck
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Xk = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${ek}`);
          if ((null == kk ? void 0 : kk.withTimestamp) && Ck) {
            var Sk;
            const ek = null !== (Sk = kk.timestampLookBack) && void 0 !== Sk ? Sk : 10;
            if (!Ck) return Xk;
            Xk += `?t=${Math.max(Math.floor(((new Date).getTime()-Ck)/1e3)-ek,0)}`
          }
          return Xk
        }
        alias(kk, ek) {
          return kk === this.get_property("$people_distinct_id") ? (DT.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (lC(ek) && (ek = this.get_distinct_id()), kk !== ek ? (this._register_single(fk, kk), this.capture("$create_alias", {
            alias: kk,
            distinct_id: ek
          })) : (DT.warn("alias matches current distinct_id - skipping api call."), this.identify(kk), -1)) : void 0
        }
        set_config(kk) {
          const ek = cS({}, this.config);
          if (UC(kk)) {
            var Ck, Xk, Sk, wk, ik, Gk, Vk, Yk, dk, uk, Kk, Qk, Jk, Pk;
            tT(this.config, mY(kk));
            const Uk = this._is_persistence_disabled();
            if (this.persistence) {
              const kk = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var xk, ck;
              if (kk && this.sessionPersistence !== this.persistence && (null === (xk = this.sessionPersistence) || void 0 === xk || xk.remove(), null === (ck = this.sessionPersistence) || void 0 === ck || ck.destroy()), this.persistence.update_config(this.config, ek, Uk), kk) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new AG(cS(cS({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Uk, !1);
              else {
                var Ak;
                null === (Ak = this.sessionPersistence) || void 0 === Ak || Ak.update_config(cS(cS({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), cS(cS({}, ek), {}, {
                  persistence: "sessionStorage"
                }), Uk)
              }
            }
            const Rk = this._checkLocalStorageForDebug(this.config.debug);
            var yk;
            bC(Rk) && (this.config.debug = Rk), bC(this.config.debug) && (this.config.debug ? (Tk.DEBUG = !0, dw._is_supported() && dw._set("ph_debug", !0), DT.info("set_config", {
              config: kk,
              oldConfig: ek,
              newConfig: cS({}, this.config)
            })) : (Tk.DEBUG = !1, dw._is_supported() && dw._remove("ph_debug"))), null === (Ck = this.featureFlags) || void 0 === Ck || null === (Xk = Ck.updateConfig) || void 0 === Xk || Xk.call(Ck, this.config, this._shouldDisableFlags()), null === (Sk = this.exceptionObserver) || void 0 === Sk || Sk.onConfigChange(), null === (wk = this.exceptions) || void 0 === wk || wk.onConfigChange(), null === (ik = this.metrics) || void 0 === ik || ik.onConfigChange(), null === (Gk = this.webMCP) || void 0 === Gk || Gk.startIfEnabled(), null === (Vk = this.sessionRecording) || void 0 === Vk || Vk.startIfEnabledOrStop(), null === (Yk = this.tracingHeaders) || void 0 === Yk || Yk.startIfEnabledOrStop(), null === (dk = this.autocapture) || void 0 === dk || dk.startIfEnabled(), null === (uk = this.heatmaps) || void 0 === uk || uk.startIfEnabled(), ("capture_pageview" in kk || "disable_capture_url_hashes" in kk) && (null === (yk = this.historyAutocapture) || void 0 === yk || yk.startIfEnabledOrStop()), null === (Kk = this.exceptionObserver) || void 0 === Kk || Kk.startIfEnabledOrStop(), null === (Qk = this.deadClicksAutocapture) || void 0 === Qk || Qk.startIfEnabledOrStop(), null === (Jk = this.surveys) || void 0 === Jk || Jk.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Pk = this.externalIntegrations) || void 0 === Pk || Pk.startIfEnabledOrStop(), !ek.segment && this.config.segment && this.persistence && fi(this, qY, !1)
          }
        }
        _overrideSDKInfo(kk, ek) {
          Tk.LIB_NAME = kk, Tk.LIB_VERSION = ek
        }
        startSessionRecording(kk) {
          const ek = !0 === kk,
            Ck = {
              sampling: ek || !!(null == kk ? void 0 : kk.sampling),
              linked_flag: ek || !!(null == kk ? void 0 : kk.linked_flag),
              url_trigger: ek || !!(null == kk ? void 0 : kk.url_trigger),
              event_trigger: ek || !!(null == kk ? void 0 : kk.event_trigger)
            };
          var Xk, Sk, Tk, wk, ik;
          Object.values(Ck).some(Boolean) && (null === (Xk = this.sessionManager) || void 0 === Xk || Xk.checkAndGetSessionAndWindowId(), Ck.sampling && (null === (Sk = this.sessionRecording) || void 0 === Sk || Sk.overrideSampling()), Ck.linked_flag && (null === (Tk = this.sessionRecording) || void 0 === Tk || Tk.overrideLinkedFlag()), Ck.url_trigger && (null === (wk = this.sessionRecording) || void 0 === wk || wk.overrideTrigger("url")), Ck.event_trigger && (null === (ik = this.sessionRecording) || void 0 === ik || ik.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var kk;
          return !!(null === (kk = this.sessionRecording) || void 0 === kk ? void 0 : kk.started)
        }
        captureException(kk, ek) {
          try {
            if (!this.exceptions) return;
            const Ck = this.exceptions.buildProperties(kk, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(cS(cS({}, Ck), ek))
          } catch (kk) {
            return
          }
        }
        addExceptionStep(kk, ek) {
          var Ck;
          null === (Ck = this.exceptions) || void 0 === Ck || Ck.addExceptionStep(kk, ek)
        }
        captureLog(kk) {
          var ek;
          null === (ek = this.logs) || void 0 === ek || ek.captureLog(kk)
        }
        get logger() {
          var ek, Ck;
          return null !== (ek = null === (Ck = this.logs) || void 0 === Ck ? void 0 : Ck.logger) && void 0 !== ek ? ek : kk._noopLogger
        }
        startExceptionAutocapture(kk) {
          this.set_config({
            capture_exceptions: null == kk || kk
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(kk) {
          var ek, Ck;
          return null !== (ek = null === (Ck = this.toolbar) || void 0 === Ck ? void 0 : Ck.loadToolbar(kk)) && void 0 !== ek && ek
        }
        get_property(kk) {
          var ek;
          return null === (ek = this.persistence) || void 0 === ek ? void 0 : ek.props[kk]
        }
        getSessionProperty(kk) {
          var ek;
          return null === (ek = this.sessionPersistence) || void 0 === ek ? void 0 : ek.props[kk]
        }
        toString() {
          var kk;
          let ek = null !== (kk = this.config.name) && void 0 !== kk ? kk : tY;
          return ek !== tY && (ek = "posthog." + ek), ek
        }
        _isIdentified() {
          var kk, ek;
          return "identified" === (null === (kk = this.persistence) || void 0 === kk ? void 0 : kk.get_property("$user_state")) || "identified" === (null === (ek = this.sessionPersistence) || void 0 === ek ? void 0 : ek.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var kk, ek;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && RC(this.getGroups()) && !(null === (kk = this.persistence) || void 0 === kk || null === (kk = kk.props) || void 0 === kk ? void 0 : kk.__alias) && !(null === (ek = this.persistence) || void 0 === ek || null === (ek = ek.props) || void 0 === ek ? void 0 : ek.$epp))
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
        _requirePersonProcessing(kk) {
          return "never" === this.config.person_profiles ? (DT.error(kk + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(pe, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const kk = this.consent.isOptedOut();
          return this.config.disable_persistence || kk && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var kk, ek;
          const Ck = this._is_persistence_disabled();
          var Xk, Sk, Tk;
          return this.is_capturing() || null === (Xk = this.logs) || void 0 === Xk || Xk._onOptOut(), (null === (kk = this.persistence) || void 0 === kk ? void 0 : kk._disabled) !== Ck && (null === (Sk = this.persistence) || void 0 === Sk || Sk.set_disabled(Ck)), (null === (ek = this.sessionPersistence) || void 0 === ek ? void 0 : ek._disabled) !== Ck && (null === (Tk = this.sessionPersistence) || void 0 === Tk || Tk.set_disabled(Ck)), this._persistSessionRegisteredPropKeys(), Ck
        }
        opt_in_capturing(ek) {
          var Ck;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Xk, Sk, Tk, wk, ik, Gk;
              null === (Xk = this.sessionRecording) || void 0 === Xk || Xk.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Sk = this.sessionManager) || void 0 === Sk || Sk.destroy(), null === (Tk = this.pageViewManager) || void 0 === Tk || Tk.destroy(), this.sessionManager = new kY(this), this.pageViewManager = new bi(this), this.persistence && (this.sessionPropsManager = new gV(this, this.sessionManager, this.persistence));
              const ek = null !== (wk = null === (ik = this.config.__extensionClasses) || void 0 === ik ? void 0 : ik.sessionRecording) && void 0 !== wk ? wk : null === (Gk = kk.__defaultExtensionClasses) || void 0 === Gk ? void 0 : Gk.sessionRecording;
              var Vk, Yk;
              ek && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new ek(this)), this._lastRemoteConfig && (null === (Vk = this.sessionRecording) || void 0 === Vk || null === (Yk = Vk.onRemoteConfig) || void 0 === Yk || Yk.call(Vk, this._lastRemoteConfig)))
            }
            var dk, uk;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Ck = this.sessionRecording) || void 0 === Ck || Ck.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (dk = this.surveys) || void 0 === dk || dk.loadIfEnabled()), (lC(null == ek ? void 0 : ek.captureEventName) || (null == ek ? void 0 : ek.captureEventName)) && this.capture(null !== (uk = null == ek ? void 0 : ek.captureEventName) && void 0 !== uk ? uk : "$opt_in", null == ek ? void 0 : ek.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else DT.warn(bY)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : DT.warn(bY)
        }
        _enterCookielessMode() {
          var kk, ek;
          const Ck = this.sessionRecording;
          null == Ck || Ck.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: ne,
            $device_id: null
          }), this._removeExtension(Ck), this.sessionRecording = void 0, null === (kk = this.sessionManager) || void 0 === kk || kk.destroy(), null === (ek = this.pageViewManager) || void 0 === ek || ek.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const kk = this.consent.consent;
          return 1 === kk ? "granted" : 0 === kk ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Fe ? eY(Fe, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          kC && ("visible" === kC.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(ve, {
            title: kC.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (kC.removeEventListener(Uk, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), NT(kC, Uk, this._visibilityStateListener)))
        }
        debug(kk) {
          !1 === kk ? (null == Ne || Ne.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == Ne || Ne.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const kk = this._originalUserConfig || {};
          return "advanced_disable_flags" in kk ? !!kk.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (DT.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(kk, ek, Ck, Xk, Sk) {
            const Tk = ek in kk && !ZC(kk[ek]),
              wk = Ck in kk && !ZC(kk[Ck]);
            return Tk ? kk[ek] : !!wk && (Sk && Sk.warn(`Config field '${Ck}' is deprecated. Please use '${ek}' instead. The old field will be removed in a future major version.`), kk[Ck])
          }(kk, "advanced_disable_flags", "advanced_disable_decide", 0, DT)
        }
        _runBeforeSend(kk) {
          var ek;
          if (ZC(this.config.before_send)) return kk;
          const Ck = Object.keys(null !== (ek = kk.properties) && void 0 !== ek ? ek : {}).filter(MC),
            Xk = AC(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Sk = kk;
          for (const Tk of Xk) try {
            if (Sk = Tk(Sk), ZC(Sk)) {
              const ek = `Event '${kk.event}' was rejected in beforeSend function`;
              return rC(kk.event) ? DT.warn(`${ek}. This can cause unexpected behavior.`) : DT.info(ek), null
            }
            Sk.properties && !RC(Sk.properties) || DT.warn(`Event '${kk.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (ek) {
            return DT.error(`Error in beforeSend function for event '${kk.event}':`, ek), null
          }
          for (const Tk of Ck)
            if (Sk.properties && ZC(Sk.properties[Tk])) return DT.warn(`Event '${kk.event}' had its '${Tk}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Sk
        }
        getPageViewId() {
          var kk;
          return null === (kk = this.pageViewManager._currentPageview) || void 0 === kk ? void 0 : kk.pageViewId
        }
        captureTraceFeedback(kk, ek) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(kk),
            $ai_feedback_text: ek
          })
        }
        captureTraceMetric(kk, ek, Ck) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(kk),
            $ai_metric_name: ek,
            $ai_metric_value: String(Ck)
          })
        }
        _checkLocalStorageForDebug(kk) {
          const ek = bC(kk) && !kk,
            Ck = dw._is_supported() && "true" === dw._get("ph_debug");
          return !ek && (!!Ck || kk)
        }
      };
    gY.__defaultExtensionClasses = {}, gY._noopLogger = (() => {
        const kk = () => {};
        return {
          trace: kk,
          debug: kk,
          info: kk,
          warn: kk,
          error: kk,
          fatal: kk
        }
      })(),
      function(kk, ek) {
        for (let Ck = 0; ek.length > Ck; Ck++) kk.prototype[ek[Ck]] = HT(kk.prototype[ek[Ck]])
      }(gY, ["identify"]);
    var NY = class {
      constructor(kk) {
        this.disabled = !1 === kk;
        const ek = UC(kk) ? kk : {};
        this.thresholdPx = ek.threshold_px || 30, this.timeoutMs = ek.timeout_ms || 1e3, this.clickCount = ek.click_count || 3, this.clicks = []
      }
      isRageClick(kk, ek, Ck) {
        if (this.disabled) return !1;
        const Xk = this.clicks[this.clicks.length - 1];
        if (Xk && Math.abs(kk - Xk.x) + Math.abs(ek - Xk.y) < this.thresholdPx && this.timeoutMs > Ck - Xk.timestamp) {
          if (this.clicks.push({
              x: kk,
              y: ek,
              timestamp: Ck
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: kk,
          y: ek,
          timestamp: Ck
        }];
        return !1
      }
    };
    const BY = "$copy_autocapture",
      FY = ET("[AutoCapture]");

    function kd(kk, ek) {
      return ek.length > kk ? ek.slice(0, kk) + "..." : ek
    }

    function ed(kk) {
      if (kk.previousElementSibling) return kk.previousElementSibling;
      let ek = kk;
      do {
        ek = ek.previousSibling
      } while (ek && !bw(ek));
      return ek
    }
    var Cd = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(kk) {
          var ek;
          if (!wi(kk)) return !0;
          const Ck = null !== (ek = this._refreshConfig().css_selector_ignorelist) && void 0 !== ek ? ek : vw,
            Xk = new Set;
          let Sk = kk;
          for (; Sk;) {
            if (Xk.size >= 1e3 || Xk.has(Sk)) return !0;
            Xk.add(Sk);
            const kk = Sk,
              ek = hw(kk);
            if (uC(ek, "ph-no-capture") || uC(ek, "ph-sensitive") || ii(kk) || Ck.some((ek => tw(kk, ek)))) return !0;
            const Tk = Sk.parentNode;
            Sk = jw(Tk) ? Tk.host : Tk && bw(Tk) ? Tk : null
          }
          return !1
        }
        _trackPointer(kk) {
          if (!this.isEnabled || "pointercancel" === kk.type) return void this._clearPointer();
          if ("pointerdown" === kk.type) {
            this._clearPointer();
            const Ck = sw(kk);
            var ek;
            return void(kk.isPrimary && 0 === kk.button && !kk.ctrlKey && Ck && bw(Ck) && (this._pointerDown = {
              target: Ck,
              excluded: this._isExcludedPointerTarget(Ck),
              id: kk.pointerId,
              x: kk.clientX,
              y: kk.clientY,
              released: !1,
              distinctId: null === (ek = this._client) || void 0 === ek ? void 0 : ek.distinctId
            }))
          }
          const Ck = this._pointerDown;
          Ck && (kk.pointerId !== Ck.id || Math.abs(kk.clientX - Ck.x) > 5 || Math.abs(kk.clientY - Ck.y) > 5 ? this._clearPointer() : "pointerup" === kk.type && (Ck.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(kk) {
          var ek;
          const Ck = this._pointerDown;
          this._clearPointer();
          const Xk = sw(kk);
          if ((null == Ck ? void 0 : Ck.released) && Ck.target.isConnected && Ck.distinctId === (null === (ek = this._client) || void 0 === ek ? void 0 : ek.distinctId) && kk.pointerId === Ck.id && (kk.detail > 0 || "touch" === kk.pointerType || "pen" === kk.pointerType) && 0 === kk.button && 5 >= Math.abs(kk.clientX - Ck.x) && 5 >= Math.abs(kk.clientY - Ck.y) && Xk && (rw(Xk, "html") || rw(Xk, "body"))) {
            var Sk;
            if (Ck.excluded) return null;
            const kk = null !== (Sk = this._refreshConfig().css_selector_ignorelist) && void 0 !== Sk ? Sk : vw;
            return [Xk, null == kC ? void 0 : kC.documentElement, null == kC ? void 0 : kC.body].some((ek => {
              if (!ek) return !1;
              const Ck = hw(ek);
              return uC(Ck, "ph-no-capture") || uC(Ck, "ph-sensitive") || !wi(ek) || ii(ek) || kk.some((kk => tw(ek, kk)))
            })) ? null : Ck.target
          }
        }
        constructor(kk) {
          this._configSource = kk, this.name = UY, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new NY(this._config.rageclick), this._elementSelectors = null
        }
        setup(kk) {
          this._compileUrlPatterns(), this._client = kk;
          const ek = kk.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? ek.dispose() : (this._remoteConfigSubscription = ek, this.startIfEnabled())
        }
        dispose() {
          var kk;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (kk = this._remoteConfigSubscription) || void 0 === kk || kk.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var kk, ek;
          return this._refreshConfig(), this._config.url_allowlist = null === (kk = this._config.url_allowlist) || void 0 === kk ? void 0 : kk.map((kk => new RegExp(kk))), this._config.url_ignorelist = null === (ek = this._config.url_ignorelist) || void 0 === ek ? void 0 : ek.map((kk => new RegExp(kk))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void FY.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!Ne || !kC) return;
          const kk = this._domEventHandler = kk => {
            kk = kk || (null == Ne ? void 0 : Ne.event);
            try {
              if ("blur" === kk.type) return void this._clearPointer();
              if (0 === kk.type.indexOf("pointer")) return void this._trackPointer(kk);
              const ek = "click" === kk.type ? this._recoverClickTarget(kk) : void 0;
              if (fC(ek)) return;
              this._captureEvent(kk, "$autocapture", ek)
            } catch (kk) {
              FY.error("Failed to capture event", kk)
            }
          };
          if (NT(Ne, "blur", kk), NT(kC, "submit", kk, {
              capture: !0
            }), NT(kC, "change", kk, {
              capture: !0
            }), NT(kC, "click", kk, {
              capture: !0
            }), IT(["pointerdown", "pointermove", "pointerup", "pointercancel"], (ek => {
              NT(kC, ek, kk, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const kk = this._copiedTextHandler = kk => {
              kk = kk || (null == Ne ? void 0 : Ne.event);
              try {
                this._captureEvent(kk, BY)
              } catch (kk) {
                FY.error("Failed to capture clipboard event", kk)
              }
            };
            NT(kC, "copy", kk, {
              capture: !0
            }), NT(kC, "cut", kk, {
              capture: !0
            }), NT(kC, "paste", kk, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == Ne || Ne.removeEventListener("blur", this._domEventHandler), IT(["pointerdown", "pointermove", "pointerup", "pointercancel"], (kk => {
            null == kC || kC.removeEventListener(kk, this._domEventHandler, !0)
          })), null == kC || kC.removeEventListener("submit", this._domEventHandler, !0), null == kC || kC.removeEventListener("change", this._domEventHandler, !0), null == kC || kC.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == kC || kC.removeEventListener("copy", this._copiedTextHandler, !0), null == kC || kC.removeEventListener("cut", this._copiedTextHandler, !0), null == kC || kC.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(kk) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !kk.ok) return void this.startIfEnabled();
          const ek = kk.config;
          ek.elementsChainAsString && (this._elementsChainAsString = ek.elementsChainAsString);
          const Ck = ek.autocapture_opt_out;
          var Xk;
          bC(Ck) && (null === (Xk = this._client) || void 0 === Xk || Xk.kv.set("$autocapture_disabled_server_side", Ck), this._isDisabledServerSide = Ck), this.startIfEnabled()
        }
        setElementSelectors(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          kk.size ? this._elementSelectorsByOwner.set(ek, new Set(kk)) : this._elementSelectorsByOwner.delete(ek);
          const Ck = new Set;
          this._elementSelectorsByOwner.forEach((kk => {
            kk.forEach((kk => Ck.add(kk)))
          })), this._elementSelectors = Ck
        }
        getElementSelectors(kk, ek) {
          var Ck;
          const Xk = [];
          return null === (Ck = this._elementSelectors) || void 0 === Ck || Ck.forEach((Ck => {
            const Sk = null == kC ? void 0 : kC.querySelectorAll(Ck);
            null == Sk || Sk.forEach((Sk => {
              kk !== Sk && ek !== Sk || uC(Xk, Ck) || Xk.push(Ck)
            }))
          })), Xk
        }
        get isEnabled() {
          var kk, ek;
          if (this._disposed) return !1;
          const Ck = null === (kk = this._client) || void 0 === kk ? void 0 : kk.kv.get(jk),
            Xk = this._isDisabledServerSide,
            Sk = this._refreshConfig();
          if (!Sk.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Tk = Sk.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (fC(Xk) && !bC(Ck) && !Tk) return !1;
          const wk = null !== (ek = this._isDisabledServerSide) && void 0 !== ek ? ek : !!Ck;
          return !!Sk.enabled && !wk
        }
        _captureEvent(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Ck = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Xk = Ck || sw(kk);
          Mw(Xk) && (Xk = Xk.parentNode || null);
          const Sk = this._compileUrlPatterns();
          var Tk;
          "$autocapture" === ek && "click" === kk.type && kk instanceof MouseEvent && Sk.rageclick && (null === (Tk = this.rageclicks) || void 0 === Tk ? void 0 : Tk.isRageClick(kk.clientX, kk.clientY, kk.timeStamp || (new Date).getTime())) && Si(Xk, Sk.rageclick) && this._captureEvent(kk, "$rageclick", Ck);
          const wk = ek === BY,
            ik = wk ? cS(cS({}, Sk), {}, {
              dom_event_allowlist: void 0
            }) : Sk;
          if (Xk && function(kk, ek, Ck, Xk, Sk, Tk) {
              var wk;
              if (!Ne || oi(kk)) return !1;
              if ((null == Ck ? void 0 : Ck.url_allowlist) && !zw(Ck.url_allowlist, Tk)) return !1;
              if ((null == Ck ? void 0 : Ck.url_ignorelist) && zw(Ck.url_ignorelist, Tk)) return !1;
              if (null == Ck ? void 0 : Ck.dom_event_allowlist) {
                const kk = Ck.dom_event_allowlist;
                if (kk && !kk.some((kk => ek.type === kk))) return !1
              }
              const {
                parentIsUsefulElement: ik,
                targetElementList: Gk
              } = Ti(kk, Xk);
              if (! function(kk, ek) {
                  const Ck = null == ek ? void 0 : ek.element_allowlist;
                  if (lC(Ck)) return !0;
                  for (const Xk of kk)
                    if (Ck.some((kk => Xk.tagName.toLowerCase() === kk))) return !0;
                  return !1
                }(Gk, Ck)) return !1;
              if (!Ww(Gk, null == Ck ? void 0 : Ck.css_selector_allowlist)) return !1;
              if (Ww(Gk, null !== (wk = null == Ck ? void 0 : Ck.css_selector_ignorelist) && void 0 !== wk ? wk : vw)) return !1;
              try {
                const Ck = Ne.getComputedStyle(kk);
                if (Ck && "pointer" === Ck.getPropertyValue("cursor") && "click" === ek.type) return !0
              } catch (kk) {}
              const Vk = kk.tagName.toLowerCase();
              switch (Vk) {
                case "html":
                  return !1;
                case "form":
                  return (Sk || ["submit"]).indexOf(ek.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Sk || ["change", "click"]).indexOf(ek.type) >= 0;
                default:
                  return ik ? (Sk || ["click"]).indexOf(ek.type) >= 0 : (Sk || ["click"]).indexOf(ek.type) >= 0 && (Iw.indexOf(Vk) > -1 || "true" === kk.getAttribute("contenteditable"))
              }
            }(Xk, kk, ik, wk, wk ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Sk.getCurrentUrl
              }
            })) {
            var Gk;
            const {
              props: Ck,
              explicitNoCapture: Tk,
              target: wk
            } = function(kk, ek) {
              let {
                e: Ck,
                maskAllElementAttributes: Xk,
                maskAllText: Sk,
                elementAttributeIgnoreList: Tk,
                elementsChainAsString: wk,
                disableCaptureUrlHashes: ik
              } = ek;
              var Gk, Vk;
              if (!bw(kk)) return {
                props: {}
              };
              const Yk = [kk],
                dk = new Set([kk]);
              let uk = kk;
              for (; uk.parentNode && !rw(uk, "body") && 1e3 > Yk.length;)
                if (jw(uk.parentNode)) {
                  const kk = uk.parentNode.host;
                  if (dk.has(kk)) break;
                  dk.add(kk), Yk.push(kk), uk = kk
                } else {
                  if (!bw(uk.parentNode)) break;
                  if (dk.has(uk.parentNode)) break;
                  dk.add(uk.parentNode), Yk.push(uk.parentNode), uk = uk.parentNode
                } const Kk = "click" === Ck.type && "http://www.w3.org/2000/svg" === kk.namespaceURI ? Yk.findIndex((kk => rw(kk, "button") || rw(kk, "a"))) : -1;
              Kk > 0 && (Sk = Sk || Yk.slice(0, Kk + 1).some((kk => !wi(kk) || ii(kk))));
              const Qk = [],
                Jk = {};
              let Pk, xk = !1,
                ck = !1;
              if (IT(Yk, (kk => {
                  const ek = wi(kk);
                  if (rw(kk, "a") && !Xk && !(null == Tk ? void 0 : Tk.includes("href"))) {
                    const Ck = kk.getAttribute("href");
                    xk = !!(ek && Ck && Ji(Ck)) && (ik ? YS(Ck) : Ck)
                  }
                  uC(hw(kk), "ph-no-capture") && (ck = !0), Qk.push(function(kk, ek, Ck, Xk) {
                    let Sk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Tk = kk.tagName.toLowerCase(),
                      wk = {
                        tag_name: Tk
                      };
                    Iw.indexOf(Tk) > -1 && !Ck && (wk.$el_text = "a" === Tk.toLowerCase() || "button" === Tk.toLowerCase() ? kd(1024, Pi(kk)) : kd(1024, Ew(kk)));
                    const ik = hw(kk);
                    ek || (null == Xk ? void 0 : Xk.includes("class")) || 0 >= ik.length || (wk.classes = ik.filter((function(kk) {
                      return "" !== kk
                    }))), IT(kk.attributes, (function(Ck) {
                      var Tk;
                      if ((!ii(kk) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Ck.name)) && !(null == Xk ? void 0 : Xk.includes(Ck.name)) && !ek && Ji(Ck.value) && (!pC(Tk = Ck.name) || "_ngcontent" !== Tk.substring(0, 10) && "_nghost" !== Tk.substring(0, 7))) {
                        let kk = Ck.value;
                        "class" === Ck.name && (kk = Lw(kk).join(" ")), wk["attr__" + Ck.name] = kd(1024, "href" === Ck.name && Sk ? YS(kk) : kk)
                      }
                    }));
                    let Gk = 1,
                      Vk = 1,
                      Yk = kk;
                    for (; Yk = ed(Yk);) Gk++, Yk.tagName === kk.tagName && Vk++;
                    return wk.nth_child = Gk, wk.nth_of_type = Vk, wk
                  }(kk, Xk, Sk, Tk, ik)), IT(function(kk) {
                    if (!wi(kk)) return {};
                    const ek = {};
                    return IT(kk.attributes, (function(kk) {
                      if (kk.name && 0 === kk.name.indexOf("data-ph-capture-attribute")) {
                        const Ck = kk.name.replace("data-ph-capture-attribute-", ""),
                          Xk = kk.value;
                        Ck && Xk && Ji(Xk) && (ek[Ck] = Xk)
                      }
                    })), ek
                  }(kk), ((kk, ek) => {
                    ({}).hasOwnProperty.call(Jk, ek) || (Jk[ek] = kk)
                  }))
                })), ck) return {
                props: {},
                explicitNoCapture: ck
              };
              if (Kk > 0 && (kk = Yk[Kk], Qk.splice(0, Kk)), Sk || (Qk[0].$el_text = rw(kk, "a") || rw(kk, "button") ? Pi(kk) : Ew(kk)), xk) {
                var Ak, yk;
                Qk[0].attr__href = xk;
                const kk = null === (Ak = ti(xk)) || void 0 === Ak ? void 0 : Ak.host,
                  ek = null == Ne || null === (yk = Ne.location) || void 0 === yk ? void 0 : yk.host;
                kk && ek && kk !== ek && (Pk = xk)
              }
              return {
                props: tT((Rk = Ck.type, {
                  $event_type: Rk,
                  $ce_version: 1
                }), wk ? {} : {
                  $elements: Qk
                }, {
                  $elements_chain: (Uk = Qk, AC(Uk) ? function(kk) {
                    return kk.map((kk => {
                      var ek, Ck;
                      let Xk = "";
                      if (kk.tag_name && (Xk += kk.tag_name), kk.attr_class) {
                        kk.attr_class.sort();
                        for (const ek of kk.attr_class) Xk += `.${ek.replace(/"/g,"")}`
                      }
                      const Sk = cS(cS(cS(cS({}, kk.text ? {
                          text: kk.text
                        } : {}), {}, {
                          "nth-child": null !== (ek = kk.nth_child) && void 0 !== ek ? ek : 0,
                          "nth-of-type": null !== (Ck = kk.nth_of_type) && void 0 !== Ck ? Ck : 0
                        }, kk.href ? {
                          href: kk.href
                        } : {}), kk.attr_id ? {
                          attr_id: kk.attr_id
                        } : {}), kk.attributes),
                        Tk = {};
                      return WT(Sk).sort(((kk, ek) => {
                        let [Ck] = kk, [Xk] = ek;
                        return function(kk, ek) {
                          return ek > kk ? -1 : kk > ek ? 1 : 0
                        }(Ck, Xk)
                      })).forEach((kk => {
                        let [ek, Ck] = kk;
                        return Tk[ci(ek.toString())] = ci(Ck.toString())
                      })), Xk += ":", Xk += WT(Tk).map((kk => {
                        let [ek, Ck] = kk;
                        return `${ek}="${Ck}"`
                      })).join(""), Xk
                    })).join(";")
                  }(function(kk) {
                    return kk.map((kk => {
                      var ek, Ck;
                      const Xk = {
                        text: null === (ek = kk.$el_text) || void 0 === ek ? void 0 : ek.slice(0, 400),
                        tag_name: kk.tag_name,
                        href: null === (Ck = kk.attr__href) || void 0 === Ck ? void 0 : Ck.slice(0, 2048),
                        attr_class: Ai(kk),
                        attr_id: kk.attr__id,
                        nth_child: kk.nth_child,
                        nth_of_type: kk.nth_of_type,
                        attributes: {}
                      };
                      return WT(kk).filter((kk => {
                        let [ek] = kk;
                        return 0 === ek.indexOf("attr__")
                      })).forEach((kk => {
                        let [ek, Ck] = kk;
                        return Xk.attributes[ek] = Ck
                      })), Xk
                    }))
                  }(Uk)) : "")
                }, (null === (Gk = Qk[0]) || void 0 === Gk ? void 0 : Gk.$el_text) ? {
                  $el_text: null === (Vk = Qk[0]) || void 0 === Vk ? void 0 : Vk.$el_text
                } : {}, Pk && "click" === Ck.type ? {
                  $external_click_url: Pk
                } : {}, Jk),
                target: kk
              };
              var Uk, Rk
            }(Xk, {
              e: kk,
              maskAllElementAttributes: Sk.maskAllElementAttributes,
              maskAllText: Sk.maskAllText,
              elementAttributeIgnoreList: Sk.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Sk.disableCaptureUrlHashes
            });
            if (Tk) return !1;
            const ik = this.getElementSelectors(Xk, wk);
            if (ik && ik.length > 0 && (Ck.$element_selectors = ik), ek === BY) {
              const ek = kk.type || "clipboard";
              if ("paste" !== ek) {
                var Vk, Yk;
                const kk = null == Ne || null === (Vk = Ne.getSelection()) || void 0 === Vk ? void 0 : Vk.toString(),
                  ek = Dw(kk);
                if (!ek) return !1;
                Ck.$selected_content = ek, Ck.$clipboard_text_length = null !== (Yk = null == kk ? void 0 : kk.length) && void 0 !== Yk ? Yk : 0
              }
              Ck.$copy_type = ek
            }
            return null === (Gk = this._client) || void 0 === Gk || Gk.capture(ek, Ck), !0
          }
        }
        isBrowserSupported() {
          return yC(null == kC ? void 0 : kC.querySelectorAll)
        }
      },
      Xd = class {
        constructor(kk) {
          this._instance = kk
        }
        refresh(kk) {
          const ek = this._instance.config,
            Ck = UC(ek.autocapture) ? ek.autocapture : void 0;
          kk.enabled = !!ek.autocapture, kk.rageclick = ek.rageclick, kk.maskAllElementAttributes = ek.mask_all_element_attributes, kk.maskAllText = ek.mask_all_text, kk.disableCaptureUrlHashes = ek.disable_capture_url_hashes, kk.getCurrentUrl = ek.get_current_url, kk.remoteRequestsDisabled = this._instance._shouldDisableFlags(), kk.url_allowlist = null == Ck ? void 0 : Ck.url_allowlist, kk.url_ignorelist = null == Ck ? void 0 : Ck.url_ignorelist, kk.dom_event_allowlist = null == Ck ? void 0 : Ck.dom_event_allowlist, kk.element_allowlist = null == Ck ? void 0 : Ck.element_allowlist, kk.css_selector_allowlist = null == Ck ? void 0 : Ck.css_selector_allowlist, kk.css_selector_ignorelist = null == Ck ? void 0 : Ck.css_selector_ignorelist, kk.element_attribute_ignorelist = null == Ck ? void 0 : Ck.element_attribute_ignorelist, kk.capture_copied_text = null == Ck ? void 0 : Ck.capture_copied_text
        }
      };
    const Sd = ET("[ExceptionAutocapture]"),
      od = () => {},
      Td = kk => {
        var ek;
        if (yC(kk)) return null !== (ek = kk.__posthog_layer__) && void 0 !== ek ? ek : kk.__rrweb_layer__
      };

    function wd(kk, ek, Ck) {
      try {
        if (!(ek in kk)) return od;
        const Xk = {
            next: kk[ek]
          },
          Sk = Ck((function() {
            for (var kk = arguments.length, ek = new Array(kk), Ck = 0; Ck < kk; Ck++) ek[Ck] = arguments[Ck];
            return Xk.next.apply(this, ek)
          }));
        return yC(Sk) && (Sk.prototype = Sk.prototype || {}, Object.defineProperties(Sk, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Xk
          }
        })), kk[ek] = Sk, () => {
          if (kk[ek] === Sk) return void(kk[ek] = Xk.next);
          let Ck = kk[ek],
            Tk = Td(Ck);
          for (; Tk;) {
            if (Tk.next === Sk) return void(Tk.next = Xk.next);
            Ck = Tk.next, Tk = Td(Ck)
          }
        }
      } catch (kk) {
        return od
      }
    }
    const Gd = ET("[TracingHeaders]"),
      Vd = ET("[Web Vitals]"),
      Yd = 9e5,
      dd = ["CLS", "FCP", "INP", "LCP"],
      ud = ["INP", "LCP"],
      Kd = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Qd = "disabled",
      Jd = "lazy_loading",
      Pd = ET("[SessionRecording]"),
      xd = [qe, be, re, Me, je, Le, ze, he, De],
      cd = ET("[Heatmaps]");

    function Ad(kk) {
      return UC(kk) && "clientX" in kk && "clientY" in kk && aC(kk.clientX) && aC(kk.clientY)
    }
    const yd = ET("[Product Tours]"),
      Ud = kk => {
        var ek;
        return !kk.config.disable_product_tours && !!(null === (ek = kk.persistence) || void 0 === ek ? void 0 : ek.get_property(Ik))
      },
      Rd = ["$set_once", "$set"],
      ld = ET("[SiteApps]"),
      pd = "Error while initializing PostHog app with config id ",
      nd = (kk, ek) => (null == kk ? void 0 : kk.then) ? kk.then(ek) : ek(kk),
      fd = "SDK is not enabled or survey functionality is not yet loaded",
      Zd = "Disabled. Not loading surveys.";
    var qd = class {
      constructor(kk, ek) {
        this._configSource = kk, this._initialClientState = ek, this.name = pY, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = kk => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!kk.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), QY.warn("Remote config unavailable. Not loading surveys.");
          const ek = kk.config.surveys;
          if (ZC(ek)) return QY.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = bC(ek) ? ek : ek.length > 0, QY.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = kk => {
          this._activeMatchingSurveyCallbacks.slice().forEach((ek => this._notifyActiveMatchingSurveyCallback(ek, kk)))
        }
      }
      setup(kk) {
        if (!this._disposed) return this._initializingClient = kk, nd(kk.kv.initialize(), (() => {
          if (this._initializingClient !== kk || this._disposed) return;
          this._initializingClient = void 0, this._client = kk;
          const ek = kk.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? ek.dispose() : (this._remoteConfigSubscription = ek, this.loadIfEnabled())
        }))
      }
      dispose() {
        var kk, ek, Ck, Xk, Sk;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (kk = this._remoteConfigSubscription) || void 0 === kk || kk.dispose(), this._remoteConfigSubscription = void 0, null === (ek = this._surveyEventReceiver) || void 0 === ek || ek.dispose(), this._surveyEventReceiver = null, null === (Ck = this._surveyManager) || void 0 === Ck || null === (Xk = Ck.dispose) || void 0 === Xk || Xk.call(Ck), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((kk => {
          kk.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Sk = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Sk || Sk.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((kk => clearTimeout(kk))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var kk, ek;
        null === (kk = this._surveyManager) || void 0 === kk || null === (ek = kk.clearInMemoryInProgressSurveyState) || void 0 === ek || ek.call(kk);
        try {
          var Ck;
          null === (Ck = this._surveyEventReceiver) || void 0 === Ck || Ck.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const kk = [];
          for (let ek = 0; ek < localStorage.length; ek++) {
            const Ck = localStorage.key(ek);
            ((null == Ck ? void 0 : Ck.startsWith("seenSurvey_")) || (null == Ck ? void 0 : Ck.startsWith("inProgressSurvey_"))) && kk.push(Ck)
          }
          kk.forEach((kk => localStorage.removeItem(kk)))
        } catch (kk) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const kk = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void QY.info("Already initializing surveys, skipping...");
        if (kk.disableSurveys) return void QY.info(Zd);
        if (kk.cookielessMode && this._configSource.isOptedOut()) return void QY.info("Not loading surveys in cookieless mode without consent.");
        const ek = this._configSource.getExtensions();
        if (!ek) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (lC(this._isSurveysEnabled) && !kk.advancedEnableSurveys) return;
        const Ck = this._isSurveysEnabled || kk.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const kk = ek.generateSurveys;
          if (kk) return this._completeSurveyInitialization(kk, Ck), void(this._isInitializingSurveys = !1);
          const Xk = ek.loadExternalDependency;
          if (!Xk) return this._handleSurveyLoadError(se), void(this._isInitializingSurveys = !1);
          Xk((kk => {
            try {
              if (this._disposed) return;
              const ek = this._configSource.getExtensions();
              kk || !(null == ek ? void 0 : ek.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", kk) : this._completeSurveyInitialization(ek.generateSurveys, Ck)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (kk) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", kk), kk
        }
      }
      _completeSurveyInitialization(kk, ek) {
        var Ck, Xk;
        if (this._disposed) return;
        this._surveyManager = kk(ek), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Sk = null === (Ck = null !== (Xk = this._client) && void 0 !== Xk ? Xk : this._initialClientState) || void 0 === Ck ? void 0 : Ck.kv.get(we);
        Sk && this._registerEventOrActionBasedSurveys(Sk), QY.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(kk, ek) {
        this._surveyInitializationFailed = !0, QY.error(kk, ek), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: kk
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: kk
        })
      }
      onSurveysLoaded(kk) {
        return this._surveyCallbacks.push(kk), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((ek => ek !== kk))
        }
      }
      getSurveys(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Ck;
        const Xk = null !== (Ck = this._client) && void 0 !== Ck ? Ck : this._initialClientState;
        if (!Xk || this._disposed) return;
        if (this._config.disableSurveys) return QY.info(Zd), kk([]);
        const Sk = Xk.kv.get(we);
        if (Sk && !ek) return kk(Sk, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((ek => {
          let {
            surveys: Ck,
            context: Xk
          } = ek;
          this._disposed || kk(Ck, Xk)
        })).catch((kk => QY.error("Error in survey callback", kk)));
        const Tk = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Xk.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((kk => {
          try {
            return this._handleSurveyResponse(Xk, kk)
          } catch (kk) {
            return QY.error("Error processing surveys response", kk), this._handleSurveyResponse(Xk, {
              statusCode: 0,
              error: kk
            })
          }
        }), (kk => this._handleSurveyResponse(Xk, {
          statusCode: 0,
          error: kk
        })));
        this._getSurveysInFlightPromise = Tk;
        const wk = () => {
          this._getSurveysInFlightPromise === Tk && (this._getSurveysInFlightPromise = null)
        };
        Tk.then((ek => {
          wk(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(ek.context), kk(ek.surveys, ek.context))
        }), wk).catch((kk => QY.error("Error in survey callback", kk)))
      }
      _sendSurveysRequest(kk, ek) {
        const Ck = this._client;
        return Ck ? Ck.sendRequest(kk, ek) : new Promise((kk => kk({
          statusCode: 0,
          error: new Error(fd)
        })))
      }
      _handleSurveyResponse(kk, ek) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: fd
          }
        };
        const Ck = ek.statusCode;
        if (200 !== Ck || !ek.json) {
          const kk = `Surveys API could not be loaded, status: ${Ck}`;
          return 0 !== Ck ? QY.error(kk) : ek.error || QY.warn(kk), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: kk
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Xk = ek.json.surveys || [];
        return kk.kv.set({
          [we]: Xk,
          [ie]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Xk), {
          surveys: Xk,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(kk) {
        var ek;
        const Ck = kk.filter((kk => function(kk) {
          return !(!kk.start_date || kk.end_date)
        }(kk) && (SY(kk) || function(kk) {
          var ek;
          return !!(null === (ek = kk.conditions) || void 0 === ek || null === (ek = ek.actions) || void 0 === ek || null === (ek = ek.values) || void 0 === ek ? void 0 : ek.length)
        }(kk))));
        null === (ek = this._surveyEventReceiver) || void 0 === ek || ek.replace(Ck)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var kk, ek;
        const Ck = null === (kk = null !== (ek = this._client) && void 0 !== ek ? ek : this._initialClientState) || void 0 === kk ? void 0 : kk.kv.get(ie);
        return aC(Ck) && Date.now() - Ck > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return aC(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(kk, ek) {
        var Ck;
        const Xk = {
          id: kk,
          current_iteration: null !== (Ck = null == ek ? void 0 : ek.iteration) && void 0 !== Ck ? Ck : null
        };
        JY(Xk);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (kk) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(kk) {
        for (const ek of this._surveyCallbacks) try {
          if (!kk.isLoaded) return ek([], kk);
          this.getSurveys(ek)
        } catch (kk) {
          QY.error("Error in survey callback", kk)
        }
      }
      getActiveMatchingSurveys(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!ZC(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(kk, ek);
        QY.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(kk) {
        var ek, Ck;
        if (this._disposed) return () => {};
        const Xk = {
          callback: kk,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Xk), this._startActiveMatchingSurveyConditions();
        const Sk = null === (ek = null !== (Ck = this._client) && void 0 !== Ck ? Ck : this._initialClientState) || void 0 === ek ? void 0 : ek.kv.get(we);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Sk && !ZC(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Xk, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Xk), () => {
          var kk;
          Xk.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((kk => kk !== Xk)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (kk = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === kk || kk.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var kk, ek, Ck;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (kk = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== kk || (this._activeMatchingSurveyConditionsUnsubscribe = null === (ek = (Ck = this._configSource).onMatchingConditionsChanged) || void 0 === ek ? void 0 : ek.call(Ck, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(kk, ek) {
        if (this._disposed || !kk.active) return;
        const Ck = ++kk.revision,
          Xk = Xk => {
            if (!this._disposed && kk.active && Ck === kk.revision) try {
              const Ck = null != ek ? ek : {
                  isLoaded: !0
                },
                Sk = JSON.stringify([Xk, Ck]);
              if (Sk === kk.lastResult) return;
              kk.lastResult = Sk, kk.callback(Xk, Ck)
            } catch (kk) {
              QY.error("Error in active matching surveys callback", kk)
            }
          };
        try {
          ek && !ek.isLoaded ? Xk([]) : this.getActiveMatchingSurveys(Xk)
        } catch (kk) {
          QY.error("Error in active matching surveys callback", kk)
        }
      }
      _getSurveyById(kk) {
        let ek = null;
        return this.getSurveys((Ck => {
          var Xk;
          ek = null !== (Xk = Ck.find((ek => ek.id === kk))) && void 0 !== Xk ? Xk : null
        })), ek
      }
      _checkSurveyEligibility(kk) {
        if (ZC(this._surveyManager)) return {
          eligible: !1,
          reason: fd
        };
        const ek = "string" == typeof kk ? this._getSurveyById(kk) : kk;
        return ek ? this._surveyManager.checkSurveyEligibility(ek) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(kk) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (ZC(this._surveyManager)) return {
          eligible: !1,
          reason: fd
        };
        const ek = "string" == typeof kk ? this._getSurveyById(kk) : kk;
        return ek ? this._surveyManager.checkSurveyRenderability(ek) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(kk) {
        if (ZC(this._surveyManager)) return QY.warn("init was not called"), {
          visible: !1,
          disabledReason: fd
        };
        const ek = this._checkSurveyRenderability(kk);
        return {
          visible: ek.eligible,
          disabledReason: ek.reason
        }
      }
      canRenderSurveyAsync(kk, ek) {
        return ZC(this._surveyManager) ? (QY.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: fd
        })) : new Promise((Ck => {
          this.getSurveys((ek => {
            var Xk;
            const Sk = null !== (Xk = ek.find((ek => ek.id === kk))) && void 0 !== Xk ? Xk : null;
            if (Sk) {
              const kk = this._checkSurveyRenderability(Sk);
              Ck({
                visible: kk.eligible,
                disabledReason: kk.reason
              })
            } else Ck({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), ek)
        }))
      }
      renderSurvey(kk, ek, Ck) {
        var Xk;
        if (!this._configSource.isCapturing()) return;
        if (ZC(this._surveyManager)) return void QY.warn("init was not called");
        const Sk = "string" == typeof kk ? this._getSurveyById(kk) : kk;
        if (!(null == Sk ? void 0 : Sk.id)) return void QY.warn("Survey not found");
        if (!PY.includes(Sk.type)) return void QY.warn(`Surveys of type ${Sk.type} cannot be rendered in the app`);
        const Tk = null == kC ? void 0 : kC.querySelector(ek);
        if (Tk) {
          if (null === (Xk = Sk.appearance) || void 0 === Xk ? void 0 : Xk.surveyPopupDelaySeconds) {
            QY.info(`Rendering survey ${Sk.id} with delay of ${Sk.appearance.surveyPopupDelaySeconds} seconds`);
            const kk = setTimeout((() => {
              var ek, Xk;
              this._renderTimeouts.delete(kk), !this._disposed && this._configSource.isCapturing() && (QY.info(`Rendering survey ${Sk.id} with delay of ${null===(ek=Sk.appearance)||void 0===ek?void 0:ek.surveyPopupDelaySeconds} seconds`), null === (Xk = this._surveyManager) || void 0 === Xk || Xk.renderSurvey(Sk, Tk, Ck), QY.info(`Survey ${Sk.id} rendered`))
            }), 1e3 * Sk.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(kk)
          }
          this._surveyManager.renderSurvey(Sk, Tk, Ck)
        } else QY.warn("Survey element not found")
      }
      displaySurvey(kk, ek) {
        var Ck;
        if (!this._configSource.isCapturing()) return;
        if (ZC(this._surveyManager)) return void QY.warn("init was not called");
        const Xk = this._getSurveyById(kk);
        if (!Xk) return void QY.warn("Survey not found");
        let Sk = Xk;
        if ((null === (Ck = Xk.appearance) || void 0 === Ck ? void 0 : Ck.surveyPopupDelaySeconds) && ek.ignoreDelay && (Sk = cS(cS({}, Xk), {}, {
            appearance: cS(cS({}, Xk.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), ek.displayType !== MG && ek.initialResponses && QY.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === ek.ignoreConditions) {
          const kk = this._checkSurveyEligibility(Xk);
          if (!kk.eligible) return void QY.warn("Survey is not eligible to be displayed: ", kk.reason)
        }
        ek.displayType !== jG ? this._surveyManager.handlePopoverSurvey(Sk, ek) : this.renderSurvey(Sk, ek.selector, ek.properties)
      }
      cancelPendingSurvey(kk) {
        ZC(this._surveyManager) ? QY.warn("init was not called") : this._surveyManager.cancelSurvey(kk)
      }
      handlePageUnload() {
        var kk, ek;
        null === (kk = this._surveyManager) || void 0 === kk || null === (ek = kk.handlePageUnload) || void 0 === ek || ek.call(kk)
      }
    };

    function bd(kk, ek, Ck) {
      if (ZC(kk)) return !1;
      switch (Ck) {
        case "exact":
          return kk === ek;
        case "contains": {
          const Ck = ek.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Ck, "i").test(kk)
        }
        case "regex":
          try {
            return new RegExp(ek).test(kk)
          } catch (kk) {
            return !1
          }
        default:
          return !1
      }
    }
    var rd = class {
        constructor(kk) {
          this._instance = kk, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new NV, this._checkStep = (kk, ek) => this._checkStepEvent(kk, ek) && this._checkStepUrl(kk, ek) && this._checkStepElement(kk, ek) && this._checkStepProperties(kk, ek), this._checkStepEvent = (kk, ek) => !(null == ek ? void 0 : ek.event) || (null == kk ? void 0 : kk.event) === (null == ek ? void 0 : ek.event)
        }
        init() {
          var kk, ek;
          lC(null === (kk = this._instance) || void 0 === kk ? void 0 : kk._addCaptureHook) || (this._captureHookUnsubscribe = null === (ek = this._instance) || void 0 === ek ? void 0 : ek._addCaptureHook(((kk, ek) => {
            this.on(kk, ek)
          })))
        }
        dispose() {
          var kk, ek;
          null === (kk = this._captureHookUnsubscribe) || void 0 === kk || kk.call(this), this._captureHookUnsubscribe = void 0, null === (ek = this._instance) || void 0 === ek || null === (ek = ek.autocapture) || void 0 === ek || ek.setElementSelectors(new Set, this), this._debugEventEmitter = new NV
        }
        register(kk) {
          var ek, Ck;
          if (!lC(null === (ek = this._instance) || void 0 === ek ? void 0 : ek._addCaptureHook) && (kk.forEach((kk => {
              var ek;
              this._actionRegistry.add(kk), null === (ek = kk.steps) || void 0 === ek || ek.forEach((kk => {
                this._actionEvents.add((null == kk ? void 0 : kk.event) || "")
              }))
            })), null === (Ck = this._instance) || void 0 === Ck ? void 0 : Ck.autocapture)) {
            const kk = new Set;
            this._actionRegistry.forEach((ek => {
              var Ck;
              null === (Ck = ek.steps) || void 0 === Ck || Ck.forEach((ek => {
                (null == ek ? void 0 : ek.selector) && kk.add(ek.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(kk, this)
          }
        }
        replace(kk) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(kk)
        }
        on(kk, ek) {
          null != ek && 0 != kk.length && (this._actionEvents.has(kk) || this._actionEvents.has(ek.event)) && this._actionRegistry.forEach((kk => {
            this._checkAction(ek, kk) && this._debugEventEmitter.emit("actionCaptured", kk.name)
          }))
        }
        _addActionHook(kk) {
          this.onAction("actionCaptured", (ek => kk(ek)))
        }
        _checkAction(kk, ek) {
          if (null == (null == ek ? void 0 : ek.steps)) return !1;
          for (const Ck of ek.steps)
            if (this._checkStep(kk, Ck)) return !0;
          return !1
        }
        onAction(kk, ek) {
          return this._debugEventEmitter.on(kk, ek)
        }
        _checkStepUrl(kk, ek) {
          if (null == ek ? void 0 : ek.url) {
            var Ck;
            const Xk = null == kk || null === (Ck = kk.properties) || void 0 === Ck ? void 0 : Ck.$current_url;
            if (!Xk || "string" != typeof Xk) return !1;
            if (!bd(Xk, ek.url, ek.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(kk, ek) {
          return !!this._checkStepHref(kk, ek) && !!this._checkStepText(kk, ek) && !!this._checkStepSelector(kk, ek)
        }
        _checkStepHref(kk, ek) {
          var Ck;
          if (!(null == ek ? void 0 : ek.href)) return !0;
          const Xk = this._getElementsList(kk);
          if (Xk.length > 0) return Xk.some((kk => bd(kk.href, ek.href, ek.href_matching || "exact")));
          const Sk = (null == kk || null === (Ck = kk.properties) || void 0 === Ck ? void 0 : Ck.$elements_chain) || "";
          return !!Sk && bd(function(kk) {
            const ek = kk.match(/(?::|")href="(.*?)"/);
            return ek ? ek[1] : ""
          }(Sk), ek.href, ek.href_matching || "exact")
        }
        _checkStepText(kk, ek) {
          var Ck;
          if (!(null == ek ? void 0 : ek.text)) return !0;
          const Xk = this._getElementsList(kk);
          if (Xk.length > 0) return Xk.some((kk => bd(kk.text, ek.text, ek.text_matching || "exact") || bd(kk.$el_text, ek.text, ek.text_matching || "exact")));
          const Sk = (null == kk || null === (Ck = kk.properties) || void 0 === Ck ? void 0 : Ck.$elements_chain) || "";
          return !!Sk && (Tk = function(kk) {
            const ek = [],
              Ck = /(?::|")text="(.*?)"/g;
            let Xk;
            for (; !ZC(Xk = Ck.exec(kk));) ek.includes(Xk[1]) || ek.push(Xk[1]);
            return ek
          }(Sk), wk = ek.text, ik = ek.text_matching || "exact", Tk.some((kk => bd(kk, wk, ik))));
          var Tk, wk, ik
        }
        _checkStepSelector(kk, ek) {
          var Ck, Xk;
          if (!(null == ek ? void 0 : ek.selector)) return !0;
          const Sk = null == kk || null === (Ck = kk.properties) || void 0 === Ck ? void 0 : Ck.$element_selectors;
          if (null == Sk ? void 0 : Sk.includes(ek.selector)) return !0;
          const Tk = (null == kk || null === (Xk = kk.properties) || void 0 === Xk ? void 0 : Xk.$elements_chain) || "";
          if (ek.selector_regex && Tk) try {
            return new RegExp(ek.selector_regex).test(Tk)
          } catch (kk) {
            return !1
          }
          return !1
        }
        _getElementsList(kk) {
          var ek;
          return null == (null == kk || null === (ek = kk.properties) || void 0 === ek ? void 0 : ek.$elements) ? [] : null == kk ? void 0 : kk.properties.$elements
        }
        _checkStepProperties(kk, ek) {
          return !(null == ek ? void 0 : ek.properties) || 0 === ek.properties.length || iY(ek.properties.reduce(((kk, ek) => {
            const Ck = AC(ek.value) ? ek.value.map(String) : null != ek.value ? [String(ek.value)] : [];
            return kk[ek.key] = {
              values: Ck,
              operator: ek.operator || "exact"
            }, kk
          }), {}), null == kk ? void 0 : kk.properties)
        }
      },
      Md = class {
        constructor(kk, ek) {
          var Ck, Xk;
          this._pendingActivatedItems = [], this._instance = kk, this._onActivationChanged = ek, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Ck = this._instance) || void 0 === Ck || null === (Xk = Ck.onSessionId) || void 0 === Xk ? void 0 : Xk.call(Ck, (kk => this._onSessionIdChanged(kk)))
        }
        _shouldPersistArmedActivation(kk) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(kk) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(kk, ek) {
          return !!kk && iY(kk.propertyFilters, null == ek ? void 0 : ek.properties)
        }
        _buildEventToItemMap(kk, ek) {
          const Ck = new Map;
          return kk.forEach((kk => {
            var Xk;
            null === (Xk = kk.conditions) || void 0 === Xk || null === (Xk = Xk[ek]) || void 0 === Xk || null === (Xk = Xk.values) || void 0 === Xk || Xk.forEach((ek => {
              if (null == ek ? void 0 : ek.name) {
                const Xk = Ck.get(ek.name) || [];
                Xk.push(kk.id), Ck.set(ek.name, Xk)
              }
            }))
          })), Ck
        }
        _getMatchingItems(kk, ek, Ck) {
          const Xk = (Ck === UG ? this._eventToItems : this._cancelEventToItems).get(kk);
          let Sk = [];
          return this._getItems((kk => {
            Sk = kk.filter((kk => null == Xk ? void 0 : Xk.includes(kk.id)))
          })), Sk.filter((Xk => {
            var Sk;
            const Tk = null === (Sk = Xk.conditions) || void 0 === Sk || null === (Sk = Sk[Ck]) || void 0 === Sk || null === (Sk = Sk.values) || void 0 === Sk ? void 0 : Sk.find((ek => ek.name === kk));
            return this._doesEventMatchFilter(Tk, ek)
          }))
        }
        register(kk) {
          this._register(kk, !1)
        }
        replace(kk) {
          this._register(kk, !0)
        }
        _register(kk, ek) {
          var Ck;
          lC(null === (Ck = this._instance) || void 0 === Ck ? void 0 : Ck._addCaptureHook) || (this._setupEventBasedItems(kk, ek), this._setupActionBasedItems(kk, ek))
        }
        _setupActionBasedItems(kk, ek) {
          const Ck = kk.filter((kk => {
            var ek;
            return null === (ek = kk.conditions) || void 0 === ek || null === (ek = ek.actions) || void 0 === ek || null === (ek = ek.values) || void 0 === ek ? void 0 : ek.length
          }));
          var Xk;
          if (ek && this._actionToItems.clear(), 0 === Ck.length) return void(ek && (null === (Xk = this._actionMatcher) || void 0 === Xk || Xk.replace([])));
          this._actionMatcher || (this._actionMatcher = new rd(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((kk => this.onAction(kk))));
          const Sk = [];
          Ck.forEach((kk => {
            var ek;
            null === (ek = kk.conditions) || void 0 === ek || null === (ek = ek.actions) || void 0 === ek || ek.values.forEach((ek => {
              if (Sk.push(ek), ek.name) {
                var Ck;
                const Xk = null !== (Ck = this._actionToItems.get(ek.name)) && void 0 !== Ck ? Ck : [];
                Xk.includes(kk.id) || Xk.push(kk.id), this._actionToItems.set(ek.name, Xk)
              }
            }))
          })), ek ? this._actionMatcher.replace(Sk) : this._actionMatcher.register(Sk)
        }
        _mergeItemMaps(kk, ek) {
          ek.forEach(((ek, Ck) => {
            var Xk;
            const Sk = null !== (Xk = kk.get(Ck)) && void 0 !== Xk ? Xk : [];
            ek.forEach((kk => {
              Sk.includes(kk) || Sk.push(kk)
            })), kk.set(Ck, Sk)
          }))
        }
        _setupEventBasedItems(kk, ek) {
          var Ck, Xk;
          const Sk = kk.filter((kk => {
              var ek, Ck;
              return (null === (ek = kk.conditions) || void 0 === ek ? void 0 : ek.events) && (null === (Ck = kk.conditions) || void 0 === Ck || null === (Ck = Ck.events) || void 0 === Ck || null === (Ck = Ck.values) || void 0 === Ck ? void 0 : Ck.length) > 0
            })),
            Tk = kk.filter((kk => {
              var ek, Ck;
              return (null === (ek = kk.conditions) || void 0 === ek ? void 0 : ek.cancelEvents) && (null === (Ck = kk.conditions) || void 0 === Ck || null === (Ck = Ck.cancelEvents) || void 0 === Ck || null === (Ck = Ck.values) || void 0 === Ck ? void 0 : Ck.length) > 0
            })),
            wk = this._buildEventToItemMap(kk, UG),
            ik = this._buildEventToItemMap(kk, RG);
          ek ? (this._eventToItems = wk, this._cancelEventToItems = ik) : (this._mergeItemMaps(this._eventToItems, wk), this._mergeItemMaps(this._cancelEventToItems, ik)), (0 !== Sk.length || 0 !== Tk.length || kk.some((kk => {
            var ek;
            return null === (ek = kk.conditions) || void 0 === ek || null === (ek = ek.actions) || void 0 === ek || null === (ek = ek.values) || void 0 === ek ? void 0 : ek.length
          }))) && (null !== (Ck = this._captureHookUnsubscribe) && void 0 !== Ck || (this._captureHookUnsubscribe = null === (Xk = this._instance) || void 0 === Xk ? void 0 : Xk._addCaptureHook(((kk, ek) => {
            this.onEvent(kk, ek)
          }))))
        }
        onEvent(kk, ek) {
          var Ck, Xk;
          const Sk = this._getLogger(),
            Tk = (null == ek || null === (Ck = ek.properties) || void 0 === Ck ? void 0 : Ck.$survey_id) || (null == ek || null === (Xk = ek.properties) || void 0 === Xk ? void 0 : Xk.$product_tour_id);
          if (Tk && this.getActivatedIds().includes(Tk)) {
            const Ck = this._activationOutcome(kk, Tk, ek);
            if ("consume" === Ck) return Sk.info("event consumed activated item, removing it", {
              event: kk,
              itemId: Tk
            }), void this._deactivateItems([Tk]);
            if ("persist" === Ck) return Sk.info("shown item promoted to persisted activation", {
              event: kk,
              itemId: Tk
            }), this._persistActivation(Tk), void this._clearActivationTimestamps([Tk])
          }
          if (this._cancelEventToItems.has(kk)) {
            const Ck = this._getMatchingItems(kk, ek, RG);
            Ck.length > 0 && (Sk.info("cancel event matched, cancelling items", {
              event: kk,
              itemsToCancel: Ck.map((kk => kk.id))
            }), this._deactivateItems(Ck.map((kk => kk.id))), Ck.forEach((kk => this._cancelPendingItem(kk.id))))
          }
          if (!this._eventToItems.has(kk)) return;
          Sk.info("event name matched", {
            event: kk,
            eventPayload: ek,
            items: this._eventToItems.get(kk)
          });
          const wk = this._getMatchingItems(kk, ek, UG);
          this._activateItems(wk.map((kk => kk.id)))
        }
        onAction(kk) {
          this._actionToItems.has(kk) && this._activateItems(this._actionToItems.get(kk) || [])
        }
        _activateItems(kk) {
          var ek, Ck;
          if (0 === kk.length) return;
          const Xk = !!(null === (ek = this._instance) || void 0 === ek || null === (Ck = ek.get_session_id) || void 0 === Ck ? void 0 : Ck.call(ek)),
            Sk = [];
          for (const Tk of kk) Xk && this._shouldPersistArmedActivation(Tk) ? this._persistActivation(Tk) && this._recordActivationTimestamp(Tk) : Sk.push(Tk);
          Sk.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Sk])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(kk) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((ek => ek !== kk));
          const ek = this._getPersistedActivatedIds();
          return !ek.includes(kk) && (this._setActivatedItems([...ek, kk]), this._stampActivationSession(), !0)
        }
        _deactivateItems(kk) {
          const ek = new Set(kk);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((kk => !ek.has(kk)));
          const Ck = this._getRawPersistedActivatedIds(),
            Xk = Ck.filter((kk => !ek.has(kk)));
          Xk.length !== Ck.length && (this._setActivatedItems(Xk), 0 === Xk.length && this._clearActivationSession()), this._clearActivationTimestamps(kk), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var kk;
            null === (kk = this._onActivationChanged) || void 0 === kk || kk.call(this)
          } catch (kk) {
            this._getLogger().error("Error while handling activated items change", kk)
          }
        }
        _getRawActivationTimestamps() {
          var kk;
          const ek = this._getActivationTimestampsKey();
          if (!ek) return {};
          const Ck = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.props[ek];
          return Ck && "object" == typeof Ck ? Ck : {}
        }
        _recordActivationTimestamp(kk) {
          if (!this._getActivationTimestampsKey()) return;
          const ek = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(cS(cS({}, ek), {}, {
            [kk]: Date.now()
          }))
        }
        _clearActivationTimestamps(kk) {
          if (!this._getActivationTimestampsKey()) return;
          const ek = this._getRawActivationTimestamps(),
            Ck = {};
          let Xk = !1;
          for (const [Sk, Tk] of Object.entries(ek)) kk.includes(Sk) ? Xk = !0 : Ck[Sk] = Tk;
          Xk && (RC(Ck) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Ck))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(kk) {
          if (!this._getPersistedActivatedIds().includes(kk)) return;
          const ek = this._getRawActivationTimestamps()[kk];
          return aC(ek) ? ek : void 0
        }
        _getRawPersistedActivatedIds() {
          var kk;
          const ek = this._getActivatedKey();
          return (null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.props[ek]) || []
        }
        _getPersistedActivatedIds() {
          var kk, ek, Ck;
          const Xk = this._getRawPersistedActivatedIds();
          if (0 === Xk.length) return [];
          const Sk = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.props[this._getActivatedSessionKey()],
            Tk = null === (ek = this._instance) || void 0 === ek || null === (Ck = ek.get_session_id) || void 0 === Ck ? void 0 : Ck.call(ek);
          return Tk && Sk === Tk ? Xk : []
        }
        _stampActivationSession() {
          var kk, ek;
          const Ck = null === (kk = this._instance) || void 0 === kk || null === (ek = kk.get_session_id) || void 0 === ek ? void 0 : ek.call(kk);
          Ck && this._setActivatedSession(Ck)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(kk) {
          var ek;
          const Ck = null === (ek = this._instance) || void 0 === ek || null === (ek = ek.persistence) || void 0 === ek ? void 0 : ek.props[this._getActivatedSessionKey()];
          if (Ck && Ck !== kk) {
            const kk = this._getRawPersistedActivatedIds(),
              ek = this._getRawActivationTimestamps();
            kk.length > 0 && (this._setActivatedItems([]), kk.filter((kk => aC(ek[kk]))).forEach((kk => this._cancelPendingItem(kk)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), kk.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((kk => !this._isItemPermanentlyIneligible(kk)))
        }
        dispose() {
          var kk, ek, Ck;
          null === (kk = this._sessionIdUnsubscribe) || void 0 === kk || kk.call(this), this._sessionIdUnsubscribe = void 0, null === (ek = this._captureHookUnsubscribe) || void 0 === ek || ek.call(this), this._captureHookUnsubscribe = void 0, null === (Ck = this._actionMatcher) || void 0 === Ck || Ck.dispose(), this._actionMatcher = void 0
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
      jd = class extends Md {
        constructor(kk, ek) {
          super(kk, ek)
        }
        _getActivatedKey() {
          return Ge
        }
        _getActivatedSessionKey() {
          return Ve
        }
        _getActivationTimestampsKey() {
          return Ye
        }
        _writeActivationTimestamps(kk) {
          var ek;
          null === (ek = this._instance) || void 0 === ek || null === (ek = ek.persistence) || void 0 === ek || ek.register({
            $surveys_activated_timestamps: kk
          })
        }
        _clearActivationTimestampsStore() {
          var kk;
          null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk || kk.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(kk) {
          var ek;
          let Ck;
          this._getItems((ek => {
            Ck = ek.find((ek => ek.id === kk))
          }));
          const Xk = null == Ck || null === (ek = Ck.appearance) || void 0 === ek ? void 0 : ek.surveyPopupDelaySeconds;
          return aC(Xk) && Xk > 0
        }
        _getShownEventName() {
          return fG
        }
        _getItems(kk) {
          var ek;
          null === (ek = this._instance) || void 0 === ek || ek.getSurveys(kk)
        }
        _cancelPendingItem(kk) {
          var ek;
          null === (ek = this._instance) || void 0 === ek || ek.cancelPendingSurvey(kk)
        }
        _getLogger() {
          return QY
        }
        _setActivatedItems(kk) {
          var ek;
          null === (ek = this._instance) || void 0 === ek || null === (ek = ek.persistence) || void 0 === ek || ek.register({
            $surveys_activated: kk
          })
        }
        _setActivatedSession(kk) {
          var ek;
          null === (ek = this._instance) || void 0 === ek || null === (ek = ek.persistence) || void 0 === ek || ek.register({
            $surveys_activated_session: kk
          })
        }
        _clearActivatedSession() {
          var kk;
          null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk || kk.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(kk, ek, Ck) {
          var Xk;
          if (kk === aG && !1 === (null == Ck || null === (Xk = Ck.properties) || void 0 === Xk ? void 0 : Xk.$survey_completed)) return "ignore";
          let Sk;
          return this._getItems((kk => {
            Sk = kk.find((kk => kk.id === ek))
          })), !Sk || function(kk) {
            var ek;
            return SY(kk) && !!(null === (ek = kk.conditions) || void 0 === ek || null === (ek = ek.events) || void 0 === ek ? void 0 : ek.repeatedActivation) || "always" === kk.schedule
          }(Sk) ? kk === fG ? "consume" : "ignore" : kk === fG ? "persist" : kk === ZG || kk === aG ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Ld = class {
        constructor(kk) {
          this._instance = kk
        }
        initialize() {}
        get(kk) {
          if ("string" == typeof kk) return this._instance.get_property(kk);
          const ek = {};
          for (const Ck of kk) {
            const kk = this._instance.get_property(Ck);
            lC(kk) || (ek[Ck] = kk)
          }
          return ek
        }
        set(kk, ek) {
          this._instance.register("string" == typeof kk ? {
            [kk]: ek
          } : kk)
        }
        remove(kk) {
          "string" != typeof kk ? kk.forEach((kk => this._instance.unregister(kk))) : this._instance.unregister(kk)
        }
      },
      zd = class {
        constructor(kk) {
          this._instance = kk
        }
        get() {
          const kk = this._instance.config;
          return {
            disableSurveys: kk.disable_surveys,
            cookielessMode: !!kk.cookieless_mode,
            advancedEnableSurveys: kk.advanced_enable_surveys,
            requestTimeoutMs: kk.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const kk = null == iC ? void 0 : iC.__PosthogExtensions__;
          if (!kk) return;
          const {
            generateSurveys: ek,
            loadExternalDependency: Ck
          } = kk;
          return {
            generateSurveys: ek ? kk => ek(this._instance, kk) : void 0,
            loadExternalDependency: Ck ? kk => Ck(this._instance, "surveys", kk) : void 0
          }
        }
        createEventReceiver(kk) {
          return new jd(this._instance, kk)
        }
        onMatchingConditionsChanged(kk) {
          const ek = this._instance._addCaptureHook((ek => {
              "$pageview" !== ek && ek !== fG && ek !== ZG && ek !== aG || kk()
            })),
            Ck = () => kk();
          NT(Ne, "PHSurveyShown", Ck);
          let Xk = !1;
          const Sk = this._instance.onFeatureFlags((() => {
            Xk && kk()
          }));
          return Xk = !0, () => {
            Xk = !1, ek(), Sk(), null == Ne || Ne.removeEventListener("PHSurveyShown", Ck)
          }
        }
      };
    const hd = (null == Ne ? void 0 : Ne.location) ? vi(Ne.location.hash, "__posthog") || vi(location.hash, "state") : null,
      Dd = "_postHogToolbarParams",
      Ed = ET("[Toolbar]"),
      sd = ET("[FeatureFlags]"),
      Id = ET("[FeatureFlags]", {
        debugEnabled: !0
      }),
      td = "\" failed. Feature flags didn't load in time.",
      Wd = [502, 504],
      Hd = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      vd = "connection_error",
      md = kk => {
        const ek = {};
        for (let Ck = 0; kk.length > Ck; Ck++) ek[kk[Ck]] = !0;
        return ek
      },
      Od = kk => {
        const ek = {};
        for (const [Ck, Xk] of WT(kk || {})) Xk && (ek[Ck] = Xk);
        return ek
      };
    var gd = class {
      constructor(kk) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = sd, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const kk = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, kk && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var kk, ek;
          const Ck = this._refreshIntervalMs,
            Xk = null !== (kk = this._dueRefreshIntervalMs) && void 0 !== kk ? kk : Ck;
          lC(Ck) || lC(Xk) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (ek = this._lastRefreshAt) && void 0 !== ek ? ek : 0) < Xk || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Ck : Math.min(2 * Xk, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var kk;
          "visible" === (null === (kk = this._document) || void 0 === kk ? void 0 : kk.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = kk
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(kk) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (kk) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = kk, this._logger = kk.logger.createLogger("[FeatureFlags]"), nd(kk.kv.initialize(), (() => {
          this._initializingClient === kk && (this._initializingClient = void 0, this._client = kk, this._finishSetup(kk))
        }))
      }
      _finishSetup(kk) {
        var ek;
        if (this._client === kk) return this._window && NT(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = kk.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (ek = this._crossTabPersistence) || void 0 === ek ? void 0 : ek.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var kk;
        const ek = this._config.refreshIntervalMs,
          Ck = !this._config.remoteRequestsDisabled && this._document && !lC(ek) && ek > 0 ? ek : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Ck), Ck !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), lC(Ck) || (this._refreshIntervalMs = Ck, this._dueRefreshIntervalMs = Ck, this._scheduleNextRefresh(), (null === (kk = this._document) || void 0 === kk ? void 0 : kk.addEventListener) && (NT(this._document, Uk, this._onVisibilityChange), sT(Hd, (kk => {
          NT(this._document, kk, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        lC(this._refreshIntervalMs) || (lC(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var kk, ek;
        lC(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (kk = this._document) || void 0 === kk || null === (ek = kk.removeEventListener) || void 0 === ek || ek.call(kk, "visibilitychange", this._onVisibilityChange), sT(Hd, (kk => {
          var ek, Ck;
          null === (ek = this._document) || void 0 === ek || null === (Ck = ek.removeEventListener) || void 0 === Ck || Ck.call(ek, kk, this._onUserInteraction, {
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
        var kk, ek, Ck;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "ik"), this._settleReloads(this._activeReloads, "ik"), this._client && (this._clearDebouncer(), null === (kk = this._dynamicProperties) || void 0 === kk || kk.dispose(), this._dynamicProperties = void 0, null === (ek = this._crossTabPersistenceUnsubscribe) || void 0 === ek || ek.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Ck = this._window) || void 0 === Ck || Ck.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(kk) {
        var ek;
        return this._bootstrapState && kk in this._bootstrapState ? this._bootstrapState[kk] : null === (ek = this._client) || void 0 === ek ? void 0 : ek.kv.get(kk)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var kk;
        return !lC(null === (kk = this._client) || void 0 === kk ? void 0 : kk.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(kk) {
        this._persist((() => {
          var ek;
          return null === (ek = this._client) || void 0 === ek ? void 0 : ek.kv.set(kk)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(kk, ek, Ck) {
        if (!this._crossTabPersistence || !kk.$enabled_feature_flags) return;
        const Xk = this._prop("$enabled_feature_flags") || {},
          Sk = kk.$enabled_feature_flags || {},
          Tk = ek.flags || ek.featureFlags,
          wk = ek.flags ? Object.entries(ek.flags).filter((kk => {
            let [, ek] = kk;
            return !(null == ek ? void 0 : ek.failed)
          })).map((kk => {
            let [ek] = kk;
            return ek
          })) : [],
          Vk = !!ek.errorsWhileComputingFlags && !!ek.flags,
          Qk = Vk ? wk : Ck && !AC(Tk) ? Object.keys(Tk || {}) : Array.from(new Set([...Object.keys(Xk), ...Object.keys(Sk)])),
          Jk = this._prop("$feature_flag_payloads") || {},
          Pk = kk.$feature_flag_payloads || {},
          xk = Vk || Ck ? Qk : Array.from(new Set([...Object.keys(Jk), ...Object.keys(Pk)])),
          Ak = !Vk && !Ck,
          yk = !!Ak || Qk,
          Uk = !!Ak || xk,
          Rk = {
            [ik]: yk,
            [Kk]: yk,
            [ck]: Uk
          };
        kk.$feature_flag_details && (Rk[Gk] = yk);
        for (const ik of [dk, Yk, uk]) lC(kk[ik]) || (Rk[ik] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Rk)
      }
      _remove(kk) {
        this._persist((() => {
          var ek;
          return null === (ek = this._client) || void 0 === ek ? void 0 : ek.kv.remove(kk)
        }))
      }
      _persist(kk) {
        try {
          kk()
        } catch (kk) {
          this._logger.error("Failed to update feature flag persistence", kk)
        }
      }
      _rebuildEventProperties() {
        const kk = {};
        for (const Xk of [ik, ck, dk, Ak]) {
          const ek = this._prop(Xk);
          lC(ek) || (kk[Xk] = ek)
        }
        this._baseEventProperties = kk;
        const ek = cS({}, kk),
          Ck = this._prop(Kk);
        if (Ck)
          for (const [Xk, Sk] of Object.entries(Ck)) ek[`$feature/${Xk}`] = Sk;
        this._eventPropertiesWithFlagValues = ek
      }
      _isCacheStale() {
        const kk = this._config.cacheTtlMs;
        if (!kk || 0 >= kk) return !1;
        const ek = this._prop(Yk);
        return "number" != typeof ek || Date.now() - ek > kk
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const kk = this._config.evaluationContexts;
        return (null == kk ? void 0 : kk.length) ? kk.filter((kk => {
          const ek = kk && "string" == typeof kk && kk.trim().length > 0;
          return ek || this._logger.error("Invalid evaluation context found:", kk, "Expected non-empty string"), ek
        })) : []
      }
      _getValidFlagKeys() {
        const kk = this._config.flagKeys;
        if (!lC(kk)) return kk.filter((kk => {
          const ek = kk && "string" == typeof kk && kk.trim().length > 0;
          return ek || this._logger.error("Invalid flag key found:", kk, "Expected non-empty string"), ek
        }))
      }
      initialize() {
        var kk, ek;
        const Ck = this._config,
          Xk = null !== (kk = null === (ek = Ck.bootstrap) || void 0 === ek ? void 0 : ek.featureFlags) && void 0 !== kk ? kk : {};
        if (Object.keys(Xk).length) {
          var Sk, Tk;
          const kk = null !== (Sk = null === (Tk = Ck.bootstrap) || void 0 === Tk ? void 0 : Tk.featureFlagPayloads) && void 0 !== Sk ? Sk : {},
            ek = Object.keys(Xk).filter((kk => !lC(Xk[kk]))).reduce(((kk, ek) => (kk[ek] = Xk[ek], kk)), {}),
            wk = Object.keys(kk).filter((kk => ek[kk])).reduce(((ek, Ck) => (ek[Ck] = kk[Ck], ek)), {});
          return this._receivedFeatureFlags({
            featureFlags: ek,
            featureFlagPayloads: wk
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(kk, ek, Ck) {
        var Xk, Sk;
        const Tk = (null == Ck ? void 0 : Ck.merge) && null !== (Xk = this._prop("$enabled_feature_flags")) && void 0 !== Xk ? Xk : {},
          wk = (null == Ck ? void 0 : Ck.merge) && null !== (Sk = this._prop("$feature_flag_payloads")) && void 0 !== Sk ? Sk : {},
          ik = cS(cS({}, Tk), kk),
          Gk = cS(cS({}, wk), ek),
          Vk = {};
        for (const [Yk, dk] of Object.entries(ik)) Vk[Yk] = {
          key: Yk,
          enabled: Qo(dk),
          variant: Jo(dk),
          reason: void 0,
          metadata: lC(null == Gk ? void 0 : Gk[Yk]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Gk[Yk]
          }
        };
        this._receivedFeatureFlags({
          flags: Vk
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const kk = this._prop(Gk),
          ek = this._prop(Ak),
          Ck = this._prop(yk);
        if (!Ck && !ek) return kk || {};
        const Xk = tT({}, kk || {}),
          Sk = [...new Set([...Object.keys(Ck || {}), ...Object.keys(ek || {})])];
        for (const ik of Sk) {
          var Tk, wk;
          const kk = Xk[ik],
            Sk = null == ek ? void 0 : ek[ik],
            Gk = lC(Sk) ? null !== (Tk = null == kk ? void 0 : kk.enabled) && void 0 !== Tk && Tk : !!Sk,
            Vk = lC(Sk) ? null == kk ? void 0 : kk.variant : "string" == typeof Sk ? Sk : void 0,
            Yk = null == Ck ? void 0 : Ck[ik],
            dk = cS(cS({}, kk), {}, {
              enabled: Gk,
              variant: Gk ? null != Vk ? Vk : null == kk ? void 0 : kk.variant : void 0
            });
          Gk !== (null == kk ? void 0 : kk.enabled) && (dk.original_enabled = null == kk ? void 0 : kk.enabled), Vk !== (null == kk ? void 0 : kk.variant) && (dk.original_variant = null == kk ? void 0 : kk.variant), Yk && (dk.metadata = cS(cS({}, null == kk ? void 0 : kk.metadata), {}, {
            payload: Yk,
            original_payload: null == kk || null === (wk = kk.metadata) || void 0 === wk ? void 0 : wk.payload
          })), Xk[ik] = dk
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: kk,
          overriddenPayloads: Ck,
          finalDetails: Xk
        }), this._override_warning = !0), Xk
      }
      getAllFeatureFlags() {
        const kk = this.getFlagVariants(),
          ek = this.getFlagPayloads();
        return Object.keys(kk).map((Ck => {
          const Xk = kk[Ck];
          return {
            key: Ck,
            enabled: Qo(Xk),
            variant: Jo(Xk),
            payload: Ko(ek[Ck])
          }
        }))
      }
      getFlagVariants() {
        const kk = this._prop(Kk),
          ek = this._prop(Ak);
        if (!ek) return kk || {};
        const Ck = tT({}, kk || {}),
          Xk = Object.keys(ek);
        for (let Sk = 0; Xk.length > Sk; Sk++) Ck[Xk[Sk]] = ek[Xk[Sk]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: kk,
          overriddenFlags: ek,
          finalFlags: Ck
        }), this._override_warning = !0), Ck
      }
      getFlagPayloads() {
        const kk = this._prop(ck),
          ek = this._prop(yk);
        if (!ek) return kk || {};
        const Ck = tT({}, kk || {}),
          Xk = Object.keys(ek);
        for (let Sk = 0; Xk.length > Sk; Sk++) Ck[Xk[Sk]] = ek[Xk[Sk]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: kk,
          overriddenPayloads: ek,
          finalPayloads: Ck
        }), this._override_warning = !0), Ck
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((kk => {
          try {
            kk()
          } catch (kk) {
            this._logger.error("Error while running feature flags reloading callback", kk)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((kk => {
          this._pendingReloads.add(kk), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(kk, ek) {
        kk.forEach((kk => kk({
          status: ek
        }))), kk.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(kk) {
        return this._reloadingHandlers.push(kk), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((ek => ek !== kk))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(kk) {
        this.$anon_distinct_id = kk
      }
      setReloadingPaused(kk) {
        this._reloadingDisabled = kk
      }
      resetFlagCallReported() {
        this._remove(Pk)
      }
      _callFlagsEndpoint(kk) {
        var ek;
        this._clearDebouncer();
        const Ck = this._client;
        if (!Ck || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Xk = {
          token: Ck.projectToken,
          distinct_id: Ck.distinctId,
          groups: Ck.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: cS(cS(cS({}, Ck.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Ck.library.name,
            $lib_version: Ck.library.version
          }),
          group_properties: this._prop(Qk),
          timezone: zi()
        };
        lC(Ck.deviceId) || (Xk.$device_id = Ck.deviceId), ((null == kk ? void 0 : kk.disableFlags) || this._config.featureFlagsDisabled) && (Xk.disable_flags = !0);
        const Sk = this._getValidEvaluationEnvironments();
        Sk.length && (Xk.evaluation_contexts = Sk);
        const Tk = this._getValidFlagKeys();
        lC(Tk) || (Xk.flag_keys = Tk);
        const wk = this._config.onlyEvaluateSurveyFeatureFlags,
          ik = "/flags/?v=2" + (wk ? "&only_evaluate_survey_feature_flags=true" : ""),
          Gk = this._requestGeneration,
          Yk = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Yk, this._requestInFlight = !0;
        const dk = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          uk = kk => {
            var ek, Ck;
            const Sk = null !== (ek = kk.json) && void 0 !== ek ? ek : {},
              Tk = 200 !== kk.statusCode;
            if (this._requestInFlight = !1, Gk !== this._requestGeneration) return void dk();
            if (this._trackStatusZeroReachability(kk.statusCode), Tk || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Xk.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Yk, "skipped");
            this._flagsLoadedFromRemote = !Tk;
            const ik = [];
            kk.error ? ik.push(kk.error instanceof Error && "AbortError" === kk.error.name ? "timeout" : kk.error instanceof Error ? vd : "unknown_error") : 200 !== kk.statusCode && ik.push(`api_error_${kk.statusCode}`), Sk.errorsWhileComputingFlags && ik.push("errors_while_computing_flags");
            const uk = !!(null === (Ck = Sk.quotaLimited) || void 0 === Ck ? void 0 : Ck.includes("feature_flags"));
            uk && ik.push("quota_limited"), this._set({
              [Vk]: ik
            }), uk ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Xk.disable_flags || this._receivedFeatureFlags(Sk, Tk, {
              partialResponse: wk
            }), this._settleReloads(Yk, Xk.disable_flags ? "skipped" : ik.length || !Sk.flags && !Sk.featureFlags ? "error" : "loaded"), dk()
          },
          Kk = kk => {
            this._requestInFlight = !1, Gk === this._requestGeneration ? (this._set({
              [Vk]: [vd]
            }), this._logger.error("Feature flag request failed", kk), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Yk, "error"), dk()) : dk()
          };
        let Jk = null !== (ek = this._config.requestMaxRetries) && void 0 !== ek ? ek : 1;
        const Pk = () => Jk > 0 && Gk === this._requestGeneration,
          xk = () => {
            if (Gk !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Yk, "skipped"), void dk();
            try {
              Ck.sendRequest(ik, {
                target: "flags",
                method: "POST",
                body: Xk,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((kk => {
                if ((kk => Wd.includes(kk.statusCode) || (kk => 0 === kk.statusCode && kk.error instanceof Error && "AbortError" === kk.error.name)(kk))(kk) && Pk()) return Jk--, void setTimeout(xk, 500);
                uk(kk)
              })).catch(Kk)
            } catch (kk) {
              Kk(kk)
            }
          };
        xk()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Ei(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(kk) {
        this._consecutiveStatusZeroFailures = si(kk, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Ck;
        if (ek.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + kk + td);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Xk = this.getFeatureFlagResult(kk, ek);
        return null !== (Ck = null == Xk ? void 0 : Xk.variant) && void 0 !== Ck ? Ck : null == Xk ? void 0 : Xk.enabled
      }
      getFeatureFlagDetails(kk) {
        return this.getFlagsWithDetails()[kk]
      }
      getFeatureFlagPayload(kk) {
        const ek = this.getFeatureFlagResult(kk, {
          send_event: !1
        });
        return null == ek ? void 0 : ek.payload
      }
      getFeatureFlagResult(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ek.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + kk + td);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Ck = this.getFlagVariants(),
          Xk = kk in Ck,
          Sk = Ck[kk],
          Tk = this.getFlagPayloads()[kk],
          wk = String(Sk),
          ik = this._prop("$feature_flag_request_id") || void 0,
          Gk = this._prop("$feature_flag_evaluated_at") || void 0;
        let Vk, Yk = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var dk;
          const kk = null === (dk = this._client) || void 0 === dk || null === (dk = dk.session) || void 0 === dk ? void 0 : dk.sessionId,
            ek = this._prop(xk);
          kk && kk !== ek && (Yk = {}, Vk = kk)
        }
        if (!ek.send_event && "send_event" in ek) Vk && this._set({
          [Pk]: Yk,
          [xk]: Vk
        });
        else if (kk in Yk && Yk[kk].includes(wk)) Vk && this._set({
          [Pk]: Yk,
          [xk]: Vk
        });
        else {
          var uk, Kk, Qk, Jk, ck, Ak, yk, Uk, Rk, lk, pk, nk, fk;
          AC(Yk[kk]) ? Yk[kk].push(wk) : Yk[kk] = [wk], this._set(cS({
            [Pk]: Yk
          }, Vk ? {
            [xk]: Vk
          } : {}));
          const ek = this.getFeatureFlagDetails(kk),
            Ck = [...null !== (uk = this._prop("$feature_flag_errors")) && void 0 !== uk ? uk : []];
          lC(Sk) && Ck.push("flag_missing");
          const Xk = {
            $feature_flag: kk,
            $feature_flag_response: Sk,
            $feature_flag_payload: null != Tk ? Tk : null,
            $feature_flag_request_id: ik,
            $feature_flag_evaluated_at: Gk,
            $feature_flag_bootstrapped_response: null !== (Kk = null === (Qk = this._config.bootstrap) || void 0 === Qk || null === (Qk = Qk.featureFlags) || void 0 === Qk ? void 0 : Qk[kk]) && void 0 !== Kk ? Kk : null,
            $feature_flag_bootstrapped_payload: null !== (Jk = null === (ck = this._config.bootstrap) || void 0 === ck || null === (ck = ck.featureFlagPayloads) || void 0 === ck ? void 0 : ck[kk]) && void 0 !== Jk ? Jk : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          lC(null == ek || null === (Ak = ek.metadata) || void 0 === Ak ? void 0 : Ak.has_experiment) || (Xk.$feature_flag_has_experiment = ek.metadata.has_experiment), lC(null == ek || null === (yk = ek.metadata) || void 0 === yk ? void 0 : yk.version) || (Xk.$feature_flag_version = ek.metadata.version);
          const dk = null !== (Uk = null == ek || null === (Rk = ek.reason) || void 0 === Rk ? void 0 : Rk.description) && void 0 !== Uk ? Uk : null == ek || null === (lk = ek.reason) || void 0 === lk ? void 0 : lk.code;
          dk && (Xk.$feature_flag_reason = dk), (null == ek || null === (pk = ek.metadata) || void 0 === pk ? void 0 : pk.id) && (Xk.$feature_flag_id = ek.metadata.id), lC(null == ek ? void 0 : ek.original_variant) && lC(null == ek ? void 0 : ek.original_enabled) || (Xk.$feature_flag_original_response = lC(ek.original_variant) ? ek.original_enabled : ek.original_variant), (null == ek || null === (nk = ek.metadata) || void 0 === nk ? void 0 : nk.original_payload) && (Xk.$feature_flag_original_payload = null == ek || null === (fk = ek.metadata) || void 0 === fk ? void 0 : fk.original_payload), Ck.length && (Xk.$feature_flag_error = Ck.join(",")), this._captureFeatureFlagCalled(Xk)
        }
        return Xk ? {
          key: kk,
          enabled: !!Sk,
          variant: "string" == typeof Sk ? Sk : void 0,
          payload: Ko(Tk)
        } : void 0
      }
      _captureFeatureFlagCalled(kk) {
        try {
          var ek;
          null === (ek = this._client) || void 0 === ek || ek.capture("$feature_flag_called", kk)
        } catch (kk) {
          this._logger.error("Failed to capture feature flag call", kk)
        }
      }
      getRemoteConfigPayload(kk, ek) {
        this._getRemoteConfigPayload(kk, ek)
      }
      _getRemoteConfigPayload(kk, ek) {
        var Ck = this;
        return WC((function*() {
          const Xk = Ck._client;
          if (!Xk) return;
          const Sk = {
              distinct_id: Xk.distinctId,
              token: Xk.projectToken,
              person_properties: {
                $lib: Xk.library.name,
                $lib_version: Xk.library.version
              }
            },
            Tk = Ck._getValidEvaluationEnvironments();
          Tk.length && (Sk.evaluation_contexts = Tk);
          const wk = Ck._getValidFlagKeys();
          let ik;
          lC(wk) || (Sk.flag_keys = wk);
          try {
            var Gk;
            const ek = null === (Gk = (yield Xk.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Sk,
              compression: Ck._config.compression,
              sentAt: "body",
              timeoutMs: Ck._config.requestTimeoutMs
            })).json) || void 0 === Gk ? void 0 : Gk.featureFlagPayloads;
            ik = (null == ek ? void 0 : ek[kk]) || void 0
          } catch (kk) {
            return void Ck._logger.error("Remote config feature flag request failed", kk)
          }
          try {
            ek(ik)
          } catch (kk) {
            Ck._logger.error("Remote config feature flag callback failed", kk)
          }
        }))()
      }
      isFeatureEnabled(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ek.fresh && !this._flagsLoadedFromRemote) return ek.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + kk + td), ek.defaultValue;
        const Ck = this.getFeatureFlag(kk, ek);
        return lC(Ck) ? ek.defaultValue : !!Ck
      }
      addFeatureFlagsHandler(kk) {
        this.featureFlagEventHandlers.push(kk)
      }
      removeFeatureFlagsHandler(kk) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((ek => ek !== kk))
      }
      receivedFeatureFlags(kk, ek, Ck) {
        this._receivedFeatureFlags(kk, ek, Ck)
      }
      _receivedFeatureFlags(kk, ek, Ck) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Xk = function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Sk = arguments.length > 4 ? arguments[4] : void 0,
            Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : sd;
          const wk = ((kk, ek) => {
              const Ck = kk.flags;
              if (Ck) {
                const ek = Object.fromEntries(Object.keys(Ck).map((kk => {
                    var ek;
                    return [kk, null !== (ek = Ck[kk].variant) && void 0 !== ek ? ek : Ck[kk].enabled]
                  }))),
                  Xk = Object.fromEntries(Object.keys(Ck).filter((kk => Ck[kk].enabled)).filter((kk => {
                    var ek;
                    return !lC(null === (ek = Ck[kk].metadata) || void 0 === ek ? void 0 : ek.payload)
                  })).map((kk => {
                    var ek;
                    return [kk, null === (ek = Ck[kk].metadata) || void 0 === ek ? void 0 : ek.payload]
                  })));
                return cS(cS({}, kk), {}, {
                  featureFlags: ek,
                  featureFlagPayloads: Xk
                })
              }
              return kk.featureFlags && ek.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), kk
            })(kk, Tk),
            Vk = wk.flags,
            Qk = wk.featureFlags,
            Jk = wk.featureFlagPayloads;
          if (!Qk) return;
          const Pk = kk.requestId,
            xk = kk.evaluatedAt;
          if (AC(Qk)) {
            Tk.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const kk = {};
            if (Qk)
              for (let ek = 0; Qk.length > ek; ek++) kk[Qk[ek]] = !0;
            return {
              [ik]: Qk,
              [Kk]: kk,
              [uk]: !1
            }
          }
          let Ak = Qk,
            yk = Jk,
            Uk = Vk;
          if (null == Sk ? void 0 : Sk.partialResponse) {
            const kk = Object.keys(Ak),
              Sk = yk || {};
            Ak = cS(cS({}, ek), Ak), yk = cS(cS({}, Ck), Sk), kk.forEach((kk => {
              kk in Sk || null == yk || delete yk[kk]
            })), Uk = cS(cS({}, Xk), Uk)
          } else if (kk.errorsWhileComputingFlags)
            if (Vk) {
              const kk = new Set(Object.keys(Vk).filter((kk => {
                var ek;
                return !(null === (ek = Vk[kk]) || void 0 === ek ? void 0 : ek.failed)
              })));
              Ak = cS(cS({}, ek), Object.fromEntries(Object.entries(Ak).filter((ek => {
                let [Ck] = ek;
                return kk.has(Ck)
              }))));
              const Sk = Object.fromEntries(Object.entries(yk || {}).filter((ek => {
                let [Ck] = ek;
                return kk.has(Ck)
              })));
              yk = cS(cS({}, Ck), Sk), kk.forEach((kk => {
                kk in Sk || null == yk || delete yk[kk]
              })), Uk = cS(cS({}, Xk), Object.fromEntries(Object.entries(Uk || {}).filter((ek => {
                let [Ck] = ek;
                return kk.has(Ck)
              }))))
            } else Ak = cS(cS({}, ek), Ak), yk = cS(cS({}, Ck), yk), Uk = cS(cS({}, Xk), Uk);
          return cS(cS({
            [ik]: Object.keys(Od(Ak)),
            [Kk]: Ak || {},
            [ck]: yk || {},
            [Gk]: Uk || {},
            [uk]: !0 === kk.minimalFlagCalledEvents
          }, Pk ? {
            [dk]: Pk
          } : {}), xk ? {
            [Yk]: xk
          } : {})
        }(kk, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Ck, this._logger);
        if (Xk)
          if (!1 === (null == Ck ? void 0 : Ck.persist)) {
            const kk = !lC(this._client.kv.get(Kk));
            this._bootstrapState = Xk, kk || this._set(Xk)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Xk, kk, !!(null == Ck ? void 0 : Ck.partialResponse)), this._set(Xk);
        else ek && this._fallBackToPersistedFlags();
        ek || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(ek)
      }
      override(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: kk,
          suppressWarning: ek
        })
      }
      overrideFeatureFlags(kk) {
        this._overrideFeatureFlags(kk)
      }
      _overrideFeatureFlags(kk) {
        if (this._client) {
          if (!1 === kk) return this._remove([Ak, yk]), this._fireFeatureFlagsCallbacks(), void Id.info("All overrides cleared");
          if (AC(kk)) return this._set({
            [Ak]: md(kk)
          }), this._fireFeatureFlagsCallbacks(), void Id.info("Flag overrides set", {
            flags: kk
          });
          if (kk && "object" == typeof kk && ("flags" in kk || "payloads" in kk)) {
            var ek;
            const Ck = kk;
            this._override_warning = Boolean(null !== (ek = Ck.suppressWarning) && void 0 !== ek && ek);
            const Xk = {},
              Sk = Ck.flags,
              Tk = Ck.payloads;
            return Sk && (Xk[Ak] = AC(Sk) ? md(Sk) : Sk), Tk && (Xk[yk] = Tk), Object.keys(Xk).length && this._set(Xk), !1 === Sk && !1 === Tk ? this._remove([Ak, yk]) : !1 === Sk ? this._remove(Ak) : !1 === Tk && this._remove(yk), this._fireFeatureFlagsCallbacks(), !1 === Sk ? Id.info("Flag overrides cleared") : Sk && Id.info("Flag overrides set", {
              flags: Sk
            }), void(!1 === Tk ? Id.info("Payload overrides cleared") : Tk && Id.info("Payload overrides set", {
              payloads: Tk
            }))
          }
          if (kk && "object" == typeof kk) return this._set({
            [Ak]: kk
          }), this._fireFeatureFlagsCallbacks(), void Id.info("Flag overrides set", {
            flags: kk
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: kk
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(kk) {
        if (this.addFeatureFlagsHandler(kk), this._hasLoadedFlags) {
          const {
            flags: ek,
            flagVariants: Ck
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            kk(ek, Ck)
          } catch (kk) {
            this._logger.error("Error while running feature flags callback", kk)
          }
        }
        return () => this.removeFeatureFlagsHandler(kk)
      }
      updateEarlyAccessFeatureEnrollment(kk, ek, Ck) {
        var Xk;
        const Sk = (this._prop("$early_access_features") || []).find((ek => ek.flagKey === kk)),
          Tk = {
            [`$feature_enrollment/${kk}`]: ek
          },
          wk = {
            $feature_flag: kk,
            $feature_enrollment: ek,
            $set: Tk
          };
        Sk && (wk.$early_access_feature_name = Sk.name), Ck && (wk.$feature_enrollment_stage = Ck);
        const Gk = cS(cS({}, this.getFlagVariants()), {}, {
          [kk]: ek
        });
        null === (Xk = this._crossTabPersistence) || void 0 === Xk || Xk.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [kk],
          $enabled_feature_flags: [kk],
          $stored_person_properties: Object.keys(Tk)
        }), this._set({
          [ik]: Object.keys(Od(Gk)),
          [Kk]: Gk,
          [Jk]: cS(cS({}, this._prop("$stored_person_properties") || {}), Tk)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Vk;
          null === (Vk = this._client) || void 0 === Vk || Vk.capture("$feature_enrollment_update", wk)
        } catch (kk) {
          this._logger.error("Failed to capture early access feature enrollment", kk)
        }
      }
      getEarlyAccessFeatures(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ck = arguments.length > 2 ? arguments[2] : void 0;
        const Xk = this._prop(wk);
        !Xk || ek ? this._getEarlyAccessFeatures(kk, Ck) : kk(Xk)
      }
      _getEarlyAccessFeatures(kk, ek) {
        var Ck = this;
        return WC((function*() {
          const Xk = Ck._client;
          if (!Xk) return;
          const Sk = ek ? `&${ek.map((kk=>`stage=${kk}`)).join("&")}` : "";
          let Tk;
          try {
            const kk = yield Xk.sendRequest(`/api/early_access_features/?token=${Xk.projectToken}${Sk}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!kk.json) return;
            Tk = kk.json.earlyAccessFeatures, Ck._set({
              [wk]: Tk
            })
          } catch (kk) {
            return void Ck._logger.error("Early access feature request failed", kk)
          }
          try {
            kk(Tk)
          } catch (kk) {
            Ck._logger.error("Early access feature callback failed", kk)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const kk = this.getFlags(),
          ek = this.getFlagVariants();
        return {
          flags: kk.filter((kk => ek[kk])),
          flagVariants: Object.keys(ek).filter((kk => ek[kk])).reduce(((kk, Ck) => (kk[Ck] = ek[Ck], kk)), {})
        }
      }
      _fireFeatureFlagsCallbacks(kk) {
        this._rebuildEventProperties();
        const {
          flags: ek,
          flagVariants: Ck
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Xk => {
          try {
            Xk(ek, Ck, {
              errorsLoading: kk
            })
          } catch (kk) {
            this._logger.error("Error while running feature flags callback", kk)
          }
        }))
      }
      setPersonPropertiesForFlags(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(kk, ek)
      }
      _setPersonPropertiesForFlags(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ck = this._prop("$stored_person_properties") || {},
          Xk = (null == kk ? void 0 : kk.$set) || ((null == kk ? void 0 : kk.$set_once) ? {} : kk),
          Sk = null == kk ? void 0 : kk.$set_once,
          Tk = {};
        if (Sk)
          for (const wk in Sk)({}).hasOwnProperty.call(Sk, wk) && (wk in Ck || (Tk[wk] = Sk[wk]));
        this._set({
          [Jk]: cS(cS(cS({}, Ck), Tk), Xk)
        }), ek && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ck = cS({}, this._prop("$stored_person_properties") || {});
        kk.forEach((kk => {
          delete Ck[kk]
        })), this._set({
          [Jk]: Ck
        }), ek && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Jk), kk && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(kk) {
        let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ck = this._prop("$stored_group_properties") || {},
          Xk = cS({}, Ck);
        for (const Sk of Object.keys(kk)) Xk[Sk] = cS(cS({}, Ck[Sk]), kk[Sk]);
        this._set({
          [Qk]: Xk
        }), ek && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(kk) {
        if (kk) {
          const ek = this._prop("$stored_group_properties") || {};
          this._set({
            [Qk]: cS(cS({}, ek), {}, {
              [kk]: {}
            })
          })
        } else this._remove(Qk)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "ik"), this._settleReloads(this._activeReloads, "ik"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Nd = ET("[FeatureFlags]");
    var Bd = class {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(kk, ek)
      }
      update(kk, ek) {
        this._snapshot = ((kk, ek) => {
          var Ck, Xk, Sk, Tk, wk, ik, Gk, Vk;
          return {
            bootstrap: {
              featureFlags: null !== (Ck = null === (Xk = kk.bootstrap) || void 0 === Xk ? void 0 : Xk.featureFlags) && void 0 !== Ck ? Ck : void 0,
              featureFlagPayloads: null !== (Sk = null === (Tk = kk.bootstrap) || void 0 === Tk ? void 0 : Tk.featureFlagPayloads) && void 0 !== Sk ? Sk : void 0
            },
            remoteRequestsDisabled: ek,
            featureFlagsDisabled: !!kk.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!kk.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!kk.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: kk.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (wk = kk.remote_config_refresh_interval_ms) && void 0 !== wk ? wk : 3e5,
            idleRefreshBackoff: lC(kk.remote_config_refresh_interval_ms),
            requestTimeoutMs: kk.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (ik = kk.feature_flag_request_max_retries) && void 0 !== ik ? ik : 1),
            compression: kk.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Gk = null !== (Vk = kk.evaluation_contexts) && void 0 !== Vk ? Vk : kk.evaluation_environments) && void 0 !== Gk ? Gk : [],
            flagKeys: AC(kk.flag_keys) ? kk.flag_keys : void 0
          }
        })(kk, ek), !kk.evaluation_environments || kk.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Nd.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), lC(kk.flag_keys) || AC(kk.flag_keys) || Nd.error("Invalid flag_keys found:", kk.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Fd = kk => zC(kk) && ("RangeError" === kk.name && 0 === kk.message.indexOf("Maximum call stack size exceeded") || "InternalError" === kk.name && "too much recursion" === kk.message),
      ku = ET("[Error tracking]"),
      eu = "webkit-masked-url:",
      Cu = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Xu = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", eu],
      Su = ["__firefox__", "__gCrWeb"],
      ou = "Refusing to render web experiment since the viewer is a likely bot",
      Tu = {
        icontains: (kk, ek) => ek.toLowerCase().indexOf(kk.toLowerCase()) > -1,
        not_icontains: (kk, ek) => -1 === ek.toLowerCase().indexOf(kk.toLowerCase()),
        regex: (kk, ek) => oY(ek, kk),
        not_regex: (kk, ek) => !oY(ek, kk),
        exact: (kk, ek) => ek === kk,
        is_not: (kk, ek) => ek !== kk
      },
      wu = ET("[Conversations]"),
      iu = "Conversations not available yet.";

    function Gu(kk, ek) {
      var Ck, Xk, Sk, Tk, wk, ik, Gk;
      const Vk = null !== (Ck = null == kk ? void 0 : kk.flushIntervalMs) && void 0 !== Ck ? Ck : 3e3,
        Yk = null !== (Xk = null == kk ? void 0 : kk.maxBufferSize) && void 0 !== Xk ? Xk : 100,
        dk = (null == ek ? void 0 : ek.consoleCapture) ? void 0 : null !== (Sk = null == kk ? void 0 : kk.maxLogsPerInterval) && void 0 !== Sk ? Sk : 1e3,
        uk = lC(dk) ? Math.max(Yk, 2048) : Math.max(Yk, dk),
        Kk = cS(cS({}, function() {
          let kk = "",
            ek = "";
          try {
            var Ck;
            const Xk = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Sk = null == Xk || null === (Ck = Xk.navigator) || void 0 === Ck ? void 0 : Ck.userAgent;
            Sk && ([kk, ek] = NX(Sk))
          } catch (kk) {}
          return function(kk, ek) {
            const Ck = function(kk) {
              if (kk) return {}.hasOwnProperty.call(UT, kk) ? UT[kk] : kk
            }(kk);
            return cS(cS({}, Ck ? {
              "os.name": Ck
            } : {}), ek ? {
              "os.version": ek
            } : {})
          }(kk, ek)
        }()), null == kk ? void 0 : kk.resourceAttributes);
      return {
        serviceName: null !== (Tk = null !== (wk = null == Kk ? void 0 : Kk["service.name"]) && void 0 !== wk ? wk : null == kk ? void 0 : kk.serviceName) && void 0 !== Tk ? Tk : null == ek ? void 0 : ek.serviceNameDefault,
        serviceVersion: null !== (ik = null == Kk ? void 0 : Kk["service.version"]) && void 0 !== ik ? ik : null == kk ? void 0 : kk.serviceVersion,
        environment: null !== (Gk = null == Kk ? void 0 : Kk["deployment.environment"]) && void 0 !== Gk ? Gk : null == kk ? void 0 : kk.environment,
        resourceAttributes: Kk,
        beforeSend: null == kk ? void 0 : kk.beforeSend,
        flushIntervalMs: Vk,
        maxBufferSize: Yk,
        maxQueueSize: uk,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Vk,
        maxLogsPerInterval: dk,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Vu = ["debug", "log", "warn", "error", "info"],
      Yu = kk => {
        for (; null == kk ? void 0 : kk.__rrweb_original__;) kk = kk.__rrweb_original__;
        return kk
      },
      du = "console",
      uu = "__posthogHandledLogsRequestError",
      Ku = (kk, ek) => {
        const Ck = kk instanceof Error ? kk : new Error(ek);
        return Ck[uu] = !0, Ck
      },
      Qu = kk => !!kk && "object" == typeof kk && !0 === kk[uu];
    var Ju = class {
      get _coreLogger() {
        var kk = this;
        return cS(cS({}, this._logger), {}, {
          error: function() {
            for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
            Ck.some(Qu) || kk._logger.error(...Ck)
          }
        })
      }
      constructor(kk, ek) {
        var Ck;
        this._configSource = kk, this._getSdkContext = ek, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = ET("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var kk, ek;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (kk = this._core) || void 0 === kk || kk.onReconnect(), null === (ek = this._consoleCore) || void 0 === ek || ek.onReconnect())
        }, this._isLogsEnabled = !!(null === (Ck = kk.get()) || void 0 === Ck ? void 0 : Ck.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Xk) {
            this._window = void 0
          }
          this._window && (NT(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(kk, ek, Ck, Xk) {
        this._listenForReconnect();
        const Sk = Gu(this._configSource.get(), Ck);
        return [new rT(this._createHost(kk, ek), Sk, this._coreLogger, (() => this._getSdkContext()), (kk => kk()), void 0, Xk), Sk]
      }
      _getCore() {
        const kk = this._configSource.get();
        var ek;
        return this._core && this._resolvedFrom === kk || (null === (ek = this._core) || void 0 === ek || ek.reset(), this._resolvedFrom = kk, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (kk => {
          this._queue = kk
        }))), this._core
      }
      _getConsoleCore() {
        const kk = this._configSource.get();
        var ek;
        return this._consoleCore && this._consoleResolvedFrom === kk || (null === (ek = this._consoleCore) || void 0 === ek || ek.reset(), this._consoleResolvedFrom = kk, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (kk => {
          this._consoleQueue = kk
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, du)), this._consoleCore
      }
      setup(kk) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = kk, this._logger = kk.logger.createLogger("[logs]"), nd(kk.kv.initialize(), (() => {
          this._disposed || this._finishSetup(kk)
        }))
      }
      _finishSetup(kk) {
        var ek;
        this._listenForReconnect(), (null === (ek = this._configSource.get()) || void 0 === ek ? void 0 : ek.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && kk.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Ck = !1;
        const Xk = kk.onRemoteConfig((kk => {
          var ek;
          Ck = kk.ok && !0 === (null === (ek = kk.config.logs) || void 0 === ek ? void 0 : ek.captureConsoleLogs), this.onRemoteConfig(kk)
        }));
        this._disposed ? Xk.dispose() : (this._remoteConfigSubscription = Xk, Ck || this.loadIfEnabled())
      }
      dispose() {
        var kk, ek, Ck, Xk, Sk, Tk, wk;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (kk = this._remoteConfigSubscription) || void 0 === kk || kk.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (ek = this._window) || void 0 === ek || ek.removeEventListener("online", this._onReconnect), null === (Ck = this._consoleLogsDispose) || void 0 === Ck || Ck.call(this), this._consoleLogsDispose = void 0, null === (Xk = this._core) || void 0 === Xk || Xk.clearQueue(), null === (Sk = this._consoleCore) || void 0 === Sk || Sk.clearQueue(), null === (Tk = this._core) || void 0 === Tk || Tk.reset(), null === (wk = this._consoleCore) || void 0 === wk || wk.reset())
      }
      onRemoteConfig(kk) {
        var ek, Ck;
        if (this._disposed) return;
        const Xk = kk.ok ? null === (ek = kk.config.logs) || void 0 === ek ? void 0 : ek.captureConsoleLogs : void 0;
        ZC(Xk) ? this._stopRecorderStartedByPersistedHint() : (null === (Ck = this._client) || void 0 === Ck || Ck.kv.set(this._configSource.captureHintKey, !!Xk), Xk ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var kk, ek, Ck, Xk;
        this._stopConsoleRecorder(), null === (kk = this._core) || void 0 === kk || kk.clearQueue(), this._queue = [], null === (ek = this._core) || void 0 === ek || ek.reset(), null === (Ck = this._consoleCore) || void 0 === Ck || Ck.clearQueue(), this._consoleQueue = [], null === (Xk = this._consoleCore) || void 0 === Xk || Xk.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(kk) {
        !this._disposed && this._client && this._getCore().captureLog(kk)
      }
      captureConsoleLog(kk) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(kk)
      }
      captureBufferedConsoleLog(kk, ek, Ck) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(kk, {
          context: ek,
          occurredAtMs: Ck
        })
      }
      _onOptOut() {
        var kk;
        this._stopConsoleRecorder(), null === (kk = this._consoleCore) || void 0 === kk || kk.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var kk, ek = this;
        if (this._isRecordingConsole || !(null === (kk = this._window) || void 0 === kk ? void 0 : kk.console)) return;
        const Ck = Gu(this._configSource.get()).maxBufferSize;
        let Xk = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Xk = !1
        }));
        for (const Sk of Vu) {
          let Tk;
          try {
            Tk = Yu(this._window.console[Sk])
          } catch (kk) {
            continue
          }
          Tk && this._consoleRecorderUnpatchers.push(wd(this._window.console, Sk, (kk => {
            const wk = function() {
              for (var Tk = arguments.length, wk = new Array(Tk), ik = 0; ik < Tk; ik++) wk[ik] = arguments[ik];
              try {
                Xk && ek._recordConsoleEntry(Sk, wk, Ck)
              } catch (Sk) {}
              return kk.apply(ek._window.console, wk)
            };
            return wk.__rrweb_original__ = Tk, wk
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(kk, ek, Ck) {
        var Xk;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== ek.length)
          if (null === (Xk = this._client) || void 0 === Xk ? void 0 : Xk.canCapture) {
            if (Ck > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: kk,
                  args: ek,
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
          for (const kk of this._consoleRecorderUnpatchers) kk();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const kk = this._consoleBuffer;
        return this._stopConsoleRecorder(), kk
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (kk, ek) => this.captureLog({
            body: kk,
            level: "trace",
            attributes: ek
          }),
          debug: (kk, ek) => this.captureLog({
            body: kk,
            level: "debug",
            attributes: ek
          }),
          info: (kk, ek) => this.captureLog({
            body: kk,
            level: "info",
            attributes: ek
          }),
          warn: (kk, ek) => this.captureLog({
            body: kk,
            level: "warn",
            attributes: ek
          }),
          error: (kk, ek) => this.captureLog({
            body: kk,
            level: "error",
            attributes: ek
          }),
          fatal: (kk, ek) => this.captureLog({
            body: kk,
            level: "fatal",
            attributes: ek
          })
        }), this._capture_logger
      }
      flushLogs(kk) {
        this._client && (kk ? this._flushViaTransport(kk) : (this._core && this._core.flush().catch((kk => this._logFlushError(kk))), this._consoleCore && this._consoleCore.flush().catch((kk => this._logFlushError(kk)))))
      }
      flush() {
        var kk = this;
        return WC((function*() {
          var ek, Ck;
          const Xk = null === (ek = kk._core) || void 0 === ek ? void 0 : ek.flush().catch((ek => kk._logFlushError(ek))),
            Sk = null === (Ck = kk._consoleCore) || void 0 === Ck ? void 0 : Ck.flush().catch((ek => kk._logFlushError(ek)));
          yield Xk, yield Sk
        }))()
      }
      _logFlushError(kk) {
        Qu(kk) || this._logger.error("PostHog logs flush failed:", kk)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const kk = this._getConsoleLoader();
        if (kk) {
          this._isLoading = !0;
          try {
            kk(((kk, ek) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (kk || !ek) this._logger.error("Could not load logs script", kk), this._stopConsoleRecorder();
                else {
                  const kk = this._takeConsoleBuffer();
                  this._consoleLogsDispose = ek.initialize(this._client), this._isLoaded = !0, kk.length > 0 && ek.replay(this._client, kk)
                }
            }))
          } catch (kk) {
            throw this._isLoading = !1, kk
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(kk, ek) {
        const Ck = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Ck.canCapture
          },
          getPersistedProperty: ek => ek === GC.LogsQueue ? kk() : void 0,
          setPersistedProperty(kk, Ck) {
            kk === GC.LogsQueue && ek(null != Ck ? Ck : [])
          },
          _sendLogsBatch: kk => this._sendLogsBatch(kk),
          getLibraryId: () => Ck.library.name,
          getLibraryVersion: () => Ck.library.version
        }
      }
      _sendLogsBatch(kk) {
        return new Promise((ek => {
          if (Ei(this._consecutiveStatusZeroFailures, 3)) return void ek({
            kind: "fatal",
            error: Ku(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Ck = !1;
          const Xk = kk => {
              Ck || (Ck = !0, clearTimeout(Sk), ek(kk))
            },
            Sk = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Xk({
                kind: "retry-later",
                error: Ku(void 0, "logs request timed out")
              })
            }), 9e4),
            Tk = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: kk,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((kk => {
            var ek;
            const Ck = kk.statusCode;
            this._trackEndpointReachability(Ck, Tk), Ck >= 200 && 300 > Ck ? Xk({
              kind: "ok"
            }) : 413 === Ck ? Xk({
              kind: "too-large"
            }) : 0 !== Ck && 408 !== Ck && 429 !== Ck && 500 > Ck ? Xk({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Ck}`)
            }) : 0 === Ck ? (kk.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Xk({
              kind: "retry-later",
              error: Ku(kk.error, "logs request failed before receiving an HTTP response")
            })) : Xk({
              kind: "retry-later",
              error: null !== (ek = kk.error) && void 0 !== ek ? ek : new Error(`logs request failed with status ${Ck}`)
            })
          }), (kk => {
            Xk({
              kind: "retry-later",
              error: kk
            })
          }))
        }))
      }
      _trackEndpointReachability(kk, ek) {
        (0 !== kk || ek) && (this._consecutiveStatusZeroFailures = si(kk, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(kk) {
        this._queue.length > 0 && this._drainQueueViaTransport(kk, this._queue, this._resolvedConfig, this._client.library.name, (kk => {
          this._queue = kk
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(kk, this._consoleQueue, this._consoleResolvedConfig, du, (kk => {
          this._consoleQueue = kk
        }))
      }
      _drainQueueViaTransport(kk, ek, Ck, Xk, Sk) {
        if (0 === ek.length) return;
        const Tk = ek.map((kk => kk.record));
        Sk([]);
        const wk = ZT(Tk, fT(Ck, this._client.library.name, this._client.library.version), Xk, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: wk,
          compression: "best-available",
          transport: kk,
          timeoutMs: 6e4
        }).catch((kk => this._logFlushError(kk)))
      }
    };
    const Pu = ET("[NetworkMetrics]"),
      xu = () => {
        var kk;
        return (null == Ne || null === (kk = Ne.performance) || void 0 === kk ? void 0 : kk.now) ? Ne.performance.now() : Date.now()
      },
      cu = {
        "http:": 80,
        "https:": 443
      },
      Au = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      yu = (kk, ek) => {
        var Ck;
        const Xk = String(ek);
        return {
          method: String(kk).toUpperCase(),
          url: (null === (Ck = ti(Xk)) || void 0 === Ck ? void 0 : Ck.href) || Xk
        }
      },
      Uu = function(kk, ek, Ck, Xk, Sk, Tk) {
        let wk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var ik, Gk;
          const Vk = Sk();
          if (!Vk) return;
          const Yk = Ck || void 0,
            dk = xu() - Xk,
            uk = ti(ek.url);
          if (uk && "http:" !== uk.protocol && "https:" !== uk.protocol) return;
          const Kk = {
              url: (null == uk ? void 0 : uk.href) || ek.url,
              method: ek.method
            },
            Qk = yC(Vk.name) ? Vk.name(Kk) : pC(Vk.name) ? Vk.name : "http.client.request.duration";
          if (!Qk) return;
          const Jk = wk && !Yk ? void 0 : ((kk, ek) => kk ? 400 > kk ? void 0 : String(kk) : (null == ek ? void 0 : ek.name) || "_OTHER")(Yk, Tk),
            Pk = cS(cS(cS(cS(cS({}, (kk => {
              const ek = Au.has(kk) ? kk : "_OTHER";
              return cS({
                "http.request.method": ek
              }, "_OTHER" === ek && kk !== ek ? {
                "http.request.method_original": kk
              } : {})
            })(Kk.method)), uk ? (kk => {
              return {
                "server.address": kk.hostname.startsWith("[") && kk.hostname.endsWith("]") ? kk.hostname.slice(1, -1) : kk.hostname,
                "server.port": Number(kk.port) || cu[kk.protocol],
                "url.scheme": kk.protocol.slice(0, -1),
                "url.template": (ek = kk.pathname, ek.split("/").map((kk => (kk => /^\d+$/.test(kk) || kk.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(kk))(kk) ? ":id" : kk)).join("/"))
              };
              var ek
            })(uk) : {}), Yk ? {
              "http.response.status_code": Yk
            } : {}), Jk ? {
              "error.type": Jk
            } : {}), null === (ik = Vk.attributes) || void 0 === ik ? void 0 : ik.call(Vk, Kk, {
              status: Yk,
              durationMs: dk
            }));
          null === (Gk = kk.metrics) || void 0 === Gk || Gk.histogram(Qk, dk, {
            unit: "ms",
            attributes: Pk
          })
        } catch (kk) {
          Pu.error("Failed to record network metric", kk)
        }
      },
      Ru = () => {},
      lu = (kk, ek) => yC(null == Ne ? void 0 : Ne.fetch) ? wd(Ne, "fetch", (Ck => function() {
        for (var Xk = arguments.length, Sk = new Array(Xk), Tk = 0; Tk < Xk; Tk++) Sk[Tk] = arguments[Tk];
        const wk = xu(),
          ik = Ck.apply(this, Sk);
        if (!ek()) return ik;
        try {
          var Gk, Vk, Yk;
          const [Ck, Xk] = Sk, Tk = yu(null !== (Gk = null !== (Vk = null == Xk ? void 0 : Xk.method) && void 0 !== Vk ? Vk : null == Ck ? void 0 : Ck.method) && void 0 !== Gk ? Gk : "GET", null !== (Yk = null == Ck ? void 0 : Ck.url) && void 0 !== Yk ? Yk : Ck);
          return ik.then((Ck => (Uu(kk, Tk, null == Ck ? void 0 : Ck.status, wk, ek, void 0, !0), Ck)), (Ck => {
            throw Uu(kk, Tk, void 0, wk, ek, Ck), Ck
          }))
        } catch (kk) {
          return Pu.error("Failed to observe fetch", kk), ik
        }
      })) : Ru,
      pu = (kk, ek) => {
        var Ck;
        const Xk = null == Ne || null === (Ck = Ne.XMLHttpRequest) || void 0 === Ck ? void 0 : Ck.prototype;
        if (!Xk) return Ru;
        const Sk = new WeakMap,
          Tk = wd(Xk, "open", (kk => function() {
            for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
            try {
              (() => RV.has(this))() || Sk.set(this, yu(Ck[0], Ck[1]))
            } catch (kk) {
              Pu.error("Failed to observe XHR open", kk)
            }
            return kk.apply(this, Ck)
          })),
          wk = wd(Xk, "send", (Ck => function() {
            let Xk;
            try {
              const Ck = Sk.get(this);
              if (Ck && ek()) {
                const Sk = xu();
                Xk = () => {
                  this.removeEventListener("loadend", Xk), Uu(kk, Ck, this.status, Sk, ek)
                }, NT(this, "loadend", Xk)
              }
            } catch (kk) {
              Pu.error("Failed to observe XHR send", kk)
            }
            try {
              for (var Tk = arguments.length, wk = new Array(Tk), ik = 0; ik < Tk; ik++) wk[ik] = arguments[ik];
              return Ck.apply(this, wk)
            } catch (kk) {
              throw Xk && this.removeEventListener("loadend", Xk), kk
            }
          }));
        return () => {
          Tk(), wk()
        }
      },
      nu = new WeakMap,
      fu = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Zu = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function au(kk) {
      if (kk) return !0 === kk ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== kk.intent,
        model: !1 !== kk.model
      }
    }

    function qu(kk, ek) {
      return {}.hasOwnProperty.call(kk, ek)
    }

    function bu(kk, ek) {
      const Ck = Object.create(kk);
      return ek && Object.defineProperty(Ck, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: ek
      }), Ck
    }

    function ru(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!pC(kk)) return;
      const Xk = kk.trim();
      return Xk ? (Ck ? function(kk, ek) {
        return function(kk) {
          return kk.length >= 10240 && (qo.test(kk) || function(kk) {
            const ek = Mo.exec(kk);
            if (!ek) return !1;
            let Ck;
            try {
              Ck = decodeURIComponent(kk.slice(ek[0].length))
            } catch (kk) {
              return !1
            }
            return jo.test(Ck.replace(/[\r\n]/g, ""))
          }(kk) || ro.test(kk) && bo.test(kk))
        }(kk) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(kk, ek, Ck) {
          const Xk = 4 * Ck.maxStringLength;
          if (kk.length > Xk) {
            const Sk = ek(kk.slice(0, function(kk, ek) {
              let Ck = ek;
              for (; Ck > 0 && !Do.test(kk[Ck - 1]);) Ck--;
              return Ck
            }(kk, Xk)));
            if (Sk.length >= 2 * Ck.maxStringLength) return Sk + Ck.truncationSuffix
          }
          return ek(kk)
        }(kk, (kk => function(kk) {
          return VT(kk, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(kk) {
          let ek = kk.replace(vo, " ");
          return ek = ek.replace(mo, ao), ek = ek.replace(Oo, ao), ek = ek.replace(go, `$1${ao}`), ek = ek.replace(Bo, uT), ek = ek.replace(No, ao), ek = ek.replace(kT, `$1${ao}`), ek = ek.replace(eT, `$1${ao}`), ek
        }(YT(kk)))), ek)
      }(Xk, Zu) : Xk).slice(0, ek) : void 0
    }

    function Mu(kk) {
      try {
        return UC(kk) && !0 === kk.isError
      } catch (kk) {
        return !1
      }
    }
    const ju = {
        featureFlags: class extends gd {
          constructor(kk) {
            const ek = new Bd(kk.config, kk._shouldDisableFlags());
            super(ek), this.name = RY, this._instance = kk, this._mutableConfigSource = ek
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(kk, ek) {
            this._mutableConfigSource.update(kk, ek), this._onConfigUpdated()
          }
        }
      },
      Lu = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var kk;
            return !!(null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk ? void 0 : kk.isStarted)
          }
          get status() {
            var kk, ek;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (kk = null === (ek = this._lazyLoadedSessionRecording) || void 0 === ek ? void 0 : ek.status) && void 0 !== kk ? kk : this._recordingStatus
          }
          constructor(kk) {
            if (this._instance = kk, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Qd, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var kk, ek;
                if (!(null == kC ? void 0 : kC.visibilityState) || "visible" === kC.visibilityState) return !0;
                const Ck = null == Ne || null === (kk = Ne.performance) || void 0 === kk || null === (ek = kk.getEntriesByType) || void 0 === ek ? void 0 : ek.call(kk, "visibility-state");
                return !(null == Ck ? void 0 : Ck.length) || Ck.some((kk => "visible" === kk.name))
              })(), this._onVisibilityChange = () => {
                var kk, ek;
                "visible" === (null == kC ? void 0 : kC.visibilityState) && (this._documentWasEverVisible = !0, null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || null === (ek = kk.setDocumentWasEverVisible) || void 0 === ek || ek.call(kk, !0))
              }, !this._instance.sessionManager) throw Pd.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == kC ? void 0 : kC.addEventListener) && NT(kC, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: kk = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var ek;
            this._sessionRecordingDisposed = !0, null == kC || null === (ek = kC.removeEventListener) || void 0 === ek || ek.call(kC, "visibilitychange", this._onVisibilityChange), kk ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var kk;
            const ek = !!(null === (kk = this._instance.get_property("$session_recording_remote_config")) || void 0 === kk ? void 0 : kk.enabled),
              Ck = !this._config.disable_session_recording,
              Xk = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return Ne && ek && Ck && !Xk
          }
          startIfEnabledOrStop(kk) {
            var ek;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (ek = this._lazyLoadedSessionRecording) || void 0 === ek ? void 0 : ek.isStarted)) return;
            const Ck = !lC(Object.assign) && !lC(Array.from);
            this._isRecordingEnabled && Ck ? (this._lazyLoadAndStart(kk), Pd.info("starting")) : (this._recordingStatus = Qd, this.stopRecording())
          }
          _lazyLoadAndStart(kk) {
            var ek, Ck;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Jd), (null == iC || null === (ek = iC.__PosthogExtensions__) || void 0 === ek || null === (ek = ek.rrweb) || void 0 === ek ? void 0 : ek.record) && (null === (Ck = iC.__PosthogExtensions__) || void 0 === Ck ? void 0 : Ck.initSessionRecording)) this._onScriptLoaded(kk);
              else {
                var Xk, Sk;
                const ek = this._instance.sessionManager;
                null === (Xk = iC.__PosthogExtensions__) || void 0 === Xk || null === (Sk = Xk.loadExternalDependency) || void 0 === Sk || Sk.call(Xk, this._instance, this._scriptName, (Ck => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === ek) return Ck ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Pd.error("could not load recorder", Ck)) : void this._onScriptLoaded(kk);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var kk, ek;
            null === (kk = this._persistFlagsOnSessionListener) || void 0 === kk || kk.call(this), this._persistFlagsOnSessionListener = void 0, null === (ek = this._lazyLoadedSessionRecording) || void 0 === ek || ek.stop()
          }
          _discardRecording() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var ek, Ck;
            null === (ek = this._persistFlagsOnSessionListener) || void 0 === ek || ek.call(this), this._persistFlagsOnSessionListener = void 0, null === (Ck = this._lazyLoadedSessionRecording) || void 0 === Ck || Ck.discard({
              discardProducerEvents: kk
            })
          }
          _resetSampling() {
            var kk, ek;
            null === (kk = this._persistence) || void 0 === kk || kk.unregister("$session_is_sampled"), null === (ek = this._persistence) || void 0 === ek || ek.unregister("$replay_sample_rate")
          }
          _validateSampleRate(kk, ek) {
            if (ZC(kk)) return null;
            const Ck = aC(kk) ? kk : parseFloat(kk);
            return "number" != typeof(Xk = Ck) || !Number.isFinite(Xk) || 0 > Xk || Xk > 1 ? (Pd.warn(`${ek} must be between 0 and 1. Ignoring invalid value:`, kk), null) : Ck;
            var Xk
          }
          _persistRemoteConfig(kk) {
            if (this._persistence) {
              var ek, Ck;
              const Xk = this._persistence,
                Sk = () => {
                  var ek;
                  const Ck = !1 === kk.sessionRecording ? void 0 : kk.sessionRecording,
                    Sk = this._validateSampleRate(null === (ek = this._config.session_recording) || void 0 === ek ? void 0 : ek.sampleRate, "session_recording.sampleRate"),
                    Tk = this._validateSampleRate(null == Ck ? void 0 : Ck.sampleRate, "remote config sampleRate"),
                    wk = null != Sk ? Sk : Tk;
                  ZC(wk) && this._resetSampling();
                  const ik = null == Ck ? void 0 : Ck.minimumDurationMilliseconds;
                  Xk.register({
                    [Hk]: cS(cS({
                      cache_timestamp: Date.now(),
                      enabled: !!Ck
                    }, Ck), {}, {
                      networkPayloadCapture: cS({
                        capturePerformance: kk.capturePerformance
                      }, null == Ck ? void 0 : Ck.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Ck ? void 0 : Ck.recordCanvas,
                        fps: null == Ck ? void 0 : Ck.canvasFps,
                        quality: null == Ck ? void 0 : Ck.canvasQuality
                      },
                      sampleRate: wk,
                      minimumDurationMilliseconds: lC(ik) ? null : ik,
                      endpoint: null == Ck ? void 0 : Ck.endpoint,
                      triggerMatchType: null == Ck ? void 0 : Ck.triggerMatchType,
                      masking: null == Ck ? void 0 : Ck.masking,
                      urlTriggers: null == Ck ? void 0 : Ck.urlTriggers,
                      version: null == Ck ? void 0 : Ck.version,
                      triggerGroups: null == Ck ? void 0 : Ck.triggerGroups
                    })
                  })
                };
              Sk(), null === (ek = this._persistFlagsOnSessionListener) || void 0 === ek || ek.call(this), this._persistFlagsOnSessionListener = null === (Ck = this._instance.sessionManager) || void 0 === Ck ? void 0 : Ck.onSessionId(Sk)
            }
          }
          onRemoteConfig(kk) {
            const ek = kk.ok ? kk.config : void 0;
            return ek && "sessionRecording" in ek ? !1 === ek.sessionRecording ? (this._persistRemoteConfig(ek), void this._discardRecording()) : (this._persistRemoteConfig(ek), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [be]: !0
            }), Pd.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Ck;
            (null === (Ck = this._lazyLoadedSessionRecording) || void 0 === Ck ? void 0 : Ck.log) ? this._lazyLoadedSessionRecording.log(kk, ek): Pd.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var kk, ek;
            const Ck = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.get_property(Hk);
            return (null == Ck || null === (ek = Ck.scriptConfig) || void 0 === ek ? void 0 : ek.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const kk = this._instance.get_property(Hk);
            if (!kk) return !1;
            let ek;
            try {
              ek = "object" == typeof kk ? kk : JSON.parse(kk)
            } catch (kk) {
              return Pd.warn("persisted remote config for session recording is invalid and will be ignored", kk), !1
            }
            return !ZC(ek.cache_timestamp) && 36e5 >= Date.now() - ek.cache_timestamp
          }
          _onScriptLoaded(kk) {
            var ek, Ck, Xk;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (ek = iC.__PosthogExtensions__) || void 0 === ek ? void 0 : ek.initSessionRecording)) return Pd.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [qe]: !0
              });
              var Sk;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Sk = iC.__PosthogExtensions__) || void 0 === Sk ? void 0 : Sk.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Pd.info("persisted remote config is stale, requesting fresh config before starting"), void new tG(this._instance).load()
              }
              this._recordingStatus = Jd, null === (Ck = (Xk = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Ck || Ck.call(Xk, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(kk)
            } else this._recordingStatus = Qd
          }
          onRRwebEmit(kk) {
            var ek, Ck;
            null === (ek = this._lazyLoadedSessionRecording) || void 0 === ek || null === (Ck = ek.onRRwebEmit) || void 0 === Ck || Ck.call(ek, kk)
          }
          overrideLinkedFlag() {
            var kk, ek;
            this._lazyLoadedSessionRecording || null === (ek = this._persistence) || void 0 === ek || ek.register({
              $replay_override_linked_flag: !0
            }), null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || kk.overrideLinkedFlag()
          }
          overrideSampling() {
            var kk, ek;
            this._lazyLoadedSessionRecording || null === (ek = this._persistence) || void 0 === ek || ek.register({
              $replay_override_sampling: !0
            }), null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || kk.overrideSampling()
          }
          overrideTrigger(kk) {
            var ek, Ck;
            this._lazyLoadedSessionRecording || null === (Ck = this._persistence) || void 0 === Ck || Ck.register({
              ["url" === kk ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (ek = this._lazyLoadedSessionRecording) || void 0 === ek || ek.overrideTrigger(kk)
          }
          get sdkDebugProperties() {
            var kk;
            const ek = {};
            for (const Xk of xd) {
              var Ck;
              const kk = null === (Ck = this._instance.sessionPersistence) || void 0 === Ck ? void 0 : Ck.get_property(Xk);
              lC(kk) || (ek[Xk] = kk)
            }
            return cS(cS({}, ek), (null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk ? void 0 : kk.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(kk, ek) {
            var Ck;
            return !!(null === (Ck = this._lazyLoadedSessionRecording) || void 0 === Ck ? void 0 : Ck.tryAddCustomEvent(kk, ek))
          }
          flushBeforeIdentityReset() {
            var kk, ek;
            null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || null === (ek = kk.flushBeforeIdentityReset) || void 0 === ek || ek.call(kk)
          }
        }
      },
      zu = {
        autocapture: class extends Cd {
          constructor(kk) {
            super(new Xd(kk)), this.instance = kk
          }
        },
        historyAutocapture: class {
          constructor(kk) {
            this._isFlushingPageview = !1, this._instance = kk, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const kk = this._getCaptureOptions();
            return !!(kk.path || kk.search || this._shouldCaptureHashChanges(kk))
          }
          startIfEnabled() {
            this.isEnabled && (DT.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, DT.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            Ne && Ne.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(kk) {
            var ek;
            if (!Ne || (null === (ek = Ne.history[kk]) || void 0 === ek ? void 0 : ek.__posthog_wrapped__)) return;
            const Ck = this;
            wd(Ne.history, kk, (ek => function(Xk, Sk, Tk) {
              var wk;
              Ck._isUrlChanging(Tk) && Ck._flushPendingPageview(), ek.call(this, Xk, Sk, Tk), Ck._capturePageview(kk, !Ck._isFlushingPageview && "popstate" !== (null == Ne || null === (wk = Ne.event) || void 0 === wk ? void 0 : wk.type))
            }))
          }
          _getCurrentLocation() {
            const kk = null == Ne ? void 0 : Ne.location;
            if (null == kk ? void 0 : kk.pathname) return {
              pathname: kk.pathname,
              search: kk.search,
              hash: kk.hash
            }
          }
          _getCaptureOptions() {
            const kk = this._instance.config.capture_pageview;
            return "history_change" === kk ? {
              path: !0
            } : UC(kk) ? kk : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(kk) {
            const ek = this._getCaptureOptions(),
              Ck = this._lastLocation;
            return !(!Ck || !(ek.path && kk.pathname !== Ck.pathname || ek.search && kk.search !== Ck.search || this._shouldCaptureHashChanges(ek) && kk.hash !== Ck.hash))
          }
          _capturePageview(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              ek || this._flushPendingPageview();
              const Ck = this._getCurrentLocation();
              if (!Ck) return;
              if (this._hasLocationChanged(Ck)) {
                const Ck = () => this._instance.capture(ve, {
                  navigation_type: kk
                });
                ek ? (this._pendingPageview = Ck, Promise.resolve().then((() => this._flushPendingPageview()))) : Ck()
              }
              this._lastLocation = Ck
            } catch (ek) {
              DT.error(`Error capturing ${kk} pageview`, ek)
            }
          }
          _isUrlChanging(kk) {
            var ek, Ck;
            return !(ZC(kk) || !Ne) && (null === (ek = ti(String(kk))) || void 0 === ek ? void 0 : ek.href) !== (null === (Ck = Ne.location) || void 0 === Ck ? void 0 : Ck.href)
          }
          _flushPendingPageview() {
            const kk = this._pendingPageview;
            if (kk) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                kk()
              } catch (kk) {
                DT.error("Error capturing deferred pageview", kk)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const kk = () => {
              this._capturePageview("popstate")
            };
            NT(Ne, "popstate", kk), this._popstateListener = () => {
              Ne && Ne.removeEventListener("popstate", kk)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const kk = () => {
              this._capturePageview("hashchange")
            };
            NT(Ne, "hashchange", kk), this._hashchangeListener = () => {
              Ne && Ne.removeEventListener("hashchange", kk)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(kk) {
            var ek;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = kk, this._enabledServerSide = !!(null === (ek = this.instance.persistence) || void 0 === ek ? void 0 : ek.props[Lk]), this.rageclicks = new NY(kk.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let kk = 5e3;
            return UC(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (kk = this._config.capture_heatmaps.flush_interval_milliseconds), kk
          }
          get isEnabled() {
            return ZC(this._config.capture_heatmaps) ? ZC(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              cd.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var kk;
              clearInterval(null !== (kk = this._flushInterval) && void 0 !== kk ? kk : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const ek = kk.config;
            if (!("heatmaps" in ek)) return;
            const Ck = !!ek.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Lk]: Ck
            }), this._enabledServerSide = Ck, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const kk = this._buffer;
            return this._buffer = void 0, kk
          }
          _onDeadClick(kk) {
            Ad(kk.originalEvent) && this._onClick(kk.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == kC ? void 0 : kC.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            Ne && kC && (this._flushHandler = this._flush.bind(this), NT(Ne, He, this._flushHandler), this._onClickHandler = kk => this._onClick(kk || (null == Ne ? void 0 : Ne.event)), NT(kC, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = kk => this._onMouseMove(kk || (null == Ne ? void 0 : Ne.event)), NT(kC, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new li(this.instance, Ui, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), NT(kC, Uk, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var kk;
            Ne && kC && (this._flushHandler && Ne.removeEventListener(He, this._flushHandler), this._onClickHandler && kC.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && kC.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && kC.removeEventListener(Uk, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (kk = this._deadClicksCapture) || void 0 === kk || kk.stop(), this._initialized = !1)
          }
          _getProperties(kk, ek) {
            const Ck = this.instance.scrollManager.scrollY(),
              Xk = this.instance.scrollManager.scrollX(),
              Sk = this.instance.scrollManager.scrollElement(),
              Tk = function(kk, ek, Ck) {
                let Xk = kk;
                for (; Xk && bw(Xk) && !rw(Xk, "body");) {
                  if (Xk === Ck) return !1;
                  let ik;
                  try {
                    var Sk, Tk, wk;
                    ik = null === (Sk = null !== (Tk = null === (wk = Xk.ownerDocument) || void 0 === wk ? void 0 : wk.defaultView) && void 0 !== Tk ? Tk : Ne) || void 0 === Sk ? void 0 : Sk.getComputedStyle(Xk).position
                  } catch (kk) {
                    return !1
                  }
                  if (uC(ek, ik)) return !0;
                  Xk = Hw(Xk)
                }
                return !1
              }(sw(kk), ["fixed", "sticky"], Sk);
            return {
              x: kk.clientX + (Tk ? 0 : Xk),
              y: kk.clientY + (Tk ? 0 : Ck),
              target_fixed: Tk,
              type: ek
            }
          }
          _onClick(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Ck;
            if (qw(kk.target) || !Ad(kk)) return;
            const Xk = this._getProperties(kk, ek);
            (null === (Ck = this.rageclicks) || void 0 === Ck ? void 0 : Ck.isRageClick(kk.clientX, kk.clientY, (new Date).getTime())) && Si(sw(kk), this.instance.config.rageclick) && this._capture(cS(cS({}, Xk), {}, {
              type: "rageclick"
            })), this._capture(Xk)
          }
          _onMouseMove(kk) {
            !qw(kk.target) && Ad(kk) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(kk, "mousemove"))
            }), 500))
          }
          _capture(kk) {
            if (!Ne) return;
            const ek = this._config.disable_capture_url_hashes ? YS(Ne.location.href) : Ne.location.href,
              Ck = this._config.custom_personal_data_properties,
              Xk = this._config.mask_personal_data_properties ? [...mi, ...Ck || []] : [],
              Sk = Hi(ek, Xk, gi);
            this._buffer = this._buffer || {}, this._buffer[Sk] || (this._buffer[Sk] = []), this._buffer[Sk].push(kk)
          }
          _flush() {
            this._buffer && !RC(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: li,
        webVitalsAutocapture: class {
          constructor(kk) {
            var ek;
            this._instance = kk, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", cS({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((kk, ek) => cS(cS({}, kk), {}, {
                [`$web_vitals_${ek.name}_event`]: cS({}, ek),
                [`$web_vitals_${ek.name}_value`]: ek.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = kk => {
              var ek;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, ZC(null == kk ? void 0 : kk.name) || ZC(null == kk ? void 0 : kk.value)) return void Vd.error("Invalid metric received", kk);
              const Ck = "string" == typeof kk.navigationURL ? kk.navigationURL : void 0,
                Xk = this._maskedURL(Ck);
              if (lC(Xk)) return;
              const Sk = aC(kk.navigationId) || "string" == typeof kk.navigationId ? `navigation:${kk.navigationId}` : `url:${Xk}`;
              if (this._maxAllowedValue && kk.value >= this._maxAllowedValue) return void Vd.error("Ignoring metric with value >= " + this._maxAllowedValue, kk);
              this._buffer.navigationKey !== Sk && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), lC(this._buffer.navigationKey) && (this._buffer.navigationKey = Sk, this._buffer.url = Xk), this._buffer.firstMetricTimestamp = lC(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Tk = null === (ek = this._instance.sessionManager) || void 0 === ek ? void 0 : ek.checkAndGetSessionAndWindowId(!0),
                wk = cS(cS(cS({}, kk), Ck ? {
                  navigationURL: Xk
                } : {}), {}, {
                  $current_url: Xk,
                  timestamp: Date.now()
                });
              if (delete wk.entries, UC(kk.attribution) && this.attributionMetrics.indexOf(kk.name) > -1) {
                const ek = {};
                for (const Ck of Kd) {
                  const Xk = "url" === Ck && "string" == typeof kk.attribution[Ck] ? this._maskedURL(kk.attribution[Ck]) : kk.attribution[Ck];
                  lC(Xk) || (ek[Ck] = Xk)
                }
                wk.attribution = ek
              } else delete wk.attribution;
              lC(Tk) || (wk.$session_id = Tk.sessionId, wk.$window_id = Tk.windowId), this._buffer.metrics.push(wk), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let kk, ek, Ck, Xk, Sk = !1;
              const Tk = iC.__PosthogExtensions__,
                wk = null == Tk ? void 0 : Tk.postHogWebVitalsCallbacksByFlavor,
                ik = (null == wk ? void 0 : wk[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && lC(wk) ? null == Tk ? void 0 : Tk.postHogWebVitalsCallbacks : void 0);
              if (!lC(ik)) {
                const Tk = ik.withoutAttribution,
                  wk = this.attributionMetrics;
                Sk = !lC(Tk), kk = wk.indexOf("LCP") > -1 ? ik.onLCP : (null == Tk ? void 0 : Tk.onLCP) || ik.onLCP, ek = wk.indexOf("CLS") > -1 ? ik.onCLS : (null == Tk ? void 0 : Tk.onCLS) || ik.onCLS, Ck = wk.indexOf("FCP") > -1 ? ik.onFCP : (null == Tk ? void 0 : Tk.onFCP) || ik.onFCP, Xk = wk.indexOf("INP") > -1 ? ik.onINP : (null == Tk ? void 0 : Tk.onINP) || ik.onINP
              }
              if (!(kk && ek && Ck && Xk)) return void Vd.error("web vitals callbacks not loaded - not starting");
              const Gk = {
                  reportSoftNavs: this.useSoftNavs
                },
                Vk = Sk && this.attributionMetrics.indexOf("INP") > -1 ? cS(cS({}, Gk), {}, {
                  includeProcessedEventEntries: !1
                }) : Gk;
              this.allowedMetrics.indexOf("LCP") > -1 && kk(this._addToBuffer.bind(this), Gk), this.allowedMetrics.indexOf("CLS") > -1 && ek(this._addToBuffer.bind(this), Gk), this.allowedMetrics.indexOf("FCP") > -1 && Ck(this._addToBuffer.bind(this), Gk), this.allowedMetrics.indexOf("INP") > -1 && Xk(this._addToBuffer.bind(this), Vk), this._initialized = !0
            }, this._enabledServerSide = !!(null === (ek = this._instance.persistence) || void 0 === ek ? void 0 : ek.props[Ek]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var kk, ek;
            const Ck = UC(this._perfConfig) ? null === (kk = this._perfConfig) || void 0 === kk ? void 0 : kk.web_vitals_allowed_metrics : void 0;
            return ZC(Ck) ? (null === (ek = this._instance.persistence) || void 0 === ek ? void 0 : ek.props.$web_vitals_allowed_metrics) || dd : Ck
          }
          get flushToCaptureTimeoutMs() {
            return (UC(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const kk = UC(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return bC(kk) ? kk ? dd : [] : AC(kk) ? kk : ud
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const kk = UC(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != kk && kk
          }
          get _maxAllowedValue() {
            const kk = UC(this._perfConfig) && aC(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Yd;
            return kk > 0 && 6e4 >= kk ? Yd : kk
          }
          get isEnabled() {
            const kk = null == eC ? void 0 : eC.protocol;
            if ("http:" !== kk && "https:" !== kk) return Vd.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const ek = UC(this._perfConfig) ? this._perfConfig.web_vitals : bC(this._perfConfig) ? this._perfConfig : void 0;
            return bC(ek) ? ek : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Vd.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const ek = kk.config;
            if (!("capturePerformance" in ek)) return;
            const Ck = UC(ek.capturePerformance) && !!ek.capturePerformance.web_vitals,
              Xk = UC(ek.capturePerformance) ? ek.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Ek]: Ck
            }), this._instance.persistence.register({
              [Wk]: Xk
            })), this._enabledServerSide = Ck, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(kk) {
            var ek;
            const Ck = iC.__PosthogExtensions__,
              Xk = this._callbackFlavor,
              Sk = null == Ck ? void 0 : Ck.postHogWebVitalsCallbacksByFlavor;
            (null == Sk ? void 0 : Sk[Xk]) || "web-vitals" === Xk && lC(Sk) && (null == Ck ? void 0 : Ck.postHogWebVitalsCallbacks) ? kk() : null == Ck || null === (ek = Ck.loadExternalDependency) || void 0 === ek || ek.call(Ck, this._instance, Xk, (ek => {
              ek ? Vd.error("failed to load script", ek) : kk()
            }))
          }
          _maskedURL(kk) {
            const ek = kk || (null == Ne ? void 0 : Ne.location.href);
            if (!ek) return void Vd.error("Could not determine current URL");
            const Ck = this._instance.config.disable_capture_url_hashes ? YS(ek) : ek,
              Xk = this._instance.config.custom_personal_data_properties,
              Sk = this._instance.config.mask_personal_data_properties ? [...mi, ...Xk || []] : [];
            return Hi(Ck, Sk, gi)
          }
        }
      },
      hu = {
        exceptionObserver: class {
          constructor(kk) {
            var ek;
            this._startCapturing = () => {
              var kk;
              if (!Ne || !this.isEnabled || !(null === (kk = iC.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.errorWrappingFunctions)) return;
              const ek = iC.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Ck = iC.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Xk = iC.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = ek(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Ck(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Xk(this.captureException.bind(this)))
              } catch (kk) {
                Sd.error("failed to start", kk), this._stopCapturing()
              }
            }, this._instance = kk, this._remoteEnabled = !!(null === (ek = this._instance.persistence) || void 0 === ek ? void 0 : ek.props[zk]), this._rateLimiter = new gC(cS(cS({}, function() {
              let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var ek, Ck, Xk, Sk;
              return {
                refillRate: null !== (ek = null !== (Ck = kk.exceptionRateLimiterRefillRate) && void 0 !== Ck ? Ck : kk.__exceptionRateLimiterRefillRate) && void 0 !== ek ? ek : 1,
                bucketSize: null !== (Xk = null !== (Sk = kk.exceptionRateLimiterBucketSize) && void 0 !== Sk ? Sk : kk.__exceptionRateLimiterBucketSize) && void 0 !== Xk ? Xk : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Sd
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const kk = this._instance.config.capture_exceptions;
            let ek = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return UC(kk) ? ek = cS(cS({}, ek), kk) : (lC(kk) ? this._remoteEnabled : kk) && (ek = cS(cS({}, ek), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), ek
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Sd.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(kk) {
            var ek, Ck, Xk;
            (null === (ek = iC.__PosthogExtensions__) || void 0 === ek ? void 0 : ek.errorWrappingFunctions) ? kk(): null === (Ck = iC.__PosthogExtensions__) || void 0 === Ck || null === (Xk = Ck.loadExternalDependency) || void 0 === Xk || Xk.call(Ck, this._instance, "exception-autocapture", (ek => {
              if (ek) return Sd.error("failed to load script", ek);
              kk()
            }))
          }
          _stopCapturing() {
            var kk, ek, Ck;
            null === (kk = this._unwrapOnError) || void 0 === kk || kk.call(this), this._unwrapOnError = void 0, null === (ek = this._unwrapUnhandledRejection) || void 0 === ek || ek.call(this), this._unwrapUnhandledRejection = void 0, null === (Ck = this._unwrapConsoleError) || void 0 === Ck || Ck.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const ek = kk.config;
            "autocaptureExceptions" in ek && (this._remoteEnabled = !!ek.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [zk]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(kk) {
            try {
              var ek, Ck, Xk;
              const Sk = null !== (ek = null == kk || null === (Ck = kk.$exception_list) || void 0 === Ck || null === (Ck = Ck[0]) || void 0 === Ck ? void 0 : Ck.type) && void 0 !== ek ? ek : "Exception";
              if (this._rateLimiter.consumeRateLimit(Sk)) return void Sd.info("Skipping exception capture because of client rate limiting.", {
                exception: Sk
              });
              null === (Xk = this._instance.exceptions) || void 0 === Xk || Xk.sendExceptionEvent(kk)
            } catch (kk) {}
          }
        },
        exceptions: class {
          constructor(kk) {
            var ek, Ck;
            this._suppressionRules = [], this._errorPropertiesBuilder = new nS([new OS, new oo, new NS, new gS, new Xo, new Co, new FS, new So], function(kk) {
              for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
              return function(ek) {
                let Xk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Sk = [],
                  Tk = ek.split("\n"),
                  wk = Math.min(Tk.length, Xk + 1e3),
                  ik = [];
                for (let Yk = Xk; wk > Yk; Yk++) {
                  const ek = Tk[Yk];
                  if (ek.length > 1024) continue;
                  const Xk = ES.test(ek) ? ek.replace(ES, "$1") : ek;
                  if (!Xk.match(/\S*Error: /)) {
                    for (const ek of Ck) {
                      const Ck = ek(Xk, kk);
                      if (Ck) {
                        Sk.push(Ck);
                        const kk = IS(Sk);
                        if (kk) {
                          for (let ek = ik.length - 1; ek >= 0; ek--) {
                            const Ck = ik[ek];
                            if (kk.start >= Ck.start + Ck.length) break;
                            ik.pop()
                          }
                          ik.push(kk)
                        }
                        break
                      }
                    }
                    if (vS(Sk, ik) >= 50) break
                  }
                }
                const Gk = [...ik].sort(((kk, ek) => ek.start - kk.start)),
                  Vk = Gk[Gk.length - 1];
                if (Vk) {
                  const kk = WS(Sk, Vk);
                  Sk.splice(Vk.start - kk, kk);
                  for (const ek of Gk) ek.start -= kk
                }
                for (const kk of Gk) tS(Sk, kk);
                return ik.some((kk => 0 === kk.start && Sk.length === kk.length)) && function(kk) {
                    const ek = kk.map((kk => `${kk.function}|${kk.filename}|${kk.lineno}|${kk.colno}|${kk.module}`));
                    let Ck = 0;
                    for (let Xk = 1; ek.length > Xk; Xk++) mS(ek, Xk, Ck) && (Ck = Xk);
                    kk.push(...kk.splice(0, Ck))
                  }(Sk),
                  function(kk) {
                    if (!kk.length) return [];
                    const ek = Array.from(kk);
                    return ek.reverse(), ek.slice(0, 50).map((kk => {
                      return cS(cS({}, kk), {}, {
                        filename: kk.filename || (Ck = ek, Ck[Ck.length - 1] || {}).filename,
                        function: kk.function || "?"
                      });
                      var Ck
                    }))
                  }(Sk)
              }
            }("web:javascript", LS, DS)), this._instance = kk, this._suppressionRules = null !== (ek = null === (Ck = this._instance.persistence) || void 0 === Ck ? void 0 : Ck.get_property("$error_tracking_suppression_rules")) && void 0 !== ek ? ek : [], this._exceptionStepsConfig = Vo(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new Yo(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Vo(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(kk) {
            var ek, Ck, Xk;
            if (!kk.ok) return;
            const Sk = kk.config;
            if (!("errorTracking" in Sk)) return;
            const Tk = null !== (ek = null === (Ck = Sk.errorTracking) || void 0 === Ck ? void 0 : Ck.suppressionRules) && void 0 !== ek ? ek : [],
              wk = null === (Xk = Sk.errorTracking) || void 0 === Xk ? void 0 : Xk.captureExtensionExceptions;
            this._suppressionRules = Tk, this._instance.persistence && this._instance.persistence.register({
              [hk]: this._suppressionRules,
              [Dk]: wk
            })
          }
          get _captureExtensionExceptions() {
            var kk;
            const ek = !!this._instance.get_property(Dk),
              Ck = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (kk = null != Ck ? Ck : ek) && void 0 !== kk && kk
          }
          buildProperties(kk, ek) {
            return this._errorPropertiesBuilder.buildFromUnknown(kk, {
              syntheticException: null == ek ? void 0 : ek.syntheticException,
              mechanism: {
                handled: null == ek ? void 0 : ek.handled
              }
            })
          }
          addExceptionStep(kk, ek) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!pC(kk) || 0 === kk.trim().length) return void ku.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Ck,
                droppedKeys: Xk
              } = function(kk) {
                if (!kk) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const ek = [];
                return {
                  sanitizedProperties: Object.keys(kk).reduce(((Ck, Xk) => io.has(Xk) ? (ek.push(Xk), Ck) : (Ck[Xk] = kk[Xk], Ck)), {}),
                  droppedKeys: ek
                }
              }(this._coerceExceptionStepProperties(ek));
              Xk.length > 0 && ku.warn("Ignoring reserved exception step fields", {
                droppedKeys: Xk
              }), this._exceptionStepsBuffer.add(cS({
                [To]: kk,
                [wo]: (new Date).toISOString()
              }, Ck))
            } catch (kk) {
              ku.error("Failed to add exception step. Ignoring breadcrumb.", kk)
            }
          }
          sendExceptionEvent(kk) {
            try {
              const ek = kk.$exception_list;
              if (this._isExceptionList(ek)) {
                if (this._matchesSuppressionRule(ek)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void ku.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(ek)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void ku.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(ek)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void ku.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(ek)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void ku.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Ck = this._exceptionStepsConfig.enabled && ZC(kk.$exception_steps) ? this._addBufferedExceptionSteps(kk) : kk,
                Xk = function() {
                  if ("u" > typeof process) {
                    var kk;
                    const ek = null === (kk = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === kk ? void 0 : kk.trim();
                    if (ek) return ek
                  }
                  const ek = globalThis._posthogReleaseId;
                  return "string" == typeof ek && ek.length > 0 ? ek : void 0
                }();
              Xk && (Ck.$release_id = Xk);
              try {
                const kk = this._instance.capture("$exception", Ck, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return kk && this._exceptionStepsBuffer.clear(), kk
              } catch (kk) {
                return Fd(kk) || ku.error("Failed to capture exception event. Dropping this exception.", kk), void this._exceptionStepsBuffer.clear()
              }
            } catch (kk) {
              return void(Fd(kk) || ku.error("Failed to process exception event. Ignoring this exception.", kk))
            }
          }
          _addBufferedExceptionSteps(kk) {
            try {
              const ek = this._exceptionStepsBuffer.getAttachable();
              return 0 === ek.length ? kk : cS(cS({}, kk), {}, {
                $exception_steps: ek
              })
            } catch (Sk) {
              return ku.error("Failed to read buffered exception steps. Capturing exception without steps.", Sk), kk
            }
          }
          _addDroppedExceptionStep(kk) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [To]: kk,
              [wo]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(kk) {
            return UC(kk) ? cS({}, kk) : {}
          }
          _getExceptionStepsConfig() {
            var kk, ek;
            return null !== (kk = null === (ek = this._instance.config.error_tracking) || void 0 === ek ? void 0 : ek.exception_steps) && void 0 !== kk ? kk : {}
          }
          _matchesSuppressionRule(kk) {
            if (0 === kk.length) return !1;
            try {
              const ek = kk.reduce(((kk, ek) => {
                let {
                  type: Ck,
                  value: Xk
                } = ek;
                return pC(Ck) && Ck.length > 0 && kk.$exception_types.push(Ck), pC(Xk) && Xk.length > 0 && kk.$exception_values.push(Xk), kk
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((kk => {
                const Ck = kk.values.map((kk => {
                  const Ck = wY[kk.operator],
                    Xk = ek[kk.key];
                  if (!Ck || !Xk) return !1;
                  const Sk = AC(kk.value) ? kk.value : [kk.value];
                  return Sk.length > 0 && Ck(Sk, Xk)
                }));
                return "OR" === kk.type ? Ck.some(Boolean) : Ck.every(Boolean)
              }))
            } catch (kk) {
              return ku.warn("Failed to evaluate suppression rules. Capturing the exception.", kk), !1
            }
          }
          _isExtensionException(kk) {
            const ek = kk.flatMap((kk => {
                var ek, Ck;
                return null !== (ek = null === (Ck = kk.stacktrace) || void 0 === Ck ? void 0 : Ck.frames) && void 0 !== ek ? ek : []
              })),
              Ck = ek.filter((kk => {
                let {
                  filename: ek
                } = kk;
                return !!ek && Xu.some((kk => ek.startsWith(kk)))
              }));
            return 0 !== Ck.length && (!Ck.every((kk => {
              let {
                filename: ek
              } = kk;
              return !!ek && ek.startsWith(eu)
            })) || kk.some((kk => {
              let {
                type: ek,
                value: Ck
              } = kk;
              return "NoResponse" === ek || pC(Ck) && Cu.some((kk => {
                let {
                  value: ek,
                  exact: Xk
                } = kk;
                return Xk ? Ck === ek : Ck.includes(ek)
              }))
            })) && !ek.some((kk => {
              let {
                in_app: ek,
                filename: Ck
              } = kk;
              return ek && !(null == Ck ? void 0 : Ck.startsWith(eu))
            })))
          }
          _isInjectedBrowserScriptException(kk) {
            return kk.some((kk => {
              let {
                value: ek
              } = kk;
              return pC(ek) && Su.some((kk => ek.includes(kk)))
            }))
          }
          _isPostHogException(kk) {
            if (kk.length > 0) {
              var ek, Ck, Xk, Sk;
              const Tk = null !== (ek = null === (Ck = kk[0].stacktrace) || void 0 === Ck ? void 0 : Ck.frames) && void 0 !== ek ? ek : [],
                wk = Tk[Tk.length - 1];
              return null !== (Xk = null == wk || null === (Sk = wk.filename) || void 0 === Sk ? void 0 : Sk.includes("posthog.com/static")) && void 0 !== Xk && Xk
            }
            return !1
          }
          _isExceptionList(kk) {
            return !ZC(kk) && AC(kk)
          }
        }
      },
      Du = cS({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(kk) {
            this._productTourManager = null, this._cachedTours = null, this._instance = kk
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const ek = kk.config;
            if ("productTours" in ek) {
              var Ck, Xk;
              if (this._persistence && this._persistence.register({
                  [Ik]: !!ek.productTours
                }), !Ud(this._instance)) return !this._productTourManager && ZC(null === (Ck = this._persistence) || void 0 === Ck ? void 0 : Ck.props.ph_product_tours) || yd.info("product tours disabled; stopping and clearing cached tours"), null === (Xk = this._productTourManager) || void 0 === Xk || Xk.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Ud(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(kk) {
            var ek, Ck, Xk;
            (null === (ek = iC.__PosthogExtensions__) || void 0 === ek ? void 0 : ek.generateProductTours) ? kk(): null === (Ck = iC.__PosthogExtensions__) || void 0 === Ck || null === (Xk = Ck.loadExternalDependency) || void 0 === Xk || Xk.call(Ck, this._instance, "product-tours", (ek => {
              ek ? yd.error("Could not load product tours script", ek) : kk()
            }))
          }
          _startProductTours() {
            var kk;
            !this._productTourManager && (null === (kk = iC.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.generateProductTours) && (this._productTourManager = iC.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (AC(this._cachedTours) && !ek) return void kk(this._cachedTours, {
              isLoaded: !0
            });
            const Ck = this._persistence;
            if (Ck) {
              const Xk = Ck.props[de];
              if (AC(Xk) && !ek) return this._cachedTours = Xk, void kk(Xk, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ek => {
                if (!Ud(this._instance)) return void kk([], {
                  isLoaded: !0
                });
                const Xk = ek.statusCode;
                if (200 !== Xk || !ek.json) {
                  const Ck = `Product Tours API could not be loaded, status: ${Xk}`;
                  return 0 === Xk ? ek.error || yd.warn(Ck) : yd.error(Ck), void kk([], {
                    isLoaded: !1,
                    error: Ck
                  })
                }
                const Sk = AC(ek.json.product_tours) ? ek.json.product_tours : [];
                this._cachedTours = Sk, Ck && Ck.register({
                  [de]: Sk
                }), kk(Sk, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(kk) {
            ZC(this._productTourManager) ? kk([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(kk)
          }
          showProductTour(kk) {
            var ek;
            null === (ek = this._productTourManager) || void 0 === ek || ek.showTourById(kk)
          }
          previewTour(kk) {
            this._productTourManager ? this._productTourManager.previewTour(kk) : this._loadScript((() => {
              var ek;
              this._startProductTours(), null === (ek = this._productTourManager) || void 0 === ek || ek.previewTour(kk)
            }))
          }
          dismissProductTour() {
            var kk;
            null === (kk = this._productTourManager) || void 0 === kk || kk.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var kk;
            null === (kk = this._productTourManager) || void 0 === kk || kk.nextStep()
          }
          previousStep() {
            var kk;
            null === (kk = this._productTourManager) || void 0 === kk || kk.previousStep()
          }
          clearCache() {
            var kk;
            this._cachedTours = null, null === (kk = this._persistence) || void 0 === kk || kk.unregister("ph_product_tours")
          }
          resetTour(kk) {
            var ek;
            null === (ek = this._productTourManager) || void 0 === ek || ek.resetTour(kk)
          }
          resetAllTours() {
            var kk;
            null === (kk = this._productTourManager) || void 0 === kk || kk.resetAllTours()
          }
          cancelPendingTour(kk) {
            var ek;
            null === (ek = this._productTourManager) || void 0 === ek || ek.cancelPendingTour(kk)
          }
        }
      }, ju),
      Eu = {
        siteApps: class {
          constructor(kk) {
            this._instance = kk, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(kk, ek) {
            if (!ek) return;
            const Ck = this.globalsForEvent(ek);
            this._bufferedInvocations.push(Ck), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var kk;
            return null === (kk = iC._POSTHOG_REMOTE_CONFIG) || void 0 === kk || null === (kk = kk[this._instance.config.token]) || void 0 === kk ? void 0 : kk.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const kk = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                kk(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(kk) {
            var ek, Ck, Xk, Sk, Tk, wk, ik;
            if (!kk) throw new Error("Event payload is required");
            const Gk = {},
              Vk = this._instance.get_property("$groups") || [],
              Yk = this._instance.get_property("$stored_group_properties") || {};
            for (const [Kk, Qk] of Object.entries(Yk)) Gk[Kk] = {
              id: Vk[Kk],
              type: Kk,
              properties: Qk
            };
            const {
              $set_once: dk,
              $set: uk
            } = kk;
            return {
              event: cS(cS({}, Zo(kk, Rd)), {}, {
                properties: cS(cS(cS({}, kk.properties), uk ? {
                  $set: cS(cS({}, null !== (ek = null === (Ck = kk.properties) || void 0 === Ck ? void 0 : Ck.$set) && void 0 !== ek ? ek : {}), uk)
                } : {}), dk ? {
                  $set_once: cS(cS({}, null !== (Xk = null === (Sk = kk.properties) || void 0 === Sk ? void 0 : Sk.$set_once) && void 0 !== Xk ? Xk : {}), dk)
                } : {}),
                elements_chain: null !== (Tk = null === (wk = kk.properties) || void 0 === wk ? void 0 : wk.$elements_chain) && void 0 !== Tk ? Tk : "",
                distinct_id: null === (ik = kk.properties) || void 0 === ik ? void 0 : ik.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Gk
            }
          }
          _prepareElementForSiteApp(kk) {
            var ek;
            const Ck = null === (ek = kk.tagName) || void 0 === ek ? void 0 : ek.toLowerCase();
            return "style" === Ck && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(kk) || (ld.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Ck && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(kk) || (ld.error("prepare_external_dependency_script returned null"), null) : kk
          }
          _patchSiteAppElementInsertionMethods() {
            var kk, ek, Ck, Xk, Sk, Tk, wk, ik;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Gk = null == kC ? void 0 : kC.defaultView,
              Vk = null == Gk || null === (kk = Gk.Node) || void 0 === kk ? void 0 : kk.prototype;
            if (!Gk || !Vk) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Yk = [],
              dk = this,
              uk = new WeakSet,
              Kk = (kk, ek, Ck) => {
                if (!(null == kk ? void 0 : kk[ek])) return;
                const Xk = kk[ek];
                kk[ek] = Ck(Xk), Yk.push((() => {
                  kk[ek] = Xk
                }))
              },
              Qk = kk => {
                if (uk.has(kk)) return kk;
                const ek = dk._prepareElementForSiteApp(kk);
                return ek && uk.add(ek), ek
              },
              Jk = kk => kk.map((kk => "string" == typeof kk ? kk : Qk(kk))).filter((kk => !fC(kk)));
            return Kk(Vk, "appendChild", (kk => function(ek) {
              const Ck = Qk(ek);
              return Ck ? kk.call(this, Ck) : ek
            })), Kk(Vk, "insertBefore", (kk => function(ek, Ck) {
              const Xk = Qk(ek);
              return Xk ? kk.call(this, Xk, Ck) : ek
            })), Kk(Vk, "replaceChild", (kk => function(ek, Ck) {
              const Xk = Qk(ek);
              return Xk ? kk.call(this, Xk, Ck) : Ck
            })), [null === (ek = Gk.Element) || void 0 === ek ? void 0 : ek.prototype, null === (Ck = Gk.Document) || void 0 === Ck ? void 0 : Ck.prototype, null === (Xk = Gk.DocumentFragment) || void 0 === Xk ? void 0 : Xk.prototype].forEach((kk => {
              Kk(kk, "append", (kk => function() {
                for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
                return kk.apply(this, Jk(Ck))
              })), Kk(kk, "prepend", (kk => function() {
                for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
                return kk.apply(this, Jk(Ck))
              }))
            })), [null === (Sk = Gk.Element) || void 0 === Sk ? void 0 : Sk.prototype, null === (Tk = Gk.CharacterData) || void 0 === Tk ? void 0 : Tk.prototype, null === (wk = Gk.DocumentType) || void 0 === wk ? void 0 : wk.prototype].forEach((kk => {
              Kk(kk, "before", (kk => function() {
                for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
                return kk.apply(this, Jk(Ck))
              })), Kk(kk, "after", (kk => function() {
                for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
                return kk.apply(this, Jk(Ck))
              })), Kk(kk, "replaceWith", (kk => function() {
                for (var ek = arguments.length, Ck = new Array(ek), Xk = 0; Xk < ek; Xk++) Ck[Xk] = arguments[Xk];
                const Sk = Jk(Ck);
                return Ck.length && !Sk.length ? void 0 : kk.apply(this, Sk)
              }))
            })), Kk(null === (ik = Gk.Element) || void 0 === ik ? void 0 : ik.prototype, "insertAdjacentElement", (kk => function(ek, Ck) {
              const Xk = Qk(Ck);
              return Xk ? kk.call(this, ek, Xk) : null
            })), this._restoreSiteAppElementPatches = () => {
              Yk.forEach((kk => kk())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let kk = !1;
            return () => {
              var ek;
              kk || (kk = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (ek = this._restoreSiteAppElementPatches) || void 0 === ek || ek.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(kk) {
            let ek = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Ck = this._patchSiteAppElementInsertionMethods();
            try {
              const Xk = kk(Ck);
              return ek && Ck(), Xk
            } catch (kk) {
              throw Ck(), kk
            }
          }
          setupSiteApp(kk) {
            const ek = this.apps[kk.id],
              Ck = () => {
                var Ck;
                !ek.errored && this._bufferedInvocations.length && (ld.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${kk.id}`), this._bufferedInvocations.forEach((kk => this._runWithPreparedSiteAppElements((() => {
                  var Ck;
                  return null === (Ck = ek.processEvent) || void 0 === Ck ? void 0 : Ck.call(ek, kk)
                })))), ek.processedBuffer = !0), Object.values(this.apps).every((kk => kk.processedBuffer || kk.errored)) && (null === (Ck = this._stopBuffering) || void 0 === Ck || Ck.call(this))
              };
            let Xk = !1;
            const Sk = Sk => {
              ek.errored = !Sk, ek.loaded = !0, ld.info(`Site app with id ${kk.id} ${Sk?"loaded":"errored"}`), Xk && Ck()
            };
            try {
              const {
                processEvent: Ck
              } = this._runWithPreparedSiteAppElements((ek => kk.init({
                posthog: this._instance,
                callback(kk) {
                  ek(), Sk(kk)
                }
              })), !1);
              Ck && (ek.processEvent = Ck), Xk = !0
            } catch (ek) {
              ld.error(pd + kk.id, ek), Sk(!1)
            }
            if (Xk && ek.loaded) try {
              Ck()
            } catch (Ck) {
              ld.error(`Error while processing buffered events PostHog app with config id ${kk.id}`, Ck), ek.errored = !0
            }
          }
          _setupSiteApps() {
            const kk = this.siteAppLoaders || [];
            for (const ek of kk) this.apps[ek.id] = {
              id: ek.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const ek of kk) this.setupSiteApp(ek)
          }
          _onCapturedEvent(kk) {
            if (0 === Object.keys(this.apps).length) return;
            const ek = this.globalsForEvent(kk);
            for (const Ck of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var kk;
                return null === (kk = Ck.processEvent) || void 0 === kk ? void 0 : kk.call(Ck, ek)
              }))
            } catch (ek) {
              ld.error(`Error while processing event ${kk.event} for site app ${Ck.id}`, ek)
            }
          }
          onRemoteConfig(kk) {
            var ek, Ck, Xk;
            if (null === (ek = this.siteAppLoaders) || void 0 === ek ? void 0 : ek.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (kk => this._onCapturedEvent(kk)))) : void ld.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Ck = this._stopBuffering) || void 0 === Ck || Ck.call(this), !kk.ok) return;
            const Sk = kk.config;
            if (null === (Xk = Sk.siteApps) || void 0 === Xk ? void 0 : Xk.length)
              if (this.isEnabled)
                for (const {
                    id: ik,
                    url: Gk
                  }
                  of Sk.siteApps) {
                  var Tk, wk;
                  iC[`__$$ph_site_app_${ik}`] = this._instance, null === (Tk = iC.__PosthogExtensions__) || void 0 === Tk || null === (wk = Tk.loadSiteApp) || void 0 === wk || wk.call(Tk, this._instance, Gk, (kk => {
                    if (kk) return ld.error(pd + ik, kk)
                  }))
                } else ld.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      su = {
        tracingHeaders: class {
          constructor(kk) {
            this._instance = kk, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const kk = this._syncHostnamesForPatch();
              var ek, Ck;
              kk ? (lC(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (ek = iC.__PosthogExtensions__) || void 0 === ek || null === (ek = ek.tracingHeadersPatchFns) || void 0 === ek ? void 0 : ek._patchXHR(kk, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), lC(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Ck = iC.__PosthogExtensions__) || void 0 === Ck || null === (Ck = Ck.tracingHeadersPatchFns) || void 0 === Ck ? void 0 : Ck._patchFetch(kk, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(kk) {
            var ek, Ck, Xk;
            (null === (ek = iC.__PosthogExtensions__) || void 0 === ek ? void 0 : ek.tracingHeadersPatchFns) ? kk(): null === (Ck = iC.__PosthogExtensions__) || void 0 === Ck || null === (Xk = Ck.loadExternalDependency) || void 0 === Xk || Xk.call(Ck, this._instance, "tracing-headers", (ek => {
              if (ek) return Gd.error("failed to load script", ek);
              kk()
            }))
          }
          _getConfiguredHostnames() {
            var kk, ek;
            return null !== (kk = null !== (ek = this._instance.config.tracing_headers) && void 0 !== ek ? ek : this._instance.config.addTracingHeaders) && void 0 !== kk ? kk : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const kk = this._getConfiguredHostnames();
            return AC(kk) ? (AC(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...kk) : this._hostnamesForPatch = [...kk], kk.length > 0 ? this._hostnamesForPatch : void 0) : (AC(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = kk || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var kk, ek;
            null === (kk = this._restoreXHRPatch) || void 0 === kk || kk.call(this), null === (ek = this._restoreFetchPatch) || void 0 === ek || ek.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Iu = cS({
        surveys: class extends qd {
          constructor(kk) {
            var ek;
            super(new zd(kk), (ek = kk, {
              get projectToken() {
                return ek.config.token
              },
              kv: new Ld(ek)
            })), this._instance = kk
          }
          _sendSurveysRequest(kk, ek) {
            const Ck = ek.query ? ZV(kk, ek.query) : kk;
            return new Promise((kk => {
              var Xk;
              this._instance._send_request({
                method: ek.method,
                url: this._instance.requestRouter.endpointFor(null !== (Xk = ek.target) && void 0 !== Xk ? Xk : "api", Ck),
                data: ek.body,
                headers: ek.headers,
                timeout: ek.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: ek.transport,
                compression: ek.compression,
                timestampMode: ek.sentAt,
                callback: kk
              })
            }))
          }
        }
      }, ju),
      tu = {
        toolbar: class {
          constructor(kk) {
            this.instance = kk
          }
          _setToolbarState(kk) {
            iC.ph_toolbar_state = kk
          }
          _getToolbarState() {
            var kk;
            return null !== (kk = iC.ph_toolbar_state) && void 0 !== kk ? kk : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Xk, Sk;
            if (BT(this.instance.config)) return !1;
            if (!Ne || !kC) return !1;
            kk = null !== (Xk = kk) && void 0 !== Xk ? Xk : Ne.location, Ck = null !== (Sk = Ck) && void 0 !== Sk ? Sk : Ne.history;
            try {
              if (!ek) {
                try {
                  Ne.localStorage.setItem("test", "test"), Ne.localStorage.removeItem("test")
                } catch (kk) {
                  return !1
                }
                ek = null == Ne ? void 0 : Ne.localStorage
              }
              const Xk = hd || vi(kk.hash, "__posthog") || vi(kk.hash, "state");
              let Sk;
              const Tk = Xk ? dS((() => JSON.parse(atob(decodeURIComponent(Xk))))) || dS((() => JSON.parse(decodeURIComponent(Xk)))) : null;
              return Tk && "ph_authorize" === Tk.action ? (Sk = Tk, Sk.source = "url", Sk && Object.keys(Sk).length > 0 && (Tk.desiredHash ? kk.hash = Tk.desiredHash : Ck ? Ck.replaceState(Ck.state, "", kk.pathname + kk.search) : kk.hash = "")) : (Sk = JSON.parse(ek.getItem(Dd) || "{}"), Sk.source = "localstorage", delete Sk.userIntent), !(!Sk.token || this.instance.config.token !== Sk.token || (this.loadToolbar(Sk), 0))
            } catch (kk) {
              return !1
            }
          }
          _callLoadToolbar(kk) {
            const ek = iC.ph_load_toolbar || iC.ph_load_editor;
            !ZC(ek) && yC(ek) ? ek(kk, this.instance) : Ed.warn("No toolbar load function found")
          }
          loadToolbar(kk) {
            const ek = !!(null == kC ? void 0 : kC.getElementById("__POSTHOG_TOOLBAR__"));
            if (!Ne || ek) return !1;
            const Ck = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Xk = cS(cS({
                token: this.instance.config.token
              }, kk), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Ck ? {
                instrument: !1
              } : {});
            if (Ne.localStorage.setItem(Dd, JSON.stringify(cS(cS({}, Xk), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Xk);
            else if (0 === this._getToolbarState()) {
              var Sk, Tk;
              this._setToolbarState(1), null === (Sk = iC.__PosthogExtensions__) || void 0 === Sk || null === (Tk = Sk.loadExternalDependency) || void 0 === Tk || Tk.call(Sk, this.instance, "toolbar", (kk => {
                if (kk) return Ed.error("[Toolbar] Failed to load", kk), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Xk)
              })), NT(Ne, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Xk)
              }))
            }
            return !0
          }
          _loadEditor(kk) {
            return this.loadToolbar(kk)
          }
          maybeLoadEditor() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(kk, ek, Ck)
          }
        }
      },
      Wu = cS({
        experiments: class kk {
          get _config() {
            return this._instance.config
          }
          constructor(ek) {
            var Ck = this;
            this._instance = ek, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Ck.getWebExperiments((ek => {
                kk._logInfo("retrieved web experiments from the server"), Ck._flagToExperiments = new Map, ek.forEach((ek => {
                  if (ek.feature_flag_key) {
                    var Xk;
                    Ck._flagToExperiments && (kk._logInfo("setting flag key ", ek.feature_flag_key, " to web experiment ", ek), null === (Xk = Ck._flagToExperiments) || void 0 === Xk || Xk.set(ek.feature_flag_key, ek));
                    const Sk = Ck._instance.getFeatureFlag(ek.feature_flag_key);
                    pC(Sk) && ek.variants[Sk] && Ck._applyTransforms(ek.name, Sk, ek.variants[Sk].transforms)
                  } else if (ek.variants)
                    for (const Sk in ek.variants) {
                      const Xk = ek.variants[Sk];
                      kk._matchesTestVariant(Xk, Ck._instance) && Ck._applyTransforms(ek.name, Sk, Xk.transforms)
                    }
                }))
              }), ek)
            }, this._instance.onFeatureFlags((kk => {
              this.onFeatureFlags(kk)
            }))
          }
          initialize() {}
          onFeatureFlags(ek) {
            if (this._is_bot()) kk._logInfo(ou);
            else if (!this._config.disable_web_experiments) {
              if (ZC(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              kk._logInfo("applying feature flags", ek), ek.forEach((kk => {
                var ek;
                if (this._flagToExperiments && (null === (ek = this._flagToExperiments) || void 0 === ek ? void 0 : ek.has(kk))) {
                  var Ck;
                  const ek = this._instance.getFeatureFlag(kk),
                    Xk = null === (Ck = this._flagToExperiments) || void 0 === Ck ? void 0 : Ck.get(kk);
                  ek && (null == Xk ? void 0 : Xk.variants[ek]) && this._applyTransforms(Xk.name, ek, Xk.variants[ek].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const ek = kk.getWindowLocation();
            if (null == ek ? void 0 : ek.search) {
              const Ck = Wi(null == ek ? void 0 : ek.search, "__experiment_id"),
                Xk = Wi(null == ek ? void 0 : ek.search, "__experiment_variant");
              Ck && Xk && (kk._logInfo(`previewing web experiments ${Ck} && ${Xk}`), this.getWebExperiments((kk => {
                this._showPreviewWebExperiment(parseInt(Ck), Xk, kk)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(kk, ek, Ck) {
            if (this._config.disable_web_experiments && !Ck) return kk([]);
            const Xk = this._instance.get_property("$web_experiments");
            if (Xk && !ek) return kk(Xk);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: ek => kk(200 === ek.statusCode && ek.json && ek.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(ek, Ck, Xk) {
            const Sk = Xk.filter((kk => kk.id === ek));
            Sk && Sk.length > 0 && (kk._logInfo(`Previewing web experiment [${Sk[0].name}] with variant [${Ck}]`), this._applyTransforms(Sk[0].name, Ck, Sk[0].variants[Ck].transforms))
          }
          static _matchesTestVariant(ek, Ck) {
            return !ZC(ek.conditions) && kk._matchUrlConditions(ek, Ck) && kk._matchUTMConditions(ek)
          }
          static _matchUrlConditions(ek, Ck) {
            var Xk;
            if (ZC(ek.conditions) || ZC(null === (Xk = ek.conditions) || void 0 === Xk ? void 0 : Xk.url)) return !0;
            const Sk = kk.getWindowLocation();
            if (Sk) {
              var Tk, wk, ik;
              const kk = aw(Ck, Sk.href);
              return !(null === (Tk = ek.conditions) || void 0 === Tk ? void 0 : Tk.url) || Tu[null !== (wk = null === (ik = ek.conditions) || void 0 === ik ? void 0 : ik.urlMatchType) && void 0 !== wk ? wk : "icontains"](ek.conditions.url, kk)
            }
            return !1
          }
          static getWindowLocation() {
            return null == Ne ? void 0 : Ne.location
          }
          static _matchUTMConditions(kk) {
            var ek;
            if (ZC(kk.conditions) || ZC(null === (ek = kk.conditions) || void 0 === ek ? void 0 : ek.utm)) return !0;
            const Ck = Bi();
            if (Ck.utm_source) {
              var Xk, Sk, Tk, wk, ik, Gk, Vk, Yk;
              const ek = !(null === (Xk = kk.conditions) || void 0 === Xk || null === (Xk = Xk.utm) || void 0 === Xk ? void 0 : Xk.utm_campaign) || (null === (Sk = kk.conditions) || void 0 === Sk || null === (Sk = Sk.utm) || void 0 === Sk ? void 0 : Sk.utm_campaign) == Ck.utm_campaign,
                dk = !(null === (Tk = kk.conditions) || void 0 === Tk || null === (Tk = Tk.utm) || void 0 === Tk ? void 0 : Tk.utm_source) || (null === (wk = kk.conditions) || void 0 === wk || null === (wk = wk.utm) || void 0 === wk ? void 0 : wk.utm_source) == Ck.utm_source,
                uk = !(null === (ik = kk.conditions) || void 0 === ik || null === (ik = ik.utm) || void 0 === ik ? void 0 : ik.utm_medium) || (null === (Gk = kk.conditions) || void 0 === Gk || null === (Gk = Gk.utm) || void 0 === Gk ? void 0 : Gk.utm_medium) == Ck.utm_medium,
                Kk = !(null === (Vk = kk.conditions) || void 0 === Vk || null === (Vk = Vk.utm) || void 0 === Vk ? void 0 : Vk.utm_term) || (null === (Yk = kk.conditions) || void 0 === Yk || null === (Yk = Yk.utm) || void 0 === Yk ? void 0 : Yk.utm_term) == Ck.utm_term;
              return ek && uk && Kk && dk
            }
            return !1
          }
          static _logInfo(kk) {
            for (var ek = arguments.length, Ck = new Array(ek > 1 ? ek - 1 : 0), Xk = 1; Xk < ek; Xk++) Ck[Xk - 1] = arguments[Xk];
            DT.info(`[WebExperiments] ${kk}`, Ck)
          }
          _applyTransforms(ek, Ck, Xk) {
            this._is_bot() ? kk._logInfo(ou) : "control" !== Ck ? Xk.forEach((Xk => {
              if (Xk.selector) {
                var Sk;
                kk._logInfo(`applying transform of variant ${Ck} for experiment ${ek} `, Xk);
                const Tk = null === (Sk = document) || void 0 === Sk ? void 0 : Sk.querySelectorAll(Xk.selector);
                null == Tk || Tk.forEach((kk => {
                  const ek = kk;
                  Xk.html && (ek.innerHTML = Xk.html), Xk.css && ek.setAttribute("style", Xk.css)
                }))
              }
            })) : kk._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Fe && this._instance ? eY(Fe, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, ju),
      Hu = {
        conversations: class {
          constructor(kk) {
            this._instance = kk, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(kk) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = kk.ok, !kk.ok) return;
            const ek = kk.config.conversations;
            ZC(ek) || (bC(ek) ? this._isConversationsEnabled = ek : (this._isConversationsEnabled = ek.enabled, this._remoteConfig = ek), this.loadIfEnabled())
          }
          reset() {
            var kk;
            null === (kk = this._conversationsManager) || void 0 === kk || kk.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (BT(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const kk = null == iC ? void 0 : iC.__PosthogExtensions__;
            if (kk && !lC(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const ek = kk.initConversations;
                  if (ek) return this._completeInitialization(ek), void(this._isInitializing = !1);
                  const Ck = kk.loadExternalDependency;
                  if (!Ck) return void this._handleLoadError(se);
                  Ck(this._instance, "conversations", (ek => {
                    ek || !kk.initConversations ? this._handleLoadError("Could not load conversations script", ek) : this._completeInitialization(kk.initConversations), this._isInitializing = !1
                  }))
                } catch (kk) {
                  this._handleLoadError("Error initializing conversations", kk), this._isInitializing = !1
                }
              } else wu.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(kk) {
            if (this._remoteConfig) try {
              this._conversationsManager = kk(this._remoteConfig, this._instance), this._loadFailed = !1, wu.info("Conversations loaded successfully")
            } catch (kk) {
              this._handleLoadError("Error completing conversations initialization", kk)
            } else wu.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(kk, ek) {
            wu.error(kk, ek), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : wu.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !fC(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : BT(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : lC(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? ZC(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == iC ? void 0 : iC.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var kk, ek;
            return null !== (kk = null === (ek = this._conversationsManager) || void 0 === ek ? void 0 : ek.isVisible()) && void 0 !== kk && kk
          }
          sendMessage(kk, ek, Ck) {
            var Xk = this;
            return WC((function*() {
              return Xk._conversationsManager ? Xk._conversationsManager.sendMessage(kk, ek, Ck) : (wu.warn(iu), null)
            }))()
          }
          getMessages(kk, ek) {
            var Ck = this;
            return WC((function*() {
              return Ck._conversationsManager ? Ck._conversationsManager.getMessages(kk, ek) : (wu.warn(iu), null)
            }))()
          }
          markAsRead(kk) {
            var ek = this;
            return WC((function*() {
              return ek._conversationsManager ? ek._conversationsManager.markAsRead(kk) : (wu.warn(iu), null)
            }))()
          }
          getTickets(kk) {
            var ek = this;
            return WC((function*() {
              return ek._conversationsManager ? ek._conversationsManager.getTickets(kk) : (wu.warn(iu), null)
            }))()
          }
          requestRestoreLink(kk) {
            var ek = this;
            return WC((function*() {
              return ek._conversationsManager ? ek._conversationsManager.requestRestoreLink(kk) : (wu.warn(iu), null)
            }))()
          }
          restoreFromToken(kk) {
            var ek = this;
            return WC((function*() {
              return ek._conversationsManager ? ek._conversationsManager.restoreFromToken(kk) : (wu.warn(iu), null)
            }))()
          }
          restoreFromUrlToken() {
            var kk = this;
            return WC((function*() {
              return kk._conversationsManager ? kk._conversationsManager.restoreFromUrlToken() : (wu.warn(iu), null)
            }))()
          }
          getCurrentTicketId() {
            var kk, ek;
            return null !== (kk = null === (ek = this._conversationsManager) || void 0 === ek ? void 0 : ek.getCurrentTicketId()) && void 0 !== kk ? kk : null
          }
          getWidgetSessionId() {
            var kk, ek;
            return null !== (kk = null === (ek = this._conversationsManager) || void 0 === ek ? void 0 : ek.getWidgetSessionId()) && void 0 !== kk ? kk : null
          }
          _onIdentityChanged() {
            var kk;
            null === (kk = this._conversationsManager) || void 0 === kk || kk.setIdentity()
          }
          _onIdentityCleared() {
            var kk;
            null === (kk = this._conversationsManager) || void 0 === kk || kk.clearIdentity()
          }
        }
      },
      vu = {
        logs: class extends Ju {
          constructor(kk) {
            super({
              get() {
                var ek;
                return null == kk || null === (ek = kk.config) || void 0 === ek ? void 0 : ek.logs
              },
              captureHintKey: tk,
              get remoteConfigWillArrive() {
                var ek, Ck;
                return !(null === (ek = kk._shouldDisableFlags) || void 0 === ek ? void 0 : ek.call(kk)) || !!(null === (Ck = iC._POSTHOG_REMOTE_CONFIG) || void 0 === Ck || null === (Ck = Ck[kk.config.token]) || void 0 === Ck ? void 0 : Ck.config)
              }
            }, (() => function(kk) {
              var ek;
              const Ck = {};
              if (Ck.distinctId = kk.get_distinct_id(), kk.sessionManager) {
                const {
                  sessionId: ek,
                  windowId: Xk,
                  sessionStartTimestamp: Sk,
                  lastActivityTimestamp: Tk
                } = kk.sessionManager.checkAndGetSessionAndWindowId(!0);
                Ck.sessionId = ek, Ck.windowId = Xk, ZC(Sk) || (Ck.sessionStartTimestamp = Sk), ZC(Tk) || (Ck.lastActivityTimestamp = Tk)
              }
              if ((null == iC || null === (ek = iC.location) || void 0 === ek ? void 0 : ek.href) && (Ck.currentUrl = kk.config.disable_capture_url_hashes ? YS(iC.location.href) : iC.location.href), kk.featureFlags) {
                const ek = kk.featureFlags.getFlags();
                ek && ek.length > 0 && (Ck.activeFeatureFlags = ek)
              }
              return Ck
            }(kk))), this._instance = kk, this.name = lY, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const kk = ET("[logs]"),
              ek = null == iC ? void 0 : iC.__PosthogExtensions__;
            if (!ek) return void kk.error("PostHog Extensions not found.");
            const Ck = ek.loadExternalDependency;
            if (Ck) return kk => {
              Ck(this._instance, "logs", (Ck => {
                const Xk = ek.logs;
                kk(Ck, (null == Xk ? void 0 : Xk.initializeLogs) ? {
                  initialize: kk => Xk.initializeLogs(kk),
                  replay(kk, ek) {
                    var Ck;
                    return null === (Ck = Xk.replayConsoleBuffer) || void 0 === Ck ? void 0 : Ck.call(Xk, kk, ek)
                  }
                } : void 0)
              }))
            };
            kk.error(se)
          }
        }
      },
      mu = {
        metrics: class {
          constructor(kk) {
            this._instance = kk, this._logger = ET("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var kk;
            if (this._disposed) return;
            const ek = !!(null === (kk = this._instance.config.metrics) || void 0 === kk ? void 0 : kk.network);
            ek && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (kk => {
              let ek = !0;
              const Ck = () => ek ? (kk => {
                  var ek;
                  const Ck = null === (ek = kk.config.metrics) || void 0 === ek ? void 0 : ek.network;
                  return !0 === Ck ? {} : Ck || void 0
                })(kk) : void 0,
                Xk = lu(kk, Ck),
                Sk = pu(kk, Ck);
              return () => {
                ek = !1, Xk(), Sk()
              }
            })(this._instance) : !ek && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var kk;
            const ek = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.config) || void 0 === kk ? void 0 : kk.metrics;
            var Ck;
            return this._core && this._resolvedFrom === ek || (null === (Ck = this._core) || void 0 === Ck || Ck.reset(), this._resolvedFrom = ek, this._core = new zT(this._createHost(), function(kk) {
              var ek, Ck, Xk, Sk, Tk;
              const wk = null == kk ? void 0 : kk.resourceAttributes;
              return {
                serviceName: null !== (ek = null == wk ? void 0 : wk["service.name"]) && void 0 !== ek ? ek : null == kk ? void 0 : kk.serviceName,
                serviceVersion: null !== (Ck = null == wk ? void 0 : wk["service.version"]) && void 0 !== Ck ? Ck : null == kk ? void 0 : kk.serviceVersion,
                environment: null !== (Xk = null == wk ? void 0 : wk["deployment.environment"]) && void 0 !== Xk ? Xk : null == kk ? void 0 : kk.environment,
                resourceAttributes: wk,
                beforeSend: null == kk ? void 0 : kk.beforeSend,
                flushIntervalMs: null !== (Sk = null == kk ? void 0 : kk.flushIntervalMs) && void 0 !== Sk ? Sk : 1e4,
                maxSeriesPerFlush: null !== (Tk = null == kk ? void 0 : kk.maxSeriesPerFlush) && void 0 !== Tk ? Tk : 1e3
              }
            }(ek), this._logger)), this._core
          }
          count(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Ck = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(kk, ek, Ck)
          }
          gauge(kk, ek, Ck) {
            this._getCore().gauge(kk, ek, Ck)
          }
          histogram(kk, ek, Ck) {
            this._getCore().histogram(kk, ek, Ck)
          }
          flush(kk) {
            if (!this._core) return Promise.resolve();
            if (kk) {
              const ek = this._core.drainWindow();
              return ek && this._sendMetricsBatch(ek, kk), Promise.resolve()
            }
            return this._core.flush().catch((kk => this._logger.error("PostHog metrics flush failed:", kk)))
          }
          reset() {
            var kk;
            null === (kk = this._core) || void 0 === kk || kk.reset()
          }
          dispose() {
            var kk, ek;
            this._disposed = !0, null === (kk = this._stopNetworkMetrics) || void 0 === kk || kk.call(this), this._stopNetworkMetrics = void 0, null === (ek = this._core) || void 0 === ek || ek.reset()
          }
          _createHost() {
            const kk = this._instance,
              ek = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !kk.is_capturing()
              },
              _sendMetricsBatch: kk => ek._sendMetricsBatch(kk),
              getLibraryId: () => Tk.LIB_NAME,
              getLibraryVersion: () => Tk.LIB_VERSION
            }
          }
          _sendMetricsBatch(kk, ek) {
            return new Promise((Ck => {
              let Xk = !1;
              const Sk = kk => {
                  Xk || (Xk = !0, clearTimeout(Tk), Ck(kk))
                },
                Tk = setTimeout((() => Sk({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(cS(cS({
                method: "POST",
                url: this._metricsUrl(),
                data: kk,
                compression: "best-available",
                batchKey: "metrics"
              }, ek && {
                transport: ek
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(kk) {
                  const ek = kk.statusCode;
                  if (ek >= 200 && 300 > ek) Sk({
                    kind: "ok"
                  });
                  else if (413 === ek) Sk({
                    kind: "too-large"
                  });
                  else if (0 !== ek && 408 !== ek && 429 !== ek && 500 > ek) Sk({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${ek}`)
                  });
                  else {
                    var Ck;
                    Sk({
                      kind: "retry-later",
                      error: null !== (Ck = kk.error) && void 0 !== Ck ? Ck : new Error(`metrics request failed with status ${ek}`)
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
      Ou = {
        webMCP: class {
          constructor(kk) {
            this._instance = kk, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const kk = null == kC ? void 0 : kC.modelContext;
            if (!kk || !yC(kk.registerTool)) return;
            const ek = nu.get(kk);
            if (ek) return ek.instances.add(this._instance), void(this._isPatched = !0);
            const Ck = {
                instances: new Set([this._instance])
              },
              Xk = kk.registerTool,
              Sk = this;
            wd(kk, "registerTool", (kk => {
              const ek = kk;
              return function(kk) {
                let Xk = kk;
                for (var Tk = arguments.length, wk = new Array(Tk > 1 ? Tk - 1 : 0), ik = 1; ik < Tk; ik++) wk[ik - 1] = arguments[ik];
                try {
                  Xk = Sk._wrapTool(kk, Ck)
                } catch (Ck) {
                  return ek.call(this, kk, ...wk)
                }
                return ek.call(this, Xk, ...wk)
              }
            })), kk.registerTool !== Xk && (nu.set(kk, Ck), this._isPatched = !0)
          }
          _wrapTool(kk, ek) {
            if (!kk || !yC(kk.execute)) return kk;
            const Ck = kk.execute,
              Xk = this,
              {
                tool: Sk,
                injected: Tk
              } = function(kk, ek) {
                const Ck = {
                    intent: !1,
                    model: !1
                  },
                  Xk = kk.inputSchema;
                if (! function(kk) {
                    return !!lC(kk) || UC(kk) && Object.keys(kk).every((kk => fu.has(kk) || kk.startsWith("x-"))) && !0 !== kk.additionalProperties && !UC(kk.additionalProperties) && (!kk.type || "object" === kk.type) && (!kk.properties || UC(kk.properties)) && (!kk.required || AC(kk.required))
                  }(Xk)) return {
                  tool: bu(kk),
                  injected: Ck
                };
                const Sk = (null == Xk ? void 0 : Xk.properties) || {},
                  Tk = kk => qu(Sk, kk) || AC(null == Xk ? void 0 : Xk.required) && Xk.required.includes(kk);
                if (Ck.intent = ek.intent && !Tk("context"), Ck.model = ek.model && !Tk("llm_model"), !Ck.intent && !Ck.model) return {
                  tool: bu(kk),
                  injected: Ck
                };
                const wk = cS({}, Sk),
                  ik = AC(null == Xk ? void 0 : Xk.required) ? [...Xk.required] : [];
                return Ck.intent && (wk.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, ik.includes("context") || ik.push("context")), Ck.model && (wk.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, ik.includes("llm_model") || ik.push("llm_model")), {
                  tool: bu(kk, cS(cS({}, Xk), {}, {
                    type: (null == Xk ? void 0 : Xk.type) || "object",
                    properties: wk,
                    required: ik
                  })),
                  injected: Ck
                }
              }(kk, function(kk) {
                const ek = {
                  intent: !1,
                  model: !1
                };
                for (const Ck of kk.instances) {
                  const kk = au(Ck.config.capture_webmcp);
                  ek.intent || (ek.intent = !0 === (null == kk ? void 0 : kk.intent)), ek.model || (ek.model = !0 === (null == kk ? void 0 : kk.model))
                }
                return ek
              }(ek));
            return Object.defineProperty(Sk, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var wk = arguments.length, ik = new Array(wk), Gk = 0; Gk < wk; Gk++) ik[Gk] = arguments[Gk];
                const Vk = new Date,
                  Yk = function(kk, ek) {
                    if (!UC(kk)) return {};
                    try {
                      const Ck = ek.intent ? ru(kk.context, 2048, !0) : void 0,
                        Xk = ek.model ? ru(kk.llm_model, 256) : void 0;
                      return cS(cS({}, Ck && "{}" !== Ck ? {
                        intent: Ck
                      } : {}), Xk && "unknown" !== Xk.toLowerCase() ? {
                        model: Xk
                      } : {})
                    } catch (kk) {
                      return {}
                    }
                  }(ik[0], Tk),
                  dk = function(kk, ek) {
                    const Ck = kk[0];
                    if (!UC(Ck)) return kk;
                    try {
                      const Xk = ek.intent && qu(Ck, "context"),
                        Sk = ek.model && qu(Ck, "llm_model");
                      if (!Xk && !Sk) return kk;
                      const Tk = cS({}, Ck);
                      return Xk && delete Tk.context, Sk && delete Tk.llm_model, [Tk, ...kk.slice(1)]
                    } catch (ek) {
                      return kk
                    }
                  }(ik, Tk);
                let uk;
                try {
                  uk = Ck.apply(this === Sk ? kk : this, dk)
                } catch (kk) {
                  throw Xk._captureToolCall(ek, Sk, Vk, !0, Yk), kk
                }
                return (Kk = uk) && "function" == typeof Kk.then ? Promise.resolve(uk).then((kk => (Xk._captureToolCall(ek, Sk, Vk, Mu(kk), Yk), kk)), (kk => {
                  throw Xk._captureToolCall(ek, Sk, Vk, !0, Yk), kk
                })) : (Xk._captureToolCall(ek, Sk, Vk, Mu(uk), Yk), uk);
                var Kk
              }
            }), Sk
          }
          _captureToolCall(kk, ek, Ck, Xk, Sk) {
            const Tk = Date.now() - Ck.getTime();
            for (const wk of kk.instances) {
              const ik = au(wk.config.capture_webmcp);
              if (ik) try {
                wk.capture("$mcp_tool_call", cS(cS({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: ek.name,
                  $mcp_resource_name: ek.name,
                  $mcp_tool_description: ek.description,
                  $mcp_server_name: null == eC ? void 0 : eC.hostname,
                  $mcp_duration_ms: Tk,
                  $mcp_is_error: Xk
                }, ik.intent && Sk.intent ? {
                  $mcp_intent: Sk.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), ik.model && Sk.model ? {
                  $mcp_llm_model: Sk.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Ck
                })
              } catch (kk) {
                continue
              }
            }
          }
        }
      };
    gY.__defaultExtensionClasses = cS({}, cS(cS(cS(cS(cS(cS(cS(cS(cS(cS(cS(cS(cS(cS({}, ju), Lu), zu), hu), Du), Eu), Iu), su), tu), Wu), Hu), vu), mu), Ou));
    const gu = function() {
      Tk.SDK_DIST_CHANNEL = "npm";
      const kk = ZY[tY] = new gY;
      return function() {
        function kk() {
          kk.done || (kk.done = !0, IV = !1, IT(ZY, (function(kk) {
            kk._dom_loaded()
          })))
        }(null == kC ? void 0 : kC.addEventListener) ? "complete" === kC.readyState ? kk() : NT(kC, "DOMContentLoaded", kk, {
          capture: !1
        }): Ne && DT.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), kk
    }()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);