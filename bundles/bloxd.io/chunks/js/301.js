export const id = 301;
export const ids = [301];
export const modules = {
  41142: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Gc,
      h: () => OP
    });
    const Kx = "0.9.4",
      rx = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Kx
      };
    var vx = rx;
    const Bx = "$early_access_features",
      ox = "$active_feature_flags",
      fx = "$feature_flag_details",
      cx = "$feature_flag_errors",
      Tx = "$feature_flag_evaluated_at",
      px = "$feature_flag_request_id",
      hx = "$minimal_flag_called_events",
      Px = "$enabled_feature_flags",
      Zx = "$stored_group_properties",
      jx = "$stored_person_properties",
      Yx = "$flag_call_reported",
      Sx = "$flag_call_reported_session_id",
      dx = "$feature_flag_payloads",
      Gx = "$override_feature_flags",
      ux = "$override_feature_flag_payloads",
      ax = "visibilitychange",
      Rx = "$people_distinct_id",
      tx = "distinct_id",
      Ax = "$device_id",
      bx = "$device_model",
      Qx = "__alias",
      nx = "__cmpns",
      wx = "$fbc",
      Dx = "$fbc_persistence",
      Fx = "$fbp",
      Xx = "$fbp_persistence",
      qx = "__timers",
      gx = "$autocapture_disabled_server_side",
      Vx = "$heatmaps_enabled_server_side",
      Ix = "$exception_capture_enabled_server_side",
      lx = "$error_tracking_suppression_rules",
      yx = "$error_tracking_capture_extension_exceptions",
      Ux = "$web_vitals_enabled_server_side",
      kx = "$dead_clicks_enabled_server_side",
      Mx = "$product_tours_enabled_server_side",
      Jx = "$logs_capture_enabled_server_side",
      ex = "$web_vitals_allowed_metrics",
      mx = "$session_recording_remote_config",
      Lx = "$session_recording_enabled_server_side",
      Ox = "$replay_sample_rate",
      Wx = "$replay_override_sampling",
      ix = "$replay_override_linked_flag",
      zx = "$replay_override_url_trigger",
      Nx = "$replay_override_event_trigger",
      Cx = "$sesid",
      sx = "$session_is_sampled",
      xE = "$session_past_minimum_duration",
      EE = "$session_recording_url_trigger_activated_session",
      HE = "$session_recording_event_trigger_activated_session",
      KE = "$debug_first_full_snapshot_timestamp",
      rE = "$sess_rec_flush_size",
      vE = "$groups",
      BE = "$surveys",
      oE = "$surveys_loaded_at",
      fE = "$surveys_activated",
      cE = "$surveys_activated_session",
      TE = "$surveys_activated_timestamps",
      pE = "ph_product_tours",
      hE = "$product_tours_activated",
      PE = "$product_tours_activated_session",
      ZE = "$conversations_widget_session_id",
      jE = "$conversations_ticket_id",
      YE = "$conversations_widget_state",
      SE = "$conversations_user_traits",
      dE = "$user_state",
      GE = "$client_session_props",
      uE = "$capture_rate_limit",
      aE = "$initial_campaign_params",
      RE = "$initial_referrer_info",
      tE = "$initial_person_info",
      AE = "$epp",
      bE = "$posthog_cookieless",
      QE = "$cookieless_mode",
      nE = "$sdk_debug_extensions_init_method",
      wE = "$sdk_debug_extensions_init_time_ms",
      DE = "$sdk_debug_recording_script_not_loaded",
      FE = "$sdk_debug_replay_stale_config",
      XE = "$sdk_debug_replay_event_trigger_status",
      qE = "$sdk_debug_replay_linked_flag_trigger_status",
      gE = "$sdk_debug_replay_matched_recording_trigger_groups",
      VE = "$sdk_debug_replay_pending_trigger_conditions",
      IE = "$sdk_debug_replay_remote_trigger_matching_config",
      lE = "$sdk_debug_replay_trigger_groups_count",
      yE = "$sdk_debug_replay_url_trigger_status",
      UE = "$session_recording_start_reason",
      kE = "PostHog loadExternalDependency extension not found.",
      ME = "anonymous",
      JE = "identified",
      eE = "identified_only",
      mE = "beforeunload",
      LE = "$pageview",
      OE = "$pageleave",
      WE = "$identify",
      iE = "$groupidentify",
      zE = "u" > typeof window ? window : void 0,
      NE = "u" > typeof globalThis ? globalThis : zE,
      CE = null == NE ? void 0 : NE.navigator,
      sE = null == NE ? void 0 : NE.document,
      xH = null == NE ? void 0 : NE.location,
      EH = null == NE ? void 0 : NE.fetch,
      HH = (null == NE ? void 0 : NE.XMLHttpRequest) && "withCredentials" in new NE.XMLHttpRequest ? NE.XMLHttpRequest : void 0,
      KH = null == NE ? void 0 : NE.AbortController,
      rH = null == NE ? void 0 : NE.CompressionStream,
      vH = null == CE ? void 0 : CE.userAgent,
      BH = "undefined" != typeof globalThis ? globalThis : zE;
    BH && "undefined" == typeof self && (BH.self = BH), BH && "undefined" == typeof File && (BH.File = function() {});
    const oH = null != zE ? zE : {};
    var fH = function(xx) {
        return xx.AnonymousId = "anonymous_id", xx.DistinctId = "distinct_id", xx.Props = "props", xx.EnablePersonProcessing = "enable_person_processing", xx.PersonMode = "person_mode", xx.FeatureFlagDetails = "feature_flag_details", xx.FeatureFlags = "feature_flags", xx.FeatureFlagPayloads = "feature_flag_payloads", xx.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", xx.BootstrapFeatureFlags = "bootstrap_feature_flags", xx.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", xx.OverrideFeatureFlags = "override_feature_flags", xx.Queue = "queue", xx.AiQueue = "ai_queue", xx.AiCaptureQueue = "ai_capture_queue", xx.LogsQueue = "logs_queue", xx.OptedOut = "opted_out", xx.SessionId = "session_id", xx.SessionStartTimestamp = "session_start_timestamp", xx.SessionLastTimestamp = "session_timestamp", xx.PersonProperties = "person_properties", xx.GroupProperties = "group_properties", xx.InstalledAppBuild = "installed_app_build", xx.InstalledAppVersion = "installed_app_version", xx.SessionReplay = "session_replay", xx.PushRegistered = "push_registered", xx.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", xx.SurveyLastSeenDate = "survey_last_seen_date", xx.SurveysInProgress = "surveys_in_progress", xx.SurveysSeen = "surveys_seen", xx.Surveys = "surveys", xx.RemoteConfig = "remote_config", xx.FlagsEndpointWasHit = "flags_endpoint_was_hit", xx.DeviceId = "device_id", xx
      }({}),
      cH = function(xx) {
        return xx.GZipJS = "gzip-js", xx.Base64 = "base64", xx
      }({});
    const TH = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      pH = ["token"];

    function hH(xx, Ex) {
      return -1 !== xx.indexOf(Ex)
    }
    const PH = function(xx) {
        return xx.trim()
      },
      ZH = function(xx) {
        return xx.replace(/^\$/, "")
      };

    function jH(xx) {
      var Ex;
      const Hx = [];
      return null !== (Ex = JSON.stringify(xx, (function(xx, Ex) {
        if ("bigint" == typeof Ex) return Ex.toString();
        if ("function" != typeof Ex && "symbol" != typeof Ex) {
          if (Ex instanceof Error) return {
            name: Ex.name,
            message: Ex.message,
            stack: Ex.stack
          };
          if (Ex && "object" == typeof Ex) {
            for (; Hx.length > 0 && Hx[Hx.length - 1] !== this;) Hx.pop();
            if (Hx.includes(Ex)) return "[Circular]";
            Hx.push(Ex)
          }
          return Ex
        }
      }))) && void 0 !== Ex ? Ex : "null"
    }
    const YH = Object.prototype,
      SH = YH.hasOwnProperty,
      dH = YH.toString,
      GH = Array.isArray || function(xx) {
        return "[object Array]" === dH.call(xx)
      },
      uH = xx => "function" == typeof xx,
      aH = xx => xx === Object(xx) && !GH(xx),
      RH = xx => {
        if (aH(xx)) {
          for (const Ex in xx)
            if (SH.call(xx, Ex)) return !1;
          return !0
        }
        return !1
      },
      tH = xx => void 0 === xx,
      AH = xx => "[object String]" == dH.call(xx),
      bH = xx => AH(xx) && 0 === xx.trim().length,
      QH = xx => null === xx,
      nH = xx => tH(xx) || QH(xx),
      wH = xx => "[object Number]" == dH.call(xx) && xx == xx,
      DH = xx => wH(xx) && xx > 0,
      FH = xx => "[object Boolean]" === dH.call(xx),
      XH = xx => hH(TH, xx),
      qH = xx => hH(pH, xx);

    function gH(xx) {
      return null === xx || "object" != typeof xx
    }

    function VH(xx, Ex) {
      return {}.toString.call(xx) === `[object ${Ex}]`
    }

    function IH(xx) {
      switch ({}.toString.call(xx)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return yH(xx, Error)
      }
    }

    function lH(xx) {
      return "u" > typeof Event && yH(xx, Event)
    }

    function yH(xx, Ex) {
      try {
        return xx instanceof Ex
      } catch (xx) {
        return !1
      }
    }
    const UH = [!0, "true", 1, "1", "yes"],
      kH = xx => hH(UH, xx),
      MH = [!1, "false", 0, "0", "no"];

    function JH(xx, Ex, Hx, Kx, rx, vx, Bx) {
      try {
        var ox = xx[vx](Bx),
          fx = ox.value
      } catch (xx) {
        return void Hx(xx)
      }
      ox.done ? Ex(fx) : Promise.resolve(fx).then(Kx, rx)
    }

    function eH(xx) {
      return function() {
        var Ex = this,
          Hx = arguments;
        return new Promise((function(Kx, rx) {
          var vx = xx.apply(Ex, Hx);

          function Bx(xx) {
            JH(vx, Kx, rx, Bx, ox, "next", xx)
          }

          function ox(xx) {
            JH(vx, Kx, rx, Bx, ox, "throw", xx)
          }
          Bx(void 0)
        }))
      }
    }
    const mH = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      LH = new Map,
      OH = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!xx) return !1;
        const Hx = function(xx, Ex) {
            let Hx = "";
            for (let Kx = 0; Ex.length > Kx; Kx++) {
              const xx = Ex[Kx];
              Hx += xx.length + ":" + xx
            }
            return xx.length + ":" + xx + "|" + Ex.length + ":" + Hx
          }(xx, Ex),
          Kx = LH.get(Hx);
        if (void 0 !== Kx) return Kx;
        const rx = xx.toLowerCase(),
          vx = mH.concat(Ex).some((xx => -1 !== rx.indexOf(xx.toLowerCase())));
        return 256 > LH.size || LH.clear(), LH.set(Hx, vx), vx
      };

    function WH(xx, Ex, Hx, Kx, rx) {
      return Ex > Hx && (Kx.warn("min cannot be greater than max."), Ex = Hx), wH(xx) ? xx > Hx ? (Kx.warn(" cannot be  greater than max: " + Hx + ". Using max value instead."), Hx) : Ex > xx ? (Kx.warn(" cannot be less than min: " + Ex + ". Using min value instead."), Ex) : xx : (Kx.warn(" must be a number. using max or fallback. max: " + Hx + ", fallback: " + rx), WH(null != rx ? rx : Hx, Ex, Hx, Kx))
    }
    var iH = class {
      constructor(xx) {
        this._buckets = {}, this._onBucketRateLimited = xx._onBucketRateLimited, this._bucketSize = WH(xx.bucketSize, 0, 100, xx._logger), this._refillRate = WH(xx.refillRate, 0, this._bucketSize, xx._logger), this._refillInterval = WH(xx.refillInterval, 0, 864e5, xx._logger)
      }
      _applyRefill(xx, Ex) {
        const Hx = Math.floor((Ex - xx.lastAccess) / this._refillInterval);
        Hx > 0 && (xx.tokens = Math.min(xx.tokens + Hx * this._refillRate, this._bucketSize), xx.lastAccess = xx.lastAccess + Hx * this._refillInterval)
      }
      consumeRateLimit(xx) {
        var Ex;
        const Hx = Date.now(),
          Kx = String(xx);
        let rx = this._buckets[Kx];
        return rx ? this._applyRefill(rx, Hx) : (rx = {
          tokens: this._bucketSize,
          lastAccess: Hx
        }, this._buckets[Kx] = rx), 0 === rx.tokens || (rx.tokens--, 0 === rx.tokens && (null === (Ex = this._onBucketRateLimited) || void 0 === Ex || Ex.call(this, xx)), 0 === rx.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const zH = "Mobile",
      NH = "Android",
      CH = "Tablet",
      sH = "Android Tablet",
      xK = "iPad",
      EK = "Apple Watch",
      HK = "Safari",
      KK = "BlackBerry",
      rK = "Samsung Internet",
      vK = "Chrome",
      BK = "Chrome iOS",
      oK = "Internet Explorer",
      fK = "Internet Explorer Mobile",
      cK = "Opera",
      TK = "Microsoft Edge",
      pK = "Firefox",
      hK = "Firefox iOS",
      PK = "Nintendo",
      ZK = "PlayStation",
      jK = "Xbox",
      YK = "Android Mobile",
      SK = "Mobile Safari",
      dK = "Windows",
      GK = "Windows Phone",
      uK = "Nokia",
      aK = "Ouya",
      RK = "Generic " + zH.toLowerCase(),
      tK = "Generic " + CH.toLowerCase(),
      AK = "Konqueror",
      bK = "Oculus Browser",
      QK = "Vivaldi",
      nK = "Yandex",
      wK = "Whale",
      DK = "DuckDuckGo",
      FK = "Pale Moon",
      XK = "Waterfox",
      qK = "Brave",
      gK = "Claude",
      VK = "Codex",
      IK = "ChatGPT",
      lK = "Google Search App",
      yK = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      UK = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      kK = new RegExp(jK, "i"),
      MK = new RegExp("PlayStation \\w+", "i"),
      JK = new RegExp("Nintendo \\w+", "i"),
      eK = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      mK = {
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
      LK = function(xx, Ex, Hx, Kx) {
        Ex = Ex || "";
        const rx = function(xx) {
          return (null == xx ? void 0 : xx.brave) ? qK : null
        }(Hx);
        return rx || ((null == Kx ? void 0 : Kx.detectGoogleSearchApp) && hH(xx, "GSA/") ? lK : hH(xx, " OPR/") && hH(xx, "Mini") ? "Opera Mini" : hH(xx, " OPR/") ? cK : eK.test(xx) ? KK : hH(xx, "IEMobile") || hH(xx, "WPDesktop") ? fK : hH(xx, "OculusBrowser") ? bK : hH(xx, "SamsungBrowser") ? rK : hH(xx, "Edge") || hH(xx, "Edg/") ? TK : hH(xx, "Vivaldi/") ? QK : hH(xx, "YaBrowser/") ? nK : hH(xx, "Whale/") ? wK : hH(xx, "DuckDuckGo/") || hH(xx, "Ddg/") ? DK : hH(xx, "Claude/") ? gK : hH(xx, "Codex/") ? VK : hH(xx, "ChatGPT/") ? IK : hH(xx, "FBIOS") ? "Facebook Mobile" : hH(xx, "UCWEB") || hH(xx, "UCBrowser") ? "UC Browser" : hH(xx, "CriOS") ? BK : hH(xx, "CrMo") || hH(xx, vK) ? vK : hH(xx, NH) && hH(xx, HK) ? YK : hH(xx, "FxiOS") ? hK : hH(xx.toLowerCase(), AK.toLowerCase()) ? AK : hH(xx, "Brave/") ? qK : ((xx, Ex) => Ex && hH(Ex, "Apple") || function(xx) {
          return hH(xx, HK) && !hH(xx, vK) && !hH(xx, NH)
        }(xx))(xx, Ex) ? hH(xx, zH) ? SK : HK : hH(xx, "PaleMoon/") ? FK : hH(xx, "Waterfox/") ? XK : hH(xx, pK) ? pK : hH(xx, "MSIE") || hH(xx, "Trident/") ? oK : hH(xx, "Gecko") ? pK : "")
      },
      OK = {
        [fK]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [TK]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [vK]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [BK]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [HK]: [yK],
        [SK]: [yK],
        [cK]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [pK]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [hK]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [AK]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [KK]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), yK],
        [YK]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [rK]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [bK]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [QK]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [nK]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [wK]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [qK]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [gK]: [UK],
        [VK]: [UK],
        [IK]: [UK],
        [DK]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [FK]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [XK]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [lK]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [oK]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      WK = function(xx, Ex, Hx, Kx) {
        const rx = LK(xx, Ex, Hx, Kx),
          vx = OK[rx];
        if (tH(vx)) return null;
        for (let Bx = 0; vx.length > Bx; Bx++) {
          const Ex = xx.match(vx[Bx]);
          if (Ex) return parseFloat(Ex[Ex.length - 2])
        }
        return null
      },
      iK = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), xx => [jK, xx && xx[1] || ""]],
        [new RegExp(PK, "i"), [PK, ""]],
        [new RegExp(ZK, "i"), [ZK, ""]],
        [eK, [KK, ""]],
        [new RegExp(dK, "i"), (xx, Ex) => {
          if (/Phone/.test(Ex) || /WPDesktop/.test(Ex)) return [GK, ""];
          if (new RegExp(zH).test(Ex) && !/IEMobile\b/.test(Ex)) return ["Windows Mobile", ""];
          const Hx = /Windows NT ([0-9.]+)/i.exec(Ex);
          if (Hx && Hx[1]) {
            let xx = mK[Hx[1]] || "";
            return /arm/i.test(Ex) && (xx = "RT"), [dK, xx]
          }
          return [dK, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, xx => xx && xx[3] ? ["iOS", [xx[3], xx[4], xx[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, xx => {
          let Ex = "";
          return xx && xx.length >= 3 && (Ex = tH(xx[2]) ? xx[3] : xx[2]), ["watchOS", Ex]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), xx => xx && xx[2] ? [NH, [xx[2], xx[3], xx[4] || "0"].join(".")] : [NH, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, xx => {
          const Ex = ["Mac OS X", ""];
          return xx && xx[1] && (Ex[1] = [xx[1], xx[2], xx[3] || "0"].join(".")), Ex
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      zK = function(xx) {
        for (let Ex = 0; iK.length > Ex; Ex++) {
          const [Hx, Kx] = iK[Ex], rx = Hx.exec(xx), vx = rx && (uH(Kx) ? Kx(rx, xx) : Kx);
          if (vx) return vx
        }
        return ["", ""]
      },
      NK = function(xx) {
        return JK.test(xx) ? PK : MK.test(xx) ? ZK : kK.test(xx) ? jK : new RegExp(aK, "i").test(xx) ? aK : new RegExp("(Windows Phone|WPDesktop)", "i").test(xx) ? GK : /iPad/.test(xx) ? xK : /iPod/.test(xx) ? "iPod Touch" : /iPhone/.test(xx) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(xx) ? EK : eK.test(xx) ? KK : /(kobo)\s(ereader|touch)/i.test(xx) ? "Kobo" : new RegExp(uK, "i").test(xx) ? uK : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(xx) || /(kf[a-z]+)( bui|\)).+silk\//i.test(xx) ? "Kindle Fire" : /(Android|ZTE)/i.test(xx) ? new RegExp(zH).test(xx) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(xx) || /pixel[\daxl ]{1,6}/i.test(xx) && !/pixel c/i.test(xx) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(xx) || /lmy47v/i.test(xx) && !/QTAQZ3/i.test(xx) ? NH : sH : new RegExp("(pda|Mobile)", "i").test(xx) ? RK : new RegExp(CH, "i").test(xx) && !new RegExp("Tablet pc", "i").test(xx) ? tK : ""
      },
      CK = function(xx, Ex) {
        var Hx;
        const Kx = NK(xx);
        return Kx === xK || Kx === sH || "Kobo" === Kx || "Kindle Fire" === Kx || Kx === tK ? CH : Kx === PK || Kx === jK || Kx === ZK || Kx === aK ? "Console" : Kx === EK ? "Wearable" : Kx ? zH : "Android" === (null == Ex ? void 0 : Ex.userAgentDataPlatform) && (null !== (Hx = null == Ex ? void 0 : Ex.maxTouchPoints) && void 0 !== Hx ? Hx : 0) > 0 ? 600 > Math.min(null !== (rx = null == Ex ? void 0 : Ex.screenWidth) && void 0 !== rx ? rx : 0, null !== (vx = null == Ex ? void 0 : Ex.screenHeight) && void 0 !== vx ? vx : 0) / (null !== (Bx = null == Ex ? void 0 : Ex.devicePixelRatio) && void 0 !== Bx ? Bx : 1) ? zH : CH : "Desktop";
        var rx, vx, Bx
      },
      sK = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      xr = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", sK],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", sK],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", sK],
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
      Er = "[Truncated]",
      Hr = "[Unserializable]";

    function Kr(xx) {
      let Ex = "";
      for (let Hx = 0; xx.length > Hx; Hx++) {
        const Kx = xx.charCodeAt(Hx);
        if (55296 > Kx || Kx > 56319) Ex += 56320 > Kx || Kx > 57343 ? xx[Hx] : "\ufffd";
        else {
          const Kx = xx.charCodeAt(Hx + 1);
          56320 > Kx || Kx > 57343 ? Ex += "\ufffd" : (Ex += xx[Hx] + xx[Hx + 1], Hx++)
        }
      }
      return Ex
    }

    function rr(xx, Ex) {
      if (!Ex) return xx;
      let Hx = [];
      try {
        Hx = Object.keys(Ex)
      } catch (xx) {
        Hx = []
      }
      for (const Kx of Hx) {
        let Hx;
        try {
          Hx = Ex[Kx]
        } catch (xx) {
          Hx = Hr
        }
        Object.defineProperty(xx, Kx, {
          value: Hx,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return xx
    }
    Date, Date;
    const vr = 3e5;
    var Br = class {
      record(xx) {
        if ("too-large" === xx.kind) return;
        if ("retry-later" !== xx.kind) return void this.reset();
        if (!xx.retryAfterMs) return;
        const Ex = this.isOpen(),
          Hx = Date.now(),
          Kx = Math.min(xx.retryAfterMs, vr);
        if (!Ex) return this._installedAt = Hx, void(this._until = Hx + Kx);
        this._until = Math.max(this._until, Math.min(Hx + Kx, this._installedAt + vr))
      }
      remainingMs() {
        const xx = Date.now();
        if (this._installedAt - 5e3 > xx) return this.reset(), 0;
        const Ex = Math.min(vr, Math.max(0, this._until - xx));
        return 0 === Ex && this.reset(), Ex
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
    const or = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function fr(xx, Ex) {
      return "string" == typeof(Hx = xx) && or.test(Hx) ? xx : Ex();
      var Hx
    }

    function cr(xx, Ex) {
      const Hx = new Error(Ex);
      try {
        Object.defineProperty(Hx, "name", {
          value: xx,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (xx) {}
      return Hx
    }

    function Tr(xx) {
      return xx ? xx.split("#")[0] : xx
    }

    function pr(xx) {
      try {
        return xx()
      } catch (xx) {
        return
      }
    }

    function hr(xx, Ex) {
      const Hx = setTimeout(xx, Ex);
      return null != Hx && Hx.unref && (null == Hx || Hx.unref()), Hx
    }

    function Pr(xx, Ex, Hx) {
      return Zr.apply(this, arguments)
    }

    function Zr() {
      return (Zr = eH((function*(xx, Ex, Hx) {
        let Kx;
        try {
          return yield Promise.race([xx, new Promise(((xx, rx) => {
            Kx = hr((() => {
              try {
                null == Hx || Hx(), xx()
              } catch (xx) {
                rx(xx)
              }
            }), Ex)
          }))])
        } finally {
          clearTimeout(Kx)
        }
      }))).apply(this, arguments)
    }

    function jr(xx) {
      return jr = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, jr(xx)
    }

    function Yr(xx, Ex, Hx) {
      return (Ex = function(xx) {
        var Ex = function(xx) {
          if ("object" != jr(xx) || !xx) return xx;
          var Ex = xx[Symbol.toPrimitive];
          if (void 0 !== Ex) {
            var Hx = Ex.call(xx, "string");
            if ("object" != jr(Hx)) return Hx;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(xx)
        }(xx);
        return "symbol" == jr(Ex) ? Ex : Ex + ""
      }(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function Sr(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function dr(xx) {
      for (var Ex = 1; arguments.length > Ex; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? Sr(Object(Hx), !0).forEach((function(Ex) {
          Yr(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : Sr(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }
    let Gr, ur, ar, Rr;

    function tr(xx) {
      var Ex;
      const Hx = globalThis._posthogChunkIds,
        Kx = globalThis._debugIds;
      if (!Hx && !Kx) return;
      const rx = Hx ? Object.keys(Hx) : [],
        vx = Kx ? Object.keys(Kx) : [];
      if (Rr && Ar(Hx, rx, ur) && Ar(Kx, vx, ar)) return Rr;
      ur = Hx ? dr({}, Hx) : void 0, ar = Kx ? dr({}, Kx) : void 0, Rr = {}, null !== (Ex = Gr) && void 0 !== Ex || (Gr = {});
      const Bx = (Ex, Hx) => {
        for (const rx of Ex) {
          const Ex = Hx[rx];
          if (!Ex) continue;
          const vx = null == Gr ? void 0 : Gr[rx];
          if (vx) {
            Rr[vx] = Ex;
            continue
          }
          const Bx = xx(rx);
          for (let xx = Bx.length - 1; xx >= 0; xx--) {
            var Kx;
            const Hx = null === (Kx = Bx[xx]) || void 0 === Kx ? void 0 : Kx.filename;
            if (Hx) {
              Rr[Hx] = Ex, Gr[rx] = Hx;
              break
            }
          }
        }
      };
      return Kx && Bx(vx, Kx), Hx && Bx(rx, Hx), Rr
    }

    function Ar(xx, Ex, Hx) {
      return xx && Hx ? Ex.length === Object.keys(Hx).length && Ex.every((Ex => xx[Ex] === Hx[Ex])) : xx === Hx
    }
    var br = class {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = xx, this.stackParser = Ex, this.modifiers = Hx
      }
      buildFromUnknown(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Hx = Ex && Ex.mechanism || {
            handled: !0,
            type: "generic"
          },
          Kx = this.buildCoercingContext(Hx, Ex, 0).apply(xx),
          rx = this.buildParsingContext(Ex),
          vx = this.parseStacktrace(Kx, rx);
        return {
          $exception_list: this.convertToExceptionList(vx, Hx),
          $exception_level: "error"
        }
      }
      modifyFrames(xx) {
        var Ex = this;
        return eH((function*() {
          for (const Hx of xx) Hx.stacktrace && Hx.stacktrace.frames && GH(Hx.stacktrace.frames) && (Hx.stacktrace.frames = yield Ex.applyModifiers(Hx.stacktrace.frames));
          return xx
        }))()
      }
      coerceFallback(xx) {
        var Ex;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Ex = xx.syntheticException) || void 0 === Ex ? void 0 : Ex.stack,
          synthetic: !0
        }
      }
      parseStacktrace(xx, Ex) {
        var Hx;
        let Kx, rx;
        if (null != xx.cause && (Kx = this.parseStacktrace(xx.cause, Ex)), "" != xx.stack && null != xx.stack) try {
          rx = this.applyChunkIds(this.stackParser(xx.stack, xx.synthetic ? Ex.skipFirstLines : 0), Ex.chunkIdMap)
        } catch (xx) {}
        return dr(dr({}, xx), {}, {
          cause: Kx,
          stack: rx,
          errors: null === (Hx = xx.errors) || void 0 === Hx ? void 0 : Hx.map((xx => this.parseStacktrace(xx, Ex)))
        })
      }
      applyChunkIds(xx, Ex) {
        return xx.map((xx => (xx.filename && Ex && (xx.chunk_id = Ex[xx.filename]), xx)))
      }
      applyCoercers(xx, Ex) {
        for (const Hx of this.coercers)
          if (Hx.match(xx)) return Hx.coerce(xx, Ex);
        return this.coerceFallback(Ex)
      }
      applyModifiers(xx) {
        var Ex = this;
        return eH((function*() {
          let Hx = xx;
          for (const xx of Ex.modifiers) Hx = yield xx(Hx);
          return Hx
        }))()
      }
      convertToExceptionList(xx, Ex) {
        const Hx = [],
          Kx = (xx, rx, vx) => {
            var Bx;
            const ox = Hx.length,
              fx = void 0 === rx ? dr(dr({
                type: "string" == typeof Ex.type && Ex.type.length > 0 ? Ex.type : "generic"
              }, "boolean" == typeof Ex.handled ? {
                handled: Ex.handled
              } : void 0 === Ex.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Ex.synthetic ? Ex.synthetic : xx.synthetic,
                exception_id: ox
              }) : {
                type: "chained",
                source: vx,
                synthetic: xx.synthetic,
                exception_id: ox,
                parent_id: rx
              },
              cx = {
                type: xx.type,
                value: xx.value,
                mechanism: fx
              };
            xx.stack && (cx.stacktrace = {
              type: "raw",
              frames: xx.stack
            }), Hx.push(cx), xx.cause && Kx(xx.cause, ox, "cause");
            for (const Ex of null !== (Bx = xx.errors) && void 0 !== Bx ? Bx : []) Kx(Ex, ox, "member")
          };
        return Kx(xx), Hx
      }
      buildParsingContext(xx) {
        var Ex;
        return {
          chunkIdMap: tr(this.stackParser),
          skipFirstLines: null !== (Ex = xx.skipFirstLines) && void 0 !== Ex ? Ex : 1
        }
      }
      getAggregateErrors(xx) {
        try {
          if (IH(xx)) {
            let Hx = Object.getPrototypeOf(xx);
            for (let Kx = 0; Hx && 100 > Kx; Kx++) {
              var Ex;
              const Kx = null === (Ex = Object.getOwnPropertyDescriptor(Hx, "constructor")) || void 0 === Ex ? void 0 : Ex.value;
              if ("function" == typeof Kx && "AggregateError" === Kx.name) {
                const Ex = xx.errors;
                return GH(Ex) ? Ex : void 0
              }
              Hx = Object.getPrototypeOf(Hx)
            }
          }
        } catch (xx) {}
      }
      buildCoercingContext(xx, Ex) {
        var Hx = this;
        let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = 0,
          vx = 0,
          Bx = !1;
        const ox = new Set,
          fx = [],
          cx = {},
          Tx = function(xx, Ex) {
            let Kx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Tx = px(Ex, Kx),
              hx = Tx.apply;
            if (Tx.apply = Ex => {
                fx.push(xx);
                try {
                  return hx(Ex)
                } finally {
                  fx.pop()
                }
              }, Kx > 4 || Kx > 0 && -1 !== fx.indexOf(xx)) return Hx.coerceFallback(Tx);
            const Px = "object" == typeof xx && null !== xx || "function" == typeof xx;
            if (0 === Kx && rx >= 50 || Px && ox.has(xx)) return;
            Px && ox.add(xx), 0 === Kx && rx++;
            const Zx = Hx.getAggregateErrors(xx);
            let jx, Yx;
            Bx || (Bx = !!Zx);
            try {
              if (jx = Hx.applyCoercers(xx, Tx), !jx) throw cx
            } catch (xx) {
              if (xx === cx) return void(0 === Kx && rx--);
              if (!Bx) throw xx;
              jx = Hx.coerceFallback(Tx)
            }
            if (!Zx || rx >= 50) return jx;
            try {
              Yx = Zx.length
            } catch (xx) {
              return jx
            }
            if (!Number.isInteger(Yx) || 0 > Yx || Yx > 4294967295) return jx;
            const Sx = [];
            for (let Bx = 0; 50 > rx && 1e3 > vx && Yx > Bx; Bx++) {
              let Kx;
              vx++;
              try {
                Kx = Tx.next(Zx[Bx])
              } catch (xx) {
                rx++, Kx = Hx.coerceFallback(px(Ex + 1))
              }
              Kx && Sx.push(Kx)
            }
            return dr(dr({}, jx), {}, {
              errors: Sx
            })
          },
          px = function(Hx) {
            let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return dr(dr({}, Ex), {}, {
              syntheticException: 0 == Hx ? Ex.syntheticException : void 0,
              mechanism: 0 == Hx ? xx : {},
              apply(xx) {
                const Ex = Tx(xx, Hx, Kx + 1);
                if (!Ex) throw cx;
                return Ex
              },
              next: xx => Tx(xx, Hx + 1)
            })
          },
          hx = px(Kx);
        return dr(dr({}, hx), {}, {
          apply: xx => {
            var Ex;
            return null !== (Ex = Tx(xx, Kx)) && void 0 !== Ex ? Ex : this.coerceFallback(hx)
          }
        })
      }
    };
    const Qr = /^([a-z][a-z0-9.+-]+):/i,
      nr = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function wr(xx) {
      if (!xx || "<anonymous>" === xx) return !1;
      const Ex = Qr.exec(xx);
      return !Ex || nr.includes(Ex[1].toLowerCase())
    }

    function Dr(xx, Ex, Hx, Kx, rx) {
      const vx = {
        platform: xx,
        filename: Ex,
        function: "<anonymous>" === Hx ? "?" : Hx,
        in_app: wr(Ex)
      };
      return tH(Kx) || (vx.lineno = Kx), tH(rx) || (vx.colno = rx), vx
    }
    const Fr = (xx, Ex) => {
        const Hx = -1 !== xx.indexOf("safari-extension"),
          Kx = -1 !== xx.indexOf("safari-web-extension");
        return Hx || Kx ? [-1 !== xx.indexOf("@") ? xx.split("@")[0] : "?", Hx ? `safari-extension:${Ex}` : `safari-web-extension:${Ex}`] : [xx, Ex]
      },
      Xr = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      qr = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      gr = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Vr = (xx, Ex) => {
        const Hx = Xr.exec(xx);
        if (Hx) {
          const [, xx, Kx, rx] = Hx;
          return Dr(Ex, xx, "?", +Kx, +rx)
        }
        const Kx = qr.exec(xx);
        if (Kx) {
          if (Kx[2] && 0 === Kx[2].indexOf("eval")) {
            const xx = gr.exec(Kx[2]);
            xx && (Kx[2] = xx[1], Kx[3] = xx[2], Kx[4] = xx[3])
          }
          const [xx, Hx] = Fr(Kx[1] || "?", Kx[2]);
          return Dr(Ex, Hx, xx, Kx[3] ? +Kx[3] : void 0, Kx[4] ? +Kx[4] : void 0)
        }
      },
      Ir = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      lr = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      yr = (xx, Ex) => {
        const Hx = Ir.exec(xx);
        if (Hx) {
          if (Hx[3] && Hx[3].indexOf(" > eval") > -1) {
            const xx = lr.exec(Hx[3]);
            xx && (Hx[1] = Hx[1] || "eval", Hx[3] = xx[1], Hx[4] = xx[2], Hx[5] = "")
          }
          let xx = Hx[3],
            Kx = Hx[1] || "?";
          return [Kx, xx] = Fr(Kx, xx), Dr(Ex, xx, Kx, Hx[4] ? +Hx[4] : void 0, Hx[5] ? +Hx[5] : void 0)
        }
      },
      Ur = /\(error: (.*)\)/;

    function kr(xx, Ex) {
      return xx.filename === Ex.filename && xx.function === Ex.function && xx.module === Ex.module && xx.lineno === Ex.lineno && xx.colno === Ex.colno
    }

    function Mr(xx) {
      for (let Ex = 1; 10 >= Ex; Ex++) {
        const Hx = xx.length - 2 * Ex;
        if (0 > Hx) break;
        let Kx = !0;
        for (let rx = 0; Ex > rx; rx++)
          if (!kr(xx[Hx + rx], xx[Hx + Ex + rx])) {
            Kx = !1;
            break
          } if (Kx) {
          for (let Kx = 0; Ex > Kx; Kx++) xx[Hx + Kx] = xx[Hx + Ex + Kx];
          return xx.length = Hx + Ex, {
            start: Hx,
            length: Ex
          }
        }
      }
    }

    function Jr(xx, Ex) {
      const Hx = Ex.start + Ex.length,
        Kx = mr(xx, Ex);
      Kx && xx.splice(Hx + Kx === xx.length ? Hx : Ex.start, Kx)
    }

    function er(xx, Ex) {
      let Hx = Ex.start;
      for (; Hx > 0 && kr(xx[Hx - 1], xx[Hx - 1 + Ex.length]);) Hx--;
      return Ex.start - Hx
    }

    function mr(xx, Ex) {
      const Hx = Ex.start + Ex.length;
      let Kx = Hx;
      for (; xx.length > Kx && kr(xx[Kx], xx[Kx - Ex.length]);) Kx++;
      return Kx - Hx
    }

    function Lr(xx, Ex) {
      const Hx = Ex[0];
      let Kx = xx.length - (Hx ? er(xx, Hx) : 0);
      for (const rx of Ex) Kx -= mr(xx, rx);
      return Kx
    }

    function Or(xx, Ex, Hx) {
      for (let Kx = 0; xx.length > Kx; Kx++) {
        const rx = xx[(Ex + Kx) % xx.length],
          vx = xx[(Hx + Kx) % xx.length];
        if (rx !== vx) return vx > rx
      }
      return !1
    }
    var Wr = class {
        match(xx) {
          return this.isDOMException(xx) || this.isDOMError(xx)
        }
        coerce(xx, Ex) {
          const Hx = AH(xx.stack);
          return {
            type: this.getType(xx),
            value: this.getValue(xx),
            stack: Hx ? xx.stack : void 0,
            cause: xx.cause ? Ex.next(xx.cause) : void 0,
            synthetic: !1
          }
        }
        getType(xx) {
          return this.isDOMError(xx) ? "DOMError" : "DOMException"
        }
        getValue(xx) {
          const Ex = xx.name || (this.isDOMError(xx) ? "DOMError" : "DOMException");
          return xx.message ? `${Ex}: ${xx.message}` : Ex
        }
        isDOMException(xx) {
          return VH(xx, "DOMException")
        }
        isDOMError(xx) {
          return VH(xx, "DOMError")
        }
      },
      ir = class {
        match(xx) {
          return IH(xx)
        }
        coerce(xx, Ex) {
          var Hx;
          const Kx = this.getStack(xx),
            rx = void 0 === Kx ? null === (Hx = Ex.syntheticException) || void 0 === Hx ? void 0 : Hx.stack : void 0,
            vx = !!rx;
          return {
            type: this.getType(xx),
            value: this.getMessage(xx, Ex),
            stack: null != Kx ? Kx : rx,
            cause: xx.cause ? Ex.next(xx.cause) : void 0,
            synthetic: vx
          }
        }
        getType(xx) {
          return xx.name || xx.constructor.name
        }
        getMessage(xx, Ex) {
          const Hx = xx.message;
          return String(Hx.error && "string" == typeof Hx.error.message ? Hx.error.message : Hx)
        }
        getStack(xx) {
          try {
            const Ex = xx.stacktrace;
            if ("string" == typeof Ex && Ex.length > 0) return Ex;
            const Hx = xx.stack;
            return "string" == typeof Hx && Hx.length > 0 ? Hx : void 0
          } catch (xx) {
            return
          }
        }
      },
      zr = class {
        match(xx) {
          return !!VH(xx, "ErrorEvent") && (null != xx.error || this._hasUsableMessage(xx))
        }
        coerce(xx, Ex) {
          var Hx;
          if (null != xx.error) return Ex.apply(xx.error);
          const Kx = Ex.apply(xx.message);
          return dr(dr({}, Kx), {}, {
            stack: null !== (Hx = this._buildLocationStack(xx)) && void 0 !== Hx ? Hx : Kx.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(xx) {
          return AH(xx.message) && xx.message.length > 0
        }
        _buildLocationStack(xx) {
          var Ex, Hx;
          const Kx = xx,
            rx = null !== (Ex = Kx.lineno) && void 0 !== Ex ? Ex : 0,
            vx = null !== (Hx = Kx.colno) && void 0 !== Hx ? Hx : 0;
          if (AH(Kx.filename) && 0 !== Kx.filename.length && 0 !== rx) return `Error\n    at ${Kx.filename}:${rx}:${vx}`
        }
      };
    const Nr = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var Cr = class {
      match(xx) {
        return "string" == typeof xx
      }
      coerce(xx, Ex) {
        var Hx;
        const [Kx, rx] = this.getInfos(xx);
        return {
          type: null != Kx ? Kx : "Error",
          value: null != rx ? rx : xx,
          stack: null === (Hx = Ex.syntheticException) || void 0 === Hx ? void 0 : Hx.stack,
          synthetic: !0
        }
      }
      getInfos(xx) {
        let Ex = "Error",
          Hx = xx;
        const Kx = xx.match(Nr);
        return Kx && (Ex = Kx[1], Hx = Kx[2]), [Ex, Hx]
      }
    };
    const sr = ["fatal", "error", "warning", "log", "info", "debug"];

    function xv(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Hx = Object.keys(xx);
      if (Hx.sort(), !Hx.length) return "[object has no keys]";
      for (let Kx = Hx.length; Kx > 0; Kx--) {
        const xx = Hx.slice(0, Kx).join(", ");
        if (Ex >= xx.length) return Kx === Hx.length ? xx : xx.length > Ex ? `${xx.slice(0,Ex)}...` : xx
      }
      return ""
    }
    var Ev = class {
        match(xx) {
          return "object" == typeof xx && null !== xx
        }
        coerce(xx, Ex) {
          var Hx, Kx;
          const rx = this.getErrorPropertyFromObject(xx);
          return rx ? Ex.apply(rx) : {
            type: this.getType(xx),
            value: this.getValue(xx),
            stack: null !== (Hx = this.getStack(xx)) && void 0 !== Hx ? Hx : null === (Kx = Ex.syntheticException) || void 0 === Kx ? void 0 : Kx.stack,
            level: this.isSeverityLevel(xx.level) ? xx.level : "error",
            synthetic: !0
          }
        }
        getType(xx) {
          if (lH(xx)) return xx.constructor.name;
          const Ex = "name" in xx ? xx.name : void 0;
          return AH(Ex) && !bH(Ex) ? Ex : "Error"
        }
        getValue(xx) {
          if ("name" in xx && "string" == typeof xx.name) {
            let Ex = `'${xx.name}' captured as exception`;
            return "message" in xx && "string" == typeof xx.message && (Ex += ` with message: '${xx.message}'`), Ex
          }
          if ("message" in xx && "string" == typeof xx.message) return xx.message;
          const Ex = this.getObjectClassName(xx);
          return `${Ex&&"Object"!==Ex?`'${Ex}'`:"Object"} captured as exception with keys: ${xv(xx)}`
        }
        isSeverityLevel(xx) {
          return AH(xx) && !bH(xx) && sr.indexOf(xx) >= 0
        }
        getStack(xx) {
          try {
            return AH(xx.stacktrace) && xx.stacktrace.length > 0 ? xx.stacktrace : AH(xx.stack) && xx.stack.length > 0 ? xx.stack : void 0
          } catch (xx) {
            return
          }
        }
        getErrorPropertyFromObject(xx) {
          for (const Ex in xx)
            if ({}.hasOwnProperty.call(xx, Ex)) {
              const Hx = xx[Ex];
              if (IH(Hx)) return Hx
            }
        }
        getObjectClassName(xx) {
          try {
            const Ex = Object.getPrototypeOf(xx);
            return Ex ? Ex.constructor.name : void 0
          } catch (xx) {
            return
          }
        }
      },
      Hv = class {
        match(xx) {
          return lH(xx)
        }
        coerce(xx, Ex) {
          var Hx;
          const Kx = xx.constructor.name;
          return {
            type: Kx,
            value: `${Kx} captured as exception with keys: ${xv(xx)}`,
            stack: null === (Hx = Ex.syntheticException) || void 0 === Hx ? void 0 : Hx.stack,
            synthetic: !0
          }
        }
      },
      Kv = class {
        match(xx) {
          return gH(xx)
        }
        coerce(xx, Ex) {
          var Hx;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(xx)}`,
            stack: null === (Hx = Ex.syntheticException) || void 0 === Hx ? void 0 : Hx.stack,
            synthetic: !0
          }
        }
      },
      rv = class {
        match(xx) {
          return VH(xx, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(xx)
        }
        isCustomEventWrappingRejection(xx) {
          if (!lH(xx)) return !1;
          try {
            const Ex = xx.detail;
            return null != Ex && "object" == typeof Ex && "reason" in Ex
          } catch (xx) {
            return !1
          }
        }
        coerce(xx, Ex) {
          var Hx;
          const Kx = this.getUnhandledRejectionReason(xx);
          return gH(Kx) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Kx)}`,
            stack: null === (Hx = Ex.syntheticException) || void 0 === Hx ? void 0 : Hx.stack,
            synthetic: !0
          } : Ex.apply(Kx)
        }
        getUnhandledRejectionReason(xx) {
          try {
            if ("reason" in xx) return xx.reason;
            if ("detail" in xx && null != xx.detail && "object" == typeof xx.detail && "reason" in xx.detail) return xx.detail.reason
          } catch (xx) {}
          return xx
        }
      };
    const vv = "$message",
      Bv = "$timestamp",
      ov = new Set([vv, Bv]),
      fv = {
        enabled: !0,
        max_bytes: 32768
      };

    function cv(xx) {
      var Ex;
      return xx ? {
        enabled: null !== (Ex = xx.enabled) && void 0 !== Ex ? Ex : fv.enabled,
        max_bytes: pv(xx.max_bytes, fv.max_bytes)
      } : dr({}, fv)
    }
    var Tv = class {
      constructor(xx) {
        this._entries = [], this._totalBytes = 0, this._config = cv(xx)
      }
      setConfig(xx) {
        this._config = cv(xx), this._trimToMaxBytes()
      }
      add(xx) {
        const Ex = function(xx) {
          let Ex;
          try {
            Ex = jH(xx)
          } catch (xx) {
            return
          }
          try {
            const xx = JSON.parse(Ex);
            if (!aH(xx)) return;
            const Hx = xx,
              Kx = Hx[vv],
              rx = Hx[Bv];
            if (!AH(Kx) || 0 === Kx.trim().length) return;
            if (!AH(rx) && !wH(rx)) return;
            return {
              step: Hx,
              json: Ex
            }
          } catch (xx) {
            return
          }
        }(xx);
        if (!Ex) return;
        const Hx = function(xx) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(xx).length;
          const Ex = encodeURIComponent(xx);
          let Hx = 0;
          for (let Kx = 0; Ex.length > Kx; Kx++) "%" === Ex[Kx] ? (Hx += 1, Kx += 2) : Hx += 1;
          return Hx
        }(Ex.json);
        Hx > this._config.max_bytes || (this._entries.push({
          step: Ex.step,
          bytes: Hx
        }), this._totalBytes += Hx, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((xx => xx.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const xx = this._entries.shift();
          xx && (this._totalBytes -= xx.bytes)
        }
      }
    };

    function pv(xx, Ex) {
      if (!wH(xx) || 1 / 0 === xx || -1 / 0 === xx) return Ex;
      const Hx = Math.floor(xx);
      return 0 > Hx ? Ex : Hx
    }
    const hv = xx => {
      if ("string" != typeof xx) return xx;
      try {
        return JSON.parse(xx)
      } catch (rx) {
        return xx
      }
    };

    function Pv(xx) {
      return "string" == typeof xx || xx
    }

    function Zv(xx) {
      return "string" == typeof xx ? xx : void 0
    }
    const jv = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Yv = "NativeGzipValidationError",
      Sv = xx => xx.length >= 2 && 31 === xx[0] && 139 === xx[1],
      dv = (xx, Ex) => xx === cH.GZipJS || Ex === cH.GZipJS || "gzip" === Ex,
      Gv = xx => !(!xx || "object" != typeof xx) && "NotReadableError" === ("name" in xx ? String(xx.name) : "");
    let uv;
    const av = xx => {
        throw cr(Yv, `Native gzip produced invalid output: ${xx}`)
      },
      Rv = (tv = eH((function*(xx, Ex) {
        18 > xx.size && av("too-short");
        const Hx = new Uint8Array(yield xx.slice(0, 10).arrayBuffer());
        Sv(Hx) && 8 === Hx[2] || av("invalid-header");
        const Kx = new DataView(yield xx.slice(xx.size - 8).arrayBuffer());
        Kx.getUint32(0, !0) !== (xx => {
          const Ex = (() => {
            if (uv) return uv;
            uv = [];
            for (let xx = 0; 256 > xx; xx++) {
              let Ex = xx;
              for (let xx = 0; 8 > xx; xx++) Ex = 1 & Ex ? 3988292384 ^ Ex >>> 1 : Ex >>> 1;
              uv[xx] = Ex >>> 0
            }
            return uv
          })();
          let Hx = 4294967295;
          for (let Kx = 0; xx.length > Kx; Kx++) Hx = Ex[255 & (Hx ^ xx[Kx])] ^ Hx >>> 8;
          return (4294967295 ^ Hx) >>> 0
        })(Ex) && av("invalid-crc");
        const rx = Ex.length >>> 0;
        Kx.getUint32(4, !0) !== rx && av("invalid-size")
      })), function(xx, Ex) {
        return tv.apply(this, arguments)
      });
    var tv;

    function Av() {
      return Av = eH((function*(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Ex = (new TextEncoder).encode(xx),
            Hx = new globalThis.CompressionStream("gzip"),
            rx = Hx.writable.getWriter(),
            vx = rx.write(Ex).then((() => rx.close())).catch((Kx = eH((function*(xx) {
              try {
                yield rx.abort(xx)
              } catch (xx) {}
              throw xx
            })), function(xx) {
              return Kx.apply(this, arguments)
            })),
            Bx = new Response(Hx.readable).blob(),
            [ox] = yield Promise.all([Bx, vx]);
          return yield Rv(ox, Ex), ox
        } catch (xx) {
          if (null == Hx ? void 0 : Hx.rethrow) throw xx;
          return Ex && console.error("Failed to gzip compress data", xx), null
        }
        var Kx
      })), Av.apply(this, arguments)
    }

    function bv(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if ({}.hasOwnProperty.call(xx, Kx)) {
            if (Ex.includes(Kx)) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; vx.length > Kx; Kx++) Ex.includes(Hx = vx[Kx]) || {}.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }
    const Qv = "[redacted]",
      nv = /^[A-Za-z0-9+/\n\r]+=*$/,
      wv = /^[A-Za-z0-9_-]+={0,2}$/,
      Dv = /[-_]/,
      Fv = /^data:[^,\s]*;base64,/i,
      Xv = /^[A-Za-z0-9+/_-]+={0,2}$/,
      qv = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      gv = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Vv = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Iv = /[\s<>"]/,
      lv = new RegExp(Vv.source, "i"),
      yv = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Uv = new RegExp(`^${yv.source}`, "i"),
      kv = new RegExp(yv.source, "gi"),
      Mv = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Jv = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      ev = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      mv = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Lv = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      Ov = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Wv = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      iv = /\b\d(?:[ ./-]?\d){12,}\b/g,
      zv = /\d+/g,
      Nv = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      Cv = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function sv(xx) {
      return function(xx) {
        return gv.test(xx)
      }(xx) || Mv.test(xx) || Jv.test(xx)
    }

    function xB(xx) {
      return xx.split("&", 129).length > 128
    }

    function EB(xx, Ex, Hx) {
      return sv(xx) || Ex.includes(";") && function(xx) {
        return xx.split(";").some((xx => sv(xx.split("=", 1)[0])))
      }(Ex) ? Qv : lv.test(Ex) ? Hx ? oB(Ex, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Qv : Ex
    }

    function HB(xx, Ex) {
      const Hx = new URLSearchParams;
      let Kx = !1,
        rx = !1;
      for (const [vx, Bx] of new URLSearchParams(xx)) {
        const xx = fB(vx),
          ox = fB(Bx);
        Kx || (Kx = xx !== vx || ox !== Bx);
        const fx = EB(xx, ox, Ex);
        Kx || (Kx = fx !== ox), rx = sv(xx) || fx !== ox, Hx.append(xx, fx)
      }
      return {
        changed: Kx,
        lastFieldSensitive: rx,
        serialized: Hx.toString()
      }
    }

    function KB(xx, Ex) {
      if (!xx.includes("=")) return {
        value: rB(xx, Ex),
        lastFieldSensitive: !1
      };
      const Hx = HB(xx, Ex);
      return {
        value: Hx.changed ? Hx.serialized : xx,
        lastFieldSensitive: Hx.lastFieldSensitive
      }
    }

    function rB(xx, Ex) {
      return Ex ? oB(xx, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : lv.test(xx) ? Qv : xx
    }

    function vB(xx, Ex, Hx) {
      return "#" === xx ? !Ex.fragment && (Ex.fragment = !0) : "?" === xx && (Ex.fragment ? "=" !== Hx && !Ex.fragmentQuery && (Ex.fragmentQuery = !0) : !Ex.query && (Ex.query = !0))
    }

    function BB(xx, Ex) {
      var Hx;
      if (xx.length > 8192 && Uv.test(xx)) return Qv;
      const {
        address: Kx,
        suffix: rx
      } = Ex.stripPunctuation ? function(xx) {
        let Ex = xx.length;
        for (; Ex > 0 && ".,;:!?)]}'".includes(xx[Ex - 1]);) Ex--;
        return {
          address: xx.slice(0, Ex),
          suffix: xx.slice(Ex)
        }
      }(xx) : {
        address: xx,
        suffix: ""
      };
      let vx;
      try {
        vx = new URL(Kx)
      } catch (xx) {
        return Qv + rx
      }
      const Bx = vx.search.slice(1),
        ox = "" !== vx.hash,
        fx = function(xx) {
          const Ex = xx.slice(1),
            Hx = Ex.indexOf("?");
          return 0 > Hx ? {
            head: Ex,
            tail: null
          } : {
            head: Ex.slice(0, Hx),
            tail: Ex.slice(Hx + 1)
          }
        }(vx.hash);
      if (xB(Bx) || xB(fx.head) || xB(null !== (Hx = fx.tail) && void 0 !== Hx ? Hx : "")) return Qv + rx;
      let cx = !1;
      (vx.username || vx.password) && (vx.username = Qv, vx.password = "", cx = !0);
      const Tx = HB(Bx, Ex.allowNestedUrls);
      Tx.changed && (vx.search = Tx.serialized, cx = !0);
      const px = KB(fx.head, Ex.allowNestedUrls),
        hx = null === fx.tail ? null : (Px = fx.tail, px.lastFieldSensitive ? {
          value: "" === Px ? "" : Qv,
          lastFieldSensitive: !0
        } : KB(Px, Ex.allowNestedUrls));
      var Px;
      const Zx = null === hx ? px.value : `${px.value}?${hx.value}`;
      Zx !== vx.hash.slice(1) && (vx.hash = Zx, cx = !0);
      const jx = ox ? null != hx ? hx : px : Tx;
      return (cx ? fB(vx.toString()) : Kx) + (jx.lastFieldSensitive ? "" : rx)
    }

    function oB(xx, Ex) {
      return xx.replace(Vv, (Hx => function(xx, Ex) {
        const Hx = function(xx) {
          if (!xx.includes("://")) return [];
          const Ex = [...xx.matchAll(kv)].map((xx => xx.index)),
            Hx = [],
            Kx = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let rx = 0,
            vx = !1,
            Bx = "";
          for (let ox = 0; xx.length > ox && Ex.length > rx; ox++) {
            Ex[rx] === ox && (ox > 0 && "=" !== Bx && Hx.push(ox), rx++);
            const fx = xx[ox];
            vB(fx, Kx, Bx) ? (Bx = fx, vx = !0) : vx && "=&".includes(fx) && (Bx = fx)
          }
          return Hx
        }(xx);
        if (0 === Hx.length) return BB(xx, Ex);
        let Kx = "",
          rx = 0;
        for (const vx of Hx) Kx += BB(xx.slice(rx, vx), dr(dr({}, Ex), {}, {
          stripPunctuation: !1
        })), rx = vx;
        return Kx + BB(xx.slice(rx), Ex)
      }(Hx, dr(dr({}, Ex), {}, {
        stripPunctuation: Ex.stripPunctuation && Hx.length !== xx.length
      }))))
    }

    function fB(xx) {
      return xx.replace(qv, Qv)
    }

    function cB(xx) {
      let Ex = 0,
        Hx = !1;
      for (let Kx = xx.length - 1; Kx >= 0; Kx--) {
        let rx = xx.charCodeAt(Kx) - 48;
        if (0 > rx || rx > 9) return !1;
        Hx && (rx *= 2, rx > 9 && (rx -= 9)), Ex += rx, Hx = !Hx
      }
      return Ex % 10 == 0
    }

    function TB(xx) {
      const Ex = [];
      for (let vx = zv.exec(xx); null !== vx; vx = zv.exec(xx)) Ex.push({
        digits: vx[0],
        start: vx.index,
        end: vx.index + vx[0].length
      });
      let Hx = "",
        Kx = 0,
        rx = 0;
      for (; Ex.length > rx;) {
        let vx = "",
          Bx = -1;
        for (let xx = rx; Ex.length > xx && (vx += Ex[xx].digits, 19 >= vx.length); xx++) vx.length >= 13 && cB(vx) && (Bx = xx);
        0 > Bx ? rx++ : (Hx += xx.slice(Kx, Ex[rx].start) + Qv, Kx = Ex[Bx].end, rx = Bx + 1)
      }
      return Hx + xx.slice(Kx)
    }
    const pB = {}.propertyIsEnumerable;

    function hB(xx, Ex) {
      try {
        return jB(xx, Ex, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (xx) {
        return []
      }
    }

    function PB(xx, Ex, Hx, Kx) {
      if (0 >= Hx.remainingNodes) return {
        stringValue: Er
      };
      if (Hx.remainingNodes--, FH(xx)) return {
        boolValue: xx
      };
      if ("bigint" == typeof xx) return function(xx, Ex) {
        const Hx = xx.toString(),
          Kx = BigInt("9223372036854775808");
        return xx >= Kx || -Kx > xx ? (null == Ex || Ex.debug(`Attribute ${Hx} is outside the int64 range; encoding it as a string`), {
          stringValue: Hx
        }) : {
          intValue: Hx
        }
      }(xx, Ex);
      if ("number" == typeof xx) {
        if (!Number.isFinite(xx)) return {
          stringValue: String(xx)
        };
        if (Number.isInteger(xx)) {
          if (Number.isSafeInteger(xx)) return {
            intValue: String(xx)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(xx)
          };
          const Hx = BigInt(xx).toString();
          return xx >= 0x8000000000000000 || -0x8000000000000000 > xx ? (null == Ex || Ex.debug(`Attribute ${Hx} is outside the int64 range; encoding it as a string`), {
            stringValue: Hx
          }) : {
            intValue: Hx
          }
        }
        return {
          doubleValue: xx
        }
      }
      if ("string" == typeof xx) return {
        stringValue: Kr(xx)
      };
      if ("function" == typeof xx) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof xx) return {
        stringValue: String(xx)
      };
      if ("object" == typeof xx && null !== xx) {
        if (Hx.ancestors.has(xx)) return {
          stringValue: "[Circular]"
        };
        if (Kx >= 20) return {
          stringValue: Er
        };
        if (xx instanceof Date) {
          const Ex = xx.getTime(),
            Hx = Number.isFinite(Ex) ? xx.toISOString() : String(xx);
          return {
            stringValue: "string" == typeof Hx ? Kr(Hx) : String(Hx)
          }
        }
        Hx.ancestors.add(xx);
        try {
          try {
            const rx = xx.toJSON;
            if ("function" == typeof rx) return PB(rx.call(xx), Ex, Hx, Kx + 1)
          } catch (xx) {}
          return GH(xx) ? {
            arrayValue: {
              values: ZB(xx, Ex, Hx, Kx + 1)
            }
          } : {
            kvlistValue: {
              values: jB(xx, Ex, Hx, Kx + 1)
            }
          }
        } finally {
          Hx.ancestors.delete(xx)
        }
      }
      return {
        stringValue: Kr(String(xx))
      }
    }

    function ZB(xx, Ex, Hx, Kx) {
      const rx = [],
        vx = Math.min(xx.length, 1e3);
      let Bx = 0;
      for (; vx > Bx && Hx.remainingNodes > 0; Bx++) try {
        const vx = Bx in xx ? xx[Bx] : void 0;
        if (nH(vx)) continue;
        rx.push(PB(vx, Ex, Hx, Kx))
      } catch (xx) {
        rx.push({
          stringValue: Hr
        })
      }
      return xx.length > Bx && rx.push({
        stringValue: Er
      }), rx
    }

    function jB(xx, Ex, Hx, Kx) {
      const rx = [];
      for (const vx in xx)
        if (pB.call(xx, vx)) {
          if (!vx) {
            null == Ex || Ex.debug("Dropping an attribute with an empty key");
            continue
          }
          if (rx.length >= 1e3 || 0 >= Hx.remainingNodes) {
            null == Ex || Ex.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Bx = xx[vx];
            if (QH(Bx) || tH(Bx)) continue;
            rx.push({
              key: Kr(vx),
              value: PB(Bx, Ex, Hx, Kx)
            })
          } catch (xx) {
            rx.push({
              key: Kr(vx),
              value: {
                stringValue: Hr
              }
            })
          }
        } return rx
    }

    function YB(xx, Ex, Hx) {
      return dr(dr(dr(dr({}, rr({}, xx.resourceAttributes)), {}, {
        "service.name": xx.serviceName || "unknown_service"
      }, xx.environment && {
        "deployment.environment": xx.environment
      }), xx.serviceVersion && {
        "service.version": xx.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Ex,
        "telemetry.sdk.version": Hx
      })
    }
    const SB = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function dB(xx, Ex) {
      const Hx = rr({}, xx),
        Kx = {};
      for (const rx of SB)({}).hasOwnProperty.call(Hx, rx) && (Kx[rx] = Hx[rx], delete Hx[rx]);
      return [...hB(Hx, Ex), ...hB(Kx, Ex)]
    }
    const GB = {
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
      uB = {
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
      aB = uB.info;

    function RB(xx) {
      try {
        return Kr(String(xx))
      } catch (xx) {
        return Hr
      }
    }

    function tB(xx, Ex, Hx, Kx) {
      const rx = xx.level || "info",
        {
          text: vx,
          number: Bx
        } = uB[rx] || aB,
        ox = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(xx) + "000000"
        }(wH(Kx) ? Kx : void 0),
        fx = {};
      Ex.distinctId && (fx.posthogDistinctId = Ex.distinctId), Ex.sessionId && (fx.sessionId = Ex.sessionId), Ex.windowId && (fx["window.id"] = Ex.windowId), nH(Ex.sessionStartTimestamp) || (fx.sessionStartTimestamp = String(Ex.sessionStartTimestamp)), nH(Ex.lastActivityTimestamp) || (fx.lastActivityTimestamp = String(Ex.lastActivityTimestamp)), Ex.currentUrl && (fx["url.full"] = Ex.currentUrl), Ex.screenName && (fx["screen.name"] = Ex.screenName), Ex.appState && (fx["app.state"] = Ex.appState), Ex.activeFeatureFlags && Ex.activeFeatureFlags.length > 0 && (fx.feature_flags = Ex.activeFeatureFlags);
      const cx = dr({}, fx),
        Tx = xx.attributes;
      if (Tx) {
        let xx = [];
        try {
          xx = Object.keys(Tx)
        } catch (Ex) {
          xx = []
        }
        for (const Hx of xx) {
          let xx;
          try {
            xx = Tx[Hx]
          } catch (Ex) {
            xx = Hr
          }
          Object.defineProperty(cx, Hx, {
            value: xx,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const px = {
        timeUnixNano: ox,
        observedTimeUnixNano: ox,
        severityNumber: Bx,
        severityText: vx,
        body: {
          stringValue: RB(xx.body)
        },
        attributes: hB(cx, Hx)
      };
      return xx.trace_id && (px.traceId = xx.trace_id), xx.span_id && (px.spanId = xx.span_id), tH(xx.trace_flags) || (px.flags = xx.trace_flags), px
    }

    function AB(xx, Ex, Hx) {
      return YB(xx, Ex, Hx)
    }

    function bB(xx, Ex, Hx, Kx) {
      return {
        resourceLogs: [{
          resource: {
            attributes: dB(Ex)
          },
          scopeLogs: [{
            scope: {
              name: Hx,
              version: Kx
            },
            logRecords: xx
          }]
        }]
      }
    }
    var QB = class {
      constructor(xx) {
        this._onFire = xx, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(xx) {
        this.clear(), this._firesAt = Date.now() + xx, this._timer = hr((() => {
          this._timer = void 0, this._onFire()
        }), xx)
      }
      armNoEarlierThan(xx) {
        this._timer && Date.now() + xx <= this._firesAt || this.arm(xx)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function nB() {
      return .75 + .5 * Math.random()
    }

    function wB(xx, Ex, Hx, Kx) {
      const rx = Math.min(Math.max(0, Ex - 1), 6),
        vx = xx * Math.pow(2, rx);
      return Math.round((void 0 === Kx ? vx : Math.min(vx, Math.max(Kx, xx))) * Hx)
    }
    var DB = class {
      constructor(xx, Ex, Hx, Kx, rx) {
        let vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Bx = arguments.length > 6 ? arguments[6] : void 0;
        var ox;
        this._instance = xx, this._config = Ex, this._logger = Hx, this._getContext = Kx, this._onReady = rx, this._waitForStoragePersist = vx, this._scopeName = Bx, this._flushTimer = new QB((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Br, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Ex.maxBufferSize, this._maxQueueSize = Math.max(null !== (ox = Ex.maxQueueSize) && void 0 !== ox ? ox : Ex.maxBufferSize, Ex.maxBufferSize), this._flushIntervalMs = Ex.flushIntervalMs, this._maxBatchRecordsPerPost = Ex.maxBatchRecordsPerPost, this._rateCapWindowMs = Ex.rateCapWindowMs, this._maxLogsPerInterval = Ex.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(fH.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(xx, Ex) {
        var Hx;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == xx ? void 0 : xx.body)) return;
        const Kx = this._runBeforeSend(xx);
        if (null === Kx) return;
        if (!Kx.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const rx = {
          record: tB(Kx, null !== (Hx = null == Ex ? void 0 : Ex.context) && void 0 !== Hx ? Hx : this._getContext(), this._logger, null == Ex ? void 0 : Ex.occurredAtMs)
        };
        this._onReady((() => this._enqueue(rx)))
      }
      _runBeforeSend(xx) {
        const Ex = this._config.beforeSend;
        if (!Ex) return xx;
        const Hx = GH(Ex) ? Ex : [Ex];
        let Kx = xx;
        for (const rx of Hx) try {
          const xx = rx(Kx);
          if (!xx) return this._logger.info("Log was rejected in beforeSend function"), null;
          Kx = xx
        } catch (xx) {
          return this._logger.error("Error in beforeSend function for log:", xx), null
        }
        return Kx
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const xx = Date.now(),
          Ex = xx - this._intervalWindowStart;
        return this._rateCapWindowMs > Ex && Ex >= 0 || (this._intervalWindowStart = xx, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var xx = this;
        return eH((function*() {
          if (!xx._instance.isDisabled) return xx._flushPromise || (xx._flushPromise = xx._flushInner().finally((() => {
            xx._flushPromise = null
          }))), xx._flushPromise
        }))()
      }
      _flushInner() {
        var xx = this;
        return eH((function*() {
          var Ex;
          xx._flushTimer.clear();
          let Hx = null !== (Ex = xx._instance.getPersistedProperty(fH.LogsQueue)) && void 0 !== Ex ? Ex : [];
          if (0 === Hx.length) return;
          const Kx = Hx.length;
          let rx = 0;
          for (; Hx.length > 0 && Kx > rx;) {
            var vx, Bx;
            const Ex = xx._queueGeneration;
            xx._evictedSinceAdvance = 0;
            const Kx = Math.min(Hx.length, xx._maxBatchRecordsPerPost),
              ox = Hx.slice(0, Kx),
              fx = bB(ox.map((xx => xx.record)), xx._buildResourceAttributes(), null !== (vx = xx._scopeName) && void 0 !== vx ? vx : xx._instance.getLibraryId(), xx._instance.getLibraryVersion()),
              cx = yield xx._instance._sendLogsBatch(fx);
            if (xx._queueGeneration !== Ex) return;
            if ("too-large" === cx.kind && ox.length > 1) xx._maxBatchRecordsPerPost = Math.max(1, Math.floor(ox.length / 2)), xx._logger.warn(`Logs batch of size ${ox.length} was too large for the ingestion endpoint, reducing batch size to ${xx._maxBatchRecordsPerPost}`);
            else {
              if (xx._retryAfter.record(cx), xx._flushTimer.pending && xx._flushTimer.arm(Math.max(xx._flushIntervalMs, xx._retryAfter.remainingMs())), "retry-later" === cx.kind) throw cx.error;
              if ("too-large" === cx.kind ? xx._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === cx.kind && xx._config.maxBatchRecordsPerPost > xx._maxBatchRecordsPerPost && (xx._maxBatchRecordsPerPost = Math.min(xx._config.maxBatchRecordsPerPost, xx._maxBatchRecordsPerPost + 1)), yield xx._persistQueueAdvance(ox.length), Hx = null !== (Bx = xx._instance.getPersistedProperty(fH.LogsQueue)) && void 0 !== Bx ? Bx : [], rx += ox.length, "fatal" === cx.kind) throw cx.error
            }
          }
        }))()
      }
      _persistQueueAdvance(xx) {
        var Ex = this;
        return eH((function*() {
          var Hx;
          const Kx = Math.max(0, xx - Ex._evictedSinceAdvance),
            rx = null !== (Hx = Ex._instance.getPersistedProperty(fH.LogsQueue)) && void 0 !== Hx ? Hx : [];
          Ex._instance.setPersistedProperty(fH.LogsQueue, rx.slice(Kx)), yield Ex._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return AB(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(xx) {
        var Ex;
        if (this._instance.optedOut) return;
        const Hx = null !== (Ex = this._instance.getPersistedProperty(fH.LogsQueue)) && void 0 !== Ex ? Ex : [];
        this._maxQueueSize > Hx.length || (Hx.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Hx.push(xx), this._instance.setPersistedProperty(fH.LogsQueue, Hx), this._maxBufferSize > Hx.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(wB(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const xx = this._instance.getPersistedProperty(fH.LogsQueue);
        return !!xx && xx.length > 0
      }
      shutdown(xx) {
        var Ex = this;
        return eH((function*() {
          Ex._flushTimer.clear();
          const Hx = Ex.flush().catch((() => {}));
          void 0 !== xx ? yield Pr(Hx, xx): yield Hx
        }))()
      }
      flushWithTimeout(xx) {
        var Ex = this;
        return eH((function*() {
          const Hx = Ex.flush();
          yield Pr(Hx, xx, (() => {
            Hx.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (xx => {
          this._consecutiveFlushFailures++, this._flushJitter = nB(), this._logger.error("PostHog logs flush failed:", xx)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const FB = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function XB(xx) {
      return String(xx) + "000000"
    }

    function qB(xx, Ex, Hx, Kx) {
      let rx = "";
      return Kx && (rx = Object.keys(Kx).sort().map((xx => `${JSON.stringify(xx)}:${JSON.stringify(Kx[xx])}`)).join(",")), `${xx}\0${Ex}\0${null!=Hx?Hx:""}\0${rx}`
    }
    var gB = class {
      constructor(xx, Ex, Hx) {
        this._instance = xx, this._config = Ex, this._logger = Hx, this._series = new Map, this._flushTimer = new QB((() => this.flush().catch((xx => {
          this._logger.error("Metrics flush failed:", xx)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Br, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: xx,
          type: "count",
          value: Ex,
          unit: null == Hx ? void 0 : Hx.unit,
          attributes: null == Hx ? void 0 : Hx.attributes
        })
      }
      gauge(xx, Ex, Hx) {
        this._capture({
          name: xx,
          type: "gauge",
          value: Ex,
          unit: null == Hx ? void 0 : Hx.unit,
          attributes: null == Hx ? void 0 : Hx.attributes
        })
      }
      histogram(xx, Ex, Hx) {
        this._capture({
          name: xx,
          type: "histogram",
          value: Ex,
          unit: null == Hx ? void 0 : Hx.unit,
          attributes: null == Hx ? void 0 : Hx.attributes
        })
      }
      flush() {
        var xx = this;
        const Ex = this._flushPromise,
          Hx = function() {
            var Hx = eH((function*() {
              Ex && (yield Ex.catch((() => {}))), yield xx._doFlush()
            }));
            return function() {
              return Hx.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Hx && (this._flushPromise = null)
          }));
        return this._flushPromise = Hx, Hx
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const xx = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(xx)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(xx) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const Ex = this._runBeforeSend(xx);
        if (null === Ex) return;
        if (!Ex.name || "string" != typeof Ex.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Ex.value || !Number.isFinite(Ex.value)) return void this._logger.warn(`Dropping metric '${Ex.name}': value must be a finite number`);
        if ("count" === Ex.type && 0 > Ex.value) return void this._logger.warn(`Dropping count '${Ex.name}': counters are monotonic, value must be >= 0`);
        let Hx, Kx;
        try {
          Hx = Ex.attributes ? dr({}, Ex.attributes) : void 0, Kx = qB(Ex.type, Ex.name, Ex.unit, Hx)
        } catch (xx) {
          return void this._logger.warn(`Dropping metric '${Ex.name}': attributes could not be serialized`, xx)
        }
        let rx = this._series.get(Kx);
        if (!rx) {
          if (!this._admitNewSeries()) return;
          rx = {
            name: Ex.name,
            type: Ex.type,
            unit: Ex.unit,
            attributes: Hx,
            windowStartMs: Date.now()
          }, this._series.set(Kx, rx)
        }
        const vx = this._typeByName.get(Ex.name);
        void 0 === vx ? this._typeByName.set(Ex.name, Ex.type) : vx === Ex.type || this._typeCollisionWarned.has(Ex.name) || (this._typeCollisionWarned.add(Ex.name), this._logger.warn(`Metric name '${Ex.name}' is already used as a ${vx}; recording it as a ${Ex.type} too will blend both series in charts. Use a distinct name.`)), this._fold(rx, Ex.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(xx, Ex) {
        switch (xx.type) {
          case "count":
            var Hx;
            xx.total = (null !== (Hx = xx.total) && void 0 !== Hx ? Hx : 0) + Ex;
            break;
          case "gauge":
            xx.last = Ex;
            break;
          case "histogram": {
            xx.hist || (xx.hist = {
              count: 0,
              sum: 0,
              min: Ex,
              max: Ex,
              bucketCounts: new Array(FB.length + 1).fill(0)
            });
            const Hx = xx.hist;
            Hx.count += 1, Hx.sum += Ex, Hx.min = Math.min(Hx.min, Ex), Hx.max = Math.max(Hx.max, Ex), Hx.bucketCounts[function(xx, Ex) {
              for (let Hx = 0; Ex.length > Hx; Hx++)
                if (Ex[Hx] >= xx) return Hx;
              return Ex.length
            }(Ex, FB)] += 1;
            break
          }
        }
      }
      _runBeforeSend(xx) {
        const Ex = this._config.beforeSend;
        if (!Ex) return xx;
        const Hx = GH(Ex) ? Ex : [Ex];
        let Kx = xx;
        for (const rx of Hx) try {
          const xx = rx(Kx);
          if (!xx) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Kx = xx
        } catch (xx) {
          return this._logger.error("Error in beforeSend function for metric:", xx), null
        }
        return Kx
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(wB(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var xx = this;
        return eH((function*() {
          if (xx._flushTimer.clear(), 0 === xx._series.size) return;
          const Ex = xx._series;
          xx._series = new Map, xx._seriesCapWarned = !1, xx._typeByName = new Map, xx._typeCollisionWarned = new Set;
          const Hx = xx._generation,
            Kx = yield xx._instance._sendMetricsBatch(xx._buildPayload(Ex));
          if (Hx === xx._generation) switch (xx._retryAfter.record(Kx), "retry-later" === Kx.kind ? (xx._consecutiveFlushFailures++, xx._flushJitter = nB()) : (xx._consecutiveFlushFailures = 0, xx._flushJitter = 1), xx._flushTimer.pending && xx._flushTimer.arm(xx._nextFlushDelay()), Kx.kind) {
            case "ok":
              return;
            case "retry-later":
              return xx._mergeWindowBack(Ex), void xx._flushTimer.armNoEarlierThan(xx._nextFlushDelay());
            case "too-large":
              return void xx._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void xx._logger.error("Failed to send metrics batch:", Kx.error)
          }
        }))()
      }
      _buildPayload(xx) {
        return Ex = this._buildMetrics(xx), Hx = function(xx, Ex, Hx) {
          return YB(xx, Ex, Hx)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Kx = this._instance.getLibraryId(), rx = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: dB(Hx)
            },
            scopeMetrics: [{
              scope: {
                name: Kx,
                version: rx
              },
              metrics: Ex
            }]
          }]
        };
        var Ex, Hx, Kx, rx
      }
      _buildMetrics(xx) {
        const Ex = XB(Date.now()),
          Hx = new Map;
        for (const Bx of xx.values()) {
          var Kx;
          const xx = qB(Bx.type, Bx.name, Bx.unit, void 0);
          let ox = Hx.get(xx);
          ox || (ox = dr({
            name: Bx.name
          }, Bx.unit && {
            unit: Bx.unit
          }), "count" === Bx.type ? ox.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Bx.type ? ox.gauge = {
            dataPoints: []
          } : ox.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Hx.set(xx, ox));
          const fx = hB(null !== (Kx = Bx.attributes) && void 0 !== Kx ? Kx : {}, this._logger),
            cx = XB(Bx.windowStartMs);
          if ("count" === Bx.type) {
            var rx;
            const xx = {
              attributes: fx,
              startTimeUnixNano: cx,
              timeUnixNano: Ex,
              asDouble: null !== (rx = Bx.total) && void 0 !== rx ? rx : 0
            };
            ox.sum.dataPoints.push(xx)
          } else if ("gauge" === Bx.type) {
            var vx;
            const xx = {
              attributes: fx,
              timeUnixNano: Ex,
              asDouble: null !== (vx = Bx.last) && void 0 !== vx ? vx : 0
            };
            ox.gauge.dataPoints.push(xx)
          } else Bx.hist && ox.histogram.dataPoints.push({
            attributes: fx,
            startTimeUnixNano: cx,
            timeUnixNano: Ex,
            count: Bx.hist.count,
            sum: Bx.hist.sum,
            min: Bx.hist.min,
            max: Bx.hist.max,
            bucketCounts: Bx.hist.bucketCounts,
            explicitBounds: FB
          })
        }
        return Array.from(Hx.values())
      }
      _mergeWindowBack(xx) {
        for (const [Kx, rx] of xx) {
          const xx = this._series.get(Kx);
          if (xx) switch (xx.windowStartMs = Math.min(xx.windowStartMs, rx.windowStartMs), xx.type) {
            case "count":
              var Ex, Hx;
              xx.total = (null !== (Ex = xx.total) && void 0 !== Ex ? Ex : 0) + (null !== (Hx = rx.total) && void 0 !== Hx ? Hx : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (rx.hist)
                if (xx.hist) {
                  xx.hist.count += rx.hist.count, xx.hist.sum += rx.hist.sum, xx.hist.min = Math.min(xx.hist.min, rx.hist.min), xx.hist.max = Math.max(xx.hist.max, rx.hist.max);
                  for (let Ex = 0; xx.hist.bucketCounts.length > Ex; Ex++) xx.hist.bucketCounts[Ex] += rx.hist.bucketCounts[Ex]
                } else xx.hist = rx.hist
          } else this._admitNewSeries() && this._series.set(Kx, rx)
        }
      }
    };
    const VB = function(xx) {
        let {
          debugEnabled: Ex
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Hx = {
          _log(Hx) {
            let Kx;
            try {
              Kx = typeof window > "u" ? void 0 : window
            } catch (xx) {
              return
            }
            for (var vx = arguments.length, Bx = new Array(vx > 1 ? vx - 1 : 0), ox = 1; ox < vx; ox++) Bx[ox - 1] = arguments[ox];
            Kx && (rx.DEBUG || Kx.POSTHOG_DEBUG || Ex) && !tH(Kx.console) && Kx.console && ("__rrweb_original__" in Kx.console[Hx] ? Kx.console[Hx].__rrweb_original__ : Kx.console[Hx])(xx, ...Bx)
          },
          debug() {
            for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
            Hx._log("debug", ...Ex)
          },
          info() {
            for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
            Hx._log("log", ...Ex)
          },
          warn() {
            for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
            Hx._log("warn", ...Ex)
          },
          error() {
            for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
            Hx._log("error", ...Ex)
          },
          critical() {
            for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
            console.error(xx, ...Hx)
          },
          uninitializedWarning(xx) {
            Hx.error(`You must initialize PostHog before calling ${xx}`)
          },
          createLogger: (Ex, Hx) => VB(`${xx} ${Ex}`, Hx)
        };
        return Hx
      },
      IB = VB("[PostHog.js]"),
      lB = IB.createLogger;

    function yB(xx, Ex) {
      GH(xx) && xx.forEach(Ex)
    }

    function UB(xx, Ex) {
      if (!nH(xx))
        if (GH(xx)) xx.forEach(Ex);
        else if ((xx => xx instanceof FormData)(xx)) xx.forEach(((xx, Hx) => Ex(xx, Hx)));
      else
        for (const Hx in xx) SH.call(xx, Hx) && Ex(xx[Hx], Hx)
    }
    const kB = function(xx) {
      for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
      for (const rx of Hx)
        for (const Ex in rx) void 0 !== rx[Ex] && (xx[Ex] = rx[Ex]);
      return xx
    };

    function MB(xx) {
      const Ex = Object.keys(xx);
      let Hx = Ex.length;
      const Kx = new Array(Hx);
      for (; Hx--;) Kx[Hx] = [Ex[Hx], xx[Ex[Hx]]];
      return Kx
    }
    const JB = function(xx) {
        return function() {
          try {
            for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
            return xx.apply(this, Hx)
          } catch (xx) {
            IB.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), IB.critical(xx)
          }
        }
      },
      eB = function(xx) {
        const Ex = {};
        return UB(xx, (function(xx, Hx) {
          (AH(xx) && xx.length > 0 || wH(xx)) && (Ex[Hx] = xx)
        })), Ex
      };

    function mB(xx) {
      const Ex = dr({}, xx);
      for (const Hx of ["name", "message", "stack", "cause", "errors"]) try {
        Hx in xx && (Ex[Hx] = xx[Hx])
      } catch (xx) {}
      return Ex
    }
    const LB = ["herokuapp.com", "vercel.app", "netlify.app"];

    function OB(xx) {
      const Ex = null == xx ? void 0 : xx.hostname;
      if (!AH(Ex)) return !1;
      const Hx = Ex.split(".").slice(-2).join(".");
      for (const Kx of LB)
        if (Hx === Kx) return !1;
      return !0
    }

    function WB(xx, Ex, Hx, Kx) {
      const {
        capture: rx = !1,
        passive: vx = !0
      } = null != Kx ? Kx : {};
      null == xx || xx.addEventListener(Ex, Hx, {
        capture: rx,
        passive: vx
      })
    }

    function iB(xx) {
      return "ph_toolbar_internal" === xx.name
    }
    const zB = xx => {
      if (sE) {
        try {
          const Ex = xx + "=",
            Hx = sE.cookie.split(";").filter((xx => xx.length));
          for (let xx = 0; Hx.length > xx; xx++) {
            let Kx = Hx[xx];
            for (;
              " " == Kx.charAt(0);) Kx = Kx.substring(1, Kx.length);
            if (0 === Kx.indexOf(Ex)) return decodeURIComponent(Kx.substring(Ex.length, Kx.length))
          }
        } catch (xx) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(xx) {
      return 0 > xx ? Math.ceil(xx) : Math.floor(xx)
    }), Number.isInteger || (Number.isInteger = function(xx) {
      return wH(xx) && isFinite(xx) && Math.floor(xx) === xx
    });
    var NB = class xx {
        constructor(xx) {
          if (this.bytes = xx, 16 !== xx.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Ex, Hx, Kx, rx) {
          if (!Number.isInteger(Ex) || !Number.isInteger(Hx) || !Number.isInteger(Kx) || !Number.isInteger(rx) || 0 > Ex || 0 > Hx || 0 > Kx || 0 > rx || Ex > 0xffffffffffff || Hx > 4095 || Kx > 1073741823 || rx > 4294967295) throw new RangeError("invalid field value");
          const vx = new Uint8Array(16);
          return vx[0] = Ex / Math.pow(2, 40), vx[1] = Ex / Math.pow(2, 32), vx[2] = Ex / Math.pow(2, 24), vx[3] = Ex / Math.pow(2, 16), vx[4] = Ex / 256, vx[5] = Ex, vx[6] = 112 | Hx >>> 8, vx[7] = Hx, vx[8] = 128 | Kx >>> 24, vx[9] = Kx >>> 16, vx[10] = Kx >>> 8, vx[11] = Kx, vx[12] = rx >>> 24, vx[13] = rx >>> 16, vx[14] = rx >>> 8, vx[15] = rx, new xx(vx)
        }
        toString() {
          let xx = "";
          for (let Ex = 0; this.bytes.length > Ex; Ex++) xx = xx + (this.bytes[Ex] >>> 4).toString(16) + (15 & this.bytes[Ex]).toString(16), 3 !== Ex && 5 !== Ex && 7 !== Ex && 9 !== Ex || (xx += "-");
          if (36 !== xx.length) throw new Error("Invalid UUIDv7 was generated");
          return xx
        }
        clone() {
          return new xx(this.bytes.slice(0))
        }
        equals(xx) {
          return 0 === this.compareTo(xx)
        }
        compareTo(xx) {
          for (let Ex = 0; 16 > Ex; Ex++) {
            const Hx = this.bytes[Ex] - xx.bytes[Ex];
            if (0 !== Hx) return Math.sign(Hx)
          }
          return 0
        }
      },
      CB = class {
        generate() {
          const xx = this.generateOrAbort();
          if (!tH(xx)) return xx;
          {
            this._timestamp = 0;
            const xx = this.generateOrAbort();
            if (tH(xx)) throw new Error("Could not generate UUID after timestamp reset");
            return xx
          }
        }
        generateOrAbort() {
          const xx = (() => {
            const xx = Date.now();
            return wH(xx) && isFinite(xx) ? Math.min(Math.max(Math.floor(xx), 0), 0xffffffffffff) : 0
          })();
          if (xx > this._timestamp) this._timestamp = xx, this._resetCounter();
          else {
            if (this._timestamp >= xx + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return NB.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new xo
        }
      };
    let sB = xx => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Ex = 0; xx.length > Ex; Ex++) xx[Ex] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return xx
    };
    zE && !tH(zE.crypto) && crypto.getRandomValues && (sB = xx => crypto.getRandomValues(xx));
    var xo = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (sB(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Eo;
    const Ho = () => Ko().toString(),
      Ko = () => (Eo || (Eo = new CB)).generate();
    let ro = "";
    const vo = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Bo = null;
    const oo = {
      _is_supported() {
        if (!QH(Bo)) return Bo;
        if (Bo = !1, sE) try {
          const xx = `__ph_cookie_support_${Ho()}`;
          oo._set(xx, "xyz"), Bo = '"xyz"' === zB(xx), oo._remove(xx)
        } catch (Kx) {
          Bo = !1
        }
        return Bo
      },
      _error(xx) {
        IB.error("cookieStore error: " + xx)
      },
      _get: zB,
      _parse(xx) {
        let Ex;
        try {
          Ex = JSON.parse(oo._get(xx)) || {}
        } catch (xx) {}
        return Ex
      },
      _set(xx, Ex, Hx, Kx, rx) {
        if (!sE) return !1;
        try {
          let vx = "",
            Bx = "";
          const ox = function(xx, Ex) {
            if (Ex) {
              let Ex = function(xx) {
                let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sE;
                if (ro) return ro;
                if (!Ex) return "";
                if (["localhost", "127.0.0.1"].includes(xx)) return "";
                const Hx = xx.split(".");
                let Kx = Math.min(Hx.length, 8);
                const rx = "dmn_chk_" + Ho();
                for (; !ro && Kx--;) {
                  const xx = Hx.slice(Kx).join("."),
                    vx = rx + "=1;domain=." + xx + ";path=/";
                  Ex.cookie = vx + ";max-age=3", Ex.cookie.includes(rx) && (Ex.cookie = vx + ";max-age=0", ro = xx)
                }
                return ro
              }(xx);
              if (!Ex) {
                const Hx = (xx => {
                  const Ex = xx.match(vo);
                  return Ex ? Ex[0] : ""
                })(xx);
                Hx !== Ex && IB.info("Warning: cookie subdomain discovery mismatch", Hx, Ex), Ex = Hx
              }
              return Ex ? "; domain=." + Ex : ""
            }
            return ""
          }(sE.location.hostname, Kx);
          if (Hx) {
            const xx = new Date;
            xx.setTime(xx.getTime() + 864e5 * Hx), vx = "; expires=" + xx.toUTCString()
          }
          rx && (Bx = "; secure");
          const fx = xx + "=" + encodeURIComponent(JSON.stringify(Ex)) + vx + "; SameSite=Lax; path=/" + ox + Bx;
          return fx.length > 3686.4 && IB.warn("cookieStore warning: large cookie, len=" + fx.length), sE.cookie = fx, !0
        } catch (xx) {
          return !1
        }
      },
      _remove(xx, Ex) {
        if ((null == sE ? void 0 : sE.cookie) && (!Ex || !QH(zB(xx)))) try {
          oo._set(xx, "", -1, Ex)
        } catch (xx) {
          return
        }
      }
    };
    let fo = null;
    const co = {
        _is_supported() {
          if (!QH(fo)) return fo;
          let xx = !0;
          if (tH(zE)) xx = !1;
          else try {
            const Ex = "__mplssupport__";
            co._set(Ex, "xyz"), '"xyz"' !== co._get(Ex) && (xx = !1), co._remove(Ex)
          } catch (rx) {
            xx = !1
          }
          return xx || IB.error("localStorage unsupported; falling back to cookie store"), fo = xx, xx
        },
        _error(xx) {
          IB.error("localStorage error: " + xx)
        },
        _get(xx) {
          try {
            return null == zE ? void 0 : zE.localStorage.getItem(xx)
          } catch (xx) {
            co._error(xx)
          }
          return null
        },
        _parse(xx) {
          try {
            return JSON.parse(co._get(xx)) || {}
          } catch (xx) {}
          return null
        },
        _set(xx, Ex) {
          try {
            return null == zE || zE.localStorage.setItem(xx, JSON.stringify(Ex)), !0
          } catch (xx) {
            co._error(xx)
          }
          return !1
        },
        _remove(xx) {
          try {
            null == zE || zE.localStorage.removeItem(xx)
          } catch (xx) {
            co._error(xx)
          }
        }
      },
      To = [jx, ox, Px, fx, dx, px, Tx, cx, Yx],
      po = [Ax, tx, Cx, sx, AE, tE, Dx, dE],
      ho = xx => xx + "_cpm",
      Po = ["__proto__", "constructor", "prototype"],
      Zo = xx => {
        if (!aH(xx)) return {};
        const Ex = {};
        return Object.keys(xx).forEach((Hx => {
          -1 === Po.indexOf(Hx) && (Ex[Hx] = xx[Hx])
        })), Ex
      },
      jo = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Hx = {};
        return [...po, ...Ex].forEach((Ex => {
          const Kx = xx[Ex];
          tH(Kx) || QH(Kx) || "" === Kx || (Hx[Ex] = Kx)
        })), Hx
      },
      Yo = xx => {
        let Ex = 5381,
          Hx = 2166136261;
        for (let Kx = 0; xx.length > Kx; Kx++) {
          const rx = xx.charCodeAt(Kx);
          Ex = 33 * Ex ^ rx, Hx = Math.imul(Hx ^ rx, 16777619)
        }
        return xx.length.toString(36) + "." + (Ex >>> 0).toString(36) + "." + (Hx >>> 0).toString(36)
      },
      So = (xx, Ex) => ({
        p: Ex,
        f: Yo(JSON.stringify(xx))
      }),
      Go = (xx, Ex) => {
        if (!Ex) return {
          properties: [],
          isValid: !1
        };
        try {
          const Hx = oo._parse(ho(xx)),
            Kx = (null == Hx ? void 0 : Hx.f) === Yo(Ex) && GH(Hx.p);
          return {
            properties: Kx ? Hx.p : [],
            isValid: Kx
          }
        } catch (xx) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      uo = (xx, Ex) => Ex + "|" + (oo._get(ho(xx)) || ""),
      ao = {},
      Ro = {
        _is_supported: () => !0,
        _error(xx) {
          IB.error("memoryStorage error: " + xx)
        },
        _get: xx => xx in ao ? ao[xx] : null,
        _parse: xx => xx in ao ? ao[xx] : null,
        _set: (xx, Ex) => (ao[xx] = Ex, !0),
        _remove(xx) {
          delete ao[xx]
        }
      };
    let to = null;
    const Ao = {
      _is_supported() {
        if (!QH(to)) return to;
        if (to = !0, tH(zE)) to = !1;
        else try {
          const xx = "__support__";
          Ao._set(xx, "xyz"), '"xyz"' !== Ao._get(xx) && (to = !1), Ao._remove(xx)
        } catch (Kx) {
          to = !1
        }
        return to
      },
      _error(xx) {
        IB.error("sessionStorage error: ", xx)
      },
      _get(xx) {
        try {
          return null == zE ? void 0 : zE.sessionStorage.getItem(xx)
        } catch (xx) {
          Ao._error(xx)
        }
        return null
      },
      _parse(xx) {
        try {
          return JSON.parse(Ao._get(xx)) || null
        } catch (xx) {}
        return null
      },
      _set(xx, Ex) {
        try {
          return null == zE || zE.sessionStorage.setItem(xx, JSON.stringify(Ex)), !0
        } catch (xx) {
          Ao._error(xx)
        }
        return !1
      },
      _remove(xx) {
        try {
          null == zE || zE.sessionStorage.removeItem(xx)
        } catch (xx) {
          Ao._error(xx)
        }
      }
    };
    var bo = class {
      constructor(xx) {
        this._instance = xx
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
      optInOut(xx) {
        this.sKx._set(this._storageKey, xx ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.sKx._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: xx,
          opt_out_capturing_cookie_prefix: Ex,
          consent_persistence_name: Hx
        } = this._instance.config;
        return Hx || (Ex ? Ex + xx : "__ph_opt_in_out_" + xx)
      }
      get _storedConsent() {
        const xx = this.sKx._get(this._storageKey);
        return kH(xx) ? 1 : hH(MH, xx) ? 0 : -1
      }
      get sKx() {
        const xx = this._config.opt_out_capturing_persistence_type,
          Ex = "localStorage" === xx ? co : oo,
          Hx = Ex._is_supported() ? Ex : Ro;
        if (!this._persistentStore || this._persistentStore !== Hx) {
          this._persistentStore = Hx;
          const Ex = "localStorage" === xx ? oo : co;
          Ex._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(kH(Ex._get(this._storageKey))), Ex._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == CE ? void 0 : CE.doNotTrack, null == CE ? void 0 : CE.msDoNotTrack, oH.doNotTrack, null == CE ? void 0 : CE.globalPrivacyControl].some((xx => kH(xx)))
      }
    };

    function Qo(xx, Ex) {
      var Hx;
      const Kx = null == xx || null === (Hx = xx.config) || void 0 === Hx ? void 0 : Hx.get_current_url;
      if (!uH(Kx)) return Ex;
      try {
        const xx = Kx(Ex);
        return AH(xx) && xx ? xx : Ex
      } catch (xx) {
        return IB.error("Error in get_current_url, falling back to window.location.href", xx), Ex
      }
    }

    function no(xx) {
      var Ex;
      return xx instanceof Element && ("__POSTHOG_TOOLBAR__" === xx.id || !!(null === (Ex = xx.closest) || void 0 === Ex ? void 0 : Ex.call(xx, ".toolbar-global-fade-container")))
    }

    function wo(xx) {
      return !!xx && 1 === xx.nodeType
    }

    function Do(xx, Ex) {
      return !!xx && !!xx.tagName && xx.tagName.toLowerCase() === Ex.toLowerCase()
    }

    function Fo(xx) {
      return !!xx && 3 === xx.nodeType
    }

    function Xo(xx) {
      return !!xx && 11 === xx.nodeType && wo(xx.host)
    }

    function qo(xx) {
      return xx ? PH(xx).split(/\s+/) : []
    }

    function go(xx, Ex) {
      const Hx = function(xx) {
        var Ex;
        const Hx = null == zE || null === (Ex = zE.location) || void 0 === Ex ? void 0 : Ex.href;
        return tH(Hx) ? void 0 : Qo(xx, Hx)
      }(Ex);
      return !!(Hx && xx && xx.some((xx => Hx.match(xx))))
    }

    function Vo(xx) {
      let Ex = "";
      switch (typeof xx.className) {
        case "string":
          Ex = xx.className;
          break;
        case "object":
          Ex = (xx.className && "baseVal" in xx.className ? xx.className.baseVal : null) || xx.getAttribute("class") || "";
          break;
        default:
          Ex = ""
      }
      return qo(Ex)
    }

    function Io(xx) {
      return nH(xx) ? null : PH(xx).split(/(\s+)/).filter((xx => jf(xx))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function yo(xx) {
      let Ex = "";
      return vf(xx) && !Bf(xx) && xx.childNodes && xx.childNodes.length && UB(xx.childNodes, (function(xx) {
        var Hx;
        Fo(xx) && xx.textContent && (Ex += null !== (Hx = Io(xx.textContent)) && void 0 !== Hx ? Hx : "")
      })), PH(Ex)
    }

    function Uo(xx) {
      var Ex;
      return tH(xx.target) ? xx.srcElement || null : (null === (Ex = xx.target) || void 0 === Ex ? void 0 : Ex.shadowRoot) ? xx.composedPath()[0] || null : xx.target || null
    }
    const ko = ["a", "button", "form", "input", "select", "textarea", "label"];

    function Mo(xx, Ex) {
      const Hx = xx.matches || xx.matchesSelector || xx.msMatchesSelector || xx.mozMatchesSelector || xx.webkitMatchesSelector || xx.oMatchesSelector;
      try {
        return !!Hx && Hx.call(xx, Ex)
      } catch (xx) {
        return !1
      }
    }

    function Jo(xx, Ex) {
      if (tH(Ex)) return !0;
      for (const Hx of xx)
        if (Ex.some((xx => Mo(Hx, xx)))) return !0;
      return !1
    }

    function eo(xx) {
      const Ex = xx.parentNode;
      return !(!Ex || !wo(Ex)) && Ex
    }
    const mo = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      Lo = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Oo = [...Lo, "+", "-", "\u2212", "\u2013"],
      Wo = Oo.length + 10,
      io = ["button", "a", "input", "select", "textarea", "label"],
      zo = ["button", "link", "tab", "menuitem", "option"],
      No = (xx, Ex) => /[a-z0-9]/i.test(Ex) ? hH(Oo, Ex) ? new RegExp(`\\b${Ex}\\b`).test(xx) : xx.includes(Ex) : xx === Ex,
      Co = xx => hH(io, xx.tagName.toLowerCase()) || hH(zo, (xx.getAttribute("role") || "").toLowerCase());

    function so(xx) {
      let Ex = "",
        Hx = "";
      const Kx = xx => {
        wo(xx) && vf(xx) && !Bf(xx) && (Ex += ` ${yo(xx)}`, Hx = Hx || xx.getAttribute("aria-label") || "", UB(xx.childNodes, Kx))
      };
      Kx(xx), Ex = PH(Ex.replace(/\s+/g, " "));
      const rx = (jf(Ex) ? Ex : "").toLowerCase(),
        vx = xx.getAttribute("aria-label") || (rx ? "" : Hx);
      return {
        safeText: rx,
        ariaLabel: PH(vx).toLowerCase()
      }
    }
    const xf = [".ph-no-rageclick", ".ph-no-capture"],
      Ef = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function Hf(xx, Ex) {
      if (!zE || Kf(xx)) return !1;
      let Hx, Kx, rx;
      var vx, Bx;
      if (FH(Ex) ? (Hx = !!Ex && xf, Kx = void 0, rx = !1) : (Hx = null !== (vx = null == Ex ? void 0 : Ex.css_selector_ignorelist) && void 0 !== vx ? vx : xf, Kx = null == Ex ? void 0 : Ex.content_ignorelist, rx = null !== (Bx = null == Ex ? void 0 : Ex.ignore_text_selection) && void 0 !== Bx && Bx), !1 === Hx) return !1;
      if (rx && function(xx) {
          return !(!xx || !wo(xx)) && (!!Do(xx, "textarea") || (Do(xx, "input") ? hH(Ef, (xx.getAttribute("type") || "").toLowerCase()) : function(xx) {
            var Ex;
            if (xx.isContentEditable) return !0;
            const Hx = null === (Ex = xx.getAttribute) || void 0 === Ex ? void 0 : Ex.call(xx, "contenteditable");
            return "true" === Hx || "" === Hx
          }(xx)))
        }(xx)) return !1;
      const {
        targetElementList: ox
      } = rf(xx, !1);
      return !(Kx && function(xx, Ex) {
        let Hx, {
          safeText: Kx,
          ariaLabel: rx
        } = Ex;
        if (!0 === xx) Hx = Lo;
        else {
          if (!GH(xx)) return !1;
          if (xx.length > Wo) return IB.error(`[PostHog] content_ignorelist array cannot exceed ${Wo} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Hx = xx.map((xx => xx.toLowerCase()))
        }
        return Hx.some((xx => No(Kx, xx) || No(rx, xx)))
      }(Kx, function(xx, Ex) {
        for (const Hx of Ex)
          if (Co(Hx)) return so(Hx);
        for (const Hx of Ex) {
          try {
            if ("pointer" !== (null == zE ? void 0 : zE.getComputedStyle(Hx).getPropertyValue("cursor"))) break
          } catch (xx) {
            break
          }
          const Ex = so(Hx);
          if (Ex.safeText || Ex.ariaLabel) return Ex
        }
        return so(xx)
      }(xx, ox)) || Jo(ox, Hx))
    }
    const Kf = xx => !xx || Do(xx, "html") || !wo(xx),
      rf = (xx, Ex) => {
        if (!zE || Kf(xx)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Hx = !1;
        const Kx = [xx];
        let rx = xx;
        for (; rx.parentNode && !Do(rx, "body");) {
          if (Xo(rx.parentNode)) {
            Kx.push(rx.parentNode.host), rx = rx.parentNode.host;
            continue
          }
          const vx = eo(rx);
          if (!vx) break;
          if (Ex || ko.indexOf(vx.tagName.toLowerCase()) > -1) Hx = !0;
          else try {
            const xx = zE.getComputedStyle(vx);
            xx && "pointer" === xx.getPropertyValue("cursor") && (Hx = !0)
          } catch (xx) {}
          Kx.push(vx), rx = vx
        }
        return {
          parentIsUsefulElement: Hx,
          targetElementList: Kx
        }
      };

    function vf(xx) {
      const Ex = new Set;
      let Hx = 0;
      for (let vx = xx; vx.parentNode && !Do(vx, "body"); vx = vx.parentNode) {
        if (Hx++ >= 1e3 || Ex.has(vx)) return !1;
        Ex.add(vx);
        const xx = Vo(vx);
        if (hH(xx, "ph-sensitive") || hH(xx, "ph-no-capture")) return !1
      }
      if (hH(Vo(xx), "ph-include")) return !0;
      const Kx = xx.type || "";
      if (AH(Kx)) switch (Kx.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const rx = xx.name || xx.id || "";
      return !AH(rx) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(rx.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Bf(xx) {
      return !!(Do(xx, "input") && !["button", "checkbox", "submit", "reset"].includes(xx.type) || Do(xx, "select") || Do(xx, "textarea") || "true" === xx.getAttribute("contenteditable"))
    }
    const of = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"), ff = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g, Tf = [16, 15, 14, 13], pf = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"), hf = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"), Pf = /[0-9A-Za-z_]/;

    function Zf(xx) {
      let Ex = 0,
        Hx = !1;
      for (let Kx = xx.length - 1; Kx >= 0; Kx--) {
        let rx = xx.charCodeAt(Kx) - 48;
        Hx && (rx *= 2, rx > 9 && (rx -= 9)), Ex += rx, Hx = !Hx
      }
      return Ex % 10 == 0
    }

    function jf(xx) {
      let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (nH(xx)) return !1;
      if (AH(xx)) {
        if (xx = PH(xx), Ex ? of.test((xx || "").replace(/[- ]/g, "")) : function(xx) {
            let Ex;
            for (ff.lastIndex = 0; Ex = ff.exec(xx);) {
              const xx = Ex[2];
              if (!xx) continue;
              const Hx = xx.replace(/[- ]/g, "");
              for (let Ex = 0; Hx.length > Ex; Ex++)
                for (const xx of Tf) {
                  const Kx = Ex + xx;
                  if (Hx.length >= Kx) {
                    const xx = Hx.slice(Ex, Kx);
                    if (of.test(xx) && Zf(xx)) return !0
                  }
                }
            }
            return !1
          }(xx)) return !1;
        if (Ex ? pf.test(xx) : function(xx) {
            let Ex;
            for (hf.lastIndex = 0; Ex = hf.exec(xx);) {
              const xx = Ex[1],
                Hx = Ex[3];
              if (!(xx && Hx && Pf.test(xx) && Pf.test(Hx))) return !0
            }
            return !1
          }(xx)) return !1
      }
      return !0
    }

    function Yf(xx) {
      let Ex = yo(xx);
      return Ex = `${Ex} ${Sf(xx)}`.trim(), jf(Ex) ? Ex : ""
    }

    function Sf(xx) {
      let Ex = "";
      return xx && xx.childNodes && xx.childNodes.length && UB(xx.childNodes, (function(xx) {
        var Hx;
        if (xx && "span" === (null === (Hx = xx.tagName) || void 0 === Hx ? void 0 : Hx.toLowerCase())) try {
          const Hx = yo(xx);
          Ex = `${Ex} ${Hx}`.trim(), xx.childNodes && xx.childNodes.length && (Ex = `${Ex} ${Sf(xx)}`.trim())
        } catch (xx) {
          IB.error("[AutoCapture]", xx)
        }
      })), Ex
    }

    function df(xx) {
      return xx.replace(/"|\\"/g, '\\"')
    }

    function Gf(xx) {
      const Ex = xx.attr__class;
      if (Ex) return GH(Ex) ? Ex : qo(Ex)
    }
    const uf = lB("[Dead Clicks]"),
      af = () => !0,
      Rf = xx => {
        var Ex;
        const Hx = !!(null === (Ex = xx.instance.persistence) || void 0 === Ex ? void 0 : Ex.get_property(kx)),
          Kx = xx.instance.config.capture_dead_clicks;
        return FH(Kx) ? Kx : !!aH(Kx) || Hx
      };
    var tf = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(xx, Ex, Hx) {
        this.instance = xx, this.isEnabled = Ex, this.onCapture = Hx, this.startIfEnabledOrStop()
      }
      onRemoteConfig(xx) {
        if (!xx.ok) return;
        const Ex = xx.config;
        "captureDeadClicks" in Ex && (this.instance.persistence && this.instance.persistence.register({
          [kx]: Ex.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(xx) {
        var Ex, Hx, Kx;
        (null === (Ex = oH.__PosthogExtensions__) || void 0 === Ex ? void 0 : Ex.initDeadClicksAutocapture) ? xx(): null === (Hx = oH.__PosthogExtensions__) || void 0 === Hx || null === (Kx = Hx.loadExternalDependency) || void 0 === Kx || Kx.call(Hx, this.instance, "dead-clicks-autocapture", (Ex => {
          Ex ? uf.error("failed to load script", Ex) : xx()
        }))
      }
      _start() {
        var xx;
        if (sE) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (xx = oH.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.initDeadClicksAutocapture)) {
            const xx = aH(this.instance.config.capture_dead_clicks) ? dr({}, this.instance.config.capture_dead_clicks) : {};
            xx.__onCapture = this.onCapture, this.onCapture && (xx.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = oH.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, xx), this._lazyLoadedDeadClicksAutocapture.start(sE), uf.info("starting...")
          }
        } else uf.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, uf.info("stopping..."))
      }
    };
    const Af = lB("[SegmentIntegration]");

    function bf(xx, Ex) {
      let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Kx = xx.config.segment;
      if (!Kx) return Ex();
      const {
        analytics: rx,
        filterProperties: vx
      } = (xx => uH(xx.register))(Bx = Kx) ? {
        analytics: Bx
      } : Bx;
      var Bx;
      ! function(xx, Ex, Hx, Kx) {
        const rx = Ex => {
            const rx = () => Ex.anonymousId() || Ho();
            xx.config.get_device_id = rx, Kx && Ex.id() && (xx.register({
              distinct_id: Ex.id(),
              $device_id: rx()
            }), xx.persistence.set_property(dE, JE)), Hx(Kx ? void 0 : Ex.anonymousId() || void 0)
          },
          vx = Ex.user();
        "then" in vx && uH(vx.then) ? vx.then(rx) : rx(vx)
      }(xx, rx, (Hx => {
        rx.register(function(xx, Ex) {
          let {
            filterProperties: Hx
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Af.warn("This browser does not have Promise support, and can not use the segment integration");
          const Kx = (Kx, rx) => {
            if (!rx) return Kx;
            const vx = !!Ex && Kx.event.anonymousId === Ex && !Kx.event.userId;
            vx || Kx.event.userId || Kx.event.anonymousId === xx.get_distinct_id() || (Af.info("No userId set, resetting PostHog"), xx.reset()), vx || (Ex = void 0), Kx.event.userId && Kx.event.userId !== xx.get_distinct_id() && (Af.info("UserId set, identifying with PostHog"), xx.identify(Kx.event.userId));
            let Bx = xx.calculateEventProperties(rx, Kx.event.properties);
            if (!nH(Hx)) {
              const xx = Kx.event.properties || {},
                Ex = {};
              for (const Hx of Object.keys(Bx)) SH.call(xx, Hx) || (Ex[Hx] = Bx[Hx]);
              const rx = ((xx, Ex) => {
                const Hx = GH(xx) ? xx : [xx];
                let Kx = dr({}, Ex);
                for (const rx of Hx) try {
                  if (Kx = rx(Kx), nH(Kx)) return null
                } catch (xx) {
                  return Af.error("Error in Segment filterProperties:", xx), null
                }
                return Kx
              })(Hx, Ex);
              if (nH(rx)) return Kx;
              Bx = rx
            }
            return Kx.event.properties = Object.assign({}, Bx, Kx.event.properties), Kx
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: xx => Kx(xx, xx.event.event),
            page: xx => Kx(xx, LE),
            identify: xx => Kx(xx, WE),
            screen: xx => Kx(xx, "$screen")
          }
        }(xx, Hx, {
          filterProperties: vx
        })).then((() => {
          Ex()
        }), (xx => {
          Af.error("Failed to register the Segment integration", xx), Ex()
        }))
      }), Hx)
    }
    const Qf = "posthog-js";

    function nf(xx) {
      let {
        organization: Ex,
        projectId: Hx,
        prefix: Kx,
        severityAllowList: rx = ["error"],
        sendExceptionsToPostHog: vx = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Bx => {
        var ox, fx, cx, Tx, px;
        if ("*" !== rx && !rx.includes(Bx.level) || !xx.__loaded) return Bx;
        Bx.tags || (Bx.tags = {});
        const hx = xx.requestRouter.endpointFor("ui", `/project/${xx.config.token}/person/${xx.get_distinct_id()}`);
        Bx.tags["PostHog Person URL"] = hx, xx.sessionRecordingStarted() && (Bx.tags["PostHog Recording URL"] = xx.get_session_replay_url({
          withTimestamp: !0
        }));
        const Px = (null === (ox = Bx.exception) || void 0 === ox ? void 0 : ox.values) || [],
          Zx = Px.map((xx => dr(dr({}, xx), {}, {
            stacktrace: xx.stacktrace ? dr(dr({}, xx.stacktrace), {}, {
              type: "raw",
              frames: (xx.stacktrace.frames || []).map((xx => dr(dr({}, xx), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          jx = {
            $exception_message: (null === (fx = Px[0]) || void 0 === fx ? void 0 : fx.value) || Bx.message,
            $exception_type: null === (cx = Px[0]) || void 0 === cx ? void 0 : cx.type,
            $exception_level: Bx.level,
            $exception_list: Zx,
            $sentry_event_id: Bx.event_id,
            $sentry_exception: Bx.exception,
            $sentry_exception_message: (null === (Tx = Px[0]) || void 0 === Tx ? void 0 : Tx.value) || Bx.message,
            $sentry_exception_type: null === (px = Px[0]) || void 0 === px ? void 0 : px.type,
            $sentry_tags: Bx.tags
          };
        var Yx;
        return Ex && Hx && (jx.$sentry_url = (Kx || "https://sentry.io/organizations/") + Ex + "/issues/?project=" + Hx + "&query=" + Bx.event_id), vx && (null === (Yx = xx.exceptions) || void 0 === Yx || Yx.sendExceptionEvent(jx)), Bx
      }
    }
    var wf = class {
        constructor(xx, Ex, Hx, Kx, rx, vx) {
          this.name = Qf, this.setupOnce = function(Bx) {
            Bx(nf(xx, {
              organization: Ex,
              projectId: Hx,
              prefix: Kx,
              severityAllowList: rx,
              sendExceptionsToPostHog: null == vx || vx
            }))
          }
        }
      },
      Df = class {
        constructor(xx) {
          this._onSessionIdChange = (xx, Ex, Hx) => {
            Hx && (Hx.noSessionId || Hx.activityTimeout || Hx.sessionPastMaximumLength || Hx.crossTabAdoption) && (IB.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: xx,
              changeReason: Hx
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = xx, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var xx;
          this._unsubscribeSessionId = null === (xx = this._instance.sessionManager) || void 0 === xx ? void 0 : xx.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var xx;
          null === (xx = this._unsubscribeSessionId) || void 0 === xx || xx.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(xx, Ex) {
          var Hx;
          const Kx = this._previousPageViewProperties(xx, Ex);
          return this._currentPageview = {
            pathname: null !== (Hx = null == zE ? void 0 : zE.location.pathname) && void 0 !== Hx ? Hx : "",
            pageViewId: Ex,
            timestamp: xx
          }, this._instance.scrollManager.resetContext(), Kx
        }
        doPageLeave(xx) {
          var Ex;
          return this._previousPageViewProperties(xx, null === (Ex = this._currentPageview) || void 0 === Ex ? void 0 : Ex.pageViewId)
        }
        doEvent() {
          var xx;
          return {
            $pageview_id: null === (xx = this._currentPageview) || void 0 === xx ? void 0 : xx.pageViewId
          }
        }
        _previousPageViewProperties(xx, Ex) {
          const Hx = this._currentPageview;
          if (!Hx) return {
            $pageview_id: Ex
          };
          let Kx = {
            $pageview_id: Ex,
            $prev_pageview_id: Hx.pageViewId
          };
          const rx = this._instance.scrollManager.getContext();
          if (rx && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: xx,
              lastScrollY: Ex,
              maxScrollY: Hx,
              maxContentHeight: vx,
              lastContentY: Bx,
              maxContentY: ox
            } = rx;
            if (!(tH(xx) || tH(Ex) || tH(Hx) || tH(vx) || tH(Bx) || tH(ox))) {
              xx = Math.ceil(xx), Ex = Math.ceil(Ex), Hx = Math.ceil(Hx), vx = Math.ceil(vx), Bx = Math.ceil(Bx), ox = Math.ceil(ox);
              const rx = xx > 1 ? WH(Ex / xx, 0, 1, IB) : 1,
                fx = xx > 1 ? WH(Hx / xx, 0, 1, IB) : 1,
                cx = vx > 1 ? WH(Bx / vx, 0, 1, IB) : 1,
                Tx = vx > 1 ? WH(ox / vx, 0, 1, IB) : 1;
              Kx = kB(Kx, {
                $prev_pageview_last_scroll: Ex,
                $prev_pageview_last_scroll_percentage: rx,
                $prev_pageview_max_scroll: Hx,
                $prev_pageview_max_scroll_percentage: fx,
                $prev_pageview_last_content: Bx,
                $prev_pageview_last_content_percentage: cx,
                $prev_pageview_max_content: ox,
                $prev_pageview_max_content_percentage: Tx
              })
            }
          }
          return Hx.pathname && (Kx.$prev_pageview_pathname = Hx.pathname), Hx.timestamp && (Kx.$prev_pageview_duration = (xx.getTime() - Hx.timestamp.getTime()) / 1e3), Kx
        }
      };
    const Ff = ["flags", "surveys"],
      Xf = {
        [Rx]: {
          exposure: "hidden"
        },
        [Qx]: {
          exposure: "hidden"
        },
        [nx]: {
          exposure: "hidden"
        },
        [qx]: {
          exposure: "hidden"
        },
        [Dx]: {
          exposure: "hidden"
        },
        [Xx]: {
          exposure: "hidden"
        },
        [gx]: {
          exposure: "event"
        },
        [Vx]: {
          exposure: "hidden"
        },
        [Jx]: {
          exposure: "hidden"
        },
        [Ix]: {
          exposure: "event"
        },
        [lx]: {
          exposure: "hidden"
        },
        [yx]: {
          exposure: "event"
        },
        [Ux]: {
          exposure: "event"
        },
        [kx]: {
          exposure: "event"
        },
        [Mx]: {
          exposure: "hidden"
        },
        [ex]: {
          exposure: "event"
        },
        [mx]: {
          exposure: "hidden"
        },
        [Lx]: {
          exposure: "hidden"
        },
        [Cx]: {
          exposure: "hidden"
        },
        [sx]: {
          exposure: "event"
        },
        [Ox]: {
          exposure: "event",
          shouldSkipFromEventProperties: xx => QH(xx)
        },
        [xE]: {
          exposure: "event"
        },
        [EE]: {
          exposure: "event"
        },
        [HE]: {
          exposure: "event"
        },
        [KE]: {
          exposure: "event"
        },
        [rE]: {
          exposure: "hidden"
        },
        [Px]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ox]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Bx]: {
          exposure: "hidden"
        },
        [fx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [dx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [px]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [hx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Gx]: {
          exposure: "hidden"
        },
        [ux]: {
          exposure: "hidden"
        },
        [jx]: {
          exposure: "hidden"
        },
        [Zx]: {
          exposure: "hidden"
        },
        [BE]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [oE]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [fE]: {
          exposure: "event"
        },
        [cE]: {
          exposure: "hidden"
        },
        [TE]: {
          exposure: "hidden"
        },
        [pE]: {
          exposure: "hidden"
        },
        [hE]: {
          exposure: "hidden"
        },
        [PE]: {
          exposure: "hidden"
        },
        [ZE]: {
          exposure: "event"
        },
        [jE]: {
          exposure: "event"
        },
        [YE]: {
          exposure: "event"
        },
        [SE]: {
          exposure: "event"
        },
        [Yx]: {
          exposure: "hidden"
        },
        [Sx]: {
          exposure: "hidden"
        },
        [vE]: {
          exposure: "event"
        },
        [cx]: {
          exposure: "hidden"
        },
        [Tx]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [dE]: {
          exposure: "hidden"
        },
        [GE]: {
          exposure: "hidden"
        },
        [uE]: {
          exposure: "hidden"
        },
        [aE]: {
          exposure: "hidden"
        },
        [RE]: {
          exposure: "hidden"
        },
        [tE]: {
          exposure: "hidden"
        },
        [AE]: {
          exposure: "hidden"
        },
        [Wx]: {
          exposure: "event"
        },
        [ix]: {
          exposure: "event"
        },
        [zx]: {
          exposure: "event"
        },
        [Nx]: {
          exposure: "event"
        },
        [nE]: {
          exposure: "event"
        },
        [wE]: {
          exposure: "event"
        },
        [DE]: {
          exposure: "hidden"
        },
        [FE]: {
          exposure: "hidden"
        },
        [XE]: {
          exposure: "hidden"
        },
        [qE]: {
          exposure: "hidden"
        },
        [gE]: {
          exposure: "hidden"
        },
        [VE]: {
          exposure: "hidden"
        },
        [IE]: {
          exposure: "hidden"
        },
        [lE]: {
          exposure: "hidden"
        },
        [yE]: {
          exposure: "hidden"
        },
        [UE]: {
          exposure: "event"
        }
      },
      qf = [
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
      gf = xx => {
        const Ex = Xf[xx];
        if (Ex) return Ex;
        for (const [Hx, Kx] of qf)
          if (0 === xx.indexOf(Hx)) return Kx
      };

    function Vf() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Kx) {
        return
      }
    }
    const If = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Kx) {
          return !1
        }
      },
      lf = (xx, Ex) => xx >= Ex && If(),
      yf = (xx, Ex, Hx, Kx) => {
        if (0 === xx) {
          if (If()) {
            const xx = Ex + 1;
            return xx === Hx && Kx(), xx
          }
          return Ex
        }
        return 0
      },
      Uf = (xx, Ex) => {
        try {
          let Hx;
          return JSON.stringify(xx, ((xx, Ex) => {
            var Kx;
            return IH(Ex) ? (null !== (Kx = Hx) && void 0 !== Kx || (Hx = new WeakMap), Hx.has(Ex) || Hx.set(Ex, mB(Ex)), Hx.get(Ex)) : "bigint" == typeof Ex ? Ex.toString() : Ex
          }), Ex)
        } catch (Ex) {
          return jH(xx)
        }
      },
      kf = xx => {
        const Ex = null == sE ? void 0 : sE.createElement("a");
        return tH(Ex) ? null : (Ex.href = xx, Ex)
      },
      Mf = function(xx, Ex) {
        const Hx = ((xx.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Kx;
        for (let rx = 0; Hx.length > rx; rx++) {
          const xx = Hx[rx].split("=");
          if (xx[0] === Ex) {
            Kx = xx;
            break
          }
        }
        if (!GH(Kx) || 2 > Kx.length) return "";
        {
          let xx = Kx[1];
          try {
            xx = decodeURIComponent(xx)
          } catch (Ex) {
            IB.error("Skipping decoding for malformed query param: " + xx)
          }
          return xx.replace(/\+/g, " ")
        }
      },
      Jf = function(xx, Ex, Hx) {
        if (!xx || !Ex || !Ex.length) return xx;
        const Kx = xx.split("#"),
          rx = Kx[1],
          vx = (Kx[0] || "").split("?"),
          Bx = vx[1],
          ox = vx[0],
          fx = (Bx || "").split("&"),
          cx = [];
        for (let px = 0; fx.length > px; px++) {
          const xx = fx[px].split("=");
          GH(xx) && (Ex.includes(xx[0]) ? cx.push(xx[0] + "=" + Hx) : cx.push(fx[px]))
        }
        let Tx = ox;
        return null != Bx && (Tx += "?" + cx.join("&")), null != rx && (Tx += "#" + rx), Tx
      },
      ef = function(xx, Ex) {
        const Hx = xx.match(new RegExp(Ex + "=([^&]*)"));
        return Hx ? Hx[1] : null
      },
      mf = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Lf = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...mf],
      Of = "<masked>",
      Wf = ["li_fat_id"];

    function zf(xx, Ex, Hx) {
      if (!sE) return {};
      const Kx = Ex ? [...mf, ...Hx || []] : [],
        rx = Nf(Jf(sE.URL, Kx, Of), xx),
        vx = function() {
          const xx = {};
          return UB(Wf, (function(Ex) {
            const Hx = zB(Ex);
            xx[Ex] = Hx || null
          })), xx
        }();
      return kB(vx, rx)
    }

    function Nf(xx, Ex) {
      const Hx = Lf.concat(Ex || []),
        Kx = {};
      return UB(Hx, (function(Ex) {
        const Hx = Mf(xx, Ex);
        Kx[Ex] = Hx || null
      })), Kx
    }

    function Cf(xx) {
      const Ex = function(xx) {
          return xx ? 0 === xx.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === xx.search("https?://(.*)bing.com") ? "bing" : 0 === xx.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === xx.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(xx),
        Hx = "yahoo" != Ex ? "q" : "p",
        Kx = {};
      if (!QH(Ex)) {
        Kx.$search_engine = Ex;
        const xx = sE ? Mf(sE.referrer, Hx) : "";
        xx.length && (Kx.ph_keyword = xx)
      }
      return Kx
    }

    function sf() {
      return navigator.language || navigator.userLanguage
    }

    function xc() {
      const xx = sf();
      return "string" == typeof xx ? xx.split("-")[0] : void 0
    }
    const Ec = "$direct";

    function Hc() {
      return (null == sE ? void 0 : sE.referrer) || Ec
    }

    function Kc(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Kx = xx ? [...mf, ...Ex || []] : [],
        rx = Hx ? Tr(null == xH ? void 0 : xH.href) : null == xH ? void 0 : xH.href,
        vx = null == rx ? void 0 : rx.substring(0, 1e3);
      return {
        r: Hc().substring(0, 1e3),
        u: vx ? Jf(vx, Kx, Of) : void 0
      }
    }

    function rc(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Hx;
      const {
        r: Kx,
        u: rx
      } = xx, vx = Ex ? Tr(rx) : rx, Bx = {
        $referrer: Kx,
        $referring_domain: null == Kx ? void 0 : Kx == Ec ? Ec : null === (Hx = kf(Kx)) || void 0 === Hx ? void 0 : Hx.host
      };
      if (vx) {
        Bx.$current_url = vx;
        const xx = kf(vx);
        Bx.$host = null == xx ? void 0 : xx.host, Bx.$pathname = null == xx ? void 0 : xx.pathname;
        const Ex = Nf(vx);
        kB(Bx, Ex)
      }
      if (Kx) {
        const xx = Cf(Kx);
        kB(Bx, xx)
      }
      return Bx
    }

    function vc() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Kx) {
        return
      }
    }
    const Bc = {
        flags: Tx,
        surveys: oE
      },
      oc = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      fc = xx => `${xx}_cookie_identity_change_pending`,
      cc = xx => {
        let Ex = "",
          Hx = 0;
        for (const Kx of xx) {
          const xx = encodeURIComponent(JSON.stringify(Kx).slice(1, -1)).length;
          if (Hx + xx > 1e3) break;
          Ex += Kx, Hx += xx
        }
        return Ex
      },
      Tc = "main",
      pc = [Px, ox, fx, dx, px, Tx, hx, jx],
      hc = xx => -1 !== pc.indexOf(xx),
      Pc = [Dx, Xx],
      Zc = xx => -1 !== Pc.indexOf(xx),
      jc = (xx, Ex) => {
        try {
          return JSON.stringify(xx) === JSON.stringify(Ex)
        } catch (vx) {
          return xx === Ex
        }
      },
      Yc = xx => {
        if (!xx) return {};
        const Ex = JSON.parse(xx);
        return aH(Ex) ? Ex : {}
      },
      Sc = (xx, Ex) => {
        UB(xx, ((Hx, Kx) => {
          const rx = gf(Kx);
          rx && "event" !== rx.exposure || {}.hasOwnProperty.call(Ex, Kx) || delete xx[Kx]
        }))
      };
    var dc = class {
      constructor(xx, Ex) {
        let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !xx.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = xx, this._ownsSplitStorage = Hx, this.props = {}, this._campaign_params_url = void 0, this._name = (xx => {
            let Ex = "";
            return xx.token && (Ex = xx.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), xx.persistence_name ? "ph_" + xx.persistence_name : "ph_" + Ex + "_posthog"
          })(xx), this._disabled = xx.disable_persistence || !!Ex, this.sKx = this._buildStorage(xx), this._splitStorage = this._resolveSplitStorage(xx), this.load(Kx), this._markLoadedCrossTabFeatureFlagChangesPending(), xx.debug && IB.info("Persistence loaded", xx.persistence, dr({}, this.props)), this.update_config(xx, xx, Ex), this.save(), zE) {
          const xx = () => this.flush();
          WB(zE, "beforeunload", xx, {
            capture: !1
          }), WB(zE, "pagehide", xx, {
            capture: !1
          }), this._onStorage = xx => {
            if (this._splitStorageEligible && (!xx.storageArea || xx.storageArea === (null == zE ? void 0 : zE.localStorage)) && xx.key)
              if (xx.key !== this._name) {
                if (this._splitStorage) {
                  const Ex = Ff.find((Ex => xx.key === this._groupEntryName(Ex)));
                  Ex && this._syncCrossTabFeatureFlagProperties(xx.key, Ex)
                }
              } else this._syncCrossTabFeatureFlagProperties(xx.key, Tc)
          }, WB(zE, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(xx) {
        Object.entries(xx).forEach((xx => {
          let [Ex, Hx] = xx;
          const Kx = this._pendingCrossTabFeatureFlagChanges.get(Ex);
          if (!hc(Ex) || !0 === Kx) return;
          if (!0 === Hx) return void this._setCrossTabFeatureFlagChangesPending(Ex, !0);
          const rx = new Set(Kx || []);
          Hx.forEach((xx => rx.add(xx))), rx.size && this._setCrossTabFeatureFlagChangesPending(Ex, rx)
        }))
      }
      onCrossTabFeatureFlagChange(xx) {
        return this._crossTabFeatureFlagHandlers.add(xx), () => this._crossTabFeatureFlagHandlers.delete(xx)
      }
      destroy() {
        this._onStorage && zE && (zE.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(xx, Ex) {
        let Hx, Kx, rx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Kx = co._get(xx), QH(Kx)) {
            const xx = this._slotWriteState(Ex);
            return xx.storageValue = null, Ex !== Tc && (xx.persisted = !1), !1
          }
          Hx = Yc(Kx)
        } catch (xx) {
          return !1
        }
        const vx = Ex === Tc ? Hx : co._parse(this._name);
        if (vx && this._hasCrossTabFeatureFlagIdentityMismatch(vx)) return !1;
        const Bx = this._mergeCrossTabFeatureFlagProperties(Hx, Ex, rx);
        return Ex === Tc && this._splitStorage && !jc(this._partitionProps().main, Hx) || this._rememberCrossTabStorageFingerprint(Hx, Ex, !0, Kx), Bx
      }
      _hasCrossTabFeatureFlagIdentityMismatch(xx) {
        const Ex = this.props[tx],
          Hx = xx[tx];
        return !tH(Ex) && !tH(Hx) && Ex !== Hx
      }
      _rememberCrossTabStorageFingerprint(xx, Ex, Hx, Kx) {
        const rx = this._slotWriteState(Ex);
        rx.storageValue = Kx, Ex !== Tc && (rx.persisted = Hx);
        try {
          rx.fingerprint = this._entryFingerprint(xx, Ex)
        } catch (xx) {
          rx.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(xx, Ex, Hx) {
        let Kx = !1;
        return pc.forEach((Hx => {
          var rx;
          const vx = null === (rx = gf(Hx)) || void 0 === rx ? void 0 : rx.storageGroup;
          if (Ex === Tc && this._splitStorage && vx || Ex !== Tc && vx !== Ex) return;
          const Bx = Hx in xx,
            ox = this._mergePendingCrossTabFeatureFlagChanges(Hx, Bx ? xx[Hx] : void 0),
            fx = this._pendingCrossTabFeatureFlagChanges.has(Hx) ? Hx in this.props : Bx;
          fx === Hx in this.props && jc(ox, this.props[Hx]) || (fx ? this._setProp(Hx, ox, !1) : this._deleteProp(Hx, !1), Kx = !0)
        })), Kx && Hx && this._crossTabFeatureFlagHandlers.forEach((xx => xx())), Kx
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const xx = co._get(this._name),
            Ex = this._slotWriteState(Tc);
          let Hx, Kx = !1,
            rx = !1;
          if (xx !== Ex.storageValue)
            if (QH(xx)) Ex.storageValue = null;
            else {
              if (Hx = Yc(xx), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Hx), this._crossTabFeatureFlagIdentityMismatch) return !1;
              rx = this._mergeCrossTabFeatureFlagProperties(Hx, Tc, !1), !this._splitStorage || jc(this._partitionProps().main, Hx) ? this._rememberCrossTabStorageFingerprint(Hx, Tc, !0, xx) : Ex.storageValue = xx, Kx = !0
            } return this._splitStorage && Ff.forEach((xx => {
            const Ex = co._get(this._groupEntryName(xx)),
              vx = this._slotWriteState(xx),
              Bx = Hx || {},
              ox = Kx && pc.some((Ex => {
                var Hx;
                return (null === (Hx = gf(Ex)) || void 0 === Hx ? void 0 : Hx.storageGroup) === xx && Ex in Bx
              }));
            if (Ex === vx.storageValue && !ox) return;
            if (QH(Ex)) return vx.storageValue = null, vx.persisted = !1, void(ox && (rx = this._mergeCrossTabFeatureFlagProperties(Bx, xx, !1) || rx));
            const fx = Yc(Ex);
            rx = this._mergeCrossTabFeatureFlagProperties(fx, xx, !1) || rx, this._rememberCrossTabStorageFingerprint(fx, xx, !0, Ex)
          })), rx
        } catch (Kx) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(xx, Ex) {
        this._pendingCrossTabFeatureFlagChanges.set(xx, Ex);
        const Hx = gf(xx);
        (null == Hx ? void 0 : Hx.volatile) || (this._slotWriteState((this._splitStorage ? null == Hx ? void 0 : Hx.storageGroup : void 0) || Tc).fingerprint = void 0, this._markGroupDirty(xx))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        pc.forEach((xx => this._pendingCrossTabFeatureFlagChanges.set(xx, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const xx = co._get(this._name),
            Ex = Yc(xx);
          this._slotWriteState(Tc).storageValue = xx, pc.forEach((xx => {
            var Hx;
            const Kx = this._splitStorage ? null === (Hx = gf(xx)) || void 0 === Hx ? void 0 : Hx.storageGroup : void 0,
              rx = Kx ? co._get(this._groupEntryName(Kx)) : null;
            if (Kx) {
              const xx = this._slotWriteState(Kx);
              xx.storageValue = rx, xx.persisted = !QH(rx)
            }
            const vx = Kx && !QH(rx) ? Yc(rx) : Ex;
            xx in this.props ? this._markPendingCrossTabFeatureFlagChanges(xx, vx[xx], this.props[xx]) : xx in vx && this._setCrossTabFeatureFlagChangesPending(xx, !0)
          }))
        } catch (Kx) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(xx, Ex) {
        const Hx = this._pendingCrossTabFeatureFlagChanges.get(xx);
        if (!Hx) return Ex;
        if (!0 === Hx) return this.props[xx];
        if ("$active_feature_flags" === xx) {
          const Kx = new Set(GH(Ex) ? Ex : []),
            rx = new Set(GH(this.props[xx]) ? this.props[xx] : []);
          return Hx.forEach((xx => rx.has(xx) ? Kx.add(xx) : Kx.delete(xx))), Array.from(Kx)
        }
        const Kx = aH(Ex) ? dr({}, Ex) : {},
          rx = aH(this.props[xx]) ? this.props[xx] : {};
        return Hx.forEach((xx => {
          xx in rx ? Kx[xx] = rx[xx] : delete Kx[xx]
        })), Kx
      }
      _markPendingCrossTabFeatureFlagChanges(xx, Ex, Hx) {
        if (!hc(xx)) return;
        const Kx = this._pendingCrossTabFeatureFlagChanges.get(xx);
        if (!0 === Kx) return;
        let rx = Ex;
        if (this._splitStorageEligible) try {
          var vx;
          const Ex = this._splitStorage ? null === (vx = gf(xx)) || void 0 === vx ? void 0 : vx.storageGroup : void 0,
            Hx = Ex ? this._groupEntryName(Ex) : this._name;
          rx = Yc(co._get(Hx))[xx]
        } catch (xx) {}
        const Bx = new Set(Kx || []);
        if ("$active_feature_flags" === xx) {
          if (!tH(Ex) && !GH(Ex) || !tH(rx) && !GH(rx) || !GH(Hx)) return void this._setCrossTabFeatureFlagChangesPending(xx, !0);
          const Kx = new Set(Ex || []),
            vx = new Set(rx || []),
            ox = new Set(Hx);
          new Set([...Kx, ...ox]).forEach((xx => {
            Kx.has(xx) !== ox.has(xx) && Bx.add(xx)
          })), Bx.forEach((xx => {
            vx.has(xx) === ox.has(xx) && Bx.delete(xx)
          }))
        } else {
          if (!aH(Hx)) return void(jc(rx, Hx) ? this._pendingCrossTabFeatureFlagChanges.delete(xx) : this._setCrossTabFeatureFlagChangesPending(xx, !0));
          {
            if (!tH(Ex) && !aH(Ex) || tH(Ex) && RH(Hx) && tH(rx)) return void this._setCrossTabFeatureFlagChangesPending(xx, !0);
            const Kx = aH(Ex) ? Ex : {},
              vx = aH(rx) ? rx : {};
            new Set([...Object.keys(Kx), ...Object.keys(Hx)]).forEach((xx => {
              xx in Kx == xx in Hx && jc(Kx[xx], Hx[xx]) || Bx.add(xx)
            })), Bx.forEach((xx => {
              xx in vx == xx in Hx && jc(vx[xx], Hx[xx]) && Bx.delete(xx)
            }))
          }
        }
        Bx.size ? this._setCrossTabFeatureFlagChangesPending(xx, Bx) : this._pendingCrossTabFeatureFlagChanges.delete(xx)
      }
      _saveDebounceMs() {
        var xx;
        const Ex = null === (xx = this._config) || void 0 === xx ? void 0 : xx.persistence_save_debounce_ms;
        return wH(Ex) && Ex > 0 ? Ex : 0
      }
      _rememberCurrentCookieProperties(xx) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (xx) try {
            const Ex = jo(xx, this._config.cookie_persisted_properties || []),
              Hx = So(Ex, this._config.cookie_persisted_properties || []),
              Kx = JSON.stringify(Ex) + "|" + JSON.stringify(Hx),
              rx = oo._get(this._name) || void 0;
            rx && uo(this._name, rx) === Kx && (this._lastSeenCookiePropertiesFingerprint = Kx, this._lastSeenMainCookieValue = rx)
          } catch (xx) {} else try {
            const xx = oo._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = xx ? uo(this._name, xx) : void 0, this._lastSeenMainCookieValue = xx
          } catch (xx) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(xx) {
        let Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Hx || this._cookieSyncSuppressed || !xx.cookieWinsOnConflict || "localstorage+cookie" !== xx.persistence.toLowerCase()) return !1;
        try {
          Ex = oo._get(this._name) || void 0
        } catch (xx) {}
        if (!Ex || Ex === this._lastSeenMainCookieValue) return !1;
        const Kx = uo(this._name, Ex);
        let rx;
        try {
          rx = Zo(JSON.parse(Ex))
        } catch (xx) {
          return !1
        }
        if ((oo._get(this._name) || void 0) !== Ex) return !1;
        this._lastSeenCookiePropertiesFingerprint = Kx, this._lastSeenMainCookieValue = Ex;
        const vx = Go(this._name, Ex),
          Bx = [...po, ...vx.properties],
          hx = {};
        if (Object.keys(rx).forEach((xx => {
            const Ex = rx[xx];
            (tH(Ex) || QH(Ex) || "" === Ex || "$user_state" === xx && "anonymous" !== Ex && "identified" !== Ex) && (hx[xx] = !0, delete rx[xx])
          })), RH(rx)) return !1;
        const Sx = "distinct_id" in rx || "anonymous" === rx.$user_state || "identified" === rx.$user_state,
          Gx = this.props,
          ux = Gx[tx],
          ax = Gx[dE],
          Rx = kB({}, Gx);
        [...po, ...xx.cookie_persisted_properties || []].forEach((xx => {
          if (-1 !== Bx.indexOf(xx) && !(xx in rx) && !hx[xx] && (Sx || "distinct_id" !== xx && "$user_state" !== xx)) {
            const Ex = Rx[xx];
            (vx.isValid || -1 === po.indexOf(xx) || !1 !== Ex && 0 !== Ex) && delete Rx[xx]
          }
        })), this.props = kB(Rx, rx), pc.forEach((xx => {
          const Ex = xx in this.props;
          xx in Gx === Ex && jc(Gx[xx], this.props[xx]) || (Ex ? this._markPendingCrossTabFeatureFlagChanges(xx, Gx[xx], this.props[xx]) : this._setCrossTabFeatureFlagChangesPending(xx, !0))
        })), !Sx || "$user_state" in rx || "$user_state" in this.props || this._setProp(dE, ME);
        const Ax = this.props[tx],
          bx = this.props[dE];
        return !Sx || Ax === ux && bx === ax || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Ao._set(fc(this._name), !0), this._deleteProp(jx), this._deleteProp(ox), this._deleteProp(Px), this._deleteProp(fx), this._deleteProp(dx), this._deleteProp(px), this._deleteProp(Tx), this._deleteProp(cx), this._deleteProp(Yx), "anonymous" !== bx || "identified" !== ax && "anonymous" !== rx.$user_state && (tH(ux) || Ax === ux) || (Sc(this.props, rx), this._deleteProp(Zx)), "identified" === bx ? this.props.$user_id = Ax : delete this.props.$user_id, this._deleteProp(Qx)), !0
      }
      consumeCookieIdentityChange() {
        const xx = fc(this._name),
          Ex = this._cookieIdentityChangePending || !!Ao._get(xx);
        return this._cookieIdentityChangePending = !1, Ex && Ao._remove(xx), Ex
      }
      _beginCookieSyncSuppression() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !xx || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (tH(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Tc], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          xx ? this._publishSuppressedCookieSnapshot() : tH(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(xx) {
        -1 === oc.indexOf(xx.persistence.toLowerCase()) && (IB.critical("Unknown persistence type " + xx.persistence + "; falling back to localStorage+cookie"), xx.persistence = "localStorage+cookie");
        const Ex = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Kx = [...po, ...xx];
          return dr(dr({}, co), {}, {
            _parse(xx) {
              try {
                let vx, Bx = {};
                try {
                  vx = oo._get(xx) || void 0, Bx = vx ? Zo(JSON.parse(vx)) : {}
                } catch (xx) {}
                const ox = JSON.parse(co._get(xx) || "{}");
                let fx;
                if (Ex) {
                  const Ex = Go(xx, vx),
                    Hx = [...po, ...Ex.properties],
                    cx = {};
                  Object.keys(Bx).forEach((xx => {
                    const Ex = Bx[xx];
                    QH(Ex) || "" === Ex || "$user_state" === xx && "anonymous" !== Ex && "identified" !== Ex || (cx[xx] = Ex)
                  }));
                  const Tx = "distinct_id" in cx || "anonymous" === cx.$user_state || "identified" === cx.$user_state;
                  if (Object.keys(cx).length > 0) {
                    var rx;
                    const xx = ox[tx],
                      vx = null !== (rx = ox.$user_state) && void 0 !== rx ? rx : ME;
                    Kx.forEach((xx => {
                      if (-1 !== Hx.indexOf(xx) && !(xx in Bx) && (Tx || "distinct_id" !== xx && "$user_state" !== xx)) {
                        const Hx = ox[xx];
                        (Ex.isValid || -1 === po.indexOf(xx) || !1 !== Hx && 0 !== Hx) && delete ox[xx]
                      }
                    })), !Tx || "$user_state" in Bx || "$user_state" in ox || (ox[dE] = ME), !Tx || ("distinct_id" in cx ? cx[tx] : ox[tx]) === xx && ("$user_state" in cx ? cx[dE] : ox[dE]) === vx || (To.forEach((xx => delete ox[xx])), "identified" === cx.$user_state && "distinct_id" in cx ? ox.$user_id = cx[tx] : delete ox.$user_id, "identified" !== cx.$user_state && (delete ox[vE], delete ox[Zx]), delete ox.__alias)
                  }
                  fx = kB(ox, cx)
                } else fx = kB(Bx, ox);
                return Hx() || co._set(xx, fx), fx
              } catch (xx) {}
              return null
            },
            _set(Hx, Kx, rx, vx, Bx, ox) {
              const fx = co._set(Hx, Kx, void 0, void 0, ox);
              try {
                const cx = jo(Kx, xx);
                if (Object.keys(cx).length) {
                  if (Ex) {
                    const Ex = ho(Hx),
                      Tx = So(cx, xx);
                    if (oo._set(Ex, Tx, rx, vx, Bx, ox), oo._get(Ex) !== JSON.stringify(Tx)) {
                      oo._remove(Ex, vx);
                      const xx = jo(Kx);
                      return oo._set(Hx, xx, rx, vx, Bx, ox), fx
                    }
                  }
                  oo._set(Hx, cx, rx, vx, Bx, ox)
                }
              } catch (xx) {
                co._error(xx)
              }
              return fx
            },
            _remove(xx, Ex) {
              try {
                null == zE || zE.localStorage.removeItem(xx), oo._remove(xx, Ex), oo._remove(ho(xx), Ex)
              } catch (xx) {
                co._error(xx)
              }
            }
          })
        }(xx.cookie_persisted_properties || [], xx.cookieWinsOnConflict, (() => !!this._disabled));
        let Hx, Kx = !1,
          rx = !1;
        const vx = xx.persistence.toLowerCase();
        return "localstorage" === vx && co._is_supported() ? (Hx = co, rx = !0) : "localstorage+cookie" === vx && Ex._is_supported() ? (Hx = Ex, rx = !0, Kx = !0) : "sessionstorage" === vx && Ao._is_supported() ? Hx = Ao : "memory" === vx ? Hx = Ro : "cookie" === vx && oo._is_supported() ? (Hx = oo, Kx = !0) : Ex._is_supported() ? (Hx = Ex, rx = !0, Kx = !0) : oo._is_supported() ? (Hx = oo, Kx = !0) : Hx = Ro, this._splitStorageEligible = rx, this._storesIdentityInCookie = Kx, Hx
      }
      _groupEntryName(xx) {
        return `${this._name}__${xx}`
      }
      _resolveSplitStorage(xx) {
        return this._splitStorageEligible && !!xx.split_storage
      }
      properties() {
        const xx = {};
        return UB(this.props, ((Ex, Hx) => {
          const Kx = gf(Hx);
          if (!Kx || "event" === Kx.exposure) {
            var rx;
            if (null == Kx || null === (rx = Kx.shouldSkipFromEventProperties) || void 0 === rx ? void 0 : rx.call(Kx, Ex)) return;
            xx[Hx] = Ex
          }
        })), xx
      }
      load() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !xx) return;
        const Ex = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Hx = Ex ? co._parse(this._name) : null;
        let Kx = {};
        if (Ex) try {
          Kx = Zo(oo._parse(this._name)), UB(Kx, ((xx, Ex) => {
            (tH(xx) || QH(xx) || "" === xx) && delete Kx[Ex]
          }))
        } catch (xx) {}
        const rx = this.sKx._parse(this._name);
        if (rx && (this.props = kB({}, rx)), this._splitStorage && this._loadGroupEntries(), Ex && rx) {
          var vx, Bx;
          const xx = null == Hx ? void 0 : Hx[tx],
            Ex = null !== (vx = null == Hx ? void 0 : Hx.$user_state) && void 0 !== vx ? vx : ME,
            ox = rx[tx],
            fx = null !== (Bx = rx.$user_state) && void 0 !== Bx ? Bx : ME;
          if (ox !== xx || fx !== Ex) {
            this._cookieIdentityChangePending = !0, this._disabled || Ao._set(fc(this._name), !0);
            const Hx = kB({}, this.props);
            To.forEach((xx => delete Hx[xx])), "anonymous" !== fx || "identified" !== Ex && "anonymous" !== Kx.$user_state && (tH(xx) || ox === xx) || (Sc(Hx, Kx), delete Hx[Zx]), this.props = Hx;
            const rx = new Set;
            To.forEach((xx => {
              var Ex;
              const Hx = null === (Ex = gf(xx)) || void 0 === Ex ? void 0 : Ex.storageGroup;
              Hx && rx.add(Hx)
            })), rx.forEach((xx => {
              if (this._disabled) return;
              const Ex = {};
              UB(this.props, ((Hx, Kx) => {
                var rx;
                (null === (rx = gf(Kx)) || void 0 === rx ? void 0 : rx.storageGroup) === xx && (Ex[Kx] = Hx)
              })), RH(Ex) ? (co._remove(this._groupEntryName(xx)), this._slotState[xx] = {}) : co._set(this._groupEntryName(xx), Ex) && (this._slotState[xx] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Ex, xx)
              })
            }))
          }
        }
        Ao._get(fc(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const xx of Ff) {
          const Ex = co._parse(this._groupEntryName(xx));
          if (Ex && !RH(Ex)) {
            const Hx = this._slotWriteState(xx);
            Hx.persisted = !0, this._mainCarriesGroupKey(xx) || (Hx.fingerprint = this._entryFingerprint(Ex, xx)), this._groupEntryIsStale(xx, Ex) || kB(this.props, Ex)
          }
        }
      }
      _mainCarriesGroupKey(xx) {
        return Object.keys(this.props).some((Ex => {
          var Hx;
          return (null === (Hx = gf(Ex)) || void 0 === Hx ? void 0 : Hx.storageGroup) === xx
        }))
      }
      _groupEntryIsStale(xx, Ex) {
        const Hx = Bc[xx];
        if (!Hx) return !1;
        const Kx = Ex[Hx],
          rx = this.props[Hx];
        return wH(Kx) && wH(rx) && rx > Kx
      }
      refreshKey(xx) {
        var Ex;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(xx)) return;
        const Hx = this._splitStorage ? null === (Ex = gf(xx)) || void 0 === Ex ? void 0 : Ex.storageGroup : void 0,
          Kx = Hx ? co._parse(this._groupEntryName(Hx)) : this.sKx._parse(this._name);
        if (Kx && xx in Kx) this._setProp(xx, Kx[xx], !1);
        else {
          if (Hx) {
            const Ex = this.sKx._parse(this._name);
            if (Ex && xx in Ex) return void this._setProp(xx, Ex[xx], !1)
          }
          this._deleteProp(xx, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const xx = this._saveDebounceMs();
        xx > 0 ? tH(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), xx)) : this._writeNow()
      }
      flush() {
        tH(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !xx) return;
        xx || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Pc.forEach((xx => this.refreshKey(xx))));
        const Ex = !xx && !this._storageMigrationInProgress;
        Ex || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Hx = !!Ex && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && IB.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Hx && this._crossTabFeatureFlagHandlers.forEach((xx => xx())));
        const Kx = this._writeEntry(this.sKx, this._name, this.props, Tc);
        "written" === Kx && this._rememberCurrentCookieProperties(this.props), "failed" !== Kx && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Hx && this._crossTabFeatureFlagHandlers.forEach((xx => xx()))
      }
      _writeNowSplit() {
        const {
          main: xx,
          groups: Ex
        } = this._partitionProps(), Hx = this._writeEntry(this.sKx, this._name, xx, Tc);
        "written" === Hx && this._rememberCurrentCookieProperties(xx), "failed" !== Hx && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), pc.forEach((xx => {
          var Ex;
          (null === (Ex = gf(xx)) || void 0 === Ex ? void 0 : Ex.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(xx)
        })));
        for (const rx of Ff) {
          var Kx;
          const xx = Ex[rx];
          if (RH(xx) && !(null === (Kx = this._slotState[rx]) || void 0 === Kx ? void 0 : Kx.persisted)) {
            pc.forEach((xx => {
              var Ex;
              (null === (Ex = gf(xx)) || void 0 === Ex ? void 0 : Ex.storageGroup) === rx && this._pendingCrossTabFeatureFlagChanges.delete(xx)
            }));
            continue
          }
          const Hx = this._writeEntry(co, this._groupEntryName(rx), xx, rx);
          "failed" !== Hx && pc.forEach((xx => {
            const Ex = gf(xx);
            (null == Ex ? void 0 : Ex.storageGroup) !== rx || "written" !== Hx && Ex.volatile || this._pendingCrossTabFeatureFlagChanges.delete(xx)
          }))
        }
      }
      _partitionProps() {
        const xx = {},
          Ex = {
            flags: {},
            surveys: {}
          };
        return UB(this.props, ((Hx, Kx) => {
          var rx;
          const vx = null === (rx = gf(Kx)) || void 0 === rx ? void 0 : rx.storageGroup;
          vx ? Ex[vx][Kx] = Hx : xx[Kx] = Hx
        })), {
          main: xx,
          groups: Ex
        }
      }
      _entryFingerprint(xx, Ex) {
        if (Ex === Tc) return JSON.stringify(xx) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Hx = {};
        return UB(xx, ((xx, Ex) => {
          var Kx;
          Hx[Ex] = (null === (Kx = gf(Ex)) || void 0 === Kx ? void 0 : Kx.volatile) ? "__volatile__" : xx
        })), JSON.stringify(Hx)
      }
      _writeEntry(xx, Ex, Hx, Kx) {
        const rx = this._slotWriteState(Kx);
        if (Kx !== Tc && !rx.QV && !tH(rx.fingerprint)) return "skipped";
        let vx;
        try {
          if (vx = this._entryFingerprint(Hx, Kx), vx === rx.fingerprint) return rx.QV = !1, "skipped"
        } catch (xx) {
          vx = void 0
        }
        return xx._set(Ex, Hx, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (rx.QV = !1, Kx !== Tc && (rx.persisted = !0), tH(vx) || (rx.fingerprint = vx), this._splitStorageEligible && (rx.storageValue = co._get(Ex)), "written") : (this._config.debug && IB.warn(`failed to persist storage entry "${Ex}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: xx = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), tH(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.sKx._remove(this._name, !1), this.sKx._remove(this._name, !0), !xx && this._ownsSplitStorage)
          for (const Ex of Ff) co._remove(this._groupEntryName(Ex));
        xx ? delete this._slotState[Tc] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(xx, Ex, Hx) {
        if (aH(xx)) {
          this.syncCookieProperties(), tH(Ex) && (Ex = "None"), this._expire_days = tH(Hx) ? this._default_expiry : Hx;
          let Kx = !1;
          if (UB(xx, ((xx, Hx) => {
              this.props.hasOwnProperty(Hx) && this.props[Hx] !== Ex || (this._setProp(Hx, xx), Kx = !0)
            })), Kx) return this.save(), !0
        }
        return !1
      }
      register(xx, Ex) {
        if (aH(xx)) {
          this.syncCookieProperties(), this._expire_days = tH(Ex) ? this._default_expiry : Ex;
          let Hx = !1;
          if (UB(xx, ((Ex, Kx) => {
              xx.hasOwnProperty(Kx) && (this.props[Kx] !== Ex || aH(Ex) || GH(Ex)) && (this._setProp(Kx, Ex), Hx = !0)
            })), Hx) return this.save(), !0
        }
        return !1
      }
      unregister(xx) {
        this.syncCookieProperties();
        const Ex = "string" == typeof xx ? [xx] : xx;
        let Hx = !1;
        for (const Kx of Ex) Kx in this.props && (this._deleteProp(Kx), Hx = !0);
        Hx && this.save()
      }
      update_campaign_params() {
        const xx = null == sE ? void 0 : sE.URL;
        if (xx === this._campaign_params_url) return;
        const Ex = zf(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Hx = !RH(eB(Ex));
        return Hx && this.register(Ex), this._campaign_params_url = xx, Hx ? Ex : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const xx = null == sE ? void 0 : sE.referrer;
          return xx ? Cf(xx) : {}
        }())
      }
      update_referrer_info() {
        var xx;
        this.register_once({
          $referrer: Hc(),
          $referring_domain: (null == sE ? void 0 : sE.referrer) && (null === (xx = kf(sE.referrer)) || void 0 === xx ? void 0 : xx.host) || Ec
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const xx = Kc(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [tE]: this._storesIdentityInCookie ? {
            r: cc(xx.r),
            u: xx.u ? cc(xx.u) : void 0
          } : xx
        }, void 0)
      }
      get_initial_props() {
        const xx = {};
        UB([RE, aE], (Ex => {
          const Hx = this.props[Ex];
          Hx && UB(Hx, (function(Ex, Hx) {
            xx["$initial_" + ZH(Hx)] = Ex
          }))
        }));
        const Ex = this.props[tE];
        if (Ex) {
          const Hx = function(xx) {
            const Ex = rc(xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Hx = {};
            return UB(Ex, (function(xx, Ex) {
              Hx[`$initial_${ZH(Ex)}`] = xx
            })), Hx
          }(Ex, this._config.disable_capture_url_hashes);
          kB(xx, Hx)
        }
        return xx
      }
      safe_merge(xx) {
        return UB(this.props, (function(Ex, Hx) {
          Hx in xx || (xx[Hx] = Ex)
        })), xx
      }
      update_config(xx, Ex, Hx) {
        const Kx = xx.persistence !== Ex.persistence,
          rx = !((xx, Ex) => {
            if (xx.length !== Ex.length) return !1;
            const Hx = [...xx].sort(),
              Kx = [...Ex].sort();
            return Hx.every(((xx, Ex) => xx === Kx[Ex]))
          })(xx.cookie_persisted_properties || [], Ex.cookie_persisted_properties || []),
          vx = Kx || rx,
          Bx = xx.cookieWinsOnConflict !== Ex.cookieWinsOnConflict,
          ox = xx.disable_persistence || !!Hx,
          fx = !!this._disabled && !ox;
        ox || this._syncCookieProperties(Ex, fx), this._config = xx, !ox && (Kx || rx || Bx) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(dr(dr({}, xx), {}, {
          cookie_persisted_properties: Ex.cookie_persisted_properties
        }), fx));
        const cx = vx || Bx ? this._buildStorage(xx) : this.sKx;
        this._truncateExistingPersonInfoForCookie();
        const Tx = this._resolveSplitStorage(xx),
          px = vx || Tx !== this._splitStorage,
          hx = !ox && (px || xx.cross_subdomain_cookie !== this._cross_subdomain || xx.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(fx);
        this._storageMigrationInProgress = px;
        try {
          if (this._default_expiry = this._expire_days = xx.cookie_expiration, this.set_disabled(ox), this.set_cross_subdomain(xx.cross_subdomain_cookie), this.set_secure(xx.secure_cookie), px) {
            const xx = this.props;
            this.clear(), this.sKx = cx, this._splitStorage = Tx, this.props = xx, this.save()
          } else Bx && (this.sKx = cx, ox || (delete this._slotState[Tc], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, hx && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const xx = this.props[tE];
        if (!this._storesIdentityInCookie || !aH(xx) || "string" != typeof xx.r) return;
        const Ex = cc(xx.r),
          Hx = "string" == typeof xx.u ? cc(xx.u) : xx.u;
        Ex === xx.r && Hx === xx.u || this._setProp(tE, dr(dr({}, xx), {}, {
          r: Ex,
          u: Hx
        }))
      }
      set_disabled(xx) {
        this._disabled = xx, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(xx) {
        xx !== this._cross_subdomain && (this._cross_subdomain = xx, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(xx) {
        xx !== this._secure && (this._secure = xx, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(xx, Ex) {
        const Hx = this.props.__timers || {};
        Hx[xx] = Ex, this._setProp(qx, Hx), this.save()
      }
      remove_event_timer(xx) {
        const Ex = this.props.__timers || {},
          Hx = Ex[xx];
        return tH(Hx) || (delete Ex[xx], this._setProp(qx, Ex), this.save()), Hx
      }
      get_property(xx) {
        return this.props[xx]
      }
      set_property(xx, Ex) {
        this._setProp(xx, Ex), this.save()
      }
      _setProp(xx, Ex) {
        let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Kx;
        const rx = this.props[xx];
        this.props[xx] = Ex, Hx && ("distinct_id" !== xx && "$user_state" !== xx || rx === Ex || (this._localIdentityChangePending = !0), Zc(xx) && !jc(rx, Ex) && this._metaIdentifierChangePending.add(xx), this._markPendingCrossTabFeatureFlagChanges(xx, rx, Ex), (null === (Kx = gf(xx)) || void 0 === Kx ? void 0 : Kx.volatile) || this._markGroupDirty(xx))
      }
      _deleteProp(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[xx], Ex && (hc(xx) && this._setCrossTabFeatureFlagChangesPending(xx, !0), Zc(xx) && this._metaIdentifierChangePending.add(xx), this._markGroupDirty(xx))
      }
      _markGroupDirty(xx) {
        var Ex;
        const Hx = null === (Ex = gf(xx)) || void 0 === Ex ? void 0 : Ex.storageGroup;
        Hx && (this._slotWriteState(Hx).QV = !0)
      }
      _slotWriteState(xx) {
        return this._slotState[xx] || (this._slotState[xx] = {})
      }
    };
    const Gc = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      uc = "events",
      ac = "cancelEvents",
      Rc = "popover",
      tc = "api",
      Ac = "widget",
      bc = "survey shown",
      Qc = "survey dismissed",
      nc = "survey sent",
      wc = "$survey_id",
      Dc = "$survey_iteration",
      Fc = "$survey_last_seen_date",
      Xc = "popover",
      qc = "inline";

    function gc(xx) {
      let Ex = !0;
      return {
        dispose() {
          if (Ex) {
            Ex = !1;
            const Hx = xx();
            Hx && uH(Hx.then) && Hx.then(void 0, (() => {}))
          }
        }
      }
    }
    const Vc = "product tour shown",
      Ic = "$product_tour_last_seen_date",
      lc = "$product_tour_type",
      yc = lB("[RateLimiter]");
    var Uc = class {
      constructor(xx) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = xx => {
          const Ex = xx.text;
          if (Ex && Ex.length) try {
            (JSON.parse(Ex).quota_limited || []).forEach((xx => {
              yc.info(`${xx||"events"} is quota limited.`), this.serverLimits[xx] = (new Date).getTime() + 6e4
            }))
          } catch (xx) {
            return void yc.warn(`could not rate limit - continuing. Error: "${null==xx?void 0:xx.message}"`, {
              text: Ex
            })
          }
        }, this.instance = xx, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var xx;
        return (null === (xx = this.instance.config.rate_limiting) || void 0 === xx ? void 0 : xx.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var xx;
        return Math.max((null === (xx = this.instance.config.rate_limiting) || void 0 === xx ? void 0 : xx.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var Ex, Hx, Kx;
        const {
          captureEventsBurstLimit: rx,
          captureEventsPerSecond: vx
        } = this, Bx = (new Date).getTime(), ox = null !== (Ex = null === (Hx = this.instance.persistence) || void 0 === Hx ? void 0 : Hx.get_property("$capture_rate_limit")) && void 0 !== Ex ? Ex : {
          tokens: rx,
          last: Bx
        };
        ox.tokens += (Bx - ox.last) / 1e3 * vx, ox.last = Bx, ox.tokens > rx && (ox.tokens = rx);
        const fx = 1 > ox.tokens;
        if (fx || xx || (ox.tokens = Math.max(0, ox.tokens - 1)), fx && !xx) {
          const xx = (wH(ox.dropped) ? ox.dropped : 0) + 1;
          ox.dropped = xx, !this.lastEventRateLimited && this._captureWarning(xx) && (ox.dropped = 0)
        }
        return this.lastEventRateLimited = fx, null === (Kx = this.instance.persistence) || void 0 === Kx || Kx.set_property("$capture_rate_limit", ox), {
          isRateLimited: fx,
          remainingTokens: ox.tokens
        }
      }
      _isPropertyAllowed(xx) {
        const Ex = this.instance.config.property_denylist;
        return !GH(Ex) || !Ex.includes(xx)
      }
      _triggeringPage() {
        var xx;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == xH ? void 0 : xH.pathname)) return `${null!==(xx=xH.origin)&&void 0!==xx?xx:""}${xH.pathname}`
      }
      _captureWarning(xx) {
        var Ex, Hx;
        const {
          captureEventsBurstLimit: Kx,
          captureEventsPerSecond: rx
        } = this, vx = this._triggeringPage(), Bx = this._isPropertyAllowed("$session_id") ? null === (Ex = (Hx = this.instance).get_session_id) || void 0 === Ex ? void 0 : Ex.call(Hx) : void 0, ox = [`${xx} event(s) dropped since the last warning`, vx ? `triggered on ${vx}` : void 0, Bx ? `session ${Bx}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${ox}. Config is set to ${rx} events per second and ${Kx} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(xx) {
        const Ex = this.serverLimits[xx || "events"] || !1;
        return !1 !== Ex && (new Date).getTime() < Ex
      }
    };
    const kc = lB("[RemoteConfig]");
    var Mc = class {
      constructor(xx) {
        this._instance = xx
      }
      get remoteConfig() {
        var xx;
        return null === (xx = oH._POSTHOG_REMOTE_CONFIG) || void 0 === xx || null === (xx = xx[this._instance.config.token]) || void 0 === xx ? void 0 : xx.config
      }
      _loadRemoteConfigJs(xx) {
        var Ex, Hx, Kx;
        (null === (Ex = oH.__PosthogExtensions__) || void 0 === Ex ? void 0 : Ex.loadExternalDependency) ? null === (Hx = oH.__PosthogExtensions__) || void 0 === Hx || null === (Kx = Hx.loadExternalDependency) || void 0 === Kx || Kx.call(Hx, this._instance, "remote-config", (() => xx(this.remoteConfig))): xx()
      }
      _loadRemoteConfigJSON(xx) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: xx
        })
      }
      load() {
        try {
          if (this.remoteConfig) return kc.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void kc.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((xx => {
            if (!xx) return kc.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((xx => {
              this._onRemoteConfig(xx.json, xx)
            }));
            this._onRemoteConfig(xx)
          }))
        } catch (Kx) {
          kc.error("Error loading remote config", Kx), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(xx, Ex) {
        !xx && Ex && (0 === Ex.statusCode ? Ex.error || kc.warn("Failed to fetch remote config from PostHog.") : kc.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(xx ? {
            ok: !0,
            config: xx
          } : {
            ok: !1
          })
        } catch (xx) {
          kc.error("Error applying remote config", xx)
        }
        if (!1 !== (null == xx ? void 0 : xx.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Hx;
          null === (Hx = this._instance.featureFlags) || void 0 === Hx || Hx.ensureFlagsLoaded()
        } catch (xx) {
          kc.error("Error loading feature flags", xx)
        }
      }
    };
    var Jc = Uint8Array,
      ec = Uint16Array,
      mc = Uint32Array,
      Lc = new Jc([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Oc = new Jc([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Wc = new Jc([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      ic = function(xx, Ex) {
        for (var Hx = new ec(31), Kx = 0; 31 > Kx; ++Kx) Hx[Kx] = Ex += 1 << xx[Kx - 1];
        var rx = new mc(Hx[30]);
        for (Kx = 1; 30 > Kx; ++Kx)
          for (var vx = Hx[Kx]; Hx[Kx + 1] > vx; ++vx) rx[vx] = vx - Hx[Kx] << 5 | Kx;
        return [Hx, rx]
      },
      zc = ic(Lc, 2),
      Nc = zc[1];
    zc[0][28] = 258, Nc[258] = 28;
    for (var Cc = ic(Oc, 0)[1], sc = new ec(32768), xT = 0; 32768 > xT; ++xT) {
      var ET = (43690 & xT) >>> 1 | (21845 & xT) << 1;
      sc[xT] = ((65280 & (ET = (61680 & (ET = (52428 & ET) >>> 2 | (13107 & ET) << 2)) >>> 4 | (3855 & ET) << 4)) >>> 8 | (255 & ET) << 8) >>> 1
    }
    var HT = function(xx, Ex, Hx) {
        for (var Kx = xx.length, rx = 0, vx = new ec(Ex); Kx > rx; ++rx) ++vx[xx[rx] - 1];
        var Bx, ox = new ec(Ex);
        for (rx = 0; Ex > rx; ++rx) ox[rx] = ox[rx - 1] + vx[rx - 1] << 1;
        if (Hx) {
          Bx = new ec(1 << Ex);
          var fx = 15 - Ex;
          for (rx = 0; Kx > rx; ++rx)
            if (xx[rx])
              for (var cx = rx << 4 | xx[rx], Tx = Ex - xx[rx], px = ox[xx[rx] - 1]++ << Tx, hx = px | (1 << Tx) - 1; hx >= px; ++px) Bx[sc[px] >>> fx] = cx
        } else
          for (Bx = new ec(Kx), rx = 0; Kx > rx; ++rx) Bx[rx] = sc[ox[xx[rx] - 1]++] >>> 15 - xx[rx];
        return Bx
      },
      KT = new Jc(288);
    for (xT = 0; 144 > xT; ++xT) KT[xT] = 8;
    for (xT = 144; 256 > xT; ++xT) KT[xT] = 9;
    for (xT = 256; 280 > xT; ++xT) KT[xT] = 7;
    for (xT = 280; 288 > xT; ++xT) KT[xT] = 8;
    var rT = new Jc(32);
    for (xT = 0; 32 > xT; ++xT) rT[xT] = 5;
    var vT = HT(KT, 9, 0),
      BT = HT(rT, 5, 0),
      oT = function(xx) {
        return (xx / 8 | 0) + (7 & xx && 1)
      },
      fT = function(xx, Ex, Hx) {
        (null == Ex || 0 > Ex) && (Ex = 0), (null == Hx || Hx > xx.length) && (Hx = xx.length);
        var Kx = new(xx instanceof ec ? ec : xx instanceof mc ? mc : Jc)(Hx - Ex);
        return Kx.set(xx.subarray(Ex, Hx)), Kx
      },
      cT = function(xx, Ex, Hx) {
        var Kx = Ex / 8 | 0;
        xx[Kx] |= Hx <<= 7 & Ex, xx[Kx + 1] |= Hx >>> 8
      },
      TT = function(xx, Ex, Hx) {
        var Kx = Ex / 8 | 0;
        xx[Kx] |= Hx <<= 7 & Ex, xx[Kx + 1] |= Hx >>> 8, xx[Kx + 2] |= Hx >>> 16
      },
      pT = function(xx, Ex) {
        for (var Hx = [], Kx = 0; xx.length > Kx; ++Kx) xx[Kx] && Hx.push({
          s: Kx,
          f: xx[Kx]
        });
        var rx = Hx.length,
          vx = Hx.slice();
        if (!rx) return [new Jc(0), 0];
        if (1 == rx) {
          var Bx = new Jc(Hx[0].s + 1);
          return Bx[Hx[0].s] = 1, [Bx, 1]
        }
        Hx.sort((function(xx, Ex) {
          return xx.f - Ex.f
        })), Hx.push({
          s: -1,
          f: 25001
        });
        var ox = Hx[0],
          fx = Hx[1],
          cx = 0,
          Tx = 1,
          px = 2;
        for (Hx[0] = {
            s: -1,
            f: ox.f + fx.f,
            l: ox,
            r: fx
          }; Tx != rx - 1;) ox = Hx[Hx[px].f > Hx[cx].f ? cx++ : px++], fx = Hx[cx != Tx && Hx[px].f > Hx[cx].f ? cx++ : px++], Hx[Tx++] = {
          s: -1,
          f: ox.f + fx.f,
          l: ox,
          r: fx
        };
        var hx = vx[0].s;
        for (Kx = 1; rx > Kx; ++Kx) vx[Kx].s > hx && (hx = vx[Kx].s);
        var Px = new ec(hx + 1),
          Zx = hT(Hx[Tx - 1], Px, 0);
        if (Zx > Ex) {
          Kx = 0;
          var jx = 0,
            Yx = Zx - Ex,
            Sx = 1 << Yx;
          for (vx.sort((function(xx, Ex) {
              return Px[Ex.s] - Px[xx.s] || xx.f - Ex.f
            })); rx > Kx; ++Kx) {
            var dx = vx[Kx].s;
            if (Ex >= Px[dx]) break;
            jx += Sx - (1 << Zx - Px[dx]), Px[dx] = Ex
          }
          for (jx >>>= Yx; jx > 0;) {
            var Gx = vx[Kx].s;
            Ex > Px[Gx] ? jx -= 1 << Ex - Px[Gx]++ - 1 : ++Kx
          }
          for (; Kx >= 0 && jx; --Kx) {
            var ux = vx[Kx].s;
            Px[ux] == Ex && (--Px[ux], ++jx)
          }
          Zx = Ex
        }
        return [new Jc(Px), Zx]
      },
      hT = function(xx, Ex, Hx) {
        return -1 == xx.s ? Math.max(hT(xx.l, Ex, Hx + 1), hT(xx.r, Ex, Hx + 1)) : Ex[xx.s] = Hx
      },
      PT = function(xx) {
        for (var Ex = xx.length; Ex && !xx[--Ex];);
        for (var Hx = new ec(++Ex), Kx = 0, rx = xx[0], vx = 1, Bx = function(xx) {
            Hx[Kx++] = xx
          }, ox = 1; Ex >= ox; ++ox)
          if (xx[ox] == rx && ox != Ex) ++vx;
          else {
            if (!rx && vx > 2) {
              for (; vx > 138; vx -= 138) Bx(32754);
              vx > 2 && (Bx(vx > 10 ? vx - 11 << 5 | 28690 : vx - 3 << 5 | 12305), vx = 0)
            } else if (vx > 3) {
              for (Bx(rx), --vx; vx > 6; vx -= 6) Bx(8304);
              vx > 2 && (Bx(vx - 3 << 5 | 8208), vx = 0)
            }
            for (; vx--;) Bx(rx);
            vx = 1, rx = xx[ox]
          } return [Hx.subarray(0, Kx), Ex]
      },
      ZT = function(xx, Ex) {
        for (var Hx = 0, Kx = 0; Ex.length > Kx; ++Kx) Hx += xx[Kx] * Ex[Kx];
        return Hx
      },
      jT = function(xx, Ex, Hx) {
        var Kx = Hx.length,
          rx = oT(Ex + 2);
        xx[rx] = 255 & Kx, xx[rx + 1] = Kx >>> 8, xx[rx + 2] = 255 ^ xx[rx], xx[rx + 3] = 255 ^ xx[rx + 1];
        for (var vx = 0; Kx > vx; ++vx) xx[rx + vx + 4] = Hx[vx];
        return 8 * (rx + 4 + Kx)
      },
      YT = function(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx) {
        cT(Ex, Tx++, Hx), ++rx[256];
        for (var px = pT(rx, 15), hx = px[0], Px = px[1], Zx = pT(vx, 15), jx = Zx[0], Yx = Zx[1], Sx = PT(hx), dx = Sx[0], Gx = Sx[1], ux = PT(jx), ax = ux[0], Rx = ux[1], tx = new ec(19), Ax = 0; dx.length > Ax; ++Ax) tx[31 & dx[Ax]]++;
        for (Ax = 0; ax.length > Ax; ++Ax) tx[31 & ax[Ax]]++;
        for (var bx = pT(tx, 7), Qx = bx[0], nx = bx[1], wx = 19; wx > 4 && !Qx[Wc[wx - 1]]; --wx);
        var Dx, Fx, Xx, qx, gx = cx + 5 << 3,
          Vx = ZT(rx, KT) + ZT(vx, rT) + Bx,
          Ix = ZT(rx, hx) + ZT(vx, jx) + Bx + 14 + 3 * wx + ZT(tx, Qx) + (2 * tx[16] + 3 * tx[17] + 7 * tx[18]);
        if (Vx >= gx && Ix >= gx) return jT(Ex, Tx, xx.subarray(fx, fx + cx));
        if (cT(Ex, Tx, 1 + (Vx > Ix)), Tx += 2, Vx > Ix) {
          Dx = HT(hx, Px, 0), Fx = hx, Xx = HT(jx, Yx, 0), qx = jx;
          var lx = HT(Qx, nx, 0);
          for (cT(Ex, Tx, Gx - 257), cT(Ex, Tx + 5, Rx - 1), cT(Ex, Tx + 10, wx - 4), Tx += 14, Ax = 0; wx > Ax; ++Ax) cT(Ex, Tx + 3 * Ax, Qx[Wc[Ax]]);
          Tx += 3 * wx;
          for (var yx = [dx, ax], Ux = 0; 2 > Ux; ++Ux) {
            var kx = yx[Ux];
            for (Ax = 0; kx.length > Ax; ++Ax) cT(Ex, Tx, lx[Mx = 31 & kx[Ax]]), Tx += Qx[Mx], Mx > 15 && (cT(Ex, Tx, kx[Ax] >>> 5 & 127), Tx += kx[Ax] >>> 12)
          }
        } else Dx = vT, Fx = KT, Xx = BT, qx = rT;
        for (Ax = 0; ox > Ax; ++Ax)
          if (Kx[Ax] > 255) {
            var Mx;
            TT(Ex, Tx, Dx[257 + (Mx = Kx[Ax] >>> 18 & 31)]), Tx += Fx[Mx + 257], Mx > 7 && (cT(Ex, Tx, Kx[Ax] >>> 23 & 31), Tx += Lc[Mx]);
            var Jx = 31 & Kx[Ax];
            TT(Ex, Tx, Xx[Jx]), Tx += qx[Jx], Jx > 3 && (TT(Ex, Tx, Kx[Ax] >>> 5 & 8191), Tx += Oc[Jx])
          } else TT(Ex, Tx, Dx[Kx[Ax]]), Tx += Fx[Kx[Ax]];
        return TT(Ex, Tx, Dx[256]), Tx + Fx[256]
      },
      ST = new mc([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      dT = (new Jc(0), function() {
        for (var xx = new mc(256), Ex = 0; 256 > Ex; ++Ex) {
          for (var Hx = Ex, Kx = 9; --Kx;) Hx = (1 & Hx && 3988292384) ^ Hx >>> 1;
          xx[Ex] = Hx
        }
        return xx
      }()),
      GT = function(xx, Ex, Hx) {
        for (; Hx; ++Ex) xx[Ex] = Hx, Hx >>>= 8
      };
    const uT = !!HH || !!EH,
      aT = new WeakMap,
      RT = "text/plain";
    let tT = 0,
      AT = !1;
    const bT = (xx, Ex) => {
        const [Hx, Kx] = xx.split("#"), [rx, vx] = Hx.split("?");
        if (!vx) return xx;
        const Bx = vx.split("&").filter((xx => xx.split("=")[0] !== Ex)).join("&");
        return `${rx}${Bx?`?${Bx}`:""}${Kx?`#${Kx}`:""}`
      },
      QT = function(xx, Ex) {
        let Hx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Kx;
        const [rx, vx] = xx.split("?"), Bx = dr({}, Ex), ox = null !== (Kx = null == vx ? void 0 : vx.split("&").map((xx => {
          var Ex;
          const [Kx, rx] = xx.split("="), vx = Hx && null !== (Ex = Bx[Kx]) && void 0 !== Ex ? Ex : rx;
          return delete Bx[Kx], `${Kx}=${vx}`
        }))) && void 0 !== Kx ? Kx : [], fx = function(xx) {
          let Ex, Hx, Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const rx = [];
          return UB(xx, (function(xx, Kx) {
            tH(xx) || tH(Kx) || "undefined" === Kx || (Ex = encodeURIComponent((xx => xx instanceof File)(xx) ? xx.name : xx.toString()), Hx = encodeURIComponent(Kx), rx[rx.length] = Hx + "=" + Ex)
          })), rx.join(Kx)
        }(Bx);
        return fx && ox.push(fx), ox.length > 0 ? `${rx}?${ox.join("&")}` : rx
      },
      nT = xx => {
        if (xx._encodedBody) return xx._encodedBody;
        const {
          data: Ex,
          compression: Hx
        } = xx;
        if (!Ex) return;
        if (Hx === Gc.GZipJS) {
          const xx = function(xx, Ex) {
            void 0 === Ex && (Ex = {});
            var Hx = function() {
                var xx = 4294967295;
                return {
                  p(Ex) {
                    for (var Hx = xx, Kx = 0; Ex.length > Kx; ++Kx) Hx = dT[255 & Hx ^ Ex[Kx]] ^ Hx >>> 8;
                    xx = Hx
                  },
                  d: () => 4294967295 ^ xx
                }
              }(),
              Kx = xx.length;
            Hx.p(xx);
            var rx, vx, Bx, ox, fx = (ox = 10 + ((rx = Ex).filename && rx.filename.length + 1 || 0), function(xx, Ex, Hx, Kx, rx, vx) {
                var Bx = xx.length,
                  ox = new Jc(Kx + Bx + 5 * (1 + Math.floor(Bx / 7e3)) + 8),
                  fx = ox.subarray(Kx, ox.length - 8),
                  cx = 0;
                if (!Ex || 8 > Bx)
                  for (var Tx = 0; Bx >= Tx; Tx += 65535) {
                    var px = Tx + 65535;
                    Bx > px ? cx = jT(fx, cx, xx.subarray(Tx, px)) : (fx[Tx] = vx, cx = jT(fx, cx, xx.subarray(Tx, Bx)))
                  } else {
                    for (var hx = ST[Ex - 1], Px = hx >>> 13, Zx = 8191 & hx, jx = (1 << Hx) - 1, Yx = new ec(32768), Sx = new ec(jx + 1), dx = Math.ceil(Hx / 3), Gx = 2 * dx, ux = function(Ex) {
                        return (xx[Ex] ^ xx[Ex + 1] << dx ^ xx[Ex + 2] << Gx) & jx
                      }, ax = new mc(25e3), Rx = new ec(288), tx = new ec(32), Ax = 0, bx = 0, Qx = (Tx = 0, 0), nx = 0, wx = 0; Bx > Tx; ++Tx) {
                      var Dx = ux(Tx),
                        Fx = 32767 & Tx,
                        Xx = Sx[Dx];
                      if (Yx[Fx] = Xx, Sx[Dx] = Fx, Tx >= nx) {
                        var qx = Bx - Tx;
                        if ((Ax > 7e3 || Qx > 24576) && qx > 423) {
                          cx = YT(xx, fx, 0, ax, Rx, tx, bx, Qx, wx, Tx - wx, cx), Qx = Ax = bx = 0, wx = Tx;
                          for (var gx = 0; 286 > gx; ++gx) Rx[gx] = 0;
                          for (gx = 0; 30 > gx; ++gx) tx[gx] = 0
                        }
                        var Vx = 2,
                          Ix = 0,
                          lx = Zx,
                          yx = Fx - Xx & 32767;
                        if (qx > 2 && Dx == ux(Tx - yx))
                          for (var Ux = Math.min(Px, qx) - 1, kx = Math.min(32767, Tx), Mx = Math.min(258, qx); kx >= yx && --lx && Fx != Xx;) {
                            if (xx[Tx + Vx] == xx[Tx + Vx - yx]) {
                              for (var Jx = 0; Mx > Jx && xx[Tx + Jx] == xx[Tx + Jx - yx]; ++Jx);
                              if (Jx > Vx) {
                                if (Vx = Jx, Ix = yx, Jx > Ux) break;
                                var ex = Math.min(yx, Jx - 2),
                                  mx = 0;
                                for (gx = 0; ex > gx; ++gx) {
                                  var Lx = Tx - yx + gx + 32768 & 32767,
                                    Ox = Lx - Yx[Lx] + 32768 & 32767;
                                  Ox > mx && (mx = Ox, Xx = Lx)
                                }
                              }
                            }
                            yx += (Fx = Xx) - (Xx = Yx[Fx]) + 32768 & 32767
                          }
                        if (Ix) {
                          ax[Qx++] = 268435456 | Nc[Vx] << 18 | Cc[Ix];
                          var Wx = 31 & Nc[Vx],
                            ix = 31 & Cc[Ix];
                          bx += Lc[Wx] + Oc[ix], ++Rx[257 + Wx], ++tx[ix], nx = Tx + Vx, ++Ax
                        } else ax[Qx++] = xx[Tx], ++Rx[xx[Tx]]
                      }
                    }
                    cx = YT(xx, fx, vx, ax, Rx, tx, bx, Qx, wx, Tx - wx, cx)
                  }
                return fT(ox, 0, Kx + oT(cx) + 8)
              }(vx = xx, null == (Bx = Ex).level ? 6 : Bx.level, null == Bx.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(vx.length)))) : 12 + Bx.mem, ox, 0, !0)),
              cx = fx.length;
            return function(xx, Ex) {
              var Hx = Ex.filename;
              if (xx[0] = 31, xx[1] = 139, xx[2] = 8, xx[8] = 2 > Ex.level ? 4 : 9 == Ex.level ? 2 : 0, xx[9] = 3, 0 != Ex.mtime && GT(xx, 4, Math.floor(new Date(Ex.mtime || Date.now()) / 1e3)), Hx) {
                xx[3] = 8;
                for (var Kx = 0; Hx.length >= Kx; ++Kx) xx[Kx + 10] = Hx.charCodeAt(Kx)
              }
            }(fx, Ex), GT(fx, cx - 8, Hx.d()), GT(fx, cx - 4, Kx), fx
          }(function(xx) {
            var Ex = xx.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(xx);
            for (var Hx = new Jc(xx.length + (xx.length >>> 1)), Kx = 0, rx = function(xx) {
                Hx[Kx++] = xx
              }, vx = 0; Ex > vx; ++vx) {
              if (Kx + 5 > Hx.length) {
                var Bx = new Jc(Kx + 8 + (Ex - vx << 1));
                Bx.set(Hx), Hx = Bx
              }
              var ox = xx.charCodeAt(vx);
              128 > ox ? rx(ox) : 2048 > ox ? (rx(192 | ox >>> 6), rx(128 | 63 & ox)) : ox > 55295 && 57344 > ox ? (rx(240 | (ox = 65536 + (1047552 & ox) | 1023 & xx.charCodeAt(++vx)) >>> 18), rx(128 | ox >>> 12 & 63), rx(128 | ox >>> 6 & 63), rx(128 | 63 & ox)) : (rx(224 | ox >>> 12), rx(128 | ox >>> 6 & 63), rx(128 | 63 & ox))
            }
            return fT(Hx, 0, Kx)
          }(Uf(Ex)), {
            mtime: 0
          });
          return {
            contentType: RT,
            body: xx.buffer.slice(xx.byteOffset, xx.byteOffset + xx.byteLength),
            estimatedSize: xx.byteLength
          }
        }
        if (Hx === Gc.Base64) {
          const xx = function(xx) {
              return xx ? btoa(encodeURIComponent(xx).replace(/%([0-9A-F]{2})/g, ((xx, Ex) => String.fromCharCode(parseInt(Ex, 16))))) : xx
            }(Uf(Ex)),
            Hx = (xx => "data=" + encodeURIComponent("string" == typeof xx ? xx : Uf(xx)))(xx);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Hx,
            estimatedSize: new Blob([Hx]).size
          }
        }
        const Kx = Uf(Ex);
        return {
          contentType: "application/json",
          body: Kx,
          estimatedSize: new Blob([Kx]).size
        }
      },
      wT = xx => {
        const Ex = () => "sendBeacon" === xx.transport ? {
          url: QT(xx.url, {
            compression: Gc.Base64
          }),
          encodedBody: nT(dr(dr({}, xx), {}, {
            compression: Gc.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: bT(xx.url, "compression"),
          encodedBody: nT(dr(dr({}, xx), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Hx;
        try {
          Hx = nT(xx)
        } catch (Hx) {
          if (dv(xx.compression, Mf(xx.url, "compression"))) return IB.error("Failed to gzip request body, sending uncompressed payload", Hx), Ex();
          throw Hx
        }
        return Hx && dv(xx.compression, Mf(xx.url, "compression")) && !((Kx = Hx.body) instanceof ArrayBuffer ? Sv(new Uint8Array(Kx)) : ArrayBuffer.isView(Kx) && Sv(new Uint8Array(Kx.buffer, Kx.byteOffset, Kx.byteLength))) ? (AT = !0, Ex()) : {
          url: xx.url,
          encodedBody: Hx
        };
        var Kx
      },
      DT = xx => {
        try {
          return wT(xx)
        } catch (vx) {
          var Ex;
          return IB.error(vx), void(null === (Ex = xx.callback) || void 0 === Ex || Ex.call(xx, {
            statusCode: 0,
            error: vx
          }))
        }
      },
      FT = function() {
        var xx = eH((function*(xx) {
          const Ex = yield function(xx) {
            return Av.apply(this, arguments)
          }(Uf(xx.data), vx.DEBUG, {
            rethrow: !0
          });
          if (!Ex) return xx;
          const Hx = yield Ex.arrayBuffer();
          return dr(dr({}, xx), {}, {
            _encodedBody: {
              contentType: RT,
              body: Hx,
              estimatedSize: Hx.byteLength
            }
          })
        }));
        return function(Ex) {
          return xx.apply(this, arguments)
        }
      }(),
      XT = /Failed to fetch|NetworkError|Load failed/i,
      qT = xx => "TypeError" === (null == xx ? void 0 : xx.name) && XT.test((null == xx ? void 0 : xx.message) || ""),
      gT = xx => {
        try {
          const Ex = function(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof xx || !xx) return;
            const Hx = xx.trim(),
              Kx = /^\d+\s*,/.test(Hx) ? Hx.slice(0, Hx.indexOf(",")).trim() : Hx;
            if (/^\d+$/.test(Kx)) {
              const xx = 1e3 * Math.min(Number(Kx), 300);
              return xx > 0 ? xx : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Kx)) return;
            const rx = /^\w{3} \w{3} /.test(Kx) ? Kx + " GMT" : Kx,
              vx = Date.parse(rx) - Ex;
            return Number.isFinite(vx) && vx > 0 ? Math.min(vx, vr) : void 0
          }(xx());
          return tH(Ex) ? void 0 : Math.min(Ex, 3e4)
        } catch (xx) {
          return
        }
      },
      VT = xx => {
        const Ex = DT(xx);
        if (!Ex) return;
        const Hx = new HH;
        aT.set(Hx, !0);
        const {
          url: Kx,
          encodedBody: rx
        } = Ex;
        Hx.open(xx.method || "GET", Kx, !0);
        const {
          contentType: vx,
          body: Bx
        } = null != rx ? rx : {};
        UB(xx.headers, (function(xx, Ex) {
          Hx.setRequestHeader(Ex, xx)
        })), vx && Hx.setRequestHeader("Content-Type", vx), xx.timeout && (Hx.timeout = xx.timeout), Hx.onreadystatechange = () => {
          if (4 === Hx.readyState) {
            var Ex;
            const Kx = {
              statusCode: Hx.status,
              text: Hx.responseText
            };
            if (200 === Hx.status) try {
              Kx.json = JSON.parse(Hx.responseText)
            } catch (xx) {}
            null === (Ex = xx.callback) || void 0 === Ex || Ex.call(xx, Kx, gT((() => Hx.getResponseHeader("Retry-After"))))
          }
        }, Hx.send(Bx)
      },
      IT = xx => {
        const Ex = DT(xx);
        if (!Ex) return;
        const {
          url: Hx,
          encodedBody: Kx
        } = Ex, {
          contentType: rx,
          body: vx,
          estimatedSize: Bx
        } = null != Kx ? Kx : {}, ox = new Headers;
        UB(xx.headers, (function(xx, Ex) {
          ox.append(Ex, xx)
        })), rx && ox.append("Content-Type", rx);
        let fx = null,
          cx = !1;
        if (KH) {
          const Ex = new KH;
          fx = {
            signal: Ex.signal,
            timeout: setTimeout((() => {
              cx = !0;
              try {
                Ex.abort(cr("AbortError", "PostHog request timed out" + ((Hx = xx.timeout) ? ` after ${Hx}ms` : "")))
              } catch (xx) {
                px(xx)
              }
              var Hx
            }), xx.timeout)
          }
        }
        let Tx = !1;
        const px = Ex => {
          var Hx;
          Tx || (Tx = !0, cx && "AbortError" === (null == Ex ? void 0 : Ex.name) || qT(Ex) ? IB.warn(Ex) : IB.error(Ex), null === (Hx = xx.callback) || void 0 === Hx || Hx.call(xx, {
            statusCode: 0,
            error: Ex
          }))
        };
        let hx = 0;
        const Px = () => {
          tT -= hx, hx = 0, fx && clearTimeout(fx.timeout)
        };
        try {
          const Ex = dr({
              method: (null == xx ? void 0 : xx.method) || "GET",
              headers: ox,
              referrerPolicy: "strict-origin",
              body: vx,
              signal: null == fx ? void 0 : fx.signal
            }, xx.fetchOptions),
            Kx = null != Bx ? Bx : tH(vx) ? 0 : void 0;
          Ex.keepalive = "POST" === Ex.method && !xx._keepaliveDisabled && !1 !== Ex.keepalive && Ex.body === vx && !tH(Kx) && Kx >= 0 && 52428.8 > tT + Kx, Ex.keepalive && (hx = Kx, tT += hx), EH(Hx, Ex).then((Ex => Ex.text().then((Hx => {
            var Kx;
            if (Tx) return;
            const rx = {
              statusCode: Ex.status,
              text: Hx
            };
            if (200 === Ex.status) try {
              rx.json = JSON.parse(Hx)
            } catch (xx) {
              IB.error(xx)
            }
            Tx = !0, Px(), null === (Kx = xx.callback) || void 0 === Kx || Kx.call(xx, rx, gT((() => Ex.headers.get("Retry-After"))))
          })))).catch((xx => {
            Px(), px(xx)
          })).finally(Px)
        } catch (xx) {
          Px(), px(xx)
        }
      },
      lT = xx => {
        try {
          var Ex;
          const {
            url: Hx,
            encodedBody: Kx
          } = wT(xx), {
            contentType: rx,
            body: vx,
            estimatedSize: Bx
          } = null != Kx ? Kx : {};
          if (!vx) return;
          const ox = vx instanceof Blob ? vx : new Blob([vx], {
            type: rx
          });
          if (CE.sendBeacon(Hx, ox)) return;
          const fx = GH(xx.data) ? xx.data : null === (Ex = xx.data) || void 0 === Ex ? void 0 : Ex.batch;
          if (GH(fx) && fx.length > 1 && (null != Bx ? Bx : 0) > 16384) {
            const Ex = Math.ceil(fx.length / 2),
              Hx = Ex => GH(xx.data) ? Ex : dr(dr({}, xx.data), {}, {
                batch: Ex
              });
            return lT(dr(dr({}, xx), {}, {
              data: Hx(fx.slice(0, Ex))
            })), void lT(dr(dr({}, xx), {}, {
              data: Hx(fx.slice(Ex))
            }))
          }
          IB.warn(`Beacon of ~${null!=Bx?Bx:0} bytes was rejected by the browser, falling back to ${EH?"fetch":"XHR"}`), EH ? IT(dr(dr({}, xx), {}, {
            _keepaliveDisabled: !0
          })) : VT(xx)
        } catch (xx) {
          IB.warn("Beacon send failed", xx)
        }
      },
      yT = (xx, Ex, Hx, Kx) => {
        const rx = "query" === Kx ? "POST" === Ex ? "sent_at" : "_" : void 0;
        return QT(Hx === Gc.GZipJS ? bT(xx, "compression") : xx, dr(dr({}, rx ? {
          [rx]: Date.now().toString()
        } : {}), Hx === Gc.GZipJS ? {} : {
          compression: Hx
        }))
      },
      UT = (() => {
        const xx = [];
        return EH && xx.push({
          transport: "fetch",
          method: IT
        }), HH && xx.push({
          transport: "XHR",
          method: VT
        }), (null == CE ? void 0 : CE.sendBeacon) && xx.push({
          transport: "sendBeacon",
          method: lT
        }), xx
      })();
    let kT = !uT && -1 === (null == vH ? void 0 : vH.indexOf("MSIE")) && -1 === (null == vH ? void 0 : vH.indexOf("Mozilla"));

    function MT(xx, Ex, Hx) {
      var Kx, rx, vx;
      Hx && (Ex = dr(dr({}, Ex), {}, {
        callback: xx => Hx(xx)
      })), xx.__loaded ? kT ? xx.__request_queue.push(Ex) : xx.rateLimiter.isServerRateLimited(Ex.batchKey) ? Ex.fireCallbackOnDrop && (null === (rx = Ex.callback) || void 0 === rx || rx.call(Ex, {
        statusCode: 429
      })) : (Ex.transport = Ex.transport || xx.config.api_transport, Ex.headers = dr(dr({}, xx.config.request_headers), Ex.headers), Ex.compression = "best-available" === Ex.compression ? null !== (Kx = xx.compression) && void 0 !== Kx ? Kx : Ex.compressionFallback : Ex.compression, (tH(xx.config.disable_beacon) ? xx.config.__preview_disable_beacon : xx.config.disable_beacon) && (Ex.disableTransport = ["sendBeacon"]), Ex.fetchOptions = Ex.fetchOptions || xx.config.fetch_options, ((xx, Ex) => {
        var Hx, Kx, rx;
        const vx = dr(dr({}, xx), {}, {
          callback: null != Ex ? Ex : Ex => {
            var Hx;
            return null === (Hx = xx.callback) || void 0 === Hx ? void 0 : Hx.call(xx, Ex)
          }
        });
        vx.timeout = vx.timeout || 6e4;
        const Bx = null !== (Hx = vx.transport) && void 0 !== Hx ? Hx : "fetch";
        "sendBeacon" === Bx && tH(vx.compression) && vx.data && (vx.compression = Gc.Base64), "POST" === vx.method && vx.data && ("capture-body" === vx.timestampMode ? vx.data = (xx => {
          var Ex, Hx;
          const Kx = (GH(xx) ? xx : [xx]).map((xx => dr(dr({}, xx), xx.timestamp instanceof Date && !isNaN(xx.timestamp.getTime()) ? {
              timestamp: xx.timestamp.toISOString()
            } : {}))),
            rx = Kx[0];
          return {
            api_key: null !== (Ex = null == rx || null === (Hx = rx.properties) || void 0 === Hx ? void 0 : Hx.token) && void 0 !== Ex ? Ex : null == rx ? void 0 : rx.token,
            batch: Kx,
            sent_at: (new Date).toISOString()
          }
        })(vx.data) : "body" === vx.timestampMode && (vx.data = function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return GH(xx) ? xx.map((xx => dr(dr({}, xx), {}, {
            sent_at: Ex
          }))) : dr(dr({}, xx), {}, {
            sent_at: Ex
          })
        }(vx.data))), vx.url = yT(vx.url, vx.method, vx.compression, vx.timestampMode);
        const ox = UT.filter((xx => !vx.disableTransport || !xx.transport || !vx.disableTransport.includes(xx.transport))),
          fx = null !== (Kx = null === (rx = function(xx, Ex) {
            for (let Hx = 0; xx.length > Hx; Hx++)
              if (Ex(xx[Hx])) return xx[Hx]
          }(ox, (xx => xx.transport === Bx))) || void 0 === rx ? void 0 : rx.method) && void 0 !== Kx ? Kx : ox[0].method;
        if (!fx) throw new Error("No available transport method");
        const cx = xx => {
          try {
            fx(xx)
          } catch (xx) {
            var Ex;
            qT(xx) ? IB.warn(xx) : IB.error(xx), null === (Ex = vx.callback) || void 0 === Ex || Ex.call(vx, {
              statusCode: 0,
              error: xx
            })
          }
        };
        "sendBeacon" !== Bx && !vx.preferSyncCompression && vx.data && vx.compression === Gc.GZipJS && rH && "undefined" != typeof Promise && !AT ? FT(vx).then((xx => {
          cx(xx)
        })).catch((Ex => {
          if (Gv(Ex)) return AT = !0, void cx(dr(dr({}, vx), {}, {
            compression: void 0,
            url: yT(xx.url, xx.method, void 0, xx.timestampMode)
          }));
          (xx => {
            if (!xx || "object" != typeof xx) return !1;
            const Ex = "name" in xx ? String(xx.name) : "";
            return Gv(xx) || Ex === Yv
          })(Ex) && (AT = !0), cx(vx)
        })) : cx(vx)
      })(Ex, ((Kx, rx) => {
        var vx, Bx, ox;
        xx.rateLimiter.checkForLimiting(Kx), 400 > Kx.statusCode || null === (vx = (Bx = xx.config).on_request_error) || void 0 === vx || vx.call(Bx, Kx), Hx ? Hx(Kx, rx) : null === (ox = Ex.callback) || void 0 === ox || ox.call(Ex, Kx)
      }))) : Ex.fireCallbackOnDrop && (null === (vx = Ex.callback) || void 0 === vx || vx.call(Ex, {
        statusCode: 0
      }))
    }
    var JT = class {
      constructor(xx, Ex) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = WH((null == Ex ? void 0 : Ex.flush_interval_ms) || 3e3, 250, 5e3, IB.createLogger("flush interval"), 3e3), this._sendRequest = xx
      }
      enqueue(xx) {
        this._queue.push(xx), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const xx = this._queue.length > 0 ? this._formatQueue() : {},
          Ex = Object.values(xx);
        [...Ex.filter((xx => 0 === xx.url.indexOf("/e"))), ...Ex.filter((xx => 0 !== xx.url.indexOf("/e")))].map((xx => {
          this._sendRequestSafely(dr(dr({}, xx), {}, {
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
          const xx = this._formatQueue();
          for (const Ex in xx) this._sendRequestSafely(xx[Ex])
        }
      }
      _sendRequestSafely(xx, Ex) {
        try {
          this._sendRequest(xx, Ex)
        } catch (xx) {
          IB.error(xx)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const xx = {},
          Ex = {};
        UB(this._queue, (Hx => {
          var Kx;
          const rx = Hx,
            vx = ((rx ? rx.batchKey : null) || rx.url) + (rx.batchGroup ? `:${rx.batchGroup}` : "");
          tH(xx[vx]) && (xx[vx] = dr(dr({}, rx), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Ex[vx] = []), null === (Kx = xx[vx].data) || void 0 === Kx || Kx.push(rx.data), rx.callback && Ex[vx].push(rx.callback)
        }));
        for (const Hx in Ex) {
          const Kx = Ex[Hx];
          Kx.length && (xx[Hx].callback = xx => {
            for (const Ex of Kx) Ex(xx)
          })
        }
        return this._queue = [], xx
      }
    };
    const eT = ["retriesPerformedSoFar"];
    var mT = class {
        constructor(xx) {
          this._instance = xx, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!tH(zE) && "onLine" in zE.navigator) {
            if (this._areWeOnline = zE.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, WB(zE, "online", this._onlineListener), WB(zE, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(xx, Ex) {
          let {
            retriesPerformedSoFar: Hx
          } = xx, Kx = bv(xx, eT);
          DH(Hx) && (Kx.url = QT(Kx.url, {
            retry_count: Hx
          })), MT(this._instance, Ex ? dr(dr({}, Kx), {}, {
            transport: Ex
          }) : Kx, ((xx, Ex) => {
            var rx;
            if (200 !== xx.statusCode && (400 > xx.statusCode || xx.statusCode >= 500)) {
              if ((0 === xx.statusCode ? 3 : 10) > (null != Hx ? Hx : 0)) return void this._enqueue(dr({
                retriesPerformedSoFar: Hx
              }, Kx), Ex);
              0 === xx.statusCode && IB.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Hx?Hx:0} retries.`)
            }
            null === (rx = Kx.callback) || void 0 === rx || rx.call(Kx, xx)
          }))
        }
        _enqueue(xx, Ex) {
          const Hx = xx.retriesPerformedSoFar || 0;
          xx.retriesPerformedSoFar = Hx + 1;
          const Kx = Math.max(function(xx) {
              const Ex = 3e3 * Math.pow(2, xx),
                Hx = Ex / 2,
                Kx = Math.min(18e5, Ex),
                rx = (Math.random() - .5) * (Kx - Hx);
              return Math.ceil(Kx + rx)
            }(Hx), null != Ex ? Ex : 0),
            rx = Date.now() + Kx;
          this._queue.push({
            retryAt: rx,
            requestOptions: xx
          });
          let vx = `Enqueued failed request for retry in ${Kx}`;
          navigator.onLine || (vx += " (Browser is offline)"), IB.warn(vx), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const xx = Date.now(),
            Ex = [],
            Hx = this._queue.filter((Hx => xx > Hx.retryAt || (Ex.push(Hx), !1)));
          if (this._queue = Ex, Hx.length > 0)
            for (const {
                requestOptions: Kx
              }
              of Hx) this.retriableRequest(Kx)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, tH(zE) || (this._onlineListener && (zE.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (zE.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: xx
            }
            of this._queue) try {
            this._instance._send_request(dr(dr({}, xx), {}, {
              callback: GH(xx.data) ? void 0 : xx.callback,
              transport: "sendBeacon"
            }))
          } catch (Kx) {
            IB.error(Kx)
          }
          this._queue = []
        }
      },
      LT = class {
        constructor(xx) {
          this._instance = xx, this._updateScrollData = () => {
            var xx, Ex, Hx, Kx;
            this._context || (this._context = {});
            const rx = this.scrollElement(),
              vx = this.scrollY(),
              Bx = rx ? Math.max(0, rx.scrollHeight - rx.clientHeight) : 0,
              ox = vx + ((null == rx ? void 0 : rx.clientHeight) || 0),
              fx = (null == rx ? void 0 : rx.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(vx), this._context.maxScrollY = Math.max(vx, null !== (xx = this._context.maxScrollY) && void 0 !== xx ? xx : 0), this._context.maxScrollHeight = Math.max(Bx, null !== (Ex = this._context.maxScrollHeight) && void 0 !== Ex ? Ex : 0), this._context.lastContentY = ox, this._context.maxContentY = Math.max(ox, null !== (Hx = this._context.maxContentY) && void 0 !== Hx ? Hx : 0), this._context.maxContentHeight = Math.max(fx, null !== (Kx = this._context.maxContentHeight) && void 0 !== Kx ? Kx : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const xx = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), xx
        }
        startMeasuringScrollPosition() {
          WB(zE, "scroll", this._updateScrollData, {
            capture: !0
          }), WB(zE, "scrollend", this._updateScrollData, {
            capture: !0
          }), WB(zE, "resize", this._updateScrollData)
        }
        scrollElement() {
          var xx;
          if (!this._scrollRoot) return null == zE || null === (xx = zE.document) || void 0 === xx ? void 0 : xx.documentElement;
          {
            const xx = GH(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Hx of xx) {
              var Ex;
              const xx = null == zE || null === (Ex = zE.document) || void 0 === Ex ? void 0 : Ex.querySelector(Hx);
              if (xx) return xx
            }
          }
        }
        _scrollPosition(xx) {
          var Ex, Hx;
          const Kx = "y" === xx ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const xx = this.scrollElement();
            return xx && xx[Kx] || 0
          }
          return zE ? "y" === xx ? zE.scrollY || zE.pageYOffset || (null === (Ex = zE.document) || void 0 === Ex || null === (Ex = Ex.documentElement) || void 0 === Ex ? void 0 : Ex.scrollTop) || 0 : zE.scrollX || zE.pageXOffset || (null === (Hx = zE.document) || void 0 === Hx || null === (Hx = Hx.documentElement) || void 0 === Hx ? void 0 : Hx.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const OT = xx => Kc(null == xx ? void 0 : xx.config.mask_personal_data_properties, null == xx ? void 0 : xx.config.custom_personal_data_properties, null == xx ? void 0 : xx.config.disable_capture_url_hashes);
    var WT = class {
        constructor(xx, Ex, Hx, Kx) {
          this._onSessionIdCallback = xx => {
            const Ex = this._getStored();
            if (Ex && Ex.sessionId === xx) return;
            const Hx = {
              sessionId: xx,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [GE]: Hx
            })
          }, this._instance = xx, this._sessionIdManager = Ex, this._persistence = Hx, this._sessionSourceParamGenerator = Kx || OT, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[GE]
        }
        getSetOnceProps() {
          var xx;
          const Ex = null === (xx = this._getStored()) || void 0 === xx ? void 0 : xx.props;
          return Ex ? "r" in Ex ? rc(Ex, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Ex.referringDomain,
            $pathname: Ex.initialPathName,
            utm_source: Ex.utm_source,
            utm_campaign: Ex.utm_campaign,
            utm_medium: Ex.utm_medium,
            utm_content: Ex.utm_content,
            utm_term: Ex.utm_term
          } : {}
        }
        getSessionProps() {
          const xx = {};
          return UB(eB(this.getSetOnceProps()), ((Ex, Hx) => {
            "$current_url" === Hx && (Hx = "url"), xx[`$session_entry_${ZH(Hx)}`] = Ex
          })), xx
        }
      },
      iT = class {
        on(xx, Ex) {
          return this._events[xx] || (this._events[xx] = []), this._events[xx].push(Ex), () => {
            this._events[xx] = this._events[xx].filter((xx => xx !== Ex))
          }
        }
        emit(xx, Ex) {
          for (const Hx of this._events[xx] || []) Hx(Ex);
          for (const Hx of this._events["*"] || []) Hx(xx, Ex)
        }
        constructor() {
          this._events = {}
        }
      };
    const zT = lB("[SessionId]"),
      NT = 864e5;
    var CT = class {
      on(xx, Ex) {
        return this._eventEmitter.on(xx, Ex)
      }
      constructor(xx, Ex, Hx) {
        var Kx;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new iT, this._sessionHasBeenIdleTooLong = (xx, Ex) => !(!DH(xx) || !DH(Ex)) && Math.abs(xx - Ex) > this.sessionTimeoutMs, !xx.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === xx.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = xx.config, this._persistence = xx.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Ex || Ho, this._windowIdGenerator = Hx || Ho;
        const rx = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * WH(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, zT.createLogger("session_idle_timeout_seconds"), 1800), xx.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + rx + "_window_id", this._primary_window_exists_storage_key = "ph_" + rx + "_primary_window_exists", this._canUseSessionStorage()) {
          const xx = Ao._parse(this._window_id_storage_key),
            Ex = Ao._parse(this._primary_window_exists_storage_key);
          xx && !Ex ? this._windowId = xx : Ao._remove(this._window_id_storage_key), Ao._set(this._primary_window_exists_storage_key, !0)
        }(null === (Kx = this._config.bootstrap) || void 0 === Kx ? void 0 : Kx.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(xx) {
        return tH(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(xx), this._sessionId && xx(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Ex => Ex !== xx))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Ao._is_supported()
      }
      _setWindowId(xx) {
        xx !== this._windowId && (this._windowId = xx, this._canUseSessionStorage() && Ao._set(this._window_id_storage_key, xx))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Ao._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(xx) {
        const Ex = this._lastPersistedActivityTimestamp;
        return !QH(Ex) && !QH(xx) && 5e3 > Math.abs(xx - Ex)
      }
      _setSessionId(xx, Ex, Hx) {
        const Kx = Ex !== this._sessionActivityTimestamp,
          rx = !(xx !== this._sessionId || Hx !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Hx, this._sessionActivityTimestamp = Ex, this._sessionId = xx, rx && !Kx || rx && this._isActivityChangeBelowGranularity(Ex) || (this._lastPersistedActivityTimestamp = Ex, this._persistence.register({
          [Cx]: [Ex, xx, Hx]
        }))
      }
      _useCrossTabRefreshHardening() {
        var xx;
        const Ex = null === (xx = this._config) || void 0 === xx ? void 0 : xx.persistence_save_debounce_ms;
        return DH(Ex) && Ex > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Cx) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var xx;
        if (QH(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Ex, Hx] = this._getSessionId();
        Ex === this._sessionId && Hx === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Cx]: [this._sessionActivityTimestamp, null !== (xx = this._sessionId) && void 0 !== xx ? xx : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [xx] = this._getSessionId(), Ex = DH(xx) ? xx : 0, Hx = DH(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Ex, Hx)
      }
      _isSessionIdleAfterCrossTabRefresh(xx) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(xx, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const xx = this._persistence.props[Cx];
        return GH(xx) && 2 === xx.length && xx.push(xx[0]), xx || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Hx = function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Hx = (xx => {
              const Ex = xx.replace(/-/g, "");
              if (32 !== Ex.length) throw new Error("Not a valid UUID");
              if ("7" !== Ex[12]) throw new Error("Not a UUIDv7");
              return parseInt(Ex.substring(0, 12), 16)
            })(xx);
            return Hx > Ex + 6e4 ? void zT.error("Bootstrap sessionID cannot be in the future") : Hx
          } catch (xx) {
            return void zT.error("Invalid sessionID in bootstrap", xx)
          }
        }(xx);
        return !tH(Hx) && (Ex ? this._pendingBootstrapSession = {
          sessionId: xx,
          sessionStartTimestamp: Hx
        } : this._setSessionId(xx, (new Date).getTime(), Hx), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && zE && (zE.removeEventListener(mE, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Ao._remove(this._primary_window_exists_storage_key)
        }, WB(zE, mE, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Kx = Ex || (new Date).getTime(),
          rx = this._sessionId;
        if (Hx) this._lastCookieSyncTimestamp = Kx;
        else if (QH(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Kx || Kx - this._lastCookieSyncTimestamp >= 1e3) {
          var vx, Bx;
          null === (vx = (Bx = this._persistence).syncCookieProperties) || void 0 === vx || vx.call(Bx), this._lastCookieSyncTimestamp = Kx
        }
        let [, ox, fx] = this._getSessionId();
        const cx = !tH(rx) && ox !== rx,
          Tx = this._freshestActivityTimestamp();
        let px = this._getWindowId();
        const hx = this._pendingBootstrapSession,
          Px = !!hx && (hx.sessionStartTimestamp > Kx + 6e4 || Kx - hx.sessionStartTimestamp > NT),
          Zx = hx ? Px : DH(fx) && Math.abs(Kx - fx) > NT;
        let jx = !1,
          Yx = cx,
          Sx = !ox || !!hx;
        const dx = ox;
        let Gx = !Sx && !xx && this._sessionHasBeenIdleTooLong(Kx, Tx);
        if (Gx && (Gx = this._isSessionIdleAfterCrossTabRefresh(Kx), Gx || zT.info("cross-tab refresh kept the session alive", {
            sessionId: ox
          }), [, ox, fx] = this._getSessionId(), Gx || (Sx = !ox || !!hx)), Sx || Gx || Zx) {
          Yx = !1;
          const xx = hx && !Px;
          ox = xx ? hx.sessionId : this._sessionIdGenerator(), px = this._windowIdGenerator(), zT.info("new session ID assigned", {
            sessionId: ox,
            windowId: px,
            bootstrapped: !!xx,
            changeReason: {
              noSessionId: Sx,
              activityTimeout: Gx,
              sessionPastMaximumLength: Zx
            }
          }), fx = xx ? hx.sessionStartTimestamp : Kx, this._pendingBootstrapSession = void 0, jx = !0
        } else px || (px = this._windowIdGenerator(), jx = !0), Yx = Yx || ox !== dx, Yx && (zT.info("adopted cross-tab session id", {
          sessionId: ox,
          windowId: px
        }), jx = !0);
        const ux = DH(Tx) && xx && !Zx ? Tx : Kx,
          ax = DH(fx) ? fx : (new Date).getTime();
        this._setWindowId(px), this._setSessionId(ox, ux, ax), xx || this._resetIdleTimer();
        const Rx = {
          noSessionId: Sx,
          activityTimeout: Gx,
          sessionPastMaximumLength: Zx,
          crossTabAdoption: Yx
        };
        return jx && this._sessionIdChangedHandlers.forEach((xx => xx(ox, px, Rx))), {
          sessionId: ox,
          windowId: px,
          sessionStartTimestamp: ax,
          changeReason: jx ? Rx : void 0,
          lastActivityTimestamp: Tx
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const xx = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: xx
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const sT = function(xx, Ex) {
      if (!xx) return !1;
      const Hx = xx.userAgent;
      if (Hx && OH(Hx, Ex)) return !0;
      try {
        const Hx = null == xx ? void 0 : xx.userAgentData;
        if ((null == Hx ? void 0 : Hx.brands) && Hx.brands.some((xx => OH(null == xx ? void 0 : xx.brand, Ex)))) return !0
      } catch (xx) {}
      return !!xx.webdriver
    };

    function xp() {
      return (xp = eH((function*() {
        const xx = null == CE ? void 0 : CE.userAgentData;
        if (null == xx ? void 0 : xx.getHighEntropyValues) try {
          const Ex = yield xx.getHighEntropyValues(["model"]), Hx = null == Ex ? void 0 : Ex.model;
          return AH(Hx) && Hx.length > 0 ? Hx : void 0
        } catch (xx) {
          return void IB.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", xx)
        }
      }))).apply(this, arguments)
    }

    function Ep(xx, Ex) {
      let Hx = `$survey_${Ex}/${xx.id}`;
      return xx.current_iteration && xx.current_iteration > 0 && (Hx = `$survey_${Ex}/${xx.id}/${xx.current_iteration}`), Hx
    }

    function Hp(xx) {
      var Ex;
      return !!(null === (Ex = xx.conditions) || void 0 === Ex || null === (Ex = Ex.events) || void 0 === Ex || null === (Ex = Ex.values) || void 0 === Ex ? void 0 : Ex.length)
    }
    const Kp = (xx, Ex) => {
        if (!(xx => {
            try {
              new RegExp(xx)
            } catch (xx) {
              return !1
            }
            return !0
          })(Ex)) return !1;
        try {
          return new RegExp(Ex).test(xx)
        } catch (xx) {
          return !1
        }
      },
      rp = xx => xx.toLowerCase(),
      vp = {
        exact: (xx, Ex) => Ex.some((Ex => xx.some((xx => Ex === xx)))),
        is_not: (xx, Ex) => Ex.every((Ex => xx.every((xx => Ex !== xx)))),
        regex: (xx, Ex) => Ex.some((Ex => xx.some((xx => Kp(Ex, xx))))),
        not_regex: (xx, Ex) => Ex.every((Ex => xx.every((xx => !Kp(Ex, xx))))),
        icontains: (xx, Ex) => Ex.map(rp).some((Ex => xx.map(rp).some((xx => Ex.includes(xx))))),
        not_icontains: (xx, Ex) => Ex.map(rp).every((Ex => xx.map(rp).every((xx => !Ex.includes(xx))))),
        gt: (xx, Ex) => Ex.some((Ex => {
          const Hx = parseFloat(Ex);
          return !isNaN(Hx) && xx.some((xx => Hx > parseFloat(xx)))
        })),
        lt: (xx, Ex) => Ex.some((Ex => {
          const Hx = parseFloat(Ex);
          return !isNaN(Hx) && xx.some((xx => Hx < parseFloat(xx)))
        }))
      };

    function Bp(xx, Ex) {
      return !xx || Object.entries(xx).every((xx => {
        let [Hx, Kx] = xx;
        const rx = null == Ex ? void 0 : Ex[Hx];
        if (null == rx) return !1;
        const vx = vp[Kx.operator];
        return !!vx && vx(Kx.values.map(String), [String(rx)])
      }))
    }

    function op(xx, Ex, Hx) {
      return Uf({
        distinct_id: xx,
        userPropertiesToSet: Ex,
        userPropertiesToSetOnce: Hx
      })
    }
    const fp = "custom",
      cp = "i.posthog.com",
      Tp = /^\/static\//,
      pp = ["/s/", "/e/", "/i/"];
    var hp = class {
      constructor(xx) {
        this._regionCache = {}, this.instance = xx
      }
      get apiHost() {
        const xx = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === xx ? "https://us.i.posthog.com" : xx
      }
      get flagsApiHost() {
        const xx = this.instance.config.flags_api_host;
        return xx ? xx.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var xx;
        let Ex = null === (xx = this.instance.config.ui_host) || void 0 === xx ? void 0 : xx.replace(/\/$/, "");
        return Ex || (Ex = this.apiHost.replace(`.${cp}`, ".posthog.com")), "https://app.posthog.com" === Ex ? "https://us.posthog.com" : Ex
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : fp), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(xx) {
        if (!Tp.test(xx)) return;
        const Ex = this.instance.config.asset_host;
        return "string" == typeof Ex && Ex.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(xx) {
        const Ex = kf(xx);
        return Ex ? Ex.protocol + "//" + Ex.host + Ex.pathname : void 0
      }
      _prepareEndpoint(xx, Ex, Hx) {
        if ("ui" === xx) return Hx;
        let Kx = Hx;
        const rx = this.instance.config.rewriteRequestPath;
        if (rx) {
          var vx;
          const xx = (null === (vx = kf(Hx)) || void 0 === vx ? void 0 : vx.href) || Hx;
          Kx = rx(new URL(xx)).toString()
        }
        if (rx && "api" === xx && pp.some((xx => 0 === Ex.indexOf(xx)))) {
          const xx = this._urlKey(Kx);
          if (xx) {
            const Ex = this.apiHost;
            let Hx = this._ingestionEndpoints;
            (null == Hx ? void 0 : Hx.apiHost) === Ex && Hx.rewriteRequestPath === rx || (Hx = {
              apiHost: Ex,
              rewriteRequestPath: rx,
              urls: new Set
            }, this._ingestionEndpoints = Hx), Hx.urls.add(xx)
          }
        }
        return Kx
      }
      isIngestionEndpoint(xx) {
        const Ex = this._ingestionEndpoints,
          Hx = this._urlKey(xx);
        return (null == Ex ? void 0 : Ex.apiHost) === this.apiHost && Ex.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Hx && Ex.urls.has(Hx)
      }
      endpointFor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Ex && (Ex = "/" === Ex[0] ? Ex : `/${Ex}`), "ui" === xx) return this._prepareEndpoint(xx, Ex, this.uiHost + Ex);
        if ("flags" === xx) return this._prepareEndpoint(xx, Ex, this.flagsApiHost + Ex);
        if ("assets" === xx) {
          const Hx = this._staticAssetHostOverride(Ex);
          if (Hx) return this._prepareEndpoint(xx, Ex, `${Hx}${Ex}`)
        }
        if (this.region === fp) return this._prepareEndpoint(xx, Ex, this.apiHost + Ex);
        const Hx = cp + Ex;
        switch (xx) {
          case "assets":
            return this._prepareEndpoint(xx, Ex, `https://${this.region}-assets.${Hx}`);
          case "api":
            return this._prepareEndpoint(xx, Ex, `https://${this.region}.${Hx}`)
        }
      }
    };
    const Pp = lB("[Surveys]"),
      Zp = xx => {
        try {
          const Ex = (xx => ((xx, Ex) => `seenSurvey_${function(xx){return xx.current_iteration&&xx.current_iteration>0?`${xx.id}_${xx.current_iteration}`:xx.id}(Ex)}`)(0, xx))(xx);
          if (localStorage.getItem(Ex)) return;
          localStorage.setItem(Ex, "true")
        } catch (xx) {
          Pp.error("Failed to persist survey seen state", xx)
        }
      },
      jp = [Rc, Ac, tc],
      Yp = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Xc
      },
      Sp = lB("[PostHog ExternalIntegrations]"),
      dp = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Gp = class {
      constructor(xx) {
        this._instance = xx
      }
      _loadScript(xx, Ex) {
        var Hx, Kx;
        null === (Hx = oH.__PosthogExtensions__) || void 0 === Hx || null === (Kx = Hx.loadExternalDependency) || void 0 === Kx || Kx.call(Hx, this._instance, xx, (xx => {
          if (xx) return Sp.error("failed to load script", xx);
          Ex()
        }))
      }
      startIfEnabledOrStop() {
        var xx;
        for (const [rx, vx] of Object.entries(null !== (xx = this._instance.config.integrations) && void 0 !== xx ? xx : {})) {
          var Ex, Hx, Kx;
          vx && !(null === (Ex = oH.__PosthogExtensions__) || void 0 === Ex || null === (Ex = Ex.integrations) || void 0 === Ex ? void 0 : Ex[rx]) && this._loadScript(dp[rx], (() => {
            var xx;
            null === (xx = oH.__PosthogExtensions__) || void 0 === xx || null === (xx = xx.integrations) || void 0 === xx || null === (xx = xx[rx]) || void 0 === xx || xx.start(this._instance)
          })), !vx && (null === (Hx = oH.__PosthogExtensions__) || void 0 === Hx || null === (Hx = Hx.integrations) || void 0 === Hx ? void 0 : Hx[rx]) && (null === (Kx = oH.__PosthogExtensions__) || void 0 === Kx || null === (Kx = Kx.integrations) || void 0 === Kx || null === (Kx = Kx[rx]) || void 0 === Kx || Kx.stop())
        }
      }
    };
    const ap = "autocapture",
      Rp = "featureFlags",
      tp = "logs",
      Ap = "surveys";
    var bp = class {
        constructor(xx) {
          this._instance = xx
        }
        initialize() {}
        get(xx) {
          const Ex = this._instance.persistence;
          if ("string" == typeof xx) return null == Ex ? void 0 : Ex.get_property(xx);
          const Hx = {};
          for (const Kx of xx) {
            const xx = null == Ex ? void 0 : Ex.get_property(Kx);
            tH(xx) || (Hx[Kx] = xx)
          }
          return Hx
        }
        set(xx, Ex) {
          var Hx;
          null === (Hx = this._instance.persistence) || void 0 === Hx || Hx.register("string" == typeof xx ? {
            [xx]: Ex
          } : xx)
        }
        remove(xx) {
          var Ex;
          null === (Ex = this._instance.persistence) || void 0 === Ex || Ex.unregister(xx)
        }
      },
      Qp = class {
        constructor(xx) {
          this.instance = xx, this._logger = IB, this.kv = new bp(xx), this.onEvent = xx => gc(this.instance._addCaptureHook(((Ex, Hx) => {
            if (Hx) try {
              xx({
                event: Ex,
                properties: Hx.properties
              })
            } catch (xx) {
              this._logger.error("Browser extension event listener failed", xx)
            }
          }))), this.onRemoteConfig = xx => {
            const Ex = Ex => {
                try {
                  xx(Ex)
                } catch (xx) {
                  this._logger.error("Browser extension remote config listener failed", xx)
                }
              },
              Hx = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Ex);
            return this.instance._lastRemoteConfig && Ex(this.instance._lastRemoteConfig), gc(Hx)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var xx;
          return null !== (xx = this.instance.get_property("$device_id")) && void 0 !== xx ? xx : this.distinctId
        }
        get deviceId() {
          const xx = this.instance.get_property(Ax);
          return "string" == typeof xx ? xx : void 0
        }
        get library() {
          return {
            name: vx.LIB_NAME,
            version: vx.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var xx, Ex;
          return null !== (xx = null === (Ex = this.instance.persistence) || void 0 === Ex ? void 0 : Ex.get_initial_props()) && void 0 !== xx ? xx : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var xx, Ex, Hx, Kx, rx;
            const vx = null === (xx = this.instance.sessionManager) || void 0 === xx ? void 0 : xx.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Ex = null == vx ? void 0 : vx.sessionId) && void 0 !== Ex ? Ex : "",
              windowId: null !== (Hx = null == vx ? void 0 : vx.windowId) && void 0 !== Hx ? Hx : "",
              sessionStartTimestamp: null !== (Kx = null == vx ? void 0 : vx.sessionStartTimestamp) && void 0 !== Kx ? Kx : 0,
              lastActivityTimestamp: null !== (rx = null == vx ? void 0 : vx.lastActivityTimestamp) && void 0 !== rx ? rx : 0
            }
          } catch (xx) {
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
          return uH(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(xx) {
          let Ex;
          switch (xx) {
            case Rp:
            case "featureFlagsCommon":
              Ex = this.instance.featureFlags;
              break;
            case tp:
              Ex = this.instance.logs;
              break;
            case Ap:
              Ex = this.instance.surveys;
              break;
            case ap:
              Ex = this.instance.autocapture
          }
          return Ex
        }
        capture(xx, Ex, Hx) {
          Hx ? this.instance.capture(xx, Ex, {
            timestamp: Hx.timestamp,
            uuid: Hx.uuid,
            $set: Hx.set,
            $set_once: Hx.setOnce
          }) : this.instance.capture(xx, Ex)
        }
        registerDynamicEventProperties(xx) {
          return gc(this.instance._registerExtensionEventProperties(xx))
        }
        sendRequest(xx) {
          var Ex = this;
          return eH((function*(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Kx;
            const rx = null !== (Kx = Hx.target) && void 0 !== Kx ? Kx : "api",
              vx = Ex.instance.requestRouter.endpointFor(rx, xx),
              Bx = "api" === rx && "/i/v1/logs" === xx,
              ox = {
                method: Hx.method,
                url: Hx.query ? QT(vx, Hx.query) : vx,
                data: Hx.body,
                headers: Hx.headers,
                timeout: Hx.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Hx.transport,
                compression: Hx.compression,
                compressionFallback: "flags" === Hx.target && "best-available" === Hx.compression ? cH.Base64 : void 0,
                timestampMode: Hx.sentAt
              };
            return Bx && (ox.batchKey = "logs"), "sendBeacon" === Hx.transport ? (Ex.instance._send_request(ox), {
              statusCode: 202
            }) : new Promise((xx => {
              ox.callback = xx, Ex.instance._send_request(ox)
            }))
          })).apply(this, arguments)
        }
      };
    const np = {};
    let wp = 0;
    const Dp = () => {},
      Fp = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Xp = "Surveys module not available",
      qp = "sanitize_properties is deprecated. Use before_send instead",
      gp = "Invalid value for property_denylist config: ",
      Vp = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Ip = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      lp = xx => "$" === xx.charAt(0) && !hH(Ip, xx),
      yp = /^[A-Za-z0-9_-]{1,400}$/,
      Up = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      kp = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Mp = ["token", "distinct_id", QE],
      Jp = "posthog",
      ep = xx => {
        const Ex = {};
        return xx && "unset" !== xx ? ("2025-11-30" > xx || (Ex.strictMinimumDuration = !0), "2026-05-30" > xx || (Ex.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > xx || (Ex.streamNetworkBody = !0), "2026-08-30" > xx || (Ex.captureJsonLd = !0), Ex) : Ex
      },
      mp = xx => {
        var Ex;
        return dr({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: OB(null == sE ? void 0 : sE.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Dp,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != xx ? xx : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: xH && AH(null == xH ? void 0 : xH.search) && -1 !== xH.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == zE || null === (Ex = zE.location) || void 0 === Ex ? void 0 : Ex.protocol),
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
          on_request_error(xx) {
            IB.error("Bad HTTP status: " + xx.statusCode + " " + xx.text)
          },
          get_device_id: xx => xx,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: eE,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Dp
        }, (xx => ({
          rageclick: xx && xx >= "2026-05-30" ? {
            content_ignorelist: Oo,
            ignore_text_selection: !0
          } : !xx || "2025-11-30" > xx || {
            content_ignorelist: !0
          },
          capture_pageview: !xx || "2025-05-24" > xx || "history_change",
          session_recording: ep(xx),
          external_scripts_inject_target: xx && xx >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: xx && xx >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: xx && xx >= "2026-05-30" ? 250 : 0,
          split_storage: !(!xx || "2026-05-30" > xx),
          detect_google_search_app: !(!xx || "2026-05-30" > xx),
          disable_capture_url_hashes: !(!xx || "2026-06-25" > xx),
          cookieWinsOnConflict: !(!xx || "unset" === xx || "2026-08-29" > xx)
        }))(xx))
      },
      Lp = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Op = xx => {
        const Ex = {};
        for (const [rx, vx] of Lp) tH(xx[rx]) || (Ex[vx] = xx[rx]);
        const Hx = kB({}, Ex, xx),
          Kx = xx.__preview_external_dependency_versioned_paths;
        return tH(Kx) || (tH(xx.strict_script_versioning) && (Hx.strict_script_versioning = !!Kx), AH(Kx) && tH(xx.asset_host) && (Hx.asset_host = Kx)), GH(xx.property_blacklist) && (tH(xx.property_denylist) ? Hx.property_denylist = xx.property_blacklist : GH(xx.property_denylist) ? Hx.property_denylist = [...xx.property_blacklist, ...xx.property_denylist] : IB.error(gp + xx.property_denylist)), Hx
      };
    var Wp = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(xx) {
          IB.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = xx
        }
      },
      ip = class xx {
        _removeExtension(xx) {
          if (!xx) return;
          const Ex = this._extensions.indexOf(xx); - 1 !== Ex && this._extensions.splice(Ex, 1)
        }
        _replaceExtension(xx, Ex) {
          var Hx;
          return this._removeExtension(xx), this._extensions.push(Ex), null === (Hx = Ex.initialize) || void 0 === Hx || Hx.call(Ex), Ex
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const xx = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!xx && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let Ex, Hx, Kx;
          xx ? (Ex = `persistence is set to '${this.config.persistence}'`, Hx = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Kx = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Ex = "persistence is disabled (disable_persistence is true)", Hx = "on every page load", Kx = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Ex} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Hx}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Kx}`)
        }
        _syncCookielessIdentity() {
          const xx = this.persistence;
          if (!xx || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || xx.load(!0);
          const Ex = this.get_distinct_id();
          if (!Ex || "$posthog_cookieless" === Ex) {
            const Ex = this.config.get_device_id(Ho());
            this.register({
              distinct_id: Ex,
              $device_id: Ex
            }), xx.set_property(dE, ME)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var xx, Ex;
          return null !== (xx = null === (Ex = this.featureFlags) || void 0 === Ex ? void 0 : Ex.hasLoadedFlags) && void 0 !== xx && xx
        }
        get flagsEndpointWasHit() {
          var xx, Ex;
          return null !== (xx = null === (Ex = this.featureFlags) || void 0 === Ex ? void 0 : Ex.hasLoadedFlags) && void 0 !== xx && xx
        }
        constructor() {
          var Ex;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Wp, this._personProcessingSetOncePropertiesSent = !1, this.version = vx.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new iT, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = mp(), this.SentryIntegration = wf, this.sentryIntegration = xx => function(xx, Ex) {
            const Hx = nf(xx, Ex);
            return {
              name: Qf,
              processEvent: xx => Hx(xx)
            }
          }(this, xx), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new LT(this), this.pageViewManager = new Df(this), this.rateLimiter = new Uc(this), this.requestRouter = new hp(this), this.consent = new bo(this), this.externalIntegrations = new Gp(this);
          const Hx = null !== (Ex = xx.__defaultExtensionClasses) && void 0 !== Ex ? Ex : {};
          this.featureFlags = Hx.featureFlags && new Hx.featureFlags(this), this.toolbar = Hx.toolbar && new Hx.toolbar(this), this.surveys = Hx.surveys && new Hx.surveys(this), this.conversations = Hx.conversations && new Hx.conversations(this), this.logs = Hx.logs && new Hx.logs(this), this.metrics = Hx.metrics && new Hx.metrics(this), this.experiments = Hx.experiments && new Hx.experiments(this), this.exceptions = Hx.exceptions && new Hx.exceptions(this), this.people = {
            set: (xx, Ex, Hx) => {
              const Kx = AH(xx) ? {
                [xx]: Ex
              } : xx;
              this.setPersonProperties(Kx), null == Hx || Hx({})
            },
            set_once: (xx, Ex, Hx) => {
              const Kx = AH(xx) ? {
                [xx]: Ex
              } : xx;
              this.setPersonProperties(void 0, Kx), null == Hx || Hx({})
            }
          }, this.on("eventCaptured", (xx => IB.info(`send "${null==xx?void 0:xx.event}"`, xx)))
        }
        init(Ex, Hx, Kx) {
          if (Kx && Kx !== Jp) {
            var rx;
            const vx = null !== (rx = np[Kx]) && void 0 !== rx ? rx : new xx;
            return vx._init(Ex, Hx, Kx), np[Kx] = vx, np[Jp][Kx] = vx, vx
          }
          return this._init(Ex, Hx, Kx)
        }
        _init(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Hx = arguments.length > 2 ? arguments[2] : void 0;
          var Kx, rx, Bx;
          const ox = AH(xx) ? xx.trim() : "";
          if (!ox) return IB.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var fx;
          if (this.__loaded) return ox !== (null === (fx = this.config) || void 0 === fx ? void 0 : fx.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${ox}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = mp(Ex.defaults), Ex.debug = this._checkLocalStorageForDebug(Ex.debug), this._originalUserConfig = Ex, this._triggered_notifs = [], Ex.person_profiles ? this._initialPersonProfilesConfig = Ex.person_profiles : Ex.process_person && (this._initialPersonProfilesConfig = Ex.process_person);
          const cx = mp(Ex.defaults),
            Tx = Op(Ex),
            px = kB({}, cx, Tx, {
              name: Hx,
              token: ox
            });
          aH(cx.rageclick) && aH(Tx.rageclick) && (px.rageclick = kB({}, cx.rageclick, Tx.rageclick)), aH(cx.session_recording) && aH(Tx.session_recording) && (px.session_recording = kB({}, cx.session_recording, Tx.session_recording)), this.set_config(px), this.config.on_xhr_error && IB.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Ex.disable_compression ? void 0 : Gc.GZipJS;
          const hx = this._is_persistence_disabled(),
            Px = !this._inCookielessMode();
          if (this.persistence = new dc(this.config, hx, !0, Px), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new dc(dr(dr({}, this.config), {}, {
              persistence: "sessionStorage"
            }), hx, !1, Px), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !hx && Ao._is_supported()) {
            const xx = Ao._parse(this._sessionRegisteredPropertiesStorageKey);
            GH(xx) && xx.forEach((xx => {
              AH(xx) && this._sessionRegisteredPropKeys.add(xx)
            }))
          } else Ao._remove(this._sessionRegisteredPropertiesStorageKey);
          const Zx = dr({}, this.persistence.props),
            jx = dr({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new JT(((xx, Ex) => this._send_retriable_request(xx, Ex)), this.config.request_queue_config), this._retryQueue = new mT(this), this.__request_queue = [];
          const Yx = this._inCookielessMode();
          Yx || (this.sessionManager = new CT(this), this.sessionPropsManager = new WT(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((xx, Ex, Hx) => {
            ((null == Hx ? void 0 : Hx.activityTimeout) || (null == Hx ? void 0 : Hx.sessionPastMaximumLength) || (null == Hx ? void 0 : Hx.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (IB.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Yx)
          }), 0)) : (IB.info("Initializing extensions synchronously"), this._initExtensions(Yx)), vx.DEBUG = vx.DEBUG || this.config.debug, vx.DEBUG && IB.info("Starting in debug mode", {
            this: this,
            config: Ex,
            thisC: dr({}, this.config),
            p: Zx,
            s: jx
          }), this.config.identity_distinct_id && !(null === (Kx = Ex.bootstrap) || void 0 === Kx ? void 0 : Kx.distinctID) && (Ex.bootstrap = dr(dr({}, Ex.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Sx = null === (rx = Ex.bootstrap) || void 0 === rx ? void 0 : rx.distinctID;
          if (this._hasStableInitialDistinctId = !!Sx && !bH(Sx), null === (Bx = Ex.bootstrap) || void 0 === Bx ? void 0 : Bx.distinctID) {
            const xx = Ex.bootstrap.distinctID,
              Hx = this.get_distinct_id(),
              Kx = this.persistence.get_property(dE);
            if (Ex.bootstrap.isIdentifiedID && null != Hx && Hx !== xx && "anonymous" === Kx) this.identify(xx);
            else if (Ex.bootstrap.isIdentifiedID && null != Hx && Hx !== xx && "identified" === Kx) IB.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Hx = this.config.get_device_id(Ho()),
                Kx = Ex.bootstrap.isIdentifiedID ? Hx : xx;
              this.persistence.set_property(dE, Ex.bootstrap.isIdentifiedID ? JE : ME), this.register({
                distinct_id: xx,
                $device_id: Kx
              })
            }
          }
          if (Yx) this.register_once({
            distinct_id: bE,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const xx = this.config.get_device_id(Ho());
            this.register_once({
              distinct_id: xx,
              $device_id: xx
            }, ""), this.persistence.set_property(dE, ME)
          }
          return WB(zE, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), WB(zE, "pageshow", (() => {
            var xx;
            this._isPageUnloading = !1, this._isShutdown || null === (xx = this._retryQueue) || void 0 === xx || xx.resume()
          })), Ex.segment ? bf(this, (() => this._loaded())) : this._loaded(), uH(this.config._onCapture) && this.config._onCapture !== Dp && (IB.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (xx => this.config._onCapture(xx.event, xx)))), this.config.ip && IB.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return xp.apply(this, arguments)
          }().then((xx => {
            xx && this.register({
              [bx]: xx
            })
          })).catch(Dp), this
        }
        _isSharedExtension(xx) {
          const Ex = xx;
          return AH(Ex.name) && uH(Ex.setup)
        }
        _enrollExtension(xx, Ex) {
          var Hx = this;
          this._isSharedExtension(xx) ? Ex.push(eH((function*() {
            try {
              yield xx.setup(Hx._getBrowserClientAdapter())
            } catch (Hx) {
              IB.error(`Failed to set up extension "${xx.name}"`, Hx);
              try {
                var Ex;
                yield null === (Ex = xx.dispose) || void 0 === Ex ? void 0 : Ex.call(xx)
              } catch (Ex) {
                IB.error(`Failed to dispose extension "${xx.name}"`, Ex)
              }
            }
          }))) : this._extensions.push(xx)
        }
        _enrollFeatureFlags() {
          var Ex, Hx, Kx, rx = this;
          const vx = null !== (Ex = null === (Hx = this.config.__extensionClasses) || void 0 === Hx ? void 0 : Hx.featureFlags) && void 0 !== Ex ? Ex : null === (Kx = xx.__defaultExtensionClasses) || void 0 === Kx ? void 0 : Kx.featureFlags;
          var Bx, ox, fx;
          if (vx)
            if (this.featureFlags && this.featureFlags instanceof vx || (null === (Bx = this._featureFlagsReloadingUnsubscribe) || void 0 === Bx || Bx.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new vx(this)), uH(this.featureFlags.onReloading) && uH(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const xx = this.featureFlags;
                eH((function*() {
                  try {
                    yield xx.setup(rx._getBrowserClientAdapter())
                  } catch (Ex) {
                    IB.error("Failed to set up feature flags", Ex);
                    const Kx = rx._featureFlagsReloadingUnsubscribe;
                    rx._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Kx || Kx()
                    } catch (xx) {
                      IB.error("Failed to unsubscribe feature flag reloading", xx)
                    }
                    try {
                      yield xx.dispose()
                    } catch (xx) {
                      IB.error("Failed to dispose feature flags", xx)
                    }
                  }
                }))()
              }
            } else null === (ox = (fx = this.featureFlags).initialize) || void 0 === ox || ox.call(fx)
        }
        _initExtensions(Ex) {
          const Hx = performance.now(),
            Kx = dr(dr({}, xx.__defaultExtensionClasses), this.config.__extensionClasses),
            rx = [];
          var vx, Bx, ox, fx, cx, Tx, px, hx;
          Kx.exceptions && this._extensions.push(this.exceptions = null !== (vx = this.exceptions) && void 0 !== vx ? vx : new Kx.exceptions(this)), Kx.historyAutocapture && this._extensions.push(this.historyAutocapture = new Kx.historyAutocapture(this)), Kx.tracingHeaders && this._extensions.push(this.tracingHeaders = new Kx.tracingHeaders(this)), Kx.siteApps && this._extensions.push(this.siteApps = new Kx.siteApps(this)), Kx.sessionRecording && !Ex && this._extensions.push(this.sessionRecording = new Kx.sessionRecording(this)), this.config.disable_scroll_properties || rx.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Kx.autocapture && this._enrollExtension(this.autocapture = new Kx.autocapture(this), rx), Kx.surveys && this._enrollExtension(this.surveys = null !== (Bx = this.surveys) && void 0 !== Bx ? Bx : new Kx.surveys(this), rx), Kx.logs && this._enrollExtension(this.logs = null !== (ox = this.logs) && void 0 !== ox ? ox : new Kx.logs(this), rx), Kx.metrics && this._extensions.push(this.metrics = null !== (fx = this.metrics) && void 0 !== fx ? fx : new Kx.metrics(this)), Kx.conversations && this._extensions.push(this.conversations = null !== (cx = this.conversations) && void 0 !== cx ? cx : new Kx.conversations(this)), Kx.productTours && this._extensions.push(this.productTours = new Kx.productTours(this)), Kx.heatmaps && this._extensions.push(this.heatmaps = new Kx.heatmaps(this)), Kx.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Kx.webVitalsAutocapture(this)), Kx.exceptionObserver && this._extensions.push(this.exceptionObserver = new Kx.exceptionObserver(this)), Kx.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Kx.deadClicksAutocapture(this, Rf)), Kx.toolbar && this._extensions.push(this.toolbar = null !== (Tx = this.toolbar) && void 0 !== Tx ? Tx : new Kx.toolbar(this)), Kx.experiments && this._extensions.push(this.experiments = null !== (px = this.experiments) && void 0 !== px ? px : new Kx.experiments(this)), Kx.webMCP && this._extensions.push(this.webMCP = null !== (hx = this.webMCP) && void 0 !== hx ? hx : new Kx.webMCP(this)), this._extensions.forEach((xx => {
            xx.initialize && rx.push((() => {
              var Ex;
              null === (Ex = xx.initialize) || void 0 === Ex || Ex.call(xx)
            }))
          })), rx.push((() => {
            if (this._pendingRemoteConfig) {
              const xx = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Ex => {
                var Hx;
                return null === (Hx = Ex.onRemoteConfig) || void 0 === Hx ? void 0 : Hx.call(Ex, xx)
              }))
            }
          })), this._processInitTaskQueue(rx, Hx)
        }
        _processInitTaskQueue(xx, Ex) {
          for (; xx.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Ex >= 30 && xx.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(xx, Ex)
            }), 0));
            const Hx = xx.shift();
            if (Hx) try {
              Hx()
            } catch (xx) {
              IB.error("Error initializing extension:", xx)
            }
          }
          const Hx = Math.round(performance.now() - Ex);
          this.register_for_session({
            [nE]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [wE]: Hx
          }), this.config.__preview_deferred_init_extensions && IB.info(`PostHog extensions initialized (${Hx}ms)`)
        }
        _onRemoteConfig(xx) {
          if (!sE || !sE.body) return IB.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(xx)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = xx), this._lastRemoteConfig = xx, this.compression = void 0, xx.ok) {
            var Ex;
            const Hx = xx.config;
            Hx.supportedCompression && !this.config.disable_compression && (this.compression = hH(Hx.supportedCompression, Gc.GZipJS) ? Gc.GZipJS : hH(Hx.supportedCompression, Gc.Base64) ? Gc.Base64 : void 0), (null === (Ex = Hx.analytics) || void 0 === Ex ? void 0 : Ex.endpoint) && (this.analyticsDefaultEndpoint = Hx.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : eE
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", xx), this._extensions.forEach((Ex => {
            var Hx;
            return null === (Hx = Ex.onRemoteConfig) || void 0 === Hx ? void 0 : Hx.call(Ex, xx)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (xx) {
            IB.critical("`loaded` function failed", xx)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == xH ? void 0 : xH.hostname)) {
            const xx = xH.hostname,
              Ex = this.config.internal_or_test_user_hostname;
            ("string" == typeof Ex ? xx === Ex : Ex.test(xx)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Mc(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var xx;
          this.is_capturing() && this.config.request_batching && (null === (xx = this._requestQueue) || void 0 === xx || xx.enable())
        }
        _dom_loaded() {
          this.is_capturing() && yB(this.__request_queue, (xx => this._send_retriable_request(xx))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var xx, Ex, Hx, Kx, rx, vx;
          this._isPageUnloading = !0, null === (xx = this.surveys) || void 0 === xx || null === (Ex = xx.handlePageUnload) || void 0 === Ex || Ex.call(xx), null === (Hx = this.metrics) || void 0 === Hx || Hx.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(OE), null === (Kx = this.logs) || void 0 === Kx || Kx.flushLogs("sendBeacon"), null === (rx = this._requestQueue) || void 0 === rx || rx.unload(), null === (vx = this._retryQueue) || void 0 === vx || vx.unload()) : this._shouldCapturePageleave() && this.capture(OE, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(xx) {
          MT(this, xx)
        }
        _send_retriable_request(xx, Ex) {
          this._retryQueue ? this._retryQueue.retriableRequest(xx, Ex) : this._send_request(Ex ? dr(dr({}, xx), {}, {
            transport: Ex
          }) : xx)
        }
        _execute_array(xx) {
          wp++;
          try {
            let Ex;
            const Hx = [],
              Kx = [],
              rx = [];
            yB(xx, (xx => {
              if (xx)
                if (Ex = xx[0], GH(Ex)) rx.push(xx);
                else if (uH(xx)) try {
                xx.call(this)
              } catch (Ex) {
                IB.error("Error executing queued PostHog call", xx, Ex)
              } else GH(xx) && "alias" === Ex ? Hx.push(xx) : GH(xx) && -1 !== Ex.indexOf("capture") && uH(this[Ex]) ? rx.push(xx) : Kx.push(xx)
            }));
            const vx = function(xx, Ex) {
              yB(xx, (function(xx) {
                try {
                  if (GH(xx[0])) {
                    let Hx = Ex;
                    UB(xx, (function(xx) {
                      Hx = Hx[xx[0]].apply(Hx, xx.slice(1))
                    }))
                  } else Ex[xx[0]].apply(Ex, xx.slice(1))
                } catch (Ex) {
                  IB.error("Error executing queued PostHog call", xx, Ex)
                }
              }))
            };
            vx(Hx, this), vx(Kx, this), vx(rx, this)
          } finally {
            wp--
          }
        }
        push(Ex) {
          if (wp > 0 && GH(Ex) && AH(Ex[0])) {
            const Hx = xx.prototype[Ex[0]];
            uH(Hx) && Hx.apply(this, Ex.slice(1))
          } else this._execute_array([Ex])
        }
        get _facebookClickIdChannel() {
          return {
            property: wx,
            persistenceKey: Dx,
            cookieName: "_fbc",
            pattern: Up,
            register: (xx, Ex) => {
              var Hx;
              return null === (Hx = this.persistence) || void 0 === Hx ? void 0 : Hx.register({
                [Dx]: {
                  value: xx,
                  delivered: Ex
                }
              })
            },
            unregister: () => {
              var xx;
              return null === (xx = this.persistence) || void 0 === xx ? void 0 : xx.unregister(Dx)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Fx,
            persistenceKey: Xx,
            cookieName: "_fbp",
            pattern: kp,
            register: (xx, Ex) => {
              var Hx;
              return null === (Hx = this.persistence) || void 0 === Hx ? void 0 : Hx.register({
                [Xx]: {
                  value: xx,
                  delivered: Ex
                }
              })
            },
            unregister: () => {
              var xx;
              return null === (xx = this.persistence) || void 0 === xx ? void 0 : xx.unregister(Xx)
            }
          }
        }
        _getPersistedMetaIdentifier(xx) {
          var Ex;
          const Hx = null === (Ex = this.persistence) || void 0 === Ex ? void 0 : Ex.get_property(xx.persistenceKey);
          return AH(Hx) && xx.pattern.test(Hx) ? {
            value: Hx,
            delivered: !1
          } : aH(Hx) && AH(Hx.value) && xx.pattern.test(Hx.value) ? {
            value: Hx.value,
            delivered: !0 === Hx.delivered
          } : void 0
        }
        _storeMetaIdentifier(xx, Ex, Hx) {
          return Ex === (null == Hx ? void 0 : Hx.value) ? {
            value: Ex,
            pending: !Hx.delivered
          } : (xx.register(Ex, !1), {
            value: Ex,
            pending: !0
          })
        }
        _readMetaCookie(xx) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Ex = zB(xx.cookieName);
          return AH(Ex) && xx.pattern.test(Ex) ? Ex : void 0
        }
        _updateFacebookClickId(xx, Ex, Hx, Kx) {
          if (!this.persistence) return;
          const rx = this._facebookClickIdChannel;
          this.persistence.refreshKey(rx.persistenceKey);
          const vx = this._getPersistedMetaIdentifier(rx);
          if (Kx) return void rx.unregister();
          if (Hx) return AH(Ex) && Up.test(Ex) ? this._storeMetaIdentifier(rx, Ex, vx) : void rx.unregister();
          const Bx = AH(xx) && yp.test(xx) ? xx : void 0,
            ox = this._readMetaCookie(rx);
          return ox && ((xx, Ex, Hx) => {
            const Kx = xx.split(".");
            if (Ex) return Kx[3] === Ex;
            if (!Hx) return !0;
            const rx = Hx.value.split(".");
            return Kx[3] === rx[3] || Number(Kx[2]) > Number(rx[2])
          })(ox, Bx, vx) ? this._storeMetaIdentifier(rx, ox, vx) : Bx ? (null == vx ? void 0 : vx.value.split(".")[3]) === Bx ? {
            value: vx.value,
            pending: !vx.delivered
          } : this._storeMetaIdentifier(rx, `fb.1.${Date.now()}.${Bx}`, vx) : vx ? {
            value: vx.value,
            pending: !vx.delivered
          } : void 0
        }
        _updateFacebookBrowserId(xx, Ex, Hx) {
          if (!this.persistence) return;
          const Kx = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Kx.persistenceKey);
          const rx = this._getPersistedMetaIdentifier(Kx);
          if (Hx) return void Kx.unregister();
          if (Ex) return AH(xx) && kp.test(xx) ? this._storeMetaIdentifier(Kx, xx, rx) : void Kx.unregister();
          const vx = this._readMetaCookie(Kx);
          return vx ? this._storeMetaIdentifier(Kx, vx, rx) : rx ? {
            value: rx.value,
            pending: !rx.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(xx, Ex) {
          if (!this.persistence) return;
          this.persistence.refreshKey(xx.persistenceKey);
          const Hx = this._getPersistedMetaIdentifier(xx);
          (null == Hx ? void 0 : Hx.value) !== Ex || Hx.delivered || xx.register(Ex, !0)
        }
        capture(xx, Ex, Hx) {
          var Kx, rx;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void IB.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (tH(xx) || !AH(xx)) return void IB.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === xx && this._inCookielessMode()) return;
          const vx = !this.config.opt_out_useragent_filter && this._is_bot();
          if (vx && !this.config.__preview_capture_bot_pageviews) return;
          const Bx = (null == Hx ? void 0 : Hx.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Bx ? void 0 : Bx.isRateLimited) return void IB.critical("This capture call is ignored due to client rate limiting.");
          let ox;
          (null == Ex ? void 0 : Ex.$current_url) && !AH(null == Ex ? void 0 : Ex.$current_url) && (IB.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Ex || delete Ex.$current_url), "$exception" !== xx || (null == Hx ? void 0 : Hx._originatedFromCaptureException) || IB.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (ox = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const fx = new Date,
            cx = (null == Hx ? void 0 : Hx.timestamp) || fx,
            Tx = fr(null == Hx ? void 0 : Hx.uuid, Ho);
          let px = {
            uuid: Tx,
            event: xx,
            properties: this.calculateEventProperties(xx, Ex || {}, cx, Tx)
          };
          "$pageview" === xx && this.config.__preview_capture_bot_pageviews && vx && (px.event = "$bot_pageview", px.properties.$browser_type = "bot"), Bx && (px.properties.$lib_rate_limit_remaining_tokens = Bx.remainingTokens);
          const hx = "$feature_flag_called" === xx && !1 === px.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Hx ? void 0 : Hx.$set) && !hx && (px.$set = null == Hx ? void 0 : Hx.$set);
          const Px = aH(null == Ex ? void 0 : Ex.$set) ? Ex.$set : void 0,
            Zx = GH(null == Ex ? void 0 : Ex.$unset) ? Ex.$unset : [],
            jx = (null == Hx ? void 0 : Hx.$unset) || [],
            Yx = xx => {
              var Ex;
              const Kx = !!(null == Hx ? void 0 : Hx.$set) && xx in Hx.$set;
              return {
                hasProvided: Kx || !!Px && xx in Px,
                provided: Kx ? null == Hx || null === (Ex = Hx.$set) || void 0 === Ex ? void 0 : Ex[xx] : null == Px ? void 0 : Px[xx],
                unset: -1 !== Zx.indexOf(xx) || -1 !== jx.indexOf(xx)
              }
            },
            Sx = Yx(wx),
            dx = Yx(Fx),
            Gx = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Sx.hasProvided,
              update: this._updateFacebookClickId(null == ox ? void 0 : ox.fbclid, Sx.provided, Sx.hasProvided, Sx.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: dx.hasProvided,
              update: this._updateFacebookBrowserId(dx.provided, dx.hasProvided, dx.unset)
            }];
          for (const {
              channel: wx,
              hasProvided: Fx,
              update: Xx
            }
            of Gx) Xx && !0 === px.properties.$process_person_profile && Xx.pending && !Fx && !hx && (px.$set = dr({
            [wx.property]: Xx.value
          }, px.$set));
          const ux = null == Hx ? void 0 : Hx.$unset;
          ux && (px.$unset = ux);
          const ax = hx ? void 0 : this._calculate_set_once_properties(null == Hx ? void 0 : Hx.$set_once, xx !== iE, xx === WE);
          if (ax && (px.$set_once = ax), (null == Hx ? void 0 : Hx._noTruncate) || (Rx = this.config.properties_string_max_length, px = function(xx, Ex) {
              const Hx = new Set;
              return function xx(Kx, rx) {
                if (Kx !== Object(Kx)) return Ex ? Ex(Kx) : Kx;
                if (Hx.has(Kx)) return;
                let vx;
                if (Hx.add(Kx), GH(Kx)) vx = [], yB(Kx, (Ex => {
                  vx.push(xx(Ex))
                }));
                else {
                  const Ex = {};
                  UB(IH(Kx) ? mB(Kx) : Kx, ((Kx, rx) => {
                    Hx.has(Kx) || (Ex[rx] = xx(Kx, rx))
                  })), vx = Ex
                }
                return vx
              }(xx)
            }(px, (xx => AH(xx) ? xx.slice(0, Rx) : xx))), px.timestamp = cx, tH(null == Hx ? void 0 : Hx.timestamp) || (px.properties.$event_time_override_provided = !0, px.properties.$event_time_override_system_time = fx), hx && (px.properties = function(xx) {
              let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Hx = {},
                Kx = Ex => {
                  void 0 !== xx[Ex] && (Hx[Ex] = xx[Ex])
                };
              return jv.forEach(Kx), Ex.forEach(Kx), Hx
            }(px.properties, Mp)), xx === Qc || xx === nc) {
            const Hx = null == Ex ? void 0 : Ex[wc],
              Kx = null == Ex ? void 0 : Ex[Dc];
            Zp({
              id: Hx,
              current_iteration: Kx
            }), px.$set = dr(dr({}, px.$set), {}, {
              [Ep({
                id: Hx,
                current_iteration: Kx
              }, xx === nc ? "responded" : "dismissed")]: !0
            })
          } else xx === bc && (px.$set = dr(dr({}, px.$set), {}, {
            [Fc]: (new Date).toISOString()
          }));
          var Rx;
          if (xx === Vc) {
            const xx = null == Ex ? void 0 : Ex[lc];
            xx && (px.$set = dr(dr({}, px.$set), {}, {
              [`${Ic}/${xx}`]: (new Date).toISOString()
            }))
          }
          const tx = dr(dr({}, px.properties.$set), px.$set);
          if (RH(tx) || this.setPersonPropertiesForFlags(tx), !nH(this.config.before_send)) {
            const xx = this._runBeforeSend(px);
            if (!xx) return;
            px = xx, px.uuid = fr(px.uuid, Ho)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && lp(xx) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Ax = Gx.filter((xx => {
            let {
              channel: Ex,
              update: Hx
            } = xx;
            var Kx, rx, vx;
            const Bx = null !== (Kx = null === (rx = px.$set) || void 0 === rx ? void 0 : rx[Ex.property]) && void 0 !== Kx ? Kx : aH(null === (vx = px.properties) || void 0 === vx ? void 0 : vx.$set) ? px.properties.$set[Ex.property] : void 0;
            return (null == Hx ? void 0 : Hx.pending) && Bx === Hx.value
          }));
          this._internalEventEmitter.emit("eventCaptured", px);
          const bx = null !== (Kx = null == Hx ? void 0 : Hx._url) && void 0 !== Kx ? Kx : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Qx = "recordings" === (null == Hx ? void 0 : Hx._batchKey) || /\/s\/(?:\?|$)/.test(bx),
            nx = dr(dr(dr({
              method: "POST",
              url: bx,
              data: px,
              compression: "best-available",
              preferSyncCompression: null == Hx ? void 0 : Hx.send_instantly,
              timestampMode: Qx ? "body" : "capture-body",
              batchKey: null == Hx ? void 0 : Hx._batchKey
            }, Qx && (null === (rx = px.properties) || void 0 === rx ? void 0 : rx.$session_id) ? {
              batchGroup: px.properties.$session_id + (px.properties.$window_id ? `-${px.properties.$window_id}` : "")
            } : {}), (null == Hx ? void 0 : Hx.transport) ? {
              transport: Hx.transport
            } : {}), Ax.length ? {
              fireCallbackOnDrop: !0,
              callback: xx => {
                if (xx.statusCode >= 200 && 300 > xx.statusCode)
                  for (const {
                      channel: Ex,
                      update: Hx
                    }
                    of Ax) this._markMetaIdentifierDelivered(Ex, Hx.value)
              }
            } : {});
          if (!this.config.request_batching || Hx && !(null == Hx ? void 0 : Hx._batchKey) || (null == Hx ? void 0 : Hx.send_instantly)) {
            var Dx;
            let xx;
            !nx.transport && !nx.callback && RH(null !== (Dx = this.config.request_headers) && void 0 !== Dx ? Dx : {}) && this._isPageUnloading && (xx = "sendBeacon"), this._send_retriable_request(nx, xx)
          } else this._requestQueue.enqueue(nx);
          return px
        }
        _addCaptureHook(xx) {
          return this.on("eventCaptured", (Ex => xx(Ex.event, Ex)))
        }
        getExtension(xx) {
          var Ex;
          return null === (Ex = this._browserClientAdapter) || void 0 === Ex ? void 0 : Ex.getExtension(xx)
        }
        _getBrowserClientAdapter() {
          var xx;
          return null !== (xx = this._browserClientAdapter) && void 0 !== xx ? xx : this._browserClientAdapter = new Qp(this)
        }
        _registerExtensionEventProperties(xx) {
          this._extensionEventPropertyProducers.push(xx);
          let Ex = !0;
          return () => {
            if (!Ex) return;
            Ex = !1;
            const Hx = this._extensionEventPropertyProducers.indexOf(xx); - 1 !== Hx && this._extensionEventPropertyProducers.splice(Hx, 1)
          }
        }
        _processCookieIdentityChange() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Ex, Hx, Kx;
          return !!(null === (Ex = this.persistence) || void 0 === Ex ? void 0 : Ex.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Kx = this.sessionPersistence) || void 0 === Kx || Kx.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Hx = this.featureFlags) || void 0 === Hx || Hx.reset(), xx && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(xx, Ex, Hx, Kx, vx) {
          if (Hx = Hx || new Date, !this.persistence || !this.sessionPersistence) return Ex;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Bx = vx ? void 0 : this.persistence.remove_event_timer(xx);
          let ox = dr({}, Ex);
          if (ox.token = this.config.token, ox.$config_defaults = this.config.defaults, this._inCookielessMode() && (ox[QE] = !0), "$snapshot" === xx) {
            const xx = dr(dr({}, this.persistence.properties()), this.sessionPersistence.properties());
            return ox.distinct_id = xx.distinct_id, (!AH(ox.distinct_id) && !wH(ox.distinct_id) || bH(ox.distinct_id)) && IB.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), ox
          }
          const fx = function(xx, Ex, Hx) {
            let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var vx, Bx, ox, fx;
            if (!vH) return {};
            const cx = xx ? [...mf, ...Ex || []] : [],
              [Tx, px] = zK(vH),
              [hx, Px] = function(xx) {
                for (let Ex = 0; xr.length > Ex; Ex++) {
                  const [Hx, Kx, rx] = xr[Ex], vx = xx.match(Hx);
                  if (vx) {
                    const Ex = rx && xx.match(rx) || vx;
                    return [Kx, (null == Ex ? void 0 : Ex[1]) || ""]
                  }
                }
                return ["", ""]
              }(vH),
              Zx = function() {
                const xx = "u" > typeof navigator ? navigator : void 0;
                return (null == xx ? void 0 : xx.brave) ? {
                  brave: !0
                } : {}
              }(),
              jx = {};
            tH(Hx) || (jx.detectGoogleSearchApp = Hx);
            const Yx = {},
              Sx = null === (vx = navigator) || void 0 === vx || null === (vx = vx.userAgentData) || void 0 === vx ? void 0 : vx.platform,
              dx = null === (Bx = navigator) || void 0 === Bx ? void 0 : Bx.maxTouchPoints,
              Gx = null == zE || null === (ox = zE.screen) || void 0 === ox ? void 0 : ox.width,
              ux = null == zE || null === (fx = zE.screen) || void 0 === fx ? void 0 : fx.height,
              ax = null == zE ? void 0 : zE.devicePixelRatio;
            tH(Sx) || (Yx.userAgentDataPlatform = Sx), tH(dx) || (Yx.maxTouchPoints = dx), tH(Gx) || (Yx.screenWidth = Gx), tH(ux) || (Yx.screenHeight = ux), tH(ax) || (Yx.devicePixelRatio = ax);
            const Rx = kB(eB({
              $os: Tx,
              $os_version: px,
              $browser: LK(vH, navigator.vendor, Zx, jx),
              $webview_app: hx,
              $webview_app_version: Px,
              $device: NK(vH),
              $device_type: CK(vH, Yx),
              $timezone: Vf(),
              $timezone_offset: vc()
            }), {
              $current_url: Jf(Kx ? Tr(null == xH ? void 0 : xH.href) : null == xH ? void 0 : xH.href, cx, Of),
              $host: null == xH ? void 0 : xH.host,
              $pathname: null == xH ? void 0 : xH.pathname,
              $raw_user_agent: vH.length > 1e3 ? vH.substring(0, 997) + "..." : vH,
              $browser_version: WK(vH, navigator.vendor, Zx, jx),
              $browser_language: sf(),
              $browser_language_prefix: xc(),
              $screen_height: null == zE ? void 0 : zE.screen.height,
              $screen_width: null == zE ? void 0 : zE.screen.width,
              $viewport_height: null == zE ? void 0 : zE.innerHeight,
              $viewport_width: null == zE ? void 0 : zE.innerWidth,
              $lib: rx.LIB_NAME,
              $lib_version: rx.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return rx.SDK_DIST_CHANNEL && (Rx.$sdk_dist_channel = rx.SDK_DIST_CHANNEL), Rx
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: xx,
              windowId: Ex
            } = this.sessionManager.checkAndGetSessionAndWindowId(vx, Hx.getTime(), !0);
            ox.$session_id = xx, ox.$window_id = Ex
          }
          this.sessionPropsManager && kB(ox, this.sessionPropsManager.getSessionProps());
          try {
            var cx;
            if (this.sessionRecording) {
              const Ex = this.sessionRecording.sdkDebugProperties,
                Hx = !this._replayDebugPropertiesPaused && lp(xx);
              for (const xx in Ex)(Hx || hH(Vp, xx)) && (ox[xx] = Ex[xx])
            }
            ox.$sdk_debug_retry_queue_size = null === (cx = this._retryQueue) || void 0 === cx ? void 0 : cx.length
          } catch (xx) {
            ox.$sdk_debug_error_capturing_properties = String(xx)
          }
          let Tx;
          if (this.requestRouter.region === fp && (ox.$lib_custom_api_host = this.config.api_host), Tx = "$pageview" !== xx || vx ? "$pageleave" !== xx || vx ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Hx) : this.pageViewManager.doPageView(Hx, Kx), ox = kB(ox, Tx), "$pageview" === xx && sE && (ox.title = sE.title), !tH(Bx)) {
            const xx = Hx.getTime() - Bx;
            ox.$duration = parseFloat((xx / 1e3).toFixed(3))
          }
          vH && this.config.opt_out_useragent_filter && (ox.$browser_type = this._is_bot() ? "bot" : "browser");
          const px = this.persistence.properties(),
            hx = this.sessionPersistence.properties(),
            Px = ox.$groups,
            Zx = px.$groups;
          aH(Px) && !RH(Px) && (ox.$groups = dr(dr({}, aH(Zx) ? Zx : {}), Px)), UB(["$referrer", "$referring_domain"], (xx => {
            xx in px && delete hx[xx]
          }));
          const jx = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const rx of this._extensionEventPropertyProducers.slice()) try {
              kB(jx, rx())
            } catch (xx) {
              IB.error("Failed to produce browser extension event properties", xx)
            }
          ox = kB({}, fx, px, hx, dr(dr({}, jx), ox)), ox.$is_identified = this._isIdentified(), GH(this.config.property_denylist) ? UB(this.config.property_denylist, (function(xx) {
            delete ox[xx]
          })) : IB.error(gp + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Yx = this.config.sanitize_properties;
          Yx && (IB.error(qp), ox = Yx(ox, xx));
          const Sx = this._hasPersonProcessing();
          return ox.$process_person_profile = Sx, Sx && !vx && this._requirePersonProcessing("_calculate_event_properties"), ox
        }
        _calculate_set_once_properties(xx) {
          let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Kx;
          if (!this.persistence || !this._hasPersonProcessing()) return xx;
          if (this._personProcessingSetOncePropertiesSent && !Hx) return xx;
          const rx = this.persistence.get_initial_props(),
            vx = null === (Kx = this.sessionPropsManager) || void 0 === Kx ? void 0 : Kx.getSetOnceProps();
          let Bx = kB({}, rx, vx || {}, xx || {});
          const ox = this.config.sanitize_properties;
          return ox && (IB.error(qp), Bx = ox(Bx, "$set_once")), Ex && (this._personProcessingSetOncePropertiesSent = !0), RH(Bx) ? void 0 : Bx
        }
        register(xx, Ex) {
          var Hx;
          null === (Hx = this.persistence) || void 0 === Hx || Hx.register(xx, Ex)
        }
        register_once(xx, Ex, Hx) {
          var Kx;
          null === (Kx = this.persistence) || void 0 === Kx || Kx.register_once(xx, Ex, Hx)
        }
        register_for_session(xx) {
          var Ex, Hx;
          null === (Ex = this.persistence) || void 0 === Ex || Ex.syncCookieProperties(), this._processCookieIdentityChange(), null === (Hx = this.sessionPersistence) || void 0 === Hx || Hx.register(xx), Object.keys(xx).forEach((xx => this._sessionRegisteredPropKeys.add(xx))), this._persistSessionRegisteredPropKeys()
        }
        unregister(xx) {
          var Ex;
          null === (Ex = this.persistence) || void 0 === Ex || Ex.unregister(xx)
        }
        unregister_for_session(xx) {
          var Ex;
          null === (Ex = this.sessionPersistence) || void 0 === Ex || Ex.unregister(xx), this._sessionRegisteredPropKeys.delete(xx), this._persistSessionRegisteredPropKeys()
        }
        _register_single(xx, Ex) {
          this.register({
            [xx]: Ex
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((xx => {
            var Ex;
            null === (Ex = this.sessionPersistence) || void 0 === Ex || Ex.unregister(xx)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var xx;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (xx = this.sessionPersistence) || void 0 === xx ? void 0 : xx._disabled) || !Ao._is_supported()) return void Ao._remove(this._sessionRegisteredPropertiesStorageKey);
          const Ex = [];
          this._sessionRegisteredPropKeys.forEach((xx => Ex.push(xx))), Ex.length > 0 ? Ao._set(this._sessionRegisteredPropertiesStorageKey, Ex) : Ao._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(xx, Ex) {
          var Hx;
          return null === (Hx = this.featureFlags) || void 0 === Hx ? void 0 : Hx.getFeatureFlag(xx, Ex)
        }
        getFeatureFlagPayload(xx) {
          var Ex;
          return null === (Ex = this.featureFlags) || void 0 === Ex ? void 0 : Ex.getFeatureFlagPayload(xx)
        }
        getFeatureFlagResult(xx, Ex) {
          var Hx;
          return null === (Hx = this.featureFlags) || void 0 === Hx ? void 0 : Hx.getFeatureFlagResult(xx, Ex)
        }
        getAllFeatureFlags() {
          var xx, Ex;
          return null !== (xx = null === (Ex = this.featureFlags) || void 0 === Ex ? void 0 : Ex.getAllFeatureFlags()) && void 0 !== xx ? xx : []
        }
        isFeatureEnabled(xx, Ex) {
          var Hx, Kx;
          return null !== (Hx = null === (Kx = this.featureFlags) || void 0 === Kx ? void 0 : Kx.isFeatureEnabled(xx, Ex)) && void 0 !== Hx ? Hx : null == Ex ? void 0 : Ex.defaultValue
        }
        reloadFeatureFlags() {
          var xx;
          null === (xx = this.featureFlags) || void 0 === xx || xx.reloadFeatureFlags()
        }
        updateFlags(xx, Ex, Hx) {
          var Kx;
          null === (Kx = this.featureFlags) || void 0 === Kx || Kx.updateFlags(xx, Ex, Hx)
        }
        updateEarlyAccessFeatureEnrollment(xx, Ex, Hx) {
          var Kx;
          null === (Kx = this.featureFlags) || void 0 === Kx || Kx.updateEarlyAccessFeatureEnrollment(xx, Ex, Hx)
        }
        getEarlyAccessFeatures(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Hx = arguments.length > 2 ? arguments[2] : void 0;
          var Kx;
          return null === (Kx = this.featureFlags) || void 0 === Kx ? void 0 : Kx.getEarlyAccessFeatures(xx, Ex, Hx)
        }
        on(xx, Ex) {
          return this._internalEventEmitter.on(xx, Ex)
        }
        onFeatureFlags(xx) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(xx) : (xx([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(xx) {
          return this.surveys ? this.surveys.onSurveysLoaded(xx) : (xx([], {
            isLoaded: !1,
            error: Xp
          }), () => {})
        }
        onSessionId(xx) {
          var Ex, Hx;
          return null !== (Ex = null === (Hx = this.sessionManager) || void 0 === Hx ? void 0 : Hx.onSessionId(xx)) && void 0 !== Ex ? Ex : () => {}
        }
        getSurveys(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(xx, Ex) : xx([], {
            isLoaded: !1,
            error: Xp
          })
        }
        getActiveMatchingSurveys(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(xx, Ex) : xx([], {
            isLoaded: !1,
            error: Xp
          })
        }
        onActiveMatchingSurveysChanged(xx) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(xx) : (xx([], {
            isLoaded: !1,
            error: Xp
          }), () => {})
        }
        renderSurvey(xx, Ex) {
          var Hx;
          null === (Hx = this.surveys) || void 0 === Hx || Hx.renderSurvey(xx, Ex)
        }
        displaySurvey(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yp;
          var Hx;
          null === (Hx = this.surveys) || void 0 === Hx || Hx.displaySurvey(xx, Ex)
        }
        cancelPendingSurvey(xx) {
          var Ex;
          null === (Ex = this.surveys) || void 0 === Ex || Ex.cancelPendingSurvey(xx)
        }
        canRenderSurvey(xx) {
          var Ex, Hx;
          return null !== (Ex = null === (Hx = this.surveys) || void 0 === Hx ? void 0 : Hx.canRenderSurvey(xx)) && void 0 !== Ex ? Ex : {
            visible: !1,
            disabledReason: Xp
          }
        }
        canRenderSurveyAsync(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Hx, Kx;
          return null !== (Hx = null === (Kx = this.surveys) || void 0 === Kx ? void 0 : Kx.canRenderSurveyAsync(xx, Ex)) && void 0 !== Hx ? Hx : Promise.resolve({
            visible: !1,
            disabledReason: Xp
          })
        }
        _validateIdentifyId(xx) {
          return !xx || bH(xx) ? (IB.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === xx ? (IB.critical(`The string "${xx}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(xx.toLowerCase()) && !["undefined", "null"].includes(xx.toLowerCase()) || (IB.critical(`The string "${xx}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(xx, Ex, Hx) {
          if (!this.__loaded || !this.persistence) return IB.uninitializedWarning("posthog.identify");
          if (wH(xx) && (xx = xx.toString(), IB.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(xx)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Kx = this.get_distinct_id(),
            rx = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Kx,
            vx = this._processCookieIdentityChange(!1),
            Bx = this.persistence._beginCookieSyncSuppression();
          let ox = !1;
          try {
            const Kx = this.get_distinct_id();
            this.register({
              $user_id: xx
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Kx
            }, ""), xx !== Kx && xx !== this.get_property("__alias") && (this.unregister(Qx), this.register({
              distinct_id: xx
            }));
            const Bx = (this.persistence.get_property("$user_state") || "anonymous") === ME,
              cx = xx !== Kx,
              Tx = !cx && Bx;
            if (cx && Bx) {
              var fx;
              const rx = this.config.reuseAnonymousId ? {
                distinct_id: xx
              } : {
                distinct_id: xx,
                $anon_distinct_id: Kx
              };
              this.persistence.set_property(dE, JE), this.setPersonPropertiesForFlags({
                $set: Ex || {},
                $set_once: Hx || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", rx, {
                $set: Ex || {},
                $set_once: Hx || {}
              }) && (this._cachedPersonProperties = op(xx, Ex, Hx)), null === (fx = this.featureFlags) || void 0 === fx || fx.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Kx)
            } else if (Tx) {
              this.persistence.set_property(dE, JE);
              const Kx = Ex || {},
                rx = Hx || {};
              this.setPersonPropertiesForFlags({
                $set: Kx,
                $set_once: rx
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Kx,
                $set_once: rx
              }) && (this._cachedPersonProperties = op(xx, Ex, Hx))
            } else(Ex || Hx) && this.setPersonProperties(Ex, Hx);
            cx || rx || vx ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Yx)) : Tx && (Ex || Hx) && this.reloadFeatureFlags(), ox = !0
          } finally {
            Bx && this.persistence._endCookieSyncSuppression(ox)
          }
        }
        setPersonProperties(xx, Ex) {
          if (!xx && !Ex) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Hx = op(this.get_distinct_id(), xx, Ex);
          this._cachedPersonProperties !== Hx ? (this.setPersonPropertiesForFlags({
            $set: xx || {},
            $set_once: Ex || {}
          }, !0), this.capture("$set", {
            $set: xx || {},
            $set_once: Ex || {}
          }) && (this._cachedPersonProperties = Hx)) : IB.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(xx) {
          var Ex;
          const Hx = (GH(xx) ? xx : [xx]).filter((xx => AH(xx) && xx.length > 0));
          0 !== Hx.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Ex = this.featureFlags) || void 0 === Ex || Ex.unsetPersonPropertiesForFlags(Hx, !0), this.capture("$set", {
            $unset: Hx
          }), this._cachedPersonProperties = null)
        }
        group(xx, Ex, Hx) {
          var Kx;
          if (!xx || !Ex) return void IB.error("posthog.group requires a group type and group key");
          null === (Kx = this.persistence) || void 0 === Kx || Kx.syncCookieProperties(), this._processCookieIdentityChange();
          const rx = this.getGroups(),
            vx = rx[xx] !== Ex;
          if (vx && this.resetGroupPropertiesForFlags(xx), this.register({
              $groups: dr(dr({}, rx), {}, {
                [xx]: Ex
              })
            }), (vx || Hx) && this._hasPersonProcessing()) {
            const Kx = {
              $group_type: xx,
              $group_key: Ex
            };
            Hx && (Kx.$group_set = Hx), this.capture(iE, Kx)
          }
          Hx && this.setGroupPropertiesForFlags({
            [xx]: Hx
          }), vx && !Hx && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(xx) {
          let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Hx;
          null === (Hx = this.featureFlags) || void 0 === Hx || Hx.setPersonPropertiesForFlags(xx, Ex)
        }
        resetPersonPropertiesForFlags() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Ex;
          null === (Ex = this.featureFlags) || void 0 === Ex || Ex.resetPersonPropertiesForFlags(xx)
        }
        setGroupPropertiesForFlags(xx) {
          let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Hx;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Hx = this.featureFlags) || void 0 === Hx || Hx.setGroupPropertiesForFlags(xx, Ex))
        }
        resetGroupPropertiesForFlags(xx) {
          var Ex;
          null === (Ex = this.featureFlags) || void 0 === Ex || Ex.resetGroupPropertiesForFlags(xx)
        }
        reset(xx) {
          const Ex = FH(xx) ? xx : null == xx ? void 0 : xx.resetDeviceID,
            Hx = FH(xx) || null == xx ? void 0 : xx.bootstrap;
          this._reset(Ex, !1, Hx)
        }
        _reset(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Hx = arguments.length > 2 ? arguments[2] : void 0;
          var Kx, rx, vx, Bx, ox, fx;
          if (IB.info("reset"), !this.__loaded) return IB.uninitializedWarning("posthog.reset");
          const cx = null == Hx ? void 0 : Hx.sessionID;
          this.config.bootstrap = Hx || (null === (Kx = this._originalUserConfig) || void 0 === Kx ? void 0 : Kx.bootstrap) || {}, null === (rx = this.featureFlags) || void 0 === rx || null === (vx = rx.updateConfig) || void 0 === vx || vx.call(rx, this.config, this._shouldDisableFlags());
          const Tx = this.get_property(Ax),
            px = this.get_property(bx),
            hx = this.get_property(mx);
          null === (Bx = this.sessionRecording) || void 0 === Bx || Bx.flushBeforeIdentityReset();
          const Px = this.is_capturing();
          Ex || this.consent.reset(), Ex || !Px || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Zx = null === (ox = this.persistence) || void 0 === ox || null === (fx = ox._beginCookieSyncSuppression) || void 0 === fx ? void 0 : fx.call(ox),
            jx = this._isConsentTransition;
          this._isConsentTransition = jx || Ex;
          let Yx = !1;
          try {
            var Sx, dx, Gx, ux, ax, Rx, tx, Qx, nx, wx, Dx, Fx, Xx;
            if (null === (Sx = this.persistence) || void 0 === Sx || Sx.clear(), null === (dx = this.sessionPersistence) || void 0 === dx || dx.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), tH(hx) || null === (wx = this.persistence) || void 0 === wx || wx.register({
                $session_recording_remote_config: hx
              }), null === (Gx = this.surveys) || void 0 === Gx || Gx.reset(), null === (ux = this.featureFlags) || void 0 === ux || ux.reset(), null === (ax = this.conversations) || void 0 === ax || ax.reset(), null === (Rx = this.logs) || void 0 === Rx || Rx.reset(), null === (tx = this.metrics) || void 0 === tx || tx.reset(), null === (Qx = this.persistence) || void 0 === Qx || Qx.set_property("$user_state", "anonymous"), null === (nx = this.sessionManager) || void 0 === nx || nx.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: bE,
              $device_id: null
            }, "");
            else {
              const Ex = this.config.get_device_id(Ho());
              this.register_once({
                distinct_id: Ex,
                $device_id: xx ? Ex : Tx
              }, ""), xx || tH(px) || this.register({
                [bx]: px
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Hx && (Hx.distinctID && !this._inCookielessMode() && (null === (Xx = this.persistence) || void 0 === Xx || Xx.set_property("$user_state", Hx.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Hx.distinctID
              })), null === (Dx = this.featureFlags) || void 0 === Dx || Dx.initialize(), !nH(cx) && !(null === (Fx = this.sessionManager) || void 0 === Fx ? void 0 : Fx.setBootstrapSessionId(cx, !0)))) {
              const xx = dr({}, Hx);
              delete xx.sessionID, this.config.bootstrap = xx
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Yx = !0
          } finally {
            var qx, gx;
            this._isConsentTransition = jx, Zx && (null === (qx = this.persistence) || void 0 === qx || null === (gx = qx._endCookieSyncSuppression) || void 0 === gx || gx.call(qx, Yx))
          }
          this.reloadFeatureFlags()
        }
        shutdown(xx) {
          var Ex = this;
          return eH((function*() {
            if (!Ex.__loaded) return void IB.uninitializedWarning("posthog.shutdown");
            Ex._isShutdown = !0, clearTimeout(Ex._extensionInitTimeout), Ex._extensionInitTimeout = void 0;
            const xx = Ex._featureFlagsReloadingUnsubscribe;
            Ex._featureFlagsReloadingUnsubscribe = void 0;
            for (const Hx of [() => {
                var xx;
                return null === (xx = Ex.sessionRecording) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = Ex.logs) || void 0 === xx ? void 0 : xx.flushLogs("sendBeacon")
              }, () => {
                var xx;
                return null === (xx = Ex.metrics) || void 0 === xx ? void 0 : xx.flush("sendBeacon")
              }, () => {
                var xx;
                return null === (xx = Ex.metrics) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = Ex.logs) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = Ex.surveys) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = Ex.autocapture) || void 0 === xx ? void 0 : xx.dispose()
              }, () => null == xx ? void 0 : xx(), () => {
                var xx;
                return null === (xx = Ex._requestQueue) || void 0 === xx ? void 0 : xx.unload()
              }, () => {
                var xx;
                return null === (xx = Ex._retryQueue) || void 0 === xx ? void 0 : xx.unload()
              }, () => {
                var xx;
                return null === (xx = Ex.featureFlags) || void 0 === xx ? void 0 : xx.destroy()
              }, () => {
                var xx;
                return null === (xx = Ex.persistence) || void 0 === xx ? void 0 : xx.destroy()
              }, () => {
                var xx;
                return null === (xx = Ex.sessionPersistence) || void 0 === xx ? void 0 : xx.destroy()
              }]) try {
              const xx = Hx();
              xx && uH(xx.then) && xx.then(void 0, (xx => {
                IB.error("Error during shutdown", xx)
              }))
            } catch (xx) {
              IB.error("Error during shutdown", xx)
            }
          }))()
        }
        setIdentity(xx, Ex) {
          var Hx;
          delete this.config.identity_claims, this.config.identity_distinct_id = xx, this.config.identity_hash = Ex, this.alias(xx), null === (Hx = this.conversations) || void 0 === Hx || Hx._onIdentityChanged()
        }
        clearIdentity() {
          var xx;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (xx = this.conversations) || void 0 === xx || xx._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var xx, Ex;
          return null !== (xx = null === (Ex = this.sessionManager) || void 0 === Ex ? void 0 : Ex.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== xx ? xx : ""
        }
        get_session_replay_url(xx) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Ex,
            sessionStartTimestamp: Hx
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Kx = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Ex}`);
          if ((null == xx ? void 0 : xx.withTimestamp) && Hx) {
            var rx;
            const Ex = null !== (rx = xx.timestampLookBack) && void 0 !== rx ? rx : 10;
            if (!Hx) return Kx;
            Kx += `?t=${Math.max(Math.floor(((new Date).getTime()-Hx)/1e3)-Ex,0)}`
          }
          return Kx
        }
        alias(xx, Ex) {
          return xx === this.get_property("$people_distinct_id") ? (IB.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (tH(Ex) && (Ex = this.get_distinct_id()), xx !== Ex ? (this._register_single(Qx, xx), this.capture("$create_alias", {
            alias: xx,
            distinct_id: Ex
          })) : (IB.warn("alias matches current distinct_id - skipping api call."), this.identify(xx), -1)) : void 0
        }
        set_config(xx) {
          const Ex = dr({}, this.config);
          if (aH(xx)) {
            var Hx, Kx, rx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx;
            kB(this.config, Op(xx));
            const ax = this._is_persistence_disabled();
            if (this.persistence) {
              const xx = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Sx, dx;
              if (xx && this.sessionPersistence !== this.persistence && (null === (Sx = this.sessionPersistence) || void 0 === Sx || Sx.remove(), null === (dx = this.sessionPersistence) || void 0 === dx || dx.destroy()), this.persistence.update_config(this.config, Ex, ax), xx) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new dc(dr(dr({}, this.config), {}, {
                persistence: "sessionStorage"
              }), ax, !1);
              else {
                var Gx;
                null === (Gx = this.sessionPersistence) || void 0 === Gx || Gx.update_config(dr(dr({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), dr(dr({}, Ex), {}, {
                  persistence: "sessionStorage"
                }), ax)
              }
            }
            const Rx = this._checkLocalStorageForDebug(this.config.debug);
            var ux;
            FH(Rx) && (this.config.debug = Rx), FH(this.config.debug) && (this.config.debug ? (vx.DEBUG = !0, co._is_supported() && co._set("ph_debug", !0), IB.info("set_config", {
              config: xx,
              oldConfig: Ex,
              newConfig: dr({}, this.config)
            })) : (vx.DEBUG = !1, co._is_supported() && co._remove("ph_debug"))), null === (Hx = this.featureFlags) || void 0 === Hx || null === (Kx = Hx.updateConfig) || void 0 === Kx || Kx.call(Hx, this.config, this._shouldDisableFlags()), null === (rx = this.exceptionObserver) || void 0 === rx || rx.onConfigChange(), null === (Bx = this.exceptions) || void 0 === Bx || Bx.onConfigChange(), null === (ox = this.metrics) || void 0 === ox || ox.onConfigChange(), null === (fx = this.webMCP) || void 0 === fx || fx.startIfEnabled(), null === (cx = this.sessionRecording) || void 0 === cx || cx.startIfEnabledOrStop(), null === (Tx = this.tracingHeaders) || void 0 === Tx || Tx.startIfEnabledOrStop(), null === (px = this.autocapture) || void 0 === px || px.startIfEnabled(), null === (hx = this.heatmaps) || void 0 === hx || hx.startIfEnabled(), ("capture_pageview" in xx || "disable_capture_url_hashes" in xx) && (null === (ux = this.historyAutocapture) || void 0 === ux || ux.startIfEnabledOrStop()), null === (Px = this.exceptionObserver) || void 0 === Px || Px.startIfEnabledOrStop(), null === (Zx = this.deadClicksAutocapture) || void 0 === Zx || Zx.startIfEnabledOrStop(), null === (jx = this.surveys) || void 0 === jx || jx.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Yx = this.externalIntegrations) || void 0 === Yx || Yx.startIfEnabledOrStop(), !Ex.segment && this.config.segment && this.persistence && bf(this, Dp, !1)
          }
        }
        _overrideSDKInfo(xx, Ex) {
          vx.LIB_NAME = xx, vx.LIB_VERSION = Ex
        }
        startSessionRecording(xx) {
          const Ex = !0 === xx,
            Hx = {
              sampling: Ex || !!(null == xx ? void 0 : xx.sampling),
              linked_flag: Ex || !!(null == xx ? void 0 : xx.linked_flag),
              url_trigger: Ex || !!(null == xx ? void 0 : xx.url_trigger),
              event_trigger: Ex || !!(null == xx ? void 0 : xx.event_trigger)
            };
          var Kx, rx, vx, Bx, ox;
          Object.values(Hx).some(Boolean) && (null === (Kx = this.sessionManager) || void 0 === Kx || Kx.checkAndGetSessionAndWindowId(), Hx.sampling && (null === (rx = this.sessionRecording) || void 0 === rx || rx.overrideSampling()), Hx.linked_flag && (null === (vx = this.sessionRecording) || void 0 === vx || vx.overrideLinkedFlag()), Hx.url_trigger && (null === (Bx = this.sessionRecording) || void 0 === Bx || Bx.overrideTrigger("url")), Hx.event_trigger && (null === (ox = this.sessionRecording) || void 0 === ox || ox.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var xx;
          return !!(null === (xx = this.sessionRecording) || void 0 === xx ? void 0 : xx.started)
        }
        captureException(xx, Ex) {
          try {
            if (!this.exceptions) return;
            const Hx = this.exceptions.buildProperties(xx, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(dr(dr({}, Hx), Ex))
          } catch (xx) {
            return
          }
        }
        addExceptionStep(xx, Ex) {
          var Hx;
          null === (Hx = this.exceptions) || void 0 === Hx || Hx.addExceptionStep(xx, Ex)
        }
        captureLog(xx) {
          var Ex;
          null === (Ex = this.logs) || void 0 === Ex || Ex.captureLog(xx)
        }
        get logger() {
          var Ex, Hx;
          return null !== (Ex = null === (Hx = this.logs) || void 0 === Hx ? void 0 : Hx.logger) && void 0 !== Ex ? Ex : xx._noopLogger
        }
        startExceptionAutocapture(xx) {
          this.set_config({
            capture_exceptions: null == xx || xx
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(xx) {
          var Ex, Hx;
          return null !== (Ex = null === (Hx = this.toolbar) || void 0 === Hx ? void 0 : Hx.loadToolbar(xx)) && void 0 !== Ex && Ex
        }
        get_property(xx) {
          var Ex;
          return null === (Ex = this.persistence) || void 0 === Ex ? void 0 : Ex.props[xx]
        }
        getSessionProperty(xx) {
          var Ex;
          return null === (Ex = this.sessionPersistence) || void 0 === Ex ? void 0 : Ex.props[xx]
        }
        toString() {
          var xx;
          let Ex = null !== (xx = this.config.name) && void 0 !== xx ? xx : Jp;
          return Ex !== Jp && (Ex = "posthog." + Ex), Ex
        }
        _isIdentified() {
          var xx, Ex;
          return "identified" === (null === (xx = this.persistence) || void 0 === xx ? void 0 : xx.get_property("$user_state")) || "identified" === (null === (Ex = this.sessionPersistence) || void 0 === Ex ? void 0 : Ex.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var xx, Ex;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && RH(this.getGroups()) && !(null === (xx = this.persistence) || void 0 === xx || null === (xx = xx.props) || void 0 === xx ? void 0 : xx.__alias) && !(null === (Ex = this.persistence) || void 0 === Ex || null === (Ex = Ex.props) || void 0 === Ex ? void 0 : Ex.$epp))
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
        _requirePersonProcessing(xx) {
          return "never" === this.config.person_profiles ? (IB.error(xx + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(AE, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const xx = this.consent.isOptedOut();
          return this.config.disable_persistence || xx && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var xx, Ex;
          const Hx = this._is_persistence_disabled();
          var Kx, rx, vx;
          return this.is_capturing() || null === (Kx = this.logs) || void 0 === Kx || Kx._onOptOut(), (null === (xx = this.persistence) || void 0 === xx ? void 0 : xx._disabled) !== Hx && (null === (rx = this.persistence) || void 0 === rx || rx.set_disabled(Hx)), (null === (Ex = this.sessionPersistence) || void 0 === Ex ? void 0 : Ex._disabled) !== Hx && (null === (vx = this.sessionPersistence) || void 0 === vx || vx.set_disabled(Hx)), this._persistSessionRegisteredPropKeys(), Hx
        }
        opt_in_capturing(Ex) {
          var Hx;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Kx, rx, vx, Bx, ox, fx;
              null === (Kx = this.sessionRecording) || void 0 === Kx || Kx.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (rx = this.sessionManager) || void 0 === rx || rx.destroy(), null === (vx = this.pageViewManager) || void 0 === vx || vx.destroy(), this.sessionManager = new CT(this), this.pageViewManager = new Df(this), this.persistence && (this.sessionPropsManager = new WT(this, this.sessionManager, this.persistence));
              const Ex = null !== (Bx = null === (ox = this.config.__extensionClasses) || void 0 === ox ? void 0 : ox.sessionRecording) && void 0 !== Bx ? Bx : null === (fx = xx.__defaultExtensionClasses) || void 0 === fx ? void 0 : fx.sessionRecording;
              var cx, Tx;
              Ex && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Ex(this)), this._lastRemoteConfig && (null === (cx = this.sessionRecording) || void 0 === cx || null === (Tx = cx.onRemoteConfig) || void 0 === Tx || Tx.call(cx, this._lastRemoteConfig)))
            }
            var px, hx;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Hx = this.sessionRecording) || void 0 === Hx || Hx.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (px = this.surveys) || void 0 === px || px.loadIfEnabled()), (tH(null == Ex ? void 0 : Ex.captureEventName) || (null == Ex ? void 0 : Ex.captureEventName)) && this.capture(null !== (hx = null == Ex ? void 0 : Ex.captureEventName) && void 0 !== hx ? hx : "$opt_in", null == Ex ? void 0 : Ex.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else IB.warn(Fp)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : IB.warn(Fp)
        }
        _enterCookielessMode() {
          var xx, Ex;
          const Hx = this.sessionRecording;
          null == Hx || Hx.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: bE,
            $device_id: null
          }), this._removeExtension(Hx), this.sessionRecording = void 0, null === (xx = this.sessionManager) || void 0 === xx || xx.destroy(), null === (Ex = this.pageViewManager) || void 0 === Ex || Ex.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const xx = this.consent.consent;
          return 1 === xx ? "granted" : 0 === xx ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return CE ? sT(CE, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          sE && ("visible" === sE.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(LE, {
            title: sE.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (sE.removeEventListener(ax, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), WB(sE, ax, this._visibilityStateListener)))
        }
        debug(xx) {
          !1 === xx ? (null == zE || zE.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == zE || zE.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const xx = this._originalUserConfig || {};
          return "advanced_disable_flags" in xx ? !!xx.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (IB.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(xx, Ex, Hx, Kx, rx) {
            const vx = Ex in xx && !nH(xx[Ex]),
              Bx = Hx in xx && !nH(xx[Hx]);
            return vx ? xx[Ex] : !!Bx && (rx && rx.warn(`Config field '${Hx}' is deprecated. Please use '${Ex}' instead. The old field will be removed in a future major version.`), xx[Hx])
          }(xx, "advanced_disable_flags", "advanced_disable_decide", 0, IB)
        }
        _runBeforeSend(xx) {
          var Ex;
          if (nH(this.config.before_send)) return xx;
          const Hx = Object.keys(null !== (Ex = xx.properties) && void 0 !== Ex ? Ex : {}).filter(qH),
            Kx = GH(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let rx = xx;
          for (const vx of Kx) try {
            if (rx = vx(rx), nH(rx)) {
              const Ex = `Event '${xx.event}' was rejected in beforeSend function`;
              return XH(xx.event) ? IB.warn(`${Ex}. This can cause unexpected behavior.`) : IB.info(Ex), null
            }
            rx.properties && !RH(rx.properties) || IB.warn(`Event '${xx.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Ex) {
            return IB.error(`Error in beforeSend function for event '${xx.event}':`, Ex), null
          }
          for (const vx of Hx)
            if (rx.properties && nH(rx.properties[vx])) return IB.warn(`Event '${xx.event}' had its '${vx}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return rx
        }
        getPageViewId() {
          var xx;
          return null === (xx = this.pageViewManager._currentPageview) || void 0 === xx ? void 0 : xx.pageViewId
        }
        captureTraceFeedback(xx, Ex) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(xx),
            $ai_feedback_text: Ex
          })
        }
        captureTraceMetric(xx, Ex, Hx) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(xx),
            $ai_metric_name: Ex,
            $ai_metric_value: String(Hx)
          })
        }
        _checkLocalStorageForDebug(xx) {
          const Ex = FH(xx) && !xx,
            Hx = co._is_supported() && "true" === co._get("ph_debug");
          return !Ex && (!!Hx || xx)
        }
      };
    ip.__defaultExtensionClasses = {}, ip._noopLogger = (() => {
        const xx = () => {};
        return {
          trace: xx,
          debug: xx,
          info: xx,
          warn: xx,
          error: xx,
          fatal: xx
        }
      })(),
      function(xx, Ex) {
        for (let Hx = 0; Ex.length > Hx; Hx++) xx.prototype[Ex[Hx]] = JB(xx.prototype[Ex[Hx]])
      }(ip, ["identify"]);
    var zp = class {
      constructor(xx) {
        this.disabled = !1 === xx;
        const Ex = aH(xx) ? xx : {};
        this.thresholdPx = Ex.threshold_px || 30, this.timeoutMs = Ex.timeout_ms || 1e3, this.clickCount = Ex.click_count || 3, this.clicks = []
      }
      isRageClick(xx, Ex, Hx) {
        if (this.disabled) return !1;
        const Kx = this.clicks[this.clicks.length - 1];
        if (Kx && Math.abs(xx - Kx.x) + Math.abs(Ex - Kx.y) < this.thresholdPx && this.timeoutMs > Hx - Kx.timestamp) {
          if (this.clicks.push({
              x: xx,
              y: Ex,
              timestamp: Hx
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: xx,
          y: Ex,
          timestamp: Hx
        }];
        return !1
      }
    };
    const Np = "$copy_autocapture",
      Cp = lB("[AutoCapture]");

    function sp(xx, Ex) {
      return Ex.length > xx ? Ex.slice(0, xx) + "..." : Ex
    }

    function xh(xx) {
      if (xx.previousElementSibling) return xx.previousElementSibling;
      let Ex = xx;
      do {
        Ex = Ex.previousSibling
      } while (Ex && !wo(Ex));
      return Ex
    }
    var Eh = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(xx) {
          var Ex;
          if (!vf(xx)) return !0;
          const Hx = null !== (Ex = this._refreshConfig().css_selector_ignorelist) && void 0 !== Ex ? Ex : mo,
            Kx = new Set;
          let rx = xx;
          for (; rx;) {
            if (Kx.size >= 1e3 || Kx.has(rx)) return !0;
            Kx.add(rx);
            const xx = rx,
              Ex = Vo(xx);
            if (hH(Ex, "ph-no-capture") || hH(Ex, "ph-sensitive") || Bf(xx) || Hx.some((Ex => Mo(xx, Ex)))) return !0;
            const vx = rx.parentNode;
            rx = Xo(vx) ? vx.host : vx && wo(vx) ? vx : null
          }
          return !1
        }
        _trackPointer(xx) {
          if (!this.isEnabled || "pointercancel" === xx.type) return void this._clearPointer();
          if ("pointerdown" === xx.type) {
            this._clearPointer();
            const Hx = Uo(xx);
            var Ex;
            return void(xx.isPrimary && 0 === xx.button && !xx.ctrlKey && Hx && wo(Hx) && (this._pointerDown = {
              target: Hx,
              excluded: this._isExcludedPointerTarget(Hx),
              id: xx.pointerId,
              x: xx.clientX,
              y: xx.clientY,
              released: !1,
              distinctId: null === (Ex = this._client) || void 0 === Ex ? void 0 : Ex.distinctId
            }))
          }
          const Hx = this._pointerDown;
          Hx && (xx.pointerId !== Hx.id || Math.abs(xx.clientX - Hx.x) > 5 || Math.abs(xx.clientY - Hx.y) > 5 ? this._clearPointer() : "pointerup" === xx.type && (Hx.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(xx) {
          var Ex;
          const Hx = this._pointerDown;
          this._clearPointer();
          const Kx = Uo(xx);
          if ((null == Hx ? void 0 : Hx.released) && Hx.target.isConnected && Hx.distinctId === (null === (Ex = this._client) || void 0 === Ex ? void 0 : Ex.distinctId) && xx.pointerId === Hx.id && (xx.detail > 0 || "touch" === xx.pointerType || "pen" === xx.pointerType) && 0 === xx.button && 5 >= Math.abs(xx.clientX - Hx.x) && 5 >= Math.abs(xx.clientY - Hx.y) && Kx && (Do(Kx, "html") || Do(Kx, "body"))) {
            var rx;
            if (Hx.excluded) return null;
            const xx = null !== (rx = this._refreshConfig().css_selector_ignorelist) && void 0 !== rx ? rx : mo;
            return [Kx, null == sE ? void 0 : sE.documentElement, null == sE ? void 0 : sE.body].some((Ex => {
              if (!Ex) return !1;
              const Hx = Vo(Ex);
              return hH(Hx, "ph-no-capture") || hH(Hx, "ph-sensitive") || !vf(Ex) || Bf(Ex) || xx.some((xx => Mo(Ex, xx)))
            })) ? null : Hx.target
          }
        }
        constructor(xx) {
          this._configSource = xx, this.name = ap, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new zp(this._config.rageclick), this._elementSelectors = null
        }
        setup(xx) {
          this._compileUrlPatterns(), this._client = xx;
          const Ex = xx.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Ex.dispose() : (this._remoteConfigSubscription = Ex, this.startIfEnabled())
        }
        dispose() {
          var xx;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (xx = this._remoteConfigSubscription) || void 0 === xx || xx.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var xx, Ex;
          return this._refreshConfig(), this._config.url_allowlist = null === (xx = this._config.url_allowlist) || void 0 === xx ? void 0 : xx.map((xx => new RegExp(xx))), this._config.url_ignorelist = null === (Ex = this._config.url_ignorelist) || void 0 === Ex ? void 0 : Ex.map((xx => new RegExp(xx))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Cp.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!zE || !sE) return;
          const xx = this._domEventHandler = xx => {
            xx = xx || (null == zE ? void 0 : zE.event);
            try {
              if ("blur" === xx.type) return void this._clearPointer();
              if (0 === xx.type.indexOf("pointer")) return void this._trackPointer(xx);
              const Ex = "click" === xx.type ? this._recoverClickTarget(xx) : void 0;
              if (QH(Ex)) return;
              this._captureEvent(xx, "$autocapture", Ex)
            } catch (xx) {
              Cp.error("Failed to capture event", xx)
            }
          };
          if (WB(zE, "blur", xx), WB(sE, "submit", xx, {
              capture: !0
            }), WB(sE, "change", xx, {
              capture: !0
            }), WB(sE, "click", xx, {
              capture: !0
            }), UB(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Ex => {
              WB(sE, Ex, xx, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const xx = this._copiedTextHandler = xx => {
              xx = xx || (null == zE ? void 0 : zE.event);
              try {
                this._captureEvent(xx, Np)
              } catch (xx) {
                Cp.error("Failed to capture clipboard event", xx)
              }
            };
            WB(sE, "copy", xx, {
              capture: !0
            }), WB(sE, "cut", xx, {
              capture: !0
            }), WB(sE, "paste", xx, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == zE || zE.removeEventListener("blur", this._domEventHandler), UB(["pointerdown", "pointermove", "pointerup", "pointercancel"], (xx => {
            null == sE || sE.removeEventListener(xx, this._domEventHandler, !0)
          })), null == sE || sE.removeEventListener("submit", this._domEventHandler, !0), null == sE || sE.removeEventListener("change", this._domEventHandler, !0), null == sE || sE.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == sE || sE.removeEventListener("copy", this._copiedTextHandler, !0), null == sE || sE.removeEventListener("cut", this._copiedTextHandler, !0), null == sE || sE.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(xx) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !xx.ok) return void this.startIfEnabled();
          const Ex = xx.config;
          Ex.elementsChainAsString && (this._elementsChainAsString = Ex.elementsChainAsString);
          const Hx = Ex.autocapture_opt_out;
          var Kx;
          FH(Hx) && (null === (Kx = this._client) || void 0 === Kx || Kx.kv.set("$autocapture_disabled_server_side", Hx), this._isDisabledServerSide = Hx), this.startIfEnabled()
        }
        setElementSelectors(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          xx.size ? this._elementSelectorsByOwner.set(Ex, new Set(xx)) : this._elementSelectorsByOwner.delete(Ex);
          const Hx = new Set;
          this._elementSelectorsByOwner.forEach((xx => {
            xx.forEach((xx => Hx.add(xx)))
          })), this._elementSelectors = Hx
        }
        getElementSelectors(xx, Ex) {
          var Hx;
          const Kx = [];
          return null === (Hx = this._elementSelectors) || void 0 === Hx || Hx.forEach((Hx => {
            const rx = null == sE ? void 0 : sE.querySelectorAll(Hx);
            null == rx || rx.forEach((rx => {
              xx !== rx && Ex !== rx || hH(Kx, Hx) || Kx.push(Hx)
            }))
          })), Kx
        }
        get isEnabled() {
          var xx, Ex;
          if (this._disposed) return !1;
          const Hx = null === (xx = this._client) || void 0 === xx ? void 0 : xx.kv.get(gx),
            Kx = this._isDisabledServerSide,
            rx = this._refreshConfig();
          if (!rx.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const vx = rx.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (QH(Kx) && !FH(Hx) && !vx) return !1;
          const Bx = null !== (Ex = this._isDisabledServerSide) && void 0 !== Ex ? Ex : !!Hx;
          return !!rx.enabled && !Bx
        }
        _captureEvent(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Hx = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Kx = Hx || Uo(xx);
          Fo(Kx) && (Kx = Kx.parentNode || null);
          const rx = this._compileUrlPatterns();
          var vx;
          "$autocapture" === Ex && "click" === xx.type && xx instanceof MouseEvent && rx.rageclick && (null === (vx = this.rageclicks) || void 0 === vx ? void 0 : vx.isRageClick(xx.clientX, xx.clientY, xx.timeStamp || (new Date).getTime())) && Hf(Kx, rx.rageclick) && this._captureEvent(xx, "$rageclick", Hx);
          const Bx = Ex === Np,
            ox = Bx ? dr(dr({}, rx), {}, {
              dom_event_allowlist: void 0
            }) : rx;
          if (Kx && function(xx, Ex, Hx, Kx, rx, vx) {
              var Bx;
              if (!zE || Kf(xx)) return !1;
              if ((null == Hx ? void 0 : Hx.url_allowlist) && !go(Hx.url_allowlist, vx)) return !1;
              if ((null == Hx ? void 0 : Hx.url_ignorelist) && go(Hx.url_ignorelist, vx)) return !1;
              if (null == Hx ? void 0 : Hx.dom_event_allowlist) {
                const xx = Hx.dom_event_allowlist;
                if (xx && !xx.some((xx => Ex.type === xx))) return !1
              }
              const {
                parentIsUsefulElement: ox,
                targetElementList: fx
              } = rf(xx, Kx);
              if (! function(xx, Ex) {
                  const Hx = null == Ex ? void 0 : Ex.element_allowlist;
                  if (tH(Hx)) return !0;
                  for (const Kx of xx)
                    if (Hx.some((xx => Kx.tagName.toLowerCase() === xx))) return !0;
                  return !1
                }(fx, Hx)) return !1;
              if (!Jo(fx, null == Hx ? void 0 : Hx.css_selector_allowlist)) return !1;
              if (Jo(fx, null !== (Bx = null == Hx ? void 0 : Hx.css_selector_ignorelist) && void 0 !== Bx ? Bx : mo)) return !1;
              try {
                const Hx = zE.getComputedStyle(xx);
                if (Hx && "pointer" === Hx.getPropertyValue("cursor") && "click" === Ex.type) return !0
              } catch (xx) {}
              const cx = xx.tagName.toLowerCase();
              switch (cx) {
                case "html":
                  return !1;
                case "form":
                  return (rx || ["submit"]).indexOf(Ex.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (rx || ["change", "click"]).indexOf(Ex.type) >= 0;
                default:
                  return ox ? (rx || ["click"]).indexOf(Ex.type) >= 0 : (rx || ["click"]).indexOf(Ex.type) >= 0 && (ko.indexOf(cx) > -1 || "true" === xx.getAttribute("contenteditable"))
              }
            }(Kx, xx, ox, Bx, Bx ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: rx.getCurrentUrl
              }
            })) {
            var fx;
            const {
              props: Hx,
              explicitNoCapture: vx,
              target: Bx
            } = function(xx, Ex) {
              let {
                e: Hx,
                maskAllElementAttributes: Kx,
                maskAllText: rx,
                elementAttributeIgnoreList: vx,
                elementsChainAsString: Bx,
                disableCaptureUrlHashes: ox
              } = Ex;
              var fx, cx;
              if (!wo(xx)) return {
                props: {}
              };
              const Tx = [xx],
                px = new Set([xx]);
              let hx = xx;
              for (; hx.parentNode && !Do(hx, "body") && 1e3 > Tx.length;)
                if (Xo(hx.parentNode)) {
                  const xx = hx.parentNode.host;
                  if (px.has(xx)) break;
                  px.add(xx), Tx.push(xx), hx = xx
                } else {
                  if (!wo(hx.parentNode)) break;
                  if (px.has(hx.parentNode)) break;
                  px.add(hx.parentNode), Tx.push(hx.parentNode), hx = hx.parentNode
                } const Px = "click" === Hx.type && "http://www.w3.org/2000/svg" === xx.namespaceURI ? Tx.findIndex((xx => Do(xx, "button") || Do(xx, "a"))) : -1;
              Px > 0 && (rx = rx || Tx.slice(0, Px + 1).some((xx => !vf(xx) || Bf(xx))));
              const Zx = [],
                jx = {};
              let Yx, Sx = !1,
                dx = !1;
              if (UB(Tx, (xx => {
                  const Ex = vf(xx);
                  if (Do(xx, "a") && !Kx && !(null == vx ? void 0 : vx.includes("href"))) {
                    const Hx = xx.getAttribute("href");
                    Sx = !!(Ex && Hx && jf(Hx)) && (ox ? Tr(Hx) : Hx)
                  }
                  hH(Vo(xx), "ph-no-capture") && (dx = !0), Zx.push(function(xx, Ex, Hx, Kx) {
                    let rx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const vx = xx.tagName.toLowerCase(),
                      Bx = {
                        tag_name: vx
                      };
                    ko.indexOf(vx) > -1 && !Hx && (Bx.$el_text = "a" === vx.toLowerCase() || "button" === vx.toLowerCase() ? sp(1024, Yf(xx)) : sp(1024, yo(xx)));
                    const ox = Vo(xx);
                    Ex || (null == Kx ? void 0 : Kx.includes("class")) || 0 >= ox.length || (Bx.classes = ox.filter((function(xx) {
                      return "" !== xx
                    }))), UB(xx.attributes, (function(Hx) {
                      var vx;
                      if ((!Bf(xx) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Hx.name)) && !(null == Kx ? void 0 : Kx.includes(Hx.name)) && !Ex && jf(Hx.value) && (!AH(vx = Hx.name) || "_ngcontent" !== vx.substring(0, 10) && "_nghost" !== vx.substring(0, 7))) {
                        let xx = Hx.value;
                        "class" === Hx.name && (xx = qo(xx).join(" ")), Bx["attr__" + Hx.name] = sp(1024, "href" === Hx.name && rx ? Tr(xx) : xx)
                      }
                    }));
                    let fx = 1,
                      cx = 1,
                      Tx = xx;
                    for (; Tx = xh(Tx);) fx++, Tx.tagName === xx.tagName && cx++;
                    return Bx.nth_child = fx, Bx.nth_of_type = cx, Bx
                  }(xx, Kx, rx, vx, ox)), UB(function(xx) {
                    if (!vf(xx)) return {};
                    const Ex = {};
                    return UB(xx.attributes, (function(xx) {
                      if (xx.name && 0 === xx.name.indexOf("data-ph-capture-attribute")) {
                        const Hx = xx.name.replace("data-ph-capture-attribute-", ""),
                          Kx = xx.value;
                        Hx && Kx && jf(Kx) && (Ex[Hx] = Kx)
                      }
                    })), Ex
                  }(xx), ((xx, Ex) => {
                    ({}).hasOwnProperty.call(jx, Ex) || (jx[Ex] = xx)
                  }))
                })), dx) return {
                props: {},
                explicitNoCapture: dx
              };
              if (Px > 0 && (xx = Tx[Px], Zx.splice(0, Px)), rx || (Zx[0].$el_text = Do(xx, "a") || Do(xx, "button") ? Yf(xx) : yo(xx)), Sx) {
                var Gx, ux;
                Zx[0].attr__href = Sx;
                const xx = null === (Gx = kf(Sx)) || void 0 === Gx ? void 0 : Gx.host,
                  Ex = null == zE || null === (ux = zE.location) || void 0 === ux ? void 0 : ux.host;
                xx && Ex && xx !== Ex && (Yx = Sx)
              }
              return {
                props: kB((Rx = Hx.type, {
                  $event_type: Rx,
                  $ce_version: 1
                }), Bx ? {} : {
                  $elements: Zx
                }, {
                  $elements_chain: (ax = Zx, GH(ax) ? function(xx) {
                    return xx.map((xx => {
                      var Ex, Hx;
                      let Kx = "";
                      if (xx.tag_name && (Kx += xx.tag_name), xx.attr_class) {
                        xx.attr_class.sort();
                        for (const Ex of xx.attr_class) Kx += `.${Ex.replace(/"/g,"")}`
                      }
                      const rx = dr(dr(dr(dr({}, xx.text ? {
                          text: xx.text
                        } : {}), {}, {
                          "nth-child": null !== (Ex = xx.nth_child) && void 0 !== Ex ? Ex : 0,
                          "nth-of-type": null !== (Hx = xx.nth_of_type) && void 0 !== Hx ? Hx : 0
                        }, xx.href ? {
                          href: xx.href
                        } : {}), xx.attr_id ? {
                          attr_id: xx.attr_id
                        } : {}), xx.attributes),
                        vx = {};
                      return MB(rx).sort(((xx, Ex) => {
                        let [Hx] = xx, [Kx] = Ex;
                        return function(xx, Ex) {
                          return Ex > xx ? -1 : xx > Ex ? 1 : 0
                        }(Hx, Kx)
                      })).forEach((xx => {
                        let [Ex, Hx] = xx;
                        return vx[df(Ex.toString())] = df(Hx.toString())
                      })), Kx += ":", Kx += MB(vx).map((xx => {
                        let [Ex, Hx] = xx;
                        return `${Ex}="${Hx}"`
                      })).join(""), Kx
                    })).join(";")
                  }(function(xx) {
                    return xx.map((xx => {
                      var Ex, Hx;
                      const Kx = {
                        text: null === (Ex = xx.$el_text) || void 0 === Ex ? void 0 : Ex.slice(0, 400),
                        tag_name: xx.tag_name,
                        href: null === (Hx = xx.attr__href) || void 0 === Hx ? void 0 : Hx.slice(0, 2048),
                        attr_class: Gf(xx),
                        attr_id: xx.attr__id,
                        nth_child: xx.nth_child,
                        nth_of_type: xx.nth_of_type,
                        attributes: {}
                      };
                      return MB(xx).filter((xx => {
                        let [Ex] = xx;
                        return 0 === Ex.indexOf("attr__")
                      })).forEach((xx => {
                        let [Ex, Hx] = xx;
                        return Kx.attributes[Ex] = Hx
                      })), Kx
                    }))
                  }(ax)) : "")
                }, (null === (fx = Zx[0]) || void 0 === fx ? void 0 : fx.$el_text) ? {
                  $el_text: null === (cx = Zx[0]) || void 0 === cx ? void 0 : cx.$el_text
                } : {}, Yx && "click" === Hx.type ? {
                  $external_click_url: Yx
                } : {}, jx),
                target: xx
              };
              var ax, Rx
            }(Kx, {
              e: xx,
              maskAllElementAttributes: rx.maskAllElementAttributes,
              maskAllText: rx.maskAllText,
              elementAttributeIgnoreList: rx.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: rx.disableCaptureUrlHashes
            });
            if (vx) return !1;
            const ox = this.getElementSelectors(Kx, Bx);
            if (ox && ox.length > 0 && (Hx.$element_selectors = ox), Ex === Np) {
              const Ex = xx.type || "clipboard";
              if ("paste" !== Ex) {
                var cx, Tx;
                const xx = null == zE || null === (cx = zE.getSelection()) || void 0 === cx ? void 0 : cx.toString(),
                  Ex = Io(xx);
                if (!Ex) return !1;
                Hx.$selected_content = Ex, Hx.$clipboard_text_length = null !== (Tx = null == xx ? void 0 : xx.length) && void 0 !== Tx ? Tx : 0
              }
              Hx.$copy_type = Ex
            }
            return null === (fx = this._client) || void 0 === fx || fx.capture(Ex, Hx), !0
          }
        }
        isBrowserSupported() {
          return uH(null == sE ? void 0 : sE.querySelectorAll)
        }
      },
      Hh = class {
        constructor(xx) {
          this._instance = xx
        }
        refresh(xx) {
          const Ex = this._instance.config,
            Hx = aH(Ex.autocapture) ? Ex.autocapture : void 0;
          xx.enabled = !!Ex.autocapture, xx.rageclick = Ex.rageclick, xx.maskAllElementAttributes = Ex.mask_all_element_attributes, xx.maskAllText = Ex.mask_all_text, xx.disableCaptureUrlHashes = Ex.disable_capture_url_hashes, xx.getCurrentUrl = Ex.get_current_url, xx.remoteRequestsDisabled = this._instance._shouldDisableFlags(), xx.url_allowlist = null == Hx ? void 0 : Hx.url_allowlist, xx.url_ignorelist = null == Hx ? void 0 : Hx.url_ignorelist, xx.dom_event_allowlist = null == Hx ? void 0 : Hx.dom_event_allowlist, xx.element_allowlist = null == Hx ? void 0 : Hx.element_allowlist, xx.css_selector_allowlist = null == Hx ? void 0 : Hx.css_selector_allowlist, xx.css_selector_ignorelist = null == Hx ? void 0 : Hx.css_selector_ignorelist, xx.element_attribute_ignorelist = null == Hx ? void 0 : Hx.element_attribute_ignorelist, xx.capture_copied_text = null == Hx ? void 0 : Hx.capture_copied_text
        }
      };
    const Kh = lB("[ExceptionAutocapture]"),
      rh = () => {},
      vh = xx => {
        var Ex;
        if (uH(xx)) return null !== (Ex = xx.__posthog_layer__) && void 0 !== Ex ? Ex : xx.__rrweb_layer__
      };

    function Bh(xx, Ex, Hx) {
      try {
        if (!(Ex in xx)) return rh;
        const Kx = {
            next: xx[Ex]
          },
          rx = Hx((function() {
            for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
            return Kx.next.apply(this, Ex)
          }));
        return uH(rx) && (rx.prototype = rx.prototype || {}, Object.defineProperties(rx, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Kx
          }
        })), xx[Ex] = rx, () => {
          if (xx[Ex] === rx) return void(xx[Ex] = Kx.next);
          let Hx = xx[Ex],
            vx = vh(Hx);
          for (; vx;) {
            if (vx.next === rx) return void(vx.next = Kx.next);
            Hx = vx.next, vx = vh(Hx)
          }
        }
      } catch (xx) {
        return rh
      }
    }
    const oh = lB("[TracingHeaders]"),
      fh = lB("[Web Vitals]"),
      ch = 9e5,
      Th = ["CLS", "FCP", "INP", "LCP"],
      ph = ["INP", "LCP"],
      hh = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Ph = "disabled",
      Zh = "lazy_loading",
      jh = lB("[SessionRecording]"),
      Yh = [DE, FE, XE, qE, gE, VE, IE, lE, yE],
      Sh = lB("[Heatmaps]");

    function dh(xx) {
      return aH(xx) && "clientX" in xx && "clientY" in xx && wH(xx.clientX) && wH(xx.clientY)
    }
    const Gh = lB("[Product Tours]"),
      uh = xx => {
        var Ex;
        return !xx.config.disable_product_tours && !!(null === (Ex = xx.persistence) || void 0 === Ex ? void 0 : Ex.get_property(Mx))
      },
      ah = ["$set_once", "$set"],
      Rh = lB("[SiteApps]"),
      th = "Error while initializing PostHog app with config id ",
      Ah = (xx, Ex) => (null == xx ? void 0 : xx.then) ? xx.then(Ex) : Ex(xx),
      bh = "SDK is not enabled or survey functionality is not yet loaded",
      Qh = "Disabled. Not loading surveys.";
    var nh = class {
      constructor(xx, Ex) {
        this._configSource = xx, this._initialClientState = Ex, this.name = Ap, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = xx => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!xx.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Pp.warn("Remote config unavailable. Not loading surveys.");
          const Ex = xx.config.surveys;
          if (nH(Ex)) return Pp.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = FH(Ex) ? Ex : Ex.length > 0, Pp.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = xx => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Ex => this._notifyActiveMatchingSurveyCallback(Ex, xx)))
        }
      }
      setup(xx) {
        if (!this._disposed) return this._initializingClient = xx, Ah(xx.kv.initialize(), (() => {
          if (this._initializingClient !== xx || this._disposed) return;
          this._initializingClient = void 0, this._client = xx;
          const Ex = xx.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Ex.dispose() : (this._remoteConfigSubscription = Ex, this.loadIfEnabled())
        }))
      }
      dispose() {
        var xx, Ex, Hx, Kx, rx;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (xx = this._remoteConfigSubscription) || void 0 === xx || xx.dispose(), this._remoteConfigSubscription = void 0, null === (Ex = this._surveyEventReceiver) || void 0 === Ex || Ex.dispose(), this._surveyEventReceiver = null, null === (Hx = this._surveyManager) || void 0 === Hx || null === (Kx = Hx.dispose) || void 0 === Kx || Kx.call(Hx), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((xx => {
          xx.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (rx = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === rx || rx.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((xx => clearTimeout(xx))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var xx, Ex;
        null === (xx = this._surveyManager) || void 0 === xx || null === (Ex = xx.clearInMemoryInProgressSurveyState) || void 0 === Ex || Ex.call(xx);
        try {
          var Hx;
          null === (Hx = this._surveyEventReceiver) || void 0 === Hx || Hx.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const xx = [];
          for (let Ex = 0; Ex < localStorage.length; Ex++) {
            const Hx = localStorage.key(Ex);
            ((null == Hx ? void 0 : Hx.startsWith("seenSurvey_")) || (null == Hx ? void 0 : Hx.startsWith("inProgressSurvey_"))) && xx.push(Hx)
          }
          xx.forEach((xx => localStorage.removeItem(xx)))
        } catch (xx) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const xx = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Pp.info("Already initializing surveys, skipping...");
        if (xx.disableSurveys) return void Pp.info(Qh);
        if (xx.cookielessMode && this._configSource.isOptedOut()) return void Pp.info("Not loading surveys in cookieless mode without consent.");
        const Ex = this._configSource.getExtensions();
        if (!Ex) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (tH(this._isSurveysEnabled) && !xx.advancedEnableSurveys) return;
        const Hx = this._isSurveysEnabled || xx.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const xx = Ex.generateSurveys;
          if (xx) return this._completeSurveyInitialization(xx, Hx), void(this._isInitializingSurveys = !1);
          const Kx = Ex.loadExternalDependency;
          if (!Kx) return this._handleSurveyLoadError(kE), void(this._isInitializingSurveys = !1);
          Kx((xx => {
            try {
              if (this._disposed) return;
              const Ex = this._configSource.getExtensions();
              xx || !(null == Ex ? void 0 : Ex.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", xx) : this._completeSurveyInitialization(Ex.generateSurveys, Hx)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (xx) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", xx), xx
        }
      }
      _completeSurveyInitialization(xx, Ex) {
        var Hx, Kx;
        if (this._disposed) return;
        this._surveyManager = xx(Ex), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const rx = null === (Hx = null !== (Kx = this._client) && void 0 !== Kx ? Kx : this._initialClientState) || void 0 === Hx ? void 0 : Hx.kv.get(BE);
        rx && this._registerEventOrActionBasedSurveys(rx), Pp.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(xx, Ex) {
        this._surveyInitializationFailed = !0, Pp.error(xx, Ex), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: xx
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: xx
        })
      }
      onSurveysLoaded(xx) {
        return this._surveyCallbacks.push(xx), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((Ex => Ex !== xx))
        }
      }
      getSurveys(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Hx;
        const Kx = null !== (Hx = this._client) && void 0 !== Hx ? Hx : this._initialClientState;
        if (!Kx || this._disposed) return;
        if (this._config.disableSurveys) return Pp.info(Qh), xx([]);
        const rx = Kx.kv.get(BE);
        if (rx && !Ex) return xx(rx, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Ex => {
          let {
            surveys: Hx,
            context: Kx
          } = Ex;
          this._disposed || xx(Hx, Kx)
        })).catch((xx => Pp.error("Error in survey callback", xx)));
        const vx = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Kx.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((xx => {
          try {
            return this._handleSurveyResponse(Kx, xx)
          } catch (xx) {
            return Pp.error("Error processing surveys response", xx), this._handleSurveyResponse(Kx, {
              statusCode: 0,
              error: xx
            })
          }
        }), (xx => this._handleSurveyResponse(Kx, {
          statusCode: 0,
          error: xx
        })));
        this._getSurveysInFlightPromise = vx;
        const Bx = () => {
          this._getSurveysInFlightPromise === vx && (this._getSurveysInFlightPromise = null)
        };
        vx.then((Ex => {
          Bx(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Ex.context), xx(Ex.surveys, Ex.context))
        }), Bx).catch((xx => Pp.error("Error in survey callback", xx)))
      }
      _sendSurveysRequest(xx, Ex) {
        const Hx = this._client;
        return Hx ? Hx.sendRequest(xx, Ex) : new Promise((xx => xx({
          statusCode: 0,
          error: new Error(bh)
        })))
      }
      _handleSurveyResponse(xx, Ex) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: bh
          }
        };
        const Hx = Ex.statusCode;
        if (200 !== Hx || !Ex.json) {
          const xx = `Surveys API could not be loaded, status: ${Hx}`;
          return 0 !== Hx ? Pp.error(xx) : Ex.error || Pp.warn(xx), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: xx
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Kx = Ex.json.surveys || [];
        return xx.kv.set({
          [BE]: Kx,
          [oE]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Kx), {
          surveys: Kx,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(xx) {
        var Ex;
        const Hx = xx.filter((xx => function(xx) {
          return !(!xx.start_date || xx.end_date)
        }(xx) && (Hp(xx) || function(xx) {
          var Ex;
          return !!(null === (Ex = xx.conditions) || void 0 === Ex || null === (Ex = Ex.actions) || void 0 === Ex || null === (Ex = Ex.values) || void 0 === Ex ? void 0 : Ex.length)
        }(xx))));
        null === (Ex = this._surveyEventReceiver) || void 0 === Ex || Ex.replace(Hx)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var xx, Ex;
        const Hx = null === (xx = null !== (Ex = this._client) && void 0 !== Ex ? Ex : this._initialClientState) || void 0 === xx ? void 0 : xx.kv.get(oE);
        return wH(Hx) && Date.now() - Hx > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return wH(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(xx, Ex) {
        var Hx;
        const Kx = {
          id: xx,
          current_iteration: null !== (Hx = null == Ex ? void 0 : Ex.iteration) && void 0 !== Hx ? Hx : null
        };
        Zp(Kx);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (xx) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(xx) {
        for (const Ex of this._surveyCallbacks) try {
          if (!xx.isLoaded) return Ex([], xx);
          this.getSurveys(Ex)
        } catch (xx) {
          Pp.error("Error in survey callback", xx)
        }
      }
      getActiveMatchingSurveys(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!nH(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(xx, Ex);
        Pp.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(xx) {
        var Ex, Hx;
        if (this._disposed) return () => {};
        const Kx = {
          callback: xx,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Kx), this._startActiveMatchingSurveyConditions();
        const rx = null === (Ex = null !== (Hx = this._client) && void 0 !== Hx ? Hx : this._initialClientState) || void 0 === Ex ? void 0 : Ex.kv.get(BE);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !rx && !nH(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Kx, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Kx), () => {
          var xx;
          Kx.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((xx => xx !== Kx)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (xx = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === xx || xx.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var xx, Ex, Hx;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (xx = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== xx || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Ex = (Hx = this._configSource).onMatchingConditionsChanged) || void 0 === Ex ? void 0 : Ex.call(Hx, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(xx, Ex) {
        if (this._disposed || !xx.active) return;
        const Hx = ++xx.revision,
          Kx = Kx => {
            if (!this._disposed && xx.active && Hx === xx.revision) try {
              const Hx = null != Ex ? Ex : {
                  isLoaded: !0
                },
                rx = JSON.stringify([Kx, Hx]);
              if (rx === xx.lastResult) return;
              xx.lastResult = rx, xx.callback(Kx, Hx)
            } catch (xx) {
              Pp.error("Error in active matching surveys callback", xx)
            }
          };
        try {
          Ex && !Ex.isLoaded ? Kx([]) : this.getActiveMatchingSurveys(Kx)
        } catch (xx) {
          Pp.error("Error in active matching surveys callback", xx)
        }
      }
      _getSurveyById(xx) {
        let Ex = null;
        return this.getSurveys((Hx => {
          var Kx;
          Ex = null !== (Kx = Hx.find((Ex => Ex.id === xx))) && void 0 !== Kx ? Kx : null
        })), Ex
      }
      _checkSurveyEligibility(xx) {
        if (nH(this._surveyManager)) return {
          eligible: !1,
          reason: bh
        };
        const Ex = "string" == typeof xx ? this._getSurveyById(xx) : xx;
        return Ex ? this._surveyManager.checkSurveyEligibility(Ex) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(xx) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (nH(this._surveyManager)) return {
          eligible: !1,
          reason: bh
        };
        const Ex = "string" == typeof xx ? this._getSurveyById(xx) : xx;
        return Ex ? this._surveyManager.checkSurveyRenderability(Ex) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(xx) {
        if (nH(this._surveyManager)) return Pp.warn("init was not called"), {
          visible: !1,
          disabledReason: bh
        };
        const Ex = this._checkSurveyRenderability(xx);
        return {
          visible: Ex.eligible,
          disabledReason: Ex.reason
        }
      }
      canRenderSurveyAsync(xx, Ex) {
        return nH(this._surveyManager) ? (Pp.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: bh
        })) : new Promise((Hx => {
          this.getSurveys((Ex => {
            var Kx;
            const rx = null !== (Kx = Ex.find((Ex => Ex.id === xx))) && void 0 !== Kx ? Kx : null;
            if (rx) {
              const xx = this._checkSurveyRenderability(rx);
              Hx({
                visible: xx.eligible,
                disabledReason: xx.reason
              })
            } else Hx({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Ex)
        }))
      }
      renderSurvey(xx, Ex, Hx) {
        var Kx;
        if (!this._configSource.isCapturing()) return;
        if (nH(this._surveyManager)) return void Pp.warn("init was not called");
        const rx = "string" == typeof xx ? this._getSurveyById(xx) : xx;
        if (!(null == rx ? void 0 : rx.id)) return void Pp.warn("Survey not found");
        if (!jp.includes(rx.type)) return void Pp.warn(`Surveys of type ${rx.type} cannot be rendered in the app`);
        const vx = null == sE ? void 0 : sE.querySelector(Ex);
        if (vx) {
          if (null === (Kx = rx.appearance) || void 0 === Kx ? void 0 : Kx.surveyPopupDelaySeconds) {
            Pp.info(`Rendering survey ${rx.id} with delay of ${rx.appearance.surveyPopupDelaySeconds} seconds`);
            const xx = setTimeout((() => {
              var Ex, Kx;
              this._renderTimeouts.delete(xx), !this._disposed && this._configSource.isCapturing() && (Pp.info(`Rendering survey ${rx.id} with delay of ${null===(Ex=rx.appearance)||void 0===Ex?void 0:Ex.surveyPopupDelaySeconds} seconds`), null === (Kx = this._surveyManager) || void 0 === Kx || Kx.renderSurvey(rx, vx, Hx), Pp.info(`Survey ${rx.id} rendered`))
            }), 1e3 * rx.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(xx)
          }
          this._surveyManager.renderSurvey(rx, vx, Hx)
        } else Pp.warn("Survey element not found")
      }
      displaySurvey(xx, Ex) {
        var Hx;
        if (!this._configSource.isCapturing()) return;
        if (nH(this._surveyManager)) return void Pp.warn("init was not called");
        const Kx = this._getSurveyById(xx);
        if (!Kx) return void Pp.warn("Survey not found");
        let rx = Kx;
        if ((null === (Hx = Kx.appearance) || void 0 === Hx ? void 0 : Hx.surveyPopupDelaySeconds) && Ex.ignoreDelay && (rx = dr(dr({}, Kx), {}, {
            appearance: dr(dr({}, Kx.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Ex.displayType !== Xc && Ex.initialResponses && Pp.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Ex.ignoreConditions) {
          const xx = this._checkSurveyEligibility(Kx);
          if (!xx.eligible) return void Pp.warn("Survey is not eligible to be displayed: ", xx.reason)
        }
        Ex.displayType !== qc ? this._surveyManager.handlePopoverSurvey(rx, Ex) : this.renderSurvey(rx, Ex.selector, Ex.properties)
      }
      cancelPendingSurvey(xx) {
        nH(this._surveyManager) ? Pp.warn("init was not called") : this._surveyManager.cancelSurvey(xx)
      }
      handlePageUnload() {
        var xx, Ex;
        null === (xx = this._surveyManager) || void 0 === xx || null === (Ex = xx.handlePageUnload) || void 0 === Ex || Ex.call(xx)
      }
    };

    function wh(xx, Ex, Hx) {
      if (nH(xx)) return !1;
      switch (Hx) {
        case "exact":
          return xx === Ex;
        case "contains": {
          const Hx = Ex.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Hx, "i").test(xx)
        }
        case "regex":
          try {
            return new RegExp(Ex).test(xx)
          } catch (xx) {
            return !1
          }
        default:
          return !1
      }
    }
    var Dh = class {
        constructor(xx) {
          this._instance = xx, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new iT, this._checkStep = (xx, Ex) => this._checkStepEvent(xx, Ex) && this._checkStepUrl(xx, Ex) && this._checkStepElement(xx, Ex) && this._checkStepProperties(xx, Ex), this._checkStepEvent = (xx, Ex) => !(null == Ex ? void 0 : Ex.event) || (null == xx ? void 0 : xx.event) === (null == Ex ? void 0 : Ex.event)
        }
        init() {
          var xx, Ex;
          tH(null === (xx = this._instance) || void 0 === xx ? void 0 : xx._addCaptureHook) || (this._captureHookUnsubscribe = null === (Ex = this._instance) || void 0 === Ex ? void 0 : Ex._addCaptureHook(((xx, Ex) => {
            this.on(xx, Ex)
          })))
        }
        dispose() {
          var xx, Ex;
          null === (xx = this._captureHookUnsubscribe) || void 0 === xx || xx.call(this), this._captureHookUnsubscribe = void 0, null === (Ex = this._instance) || void 0 === Ex || null === (Ex = Ex.autocapture) || void 0 === Ex || Ex.setElementSelectors(new Set, this), this._debugEventEmitter = new iT
        }
        register(xx) {
          var Ex, Hx;
          if (!tH(null === (Ex = this._instance) || void 0 === Ex ? void 0 : Ex._addCaptureHook) && (xx.forEach((xx => {
              var Ex;
              this._actionRegistry.add(xx), null === (Ex = xx.steps) || void 0 === Ex || Ex.forEach((xx => {
                this._actionEvents.add((null == xx ? void 0 : xx.event) || "")
              }))
            })), null === (Hx = this._instance) || void 0 === Hx ? void 0 : Hx.autocapture)) {
            const xx = new Set;
            this._actionRegistry.forEach((Ex => {
              var Hx;
              null === (Hx = Ex.steps) || void 0 === Hx || Hx.forEach((Ex => {
                (null == Ex ? void 0 : Ex.selector) && xx.add(Ex.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(xx, this)
          }
        }
        replace(xx) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(xx)
        }
        on(xx, Ex) {
          null != Ex && 0 != xx.length && (this._actionEvents.has(xx) || this._actionEvents.has(Ex.event)) && this._actionRegistry.forEach((xx => {
            this._checkAction(Ex, xx) && this._debugEventEmitter.emit("actionCaptured", xx.name)
          }))
        }
        _addActionHook(xx) {
          this.onAction("actionCaptured", (Ex => xx(Ex)))
        }
        _checkAction(xx, Ex) {
          if (null == (null == Ex ? void 0 : Ex.steps)) return !1;
          for (const Hx of Ex.steps)
            if (this._checkStep(xx, Hx)) return !0;
          return !1
        }
        onAction(xx, Ex) {
          return this._debugEventEmitter.on(xx, Ex)
        }
        _checkStepUrl(xx, Ex) {
          if (null == Ex ? void 0 : Ex.url) {
            var Hx;
            const Kx = null == xx || null === (Hx = xx.properties) || void 0 === Hx ? void 0 : Hx.$current_url;
            if (!Kx || "string" != typeof Kx) return !1;
            if (!wh(Kx, Ex.url, Ex.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(xx, Ex) {
          return !!this._checkStepHref(xx, Ex) && !!this._checkStepText(xx, Ex) && !!this._checkStepSelector(xx, Ex)
        }
        _checkStepHref(xx, Ex) {
          var Hx;
          if (!(null == Ex ? void 0 : Ex.href)) return !0;
          const Kx = this._getElementsList(xx);
          if (Kx.length > 0) return Kx.some((xx => wh(xx.href, Ex.href, Ex.href_matching || "exact")));
          const rx = (null == xx || null === (Hx = xx.properties) || void 0 === Hx ? void 0 : Hx.$elements_chain) || "";
          return !!rx && wh(function(xx) {
            const Ex = xx.match(/(?::|")href="(.*?)"/);
            return Ex ? Ex[1] : ""
          }(rx), Ex.href, Ex.href_matching || "exact")
        }
        _checkStepText(xx, Ex) {
          var Hx;
          if (!(null == Ex ? void 0 : Ex.text)) return !0;
          const Kx = this._getElementsList(xx);
          if (Kx.length > 0) return Kx.some((xx => wh(xx.text, Ex.text, Ex.text_matching || "exact") || wh(xx.$el_text, Ex.text, Ex.text_matching || "exact")));
          const rx = (null == xx || null === (Hx = xx.properties) || void 0 === Hx ? void 0 : Hx.$elements_chain) || "";
          return !!rx && (vx = function(xx) {
            const Ex = [],
              Hx = /(?::|")text="(.*?)"/g;
            let Kx;
            for (; !nH(Kx = Hx.exec(xx));) Ex.includes(Kx[1]) || Ex.push(Kx[1]);
            return Ex
          }(rx), Bx = Ex.text, ox = Ex.text_matching || "exact", vx.some((xx => wh(xx, Bx, ox))));
          var vx, Bx, ox
        }
        _checkStepSelector(xx, Ex) {
          var Hx, Kx;
          if (!(null == Ex ? void 0 : Ex.selector)) return !0;
          const rx = null == xx || null === (Hx = xx.properties) || void 0 === Hx ? void 0 : Hx.$element_selectors;
          if (null == rx ? void 0 : rx.includes(Ex.selector)) return !0;
          const vx = (null == xx || null === (Kx = xx.properties) || void 0 === Kx ? void 0 : Kx.$elements_chain) || "";
          if (Ex.selector_regex && vx) try {
            return new RegExp(Ex.selector_regex).test(vx)
          } catch (xx) {
            return !1
          }
          return !1
        }
        _getElementsList(xx) {
          var Ex;
          return null == (null == xx || null === (Ex = xx.properties) || void 0 === Ex ? void 0 : Ex.$elements) ? [] : null == xx ? void 0 : xx.properties.$elements
        }
        _checkStepProperties(xx, Ex) {
          return !(null == Ex ? void 0 : Ex.properties) || 0 === Ex.properties.length || Bp(Ex.properties.reduce(((xx, Ex) => {
            const Hx = GH(Ex.value) ? Ex.value.map(String) : null != Ex.value ? [String(Ex.value)] : [];
            return xx[Ex.key] = {
              values: Hx,
              operator: Ex.operator || "exact"
            }, xx
          }), {}), null == xx ? void 0 : xx.properties)
        }
      },
      Fh = class {
        constructor(xx, Ex) {
          var Hx, Kx;
          this._pendingActivatedItems = [], this._instance = xx, this._onActivationChanged = Ex, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Hx = this._instance) || void 0 === Hx || null === (Kx = Hx.onSessionId) || void 0 === Kx ? void 0 : Kx.call(Hx, (xx => this._onSessionIdChanged(xx)))
        }
        _shouldPersistArmedActivation(xx) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(xx) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(xx, Ex) {
          return !!xx && Bp(xx.propertyFilters, null == Ex ? void 0 : Ex.properties)
        }
        _buildEventToItemMap(xx, Ex) {
          const Hx = new Map;
          return xx.forEach((xx => {
            var Kx;
            null === (Kx = xx.conditions) || void 0 === Kx || null === (Kx = Kx[Ex]) || void 0 === Kx || null === (Kx = Kx.values) || void 0 === Kx || Kx.forEach((Ex => {
              if (null == Ex ? void 0 : Ex.name) {
                const Kx = Hx.get(Ex.name) || [];
                Kx.push(xx.id), Hx.set(Ex.name, Kx)
              }
            }))
          })), Hx
        }
        _getMatchingItems(xx, Ex, Hx) {
          const Kx = (Hx === uc ? this._eventToItems : this._cancelEventToItems).get(xx);
          let rx = [];
          return this._getItems((xx => {
            rx = xx.filter((xx => null == Kx ? void 0 : Kx.includes(xx.id)))
          })), rx.filter((Kx => {
            var rx;
            const vx = null === (rx = Kx.conditions) || void 0 === rx || null === (rx = rx[Hx]) || void 0 === rx || null === (rx = rx.values) || void 0 === rx ? void 0 : rx.find((Ex => Ex.name === xx));
            return this._doesEventMatchFilter(vx, Ex)
          }))
        }
        register(xx) {
          this._register(xx, !1)
        }
        replace(xx) {
          this._register(xx, !0)
        }
        _register(xx, Ex) {
          var Hx;
          tH(null === (Hx = this._instance) || void 0 === Hx ? void 0 : Hx._addCaptureHook) || (this._setupEventBasedItems(xx, Ex), this._setupActionBasedItems(xx, Ex))
        }
        _setupActionBasedItems(xx, Ex) {
          const Hx = xx.filter((xx => {
            var Ex;
            return null === (Ex = xx.conditions) || void 0 === Ex || null === (Ex = Ex.actions) || void 0 === Ex || null === (Ex = Ex.values) || void 0 === Ex ? void 0 : Ex.length
          }));
          var Kx;
          if (Ex && this._actionToItems.clear(), 0 === Hx.length) return void(Ex && (null === (Kx = this._actionMatcher) || void 0 === Kx || Kx.replace([])));
          this._actionMatcher || (this._actionMatcher = new Dh(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((xx => this.onAction(xx))));
          const rx = [];
          Hx.forEach((xx => {
            var Ex;
            null === (Ex = xx.conditions) || void 0 === Ex || null === (Ex = Ex.actions) || void 0 === Ex || Ex.values.forEach((Ex => {
              if (rx.push(Ex), Ex.name) {
                var Hx;
                const Kx = null !== (Hx = this._actionToItems.get(Ex.name)) && void 0 !== Hx ? Hx : [];
                Kx.includes(xx.id) || Kx.push(xx.id), this._actionToItems.set(Ex.name, Kx)
              }
            }))
          })), Ex ? this._actionMatcher.replace(rx) : this._actionMatcher.register(rx)
        }
        _mergeItemMaps(xx, Ex) {
          Ex.forEach(((Ex, Hx) => {
            var Kx;
            const rx = null !== (Kx = xx.get(Hx)) && void 0 !== Kx ? Kx : [];
            Ex.forEach((xx => {
              rx.includes(xx) || rx.push(xx)
            })), xx.set(Hx, rx)
          }))
        }
        _setupEventBasedItems(xx, Ex) {
          var Hx, Kx;
          const rx = xx.filter((xx => {
              var Ex, Hx;
              return (null === (Ex = xx.conditions) || void 0 === Ex ? void 0 : Ex.events) && (null === (Hx = xx.conditions) || void 0 === Hx || null === (Hx = Hx.events) || void 0 === Hx || null === (Hx = Hx.values) || void 0 === Hx ? void 0 : Hx.length) > 0
            })),
            vx = xx.filter((xx => {
              var Ex, Hx;
              return (null === (Ex = xx.conditions) || void 0 === Ex ? void 0 : Ex.cancelEvents) && (null === (Hx = xx.conditions) || void 0 === Hx || null === (Hx = Hx.cancelEvents) || void 0 === Hx || null === (Hx = Hx.values) || void 0 === Hx ? void 0 : Hx.length) > 0
            })),
            Bx = this._buildEventToItemMap(xx, uc),
            ox = this._buildEventToItemMap(xx, ac);
          Ex ? (this._eventToItems = Bx, this._cancelEventToItems = ox) : (this._mergeItemMaps(this._eventToItems, Bx), this._mergeItemMaps(this._cancelEventToItems, ox)), (0 !== rx.length || 0 !== vx.length || xx.some((xx => {
            var Ex;
            return null === (Ex = xx.conditions) || void 0 === Ex || null === (Ex = Ex.actions) || void 0 === Ex || null === (Ex = Ex.values) || void 0 === Ex ? void 0 : Ex.length
          }))) && (null !== (Hx = this._captureHookUnsubscribe) && void 0 !== Hx || (this._captureHookUnsubscribe = null === (Kx = this._instance) || void 0 === Kx ? void 0 : Kx._addCaptureHook(((xx, Ex) => {
            this.onEvent(xx, Ex)
          }))))
        }
        onEvent(xx, Ex) {
          var Hx, Kx;
          const rx = this._getLogger(),
            vx = (null == Ex || null === (Hx = Ex.properties) || void 0 === Hx ? void 0 : Hx.$survey_id) || (null == Ex || null === (Kx = Ex.properties) || void 0 === Kx ? void 0 : Kx.$product_tour_id);
          if (vx && this.getActivatedIds().includes(vx)) {
            const Hx = this._activationOutcome(xx, vx, Ex);
            if ("consume" === Hx) return rx.info("event consumed activated item, removing it", {
              event: xx,
              itemId: vx
            }), void this._deactivateItems([vx]);
            if ("persist" === Hx) return rx.info("shown item promoted to persisted activation", {
              event: xx,
              itemId: vx
            }), this._persistActivation(vx), void this._clearActivationTimestamps([vx])
          }
          if (this._cancelEventToItems.has(xx)) {
            const Hx = this._getMatchingItems(xx, Ex, ac);
            Hx.length > 0 && (rx.info("cancel event matched, cancelling items", {
              event: xx,
              itemsToCancel: Hx.map((xx => xx.id))
            }), this._deactivateItems(Hx.map((xx => xx.id))), Hx.forEach((xx => this._cancelPendingItem(xx.id))))
          }
          if (!this._eventToItems.has(xx)) return;
          rx.info("event name matched", {
            event: xx,
            eventPayload: Ex,
            items: this._eventToItems.get(xx)
          });
          const Bx = this._getMatchingItems(xx, Ex, uc);
          this._activateItems(Bx.map((xx => xx.id)))
        }
        onAction(xx) {
          this._actionToItems.has(xx) && this._activateItems(this._actionToItems.get(xx) || [])
        }
        _activateItems(xx) {
          var Ex, Hx;
          if (0 === xx.length) return;
          const Kx = !!(null === (Ex = this._instance) || void 0 === Ex || null === (Hx = Ex.get_session_id) || void 0 === Hx ? void 0 : Hx.call(Ex)),
            rx = [];
          for (const vx of xx) Kx && this._shouldPersistArmedActivation(vx) ? this._persistActivation(vx) && this._recordActivationTimestamp(vx) : rx.push(vx);
          rx.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...rx])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(xx) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Ex => Ex !== xx));
          const Ex = this._getPersistedActivatedIds();
          return !Ex.includes(xx) && (this._setActivatedItems([...Ex, xx]), this._stampActivationSession(), !0)
        }
        _deactivateItems(xx) {
          const Ex = new Set(xx);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((xx => !Ex.has(xx)));
          const Hx = this._getRawPersistedActivatedIds(),
            Kx = Hx.filter((xx => !Ex.has(xx)));
          Kx.length !== Hx.length && (this._setActivatedItems(Kx), 0 === Kx.length && this._clearActivationSession()), this._clearActivationTimestamps(xx), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var xx;
            null === (xx = this._onActivationChanged) || void 0 === xx || xx.call(this)
          } catch (xx) {
            this._getLogger().error("Error while handling activated items change", xx)
          }
        }
        _getRawActivationTimestamps() {
          var xx;
          const Ex = this._getActivationTimestampsKey();
          if (!Ex) return {};
          const Hx = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.props[Ex];
          return Hx && "object" == typeof Hx ? Hx : {}
        }
        _recordActivationTimestamp(xx) {
          if (!this._getActivationTimestampsKey()) return;
          const Ex = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(dr(dr({}, Ex), {}, {
            [xx]: Date.now()
          }))
        }
        _clearActivationTimestamps(xx) {
          if (!this._getActivationTimestampsKey()) return;
          const Ex = this._getRawActivationTimestamps(),
            Hx = {};
          let Kx = !1;
          for (const [rx, vx] of Object.entries(Ex)) xx.includes(rx) ? Kx = !0 : Hx[rx] = vx;
          Kx && (RH(Hx) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Hx))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(xx) {
          if (!this._getPersistedActivatedIds().includes(xx)) return;
          const Ex = this._getRawActivationTimestamps()[xx];
          return wH(Ex) ? Ex : void 0
        }
        _getRawPersistedActivatedIds() {
          var xx;
          const Ex = this._getActivatedKey();
          return (null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.props[Ex]) || []
        }
        _getPersistedActivatedIds() {
          var xx, Ex, Hx;
          const Kx = this._getRawPersistedActivatedIds();
          if (0 === Kx.length) return [];
          const rx = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.props[this._getActivatedSessionKey()],
            vx = null === (Ex = this._instance) || void 0 === Ex || null === (Hx = Ex.get_session_id) || void 0 === Hx ? void 0 : Hx.call(Ex);
          return vx && rx === vx ? Kx : []
        }
        _stampActivationSession() {
          var xx, Ex;
          const Hx = null === (xx = this._instance) || void 0 === xx || null === (Ex = xx.get_session_id) || void 0 === Ex ? void 0 : Ex.call(xx);
          Hx && this._setActivatedSession(Hx)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(xx) {
          var Ex;
          const Hx = null === (Ex = this._instance) || void 0 === Ex || null === (Ex = Ex.persistence) || void 0 === Ex ? void 0 : Ex.props[this._getActivatedSessionKey()];
          if (Hx && Hx !== xx) {
            const xx = this._getRawPersistedActivatedIds(),
              Ex = this._getRawActivationTimestamps();
            xx.length > 0 && (this._setActivatedItems([]), xx.filter((xx => wH(Ex[xx]))).forEach((xx => this._cancelPendingItem(xx)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), xx.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((xx => !this._isItemPermanentlyIneligible(xx)))
        }
        dispose() {
          var xx, Ex, Hx;
          null === (xx = this._sessionIdUnsubscribe) || void 0 === xx || xx.call(this), this._sessionIdUnsubscribe = void 0, null === (Ex = this._captureHookUnsubscribe) || void 0 === Ex || Ex.call(this), this._captureHookUnsubscribe = void 0, null === (Hx = this._actionMatcher) || void 0 === Hx || Hx.dispose(), this._actionMatcher = void 0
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
      Xh = class extends Fh {
        constructor(xx, Ex) {
          super(xx, Ex)
        }
        _getActivatedKey() {
          return fE
        }
        _getActivatedSessionKey() {
          return cE
        }
        _getActivationTimestampsKey() {
          return TE
        }
        _writeActivationTimestamps(xx) {
          var Ex;
          null === (Ex = this._instance) || void 0 === Ex || null === (Ex = Ex.persistence) || void 0 === Ex || Ex.register({
            $surveys_activated_timestamps: xx
          })
        }
        _clearActivationTimestampsStore() {
          var xx;
          null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx || xx.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(xx) {
          var Ex;
          let Hx;
          this._getItems((Ex => {
            Hx = Ex.find((Ex => Ex.id === xx))
          }));
          const Kx = null == Hx || null === (Ex = Hx.appearance) || void 0 === Ex ? void 0 : Ex.surveyPopupDelaySeconds;
          return wH(Kx) && Kx > 0
        }
        _getShownEventName() {
          return bc
        }
        _getItems(xx) {
          var Ex;
          null === (Ex = this._instance) || void 0 === Ex || Ex.getSurveys(xx)
        }
        _cancelPendingItem(xx) {
          var Ex;
          null === (Ex = this._instance) || void 0 === Ex || Ex.cancelPendingSurvey(xx)
        }
        _getLogger() {
          return Pp
        }
        _setActivatedItems(xx) {
          var Ex;
          null === (Ex = this._instance) || void 0 === Ex || null === (Ex = Ex.persistence) || void 0 === Ex || Ex.register({
            $surveys_activated: xx
          })
        }
        _setActivatedSession(xx) {
          var Ex;
          null === (Ex = this._instance) || void 0 === Ex || null === (Ex = Ex.persistence) || void 0 === Ex || Ex.register({
            $surveys_activated_session: xx
          })
        }
        _clearActivatedSession() {
          var xx;
          null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx || xx.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(xx, Ex, Hx) {
          var Kx;
          if (xx === nc && !1 === (null == Hx || null === (Kx = Hx.properties) || void 0 === Kx ? void 0 : Kx.$survey_completed)) return "ignore";
          let rx;
          return this._getItems((xx => {
            rx = xx.find((xx => xx.id === Ex))
          })), !rx || function(xx) {
            var Ex;
            return Hp(xx) && !!(null === (Ex = xx.conditions) || void 0 === Ex || null === (Ex = Ex.events) || void 0 === Ex ? void 0 : Ex.repeatedActivation) || "always" === xx.schedule
          }(rx) ? xx === bc ? "consume" : "ignore" : xx === bc ? "persist" : xx === Qc || xx === nc ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      qh = class {
        constructor(xx) {
          this._instance = xx
        }
        initialize() {}
        get(xx) {
          if ("string" == typeof xx) return this._instance.get_property(xx);
          const Ex = {};
          for (const Hx of xx) {
            const xx = this._instance.get_property(Hx);
            tH(xx) || (Ex[Hx] = xx)
          }
          return Ex
        }
        set(xx, Ex) {
          this._instance.register("string" == typeof xx ? {
            [xx]: Ex
          } : xx)
        }
        remove(xx) {
          "string" != typeof xx ? xx.forEach((xx => this._instance.unregister(xx))) : this._instance.unregister(xx)
        }
      },
      gh = class {
        constructor(xx) {
          this._instance = xx
        }
        get() {
          const xx = this._instance.config;
          return {
            disableSurveys: xx.disable_surveys,
            cookielessMode: !!xx.cookieless_mode,
            advancedEnableSurveys: xx.advanced_enable_surveys,
            requestTimeoutMs: xx.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const xx = null == oH ? void 0 : oH.__PosthogExtensions__;
          if (!xx) return;
          const {
            generateSurveys: Ex,
            loadExternalDependency: Hx
          } = xx;
          return {
            generateSurveys: Ex ? xx => Ex(this._instance, xx) : void 0,
            loadExternalDependency: Hx ? xx => Hx(this._instance, "surveys", xx) : void 0
          }
        }
        createEventReceiver(xx) {
          return new Xh(this._instance, xx)
        }
        onMatchingConditionsChanged(xx) {
          const Ex = this._instance._addCaptureHook((Ex => {
              "$pageview" !== Ex && Ex !== bc && Ex !== Qc && Ex !== nc || xx()
            })),
            Hx = () => xx();
          WB(zE, "PHSurveyShown", Hx);
          let Kx = !1;
          const rx = this._instance.onFeatureFlags((() => {
            Kx && xx()
          }));
          return Kx = !0, () => {
            Kx = !1, Ex(), rx(), null == zE || zE.removeEventListener("PHSurveyShown", Hx)
          }
        }
      };
    const Vh = (null == zE ? void 0 : zE.location) ? ef(zE.location.hash, "__posthog") || ef(location.hash, "state") : null,
      Ih = "_postHogToolbarParams",
      lh = lB("[Toolbar]"),
      yh = lB("[FeatureFlags]"),
      Uh = lB("[FeatureFlags]", {
        debugEnabled: !0
      }),
      kh = "\" failed. Feature flags didn't load in time.",
      Mh = [502, 504],
      Jh = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      eh = "connection_error",
      mh = xx => {
        const Ex = {};
        for (let Hx = 0; xx.length > Hx; Hx++) Ex[xx[Hx]] = !0;
        return Ex
      },
      Lh = xx => {
        const Ex = {};
        for (const [Hx, Kx] of MB(xx || {})) Kx && (Ex[Hx] = Kx);
        return Ex
      };
    var Oh = class {
      constructor(xx) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = yh, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const xx = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, xx && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var xx, Ex;
          const Hx = this._refreshIntervalMs,
            Kx = null !== (xx = this._dueRefreshIntervalMs) && void 0 !== xx ? xx : Hx;
          tH(Hx) || tH(Kx) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Ex = this._lastRefreshAt) && void 0 !== Ex ? Ex : 0) < Kx || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Hx : Math.min(2 * Kx, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var xx;
          "visible" === (null === (xx = this._document) || void 0 === xx ? void 0 : xx.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = xx
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(xx) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (xx) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = xx, this._logger = xx.logger.createLogger("[FeatureFlags]"), Ah(xx.kv.initialize(), (() => {
          this._initializingClient === xx && (this._initializingClient = void 0, this._client = xx, this._finishSetup(xx))
        }))
      }
      _finishSetup(xx) {
        var Ex;
        if (this._client === xx) return this._window && WB(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = xx.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Ex = this._crossTabPersistence) || void 0 === Ex ? void 0 : Ex.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var xx;
        const Ex = this._config.refreshIntervalMs,
          Hx = !this._config.remoteRequestsDisabled && this._document && !tH(Ex) && Ex > 0 ? Ex : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Hx), Hx !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), tH(Hx) || (this._refreshIntervalMs = Hx, this._dueRefreshIntervalMs = Hx, this._scheduleNextRefresh(), (null === (xx = this._document) || void 0 === xx ? void 0 : xx.addEventListener) && (WB(this._document, ax, this._onVisibilityChange), yB(Jh, (xx => {
          WB(this._document, xx, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        tH(this._refreshIntervalMs) || (tH(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var xx, Ex;
        tH(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (xx = this._document) || void 0 === xx || null === (Ex = xx.removeEventListener) || void 0 === Ex || Ex.call(xx, "visibilitychange", this._onVisibilityChange), yB(Jh, (xx => {
          var Ex, Hx;
          null === (Ex = this._document) || void 0 === Ex || null === (Hx = Ex.removeEventListener) || void 0 === Hx || Hx.call(Ex, xx, this._onUserInteraction, {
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
        var xx, Ex, Hx;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "SK"), this._settleReloads(this._activeReloads, "SK"), this._client && (this._clearDebouncer(), null === (xx = this._dynamicProperties) || void 0 === xx || xx.dispose(), this._dynamicProperties = void 0, null === (Ex = this._crossTabPersistenceUnsubscribe) || void 0 === Ex || Ex.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Hx = this._window) || void 0 === Hx || Hx.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(xx) {
        var Ex;
        return this._bootstrapState && xx in this._bootstrapState ? this._bootstrapState[xx] : null === (Ex = this._client) || void 0 === Ex ? void 0 : Ex.kv.get(xx)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var xx;
        return !tH(null === (xx = this._client) || void 0 === xx ? void 0 : xx.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(xx) {
        this._persist((() => {
          var Ex;
          return null === (Ex = this._client) || void 0 === Ex ? void 0 : Ex.kv.set(xx)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(xx, Ex, Hx) {
        if (!this._crossTabPersistence || !xx.$enabled_feature_flags) return;
        const Kx = this._prop("$enabled_feature_flags") || {},
          rx = xx.$enabled_feature_flags || {},
          vx = Ex.flags || Ex.featureFlags,
          Bx = Ex.flags ? Object.entries(Ex.flags).filter((xx => {
            let [, Ex] = xx;
            return !(null == Ex ? void 0 : Ex.failed)
          })).map((xx => {
            let [Ex] = xx;
            return Ex
          })) : [],
          cx = !!Ex.errorsWhileComputingFlags && !!Ex.flags,
          Zx = cx ? Bx : Hx && !GH(vx) ? Object.keys(vx || {}) : Array.from(new Set([...Object.keys(Kx), ...Object.keys(rx)])),
          jx = this._prop("$feature_flag_payloads") || {},
          Yx = xx.$feature_flag_payloads || {},
          Sx = cx || Hx ? Zx : Array.from(new Set([...Object.keys(jx), ...Object.keys(Yx)])),
          Gx = !cx && !Hx,
          ux = !!Gx || Zx,
          ax = !!Gx || Sx,
          Rx = {
            [ox]: ux,
            [Px]: ux,
            [dx]: ax
          };
        xx.$feature_flag_details && (Rx[fx] = ux);
        for (const ox of [px, Tx, hx]) tH(xx[ox]) || (Rx[ox] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Rx)
      }
      _remove(xx) {
        this._persist((() => {
          var Ex;
          return null === (Ex = this._client) || void 0 === Ex ? void 0 : Ex.kv.remove(xx)
        }))
      }
      _persist(xx) {
        try {
          xx()
        } catch (xx) {
          this._logger.error("Failed to update feature flag persistence", xx)
        }
      }
      _rebuildEventProperties() {
        const xx = {};
        for (const Kx of [ox, dx, px, Gx]) {
          const Ex = this._prop(Kx);
          tH(Ex) || (xx[Kx] = Ex)
        }
        this._baseEventProperties = xx;
        const Ex = dr({}, xx),
          Hx = this._prop(Px);
        if (Hx)
          for (const [Kx, rx] of Object.entries(Hx)) Ex[`$feature/${Kx}`] = rx;
        this._eventPropertiesWithFlagValues = Ex
      }
      _isCacheStale() {
        const xx = this._config.cacheTtlMs;
        if (!xx || 0 >= xx) return !1;
        const Ex = this._prop(Tx);
        return "number" != typeof Ex || Date.now() - Ex > xx
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const xx = this._config.evaluationContexts;
        return (null == xx ? void 0 : xx.length) ? xx.filter((xx => {
          const Ex = xx && "string" == typeof xx && xx.trim().length > 0;
          return Ex || this._logger.error("Invalid evaluation context found:", xx, "Expected non-empty string"), Ex
        })) : []
      }
      _getValidFlagKeys() {
        const xx = this._config.flagKeys;
        if (!tH(xx)) return xx.filter((xx => {
          const Ex = xx && "string" == typeof xx && xx.trim().length > 0;
          return Ex || this._logger.error("Invalid flag key found:", xx, "Expected non-empty string"), Ex
        }))
      }
      initialize() {
        var xx, Ex;
        const Hx = this._config,
          Kx = null !== (xx = null === (Ex = Hx.bootstrap) || void 0 === Ex ? void 0 : Ex.featureFlags) && void 0 !== xx ? xx : {};
        if (Object.keys(Kx).length) {
          var rx, vx;
          const xx = null !== (rx = null === (vx = Hx.bootstrap) || void 0 === vx ? void 0 : vx.featureFlagPayloads) && void 0 !== rx ? rx : {},
            Ex = Object.keys(Kx).filter((xx => !tH(Kx[xx]))).reduce(((xx, Ex) => (xx[Ex] = Kx[Ex], xx)), {}),
            Bx = Object.keys(xx).filter((xx => Ex[xx])).reduce(((Ex, Hx) => (Ex[Hx] = xx[Hx], Ex)), {});
          return this._receivedFeatureFlags({
            featureFlags: Ex,
            featureFlagPayloads: Bx
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(xx, Ex, Hx) {
        var Kx, rx;
        const vx = (null == Hx ? void 0 : Hx.merge) && null !== (Kx = this._prop("$enabled_feature_flags")) && void 0 !== Kx ? Kx : {},
          Bx = (null == Hx ? void 0 : Hx.merge) && null !== (rx = this._prop("$feature_flag_payloads")) && void 0 !== rx ? rx : {},
          ox = dr(dr({}, vx), xx),
          fx = dr(dr({}, Bx), Ex),
          cx = {};
        for (const [Tx, px] of Object.entries(ox)) cx[Tx] = {
          key: Tx,
          enabled: Pv(px),
          variant: Zv(px),
          reason: void 0,
          metadata: tH(null == fx ? void 0 : fx[Tx]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: fx[Tx]
          }
        };
        this._receivedFeatureFlags({
          flags: cx
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const xx = this._prop(fx),
          Ex = this._prop(Gx),
          Hx = this._prop(ux);
        if (!Hx && !Ex) return xx || {};
        const Kx = kB({}, xx || {}),
          rx = [...new Set([...Object.keys(Hx || {}), ...Object.keys(Ex || {})])];
        for (const ox of rx) {
          var vx, Bx;
          const xx = Kx[ox],
            rx = null == Ex ? void 0 : Ex[ox],
            fx = tH(rx) ? null !== (vx = null == xx ? void 0 : xx.enabled) && void 0 !== vx && vx : !!rx,
            cx = tH(rx) ? null == xx ? void 0 : xx.variant : "string" == typeof rx ? rx : void 0,
            Tx = null == Hx ? void 0 : Hx[ox],
            px = dr(dr({}, xx), {}, {
              enabled: fx,
              variant: fx ? null != cx ? cx : null == xx ? void 0 : xx.variant : void 0
            });
          fx !== (null == xx ? void 0 : xx.enabled) && (px.original_enabled = null == xx ? void 0 : xx.enabled), cx !== (null == xx ? void 0 : xx.variant) && (px.original_variant = null == xx ? void 0 : xx.variant), Tx && (px.metadata = dr(dr({}, null == xx ? void 0 : xx.metadata), {}, {
            payload: Tx,
            original_payload: null == xx || null === (Bx = xx.metadata) || void 0 === Bx ? void 0 : Bx.payload
          })), Kx[ox] = px
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: xx,
          overriddenPayloads: Hx,
          finalDetails: Kx
        }), this._override_warning = !0), Kx
      }
      getAllFeatureFlags() {
        const xx = this.getFlagVariants(),
          Ex = this.getFlagPayloads();
        return Object.keys(xx).map((Hx => {
          const Kx = xx[Hx];
          return {
            key: Hx,
            enabled: Pv(Kx),
            variant: Zv(Kx),
            payload: hv(Ex[Hx])
          }
        }))
      }
      getFlagVariants() {
        const xx = this._prop(Px),
          Ex = this._prop(Gx);
        if (!Ex) return xx || {};
        const Hx = kB({}, xx || {}),
          Kx = Object.keys(Ex);
        for (let rx = 0; Kx.length > rx; rx++) Hx[Kx[rx]] = Ex[Kx[rx]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: xx,
          overriddenFlags: Ex,
          finalFlags: Hx
        }), this._override_warning = !0), Hx
      }
      getFlagPayloads() {
        const xx = this._prop(dx),
          Ex = this._prop(ux);
        if (!Ex) return xx || {};
        const Hx = kB({}, xx || {}),
          Kx = Object.keys(Ex);
        for (let rx = 0; Kx.length > rx; rx++) Hx[Kx[rx]] = Ex[Kx[rx]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: xx,
          overriddenPayloads: Ex,
          finalPayloads: Hx
        }), this._override_warning = !0), Hx
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((xx => {
          try {
            xx()
          } catch (xx) {
            this._logger.error("Error while running feature flags reloading callback", xx)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((xx => {
          this._pendingReloads.add(xx), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(xx, Ex) {
        xx.forEach((xx => xx({
          status: Ex
        }))), xx.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(xx) {
        return this._reloadingHandlers.push(xx), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Ex => Ex !== xx))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(xx) {
        this.$anon_distinct_id = xx
      }
      setReloadingPaused(xx) {
        this._reloadingDisabled = xx
      }
      resetFlagCallReported() {
        this._remove(Yx)
      }
      _callFlagsEndpoint(xx) {
        var Ex;
        this._clearDebouncer();
        const Hx = this._client;
        if (!Hx || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Kx = {
          token: Hx.projectToken,
          distinct_id: Hx.distinctId,
          groups: Hx.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: dr(dr(dr({}, Hx.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Hx.library.name,
            $lib_version: Hx.library.version
          }),
          group_properties: this._prop(Zx),
          timezone: Vf()
        };
        tH(Hx.deviceId) || (Kx.$device_id = Hx.deviceId), ((null == xx ? void 0 : xx.disableFlags) || this._config.featureFlagsDisabled) && (Kx.disable_flags = !0);
        const rx = this._getValidEvaluationEnvironments();
        rx.length && (Kx.evaluation_contexts = rx);
        const vx = this._getValidFlagKeys();
        tH(vx) || (Kx.flag_keys = vx);
        const Bx = this._config.onlyEvaluateSurveyFeatureFlags,
          ox = "/flags/?v=2" + (Bx ? "&only_evaluate_survey_feature_flags=true" : ""),
          fx = this._requestGeneration,
          Tx = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Tx, this._requestInFlight = !0;
        const px = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          hx = xx => {
            var Ex, Hx;
            const rx = null !== (Ex = xx.json) && void 0 !== Ex ? Ex : {},
              vx = 200 !== xx.statusCode;
            if (this._requestInFlight = !1, fx !== this._requestGeneration) return void px();
            if (this._trackStatusZeroReachability(xx.statusCode), vx || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Kx.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Tx, "skipped");
            this._flagsLoadedFromRemote = !vx;
            const ox = [];
            xx.error ? ox.push(xx.error instanceof Error && "AbortError" === xx.error.name ? "timeout" : xx.error instanceof Error ? eh : "unknown_error") : 200 !== xx.statusCode && ox.push(`api_error_${xx.statusCode}`), rx.errorsWhileComputingFlags && ox.push("errors_while_computing_flags");
            const hx = !!(null === (Hx = rx.quotaLimited) || void 0 === Hx ? void 0 : Hx.includes("feature_flags"));
            hx && ox.push("quota_limited"), this._set({
              [cx]: ox
            }), hx ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Kx.disable_flags || this._receivedFeatureFlags(rx, vx, {
              partialResponse: Bx
            }), this._settleReloads(Tx, Kx.disable_flags ? "skipped" : ox.length || !rx.flags && !rx.featureFlags ? "error" : "loaded"), px()
          },
          Px = xx => {
            this._requestInFlight = !1, fx === this._requestGeneration ? (this._set({
              [cx]: [eh]
            }), this._logger.error("Feature flag request failed", xx), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Tx, "error"), px()) : px()
          };
        let jx = null !== (Ex = this._config.requestMaxRetries) && void 0 !== Ex ? Ex : 1;
        const Yx = () => jx > 0 && fx === this._requestGeneration,
          Sx = () => {
            if (fx !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Tx, "skipped"), void px();
            try {
              Hx.sendRequest(ox, {
                target: "flags",
                method: "POST",
                body: Kx,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((xx => {
                if ((xx => Mh.includes(xx.statusCode) || (xx => 0 === xx.statusCode && xx.error instanceof Error && "AbortError" === xx.error.name)(xx))(xx) && Yx()) return jx--, void setTimeout(Sx, 500);
                hx(xx)
              })).catch(Px)
            } catch (xx) {
              Px(xx)
            }
          };
        Sx()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return lf(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(xx) {
        this._consecutiveStatusZeroFailures = yf(xx, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Hx;
        if (Ex.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + xx + kh);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Kx = this.getFeatureFlagResult(xx, Ex);
        return null !== (Hx = null == Kx ? void 0 : Kx.variant) && void 0 !== Hx ? Hx : null == Kx ? void 0 : Kx.enabled
      }
      getFeatureFlagDetails(xx) {
        return this.getFlagsWithDetails()[xx]
      }
      getFeatureFlagPayload(xx) {
        const Ex = this.getFeatureFlagResult(xx, {
          send_event: !1
        });
        return null == Ex ? void 0 : Ex.payload
      }
      getFeatureFlagResult(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Ex.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + xx + kh);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Hx = this.getFlagVariants(),
          Kx = xx in Hx,
          rx = Hx[xx],
          vx = this.getFlagPayloads()[xx],
          Bx = String(rx),
          ox = this._prop("$feature_flag_request_id") || void 0,
          fx = this._prop("$feature_flag_evaluated_at") || void 0;
        let cx, Tx = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var px;
          const xx = null === (px = this._client) || void 0 === px || null === (px = px.session) || void 0 === px ? void 0 : px.sessionId,
            Ex = this._prop(Sx);
          xx && xx !== Ex && (Tx = {}, cx = xx)
        }
        if (!Ex.send_event && "send_event" in Ex) cx && this._set({
          [Yx]: Tx,
          [Sx]: cx
        });
        else if (xx in Tx && Tx[xx].includes(Bx)) cx && this._set({
          [Yx]: Tx,
          [Sx]: cx
        });
        else {
          var hx, Px, Zx, jx, dx, Gx, ux, ax, Rx, tx, Ax, bx, Qx;
          GH(Tx[xx]) ? Tx[xx].push(Bx) : Tx[xx] = [Bx], this._set(dr({
            [Yx]: Tx
          }, cx ? {
            [Sx]: cx
          } : {}));
          const Ex = this.getFeatureFlagDetails(xx),
            Hx = [...null !== (hx = this._prop("$feature_flag_errors")) && void 0 !== hx ? hx : []];
          tH(rx) && Hx.push("flag_missing");
          const Kx = {
            $feature_flag: xx,
            $feature_flag_response: rx,
            $feature_flag_payload: null != vx ? vx : null,
            $feature_flag_request_id: ox,
            $feature_flag_evaluated_at: fx,
            $feature_flag_bootstrapped_response: null !== (Px = null === (Zx = this._config.bootstrap) || void 0 === Zx || null === (Zx = Zx.featureFlags) || void 0 === Zx ? void 0 : Zx[xx]) && void 0 !== Px ? Px : null,
            $feature_flag_bootstrapped_payload: null !== (jx = null === (dx = this._config.bootstrap) || void 0 === dx || null === (dx = dx.featureFlagPayloads) || void 0 === dx ? void 0 : dx[xx]) && void 0 !== jx ? jx : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          tH(null == Ex || null === (Gx = Ex.metadata) || void 0 === Gx ? void 0 : Gx.has_experiment) || (Kx.$feature_flag_has_experiment = Ex.metadata.has_experiment), tH(null == Ex || null === (ux = Ex.metadata) || void 0 === ux ? void 0 : ux.version) || (Kx.$feature_flag_version = Ex.metadata.version);
          const px = null !== (ax = null == Ex || null === (Rx = Ex.reason) || void 0 === Rx ? void 0 : Rx.description) && void 0 !== ax ? ax : null == Ex || null === (tx = Ex.reason) || void 0 === tx ? void 0 : tx.code;
          px && (Kx.$feature_flag_reason = px), (null == Ex || null === (Ax = Ex.metadata) || void 0 === Ax ? void 0 : Ax.id) && (Kx.$feature_flag_id = Ex.metadata.id), tH(null == Ex ? void 0 : Ex.original_variant) && tH(null == Ex ? void 0 : Ex.original_enabled) || (Kx.$feature_flag_original_response = tH(Ex.original_variant) ? Ex.original_enabled : Ex.original_variant), (null == Ex || null === (bx = Ex.metadata) || void 0 === bx ? void 0 : bx.original_payload) && (Kx.$feature_flag_original_payload = null == Ex || null === (Qx = Ex.metadata) || void 0 === Qx ? void 0 : Qx.original_payload), Hx.length && (Kx.$feature_flag_error = Hx.join(",")), this._captureFeatureFlagCalled(Kx)
        }
        return Kx ? {
          key: xx,
          enabled: !!rx,
          variant: "string" == typeof rx ? rx : void 0,
          payload: hv(vx)
        } : void 0
      }
      _captureFeatureFlagCalled(xx) {
        try {
          var Ex;
          null === (Ex = this._client) || void 0 === Ex || Ex.capture("$feature_flag_called", xx)
        } catch (xx) {
          this._logger.error("Failed to capture feature flag call", xx)
        }
      }
      getRemoteConfigPayload(xx, Ex) {
        this._getRemoteConfigPayload(xx, Ex)
      }
      _getRemoteConfigPayload(xx, Ex) {
        var Hx = this;
        return eH((function*() {
          const Kx = Hx._client;
          if (!Kx) return;
          const rx = {
              distinct_id: Kx.distinctId,
              token: Kx.projectToken,
              person_properties: {
                $lib: Kx.library.name,
                $lib_version: Kx.library.version
              }
            },
            vx = Hx._getValidEvaluationEnvironments();
          vx.length && (rx.evaluation_contexts = vx);
          const Bx = Hx._getValidFlagKeys();
          let ox;
          tH(Bx) || (rx.flag_keys = Bx);
          try {
            var fx;
            const Ex = null === (fx = (yield Kx.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: rx,
              compression: Hx._config.compression,
              sentAt: "body",
              timeoutMs: Hx._config.requestTimeoutMs
            })).json) || void 0 === fx ? void 0 : fx.featureFlagPayloads;
            ox = (null == Ex ? void 0 : Ex[xx]) || void 0
          } catch (xx) {
            return void Hx._logger.error("Remote config feature flag request failed", xx)
          }
          try {
            Ex(ox)
          } catch (xx) {
            Hx._logger.error("Remote config feature flag callback failed", xx)
          }
        }))()
      }
      isFeatureEnabled(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Ex.fresh && !this._flagsLoadedFromRemote) return Ex.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + xx + kh), Ex.defaultValue;
        const Hx = this.getFeatureFlag(xx, Ex);
        return tH(Hx) ? Ex.defaultValue : !!Hx
      }
      addFeatureFlagsHandler(xx) {
        this.featureFlagEventHandlers.push(xx)
      }
      removeFeatureFlagsHandler(xx) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Ex => Ex !== xx))
      }
      receivedFeatureFlags(xx, Ex, Hx) {
        this._receivedFeatureFlags(xx, Ex, Hx)
      }
      _receivedFeatureFlags(xx, Ex, Hx) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Kx = function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            rx = arguments.length > 4 ? arguments[4] : void 0,
            vx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : yh;
          const Bx = ((xx, Ex) => {
              const Hx = xx.flags;
              if (Hx) {
                const Ex = Object.fromEntries(Object.keys(Hx).map((xx => {
                    var Ex;
                    return [xx, null !== (Ex = Hx[xx].variant) && void 0 !== Ex ? Ex : Hx[xx].enabled]
                  }))),
                  Kx = Object.fromEntries(Object.keys(Hx).filter((xx => Hx[xx].enabled)).filter((xx => {
                    var Ex;
                    return !tH(null === (Ex = Hx[xx].metadata) || void 0 === Ex ? void 0 : Ex.payload)
                  })).map((xx => {
                    var Ex;
                    return [xx, null === (Ex = Hx[xx].metadata) || void 0 === Ex ? void 0 : Ex.payload]
                  })));
                return dr(dr({}, xx), {}, {
                  featureFlags: Ex,
                  featureFlagPayloads: Kx
                })
              }
              return xx.featureFlags && Ex.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), xx
            })(xx, vx),
            cx = Bx.flags,
            Zx = Bx.featureFlags,
            jx = Bx.featureFlagPayloads;
          if (!Zx) return;
          const Yx = xx.requestId,
            Sx = xx.evaluatedAt;
          if (GH(Zx)) {
            vx.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const xx = {};
            if (Zx)
              for (let Ex = 0; Zx.length > Ex; Ex++) xx[Zx[Ex]] = !0;
            return {
              [ox]: Zx,
              [Px]: xx,
              [hx]: !1
            }
          }
          let Gx = Zx,
            ux = jx,
            ax = cx;
          if (null == rx ? void 0 : rx.partialResponse) {
            const xx = Object.keys(Gx),
              rx = ux || {};
            Gx = dr(dr({}, Ex), Gx), ux = dr(dr({}, Hx), rx), xx.forEach((xx => {
              xx in rx || null == ux || delete ux[xx]
            })), ax = dr(dr({}, Kx), ax)
          } else if (xx.errorsWhileComputingFlags)
            if (cx) {
              const xx = new Set(Object.keys(cx).filter((xx => {
                var Ex;
                return !(null === (Ex = cx[xx]) || void 0 === Ex ? void 0 : Ex.failed)
              })));
              Gx = dr(dr({}, Ex), Object.fromEntries(Object.entries(Gx).filter((Ex => {
                let [Hx] = Ex;
                return xx.has(Hx)
              }))));
              const rx = Object.fromEntries(Object.entries(ux || {}).filter((Ex => {
                let [Hx] = Ex;
                return xx.has(Hx)
              })));
              ux = dr(dr({}, Hx), rx), xx.forEach((xx => {
                xx in rx || null == ux || delete ux[xx]
              })), ax = dr(dr({}, Kx), Object.fromEntries(Object.entries(ax || {}).filter((Ex => {
                let [Hx] = Ex;
                return xx.has(Hx)
              }))))
            } else Gx = dr(dr({}, Ex), Gx), ux = dr(dr({}, Hx), ux), ax = dr(dr({}, Kx), ax);
          return dr(dr({
            [ox]: Object.keys(Lh(Gx)),
            [Px]: Gx || {},
            [dx]: ux || {},
            [fx]: ax || {},
            [hx]: !0 === xx.minimalFlagCalledEvents
          }, Yx ? {
            [px]: Yx
          } : {}), Sx ? {
            [Tx]: Sx
          } : {})
        }(xx, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Hx, this._logger);
        if (Kx)
          if (!1 === (null == Hx ? void 0 : Hx.persist)) {
            const xx = !tH(this._client.kv.get(Px));
            this._bootstrapState = Kx, xx || this._set(Kx)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Kx, xx, !!(null == Hx ? void 0 : Hx.partialResponse)), this._set(Kx);
        else Ex && this._fallBackToPersistedFlags();
        Ex || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Ex)
      }
      override(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: xx,
          suppressWarning: Ex
        })
      }
      overrideFeatureFlags(xx) {
        this._overrideFeatureFlags(xx)
      }
      _overrideFeatureFlags(xx) {
        if (this._client) {
          if (!1 === xx) return this._remove([Gx, ux]), this._fireFeatureFlagsCallbacks(), void Uh.info("All overrides cleared");
          if (GH(xx)) return this._set({
            [Gx]: mh(xx)
          }), this._fireFeatureFlagsCallbacks(), void Uh.info("Flag overrides set", {
            flags: xx
          });
          if (xx && "object" == typeof xx && ("flags" in xx || "payloads" in xx)) {
            var Ex;
            const Hx = xx;
            this._override_warning = Boolean(null !== (Ex = Hx.suppressWarning) && void 0 !== Ex && Ex);
            const Kx = {},
              rx = Hx.flags,
              vx = Hx.payloads;
            return rx && (Kx[Gx] = GH(rx) ? mh(rx) : rx), vx && (Kx[ux] = vx), Object.keys(Kx).length && this._set(Kx), !1 === rx && !1 === vx ? this._remove([Gx, ux]) : !1 === rx ? this._remove(Gx) : !1 === vx && this._remove(ux), this._fireFeatureFlagsCallbacks(), !1 === rx ? Uh.info("Flag overrides cleared") : rx && Uh.info("Flag overrides set", {
              flags: rx
            }), void(!1 === vx ? Uh.info("Payload overrides cleared") : vx && Uh.info("Payload overrides set", {
              payloads: vx
            }))
          }
          if (xx && "object" == typeof xx) return this._set({
            [Gx]: xx
          }), this._fireFeatureFlagsCallbacks(), void Uh.info("Flag overrides set", {
            flags: xx
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: xx
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(xx) {
        if (this.addFeatureFlagsHandler(xx), this._hasLoadedFlags) {
          const {
            flags: Ex,
            flagVariants: Hx
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            xx(Ex, Hx)
          } catch (xx) {
            this._logger.error("Error while running feature flags callback", xx)
          }
        }
        return () => this.removeFeatureFlagsHandler(xx)
      }
      updateEarlyAccessFeatureEnrollment(xx, Ex, Hx) {
        var Kx;
        const rx = (this._prop("$early_access_features") || []).find((Ex => Ex.flagKey === xx)),
          vx = {
            [`$feature_enrollment/${xx}`]: Ex
          },
          Bx = {
            $feature_flag: xx,
            $feature_enrollment: Ex,
            $set: vx
          };
        rx && (Bx.$early_access_feature_name = rx.name), Hx && (Bx.$feature_enrollment_stage = Hx);
        const fx = dr(dr({}, this.getFlagVariants()), {}, {
          [xx]: Ex
        });
        null === (Kx = this._crossTabPersistence) || void 0 === Kx || Kx.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [xx],
          $enabled_feature_flags: [xx],
          $stored_person_properties: Object.keys(vx)
        }), this._set({
          [ox]: Object.keys(Lh(fx)),
          [Px]: fx,
          [jx]: dr(dr({}, this._prop("$stored_person_properties") || {}), vx)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var cx;
          null === (cx = this._client) || void 0 === cx || cx.capture("$feature_enrollment_update", Bx)
        } catch (xx) {
          this._logger.error("Failed to capture early access feature enrollment", xx)
        }
      }
      getEarlyAccessFeatures(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Hx = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = this._prop(Bx);
        !Kx || Ex ? this._getEarlyAccessFeatures(xx, Hx) : xx(Kx)
      }
      _getEarlyAccessFeatures(xx, Ex) {
        var Hx = this;
        return eH((function*() {
          const Kx = Hx._client;
          if (!Kx) return;
          const rx = Ex ? `&${Ex.map((xx=>`stage=${xx}`)).join("&")}` : "";
          let vx;
          try {
            const xx = yield Kx.sendRequest(`/api/early_access_features/?token=${Kx.projectToken}${rx}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!xx.json) return;
            vx = xx.json.earlyAccessFeatures, Hx._set({
              [Bx]: vx
            })
          } catch (xx) {
            return void Hx._logger.error("Early access feature request failed", xx)
          }
          try {
            xx(vx)
          } catch (xx) {
            Hx._logger.error("Early access feature callback failed", xx)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const xx = this.getFlags(),
          Ex = this.getFlagVariants();
        return {
          flags: xx.filter((xx => Ex[xx])),
          flagVariants: Object.keys(Ex).filter((xx => Ex[xx])).reduce(((xx, Hx) => (xx[Hx] = Ex[Hx], xx)), {})
        }
      }
      _fireFeatureFlagsCallbacks(xx) {
        this._rebuildEventProperties();
        const {
          flags: Ex,
          flagVariants: Hx
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Kx => {
          try {
            Kx(Ex, Hx, {
              errorsLoading: xx
            })
          } catch (xx) {
            this._logger.error("Error while running feature flags callback", xx)
          }
        }))
      }
      setPersonPropertiesForFlags(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(xx, Ex)
      }
      _setPersonPropertiesForFlags(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Hx = this._prop("$stored_person_properties") || {},
          Kx = (null == xx ? void 0 : xx.$set) || ((null == xx ? void 0 : xx.$set_once) ? {} : xx),
          rx = null == xx ? void 0 : xx.$set_once,
          vx = {};
        if (rx)
          for (const Bx in rx)({}).hasOwnProperty.call(rx, Bx) && (Bx in Hx || (vx[Bx] = rx[Bx]));
        this._set({
          [jx]: dr(dr(dr({}, Hx), vx), Kx)
        }), Ex && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Hx = dr({}, this._prop("$stored_person_properties") || {});
        xx.forEach((xx => {
          delete Hx[xx]
        })), this._set({
          [jx]: Hx
        }), Ex && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(jx), xx && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(xx) {
        let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Hx = this._prop("$stored_group_properties") || {},
          Kx = dr({}, Hx);
        for (const rx of Object.keys(xx)) Kx[rx] = dr(dr({}, Hx[rx]), xx[rx]);
        this._set({
          [Zx]: Kx
        }), Ex && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(xx) {
        if (xx) {
          const Ex = this._prop("$stored_group_properties") || {};
          this._set({
            [Zx]: dr(dr({}, Ex), {}, {
              [xx]: {}
            })
          })
        } else this._remove(Zx)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "SK"), this._settleReloads(this._activeReloads, "SK"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Wh = lB("[FeatureFlags]");
    var ih = class {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(xx, Ex)
      }
      update(xx, Ex) {
        this._snapshot = ((xx, Ex) => {
          var Hx, Kx, rx, vx, Bx, ox, fx, cx;
          return {
            bootstrap: {
              featureFlags: null !== (Hx = null === (Kx = xx.bootstrap) || void 0 === Kx ? void 0 : Kx.featureFlags) && void 0 !== Hx ? Hx : void 0,
              featureFlagPayloads: null !== (rx = null === (vx = xx.bootstrap) || void 0 === vx ? void 0 : vx.featureFlagPayloads) && void 0 !== rx ? rx : void 0
            },
            remoteRequestsDisabled: Ex,
            featureFlagsDisabled: !!xx.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!xx.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!xx.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: xx.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Bx = xx.remote_config_refresh_interval_ms) && void 0 !== Bx ? Bx : 3e5,
            idleRefreshBackoff: tH(xx.remote_config_refresh_interval_ms),
            requestTimeoutMs: xx.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (ox = xx.feature_flag_request_max_retries) && void 0 !== ox ? ox : 1),
            compression: xx.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (fx = null !== (cx = xx.evaluation_contexts) && void 0 !== cx ? cx : xx.evaluation_environments) && void 0 !== fx ? fx : [],
            flagKeys: GH(xx.flag_keys) ? xx.flag_keys : void 0
          }
        })(xx, Ex), !xx.evaluation_environments || xx.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Wh.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), tH(xx.flag_keys) || GH(xx.flag_keys) || Wh.error("Invalid flag_keys found:", xx.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const zh = xx => IH(xx) && ("RangeError" === xx.name && 0 === xx.message.indexOf("Maximum call stack size exceeded") || "InternalError" === xx.name && "too much recursion" === xx.message),
      Nh = lB("[Error tracking]"),
      Ch = "webkit-masked-url:",
      sh = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      xP = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Ch],
      EP = ["__firefox__", "__gCrWeb"],
      HP = "Refusing to render web experiment since the viewer is a likely bot",
      KP = {
        icontains: (xx, Ex) => Ex.toLowerCase().indexOf(xx.toLowerCase()) > -1,
        not_icontains: (xx, Ex) => -1 === Ex.toLowerCase().indexOf(xx.toLowerCase()),
        regex: (xx, Ex) => Kp(Ex, xx),
        not_regex: (xx, Ex) => !Kp(Ex, xx),
        exact: (xx, Ex) => Ex === xx,
        is_not: (xx, Ex) => Ex !== xx
      },
      rP = lB("[Conversations]"),
      vP = "Conversations not available yet.";

    function BP(xx, Ex) {
      var Hx, Kx, rx, vx, Bx, ox, fx;
      const cx = null !== (Hx = null == xx ? void 0 : xx.flushIntervalMs) && void 0 !== Hx ? Hx : 3e3,
        Tx = null !== (Kx = null == xx ? void 0 : xx.maxBufferSize) && void 0 !== Kx ? Kx : 100,
        px = (null == Ex ? void 0 : Ex.consoleCapture) ? void 0 : null !== (rx = null == xx ? void 0 : xx.maxLogsPerInterval) && void 0 !== rx ? rx : 1e3,
        hx = tH(px) ? Math.max(Tx, 2048) : Math.max(Tx, px),
        Px = dr(dr({}, function() {
          let xx = "",
            Ex = "";
          try {
            var Hx;
            const Kx = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              rx = null == Kx || null === (Hx = Kx.navigator) || void 0 === Hx ? void 0 : Hx.userAgent;
            rx && ([xx, Ex] = zK(rx))
          } catch (xx) {}
          return function(xx, Ex) {
            const Hx = function(xx) {
              if (xx) return {}.hasOwnProperty.call(GB, xx) ? GB[xx] : xx
            }(xx);
            return dr(dr({}, Hx ? {
              "os.name": Hx
            } : {}), Ex ? {
              "os.version": Ex
            } : {})
          }(xx, Ex)
        }()), null == xx ? void 0 : xx.resourceAttributes);
      return {
        serviceName: null !== (vx = null !== (Bx = null == Px ? void 0 : Px["service.name"]) && void 0 !== Bx ? Bx : null == xx ? void 0 : xx.serviceName) && void 0 !== vx ? vx : null == Ex ? void 0 : Ex.serviceNameDefault,
        serviceVersion: null !== (ox = null == Px ? void 0 : Px["service.version"]) && void 0 !== ox ? ox : null == xx ? void 0 : xx.serviceVersion,
        environment: null !== (fx = null == Px ? void 0 : Px["deployment.environment"]) && void 0 !== fx ? fx : null == xx ? void 0 : xx.environment,
        resourceAttributes: Px,
        beforeSend: null == xx ? void 0 : xx.beforeSend,
        flushIntervalMs: cx,
        maxBufferSize: Tx,
        maxQueueSize: hx,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: cx,
        maxLogsPerInterval: px,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const oP = ["debug", "log", "warn", "error", "info"],
      fP = xx => {
        for (; null == xx ? void 0 : xx.__rrweb_original__;) xx = xx.__rrweb_original__;
        return xx
      },
      cP = "console",
      TP = "__posthogHandledLogsRequestError",
      pP = (xx, Ex) => {
        const Hx = xx instanceof Error ? xx : new Error(Ex);
        return Hx[TP] = !0, Hx
      },
      hP = xx => !!xx && "object" == typeof xx && !0 === xx[TP];
    var PP = class {
      get _coreLogger() {
        var xx = this;
        return dr(dr({}, this._logger), {}, {
          error: function() {
            for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
            Hx.some(hP) || xx._logger.error(...Hx)
          }
        })
      }
      constructor(xx, Ex) {
        var Hx;
        this._configSource = xx, this._getSdkContext = Ex, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = lB("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var xx, Ex;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (xx = this._core) || void 0 === xx || xx.onReconnect(), null === (Ex = this._consoleCore) || void 0 === Ex || Ex.onReconnect())
        }, this._isLogsEnabled = !!(null === (Hx = xx.get()) || void 0 === Hx ? void 0 : Hx.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Kx) {
            this._window = void 0
          }
          this._window && (WB(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(xx, Ex, Hx, Kx) {
        this._listenForReconnect();
        const rx = BP(this._configSource.get(), Hx);
        return [new DB(this._createHost(xx, Ex), rx, this._coreLogger, (() => this._getSdkContext()), (xx => xx()), void 0, Kx), rx]
      }
      _getCore() {
        const xx = this._configSource.get();
        var Ex;
        return this._core && this._resolvedFrom === xx || (null === (Ex = this._core) || void 0 === Ex || Ex.reset(), this._resolvedFrom = xx, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (xx => {
          this._queue = xx
        }))), this._core
      }
      _getConsoleCore() {
        const xx = this._configSource.get();
        var Ex;
        return this._consoleCore && this._consoleResolvedFrom === xx || (null === (Ex = this._consoleCore) || void 0 === Ex || Ex.reset(), this._consoleResolvedFrom = xx, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (xx => {
          this._consoleQueue = xx
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, cP)), this._consoleCore
      }
      setup(xx) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = xx, this._logger = xx.logger.createLogger("[logs]"), Ah(xx.kv.initialize(), (() => {
          this._disposed || this._finishSetup(xx)
        }))
      }
      _finishSetup(xx) {
        var Ex;
        this._listenForReconnect(), (null === (Ex = this._configSource.get()) || void 0 === Ex ? void 0 : Ex.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && xx.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Hx = !1;
        const Kx = xx.onRemoteConfig((xx => {
          var Ex;
          Hx = xx.ok && !0 === (null === (Ex = xx.config.logs) || void 0 === Ex ? void 0 : Ex.captureConsoleLogs), this.onRemoteConfig(xx)
        }));
        this._disposed ? Kx.dispose() : (this._remoteConfigSubscription = Kx, Hx || this.loadIfEnabled())
      }
      dispose() {
        var xx, Ex, Hx, Kx, rx, vx, Bx;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (xx = this._remoteConfigSubscription) || void 0 === xx || xx.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Ex = this._window) || void 0 === Ex || Ex.removeEventListener("online", this._onReconnect), null === (Hx = this._consoleLogsDispose) || void 0 === Hx || Hx.call(this), this._consoleLogsDispose = void 0, null === (Kx = this._core) || void 0 === Kx || Kx.clearQueue(), null === (rx = this._consoleCore) || void 0 === rx || rx.clearQueue(), null === (vx = this._core) || void 0 === vx || vx.reset(), null === (Bx = this._consoleCore) || void 0 === Bx || Bx.reset())
      }
      onRemoteConfig(xx) {
        var Ex, Hx;
        if (this._disposed) return;
        const Kx = xx.ok ? null === (Ex = xx.config.logs) || void 0 === Ex ? void 0 : Ex.captureConsoleLogs : void 0;
        nH(Kx) ? this._stopRecorderStartedByPersistedHint() : (null === (Hx = this._client) || void 0 === Hx || Hx.kv.set(this._configSource.captureHintKey, !!Kx), Kx ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var xx, Ex, Hx, Kx;
        this._stopConsoleRecorder(), null === (xx = this._core) || void 0 === xx || xx.clearQueue(), this._queue = [], null === (Ex = this._core) || void 0 === Ex || Ex.reset(), null === (Hx = this._consoleCore) || void 0 === Hx || Hx.clearQueue(), this._consoleQueue = [], null === (Kx = this._consoleCore) || void 0 === Kx || Kx.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(xx) {
        !this._disposed && this._client && this._getCore().captureLog(xx)
      }
      captureConsoleLog(xx) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(xx)
      }
      captureBufferedConsoleLog(xx, Ex, Hx) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(xx, {
          context: Ex,
          occurredAtMs: Hx
        })
      }
      _onOptOut() {
        var xx;
        this._stopConsoleRecorder(), null === (xx = this._consoleCore) || void 0 === xx || xx.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var xx, Ex = this;
        if (this._isRecordingConsole || !(null === (xx = this._window) || void 0 === xx ? void 0 : xx.console)) return;
        const Hx = BP(this._configSource.get()).maxBufferSize;
        let Kx = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Kx = !1
        }));
        for (const rx of oP) {
          let vx;
          try {
            vx = fP(this._window.console[rx])
          } catch (xx) {
            continue
          }
          vx && this._consoleRecorderUnpatchers.push(Bh(this._window.console, rx, (xx => {
            const Bx = function() {
              for (var vx = arguments.length, Bx = new Array(vx), ox = 0; ox < vx; ox++) Bx[ox] = arguments[ox];
              try {
                Kx && Ex._recordConsoleEntry(rx, Bx, Hx)
              } catch (rx) {}
              return xx.apply(Ex._window.console, Bx)
            };
            return Bx.__rrweb_original__ = vx, Bx
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(xx, Ex, Hx) {
        var Kx;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Ex.length)
          if (null === (Kx = this._client) || void 0 === Kx ? void 0 : Kx.canCapture) {
            if (Hx > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: xx,
                  args: Ex,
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
          for (const xx of this._consoleRecorderUnpatchers) xx();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const xx = this._consoleBuffer;
        return this._stopConsoleRecorder(), xx
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (xx, Ex) => this.captureLog({
            body: xx,
            level: "trace",
            attributes: Ex
          }),
          debug: (xx, Ex) => this.captureLog({
            body: xx,
            level: "debug",
            attributes: Ex
          }),
          info: (xx, Ex) => this.captureLog({
            body: xx,
            level: "info",
            attributes: Ex
          }),
          warn: (xx, Ex) => this.captureLog({
            body: xx,
            level: "warn",
            attributes: Ex
          }),
          error: (xx, Ex) => this.captureLog({
            body: xx,
            level: "error",
            attributes: Ex
          }),
          fatal: (xx, Ex) => this.captureLog({
            body: xx,
            level: "fatal",
            attributes: Ex
          })
        }), this._capture_logger
      }
      flushLogs(xx) {
        this._client && (xx ? this._flushViaTransport(xx) : (this._core && this._core.flush().catch((xx => this._logFlushError(xx))), this._consoleCore && this._consoleCore.flush().catch((xx => this._logFlushError(xx)))))
      }
      flush() {
        var xx = this;
        return eH((function*() {
          var Ex, Hx;
          const Kx = null === (Ex = xx._core) || void 0 === Ex ? void 0 : Ex.flush().catch((Ex => xx._logFlushError(Ex))),
            rx = null === (Hx = xx._consoleCore) || void 0 === Hx ? void 0 : Hx.flush().catch((Ex => xx._logFlushError(Ex)));
          yield Kx, yield rx
        }))()
      }
      _logFlushError(xx) {
        hP(xx) || this._logger.error("PostHog logs flush failed:", xx)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const xx = this._getConsoleLoader();
        if (xx) {
          this._isLoading = !0;
          try {
            xx(((xx, Ex) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (xx || !Ex) this._logger.error("Could not load logs script", xx), this._stopConsoleRecorder();
                else {
                  const xx = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Ex.initialize(this._client), this._isLoaded = !0, xx.length > 0 && Ex.replay(this._client, xx)
                }
            }))
          } catch (xx) {
            throw this._isLoading = !1, xx
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(xx, Ex) {
        const Hx = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Hx.canCapture
          },
          getPersistedProperty: Ex => Ex === fH.LogsQueue ? xx() : void 0,
          setPersistedProperty(xx, Hx) {
            xx === fH.LogsQueue && Ex(null != Hx ? Hx : [])
          },
          _sendLogsBatch: xx => this._sendLogsBatch(xx),
          getLibraryId: () => Hx.library.name,
          getLibraryVersion: () => Hx.library.version
        }
      }
      _sendLogsBatch(xx) {
        return new Promise((Ex => {
          if (lf(this._consecutiveStatusZeroFailures, 3)) return void Ex({
            kind: "fatal",
            error: pP(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Hx = !1;
          const Kx = xx => {
              Hx || (Hx = !0, clearTimeout(rx), Ex(xx))
            },
            rx = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Kx({
                kind: "retry-later",
                error: pP(void 0, "logs request timed out")
              })
            }), 9e4),
            vx = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: xx,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((xx => {
            var Ex;
            const Hx = xx.statusCode;
            this._trackEndpointReachability(Hx, vx), Hx >= 200 && 300 > Hx ? Kx({
              kind: "ok"
            }) : 413 === Hx ? Kx({
              kind: "too-large"
            }) : 0 !== Hx && 408 !== Hx && 429 !== Hx && 500 > Hx ? Kx({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Hx}`)
            }) : 0 === Hx ? (xx.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Kx({
              kind: "retry-later",
              error: pP(xx.error, "logs request failed before receiving an HTTP response")
            })) : Kx({
              kind: "retry-later",
              error: null !== (Ex = xx.error) && void 0 !== Ex ? Ex : new Error(`logs request failed with status ${Hx}`)
            })
          }), (xx => {
            Kx({
              kind: "retry-later",
              error: xx
            })
          }))
        }))
      }
      _trackEndpointReachability(xx, Ex) {
        (0 !== xx || Ex) && (this._consecutiveStatusZeroFailures = yf(xx, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(xx) {
        this._queue.length > 0 && this._drainQueueViaTransport(xx, this._queue, this._resolvedConfig, this._client.library.name, (xx => {
          this._queue = xx
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(xx, this._consoleQueue, this._consoleResolvedConfig, cP, (xx => {
          this._consoleQueue = xx
        }))
      }
      _drainQueueViaTransport(xx, Ex, Hx, Kx, rx) {
        if (0 === Ex.length) return;
        const vx = Ex.map((xx => xx.record));
        rx([]);
        const Bx = bB(vx, AB(Hx, this._client.library.name, this._client.library.version), Kx, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Bx,
          compression: "best-available",
          transport: xx,
          timeoutMs: 6e4
        }).catch((xx => this._logFlushError(xx)))
      }
    };
    const ZP = lB("[NetworkMetrics]"),
      jP = () => {
        var xx;
        return (null == zE || null === (xx = zE.performance) || void 0 === xx ? void 0 : xx.now) ? zE.performance.now() : Date.now()
      },
      YP = {
        "http:": 80,
        "https:": 443
      },
      SP = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      dP = (xx, Ex) => {
        var Hx;
        const Kx = String(Ex);
        return {
          method: String(xx).toUpperCase(),
          url: (null === (Hx = kf(Kx)) || void 0 === Hx ? void 0 : Hx.href) || Kx
        }
      },
      GP = function(xx, Ex, Hx, Kx, rx, vx) {
        let Bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var ox, fx;
          const cx = rx();
          if (!cx) return;
          const Tx = Hx || void 0,
            px = jP() - Kx,
            hx = kf(Ex.url);
          if (hx && "http:" !== hx.protocol && "https:" !== hx.protocol) return;
          const Px = {
              url: (null == hx ? void 0 : hx.href) || Ex.url,
              method: Ex.method
            },
            Zx = uH(cx.name) ? cx.name(Px) : AH(cx.name) ? cx.name : "http.client.request.duration";
          if (!Zx) return;
          const jx = Bx && !Tx ? void 0 : ((xx, Ex) => xx ? 400 > xx ? void 0 : String(xx) : (null == Ex ? void 0 : Ex.name) || "_OTHER")(Tx, vx),
            Yx = dr(dr(dr(dr(dr({}, (xx => {
              const Ex = SP.has(xx) ? xx : "_OTHER";
              return dr({
                "http.request.method": Ex
              }, "_OTHER" === Ex && xx !== Ex ? {
                "http.request.method_original": xx
              } : {})
            })(Px.method)), hx ? (xx => {
              return {
                "server.address": xx.hostname.startsWith("[") && xx.hostname.endsWith("]") ? xx.hostname.slice(1, -1) : xx.hostname,
                "server.port": Number(xx.port) || YP[xx.protocol],
                "url.scheme": xx.protocol.slice(0, -1),
                "url.template": (Ex = xx.pathname, Ex.split("/").map((xx => (xx => /^\d+$/.test(xx) || xx.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(xx))(xx) ? ":id" : xx)).join("/"))
              };
              var Ex
            })(hx) : {}), Tx ? {
              "http.response.status_code": Tx
            } : {}), jx ? {
              "error.type": jx
            } : {}), null === (ox = cx.attributes) || void 0 === ox ? void 0 : ox.call(cx, Px, {
              status: Tx,
              durationMs: px
            }));
          null === (fx = xx.metrics) || void 0 === fx || fx.histogram(Zx, px, {
            unit: "ms",
            attributes: Yx
          })
        } catch (xx) {
          ZP.error("Failed to record network metric", xx)
        }
      },
      uP = () => {},
      aP = (xx, Ex) => uH(null == zE ? void 0 : zE.fetch) ? Bh(zE, "fetch", (Hx => function() {
        for (var Kx = arguments.length, rx = new Array(Kx), vx = 0; vx < Kx; vx++) rx[vx] = arguments[vx];
        const Bx = jP(),
          ox = Hx.apply(this, rx);
        if (!Ex()) return ox;
        try {
          var fx, cx, Tx;
          const [Hx, Kx] = rx, vx = dP(null !== (fx = null !== (cx = null == Kx ? void 0 : Kx.method) && void 0 !== cx ? cx : null == Hx ? void 0 : Hx.method) && void 0 !== fx ? fx : "GET", null !== (Tx = null == Hx ? void 0 : Hx.url) && void 0 !== Tx ? Tx : Hx);
          return ox.then((Hx => (GP(xx, vx, null == Hx ? void 0 : Hx.status, Bx, Ex, void 0, !0), Hx)), (Hx => {
            throw GP(xx, vx, void 0, Bx, Ex, Hx), Hx
          }))
        } catch (xx) {
          return ZP.error("Failed to observe fetch", xx), ox
        }
      })) : uP,
      RP = (xx, Ex) => {
        var Hx;
        const Kx = null == zE || null === (Hx = zE.XMLHttpRequest) || void 0 === Hx ? void 0 : Hx.prototype;
        if (!Kx) return uP;
        const rx = new WeakMap,
          vx = Bh(Kx, "open", (xx => function() {
            for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
            try {
              (() => aT.has(this))() || rx.set(this, dP(Hx[0], Hx[1]))
            } catch (xx) {
              ZP.error("Failed to observe XHR open", xx)
            }
            return xx.apply(this, Hx)
          })),
          Bx = Bh(Kx, "send", (Hx => function() {
            let Kx;
            try {
              const Hx = rx.get(this);
              if (Hx && Ex()) {
                const rx = jP();
                Kx = () => {
                  this.removeEventListener("loadend", Kx), GP(xx, Hx, this.status, rx, Ex)
                }, WB(this, "loadend", Kx)
              }
            } catch (xx) {
              ZP.error("Failed to observe XHR send", xx)
            }
            try {
              for (var vx = arguments.length, Bx = new Array(vx), ox = 0; ox < vx; ox++) Bx[ox] = arguments[ox];
              return Hx.apply(this, Bx)
            } catch (xx) {
              throw Kx && this.removeEventListener("loadend", Kx), xx
            }
          }));
        return () => {
          vx(), Bx()
        }
      },
      tP = new WeakMap,
      AP = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      bP = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function QP(xx) {
      if (xx) return !0 === xx ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== xx.intent,
        model: !1 !== xx.model
      }
    }

    function nP(xx, Ex) {
      return {}.hasOwnProperty.call(xx, Ex)
    }

    function wP(xx, Ex) {
      const Hx = Object.create(xx);
      return Ex && Object.defineProperty(Hx, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Ex
      }), Hx
    }

    function DP(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!AH(xx)) return;
      const Kx = xx.trim();
      return Kx ? (Hx ? function(xx, Ex) {
        return function(xx) {
          return xx.length >= 10240 && (nv.test(xx) || function(xx) {
            const Ex = Fv.exec(xx);
            if (!Ex) return !1;
            let Hx;
            try {
              Hx = decodeURIComponent(xx.slice(Ex[0].length))
            } catch (xx) {
              return !1
            }
            return Xv.test(Hx.replace(/[\r\n]/g, ""))
          }(xx) || Dv.test(xx) && wv.test(xx))
        }(xx) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(xx, Ex, Hx) {
          const Kx = 4 * Hx.maxStringLength;
          if (xx.length > Kx) {
            const rx = Ex(xx.slice(0, function(xx, Ex) {
              let Hx = Ex;
              for (; Hx > 0 && !Iv.test(xx[Hx - 1]);) Hx--;
              return Hx
            }(xx, Kx)));
            if (rx.length >= 2 * Hx.maxStringLength) return rx + Hx.truncationSuffix
          }
          return Ex(xx)
        }(xx, (xx => function(xx) {
          return oB(xx, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(xx) {
          let Ex = xx.replace(ev, " ");
          return Ex = Ex.replace(mv, Qv), Ex = Ex.replace(Lv, Qv), Ex = Ex.replace(Ov, `$1${Qv}`), Ex = Ex.replace(iv, TB), Ex = Ex.replace(Wv, Qv), Ex = Ex.replace(Nv, `$1${Qv}`), Ex = Ex.replace(Cv, `$1${Qv}`), Ex
        }(fB(xx)))), Ex)
      }(Kx, bP) : Kx).slice(0, Ex) : void 0
    }

    function FP(xx) {
      try {
        return aH(xx) && !0 === xx.isError
      } catch (xx) {
        return !1
      }
    }
    const XP = {
        featureFlags: class extends Oh {
          constructor(xx) {
            const Ex = new ih(xx.config, xx._shouldDisableFlags());
            super(Ex), this.name = Rp, this._instance = xx, this._mutableConfigSource = Ex
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(xx, Ex) {
            this._mutableConfigSource.update(xx, Ex), this._onConfigUpdated()
          }
        }
      },
      qP = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var xx;
            return !!(null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx ? void 0 : xx.isStarted)
          }
          get status() {
            var xx, Ex;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (xx = null === (Ex = this._lazyLoadedSessionRecording) || void 0 === Ex ? void 0 : Ex.status) && void 0 !== xx ? xx : this._recordingStatus
          }
          constructor(xx) {
            if (this._instance = xx, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Ph, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var xx, Ex;
                if (!(null == sE ? void 0 : sE.visibilityState) || "visible" === sE.visibilityState) return !0;
                const Hx = null == zE || null === (xx = zE.performance) || void 0 === xx || null === (Ex = xx.getEntriesByType) || void 0 === Ex ? void 0 : Ex.call(xx, "visibility-state");
                return !(null == Hx ? void 0 : Hx.length) || Hx.some((xx => "visible" === xx.name))
              })(), this._onVisibilityChange = () => {
                var xx, Ex;
                "visible" === (null == sE ? void 0 : sE.visibilityState) && (this._documentWasEverVisible = !0, null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || null === (Ex = xx.setDocumentWasEverVisible) || void 0 === Ex || Ex.call(xx, !0))
              }, !this._instance.sessionManager) throw jh.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == sE ? void 0 : sE.addEventListener) && WB(sE, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: xx = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Ex;
            this._sessionRecordingDisposed = !0, null == sE || null === (Ex = sE.removeEventListener) || void 0 === Ex || Ex.call(sE, "visibilitychange", this._onVisibilityChange), xx ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var xx;
            const Ex = !!(null === (xx = this._instance.get_property("$session_recording_remote_config")) || void 0 === xx ? void 0 : xx.enabled),
              Hx = !this._config.disable_session_recording,
              Kx = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return zE && Ex && Hx && !Kx
          }
          startIfEnabledOrStop(xx) {
            var Ex;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Ex = this._lazyLoadedSessionRecording) || void 0 === Ex ? void 0 : Ex.isStarted)) return;
            const Hx = !tH(Object.assign) && !tH(Array.from);
            this._isRecordingEnabled && Hx ? (this._lazyLoadAndStart(xx), jh.info("starting")) : (this._recordingStatus = Ph, this.stopRecording())
          }
          _lazyLoadAndStart(xx) {
            var Ex, Hx;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Zh), (null == oH || null === (Ex = oH.__PosthogExtensions__) || void 0 === Ex || null === (Ex = Ex.rrweb) || void 0 === Ex ? void 0 : Ex.record) && (null === (Hx = oH.__PosthogExtensions__) || void 0 === Hx ? void 0 : Hx.initSessionRecording)) this._onScriptLoaded(xx);
              else {
                var Kx, rx;
                const Ex = this._instance.sessionManager;
                null === (Kx = oH.__PosthogExtensions__) || void 0 === Kx || null === (rx = Kx.loadExternalDependency) || void 0 === rx || rx.call(Kx, this._instance, this._scriptName, (Hx => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Ex) return Hx ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), jh.error("could not load recorder", Hx)) : void this._onScriptLoaded(xx);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var xx, Ex;
            null === (xx = this._persistFlagsOnSessionListener) || void 0 === xx || xx.call(this), this._persistFlagsOnSessionListener = void 0, null === (Ex = this._lazyLoadedSessionRecording) || void 0 === Ex || Ex.stop()
          }
          _discardRecording() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Ex, Hx;
            null === (Ex = this._persistFlagsOnSessionListener) || void 0 === Ex || Ex.call(this), this._persistFlagsOnSessionListener = void 0, null === (Hx = this._lazyLoadedSessionRecording) || void 0 === Hx || Hx.discard({
              discardProducerEvents: xx
            })
          }
          _resetSampling() {
            var xx, Ex;
            null === (xx = this._persistence) || void 0 === xx || xx.unregister("$session_is_sampled"), null === (Ex = this._persistence) || void 0 === Ex || Ex.unregister("$replay_sample_rate")
          }
          _validateSampleRate(xx, Ex) {
            if (nH(xx)) return null;
            const Hx = wH(xx) ? xx : parseFloat(xx);
            return "number" != typeof(Kx = Hx) || !Number.isFinite(Kx) || 0 > Kx || Kx > 1 ? (jh.warn(`${Ex} must be between 0 and 1. Ignoring invalid value:`, xx), null) : Hx;
            var Kx
          }
          _persistRemoteConfig(xx) {
            if (this._persistence) {
              var Ex, Hx;
              const Kx = this._persistence,
                rx = () => {
                  var Ex;
                  const Hx = !1 === xx.sessionRecording ? void 0 : xx.sessionRecording,
                    rx = this._validateSampleRate(null === (Ex = this._config.session_recording) || void 0 === Ex ? void 0 : Ex.sampleRate, "session_recording.sampleRate"),
                    vx = this._validateSampleRate(null == Hx ? void 0 : Hx.sampleRate, "remote config sampleRate"),
                    Bx = null != rx ? rx : vx;
                  nH(Bx) && this._resetSampling();
                  const ox = null == Hx ? void 0 : Hx.minimumDurationMilliseconds;
                  Kx.register({
                    [mx]: dr(dr({
                      cache_timestamp: Date.now(),
                      enabled: !!Hx
                    }, Hx), {}, {
                      networkPayloadCapture: dr({
                        capturePerformance: xx.capturePerformance
                      }, null == Hx ? void 0 : Hx.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Hx ? void 0 : Hx.recordCanvas,
                        fps: null == Hx ? void 0 : Hx.canvasFps,
                        quality: null == Hx ? void 0 : Hx.canvasQuality
                      },
                      sampleRate: Bx,
                      minimumDurationMilliseconds: tH(ox) ? null : ox,
                      endpoint: null == Hx ? void 0 : Hx.endpoint,
                      triggerMatchType: null == Hx ? void 0 : Hx.triggerMatchType,
                      masking: null == Hx ? void 0 : Hx.masking,
                      urlTriggers: null == Hx ? void 0 : Hx.urlTriggers,
                      version: null == Hx ? void 0 : Hx.version,
                      triggerGroups: null == Hx ? void 0 : Hx.triggerGroups
                    })
                  })
                };
              rx(), null === (Ex = this._persistFlagsOnSessionListener) || void 0 === Ex || Ex.call(this), this._persistFlagsOnSessionListener = null === (Hx = this._instance.sessionManager) || void 0 === Hx ? void 0 : Hx.onSessionId(rx)
            }
          }
          onRemoteConfig(xx) {
            const Ex = xx.ok ? xx.config : void 0;
            return Ex && "sessionRecording" in Ex ? !1 === Ex.sessionRecording ? (this._persistRemoteConfig(Ex), void this._discardRecording()) : (this._persistRemoteConfig(Ex), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [FE]: !0
            }), jh.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Hx;
            (null === (Hx = this._lazyLoadedSessionRecording) || void 0 === Hx ? void 0 : Hx.log) ? this._lazyLoadedSessionRecording.log(xx, Ex): jh.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var xx, Ex;
            const Hx = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.get_property(mx);
            return (null == Hx || null === (Ex = Hx.scriptConfig) || void 0 === Ex ? void 0 : Ex.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const xx = this._instance.get_property(mx);
            if (!xx) return !1;
            let Ex;
            try {
              Ex = "object" == typeof xx ? xx : JSON.parse(xx)
            } catch (xx) {
              return jh.warn("persisted remote config for session recording is invalid and will be ignored", xx), !1
            }
            return !nH(Ex.cache_timestamp) && 36e5 >= Date.now() - Ex.cache_timestamp
          }
          _onScriptLoaded(xx) {
            var Ex, Hx, Kx;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Ex = oH.__PosthogExtensions__) || void 0 === Ex ? void 0 : Ex.initSessionRecording)) return jh.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [DE]: !0
              });
              var rx;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (rx = oH.__PosthogExtensions__) || void 0 === rx ? void 0 : rx.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", jh.info("persisted remote config is stale, requesting fresh config before starting"), void new Mc(this._instance).load()
              }
              this._recordingStatus = Zh, null === (Hx = (Kx = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Hx || Hx.call(Kx, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(xx)
            } else this._recordingStatus = Ph
          }
          onRRwebEmit(xx) {
            var Ex, Hx;
            null === (Ex = this._lazyLoadedSessionRecording) || void 0 === Ex || null === (Hx = Ex.onRRwebEmit) || void 0 === Hx || Hx.call(Ex, xx)
          }
          overrideLinkedFlag() {
            var xx, Ex;
            this._lazyLoadedSessionRecording || null === (Ex = this._persistence) || void 0 === Ex || Ex.register({
              $replay_override_linked_flag: !0
            }), null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || xx.overrideLinkedFlag()
          }
          overrideSampling() {
            var xx, Ex;
            this._lazyLoadedSessionRecording || null === (Ex = this._persistence) || void 0 === Ex || Ex.register({
              $replay_override_sampling: !0
            }), null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || xx.overrideSampling()
          }
          overrideTrigger(xx) {
            var Ex, Hx;
            this._lazyLoadedSessionRecording || null === (Hx = this._persistence) || void 0 === Hx || Hx.register({
              ["url" === xx ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Ex = this._lazyLoadedSessionRecording) || void 0 === Ex || Ex.overrideTrigger(xx)
          }
          get sdkDebugProperties() {
            var xx;
            const Ex = {};
            for (const Kx of Yh) {
              var Hx;
              const xx = null === (Hx = this._instance.sessionPersistence) || void 0 === Hx ? void 0 : Hx.get_property(Kx);
              tH(xx) || (Ex[Kx] = xx)
            }
            return dr(dr({}, Ex), (null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx ? void 0 : xx.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(xx, Ex) {
            var Hx;
            return !!(null === (Hx = this._lazyLoadedSessionRecording) || void 0 === Hx ? void 0 : Hx.tryAddCustomEvent(xx, Ex))
          }
          flushBeforeIdentityReset() {
            var xx, Ex;
            null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || null === (Ex = xx.flushBeforeIdentityReset) || void 0 === Ex || Ex.call(xx)
          }
        }
      },
      gP = {
        autocapture: class extends Eh {
          constructor(xx) {
            super(new Hh(xx)), this.instance = xx
          }
        },
        historyAutocapture: class {
          constructor(xx) {
            this._isFlushingPageview = !1, this._instance = xx, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const xx = this._getCaptureOptions();
            return !!(xx.path || xx.search || this._shouldCaptureHashChanges(xx))
          }
          startIfEnabled() {
            this.isEnabled && (IB.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, IB.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            zE && zE.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(xx) {
            var Ex;
            if (!zE || (null === (Ex = zE.history[xx]) || void 0 === Ex ? void 0 : Ex.__posthog_wrapped__)) return;
            const Hx = this;
            Bh(zE.history, xx, (Ex => function(Kx, rx, vx) {
              var Bx;
              Hx._isUrlChanging(vx) && Hx._flushPendingPageview(), Ex.call(this, Kx, rx, vx), Hx._capturePageview(xx, !Hx._isFlushingPageview && "popstate" !== (null == zE || null === (Bx = zE.event) || void 0 === Bx ? void 0 : Bx.type))
            }))
          }
          _getCurrentLocation() {
            const xx = null == zE ? void 0 : zE.location;
            if (null == xx ? void 0 : xx.pathname) return {
              pathname: xx.pathname,
              search: xx.search,
              hash: xx.hash
            }
          }
          _getCaptureOptions() {
            const xx = this._instance.config.capture_pageview;
            return "history_change" === xx ? {
              path: !0
            } : aH(xx) ? xx : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(xx) {
            const Ex = this._getCaptureOptions(),
              Hx = this._lastLocation;
            return !(!Hx || !(Ex.path && xx.pathname !== Hx.pathname || Ex.search && xx.search !== Hx.search || this._shouldCaptureHashChanges(Ex) && xx.hash !== Hx.hash))
          }
          _capturePageview(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Ex || this._flushPendingPageview();
              const Hx = this._getCurrentLocation();
              if (!Hx) return;
              if (this._hasLocationChanged(Hx)) {
                const Hx = () => this._instance.capture(LE, {
                  navigation_type: xx
                });
                Ex ? (this._pendingPageview = Hx, Promise.resolve().then((() => this._flushPendingPageview()))) : Hx()
              }
              this._lastLocation = Hx
            } catch (Ex) {
              IB.error(`Error capturing ${xx} pageview`, Ex)
            }
          }
          _isUrlChanging(xx) {
            var Ex, Hx;
            return !(nH(xx) || !zE) && (null === (Ex = kf(String(xx))) || void 0 === Ex ? void 0 : Ex.href) !== (null === (Hx = zE.location) || void 0 === Hx ? void 0 : Hx.href)
          }
          _flushPendingPageview() {
            const xx = this._pendingPageview;
            if (xx) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                xx()
              } catch (xx) {
                IB.error("Error capturing deferred pageview", xx)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const xx = () => {
              this._capturePageview("popstate")
            };
            WB(zE, "popstate", xx), this._popstateListener = () => {
              zE && zE.removeEventListener("popstate", xx)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const xx = () => {
              this._capturePageview("hashchange")
            };
            WB(zE, "hashchange", xx), this._hashchangeListener = () => {
              zE && zE.removeEventListener("hashchange", xx)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(xx) {
            var Ex;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = xx, this._enabledServerSide = !!(null === (Ex = this.instance.persistence) || void 0 === Ex ? void 0 : Ex.props[Vx]), this.rageclicks = new zp(xx.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let xx = 5e3;
            return aH(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (xx = this._config.capture_heatmaps.flush_interval_milliseconds), xx
          }
          get isEnabled() {
            return nH(this._config.capture_heatmaps) ? nH(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Sh.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var xx;
              clearInterval(null !== (xx = this._flushInterval) && void 0 !== xx ? xx : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const Ex = xx.config;
            if (!("heatmaps" in Ex)) return;
            const Hx = !!Ex.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Vx]: Hx
            }), this._enabledServerSide = Hx, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const xx = this._buffer;
            return this._buffer = void 0, xx
          }
          _onDeadClick(xx) {
            dh(xx.originalEvent) && this._onClick(xx.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == sE ? void 0 : sE.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            zE && sE && (this._flushHandler = this._flush.bind(this), WB(zE, mE, this._flushHandler), this._onClickHandler = xx => this._onClick(xx || (null == zE ? void 0 : zE.event)), WB(sE, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = xx => this._onMouseMove(xx || (null == zE ? void 0 : zE.event)), WB(sE, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new tf(this.instance, af, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), WB(sE, ax, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var xx;
            zE && sE && (this._flushHandler && zE.removeEventListener(mE, this._flushHandler), this._onClickHandler && sE.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && sE.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && sE.removeEventListener(ax, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (xx = this._deadClicksCapture) || void 0 === xx || xx.stop(), this._initialized = !1)
          }
          _getProperties(xx, Ex) {
            const Hx = this.instance.scrollManager.scrollY(),
              Kx = this.instance.scrollManager.scrollX(),
              rx = this.instance.scrollManager.scrollElement(),
              vx = function(xx, Ex, Hx) {
                let Kx = xx;
                for (; Kx && wo(Kx) && !Do(Kx, "body");) {
                  if (Kx === Hx) return !1;
                  let ox;
                  try {
                    var rx, vx, Bx;
                    ox = null === (rx = null !== (vx = null === (Bx = Kx.ownerDocument) || void 0 === Bx ? void 0 : Bx.defaultView) && void 0 !== vx ? vx : zE) || void 0 === rx ? void 0 : rx.getComputedStyle(Kx).position
                  } catch (xx) {
                    return !1
                  }
                  if (hH(Ex, ox)) return !0;
                  Kx = eo(Kx)
                }
                return !1
              }(Uo(xx), ["fixed", "sticky"], rx);
            return {
              x: xx.clientX + (vx ? 0 : Kx),
              y: xx.clientY + (vx ? 0 : Hx),
              target_fixed: vx,
              type: Ex
            }
          }
          _onClick(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Hx;
            if (no(xx.target) || !dh(xx)) return;
            const Kx = this._getProperties(xx, Ex);
            (null === (Hx = this.rageclicks) || void 0 === Hx ? void 0 : Hx.isRageClick(xx.clientX, xx.clientY, (new Date).getTime())) && Hf(Uo(xx), this.instance.config.rageclick) && this._capture(dr(dr({}, Kx), {}, {
              type: "rageclick"
            })), this._capture(Kx)
          }
          _onMouseMove(xx) {
            !no(xx.target) && dh(xx) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(xx, "mousemove"))
            }), 500))
          }
          _capture(xx) {
            if (!zE) return;
            const Ex = this._config.disable_capture_url_hashes ? Tr(zE.location.href) : zE.location.href,
              Hx = this._config.custom_personal_data_properties,
              Kx = this._config.mask_personal_data_properties ? [...mf, ...Hx || []] : [],
              rx = Jf(Ex, Kx, Of);
            this._buffer = this._buffer || {}, this._buffer[rx] || (this._buffer[rx] = []), this._buffer[rx].push(xx)
          }
          _flush() {
            this._buffer && !RH(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: tf,
        webVitalsAutocapture: class {
          constructor(xx) {
            var Ex;
            this._instance = xx, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", dr({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((xx, Ex) => dr(dr({}, xx), {}, {
                [`$web_vitals_${Ex.name}_event`]: dr({}, Ex),
                [`$web_vitals_${Ex.name}_value`]: Ex.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = xx => {
              var Ex;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, nH(null == xx ? void 0 : xx.name) || nH(null == xx ? void 0 : xx.value)) return void fh.error("Invalid metric received", xx);
              const Hx = "string" == typeof xx.navigationURL ? xx.navigationURL : void 0,
                Kx = this._maskedURL(Hx);
              if (tH(Kx)) return;
              const rx = wH(xx.navigationId) || "string" == typeof xx.navigationId ? `navigation:${xx.navigationId}` : `url:${Kx}`;
              if (this._maxAllowedValue && xx.value >= this._maxAllowedValue) return void fh.error("Ignoring metric with value >= " + this._maxAllowedValue, xx);
              this._buffer.navigationKey !== rx && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), tH(this._buffer.navigationKey) && (this._buffer.navigationKey = rx, this._buffer.url = Kx), this._buffer.firstMetricTimestamp = tH(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const vx = null === (Ex = this._instance.sessionManager) || void 0 === Ex ? void 0 : Ex.checkAndGetSessionAndWindowId(!0),
                Bx = dr(dr(dr({}, xx), Hx ? {
                  navigationURL: Kx
                } : {}), {}, {
                  $current_url: Kx,
                  timestamp: Date.now()
                });
              if (delete Bx.entries, aH(xx.attribution) && this.attributionMetrics.indexOf(xx.name) > -1) {
                const Ex = {};
                for (const Hx of hh) {
                  const Kx = "url" === Hx && "string" == typeof xx.attribution[Hx] ? this._maskedURL(xx.attribution[Hx]) : xx.attribution[Hx];
                  tH(Kx) || (Ex[Hx] = Kx)
                }
                Bx.attribution = Ex
              } else delete Bx.attribution;
              tH(vx) || (Bx.$session_id = vx.sessionId, Bx.$window_id = vx.windowId), this._buffer.metrics.push(Bx), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let xx, Ex, Hx, Kx, rx = !1;
              const vx = oH.__PosthogExtensions__,
                Bx = null == vx ? void 0 : vx.postHogWebVitalsCallbacksByFlavor,
                ox = (null == Bx ? void 0 : Bx[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && tH(Bx) ? null == vx ? void 0 : vx.postHogWebVitalsCallbacks : void 0);
              if (!tH(ox)) {
                const vx = ox.withoutAttribution,
                  Bx = this.attributionMetrics;
                rx = !tH(vx), xx = Bx.indexOf("LCP") > -1 ? ox.onLCP : (null == vx ? void 0 : vx.onLCP) || ox.onLCP, Ex = Bx.indexOf("CLS") > -1 ? ox.onCLS : (null == vx ? void 0 : vx.onCLS) || ox.onCLS, Hx = Bx.indexOf("FCP") > -1 ? ox.onFCP : (null == vx ? void 0 : vx.onFCP) || ox.onFCP, Kx = Bx.indexOf("INP") > -1 ? ox.onINP : (null == vx ? void 0 : vx.onINP) || ox.onINP
              }
              if (!(xx && Ex && Hx && Kx)) return void fh.error("web vitals callbacks not loaded - not starting");
              const fx = {
                  reportSoftNavs: this.useSoftNavs
                },
                cx = rx && this.attributionMetrics.indexOf("INP") > -1 ? dr(dr({}, fx), {}, {
                  includeProcessedEventEntries: !1
                }) : fx;
              this.allowedMetrics.indexOf("LCP") > -1 && xx(this._addToBuffer.bind(this), fx), this.allowedMetrics.indexOf("CLS") > -1 && Ex(this._addToBuffer.bind(this), fx), this.allowedMetrics.indexOf("FCP") > -1 && Hx(this._addToBuffer.bind(this), fx), this.allowedMetrics.indexOf("INP") > -1 && Kx(this._addToBuffer.bind(this), cx), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Ex = this._instance.persistence) || void 0 === Ex ? void 0 : Ex.props[Ux]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var xx, Ex;
            const Hx = aH(this._perfConfig) ? null === (xx = this._perfConfig) || void 0 === xx ? void 0 : xx.web_vitals_allowed_metrics : void 0;
            return nH(Hx) ? (null === (Ex = this._instance.persistence) || void 0 === Ex ? void 0 : Ex.props.$web_vitals_allowed_metrics) || Th : Hx
          }
          get flushToCaptureTimeoutMs() {
            return (aH(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const xx = aH(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return FH(xx) ? xx ? Th : [] : GH(xx) ? xx : ph
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const xx = aH(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != xx && xx
          }
          get _maxAllowedValue() {
            const xx = aH(this._perfConfig) && wH(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : ch;
            return xx > 0 && 6e4 >= xx ? ch : xx
          }
          get isEnabled() {
            const xx = null == xH ? void 0 : xH.protocol;
            if ("http:" !== xx && "https:" !== xx) return fh.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Ex = aH(this._perfConfig) ? this._perfConfig.web_vitals : FH(this._perfConfig) ? this._perfConfig : void 0;
            return FH(Ex) ? Ex : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (fh.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const Ex = xx.config;
            if (!("capturePerformance" in Ex)) return;
            const Hx = aH(Ex.capturePerformance) && !!Ex.capturePerformance.web_vitals,
              Kx = aH(Ex.capturePerformance) ? Ex.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Ux]: Hx
            }), this._instance.persistence.register({
              [ex]: Kx
            })), this._enabledServerSide = Hx, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(xx) {
            var Ex;
            const Hx = oH.__PosthogExtensions__,
              Kx = this._callbackFlavor,
              rx = null == Hx ? void 0 : Hx.postHogWebVitalsCallbacksByFlavor;
            (null == rx ? void 0 : rx[Kx]) || "web-vitals" === Kx && tH(rx) && (null == Hx ? void 0 : Hx.postHogWebVitalsCallbacks) ? xx() : null == Hx || null === (Ex = Hx.loadExternalDependency) || void 0 === Ex || Ex.call(Hx, this._instance, Kx, (Ex => {
              Ex ? fh.error("failed to load script", Ex) : xx()
            }))
          }
          _maskedURL(xx) {
            const Ex = xx || (null == zE ? void 0 : zE.location.href);
            if (!Ex) return void fh.error("Could not determine current URL");
            const Hx = this._instance.config.disable_capture_url_hashes ? Tr(Ex) : Ex,
              Kx = this._instance.config.custom_personal_data_properties,
              rx = this._instance.config.mask_personal_data_properties ? [...mf, ...Kx || []] : [];
            return Jf(Hx, rx, Of)
          }
        }
      },
      VP = {
        exceptionObserver: class {
          constructor(xx) {
            var Ex;
            this._startCapturing = () => {
              var xx;
              if (!zE || !this.isEnabled || !(null === (xx = oH.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.errorWrappingFunctions)) return;
              const Ex = oH.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Hx = oH.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Kx = oH.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Ex(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Hx(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Kx(this.captureException.bind(this)))
              } catch (xx) {
                Kh.error("failed to start", xx), this._stopCapturing()
              }
            }, this._instance = xx, this._remoteEnabled = !!(null === (Ex = this._instance.persistence) || void 0 === Ex ? void 0 : Ex.props[Ix]), this._rateLimiter = new iH(dr(dr({}, function() {
              let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Ex, Hx, Kx, rx;
              return {
                refillRate: null !== (Ex = null !== (Hx = xx.exceptionRateLimiterRefillRate) && void 0 !== Hx ? Hx : xx.__exceptionRateLimiterRefillRate) && void 0 !== Ex ? Ex : 1,
                bucketSize: null !== (Kx = null !== (rx = xx.exceptionRateLimiterBucketSize) && void 0 !== rx ? rx : xx.__exceptionRateLimiterBucketSize) && void 0 !== Kx ? Kx : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Kh
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const xx = this._instance.config.capture_exceptions;
            let Ex = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return aH(xx) ? Ex = dr(dr({}, Ex), xx) : (tH(xx) ? this._remoteEnabled : xx) && (Ex = dr(dr({}, Ex), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Ex
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Kh.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(xx) {
            var Ex, Hx, Kx;
            (null === (Ex = oH.__PosthogExtensions__) || void 0 === Ex ? void 0 : Ex.errorWrappingFunctions) ? xx(): null === (Hx = oH.__PosthogExtensions__) || void 0 === Hx || null === (Kx = Hx.loadExternalDependency) || void 0 === Kx || Kx.call(Hx, this._instance, "exception-autocapture", (Ex => {
              if (Ex) return Kh.error("failed to load script", Ex);
              xx()
            }))
          }
          _stopCapturing() {
            var xx, Ex, Hx;
            null === (xx = this._unwrapOnError) || void 0 === xx || xx.call(this), this._unwrapOnError = void 0, null === (Ex = this._unwrapUnhandledRejection) || void 0 === Ex || Ex.call(this), this._unwrapUnhandledRejection = void 0, null === (Hx = this._unwrapConsoleError) || void 0 === Hx || Hx.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const Ex = xx.config;
            "autocaptureExceptions" in Ex && (this._remoteEnabled = !!Ex.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Ix]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(xx) {
            try {
              var Ex, Hx, Kx;
              const rx = null !== (Ex = null == xx || null === (Hx = xx.$exception_list) || void 0 === Hx || null === (Hx = Hx[0]) || void 0 === Hx ? void 0 : Hx.type) && void 0 !== Ex ? Ex : "Exception";
              if (this._rateLimiter.consumeRateLimit(rx)) return void Kh.info("Skipping exception capture because of client rate limiting.", {
                exception: rx
              });
              null === (Kx = this._instance.exceptions) || void 0 === Kx || Kx.sendExceptionEvent(xx)
            } catch (xx) {}
          }
        },
        exceptions: class {
          constructor(xx) {
            var Ex, Hx;
            this._suppressionRules = [], this._errorPropertiesBuilder = new br([new Wr, new rv, new zr, new ir, new Hv, new Ev, new Cr, new Kv], function(xx) {
              for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
              return function(Ex) {
                let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const rx = [],
                  vx = Ex.split("\n"),
                  Bx = Math.min(vx.length, Kx + 1e3),
                  ox = [];
                for (let Tx = Kx; Bx > Tx; Tx++) {
                  const Ex = vx[Tx];
                  if (Ex.length > 1024) continue;
                  const Kx = Ur.test(Ex) ? Ex.replace(Ur, "$1") : Ex;
                  if (!Kx.match(/\S*Error: /)) {
                    for (const Ex of Hx) {
                      const Hx = Ex(Kx, xx);
                      if (Hx) {
                        rx.push(Hx);
                        const xx = Mr(rx);
                        if (xx) {
                          for (let Ex = ox.length - 1; Ex >= 0; Ex--) {
                            const Hx = ox[Ex];
                            if (xx.start >= Hx.start + Hx.length) break;
                            ox.pop()
                          }
                          ox.push(xx)
                        }
                        break
                      }
                    }
                    if (Lr(rx, ox) >= 50) break
                  }
                }
                const fx = [...ox].sort(((xx, Ex) => Ex.start - xx.start)),
                  cx = fx[fx.length - 1];
                if (cx) {
                  const xx = er(rx, cx);
                  rx.splice(cx.start - xx, xx);
                  for (const Ex of fx) Ex.start -= xx
                }
                for (const xx of fx) Jr(rx, xx);
                return ox.some((xx => 0 === xx.start && rx.length === xx.length)) && function(xx) {
                    const Ex = xx.map((xx => `${xx.function}|${xx.filename}|${xx.lineno}|${xx.colno}|${xx.module}`));
                    let Hx = 0;
                    for (let Kx = 1; Ex.length > Kx; Kx++) Or(Ex, Kx, Hx) && (Hx = Kx);
                    xx.push(...xx.splice(0, Hx))
                  }(rx),
                  function(xx) {
                    if (!xx.length) return [];
                    const Ex = Array.from(xx);
                    return Ex.reverse(), Ex.slice(0, 50).map((xx => {
                      return dr(dr({}, xx), {}, {
                        filename: xx.filename || (Hx = Ex, Hx[Hx.length - 1] || {}).filename,
                        function: xx.function || "?"
                      });
                      var Hx
                    }))
                  }(rx)
              }
            }("web:javascript", Vr, yr)), this._instance = xx, this._suppressionRules = null !== (Ex = null === (Hx = this._instance.persistence) || void 0 === Hx ? void 0 : Hx.get_property("$error_tracking_suppression_rules")) && void 0 !== Ex ? Ex : [], this._exceptionStepsConfig = cv(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new Tv(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = cv(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(xx) {
            var Ex, Hx, Kx;
            if (!xx.ok) return;
            const rx = xx.config;
            if (!("errorTracking" in rx)) return;
            const vx = null !== (Ex = null === (Hx = rx.errorTracking) || void 0 === Hx ? void 0 : Hx.suppressionRules) && void 0 !== Ex ? Ex : [],
              Bx = null === (Kx = rx.errorTracking) || void 0 === Kx ? void 0 : Kx.captureExtensionExceptions;
            this._suppressionRules = vx, this._instance.persistence && this._instance.persistence.register({
              [lx]: this._suppressionRules,
              [yx]: Bx
            })
          }
          get _captureExtensionExceptions() {
            var xx;
            const Ex = !!this._instance.get_property(yx),
              Hx = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (xx = null != Hx ? Hx : Ex) && void 0 !== xx && xx
          }
          buildProperties(xx, Ex) {
            return this._errorPropertiesBuilder.buildFromUnknown(xx, {
              syntheticException: null == Ex ? void 0 : Ex.syntheticException,
              mechanism: {
                handled: null == Ex ? void 0 : Ex.handled
              }
            })
          }
          addExceptionStep(xx, Ex) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!AH(xx) || 0 === xx.trim().length) return void Nh.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Hx,
                droppedKeys: Kx
              } = function(xx) {
                if (!xx) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Ex = [];
                return {
                  sanitizedProperties: Object.keys(xx).reduce(((Hx, Kx) => ov.has(Kx) ? (Ex.push(Kx), Hx) : (Hx[Kx] = xx[Kx], Hx)), {}),
                  droppedKeys: Ex
                }
              }(this._coerceExceptionStepProperties(Ex));
              Kx.length > 0 && Nh.warn("Ignoring reserved exception step fields", {
                droppedKeys: Kx
              }), this._exceptionStepsBuffer.add(dr({
                [vv]: xx,
                [Bv]: (new Date).toISOString()
              }, Hx))
            } catch (xx) {
              Nh.error("Failed to add exception step. Ignoring breadcrumb.", xx)
            }
          }
          sendExceptionEvent(xx) {
            try {
              const Ex = xx.$exception_list;
              if (this._isExceptionList(Ex)) {
                if (this._matchesSuppressionRule(Ex)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Nh.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Ex)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Nh.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Ex)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Nh.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Ex)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Nh.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Hx = this._exceptionStepsConfig.enabled && nH(xx.$exception_steps) ? this._addBufferedExceptionSteps(xx) : xx,
                Kx = function() {
                  if ("u" > typeof process) {
                    var xx;
                    const Ex = null === (xx = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === xx ? void 0 : xx.trim();
                    if (Ex) return Ex
                  }
                  const Ex = globalThis._posthogReleaseId;
                  return "string" == typeof Ex && Ex.length > 0 ? Ex : void 0
                }();
              Kx && (Hx.$release_id = Kx);
              try {
                const xx = this._instance.capture("$exception", Hx, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return xx && this._exceptionStepsBuffer.clear(), xx
              } catch (xx) {
                return zh(xx) || Nh.error("Failed to capture exception event. Dropping this exception.", xx), void this._exceptionStepsBuffer.clear()
              }
            } catch (xx) {
              return void(zh(xx) || Nh.error("Failed to process exception event. Ignoring this exception.", xx))
            }
          }
          _addBufferedExceptionSteps(xx) {
            try {
              const Ex = this._exceptionStepsBuffer.getAttachable();
              return 0 === Ex.length ? xx : dr(dr({}, xx), {}, {
                $exception_steps: Ex
              })
            } catch (rx) {
              return Nh.error("Failed to read buffered exception steps. Capturing exception without steps.", rx), xx
            }
          }
          _addDroppedExceptionStep(xx) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [vv]: xx,
              [Bv]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(xx) {
            return aH(xx) ? dr({}, xx) : {}
          }
          _getExceptionStepsConfig() {
            var xx, Ex;
            return null !== (xx = null === (Ex = this._instance.config.error_tracking) || void 0 === Ex ? void 0 : Ex.exception_steps) && void 0 !== xx ? xx : {}
          }
          _matchesSuppressionRule(xx) {
            if (0 === xx.length) return !1;
            try {
              const Ex = xx.reduce(((xx, Ex) => {
                let {
                  type: Hx,
                  value: Kx
                } = Ex;
                return AH(Hx) && Hx.length > 0 && xx.$exception_types.push(Hx), AH(Kx) && Kx.length > 0 && xx.$exception_values.push(Kx), xx
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((xx => {
                const Hx = xx.values.map((xx => {
                  const Hx = vp[xx.operator],
                    Kx = Ex[xx.key];
                  if (!Hx || !Kx) return !1;
                  const rx = GH(xx.value) ? xx.value : [xx.value];
                  return rx.length > 0 && Hx(rx, Kx)
                }));
                return "OR" === xx.type ? Hx.some(Boolean) : Hx.every(Boolean)
              }))
            } catch (xx) {
              return Nh.warn("Failed to evaluate suppression rules. Capturing the exception.", xx), !1
            }
          }
          _isExtensionException(xx) {
            const Ex = xx.flatMap((xx => {
                var Ex, Hx;
                return null !== (Ex = null === (Hx = xx.stacktrace) || void 0 === Hx ? void 0 : Hx.frames) && void 0 !== Ex ? Ex : []
              })),
              Hx = Ex.filter((xx => {
                let {
                  filename: Ex
                } = xx;
                return !!Ex && xP.some((xx => Ex.startsWith(xx)))
              }));
            return 0 !== Hx.length && (!Hx.every((xx => {
              let {
                filename: Ex
              } = xx;
              return !!Ex && Ex.startsWith(Ch)
            })) || xx.some((xx => {
              let {
                type: Ex,
                value: Hx
              } = xx;
              return "NoResponse" === Ex || AH(Hx) && sh.some((xx => {
                let {
                  value: Ex,
                  exact: Kx
                } = xx;
                return Kx ? Hx === Ex : Hx.includes(Ex)
              }))
            })) && !Ex.some((xx => {
              let {
                in_app: Ex,
                filename: Hx
              } = xx;
              return Ex && !(null == Hx ? void 0 : Hx.startsWith(Ch))
            })))
          }
          _isInjectedBrowserScriptException(xx) {
            return xx.some((xx => {
              let {
                value: Ex
              } = xx;
              return AH(Ex) && EP.some((xx => Ex.includes(xx)))
            }))
          }
          _isPostHogException(xx) {
            if (xx.length > 0) {
              var Ex, Hx, Kx, rx;
              const vx = null !== (Ex = null === (Hx = xx[0].stacktrace) || void 0 === Hx ? void 0 : Hx.frames) && void 0 !== Ex ? Ex : [],
                Bx = vx[vx.length - 1];
              return null !== (Kx = null == Bx || null === (rx = Bx.filename) || void 0 === rx ? void 0 : rx.includes("posthog.com/static")) && void 0 !== Kx && Kx
            }
            return !1
          }
          _isExceptionList(xx) {
            return !nH(xx) && GH(xx)
          }
        }
      },
      IP = dr({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(xx) {
            this._productTourManager = null, this._cachedTours = null, this._instance = xx
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const Ex = xx.config;
            if ("productTours" in Ex) {
              var Hx, Kx;
              if (this._persistence && this._persistence.register({
                  [Mx]: !!Ex.productTours
                }), !uh(this._instance)) return !this._productTourManager && nH(null === (Hx = this._persistence) || void 0 === Hx ? void 0 : Hx.props.ph_product_tours) || Gh.info("product tours disabled; stopping and clearing cached tours"), null === (Kx = this._productTourManager) || void 0 === Kx || Kx.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && uh(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(xx) {
            var Ex, Hx, Kx;
            (null === (Ex = oH.__PosthogExtensions__) || void 0 === Ex ? void 0 : Ex.generateProductTours) ? xx(): null === (Hx = oH.__PosthogExtensions__) || void 0 === Hx || null === (Kx = Hx.loadExternalDependency) || void 0 === Kx || Kx.call(Hx, this._instance, "product-tours", (Ex => {
              Ex ? Gh.error("Could not load product tours script", Ex) : xx()
            }))
          }
          _startProductTours() {
            var xx;
            !this._productTourManager && (null === (xx = oH.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.generateProductTours) && (this._productTourManager = oH.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (GH(this._cachedTours) && !Ex) return void xx(this._cachedTours, {
              isLoaded: !0
            });
            const Hx = this._persistence;
            if (Hx) {
              const Kx = Hx.props[pE];
              if (GH(Kx) && !Ex) return this._cachedTours = Kx, void xx(Kx, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Ex => {
                if (!uh(this._instance)) return void xx([], {
                  isLoaded: !0
                });
                const Kx = Ex.statusCode;
                if (200 !== Kx || !Ex.json) {
                  const Hx = `Product Tours API could not be loaded, status: ${Kx}`;
                  return 0 === Kx ? Ex.error || Gh.warn(Hx) : Gh.error(Hx), void xx([], {
                    isLoaded: !1,
                    error: Hx
                  })
                }
                const rx = GH(Ex.json.product_tours) ? Ex.json.product_tours : [];
                this._cachedTours = rx, Hx && Hx.register({
                  [pE]: rx
                }), xx(rx, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(xx) {
            nH(this._productTourManager) ? xx([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(xx)
          }
          showProductTour(xx) {
            var Ex;
            null === (Ex = this._productTourManager) || void 0 === Ex || Ex.showTourById(xx)
          }
          previewTour(xx) {
            this._productTourManager ? this._productTourManager.previewTour(xx) : this._loadScript((() => {
              var Ex;
              this._startProductTours(), null === (Ex = this._productTourManager) || void 0 === Ex || Ex.previewTour(xx)
            }))
          }
          dismissProductTour() {
            var xx;
            null === (xx = this._productTourManager) || void 0 === xx || xx.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var xx;
            null === (xx = this._productTourManager) || void 0 === xx || xx.nextStep()
          }
          previousStep() {
            var xx;
            null === (xx = this._productTourManager) || void 0 === xx || xx.previousStep()
          }
          clearCache() {
            var xx;
            this._cachedTours = null, null === (xx = this._persistence) || void 0 === xx || xx.unregister("ph_product_tours")
          }
          resetTour(xx) {
            var Ex;
            null === (Ex = this._productTourManager) || void 0 === Ex || Ex.resetTour(xx)
          }
          resetAllTours() {
            var xx;
            null === (xx = this._productTourManager) || void 0 === xx || xx.resetAllTours()
          }
          cancelPendingTour(xx) {
            var Ex;
            null === (Ex = this._productTourManager) || void 0 === Ex || Ex.cancelPendingTour(xx)
          }
        }
      }, XP),
      lP = {
        siteApps: class {
          constructor(xx) {
            this._instance = xx, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(xx, Ex) {
            if (!Ex) return;
            const Hx = this.globalsForEvent(Ex);
            this._bufferedInvocations.push(Hx), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var xx;
            return null === (xx = oH._POSTHOG_REMOTE_CONFIG) || void 0 === xx || null === (xx = xx[this._instance.config.token]) || void 0 === xx ? void 0 : xx.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const xx = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                xx(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(xx) {
            var Ex, Hx, Kx, rx, vx, Bx, ox;
            if (!xx) throw new Error("Event payload is required");
            const fx = {},
              cx = this._instance.get_property("$groups") || [],
              Tx = this._instance.get_property("$stored_group_properties") || {};
            for (const [Px, Zx] of Object.entries(Tx)) fx[Px] = {
              id: cx[Px],
              type: Px,
              properties: Zx
            };
            const {
              $set_once: px,
              $set: hx
            } = xx;
            return {
              event: dr(dr({}, bv(xx, ah)), {}, {
                properties: dr(dr(dr({}, xx.properties), hx ? {
                  $set: dr(dr({}, null !== (Ex = null === (Hx = xx.properties) || void 0 === Hx ? void 0 : Hx.$set) && void 0 !== Ex ? Ex : {}), hx)
                } : {}), px ? {
                  $set_once: dr(dr({}, null !== (Kx = null === (rx = xx.properties) || void 0 === rx ? void 0 : rx.$set_once) && void 0 !== Kx ? Kx : {}), px)
                } : {}),
                elements_chain: null !== (vx = null === (Bx = xx.properties) || void 0 === Bx ? void 0 : Bx.$elements_chain) && void 0 !== vx ? vx : "",
                distinct_id: null === (ox = xx.properties) || void 0 === ox ? void 0 : ox.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: fx
            }
          }
          _prepareElementForSiteApp(xx) {
            var Ex;
            const Hx = null === (Ex = xx.tagName) || void 0 === Ex ? void 0 : Ex.toLowerCase();
            return "style" === Hx && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(xx) || (Rh.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Hx && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(xx) || (Rh.error("prepare_external_dependency_script returned null"), null) : xx
          }
          _patchSiteAppElementInsertionMethods() {
            var xx, Ex, Hx, Kx, rx, vx, Bx, ox;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const fx = null == sE ? void 0 : sE.defaultView,
              cx = null == fx || null === (xx = fx.Node) || void 0 === xx ? void 0 : xx.prototype;
            if (!fx || !cx) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Tx = [],
              px = this,
              hx = new WeakSet,
              Px = (xx, Ex, Hx) => {
                if (!(null == xx ? void 0 : xx[Ex])) return;
                const Kx = xx[Ex];
                xx[Ex] = Hx(Kx), Tx.push((() => {
                  xx[Ex] = Kx
                }))
              },
              Zx = xx => {
                if (hx.has(xx)) return xx;
                const Ex = px._prepareElementForSiteApp(xx);
                return Ex && hx.add(Ex), Ex
              },
              jx = xx => xx.map((xx => "string" == typeof xx ? xx : Zx(xx))).filter((xx => !QH(xx)));
            return Px(cx, "appendChild", (xx => function(Ex) {
              const Hx = Zx(Ex);
              return Hx ? xx.call(this, Hx) : Ex
            })), Px(cx, "insertBefore", (xx => function(Ex, Hx) {
              const Kx = Zx(Ex);
              return Kx ? xx.call(this, Kx, Hx) : Ex
            })), Px(cx, "replaceChild", (xx => function(Ex, Hx) {
              const Kx = Zx(Ex);
              return Kx ? xx.call(this, Kx, Hx) : Hx
            })), [null === (Ex = fx.Element) || void 0 === Ex ? void 0 : Ex.prototype, null === (Hx = fx.Document) || void 0 === Hx ? void 0 : Hx.prototype, null === (Kx = fx.DocumentFragment) || void 0 === Kx ? void 0 : Kx.prototype].forEach((xx => {
              Px(xx, "append", (xx => function() {
                for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
                return xx.apply(this, jx(Hx))
              })), Px(xx, "prepend", (xx => function() {
                for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
                return xx.apply(this, jx(Hx))
              }))
            })), [null === (rx = fx.Element) || void 0 === rx ? void 0 : rx.prototype, null === (vx = fx.CharacterData) || void 0 === vx ? void 0 : vx.prototype, null === (Bx = fx.DocumentType) || void 0 === Bx ? void 0 : Bx.prototype].forEach((xx => {
              Px(xx, "before", (xx => function() {
                for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
                return xx.apply(this, jx(Hx))
              })), Px(xx, "after", (xx => function() {
                for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
                return xx.apply(this, jx(Hx))
              })), Px(xx, "replaceWith", (xx => function() {
                for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
                const rx = jx(Hx);
                return Hx.length && !rx.length ? void 0 : xx.apply(this, rx)
              }))
            })), Px(null === (ox = fx.Element) || void 0 === ox ? void 0 : ox.prototype, "insertAdjacentElement", (xx => function(Ex, Hx) {
              const Kx = Zx(Hx);
              return Kx ? xx.call(this, Ex, Kx) : null
            })), this._restoreSiteAppElementPatches = () => {
              Tx.forEach((xx => xx())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let xx = !1;
            return () => {
              var Ex;
              xx || (xx = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Ex = this._restoreSiteAppElementPatches) || void 0 === Ex || Ex.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(xx) {
            let Ex = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Hx = this._patchSiteAppElementInsertionMethods();
            try {
              const Kx = xx(Hx);
              return Ex && Hx(), Kx
            } catch (xx) {
              throw Hx(), xx
            }
          }
          setupSiteApp(xx) {
            const Ex = this.apps[xx.id],
              Hx = () => {
                var Hx;
                !Ex.errored && this._bufferedInvocations.length && (Rh.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${xx.id}`), this._bufferedInvocations.forEach((xx => this._runWithPreparedSiteAppElements((() => {
                  var Hx;
                  return null === (Hx = Ex.processEvent) || void 0 === Hx ? void 0 : Hx.call(Ex, xx)
                })))), Ex.processedBuffer = !0), Object.values(this.apps).every((xx => xx.processedBuffer || xx.errored)) && (null === (Hx = this._stopBuffering) || void 0 === Hx || Hx.call(this))
              };
            let Kx = !1;
            const rx = rx => {
              Ex.errored = !rx, Ex.loaded = !0, Rh.info(`Site app with id ${xx.id} ${rx?"loaded":"errored"}`), Kx && Hx()
            };
            try {
              const {
                processEvent: Hx
              } = this._runWithPreparedSiteAppElements((Ex => xx.init({
                posthog: this._instance,
                callback(xx) {
                  Ex(), rx(xx)
                }
              })), !1);
              Hx && (Ex.processEvent = Hx), Kx = !0
            } catch (Ex) {
              Rh.error(th + xx.id, Ex), rx(!1)
            }
            if (Kx && Ex.loaded) try {
              Hx()
            } catch (Hx) {
              Rh.error(`Error while processing buffered events PostHog app with config id ${xx.id}`, Hx), Ex.errored = !0
            }
          }
          _setupSiteApps() {
            const xx = this.siteAppLoaders || [];
            for (const Ex of xx) this.apps[Ex.id] = {
              id: Ex.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Ex of xx) this.setupSiteApp(Ex)
          }
          _onCapturedEvent(xx) {
            if (0 === Object.keys(this.apps).length) return;
            const Ex = this.globalsForEvent(xx);
            for (const Hx of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var xx;
                return null === (xx = Hx.processEvent) || void 0 === xx ? void 0 : xx.call(Hx, Ex)
              }))
            } catch (Ex) {
              Rh.error(`Error while processing event ${xx.event} for site app ${Hx.id}`, Ex)
            }
          }
          onRemoteConfig(xx) {
            var Ex, Hx, Kx;
            if (null === (Ex = this.siteAppLoaders) || void 0 === Ex ? void 0 : Ex.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (xx => this._onCapturedEvent(xx)))) : void Rh.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Hx = this._stopBuffering) || void 0 === Hx || Hx.call(this), !xx.ok) return;
            const rx = xx.config;
            if (null === (Kx = rx.siteApps) || void 0 === Kx ? void 0 : Kx.length)
              if (this.isEnabled)
                for (const {
                    id: ox,
                    url: fx
                  }
                  of rx.siteApps) {
                  var vx, Bx;
                  oH[`__$$ph_site_app_${ox}`] = this._instance, null === (vx = oH.__PosthogExtensions__) || void 0 === vx || null === (Bx = vx.loadSiteApp) || void 0 === Bx || Bx.call(vx, this._instance, fx, (xx => {
                    if (xx) return Rh.error(th + ox, xx)
                  }))
                } else Rh.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      yP = {
        tracingHeaders: class {
          constructor(xx) {
            this._instance = xx, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const xx = this._syncHostnamesForPatch();
              var Ex, Hx;
              xx ? (tH(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Ex = oH.__PosthogExtensions__) || void 0 === Ex || null === (Ex = Ex.tracingHeadersPatchFns) || void 0 === Ex ? void 0 : Ex._patchXHR(xx, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), tH(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Hx = oH.__PosthogExtensions__) || void 0 === Hx || null === (Hx = Hx.tracingHeadersPatchFns) || void 0 === Hx ? void 0 : Hx._patchFetch(xx, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(xx) {
            var Ex, Hx, Kx;
            (null === (Ex = oH.__PosthogExtensions__) || void 0 === Ex ? void 0 : Ex.tracingHeadersPatchFns) ? xx(): null === (Hx = oH.__PosthogExtensions__) || void 0 === Hx || null === (Kx = Hx.loadExternalDependency) || void 0 === Kx || Kx.call(Hx, this._instance, "tracing-headers", (Ex => {
              if (Ex) return oh.error("failed to load script", Ex);
              xx()
            }))
          }
          _getConfiguredHostnames() {
            var xx, Ex;
            return null !== (xx = null !== (Ex = this._instance.config.tracing_headers) && void 0 !== Ex ? Ex : this._instance.config.addTracingHeaders) && void 0 !== xx ? xx : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const xx = this._getConfiguredHostnames();
            return GH(xx) ? (GH(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...xx) : this._hostnamesForPatch = [...xx], xx.length > 0 ? this._hostnamesForPatch : void 0) : (GH(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = xx || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var xx, Ex;
            null === (xx = this._restoreXHRPatch) || void 0 === xx || xx.call(this), null === (Ex = this._restoreFetchPatch) || void 0 === Ex || Ex.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      UP = dr({
        surveys: class extends nh {
          constructor(xx) {
            var Ex;
            super(new gh(xx), (Ex = xx, {
              get projectToken() {
                return Ex.config.token
              },
              kv: new qh(Ex)
            })), this._instance = xx
          }
          _sendSurveysRequest(xx, Ex) {
            const Hx = Ex.query ? QT(xx, Ex.query) : xx;
            return new Promise((xx => {
              var Kx;
              this._instance._send_request({
                method: Ex.method,
                url: this._instance.requestRouter.endpointFor(null !== (Kx = Ex.target) && void 0 !== Kx ? Kx : "api", Hx),
                data: Ex.body,
                headers: Ex.headers,
                timeout: Ex.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Ex.transport,
                compression: Ex.compression,
                timestampMode: Ex.sentAt,
                callback: xx
              })
            }))
          }
        }
      }, XP),
      kP = {
        toolbar: class {
          constructor(xx) {
            this.instance = xx
          }
          _setToolbarState(xx) {
            oH.ph_toolbar_state = xx
          }
          _getToolbarState() {
            var xx;
            return null !== (xx = oH.ph_toolbar_state) && void 0 !== xx ? xx : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Kx, rx;
            if (iB(this.instance.config)) return !1;
            if (!zE || !sE) return !1;
            xx = null !== (Kx = xx) && void 0 !== Kx ? Kx : zE.location, Hx = null !== (rx = Hx) && void 0 !== rx ? rx : zE.history;
            try {
              if (!Ex) {
                try {
                  zE.localStorage.setItem("test", "test"), zE.localStorage.removeItem("test")
                } catch (xx) {
                  return !1
                }
                Ex = null == zE ? void 0 : zE.localStorage
              }
              const Kx = Vh || ef(xx.hash, "__posthog") || ef(xx.hash, "state");
              let rx;
              const vx = Kx ? pr((() => JSON.parse(atob(decodeURIComponent(Kx))))) || pr((() => JSON.parse(decodeURIComponent(Kx)))) : null;
              return vx && "ph_authorize" === vx.action ? (rx = vx, rx.source = "url", rx && Object.keys(rx).length > 0 && (vx.desiredHash ? xx.hash = vx.desiredHash : Hx ? Hx.replaceState(Hx.state, "", xx.pathname + xx.search) : xx.hash = "")) : (rx = JSON.parse(Ex.getItem(Ih) || "{}"), rx.source = "localstorage", delete rx.userIntent), !(!rx.token || this.instance.config.token !== rx.token || (this.loadToolbar(rx), 0))
            } catch (xx) {
              return !1
            }
          }
          _callLoadToolbar(xx) {
            const Ex = oH.ph_load_toolbar || oH.ph_load_editor;
            !nH(Ex) && uH(Ex) ? Ex(xx, this.instance) : lh.warn("No toolbar load function found")
          }
          loadToolbar(xx) {
            const Ex = !!(null == sE ? void 0 : sE.getElementById("__POSTHOG_TOOLBAR__"));
            if (!zE || Ex) return !1;
            const Hx = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Kx = dr(dr({
                token: this.instance.config.token
              }, xx), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Hx ? {
                instrument: !1
              } : {});
            if (zE.localStorage.setItem(Ih, JSON.stringify(dr(dr({}, Kx), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Kx);
            else if (0 === this._getToolbarState()) {
              var rx, vx;
              this._setToolbarState(1), null === (rx = oH.__PosthogExtensions__) || void 0 === rx || null === (vx = rx.loadExternalDependency) || void 0 === vx || vx.call(rx, this.instance, "toolbar", (xx => {
                if (xx) return lh.error("[Toolbar] Failed to load", xx), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Kx)
              })), WB(zE, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Kx)
              }))
            }
            return !0
          }
          _loadEditor(xx) {
            return this.loadToolbar(xx)
          }
          maybeLoadEditor() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(xx, Ex, Hx)
          }
        }
      },
      MP = dr({
        experiments: class xx {
          get _config() {
            return this._instance.config
          }
          constructor(Ex) {
            var Hx = this;
            this._instance = Ex, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Ex = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Hx.getWebExperiments((Ex => {
                xx._logInfo("retrieved web experiments from the server"), Hx._flagToExperiments = new Map, Ex.forEach((Ex => {
                  if (Ex.feature_flag_key) {
                    var Kx;
                    Hx._flagToExperiments && (xx._logInfo("setting flag key ", Ex.feature_flag_key, " to web experiment ", Ex), null === (Kx = Hx._flagToExperiments) || void 0 === Kx || Kx.set(Ex.feature_flag_key, Ex));
                    const rx = Hx._instance.getFeatureFlag(Ex.feature_flag_key);
                    AH(rx) && Ex.variants[rx] && Hx._applyTransforms(Ex.name, rx, Ex.variants[rx].transforms)
                  } else if (Ex.variants)
                    for (const rx in Ex.variants) {
                      const Kx = Ex.variants[rx];
                      xx._matchesTestVariant(Kx, Hx._instance) && Hx._applyTransforms(Ex.name, rx, Kx.transforms)
                    }
                }))
              }), Ex)
            }, this._instance.onFeatureFlags((xx => {
              this.onFeatureFlags(xx)
            }))
          }
          initialize() {}
          onFeatureFlags(Ex) {
            if (this._is_bot()) xx._logInfo(HP);
            else if (!this._config.disable_web_experiments) {
              if (nH(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              xx._logInfo("applying feature flags", Ex), Ex.forEach((xx => {
                var Ex;
                if (this._flagToExperiments && (null === (Ex = this._flagToExperiments) || void 0 === Ex ? void 0 : Ex.has(xx))) {
                  var Hx;
                  const Ex = this._instance.getFeatureFlag(xx),
                    Kx = null === (Hx = this._flagToExperiments) || void 0 === Hx ? void 0 : Hx.get(xx);
                  Ex && (null == Kx ? void 0 : Kx.variants[Ex]) && this._applyTransforms(Kx.name, Ex, Kx.variants[Ex].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Ex = xx.getWindowLocation();
            if (null == Ex ? void 0 : Ex.search) {
              const Hx = Mf(null == Ex ? void 0 : Ex.search, "__experiment_id"),
                Kx = Mf(null == Ex ? void 0 : Ex.search, "__experiment_variant");
              Hx && Kx && (xx._logInfo(`previewing web experiments ${Hx} && ${Kx}`), this.getWebExperiments((xx => {
                this._showPreviewWebExperiment(parseInt(Hx), Kx, xx)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(xx, Ex, Hx) {
            if (this._config.disable_web_experiments && !Hx) return xx([]);
            const Kx = this._instance.get_property("$web_experiments");
            if (Kx && !Ex) return xx(Kx);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Ex => xx(200 === Ex.statusCode && Ex.json && Ex.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Ex, Hx, Kx) {
            const rx = Kx.filter((xx => xx.id === Ex));
            rx && rx.length > 0 && (xx._logInfo(`Previewing web experiment [${rx[0].name}] with variant [${Hx}]`), this._applyTransforms(rx[0].name, Hx, rx[0].variants[Hx].transforms))
          }
          static _matchesTestVariant(Ex, Hx) {
            return !nH(Ex.conditions) && xx._matchUrlConditions(Ex, Hx) && xx._matchUTMConditions(Ex)
          }
          static _matchUrlConditions(Ex, Hx) {
            var Kx;
            if (nH(Ex.conditions) || nH(null === (Kx = Ex.conditions) || void 0 === Kx ? void 0 : Kx.url)) return !0;
            const rx = xx.getWindowLocation();
            if (rx) {
              var vx, Bx, ox;
              const xx = Qo(Hx, rx.href);
              return !(null === (vx = Ex.conditions) || void 0 === vx ? void 0 : vx.url) || KP[null !== (Bx = null === (ox = Ex.conditions) || void 0 === ox ? void 0 : ox.urlMatchType) && void 0 !== Bx ? Bx : "icontains"](Ex.conditions.url, xx)
            }
            return !1
          }
          static getWindowLocation() {
            return null == zE ? void 0 : zE.location
          }
          static _matchUTMConditions(xx) {
            var Ex;
            if (nH(xx.conditions) || nH(null === (Ex = xx.conditions) || void 0 === Ex ? void 0 : Ex.utm)) return !0;
            const Hx = zf();
            if (Hx.utm_source) {
              var Kx, rx, vx, Bx, ox, fx, cx, Tx;
              const Ex = !(null === (Kx = xx.conditions) || void 0 === Kx || null === (Kx = Kx.utm) || void 0 === Kx ? void 0 : Kx.utm_campaign) || (null === (rx = xx.conditions) || void 0 === rx || null === (rx = rx.utm) || void 0 === rx ? void 0 : rx.utm_campaign) == Hx.utm_campaign,
                px = !(null === (vx = xx.conditions) || void 0 === vx || null === (vx = vx.utm) || void 0 === vx ? void 0 : vx.utm_source) || (null === (Bx = xx.conditions) || void 0 === Bx || null === (Bx = Bx.utm) || void 0 === Bx ? void 0 : Bx.utm_source) == Hx.utm_source,
                hx = !(null === (ox = xx.conditions) || void 0 === ox || null === (ox = ox.utm) || void 0 === ox ? void 0 : ox.utm_medium) || (null === (fx = xx.conditions) || void 0 === fx || null === (fx = fx.utm) || void 0 === fx ? void 0 : fx.utm_medium) == Hx.utm_medium,
                Px = !(null === (cx = xx.conditions) || void 0 === cx || null === (cx = cx.utm) || void 0 === cx ? void 0 : cx.utm_term) || (null === (Tx = xx.conditions) || void 0 === Tx || null === (Tx = Tx.utm) || void 0 === Tx ? void 0 : Tx.utm_term) == Hx.utm_term;
              return Ex && hx && Px && px
            }
            return !1
          }
          static _logInfo(xx) {
            for (var Ex = arguments.length, Hx = new Array(Ex > 1 ? Ex - 1 : 0), Kx = 1; Kx < Ex; Kx++) Hx[Kx - 1] = arguments[Kx];
            IB.info(`[WebExperiments] ${xx}`, Hx)
          }
          _applyTransforms(Ex, Hx, Kx) {
            this._is_bot() ? xx._logInfo(HP) : "control" !== Hx ? Kx.forEach((Kx => {
              if (Kx.selector) {
                var rx;
                xx._logInfo(`applying transform of variant ${Hx} for experiment ${Ex} `, Kx);
                const vx = null === (rx = document) || void 0 === rx ? void 0 : rx.querySelectorAll(Kx.selector);
                null == vx || vx.forEach((xx => {
                  const Ex = xx;
                  Kx.html && (Ex.innerHTML = Kx.html), Kx.css && Ex.setAttribute("style", Kx.css)
                }))
              }
            })) : xx._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return CE && this._instance ? sT(CE, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, XP),
      JP = {
        conversations: class {
          constructor(xx) {
            this._instance = xx, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(xx) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = xx.ok, !xx.ok) return;
            const Ex = xx.config.conversations;
            nH(Ex) || (FH(Ex) ? this._isConversationsEnabled = Ex : (this._isConversationsEnabled = Ex.enabled, this._remoteConfig = Ex), this.loadIfEnabled())
          }
          reset() {
            var xx;
            null === (xx = this._conversationsManager) || void 0 === xx || xx.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (iB(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const xx = null == oH ? void 0 : oH.__PosthogExtensions__;
            if (xx && !tH(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Ex = xx.initConversations;
                  if (Ex) return this._completeInitialization(Ex), void(this._isInitializing = !1);
                  const Hx = xx.loadExternalDependency;
                  if (!Hx) return void this._handleLoadError(kE);
                  Hx(this._instance, "conversations", (Ex => {
                    Ex || !xx.initConversations ? this._handleLoadError("Could not load conversations script", Ex) : this._completeInitialization(xx.initConversations), this._isInitializing = !1
                  }))
                } catch (xx) {
                  this._handleLoadError("Error initializing conversations", xx), this._isInitializing = !1
                }
              } else rP.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(xx) {
            if (this._remoteConfig) try {
              this._conversationsManager = xx(this._remoteConfig, this._instance), this._loadFailed = !1, rP.info("Conversations loaded successfully")
            } catch (xx) {
              this._handleLoadError("Error completing conversations initialization", xx)
            } else rP.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(xx, Ex) {
            rP.error(xx, Ex), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : rP.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !QH(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : iB(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : tH(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? nH(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == oH ? void 0 : oH.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var xx, Ex;
            return null !== (xx = null === (Ex = this._conversationsManager) || void 0 === Ex ? void 0 : Ex.isVisible()) && void 0 !== xx && xx
          }
          sendMessage(xx, Ex, Hx) {
            var Kx = this;
            return eH((function*() {
              return Kx._conversationsManager ? Kx._conversationsManager.sendMessage(xx, Ex, Hx) : (rP.warn(vP), null)
            }))()
          }
          getMessages(xx, Ex) {
            var Hx = this;
            return eH((function*() {
              return Hx._conversationsManager ? Hx._conversationsManager.getMessages(xx, Ex) : (rP.warn(vP), null)
            }))()
          }
          markAsRead(xx) {
            var Ex = this;
            return eH((function*() {
              return Ex._conversationsManager ? Ex._conversationsManager.markAsRead(xx) : (rP.warn(vP), null)
            }))()
          }
          getTickets(xx) {
            var Ex = this;
            return eH((function*() {
              return Ex._conversationsManager ? Ex._conversationsManager.getTickets(xx) : (rP.warn(vP), null)
            }))()
          }
          requestRestoreLink(xx) {
            var Ex = this;
            return eH((function*() {
              return Ex._conversationsManager ? Ex._conversationsManager.requestRestoreLink(xx) : (rP.warn(vP), null)
            }))()
          }
          restoreFromToken(xx) {
            var Ex = this;
            return eH((function*() {
              return Ex._conversationsManager ? Ex._conversationsManager.restoreFromToken(xx) : (rP.warn(vP), null)
            }))()
          }
          restoreFromUrlToken() {
            var xx = this;
            return eH((function*() {
              return xx._conversationsManager ? xx._conversationsManager.restoreFromUrlToken() : (rP.warn(vP), null)
            }))()
          }
          getCurrentTicketId() {
            var xx, Ex;
            return null !== (xx = null === (Ex = this._conversationsManager) || void 0 === Ex ? void 0 : Ex.getCurrentTicketId()) && void 0 !== xx ? xx : null
          }
          getWidgetSessionId() {
            var xx, Ex;
            return null !== (xx = null === (Ex = this._conversationsManager) || void 0 === Ex ? void 0 : Ex.getWidgetSessionId()) && void 0 !== xx ? xx : null
          }
          _onIdentityChanged() {
            var xx;
            null === (xx = this._conversationsManager) || void 0 === xx || xx.setIdentity()
          }
          _onIdentityCleared() {
            var xx;
            null === (xx = this._conversationsManager) || void 0 === xx || xx.clearIdentity()
          }
        }
      },
      eP = {
        logs: class extends PP {
          constructor(xx) {
            super({
              get() {
                var Ex;
                return null == xx || null === (Ex = xx.config) || void 0 === Ex ? void 0 : Ex.logs
              },
              captureHintKey: Jx,
              get remoteConfigWillArrive() {
                var Ex, Hx;
                return !(null === (Ex = xx._shouldDisableFlags) || void 0 === Ex ? void 0 : Ex.call(xx)) || !!(null === (Hx = oH._POSTHOG_REMOTE_CONFIG) || void 0 === Hx || null === (Hx = Hx[xx.config.token]) || void 0 === Hx ? void 0 : Hx.config)
              }
            }, (() => function(xx) {
              var Ex;
              const Hx = {};
              if (Hx.distinctId = xx.get_distinct_id(), xx.sessionManager) {
                const {
                  sessionId: Ex,
                  windowId: Kx,
                  sessionStartTimestamp: rx,
                  lastActivityTimestamp: vx
                } = xx.sessionManager.checkAndGetSessionAndWindowId(!0);
                Hx.sessionId = Ex, Hx.windowId = Kx, nH(rx) || (Hx.sessionStartTimestamp = rx), nH(vx) || (Hx.lastActivityTimestamp = vx)
              }
              if ((null == oH || null === (Ex = oH.location) || void 0 === Ex ? void 0 : Ex.href) && (Hx.currentUrl = xx.config.disable_capture_url_hashes ? Tr(oH.location.href) : oH.location.href), xx.featureFlags) {
                const Ex = xx.featureFlags.getFlags();
                Ex && Ex.length > 0 && (Hx.activeFeatureFlags = Ex)
              }
              return Hx
            }(xx))), this._instance = xx, this.name = tp, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const xx = lB("[logs]"),
              Ex = null == oH ? void 0 : oH.__PosthogExtensions__;
            if (!Ex) return void xx.error("PostHog Extensions not found.");
            const Hx = Ex.loadExternalDependency;
            if (Hx) return xx => {
              Hx(this._instance, "logs", (Hx => {
                const Kx = Ex.logs;
                xx(Hx, (null == Kx ? void 0 : Kx.initializeLogs) ? {
                  initialize: xx => Kx.initializeLogs(xx),
                  replay(xx, Ex) {
                    var Hx;
                    return null === (Hx = Kx.replayConsoleBuffer) || void 0 === Hx ? void 0 : Hx.call(Kx, xx, Ex)
                  }
                } : void 0)
              }))
            };
            xx.error(kE)
          }
        }
      },
      mP = {
        metrics: class {
          constructor(xx) {
            this._instance = xx, this._logger = lB("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var xx;
            if (this._disposed) return;
            const Ex = !!(null === (xx = this._instance.config.metrics) || void 0 === xx ? void 0 : xx.network);
            Ex && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (xx => {
              let Ex = !0;
              const Hx = () => Ex ? (xx => {
                  var Ex;
                  const Hx = null === (Ex = xx.config.metrics) || void 0 === Ex ? void 0 : Ex.network;
                  return !0 === Hx ? {} : Hx || void 0
                })(xx) : void 0,
                Kx = aP(xx, Hx),
                rx = RP(xx, Hx);
              return () => {
                Ex = !1, Kx(), rx()
              }
            })(this._instance) : !Ex && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var xx;
            const Ex = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.config) || void 0 === xx ? void 0 : xx.metrics;
            var Hx;
            return this._core && this._resolvedFrom === Ex || (null === (Hx = this._core) || void 0 === Hx || Hx.reset(), this._resolvedFrom = Ex, this._core = new gB(this._createHost(), function(xx) {
              var Ex, Hx, Kx, rx, vx;
              const Bx = null == xx ? void 0 : xx.resourceAttributes;
              return {
                serviceName: null !== (Ex = null == Bx ? void 0 : Bx["service.name"]) && void 0 !== Ex ? Ex : null == xx ? void 0 : xx.serviceName,
                serviceVersion: null !== (Hx = null == Bx ? void 0 : Bx["service.version"]) && void 0 !== Hx ? Hx : null == xx ? void 0 : xx.serviceVersion,
                environment: null !== (Kx = null == Bx ? void 0 : Bx["deployment.environment"]) && void 0 !== Kx ? Kx : null == xx ? void 0 : xx.environment,
                resourceAttributes: Bx,
                beforeSend: null == xx ? void 0 : xx.beforeSend,
                flushIntervalMs: null !== (rx = null == xx ? void 0 : xx.flushIntervalMs) && void 0 !== rx ? rx : 1e4,
                maxSeriesPerFlush: null !== (vx = null == xx ? void 0 : xx.maxSeriesPerFlush) && void 0 !== vx ? vx : 1e3
              }
            }(Ex), this._logger)), this._core
          }
          count(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Hx = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(xx, Ex, Hx)
          }
          gauge(xx, Ex, Hx) {
            this._getCore().gauge(xx, Ex, Hx)
          }
          histogram(xx, Ex, Hx) {
            this._getCore().histogram(xx, Ex, Hx)
          }
          flush(xx) {
            if (!this._core) return Promise.resolve();
            if (xx) {
              const Ex = this._core.drainWindow();
              return Ex && this._sendMetricsBatch(Ex, xx), Promise.resolve()
            }
            return this._core.flush().catch((xx => this._logger.error("PostHog metrics flush failed:", xx)))
          }
          reset() {
            var xx;
            null === (xx = this._core) || void 0 === xx || xx.reset()
          }
          dispose() {
            var xx, Ex;
            this._disposed = !0, null === (xx = this._stopNetworkMetrics) || void 0 === xx || xx.call(this), this._stopNetworkMetrics = void 0, null === (Ex = this._core) || void 0 === Ex || Ex.reset()
          }
          _createHost() {
            const xx = this._instance,
              Ex = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !xx.is_capturing()
              },
              _sendMetricsBatch: xx => Ex._sendMetricsBatch(xx),
              getLibraryId: () => vx.LIB_NAME,
              getLibraryVersion: () => vx.LIB_VERSION
            }
          }
          _sendMetricsBatch(xx, Ex) {
            return new Promise((Hx => {
              let Kx = !1;
              const rx = xx => {
                  Kx || (Kx = !0, clearTimeout(vx), Hx(xx))
                },
                vx = setTimeout((() => rx({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(dr(dr({
                method: "POST",
                url: this._metricsUrl(),
                data: xx,
                compression: "best-available",
                batchKey: "metrics"
              }, Ex && {
                transport: Ex
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(xx) {
                  const Ex = xx.statusCode;
                  if (Ex >= 200 && 300 > Ex) rx({
                    kind: "ok"
                  });
                  else if (413 === Ex) rx({
                    kind: "too-large"
                  });
                  else if (0 !== Ex && 408 !== Ex && 429 !== Ex && 500 > Ex) rx({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Ex}`)
                  });
                  else {
                    var Hx;
                    rx({
                      kind: "retry-later",
                      error: null !== (Hx = xx.error) && void 0 !== Hx ? Hx : new Error(`metrics request failed with status ${Ex}`)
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
      LP = {
        webMCP: class {
          constructor(xx) {
            this._instance = xx, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const xx = null == sE ? void 0 : sE.modelContext;
            if (!xx || !uH(xx.registerTool)) return;
            const Ex = tP.get(xx);
            if (Ex) return Ex.instances.add(this._instance), void(this._isPatched = !0);
            const Hx = {
                instances: new Set([this._instance])
              },
              Kx = xx.registerTool,
              rx = this;
            Bh(xx, "registerTool", (xx => {
              const Ex = xx;
              return function(xx) {
                let Kx = xx;
                for (var vx = arguments.length, Bx = new Array(vx > 1 ? vx - 1 : 0), ox = 1; ox < vx; ox++) Bx[ox - 1] = arguments[ox];
                try {
                  Kx = rx._wrapTool(xx, Hx)
                } catch (Hx) {
                  return Ex.call(this, xx, ...Bx)
                }
                return Ex.call(this, Kx, ...Bx)
              }
            })), xx.registerTool !== Kx && (tP.set(xx, Hx), this._isPatched = !0)
          }
          _wrapTool(xx, Ex) {
            if (!xx || !uH(xx.execute)) return xx;
            const Hx = xx.execute,
              Kx = this,
              {
                tool: rx,
                injected: vx
              } = function(xx, Ex) {
                const Hx = {
                    intent: !1,
                    model: !1
                  },
                  Kx = xx.inputSchema;
                if (! function(xx) {
                    return !!tH(xx) || aH(xx) && Object.keys(xx).every((xx => AP.has(xx) || xx.startsWith("x-"))) && !0 !== xx.additionalProperties && !aH(xx.additionalProperties) && (!xx.type || "object" === xx.type) && (!xx.properties || aH(xx.properties)) && (!xx.required || GH(xx.required))
                  }(Kx)) return {
                  tool: wP(xx),
                  injected: Hx
                };
                const rx = (null == Kx ? void 0 : Kx.properties) || {},
                  vx = xx => nP(rx, xx) || GH(null == Kx ? void 0 : Kx.required) && Kx.required.includes(xx);
                if (Hx.intent = Ex.intent && !vx("context"), Hx.model = Ex.model && !vx("llm_model"), !Hx.intent && !Hx.model) return {
                  tool: wP(xx),
                  injected: Hx
                };
                const Bx = dr({}, rx),
                  ox = GH(null == Kx ? void 0 : Kx.required) ? [...Kx.required] : [];
                return Hx.intent && (Bx.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, ox.includes("context") || ox.push("context")), Hx.model && (Bx.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, ox.includes("llm_model") || ox.push("llm_model")), {
                  tool: wP(xx, dr(dr({}, Kx), {}, {
                    type: (null == Kx ? void 0 : Kx.type) || "object",
                    properties: Bx,
                    required: ox
                  })),
                  injected: Hx
                }
              }(xx, function(xx) {
                const Ex = {
                  intent: !1,
                  model: !1
                };
                for (const Hx of xx.instances) {
                  const xx = QP(Hx.config.capture_webmcp);
                  Ex.intent || (Ex.intent = !0 === (null == xx ? void 0 : xx.intent)), Ex.model || (Ex.model = !0 === (null == xx ? void 0 : xx.model))
                }
                return Ex
              }(Ex));
            return Object.defineProperty(rx, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Bx = arguments.length, ox = new Array(Bx), fx = 0; fx < Bx; fx++) ox[fx] = arguments[fx];
                const cx = new Date,
                  Tx = function(xx, Ex) {
                    if (!aH(xx)) return {};
                    try {
                      const Hx = Ex.intent ? DP(xx.context, 2048, !0) : void 0,
                        Kx = Ex.model ? DP(xx.llm_model, 256) : void 0;
                      return dr(dr({}, Hx && "{}" !== Hx ? {
                        intent: Hx
                      } : {}), Kx && "unknown" !== Kx.toLowerCase() ? {
                        model: Kx
                      } : {})
                    } catch (xx) {
                      return {}
                    }
                  }(ox[0], vx),
                  px = function(xx, Ex) {
                    const Hx = xx[0];
                    if (!aH(Hx)) return xx;
                    try {
                      const Kx = Ex.intent && nP(Hx, "context"),
                        rx = Ex.model && nP(Hx, "llm_model");
                      if (!Kx && !rx) return xx;
                      const vx = dr({}, Hx);
                      return Kx && delete vx.context, rx && delete vx.llm_model, [vx, ...xx.slice(1)]
                    } catch (Ex) {
                      return xx
                    }
                  }(ox, vx);
                let hx;
                try {
                  hx = Hx.apply(this === rx ? xx : this, px)
                } catch (xx) {
                  throw Kx._captureToolCall(Ex, rx, cx, !0, Tx), xx
                }
                return (Px = hx) && "function" == typeof Px.then ? Promise.resolve(hx).then((xx => (Kx._captureToolCall(Ex, rx, cx, FP(xx), Tx), xx)), (xx => {
                  throw Kx._captureToolCall(Ex, rx, cx, !0, Tx), xx
                })) : (Kx._captureToolCall(Ex, rx, cx, FP(hx), Tx), hx);
                var Px
              }
            }), rx
          }
          _captureToolCall(xx, Ex, Hx, Kx, rx) {
            const vx = Date.now() - Hx.getTime();
            for (const Bx of xx.instances) {
              const ox = QP(Bx.config.capture_webmcp);
              if (ox) try {
                Bx.capture("$mcp_tool_call", dr(dr({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Ex.name,
                  $mcp_resource_name: Ex.name,
                  $mcp_tool_description: Ex.description,
                  $mcp_server_name: null == xH ? void 0 : xH.hostname,
                  $mcp_duration_ms: vx,
                  $mcp_is_error: Kx
                }, ox.intent && rx.intent ? {
                  $mcp_intent: rx.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), ox.model && rx.model ? {
                  $mcp_llm_model: rx.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Hx
                })
              } catch (xx) {
                continue
              }
            }
          }
        }
      };
    ip.__defaultExtensionClasses = dr({}, dr(dr(dr(dr(dr(dr(dr(dr(dr(dr(dr(dr(dr(dr({}, XP), qP), gP), VP), IP), lP), UP), yP), kP), MP), JP), eP), mP), LP));
    const OP = function() {
      vx.SDK_DIST_CHANNEL = "npm";
      const xx = np[Jp] = new ip;
      return function() {
        function xx() {
          xx.done || (xx.done = !0, kT = !1, UB(np, (function(xx) {
            xx._dom_loaded()
          })))
        }(null == sE ? void 0 : sE.addEventListener) ? "complete" === sE.readyState ? xx() : WB(sE, "DOMContentLoaded", xx, {
          capture: !1
        }): zE && IB.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), xx
    }()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);