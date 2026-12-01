export const id = 290;
export const ids = [290];
export const modules = {
  42249: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => NS,
      g: () => BX
    });
    const rx = "0.9.4",
      Kx = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: rx
      };
    var hx = Kx;
    const cx = "$early_access_features",
      Jx = "$active_feature_flags",
      tx = "$feature_flag_details",
      Sx = "$feature_flag_errors",
      Dx = "$feature_flag_evaluated_at",
      ox = "$feature_flag_request_id",
      ix = "$minimal_flag_called_events",
      Xx = "$enabled_feature_flags",
      Ix = "$stored_group_properties",
      jx = "$stored_person_properties",
      Nx = "$flag_call_reported",
      Ax = "$flag_call_reported_session_id",
      fx = "$feature_flag_payloads",
      Tx = "$override_feature_flags",
      ax = "$override_feature_flag_payloads",
      Px = "visibilitychange",
      zx = "$people_distinct_id",
      Wx = "distinct_id",
      Yx = "$device_id",
      Fx = "$device_model",
      ux = "__alias",
      dx = "__cmpns",
      Gx = "$fbc",
      bx = "$fbc_persistence",
      Mx = "$fbp",
      Qx = "$fbp_persistence",
      mx = "__timers",
      sx = "$autocapture_disabled_server_side",
      nx = "$heatmaps_enabled_server_side",
      lx = "$exception_capture_enabled_server_side",
      ex = "$error_tracking_suppression_rules",
      px = "$error_tracking_capture_extension_exceptions",
      Ex = "$web_vitals_enabled_server_side",
      Rx = "$dead_clicks_enabled_server_side",
      Ux = "$product_tours_enabled_server_side",
      qx = "$logs_capture_enabled_server_side",
      Lx = "$web_vitals_allowed_metrics",
      Vx = "$session_recording_remote_config",
      wx = "$session_recording_enabled_server_side",
      Bx = "$replay_sample_rate",
      Zx = "$replay_override_sampling",
      gx = "$replay_override_linked_flag",
      Cx = "$replay_override_url_trigger",
      kx = "$replay_override_event_trigger",
      yx = "$sesid",
      vx = "$session_is_sampled",
      xH = "$session_past_minimum_duration",
      HH = "$session_recording_url_trigger_activated_session",
      OH = "$session_recording_event_trigger_activated_session",
      rH = "$debug_first_full_snapshot_timestamp",
      KH = "$sess_rec_flush_size",
      hH = "$groups",
      cH = "$surveys",
      JH = "$surveys_loaded_at",
      tH = "$surveys_activated",
      SH = "$surveys_activated_session",
      DH = "$surveys_activated_timestamps",
      oH = "ph_product_tours",
      iH = "$product_tours_activated",
      XH = "$product_tours_activated_session",
      IH = "$conversations_widget_session_id",
      jH = "$conversations_ticket_id",
      NH = "$conversations_widget_state",
      AH = "$conversations_user_traits",
      fH = "$user_state",
      TH = "$client_session_props",
      aH = "$capture_rate_limit",
      PH = "$initial_campaign_params",
      zH = "$initial_referrer_info",
      WH = "$initial_person_info",
      YH = "$epp",
      FH = "$posthog_cookieless",
      uH = "$cookieless_mode",
      dH = "$sdk_debug_extensions_init_method",
      GH = "$sdk_debug_extensions_init_time_ms",
      bH = "$sdk_debug_recording_script_not_loaded",
      MH = "$sdk_debug_replay_stale_config",
      QH = "$sdk_debug_replay_event_trigger_status",
      mH = "$sdk_debug_replay_linked_flag_trigger_status",
      sH = "$sdk_debug_replay_matched_recording_trigger_groups",
      nH = "$sdk_debug_replay_pending_trigger_conditions",
      lH = "$sdk_debug_replay_remote_trigger_matching_config",
      eH = "$sdk_debug_replay_trigger_groups_count",
      pH = "$sdk_debug_replay_url_trigger_status",
      EH = "$session_recording_start_reason",
      RH = "PostHog loadExternalDependency extension not found.",
      UH = "anonymous",
      qH = "identified",
      LH = "identified_only",
      VH = "beforeunload",
      wH = "$pageview",
      BH = "$pageleave",
      ZH = "$identify",
      gH = "$groupidentify",
      CH = "u" > typeof window ? window : void 0,
      kH = "u" > typeof globalThis ? globalThis : CH,
      yH = null == kH ? void 0 : kH.navigator,
      vH = null == kH ? void 0 : kH.document,
      xO = null == kH ? void 0 : kH.location,
      HO = null == kH ? void 0 : kH.fetch,
      OO = (null == kH ? void 0 : kH.XMLHttpRequest) && "withCredentials" in new kH.XMLHttpRequest ? kH.XMLHttpRequest : void 0,
      rO = null == kH ? void 0 : kH.AbortController,
      KO = null == kH ? void 0 : kH.CompressionStream,
      hO = null == yH ? void 0 : yH.userAgent,
      cO = "undefined" != typeof globalThis ? globalThis : CH;
    cO && "undefined" == typeof self && (cO.self = cO), cO && "undefined" == typeof File && (cO.File = function() {});
    const JO = null != CH ? CH : {};
    var tO = function(xx) {
        return xx.AnonymousId = "anonymous_id", xx.DistinctId = "distinct_id", xx.Props = "props", xx.EnablePersonProcessing = "enable_person_processing", xx.PersonMode = "person_mode", xx.FeatureFlagDetails = "feature_flag_details", xx.FeatureFlags = "feature_flags", xx.FeatureFlagPayloads = "feature_flag_payloads", xx.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", xx.BootstrapFeatureFlags = "bootstrap_feature_flags", xx.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", xx.OverrideFeatureFlags = "override_feature_flags", xx.Queue = "queue", xx.AiQueue = "ai_queue", xx.AiCaptureQueue = "ai_capture_queue", xx.LogsQueue = "logs_queue", xx.OptedOut = "opted_out", xx.SessionId = "session_id", xx.SessionStartTimestamp = "session_start_timestamp", xx.SessionLastTimestamp = "session_timestamp", xx.PersonProperties = "person_properties", xx.GroupProperties = "group_properties", xx.InstalledAppBuild = "installed_app_build", xx.InstalledAppVersion = "installed_app_version", xx.SessionReplay = "session_replay", xx.PushRegistered = "push_registered", xx.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", xx.SurveyLastSeenDate = "survey_last_seen_date", xx.SurveysInProgress = "surveys_in_progress", xx.SurveysSeen = "surveys_seen", xx.Surveys = "surveys", xx.RemoteConfig = "remote_config", xx.FlagsEndpointWasHit = "flags_endpoint_was_hit", xx.DeviceId = "device_id", xx
      }({}),
      SO = function(xx) {
        return xx.GZipJS = "gzip-js", xx.Base64 = "base64", xx
      }({});
    const DO = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      oO = ["token"];

    function iO(xx, Hx) {
      return -1 !== xx.indexOf(Hx)
    }
    const XO = function(xx) {
        return xx.trim()
      },
      IO = function(xx) {
        return xx.replace(/^\$/, "")
      };

    function jO(xx) {
      var Hx;
      const Ox = [];
      return null !== (Hx = JSON.stringify(xx, (function(xx, Hx) {
        if ("bigint" == typeof Hx) return Hx.toString();
        if ("function" != typeof Hx && "symbol" != typeof Hx) {
          if (Hx instanceof Error) return {
            name: Hx.name,
            message: Hx.message,
            stack: Hx.stack
          };
          if (Hx && "object" == typeof Hx) {
            for (; Ox.length > 0 && Ox[Ox.length - 1] !== this;) Ox.pop();
            if (Ox.includes(Hx)) return "[Circular]";
            Ox.push(Hx)
          }
          return Hx
        }
      }))) && void 0 !== Hx ? Hx : "null"
    }
    const NO = Object.prototype,
      AO = NO.hasOwnProperty,
      fO = NO.toString,
      TO = Array.isArray || function(xx) {
        return "[object Array]" === fO.call(xx)
      },
      aO = xx => "function" == typeof xx,
      PO = xx => xx === Object(xx) && !TO(xx),
      zO = xx => {
        if (PO(xx)) {
          for (const Hx in xx)
            if (AO.call(xx, Hx)) return !1;
          return !0
        }
        return !1
      },
      WO = xx => void 0 === xx,
      YO = xx => "[object String]" == fO.call(xx),
      FO = xx => YO(xx) && 0 === xx.trim().length,
      uO = xx => null === xx,
      dO = xx => WO(xx) || uO(xx),
      GO = xx => "[object Number]" == fO.call(xx) && xx == xx,
      bO = xx => GO(xx) && xx > 0,
      MO = xx => "[object Boolean]" === fO.call(xx),
      QO = xx => iO(DO, xx),
      mO = xx => iO(oO, xx);

    function sO(xx) {
      return null === xx || "object" != typeof xx
    }

    function nO(xx, Hx) {
      return {}.toString.call(xx) === `[object ${Hx}]`
    }

    function lO(xx) {
      switch ({}.toString.call(xx)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return pO(xx, Error)
      }
    }

    function eO(xx) {
      return "u" > typeof Event && pO(xx, Event)
    }

    function pO(xx, Hx) {
      try {
        return xx instanceof Hx
      } catch (xx) {
        return !1
      }
    }
    const EO = [!0, "true", 1, "1", "yes"],
      RO = xx => iO(EO, xx),
      UO = [!1, "false", 0, "0", "no"];

    function qO(xx, Hx, Ox, rx, Kx, hx, cx) {
      try {
        var Jx = xx[hx](cx),
          tx = Jx.value
      } catch (xx) {
        return void Ox(xx)
      }
      Jx.done ? Hx(tx) : Promise.resolve(tx).then(rx, Kx)
    }

    function LO(xx) {
      return function() {
        var Hx = this,
          Ox = arguments;
        return new Promise((function(rx, Kx) {
          var hx = xx.apply(Hx, Ox);

          function cx(xx) {
            qO(hx, rx, Kx, cx, Jx, "next", xx)
          }

          function Jx(xx) {
            qO(hx, rx, Kx, cx, Jx, "throw", xx)
          }
          cx(void 0)
        }))
      }
    }
    const VO = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      wO = new Map,
      BO = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!xx) return !1;
        const Ox = function(xx, Hx) {
            let Ox = "";
            for (let rx = 0; Hx.length > rx; rx++) {
              const xx = Hx[rx];
              Ox += xx.length + ":" + xx
            }
            return xx.length + ":" + xx + "|" + Hx.length + ":" + Ox
          }(xx, Hx),
          rx = wO.get(Ox);
        if (void 0 !== rx) return rx;
        const Kx = xx.toLowerCase(),
          hx = VO.concat(Hx).some((xx => -1 !== Kx.indexOf(xx.toLowerCase())));
        return 256 > wO.size || wO.clear(), wO.set(Ox, hx), hx
      };

    function ZO(xx, Hx, Ox, rx, Kx) {
      return Hx > Ox && (rx.warn("min cannot be greater than max."), Hx = Ox), GO(xx) ? xx > Ox ? (rx.warn(" cannot be  greater than max: " + Ox + ". Using max value instead."), Ox) : Hx > xx ? (rx.warn(" cannot be less than min: " + Hx + ". Using min value instead."), Hx) : xx : (rx.warn(" must be a number. using max or fallback. max: " + Ox + ", fallback: " + Kx), ZO(null != Kx ? Kx : Ox, Hx, Ox, rx))
    }
    var gO = class {
      constructor(xx) {
        this._buckets = {}, this._onBucketRateLimited = xx._onBucketRateLimited, this._bucketSize = ZO(xx.bucketSize, 0, 100, xx._logger), this._refillRate = ZO(xx.refillRate, 0, this._bucketSize, xx._logger), this._refillInterval = ZO(xx.refillInterval, 0, 864e5, xx._logger)
      }
      _applyRefill(xx, Hx) {
        const Ox = Math.floor((Hx - xx.lastAccess) / this._refillInterval);
        Ox > 0 && (xx.tokens = Math.min(xx.tokens + Ox * this._refillRate, this._bucketSize), xx.lastAccess = xx.lastAccess + Ox * this._refillInterval)
      }
      consumeRateLimit(xx) {
        var Hx;
        const Ox = Date.now(),
          rx = String(xx);
        let Kx = this._buckets[rx];
        return Kx ? this._applyRefill(Kx, Ox) : (Kx = {
          tokens: this._bucketSize,
          lastAccess: Ox
        }, this._buckets[rx] = Kx), 0 === Kx.tokens || (Kx.tokens--, 0 === Kx.tokens && (null === (Hx = this._onBucketRateLimited) || void 0 === Hx || Hx.call(this, xx)), 0 === Kx.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const CO = "Mobile",
      kO = "Android",
      yO = "Tablet",
      vO = "Android Tablet",
      xr = "iPad",
      Hr = "Apple Watch",
      Or = "Safari",
      rr = "BlackBerry",
      Kr = "Samsung Internet",
      hr = "Chrome",
      cr = "Chrome iOS",
      Jr = "Internet Explorer",
      tr = "Internet Explorer Mobile",
      Sr = "Opera",
      Dr = "Microsoft Edge",
      or = "Firefox",
      ir = "Firefox iOS",
      Xr = "Nintendo",
      Ir = "PlayStation",
      jr = "Xbox",
      Nr = "Android Mobile",
      Ar = "Mobile Safari",
      fr = "Windows",
      Tr = "Windows Phone",
      ar = "Nokia",
      Pr = "Ouya",
      zr = "Generic " + CO.toLowerCase(),
      Wr = "Generic " + yO.toLowerCase(),
      Yr = "Konqueror",
      Fr = "Oculus Browser",
      ur = "Vivaldi",
      dr = "Yandex",
      Gr = "Whale",
      br = "DuckDuckGo",
      Mr = "Pale Moon",
      Qr = "Waterfox",
      mr = "Brave",
      sr = "Claude",
      nr = "Codex",
      lr = "ChatGPT",
      er = "Google Search App",
      pr = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Er = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Rr = new RegExp(jr, "i"),
      Ur = new RegExp("PlayStation \\w+", "i"),
      qr = new RegExp("Nintendo \\w+", "i"),
      Lr = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Vr = {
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
      wr = function(xx, Hx, Ox, rx) {
        Hx = Hx || "";
        const Kx = function(xx) {
          return (null == xx ? void 0 : xx.brave) ? mr : null
        }(Ox);
        return Kx || ((null == rx ? void 0 : rx.detectGoogleSearchApp) && iO(xx, "GSA/") ? er : iO(xx, " OPR/") && iO(xx, "Mini") ? "Opera Mini" : iO(xx, " OPR/") ? Sr : Lr.test(xx) ? rr : iO(xx, "IEMobile") || iO(xx, "WPDesktop") ? tr : iO(xx, "OculusBrowser") ? Fr : iO(xx, "SamsungBrowser") ? Kr : iO(xx, "Edge") || iO(xx, "Edg/") ? Dr : iO(xx, "Vivaldi/") ? ur : iO(xx, "YaBrowser/") ? dr : iO(xx, "Whale/") ? Gr : iO(xx, "DuckDuckGo/") || iO(xx, "Ddg/") ? br : iO(xx, "Claude/") ? sr : iO(xx, "Codex/") ? nr : iO(xx, "ChatGPT/") ? lr : iO(xx, "FBIOS") ? "Facebook Mobile" : iO(xx, "UCWEB") || iO(xx, "UCBrowser") ? "UC Browser" : iO(xx, "CriOS") ? cr : iO(xx, "CrMo") || iO(xx, hr) ? hr : iO(xx, kO) && iO(xx, Or) ? Nr : iO(xx, "FxiOS") ? ir : iO(xx.toLowerCase(), Yr.toLowerCase()) ? Yr : iO(xx, "Brave/") ? mr : ((xx, Hx) => Hx && iO(Hx, "Apple") || function(xx) {
          return iO(xx, Or) && !iO(xx, hr) && !iO(xx, kO)
        }(xx))(xx, Hx) ? iO(xx, CO) ? Ar : Or : iO(xx, "PaleMoon/") ? Mr : iO(xx, "Waterfox/") ? Qr : iO(xx, or) ? or : iO(xx, "MSIE") || iO(xx, "Trident/") ? Jr : iO(xx, "Gecko") ? or : "")
      },
      Br = {
        [tr]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Dr]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [hr]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [cr]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Or]: [pr],
        [Ar]: [pr],
        [Sr]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [or]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [ir]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Yr]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [rr]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), pr],
        [Nr]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Kr]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Fr]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [ur]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [dr]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Gr]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [mr]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [sr]: [Er],
        [nr]: [Er],
        [lr]: [Er],
        [br]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Mr]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Qr]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [er]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Jr]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Zr = function(xx, Hx, Ox, rx) {
        const Kx = wr(xx, Hx, Ox, rx),
          hx = Br[Kx];
        if (WO(hx)) return null;
        for (let cx = 0; hx.length > cx; cx++) {
          const Hx = xx.match(hx[cx]);
          if (Hx) return parseFloat(Hx[Hx.length - 2])
        }
        return null
      },
      gr = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), xx => [jr, xx && xx[1] || ""]],
        [new RegExp(Xr, "i"), [Xr, ""]],
        [new RegExp(Ir, "i"), [Ir, ""]],
        [Lr, [rr, ""]],
        [new RegExp(fr, "i"), (xx, Hx) => {
          if (/Phone/.test(Hx) || /WPDesktop/.test(Hx)) return [Tr, ""];
          if (new RegExp(CO).test(Hx) && !/IEMobile\b/.test(Hx)) return ["Windows Mobile", ""];
          const Ox = /Windows NT ([0-9.]+)/i.exec(Hx);
          if (Ox && Ox[1]) {
            let xx = Vr[Ox[1]] || "";
            return /arm/i.test(Hx) && (xx = "RT"), [fr, xx]
          }
          return [fr, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, xx => xx && xx[3] ? ["iOS", [xx[3], xx[4], xx[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, xx => {
          let Hx = "";
          return xx && xx.length >= 3 && (Hx = WO(xx[2]) ? xx[3] : xx[2]), ["watchOS", Hx]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), xx => xx && xx[2] ? [kO, [xx[2], xx[3], xx[4] || "0"].join(".")] : [kO, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, xx => {
          const Hx = ["Mac OS X", ""];
          return xx && xx[1] && (Hx[1] = [xx[1], xx[2], xx[3] || "0"].join(".")), Hx
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Cr = function(xx) {
        for (let Hx = 0; gr.length > Hx; Hx++) {
          const [Ox, rx] = gr[Hx], Kx = Ox.exec(xx), hx = Kx && (aO(rx) ? rx(Kx, xx) : rx);
          if (hx) return hx
        }
        return ["", ""]
      },
      kr = function(xx) {
        return qr.test(xx) ? Xr : Ur.test(xx) ? Ir : Rr.test(xx) ? jr : new RegExp(Pr, "i").test(xx) ? Pr : new RegExp("(Windows Phone|WPDesktop)", "i").test(xx) ? Tr : /iPad/.test(xx) ? xr : /iPod/.test(xx) ? "iPod Touch" : /iPhone/.test(xx) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(xx) ? Hr : Lr.test(xx) ? rr : /(kobo)\s(ereader|touch)/i.test(xx) ? "Kobo" : new RegExp(ar, "i").test(xx) ? ar : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(xx) || /(kf[a-z]+)( bui|\)).+silk\//i.test(xx) ? "Kindle Fire" : /(Android|ZTE)/i.test(xx) ? new RegExp(CO).test(xx) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(xx) || /pixel[\daxl ]{1,6}/i.test(xx) && !/pixel c/i.test(xx) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(xx) || /lmy47v/i.test(xx) && !/QTAQZ3/i.test(xx) ? kO : vO : new RegExp("(pda|Mobile)", "i").test(xx) ? zr : new RegExp(yO, "i").test(xx) && !new RegExp("Tablet pc", "i").test(xx) ? Wr : ""
      },
      yr = function(xx, Hx) {
        var Ox;
        const rx = kr(xx);
        return rx === xr || rx === vO || "Kobo" === rx || "Kindle Fire" === rx || rx === Wr ? yO : rx === Xr || rx === jr || rx === Ir || rx === Pr ? "Console" : rx === Hr ? "Wearable" : rx ? CO : "Android" === (null == Hx ? void 0 : Hx.userAgentDataPlatform) && (null !== (Ox = null == Hx ? void 0 : Hx.maxTouchPoints) && void 0 !== Ox ? Ox : 0) > 0 ? 600 > Math.min(null !== (Kx = null == Hx ? void 0 : Hx.screenWidth) && void 0 !== Kx ? Kx : 0, null !== (hx = null == Hx ? void 0 : Hx.screenHeight) && void 0 !== hx ? hx : 0) / (null !== (cx = null == Hx ? void 0 : Hx.devicePixelRatio) && void 0 !== cx ? cx : 1) ? CO : yO : "Desktop";
        var Kx, hx, cx
      },
      vr = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      xK = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", vr],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", vr],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", vr],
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
      HK = "[Truncated]",
      OK = "[Unserializable]";

    function rK(xx) {
      let Hx = "";
      for (let Ox = 0; xx.length > Ox; Ox++) {
        const rx = xx.charCodeAt(Ox);
        if (55296 > rx || rx > 56319) Hx += 56320 > rx || rx > 57343 ? xx[Ox] : "\ufffd";
        else {
          const rx = xx.charCodeAt(Ox + 1);
          56320 > rx || rx > 57343 ? Hx += "\ufffd" : (Hx += xx[Ox] + xx[Ox + 1], Ox++)
        }
      }
      return Hx
    }

    function KK(xx, Hx) {
      if (!Hx) return xx;
      let Ox = [];
      try {
        Ox = Object.keys(Hx)
      } catch (xx) {
        Ox = []
      }
      for (const rx of Ox) {
        let Ox;
        try {
          Ox = Hx[rx]
        } catch (xx) {
          Ox = OK
        }
        Object.defineProperty(xx, rx, {
          value: Ox,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return xx
    }
    Date, Date;
    const hK = 3e5;
    var cK = class {
      record(xx) {
        if ("too-large" === xx.kind) return;
        if ("retry-later" !== xx.kind) return void this.reset();
        if (!xx.retryAfterMs) return;
        const Hx = this.isOpen(),
          Ox = Date.now(),
          rx = Math.min(xx.retryAfterMs, hK);
        if (!Hx) return this._installedAt = Ox, void(this._until = Ox + rx);
        this._until = Math.max(this._until, Math.min(Ox + rx, this._installedAt + hK))
      }
      remainingMs() {
        const xx = Date.now();
        if (this._installedAt - 5e3 > xx) return this.reset(), 0;
        const Hx = Math.min(hK, Math.max(0, this._until - xx));
        return 0 === Hx && this.reset(), Hx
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
    const JK = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function tK(xx, Hx) {
      return "string" == typeof(Ox = xx) && JK.test(Ox) ? xx : Hx();
      var Ox
    }

    function SK(xx, Hx) {
      const Ox = new Error(Hx);
      try {
        Object.defineProperty(Ox, "name", {
          value: xx,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (xx) {}
      return Ox
    }

    function DK(xx) {
      return xx ? xx.split("#")[0] : xx
    }

    function oK(xx) {
      try {
        return xx()
      } catch (xx) {
        return
      }
    }

    function iK(xx, Hx) {
      const Ox = setTimeout(xx, Hx);
      return null != Ox && Ox.unref && (null == Ox || Ox.unref()), Ox
    }

    function XK(xx, Hx, Ox) {
      return IK.apply(this, arguments)
    }

    function IK() {
      return (IK = LO((function*(xx, Hx, Ox) {
        let rx;
        try {
          return yield Promise.race([xx, new Promise(((xx, Kx) => {
            rx = iK((() => {
              try {
                null == Ox || Ox(), xx()
              } catch (xx) {
                Kx(xx)
              }
            }), Hx)
          }))])
        } finally {
          clearTimeout(rx)
        }
      }))).apply(this, arguments)
    }

    function jK(xx) {
      return jK = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, jK(xx)
    }

    function NK(xx, Hx, Ox) {
      return (Hx = function(xx) {
        var Hx = function(xx) {
          if ("object" != jK(xx) || !xx) return xx;
          var Hx = xx[Symbol.toPrimitive];
          if (void 0 !== Hx) {
            var Ox = Hx.call(xx, "string");
            if ("object" != jK(Ox)) return Ox;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(xx)
        }(xx);
        return "symbol" == jK(Hx) ? Hx : Hx + ""
      }(Hx)) in xx ? Object.defineProperty(xx, Hx, {
        value: Ox,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Hx] = Ox, xx
    }

    function AK(xx, Hx) {
      var Ox = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var rx = Object.getOwnPropertySymbols(xx);
        Hx && (rx = rx.filter((function(Hx) {
          return Object.getOwnPropertyDescriptor(xx, Hx).enumerable
        }))), Ox.push.apply(Ox, rx)
      }
      return Ox
    }

    function fK(xx) {
      for (var Hx = 1; arguments.length > Hx; Hx++) {
        var Ox = null != arguments[Hx] ? arguments[Hx] : {};
        Hx % 2 ? AK(Object(Ox), !0).forEach((function(Hx) {
          NK(xx, Hx, Ox[Hx])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : AK(Object(Ox)).forEach((function(Hx) {
          Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
        }))
      }
      return xx
    }
    let TK, aK, PK, zK;

    function WK(xx) {
      var Hx;
      const Ox = globalThis._posthogChunkIds,
        rx = globalThis._debugIds;
      if (!Ox && !rx) return;
      const Kx = Ox ? Object.keys(Ox) : [],
        hx = rx ? Object.keys(rx) : [];
      if (zK && YK(Ox, Kx, aK) && YK(rx, hx, PK)) return zK;
      aK = Ox ? fK({}, Ox) : void 0, PK = rx ? fK({}, rx) : void 0, zK = {}, null !== (Hx = TK) && void 0 !== Hx || (TK = {});
      const cx = (Hx, Ox) => {
        for (const Kx of Hx) {
          const Hx = Ox[Kx];
          if (!Hx) continue;
          const hx = null == TK ? void 0 : TK[Kx];
          if (hx) {
            zK[hx] = Hx;
            continue
          }
          const cx = xx(Kx);
          for (let xx = cx.length - 1; xx >= 0; xx--) {
            var rx;
            const Ox = null === (rx = cx[xx]) || void 0 === rx ? void 0 : rx.filename;
            if (Ox) {
              zK[Ox] = Hx, TK[Kx] = Ox;
              break
            }
          }
        }
      };
      return rx && cx(hx, rx), Ox && cx(Kx, Ox), zK
    }

    function YK(xx, Hx, Ox) {
      return xx && Ox ? Hx.length === Object.keys(Ox).length && Hx.every((Hx => xx[Hx] === Ox[Hx])) : xx === Ox
    }
    var FK = class {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = xx, this.stackParser = Hx, this.modifiers = Ox
      }
      buildFromUnknown(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ox = Hx && Hx.mechanism || {
            handled: !0,
            type: "generic"
          },
          rx = this.buildCoercingContext(Ox, Hx, 0).apply(xx),
          Kx = this.buildParsingContext(Hx),
          hx = this.parseStacktrace(rx, Kx);
        return {
          $exception_list: this.convertToExceptionList(hx, Ox),
          $exception_level: "error"
        }
      }
      modifyFrames(xx) {
        var Hx = this;
        return LO((function*() {
          for (const Ox of xx) Ox.stacktrace && Ox.stacktrace.frames && TO(Ox.stacktrace.frames) && (Ox.stacktrace.frames = yield Hx.applyModifiers(Ox.stacktrace.frames));
          return xx
        }))()
      }
      coerceFallback(xx) {
        var Hx;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Hx = xx.syntheticException) || void 0 === Hx ? void 0 : Hx.stack,
          synthetic: !0
        }
      }
      parseStacktrace(xx, Hx) {
        var Ox;
        let rx, Kx;
        if (null != xx.cause && (rx = this.parseStacktrace(xx.cause, Hx)), "" != xx.stack && null != xx.stack) try {
          Kx = this.applyChunkIds(this.stackParser(xx.stack, xx.synthetic ? Hx.skipFirstLines : 0), Hx.chunkIdMap)
        } catch (xx) {}
        return fK(fK({}, xx), {}, {
          cause: rx,
          stack: Kx,
          errors: null === (Ox = xx.errors) || void 0 === Ox ? void 0 : Ox.map((xx => this.parseStacktrace(xx, Hx)))
        })
      }
      applyChunkIds(xx, Hx) {
        return xx.map((xx => (xx.filename && Hx && (xx.chunk_id = Hx[xx.filename]), xx)))
      }
      applyCoercers(xx, Hx) {
        for (const Ox of this.coercers)
          if (Ox.match(xx)) return Ox.coerce(xx, Hx);
        return this.coerceFallback(Hx)
      }
      applyModifiers(xx) {
        var Hx = this;
        return LO((function*() {
          let Ox = xx;
          for (const xx of Hx.modifiers) Ox = yield xx(Ox);
          return Ox
        }))()
      }
      convertToExceptionList(xx, Hx) {
        const Ox = [],
          rx = (xx, Kx, hx) => {
            var cx;
            const Jx = Ox.length,
              tx = void 0 === Kx ? fK(fK({
                type: "string" == typeof Hx.type && Hx.type.length > 0 ? Hx.type : "generic"
              }, "boolean" == typeof Hx.handled ? {
                handled: Hx.handled
              } : void 0 === Hx.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Hx.synthetic ? Hx.synthetic : xx.synthetic,
                exception_id: Jx
              }) : {
                type: "chained",
                source: hx,
                synthetic: xx.synthetic,
                exception_id: Jx,
                parent_id: Kx
              },
              Sx = {
                type: xx.type,
                value: xx.value,
                mechanism: tx
              };
            xx.stack && (Sx.stacktrace = {
              type: "raw",
              frames: xx.stack
            }), Ox.push(Sx), xx.cause && rx(xx.cause, Jx, "cause");
            for (const Hx of null !== (cx = xx.errors) && void 0 !== cx ? cx : []) rx(Hx, Jx, "member")
          };
        return rx(xx), Ox
      }
      buildParsingContext(xx) {
        var Hx;
        return {
          chunkIdMap: WK(this.stackParser),
          skipFirstLines: null !== (Hx = xx.skipFirstLines) && void 0 !== Hx ? Hx : 1
        }
      }
      getAggregateErrors(xx) {
        try {
          if (lO(xx)) {
            let Ox = Object.getPrototypeOf(xx);
            for (let rx = 0; Ox && 100 > rx; rx++) {
              var Hx;
              const rx = null === (Hx = Object.getOwnPropertyDescriptor(Ox, "constructor")) || void 0 === Hx ? void 0 : Hx.value;
              if ("function" == typeof rx && "AggregateError" === rx.name) {
                const Hx = xx.errors;
                return TO(Hx) ? Hx : void 0
              }
              Ox = Object.getPrototypeOf(Ox)
            }
          }
        } catch (xx) {}
      }
      buildCoercingContext(xx, Hx) {
        var Ox = this;
        let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Kx = 0,
          hx = 0,
          cx = !1;
        const Jx = new Set,
          tx = [],
          Sx = {},
          Dx = function(xx, Hx) {
            let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Dx = ox(Hx, rx),
              ix = Dx.apply;
            if (Dx.apply = Hx => {
                tx.push(xx);
                try {
                  return ix(Hx)
                } finally {
                  tx.pop()
                }
              }, rx > 4 || rx > 0 && -1 !== tx.indexOf(xx)) return Ox.coerceFallback(Dx);
            const Xx = "object" == typeof xx && null !== xx || "function" == typeof xx;
            if (0 === rx && Kx >= 50 || Xx && Jx.has(xx)) return;
            Xx && Jx.add(xx), 0 === rx && Kx++;
            const Ix = Ox.getAggregateErrors(xx);
            let jx, Nx;
            cx || (cx = !!Ix);
            try {
              if (jx = Ox.applyCoercers(xx, Dx), !jx) throw Sx
            } catch (xx) {
              if (xx === Sx) return void(0 === rx && Kx--);
              if (!cx) throw xx;
              jx = Ox.coerceFallback(Dx)
            }
            if (!Ix || Kx >= 50) return jx;
            try {
              Nx = Ix.length
            } catch (xx) {
              return jx
            }
            if (!Number.isInteger(Nx) || 0 > Nx || Nx > 4294967295) return jx;
            const Ax = [];
            for (let cx = 0; 50 > Kx && 1e3 > hx && Nx > cx; cx++) {
              let rx;
              hx++;
              try {
                rx = Dx.next(Ix[cx])
              } catch (xx) {
                Kx++, rx = Ox.coerceFallback(ox(Hx + 1))
              }
              rx && Ax.push(rx)
            }
            return fK(fK({}, jx), {}, {
              errors: Ax
            })
          },
          ox = function(Ox) {
            let rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return fK(fK({}, Hx), {}, {
              syntheticException: 0 == Ox ? Hx.syntheticException : void 0,
              mechanism: 0 == Ox ? xx : {},
              apply(xx) {
                const Hx = Dx(xx, Ox, rx + 1);
                if (!Hx) throw Sx;
                return Hx
              },
              next: xx => Dx(xx, Ox + 1)
            })
          },
          ix = ox(rx);
        return fK(fK({}, ix), {}, {
          apply: xx => {
            var Hx;
            return null !== (Hx = Dx(xx, rx)) && void 0 !== Hx ? Hx : this.coerceFallback(ix)
          }
        })
      }
    };
    const uK = /^([a-z][a-z0-9.+-]+):/i,
      dK = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function GK(xx) {
      if (!xx || "<anonymous>" === xx) return !1;
      const Hx = uK.exec(xx);
      return !Hx || dK.includes(Hx[1].toLowerCase())
    }

    function bK(xx, Hx, Ox, rx, Kx) {
      const hx = {
        platform: xx,
        filename: Hx,
        function: "<anonymous>" === Ox ? "?" : Ox,
        in_app: GK(Hx)
      };
      return WO(rx) || (hx.lineno = rx), WO(Kx) || (hx.colno = Kx), hx
    }
    const MK = (xx, Hx) => {
        const Ox = -1 !== xx.indexOf("safari-extension"),
          rx = -1 !== xx.indexOf("safari-web-extension");
        return Ox || rx ? [-1 !== xx.indexOf("@") ? xx.split("@")[0] : "?", Ox ? `safari-extension:${Hx}` : `safari-web-extension:${Hx}`] : [xx, Hx]
      },
      QK = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      mK = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      sK = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      nK = (xx, Hx) => {
        const Ox = QK.exec(xx);
        if (Ox) {
          const [, xx, rx, Kx] = Ox;
          return bK(Hx, xx, "?", +rx, +Kx)
        }
        const rx = mK.exec(xx);
        if (rx) {
          if (rx[2] && 0 === rx[2].indexOf("eval")) {
            const xx = sK.exec(rx[2]);
            xx && (rx[2] = xx[1], rx[3] = xx[2], rx[4] = xx[3])
          }
          const [xx, Ox] = MK(rx[1] || "?", rx[2]);
          return bK(Hx, Ox, xx, rx[3] ? +rx[3] : void 0, rx[4] ? +rx[4] : void 0)
        }
      },
      lK = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      eK = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      pK = (xx, Hx) => {
        const Ox = lK.exec(xx);
        if (Ox) {
          if (Ox[3] && Ox[3].indexOf(" > eval") > -1) {
            const xx = eK.exec(Ox[3]);
            xx && (Ox[1] = Ox[1] || "eval", Ox[3] = xx[1], Ox[4] = xx[2], Ox[5] = "")
          }
          let xx = Ox[3],
            rx = Ox[1] || "?";
          return [rx, xx] = MK(rx, xx), bK(Hx, xx, rx, Ox[4] ? +Ox[4] : void 0, Ox[5] ? +Ox[5] : void 0)
        }
      },
      EK = /\(error: (.*)\)/;

    function RK(xx, Hx) {
      return xx.filename === Hx.filename && xx.function === Hx.function && xx.module === Hx.module && xx.lineno === Hx.lineno && xx.colno === Hx.colno
    }

    function UK(xx) {
      for (let Hx = 1; 10 >= Hx; Hx++) {
        const Ox = xx.length - 2 * Hx;
        if (0 > Ox) break;
        let rx = !0;
        for (let Kx = 0; Hx > Kx; Kx++)
          if (!RK(xx[Ox + Kx], xx[Ox + Hx + Kx])) {
            rx = !1;
            break
          } if (rx) {
          for (let rx = 0; Hx > rx; rx++) xx[Ox + rx] = xx[Ox + Hx + rx];
          return xx.length = Ox + Hx, {
            start: Ox,
            length: Hx
          }
        }
      }
    }

    function qK(xx, Hx) {
      const Ox = Hx.start + Hx.length,
        rx = VK(xx, Hx);
      rx && xx.splice(Ox + rx === xx.length ? Ox : Hx.start, rx)
    }

    function LK(xx, Hx) {
      let Ox = Hx.start;
      for (; Ox > 0 && RK(xx[Ox - 1], xx[Ox - 1 + Hx.length]);) Ox--;
      return Hx.start - Ox
    }

    function VK(xx, Hx) {
      const Ox = Hx.start + Hx.length;
      let rx = Ox;
      for (; xx.length > rx && RK(xx[rx], xx[rx - Hx.length]);) rx++;
      return rx - Ox
    }

    function wK(xx, Hx) {
      const Ox = Hx[0];
      let rx = xx.length - (Ox ? LK(xx, Ox) : 0);
      for (const Kx of Hx) rx -= VK(xx, Kx);
      return rx
    }

    function BK(xx, Hx, Ox) {
      for (let rx = 0; xx.length > rx; rx++) {
        const Kx = xx[(Hx + rx) % xx.length],
          hx = xx[(Ox + rx) % xx.length];
        if (Kx !== hx) return hx > Kx
      }
      return !1
    }
    var ZK = class {
        match(xx) {
          return this.isDOMException(xx) || this.isDOMError(xx)
        }
        coerce(xx, Hx) {
          const Ox = YO(xx.stack);
          return {
            type: this.getType(xx),
            value: this.getValue(xx),
            stack: Ox ? xx.stack : void 0,
            cause: xx.cause ? Hx.next(xx.cause) : void 0,
            synthetic: !1
          }
        }
        getType(xx) {
          return this.isDOMError(xx) ? "DOMError" : "DOMException"
        }
        getValue(xx) {
          const Hx = xx.name || (this.isDOMError(xx) ? "DOMError" : "DOMException");
          return xx.message ? `${Hx}: ${xx.message}` : Hx
        }
        isDOMException(xx) {
          return nO(xx, "DOMException")
        }
        isDOMError(xx) {
          return nO(xx, "DOMError")
        }
      },
      gK = class {
        match(xx) {
          return lO(xx)
        }
        coerce(xx, Hx) {
          var Ox;
          const rx = this.getStack(xx),
            Kx = void 0 === rx ? null === (Ox = Hx.syntheticException) || void 0 === Ox ? void 0 : Ox.stack : void 0,
            hx = !!Kx;
          return {
            type: this.getType(xx),
            value: this.getMessage(xx, Hx),
            stack: null != rx ? rx : Kx,
            cause: xx.cause ? Hx.next(xx.cause) : void 0,
            synthetic: hx
          }
        }
        getType(xx) {
          return xx.name || xx.constructor.name
        }
        getMessage(xx, Hx) {
          const Ox = xx.message;
          return String(Ox.error && "string" == typeof Ox.error.message ? Ox.error.message : Ox)
        }
        getStack(xx) {
          try {
            const Hx = xx.stacktrace;
            if ("string" == typeof Hx && Hx.length > 0) return Hx;
            const Ox = xx.stack;
            return "string" == typeof Ox && Ox.length > 0 ? Ox : void 0
          } catch (xx) {
            return
          }
        }
      },
      CK = class {
        match(xx) {
          return !!nO(xx, "ErrorEvent") && (null != xx.error || this._hasUsableMessage(xx))
        }
        coerce(xx, Hx) {
          var Ox;
          if (null != xx.error) return Hx.apply(xx.error);
          const rx = Hx.apply(xx.message);
          return fK(fK({}, rx), {}, {
            stack: null !== (Ox = this._buildLocationStack(xx)) && void 0 !== Ox ? Ox : rx.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(xx) {
          return YO(xx.message) && xx.message.length > 0
        }
        _buildLocationStack(xx) {
          var Hx, Ox;
          const rx = xx,
            Kx = null !== (Hx = rx.lineno) && void 0 !== Hx ? Hx : 0,
            hx = null !== (Ox = rx.colno) && void 0 !== Ox ? Ox : 0;
          if (YO(rx.filename) && 0 !== rx.filename.length && 0 !== Kx) return `Error\n    at ${rx.filename}:${Kx}:${hx}`
        }
      };
    const kK = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var yK = class {
      match(xx) {
        return "string" == typeof xx
      }
      coerce(xx, Hx) {
        var Ox;
        const [rx, Kx] = this.getInfos(xx);
        return {
          type: null != rx ? rx : "Error",
          value: null != Kx ? Kx : xx,
          stack: null === (Ox = Hx.syntheticException) || void 0 === Ox ? void 0 : Ox.stack,
          synthetic: !0
        }
      }
      getInfos(xx) {
        let Hx = "Error",
          Ox = xx;
        const rx = xx.match(kK);
        return rx && (Hx = rx[1], Ox = rx[2]), [Hx, Ox]
      }
    };
    const vK = ["fatal", "error", "warning", "log", "info", "debug"];

    function xh(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Ox = Object.keys(xx);
      if (Ox.sort(), !Ox.length) return "[object has no keys]";
      for (let rx = Ox.length; rx > 0; rx--) {
        const xx = Ox.slice(0, rx).join(", ");
        if (Hx >= xx.length) return rx === Ox.length ? xx : xx.length > Hx ? `${xx.slice(0,Hx)}...` : xx
      }
      return ""
    }
    var Hh = class {
        match(xx) {
          return "object" == typeof xx && null !== xx
        }
        coerce(xx, Hx) {
          var Ox, rx;
          const Kx = this.getErrorPropertyFromObject(xx);
          return Kx ? Hx.apply(Kx) : {
            type: this.getType(xx),
            value: this.getValue(xx),
            stack: null !== (Ox = this.getStack(xx)) && void 0 !== Ox ? Ox : null === (rx = Hx.syntheticException) || void 0 === rx ? void 0 : rx.stack,
            level: this.isSeverityLevel(xx.level) ? xx.level : "error",
            synthetic: !0
          }
        }
        getType(xx) {
          if (eO(xx)) return xx.constructor.name;
          const Hx = "name" in xx ? xx.name : void 0;
          return YO(Hx) && !FO(Hx) ? Hx : "Error"
        }
        getValue(xx) {
          if ("name" in xx && "string" == typeof xx.name) {
            let Hx = `'${xx.name}' captured as exception`;
            return "message" in xx && "string" == typeof xx.message && (Hx += ` with message: '${xx.message}'`), Hx
          }
          if ("message" in xx && "string" == typeof xx.message) return xx.message;
          const Hx = this.getObjectClassName(xx);
          return `${Hx&&"Object"!==Hx?`'${Hx}'`:"Object"} captured as exception with keys: ${xh(xx)}`
        }
        isSeverityLevel(xx) {
          return YO(xx) && !FO(xx) && vK.indexOf(xx) >= 0
        }
        getStack(xx) {
          try {
            return YO(xx.stacktrace) && xx.stacktrace.length > 0 ? xx.stacktrace : YO(xx.stack) && xx.stack.length > 0 ? xx.stack : void 0
          } catch (xx) {
            return
          }
        }
        getErrorPropertyFromObject(xx) {
          for (const Hx in xx)
            if ({}.hasOwnProperty.call(xx, Hx)) {
              const Ox = xx[Hx];
              if (lO(Ox)) return Ox
            }
        }
        getObjectClassName(xx) {
          try {
            const Hx = Object.getPrototypeOf(xx);
            return Hx ? Hx.constructor.name : void 0
          } catch (xx) {
            return
          }
        }
      },
      Oh = class {
        match(xx) {
          return eO(xx)
        }
        coerce(xx, Hx) {
          var Ox;
          const rx = xx.constructor.name;
          return {
            type: rx,
            value: `${rx} captured as exception with keys: ${xh(xx)}`,
            stack: null === (Ox = Hx.syntheticException) || void 0 === Ox ? void 0 : Ox.stack,
            synthetic: !0
          }
        }
      },
      rh = class {
        match(xx) {
          return sO(xx)
        }
        coerce(xx, Hx) {
          var Ox;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(xx)}`,
            stack: null === (Ox = Hx.syntheticException) || void 0 === Ox ? void 0 : Ox.stack,
            synthetic: !0
          }
        }
      },
      Kh = class {
        match(xx) {
          return nO(xx, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(xx)
        }
        isCustomEventWrappingRejection(xx) {
          if (!eO(xx)) return !1;
          try {
            const Hx = xx.detail;
            return null != Hx && "object" == typeof Hx && "reason" in Hx
          } catch (xx) {
            return !1
          }
        }
        coerce(xx, Hx) {
          var Ox;
          const rx = this.getUnhandledRejectionReason(xx);
          return sO(rx) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(rx)}`,
            stack: null === (Ox = Hx.syntheticException) || void 0 === Ox ? void 0 : Ox.stack,
            synthetic: !0
          } : Hx.apply(rx)
        }
        getUnhandledRejectionReason(xx) {
          try {
            if ("reason" in xx) return xx.reason;
            if ("detail" in xx && null != xx.detail && "object" == typeof xx.detail && "reason" in xx.detail) return xx.detail.reason
          } catch (xx) {}
          return xx
        }
      };
    const hh = "$message",
      ch = "$timestamp",
      Jh = new Set([hh, ch]),
      th = {
        enabled: !0,
        max_bytes: 32768
      };

    function Sh(xx) {
      var Hx;
      return xx ? {
        enabled: null !== (Hx = xx.enabled) && void 0 !== Hx ? Hx : th.enabled,
        max_bytes: oh(xx.max_bytes, th.max_bytes)
      } : fK({}, th)
    }
    var Dh = class {
      constructor(xx) {
        this._entries = [], this._totalBytes = 0, this._config = Sh(xx)
      }
      setConfig(xx) {
        this._config = Sh(xx), this._trimToMaxBytes()
      }
      add(xx) {
        const Hx = function(xx) {
          let Hx;
          try {
            Hx = jO(xx)
          } catch (xx) {
            return
          }
          try {
            const xx = JSON.parse(Hx);
            if (!PO(xx)) return;
            const Ox = xx,
              rx = Ox[hh],
              Kx = Ox[ch];
            if (!YO(rx) || 0 === rx.trim().length) return;
            if (!YO(Kx) && !GO(Kx)) return;
            return {
              step: Ox,
              json: Hx
            }
          } catch (xx) {
            return
          }
        }(xx);
        if (!Hx) return;
        const Ox = function(xx) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(xx).length;
          const Hx = encodeURIComponent(xx);
          let Ox = 0;
          for (let rx = 0; Hx.length > rx; rx++) "%" === Hx[rx] ? (Ox += 1, rx += 2) : Ox += 1;
          return Ox
        }(Hx.json);
        Ox > this._config.max_bytes || (this._entries.push({
          step: Hx.step,
          bytes: Ox
        }), this._totalBytes += Ox, this._trimToMaxBytes())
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

    function oh(xx, Hx) {
      if (!GO(xx) || 1 / 0 === xx || -1 / 0 === xx) return Hx;
      const Ox = Math.floor(xx);
      return 0 > Ox ? Hx : Ox
    }
    const ih = xx => {
      if ("string" != typeof xx) return xx;
      try {
        return JSON.parse(xx)
      } catch (Kx) {
        return xx
      }
    };

    function Xh(xx) {
      return "string" == typeof xx || xx
    }

    function Ih(xx) {
      return "string" == typeof xx ? xx : void 0
    }
    const jh = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Nh = "NativeGzipValidationError",
      Ah = xx => xx.length >= 2 && 31 === xx[0] && 139 === xx[1],
      fh = (xx, Hx) => xx === SO.GZipJS || Hx === SO.GZipJS || "gzip" === Hx,
      Th = xx => !(!xx || "object" != typeof xx) && "NotReadableError" === ("name" in xx ? String(xx.name) : "");
    let ah;
    const Ph = xx => {
        throw SK(Nh, `Native gzip produced invalid output: ${xx}`)
      },
      zh = (Wh = LO((function*(xx, Hx) {
        18 > xx.size && Ph("too-short");
        const Ox = new Uint8Array(yield xx.slice(0, 10).arrayBuffer());
        Ah(Ox) && 8 === Ox[2] || Ph("invalid-header");
        const rx = new DataView(yield xx.slice(xx.size - 8).arrayBuffer());
        rx.getUint32(0, !0) !== (xx => {
          const Hx = (() => {
            if (ah) return ah;
            ah = [];
            for (let xx = 0; 256 > xx; xx++) {
              let Hx = xx;
              for (let xx = 0; 8 > xx; xx++) Hx = 1 & Hx ? 3988292384 ^ Hx >>> 1 : Hx >>> 1;
              ah[xx] = Hx >>> 0
            }
            return ah
          })();
          let Ox = 4294967295;
          for (let rx = 0; xx.length > rx; rx++) Ox = Hx[255 & (Ox ^ xx[rx])] ^ Ox >>> 8;
          return (4294967295 ^ Ox) >>> 0
        })(Hx) && Ph("invalid-crc");
        const Kx = Hx.length >>> 0;
        rx.getUint32(4, !0) !== Kx && Ph("invalid-size")
      })), function(xx, Hx) {
        return Wh.apply(this, arguments)
      });
    var Wh;

    function Yh() {
      return Yh = LO((function*(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Hx = (new TextEncoder).encode(xx),
            Ox = new globalThis.CompressionStream("gzip"),
            Kx = Ox.writable.getWriter(),
            hx = Kx.write(Hx).then((() => Kx.close())).catch((rx = LO((function*(xx) {
              try {
                yield Kx.abort(xx)
              } catch (xx) {}
              throw xx
            })), function(xx) {
              return rx.apply(this, arguments)
            })),
            cx = new Response(Ox.readable).blob(),
            [Jx] = yield Promise.all([cx, hx]);
          return yield zh(Jx, Hx), Jx
        } catch (xx) {
          if (null == Ox ? void 0 : Ox.rethrow) throw xx;
          return Hx && console.error("Failed to gzip compress data", xx), null
        }
        var rx
      })), Yh.apply(this, arguments)
    }

    function Fh(xx, Hx) {
      if (null == xx) return {};
      var Ox, rx, Kx = function(xx, Hx) {
        if (null == xx) return {};
        var Ox = {};
        for (var rx in xx)
          if ({}.hasOwnProperty.call(xx, rx)) {
            if (Hx.includes(rx)) continue;
            Ox[rx] = xx[rx]
          } return Ox
      }(xx, Hx);
      if (Object.getOwnPropertySymbols) {
        var hx = Object.getOwnPropertySymbols(xx);
        for (rx = 0; hx.length > rx; rx++) Hx.includes(Ox = hx[rx]) || {}.propertyIsEnumerable.call(xx, Ox) && (Kx[Ox] = xx[Ox])
      }
      return Kx
    }
    const uh = "[redacted]",
      dh = /^[A-Za-z0-9+/\n\r]+=*$/,
      Gh = /^[A-Za-z0-9_-]+={0,2}$/,
      bh = /[-_]/,
      Mh = /^data:[^,\s]*;base64,/i,
      Qh = /^[A-Za-z0-9+/_-]+={0,2}$/,
      mh = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      sh = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      nh = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      lh = /[\s<>"]/,
      eh = new RegExp(nh.source, "i"),
      ph = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Eh = new RegExp(`^${ph.source}`, "i"),
      Rh = new RegExp(ph.source, "gi"),
      Uh = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      qh = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Lh = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      Vh = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      wh = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      Bh = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Zh = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      gh = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Ch = /\d+/g,
      kh = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      yh = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function vh(xx) {
      return function(xx) {
        return sh.test(xx)
      }(xx) || Uh.test(xx) || qh.test(xx)
    }

    function xc(xx) {
      return xx.split("&", 129).length > 128
    }

    function Hc(xx, Hx, Ox) {
      return vh(xx) || Hx.includes(";") && function(xx) {
        return xx.split(";").some((xx => vh(xx.split("=", 1)[0])))
      }(Hx) ? uh : eh.test(Hx) ? Ox ? Jc(Hx, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : uh : Hx
    }

    function Oc(xx, Hx) {
      const Ox = new URLSearchParams;
      let rx = !1,
        Kx = !1;
      for (const [hx, cx] of new URLSearchParams(xx)) {
        const xx = tc(hx),
          Jx = tc(cx);
        rx || (rx = xx !== hx || Jx !== cx);
        const tx = Hc(xx, Jx, Hx);
        rx || (rx = tx !== Jx), Kx = vh(xx) || tx !== Jx, Ox.append(xx, tx)
      }
      return {
        changed: rx,
        lastFieldSensitive: Kx,
        serialized: Ox.toString()
      }
    }

    function rc(xx, Hx) {
      if (!xx.includes("=")) return {
        value: Kc(xx, Hx),
        lastFieldSensitive: !1
      };
      const Ox = Oc(xx, Hx);
      return {
        value: Ox.changed ? Ox.serialized : xx,
        lastFieldSensitive: Ox.lastFieldSensitive
      }
    }

    function Kc(xx, Hx) {
      return Hx ? Jc(xx, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : eh.test(xx) ? uh : xx
    }

    function hc(xx, Hx, Ox) {
      return "#" === xx ? !Hx.fragment && (Hx.fragment = !0) : "?" === xx && (Hx.fragment ? "=" !== Ox && !Hx.fragmentQuery && (Hx.fragmentQuery = !0) : !Hx.query && (Hx.query = !0))
    }

    function cc(xx, Hx) {
      var Ox;
      if (xx.length > 8192 && Eh.test(xx)) return uh;
      const {
        address: rx,
        suffix: Kx
      } = Hx.stripPunctuation ? function(xx) {
        let Hx = xx.length;
        for (; Hx > 0 && ".,;:!?)]}'".includes(xx[Hx - 1]);) Hx--;
        return {
          address: xx.slice(0, Hx),
          suffix: xx.slice(Hx)
        }
      }(xx) : {
        address: xx,
        suffix: ""
      };
      let hx;
      try {
        hx = new URL(rx)
      } catch (xx) {
        return uh + Kx
      }
      const cx = hx.search.slice(1),
        Jx = "" !== hx.hash,
        tx = function(xx) {
          const Hx = xx.slice(1),
            Ox = Hx.indexOf("?");
          return 0 > Ox ? {
            head: Hx,
            tail: null
          } : {
            head: Hx.slice(0, Ox),
            tail: Hx.slice(Ox + 1)
          }
        }(hx.hash);
      if (xc(cx) || xc(tx.head) || xc(null !== (Ox = tx.tail) && void 0 !== Ox ? Ox : "")) return uh + Kx;
      let Sx = !1;
      (hx.username || hx.password) && (hx.username = uh, hx.password = "", Sx = !0);
      const Dx = Oc(cx, Hx.allowNestedUrls);
      Dx.changed && (hx.search = Dx.serialized, Sx = !0);
      const ox = rc(tx.head, Hx.allowNestedUrls),
        ix = null === tx.tail ? null : (Xx = tx.tail, ox.lastFieldSensitive ? {
          value: "" === Xx ? "" : uh,
          lastFieldSensitive: !0
        } : rc(Xx, Hx.allowNestedUrls));
      var Xx;
      const Ix = null === ix ? ox.value : `${ox.value}?${ix.value}`;
      Ix !== hx.hash.slice(1) && (hx.hash = Ix, Sx = !0);
      const jx = Jx ? null != ix ? ix : ox : Dx;
      return (Sx ? tc(hx.toString()) : rx) + (jx.lastFieldSensitive ? "" : Kx)
    }

    function Jc(xx, Hx) {
      return xx.replace(nh, (Ox => function(xx, Hx) {
        const Ox = function(xx) {
          if (!xx.includes("://")) return [];
          const Hx = [...xx.matchAll(Rh)].map((xx => xx.index)),
            Ox = [],
            rx = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Kx = 0,
            hx = !1,
            cx = "";
          for (let Jx = 0; xx.length > Jx && Hx.length > Kx; Jx++) {
            Hx[Kx] === Jx && (Jx > 0 && "=" !== cx && Ox.push(Jx), Kx++);
            const tx = xx[Jx];
            hc(tx, rx, cx) ? (cx = tx, hx = !0) : hx && "=&".includes(tx) && (cx = tx)
          }
          return Ox
        }(xx);
        if (0 === Ox.length) return cc(xx, Hx);
        let rx = "",
          Kx = 0;
        for (const hx of Ox) rx += cc(xx.slice(Kx, hx), fK(fK({}, Hx), {}, {
          stripPunctuation: !1
        })), Kx = hx;
        return rx + cc(xx.slice(Kx), Hx)
      }(Ox, fK(fK({}, Hx), {}, {
        stripPunctuation: Hx.stripPunctuation && Ox.length !== xx.length
      }))))
    }

    function tc(xx) {
      return xx.replace(mh, uh)
    }

    function Sc(xx) {
      let Hx = 0,
        Ox = !1;
      for (let rx = xx.length - 1; rx >= 0; rx--) {
        let Kx = xx.charCodeAt(rx) - 48;
        if (0 > Kx || Kx > 9) return !1;
        Ox && (Kx *= 2, Kx > 9 && (Kx -= 9)), Hx += Kx, Ox = !Ox
      }
      return Hx % 10 == 0
    }

    function Dc(xx) {
      const Hx = [];
      for (let hx = Ch.exec(xx); null !== hx; hx = Ch.exec(xx)) Hx.push({
        digits: hx[0],
        start: hx.index,
        end: hx.index + hx[0].length
      });
      let Ox = "",
        rx = 0,
        Kx = 0;
      for (; Hx.length > Kx;) {
        let hx = "",
          cx = -1;
        for (let xx = Kx; Hx.length > xx && (hx += Hx[xx].digits, 19 >= hx.length); xx++) hx.length >= 13 && Sc(hx) && (cx = xx);
        0 > cx ? Kx++ : (Ox += xx.slice(rx, Hx[Kx].start) + uh, rx = Hx[cx].end, Kx = cx + 1)
      }
      return Ox + xx.slice(rx)
    }
    const oc = {}.propertyIsEnumerable;

    function ic(xx, Hx) {
      try {
        return jc(xx, Hx, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (xx) {
        return []
      }
    }

    function Xc(xx, Hx, Ox, rx) {
      if (0 >= Ox.remainingNodes) return {
        stringValue: HK
      };
      if (Ox.remainingNodes--, MO(xx)) return {
        boolValue: xx
      };
      if ("bigint" == typeof xx) return function(xx, Hx) {
        const Ox = xx.toString(),
          rx = BigInt("9223372036854775808");
        return xx >= rx || -rx > xx ? (null == Hx || Hx.debug(`Attribute ${Ox} is outside the int64 range; encoding it as a string`), {
          stringValue: Ox
        }) : {
          intValue: Ox
        }
      }(xx, Hx);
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
          const Ox = BigInt(xx).toString();
          return xx >= 0x8000000000000000 || -0x8000000000000000 > xx ? (null == Hx || Hx.debug(`Attribute ${Ox} is outside the int64 range; encoding it as a string`), {
            stringValue: Ox
          }) : {
            intValue: Ox
          }
        }
        return {
          doubleValue: xx
        }
      }
      if ("string" == typeof xx) return {
        stringValue: rK(xx)
      };
      if ("function" == typeof xx) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof xx) return {
        stringValue: String(xx)
      };
      if ("object" == typeof xx && null !== xx) {
        if (Ox.ancestors.has(xx)) return {
          stringValue: "[Circular]"
        };
        if (rx >= 20) return {
          stringValue: HK
        };
        if (xx instanceof Date) {
          const Hx = xx.getTime(),
            Ox = Number.isFinite(Hx) ? xx.toISOString() : String(xx);
          return {
            stringValue: "string" == typeof Ox ? rK(Ox) : String(Ox)
          }
        }
        Ox.ancestors.add(xx);
        try {
          try {
            const Kx = xx.toJSON;
            if ("function" == typeof Kx) return Xc(Kx.call(xx), Hx, Ox, rx + 1)
          } catch (xx) {}
          return TO(xx) ? {
            arrayValue: {
              values: Ic(xx, Hx, Ox, rx + 1)
            }
          } : {
            kvlistValue: {
              values: jc(xx, Hx, Ox, rx + 1)
            }
          }
        } finally {
          Ox.ancestors.delete(xx)
        }
      }
      return {
        stringValue: rK(String(xx))
      }
    }

    function Ic(xx, Hx, Ox, rx) {
      const Kx = [],
        hx = Math.min(xx.length, 1e3);
      let cx = 0;
      for (; hx > cx && Ox.remainingNodes > 0; cx++) try {
        const hx = cx in xx ? xx[cx] : void 0;
        if (dO(hx)) continue;
        Kx.push(Xc(hx, Hx, Ox, rx))
      } catch (xx) {
        Kx.push({
          stringValue: OK
        })
      }
      return xx.length > cx && Kx.push({
        stringValue: HK
      }), Kx
    }

    function jc(xx, Hx, Ox, rx) {
      const Kx = [];
      for (const hx in xx)
        if (oc.call(xx, hx)) {
          if (!hx) {
            null == Hx || Hx.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Kx.length >= 1e3 || 0 >= Ox.remainingNodes) {
            null == Hx || Hx.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const cx = xx[hx];
            if (uO(cx) || WO(cx)) continue;
            Kx.push({
              key: rK(hx),
              value: Xc(cx, Hx, Ox, rx)
            })
          } catch (xx) {
            Kx.push({
              key: rK(hx),
              value: {
                stringValue: OK
              }
            })
          }
        } return Kx
    }

    function Nc(xx, Hx, Ox) {
      return fK(fK(fK(fK({}, KK({}, xx.resourceAttributes)), {}, {
        "service.name": xx.serviceName || "unknown_service"
      }, xx.environment && {
        "deployment.environment": xx.environment
      }), xx.serviceVersion && {
        "service.version": xx.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Hx,
        "telemetry.sdk.version": Ox
      })
    }
    const Ac = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function fc(xx, Hx) {
      const Ox = KK({}, xx),
        rx = {};
      for (const Kx of Ac)({}).hasOwnProperty.call(Ox, Kx) && (rx[Kx] = Ox[Kx], delete Ox[Kx]);
      return [...ic(Ox, Hx), ...ic(rx, Hx)]
    }
    const Tc = {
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
      ac = {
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
      Pc = ac.info;

    function zc(xx) {
      try {
        return rK(String(xx))
      } catch (xx) {
        return OK
      }
    }

    function Wc(xx, Hx, Ox, rx) {
      const Kx = xx.level || "info",
        {
          text: hx,
          number: cx
        } = ac[Kx] || Pc,
        Jx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(xx) + "000000"
        }(GO(rx) ? rx : void 0),
        tx = {};
      Hx.distinctId && (tx.posthogDistinctId = Hx.distinctId), Hx.sessionId && (tx.sessionId = Hx.sessionId), Hx.windowId && (tx["window.id"] = Hx.windowId), dO(Hx.sessionStartTimestamp) || (tx.sessionStartTimestamp = String(Hx.sessionStartTimestamp)), dO(Hx.lastActivityTimestamp) || (tx.lastActivityTimestamp = String(Hx.lastActivityTimestamp)), Hx.currentUrl && (tx["url.full"] = Hx.currentUrl), Hx.screenName && (tx["screen.name"] = Hx.screenName), Hx.appState && (tx["app.state"] = Hx.appState), Hx.activeFeatureFlags && Hx.activeFeatureFlags.length > 0 && (tx.feature_flags = Hx.activeFeatureFlags);
      const Sx = fK({}, tx),
        Dx = xx.attributes;
      if (Dx) {
        let xx = [];
        try {
          xx = Object.keys(Dx)
        } catch (Hx) {
          xx = []
        }
        for (const Ox of xx) {
          let xx;
          try {
            xx = Dx[Ox]
          } catch (Hx) {
            xx = OK
          }
          Object.defineProperty(Sx, Ox, {
            value: xx,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const ox = {
        timeUnixNano: Jx,
        observedTimeUnixNano: Jx,
        severityNumber: cx,
        severityText: hx,
        body: {
          stringValue: zc(xx.body)
        },
        attributes: ic(Sx, Ox)
      };
      return xx.trace_id && (ox.traceId = xx.trace_id), xx.span_id && (ox.spanId = xx.span_id), WO(xx.trace_flags) || (ox.flags = xx.trace_flags), ox
    }

    function Yc(xx, Hx, Ox) {
      return Nc(xx, Hx, Ox)
    }

    function Fc(xx, Hx, Ox, rx) {
      return {
        resourceLogs: [{
          resource: {
            attributes: fc(Hx)
          },
          scopeLogs: [{
            scope: {
              name: Ox,
              version: rx
            },
            logRecords: xx
          }]
        }]
      }
    }
    var uc = class {
      constructor(xx) {
        this._onFire = xx, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(xx) {
        this.clear(), this._firesAt = Date.now() + xx, this._timer = iK((() => {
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

    function dc() {
      return .75 + .5 * Math.random()
    }

    function Gc(xx, Hx, Ox, rx) {
      const Kx = Math.min(Math.max(0, Hx - 1), 6),
        hx = xx * Math.pow(2, Kx);
      return Math.round((void 0 === rx ? hx : Math.min(hx, Math.max(rx, xx))) * Ox)
    }
    var bc = class {
      constructor(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          cx = arguments.length > 6 ? arguments[6] : void 0;
        var Jx;
        this._instance = xx, this._config = Hx, this._logger = Ox, this._getContext = rx, this._onReady = Kx, this._waitForStoragePersist = hx, this._scopeName = cx, this._flushTimer = new uc((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new cK, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Hx.maxBufferSize, this._maxQueueSize = Math.max(null !== (Jx = Hx.maxQueueSize) && void 0 !== Jx ? Jx : Hx.maxBufferSize, Hx.maxBufferSize), this._flushIntervalMs = Hx.flushIntervalMs, this._maxBatchRecordsPerPost = Hx.maxBatchRecordsPerPost, this._rateCapWindowMs = Hx.rateCapWindowMs, this._maxLogsPerInterval = Hx.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(tO.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(xx, Hx) {
        var Ox;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == xx ? void 0 : xx.body)) return;
        const rx = this._runBeforeSend(xx);
        if (null === rx) return;
        if (!rx.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Kx = {
          record: Wc(rx, null !== (Ox = null == Hx ? void 0 : Hx.context) && void 0 !== Ox ? Ox : this._getContext(), this._logger, null == Hx ? void 0 : Hx.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Kx)))
      }
      _runBeforeSend(xx) {
        const Hx = this._config.beforeSend;
        if (!Hx) return xx;
        const Ox = TO(Hx) ? Hx : [Hx];
        let rx = xx;
        for (const Kx of Ox) try {
          const xx = Kx(rx);
          if (!xx) return this._logger.info("Log was rejected in beforeSend function"), null;
          rx = xx
        } catch (xx) {
          return this._logger.error("Error in beforeSend function for log:", xx), null
        }
        return rx
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const xx = Date.now(),
          Hx = xx - this._intervalWindowStart;
        return this._rateCapWindowMs > Hx && Hx >= 0 || (this._intervalWindowStart = xx, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var xx = this;
        return LO((function*() {
          if (!xx._instance.isDisabled) return xx._flushPromise || (xx._flushPromise = xx._flushInner().finally((() => {
            xx._flushPromise = null
          }))), xx._flushPromise
        }))()
      }
      _flushInner() {
        var xx = this;
        return LO((function*() {
          var Hx;
          xx._flushTimer.clear();
          let Ox = null !== (Hx = xx._instance.getPersistedProperty(tO.LogsQueue)) && void 0 !== Hx ? Hx : [];
          if (0 === Ox.length) return;
          const rx = Ox.length;
          let Kx = 0;
          for (; Ox.length > 0 && rx > Kx;) {
            var hx, cx;
            const Hx = xx._queueGeneration;
            xx._evictedSinceAdvance = 0;
            const rx = Math.min(Ox.length, xx._maxBatchRecordsPerPost),
              Jx = Ox.slice(0, rx),
              tx = Fc(Jx.map((xx => xx.record)), xx._buildResourceAttributes(), null !== (hx = xx._scopeName) && void 0 !== hx ? hx : xx._instance.getLibraryId(), xx._instance.getLibraryVersion()),
              Sx = yield xx._instance._sendLogsBatch(tx);
            if (xx._queueGeneration !== Hx) return;
            if ("too-large" === Sx.kind && Jx.length > 1) xx._maxBatchRecordsPerPost = Math.max(1, Math.floor(Jx.length / 2)), xx._logger.warn(`Logs batch of size ${Jx.length} was too large for the ingestion endpoint, reducing batch size to ${xx._maxBatchRecordsPerPost}`);
            else {
              if (xx._retryAfter.record(Sx), xx._flushTimer.pending && xx._flushTimer.arm(Math.max(xx._flushIntervalMs, xx._retryAfter.remainingMs())), "retry-later" === Sx.kind) throw Sx.error;
              if ("too-large" === Sx.kind ? xx._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Sx.kind && xx._config.maxBatchRecordsPerPost > xx._maxBatchRecordsPerPost && (xx._maxBatchRecordsPerPost = Math.min(xx._config.maxBatchRecordsPerPost, xx._maxBatchRecordsPerPost + 1)), yield xx._persistQueueAdvance(Jx.length), Ox = null !== (cx = xx._instance.getPersistedProperty(tO.LogsQueue)) && void 0 !== cx ? cx : [], Kx += Jx.length, "fatal" === Sx.kind) throw Sx.error
            }
          }
        }))()
      }
      _persistQueueAdvance(xx) {
        var Hx = this;
        return LO((function*() {
          var Ox;
          const rx = Math.max(0, xx - Hx._evictedSinceAdvance),
            Kx = null !== (Ox = Hx._instance.getPersistedProperty(tO.LogsQueue)) && void 0 !== Ox ? Ox : [];
          Hx._instance.setPersistedProperty(tO.LogsQueue, Kx.slice(rx)), yield Hx._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Yc(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(xx) {
        var Hx;
        if (this._instance.optedOut) return;
        const Ox = null !== (Hx = this._instance.getPersistedProperty(tO.LogsQueue)) && void 0 !== Hx ? Hx : [];
        this._maxQueueSize > Ox.length || (Ox.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Ox.push(xx), this._instance.setPersistedProperty(tO.LogsQueue, Ox), this._maxBufferSize > Ox.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Gc(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const xx = this._instance.getPersistedProperty(tO.LogsQueue);
        return !!xx && xx.length > 0
      }
      shutdown(xx) {
        var Hx = this;
        return LO((function*() {
          Hx._flushTimer.clear();
          const Ox = Hx.flush().catch((() => {}));
          void 0 !== xx ? yield XK(Ox, xx): yield Ox
        }))()
      }
      flushWithTimeout(xx) {
        var Hx = this;
        return LO((function*() {
          const Ox = Hx.flush();
          yield XK(Ox, xx, (() => {
            Ox.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (xx => {
          this._consecutiveFlushFailures++, this._flushJitter = dc(), this._logger.error("PostHog logs flush failed:", xx)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Mc = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function Qc(xx) {
      return String(xx) + "000000"
    }

    function mc(xx, Hx, Ox, rx) {
      let Kx = "";
      return rx && (Kx = Object.keys(rx).sort().map((xx => `${JSON.stringify(xx)}:${JSON.stringify(rx[xx])}`)).join(",")), `${xx}\0${Hx}\0${null!=Ox?Ox:""}\0${Kx}`
    }
    var sc = class {
      constructor(xx, Hx, Ox) {
        this._instance = xx, this._config = Hx, this._logger = Ox, this._series = new Map, this._flushTimer = new uc((() => this.flush().catch((xx => {
          this._logger.error("Metrics flush failed:", xx)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new cK, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: xx,
          type: "count",
          value: Hx,
          unit: null == Ox ? void 0 : Ox.unit,
          attributes: null == Ox ? void 0 : Ox.attributes
        })
      }
      gauge(xx, Hx, Ox) {
        this._capture({
          name: xx,
          type: "gauge",
          value: Hx,
          unit: null == Ox ? void 0 : Ox.unit,
          attributes: null == Ox ? void 0 : Ox.attributes
        })
      }
      histogram(xx, Hx, Ox) {
        this._capture({
          name: xx,
          type: "histogram",
          value: Hx,
          unit: null == Ox ? void 0 : Ox.unit,
          attributes: null == Ox ? void 0 : Ox.attributes
        })
      }
      flush() {
        var xx = this;
        const Hx = this._flushPromise,
          Ox = function() {
            var Ox = LO((function*() {
              Hx && (yield Hx.catch((() => {}))), yield xx._doFlush()
            }));
            return function() {
              return Ox.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Ox && (this._flushPromise = null)
          }));
        return this._flushPromise = Ox, Ox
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
        const Hx = this._runBeforeSend(xx);
        if (null === Hx) return;
        if (!Hx.name || "string" != typeof Hx.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Hx.value || !Number.isFinite(Hx.value)) return void this._logger.warn(`Dropping metric '${Hx.name}': value must be a finite number`);
        if ("count" === Hx.type && 0 > Hx.value) return void this._logger.warn(`Dropping count '${Hx.name}': counters are monotonic, value must be >= 0`);
        let Ox, rx;
        try {
          Ox = Hx.attributes ? fK({}, Hx.attributes) : void 0, rx = mc(Hx.type, Hx.name, Hx.unit, Ox)
        } catch (xx) {
          return void this._logger.warn(`Dropping metric '${Hx.name}': attributes could not be serialized`, xx)
        }
        let Kx = this._series.get(rx);
        if (!Kx) {
          if (!this._admitNewSeries()) return;
          Kx = {
            name: Hx.name,
            type: Hx.type,
            unit: Hx.unit,
            attributes: Ox,
            windowStartMs: Date.now()
          }, this._series.set(rx, Kx)
        }
        const hx = this._typeByName.get(Hx.name);
        void 0 === hx ? this._typeByName.set(Hx.name, Hx.type) : hx === Hx.type || this._typeCollisionWarned.has(Hx.name) || (this._typeCollisionWarned.add(Hx.name), this._logger.warn(`Metric name '${Hx.name}' is already used as a ${hx}; recording it as a ${Hx.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Kx, Hx.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(xx, Hx) {
        switch (xx.type) {
          case "count":
            var Ox;
            xx.total = (null !== (Ox = xx.total) && void 0 !== Ox ? Ox : 0) + Hx;
            break;
          case "gauge":
            xx.last = Hx;
            break;
          case "histogram": {
            xx.hist || (xx.hist = {
              count: 0,
              sum: 0,
              min: Hx,
              max: Hx,
              bucketCounts: new Array(Mc.length + 1).fill(0)
            });
            const Ox = xx.hist;
            Ox.count += 1, Ox.sum += Hx, Ox.min = Math.min(Ox.min, Hx), Ox.max = Math.max(Ox.max, Hx), Ox.bucketCounts[function(xx, Hx) {
              for (let Ox = 0; Hx.length > Ox; Ox++)
                if (Hx[Ox] >= xx) return Ox;
              return Hx.length
            }(Hx, Mc)] += 1;
            break
          }
        }
      }
      _runBeforeSend(xx) {
        const Hx = this._config.beforeSend;
        if (!Hx) return xx;
        const Ox = TO(Hx) ? Hx : [Hx];
        let rx = xx;
        for (const Kx of Ox) try {
          const xx = Kx(rx);
          if (!xx) return this._logger.info("Metric was rejected in beforeSend function"), null;
          rx = xx
        } catch (xx) {
          return this._logger.error("Error in beforeSend function for metric:", xx), null
        }
        return rx
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Gc(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var xx = this;
        return LO((function*() {
          if (xx._flushTimer.clear(), 0 === xx._series.size) return;
          const Hx = xx._series;
          xx._series = new Map, xx._seriesCapWarned = !1, xx._typeByName = new Map, xx._typeCollisionWarned = new Set;
          const Ox = xx._generation,
            rx = yield xx._instance._sendMetricsBatch(xx._buildPayload(Hx));
          if (Ox === xx._generation) switch (xx._retryAfter.record(rx), "retry-later" === rx.kind ? (xx._consecutiveFlushFailures++, xx._flushJitter = dc()) : (xx._consecutiveFlushFailures = 0, xx._flushJitter = 1), xx._flushTimer.pending && xx._flushTimer.arm(xx._nextFlushDelay()), rx.kind) {
            case "ok":
              return;
            case "retry-later":
              return xx._mergeWindowBack(Hx), void xx._flushTimer.armNoEarlierThan(xx._nextFlushDelay());
            case "too-large":
              return void xx._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void xx._logger.error("Failed to send metrics batch:", rx.error)
          }
        }))()
      }
      _buildPayload(xx) {
        return Hx = this._buildMetrics(xx), Ox = function(xx, Hx, Ox) {
          return Nc(xx, Hx, Ox)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), rx = this._instance.getLibraryId(), Kx = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: fc(Ox)
            },
            scopeMetrics: [{
              scope: {
                name: rx,
                version: Kx
              },
              metrics: Hx
            }]
          }]
        };
        var Hx, Ox, rx, Kx
      }
      _buildMetrics(xx) {
        const Hx = Qc(Date.now()),
          Ox = new Map;
        for (const cx of xx.values()) {
          var rx;
          const xx = mc(cx.type, cx.name, cx.unit, void 0);
          let Jx = Ox.get(xx);
          Jx || (Jx = fK({
            name: cx.name
          }, cx.unit && {
            unit: cx.unit
          }), "count" === cx.type ? Jx.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === cx.type ? Jx.gauge = {
            dataPoints: []
          } : Jx.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Ox.set(xx, Jx));
          const tx = ic(null !== (rx = cx.attributes) && void 0 !== rx ? rx : {}, this._logger),
            Sx = Qc(cx.windowStartMs);
          if ("count" === cx.type) {
            var Kx;
            const xx = {
              attributes: tx,
              startTimeUnixNano: Sx,
              timeUnixNano: Hx,
              asDouble: null !== (Kx = cx.total) && void 0 !== Kx ? Kx : 0
            };
            Jx.sum.dataPoints.push(xx)
          } else if ("gauge" === cx.type) {
            var hx;
            const xx = {
              attributes: tx,
              timeUnixNano: Hx,
              asDouble: null !== (hx = cx.last) && void 0 !== hx ? hx : 0
            };
            Jx.gauge.dataPoints.push(xx)
          } else cx.hist && Jx.histogram.dataPoints.push({
            attributes: tx,
            startTimeUnixNano: Sx,
            timeUnixNano: Hx,
            count: cx.hist.count,
            sum: cx.hist.sum,
            min: cx.hist.min,
            max: cx.hist.max,
            bucketCounts: cx.hist.bucketCounts,
            explicitBounds: Mc
          })
        }
        return Array.from(Ox.values())
      }
      _mergeWindowBack(xx) {
        for (const [rx, Kx] of xx) {
          const xx = this._series.get(rx);
          if (xx) switch (xx.windowStartMs = Math.min(xx.windowStartMs, Kx.windowStartMs), xx.type) {
            case "count":
              var Hx, Ox;
              xx.total = (null !== (Hx = xx.total) && void 0 !== Hx ? Hx : 0) + (null !== (Ox = Kx.total) && void 0 !== Ox ? Ox : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Kx.hist)
                if (xx.hist) {
                  xx.hist.count += Kx.hist.count, xx.hist.sum += Kx.hist.sum, xx.hist.min = Math.min(xx.hist.min, Kx.hist.min), xx.hist.max = Math.max(xx.hist.max, Kx.hist.max);
                  for (let Hx = 0; xx.hist.bucketCounts.length > Hx; Hx++) xx.hist.bucketCounts[Hx] += Kx.hist.bucketCounts[Hx]
                } else xx.hist = Kx.hist
          } else this._admitNewSeries() && this._series.set(rx, Kx)
        }
      }
    };
    const nc = function(xx) {
        let {
          debugEnabled: Hx
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ox = {
          _log(Ox) {
            let rx;
            try {
              rx = typeof window > "u" ? void 0 : window
            } catch (xx) {
              return
            }
            for (var hx = arguments.length, cx = new Array(hx > 1 ? hx - 1 : 0), Jx = 1; Jx < hx; Jx++) cx[Jx - 1] = arguments[Jx];
            rx && (Kx.DEBUG || rx.POSTHOG_DEBUG || Hx) && !WO(rx.console) && rx.console && ("__rrweb_original__" in rx.console[Ox] ? rx.console[Ox].__rrweb_original__ : rx.console[Ox])(xx, ...cx)
          },
          debug() {
            for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
            Ox._log("debug", ...Hx)
          },
          info() {
            for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
            Ox._log("log", ...Hx)
          },
          warn() {
            for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
            Ox._log("warn", ...Hx)
          },
          error() {
            for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
            Ox._log("error", ...Hx)
          },
          critical() {
            for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
            console.error(xx, ...Ox)
          },
          uninitializedWarning(xx) {
            Ox.error(`You must initialize PostHog before calling ${xx}`)
          },
          createLogger: (Hx, Ox) => nc(`${xx} ${Hx}`, Ox)
        };
        return Ox
      },
      lc = nc("[PostHog.js]"),
      ec = lc.createLogger;

    function pc(xx, Hx) {
      TO(xx) && xx.forEach(Hx)
    }

    function Ec(xx, Hx) {
      if (!dO(xx))
        if (TO(xx)) xx.forEach(Hx);
        else if ((xx => xx instanceof FormData)(xx)) xx.forEach(((xx, Ox) => Hx(xx, Ox)));
      else
        for (const Ox in xx) AO.call(xx, Ox) && Hx(xx[Ox], Ox)
    }
    const Rc = function(xx) {
      for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
      for (const Kx of Ox)
        for (const Hx in Kx) void 0 !== Kx[Hx] && (xx[Hx] = Kx[Hx]);
      return xx
    };

    function Uc(xx) {
      const Hx = Object.keys(xx);
      let Ox = Hx.length;
      const rx = new Array(Ox);
      for (; Ox--;) rx[Ox] = [Hx[Ox], xx[Hx[Ox]]];
      return rx
    }
    const qc = function(xx) {
        return function() {
          try {
            for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
            return xx.apply(this, Ox)
          } catch (xx) {
            lc.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), lc.critical(xx)
          }
        }
      },
      Lc = function(xx) {
        const Hx = {};
        return Ec(xx, (function(xx, Ox) {
          (YO(xx) && xx.length > 0 || GO(xx)) && (Hx[Ox] = xx)
        })), Hx
      };

    function Vc(xx) {
      const Hx = fK({}, xx);
      for (const Ox of ["name", "message", "stack", "cause", "errors"]) try {
        Ox in xx && (Hx[Ox] = xx[Ox])
      } catch (xx) {}
      return Hx
    }
    const wc = ["herokuapp.com", "vercel.app", "netlify.app"];

    function Bc(xx) {
      const Hx = null == xx ? void 0 : xx.hostname;
      if (!YO(Hx)) return !1;
      const Ox = Hx.split(".").slice(-2).join(".");
      for (const rx of wc)
        if (Ox === rx) return !1;
      return !0
    }

    function Zc(xx, Hx, Ox, rx) {
      const {
        capture: Kx = !1,
        passive: hx = !0
      } = null != rx ? rx : {};
      null == xx || xx.addEventListener(Hx, Ox, {
        capture: Kx,
        passive: hx
      })
    }

    function gc(xx) {
      return "ph_toolbar_internal" === xx.name
    }
    const Cc = xx => {
      if (vH) {
        try {
          const Hx = xx + "=",
            Ox = vH.cookie.split(";").filter((xx => xx.length));
          for (let xx = 0; Ox.length > xx; xx++) {
            let rx = Ox[xx];
            for (;
              " " == rx.charAt(0);) rx = rx.substring(1, rx.length);
            if (0 === rx.indexOf(Hx)) return decodeURIComponent(rx.substring(Hx.length, rx.length))
          }
        } catch (xx) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(xx) {
      return 0 > xx ? Math.ceil(xx) : Math.floor(xx)
    }), Number.isInteger || (Number.isInteger = function(xx) {
      return GO(xx) && isFinite(xx) && Math.floor(xx) === xx
    });
    var kc = class xx {
        constructor(xx) {
          if (this.bytes = xx, 16 !== xx.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Hx, Ox, rx, Kx) {
          if (!Number.isInteger(Hx) || !Number.isInteger(Ox) || !Number.isInteger(rx) || !Number.isInteger(Kx) || 0 > Hx || 0 > Ox || 0 > rx || 0 > Kx || Hx > 0xffffffffffff || Ox > 4095 || rx > 1073741823 || Kx > 4294967295) throw new RangeError("invalid field value");
          const hx = new Uint8Array(16);
          return hx[0] = Hx / Math.pow(2, 40), hx[1] = Hx / Math.pow(2, 32), hx[2] = Hx / Math.pow(2, 24), hx[3] = Hx / Math.pow(2, 16), hx[4] = Hx / 256, hx[5] = Hx, hx[6] = 112 | Ox >>> 8, hx[7] = Ox, hx[8] = 128 | rx >>> 24, hx[9] = rx >>> 16, hx[10] = rx >>> 8, hx[11] = rx, hx[12] = Kx >>> 24, hx[13] = Kx >>> 16, hx[14] = Kx >>> 8, hx[15] = Kx, new xx(hx)
        }
        toString() {
          let xx = "";
          for (let Hx = 0; this.bytes.length > Hx; Hx++) xx = xx + (this.bytes[Hx] >>> 4).toString(16) + (15 & this.bytes[Hx]).toString(16), 3 !== Hx && 5 !== Hx && 7 !== Hx && 9 !== Hx || (xx += "-");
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
          for (let Hx = 0; 16 > Hx; Hx++) {
            const Ox = this.bytes[Hx] - xx.bytes[Hx];
            if (0 !== Ox) return Math.sign(Ox)
          }
          return 0
        }
      },
      yc = class {
        generate() {
          const xx = this.generateOrAbort();
          if (!WO(xx)) return xx;
          {
            this._timestamp = 0;
            const xx = this.generateOrAbort();
            if (WO(xx)) throw new Error("Could not generate UUID after timestamp reset");
            return xx
          }
        }
        generateOrAbort() {
          const xx = (() => {
            const xx = Date.now();
            return GO(xx) && isFinite(xx) ? Math.min(Math.max(Math.floor(xx), 0), 0xffffffffffff) : 0
          })();
          if (xx > this._timestamp) this._timestamp = xx, this._resetCounter();
          else {
            if (this._timestamp >= xx + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return kc.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new xJ
        }
      };
    let vc = xx => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Hx = 0; xx.length > Hx; Hx++) xx[Hx] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return xx
    };
    CH && !WO(CH.crypto) && crypto.getRandomValues && (vc = xx => crypto.getRandomValues(xx));
    var xJ = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (vc(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let HJ;
    const OJ = () => rJ().toString(),
      rJ = () => (HJ || (HJ = new yc)).generate();
    let KJ = "";
    const hJ = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let cJ = null;
    const JJ = {
      _is_supported() {
        if (!uO(cJ)) return cJ;
        if (cJ = !1, vH) try {
          const xx = `__ph_cookie_support_${OJ()}`;
          JJ._set(xx, "xyz"), cJ = '"xyz"' === Cc(xx), JJ._remove(xx)
        } catch (rx) {
          cJ = !1
        }
        return cJ
      },
      _error(xx) {
        lc.error("cookieStore error: " + xx)
      },
      _get: Cc,
      _parse(xx) {
        let Hx;
        try {
          Hx = JSON.parse(JJ._get(xx)) || {}
        } catch (xx) {}
        return Hx
      },
      _set(xx, Hx, Ox, rx, Kx) {
        if (!vH) return !1;
        try {
          let hx = "",
            cx = "";
          const Jx = function(xx, Hx) {
            if (Hx) {
              let Hx = function(xx) {
                let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vH;
                if (KJ) return KJ;
                if (!Hx) return "";
                if (["localhost", "127.0.0.1"].includes(xx)) return "";
                const Ox = xx.split(".");
                let rx = Math.min(Ox.length, 8);
                const Kx = "dmn_chk_" + OJ();
                for (; !KJ && rx--;) {
                  const xx = Ox.slice(rx).join("."),
                    hx = Kx + "=1;domain=." + xx + ";path=/";
                  Hx.cookie = hx + ";max-age=3", Hx.cookie.includes(Kx) && (Hx.cookie = hx + ";max-age=0", KJ = xx)
                }
                return KJ
              }(xx);
              if (!Hx) {
                const Ox = (xx => {
                  const Hx = xx.match(hJ);
                  return Hx ? Hx[0] : ""
                })(xx);
                Ox !== Hx && lc.info("Warning: cookie subdomain discovery mismatch", Ox, Hx), Hx = Ox
              }
              return Hx ? "; domain=." + Hx : ""
            }
            return ""
          }(vH.location.hostname, rx);
          if (Ox) {
            const xx = new Date;
            xx.setTime(xx.getTime() + 864e5 * Ox), hx = "; expires=" + xx.toUTCString()
          }
          Kx && (cx = "; secure");
          const tx = xx + "=" + encodeURIComponent(JSON.stringify(Hx)) + hx + "; SameSite=Lax; path=/" + Jx + cx;
          return tx.length > 3686.4 && lc.warn("cookieStore warning: large cookie, len=" + tx.length), vH.cookie = tx, !0
        } catch (xx) {
          return !1
        }
      },
      _remove(xx, Hx) {
        if ((null == vH ? void 0 : vH.cookie) && (!Hx || !uO(Cc(xx)))) try {
          JJ._set(xx, "", -1, Hx)
        } catch (xx) {
          return
        }
      }
    };
    let tJ = null;
    const SJ = {
        _is_supported() {
          if (!uO(tJ)) return tJ;
          let xx = !0;
          if (WO(CH)) xx = !1;
          else try {
            const Hx = "__mplssupport__";
            SJ._set(Hx, "xyz"), '"xyz"' !== SJ._get(Hx) && (xx = !1), SJ._remove(Hx)
          } catch (Kx) {
            xx = !1
          }
          return xx || lc.error("localStorage unsupported; falling back to cookie store"), tJ = xx, xx
        },
        _error(xx) {
          lc.error("localStorage error: " + xx)
        },
        _get(xx) {
          try {
            return null == CH ? void 0 : CH.localStorage.getItem(xx)
          } catch (xx) {
            SJ._error(xx)
          }
          return null
        },
        _parse(xx) {
          try {
            return JSON.parse(SJ._get(xx)) || {}
          } catch (xx) {}
          return null
        },
        _set(xx, Hx) {
          try {
            return null == CH || CH.localStorage.setItem(xx, JSON.stringify(Hx)), !0
          } catch (xx) {
            SJ._error(xx)
          }
          return !1
        },
        _remove(xx) {
          try {
            null == CH || CH.localStorage.removeItem(xx)
          } catch (xx) {
            SJ._error(xx)
          }
        }
      },
      DJ = [jx, Jx, Xx, tx, fx, ox, Dx, Sx, Nx],
      oJ = [Yx, Wx, yx, vx, YH, WH, bx, fH],
      iJ = xx => xx + "_cpm",
      XJ = ["__proto__", "constructor", "prototype"],
      IJ = xx => {
        if (!PO(xx)) return {};
        const Hx = {};
        return Object.keys(xx).forEach((Ox => {
          -1 === XJ.indexOf(Ox) && (Hx[Ox] = xx[Ox])
        })), Hx
      },
      jJ = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Ox = {};
        return [...oJ, ...Hx].forEach((Hx => {
          const rx = xx[Hx];
          WO(rx) || uO(rx) || "" === rx || (Ox[Hx] = rx)
        })), Ox
      },
      NJ = xx => {
        let Hx = 5381,
          Ox = 2166136261;
        for (let rx = 0; xx.length > rx; rx++) {
          const Kx = xx.charCodeAt(rx);
          Hx = 33 * Hx ^ Kx, Ox = Math.imul(Ox ^ Kx, 16777619)
        }
        return xx.length.toString(36) + "." + (Hx >>> 0).toString(36) + "." + (Ox >>> 0).toString(36)
      },
      AJ = (xx, Hx) => ({
        p: Hx,
        f: NJ(JSON.stringify(xx))
      }),
      fJ = (xx, Hx) => {
        if (!Hx) return {
          properties: [],
          isValid: !1
        };
        try {
          const Ox = JJ._parse(iJ(xx)),
            rx = (null == Ox ? void 0 : Ox.f) === NJ(Hx) && TO(Ox.p);
          return {
            properties: rx ? Ox.p : [],
            isValid: rx
          }
        } catch (xx) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      TJ = (xx, Hx) => Hx + "|" + (JJ._get(iJ(xx)) || ""),
      aJ = {},
      PJ = {
        _is_supported: () => !0,
        _error(xx) {
          lc.error("memoryStorage error: " + xx)
        },
        _get: xx => xx in aJ ? aJ[xx] : null,
        _parse: xx => xx in aJ ? aJ[xx] : null,
        _set: (xx, Hx) => (aJ[xx] = Hx, !0),
        _remove(xx) {
          delete aJ[xx]
        }
      };
    let zJ = null;
    const WJ = {
      _is_supported() {
        if (!uO(zJ)) return zJ;
        if (zJ = !0, WO(CH)) zJ = !1;
        else try {
          const xx = "__support__";
          WJ._set(xx, "xyz"), '"xyz"' !== WJ._get(xx) && (zJ = !1), WJ._remove(xx)
        } catch (rx) {
          zJ = !1
        }
        return zJ
      },
      _error(xx) {
        lc.error("sessionStorage error: ", xx)
      },
      _get(xx) {
        try {
          return null == CH ? void 0 : CH.sessionStorage.getItem(xx)
        } catch (xx) {
          WJ._error(xx)
        }
        return null
      },
      _parse(xx) {
        try {
          return JSON.parse(WJ._get(xx)) || null
        } catch (xx) {}
        return null
      },
      _set(xx, Hx) {
        try {
          return null == CH || CH.sessionStorage.setItem(xx, JSON.stringify(Hx)), !0
        } catch (xx) {
          WJ._error(xx)
        }
        return !1
      },
      _remove(xx) {
        try {
          null == CH || CH.sessionStorage.removeItem(xx)
        } catch (xx) {
          WJ._error(xx)
        }
      }
    };
    var YJ = class {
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
        this.Lj._set(this._storageKey, xx ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Lj._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: xx,
          opt_out_capturing_cookie_prefix: Hx,
          consent_persistence_name: Ox
        } = this._instance.config;
        return Ox || (Hx ? Hx + xx : "__ph_opt_in_out_" + xx)
      }
      get _storedConsent() {
        const xx = this.Lj._get(this._storageKey);
        return RO(xx) ? 1 : iO(UO, xx) ? 0 : -1
      }
      get Lj() {
        const xx = this._config.opt_out_capturing_persistence_type,
          Hx = "localStorage" === xx ? SJ : JJ,
          Ox = Hx._is_supported() ? Hx : PJ;
        if (!this._persistentStore || this._persistentStore !== Ox) {
          this._persistentStore = Ox;
          const Hx = "localStorage" === xx ? JJ : SJ;
          Hx._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(RO(Hx._get(this._storageKey))), Hx._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == yH ? void 0 : yH.doNotTrack, null == yH ? void 0 : yH.msDoNotTrack, JO.doNotTrack, null == yH ? void 0 : yH.globalPrivacyControl].some((xx => RO(xx)))
      }
    };

    function FJ(xx, Hx) {
      var Ox;
      const rx = null == xx || null === (Ox = xx.config) || void 0 === Ox ? void 0 : Ox.get_current_url;
      if (!aO(rx)) return Hx;
      try {
        const xx = rx(Hx);
        return YO(xx) && xx ? xx : Hx
      } catch (xx) {
        return lc.error("Error in get_current_url, falling back to window.location.href", xx), Hx
      }
    }

    function uJ(xx) {
      var Hx;
      return xx instanceof Element && ("__POSTHOG_TOOLBAR__" === xx.id || !!(null === (Hx = xx.closest) || void 0 === Hx ? void 0 : Hx.call(xx, ".toolbar-global-fade-container")))
    }

    function dJ(xx) {
      return !!xx && 1 === xx.nodeType
    }

    function GJ(xx, Hx) {
      return !!xx && !!xx.tagName && xx.tagName.toLowerCase() === Hx.toLowerCase()
    }

    function bJ(xx) {
      return !!xx && 3 === xx.nodeType
    }

    function MJ(xx) {
      return !!xx && 11 === xx.nodeType && dJ(xx.host)
    }

    function QJ(xx) {
      return xx ? XO(xx).split(/\s+/) : []
    }

    function mJ(xx, Hx) {
      const Ox = function(xx) {
        var Hx;
        const Ox = null == CH || null === (Hx = CH.location) || void 0 === Hx ? void 0 : Hx.href;
        return WO(Ox) ? void 0 : FJ(xx, Ox)
      }(Hx);
      return !!(Ox && xx && xx.some((xx => Ox.match(xx))))
    }

    function sJ(xx) {
      let Hx = "";
      switch (typeof xx.className) {
        case "string":
          Hx = xx.className;
          break;
        case "object":
          Hx = (xx.className && "baseVal" in xx.className ? xx.className.baseVal : null) || xx.getAttribute("class") || "";
          break;
        default:
          Hx = ""
      }
      return QJ(Hx)
    }

    function nJ(xx) {
      return dO(xx) ? null : XO(xx).split(/(\s+)/).filter((xx => it(xx))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function lJ(xx) {
      let Hx = "";
      return rt(xx) && !Kt(xx) && xx.childNodes && xx.childNodes.length && Ec(xx.childNodes, (function(xx) {
        var Ox;
        bJ(xx) && xx.textContent && (Hx += null !== (Ox = nJ(xx.textContent)) && void 0 !== Ox ? Ox : "")
      })), XO(Hx)
    }

    function eJ(xx) {
      var Hx;
      return WO(xx.target) ? xx.srcElement || null : (null === (Hx = xx.target) || void 0 === Hx ? void 0 : Hx.shadowRoot) ? xx.composedPath()[0] || null : xx.target || null
    }
    const pJ = ["a", "button", "form", "input", "select", "textarea", "label"];

    function EJ(xx, Hx) {
      const Ox = xx.matches || xx.matchesSelector || xx.msMatchesSelector || xx.mozMatchesSelector || xx.webkitMatchesSelector || xx.oMatchesSelector;
      try {
        return !!Ox && Ox.call(xx, Hx)
      } catch (xx) {
        return !1
      }
    }

    function RJ(xx, Hx) {
      if (WO(Hx)) return !0;
      for (const Ox of xx)
        if (Hx.some((xx => EJ(Ox, xx)))) return !0;
      return !1
    }

    function UJ(xx) {
      const Hx = xx.parentNode;
      return !(!Hx || !dJ(Hx)) && Hx
    }
    const qJ = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      LJ = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      VJ = [...LJ, "+", "-", "\u2212", "\u2013"],
      wJ = VJ.length + 10,
      BJ = ["button", "a", "input", "select", "textarea", "label"],
      ZJ = ["button", "link", "tab", "menuitem", "option"],
      gJ = (xx, Hx) => /[a-z0-9]/i.test(Hx) ? iO(VJ, Hx) ? new RegExp(`\\b${Hx}\\b`).test(xx) : xx.includes(Hx) : xx === Hx,
      CJ = xx => iO(BJ, xx.tagName.toLowerCase()) || iO(ZJ, (xx.getAttribute("role") || "").toLowerCase());

    function kJ(xx) {
      let Hx = "",
        Ox = "";
      const rx = xx => {
        dJ(xx) && rt(xx) && !Kt(xx) && (Hx += ` ${lJ(xx)}`, Ox = Ox || xx.getAttribute("aria-label") || "", Ec(xx.childNodes, rx))
      };
      rx(xx), Hx = XO(Hx.replace(/\s+/g, " "));
      const Kx = (it(Hx) ? Hx : "").toLowerCase(),
        hx = xx.getAttribute("aria-label") || (Kx ? "" : Ox);
      return {
        safeText: Kx,
        ariaLabel: XO(hx).toLowerCase()
      }
    }
    const yJ = [".ph-no-rageclick", ".ph-no-capture"],
      vJ = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function xt(xx, Hx) {
      if (!CH || Ht(xx)) return !1;
      let Ox, rx, Kx;
      var hx, cx;
      if (MO(Hx) ? (Ox = !!Hx && yJ, rx = void 0, Kx = !1) : (Ox = null !== (hx = null == Hx ? void 0 : Hx.css_selector_ignorelist) && void 0 !== hx ? hx : yJ, rx = null == Hx ? void 0 : Hx.content_ignorelist, Kx = null !== (cx = null == Hx ? void 0 : Hx.ignore_text_selection) && void 0 !== cx && cx), !1 === Ox) return !1;
      if (Kx && function(xx) {
          return !(!xx || !dJ(xx)) && (!!GJ(xx, "textarea") || (GJ(xx, "input") ? iO(vJ, (xx.getAttribute("type") || "").toLowerCase()) : function(xx) {
            var Hx;
            if (xx.isContentEditable) return !0;
            const Ox = null === (Hx = xx.getAttribute) || void 0 === Hx ? void 0 : Hx.call(xx, "contenteditable");
            return "true" === Ox || "" === Ox
          }(xx)))
        }(xx)) return !1;
      const {
        targetElementList: Jx
      } = Ot(xx, !1);
      return !(rx && function(xx, Hx) {
        let Ox, {
          safeText: rx,
          ariaLabel: Kx
        } = Hx;
        if (!0 === xx) Ox = LJ;
        else {
          if (!TO(xx)) return !1;
          if (xx.length > wJ) return lc.error(`[PostHog] content_ignorelist array cannot exceed ${wJ} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Ox = xx.map((xx => xx.toLowerCase()))
        }
        return Ox.some((xx => gJ(rx, xx) || gJ(Kx, xx)))
      }(rx, function(xx, Hx) {
        for (const Ox of Hx)
          if (CJ(Ox)) return kJ(Ox);
        for (const Ox of Hx) {
          try {
            if ("pointer" !== (null == CH ? void 0 : CH.getComputedStyle(Ox).getPropertyValue("cursor"))) break
          } catch (xx) {
            break
          }
          const Hx = kJ(Ox);
          if (Hx.safeText || Hx.ariaLabel) return Hx
        }
        return kJ(xx)
      }(xx, Jx)) || RJ(Jx, Ox))
    }
    const Ht = xx => !xx || GJ(xx, "html") || !dJ(xx),
      Ot = (xx, Hx) => {
        if (!CH || Ht(xx)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Ox = !1;
        const rx = [xx];
        let Kx = xx;
        for (; Kx.parentNode && !GJ(Kx, "body");) {
          if (MJ(Kx.parentNode)) {
            rx.push(Kx.parentNode.host), Kx = Kx.parentNode.host;
            continue
          }
          const hx = UJ(Kx);
          if (!hx) break;
          if (Hx || pJ.indexOf(hx.tagName.toLowerCase()) > -1) Ox = !0;
          else try {
            const xx = CH.getComputedStyle(hx);
            xx && "pointer" === xx.getPropertyValue("cursor") && (Ox = !0)
          } catch (xx) {}
          rx.push(hx), Kx = hx
        }
        return {
          parentIsUsefulElement: Ox,
          targetElementList: rx
        }
      };

    function rt(xx) {
      const Hx = new Set;
      let Ox = 0;
      for (let hx = xx; hx.parentNode && !GJ(hx, "body"); hx = hx.parentNode) {
        if (Ox++ >= 1e3 || Hx.has(hx)) return !1;
        Hx.add(hx);
        const xx = sJ(hx);
        if (iO(xx, "ph-sensitive") || iO(xx, "ph-no-capture")) return !1
      }
      if (iO(sJ(xx), "ph-include")) return !0;
      const rx = xx.type || "";
      if (YO(rx)) switch (rx.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Kx = xx.name || xx.id || "";
      return !YO(Kx) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Kx.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Kt(xx) {
      return !!(GJ(xx, "input") && !["button", "checkbox", "submit", "reset"].includes(xx.type) || GJ(xx, "select") || GJ(xx, "textarea") || "true" === xx.getAttribute("contenteditable"))
    }
    const ht = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      ct = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Jt = [16, 15, 14, 13],
      tt = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      St = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Dt = /[0-9A-Za-z_]/;

    function ot(xx) {
      let Hx = 0,
        Ox = !1;
      for (let rx = xx.length - 1; rx >= 0; rx--) {
        let Kx = xx.charCodeAt(rx) - 48;
        Ox && (Kx *= 2, Kx > 9 && (Kx -= 9)), Hx += Kx, Ox = !Ox
      }
      return Hx % 10 == 0
    }

    function it(xx) {
      let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (dO(xx)) return !1;
      if (YO(xx)) {
        if (xx = XO(xx), Hx ? ht.test((xx || "").replace(/[- ]/g, "")) : function(xx) {
            let Hx;
            for (ct.lastIndex = 0; Hx = ct.exec(xx);) {
              const xx = Hx[2];
              if (!xx) continue;
              const Ox = xx.replace(/[- ]/g, "");
              for (let Hx = 0; Ox.length > Hx; Hx++)
                for (const xx of Jt) {
                  const rx = Hx + xx;
                  if (Ox.length >= rx) {
                    const xx = Ox.slice(Hx, rx);
                    if (ht.test(xx) && ot(xx)) return !0
                  }
                }
            }
            return !1
          }(xx)) return !1;
        if (Hx ? tt.test(xx) : function(xx) {
            let Hx;
            for (St.lastIndex = 0; Hx = St.exec(xx);) {
              const xx = Hx[1],
                Ox = Hx[3];
              if (!(xx && Ox && Dt.test(xx) && Dt.test(Ox))) return !0
            }
            return !1
          }(xx)) return !1
      }
      return !0
    }

    function Xt(xx) {
      let Hx = lJ(xx);
      return Hx = `${Hx} ${It(xx)}`.trim(), it(Hx) ? Hx : ""
    }

    function It(xx) {
      let Hx = "";
      return xx && xx.childNodes && xx.childNodes.length && Ec(xx.childNodes, (function(xx) {
        var Ox;
        if (xx && "span" === (null === (Ox = xx.tagName) || void 0 === Ox ? void 0 : Ox.toLowerCase())) try {
          const Ox = lJ(xx);
          Hx = `${Hx} ${Ox}`.trim(), xx.childNodes && xx.childNodes.length && (Hx = `${Hx} ${It(xx)}`.trim())
        } catch (xx) {
          lc.error("[AutoCapture]", xx)
        }
      })), Hx
    }

    function jt(xx) {
      return xx.replace(/"|\\"/g, '\\"')
    }

    function Nt(xx) {
      const Hx = xx.attr__class;
      if (Hx) return TO(Hx) ? Hx : QJ(Hx)
    }
    const At = ec("[Dead Clicks]"),
      ft = () => !0,
      Tt = xx => {
        var Hx;
        const Ox = !!(null === (Hx = xx.instance.persistence) || void 0 === Hx ? void 0 : Hx.get_property(Rx)),
          rx = xx.instance.config.capture_dead_clicks;
        return MO(rx) ? rx : !!PO(rx) || Ox
      };
    var Pt = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(xx, Hx, Ox) {
        this.instance = xx, this.isEnabled = Hx, this.onCapture = Ox, this.startIfEnabledOrStop()
      }
      onRemoteConfig(xx) {
        if (!xx.ok) return;
        const Hx = xx.config;
        "captureDeadClicks" in Hx && (this.instance.persistence && this.instance.persistence.register({
          [Rx]: Hx.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(xx) {
        var Hx, Ox, rx;
        (null === (Hx = JO.__PosthogExtensions__) || void 0 === Hx ? void 0 : Hx.initDeadClicksAutocapture) ? xx(): null === (Ox = JO.__PosthogExtensions__) || void 0 === Ox || null === (rx = Ox.loadExternalDependency) || void 0 === rx || rx.call(Ox, this.instance, "dead-clicks-autocapture", (Hx => {
          Hx ? At.error("failed to load script", Hx) : xx()
        }))
      }
      _start() {
        var xx;
        if (vH) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (xx = JO.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.initDeadClicksAutocapture)) {
            const xx = PO(this.instance.config.capture_dead_clicks) ? fK({}, this.instance.config.capture_dead_clicks) : {};
            xx.__onCapture = this.onCapture, this.onCapture && (xx.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = JO.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, xx), this._lazyLoadedDeadClicksAutocapture.start(vH), At.info("starting...")
          }
        } else At.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, At.info("stopping..."))
      }
    };
    const zt = ec("[SegmentIntegration]");

    function Wt(xx, Hx) {
      let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const rx = xx.config.segment;
      if (!rx) return Hx();
      const {
        analytics: Kx,
        filterProperties: hx
      } = (xx => aO(xx.register))(cx = rx) ? {
        analytics: cx
      } : cx;
      var cx;
      ! function(xx, Hx, Ox, rx) {
        const Kx = Hx => {
            const Kx = () => Hx.anonymousId() || OJ();
            xx.config.get_device_id = Kx, rx && Hx.id() && (xx.register({
              distinct_id: Hx.id(),
              $device_id: Kx()
            }), xx.persistence.set_property(fH, qH)), Ox(rx ? void 0 : Hx.anonymousId() || void 0)
          },
          hx = Hx.user();
        "then" in hx && aO(hx.then) ? hx.then(Kx) : Kx(hx)
      }(xx, Kx, (Ox => {
        Kx.register(function(xx, Hx) {
          let {
            filterProperties: Ox
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || zt.warn("This browser does not have Promise support, and can not use the segment integration");
          const rx = (rx, Kx) => {
            if (!Kx) return rx;
            const hx = !!Hx && rx.event.anonymousId === Hx && !rx.event.userId;
            hx || rx.event.userId || rx.event.anonymousId === xx.get_distinct_id() || (zt.info("No userId set, resetting PostHog"), xx.reset()), hx || (Hx = void 0), rx.event.userId && rx.event.userId !== xx.get_distinct_id() && (zt.info("UserId set, identifying with PostHog"), xx.identify(rx.event.userId));
            let cx = xx.calculateEventProperties(Kx, rx.event.properties);
            if (!dO(Ox)) {
              const xx = rx.event.properties || {},
                Hx = {};
              for (const Ox of Object.keys(cx)) AO.call(xx, Ox) || (Hx[Ox] = cx[Ox]);
              const Kx = ((xx, Hx) => {
                const Ox = TO(xx) ? xx : [xx];
                let rx = fK({}, Hx);
                for (const Kx of Ox) try {
                  if (rx = Kx(rx), dO(rx)) return null
                } catch (xx) {
                  return zt.error("Error in Segment filterProperties:", xx), null
                }
                return rx
              })(Ox, Hx);
              if (dO(Kx)) return rx;
              cx = Kx
            }
            return rx.event.properties = Object.assign({}, cx, rx.event.properties), rx
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: xx => rx(xx, xx.event.event),
            page: xx => rx(xx, wH),
            identify: xx => rx(xx, ZH),
            screen: xx => rx(xx, "$screen")
          }
        }(xx, Ox, {
          filterProperties: hx
        })).then((() => {
          Hx()
        }), (xx => {
          zt.error("Failed to register the Segment integration", xx), Hx()
        }))
      }), Ox)
    }
    const Yt = "posthog-js";

    function Ft(xx) {
      let {
        organization: Hx,
        projectId: Ox,
        prefix: rx,
        severityAllowList: Kx = ["error"],
        sendExceptionsToPostHog: hx = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return cx => {
        var Jx, tx, Sx, Dx, ox;
        if ("*" !== Kx && !Kx.includes(cx.level) || !xx.__loaded) return cx;
        cx.tags || (cx.tags = {});
        const ix = xx.requestRouter.endpointFor("ui", `/project/${xx.config.token}/person/${xx.get_distinct_id()}`);
        cx.tags["PostHog Person URL"] = ix, xx.sessionRecordingStarted() && (cx.tags["PostHog Recording URL"] = xx.get_session_replay_url({
          withTimestamp: !0
        }));
        const Xx = (null === (Jx = cx.exception) || void 0 === Jx ? void 0 : Jx.values) || [],
          Ix = Xx.map((xx => fK(fK({}, xx), {}, {
            stacktrace: xx.stacktrace ? fK(fK({}, xx.stacktrace), {}, {
              type: "raw",
              frames: (xx.stacktrace.frames || []).map((xx => fK(fK({}, xx), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          jx = {
            $exception_message: (null === (tx = Xx[0]) || void 0 === tx ? void 0 : tx.value) || cx.message,
            $exception_type: null === (Sx = Xx[0]) || void 0 === Sx ? void 0 : Sx.type,
            $exception_level: cx.level,
            $exception_list: Ix,
            $sentry_event_id: cx.event_id,
            $sentry_exception: cx.exception,
            $sentry_exception_message: (null === (Dx = Xx[0]) || void 0 === Dx ? void 0 : Dx.value) || cx.message,
            $sentry_exception_type: null === (ox = Xx[0]) || void 0 === ox ? void 0 : ox.type,
            $sentry_tags: cx.tags
          };
        var Nx;
        return Hx && Ox && (jx.$sentry_url = (rx || "https://sentry.io/organizations/") + Hx + "/issues/?project=" + Ox + "&query=" + cx.event_id), hx && (null === (Nx = xx.exceptions) || void 0 === Nx || Nx.sendExceptionEvent(jx)), cx
      }
    }
    var ut = class {
        constructor(xx, Hx, Ox, rx, Kx, hx) {
          this.name = Yt, this.setupOnce = function(cx) {
            cx(Ft(xx, {
              organization: Hx,
              projectId: Ox,
              prefix: rx,
              severityAllowList: Kx,
              sendExceptionsToPostHog: null == hx || hx
            }))
          }
        }
      },
      dt = class {
        constructor(xx) {
          this._onSessionIdChange = (xx, Hx, Ox) => {
            Ox && (Ox.noSessionId || Ox.activityTimeout || Ox.sessionPastMaximumLength || Ox.crossTabAdoption) && (lc.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: xx,
              changeReason: Ox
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
        doPageView(xx, Hx) {
          var Ox;
          const rx = this._previousPageViewProperties(xx, Hx);
          return this._currentPageview = {
            pathname: null !== (Ox = null == CH ? void 0 : CH.location.pathname) && void 0 !== Ox ? Ox : "",
            pageViewId: Hx,
            timestamp: xx
          }, this._instance.scrollManager.resetContext(), rx
        }
        doPageLeave(xx) {
          var Hx;
          return this._previousPageViewProperties(xx, null === (Hx = this._currentPageview) || void 0 === Hx ? void 0 : Hx.pageViewId)
        }
        doEvent() {
          var xx;
          return {
            $pageview_id: null === (xx = this._currentPageview) || void 0 === xx ? void 0 : xx.pageViewId
          }
        }
        _previousPageViewProperties(xx, Hx) {
          const Ox = this._currentPageview;
          if (!Ox) return {
            $pageview_id: Hx
          };
          let rx = {
            $pageview_id: Hx,
            $prev_pageview_id: Ox.pageViewId
          };
          const Kx = this._instance.scrollManager.getContext();
          if (Kx && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: xx,
              lastScrollY: Hx,
              maxScrollY: Ox,
              maxContentHeight: hx,
              lastContentY: cx,
              maxContentY: Jx
            } = Kx;
            if (!(WO(xx) || WO(Hx) || WO(Ox) || WO(hx) || WO(cx) || WO(Jx))) {
              xx = Math.ceil(xx), Hx = Math.ceil(Hx), Ox = Math.ceil(Ox), hx = Math.ceil(hx), cx = Math.ceil(cx), Jx = Math.ceil(Jx);
              const Kx = xx > 1 ? ZO(Hx / xx, 0, 1, lc) : 1,
                tx = xx > 1 ? ZO(Ox / xx, 0, 1, lc) : 1,
                Sx = hx > 1 ? ZO(cx / hx, 0, 1, lc) : 1,
                Dx = hx > 1 ? ZO(Jx / hx, 0, 1, lc) : 1;
              rx = Rc(rx, {
                $prev_pageview_last_scroll: Hx,
                $prev_pageview_last_scroll_percentage: Kx,
                $prev_pageview_max_scroll: Ox,
                $prev_pageview_max_scroll_percentage: tx,
                $prev_pageview_last_content: cx,
                $prev_pageview_last_content_percentage: Sx,
                $prev_pageview_max_content: Jx,
                $prev_pageview_max_content_percentage: Dx
              })
            }
          }
          return Ox.pathname && (rx.$prev_pageview_pathname = Ox.pathname), Ox.timestamp && (rx.$prev_pageview_duration = (xx.getTime() - Ox.timestamp.getTime()) / 1e3), rx
        }
      };
    const Gt = ["flags", "surveys"],
      bt = {
        [zx]: {
          exposure: "hidden"
        },
        [ux]: {
          exposure: "hidden"
        },
        [dx]: {
          exposure: "hidden"
        },
        [mx]: {
          exposure: "hidden"
        },
        [bx]: {
          exposure: "hidden"
        },
        [Qx]: {
          exposure: "hidden"
        },
        [sx]: {
          exposure: "event"
        },
        [nx]: {
          exposure: "hidden"
        },
        [qx]: {
          exposure: "hidden"
        },
        [lx]: {
          exposure: "event"
        },
        [ex]: {
          exposure: "hidden"
        },
        [px]: {
          exposure: "event"
        },
        [Ex]: {
          exposure: "event"
        },
        [Rx]: {
          exposure: "event"
        },
        [Ux]: {
          exposure: "hidden"
        },
        [Lx]: {
          exposure: "event"
        },
        [Vx]: {
          exposure: "hidden"
        },
        [wx]: {
          exposure: "hidden"
        },
        [yx]: {
          exposure: "hidden"
        },
        [vx]: {
          exposure: "event"
        },
        [Bx]: {
          exposure: "event",
          shouldSkipFromEventProperties: xx => uO(xx)
        },
        [xH]: {
          exposure: "event"
        },
        [HH]: {
          exposure: "event"
        },
        [OH]: {
          exposure: "event"
        },
        [rH]: {
          exposure: "event"
        },
        [KH]: {
          exposure: "hidden"
        },
        [Xx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Jx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [cx]: {
          exposure: "hidden"
        },
        [tx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [fx]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ox]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [ix]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Tx]: {
          exposure: "hidden"
        },
        [ax]: {
          exposure: "hidden"
        },
        [jx]: {
          exposure: "hidden"
        },
        [Ix]: {
          exposure: "hidden"
        },
        [cH]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [JH]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [tH]: {
          exposure: "event"
        },
        [SH]: {
          exposure: "hidden"
        },
        [DH]: {
          exposure: "hidden"
        },
        [oH]: {
          exposure: "hidden"
        },
        [iH]: {
          exposure: "hidden"
        },
        [XH]: {
          exposure: "hidden"
        },
        [IH]: {
          exposure: "event"
        },
        [jH]: {
          exposure: "event"
        },
        [NH]: {
          exposure: "event"
        },
        [AH]: {
          exposure: "event"
        },
        [Nx]: {
          exposure: "hidden"
        },
        [Ax]: {
          exposure: "hidden"
        },
        [hH]: {
          exposure: "event"
        },
        [Sx]: {
          exposure: "hidden"
        },
        [Dx]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [fH]: {
          exposure: "hidden"
        },
        [TH]: {
          exposure: "hidden"
        },
        [aH]: {
          exposure: "hidden"
        },
        [PH]: {
          exposure: "hidden"
        },
        [zH]: {
          exposure: "hidden"
        },
        [WH]: {
          exposure: "hidden"
        },
        [YH]: {
          exposure: "hidden"
        },
        [Zx]: {
          exposure: "event"
        },
        [gx]: {
          exposure: "event"
        },
        [Cx]: {
          exposure: "event"
        },
        [kx]: {
          exposure: "event"
        },
        [dH]: {
          exposure: "event"
        },
        [GH]: {
          exposure: "event"
        },
        [bH]: {
          exposure: "hidden"
        },
        [MH]: {
          exposure: "hidden"
        },
        [QH]: {
          exposure: "hidden"
        },
        [mH]: {
          exposure: "hidden"
        },
        [sH]: {
          exposure: "hidden"
        },
        [nH]: {
          exposure: "hidden"
        },
        [lH]: {
          exposure: "hidden"
        },
        [eH]: {
          exposure: "hidden"
        },
        [pH]: {
          exposure: "hidden"
        },
        [EH]: {
          exposure: "event"
        }
      },
      Mt = [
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
      Qt = xx => {
        const Hx = bt[xx];
        if (Hx) return Hx;
        for (const [Ox, rx] of Mt)
          if (0 === xx.indexOf(Ox)) return rx
      };

    function mt() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (rx) {
        return
      }
    }
    const st = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (rx) {
          return !1
        }
      },
      nt = (xx, Hx) => xx >= Hx && st(),
      lt = (xx, Hx, Ox, rx) => {
        if (0 === xx) {
          if (st()) {
            const xx = Hx + 1;
            return xx === Ox && rx(), xx
          }
          return Hx
        }
        return 0
      },
      et = (xx, Hx) => {
        try {
          let Ox;
          return JSON.stringify(xx, ((xx, Hx) => {
            var rx;
            return lO(Hx) ? (null !== (rx = Ox) && void 0 !== rx || (Ox = new WeakMap), Ox.has(Hx) || Ox.set(Hx, Vc(Hx)), Ox.get(Hx)) : "bigint" == typeof Hx ? Hx.toString() : Hx
          }), Hx)
        } catch (Hx) {
          return jO(xx)
        }
      },
      pt = xx => {
        const Hx = null == vH ? void 0 : vH.createElement("a");
        return WO(Hx) ? null : (Hx.href = xx, Hx)
      },
      Et = function(xx, Hx) {
        const Ox = ((xx.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let rx;
        for (let Kx = 0; Ox.length > Kx; Kx++) {
          const xx = Ox[Kx].split("=");
          if (xx[0] === Hx) {
            rx = xx;
            break
          }
        }
        if (!TO(rx) || 2 > rx.length) return "";
        {
          let xx = rx[1];
          try {
            xx = decodeURIComponent(xx)
          } catch (Hx) {
            lc.error("Skipping decoding for malformed query param: " + xx)
          }
          return xx.replace(/\+/g, " ")
        }
      },
      Rt = function(xx, Hx, Ox) {
        if (!xx || !Hx || !Hx.length) return xx;
        const rx = xx.split("#"),
          Kx = rx[1],
          hx = (rx[0] || "").split("?"),
          cx = hx[1],
          Jx = hx[0],
          tx = (cx || "").split("&"),
          Sx = [];
        for (let ox = 0; tx.length > ox; ox++) {
          const xx = tx[ox].split("=");
          TO(xx) && (Hx.includes(xx[0]) ? Sx.push(xx[0] + "=" + Ox) : Sx.push(tx[ox]))
        }
        let Dx = Jx;
        return null != cx && (Dx += "?" + Sx.join("&")), null != Kx && (Dx += "#" + Kx), Dx
      },
      Ut = function(xx, Hx) {
        const Ox = xx.match(new RegExp(Hx + "=([^&]*)"));
        return Ox ? Ox[1] : null
      },
      qt = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Lt = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...qt],
      Vt = "<masked>",
      wt = ["li_fat_id"];

    function Bt(xx, Hx, Ox) {
      if (!vH) return {};
      const rx = Hx ? [...qt, ...Ox || []] : [],
        Kx = Zt(Rt(vH.URL, rx, Vt), xx),
        hx = function() {
          const xx = {};
          return Ec(wt, (function(Hx) {
            const Ox = Cc(Hx);
            xx[Hx] = Ox || null
          })), xx
        }();
      return Rc(hx, Kx)
    }

    function Zt(xx, Hx) {
      const Ox = Lt.concat(Hx || []),
        rx = {};
      return Ec(Ox, (function(Hx) {
        const Ox = Et(xx, Hx);
        rx[Hx] = Ox || null
      })), rx
    }

    function gt(xx) {
      const Hx = function(xx) {
          return xx ? 0 === xx.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === xx.search("https?://(.*)bing.com") ? "bing" : 0 === xx.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === xx.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(xx),
        Ox = "yahoo" != Hx ? "q" : "p",
        rx = {};
      if (!uO(Hx)) {
        rx.$search_engine = Hx;
        const xx = vH ? Et(vH.referrer, Ox) : "";
        xx.length && (rx.ph_keyword = xx)
      }
      return rx
    }

    function Ct() {
      return navigator.language || navigator.userLanguage
    }

    function kt() {
      const xx = Ct();
      return "string" == typeof xx ? xx.split("-")[0] : void 0
    }
    const yt = "$direct";

    function vt() {
      return (null == vH ? void 0 : vH.referrer) || yt
    }

    function xS(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const rx = xx ? [...qt, ...Hx || []] : [],
        Kx = Ox ? DK(null == xO ? void 0 : xO.href) : null == xO ? void 0 : xO.href,
        hx = null == Kx ? void 0 : Kx.substring(0, 1e3);
      return {
        r: vt().substring(0, 1e3),
        u: hx ? Rt(hx, rx, Vt) : void 0
      }
    }

    function HS(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Ox;
      const {
        r: rx,
        u: Kx
      } = xx, hx = Hx ? DK(Kx) : Kx, cx = {
        $referrer: rx,
        $referring_domain: null == rx ? void 0 : rx == yt ? yt : null === (Ox = pt(rx)) || void 0 === Ox ? void 0 : Ox.host
      };
      if (hx) {
        cx.$current_url = hx;
        const xx = pt(hx);
        cx.$host = null == xx ? void 0 : xx.host, cx.$pathname = null == xx ? void 0 : xx.pathname;
        const Hx = Zt(hx);
        Rc(cx, Hx)
      }
      if (rx) {
        const xx = gt(rx);
        Rc(cx, xx)
      }
      return cx
    }

    function OS() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (rx) {
        return
      }
    }
    const rS = {
        flags: Dx,
        surveys: JH
      },
      KS = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      hS = xx => `${xx}_cookie_identity_change_pending`,
      cS = xx => {
        let Hx = "",
          Ox = 0;
        for (const rx of xx) {
          const xx = encodeURIComponent(JSON.stringify(rx).slice(1, -1)).length;
          if (Ox + xx > 1e3) break;
          Hx += rx, Ox += xx
        }
        return Hx
      },
      JS = "main",
      tS = [Xx, Jx, tx, fx, ox, Dx, ix, jx],
      SS = xx => -1 !== tS.indexOf(xx),
      DS = [bx, Qx],
      oS = xx => -1 !== DS.indexOf(xx),
      iS = (xx, Hx) => {
        try {
          return JSON.stringify(xx) === JSON.stringify(Hx)
        } catch (hx) {
          return xx === Hx
        }
      },
      XS = xx => {
        if (!xx) return {};
        const Hx = JSON.parse(xx);
        return PO(Hx) ? Hx : {}
      },
      IS = (xx, Hx) => {
        Ec(xx, ((Ox, rx) => {
          const Kx = Qt(rx);
          Kx && "event" !== Kx.exposure || {}.hasOwnProperty.call(Hx, rx) || delete xx[rx]
        }))
      };
    var jS = class {
      constructor(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !xx.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = xx, this._ownsSplitStorage = Ox, this.props = {}, this._campaign_params_url = void 0, this._name = (xx => {
            let Hx = "";
            return xx.token && (Hx = xx.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), xx.persistence_name ? "ph_" + xx.persistence_name : "ph_" + Hx + "_posthog"
          })(xx), this._disabled = xx.disable_persistence || !!Hx, this.Lj = this._buildStorage(xx), this._splitStorage = this._resolveSplitStorage(xx), this.load(rx), this._markLoadedCrossTabFeatureFlagChangesPending(), xx.debug && lc.info("Persistence loaded", xx.persistence, fK({}, this.props)), this.update_config(xx, xx, Hx), this.save(), CH) {
          const xx = () => this.flush();
          Zc(CH, "beforeunload", xx, {
            capture: !1
          }), Zc(CH, "pagehide", xx, {
            capture: !1
          }), this._onStorage = xx => {
            if (this._splitStorageEligible && (!xx.storageArea || xx.storageArea === (null == CH ? void 0 : CH.localStorage)) && xx.key)
              if (xx.key !== this._name) {
                if (this._splitStorage) {
                  const Hx = Gt.find((Hx => xx.key === this._groupEntryName(Hx)));
                  Hx && this._syncCrossTabFeatureFlagProperties(xx.key, Hx)
                }
              } else this._syncCrossTabFeatureFlagProperties(xx.key, JS)
          }, Zc(CH, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(xx) {
        Object.entries(xx).forEach((xx => {
          let [Hx, Ox] = xx;
          const rx = this._pendingCrossTabFeatureFlagChanges.get(Hx);
          if (!SS(Hx) || !0 === rx) return;
          if (!0 === Ox) return void this._setCrossTabFeatureFlagChangesPending(Hx, !0);
          const Kx = new Set(rx || []);
          Ox.forEach((xx => Kx.add(xx))), Kx.size && this._setCrossTabFeatureFlagChangesPending(Hx, Kx)
        }))
      }
      onCrossTabFeatureFlagChange(xx) {
        return this._crossTabFeatureFlagHandlers.add(xx), () => this._crossTabFeatureFlagHandlers.delete(xx)
      }
      destroy() {
        this._onStorage && CH && (CH.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(xx, Hx) {
        let Ox, rx, Kx = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (rx = SJ._get(xx), uO(rx)) {
            const xx = this._slotWriteState(Hx);
            return xx.storageValue = null, Hx !== JS && (xx.persisted = !1), !1
          }
          Ox = XS(rx)
        } catch (xx) {
          return !1
        }
        const hx = Hx === JS ? Ox : SJ._parse(this._name);
        if (hx && this._hasCrossTabFeatureFlagIdentityMismatch(hx)) return !1;
        const cx = this._mergeCrossTabFeatureFlagProperties(Ox, Hx, Kx);
        return Hx === JS && this._splitStorage && !iS(this._partitionProps().main, Ox) || this._rememberCrossTabStorageFingerprint(Ox, Hx, !0, rx), cx
      }
      _hasCrossTabFeatureFlagIdentityMismatch(xx) {
        const Hx = this.props[Wx],
          Ox = xx[Wx];
        return !WO(Hx) && !WO(Ox) && Hx !== Ox
      }
      _rememberCrossTabStorageFingerprint(xx, Hx, Ox, rx) {
        const Kx = this._slotWriteState(Hx);
        Kx.storageValue = rx, Hx !== JS && (Kx.persisted = Ox);
        try {
          Kx.fingerprint = this._entryFingerprint(xx, Hx)
        } catch (xx) {
          Kx.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(xx, Hx, Ox) {
        let rx = !1;
        return tS.forEach((Ox => {
          var Kx;
          const hx = null === (Kx = Qt(Ox)) || void 0 === Kx ? void 0 : Kx.storageGroup;
          if (Hx === JS && this._splitStorage && hx || Hx !== JS && hx !== Hx) return;
          const cx = Ox in xx,
            Jx = this._mergePendingCrossTabFeatureFlagChanges(Ox, cx ? xx[Ox] : void 0),
            tx = this._pendingCrossTabFeatureFlagChanges.has(Ox) ? Ox in this.props : cx;
          tx === Ox in this.props && iS(Jx, this.props[Ox]) || (tx ? this._setProp(Ox, Jx, !1) : this._deleteProp(Ox, !1), rx = !0)
        })), rx && Ox && this._crossTabFeatureFlagHandlers.forEach((xx => xx())), rx
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const xx = SJ._get(this._name),
            Hx = this._slotWriteState(JS);
          let Ox, rx = !1,
            Kx = !1;
          if (xx !== Hx.storageValue)
            if (uO(xx)) Hx.storageValue = null;
            else {
              if (Ox = XS(xx), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Ox), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Kx = this._mergeCrossTabFeatureFlagProperties(Ox, JS, !1), !this._splitStorage || iS(this._partitionProps().main, Ox) ? this._rememberCrossTabStorageFingerprint(Ox, JS, !0, xx) : Hx.storageValue = xx, rx = !0
            } return this._splitStorage && Gt.forEach((xx => {
            const Hx = SJ._get(this._groupEntryName(xx)),
              hx = this._slotWriteState(xx),
              cx = Ox || {},
              Jx = rx && tS.some((Hx => {
                var Ox;
                return (null === (Ox = Qt(Hx)) || void 0 === Ox ? void 0 : Ox.storageGroup) === xx && Hx in cx
              }));
            if (Hx === hx.storageValue && !Jx) return;
            if (uO(Hx)) return hx.storageValue = null, hx.persisted = !1, void(Jx && (Kx = this._mergeCrossTabFeatureFlagProperties(cx, xx, !1) || Kx));
            const tx = XS(Hx);
            Kx = this._mergeCrossTabFeatureFlagProperties(tx, xx, !1) || Kx, this._rememberCrossTabStorageFingerprint(tx, xx, !0, Hx)
          })), Kx
        } catch (rx) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(xx, Hx) {
        this._pendingCrossTabFeatureFlagChanges.set(xx, Hx);
        const Ox = Qt(xx);
        (null == Ox ? void 0 : Ox.volatile) || (this._slotWriteState((this._splitStorage ? null == Ox ? void 0 : Ox.storageGroup : void 0) || JS).fingerprint = void 0, this._markGroupDirty(xx))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        tS.forEach((xx => this._pendingCrossTabFeatureFlagChanges.set(xx, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const xx = SJ._get(this._name),
            Hx = XS(xx);
          this._slotWriteState(JS).storageValue = xx, tS.forEach((xx => {
            var Ox;
            const rx = this._splitStorage ? null === (Ox = Qt(xx)) || void 0 === Ox ? void 0 : Ox.storageGroup : void 0,
              Kx = rx ? SJ._get(this._groupEntryName(rx)) : null;
            if (rx) {
              const xx = this._slotWriteState(rx);
              xx.storageValue = Kx, xx.persisted = !uO(Kx)
            }
            const hx = rx && !uO(Kx) ? XS(Kx) : Hx;
            xx in this.props ? this._markPendingCrossTabFeatureFlagChanges(xx, hx[xx], this.props[xx]) : xx in hx && this._setCrossTabFeatureFlagChangesPending(xx, !0)
          }))
        } catch (rx) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(xx, Hx) {
        const Ox = this._pendingCrossTabFeatureFlagChanges.get(xx);
        if (!Ox) return Hx;
        if (!0 === Ox) return this.props[xx];
        if ("$active_feature_flags" === xx) {
          const rx = new Set(TO(Hx) ? Hx : []),
            Kx = new Set(TO(this.props[xx]) ? this.props[xx] : []);
          return Ox.forEach((xx => Kx.has(xx) ? rx.add(xx) : rx.delete(xx))), Array.from(rx)
        }
        const rx = PO(Hx) ? fK({}, Hx) : {},
          Kx = PO(this.props[xx]) ? this.props[xx] : {};
        return Ox.forEach((xx => {
          xx in Kx ? rx[xx] = Kx[xx] : delete rx[xx]
        })), rx
      }
      _markPendingCrossTabFeatureFlagChanges(xx, Hx, Ox) {
        if (!SS(xx)) return;
        const rx = this._pendingCrossTabFeatureFlagChanges.get(xx);
        if (!0 === rx) return;
        let Kx = Hx;
        if (this._splitStorageEligible) try {
          var hx;
          const Hx = this._splitStorage ? null === (hx = Qt(xx)) || void 0 === hx ? void 0 : hx.storageGroup : void 0,
            Ox = Hx ? this._groupEntryName(Hx) : this._name;
          Kx = XS(SJ._get(Ox))[xx]
        } catch (xx) {}
        const cx = new Set(rx || []);
        if ("$active_feature_flags" === xx) {
          if (!WO(Hx) && !TO(Hx) || !WO(Kx) && !TO(Kx) || !TO(Ox)) return void this._setCrossTabFeatureFlagChangesPending(xx, !0);
          const rx = new Set(Hx || []),
            hx = new Set(Kx || []),
            Jx = new Set(Ox);
          new Set([...rx, ...Jx]).forEach((xx => {
            rx.has(xx) !== Jx.has(xx) && cx.add(xx)
          })), cx.forEach((xx => {
            hx.has(xx) === Jx.has(xx) && cx.delete(xx)
          }))
        } else {
          if (!PO(Ox)) return void(iS(Kx, Ox) ? this._pendingCrossTabFeatureFlagChanges.delete(xx) : this._setCrossTabFeatureFlagChangesPending(xx, !0));
          {
            if (!WO(Hx) && !PO(Hx) || WO(Hx) && zO(Ox) && WO(Kx)) return void this._setCrossTabFeatureFlagChangesPending(xx, !0);
            const rx = PO(Hx) ? Hx : {},
              hx = PO(Kx) ? Kx : {};
            new Set([...Object.keys(rx), ...Object.keys(Ox)]).forEach((xx => {
              xx in rx == xx in Ox && iS(rx[xx], Ox[xx]) || cx.add(xx)
            })), cx.forEach((xx => {
              xx in hx == xx in Ox && iS(hx[xx], Ox[xx]) && cx.delete(xx)
            }))
          }
        }
        cx.size ? this._setCrossTabFeatureFlagChangesPending(xx, cx) : this._pendingCrossTabFeatureFlagChanges.delete(xx)
      }
      _saveDebounceMs() {
        var xx;
        const Hx = null === (xx = this._config) || void 0 === xx ? void 0 : xx.persistence_save_debounce_ms;
        return GO(Hx) && Hx > 0 ? Hx : 0
      }
      _rememberCurrentCookieProperties(xx) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (xx) try {
            const Hx = jJ(xx, this._config.cookie_persisted_properties || []),
              Ox = AJ(Hx, this._config.cookie_persisted_properties || []),
              rx = JSON.stringify(Hx) + "|" + JSON.stringify(Ox),
              Kx = JJ._get(this._name) || void 0;
            Kx && TJ(this._name, Kx) === rx && (this._lastSeenCookiePropertiesFingerprint = rx, this._lastSeenMainCookieValue = Kx)
          } catch (xx) {} else try {
            const xx = JJ._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = xx ? TJ(this._name, xx) : void 0, this._lastSeenMainCookieValue = xx
          } catch (xx) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(xx) {
        let Hx, Ox = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Ox || this._cookieSyncSuppressed || !xx.cookieWinsOnConflict || "localstorage+cookie" !== xx.persistence.toLowerCase()) return !1;
        try {
          Hx = JJ._get(this._name) || void 0
        } catch (xx) {}
        if (!Hx || Hx === this._lastSeenMainCookieValue) return !1;
        const rx = TJ(this._name, Hx);
        let Kx;
        try {
          Kx = IJ(JSON.parse(Hx))
        } catch (xx) {
          return !1
        }
        if ((JJ._get(this._name) || void 0) !== Hx) return !1;
        this._lastSeenCookiePropertiesFingerprint = rx, this._lastSeenMainCookieValue = Hx;
        const hx = fJ(this._name, Hx),
          cx = [...oJ, ...hx.properties],
          ix = {};
        if (Object.keys(Kx).forEach((xx => {
            const Hx = Kx[xx];
            (WO(Hx) || uO(Hx) || "" === Hx || "$user_state" === xx && "anonymous" !== Hx && "identified" !== Hx) && (ix[xx] = !0, delete Kx[xx])
          })), zO(Kx)) return !1;
        const Ax = "distinct_id" in Kx || "anonymous" === Kx.$user_state || "identified" === Kx.$user_state,
          Tx = this.props,
          ax = Tx[Wx],
          Px = Tx[fH],
          zx = Rc({}, Tx);
        [...oJ, ...xx.cookie_persisted_properties || []].forEach((xx => {
          if (-1 !== cx.indexOf(xx) && !(xx in Kx) && !ix[xx] && (Ax || "distinct_id" !== xx && "$user_state" !== xx)) {
            const Hx = zx[xx];
            (hx.isValid || -1 === oJ.indexOf(xx) || !1 !== Hx && 0 !== Hx) && delete zx[xx]
          }
        })), this.props = Rc(zx, Kx), tS.forEach((xx => {
          const Hx = xx in this.props;
          xx in Tx === Hx && iS(Tx[xx], this.props[xx]) || (Hx ? this._markPendingCrossTabFeatureFlagChanges(xx, Tx[xx], this.props[xx]) : this._setCrossTabFeatureFlagChangesPending(xx, !0))
        })), !Ax || "$user_state" in Kx || "$user_state" in this.props || this._setProp(fH, UH);
        const Yx = this.props[Wx],
          Fx = this.props[fH];
        return !Ax || Yx === ax && Fx === Px || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, WJ._set(hS(this._name), !0), this._deleteProp(jx), this._deleteProp(Jx), this._deleteProp(Xx), this._deleteProp(tx), this._deleteProp(fx), this._deleteProp(ox), this._deleteProp(Dx), this._deleteProp(Sx), this._deleteProp(Nx), "anonymous" !== Fx || "identified" !== Px && "anonymous" !== Kx.$user_state && (WO(ax) || Yx === ax) || (IS(this.props, Kx), this._deleteProp(Ix)), "identified" === Fx ? this.props.$user_id = Yx : delete this.props.$user_id, this._deleteProp(ux)), !0
      }
      consumeCookieIdentityChange() {
        const xx = hS(this._name),
          Hx = this._cookieIdentityChangePending || !!WJ._get(xx);
        return this._cookieIdentityChangePending = !1, Hx && WJ._remove(xx), Hx
      }
      _beginCookieSyncSuppression() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !xx || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (WO(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[JS], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          xx ? this._publishSuppressedCookieSnapshot() : WO(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(xx) {
        -1 === KS.indexOf(xx.persistence.toLowerCase()) && (lc.critical("Unknown persistence type " + xx.persistence + "; falling back to localStorage+cookie"), xx.persistence = "localStorage+cookie");
        const Hx = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const rx = [...oJ, ...xx];
          return fK(fK({}, SJ), {}, {
            _parse(xx) {
              try {
                let hx, cx = {};
                try {
                  hx = JJ._get(xx) || void 0, cx = hx ? IJ(JSON.parse(hx)) : {}
                } catch (xx) {}
                const Jx = JSON.parse(SJ._get(xx) || "{}");
                let tx;
                if (Hx) {
                  const Hx = fJ(xx, hx),
                    Ox = [...oJ, ...Hx.properties],
                    Sx = {};
                  Object.keys(cx).forEach((xx => {
                    const Hx = cx[xx];
                    uO(Hx) || "" === Hx || "$user_state" === xx && "anonymous" !== Hx && "identified" !== Hx || (Sx[xx] = Hx)
                  }));
                  const Dx = "distinct_id" in Sx || "anonymous" === Sx.$user_state || "identified" === Sx.$user_state;
                  if (Object.keys(Sx).length > 0) {
                    var Kx;
                    const xx = Jx[Wx],
                      hx = null !== (Kx = Jx.$user_state) && void 0 !== Kx ? Kx : UH;
                    rx.forEach((xx => {
                      if (-1 !== Ox.indexOf(xx) && !(xx in cx) && (Dx || "distinct_id" !== xx && "$user_state" !== xx)) {
                        const Ox = Jx[xx];
                        (Hx.isValid || -1 === oJ.indexOf(xx) || !1 !== Ox && 0 !== Ox) && delete Jx[xx]
                      }
                    })), !Dx || "$user_state" in cx || "$user_state" in Jx || (Jx[fH] = UH), !Dx || ("distinct_id" in Sx ? Sx[Wx] : Jx[Wx]) === xx && ("$user_state" in Sx ? Sx[fH] : Jx[fH]) === hx || (DJ.forEach((xx => delete Jx[xx])), "identified" === Sx.$user_state && "distinct_id" in Sx ? Jx.$user_id = Sx[Wx] : delete Jx.$user_id, "identified" !== Sx.$user_state && (delete Jx[hH], delete Jx[Ix]), delete Jx.__alias)
                  }
                  tx = Rc(Jx, Sx)
                } else tx = Rc(cx, Jx);
                return Ox() || SJ._set(xx, tx), tx
              } catch (xx) {}
              return null
            },
            _set(Ox, rx, Kx, hx, cx, Jx) {
              const tx = SJ._set(Ox, rx, void 0, void 0, Jx);
              try {
                const Sx = jJ(rx, xx);
                if (Object.keys(Sx).length) {
                  if (Hx) {
                    const Hx = iJ(Ox),
                      Dx = AJ(Sx, xx);
                    if (JJ._set(Hx, Dx, Kx, hx, cx, Jx), JJ._get(Hx) !== JSON.stringify(Dx)) {
                      JJ._remove(Hx, hx);
                      const xx = jJ(rx);
                      return JJ._set(Ox, xx, Kx, hx, cx, Jx), tx
                    }
                  }
                  JJ._set(Ox, Sx, Kx, hx, cx, Jx)
                }
              } catch (xx) {
                SJ._error(xx)
              }
              return tx
            },
            _remove(xx, Hx) {
              try {
                null == CH || CH.localStorage.removeItem(xx), JJ._remove(xx, Hx), JJ._remove(iJ(xx), Hx)
              } catch (xx) {
                SJ._error(xx)
              }
            }
          })
        }(xx.cookie_persisted_properties || [], xx.cookieWinsOnConflict, (() => !!this._disabled));
        let Ox, rx = !1,
          Kx = !1;
        const hx = xx.persistence.toLowerCase();
        return "localstorage" === hx && SJ._is_supported() ? (Ox = SJ, Kx = !0) : "localstorage+cookie" === hx && Hx._is_supported() ? (Ox = Hx, Kx = !0, rx = !0) : "sessionstorage" === hx && WJ._is_supported() ? Ox = WJ : "memory" === hx ? Ox = PJ : "cookie" === hx && JJ._is_supported() ? (Ox = JJ, rx = !0) : Hx._is_supported() ? (Ox = Hx, Kx = !0, rx = !0) : JJ._is_supported() ? (Ox = JJ, rx = !0) : Ox = PJ, this._splitStorageEligible = Kx, this._storesIdentityInCookie = rx, Ox
      }
      _groupEntryName(xx) {
        return `${this._name}__${xx}`
      }
      _resolveSplitStorage(xx) {
        return this._splitStorageEligible && !!xx.split_storage
      }
      properties() {
        const xx = {};
        return Ec(this.props, ((Hx, Ox) => {
          const rx = Qt(Ox);
          if (!rx || "event" === rx.exposure) {
            var Kx;
            if (null == rx || null === (Kx = rx.shouldSkipFromEventProperties) || void 0 === Kx ? void 0 : Kx.call(rx, Hx)) return;
            xx[Ox] = Hx
          }
        })), xx
      }
      load() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !xx) return;
        const Hx = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Ox = Hx ? SJ._parse(this._name) : null;
        let rx = {};
        if (Hx) try {
          rx = IJ(JJ._parse(this._name)), Ec(rx, ((xx, Hx) => {
            (WO(xx) || uO(xx) || "" === xx) && delete rx[Hx]
          }))
        } catch (xx) {}
        const Kx = this.Lj._parse(this._name);
        if (Kx && (this.props = Rc({}, Kx)), this._splitStorage && this._loadGroupEntries(), Hx && Kx) {
          var hx, cx;
          const xx = null == Ox ? void 0 : Ox[Wx],
            Hx = null !== (hx = null == Ox ? void 0 : Ox.$user_state) && void 0 !== hx ? hx : UH,
            Jx = Kx[Wx],
            tx = null !== (cx = Kx.$user_state) && void 0 !== cx ? cx : UH;
          if (Jx !== xx || tx !== Hx) {
            this._cookieIdentityChangePending = !0, this._disabled || WJ._set(hS(this._name), !0);
            const Ox = Rc({}, this.props);
            DJ.forEach((xx => delete Ox[xx])), "anonymous" !== tx || "identified" !== Hx && "anonymous" !== rx.$user_state && (WO(xx) || Jx === xx) || (IS(Ox, rx), delete Ox[Ix]), this.props = Ox;
            const Kx = new Set;
            DJ.forEach((xx => {
              var Hx;
              const Ox = null === (Hx = Qt(xx)) || void 0 === Hx ? void 0 : Hx.storageGroup;
              Ox && Kx.add(Ox)
            })), Kx.forEach((xx => {
              if (this._disabled) return;
              const Hx = {};
              Ec(this.props, ((Ox, rx) => {
                var Kx;
                (null === (Kx = Qt(rx)) || void 0 === Kx ? void 0 : Kx.storageGroup) === xx && (Hx[rx] = Ox)
              })), zO(Hx) ? (SJ._remove(this._groupEntryName(xx)), this._slotState[xx] = {}) : SJ._set(this._groupEntryName(xx), Hx) && (this._slotState[xx] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Hx, xx)
              })
            }))
          }
        }
        WJ._get(hS(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const xx of Gt) {
          const Hx = SJ._parse(this._groupEntryName(xx));
          if (Hx && !zO(Hx)) {
            const Ox = this._slotWriteState(xx);
            Ox.persisted = !0, this._mainCarriesGroupKey(xx) || (Ox.fingerprint = this._entryFingerprint(Hx, xx)), this._groupEntryIsStale(xx, Hx) || Rc(this.props, Hx)
          }
        }
      }
      _mainCarriesGroupKey(xx) {
        return Object.keys(this.props).some((Hx => {
          var Ox;
          return (null === (Ox = Qt(Hx)) || void 0 === Ox ? void 0 : Ox.storageGroup) === xx
        }))
      }
      _groupEntryIsStale(xx, Hx) {
        const Ox = rS[xx];
        if (!Ox) return !1;
        const rx = Hx[Ox],
          Kx = this.props[Ox];
        return GO(rx) && GO(Kx) && Kx > rx
      }
      refreshKey(xx) {
        var Hx;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(xx)) return;
        const Ox = this._splitStorage ? null === (Hx = Qt(xx)) || void 0 === Hx ? void 0 : Hx.storageGroup : void 0,
          rx = Ox ? SJ._parse(this._groupEntryName(Ox)) : this.Lj._parse(this._name);
        if (rx && xx in rx) this._setProp(xx, rx[xx], !1);
        else {
          if (Ox) {
            const Hx = this.Lj._parse(this._name);
            if (Hx && xx in Hx) return void this._setProp(xx, Hx[xx], !1)
          }
          this._deleteProp(xx, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const xx = this._saveDebounceMs();
        xx > 0 ? WO(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), xx)) : this._writeNow()
      }
      flush() {
        WO(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !xx) return;
        xx || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || DS.forEach((xx => this.refreshKey(xx))));
        const Hx = !xx && !this._storageMigrationInProgress;
        Hx || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Ox = !!Hx && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && lc.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Ox && this._crossTabFeatureFlagHandlers.forEach((xx => xx())));
        const rx = this._writeEntry(this.Lj, this._name, this.props, JS);
        "written" === rx && this._rememberCurrentCookieProperties(this.props), "failed" !== rx && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Ox && this._crossTabFeatureFlagHandlers.forEach((xx => xx()))
      }
      _writeNowSplit() {
        const {
          main: xx,
          groups: Hx
        } = this._partitionProps(), Ox = this._writeEntry(this.Lj, this._name, xx, JS);
        "written" === Ox && this._rememberCurrentCookieProperties(xx), "failed" !== Ox && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), tS.forEach((xx => {
          var Hx;
          (null === (Hx = Qt(xx)) || void 0 === Hx ? void 0 : Hx.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(xx)
        })));
        for (const Kx of Gt) {
          var rx;
          const xx = Hx[Kx];
          if (zO(xx) && !(null === (rx = this._slotState[Kx]) || void 0 === rx ? void 0 : rx.persisted)) {
            tS.forEach((xx => {
              var Hx;
              (null === (Hx = Qt(xx)) || void 0 === Hx ? void 0 : Hx.storageGroup) === Kx && this._pendingCrossTabFeatureFlagChanges.delete(xx)
            }));
            continue
          }
          const Ox = this._writeEntry(SJ, this._groupEntryName(Kx), xx, Kx);
          "failed" !== Ox && tS.forEach((xx => {
            const Hx = Qt(xx);
            (null == Hx ? void 0 : Hx.storageGroup) !== Kx || "written" !== Ox && Hx.volatile || this._pendingCrossTabFeatureFlagChanges.delete(xx)
          }))
        }
      }
      _partitionProps() {
        const xx = {},
          Hx = {
            flags: {},
            surveys: {}
          };
        return Ec(this.props, ((Ox, rx) => {
          var Kx;
          const hx = null === (Kx = Qt(rx)) || void 0 === Kx ? void 0 : Kx.storageGroup;
          hx ? Hx[hx][rx] = Ox : xx[rx] = Ox
        })), {
          main: xx,
          groups: Hx
        }
      }
      _entryFingerprint(xx, Hx) {
        if (Hx === JS) return JSON.stringify(xx) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Ox = {};
        return Ec(xx, ((xx, Hx) => {
          var rx;
          Ox[Hx] = (null === (rx = Qt(Hx)) || void 0 === rx ? void 0 : rx.volatile) ? "__volatile__" : xx
        })), JSON.stringify(Ox)
      }
      _writeEntry(xx, Hx, Ox, rx) {
        const Kx = this._slotWriteState(rx);
        if (rx !== JS && !Kx.oj && !WO(Kx.fingerprint)) return "skipped";
        let hx;
        try {
          if (hx = this._entryFingerprint(Ox, rx), hx === Kx.fingerprint) return Kx.oj = !1, "skipped"
        } catch (xx) {
          hx = void 0
        }
        return xx._set(Hx, Ox, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Kx.oj = !1, rx !== JS && (Kx.persisted = !0), WO(hx) || (Kx.fingerprint = hx), this._splitStorageEligible && (Kx.storageValue = SJ._get(Hx)), "written") : (this._config.debug && lc.warn(`failed to persist storage entry "${Hx}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: xx = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), WO(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Lj._remove(this._name, !1), this.Lj._remove(this._name, !0), !xx && this._ownsSplitStorage)
          for (const Hx of Gt) SJ._remove(this._groupEntryName(Hx));
        xx ? delete this._slotState[JS] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(xx, Hx, Ox) {
        if (PO(xx)) {
          this.syncCookieProperties(), WO(Hx) && (Hx = "None"), this._expire_days = WO(Ox) ? this._default_expiry : Ox;
          let rx = !1;
          if (Ec(xx, ((xx, Ox) => {
              this.props.hasOwnProperty(Ox) && this.props[Ox] !== Hx || (this._setProp(Ox, xx), rx = !0)
            })), rx) return this.save(), !0
        }
        return !1
      }
      register(xx, Hx) {
        if (PO(xx)) {
          this.syncCookieProperties(), this._expire_days = WO(Hx) ? this._default_expiry : Hx;
          let Ox = !1;
          if (Ec(xx, ((Hx, rx) => {
              xx.hasOwnProperty(rx) && (this.props[rx] !== Hx || PO(Hx) || TO(Hx)) && (this._setProp(rx, Hx), Ox = !0)
            })), Ox) return this.save(), !0
        }
        return !1
      }
      unregister(xx) {
        this.syncCookieProperties();
        const Hx = "string" == typeof xx ? [xx] : xx;
        let Ox = !1;
        for (const rx of Hx) rx in this.props && (this._deleteProp(rx), Ox = !0);
        Ox && this.save()
      }
      update_campaign_params() {
        const xx = null == vH ? void 0 : vH.URL;
        if (xx === this._campaign_params_url) return;
        const Hx = Bt(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Ox = !zO(Lc(Hx));
        return Ox && this.register(Hx), this._campaign_params_url = xx, Ox ? Hx : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const xx = null == vH ? void 0 : vH.referrer;
          return xx ? gt(xx) : {}
        }())
      }
      update_referrer_info() {
        var xx;
        this.register_once({
          $referrer: vt(),
          $referring_domain: (null == vH ? void 0 : vH.referrer) && (null === (xx = pt(vH.referrer)) || void 0 === xx ? void 0 : xx.host) || yt
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const xx = xS(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [WH]: this._storesIdentityInCookie ? {
            r: cS(xx.r),
            u: xx.u ? cS(xx.u) : void 0
          } : xx
        }, void 0)
      }
      get_initial_props() {
        const xx = {};
        Ec([zH, PH], (Hx => {
          const Ox = this.props[Hx];
          Ox && Ec(Ox, (function(Hx, Ox) {
            xx["$initial_" + IO(Ox)] = Hx
          }))
        }));
        const Hx = this.props[WH];
        if (Hx) {
          const Ox = function(xx) {
            const Hx = HS(xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Ox = {};
            return Ec(Hx, (function(xx, Hx) {
              Ox[`$initial_${IO(Hx)}`] = xx
            })), Ox
          }(Hx, this._config.disable_capture_url_hashes);
          Rc(xx, Ox)
        }
        return xx
      }
      safe_merge(xx) {
        return Ec(this.props, (function(Hx, Ox) {
          Ox in xx || (xx[Ox] = Hx)
        })), xx
      }
      update_config(xx, Hx, Ox) {
        const rx = xx.persistence !== Hx.persistence,
          Kx = !((xx, Hx) => {
            if (xx.length !== Hx.length) return !1;
            const Ox = [...xx].sort(),
              rx = [...Hx].sort();
            return Ox.every(((xx, Hx) => xx === rx[Hx]))
          })(xx.cookie_persisted_properties || [], Hx.cookie_persisted_properties || []),
          hx = rx || Kx,
          cx = xx.cookieWinsOnConflict !== Hx.cookieWinsOnConflict,
          Jx = xx.disable_persistence || !!Ox,
          tx = !!this._disabled && !Jx;
        Jx || this._syncCookieProperties(Hx, tx), this._config = xx, !Jx && (rx || Kx || cx) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(fK(fK({}, xx), {}, {
          cookie_persisted_properties: Hx.cookie_persisted_properties
        }), tx));
        const Sx = hx || cx ? this._buildStorage(xx) : this.Lj;
        this._truncateExistingPersonInfoForCookie();
        const Dx = this._resolveSplitStorage(xx),
          ox = hx || Dx !== this._splitStorage,
          ix = !Jx && (ox || xx.cross_subdomain_cookie !== this._cross_subdomain || xx.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(tx);
        this._storageMigrationInProgress = ox;
        try {
          if (this._default_expiry = this._expire_days = xx.cookie_expiration, this.set_disabled(Jx), this.set_cross_subdomain(xx.cross_subdomain_cookie), this.set_secure(xx.secure_cookie), ox) {
            const xx = this.props;
            this.clear(), this.Lj = Sx, this._splitStorage = Dx, this.props = xx, this.save()
          } else cx && (this.Lj = Sx, Jx || (delete this._slotState[JS], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, ix && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const xx = this.props[WH];
        if (!this._storesIdentityInCookie || !PO(xx) || "string" != typeof xx.r) return;
        const Hx = cS(xx.r),
          Ox = "string" == typeof xx.u ? cS(xx.u) : xx.u;
        Hx === xx.r && Ox === xx.u || this._setProp(WH, fK(fK({}, xx), {}, {
          r: Hx,
          u: Ox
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
      set_event_timer(xx, Hx) {
        const Ox = this.props.__timers || {};
        Ox[xx] = Hx, this._setProp(mx, Ox), this.save()
      }
      remove_event_timer(xx) {
        const Hx = this.props.__timers || {},
          Ox = Hx[xx];
        return WO(Ox) || (delete Hx[xx], this._setProp(mx, Hx), this.save()), Ox
      }
      get_property(xx) {
        return this.props[xx]
      }
      set_property(xx, Hx) {
        this._setProp(xx, Hx), this.save()
      }
      _setProp(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var rx;
        const Kx = this.props[xx];
        this.props[xx] = Hx, Ox && ("distinct_id" !== xx && "$user_state" !== xx || Kx === Hx || (this._localIdentityChangePending = !0), oS(xx) && !iS(Kx, Hx) && this._metaIdentifierChangePending.add(xx), this._markPendingCrossTabFeatureFlagChanges(xx, Kx, Hx), (null === (rx = Qt(xx)) || void 0 === rx ? void 0 : rx.volatile) || this._markGroupDirty(xx))
      }
      _deleteProp(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[xx], Hx && (SS(xx) && this._setCrossTabFeatureFlagChangesPending(xx, !0), oS(xx) && this._metaIdentifierChangePending.add(xx), this._markGroupDirty(xx))
      }
      _markGroupDirty(xx) {
        var Hx;
        const Ox = null === (Hx = Qt(xx)) || void 0 === Hx ? void 0 : Hx.storageGroup;
        Ox && (this._slotWriteState(Ox).oj = !0)
      }
      _slotWriteState(xx) {
        return this._slotState[xx] || (this._slotState[xx] = {})
      }
    };
    const NS = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      AS = "events",
      fS = "cancelEvents",
      TS = "popover",
      aS = "api",
      PS = "widget",
      zS = "survey shown",
      WS = "survey dismissed",
      YS = "survey sent",
      FS = "$survey_id",
      uS = "$survey_iteration",
      dS = "$survey_last_seen_date",
      GS = "popover",
      bS = "inline";

    function MS(xx) {
      let Hx = !0;
      return {
        dispose() {
          if (Hx) {
            Hx = !1;
            const Ox = xx();
            Ox && aO(Ox.then) && Ox.then(void 0, (() => {}))
          }
        }
      }
    }
    const QS = "product tour shown",
      mS = "$product_tour_last_seen_date",
      sS = "$product_tour_type",
      nS = ec("[RateLimiter]");
    var lS = class {
      constructor(xx) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = xx => {
          const Hx = xx.text;
          if (Hx && Hx.length) try {
            (JSON.parse(Hx).quota_limited || []).forEach((xx => {
              nS.info(`${xx||"events"} is quota limited.`), this.serverLimits[xx] = (new Date).getTime() + 6e4
            }))
          } catch (xx) {
            return void nS.warn(`could not rate limit - continuing. Error: "${null==xx?void 0:xx.message}"`, {
              text: Hx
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
        var Hx, Ox, rx;
        const {
          captureEventsBurstLimit: Kx,
          captureEventsPerSecond: hx
        } = this, cx = (new Date).getTime(), Jx = null !== (Hx = null === (Ox = this.instance.persistence) || void 0 === Ox ? void 0 : Ox.get_property("$capture_rate_limit")) && void 0 !== Hx ? Hx : {
          tokens: Kx,
          last: cx
        };
        Jx.tokens += (cx - Jx.last) / 1e3 * hx, Jx.last = cx, Jx.tokens > Kx && (Jx.tokens = Kx);
        const tx = 1 > Jx.tokens;
        if (tx || xx || (Jx.tokens = Math.max(0, Jx.tokens - 1)), tx && !xx) {
          const xx = (GO(Jx.dropped) ? Jx.dropped : 0) + 1;
          Jx.dropped = xx, !this.lastEventRateLimited && this._captureWarning(xx) && (Jx.dropped = 0)
        }
        return this.lastEventRateLimited = tx, null === (rx = this.instance.persistence) || void 0 === rx || rx.set_property("$capture_rate_limit", Jx), {
          isRateLimited: tx,
          remainingTokens: Jx.tokens
        }
      }
      _isPropertyAllowed(xx) {
        const Hx = this.instance.config.property_denylist;
        return !TO(Hx) || !Hx.includes(xx)
      }
      _triggeringPage() {
        var xx;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == xO ? void 0 : xO.pathname)) return `${null!==(xx=xO.origin)&&void 0!==xx?xx:""}${xO.pathname}`
      }
      _captureWarning(xx) {
        var Hx, Ox;
        const {
          captureEventsBurstLimit: rx,
          captureEventsPerSecond: Kx
        } = this, hx = this._triggeringPage(), cx = this._isPropertyAllowed("$session_id") ? null === (Hx = (Ox = this.instance).get_session_id) || void 0 === Hx ? void 0 : Hx.call(Ox) : void 0, Jx = [`${xx} event(s) dropped since the last warning`, hx ? `triggered on ${hx}` : void 0, cx ? `session ${cx}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Jx}. Config is set to ${Kx} events per second and ${rx} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(xx) {
        const Hx = this.serverLimits[xx || "events"] || !1;
        return !1 !== Hx && (new Date).getTime() < Hx
      }
    };
    const eS = ec("[RemoteConfig]");
    var pS = class {
      constructor(xx) {
        this._instance = xx
      }
      get remoteConfig() {
        var xx;
        return null === (xx = JO._POSTHOG_REMOTE_CONFIG) || void 0 === xx || null === (xx = xx[this._instance.config.token]) || void 0 === xx ? void 0 : xx.config
      }
      _loadRemoteConfigJs(xx) {
        var Hx, Ox, rx;
        (null === (Hx = JO.__PosthogExtensions__) || void 0 === Hx ? void 0 : Hx.loadExternalDependency) ? null === (Ox = JO.__PosthogExtensions__) || void 0 === Ox || null === (rx = Ox.loadExternalDependency) || void 0 === rx || rx.call(Ox, this._instance, "remote-config", (() => xx(this.remoteConfig))): xx()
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
          if (this.remoteConfig) return eS.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void eS.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((xx => {
            if (!xx) return eS.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((xx => {
              this._onRemoteConfig(xx.json, xx)
            }));
            this._onRemoteConfig(xx)
          }))
        } catch (rx) {
          eS.error("Error loading remote config", rx), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(xx, Hx) {
        !xx && Hx && (0 === Hx.statusCode ? Hx.error || eS.warn("Failed to fetch remote config from PostHog.") : eS.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(xx ? {
            ok: !0,
            config: xx
          } : {
            ok: !1
          })
        } catch (xx) {
          eS.error("Error applying remote config", xx)
        }
        if (!1 !== (null == xx ? void 0 : xx.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Ox;
          null === (Ox = this._instance.featureFlags) || void 0 === Ox || Ox.ensureFlagsLoaded()
        } catch (xx) {
          eS.error("Error loading feature flags", xx)
        }
      }
    };
    var ES = Uint8Array,
      RS = Uint16Array,
      US = Uint32Array,
      qS = new ES([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      LS = new ES([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      VS = new ES([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      wS = function(xx, Hx) {
        for (var Ox = new RS(31), rx = 0; 31 > rx; ++rx) Ox[rx] = Hx += 1 << xx[rx - 1];
        var Kx = new US(Ox[30]);
        for (rx = 1; 30 > rx; ++rx)
          for (var hx = Ox[rx]; Ox[rx + 1] > hx; ++hx) Kx[hx] = hx - Ox[rx] << 5 | rx;
        return [Ox, Kx]
      },
      BS = wS(qS, 2),
      ZS = BS[1];
    BS[0][28] = 258, ZS[258] = 28;
    for (var gS = wS(LS, 0)[1], CS = new RS(32768), kS = 0; 32768 > kS; ++kS) {
      var yS = (43690 & kS) >>> 1 | (21845 & kS) << 1;
      CS[kS] = ((65280 & (yS = (61680 & (yS = (52428 & yS) >>> 2 | (13107 & yS) << 2)) >>> 4 | (3855 & yS) << 4)) >>> 8 | (255 & yS) << 8) >>> 1
    }
    var vS = function(xx, Hx, Ox) {
        for (var rx = xx.length, Kx = 0, hx = new RS(Hx); rx > Kx; ++Kx) ++hx[xx[Kx] - 1];
        var cx, Jx = new RS(Hx);
        for (Kx = 0; Hx > Kx; ++Kx) Jx[Kx] = Jx[Kx - 1] + hx[Kx - 1] << 1;
        if (Ox) {
          cx = new RS(1 << Hx);
          var tx = 15 - Hx;
          for (Kx = 0; rx > Kx; ++Kx)
            if (xx[Kx])
              for (var Sx = Kx << 4 | xx[Kx], Dx = Hx - xx[Kx], ox = Jx[xx[Kx] - 1]++ << Dx, ix = ox | (1 << Dx) - 1; ix >= ox; ++ox) cx[CS[ox] >>> tx] = Sx
        } else
          for (cx = new RS(rx), Kx = 0; rx > Kx; ++Kx) cx[Kx] = CS[Jx[xx[Kx] - 1]++] >>> 15 - xx[Kx];
        return cx
      },
      xD = new ES(288);
    for (kS = 0; 144 > kS; ++kS) xD[kS] = 8;
    for (kS = 144; 256 > kS; ++kS) xD[kS] = 9;
    for (kS = 256; 280 > kS; ++kS) xD[kS] = 7;
    for (kS = 280; 288 > kS; ++kS) xD[kS] = 8;
    var HD = new ES(32);
    for (kS = 0; 32 > kS; ++kS) HD[kS] = 5;
    var OD = vS(xD, 9, 0),
      rD = vS(HD, 5, 0),
      KD = function(xx) {
        return (xx / 8 | 0) + (7 & xx && 1)
      },
      hD = function(xx, Hx, Ox) {
        (null == Hx || 0 > Hx) && (Hx = 0), (null == Ox || Ox > xx.length) && (Ox = xx.length);
        var rx = new(xx instanceof RS ? RS : xx instanceof US ? US : ES)(Ox - Hx);
        return rx.set(xx.subarray(Hx, Ox)), rx
      },
      cD = function(xx, Hx, Ox) {
        var rx = Hx / 8 | 0;
        xx[rx] |= Ox <<= 7 & Hx, xx[rx + 1] |= Ox >>> 8
      },
      JD = function(xx, Hx, Ox) {
        var rx = Hx / 8 | 0;
        xx[rx] |= Ox <<= 7 & Hx, xx[rx + 1] |= Ox >>> 8, xx[rx + 2] |= Ox >>> 16
      },
      tD = function(xx, Hx) {
        for (var Ox = [], rx = 0; xx.length > rx; ++rx) xx[rx] && Ox.push({
          s: rx,
          f: xx[rx]
        });
        var Kx = Ox.length,
          hx = Ox.slice();
        if (!Kx) return [new ES(0), 0];
        if (1 == Kx) {
          var cx = new ES(Ox[0].s + 1);
          return cx[Ox[0].s] = 1, [cx, 1]
        }
        Ox.sort((function(xx, Hx) {
          return xx.f - Hx.f
        })), Ox.push({
          s: -1,
          f: 25001
        });
        var Jx = Ox[0],
          tx = Ox[1],
          Sx = 0,
          Dx = 1,
          ox = 2;
        for (Ox[0] = {
            s: -1,
            f: Jx.f + tx.f,
            l: Jx,
            r: tx
          }; Dx != Kx - 1;) Jx = Ox[Ox[ox].f > Ox[Sx].f ? Sx++ : ox++], tx = Ox[Sx != Dx && Ox[ox].f > Ox[Sx].f ? Sx++ : ox++], Ox[Dx++] = {
          s: -1,
          f: Jx.f + tx.f,
          l: Jx,
          r: tx
        };
        var ix = hx[0].s;
        for (rx = 1; Kx > rx; ++rx) hx[rx].s > ix && (ix = hx[rx].s);
        var Xx = new RS(ix + 1),
          Ix = SD(Ox[Dx - 1], Xx, 0);
        if (Ix > Hx) {
          rx = 0;
          var jx = 0,
            Nx = Ix - Hx,
            Ax = 1 << Nx;
          for (hx.sort((function(xx, Hx) {
              return Xx[Hx.s] - Xx[xx.s] || xx.f - Hx.f
            })); Kx > rx; ++rx) {
            var fx = hx[rx].s;
            if (Hx >= Xx[fx]) break;
            jx += Ax - (1 << Ix - Xx[fx]), Xx[fx] = Hx
          }
          for (jx >>>= Nx; jx > 0;) {
            var Tx = hx[rx].s;
            Hx > Xx[Tx] ? jx -= 1 << Hx - Xx[Tx]++ - 1 : ++rx
          }
          for (; rx >= 0 && jx; --rx) {
            var ax = hx[rx].s;
            Xx[ax] == Hx && (--Xx[ax], ++jx)
          }
          Ix = Hx
        }
        return [new ES(Xx), Ix]
      },
      SD = function(xx, Hx, Ox) {
        return -1 == xx.s ? Math.max(SD(xx.l, Hx, Ox + 1), SD(xx.r, Hx, Ox + 1)) : Hx[xx.s] = Ox
      },
      DD = function(xx) {
        for (var Hx = xx.length; Hx && !xx[--Hx];);
        for (var Ox = new RS(++Hx), rx = 0, Kx = xx[0], hx = 1, cx = function(xx) {
            Ox[rx++] = xx
          }, Jx = 1; Hx >= Jx; ++Jx)
          if (xx[Jx] == Kx && Jx != Hx) ++hx;
          else {
            if (!Kx && hx > 2) {
              for (; hx > 138; hx -= 138) cx(32754);
              hx > 2 && (cx(hx > 10 ? hx - 11 << 5 | 28690 : hx - 3 << 5 | 12305), hx = 0)
            } else if (hx > 3) {
              for (cx(Kx), --hx; hx > 6; hx -= 6) cx(8304);
              hx > 2 && (cx(hx - 3 << 5 | 8208), hx = 0)
            }
            for (; hx--;) cx(Kx);
            hx = 1, Kx = xx[Jx]
          } return [Ox.subarray(0, rx), Hx]
      },
      oD = function(xx, Hx) {
        for (var Ox = 0, rx = 0; Hx.length > rx; ++rx) Ox += xx[rx] * Hx[rx];
        return Ox
      },
      iD = function(xx, Hx, Ox) {
        var rx = Ox.length,
          Kx = KD(Hx + 2);
        xx[Kx] = 255 & rx, xx[Kx + 1] = rx >>> 8, xx[Kx + 2] = 255 ^ xx[Kx], xx[Kx + 3] = 255 ^ xx[Kx + 1];
        for (var hx = 0; rx > hx; ++hx) xx[Kx + hx + 4] = Ox[hx];
        return 8 * (Kx + 4 + rx)
      },
      XD = function(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
        cD(Hx, Dx++, Ox), ++Kx[256];
        for (var ox = tD(Kx, 15), ix = ox[0], Xx = ox[1], Ix = tD(hx, 15), jx = Ix[0], Nx = Ix[1], Ax = DD(ix), fx = Ax[0], Tx = Ax[1], ax = DD(jx), Px = ax[0], zx = ax[1], Wx = new RS(19), Yx = 0; fx.length > Yx; ++Yx) Wx[31 & fx[Yx]]++;
        for (Yx = 0; Px.length > Yx; ++Yx) Wx[31 & Px[Yx]]++;
        for (var Fx = tD(Wx, 7), ux = Fx[0], dx = Fx[1], Gx = 19; Gx > 4 && !ux[VS[Gx - 1]]; --Gx);
        var bx, Mx, Qx, mx, sx = Sx + 5 << 3,
          nx = oD(Kx, xD) + oD(hx, HD) + cx,
          lx = oD(Kx, ix) + oD(hx, jx) + cx + 14 + 3 * Gx + oD(Wx, ux) + (2 * Wx[16] + 3 * Wx[17] + 7 * Wx[18]);
        if (nx >= sx && lx >= sx) return iD(Hx, Dx, xx.subarray(tx, tx + Sx));
        if (cD(Hx, Dx, 1 + (nx > lx)), Dx += 2, nx > lx) {
          bx = vS(ix, Xx, 0), Mx = ix, Qx = vS(jx, Nx, 0), mx = jx;
          var ex = vS(ux, dx, 0);
          for (cD(Hx, Dx, Tx - 257), cD(Hx, Dx + 5, zx - 1), cD(Hx, Dx + 10, Gx - 4), Dx += 14, Yx = 0; Gx > Yx; ++Yx) cD(Hx, Dx + 3 * Yx, ux[VS[Yx]]);
          Dx += 3 * Gx;
          for (var px = [fx, Px], Ex = 0; 2 > Ex; ++Ex) {
            var Rx = px[Ex];
            for (Yx = 0; Rx.length > Yx; ++Yx) cD(Hx, Dx, ex[Ux = 31 & Rx[Yx]]), Dx += ux[Ux], Ux > 15 && (cD(Hx, Dx, Rx[Yx] >>> 5 & 127), Dx += Rx[Yx] >>> 12)
          }
        } else bx = OD, Mx = xD, Qx = rD, mx = HD;
        for (Yx = 0; Jx > Yx; ++Yx)
          if (rx[Yx] > 255) {
            var Ux;
            JD(Hx, Dx, bx[257 + (Ux = rx[Yx] >>> 18 & 31)]), Dx += Mx[Ux + 257], Ux > 7 && (cD(Hx, Dx, rx[Yx] >>> 23 & 31), Dx += qS[Ux]);
            var qx = 31 & rx[Yx];
            JD(Hx, Dx, Qx[qx]), Dx += mx[qx], qx > 3 && (JD(Hx, Dx, rx[Yx] >>> 5 & 8191), Dx += LS[qx])
          } else JD(Hx, Dx, bx[rx[Yx]]), Dx += Mx[rx[Yx]];
        return JD(Hx, Dx, bx[256]), Dx + Mx[256]
      },
      ID = new US([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      jD = (new ES(0), function() {
        for (var xx = new US(256), Hx = 0; 256 > Hx; ++Hx) {
          for (var Ox = Hx, rx = 9; --rx;) Ox = (1 & Ox && 3988292384) ^ Ox >>> 1;
          xx[Hx] = Ox
        }
        return xx
      }()),
      ND = function(xx, Hx, Ox) {
        for (; Ox; ++Hx) xx[Hx] = Ox, Ox >>>= 8
      };
    const AD = !!OO || !!HO,
      fD = new WeakMap,
      TD = "text/plain";
    let aD = 0,
      PD = !1;
    const zD = (xx, Hx) => {
        const [Ox, rx] = xx.split("#"), [Kx, hx] = Ox.split("?");
        if (!hx) return xx;
        const cx = hx.split("&").filter((xx => xx.split("=")[0] !== Hx)).join("&");
        return `${Kx}${cx?`?${cx}`:""}${rx?`#${rx}`:""}`
      },
      WD = function(xx, Hx) {
        let Ox = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var rx;
        const [Kx, hx] = xx.split("?"), cx = fK({}, Hx), Jx = null !== (rx = null == hx ? void 0 : hx.split("&").map((xx => {
          var Hx;
          const [rx, Kx] = xx.split("="), hx = Ox && null !== (Hx = cx[rx]) && void 0 !== Hx ? Hx : Kx;
          return delete cx[rx], `${rx}=${hx}`
        }))) && void 0 !== rx ? rx : [], tx = function(xx) {
          let Hx, Ox, rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Kx = [];
          return Ec(xx, (function(xx, rx) {
            WO(xx) || WO(rx) || "undefined" === rx || (Hx = encodeURIComponent((xx => xx instanceof File)(xx) ? xx.name : xx.toString()), Ox = encodeURIComponent(rx), Kx[Kx.length] = Ox + "=" + Hx)
          })), Kx.join(rx)
        }(cx);
        return tx && Jx.push(tx), Jx.length > 0 ? `${Kx}?${Jx.join("&")}` : Kx
      },
      YD = xx => {
        if (xx._encodedBody) return xx._encodedBody;
        const {
          data: Hx,
          compression: Ox
        } = xx;
        if (!Hx) return;
        if (Ox === NS.GZipJS) {
          const xx = function(xx, Hx) {
            void 0 === Hx && (Hx = {});
            var Ox = function() {
                var xx = 4294967295;
                return {
                  p(Hx) {
                    for (var Ox = xx, rx = 0; Hx.length > rx; ++rx) Ox = jD[255 & Ox ^ Hx[rx]] ^ Ox >>> 8;
                    xx = Ox
                  },
                  d: () => 4294967295 ^ xx
                }
              }(),
              rx = xx.length;
            Ox.p(xx);
            var Kx, hx, cx, Jx, tx = (Jx = 10 + ((Kx = Hx).filename && Kx.filename.length + 1 || 0), function(xx, Hx, Ox, rx, Kx, hx) {
                var cx = xx.length,
                  Jx = new ES(rx + cx + 5 * (1 + Math.floor(cx / 7e3)) + 8),
                  tx = Jx.subarray(rx, Jx.length - 8),
                  Sx = 0;
                if (!Hx || 8 > cx)
                  for (var Dx = 0; cx >= Dx; Dx += 65535) {
                    var ox = Dx + 65535;
                    cx > ox ? Sx = iD(tx, Sx, xx.subarray(Dx, ox)) : (tx[Dx] = hx, Sx = iD(tx, Sx, xx.subarray(Dx, cx)))
                  } else {
                    for (var ix = ID[Hx - 1], Xx = ix >>> 13, Ix = 8191 & ix, jx = (1 << Ox) - 1, Nx = new RS(32768), Ax = new RS(jx + 1), fx = Math.ceil(Ox / 3), Tx = 2 * fx, ax = function(Hx) {
                        return (xx[Hx] ^ xx[Hx + 1] << fx ^ xx[Hx + 2] << Tx) & jx
                      }, Px = new US(25e3), zx = new RS(288), Wx = new RS(32), Yx = 0, Fx = 0, ux = (Dx = 0, 0), dx = 0, Gx = 0; cx > Dx; ++Dx) {
                      var bx = ax(Dx),
                        Mx = 32767 & Dx,
                        Qx = Ax[bx];
                      if (Nx[Mx] = Qx, Ax[bx] = Mx, Dx >= dx) {
                        var mx = cx - Dx;
                        if ((Yx > 7e3 || ux > 24576) && mx > 423) {
                          Sx = XD(xx, tx, 0, Px, zx, Wx, Fx, ux, Gx, Dx - Gx, Sx), ux = Yx = Fx = 0, Gx = Dx;
                          for (var sx = 0; 286 > sx; ++sx) zx[sx] = 0;
                          for (sx = 0; 30 > sx; ++sx) Wx[sx] = 0
                        }
                        var nx = 2,
                          lx = 0,
                          ex = Ix,
                          px = Mx - Qx & 32767;
                        if (mx > 2 && bx == ax(Dx - px))
                          for (var Ex = Math.min(Xx, mx) - 1, Rx = Math.min(32767, Dx), Ux = Math.min(258, mx); Rx >= px && --ex && Mx != Qx;) {
                            if (xx[Dx + nx] == xx[Dx + nx - px]) {
                              for (var qx = 0; Ux > qx && xx[Dx + qx] == xx[Dx + qx - px]; ++qx);
                              if (qx > nx) {
                                if (nx = qx, lx = px, qx > Ex) break;
                                var Lx = Math.min(px, qx - 2),
                                  Vx = 0;
                                for (sx = 0; Lx > sx; ++sx) {
                                  var wx = Dx - px + sx + 32768 & 32767,
                                    Bx = wx - Nx[wx] + 32768 & 32767;
                                  Bx > Vx && (Vx = Bx, Qx = wx)
                                }
                              }
                            }
                            px += (Mx = Qx) - (Qx = Nx[Mx]) + 32768 & 32767
                          }
                        if (lx) {
                          Px[ux++] = 268435456 | ZS[nx] << 18 | gS[lx];
                          var Zx = 31 & ZS[nx],
                            gx = 31 & gS[lx];
                          Fx += qS[Zx] + LS[gx], ++zx[257 + Zx], ++Wx[gx], dx = Dx + nx, ++Yx
                        } else Px[ux++] = xx[Dx], ++zx[xx[Dx]]
                      }
                    }
                    Sx = XD(xx, tx, hx, Px, zx, Wx, Fx, ux, Gx, Dx - Gx, Sx)
                  }
                return hD(Jx, 0, rx + KD(Sx) + 8)
              }(hx = xx, null == (cx = Hx).level ? 6 : cx.level, null == cx.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(hx.length)))) : 12 + cx.mem, Jx, 0, !0)),
              Sx = tx.length;
            return function(xx, Hx) {
              var Ox = Hx.filename;
              if (xx[0] = 31, xx[1] = 139, xx[2] = 8, xx[8] = 2 > Hx.level ? 4 : 9 == Hx.level ? 2 : 0, xx[9] = 3, 0 != Hx.mtime && ND(xx, 4, Math.floor(new Date(Hx.mtime || Date.now()) / 1e3)), Ox) {
                xx[3] = 8;
                for (var rx = 0; Ox.length >= rx; ++rx) xx[rx + 10] = Ox.charCodeAt(rx)
              }
            }(tx, Hx), ND(tx, Sx - 8, Ox.d()), ND(tx, Sx - 4, rx), tx
          }(function(xx) {
            var Hx = xx.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(xx);
            for (var Ox = new ES(xx.length + (xx.length >>> 1)), rx = 0, Kx = function(xx) {
                Ox[rx++] = xx
              }, hx = 0; Hx > hx; ++hx) {
              if (rx + 5 > Ox.length) {
                var cx = new ES(rx + 8 + (Hx - hx << 1));
                cx.set(Ox), Ox = cx
              }
              var Jx = xx.charCodeAt(hx);
              128 > Jx ? Kx(Jx) : 2048 > Jx ? (Kx(192 | Jx >>> 6), Kx(128 | 63 & Jx)) : Jx > 55295 && 57344 > Jx ? (Kx(240 | (Jx = 65536 + (1047552 & Jx) | 1023 & xx.charCodeAt(++hx)) >>> 18), Kx(128 | Jx >>> 12 & 63), Kx(128 | Jx >>> 6 & 63), Kx(128 | 63 & Jx)) : (Kx(224 | Jx >>> 12), Kx(128 | Jx >>> 6 & 63), Kx(128 | 63 & Jx))
            }
            return hD(Ox, 0, rx)
          }(et(Hx)), {
            mtime: 0
          });
          return {
            contentType: TD,
            body: xx.buffer.slice(xx.byteOffset, xx.byteOffset + xx.byteLength),
            estimatedSize: xx.byteLength
          }
        }
        if (Ox === NS.Base64) {
          const xx = function(xx) {
              return xx ? btoa(encodeURIComponent(xx).replace(/%([0-9A-F]{2})/g, ((xx, Hx) => String.fromCharCode(parseInt(Hx, 16))))) : xx
            }(et(Hx)),
            Ox = (xx => "data=" + encodeURIComponent("string" == typeof xx ? xx : et(xx)))(xx);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Ox,
            estimatedSize: new Blob([Ox]).size
          }
        }
        const rx = et(Hx);
        return {
          contentType: "application/json",
          body: rx,
          estimatedSize: new Blob([rx]).size
        }
      },
      FD = xx => {
        const Hx = () => "sendBeacon" === xx.transport ? {
          url: WD(xx.url, {
            compression: NS.Base64
          }),
          encodedBody: YD(fK(fK({}, xx), {}, {
            compression: NS.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: zD(xx.url, "compression"),
          encodedBody: YD(fK(fK({}, xx), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Ox;
        try {
          Ox = YD(xx)
        } catch (Ox) {
          if (fh(xx.compression, Et(xx.url, "compression"))) return lc.error("Failed to gzip request body, sending uncompressed payload", Ox), Hx();
          throw Ox
        }
        return Ox && fh(xx.compression, Et(xx.url, "compression")) && !((rx = Ox.body) instanceof ArrayBuffer ? Ah(new Uint8Array(rx)) : ArrayBuffer.isView(rx) && Ah(new Uint8Array(rx.buffer, rx.byteOffset, rx.byteLength))) ? (PD = !0, Hx()) : {
          url: xx.url,
          encodedBody: Ox
        };
        var rx
      },
      uD = xx => {
        try {
          return FD(xx)
        } catch (hx) {
          var Hx;
          return lc.error(hx), void(null === (Hx = xx.callback) || void 0 === Hx || Hx.call(xx, {
            statusCode: 0,
            error: hx
          }))
        }
      },
      dD = function() {
        var xx = LO((function*(xx) {
          const Hx = yield function(xx) {
            return Yh.apply(this, arguments)
          }(et(xx.data), hx.DEBUG, {
            rethrow: !0
          });
          if (!Hx) return xx;
          const Ox = yield Hx.arrayBuffer();
          return fK(fK({}, xx), {}, {
            _encodedBody: {
              contentType: TD,
              body: Ox,
              estimatedSize: Ox.byteLength
            }
          })
        }));
        return function(Hx) {
          return xx.apply(this, arguments)
        }
      }(),
      GD = /Failed to fetch|NetworkError|Load failed/i,
      bD = xx => "TypeError" === (null == xx ? void 0 : xx.name) && GD.test((null == xx ? void 0 : xx.message) || ""),
      MD = xx => {
        try {
          const Hx = function(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof xx || !xx) return;
            const Ox = xx.trim(),
              rx = /^\d+\s*,/.test(Ox) ? Ox.slice(0, Ox.indexOf(",")).trim() : Ox;
            if (/^\d+$/.test(rx)) {
              const xx = 1e3 * Math.min(Number(rx), 300);
              return xx > 0 ? xx : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(rx)) return;
            const Kx = /^\w{3} \w{3} /.test(rx) ? rx + " GMT" : rx,
              hx = Date.parse(Kx) - Hx;
            return Number.isFinite(hx) && hx > 0 ? Math.min(hx, hK) : void 0
          }(xx());
          return WO(Hx) ? void 0 : Math.min(Hx, 3e4)
        } catch (xx) {
          return
        }
      },
      QD = xx => {
        const Hx = uD(xx);
        if (!Hx) return;
        const Ox = new OO;
        fD.set(Ox, !0);
        const {
          url: rx,
          encodedBody: Kx
        } = Hx;
        Ox.open(xx.method || "GET", rx, !0);
        const {
          contentType: hx,
          body: cx
        } = null != Kx ? Kx : {};
        Ec(xx.headers, (function(xx, Hx) {
          Ox.setRequestHeader(Hx, xx)
        })), hx && Ox.setRequestHeader("Content-Type", hx), xx.timeout && (Ox.timeout = xx.timeout), Ox.onreadystatechange = () => {
          if (4 === Ox.readyState) {
            var Hx;
            const rx = {
              statusCode: Ox.status,
              text: Ox.responseText
            };
            if (200 === Ox.status) try {
              rx.json = JSON.parse(Ox.responseText)
            } catch (xx) {}
            null === (Hx = xx.callback) || void 0 === Hx || Hx.call(xx, rx, MD((() => Ox.getResponseHeader("Retry-After"))))
          }
        }, Ox.send(cx)
      },
      mD = xx => {
        const Hx = uD(xx);
        if (!Hx) return;
        const {
          url: Ox,
          encodedBody: rx
        } = Hx, {
          contentType: Kx,
          body: hx,
          estimatedSize: cx
        } = null != rx ? rx : {}, Jx = new Headers;
        Ec(xx.headers, (function(xx, Hx) {
          Jx.append(Hx, xx)
        })), Kx && Jx.append("Content-Type", Kx);
        let tx = null,
          Sx = !1;
        if (rO) {
          const Hx = new rO;
          tx = {
            signal: Hx.signal,
            timeout: setTimeout((() => {
              Sx = !0;
              try {
                Hx.abort(SK("AbortError", "PostHog request timed out" + ((Ox = xx.timeout) ? ` after ${Ox}ms` : "")))
              } catch (xx) {
                ox(xx)
              }
              var Ox
            }), xx.timeout)
          }
        }
        let Dx = !1;
        const ox = Hx => {
          var Ox;
          Dx || (Dx = !0, Sx && "AbortError" === (null == Hx ? void 0 : Hx.name) || bD(Hx) ? lc.warn(Hx) : lc.error(Hx), null === (Ox = xx.callback) || void 0 === Ox || Ox.call(xx, {
            statusCode: 0,
            error: Hx
          }))
        };
        let ix = 0;
        const Xx = () => {
          aD -= ix, ix = 0, tx && clearTimeout(tx.timeout)
        };
        try {
          const Hx = fK({
              method: (null == xx ? void 0 : xx.method) || "GET",
              headers: Jx,
              referrerPolicy: "strict-origin",
              body: hx,
              signal: null == tx ? void 0 : tx.signal
            }, xx.fetchOptions),
            rx = null != cx ? cx : WO(hx) ? 0 : void 0;
          Hx.keepalive = "POST" === Hx.method && !xx._keepaliveDisabled && !1 !== Hx.keepalive && Hx.body === hx && !WO(rx) && rx >= 0 && 52428.8 > aD + rx, Hx.keepalive && (ix = rx, aD += ix), HO(Ox, Hx).then((Hx => Hx.text().then((Ox => {
            var rx;
            if (Dx) return;
            const Kx = {
              statusCode: Hx.status,
              text: Ox
            };
            if (200 === Hx.status) try {
              Kx.json = JSON.parse(Ox)
            } catch (xx) {
              lc.error(xx)
            }
            Dx = !0, Xx(), null === (rx = xx.callback) || void 0 === rx || rx.call(xx, Kx, MD((() => Hx.headers.get("Retry-After"))))
          })))).catch((xx => {
            Xx(), ox(xx)
          })).finally(Xx)
        } catch (xx) {
          Xx(), ox(xx)
        }
      },
      sD = xx => {
        try {
          var Hx;
          const {
            url: Ox,
            encodedBody: rx
          } = FD(xx), {
            contentType: Kx,
            body: hx,
            estimatedSize: cx
          } = null != rx ? rx : {};
          if (!hx) return;
          const Jx = hx instanceof Blob ? hx : new Blob([hx], {
            type: Kx
          });
          if (yH.sendBeacon(Ox, Jx)) return;
          const tx = TO(xx.data) ? xx.data : null === (Hx = xx.data) || void 0 === Hx ? void 0 : Hx.batch;
          if (TO(tx) && tx.length > 1 && (null != cx ? cx : 0) > 16384) {
            const Hx = Math.ceil(tx.length / 2),
              Ox = Hx => TO(xx.data) ? Hx : fK(fK({}, xx.data), {}, {
                batch: Hx
              });
            return sD(fK(fK({}, xx), {}, {
              data: Ox(tx.slice(0, Hx))
            })), void sD(fK(fK({}, xx), {}, {
              data: Ox(tx.slice(Hx))
            }))
          }
          lc.warn(`Beacon of ~${null!=cx?cx:0} bytes was rejected by the browser, falling back to ${HO?"fetch":"XHR"}`), HO ? mD(fK(fK({}, xx), {}, {
            _keepaliveDisabled: !0
          })) : QD(xx)
        } catch (xx) {
          lc.warn("Beacon send failed", xx)
        }
      },
      nD = (xx, Hx, Ox, rx) => {
        const Kx = "query" === rx ? "POST" === Hx ? "sent_at" : "_" : void 0;
        return WD(Ox === NS.GZipJS ? zD(xx, "compression") : xx, fK(fK({}, Kx ? {
          [Kx]: Date.now().toString()
        } : {}), Ox === NS.GZipJS ? {} : {
          compression: Ox
        }))
      },
      lD = (() => {
        const xx = [];
        return HO && xx.push({
          transport: "fetch",
          method: mD
        }), OO && xx.push({
          transport: "XHR",
          method: QD
        }), (null == yH ? void 0 : yH.sendBeacon) && xx.push({
          transport: "sendBeacon",
          method: sD
        }), xx
      })();
    let eD = !AD && -1 === (null == hO ? void 0 : hO.indexOf("MSIE")) && -1 === (null == hO ? void 0 : hO.indexOf("Mozilla"));

    function pD(xx, Hx, Ox) {
      var rx, Kx, hx;
      Ox && (Hx = fK(fK({}, Hx), {}, {
        callback: xx => Ox(xx)
      })), xx.__loaded ? eD ? xx.__request_queue.push(Hx) : xx.rateLimiter.isServerRateLimited(Hx.batchKey) ? Hx.fireCallbackOnDrop && (null === (Kx = Hx.callback) || void 0 === Kx || Kx.call(Hx, {
        statusCode: 429
      })) : (Hx.transport = Hx.transport || xx.config.api_transport, Hx.headers = fK(fK({}, xx.config.request_headers), Hx.headers), Hx.compression = "best-available" === Hx.compression ? null !== (rx = xx.compression) && void 0 !== rx ? rx : Hx.compressionFallback : Hx.compression, (WO(xx.config.disable_beacon) ? xx.config.__preview_disable_beacon : xx.config.disable_beacon) && (Hx.disableTransport = ["sendBeacon"]), Hx.fetchOptions = Hx.fetchOptions || xx.config.fetch_options, ((xx, Hx) => {
        var Ox, rx, Kx;
        const hx = fK(fK({}, xx), {}, {
          callback: null != Hx ? Hx : Hx => {
            var Ox;
            return null === (Ox = xx.callback) || void 0 === Ox ? void 0 : Ox.call(xx, Hx)
          }
        });
        hx.timeout = hx.timeout || 6e4;
        const cx = null !== (Ox = hx.transport) && void 0 !== Ox ? Ox : "fetch";
        "sendBeacon" === cx && WO(hx.compression) && hx.data && (hx.compression = NS.Base64), "POST" === hx.method && hx.data && ("capture-body" === hx.timestampMode ? hx.data = (xx => {
          var Hx, Ox;
          const rx = (TO(xx) ? xx : [xx]).map((xx => fK(fK({}, xx), xx.timestamp instanceof Date && !isNaN(xx.timestamp.getTime()) ? {
              timestamp: xx.timestamp.toISOString()
            } : {}))),
            Kx = rx[0];
          return {
            api_key: null !== (Hx = null == Kx || null === (Ox = Kx.properties) || void 0 === Ox ? void 0 : Ox.token) && void 0 !== Hx ? Hx : null == Kx ? void 0 : Kx.token,
            batch: rx,
            sent_at: (new Date).toISOString()
          }
        })(hx.data) : "body" === hx.timestampMode && (hx.data = function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return TO(xx) ? xx.map((xx => fK(fK({}, xx), {}, {
            sent_at: Hx
          }))) : fK(fK({}, xx), {}, {
            sent_at: Hx
          })
        }(hx.data))), hx.url = nD(hx.url, hx.method, hx.compression, hx.timestampMode);
        const Jx = lD.filter((xx => !hx.disableTransport || !xx.transport || !hx.disableTransport.includes(xx.transport))),
          tx = null !== (rx = null === (Kx = function(xx, Hx) {
            for (let Ox = 0; xx.length > Ox; Ox++)
              if (Hx(xx[Ox])) return xx[Ox]
          }(Jx, (xx => xx.transport === cx))) || void 0 === Kx ? void 0 : Kx.method) && void 0 !== rx ? rx : Jx[0].method;
        if (!tx) throw new Error("No available transport method");
        const Sx = xx => {
          try {
            tx(xx)
          } catch (xx) {
            var Hx;
            bD(xx) ? lc.warn(xx) : lc.error(xx), null === (Hx = hx.callback) || void 0 === Hx || Hx.call(hx, {
              statusCode: 0,
              error: xx
            })
          }
        };
        "sendBeacon" !== cx && !hx.preferSyncCompression && hx.data && hx.compression === NS.GZipJS && KO && "undefined" != typeof Promise && !PD ? dD(hx).then((xx => {
          Sx(xx)
        })).catch((Hx => {
          if (Th(Hx)) return PD = !0, void Sx(fK(fK({}, hx), {}, {
            compression: void 0,
            url: nD(xx.url, xx.method, void 0, xx.timestampMode)
          }));
          (xx => {
            if (!xx || "object" != typeof xx) return !1;
            const Hx = "name" in xx ? String(xx.name) : "";
            return Th(xx) || Hx === Nh
          })(Hx) && (PD = !0), Sx(hx)
        })) : Sx(hx)
      })(Hx, ((rx, Kx) => {
        var hx, cx, Jx;
        xx.rateLimiter.checkForLimiting(rx), 400 > rx.statusCode || null === (hx = (cx = xx.config).on_request_error) || void 0 === hx || hx.call(cx, rx), Ox ? Ox(rx, Kx) : null === (Jx = Hx.callback) || void 0 === Jx || Jx.call(Hx, rx)
      }))) : Hx.fireCallbackOnDrop && (null === (hx = Hx.callback) || void 0 === hx || hx.call(Hx, {
        statusCode: 0
      }))
    }
    var ED = class {
      constructor(xx, Hx) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = ZO((null == Hx ? void 0 : Hx.flush_interval_ms) || 3e3, 250, 5e3, lc.createLogger("flush interval"), 3e3), this._sendRequest = xx
      }
      enqueue(xx) {
        this._queue.push(xx), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const xx = this._queue.length > 0 ? this._formatQueue() : {},
          Hx = Object.values(xx);
        [...Hx.filter((xx => 0 === xx.url.indexOf("/e"))), ...Hx.filter((xx => 0 !== xx.url.indexOf("/e")))].map((xx => {
          this._sendRequestSafely(fK(fK({}, xx), {}, {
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
          for (const Hx in xx) this._sendRequestSafely(xx[Hx])
        }
      }
      _sendRequestSafely(xx, Hx) {
        try {
          this._sendRequest(xx, Hx)
        } catch (xx) {
          lc.error(xx)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const xx = {},
          Hx = {};
        Ec(this._queue, (Ox => {
          var rx;
          const Kx = Ox,
            hx = ((Kx ? Kx.batchKey : null) || Kx.url) + (Kx.batchGroup ? `:${Kx.batchGroup}` : "");
          WO(xx[hx]) && (xx[hx] = fK(fK({}, Kx), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Hx[hx] = []), null === (rx = xx[hx].data) || void 0 === rx || rx.push(Kx.data), Kx.callback && Hx[hx].push(Kx.callback)
        }));
        for (const Ox in Hx) {
          const rx = Hx[Ox];
          rx.length && (xx[Ox].callback = xx => {
            for (const Hx of rx) Hx(xx)
          })
        }
        return this._queue = [], xx
      }
    };
    const RD = ["retriesPerformedSoFar"];
    var UD = class {
        constructor(xx) {
          this._instance = xx, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!WO(CH) && "onLine" in CH.navigator) {
            if (this._areWeOnline = CH.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Zc(CH, "online", this._onlineListener), Zc(CH, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(xx, Hx) {
          let {
            retriesPerformedSoFar: Ox
          } = xx, rx = Fh(xx, RD);
          bO(Ox) && (rx.url = WD(rx.url, {
            retry_count: Ox
          })), pD(this._instance, Hx ? fK(fK({}, rx), {}, {
            transport: Hx
          }) : rx, ((xx, Hx) => {
            var Kx;
            if (200 !== xx.statusCode && (400 > xx.statusCode || xx.statusCode >= 500)) {
              if ((0 === xx.statusCode ? 3 : 10) > (null != Ox ? Ox : 0)) return void this._enqueue(fK({
                retriesPerformedSoFar: Ox
              }, rx), Hx);
              0 === xx.statusCode && lc.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Ox?Ox:0} retries.`)
            }
            null === (Kx = rx.callback) || void 0 === Kx || Kx.call(rx, xx)
          }))
        }
        _enqueue(xx, Hx) {
          const Ox = xx.retriesPerformedSoFar || 0;
          xx.retriesPerformedSoFar = Ox + 1;
          const rx = Math.max(function(xx) {
              const Hx = 3e3 * Math.pow(2, xx),
                Ox = Hx / 2,
                rx = Math.min(18e5, Hx),
                Kx = (Math.random() - .5) * (rx - Ox);
              return Math.ceil(rx + Kx)
            }(Ox), null != Hx ? Hx : 0),
            Kx = Date.now() + rx;
          this._queue.push({
            retryAt: Kx,
            requestOptions: xx
          });
          let hx = `Enqueued failed request for retry in ${rx}`;
          navigator.onLine || (hx += " (Browser is offline)"), lc.warn(hx), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const xx = Date.now(),
            Hx = [],
            Ox = this._queue.filter((Ox => xx > Ox.retryAt || (Hx.push(Ox), !1)));
          if (this._queue = Hx, Ox.length > 0)
            for (const {
                requestOptions: rx
              }
              of Ox) this.retriableRequest(rx)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, WO(CH) || (this._onlineListener && (CH.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (CH.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: xx
            }
            of this._queue) try {
            this._instance._send_request(fK(fK({}, xx), {}, {
              callback: TO(xx.data) ? void 0 : xx.callback,
              transport: "sendBeacon"
            }))
          } catch (rx) {
            lc.error(rx)
          }
          this._queue = []
        }
      },
      qD = class {
        constructor(xx) {
          this._instance = xx, this._updateScrollData = () => {
            var xx, Hx, Ox, rx;
            this._context || (this._context = {});
            const Kx = this.scrollElement(),
              hx = this.scrollY(),
              cx = Kx ? Math.max(0, Kx.scrollHeight - Kx.clientHeight) : 0,
              Jx = hx + ((null == Kx ? void 0 : Kx.clientHeight) || 0),
              tx = (null == Kx ? void 0 : Kx.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(hx), this._context.maxScrollY = Math.max(hx, null !== (xx = this._context.maxScrollY) && void 0 !== xx ? xx : 0), this._context.maxScrollHeight = Math.max(cx, null !== (Hx = this._context.maxScrollHeight) && void 0 !== Hx ? Hx : 0), this._context.lastContentY = Jx, this._context.maxContentY = Math.max(Jx, null !== (Ox = this._context.maxContentY) && void 0 !== Ox ? Ox : 0), this._context.maxContentHeight = Math.max(tx, null !== (rx = this._context.maxContentHeight) && void 0 !== rx ? rx : 0)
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
          Zc(CH, "scroll", this._updateScrollData, {
            capture: !0
          }), Zc(CH, "scrollend", this._updateScrollData, {
            capture: !0
          }), Zc(CH, "resize", this._updateScrollData)
        }
        scrollElement() {
          var xx;
          if (!this._scrollRoot) return null == CH || null === (xx = CH.document) || void 0 === xx ? void 0 : xx.documentElement;
          {
            const xx = TO(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Ox of xx) {
              var Hx;
              const xx = null == CH || null === (Hx = CH.document) || void 0 === Hx ? void 0 : Hx.querySelector(Ox);
              if (xx) return xx
            }
          }
        }
        _scrollPosition(xx) {
          var Hx, Ox;
          const rx = "y" === xx ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const xx = this.scrollElement();
            return xx && xx[rx] || 0
          }
          return CH ? "y" === xx ? CH.scrollY || CH.pageYOffset || (null === (Hx = CH.document) || void 0 === Hx || null === (Hx = Hx.documentElement) || void 0 === Hx ? void 0 : Hx.scrollTop) || 0 : CH.scrollX || CH.pageXOffset || (null === (Ox = CH.document) || void 0 === Ox || null === (Ox = Ox.documentElement) || void 0 === Ox ? void 0 : Ox.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const LD = xx => xS(null == xx ? void 0 : xx.config.mask_personal_data_properties, null == xx ? void 0 : xx.config.custom_personal_data_properties, null == xx ? void 0 : xx.config.disable_capture_url_hashes);
    var VD = class {
        constructor(xx, Hx, Ox, rx) {
          this._onSessionIdCallback = xx => {
            const Hx = this._getStored();
            if (Hx && Hx.sessionId === xx) return;
            const Ox = {
              sessionId: xx,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [TH]: Ox
            })
          }, this._instance = xx, this._sessionIdManager = Hx, this._persistence = Ox, this._sessionSourceParamGenerator = rx || LD, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[TH]
        }
        getSetOnceProps() {
          var xx;
          const Hx = null === (xx = this._getStored()) || void 0 === xx ? void 0 : xx.props;
          return Hx ? "r" in Hx ? HS(Hx, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Hx.referringDomain,
            $pathname: Hx.initialPathName,
            utm_source: Hx.utm_source,
            utm_campaign: Hx.utm_campaign,
            utm_medium: Hx.utm_medium,
            utm_content: Hx.utm_content,
            utm_term: Hx.utm_term
          } : {}
        }
        getSessionProps() {
          const xx = {};
          return Ec(Lc(this.getSetOnceProps()), ((Hx, Ox) => {
            "$current_url" === Ox && (Ox = "url"), xx[`$session_entry_${IO(Ox)}`] = Hx
          })), xx
        }
      },
      wD = class {
        on(xx, Hx) {
          return this._events[xx] || (this._events[xx] = []), this._events[xx].push(Hx), () => {
            this._events[xx] = this._events[xx].filter((xx => xx !== Hx))
          }
        }
        emit(xx, Hx) {
          for (const Ox of this._events[xx] || []) Ox(Hx);
          for (const Ox of this._events["*"] || []) Ox(xx, Hx)
        }
        constructor() {
          this._events = {}
        }
      };
    const BD = ec("[SessionId]"),
      ZD = 864e5;
    var gD = class {
      on(xx, Hx) {
        return this._eventEmitter.on(xx, Hx)
      }
      constructor(xx, Hx, Ox) {
        var rx;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new wD, this._sessionHasBeenIdleTooLong = (xx, Hx) => !(!bO(xx) || !bO(Hx)) && Math.abs(xx - Hx) > this.sessionTimeoutMs, !xx.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === xx.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = xx.config, this._persistence = xx.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Hx || OJ, this._windowIdGenerator = Ox || OJ;
        const Kx = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * ZO(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, BD.createLogger("session_idle_timeout_seconds"), 1800), xx.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Kx + "_window_id", this._primary_window_exists_storage_key = "ph_" + Kx + "_primary_window_exists", this._canUseSessionStorage()) {
          const xx = WJ._parse(this._window_id_storage_key),
            Hx = WJ._parse(this._primary_window_exists_storage_key);
          xx && !Hx ? this._windowId = xx : WJ._remove(this._window_id_storage_key), WJ._set(this._primary_window_exists_storage_key, !0)
        }(null === (rx = this._config.bootstrap) || void 0 === rx ? void 0 : rx.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(xx) {
        return WO(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(xx), this._sessionId && xx(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Hx => Hx !== xx))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && WJ._is_supported()
      }
      _setWindowId(xx) {
        xx !== this._windowId && (this._windowId = xx, this._canUseSessionStorage() && WJ._set(this._window_id_storage_key, xx))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? WJ._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(xx) {
        const Hx = this._lastPersistedActivityTimestamp;
        return !uO(Hx) && !uO(xx) && 5e3 > Math.abs(xx - Hx)
      }
      _setSessionId(xx, Hx, Ox) {
        const rx = Hx !== this._sessionActivityTimestamp,
          Kx = !(xx !== this._sessionId || Ox !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Ox, this._sessionActivityTimestamp = Hx, this._sessionId = xx, Kx && !rx || Kx && this._isActivityChangeBelowGranularity(Hx) || (this._lastPersistedActivityTimestamp = Hx, this._persistence.register({
          [yx]: [Hx, xx, Ox]
        }))
      }
      _useCrossTabRefreshHardening() {
        var xx;
        const Hx = null === (xx = this._config) || void 0 === xx ? void 0 : xx.persistence_save_debounce_ms;
        return bO(Hx) && Hx > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(yx) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var xx;
        if (uO(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Hx, Ox] = this._getSessionId();
        Hx === this._sessionId && Ox === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [yx]: [this._sessionActivityTimestamp, null !== (xx = this._sessionId) && void 0 !== xx ? xx : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [xx] = this._getSessionId(), Hx = bO(xx) ? xx : 0, Ox = bO(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Hx, Ox)
      }
      _isSessionIdleAfterCrossTabRefresh(xx) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(xx, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const xx = this._persistence.props[yx];
        return TO(xx) && 2 === xx.length && xx.push(xx[0]), xx || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Ox = (xx => {
              const Hx = xx.replace(/-/g, "");
              if (32 !== Hx.length) throw new Error("Not a valid UUID");
              if ("7" !== Hx[12]) throw new Error("Not a UUIDv7");
              return parseInt(Hx.substring(0, 12), 16)
            })(xx);
            return Ox > Hx + 6e4 ? void BD.error("Bootstrap sessionID cannot be in the future") : Ox
          } catch (xx) {
            return void BD.error("Invalid sessionID in bootstrap", xx)
          }
        }(xx);
        return !WO(Ox) && (Hx ? this._pendingBootstrapSession = {
          sessionId: xx,
          sessionStartTimestamp: Ox
        } : this._setSessionId(xx, (new Date).getTime(), Ox), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && CH && (CH.removeEventListener(VH, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && WJ._remove(this._primary_window_exists_storage_key)
        }, Zc(CH, VH, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const rx = Hx || (new Date).getTime(),
          Kx = this._sessionId;
        if (Ox) this._lastCookieSyncTimestamp = rx;
        else if (uO(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > rx || rx - this._lastCookieSyncTimestamp >= 1e3) {
          var hx, cx;
          null === (hx = (cx = this._persistence).syncCookieProperties) || void 0 === hx || hx.call(cx), this._lastCookieSyncTimestamp = rx
        }
        let [, Jx, tx] = this._getSessionId();
        const Sx = !WO(Kx) && Jx !== Kx,
          Dx = this._freshestActivityTimestamp();
        let ox = this._getWindowId();
        const ix = this._pendingBootstrapSession,
          Xx = !!ix && (ix.sessionStartTimestamp > rx + 6e4 || rx - ix.sessionStartTimestamp > ZD),
          Ix = ix ? Xx : bO(tx) && Math.abs(rx - tx) > ZD;
        let jx = !1,
          Nx = Sx,
          Ax = !Jx || !!ix;
        const fx = Jx;
        let Tx = !Ax && !xx && this._sessionHasBeenIdleTooLong(rx, Dx);
        if (Tx && (Tx = this._isSessionIdleAfterCrossTabRefresh(rx), Tx || BD.info("cross-tab refresh kept the session alive", {
            sessionId: Jx
          }), [, Jx, tx] = this._getSessionId(), Tx || (Ax = !Jx || !!ix)), Ax || Tx || Ix) {
          Nx = !1;
          const xx = ix && !Xx;
          Jx = xx ? ix.sessionId : this._sessionIdGenerator(), ox = this._windowIdGenerator(), BD.info("new session ID assigned", {
            sessionId: Jx,
            windowId: ox,
            bootstrapped: !!xx,
            changeReason: {
              noSessionId: Ax,
              activityTimeout: Tx,
              sessionPastMaximumLength: Ix
            }
          }), tx = xx ? ix.sessionStartTimestamp : rx, this._pendingBootstrapSession = void 0, jx = !0
        } else ox || (ox = this._windowIdGenerator(), jx = !0), Nx = Nx || Jx !== fx, Nx && (BD.info("adopted cross-tab session id", {
          sessionId: Jx,
          windowId: ox
        }), jx = !0);
        const ax = bO(Dx) && xx && !Ix ? Dx : rx,
          Px = bO(tx) ? tx : (new Date).getTime();
        this._setWindowId(ox), this._setSessionId(Jx, ax, Px), xx || this._resetIdleTimer();
        const zx = {
          noSessionId: Ax,
          activityTimeout: Tx,
          sessionPastMaximumLength: Ix,
          crossTabAdoption: Nx
        };
        return jx && this._sessionIdChangedHandlers.forEach((xx => xx(Jx, ox, zx))), {
          sessionId: Jx,
          windowId: ox,
          sessionStartTimestamp: Px,
          changeReason: jx ? zx : void 0,
          lastActivityTimestamp: Dx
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
    const CD = function(xx, Hx) {
      if (!xx) return !1;
      const Ox = xx.userAgent;
      if (Ox && BO(Ox, Hx)) return !0;
      try {
        const Ox = null == xx ? void 0 : xx.userAgentData;
        if ((null == Ox ? void 0 : Ox.brands) && Ox.brands.some((xx => BO(null == xx ? void 0 : xx.brand, Hx)))) return !0
      } catch (xx) {}
      return !!xx.webdriver
    };

    function kD() {
      return (kD = LO((function*() {
        const xx = null == yH ? void 0 : yH.userAgentData;
        if (null == xx ? void 0 : xx.getHighEntropyValues) try {
          const Hx = yield xx.getHighEntropyValues(["model"]), Ox = null == Hx ? void 0 : Hx.model;
          return YO(Ox) && Ox.length > 0 ? Ox : void 0
        } catch (xx) {
          return void lc.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", xx)
        }
      }))).apply(this, arguments)
    }

    function yD(xx, Hx) {
      let Ox = `$survey_${Hx}/${xx.id}`;
      return xx.current_iteration && xx.current_iteration > 0 && (Ox = `$survey_${Hx}/${xx.id}/${xx.current_iteration}`), Ox
    }

    function vD(xx) {
      var Hx;
      return !!(null === (Hx = xx.conditions) || void 0 === Hx || null === (Hx = Hx.events) || void 0 === Hx || null === (Hx = Hx.values) || void 0 === Hx ? void 0 : Hx.length)
    }
    const xo = (xx, Hx) => {
        if (!(xx => {
            try {
              new RegExp(xx)
            } catch (xx) {
              return !1
            }
            return !0
          })(Hx)) return !1;
        try {
          return new RegExp(Hx).test(xx)
        } catch (xx) {
          return !1
        }
      },
      Ho = xx => xx.toLowerCase(),
      Oo = {
        exact: (xx, Hx) => Hx.some((Hx => xx.some((xx => Hx === xx)))),
        is_not: (xx, Hx) => Hx.every((Hx => xx.every((xx => Hx !== xx)))),
        regex: (xx, Hx) => Hx.some((Hx => xx.some((xx => xo(Hx, xx))))),
        not_regex: (xx, Hx) => Hx.every((Hx => xx.every((xx => !xo(Hx, xx))))),
        icontains: (xx, Hx) => Hx.map(Ho).some((Hx => xx.map(Ho).some((xx => Hx.includes(xx))))),
        not_icontains: (xx, Hx) => Hx.map(Ho).every((Hx => xx.map(Ho).every((xx => !Hx.includes(xx))))),
        gt: (xx, Hx) => Hx.some((Hx => {
          const Ox = parseFloat(Hx);
          return !isNaN(Ox) && xx.some((xx => Ox > parseFloat(xx)))
        })),
        lt: (xx, Hx) => Hx.some((Hx => {
          const Ox = parseFloat(Hx);
          return !isNaN(Ox) && xx.some((xx => Ox < parseFloat(xx)))
        }))
      };

    function ro(xx, Hx) {
      return !xx || Object.entries(xx).every((xx => {
        let [Ox, rx] = xx;
        const Kx = null == Hx ? void 0 : Hx[Ox];
        if (null == Kx) return !1;
        const hx = Oo[rx.operator];
        return !!hx && hx(rx.values.map(String), [String(Kx)])
      }))
    }

    function Ko(xx, Hx, Ox) {
      return et({
        distinct_id: xx,
        userPropertiesToSet: Hx,
        userPropertiesToSetOnce: Ox
      })
    }
    const ho = "custom",
      co = "i.posthog.com",
      Jo = /^\/static\//,
      to = ["/s/", "/e/", "/i/"];
    var So = class {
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
        let Hx = null === (xx = this.instance.config.ui_host) || void 0 === xx ? void 0 : xx.replace(/\/$/, "");
        return Hx || (Hx = this.apiHost.replace(`.${co}`, ".posthog.com")), "https://app.posthog.com" === Hx ? "https://us.posthog.com" : Hx
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : ho), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(xx) {
        if (!Jo.test(xx)) return;
        const Hx = this.instance.config.asset_host;
        return "string" == typeof Hx && Hx.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(xx) {
        const Hx = pt(xx);
        return Hx ? Hx.protocol + "//" + Hx.host + Hx.pathname : void 0
      }
      _prepareEndpoint(xx, Hx, Ox) {
        if ("ui" === xx) return Ox;
        let rx = Ox;
        const Kx = this.instance.config.rewriteRequestPath;
        if (Kx) {
          var hx;
          const xx = (null === (hx = pt(Ox)) || void 0 === hx ? void 0 : hx.href) || Ox;
          rx = Kx(new URL(xx)).toString()
        }
        if (Kx && "api" === xx && to.some((xx => 0 === Hx.indexOf(xx)))) {
          const xx = this._urlKey(rx);
          if (xx) {
            const Hx = this.apiHost;
            let Ox = this._ingestionEndpoints;
            (null == Ox ? void 0 : Ox.apiHost) === Hx && Ox.rewriteRequestPath === Kx || (Ox = {
              apiHost: Hx,
              rewriteRequestPath: Kx,
              urls: new Set
            }, this._ingestionEndpoints = Ox), Ox.urls.add(xx)
          }
        }
        return rx
      }
      isIngestionEndpoint(xx) {
        const Hx = this._ingestionEndpoints,
          Ox = this._urlKey(xx);
        return (null == Hx ? void 0 : Hx.apiHost) === this.apiHost && Hx.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Ox && Hx.urls.has(Ox)
      }
      endpointFor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Hx && (Hx = "/" === Hx[0] ? Hx : `/${Hx}`), "ui" === xx) return this._prepareEndpoint(xx, Hx, this.uiHost + Hx);
        if ("flags" === xx) return this._prepareEndpoint(xx, Hx, this.flagsApiHost + Hx);
        if ("assets" === xx) {
          const Ox = this._staticAssetHostOverride(Hx);
          if (Ox) return this._prepareEndpoint(xx, Hx, `${Ox}${Hx}`)
        }
        if (this.region === ho) return this._prepareEndpoint(xx, Hx, this.apiHost + Hx);
        const Ox = co + Hx;
        switch (xx) {
          case "assets":
            return this._prepareEndpoint(xx, Hx, `https://${this.region}-assets.${Ox}`);
          case "api":
            return this._prepareEndpoint(xx, Hx, `https://${this.region}.${Ox}`)
        }
      }
    };
    const Do = ec("[Surveys]"),
      oo = xx => {
        try {
          const Hx = (xx => ((xx, Hx) => `seenSurvey_${function(xx){return xx.current_iteration&&xx.current_iteration>0?`${xx.id}_${xx.current_iteration}`:xx.id}(Hx)}`)(0, xx))(xx);
          if (localStorage.getItem(Hx)) return;
          localStorage.setItem(Hx, "true")
        } catch (xx) {
          Do.error("Failed to persist survey seen state", xx)
        }
      },
      io = [TS, PS, aS],
      Xo = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: GS
      },
      Io = ec("[PostHog ExternalIntegrations]"),
      jo = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var No = class {
      constructor(xx) {
        this._instance = xx
      }
      _loadScript(xx, Hx) {
        var Ox, rx;
        null === (Ox = JO.__PosthogExtensions__) || void 0 === Ox || null === (rx = Ox.loadExternalDependency) || void 0 === rx || rx.call(Ox, this._instance, xx, (xx => {
          if (xx) return Io.error("failed to load script", xx);
          Hx()
        }))
      }
      startIfEnabledOrStop() {
        var xx;
        for (const [Kx, hx] of Object.entries(null !== (xx = this._instance.config.integrations) && void 0 !== xx ? xx : {})) {
          var Hx, Ox, rx;
          hx && !(null === (Hx = JO.__PosthogExtensions__) || void 0 === Hx || null === (Hx = Hx.integrations) || void 0 === Hx ? void 0 : Hx[Kx]) && this._loadScript(jo[Kx], (() => {
            var xx;
            null === (xx = JO.__PosthogExtensions__) || void 0 === xx || null === (xx = xx.integrations) || void 0 === xx || null === (xx = xx[Kx]) || void 0 === xx || xx.start(this._instance)
          })), !hx && (null === (Ox = JO.__PosthogExtensions__) || void 0 === Ox || null === (Ox = Ox.integrations) || void 0 === Ox ? void 0 : Ox[Kx]) && (null === (rx = JO.__PosthogExtensions__) || void 0 === rx || null === (rx = rx.integrations) || void 0 === rx || null === (rx = rx[Kx]) || void 0 === rx || rx.stop())
        }
      }
    };
    const Ao = "autocapture",
      fo = "featureFlags",
      To = "logs",
      ao = "surveys";
    var Po = class {
        constructor(xx) {
          this._instance = xx
        }
        initialize() {}
        get(xx) {
          const Hx = this._instance.persistence;
          if ("string" == typeof xx) return null == Hx ? void 0 : Hx.get_property(xx);
          const Ox = {};
          for (const rx of xx) {
            const xx = null == Hx ? void 0 : Hx.get_property(rx);
            WO(xx) || (Ox[rx] = xx)
          }
          return Ox
        }
        set(xx, Hx) {
          var Ox;
          null === (Ox = this._instance.persistence) || void 0 === Ox || Ox.register("string" == typeof xx ? {
            [xx]: Hx
          } : xx)
        }
        remove(xx) {
          var Hx;
          null === (Hx = this._instance.persistence) || void 0 === Hx || Hx.unregister(xx)
        }
      },
      zo = class {
        constructor(xx) {
          this.instance = xx, this._logger = lc, this.kv = new Po(xx), this.onEvent = xx => MS(this.instance._addCaptureHook(((Hx, Ox) => {
            if (Ox) try {
              xx({
                event: Hx,
                properties: Ox.properties
              })
            } catch (xx) {
              this._logger.error("Browser extension event listener failed", xx)
            }
          }))), this.onRemoteConfig = xx => {
            const Hx = Hx => {
                try {
                  xx(Hx)
                } catch (xx) {
                  this._logger.error("Browser extension remote config listener failed", xx)
                }
              },
              Ox = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Hx);
            return this.instance._lastRemoteConfig && Hx(this.instance._lastRemoteConfig), MS(Ox)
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
          const xx = this.instance.get_property(Yx);
          return "string" == typeof xx ? xx : void 0
        }
        get library() {
          return {
            name: hx.LIB_NAME,
            version: hx.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var xx, Hx;
          return null !== (xx = null === (Hx = this.instance.persistence) || void 0 === Hx ? void 0 : Hx.get_initial_props()) && void 0 !== xx ? xx : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var xx, Hx, Ox, rx, Kx;
            const hx = null === (xx = this.instance.sessionManager) || void 0 === xx ? void 0 : xx.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Hx = null == hx ? void 0 : hx.sessionId) && void 0 !== Hx ? Hx : "",
              windowId: null !== (Ox = null == hx ? void 0 : hx.windowId) && void 0 !== Ox ? Ox : "",
              sessionStartTimestamp: null !== (rx = null == hx ? void 0 : hx.sessionStartTimestamp) && void 0 !== rx ? rx : 0,
              lastActivityTimestamp: null !== (Kx = null == hx ? void 0 : hx.lastActivityTimestamp) && void 0 !== Kx ? Kx : 0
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
          return aO(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(xx) {
          let Hx;
          switch (xx) {
            case fo:
            case "featureFlagsCommon":
              Hx = this.instance.featureFlags;
              break;
            case To:
              Hx = this.instance.logs;
              break;
            case ao:
              Hx = this.instance.surveys;
              break;
            case Ao:
              Hx = this.instance.autocapture
          }
          return Hx
        }
        capture(xx, Hx, Ox) {
          Ox ? this.instance.capture(xx, Hx, {
            timestamp: Ox.timestamp,
            uuid: Ox.uuid,
            $set: Ox.set,
            $set_once: Ox.setOnce
          }) : this.instance.capture(xx, Hx)
        }
        registerDynamicEventProperties(xx) {
          return MS(this.instance._registerExtensionEventProperties(xx))
        }
        sendRequest(xx) {
          var Hx = this;
          return LO((function*(xx) {
            let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var rx;
            const Kx = null !== (rx = Ox.target) && void 0 !== rx ? rx : "api",
              hx = Hx.instance.requestRouter.endpointFor(Kx, xx),
              cx = "api" === Kx && "/i/v1/logs" === xx,
              Jx = {
                method: Ox.method,
                url: Ox.query ? WD(hx, Ox.query) : hx,
                data: Ox.body,
                headers: Ox.headers,
                timeout: Ox.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Ox.transport,
                compression: Ox.compression,
                compressionFallback: "flags" === Ox.target && "best-available" === Ox.compression ? SO.Base64 : void 0,
                timestampMode: Ox.sentAt
              };
            return cx && (Jx.batchKey = "logs"), "sendBeacon" === Ox.transport ? (Hx.instance._send_request(Jx), {
              statusCode: 202
            }) : new Promise((xx => {
              Jx.callback = xx, Hx.instance._send_request(Jx)
            }))
          })).apply(this, arguments)
        }
      };
    const Wo = {};
    let Yo = 0;
    const Fo = () => {},
      uo = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Go = "Surveys module not available",
      bo = "sanitize_properties is deprecated. Use before_send instead",
      Mo = "Invalid value for property_denylist config: ",
      Qo = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      mo = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      so = xx => "$" === xx.charAt(0) && !iO(mo, xx),
      no = /^[A-Za-z0-9_-]{1,400}$/,
      eo = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      po = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Eo = ["token", "distinct_id", uH],
      Ro = "posthog",
      Uo = xx => {
        const Hx = {};
        return xx && "unset" !== xx ? ("2025-11-30" > xx || (Hx.strictMinimumDuration = !0), "2026-05-30" > xx || (Hx.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > xx || (Hx.streamNetworkBody = !0), "2026-08-30" > xx || (Hx.captureJsonLd = !0), Hx) : Hx
      },
      qo = xx => {
        var Hx;
        return fK({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: Bc(null == vH ? void 0 : vH.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Fo,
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
          debug: xO && YO(null == xO ? void 0 : xO.search) && -1 !== xO.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == CH || null === (Hx = CH.location) || void 0 === Hx ? void 0 : Hx.protocol),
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
            lc.error("Bad HTTP status: " + xx.statusCode + " " + xx.text)
          },
          get_device_id: xx => xx,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: LH,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Fo
        }, (xx => ({
          rageclick: xx && xx >= "2026-05-30" ? {
            content_ignorelist: VJ,
            ignore_text_selection: !0
          } : !xx || "2025-11-30" > xx || {
            content_ignorelist: !0
          },
          capture_pageview: !xx || "2025-05-24" > xx || "history_change",
          session_recording: Uo(xx),
          external_scripts_inject_target: xx && xx >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: xx && xx >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: xx && xx >= "2026-05-30" ? 250 : 0,
          split_storage: !(!xx || "2026-05-30" > xx),
          detect_google_search_app: !(!xx || "2026-05-30" > xx),
          disable_capture_url_hashes: !(!xx || "2026-06-25" > xx),
          cookieWinsOnConflict: !(!xx || "unset" === xx || "2026-08-29" > xx)
        }))(xx))
      },
      Lo = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Vo = xx => {
        const Hx = {};
        for (const [Kx, hx] of Lo) WO(xx[Kx]) || (Hx[hx] = xx[Kx]);
        const Ox = Rc({}, Hx, xx),
          rx = xx.__preview_external_dependency_versioned_paths;
        return WO(rx) || (WO(xx.strict_script_versioning) && (Ox.strict_script_versioning = !!rx), YO(rx) && WO(xx.asset_host) && (Ox.asset_host = rx)), TO(xx.property_blacklist) && (WO(xx.property_denylist) ? Ox.property_denylist = xx.property_blacklist : TO(xx.property_denylist) ? Ox.property_denylist = [...xx.property_blacklist, ...xx.property_denylist] : lc.error(Mo + xx.property_denylist)), Ox
      };
    var wo = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(xx) {
          lc.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = xx
        }
      },
      Bo = class xx {
        _removeExtension(xx) {
          if (!xx) return;
          const Hx = this._extensions.indexOf(xx); - 1 !== Hx && this._extensions.splice(Hx, 1)
        }
        _replaceExtension(xx, Hx) {
          var Ox;
          return this._removeExtension(xx), this._extensions.push(Hx), null === (Ox = Hx.initialize) || void 0 === Ox || Ox.call(Hx), Hx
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
          let Hx, Ox, rx;
          xx ? (Hx = `persistence is set to '${this.config.persistence}'`, Ox = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", rx = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Hx = "persistence is disabled (disable_persistence is true)", Ox = "on every page load", rx = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Hx} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Ox}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${rx}`)
        }
        _syncCookielessIdentity() {
          const xx = this.persistence;
          if (!xx || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || xx.load(!0);
          const Hx = this.get_distinct_id();
          if (!Hx || "$posthog_cookieless" === Hx) {
            const Hx = this.config.get_device_id(OJ());
            this.register({
              distinct_id: Hx,
              $device_id: Hx
            }), xx.set_property(fH, UH)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var xx, Hx;
          return null !== (xx = null === (Hx = this.featureFlags) || void 0 === Hx ? void 0 : Hx.hasLoadedFlags) && void 0 !== xx && xx
        }
        get flagsEndpointWasHit() {
          var xx, Hx;
          return null !== (xx = null === (Hx = this.featureFlags) || void 0 === Hx ? void 0 : Hx.hasLoadedFlags) && void 0 !== xx && xx
        }
        constructor() {
          var Hx;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new wo, this._personProcessingSetOncePropertiesSent = !1, this.version = hx.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new wD, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = qo(), this.SentryIntegration = ut, this.sentryIntegration = xx => function(xx, Hx) {
            const Ox = Ft(xx, Hx);
            return {
              name: Yt,
              processEvent: xx => Ox(xx)
            }
          }(this, xx), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new qD(this), this.pageViewManager = new dt(this), this.rateLimiter = new lS(this), this.requestRouter = new So(this), this.consent = new YJ(this), this.externalIntegrations = new No(this);
          const Ox = null !== (Hx = xx.__defaultExtensionClasses) && void 0 !== Hx ? Hx : {};
          this.featureFlags = Ox.featureFlags && new Ox.featureFlags(this), this.toolbar = Ox.toolbar && new Ox.toolbar(this), this.surveys = Ox.surveys && new Ox.surveys(this), this.conversations = Ox.conversations && new Ox.conversations(this), this.logs = Ox.logs && new Ox.logs(this), this.metrics = Ox.metrics && new Ox.metrics(this), this.experiments = Ox.experiments && new Ox.experiments(this), this.exceptions = Ox.exceptions && new Ox.exceptions(this), this.people = {
            set: (xx, Hx, Ox) => {
              const rx = YO(xx) ? {
                [xx]: Hx
              } : xx;
              this.setPersonProperties(rx), null == Ox || Ox({})
            },
            set_once: (xx, Hx, Ox) => {
              const rx = YO(xx) ? {
                [xx]: Hx
              } : xx;
              this.setPersonProperties(void 0, rx), null == Ox || Ox({})
            }
          }, this.on("eventCaptured", (xx => lc.info(`send "${null==xx?void 0:xx.event}"`, xx)))
        }
        init(Hx, Ox, rx) {
          if (rx && rx !== Ro) {
            var Kx;
            const hx = null !== (Kx = Wo[rx]) && void 0 !== Kx ? Kx : new xx;
            return hx._init(Hx, Ox, rx), Wo[rx] = hx, Wo[Ro][rx] = hx, hx
          }
          return this._init(Hx, Ox, rx)
        }
        _init(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          var rx, Kx, cx;
          const Jx = YO(xx) ? xx.trim() : "";
          if (!Jx) return lc.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var tx;
          if (this.__loaded) return Jx !== (null === (tx = this.config) || void 0 === tx ? void 0 : tx.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Jx}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = qo(Hx.defaults), Hx.debug = this._checkLocalStorageForDebug(Hx.debug), this._originalUserConfig = Hx, this._triggered_notifs = [], Hx.person_profiles ? this._initialPersonProfilesConfig = Hx.person_profiles : Hx.process_person && (this._initialPersonProfilesConfig = Hx.process_person);
          const Sx = qo(Hx.defaults),
            Dx = Vo(Hx),
            ox = Rc({}, Sx, Dx, {
              name: Ox,
              token: Jx
            });
          PO(Sx.rageclick) && PO(Dx.rageclick) && (ox.rageclick = Rc({}, Sx.rageclick, Dx.rageclick)), PO(Sx.session_recording) && PO(Dx.session_recording) && (ox.session_recording = Rc({}, Sx.session_recording, Dx.session_recording)), this.set_config(ox), this.config.on_xhr_error && lc.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Hx.disable_compression ? void 0 : NS.GZipJS;
          const ix = this._is_persistence_disabled(),
            Xx = !this._inCookielessMode();
          if (this.persistence = new jS(this.config, ix, !0, Xx), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new jS(fK(fK({}, this.config), {}, {
              persistence: "sessionStorage"
            }), ix, !1, Xx), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !ix && WJ._is_supported()) {
            const xx = WJ._parse(this._sessionRegisteredPropertiesStorageKey);
            TO(xx) && xx.forEach((xx => {
              YO(xx) && this._sessionRegisteredPropKeys.add(xx)
            }))
          } else WJ._remove(this._sessionRegisteredPropertiesStorageKey);
          const Ix = fK({}, this.persistence.props),
            jx = fK({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new ED(((xx, Hx) => this._send_retriable_request(xx, Hx)), this.config.request_queue_config), this._retryQueue = new UD(this), this.__request_queue = [];
          const Nx = this._inCookielessMode();
          Nx || (this.sessionManager = new gD(this), this.sessionPropsManager = new VD(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((xx, Hx, Ox) => {
            ((null == Ox ? void 0 : Ox.activityTimeout) || (null == Ox ? void 0 : Ox.sessionPastMaximumLength) || (null == Ox ? void 0 : Ox.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (lc.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Nx)
          }), 0)) : (lc.info("Initializing extensions synchronously"), this._initExtensions(Nx)), hx.DEBUG = hx.DEBUG || this.config.debug, hx.DEBUG && lc.info("Starting in debug mode", {
            this: this,
            config: Hx,
            thisC: fK({}, this.config),
            p: Ix,
            s: jx
          }), this.config.identity_distinct_id && !(null === (rx = Hx.bootstrap) || void 0 === rx ? void 0 : rx.distinctID) && (Hx.bootstrap = fK(fK({}, Hx.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Ax = null === (Kx = Hx.bootstrap) || void 0 === Kx ? void 0 : Kx.distinctID;
          if (this._hasStableInitialDistinctId = !!Ax && !FO(Ax), null === (cx = Hx.bootstrap) || void 0 === cx ? void 0 : cx.distinctID) {
            const xx = Hx.bootstrap.distinctID,
              Ox = this.get_distinct_id(),
              rx = this.persistence.get_property(fH);
            if (Hx.bootstrap.isIdentifiedID && null != Ox && Ox !== xx && "anonymous" === rx) this.identify(xx);
            else if (Hx.bootstrap.isIdentifiedID && null != Ox && Ox !== xx && "identified" === rx) lc.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Ox = this.config.get_device_id(OJ()),
                rx = Hx.bootstrap.isIdentifiedID ? Ox : xx;
              this.persistence.set_property(fH, Hx.bootstrap.isIdentifiedID ? qH : UH), this.register({
                distinct_id: xx,
                $device_id: rx
              })
            }
          }
          if (Nx) this.register_once({
            distinct_id: FH,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const xx = this.config.get_device_id(OJ());
            this.register_once({
              distinct_id: xx,
              $device_id: xx
            }, ""), this.persistence.set_property(fH, UH)
          }
          return Zc(CH, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Zc(CH, "pageshow", (() => {
            var xx;
            this._isPageUnloading = !1, this._isShutdown || null === (xx = this._retryQueue) || void 0 === xx || xx.resume()
          })), Hx.segment ? Wt(this, (() => this._loaded())) : this._loaded(), aO(this.config._onCapture) && this.config._onCapture !== Fo && (lc.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (xx => this.config._onCapture(xx.event, xx)))), this.config.ip && lc.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return kD.apply(this, arguments)
          }().then((xx => {
            xx && this.register({
              [Fx]: xx
            })
          })).catch(Fo), this
        }
        _isSharedExtension(xx) {
          const Hx = xx;
          return YO(Hx.name) && aO(Hx.setup)
        }
        _enrollExtension(xx, Hx) {
          var Ox = this;
          this._isSharedExtension(xx) ? Hx.push(LO((function*() {
            try {
              yield xx.setup(Ox._getBrowserClientAdapter())
            } catch (Ox) {
              lc.error(`Failed to set up extension "${xx.name}"`, Ox);
              try {
                var Hx;
                yield null === (Hx = xx.dispose) || void 0 === Hx ? void 0 : Hx.call(xx)
              } catch (Hx) {
                lc.error(`Failed to dispose extension "${xx.name}"`, Hx)
              }
            }
          }))) : this._extensions.push(xx)
        }
        _enrollFeatureFlags() {
          var Hx, Ox, rx, Kx = this;
          const hx = null !== (Hx = null === (Ox = this.config.__extensionClasses) || void 0 === Ox ? void 0 : Ox.featureFlags) && void 0 !== Hx ? Hx : null === (rx = xx.__defaultExtensionClasses) || void 0 === rx ? void 0 : rx.featureFlags;
          var cx, Jx, tx;
          if (hx)
            if (this.featureFlags && this.featureFlags instanceof hx || (null === (cx = this._featureFlagsReloadingUnsubscribe) || void 0 === cx || cx.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new hx(this)), aO(this.featureFlags.onReloading) && aO(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const xx = this.featureFlags;
                LO((function*() {
                  try {
                    yield xx.setup(Kx._getBrowserClientAdapter())
                  } catch (Hx) {
                    lc.error("Failed to set up feature flags", Hx);
                    const rx = Kx._featureFlagsReloadingUnsubscribe;
                    Kx._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == rx || rx()
                    } catch (xx) {
                      lc.error("Failed to unsubscribe feature flag reloading", xx)
                    }
                    try {
                      yield xx.dispose()
                    } catch (xx) {
                      lc.error("Failed to dispose feature flags", xx)
                    }
                  }
                }))()
              }
            } else null === (Jx = (tx = this.featureFlags).initialize) || void 0 === Jx || Jx.call(tx)
        }
        _initExtensions(Hx) {
          const Ox = performance.now(),
            rx = fK(fK({}, xx.__defaultExtensionClasses), this.config.__extensionClasses),
            Kx = [];
          var hx, cx, Jx, tx, Sx, Dx, ox, ix;
          rx.exceptions && this._extensions.push(this.exceptions = null !== (hx = this.exceptions) && void 0 !== hx ? hx : new rx.exceptions(this)), rx.historyAutocapture && this._extensions.push(this.historyAutocapture = new rx.historyAutocapture(this)), rx.tracingHeaders && this._extensions.push(this.tracingHeaders = new rx.tracingHeaders(this)), rx.siteApps && this._extensions.push(this.siteApps = new rx.siteApps(this)), rx.sessionRecording && !Hx && this._extensions.push(this.sessionRecording = new rx.sessionRecording(this)), this.config.disable_scroll_properties || Kx.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), rx.autocapture && this._enrollExtension(this.autocapture = new rx.autocapture(this), Kx), rx.surveys && this._enrollExtension(this.surveys = null !== (cx = this.surveys) && void 0 !== cx ? cx : new rx.surveys(this), Kx), rx.logs && this._enrollExtension(this.logs = null !== (Jx = this.logs) && void 0 !== Jx ? Jx : new rx.logs(this), Kx), rx.metrics && this._extensions.push(this.metrics = null !== (tx = this.metrics) && void 0 !== tx ? tx : new rx.metrics(this)), rx.conversations && this._extensions.push(this.conversations = null !== (Sx = this.conversations) && void 0 !== Sx ? Sx : new rx.conversations(this)), rx.productTours && this._extensions.push(this.productTours = new rx.productTours(this)), rx.heatmaps && this._extensions.push(this.heatmaps = new rx.heatmaps(this)), rx.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new rx.webVitalsAutocapture(this)), rx.exceptionObserver && this._extensions.push(this.exceptionObserver = new rx.exceptionObserver(this)), rx.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new rx.deadClicksAutocapture(this, Tt)), rx.toolbar && this._extensions.push(this.toolbar = null !== (Dx = this.toolbar) && void 0 !== Dx ? Dx : new rx.toolbar(this)), rx.experiments && this._extensions.push(this.experiments = null !== (ox = this.experiments) && void 0 !== ox ? ox : new rx.experiments(this)), rx.webMCP && this._extensions.push(this.webMCP = null !== (ix = this.webMCP) && void 0 !== ix ? ix : new rx.webMCP(this)), this._extensions.forEach((xx => {
            xx.initialize && Kx.push((() => {
              var Hx;
              null === (Hx = xx.initialize) || void 0 === Hx || Hx.call(xx)
            }))
          })), Kx.push((() => {
            if (this._pendingRemoteConfig) {
              const xx = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Hx => {
                var Ox;
                return null === (Ox = Hx.onRemoteConfig) || void 0 === Ox ? void 0 : Ox.call(Hx, xx)
              }))
            }
          })), this._processInitTaskQueue(Kx, Ox)
        }
        _processInitTaskQueue(xx, Hx) {
          for (; xx.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Hx >= 30 && xx.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(xx, Hx)
            }), 0));
            const Ox = xx.shift();
            if (Ox) try {
              Ox()
            } catch (xx) {
              lc.error("Error initializing extension:", xx)
            }
          }
          const Ox = Math.round(performance.now() - Hx);
          this.register_for_session({
            [dH]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [GH]: Ox
          }), this.config.__preview_deferred_init_extensions && lc.info(`PostHog extensions initialized (${Ox}ms)`)
        }
        _onRemoteConfig(xx) {
          if (!vH || !vH.body) return lc.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(xx)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = xx), this._lastRemoteConfig = xx, this.compression = void 0, xx.ok) {
            var Hx;
            const Ox = xx.config;
            Ox.supportedCompression && !this.config.disable_compression && (this.compression = iO(Ox.supportedCompression, NS.GZipJS) ? NS.GZipJS : iO(Ox.supportedCompression, NS.Base64) ? NS.Base64 : void 0), (null === (Hx = Ox.analytics) || void 0 === Hx ? void 0 : Hx.endpoint) && (this.analyticsDefaultEndpoint = Ox.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : LH
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", xx), this._extensions.forEach((Hx => {
            var Ox;
            return null === (Ox = Hx.onRemoteConfig) || void 0 === Ox ? void 0 : Ox.call(Hx, xx)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (xx) {
            lc.critical("`loaded` function failed", xx)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == xO ? void 0 : xO.hostname)) {
            const xx = xO.hostname,
              Hx = this.config.internal_or_test_user_hostname;
            ("string" == typeof Hx ? xx === Hx : Hx.test(xx)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new pS(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var xx;
          this.is_capturing() && this.config.request_batching && (null === (xx = this._requestQueue) || void 0 === xx || xx.enable())
        }
        _dom_loaded() {
          this.is_capturing() && pc(this.__request_queue, (xx => this._send_retriable_request(xx))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var xx, Hx, Ox, rx, Kx, hx;
          this._isPageUnloading = !0, null === (xx = this.surveys) || void 0 === xx || null === (Hx = xx.handlePageUnload) || void 0 === Hx || Hx.call(xx), null === (Ox = this.metrics) || void 0 === Ox || Ox.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(BH), null === (rx = this.logs) || void 0 === rx || rx.flushLogs("sendBeacon"), null === (Kx = this._requestQueue) || void 0 === Kx || Kx.unload(), null === (hx = this._retryQueue) || void 0 === hx || hx.unload()) : this._shouldCapturePageleave() && this.capture(BH, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(xx) {
          pD(this, xx)
        }
        _send_retriable_request(xx, Hx) {
          this._retryQueue ? this._retryQueue.retriableRequest(xx, Hx) : this._send_request(Hx ? fK(fK({}, xx), {}, {
            transport: Hx
          }) : xx)
        }
        _execute_array(xx) {
          Yo++;
          try {
            let Hx;
            const Ox = [],
              rx = [],
              Kx = [];
            pc(xx, (xx => {
              if (xx)
                if (Hx = xx[0], TO(Hx)) Kx.push(xx);
                else if (aO(xx)) try {
                xx.call(this)
              } catch (Hx) {
                lc.error("Error executing queued PostHog call", xx, Hx)
              } else TO(xx) && "alias" === Hx ? Ox.push(xx) : TO(xx) && -1 !== Hx.indexOf("capture") && aO(this[Hx]) ? Kx.push(xx) : rx.push(xx)
            }));
            const hx = function(xx, Hx) {
              pc(xx, (function(xx) {
                try {
                  if (TO(xx[0])) {
                    let Ox = Hx;
                    Ec(xx, (function(xx) {
                      Ox = Ox[xx[0]].apply(Ox, xx.slice(1))
                    }))
                  } else Hx[xx[0]].apply(Hx, xx.slice(1))
                } catch (Hx) {
                  lc.error("Error executing queued PostHog call", xx, Hx)
                }
              }))
            };
            hx(Ox, this), hx(rx, this), hx(Kx, this)
          } finally {
            Yo--
          }
        }
        push(Hx) {
          if (Yo > 0 && TO(Hx) && YO(Hx[0])) {
            const Ox = xx.prototype[Hx[0]];
            aO(Ox) && Ox.apply(this, Hx.slice(1))
          } else this._execute_array([Hx])
        }
        get _facebookClickIdChannel() {
          return {
            property: Gx,
            persistenceKey: bx,
            cookieName: "_fbc",
            pattern: eo,
            register: (xx, Hx) => {
              var Ox;
              return null === (Ox = this.persistence) || void 0 === Ox ? void 0 : Ox.register({
                [bx]: {
                  value: xx,
                  delivered: Hx
                }
              })
            },
            unregister: () => {
              var xx;
              return null === (xx = this.persistence) || void 0 === xx ? void 0 : xx.unregister(bx)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Mx,
            persistenceKey: Qx,
            cookieName: "_fbp",
            pattern: po,
            register: (xx, Hx) => {
              var Ox;
              return null === (Ox = this.persistence) || void 0 === Ox ? void 0 : Ox.register({
                [Qx]: {
                  value: xx,
                  delivered: Hx
                }
              })
            },
            unregister: () => {
              var xx;
              return null === (xx = this.persistence) || void 0 === xx ? void 0 : xx.unregister(Qx)
            }
          }
        }
        _getPersistedMetaIdentifier(xx) {
          var Hx;
          const Ox = null === (Hx = this.persistence) || void 0 === Hx ? void 0 : Hx.get_property(xx.persistenceKey);
          return YO(Ox) && xx.pattern.test(Ox) ? {
            value: Ox,
            delivered: !1
          } : PO(Ox) && YO(Ox.value) && xx.pattern.test(Ox.value) ? {
            value: Ox.value,
            delivered: !0 === Ox.delivered
          } : void 0
        }
        _storeMetaIdentifier(xx, Hx, Ox) {
          return Hx === (null == Ox ? void 0 : Ox.value) ? {
            value: Hx,
            pending: !Ox.delivered
          } : (xx.register(Hx, !1), {
            value: Hx,
            pending: !0
          })
        }
        _readMetaCookie(xx) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Hx = Cc(xx.cookieName);
          return YO(Hx) && xx.pattern.test(Hx) ? Hx : void 0
        }
        _updateFacebookClickId(xx, Hx, Ox, rx) {
          if (!this.persistence) return;
          const Kx = this._facebookClickIdChannel;
          this.persistence.refreshKey(Kx.persistenceKey);
          const hx = this._getPersistedMetaIdentifier(Kx);
          if (rx) return void Kx.unregister();
          if (Ox) return YO(Hx) && eo.test(Hx) ? this._storeMetaIdentifier(Kx, Hx, hx) : void Kx.unregister();
          const cx = YO(xx) && no.test(xx) ? xx : void 0,
            Jx = this._readMetaCookie(Kx);
          return Jx && ((xx, Hx, Ox) => {
            const rx = xx.split(".");
            if (Hx) return rx[3] === Hx;
            if (!Ox) return !0;
            const Kx = Ox.value.split(".");
            return rx[3] === Kx[3] || Number(rx[2]) > Number(Kx[2])
          })(Jx, cx, hx) ? this._storeMetaIdentifier(Kx, Jx, hx) : cx ? (null == hx ? void 0 : hx.value.split(".")[3]) === cx ? {
            value: hx.value,
            pending: !hx.delivered
          } : this._storeMetaIdentifier(Kx, `fb.1.${Date.now()}.${cx}`, hx) : hx ? {
            value: hx.value,
            pending: !hx.delivered
          } : void 0
        }
        _updateFacebookBrowserId(xx, Hx, Ox) {
          if (!this.persistence) return;
          const rx = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(rx.persistenceKey);
          const Kx = this._getPersistedMetaIdentifier(rx);
          if (Ox) return void rx.unregister();
          if (Hx) return YO(xx) && po.test(xx) ? this._storeMetaIdentifier(rx, xx, Kx) : void rx.unregister();
          const hx = this._readMetaCookie(rx);
          return hx ? this._storeMetaIdentifier(rx, hx, Kx) : Kx ? {
            value: Kx.value,
            pending: !Kx.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(xx, Hx) {
          if (!this.persistence) return;
          this.persistence.refreshKey(xx.persistenceKey);
          const Ox = this._getPersistedMetaIdentifier(xx);
          (null == Ox ? void 0 : Ox.value) !== Hx || Ox.delivered || xx.register(Hx, !0)
        }
        capture(xx, Hx, Ox) {
          var rx, Kx;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void lc.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (WO(xx) || !YO(xx)) return void lc.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === xx && this._inCookielessMode()) return;
          const hx = !this.config.opt_out_useragent_filter && this._is_bot();
          if (hx && !this.config.__preview_capture_bot_pageviews) return;
          const cx = (null == Ox ? void 0 : Ox.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == cx ? void 0 : cx.isRateLimited) return void lc.critical("This capture call is ignored due to client rate limiting.");
          let Jx;
          (null == Hx ? void 0 : Hx.$current_url) && !YO(null == Hx ? void 0 : Hx.$current_url) && (lc.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Hx || delete Hx.$current_url), "$exception" !== xx || (null == Ox ? void 0 : Ox._originatedFromCaptureException) || lc.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Jx = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const tx = new Date,
            Sx = (null == Ox ? void 0 : Ox.timestamp) || tx,
            Dx = tK(null == Ox ? void 0 : Ox.uuid, OJ);
          let ox = {
            uuid: Dx,
            event: xx,
            properties: this.calculateEventProperties(xx, Hx || {}, Sx, Dx)
          };
          "$pageview" === xx && this.config.__preview_capture_bot_pageviews && hx && (ox.event = "$bot_pageview", ox.properties.$browser_type = "bot"), cx && (ox.properties.$lib_rate_limit_remaining_tokens = cx.remainingTokens);
          const ix = "$feature_flag_called" === xx && !1 === ox.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Ox ? void 0 : Ox.$set) && !ix && (ox.$set = null == Ox ? void 0 : Ox.$set);
          const Xx = PO(null == Hx ? void 0 : Hx.$set) ? Hx.$set : void 0,
            Ix = TO(null == Hx ? void 0 : Hx.$unset) ? Hx.$unset : [],
            jx = (null == Ox ? void 0 : Ox.$unset) || [],
            Nx = xx => {
              var Hx;
              const rx = !!(null == Ox ? void 0 : Ox.$set) && xx in Ox.$set;
              return {
                hasProvided: rx || !!Xx && xx in Xx,
                provided: rx ? null == Ox || null === (Hx = Ox.$set) || void 0 === Hx ? void 0 : Hx[xx] : null == Xx ? void 0 : Xx[xx],
                unset: -1 !== Ix.indexOf(xx) || -1 !== jx.indexOf(xx)
              }
            },
            Ax = Nx(Gx),
            fx = Nx(Mx),
            Tx = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Ax.hasProvided,
              update: this._updateFacebookClickId(null == Jx ? void 0 : Jx.fbclid, Ax.provided, Ax.hasProvided, Ax.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: fx.hasProvided,
              update: this._updateFacebookBrowserId(fx.provided, fx.hasProvided, fx.unset)
            }];
          for (const {
              channel: Gx,
              hasProvided: Mx,
              update: Qx
            }
            of Tx) Qx && !0 === ox.properties.$process_person_profile && Qx.pending && !Mx && !ix && (ox.$set = fK({
            [Gx.property]: Qx.value
          }, ox.$set));
          const ax = null == Ox ? void 0 : Ox.$unset;
          ax && (ox.$unset = ax);
          const Px = ix ? void 0 : this._calculate_set_once_properties(null == Ox ? void 0 : Ox.$set_once, xx !== gH, xx === ZH);
          if (Px && (ox.$set_once = Px), (null == Ox ? void 0 : Ox._noTruncate) || (zx = this.config.properties_string_max_length, ox = function(xx, Hx) {
              const Ox = new Set;
              return function xx(rx, Kx) {
                if (rx !== Object(rx)) return Hx ? Hx(rx) : rx;
                if (Ox.has(rx)) return;
                let hx;
                if (Ox.add(rx), TO(rx)) hx = [], pc(rx, (Hx => {
                  hx.push(xx(Hx))
                }));
                else {
                  const Hx = {};
                  Ec(lO(rx) ? Vc(rx) : rx, ((rx, Kx) => {
                    Ox.has(rx) || (Hx[Kx] = xx(rx, Kx))
                  })), hx = Hx
                }
                return hx
              }(xx)
            }(ox, (xx => YO(xx) ? xx.slice(0, zx) : xx))), ox.timestamp = Sx, WO(null == Ox ? void 0 : Ox.timestamp) || (ox.properties.$event_time_override_provided = !0, ox.properties.$event_time_override_system_time = tx), ix && (ox.properties = function(xx) {
              let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Ox = {},
                rx = Hx => {
                  void 0 !== xx[Hx] && (Ox[Hx] = xx[Hx])
                };
              return jh.forEach(rx), Hx.forEach(rx), Ox
            }(ox.properties, Eo)), xx === WS || xx === YS) {
            const Ox = null == Hx ? void 0 : Hx[FS],
              rx = null == Hx ? void 0 : Hx[uS];
            oo({
              id: Ox,
              current_iteration: rx
            }), ox.$set = fK(fK({}, ox.$set), {}, {
              [yD({
                id: Ox,
                current_iteration: rx
              }, xx === YS ? "responded" : "dismissed")]: !0
            })
          } else xx === zS && (ox.$set = fK(fK({}, ox.$set), {}, {
            [dS]: (new Date).toISOString()
          }));
          var zx;
          if (xx === QS) {
            const xx = null == Hx ? void 0 : Hx[sS];
            xx && (ox.$set = fK(fK({}, ox.$set), {}, {
              [`${mS}/${xx}`]: (new Date).toISOString()
            }))
          }
          const Wx = fK(fK({}, ox.properties.$set), ox.$set);
          if (zO(Wx) || this.setPersonPropertiesForFlags(Wx), !dO(this.config.before_send)) {
            const xx = this._runBeforeSend(ox);
            if (!xx) return;
            ox = xx, ox.uuid = tK(ox.uuid, OJ)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && so(xx) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Yx = Tx.filter((xx => {
            let {
              channel: Hx,
              update: Ox
            } = xx;
            var rx, Kx, hx;
            const cx = null !== (rx = null === (Kx = ox.$set) || void 0 === Kx ? void 0 : Kx[Hx.property]) && void 0 !== rx ? rx : PO(null === (hx = ox.properties) || void 0 === hx ? void 0 : hx.$set) ? ox.properties.$set[Hx.property] : void 0;
            return (null == Ox ? void 0 : Ox.pending) && cx === Ox.value
          }));
          this._internalEventEmitter.emit("eventCaptured", ox);
          const Fx = null !== (rx = null == Ox ? void 0 : Ox._url) && void 0 !== rx ? rx : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            ux = "recordings" === (null == Ox ? void 0 : Ox._batchKey) || /\/s\/(?:\?|$)/.test(Fx),
            dx = fK(fK(fK({
              method: "POST",
              url: Fx,
              data: ox,
              compression: "best-available",
              preferSyncCompression: null == Ox ? void 0 : Ox.send_instantly,
              timestampMode: ux ? "body" : "capture-body",
              batchKey: null == Ox ? void 0 : Ox._batchKey
            }, ux && (null === (Kx = ox.properties) || void 0 === Kx ? void 0 : Kx.$session_id) ? {
              batchGroup: ox.properties.$session_id + (ox.properties.$window_id ? `-${ox.properties.$window_id}` : "")
            } : {}), (null == Ox ? void 0 : Ox.transport) ? {
              transport: Ox.transport
            } : {}), Yx.length ? {
              fireCallbackOnDrop: !0,
              callback: xx => {
                if (xx.statusCode >= 200 && 300 > xx.statusCode)
                  for (const {
                      channel: Hx,
                      update: Ox
                    }
                    of Yx) this._markMetaIdentifierDelivered(Hx, Ox.value)
              }
            } : {});
          if (!this.config.request_batching || Ox && !(null == Ox ? void 0 : Ox._batchKey) || (null == Ox ? void 0 : Ox.send_instantly)) {
            var bx;
            let xx;
            !dx.transport && !dx.callback && zO(null !== (bx = this.config.request_headers) && void 0 !== bx ? bx : {}) && this._isPageUnloading && (xx = "sendBeacon"), this._send_retriable_request(dx, xx)
          } else this._requestQueue.enqueue(dx);
          return ox
        }
        _addCaptureHook(xx) {
          return this.on("eventCaptured", (Hx => xx(Hx.event, Hx)))
        }
        getExtension(xx) {
          var Hx;
          return null === (Hx = this._browserClientAdapter) || void 0 === Hx ? void 0 : Hx.getExtension(xx)
        }
        _getBrowserClientAdapter() {
          var xx;
          return null !== (xx = this._browserClientAdapter) && void 0 !== xx ? xx : this._browserClientAdapter = new zo(this)
        }
        _registerExtensionEventProperties(xx) {
          this._extensionEventPropertyProducers.push(xx);
          let Hx = !0;
          return () => {
            if (!Hx) return;
            Hx = !1;
            const Ox = this._extensionEventPropertyProducers.indexOf(xx); - 1 !== Ox && this._extensionEventPropertyProducers.splice(Ox, 1)
          }
        }
        _processCookieIdentityChange() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Hx, Ox, rx;
          return !!(null === (Hx = this.persistence) || void 0 === Hx ? void 0 : Hx.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (rx = this.sessionPersistence) || void 0 === rx || rx.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Ox = this.featureFlags) || void 0 === Ox || Ox.reset(), xx && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(xx, Hx, Ox, rx, hx) {
          if (Ox = Ox || new Date, !this.persistence || !this.sessionPersistence) return Hx;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const cx = hx ? void 0 : this.persistence.remove_event_timer(xx);
          let Jx = fK({}, Hx);
          if (Jx.token = this.config.token, Jx.$config_defaults = this.config.defaults, this._inCookielessMode() && (Jx[uH] = !0), "$snapshot" === xx) {
            const xx = fK(fK({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Jx.distinct_id = xx.distinct_id, (!YO(Jx.distinct_id) && !GO(Jx.distinct_id) || FO(Jx.distinct_id)) && lc.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Jx
          }
          const tx = function(xx, Hx, Ox) {
            let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var hx, cx, Jx, tx;
            if (!hO) return {};
            const Sx = xx ? [...qt, ...Hx || []] : [],
              [Dx, ox] = Cr(hO),
              [ix, Xx] = function(xx) {
                for (let Hx = 0; xK.length > Hx; Hx++) {
                  const [Ox, rx, Kx] = xK[Hx], hx = xx.match(Ox);
                  if (hx) {
                    const Hx = Kx && xx.match(Kx) || hx;
                    return [rx, (null == Hx ? void 0 : Hx[1]) || ""]
                  }
                }
                return ["", ""]
              }(hO),
              Ix = function() {
                const xx = "u" > typeof navigator ? navigator : void 0;
                return (null == xx ? void 0 : xx.brave) ? {
                  brave: !0
                } : {}
              }(),
              jx = {};
            WO(Ox) || (jx.detectGoogleSearchApp = Ox);
            const Nx = {},
              Ax = null === (hx = navigator) || void 0 === hx || null === (hx = hx.userAgentData) || void 0 === hx ? void 0 : hx.platform,
              fx = null === (cx = navigator) || void 0 === cx ? void 0 : cx.maxTouchPoints,
              Tx = null == CH || null === (Jx = CH.screen) || void 0 === Jx ? void 0 : Jx.width,
              ax = null == CH || null === (tx = CH.screen) || void 0 === tx ? void 0 : tx.height,
              Px = null == CH ? void 0 : CH.devicePixelRatio;
            WO(Ax) || (Nx.userAgentDataPlatform = Ax), WO(fx) || (Nx.maxTouchPoints = fx), WO(Tx) || (Nx.screenWidth = Tx), WO(ax) || (Nx.screenHeight = ax), WO(Px) || (Nx.devicePixelRatio = Px);
            const zx = Rc(Lc({
              $os: Dx,
              $os_version: ox,
              $browser: wr(hO, navigator.vendor, Ix, jx),
              $webview_app: ix,
              $webview_app_version: Xx,
              $device: kr(hO),
              $device_type: yr(hO, Nx),
              $timezone: mt(),
              $timezone_offset: OS()
            }), {
              $current_url: Rt(rx ? DK(null == xO ? void 0 : xO.href) : null == xO ? void 0 : xO.href, Sx, Vt),
              $host: null == xO ? void 0 : xO.host,
              $pathname: null == xO ? void 0 : xO.pathname,
              $raw_user_agent: hO.length > 1e3 ? hO.substring(0, 997) + "..." : hO,
              $browser_version: Zr(hO, navigator.vendor, Ix, jx),
              $browser_language: Ct(),
              $browser_language_prefix: kt(),
              $screen_height: null == CH ? void 0 : CH.screen.height,
              $screen_width: null == CH ? void 0 : CH.screen.width,
              $viewport_height: null == CH ? void 0 : CH.innerHeight,
              $viewport_width: null == CH ? void 0 : CH.innerWidth,
              $lib: Kx.LIB_NAME,
              $lib_version: Kx.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Kx.SDK_DIST_CHANNEL && (zx.$sdk_dist_channel = Kx.SDK_DIST_CHANNEL), zx
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: xx,
              windowId: Hx
            } = this.sessionManager.checkAndGetSessionAndWindowId(hx, Ox.getTime(), !0);
            Jx.$session_id = xx, Jx.$window_id = Hx
          }
          this.sessionPropsManager && Rc(Jx, this.sessionPropsManager.getSessionProps());
          try {
            var Sx;
            if (this.sessionRecording) {
              const Hx = this.sessionRecording.sdkDebugProperties,
                Ox = !this._replayDebugPropertiesPaused && so(xx);
              for (const xx in Hx)(Ox || iO(Qo, xx)) && (Jx[xx] = Hx[xx])
            }
            Jx.$sdk_debug_retry_queue_size = null === (Sx = this._retryQueue) || void 0 === Sx ? void 0 : Sx.length
          } catch (xx) {
            Jx.$sdk_debug_error_capturing_properties = String(xx)
          }
          let Dx;
          if (this.requestRouter.region === ho && (Jx.$lib_custom_api_host = this.config.api_host), Dx = "$pageview" !== xx || hx ? "$pageleave" !== xx || hx ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Ox) : this.pageViewManager.doPageView(Ox, rx), Jx = Rc(Jx, Dx), "$pageview" === xx && vH && (Jx.title = vH.title), !WO(cx)) {
            const xx = Ox.getTime() - cx;
            Jx.$duration = parseFloat((xx / 1e3).toFixed(3))
          }
          hO && this.config.opt_out_useragent_filter && (Jx.$browser_type = this._is_bot() ? "bot" : "browser");
          const ox = this.persistence.properties(),
            ix = this.sessionPersistence.properties(),
            Xx = Jx.$groups,
            Ix = ox.$groups;
          PO(Xx) && !zO(Xx) && (Jx.$groups = fK(fK({}, PO(Ix) ? Ix : {}), Xx)), Ec(["$referrer", "$referring_domain"], (xx => {
            xx in ox && delete ix[xx]
          }));
          const jx = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Kx of this._extensionEventPropertyProducers.slice()) try {
              Rc(jx, Kx())
            } catch (xx) {
              lc.error("Failed to produce browser extension event properties", xx)
            }
          Jx = Rc({}, tx, ox, ix, fK(fK({}, jx), Jx)), Jx.$is_identified = this._isIdentified(), TO(this.config.property_denylist) ? Ec(this.config.property_denylist, (function(xx) {
            delete Jx[xx]
          })) : lc.error(Mo + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Nx = this.config.sanitize_properties;
          Nx && (lc.error(bo), Jx = Nx(Jx, xx));
          const Ax = this._hasPersonProcessing();
          return Jx.$process_person_profile = Ax, Ax && !hx && this._requirePersonProcessing("_calculate_event_properties"), Jx
        }
        _calculate_set_once_properties(xx) {
          let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var rx;
          if (!this.persistence || !this._hasPersonProcessing()) return xx;
          if (this._personProcessingSetOncePropertiesSent && !Ox) return xx;
          const Kx = this.persistence.get_initial_props(),
            hx = null === (rx = this.sessionPropsManager) || void 0 === rx ? void 0 : rx.getSetOnceProps();
          let cx = Rc({}, Kx, hx || {}, xx || {});
          const Jx = this.config.sanitize_properties;
          return Jx && (lc.error(bo), cx = Jx(cx, "$set_once")), Hx && (this._personProcessingSetOncePropertiesSent = !0), zO(cx) ? void 0 : cx
        }
        register(xx, Hx) {
          var Ox;
          null === (Ox = this.persistence) || void 0 === Ox || Ox.register(xx, Hx)
        }
        register_once(xx, Hx, Ox) {
          var rx;
          null === (rx = this.persistence) || void 0 === rx || rx.register_once(xx, Hx, Ox)
        }
        register_for_session(xx) {
          var Hx, Ox;
          null === (Hx = this.persistence) || void 0 === Hx || Hx.syncCookieProperties(), this._processCookieIdentityChange(), null === (Ox = this.sessionPersistence) || void 0 === Ox || Ox.register(xx), Object.keys(xx).forEach((xx => this._sessionRegisteredPropKeys.add(xx))), this._persistSessionRegisteredPropKeys()
        }
        unregister(xx) {
          var Hx;
          null === (Hx = this.persistence) || void 0 === Hx || Hx.unregister(xx)
        }
        unregister_for_session(xx) {
          var Hx;
          null === (Hx = this.sessionPersistence) || void 0 === Hx || Hx.unregister(xx), this._sessionRegisteredPropKeys.delete(xx), this._persistSessionRegisteredPropKeys()
        }
        _register_single(xx, Hx) {
          this.register({
            [xx]: Hx
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((xx => {
            var Hx;
            null === (Hx = this.sessionPersistence) || void 0 === Hx || Hx.unregister(xx)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var xx;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (xx = this.sessionPersistence) || void 0 === xx ? void 0 : xx._disabled) || !WJ._is_supported()) return void WJ._remove(this._sessionRegisteredPropertiesStorageKey);
          const Hx = [];
          this._sessionRegisteredPropKeys.forEach((xx => Hx.push(xx))), Hx.length > 0 ? WJ._set(this._sessionRegisteredPropertiesStorageKey, Hx) : WJ._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(xx, Hx) {
          var Ox;
          return null === (Ox = this.featureFlags) || void 0 === Ox ? void 0 : Ox.getFeatureFlag(xx, Hx)
        }
        getFeatureFlagPayload(xx) {
          var Hx;
          return null === (Hx = this.featureFlags) || void 0 === Hx ? void 0 : Hx.getFeatureFlagPayload(xx)
        }
        getFeatureFlagResult(xx, Hx) {
          var Ox;
          return null === (Ox = this.featureFlags) || void 0 === Ox ? void 0 : Ox.getFeatureFlagResult(xx, Hx)
        }
        getAllFeatureFlags() {
          var xx, Hx;
          return null !== (xx = null === (Hx = this.featureFlags) || void 0 === Hx ? void 0 : Hx.getAllFeatureFlags()) && void 0 !== xx ? xx : []
        }
        isFeatureEnabled(xx, Hx) {
          var Ox, rx;
          return null !== (Ox = null === (rx = this.featureFlags) || void 0 === rx ? void 0 : rx.isFeatureEnabled(xx, Hx)) && void 0 !== Ox ? Ox : null == Hx ? void 0 : Hx.defaultValue
        }
        reloadFeatureFlags() {
          var xx;
          null === (xx = this.featureFlags) || void 0 === xx || xx.reloadFeatureFlags()
        }
        updateFlags(xx, Hx, Ox) {
          var rx;
          null === (rx = this.featureFlags) || void 0 === rx || rx.updateFlags(xx, Hx, Ox)
        }
        updateEarlyAccessFeatureEnrollment(xx, Hx, Ox) {
          var rx;
          null === (rx = this.featureFlags) || void 0 === rx || rx.updateEarlyAccessFeatureEnrollment(xx, Hx, Ox)
        }
        getEarlyAccessFeatures(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          var rx;
          return null === (rx = this.featureFlags) || void 0 === rx ? void 0 : rx.getEarlyAccessFeatures(xx, Hx, Ox)
        }
        on(xx, Hx) {
          return this._internalEventEmitter.on(xx, Hx)
        }
        onFeatureFlags(xx) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(xx) : (xx([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(xx) {
          return this.surveys ? this.surveys.onSurveysLoaded(xx) : (xx([], {
            isLoaded: !1,
            error: Go
          }), () => {})
        }
        onSessionId(xx) {
          var Hx, Ox;
          return null !== (Hx = null === (Ox = this.sessionManager) || void 0 === Ox ? void 0 : Ox.onSessionId(xx)) && void 0 !== Hx ? Hx : () => {}
        }
        getSurveys(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(xx, Hx) : xx([], {
            isLoaded: !1,
            error: Go
          })
        }
        getActiveMatchingSurveys(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(xx, Hx) : xx([], {
            isLoaded: !1,
            error: Go
          })
        }
        onActiveMatchingSurveysChanged(xx) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(xx) : (xx([], {
            isLoaded: !1,
            error: Go
          }), () => {})
        }
        renderSurvey(xx, Hx) {
          var Ox;
          null === (Ox = this.surveys) || void 0 === Ox || Ox.renderSurvey(xx, Hx)
        }
        displaySurvey(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xo;
          var Ox;
          null === (Ox = this.surveys) || void 0 === Ox || Ox.displaySurvey(xx, Hx)
        }
        cancelPendingSurvey(xx) {
          var Hx;
          null === (Hx = this.surveys) || void 0 === Hx || Hx.cancelPendingSurvey(xx)
        }
        canRenderSurvey(xx) {
          var Hx, Ox;
          return null !== (Hx = null === (Ox = this.surveys) || void 0 === Ox ? void 0 : Ox.canRenderSurvey(xx)) && void 0 !== Hx ? Hx : {
            visible: !1,
            disabledReason: Go
          }
        }
        canRenderSurveyAsync(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Ox, rx;
          return null !== (Ox = null === (rx = this.surveys) || void 0 === rx ? void 0 : rx.canRenderSurveyAsync(xx, Hx)) && void 0 !== Ox ? Ox : Promise.resolve({
            visible: !1,
            disabledReason: Go
          })
        }
        _validateIdentifyId(xx) {
          return !xx || FO(xx) ? (lc.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === xx ? (lc.critical(`The string "${xx}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(xx.toLowerCase()) && !["undefined", "null"].includes(xx.toLowerCase()) || (lc.critical(`The string "${xx}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(xx, Hx, Ox) {
          if (!this.__loaded || !this.persistence) return lc.uninitializedWarning("posthog.identify");
          if (GO(xx) && (xx = xx.toString(), lc.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(xx)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const rx = this.get_distinct_id(),
            Kx = this.persistence.syncCookieProperties() && this.get_distinct_id() !== rx,
            hx = this._processCookieIdentityChange(!1),
            cx = this.persistence._beginCookieSyncSuppression();
          let Jx = !1;
          try {
            const rx = this.get_distinct_id();
            this.register({
              $user_id: xx
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: rx
            }, ""), xx !== rx && xx !== this.get_property("__alias") && (this.unregister(ux), this.register({
              distinct_id: xx
            }));
            const cx = (this.persistence.get_property("$user_state") || "anonymous") === UH,
              Sx = xx !== rx,
              Dx = !Sx && cx;
            if (Sx && cx) {
              var tx;
              const Kx = this.config.reuseAnonymousId ? {
                distinct_id: xx
              } : {
                distinct_id: xx,
                $anon_distinct_id: rx
              };
              this.persistence.set_property(fH, qH), this.setPersonPropertiesForFlags({
                $set: Hx || {},
                $set_once: Ox || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Kx, {
                $set: Hx || {},
                $set_once: Ox || {}
              }) && (this._cachedPersonProperties = Ko(xx, Hx, Ox)), null === (tx = this.featureFlags) || void 0 === tx || tx.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : rx)
            } else if (Dx) {
              this.persistence.set_property(fH, qH);
              const rx = Hx || {},
                Kx = Ox || {};
              this.setPersonPropertiesForFlags({
                $set: rx,
                $set_once: Kx
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: rx,
                $set_once: Kx
              }) && (this._cachedPersonProperties = Ko(xx, Hx, Ox))
            } else(Hx || Ox) && this.setPersonProperties(Hx, Ox);
            Sx || Kx || hx ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Nx)) : Dx && (Hx || Ox) && this.reloadFeatureFlags(), Jx = !0
          } finally {
            cx && this.persistence._endCookieSyncSuppression(Jx)
          }
        }
        setPersonProperties(xx, Hx) {
          if (!xx && !Hx) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Ox = Ko(this.get_distinct_id(), xx, Hx);
          this._cachedPersonProperties !== Ox ? (this.setPersonPropertiesForFlags({
            $set: xx || {},
            $set_once: Hx || {}
          }, !0), this.capture("$set", {
            $set: xx || {},
            $set_once: Hx || {}
          }) && (this._cachedPersonProperties = Ox)) : lc.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(xx) {
          var Hx;
          const Ox = (TO(xx) ? xx : [xx]).filter((xx => YO(xx) && xx.length > 0));
          0 !== Ox.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Hx = this.featureFlags) || void 0 === Hx || Hx.unsetPersonPropertiesForFlags(Ox, !0), this.capture("$set", {
            $unset: Ox
          }), this._cachedPersonProperties = null)
        }
        group(xx, Hx, Ox) {
          var rx;
          if (!xx || !Hx) return void lc.error("posthog.group requires a group type and group key");
          null === (rx = this.persistence) || void 0 === rx || rx.syncCookieProperties(), this._processCookieIdentityChange();
          const Kx = this.getGroups(),
            hx = Kx[xx] !== Hx;
          if (hx && this.resetGroupPropertiesForFlags(xx), this.register({
              $groups: fK(fK({}, Kx), {}, {
                [xx]: Hx
              })
            }), (hx || Ox) && this._hasPersonProcessing()) {
            const rx = {
              $group_type: xx,
              $group_key: Hx
            };
            Ox && (rx.$group_set = Ox), this.capture(gH, rx)
          }
          Ox && this.setGroupPropertiesForFlags({
            [xx]: Ox
          }), hx && !Ox && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(xx) {
          let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Ox;
          null === (Ox = this.featureFlags) || void 0 === Ox || Ox.setPersonPropertiesForFlags(xx, Hx)
        }
        resetPersonPropertiesForFlags() {
          let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Hx;
          null === (Hx = this.featureFlags) || void 0 === Hx || Hx.resetPersonPropertiesForFlags(xx)
        }
        setGroupPropertiesForFlags(xx) {
          let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Ox;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Ox = this.featureFlags) || void 0 === Ox || Ox.setGroupPropertiesForFlags(xx, Hx))
        }
        resetGroupPropertiesForFlags(xx) {
          var Hx;
          null === (Hx = this.featureFlags) || void 0 === Hx || Hx.resetGroupPropertiesForFlags(xx)
        }
        reset(xx) {
          const Hx = MO(xx) ? xx : null == xx ? void 0 : xx.resetDeviceID,
            Ox = MO(xx) || null == xx ? void 0 : xx.bootstrap;
          this._reset(Hx, !1, Ox)
        }
        _reset(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          var rx, Kx, hx, cx, Jx, tx;
          if (lc.info("reset"), !this.__loaded) return lc.uninitializedWarning("posthog.reset");
          const Sx = null == Ox ? void 0 : Ox.sessionID;
          this.config.bootstrap = Ox || (null === (rx = this._originalUserConfig) || void 0 === rx ? void 0 : rx.bootstrap) || {}, null === (Kx = this.featureFlags) || void 0 === Kx || null === (hx = Kx.updateConfig) || void 0 === hx || hx.call(Kx, this.config, this._shouldDisableFlags());
          const Dx = this.get_property(Yx),
            ox = this.get_property(Fx),
            ix = this.get_property(Vx);
          null === (cx = this.sessionRecording) || void 0 === cx || cx.flushBeforeIdentityReset();
          const Xx = this.is_capturing();
          Hx || this.consent.reset(), Hx || !Xx || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Ix = null === (Jx = this.persistence) || void 0 === Jx || null === (tx = Jx._beginCookieSyncSuppression) || void 0 === tx ? void 0 : tx.call(Jx),
            jx = this._isConsentTransition;
          this._isConsentTransition = jx || Hx;
          let Nx = !1;
          try {
            var Ax, fx, Tx, ax, Px, zx, Wx, ux, dx, Gx, bx, Mx, Qx;
            if (null === (Ax = this.persistence) || void 0 === Ax || Ax.clear(), null === (fx = this.sessionPersistence) || void 0 === fx || fx.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), WO(ix) || null === (Gx = this.persistence) || void 0 === Gx || Gx.register({
                $session_recording_remote_config: ix
              }), null === (Tx = this.surveys) || void 0 === Tx || Tx.reset(), null === (ax = this.featureFlags) || void 0 === ax || ax.reset(), null === (Px = this.conversations) || void 0 === Px || Px.reset(), null === (zx = this.logs) || void 0 === zx || zx.reset(), null === (Wx = this.metrics) || void 0 === Wx || Wx.reset(), null === (ux = this.persistence) || void 0 === ux || ux.set_property("$user_state", "anonymous"), null === (dx = this.sessionManager) || void 0 === dx || dx.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: FH,
              $device_id: null
            }, "");
            else {
              const Hx = this.config.get_device_id(OJ());
              this.register_once({
                distinct_id: Hx,
                $device_id: xx ? Hx : Dx
              }, ""), xx || WO(ox) || this.register({
                [Fx]: ox
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Ox && (Ox.distinctID && !this._inCookielessMode() && (null === (Qx = this.persistence) || void 0 === Qx || Qx.set_property("$user_state", Ox.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Ox.distinctID
              })), null === (bx = this.featureFlags) || void 0 === bx || bx.initialize(), !dO(Sx) && !(null === (Mx = this.sessionManager) || void 0 === Mx ? void 0 : Mx.setBootstrapSessionId(Sx, !0)))) {
              const xx = fK({}, Ox);
              delete xx.sessionID, this.config.bootstrap = xx
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Nx = !0
          } finally {
            var mx, sx;
            this._isConsentTransition = jx, Ix && (null === (mx = this.persistence) || void 0 === mx || null === (sx = mx._endCookieSyncSuppression) || void 0 === sx || sx.call(mx, Nx))
          }
          this.reloadFeatureFlags()
        }
        shutdown(xx) {
          var Hx = this;
          return LO((function*() {
            if (!Hx.__loaded) return void lc.uninitializedWarning("posthog.shutdown");
            Hx._isShutdown = !0, clearTimeout(Hx._extensionInitTimeout), Hx._extensionInitTimeout = void 0;
            const xx = Hx._featureFlagsReloadingUnsubscribe;
            Hx._featureFlagsReloadingUnsubscribe = void 0;
            for (const Ox of [() => {
                var xx;
                return null === (xx = Hx.sessionRecording) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = Hx.logs) || void 0 === xx ? void 0 : xx.flushLogs("sendBeacon")
              }, () => {
                var xx;
                return null === (xx = Hx.metrics) || void 0 === xx ? void 0 : xx.flush("sendBeacon")
              }, () => {
                var xx;
                return null === (xx = Hx.metrics) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = Hx.logs) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = Hx.surveys) || void 0 === xx ? void 0 : xx.dispose()
              }, () => {
                var xx;
                return null === (xx = Hx.autocapture) || void 0 === xx ? void 0 : xx.dispose()
              }, () => null == xx ? void 0 : xx(), () => {
                var xx;
                return null === (xx = Hx._requestQueue) || void 0 === xx ? void 0 : xx.unload()
              }, () => {
                var xx;
                return null === (xx = Hx._retryQueue) || void 0 === xx ? void 0 : xx.unload()
              }, () => {
                var xx;
                return null === (xx = Hx.featureFlags) || void 0 === xx ? void 0 : xx.destroy()
              }, () => {
                var xx;
                return null === (xx = Hx.persistence) || void 0 === xx ? void 0 : xx.destroy()
              }, () => {
                var xx;
                return null === (xx = Hx.sessionPersistence) || void 0 === xx ? void 0 : xx.destroy()
              }]) try {
              const xx = Ox();
              xx && aO(xx.then) && xx.then(void 0, (xx => {
                lc.error("Error during shutdown", xx)
              }))
            } catch (xx) {
              lc.error("Error during shutdown", xx)
            }
          }))()
        }
        setIdentity(xx, Hx) {
          var Ox;
          delete this.config.identity_claims, this.config.identity_distinct_id = xx, this.config.identity_hash = Hx, this.alias(xx), null === (Ox = this.conversations) || void 0 === Ox || Ox._onIdentityChanged()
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
          var xx, Hx;
          return null !== (xx = null === (Hx = this.sessionManager) || void 0 === Hx ? void 0 : Hx.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== xx ? xx : ""
        }
        get_session_replay_url(xx) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Hx,
            sessionStartTimestamp: Ox
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let rx = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Hx}`);
          if ((null == xx ? void 0 : xx.withTimestamp) && Ox) {
            var Kx;
            const Hx = null !== (Kx = xx.timestampLookBack) && void 0 !== Kx ? Kx : 10;
            if (!Ox) return rx;
            rx += `?t=${Math.max(Math.floor(((new Date).getTime()-Ox)/1e3)-Hx,0)}`
          }
          return rx
        }
        alias(xx, Hx) {
          return xx === this.get_property("$people_distinct_id") ? (lc.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (WO(Hx) && (Hx = this.get_distinct_id()), xx !== Hx ? (this._register_single(ux, xx), this.capture("$create_alias", {
            alias: xx,
            distinct_id: Hx
          })) : (lc.warn("alias matches current distinct_id - skipping api call."), this.identify(xx), -1)) : void 0
        }
        set_config(xx) {
          const Hx = fK({}, this.config);
          if (PO(xx)) {
            var Ox, rx, Kx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx;
            Rc(this.config, Vo(xx));
            const Px = this._is_persistence_disabled();
            if (this.persistence) {
              const xx = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Ax, fx;
              if (xx && this.sessionPersistence !== this.persistence && (null === (Ax = this.sessionPersistence) || void 0 === Ax || Ax.remove(), null === (fx = this.sessionPersistence) || void 0 === fx || fx.destroy()), this.persistence.update_config(this.config, Hx, Px), xx) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new jS(fK(fK({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Px, !1);
              else {
                var Tx;
                null === (Tx = this.sessionPersistence) || void 0 === Tx || Tx.update_config(fK(fK({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), fK(fK({}, Hx), {}, {
                  persistence: "sessionStorage"
                }), Px)
              }
            }
            const zx = this._checkLocalStorageForDebug(this.config.debug);
            var ax;
            MO(zx) && (this.config.debug = zx), MO(this.config.debug) && (this.config.debug ? (hx.DEBUG = !0, SJ._is_supported() && SJ._set("ph_debug", !0), lc.info("set_config", {
              config: xx,
              oldConfig: Hx,
              newConfig: fK({}, this.config)
            })) : (hx.DEBUG = !1, SJ._is_supported() && SJ._remove("ph_debug"))), null === (Ox = this.featureFlags) || void 0 === Ox || null === (rx = Ox.updateConfig) || void 0 === rx || rx.call(Ox, this.config, this._shouldDisableFlags()), null === (Kx = this.exceptionObserver) || void 0 === Kx || Kx.onConfigChange(), null === (cx = this.exceptions) || void 0 === cx || cx.onConfigChange(), null === (Jx = this.metrics) || void 0 === Jx || Jx.onConfigChange(), null === (tx = this.webMCP) || void 0 === tx || tx.startIfEnabled(), null === (Sx = this.sessionRecording) || void 0 === Sx || Sx.startIfEnabledOrStop(), null === (Dx = this.tracingHeaders) || void 0 === Dx || Dx.startIfEnabledOrStop(), null === (ox = this.autocapture) || void 0 === ox || ox.startIfEnabled(), null === (ix = this.heatmaps) || void 0 === ix || ix.startIfEnabled(), ("capture_pageview" in xx || "disable_capture_url_hashes" in xx) && (null === (ax = this.historyAutocapture) || void 0 === ax || ax.startIfEnabledOrStop()), null === (Xx = this.exceptionObserver) || void 0 === Xx || Xx.startIfEnabledOrStop(), null === (Ix = this.deadClicksAutocapture) || void 0 === Ix || Ix.startIfEnabledOrStop(), null === (jx = this.surveys) || void 0 === jx || jx.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Nx = this.externalIntegrations) || void 0 === Nx || Nx.startIfEnabledOrStop(), !Hx.segment && this.config.segment && this.persistence && Wt(this, Fo, !1)
          }
        }
        _overrideSDKInfo(xx, Hx) {
          hx.LIB_NAME = xx, hx.LIB_VERSION = Hx
        }
        startSessionRecording(xx) {
          const Hx = !0 === xx,
            Ox = {
              sampling: Hx || !!(null == xx ? void 0 : xx.sampling),
              linked_flag: Hx || !!(null == xx ? void 0 : xx.linked_flag),
              url_trigger: Hx || !!(null == xx ? void 0 : xx.url_trigger),
              event_trigger: Hx || !!(null == xx ? void 0 : xx.event_trigger)
            };
          var rx, Kx, hx, cx, Jx;
          Object.values(Ox).some(Boolean) && (null === (rx = this.sessionManager) || void 0 === rx || rx.checkAndGetSessionAndWindowId(), Ox.sampling && (null === (Kx = this.sessionRecording) || void 0 === Kx || Kx.overrideSampling()), Ox.linked_flag && (null === (hx = this.sessionRecording) || void 0 === hx || hx.overrideLinkedFlag()), Ox.url_trigger && (null === (cx = this.sessionRecording) || void 0 === cx || cx.overrideTrigger("url")), Ox.event_trigger && (null === (Jx = this.sessionRecording) || void 0 === Jx || Jx.overrideTrigger("event"))), this.set_config({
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
        captureException(xx, Hx) {
          try {
            if (!this.exceptions) return;
            const Ox = this.exceptions.buildProperties(xx, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(fK(fK({}, Ox), Hx))
          } catch (xx) {
            return
          }
        }
        addExceptionStep(xx, Hx) {
          var Ox;
          null === (Ox = this.exceptions) || void 0 === Ox || Ox.addExceptionStep(xx, Hx)
        }
        captureLog(xx) {
          var Hx;
          null === (Hx = this.logs) || void 0 === Hx || Hx.captureLog(xx)
        }
        get logger() {
          var Hx, Ox;
          return null !== (Hx = null === (Ox = this.logs) || void 0 === Ox ? void 0 : Ox.logger) && void 0 !== Hx ? Hx : xx._noopLogger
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
          var Hx, Ox;
          return null !== (Hx = null === (Ox = this.toolbar) || void 0 === Ox ? void 0 : Ox.loadToolbar(xx)) && void 0 !== Hx && Hx
        }
        get_property(xx) {
          var Hx;
          return null === (Hx = this.persistence) || void 0 === Hx ? void 0 : Hx.props[xx]
        }
        getSessionProperty(xx) {
          var Hx;
          return null === (Hx = this.sessionPersistence) || void 0 === Hx ? void 0 : Hx.props[xx]
        }
        toString() {
          var xx;
          let Hx = null !== (xx = this.config.name) && void 0 !== xx ? xx : Ro;
          return Hx !== Ro && (Hx = "posthog." + Hx), Hx
        }
        _isIdentified() {
          var xx, Hx;
          return "identified" === (null === (xx = this.persistence) || void 0 === xx ? void 0 : xx.get_property("$user_state")) || "identified" === (null === (Hx = this.sessionPersistence) || void 0 === Hx ? void 0 : Hx.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var xx, Hx;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && zO(this.getGroups()) && !(null === (xx = this.persistence) || void 0 === xx || null === (xx = xx.props) || void 0 === xx ? void 0 : xx.__alias) && !(null === (Hx = this.persistence) || void 0 === Hx || null === (Hx = Hx.props) || void 0 === Hx ? void 0 : Hx.$epp))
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
          return "never" === this.config.person_profiles ? (lc.error(xx + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(YH, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const xx = this.consent.isOptedOut();
          return this.config.disable_persistence || xx && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var xx, Hx;
          const Ox = this._is_persistence_disabled();
          var rx, Kx, hx;
          return this.is_capturing() || null === (rx = this.logs) || void 0 === rx || rx._onOptOut(), (null === (xx = this.persistence) || void 0 === xx ? void 0 : xx._disabled) !== Ox && (null === (Kx = this.persistence) || void 0 === Kx || Kx.set_disabled(Ox)), (null === (Hx = this.sessionPersistence) || void 0 === Hx ? void 0 : Hx._disabled) !== Ox && (null === (hx = this.sessionPersistence) || void 0 === hx || hx.set_disabled(Ox)), this._persistSessionRegisteredPropKeys(), Ox
        }
        opt_in_capturing(Hx) {
          var Ox;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var rx, Kx, hx, cx, Jx, tx;
              null === (rx = this.sessionRecording) || void 0 === rx || rx.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Kx = this.sessionManager) || void 0 === Kx || Kx.destroy(), null === (hx = this.pageViewManager) || void 0 === hx || hx.destroy(), this.sessionManager = new gD(this), this.pageViewManager = new dt(this), this.persistence && (this.sessionPropsManager = new VD(this, this.sessionManager, this.persistence));
              const Hx = null !== (cx = null === (Jx = this.config.__extensionClasses) || void 0 === Jx ? void 0 : Jx.sessionRecording) && void 0 !== cx ? cx : null === (tx = xx.__defaultExtensionClasses) || void 0 === tx ? void 0 : tx.sessionRecording;
              var Sx, Dx;
              Hx && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Hx(this)), this._lastRemoteConfig && (null === (Sx = this.sessionRecording) || void 0 === Sx || null === (Dx = Sx.onRemoteConfig) || void 0 === Dx || Dx.call(Sx, this._lastRemoteConfig)))
            }
            var ox, ix;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Ox = this.sessionRecording) || void 0 === Ox || Ox.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (ox = this.surveys) || void 0 === ox || ox.loadIfEnabled()), (WO(null == Hx ? void 0 : Hx.captureEventName) || (null == Hx ? void 0 : Hx.captureEventName)) && this.capture(null !== (ix = null == Hx ? void 0 : Hx.captureEventName) && void 0 !== ix ? ix : "$opt_in", null == Hx ? void 0 : Hx.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else lc.warn(uo)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : lc.warn(uo)
        }
        _enterCookielessMode() {
          var xx, Hx;
          const Ox = this.sessionRecording;
          null == Ox || Ox.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: FH,
            $device_id: null
          }), this._removeExtension(Ox), this.sessionRecording = void 0, null === (xx = this.sessionManager) || void 0 === xx || xx.destroy(), null === (Hx = this.pageViewManager) || void 0 === Hx || Hx.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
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
          return yH ? CD(yH, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          vH && ("visible" === vH.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(wH, {
            title: vH.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (vH.removeEventListener(Px, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Zc(vH, Px, this._visibilityStateListener)))
        }
        debug(xx) {
          !1 === xx ? (null == CH || CH.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == CH || CH.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const xx = this._originalUserConfig || {};
          return "advanced_disable_flags" in xx ? !!xx.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (lc.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(xx, Hx, Ox, rx, Kx) {
            const hx = Hx in xx && !dO(xx[Hx]),
              cx = Ox in xx && !dO(xx[Ox]);
            return hx ? xx[Hx] : !!cx && (Kx && Kx.warn(`Config field '${Ox}' is deprecated. Please use '${Hx}' instead. The old field will be removed in a future major version.`), xx[Ox])
          }(xx, "advanced_disable_flags", "advanced_disable_decide", 0, lc)
        }
        _runBeforeSend(xx) {
          var Hx;
          if (dO(this.config.before_send)) return xx;
          const Ox = Object.keys(null !== (Hx = xx.properties) && void 0 !== Hx ? Hx : {}).filter(mO),
            rx = TO(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Kx = xx;
          for (const hx of rx) try {
            if (Kx = hx(Kx), dO(Kx)) {
              const Hx = `Event '${xx.event}' was rejected in beforeSend function`;
              return QO(xx.event) ? lc.warn(`${Hx}. This can cause unexpected behavior.`) : lc.info(Hx), null
            }
            Kx.properties && !zO(Kx.properties) || lc.warn(`Event '${xx.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Hx) {
            return lc.error(`Error in beforeSend function for event '${xx.event}':`, Hx), null
          }
          for (const hx of Ox)
            if (Kx.properties && dO(Kx.properties[hx])) return lc.warn(`Event '${xx.event}' had its '${hx}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Kx
        }
        getPageViewId() {
          var xx;
          return null === (xx = this.pageViewManager._currentPageview) || void 0 === xx ? void 0 : xx.pageViewId
        }
        captureTraceFeedback(xx, Hx) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(xx),
            $ai_feedback_text: Hx
          })
        }
        captureTraceMetric(xx, Hx, Ox) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(xx),
            $ai_metric_name: Hx,
            $ai_metric_value: String(Ox)
          })
        }
        _checkLocalStorageForDebug(xx) {
          const Hx = MO(xx) && !xx,
            Ox = SJ._is_supported() && "true" === SJ._get("ph_debug");
          return !Hx && (!!Ox || xx)
        }
      };
    Bo.__defaultExtensionClasses = {}, Bo._noopLogger = (() => {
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
      function(xx, Hx) {
        for (let Ox = 0; Hx.length > Ox; Ox++) xx.prototype[Hx[Ox]] = qc(xx.prototype[Hx[Ox]])
      }(Bo, ["identify"]);
    var Zo = class {
      constructor(xx) {
        this.disabled = !1 === xx;
        const Hx = PO(xx) ? xx : {};
        this.thresholdPx = Hx.threshold_px || 30, this.timeoutMs = Hx.timeout_ms || 1e3, this.clickCount = Hx.click_count || 3, this.clicks = []
      }
      isRageClick(xx, Hx, Ox) {
        if (this.disabled) return !1;
        const rx = this.clicks[this.clicks.length - 1];
        if (rx && Math.abs(xx - rx.x) + Math.abs(Hx - rx.y) < this.thresholdPx && this.timeoutMs > Ox - rx.timestamp) {
          if (this.clicks.push({
              x: xx,
              y: Hx,
              timestamp: Ox
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: xx,
          y: Hx,
          timestamp: Ox
        }];
        return !1
      }
    };
    const go = "$copy_autocapture",
      Co = ec("[AutoCapture]");

    function ko(xx, Hx) {
      return Hx.length > xx ? Hx.slice(0, xx) + "..." : Hx
    }

    function yo(xx) {
      if (xx.previousElementSibling) return xx.previousElementSibling;
      let Hx = xx;
      do {
        Hx = Hx.previousSibling
      } while (Hx && !dJ(Hx));
      return Hx
    }
    var vo = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(xx) {
          var Hx;
          if (!rt(xx)) return !0;
          const Ox = null !== (Hx = this._refreshConfig().css_selector_ignorelist) && void 0 !== Hx ? Hx : qJ,
            rx = new Set;
          let Kx = xx;
          for (; Kx;) {
            if (rx.size >= 1e3 || rx.has(Kx)) return !0;
            rx.add(Kx);
            const xx = Kx,
              Hx = sJ(xx);
            if (iO(Hx, "ph-no-capture") || iO(Hx, "ph-sensitive") || Kt(xx) || Ox.some((Hx => EJ(xx, Hx)))) return !0;
            const hx = Kx.parentNode;
            Kx = MJ(hx) ? hx.host : hx && dJ(hx) ? hx : null
          }
          return !1
        }
        _trackPointer(xx) {
          if (!this.isEnabled || "pointercancel" === xx.type) return void this._clearPointer();
          if ("pointerdown" === xx.type) {
            this._clearPointer();
            const Ox = eJ(xx);
            var Hx;
            return void(xx.isPrimary && 0 === xx.button && !xx.ctrlKey && Ox && dJ(Ox) && (this._pointerDown = {
              target: Ox,
              excluded: this._isExcludedPointerTarget(Ox),
              id: xx.pointerId,
              x: xx.clientX,
              y: xx.clientY,
              released: !1,
              distinctId: null === (Hx = this._client) || void 0 === Hx ? void 0 : Hx.distinctId
            }))
          }
          const Ox = this._pointerDown;
          Ox && (xx.pointerId !== Ox.id || Math.abs(xx.clientX - Ox.x) > 5 || Math.abs(xx.clientY - Ox.y) > 5 ? this._clearPointer() : "pointerup" === xx.type && (Ox.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(xx) {
          var Hx;
          const Ox = this._pointerDown;
          this._clearPointer();
          const rx = eJ(xx);
          if ((null == Ox ? void 0 : Ox.released) && Ox.target.isConnected && Ox.distinctId === (null === (Hx = this._client) || void 0 === Hx ? void 0 : Hx.distinctId) && xx.pointerId === Ox.id && (xx.detail > 0 || "touch" === xx.pointerType || "pen" === xx.pointerType) && 0 === xx.button && 5 >= Math.abs(xx.clientX - Ox.x) && 5 >= Math.abs(xx.clientY - Ox.y) && rx && (GJ(rx, "html") || GJ(rx, "body"))) {
            var Kx;
            if (Ox.excluded) return null;
            const xx = null !== (Kx = this._refreshConfig().css_selector_ignorelist) && void 0 !== Kx ? Kx : qJ;
            return [rx, null == vH ? void 0 : vH.documentElement, null == vH ? void 0 : vH.body].some((Hx => {
              if (!Hx) return !1;
              const Ox = sJ(Hx);
              return iO(Ox, "ph-no-capture") || iO(Ox, "ph-sensitive") || !rt(Hx) || Kt(Hx) || xx.some((xx => EJ(Hx, xx)))
            })) ? null : Ox.target
          }
        }
        constructor(xx) {
          this._configSource = xx, this.name = Ao, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Zo(this._config.rageclick), this._elementSelectors = null
        }
        setup(xx) {
          this._compileUrlPatterns(), this._client = xx;
          const Hx = xx.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Hx.dispose() : (this._remoteConfigSubscription = Hx, this.startIfEnabled())
        }
        dispose() {
          var xx;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (xx = this._remoteConfigSubscription) || void 0 === xx || xx.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var xx, Hx;
          return this._refreshConfig(), this._config.url_allowlist = null === (xx = this._config.url_allowlist) || void 0 === xx ? void 0 : xx.map((xx => new RegExp(xx))), this._config.url_ignorelist = null === (Hx = this._config.url_ignorelist) || void 0 === Hx ? void 0 : Hx.map((xx => new RegExp(xx))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Co.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!CH || !vH) return;
          const xx = this._domEventHandler = xx => {
            xx = xx || (null == CH ? void 0 : CH.event);
            try {
              if ("blur" === xx.type) return void this._clearPointer();
              if (0 === xx.type.indexOf("pointer")) return void this._trackPointer(xx);
              const Hx = "click" === xx.type ? this._recoverClickTarget(xx) : void 0;
              if (uO(Hx)) return;
              this._captureEvent(xx, "$autocapture", Hx)
            } catch (xx) {
              Co.error("Failed to capture event", xx)
            }
          };
          if (Zc(CH, "blur", xx), Zc(vH, "submit", xx, {
              capture: !0
            }), Zc(vH, "change", xx, {
              capture: !0
            }), Zc(vH, "click", xx, {
              capture: !0
            }), Ec(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Hx => {
              Zc(vH, Hx, xx, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const xx = this._copiedTextHandler = xx => {
              xx = xx || (null == CH ? void 0 : CH.event);
              try {
                this._captureEvent(xx, go)
              } catch (xx) {
                Co.error("Failed to capture clipboard event", xx)
              }
            };
            Zc(vH, "copy", xx, {
              capture: !0
            }), Zc(vH, "cut", xx, {
              capture: !0
            }), Zc(vH, "paste", xx, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == CH || CH.removeEventListener("blur", this._domEventHandler), Ec(["pointerdown", "pointermove", "pointerup", "pointercancel"], (xx => {
            null == vH || vH.removeEventListener(xx, this._domEventHandler, !0)
          })), null == vH || vH.removeEventListener("submit", this._domEventHandler, !0), null == vH || vH.removeEventListener("change", this._domEventHandler, !0), null == vH || vH.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == vH || vH.removeEventListener("copy", this._copiedTextHandler, !0), null == vH || vH.removeEventListener("cut", this._copiedTextHandler, !0), null == vH || vH.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(xx) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !xx.ok) return void this.startIfEnabled();
          const Hx = xx.config;
          Hx.elementsChainAsString && (this._elementsChainAsString = Hx.elementsChainAsString);
          const Ox = Hx.autocapture_opt_out;
          var rx;
          MO(Ox) && (null === (rx = this._client) || void 0 === rx || rx.kv.set("$autocapture_disabled_server_side", Ox), this._isDisabledServerSide = Ox), this.startIfEnabled()
        }
        setElementSelectors(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          xx.size ? this._elementSelectorsByOwner.set(Hx, new Set(xx)) : this._elementSelectorsByOwner.delete(Hx);
          const Ox = new Set;
          this._elementSelectorsByOwner.forEach((xx => {
            xx.forEach((xx => Ox.add(xx)))
          })), this._elementSelectors = Ox
        }
        getElementSelectors(xx, Hx) {
          var Ox;
          const rx = [];
          return null === (Ox = this._elementSelectors) || void 0 === Ox || Ox.forEach((Ox => {
            const Kx = null == vH ? void 0 : vH.querySelectorAll(Ox);
            null == Kx || Kx.forEach((Kx => {
              xx !== Kx && Hx !== Kx || iO(rx, Ox) || rx.push(Ox)
            }))
          })), rx
        }
        get isEnabled() {
          var xx, Hx;
          if (this._disposed) return !1;
          const Ox = null === (xx = this._client) || void 0 === xx ? void 0 : xx.kv.get(sx),
            rx = this._isDisabledServerSide,
            Kx = this._refreshConfig();
          if (!Kx.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const hx = Kx.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (uO(rx) && !MO(Ox) && !hx) return !1;
          const cx = null !== (Hx = this._isDisabledServerSide) && void 0 !== Hx ? Hx : !!Ox;
          return !!Kx.enabled && !cx
        }
        _captureEvent(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Ox = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let rx = Ox || eJ(xx);
          bJ(rx) && (rx = rx.parentNode || null);
          const Kx = this._compileUrlPatterns();
          var hx;
          "$autocapture" === Hx && "click" === xx.type && xx instanceof MouseEvent && Kx.rageclick && (null === (hx = this.rageclicks) || void 0 === hx ? void 0 : hx.isRageClick(xx.clientX, xx.clientY, xx.timeStamp || (new Date).getTime())) && xt(rx, Kx.rageclick) && this._captureEvent(xx, "$rageclick", Ox);
          const cx = Hx === go,
            Jx = cx ? fK(fK({}, Kx), {}, {
              dom_event_allowlist: void 0
            }) : Kx;
          if (rx && function(xx, Hx, Ox, rx, Kx, hx) {
              var cx;
              if (!CH || Ht(xx)) return !1;
              if ((null == Ox ? void 0 : Ox.url_allowlist) && !mJ(Ox.url_allowlist, hx)) return !1;
              if ((null == Ox ? void 0 : Ox.url_ignorelist) && mJ(Ox.url_ignorelist, hx)) return !1;
              if (null == Ox ? void 0 : Ox.dom_event_allowlist) {
                const xx = Ox.dom_event_allowlist;
                if (xx && !xx.some((xx => Hx.type === xx))) return !1
              }
              const {
                parentIsUsefulElement: Jx,
                targetElementList: tx
              } = Ot(xx, rx);
              if (! function(xx, Hx) {
                  const Ox = null == Hx ? void 0 : Hx.element_allowlist;
                  if (WO(Ox)) return !0;
                  for (const rx of xx)
                    if (Ox.some((xx => rx.tagName.toLowerCase() === xx))) return !0;
                  return !1
                }(tx, Ox)) return !1;
              if (!RJ(tx, null == Ox ? void 0 : Ox.css_selector_allowlist)) return !1;
              if (RJ(tx, null !== (cx = null == Ox ? void 0 : Ox.css_selector_ignorelist) && void 0 !== cx ? cx : qJ)) return !1;
              try {
                const Ox = CH.getComputedStyle(xx);
                if (Ox && "pointer" === Ox.getPropertyValue("cursor") && "click" === Hx.type) return !0
              } catch (xx) {}
              const Sx = xx.tagName.toLowerCase();
              switch (Sx) {
                case "html":
                  return !1;
                case "form":
                  return (Kx || ["submit"]).indexOf(Hx.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Kx || ["change", "click"]).indexOf(Hx.type) >= 0;
                default:
                  return Jx ? (Kx || ["click"]).indexOf(Hx.type) >= 0 : (Kx || ["click"]).indexOf(Hx.type) >= 0 && (pJ.indexOf(Sx) > -1 || "true" === xx.getAttribute("contenteditable"))
              }
            }(rx, xx, Jx, cx, cx ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Kx.getCurrentUrl
              }
            })) {
            var tx;
            const {
              props: Ox,
              explicitNoCapture: hx,
              target: cx
            } = function(xx, Hx) {
              let {
                e: Ox,
                maskAllElementAttributes: rx,
                maskAllText: Kx,
                elementAttributeIgnoreList: hx,
                elementsChainAsString: cx,
                disableCaptureUrlHashes: Jx
              } = Hx;
              var tx, Sx;
              if (!dJ(xx)) return {
                props: {}
              };
              const Dx = [xx],
                ox = new Set([xx]);
              let ix = xx;
              for (; ix.parentNode && !GJ(ix, "body") && 1e3 > Dx.length;)
                if (MJ(ix.parentNode)) {
                  const xx = ix.parentNode.host;
                  if (ox.has(xx)) break;
                  ox.add(xx), Dx.push(xx), ix = xx
                } else {
                  if (!dJ(ix.parentNode)) break;
                  if (ox.has(ix.parentNode)) break;
                  ox.add(ix.parentNode), Dx.push(ix.parentNode), ix = ix.parentNode
                } const Xx = "click" === Ox.type && "http://www.w3.org/2000/svg" === xx.namespaceURI ? Dx.findIndex((xx => GJ(xx, "button") || GJ(xx, "a"))) : -1;
              Xx > 0 && (Kx = Kx || Dx.slice(0, Xx + 1).some((xx => !rt(xx) || Kt(xx))));
              const Ix = [],
                jx = {};
              let Nx, Ax = !1,
                fx = !1;
              if (Ec(Dx, (xx => {
                  const Hx = rt(xx);
                  if (GJ(xx, "a") && !rx && !(null == hx ? void 0 : hx.includes("href"))) {
                    const Ox = xx.getAttribute("href");
                    Ax = !!(Hx && Ox && it(Ox)) && (Jx ? DK(Ox) : Ox)
                  }
                  iO(sJ(xx), "ph-no-capture") && (fx = !0), Ix.push(function(xx, Hx, Ox, rx) {
                    let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const hx = xx.tagName.toLowerCase(),
                      cx = {
                        tag_name: hx
                      };
                    pJ.indexOf(hx) > -1 && !Ox && (cx.$el_text = "a" === hx.toLowerCase() || "button" === hx.toLowerCase() ? ko(1024, Xt(xx)) : ko(1024, lJ(xx)));
                    const Jx = sJ(xx);
                    Hx || (null == rx ? void 0 : rx.includes("class")) || 0 >= Jx.length || (cx.classes = Jx.filter((function(xx) {
                      return "" !== xx
                    }))), Ec(xx.attributes, (function(Ox) {
                      var hx;
                      if ((!Kt(xx) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Ox.name)) && !(null == rx ? void 0 : rx.includes(Ox.name)) && !Hx && it(Ox.value) && (!YO(hx = Ox.name) || "_ngcontent" !== hx.substring(0, 10) && "_nghost" !== hx.substring(0, 7))) {
                        let xx = Ox.value;
                        "class" === Ox.name && (xx = QJ(xx).join(" ")), cx["attr__" + Ox.name] = ko(1024, "href" === Ox.name && Kx ? DK(xx) : xx)
                      }
                    }));
                    let tx = 1,
                      Sx = 1,
                      Dx = xx;
                    for (; Dx = yo(Dx);) tx++, Dx.tagName === xx.tagName && Sx++;
                    return cx.nth_child = tx, cx.nth_of_type = Sx, cx
                  }(xx, rx, Kx, hx, Jx)), Ec(function(xx) {
                    if (!rt(xx)) return {};
                    const Hx = {};
                    return Ec(xx.attributes, (function(xx) {
                      if (xx.name && 0 === xx.name.indexOf("data-ph-capture-attribute")) {
                        const Ox = xx.name.replace("data-ph-capture-attribute-", ""),
                          rx = xx.value;
                        Ox && rx && it(rx) && (Hx[Ox] = rx)
                      }
                    })), Hx
                  }(xx), ((xx, Hx) => {
                    ({}).hasOwnProperty.call(jx, Hx) || (jx[Hx] = xx)
                  }))
                })), fx) return {
                props: {},
                explicitNoCapture: fx
              };
              if (Xx > 0 && (xx = Dx[Xx], Ix.splice(0, Xx)), Kx || (Ix[0].$el_text = GJ(xx, "a") || GJ(xx, "button") ? Xt(xx) : lJ(xx)), Ax) {
                var Tx, ax;
                Ix[0].attr__href = Ax;
                const xx = null === (Tx = pt(Ax)) || void 0 === Tx ? void 0 : Tx.host,
                  Hx = null == CH || null === (ax = CH.location) || void 0 === ax ? void 0 : ax.host;
                xx && Hx && xx !== Hx && (Nx = Ax)
              }
              return {
                props: Rc((zx = Ox.type, {
                  $event_type: zx,
                  $ce_version: 1
                }), cx ? {} : {
                  $elements: Ix
                }, {
                  $elements_chain: (Px = Ix, TO(Px) ? function(xx) {
                    return xx.map((xx => {
                      var Hx, Ox;
                      let rx = "";
                      if (xx.tag_name && (rx += xx.tag_name), xx.attr_class) {
                        xx.attr_class.sort();
                        for (const Hx of xx.attr_class) rx += `.${Hx.replace(/"/g,"")}`
                      }
                      const Kx = fK(fK(fK(fK({}, xx.text ? {
                          text: xx.text
                        } : {}), {}, {
                          "nth-child": null !== (Hx = xx.nth_child) && void 0 !== Hx ? Hx : 0,
                          "nth-of-type": null !== (Ox = xx.nth_of_type) && void 0 !== Ox ? Ox : 0
                        }, xx.href ? {
                          href: xx.href
                        } : {}), xx.attr_id ? {
                          attr_id: xx.attr_id
                        } : {}), xx.attributes),
                        hx = {};
                      return Uc(Kx).sort(((xx, Hx) => {
                        let [Ox] = xx, [rx] = Hx;
                        return function(xx, Hx) {
                          return Hx > xx ? -1 : xx > Hx ? 1 : 0
                        }(Ox, rx)
                      })).forEach((xx => {
                        let [Hx, Ox] = xx;
                        return hx[jt(Hx.toString())] = jt(Ox.toString())
                      })), rx += ":", rx += Uc(hx).map((xx => {
                        let [Hx, Ox] = xx;
                        return `${Hx}="${Ox}"`
                      })).join(""), rx
                    })).join(";")
                  }(function(xx) {
                    return xx.map((xx => {
                      var Hx, Ox;
                      const rx = {
                        text: null === (Hx = xx.$el_text) || void 0 === Hx ? void 0 : Hx.slice(0, 400),
                        tag_name: xx.tag_name,
                        href: null === (Ox = xx.attr__href) || void 0 === Ox ? void 0 : Ox.slice(0, 2048),
                        attr_class: Nt(xx),
                        attr_id: xx.attr__id,
                        nth_child: xx.nth_child,
                        nth_of_type: xx.nth_of_type,
                        attributes: {}
                      };
                      return Uc(xx).filter((xx => {
                        let [Hx] = xx;
                        return 0 === Hx.indexOf("attr__")
                      })).forEach((xx => {
                        let [Hx, Ox] = xx;
                        return rx.attributes[Hx] = Ox
                      })), rx
                    }))
                  }(Px)) : "")
                }, (null === (tx = Ix[0]) || void 0 === tx ? void 0 : tx.$el_text) ? {
                  $el_text: null === (Sx = Ix[0]) || void 0 === Sx ? void 0 : Sx.$el_text
                } : {}, Nx && "click" === Ox.type ? {
                  $external_click_url: Nx
                } : {}, jx),
                target: xx
              };
              var Px, zx
            }(rx, {
              e: xx,
              maskAllElementAttributes: Kx.maskAllElementAttributes,
              maskAllText: Kx.maskAllText,
              elementAttributeIgnoreList: Kx.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Kx.disableCaptureUrlHashes
            });
            if (hx) return !1;
            const Jx = this.getElementSelectors(rx, cx);
            if (Jx && Jx.length > 0 && (Ox.$element_selectors = Jx), Hx === go) {
              const Hx = xx.type || "clipboard";
              if ("paste" !== Hx) {
                var Sx, Dx;
                const xx = null == CH || null === (Sx = CH.getSelection()) || void 0 === Sx ? void 0 : Sx.toString(),
                  Hx = nJ(xx);
                if (!Hx) return !1;
                Ox.$selected_content = Hx, Ox.$clipboard_text_length = null !== (Dx = null == xx ? void 0 : xx.length) && void 0 !== Dx ? Dx : 0
              }
              Ox.$copy_type = Hx
            }
            return null === (tx = this._client) || void 0 === tx || tx.capture(Hx, Ox), !0
          }
        }
        isBrowserSupported() {
          return aO(null == vH ? void 0 : vH.querySelectorAll)
        }
      },
      xi = class {
        constructor(xx) {
          this._instance = xx
        }
        refresh(xx) {
          const Hx = this._instance.config,
            Ox = PO(Hx.autocapture) ? Hx.autocapture : void 0;
          xx.enabled = !!Hx.autocapture, xx.rageclick = Hx.rageclick, xx.maskAllElementAttributes = Hx.mask_all_element_attributes, xx.maskAllText = Hx.mask_all_text, xx.disableCaptureUrlHashes = Hx.disable_capture_url_hashes, xx.getCurrentUrl = Hx.get_current_url, xx.remoteRequestsDisabled = this._instance._shouldDisableFlags(), xx.url_allowlist = null == Ox ? void 0 : Ox.url_allowlist, xx.url_ignorelist = null == Ox ? void 0 : Ox.url_ignorelist, xx.dom_event_allowlist = null == Ox ? void 0 : Ox.dom_event_allowlist, xx.element_allowlist = null == Ox ? void 0 : Ox.element_allowlist, xx.css_selector_allowlist = null == Ox ? void 0 : Ox.css_selector_allowlist, xx.css_selector_ignorelist = null == Ox ? void 0 : Ox.css_selector_ignorelist, xx.element_attribute_ignorelist = null == Ox ? void 0 : Ox.element_attribute_ignorelist, xx.capture_copied_text = null == Ox ? void 0 : Ox.capture_copied_text
        }
      };
    const Hi = ec("[ExceptionAutocapture]"),
      Oi = () => {},
      ri = xx => {
        var Hx;
        if (aO(xx)) return null !== (Hx = xx.__posthog_layer__) && void 0 !== Hx ? Hx : xx.__rrweb_layer__
      };

    function Ki(xx, Hx, Ox) {
      try {
        if (!(Hx in xx)) return Oi;
        const rx = {
            next: xx[Hx]
          },
          Kx = Ox((function() {
            for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
            return rx.next.apply(this, Hx)
          }));
        return aO(Kx) && (Kx.prototype = Kx.prototype || {}, Object.defineProperties(Kx, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: rx
          }
        })), xx[Hx] = Kx, () => {
          if (xx[Hx] === Kx) return void(xx[Hx] = rx.next);
          let Ox = xx[Hx],
            hx = ri(Ox);
          for (; hx;) {
            if (hx.next === Kx) return void(hx.next = rx.next);
            Ox = hx.next, hx = ri(Ox)
          }
        }
      } catch (xx) {
        return Oi
      }
    }
    const ci = ec("[TracingHeaders]"),
      Ji = ec("[Web Vitals]"),
      ti = 9e5,
      Si = ["CLS", "FCP", "INP", "LCP"],
      Di = ["INP", "LCP"],
      oi = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      ii = "disabled",
      Xi = "lazy_loading",
      Ii = ec("[SessionRecording]"),
      ji = [bH, MH, QH, mH, sH, nH, lH, eH, pH],
      Ni = ec("[Heatmaps]");

    function Ai(xx) {
      return PO(xx) && "clientX" in xx && "clientY" in xx && GO(xx.clientX) && GO(xx.clientY)
    }
    const fi = ec("[Product Tours]"),
      Ti = xx => {
        var Hx;
        return !xx.config.disable_product_tours && !!(null === (Hx = xx.persistence) || void 0 === Hx ? void 0 : Hx.get_property(Ux))
      },
      ai = ["$set_once", "$set"],
      Pi = ec("[SiteApps]"),
      zi = "Error while initializing PostHog app with config id ",
      Wi = (xx, Hx) => (null == xx ? void 0 : xx.then) ? xx.then(Hx) : Hx(xx),
      Yi = "SDK is not enabled or survey functionality is not yet loaded",
      Fi = "Disabled. Not loading surveys.";
    var ui = class {
      constructor(xx, Hx) {
        this._configSource = xx, this._initialClientState = Hx, this.name = ao, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = xx => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!xx.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Do.warn("Remote config unavailable. Not loading surveys.");
          const Hx = xx.config.surveys;
          if (dO(Hx)) return Do.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = MO(Hx) ? Hx : Hx.length > 0, Do.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = xx => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Hx => this._notifyActiveMatchingSurveyCallback(Hx, xx)))
        }
      }
      setup(xx) {
        if (!this._disposed) return this._initializingClient = xx, Wi(xx.kv.initialize(), (() => {
          if (this._initializingClient !== xx || this._disposed) return;
          this._initializingClient = void 0, this._client = xx;
          const Hx = xx.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Hx.dispose() : (this._remoteConfigSubscription = Hx, this.loadIfEnabled())
        }))
      }
      dispose() {
        var xx, Hx, Ox, rx, Kx;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (xx = this._remoteConfigSubscription) || void 0 === xx || xx.dispose(), this._remoteConfigSubscription = void 0, null === (Hx = this._surveyEventReceiver) || void 0 === Hx || Hx.dispose(), this._surveyEventReceiver = null, null === (Ox = this._surveyManager) || void 0 === Ox || null === (rx = Ox.dispose) || void 0 === rx || rx.call(Ox), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((xx => {
          xx.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Kx = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Kx || Kx.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((xx => clearTimeout(xx))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var xx, Hx;
        null === (xx = this._surveyManager) || void 0 === xx || null === (Hx = xx.clearInMemoryInProgressSurveyState) || void 0 === Hx || Hx.call(xx);
        try {
          var Ox;
          null === (Ox = this._surveyEventReceiver) || void 0 === Ox || Ox.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const xx = [];
          for (let Hx = 0; Hx < localStorage.length; Hx++) {
            const Ox = localStorage.key(Hx);
            ((null == Ox ? void 0 : Ox.startsWith("seenSurvey_")) || (null == Ox ? void 0 : Ox.startsWith("inProgressSurvey_"))) && xx.push(Ox)
          }
          xx.forEach((xx => localStorage.removeItem(xx)))
        } catch (xx) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const xx = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Do.info("Already initializing surveys, skipping...");
        if (xx.disableSurveys) return void Do.info(Fi);
        if (xx.cookielessMode && this._configSource.isOptedOut()) return void Do.info("Not loading surveys in cookieless mode without consent.");
        const Hx = this._configSource.getExtensions();
        if (!Hx) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (WO(this._isSurveysEnabled) && !xx.advancedEnableSurveys) return;
        const Ox = this._isSurveysEnabled || xx.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const xx = Hx.generateSurveys;
          if (xx) return this._completeSurveyInitialization(xx, Ox), void(this._isInitializingSurveys = !1);
          const rx = Hx.loadExternalDependency;
          if (!rx) return this._handleSurveyLoadError(RH), void(this._isInitializingSurveys = !1);
          rx((xx => {
            try {
              if (this._disposed) return;
              const Hx = this._configSource.getExtensions();
              xx || !(null == Hx ? void 0 : Hx.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", xx) : this._completeSurveyInitialization(Hx.generateSurveys, Ox)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (xx) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", xx), xx
        }
      }
      _completeSurveyInitialization(xx, Hx) {
        var Ox, rx;
        if (this._disposed) return;
        this._surveyManager = xx(Hx), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Kx = null === (Ox = null !== (rx = this._client) && void 0 !== rx ? rx : this._initialClientState) || void 0 === Ox ? void 0 : Ox.kv.get(cH);
        Kx && this._registerEventOrActionBasedSurveys(Kx), Do.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(xx, Hx) {
        this._surveyInitializationFailed = !0, Do.error(xx, Hx), this._notifyActiveMatchingSurveyCallbacks({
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
          this._surveyCallbacks = this._surveyCallbacks.filter((Hx => Hx !== xx))
        }
      }
      getSurveys(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Ox;
        const rx = null !== (Ox = this._client) && void 0 !== Ox ? Ox : this._initialClientState;
        if (!rx || this._disposed) return;
        if (this._config.disableSurveys) return Do.info(Fi), xx([]);
        const Kx = rx.kv.get(cH);
        if (Kx && !Hx) return xx(Kx, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Hx => {
          let {
            surveys: Ox,
            context: rx
          } = Hx;
          this._disposed || xx(Ox, rx)
        })).catch((xx => Do.error("Error in survey callback", xx)));
        const hx = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: rx.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((xx => {
          try {
            return this._handleSurveyResponse(rx, xx)
          } catch (xx) {
            return Do.error("Error processing surveys response", xx), this._handleSurveyResponse(rx, {
              statusCode: 0,
              error: xx
            })
          }
        }), (xx => this._handleSurveyResponse(rx, {
          statusCode: 0,
          error: xx
        })));
        this._getSurveysInFlightPromise = hx;
        const cx = () => {
          this._getSurveysInFlightPromise === hx && (this._getSurveysInFlightPromise = null)
        };
        hx.then((Hx => {
          cx(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Hx.context), xx(Hx.surveys, Hx.context))
        }), cx).catch((xx => Do.error("Error in survey callback", xx)))
      }
      _sendSurveysRequest(xx, Hx) {
        const Ox = this._client;
        return Ox ? Ox.sendRequest(xx, Hx) : new Promise((xx => xx({
          statusCode: 0,
          error: new Error(Yi)
        })))
      }
      _handleSurveyResponse(xx, Hx) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Yi
          }
        };
        const Ox = Hx.statusCode;
        if (200 !== Ox || !Hx.json) {
          const xx = `Surveys API could not be loaded, status: ${Ox}`;
          return 0 !== Ox ? Do.error(xx) : Hx.error || Do.warn(xx), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: xx
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const rx = Hx.json.surveys || [];
        return xx.kv.set({
          [cH]: rx,
          [JH]: Date.now()
        }), this._registerEventOrActionBasedSurveys(rx), {
          surveys: rx,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(xx) {
        var Hx;
        const Ox = xx.filter((xx => function(xx) {
          return !(!xx.start_date || xx.end_date)
        }(xx) && (vD(xx) || function(xx) {
          var Hx;
          return !!(null === (Hx = xx.conditions) || void 0 === Hx || null === (Hx = Hx.actions) || void 0 === Hx || null === (Hx = Hx.values) || void 0 === Hx ? void 0 : Hx.length)
        }(xx))));
        null === (Hx = this._surveyEventReceiver) || void 0 === Hx || Hx.replace(Ox)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var xx, Hx;
        const Ox = null === (xx = null !== (Hx = this._client) && void 0 !== Hx ? Hx : this._initialClientState) || void 0 === xx ? void 0 : xx.kv.get(JH);
        return GO(Ox) && Date.now() - Ox > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return GO(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(xx, Hx) {
        var Ox;
        const rx = {
          id: xx,
          current_iteration: null !== (Ox = null == Hx ? void 0 : Hx.iteration) && void 0 !== Ox ? Ox : null
        };
        oo(rx);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (xx) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(xx) {
        for (const Hx of this._surveyCallbacks) try {
          if (!xx.isLoaded) return Hx([], xx);
          this.getSurveys(Hx)
        } catch (xx) {
          Do.error("Error in survey callback", xx)
        }
      }
      getActiveMatchingSurveys(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!dO(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(xx, Hx);
        Do.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(xx) {
        var Hx, Ox;
        if (this._disposed) return () => {};
        const rx = {
          callback: xx,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(rx), this._startActiveMatchingSurveyConditions();
        const Kx = null === (Hx = null !== (Ox = this._client) && void 0 !== Ox ? Ox : this._initialClientState) || void 0 === Hx ? void 0 : Hx.kv.get(cH);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Kx && !dO(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(rx, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(rx), () => {
          var xx;
          rx.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((xx => xx !== rx)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (xx = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === xx || xx.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var xx, Hx, Ox;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (xx = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== xx || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Hx = (Ox = this._configSource).onMatchingConditionsChanged) || void 0 === Hx ? void 0 : Hx.call(Ox, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(xx, Hx) {
        if (this._disposed || !xx.active) return;
        const Ox = ++xx.revision,
          rx = rx => {
            if (!this._disposed && xx.active && Ox === xx.revision) try {
              const Ox = null != Hx ? Hx : {
                  isLoaded: !0
                },
                Kx = JSON.stringify([rx, Ox]);
              if (Kx === xx.lastResult) return;
              xx.lastResult = Kx, xx.callback(rx, Ox)
            } catch (xx) {
              Do.error("Error in active matching surveys callback", xx)
            }
          };
        try {
          Hx && !Hx.isLoaded ? rx([]) : this.getActiveMatchingSurveys(rx)
        } catch (xx) {
          Do.error("Error in active matching surveys callback", xx)
        }
      }
      _getSurveyById(xx) {
        let Hx = null;
        return this.getSurveys((Ox => {
          var rx;
          Hx = null !== (rx = Ox.find((Hx => Hx.id === xx))) && void 0 !== rx ? rx : null
        })), Hx
      }
      _checkSurveyEligibility(xx) {
        if (dO(this._surveyManager)) return {
          eligible: !1,
          reason: Yi
        };
        const Hx = "string" == typeof xx ? this._getSurveyById(xx) : xx;
        return Hx ? this._surveyManager.checkSurveyEligibility(Hx) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(xx) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (dO(this._surveyManager)) return {
          eligible: !1,
          reason: Yi
        };
        const Hx = "string" == typeof xx ? this._getSurveyById(xx) : xx;
        return Hx ? this._surveyManager.checkSurveyRenderability(Hx) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(xx) {
        if (dO(this._surveyManager)) return Do.warn("init was not called"), {
          visible: !1,
          disabledReason: Yi
        };
        const Hx = this._checkSurveyRenderability(xx);
        return {
          visible: Hx.eligible,
          disabledReason: Hx.reason
        }
      }
      canRenderSurveyAsync(xx, Hx) {
        return dO(this._surveyManager) ? (Do.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Yi
        })) : new Promise((Ox => {
          this.getSurveys((Hx => {
            var rx;
            const Kx = null !== (rx = Hx.find((Hx => Hx.id === xx))) && void 0 !== rx ? rx : null;
            if (Kx) {
              const xx = this._checkSurveyRenderability(Kx);
              Ox({
                visible: xx.eligible,
                disabledReason: xx.reason
              })
            } else Ox({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Hx)
        }))
      }
      renderSurvey(xx, Hx, Ox) {
        var rx;
        if (!this._configSource.isCapturing()) return;
        if (dO(this._surveyManager)) return void Do.warn("init was not called");
        const Kx = "string" == typeof xx ? this._getSurveyById(xx) : xx;
        if (!(null == Kx ? void 0 : Kx.id)) return void Do.warn("Survey not found");
        if (!io.includes(Kx.type)) return void Do.warn(`Surveys of type ${Kx.type} cannot be rendered in the app`);
        const hx = null == vH ? void 0 : vH.querySelector(Hx);
        if (hx) {
          if (null === (rx = Kx.appearance) || void 0 === rx ? void 0 : rx.surveyPopupDelaySeconds) {
            Do.info(`Rendering survey ${Kx.id} with delay of ${Kx.appearance.surveyPopupDelaySeconds} seconds`);
            const xx = setTimeout((() => {
              var Hx, rx;
              this._renderTimeouts.delete(xx), !this._disposed && this._configSource.isCapturing() && (Do.info(`Rendering survey ${Kx.id} with delay of ${null===(Hx=Kx.appearance)||void 0===Hx?void 0:Hx.surveyPopupDelaySeconds} seconds`), null === (rx = this._surveyManager) || void 0 === rx || rx.renderSurvey(Kx, hx, Ox), Do.info(`Survey ${Kx.id} rendered`))
            }), 1e3 * Kx.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(xx)
          }
          this._surveyManager.renderSurvey(Kx, hx, Ox)
        } else Do.warn("Survey element not found")
      }
      displaySurvey(xx, Hx) {
        var Ox;
        if (!this._configSource.isCapturing()) return;
        if (dO(this._surveyManager)) return void Do.warn("init was not called");
        const rx = this._getSurveyById(xx);
        if (!rx) return void Do.warn("Survey not found");
        let Kx = rx;
        if ((null === (Ox = rx.appearance) || void 0 === Ox ? void 0 : Ox.surveyPopupDelaySeconds) && Hx.ignoreDelay && (Kx = fK(fK({}, rx), {}, {
            appearance: fK(fK({}, rx.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Hx.displayType !== GS && Hx.initialResponses && Do.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Hx.ignoreConditions) {
          const xx = this._checkSurveyEligibility(rx);
          if (!xx.eligible) return void Do.warn("Survey is not eligible to be displayed: ", xx.reason)
        }
        Hx.displayType !== bS ? this._surveyManager.handlePopoverSurvey(Kx, Hx) : this.renderSurvey(Kx, Hx.selector, Hx.properties)
      }
      cancelPendingSurvey(xx) {
        dO(this._surveyManager) ? Do.warn("init was not called") : this._surveyManager.cancelSurvey(xx)
      }
      handlePageUnload() {
        var xx, Hx;
        null === (xx = this._surveyManager) || void 0 === xx || null === (Hx = xx.handlePageUnload) || void 0 === Hx || Hx.call(xx)
      }
    };

    function di(xx, Hx, Ox) {
      if (dO(xx)) return !1;
      switch (Ox) {
        case "exact":
          return xx === Hx;
        case "contains": {
          const Ox = Hx.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Ox, "i").test(xx)
        }
        case "regex":
          try {
            return new RegExp(Hx).test(xx)
          } catch (xx) {
            return !1
          }
        default:
          return !1
      }
    }
    var Gi = class {
        constructor(xx) {
          this._instance = xx, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new wD, this._checkStep = (xx, Hx) => this._checkStepEvent(xx, Hx) && this._checkStepUrl(xx, Hx) && this._checkStepElement(xx, Hx) && this._checkStepProperties(xx, Hx), this._checkStepEvent = (xx, Hx) => !(null == Hx ? void 0 : Hx.event) || (null == xx ? void 0 : xx.event) === (null == Hx ? void 0 : Hx.event)
        }
        init() {
          var xx, Hx;
          WO(null === (xx = this._instance) || void 0 === xx ? void 0 : xx._addCaptureHook) || (this._captureHookUnsubscribe = null === (Hx = this._instance) || void 0 === Hx ? void 0 : Hx._addCaptureHook(((xx, Hx) => {
            this.on(xx, Hx)
          })))
        }
        dispose() {
          var xx, Hx;
          null === (xx = this._captureHookUnsubscribe) || void 0 === xx || xx.call(this), this._captureHookUnsubscribe = void 0, null === (Hx = this._instance) || void 0 === Hx || null === (Hx = Hx.autocapture) || void 0 === Hx || Hx.setElementSelectors(new Set, this), this._debugEventEmitter = new wD
        }
        register(xx) {
          var Hx, Ox;
          if (!WO(null === (Hx = this._instance) || void 0 === Hx ? void 0 : Hx._addCaptureHook) && (xx.forEach((xx => {
              var Hx;
              this._actionRegistry.add(xx), null === (Hx = xx.steps) || void 0 === Hx || Hx.forEach((xx => {
                this._actionEvents.add((null == xx ? void 0 : xx.event) || "")
              }))
            })), null === (Ox = this._instance) || void 0 === Ox ? void 0 : Ox.autocapture)) {
            const xx = new Set;
            this._actionRegistry.forEach((Hx => {
              var Ox;
              null === (Ox = Hx.steps) || void 0 === Ox || Ox.forEach((Hx => {
                (null == Hx ? void 0 : Hx.selector) && xx.add(Hx.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(xx, this)
          }
        }
        replace(xx) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(xx)
        }
        on(xx, Hx) {
          null != Hx && 0 != xx.length && (this._actionEvents.has(xx) || this._actionEvents.has(Hx.event)) && this._actionRegistry.forEach((xx => {
            this._checkAction(Hx, xx) && this._debugEventEmitter.emit("actionCaptured", xx.name)
          }))
        }
        _addActionHook(xx) {
          this.onAction("actionCaptured", (Hx => xx(Hx)))
        }
        _checkAction(xx, Hx) {
          if (null == (null == Hx ? void 0 : Hx.steps)) return !1;
          for (const Ox of Hx.steps)
            if (this._checkStep(xx, Ox)) return !0;
          return !1
        }
        onAction(xx, Hx) {
          return this._debugEventEmitter.on(xx, Hx)
        }
        _checkStepUrl(xx, Hx) {
          if (null == Hx ? void 0 : Hx.url) {
            var Ox;
            const rx = null == xx || null === (Ox = xx.properties) || void 0 === Ox ? void 0 : Ox.$current_url;
            if (!rx || "string" != typeof rx) return !1;
            if (!di(rx, Hx.url, Hx.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(xx, Hx) {
          return !!this._checkStepHref(xx, Hx) && !!this._checkStepText(xx, Hx) && !!this._checkStepSelector(xx, Hx)
        }
        _checkStepHref(xx, Hx) {
          var Ox;
          if (!(null == Hx ? void 0 : Hx.href)) return !0;
          const rx = this._getElementsList(xx);
          if (rx.length > 0) return rx.some((xx => di(xx.href, Hx.href, Hx.href_matching || "exact")));
          const Kx = (null == xx || null === (Ox = xx.properties) || void 0 === Ox ? void 0 : Ox.$elements_chain) || "";
          return !!Kx && di(function(xx) {
            const Hx = xx.match(/(?::|")href="(.*?)"/);
            return Hx ? Hx[1] : ""
          }(Kx), Hx.href, Hx.href_matching || "exact")
        }
        _checkStepText(xx, Hx) {
          var Ox;
          if (!(null == Hx ? void 0 : Hx.text)) return !0;
          const rx = this._getElementsList(xx);
          if (rx.length > 0) return rx.some((xx => di(xx.text, Hx.text, Hx.text_matching || "exact") || di(xx.$el_text, Hx.text, Hx.text_matching || "exact")));
          const Kx = (null == xx || null === (Ox = xx.properties) || void 0 === Ox ? void 0 : Ox.$elements_chain) || "";
          return !!Kx && (hx = function(xx) {
            const Hx = [],
              Ox = /(?::|")text="(.*?)"/g;
            let rx;
            for (; !dO(rx = Ox.exec(xx));) Hx.includes(rx[1]) || Hx.push(rx[1]);
            return Hx
          }(Kx), cx = Hx.text, Jx = Hx.text_matching || "exact", hx.some((xx => di(xx, cx, Jx))));
          var hx, cx, Jx
        }
        _checkStepSelector(xx, Hx) {
          var Ox, rx;
          if (!(null == Hx ? void 0 : Hx.selector)) return !0;
          const Kx = null == xx || null === (Ox = xx.properties) || void 0 === Ox ? void 0 : Ox.$element_selectors;
          if (null == Kx ? void 0 : Kx.includes(Hx.selector)) return !0;
          const hx = (null == xx || null === (rx = xx.properties) || void 0 === rx ? void 0 : rx.$elements_chain) || "";
          if (Hx.selector_regex && hx) try {
            return new RegExp(Hx.selector_regex).test(hx)
          } catch (xx) {
            return !1
          }
          return !1
        }
        _getElementsList(xx) {
          var Hx;
          return null == (null == xx || null === (Hx = xx.properties) || void 0 === Hx ? void 0 : Hx.$elements) ? [] : null == xx ? void 0 : xx.properties.$elements
        }
        _checkStepProperties(xx, Hx) {
          return !(null == Hx ? void 0 : Hx.properties) || 0 === Hx.properties.length || ro(Hx.properties.reduce(((xx, Hx) => {
            const Ox = TO(Hx.value) ? Hx.value.map(String) : null != Hx.value ? [String(Hx.value)] : [];
            return xx[Hx.key] = {
              values: Ox,
              operator: Hx.operator || "exact"
            }, xx
          }), {}), null == xx ? void 0 : xx.properties)
        }
      },
      bi = class {
        constructor(xx, Hx) {
          var Ox, rx;
          this._pendingActivatedItems = [], this._instance = xx, this._onActivationChanged = Hx, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Ox = this._instance) || void 0 === Ox || null === (rx = Ox.onSessionId) || void 0 === rx ? void 0 : rx.call(Ox, (xx => this._onSessionIdChanged(xx)))
        }
        _shouldPersistArmedActivation(xx) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(xx) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(xx, Hx) {
          return !!xx && ro(xx.propertyFilters, null == Hx ? void 0 : Hx.properties)
        }
        _buildEventToItemMap(xx, Hx) {
          const Ox = new Map;
          return xx.forEach((xx => {
            var rx;
            null === (rx = xx.conditions) || void 0 === rx || null === (rx = rx[Hx]) || void 0 === rx || null === (rx = rx.values) || void 0 === rx || rx.forEach((Hx => {
              if (null == Hx ? void 0 : Hx.name) {
                const rx = Ox.get(Hx.name) || [];
                rx.push(xx.id), Ox.set(Hx.name, rx)
              }
            }))
          })), Ox
        }
        _getMatchingItems(xx, Hx, Ox) {
          const rx = (Ox === AS ? this._eventToItems : this._cancelEventToItems).get(xx);
          let Kx = [];
          return this._getItems((xx => {
            Kx = xx.filter((xx => null == rx ? void 0 : rx.includes(xx.id)))
          })), Kx.filter((rx => {
            var Kx;
            const hx = null === (Kx = rx.conditions) || void 0 === Kx || null === (Kx = Kx[Ox]) || void 0 === Kx || null === (Kx = Kx.values) || void 0 === Kx ? void 0 : Kx.find((Hx => Hx.name === xx));
            return this._doesEventMatchFilter(hx, Hx)
          }))
        }
        register(xx) {
          this._register(xx, !1)
        }
        replace(xx) {
          this._register(xx, !0)
        }
        _register(xx, Hx) {
          var Ox;
          WO(null === (Ox = this._instance) || void 0 === Ox ? void 0 : Ox._addCaptureHook) || (this._setupEventBasedItems(xx, Hx), this._setupActionBasedItems(xx, Hx))
        }
        _setupActionBasedItems(xx, Hx) {
          const Ox = xx.filter((xx => {
            var Hx;
            return null === (Hx = xx.conditions) || void 0 === Hx || null === (Hx = Hx.actions) || void 0 === Hx || null === (Hx = Hx.values) || void 0 === Hx ? void 0 : Hx.length
          }));
          var rx;
          if (Hx && this._actionToItems.clear(), 0 === Ox.length) return void(Hx && (null === (rx = this._actionMatcher) || void 0 === rx || rx.replace([])));
          this._actionMatcher || (this._actionMatcher = new Gi(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((xx => this.onAction(xx))));
          const Kx = [];
          Ox.forEach((xx => {
            var Hx;
            null === (Hx = xx.conditions) || void 0 === Hx || null === (Hx = Hx.actions) || void 0 === Hx || Hx.values.forEach((Hx => {
              if (Kx.push(Hx), Hx.name) {
                var Ox;
                const rx = null !== (Ox = this._actionToItems.get(Hx.name)) && void 0 !== Ox ? Ox : [];
                rx.includes(xx.id) || rx.push(xx.id), this._actionToItems.set(Hx.name, rx)
              }
            }))
          })), Hx ? this._actionMatcher.replace(Kx) : this._actionMatcher.register(Kx)
        }
        _mergeItemMaps(xx, Hx) {
          Hx.forEach(((Hx, Ox) => {
            var rx;
            const Kx = null !== (rx = xx.get(Ox)) && void 0 !== rx ? rx : [];
            Hx.forEach((xx => {
              Kx.includes(xx) || Kx.push(xx)
            })), xx.set(Ox, Kx)
          }))
        }
        _setupEventBasedItems(xx, Hx) {
          var Ox, rx;
          const Kx = xx.filter((xx => {
              var Hx, Ox;
              return (null === (Hx = xx.conditions) || void 0 === Hx ? void 0 : Hx.events) && (null === (Ox = xx.conditions) || void 0 === Ox || null === (Ox = Ox.events) || void 0 === Ox || null === (Ox = Ox.values) || void 0 === Ox ? void 0 : Ox.length) > 0
            })),
            hx = xx.filter((xx => {
              var Hx, Ox;
              return (null === (Hx = xx.conditions) || void 0 === Hx ? void 0 : Hx.cancelEvents) && (null === (Ox = xx.conditions) || void 0 === Ox || null === (Ox = Ox.cancelEvents) || void 0 === Ox || null === (Ox = Ox.values) || void 0 === Ox ? void 0 : Ox.length) > 0
            })),
            cx = this._buildEventToItemMap(xx, AS),
            Jx = this._buildEventToItemMap(xx, fS);
          Hx ? (this._eventToItems = cx, this._cancelEventToItems = Jx) : (this._mergeItemMaps(this._eventToItems, cx), this._mergeItemMaps(this._cancelEventToItems, Jx)), (0 !== Kx.length || 0 !== hx.length || xx.some((xx => {
            var Hx;
            return null === (Hx = xx.conditions) || void 0 === Hx || null === (Hx = Hx.actions) || void 0 === Hx || null === (Hx = Hx.values) || void 0 === Hx ? void 0 : Hx.length
          }))) && (null !== (Ox = this._captureHookUnsubscribe) && void 0 !== Ox || (this._captureHookUnsubscribe = null === (rx = this._instance) || void 0 === rx ? void 0 : rx._addCaptureHook(((xx, Hx) => {
            this.onEvent(xx, Hx)
          }))))
        }
        onEvent(xx, Hx) {
          var Ox, rx;
          const Kx = this._getLogger(),
            hx = (null == Hx || null === (Ox = Hx.properties) || void 0 === Ox ? void 0 : Ox.$survey_id) || (null == Hx || null === (rx = Hx.properties) || void 0 === rx ? void 0 : rx.$product_tour_id);
          if (hx && this.getActivatedIds().includes(hx)) {
            const Ox = this._activationOutcome(xx, hx, Hx);
            if ("consume" === Ox) return Kx.info("event consumed activated item, removing it", {
              event: xx,
              itemId: hx
            }), void this._deactivateItems([hx]);
            if ("persist" === Ox) return Kx.info("shown item promoted to persisted activation", {
              event: xx,
              itemId: hx
            }), this._persistActivation(hx), void this._clearActivationTimestamps([hx])
          }
          if (this._cancelEventToItems.has(xx)) {
            const Ox = this._getMatchingItems(xx, Hx, fS);
            Ox.length > 0 && (Kx.info("cancel event matched, cancelling items", {
              event: xx,
              itemsToCancel: Ox.map((xx => xx.id))
            }), this._deactivateItems(Ox.map((xx => xx.id))), Ox.forEach((xx => this._cancelPendingItem(xx.id))))
          }
          if (!this._eventToItems.has(xx)) return;
          Kx.info("event name matched", {
            event: xx,
            eventPayload: Hx,
            items: this._eventToItems.get(xx)
          });
          const cx = this._getMatchingItems(xx, Hx, AS);
          this._activateItems(cx.map((xx => xx.id)))
        }
        onAction(xx) {
          this._actionToItems.has(xx) && this._activateItems(this._actionToItems.get(xx) || [])
        }
        _activateItems(xx) {
          var Hx, Ox;
          if (0 === xx.length) return;
          const rx = !!(null === (Hx = this._instance) || void 0 === Hx || null === (Ox = Hx.get_session_id) || void 0 === Ox ? void 0 : Ox.call(Hx)),
            Kx = [];
          for (const hx of xx) rx && this._shouldPersistArmedActivation(hx) ? this._persistActivation(hx) && this._recordActivationTimestamp(hx) : Kx.push(hx);
          Kx.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Kx])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(xx) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Hx => Hx !== xx));
          const Hx = this._getPersistedActivatedIds();
          return !Hx.includes(xx) && (this._setActivatedItems([...Hx, xx]), this._stampActivationSession(), !0)
        }
        _deactivateItems(xx) {
          const Hx = new Set(xx);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((xx => !Hx.has(xx)));
          const Ox = this._getRawPersistedActivatedIds(),
            rx = Ox.filter((xx => !Hx.has(xx)));
          rx.length !== Ox.length && (this._setActivatedItems(rx), 0 === rx.length && this._clearActivationSession()), this._clearActivationTimestamps(xx), this._notifyActivationChanged()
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
          const Hx = this._getActivationTimestampsKey();
          if (!Hx) return {};
          const Ox = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.props[Hx];
          return Ox && "object" == typeof Ox ? Ox : {}
        }
        _recordActivationTimestamp(xx) {
          if (!this._getActivationTimestampsKey()) return;
          const Hx = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(fK(fK({}, Hx), {}, {
            [xx]: Date.now()
          }))
        }
        _clearActivationTimestamps(xx) {
          if (!this._getActivationTimestampsKey()) return;
          const Hx = this._getRawActivationTimestamps(),
            Ox = {};
          let rx = !1;
          for (const [Kx, hx] of Object.entries(Hx)) xx.includes(Kx) ? rx = !0 : Ox[Kx] = hx;
          rx && (zO(Ox) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Ox))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(xx) {
          if (!this._getPersistedActivatedIds().includes(xx)) return;
          const Hx = this._getRawActivationTimestamps()[xx];
          return GO(Hx) ? Hx : void 0
        }
        _getRawPersistedActivatedIds() {
          var xx;
          const Hx = this._getActivatedKey();
          return (null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.props[Hx]) || []
        }
        _getPersistedActivatedIds() {
          var xx, Hx, Ox;
          const rx = this._getRawPersistedActivatedIds();
          if (0 === rx.length) return [];
          const Kx = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.props[this._getActivatedSessionKey()],
            hx = null === (Hx = this._instance) || void 0 === Hx || null === (Ox = Hx.get_session_id) || void 0 === Ox ? void 0 : Ox.call(Hx);
          return hx && Kx === hx ? rx : []
        }
        _stampActivationSession() {
          var xx, Hx;
          const Ox = null === (xx = this._instance) || void 0 === xx || null === (Hx = xx.get_session_id) || void 0 === Hx ? void 0 : Hx.call(xx);
          Ox && this._setActivatedSession(Ox)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(xx) {
          var Hx;
          const Ox = null === (Hx = this._instance) || void 0 === Hx || null === (Hx = Hx.persistence) || void 0 === Hx ? void 0 : Hx.props[this._getActivatedSessionKey()];
          if (Ox && Ox !== xx) {
            const xx = this._getRawPersistedActivatedIds(),
              Hx = this._getRawActivationTimestamps();
            xx.length > 0 && (this._setActivatedItems([]), xx.filter((xx => GO(Hx[xx]))).forEach((xx => this._cancelPendingItem(xx)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), xx.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((xx => !this._isItemPermanentlyIneligible(xx)))
        }
        dispose() {
          var xx, Hx, Ox;
          null === (xx = this._sessionIdUnsubscribe) || void 0 === xx || xx.call(this), this._sessionIdUnsubscribe = void 0, null === (Hx = this._captureHookUnsubscribe) || void 0 === Hx || Hx.call(this), this._captureHookUnsubscribe = void 0, null === (Ox = this._actionMatcher) || void 0 === Ox || Ox.dispose(), this._actionMatcher = void 0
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
      Mi = class extends bi {
        constructor(xx, Hx) {
          super(xx, Hx)
        }
        _getActivatedKey() {
          return tH
        }
        _getActivatedSessionKey() {
          return SH
        }
        _getActivationTimestampsKey() {
          return DH
        }
        _writeActivationTimestamps(xx) {
          var Hx;
          null === (Hx = this._instance) || void 0 === Hx || null === (Hx = Hx.persistence) || void 0 === Hx || Hx.register({
            $surveys_activated_timestamps: xx
          })
        }
        _clearActivationTimestampsStore() {
          var xx;
          null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx || xx.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(xx) {
          var Hx;
          let Ox;
          this._getItems((Hx => {
            Ox = Hx.find((Hx => Hx.id === xx))
          }));
          const rx = null == Ox || null === (Hx = Ox.appearance) || void 0 === Hx ? void 0 : Hx.surveyPopupDelaySeconds;
          return GO(rx) && rx > 0
        }
        _getShownEventName() {
          return zS
        }
        _getItems(xx) {
          var Hx;
          null === (Hx = this._instance) || void 0 === Hx || Hx.getSurveys(xx)
        }
        _cancelPendingItem(xx) {
          var Hx;
          null === (Hx = this._instance) || void 0 === Hx || Hx.cancelPendingSurvey(xx)
        }
        _getLogger() {
          return Do
        }
        _setActivatedItems(xx) {
          var Hx;
          null === (Hx = this._instance) || void 0 === Hx || null === (Hx = Hx.persistence) || void 0 === Hx || Hx.register({
            $surveys_activated: xx
          })
        }
        _setActivatedSession(xx) {
          var Hx;
          null === (Hx = this._instance) || void 0 === Hx || null === (Hx = Hx.persistence) || void 0 === Hx || Hx.register({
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
        _activationOutcome(xx, Hx, Ox) {
          var rx;
          if (xx === YS && !1 === (null == Ox || null === (rx = Ox.properties) || void 0 === rx ? void 0 : rx.$survey_completed)) return "ignore";
          let Kx;
          return this._getItems((xx => {
            Kx = xx.find((xx => xx.id === Hx))
          })), !Kx || function(xx) {
            var Hx;
            return vD(xx) && !!(null === (Hx = xx.conditions) || void 0 === Hx || null === (Hx = Hx.events) || void 0 === Hx ? void 0 : Hx.repeatedActivation) || "always" === xx.schedule
          }(Kx) ? xx === zS ? "consume" : "ignore" : xx === zS ? "persist" : xx === WS || xx === YS ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Qi = class {
        constructor(xx) {
          this._instance = xx
        }
        initialize() {}
        get(xx) {
          if ("string" == typeof xx) return this._instance.get_property(xx);
          const Hx = {};
          for (const Ox of xx) {
            const xx = this._instance.get_property(Ox);
            WO(xx) || (Hx[Ox] = xx)
          }
          return Hx
        }
        set(xx, Hx) {
          this._instance.register("string" == typeof xx ? {
            [xx]: Hx
          } : xx)
        }
        remove(xx) {
          "string" != typeof xx ? xx.forEach((xx => this._instance.unregister(xx))) : this._instance.unregister(xx)
        }
      },
      mi = class {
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
          const xx = null == JO ? void 0 : JO.__PosthogExtensions__;
          if (!xx) return;
          const {
            generateSurveys: Hx,
            loadExternalDependency: Ox
          } = xx;
          return {
            generateSurveys: Hx ? xx => Hx(this._instance, xx) : void 0,
            loadExternalDependency: Ox ? xx => Ox(this._instance, "surveys", xx) : void 0
          }
        }
        createEventReceiver(xx) {
          return new Mi(this._instance, xx)
        }
        onMatchingConditionsChanged(xx) {
          const Hx = this._instance._addCaptureHook((Hx => {
              "$pageview" !== Hx && Hx !== zS && Hx !== WS && Hx !== YS || xx()
            })),
            Ox = () => xx();
          Zc(CH, "PHSurveyShown", Ox);
          let rx = !1;
          const Kx = this._instance.onFeatureFlags((() => {
            rx && xx()
          }));
          return rx = !0, () => {
            rx = !1, Hx(), Kx(), null == CH || CH.removeEventListener("PHSurveyShown", Ox)
          }
        }
      };
    const si = (null == CH ? void 0 : CH.location) ? Ut(CH.location.hash, "__posthog") || Ut(location.hash, "state") : null,
      ni = "_postHogToolbarParams",
      li = ec("[Toolbar]"),
      ei = ec("[FeatureFlags]"),
      Ei = ec("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Ri = "\" failed. Feature flags didn't load in time.",
      Ui = [502, 504],
      qi = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Li = "connection_error",
      Vi = xx => {
        const Hx = {};
        for (let Ox = 0; xx.length > Ox; Ox++) Hx[xx[Ox]] = !0;
        return Hx
      },
      wi = xx => {
        const Hx = {};
        for (const [Ox, rx] of Uc(xx || {})) rx && (Hx[Ox] = rx);
        return Hx
      };
    var Bi = class {
      constructor(xx) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = ei, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const xx = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, xx && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var xx, Hx;
          const Ox = this._refreshIntervalMs,
            rx = null !== (xx = this._dueRefreshIntervalMs) && void 0 !== xx ? xx : Ox;
          WO(Ox) || WO(rx) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Hx = this._lastRefreshAt) && void 0 !== Hx ? Hx : 0) < rx || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Ox : Math.min(2 * rx, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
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
        return this._initializingClient = xx, this._logger = xx.logger.createLogger("[FeatureFlags]"), Wi(xx.kv.initialize(), (() => {
          this._initializingClient === xx && (this._initializingClient = void 0, this._client = xx, this._finishSetup(xx))
        }))
      }
      _finishSetup(xx) {
        var Hx;
        if (this._client === xx) return this._window && Zc(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = xx.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Hx = this._crossTabPersistence) || void 0 === Hx ? void 0 : Hx.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var xx;
        const Hx = this._config.refreshIntervalMs,
          Ox = !this._config.remoteRequestsDisabled && this._document && !WO(Hx) && Hx > 0 ? Hx : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Ox), Ox !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), WO(Ox) || (this._refreshIntervalMs = Ox, this._dueRefreshIntervalMs = Ox, this._scheduleNextRefresh(), (null === (xx = this._document) || void 0 === xx ? void 0 : xx.addEventListener) && (Zc(this._document, Px, this._onVisibilityChange), pc(qi, (xx => {
          Zc(this._document, xx, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        WO(this._refreshIntervalMs) || (WO(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var xx, Hx;
        WO(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (xx = this._document) || void 0 === xx || null === (Hx = xx.removeEventListener) || void 0 === Hx || Hx.call(xx, "visibilitychange", this._onVisibilityChange), pc(qi, (xx => {
          var Hx, Ox;
          null === (Hx = this._document) || void 0 === Hx || null === (Ox = Hx.removeEventListener) || void 0 === Ox || Ox.call(Hx, xx, this._onUserInteraction, {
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
        var xx, Hx, Ox;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "rH"), this._settleReloads(this._activeReloads, "rH"), this._client && (this._clearDebouncer(), null === (xx = this._dynamicProperties) || void 0 === xx || xx.dispose(), this._dynamicProperties = void 0, null === (Hx = this._crossTabPersistenceUnsubscribe) || void 0 === Hx || Hx.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Ox = this._window) || void 0 === Ox || Ox.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(xx) {
        var Hx;
        return this._bootstrapState && xx in this._bootstrapState ? this._bootstrapState[xx] : null === (Hx = this._client) || void 0 === Hx ? void 0 : Hx.kv.get(xx)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var xx;
        return !WO(null === (xx = this._client) || void 0 === xx ? void 0 : xx.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(xx) {
        this._persist((() => {
          var Hx;
          return null === (Hx = this._client) || void 0 === Hx ? void 0 : Hx.kv.set(xx)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(xx, Hx, Ox) {
        if (!this._crossTabPersistence || !xx.$enabled_feature_flags) return;
        const rx = this._prop("$enabled_feature_flags") || {},
          Kx = xx.$enabled_feature_flags || {},
          hx = Hx.flags || Hx.featureFlags,
          cx = Hx.flags ? Object.entries(Hx.flags).filter((xx => {
            let [, Hx] = xx;
            return !(null == Hx ? void 0 : Hx.failed)
          })).map((xx => {
            let [Hx] = xx;
            return Hx
          })) : [],
          Sx = !!Hx.errorsWhileComputingFlags && !!Hx.flags,
          Ix = Sx ? cx : Ox && !TO(hx) ? Object.keys(hx || {}) : Array.from(new Set([...Object.keys(rx), ...Object.keys(Kx)])),
          jx = this._prop("$feature_flag_payloads") || {},
          Nx = xx.$feature_flag_payloads || {},
          Ax = Sx || Ox ? Ix : Array.from(new Set([...Object.keys(jx), ...Object.keys(Nx)])),
          Tx = !Sx && !Ox,
          ax = !!Tx || Ix,
          Px = !!Tx || Ax,
          zx = {
            [Jx]: ax,
            [Xx]: ax,
            [fx]: Px
          };
        xx.$feature_flag_details && (zx[tx] = ax);
        for (const Jx of [ox, Dx, ix]) WO(xx[Jx]) || (zx[Jx] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(zx)
      }
      _remove(xx) {
        this._persist((() => {
          var Hx;
          return null === (Hx = this._client) || void 0 === Hx ? void 0 : Hx.kv.remove(xx)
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
        for (const rx of [Jx, fx, ox, Tx]) {
          const Hx = this._prop(rx);
          WO(Hx) || (xx[rx] = Hx)
        }
        this._baseEventProperties = xx;
        const Hx = fK({}, xx),
          Ox = this._prop(Xx);
        if (Ox)
          for (const [rx, Kx] of Object.entries(Ox)) Hx[`$feature/${rx}`] = Kx;
        this._eventPropertiesWithFlagValues = Hx
      }
      _isCacheStale() {
        const xx = this._config.cacheTtlMs;
        if (!xx || 0 >= xx) return !1;
        const Hx = this._prop(Dx);
        return "number" != typeof Hx || Date.now() - Hx > xx
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const xx = this._config.evaluationContexts;
        return (null == xx ? void 0 : xx.length) ? xx.filter((xx => {
          const Hx = xx && "string" == typeof xx && xx.trim().length > 0;
          return Hx || this._logger.error("Invalid evaluation context found:", xx, "Expected non-empty string"), Hx
        })) : []
      }
      _getValidFlagKeys() {
        const xx = this._config.flagKeys;
        if (!WO(xx)) return xx.filter((xx => {
          const Hx = xx && "string" == typeof xx && xx.trim().length > 0;
          return Hx || this._logger.error("Invalid flag key found:", xx, "Expected non-empty string"), Hx
        }))
      }
      initialize() {
        var xx, Hx;
        const Ox = this._config,
          rx = null !== (xx = null === (Hx = Ox.bootstrap) || void 0 === Hx ? void 0 : Hx.featureFlags) && void 0 !== xx ? xx : {};
        if (Object.keys(rx).length) {
          var Kx, hx;
          const xx = null !== (Kx = null === (hx = Ox.bootstrap) || void 0 === hx ? void 0 : hx.featureFlagPayloads) && void 0 !== Kx ? Kx : {},
            Hx = Object.keys(rx).filter((xx => !WO(rx[xx]))).reduce(((xx, Hx) => (xx[Hx] = rx[Hx], xx)), {}),
            cx = Object.keys(xx).filter((xx => Hx[xx])).reduce(((Hx, Ox) => (Hx[Ox] = xx[Ox], Hx)), {});
          return this._receivedFeatureFlags({
            featureFlags: Hx,
            featureFlagPayloads: cx
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(xx, Hx, Ox) {
        var rx, Kx;
        const hx = (null == Ox ? void 0 : Ox.merge) && null !== (rx = this._prop("$enabled_feature_flags")) && void 0 !== rx ? rx : {},
          cx = (null == Ox ? void 0 : Ox.merge) && null !== (Kx = this._prop("$feature_flag_payloads")) && void 0 !== Kx ? Kx : {},
          Jx = fK(fK({}, hx), xx),
          tx = fK(fK({}, cx), Hx),
          Sx = {};
        for (const [Dx, ox] of Object.entries(Jx)) Sx[Dx] = {
          key: Dx,
          enabled: Xh(ox),
          variant: Ih(ox),
          reason: void 0,
          metadata: WO(null == tx ? void 0 : tx[Dx]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: tx[Dx]
          }
        };
        this._receivedFeatureFlags({
          flags: Sx
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const xx = this._prop(tx),
          Hx = this._prop(Tx),
          Ox = this._prop(ax);
        if (!Ox && !Hx) return xx || {};
        const rx = Rc({}, xx || {}),
          Kx = [...new Set([...Object.keys(Ox || {}), ...Object.keys(Hx || {})])];
        for (const Jx of Kx) {
          var hx, cx;
          const xx = rx[Jx],
            Kx = null == Hx ? void 0 : Hx[Jx],
            tx = WO(Kx) ? null !== (hx = null == xx ? void 0 : xx.enabled) && void 0 !== hx && hx : !!Kx,
            Sx = WO(Kx) ? null == xx ? void 0 : xx.variant : "string" == typeof Kx ? Kx : void 0,
            Dx = null == Ox ? void 0 : Ox[Jx],
            ox = fK(fK({}, xx), {}, {
              enabled: tx,
              variant: tx ? null != Sx ? Sx : null == xx ? void 0 : xx.variant : void 0
            });
          tx !== (null == xx ? void 0 : xx.enabled) && (ox.original_enabled = null == xx ? void 0 : xx.enabled), Sx !== (null == xx ? void 0 : xx.variant) && (ox.original_variant = null == xx ? void 0 : xx.variant), Dx && (ox.metadata = fK(fK({}, null == xx ? void 0 : xx.metadata), {}, {
            payload: Dx,
            original_payload: null == xx || null === (cx = xx.metadata) || void 0 === cx ? void 0 : cx.payload
          })), rx[Jx] = ox
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: xx,
          overriddenPayloads: Ox,
          finalDetails: rx
        }), this._override_warning = !0), rx
      }
      getAllFeatureFlags() {
        const xx = this.getFlagVariants(),
          Hx = this.getFlagPayloads();
        return Object.keys(xx).map((Ox => {
          const rx = xx[Ox];
          return {
            key: Ox,
            enabled: Xh(rx),
            variant: Ih(rx),
            payload: ih(Hx[Ox])
          }
        }))
      }
      getFlagVariants() {
        const xx = this._prop(Xx),
          Hx = this._prop(Tx);
        if (!Hx) return xx || {};
        const Ox = Rc({}, xx || {}),
          rx = Object.keys(Hx);
        for (let Kx = 0; rx.length > Kx; Kx++) Ox[rx[Kx]] = Hx[rx[Kx]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: xx,
          overriddenFlags: Hx,
          finalFlags: Ox
        }), this._override_warning = !0), Ox
      }
      getFlagPayloads() {
        const xx = this._prop(fx),
          Hx = this._prop(ax);
        if (!Hx) return xx || {};
        const Ox = Rc({}, xx || {}),
          rx = Object.keys(Hx);
        for (let Kx = 0; rx.length > Kx; Kx++) Ox[rx[Kx]] = Hx[rx[Kx]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: xx,
          overriddenPayloads: Hx,
          finalPayloads: Ox
        }), this._override_warning = !0), Ox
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
      _settleReloads(xx, Hx) {
        xx.forEach((xx => xx({
          status: Hx
        }))), xx.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(xx) {
        return this._reloadingHandlers.push(xx), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Hx => Hx !== xx))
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
        this._remove(Nx)
      }
      _callFlagsEndpoint(xx) {
        var Hx;
        this._clearDebouncer();
        const Ox = this._client;
        if (!Ox || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const rx = {
          token: Ox.projectToken,
          distinct_id: Ox.distinctId,
          groups: Ox.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: fK(fK(fK({}, Ox.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Ox.library.name,
            $lib_version: Ox.library.version
          }),
          group_properties: this._prop(Ix),
          timezone: mt()
        };
        WO(Ox.deviceId) || (rx.$device_id = Ox.deviceId), ((null == xx ? void 0 : xx.disableFlags) || this._config.featureFlagsDisabled) && (rx.disable_flags = !0);
        const Kx = this._getValidEvaluationEnvironments();
        Kx.length && (rx.evaluation_contexts = Kx);
        const hx = this._getValidFlagKeys();
        WO(hx) || (rx.flag_keys = hx);
        const cx = this._config.onlyEvaluateSurveyFeatureFlags,
          Jx = "/flags/?v=2" + (cx ? "&only_evaluate_survey_feature_flags=true" : ""),
          tx = this._requestGeneration,
          Dx = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Dx, this._requestInFlight = !0;
        const ox = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          ix = xx => {
            var Hx, Ox;
            const Kx = null !== (Hx = xx.json) && void 0 !== Hx ? Hx : {},
              hx = 200 !== xx.statusCode;
            if (this._requestInFlight = !1, tx !== this._requestGeneration) return void ox();
            if (this._trackStatusZeroReachability(xx.statusCode), hx || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), rx.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Dx, "skipped");
            this._flagsLoadedFromRemote = !hx;
            const Jx = [];
            xx.error ? Jx.push(xx.error instanceof Error && "AbortError" === xx.error.name ? "timeout" : xx.error instanceof Error ? Li : "unknown_error") : 200 !== xx.statusCode && Jx.push(`api_error_${xx.statusCode}`), Kx.errorsWhileComputingFlags && Jx.push("errors_while_computing_flags");
            const ix = !!(null === (Ox = Kx.quotaLimited) || void 0 === Ox ? void 0 : Ox.includes("feature_flags"));
            ix && Jx.push("quota_limited"), this._set({
              [Sx]: Jx
            }), ix ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : rx.disable_flags || this._receivedFeatureFlags(Kx, hx, {
              partialResponse: cx
            }), this._settleReloads(Dx, rx.disable_flags ? "skipped" : Jx.length || !Kx.flags && !Kx.featureFlags ? "error" : "loaded"), ox()
          },
          Xx = xx => {
            this._requestInFlight = !1, tx === this._requestGeneration ? (this._set({
              [Sx]: [Li]
            }), this._logger.error("Feature flag request failed", xx), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Dx, "error"), ox()) : ox()
          };
        let jx = null !== (Hx = this._config.requestMaxRetries) && void 0 !== Hx ? Hx : 1;
        const Nx = () => jx > 0 && tx === this._requestGeneration,
          Ax = () => {
            if (tx !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Dx, "skipped"), void ox();
            try {
              Ox.sendRequest(Jx, {
                target: "flags",
                method: "POST",
                body: rx,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((xx => {
                if ((xx => Ui.includes(xx.statusCode) || (xx => 0 === xx.statusCode && xx.error instanceof Error && "AbortError" === xx.error.name)(xx))(xx) && Nx()) return jx--, void setTimeout(Ax, 500);
                ix(xx)
              })).catch(Xx)
            } catch (xx) {
              Xx(xx)
            }
          };
        Ax()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return nt(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(xx) {
        this._consecutiveStatusZeroFailures = lt(xx, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Ox;
        if (Hx.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + xx + Ri);
        if (this._checkAndTriggerStaleRefresh()) return;
        const rx = this.getFeatureFlagResult(xx, Hx);
        return null !== (Ox = null == rx ? void 0 : rx.variant) && void 0 !== Ox ? Ox : null == rx ? void 0 : rx.enabled
      }
      getFeatureFlagDetails(xx) {
        return this.getFlagsWithDetails()[xx]
      }
      getFeatureFlagPayload(xx) {
        const Hx = this.getFeatureFlagResult(xx, {
          send_event: !1
        });
        return null == Hx ? void 0 : Hx.payload
      }
      getFeatureFlagResult(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Hx.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + xx + Ri);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Ox = this.getFlagVariants(),
          rx = xx in Ox,
          Kx = Ox[xx],
          hx = this.getFlagPayloads()[xx],
          cx = String(Kx),
          Jx = this._prop("$feature_flag_request_id") || void 0,
          tx = this._prop("$feature_flag_evaluated_at") || void 0;
        let Sx, Dx = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var ox;
          const xx = null === (ox = this._client) || void 0 === ox || null === (ox = ox.session) || void 0 === ox ? void 0 : ox.sessionId,
            Hx = this._prop(Ax);
          xx && xx !== Hx && (Dx = {}, Sx = xx)
        }
        if (!Hx.send_event && "send_event" in Hx) Sx && this._set({
          [Nx]: Dx,
          [Ax]: Sx
        });
        else if (xx in Dx && Dx[xx].includes(cx)) Sx && this._set({
          [Nx]: Dx,
          [Ax]: Sx
        });
        else {
          var ix, Xx, Ix, jx, fx, Tx, ax, Px, zx, Wx, Yx, Fx, ux;
          TO(Dx[xx]) ? Dx[xx].push(cx) : Dx[xx] = [cx], this._set(fK({
            [Nx]: Dx
          }, Sx ? {
            [Ax]: Sx
          } : {}));
          const Hx = this.getFeatureFlagDetails(xx),
            Ox = [...null !== (ix = this._prop("$feature_flag_errors")) && void 0 !== ix ? ix : []];
          WO(Kx) && Ox.push("flag_missing");
          const rx = {
            $feature_flag: xx,
            $feature_flag_response: Kx,
            $feature_flag_payload: null != hx ? hx : null,
            $feature_flag_request_id: Jx,
            $feature_flag_evaluated_at: tx,
            $feature_flag_bootstrapped_response: null !== (Xx = null === (Ix = this._config.bootstrap) || void 0 === Ix || null === (Ix = Ix.featureFlags) || void 0 === Ix ? void 0 : Ix[xx]) && void 0 !== Xx ? Xx : null,
            $feature_flag_bootstrapped_payload: null !== (jx = null === (fx = this._config.bootstrap) || void 0 === fx || null === (fx = fx.featureFlagPayloads) || void 0 === fx ? void 0 : fx[xx]) && void 0 !== jx ? jx : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          WO(null == Hx || null === (Tx = Hx.metadata) || void 0 === Tx ? void 0 : Tx.has_experiment) || (rx.$feature_flag_has_experiment = Hx.metadata.has_experiment), WO(null == Hx || null === (ax = Hx.metadata) || void 0 === ax ? void 0 : ax.version) || (rx.$feature_flag_version = Hx.metadata.version);
          const ox = null !== (Px = null == Hx || null === (zx = Hx.reason) || void 0 === zx ? void 0 : zx.description) && void 0 !== Px ? Px : null == Hx || null === (Wx = Hx.reason) || void 0 === Wx ? void 0 : Wx.code;
          ox && (rx.$feature_flag_reason = ox), (null == Hx || null === (Yx = Hx.metadata) || void 0 === Yx ? void 0 : Yx.id) && (rx.$feature_flag_id = Hx.metadata.id), WO(null == Hx ? void 0 : Hx.original_variant) && WO(null == Hx ? void 0 : Hx.original_enabled) || (rx.$feature_flag_original_response = WO(Hx.original_variant) ? Hx.original_enabled : Hx.original_variant), (null == Hx || null === (Fx = Hx.metadata) || void 0 === Fx ? void 0 : Fx.original_payload) && (rx.$feature_flag_original_payload = null == Hx || null === (ux = Hx.metadata) || void 0 === ux ? void 0 : ux.original_payload), Ox.length && (rx.$feature_flag_error = Ox.join(",")), this._captureFeatureFlagCalled(rx)
        }
        return rx ? {
          key: xx,
          enabled: !!Kx,
          variant: "string" == typeof Kx ? Kx : void 0,
          payload: ih(hx)
        } : void 0
      }
      _captureFeatureFlagCalled(xx) {
        try {
          var Hx;
          null === (Hx = this._client) || void 0 === Hx || Hx.capture("$feature_flag_called", xx)
        } catch (xx) {
          this._logger.error("Failed to capture feature flag call", xx)
        }
      }
      getRemoteConfigPayload(xx, Hx) {
        this._getRemoteConfigPayload(xx, Hx)
      }
      _getRemoteConfigPayload(xx, Hx) {
        var Ox = this;
        return LO((function*() {
          const rx = Ox._client;
          if (!rx) return;
          const Kx = {
              distinct_id: rx.distinctId,
              token: rx.projectToken,
              person_properties: {
                $lib: rx.library.name,
                $lib_version: rx.library.version
              }
            },
            hx = Ox._getValidEvaluationEnvironments();
          hx.length && (Kx.evaluation_contexts = hx);
          const cx = Ox._getValidFlagKeys();
          let Jx;
          WO(cx) || (Kx.flag_keys = cx);
          try {
            var tx;
            const Hx = null === (tx = (yield rx.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Kx,
              compression: Ox._config.compression,
              sentAt: "body",
              timeoutMs: Ox._config.requestTimeoutMs
            })).json) || void 0 === tx ? void 0 : tx.featureFlagPayloads;
            Jx = (null == Hx ? void 0 : Hx[xx]) || void 0
          } catch (xx) {
            return void Ox._logger.error("Remote config feature flag request failed", xx)
          }
          try {
            Hx(Jx)
          } catch (xx) {
            Ox._logger.error("Remote config feature flag callback failed", xx)
          }
        }))()
      }
      isFeatureEnabled(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Hx.fresh && !this._flagsLoadedFromRemote) return Hx.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + xx + Ri), Hx.defaultValue;
        const Ox = this.getFeatureFlag(xx, Hx);
        return WO(Ox) ? Hx.defaultValue : !!Ox
      }
      addFeatureFlagsHandler(xx) {
        this.featureFlagEventHandlers.push(xx)
      }
      removeFeatureFlagsHandler(xx) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Hx => Hx !== xx))
      }
      receivedFeatureFlags(xx, Hx, Ox) {
        this._receivedFeatureFlags(xx, Hx, Ox)
      }
      _receivedFeatureFlags(xx, Hx, Ox) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const rx = function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Kx = arguments.length > 4 ? arguments[4] : void 0,
            hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ei;
          const cx = ((xx, Hx) => {
              const Ox = xx.flags;
              if (Ox) {
                const Hx = Object.fromEntries(Object.keys(Ox).map((xx => {
                    var Hx;
                    return [xx, null !== (Hx = Ox[xx].variant) && void 0 !== Hx ? Hx : Ox[xx].enabled]
                  }))),
                  rx = Object.fromEntries(Object.keys(Ox).filter((xx => Ox[xx].enabled)).filter((xx => {
                    var Hx;
                    return !WO(null === (Hx = Ox[xx].metadata) || void 0 === Hx ? void 0 : Hx.payload)
                  })).map((xx => {
                    var Hx;
                    return [xx, null === (Hx = Ox[xx].metadata) || void 0 === Hx ? void 0 : Hx.payload]
                  })));
                return fK(fK({}, xx), {}, {
                  featureFlags: Hx,
                  featureFlagPayloads: rx
                })
              }
              return xx.featureFlags && Hx.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), xx
            })(xx, hx),
            Sx = cx.flags,
            Ix = cx.featureFlags,
            jx = cx.featureFlagPayloads;
          if (!Ix) return;
          const Nx = xx.requestId,
            Ax = xx.evaluatedAt;
          if (TO(Ix)) {
            hx.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const xx = {};
            if (Ix)
              for (let Hx = 0; Ix.length > Hx; Hx++) xx[Ix[Hx]] = !0;
            return {
              [Jx]: Ix,
              [Xx]: xx,
              [ix]: !1
            }
          }
          let Tx = Ix,
            ax = jx,
            Px = Sx;
          if (null == Kx ? void 0 : Kx.partialResponse) {
            const xx = Object.keys(Tx),
              Kx = ax || {};
            Tx = fK(fK({}, Hx), Tx), ax = fK(fK({}, Ox), Kx), xx.forEach((xx => {
              xx in Kx || null == ax || delete ax[xx]
            })), Px = fK(fK({}, rx), Px)
          } else if (xx.errorsWhileComputingFlags)
            if (Sx) {
              const xx = new Set(Object.keys(Sx).filter((xx => {
                var Hx;
                return !(null === (Hx = Sx[xx]) || void 0 === Hx ? void 0 : Hx.failed)
              })));
              Tx = fK(fK({}, Hx), Object.fromEntries(Object.entries(Tx).filter((Hx => {
                let [Ox] = Hx;
                return xx.has(Ox)
              }))));
              const Kx = Object.fromEntries(Object.entries(ax || {}).filter((Hx => {
                let [Ox] = Hx;
                return xx.has(Ox)
              })));
              ax = fK(fK({}, Ox), Kx), xx.forEach((xx => {
                xx in Kx || null == ax || delete ax[xx]
              })), Px = fK(fK({}, rx), Object.fromEntries(Object.entries(Px || {}).filter((Hx => {
                let [Ox] = Hx;
                return xx.has(Ox)
              }))))
            } else Tx = fK(fK({}, Hx), Tx), ax = fK(fK({}, Ox), ax), Px = fK(fK({}, rx), Px);
          return fK(fK({
            [Jx]: Object.keys(wi(Tx)),
            [Xx]: Tx || {},
            [fx]: ax || {},
            [tx]: Px || {},
            [ix]: !0 === xx.minimalFlagCalledEvents
          }, Nx ? {
            [ox]: Nx
          } : {}), Ax ? {
            [Dx]: Ax
          } : {})
        }(xx, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Ox, this._logger);
        if (rx)
          if (!1 === (null == Ox ? void 0 : Ox.persist)) {
            const xx = !WO(this._client.kv.get(Xx));
            this._bootstrapState = rx, xx || this._set(rx)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(rx, xx, !!(null == Ox ? void 0 : Ox.partialResponse)), this._set(rx);
        else Hx && this._fallBackToPersistedFlags();
        Hx || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Hx)
      }
      override(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: xx,
          suppressWarning: Hx
        })
      }
      overrideFeatureFlags(xx) {
        this._overrideFeatureFlags(xx)
      }
      _overrideFeatureFlags(xx) {
        if (this._client) {
          if (!1 === xx) return this._remove([Tx, ax]), this._fireFeatureFlagsCallbacks(), void Ei.info("All overrides cleared");
          if (TO(xx)) return this._set({
            [Tx]: Vi(xx)
          }), this._fireFeatureFlagsCallbacks(), void Ei.info("Flag overrides set", {
            flags: xx
          });
          if (xx && "object" == typeof xx && ("flags" in xx || "payloads" in xx)) {
            var Hx;
            const Ox = xx;
            this._override_warning = Boolean(null !== (Hx = Ox.suppressWarning) && void 0 !== Hx && Hx);
            const rx = {},
              Kx = Ox.flags,
              hx = Ox.payloads;
            return Kx && (rx[Tx] = TO(Kx) ? Vi(Kx) : Kx), hx && (rx[ax] = hx), Object.keys(rx).length && this._set(rx), !1 === Kx && !1 === hx ? this._remove([Tx, ax]) : !1 === Kx ? this._remove(Tx) : !1 === hx && this._remove(ax), this._fireFeatureFlagsCallbacks(), !1 === Kx ? Ei.info("Flag overrides cleared") : Kx && Ei.info("Flag overrides set", {
              flags: Kx
            }), void(!1 === hx ? Ei.info("Payload overrides cleared") : hx && Ei.info("Payload overrides set", {
              payloads: hx
            }))
          }
          if (xx && "object" == typeof xx) return this._set({
            [Tx]: xx
          }), this._fireFeatureFlagsCallbacks(), void Ei.info("Flag overrides set", {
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
            flags: Hx,
            flagVariants: Ox
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            xx(Hx, Ox)
          } catch (xx) {
            this._logger.error("Error while running feature flags callback", xx)
          }
        }
        return () => this.removeFeatureFlagsHandler(xx)
      }
      updateEarlyAccessFeatureEnrollment(xx, Hx, Ox) {
        var rx;
        const Kx = (this._prop("$early_access_features") || []).find((Hx => Hx.flagKey === xx)),
          hx = {
            [`$feature_enrollment/${xx}`]: Hx
          },
          cx = {
            $feature_flag: xx,
            $feature_enrollment: Hx,
            $set: hx
          };
        Kx && (cx.$early_access_feature_name = Kx.name), Ox && (cx.$feature_enrollment_stage = Ox);
        const tx = fK(fK({}, this.getFlagVariants()), {}, {
          [xx]: Hx
        });
        null === (rx = this._crossTabPersistence) || void 0 === rx || rx.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [xx],
          $enabled_feature_flags: [xx],
          $stored_person_properties: Object.keys(hx)
        }), this._set({
          [Jx]: Object.keys(wi(tx)),
          [Xx]: tx,
          [jx]: fK(fK({}, this._prop("$stored_person_properties") || {}), hx)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Sx;
          null === (Sx = this._client) || void 0 === Sx || Sx.capture("$feature_enrollment_update", cx)
        } catch (xx) {
          this._logger.error("Failed to capture early access feature enrollment", xx)
        }
      }
      getEarlyAccessFeatures(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const rx = this._prop(cx);
        !rx || Hx ? this._getEarlyAccessFeatures(xx, Ox) : xx(rx)
      }
      _getEarlyAccessFeatures(xx, Hx) {
        var Ox = this;
        return LO((function*() {
          const rx = Ox._client;
          if (!rx) return;
          const Kx = Hx ? `&${Hx.map((xx=>`stage=${xx}`)).join("&")}` : "";
          let hx;
          try {
            const xx = yield rx.sendRequest(`/api/early_access_features/?token=${rx.projectToken}${Kx}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!xx.json) return;
            hx = xx.json.earlyAccessFeatures, Ox._set({
              [cx]: hx
            })
          } catch (xx) {
            return void Ox._logger.error("Early access feature request failed", xx)
          }
          try {
            xx(hx)
          } catch (xx) {
            Ox._logger.error("Early access feature callback failed", xx)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const xx = this.getFlags(),
          Hx = this.getFlagVariants();
        return {
          flags: xx.filter((xx => Hx[xx])),
          flagVariants: Object.keys(Hx).filter((xx => Hx[xx])).reduce(((xx, Ox) => (xx[Ox] = Hx[Ox], xx)), {})
        }
      }
      _fireFeatureFlagsCallbacks(xx) {
        this._rebuildEventProperties();
        const {
          flags: Hx,
          flagVariants: Ox
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((rx => {
          try {
            rx(Hx, Ox, {
              errorsLoading: xx
            })
          } catch (xx) {
            this._logger.error("Error while running feature flags callback", xx)
          }
        }))
      }
      setPersonPropertiesForFlags(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(xx, Hx)
      }
      _setPersonPropertiesForFlags(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ox = this._prop("$stored_person_properties") || {},
          rx = (null == xx ? void 0 : xx.$set) || ((null == xx ? void 0 : xx.$set_once) ? {} : xx),
          Kx = null == xx ? void 0 : xx.$set_once,
          hx = {};
        if (Kx)
          for (const cx in Kx)({}).hasOwnProperty.call(Kx, cx) && (cx in Ox || (hx[cx] = Kx[cx]));
        this._set({
          [jx]: fK(fK(fK({}, Ox), hx), rx)
        }), Hx && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ox = fK({}, this._prop("$stored_person_properties") || {});
        xx.forEach((xx => {
          delete Ox[xx]
        })), this._set({
          [jx]: Ox
        }), Hx && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(jx), xx && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Ox = this._prop("$stored_group_properties") || {},
          rx = fK({}, Ox);
        for (const Kx of Object.keys(xx)) rx[Kx] = fK(fK({}, Ox[Kx]), xx[Kx]);
        this._set({
          [Ix]: rx
        }), Hx && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(xx) {
        if (xx) {
          const Hx = this._prop("$stored_group_properties") || {};
          this._set({
            [Ix]: fK(fK({}, Hx), {}, {
              [xx]: {}
            })
          })
        } else this._remove(Ix)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "rH"), this._settleReloads(this._activeReloads, "rH"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Zi = ec("[FeatureFlags]");
    var gi = class {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(xx, Hx)
      }
      update(xx, Hx) {
        this._snapshot = ((xx, Hx) => {
          var Ox, rx, Kx, hx, cx, Jx, tx, Sx;
          return {
            bootstrap: {
              featureFlags: null !== (Ox = null === (rx = xx.bootstrap) || void 0 === rx ? void 0 : rx.featureFlags) && void 0 !== Ox ? Ox : void 0,
              featureFlagPayloads: null !== (Kx = null === (hx = xx.bootstrap) || void 0 === hx ? void 0 : hx.featureFlagPayloads) && void 0 !== Kx ? Kx : void 0
            },
            remoteRequestsDisabled: Hx,
            featureFlagsDisabled: !!xx.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!xx.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!xx.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: xx.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (cx = xx.remote_config_refresh_interval_ms) && void 0 !== cx ? cx : 3e5,
            idleRefreshBackoff: WO(xx.remote_config_refresh_interval_ms),
            requestTimeoutMs: xx.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Jx = xx.feature_flag_request_max_retries) && void 0 !== Jx ? Jx : 1),
            compression: xx.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (tx = null !== (Sx = xx.evaluation_contexts) && void 0 !== Sx ? Sx : xx.evaluation_environments) && void 0 !== tx ? tx : [],
            flagKeys: TO(xx.flag_keys) ? xx.flag_keys : void 0
          }
        })(xx, Hx), !xx.evaluation_environments || xx.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Zi.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), WO(xx.flag_keys) || TO(xx.flag_keys) || Zi.error("Invalid flag_keys found:", xx.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Ci = xx => lO(xx) && ("RangeError" === xx.name && 0 === xx.message.indexOf("Maximum call stack size exceeded") || "InternalError" === xx.name && "too much recursion" === xx.message),
      ki = ec("[Error tracking]"),
      yi = "webkit-masked-url:",
      vi = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      xX = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", yi],
      HX = ["__firefox__", "__gCrWeb"],
      OX = "Refusing to render web experiment since the viewer is a likely bot",
      rX = {
        icontains: (xx, Hx) => Hx.toLowerCase().indexOf(xx.toLowerCase()) > -1,
        not_icontains: (xx, Hx) => -1 === Hx.toLowerCase().indexOf(xx.toLowerCase()),
        regex: (xx, Hx) => xo(Hx, xx),
        not_regex: (xx, Hx) => !xo(Hx, xx),
        exact: (xx, Hx) => Hx === xx,
        is_not: (xx, Hx) => Hx !== xx
      },
      KX = ec("[Conversations]"),
      hX = "Conversations not available yet.";

    function cX(xx, Hx) {
      var Ox, rx, Kx, hx, cx, Jx, tx;
      const Sx = null !== (Ox = null == xx ? void 0 : xx.flushIntervalMs) && void 0 !== Ox ? Ox : 3e3,
        Dx = null !== (rx = null == xx ? void 0 : xx.maxBufferSize) && void 0 !== rx ? rx : 100,
        ox = (null == Hx ? void 0 : Hx.consoleCapture) ? void 0 : null !== (Kx = null == xx ? void 0 : xx.maxLogsPerInterval) && void 0 !== Kx ? Kx : 1e3,
        ix = WO(ox) ? Math.max(Dx, 2048) : Math.max(Dx, ox),
        Xx = fK(fK({}, function() {
          let xx = "",
            Hx = "";
          try {
            var Ox;
            const rx = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Kx = null == rx || null === (Ox = rx.navigator) || void 0 === Ox ? void 0 : Ox.userAgent;
            Kx && ([xx, Hx] = Cr(Kx))
          } catch (xx) {}
          return function(xx, Hx) {
            const Ox = function(xx) {
              if (xx) return {}.hasOwnProperty.call(Tc, xx) ? Tc[xx] : xx
            }(xx);
            return fK(fK({}, Ox ? {
              "os.name": Ox
            } : {}), Hx ? {
              "os.version": Hx
            } : {})
          }(xx, Hx)
        }()), null == xx ? void 0 : xx.resourceAttributes);
      return {
        serviceName: null !== (hx = null !== (cx = null == Xx ? void 0 : Xx["service.name"]) && void 0 !== cx ? cx : null == xx ? void 0 : xx.serviceName) && void 0 !== hx ? hx : null == Hx ? void 0 : Hx.serviceNameDefault,
        serviceVersion: null !== (Jx = null == Xx ? void 0 : Xx["service.version"]) && void 0 !== Jx ? Jx : null == xx ? void 0 : xx.serviceVersion,
        environment: null !== (tx = null == Xx ? void 0 : Xx["deployment.environment"]) && void 0 !== tx ? tx : null == xx ? void 0 : xx.environment,
        resourceAttributes: Xx,
        beforeSend: null == xx ? void 0 : xx.beforeSend,
        flushIntervalMs: Sx,
        maxBufferSize: Dx,
        maxQueueSize: ix,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Sx,
        maxLogsPerInterval: ox,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const JX = ["debug", "log", "warn", "error", "info"],
      tX = xx => {
        for (; null == xx ? void 0 : xx.__rrweb_original__;) xx = xx.__rrweb_original__;
        return xx
      },
      SX = "console",
      DX = "__posthogHandledLogsRequestError",
      oX = (xx, Hx) => {
        const Ox = xx instanceof Error ? xx : new Error(Hx);
        return Ox[DX] = !0, Ox
      },
      iX = xx => !!xx && "object" == typeof xx && !0 === xx[DX];
    var XX = class {
      get _coreLogger() {
        var xx = this;
        return fK(fK({}, this._logger), {}, {
          error: function() {
            for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
            Ox.some(iX) || xx._logger.error(...Ox)
          }
        })
      }
      constructor(xx, Hx) {
        var Ox;
        this._configSource = xx, this._getSdkContext = Hx, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = ec("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var xx, Hx;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (xx = this._core) || void 0 === xx || xx.onReconnect(), null === (Hx = this._consoleCore) || void 0 === Hx || Hx.onReconnect())
        }, this._isLogsEnabled = !!(null === (Ox = xx.get()) || void 0 === Ox ? void 0 : Ox.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (rx) {
            this._window = void 0
          }
          this._window && (Zc(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(xx, Hx, Ox, rx) {
        this._listenForReconnect();
        const Kx = cX(this._configSource.get(), Ox);
        return [new bc(this._createHost(xx, Hx), Kx, this._coreLogger, (() => this._getSdkContext()), (xx => xx()), void 0, rx), Kx]
      }
      _getCore() {
        const xx = this._configSource.get();
        var Hx;
        return this._core && this._resolvedFrom === xx || (null === (Hx = this._core) || void 0 === Hx || Hx.reset(), this._resolvedFrom = xx, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (xx => {
          this._queue = xx
        }))), this._core
      }
      _getConsoleCore() {
        const xx = this._configSource.get();
        var Hx;
        return this._consoleCore && this._consoleResolvedFrom === xx || (null === (Hx = this._consoleCore) || void 0 === Hx || Hx.reset(), this._consoleResolvedFrom = xx, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (xx => {
          this._consoleQueue = xx
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, SX)), this._consoleCore
      }
      setup(xx) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = xx, this._logger = xx.logger.createLogger("[logs]"), Wi(xx.kv.initialize(), (() => {
          this._disposed || this._finishSetup(xx)
        }))
      }
      _finishSetup(xx) {
        var Hx;
        this._listenForReconnect(), (null === (Hx = this._configSource.get()) || void 0 === Hx ? void 0 : Hx.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && xx.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Ox = !1;
        const rx = xx.onRemoteConfig((xx => {
          var Hx;
          Ox = xx.ok && !0 === (null === (Hx = xx.config.logs) || void 0 === Hx ? void 0 : Hx.captureConsoleLogs), this.onRemoteConfig(xx)
        }));
        this._disposed ? rx.dispose() : (this._remoteConfigSubscription = rx, Ox || this.loadIfEnabled())
      }
      dispose() {
        var xx, Hx, Ox, rx, Kx, hx, cx;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (xx = this._remoteConfigSubscription) || void 0 === xx || xx.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Hx = this._window) || void 0 === Hx || Hx.removeEventListener("online", this._onReconnect), null === (Ox = this._consoleLogsDispose) || void 0 === Ox || Ox.call(this), this._consoleLogsDispose = void 0, null === (rx = this._core) || void 0 === rx || rx.clearQueue(), null === (Kx = this._consoleCore) || void 0 === Kx || Kx.clearQueue(), null === (hx = this._core) || void 0 === hx || hx.reset(), null === (cx = this._consoleCore) || void 0 === cx || cx.reset())
      }
      onRemoteConfig(xx) {
        var Hx, Ox;
        if (this._disposed) return;
        const rx = xx.ok ? null === (Hx = xx.config.logs) || void 0 === Hx ? void 0 : Hx.captureConsoleLogs : void 0;
        dO(rx) ? this._stopRecorderStartedByPersistedHint() : (null === (Ox = this._client) || void 0 === Ox || Ox.kv.set(this._configSource.captureHintKey, !!rx), rx ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var xx, Hx, Ox, rx;
        this._stopConsoleRecorder(), null === (xx = this._core) || void 0 === xx || xx.clearQueue(), this._queue = [], null === (Hx = this._core) || void 0 === Hx || Hx.reset(), null === (Ox = this._consoleCore) || void 0 === Ox || Ox.clearQueue(), this._consoleQueue = [], null === (rx = this._consoleCore) || void 0 === rx || rx.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(xx) {
        !this._disposed && this._client && this._getCore().captureLog(xx)
      }
      captureConsoleLog(xx) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(xx)
      }
      captureBufferedConsoleLog(xx, Hx, Ox) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(xx, {
          context: Hx,
          occurredAtMs: Ox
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
        var xx, Hx = this;
        if (this._isRecordingConsole || !(null === (xx = this._window) || void 0 === xx ? void 0 : xx.console)) return;
        const Ox = cX(this._configSource.get()).maxBufferSize;
        let rx = !0;
        this._consoleRecorderUnpatchers.push((() => {
          rx = !1
        }));
        for (const Kx of JX) {
          let hx;
          try {
            hx = tX(this._window.console[Kx])
          } catch (xx) {
            continue
          }
          hx && this._consoleRecorderUnpatchers.push(Ki(this._window.console, Kx, (xx => {
            const cx = function() {
              for (var hx = arguments.length, cx = new Array(hx), Jx = 0; Jx < hx; Jx++) cx[Jx] = arguments[Jx];
              try {
                rx && Hx._recordConsoleEntry(Kx, cx, Ox)
              } catch (Kx) {}
              return xx.apply(Hx._window.console, cx)
            };
            return cx.__rrweb_original__ = hx, cx
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(xx, Hx, Ox) {
        var rx;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Hx.length)
          if (null === (rx = this._client) || void 0 === rx ? void 0 : rx.canCapture) {
            if (Ox > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: xx,
                  args: Hx,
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
          trace: (xx, Hx) => this.captureLog({
            body: xx,
            level: "trace",
            attributes: Hx
          }),
          debug: (xx, Hx) => this.captureLog({
            body: xx,
            level: "debug",
            attributes: Hx
          }),
          info: (xx, Hx) => this.captureLog({
            body: xx,
            level: "info",
            attributes: Hx
          }),
          warn: (xx, Hx) => this.captureLog({
            body: xx,
            level: "warn",
            attributes: Hx
          }),
          error: (xx, Hx) => this.captureLog({
            body: xx,
            level: "error",
            attributes: Hx
          }),
          fatal: (xx, Hx) => this.captureLog({
            body: xx,
            level: "fatal",
            attributes: Hx
          })
        }), this._capture_logger
      }
      flushLogs(xx) {
        this._client && (xx ? this._flushViaTransport(xx) : (this._core && this._core.flush().catch((xx => this._logFlushError(xx))), this._consoleCore && this._consoleCore.flush().catch((xx => this._logFlushError(xx)))))
      }
      flush() {
        var xx = this;
        return LO((function*() {
          var Hx, Ox;
          const rx = null === (Hx = xx._core) || void 0 === Hx ? void 0 : Hx.flush().catch((Hx => xx._logFlushError(Hx))),
            Kx = null === (Ox = xx._consoleCore) || void 0 === Ox ? void 0 : Ox.flush().catch((Hx => xx._logFlushError(Hx)));
          yield rx, yield Kx
        }))()
      }
      _logFlushError(xx) {
        iX(xx) || this._logger.error("PostHog logs flush failed:", xx)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const xx = this._getConsoleLoader();
        if (xx) {
          this._isLoading = !0;
          try {
            xx(((xx, Hx) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (xx || !Hx) this._logger.error("Could not load logs script", xx), this._stopConsoleRecorder();
                else {
                  const xx = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Hx.initialize(this._client), this._isLoaded = !0, xx.length > 0 && Hx.replay(this._client, xx)
                }
            }))
          } catch (xx) {
            throw this._isLoading = !1, xx
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(xx, Hx) {
        const Ox = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Ox.canCapture
          },
          getPersistedProperty: Hx => Hx === tO.LogsQueue ? xx() : void 0,
          setPersistedProperty(xx, Ox) {
            xx === tO.LogsQueue && Hx(null != Ox ? Ox : [])
          },
          _sendLogsBatch: xx => this._sendLogsBatch(xx),
          getLibraryId: () => Ox.library.name,
          getLibraryVersion: () => Ox.library.version
        }
      }
      _sendLogsBatch(xx) {
        return new Promise((Hx => {
          if (nt(this._consecutiveStatusZeroFailures, 3)) return void Hx({
            kind: "fatal",
            error: oX(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Ox = !1;
          const rx = xx => {
              Ox || (Ox = !0, clearTimeout(Kx), Hx(xx))
            },
            Kx = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), rx({
                kind: "retry-later",
                error: oX(void 0, "logs request timed out")
              })
            }), 9e4),
            hx = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: xx,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((xx => {
            var Hx;
            const Ox = xx.statusCode;
            this._trackEndpointReachability(Ox, hx), Ox >= 200 && 300 > Ox ? rx({
              kind: "ok"
            }) : 413 === Ox ? rx({
              kind: "too-large"
            }) : 0 !== Ox && 408 !== Ox && 429 !== Ox && 500 > Ox ? rx({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Ox}`)
            }) : 0 === Ox ? (xx.error || this._logger.warn("Logs request failed before receiving an HTTP response"), rx({
              kind: "retry-later",
              error: oX(xx.error, "logs request failed before receiving an HTTP response")
            })) : rx({
              kind: "retry-later",
              error: null !== (Hx = xx.error) && void 0 !== Hx ? Hx : new Error(`logs request failed with status ${Ox}`)
            })
          }), (xx => {
            rx({
              kind: "retry-later",
              error: xx
            })
          }))
        }))
      }
      _trackEndpointReachability(xx, Hx) {
        (0 !== xx || Hx) && (this._consecutiveStatusZeroFailures = lt(xx, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(xx) {
        this._queue.length > 0 && this._drainQueueViaTransport(xx, this._queue, this._resolvedConfig, this._client.library.name, (xx => {
          this._queue = xx
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(xx, this._consoleQueue, this._consoleResolvedConfig, SX, (xx => {
          this._consoleQueue = xx
        }))
      }
      _drainQueueViaTransport(xx, Hx, Ox, rx, Kx) {
        if (0 === Hx.length) return;
        const hx = Hx.map((xx => xx.record));
        Kx([]);
        const cx = Fc(hx, Yc(Ox, this._client.library.name, this._client.library.version), rx, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: cx,
          compression: "best-available",
          transport: xx,
          timeoutMs: 6e4
        }).catch((xx => this._logFlushError(xx)))
      }
    };
    const IX = ec("[NetworkMetrics]"),
      jX = () => {
        var xx;
        return (null == CH || null === (xx = CH.performance) || void 0 === xx ? void 0 : xx.now) ? CH.performance.now() : Date.now()
      },
      NX = {
        "http:": 80,
        "https:": 443
      },
      AX = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      fX = (xx, Hx) => {
        var Ox;
        const rx = String(Hx);
        return {
          method: String(xx).toUpperCase(),
          url: (null === (Ox = pt(rx)) || void 0 === Ox ? void 0 : Ox.href) || rx
        }
      },
      TX = function(xx, Hx, Ox, rx, Kx, hx) {
        let cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Jx, tx;
          const Sx = Kx();
          if (!Sx) return;
          const Dx = Ox || void 0,
            ox = jX() - rx,
            ix = pt(Hx.url);
          if (ix && "http:" !== ix.protocol && "https:" !== ix.protocol) return;
          const Xx = {
              url: (null == ix ? void 0 : ix.href) || Hx.url,
              method: Hx.method
            },
            Ix = aO(Sx.name) ? Sx.name(Xx) : YO(Sx.name) ? Sx.name : "http.client.request.duration";
          if (!Ix) return;
          const jx = cx && !Dx ? void 0 : ((xx, Hx) => xx ? 400 > xx ? void 0 : String(xx) : (null == Hx ? void 0 : Hx.name) || "_OTHER")(Dx, hx),
            Nx = fK(fK(fK(fK(fK({}, (xx => {
              const Hx = AX.has(xx) ? xx : "_OTHER";
              return fK({
                "http.request.method": Hx
              }, "_OTHER" === Hx && xx !== Hx ? {
                "http.request.method_original": xx
              } : {})
            })(Xx.method)), ix ? (xx => {
              return {
                "server.address": xx.hostname.startsWith("[") && xx.hostname.endsWith("]") ? xx.hostname.slice(1, -1) : xx.hostname,
                "server.port": Number(xx.port) || NX[xx.protocol],
                "url.scheme": xx.protocol.slice(0, -1),
                "url.template": (Hx = xx.pathname, Hx.split("/").map((xx => (xx => /^\d+$/.test(xx) || xx.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(xx))(xx) ? ":id" : xx)).join("/"))
              };
              var Hx
            })(ix) : {}), Dx ? {
              "http.response.status_code": Dx
            } : {}), jx ? {
              "error.type": jx
            } : {}), null === (Jx = Sx.attributes) || void 0 === Jx ? void 0 : Jx.call(Sx, Xx, {
              status: Dx,
              durationMs: ox
            }));
          null === (tx = xx.metrics) || void 0 === tx || tx.histogram(Ix, ox, {
            unit: "ms",
            attributes: Nx
          })
        } catch (xx) {
          IX.error("Failed to record network metric", xx)
        }
      },
      aX = () => {},
      PX = (xx, Hx) => aO(null == CH ? void 0 : CH.fetch) ? Ki(CH, "fetch", (Ox => function() {
        for (var rx = arguments.length, Kx = new Array(rx), hx = 0; hx < rx; hx++) Kx[hx] = arguments[hx];
        const cx = jX(),
          Jx = Ox.apply(this, Kx);
        if (!Hx()) return Jx;
        try {
          var tx, Sx, Dx;
          const [Ox, rx] = Kx, hx = fX(null !== (tx = null !== (Sx = null == rx ? void 0 : rx.method) && void 0 !== Sx ? Sx : null == Ox ? void 0 : Ox.method) && void 0 !== tx ? tx : "GET", null !== (Dx = null == Ox ? void 0 : Ox.url) && void 0 !== Dx ? Dx : Ox);
          return Jx.then((Ox => (TX(xx, hx, null == Ox ? void 0 : Ox.status, cx, Hx, void 0, !0), Ox)), (Ox => {
            throw TX(xx, hx, void 0, cx, Hx, Ox), Ox
          }))
        } catch (xx) {
          return IX.error("Failed to observe fetch", xx), Jx
        }
      })) : aX,
      zX = (xx, Hx) => {
        var Ox;
        const rx = null == CH || null === (Ox = CH.XMLHttpRequest) || void 0 === Ox ? void 0 : Ox.prototype;
        if (!rx) return aX;
        const Kx = new WeakMap,
          hx = Ki(rx, "open", (xx => function() {
            for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
            try {
              (() => fD.has(this))() || Kx.set(this, fX(Ox[0], Ox[1]))
            } catch (xx) {
              IX.error("Failed to observe XHR open", xx)
            }
            return xx.apply(this, Ox)
          })),
          cx = Ki(rx, "send", (Ox => function() {
            let rx;
            try {
              const Ox = Kx.get(this);
              if (Ox && Hx()) {
                const Kx = jX();
                rx = () => {
                  this.removeEventListener("loadend", rx), TX(xx, Ox, this.status, Kx, Hx)
                }, Zc(this, "loadend", rx)
              }
            } catch (xx) {
              IX.error("Failed to observe XHR send", xx)
            }
            try {
              for (var hx = arguments.length, cx = new Array(hx), Jx = 0; Jx < hx; Jx++) cx[Jx] = arguments[Jx];
              return Ox.apply(this, cx)
            } catch (xx) {
              throw rx && this.removeEventListener("loadend", rx), xx
            }
          }));
        return () => {
          hx(), cx()
        }
      },
      WX = new WeakMap,
      YX = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      FX = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function uX(xx) {
      if (xx) return !0 === xx ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== xx.intent,
        model: !1 !== xx.model
      }
    }

    function dX(xx, Hx) {
      return {}.hasOwnProperty.call(xx, Hx)
    }

    function GX(xx, Hx) {
      const Ox = Object.create(xx);
      return Hx && Object.defineProperty(Ox, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Hx
      }), Ox
    }

    function bX(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!YO(xx)) return;
      const rx = xx.trim();
      return rx ? (Ox ? function(xx, Hx) {
        return function(xx) {
          return xx.length >= 10240 && (dh.test(xx) || function(xx) {
            const Hx = Mh.exec(xx);
            if (!Hx) return !1;
            let Ox;
            try {
              Ox = decodeURIComponent(xx.slice(Hx[0].length))
            } catch (xx) {
              return !1
            }
            return Qh.test(Ox.replace(/[\r\n]/g, ""))
          }(xx) || bh.test(xx) && Gh.test(xx))
        }(xx) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(xx, Hx, Ox) {
          const rx = 4 * Ox.maxStringLength;
          if (xx.length > rx) {
            const Kx = Hx(xx.slice(0, function(xx, Hx) {
              let Ox = Hx;
              for (; Ox > 0 && !lh.test(xx[Ox - 1]);) Ox--;
              return Ox
            }(xx, rx)));
            if (Kx.length >= 2 * Ox.maxStringLength) return Kx + Ox.truncationSuffix
          }
          return Hx(xx)
        }(xx, (xx => function(xx) {
          return Jc(xx, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(xx) {
          let Hx = xx.replace(Lh, " ");
          return Hx = Hx.replace(Vh, uh), Hx = Hx.replace(wh, uh), Hx = Hx.replace(Bh, `$1${uh}`), Hx = Hx.replace(gh, Dc), Hx = Hx.replace(Zh, uh), Hx = Hx.replace(kh, `$1${uh}`), Hx = Hx.replace(yh, `$1${uh}`), Hx
        }(tc(xx)))), Hx)
      }(rx, FX) : rx).slice(0, Hx) : void 0
    }

    function MX(xx) {
      try {
        return PO(xx) && !0 === xx.isError
      } catch (xx) {
        return !1
      }
    }
    const QX = {
        featureFlags: class extends Bi {
          constructor(xx) {
            const Hx = new gi(xx.config, xx._shouldDisableFlags());
            super(Hx), this.name = fo, this._instance = xx, this._mutableConfigSource = Hx
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(xx, Hx) {
            this._mutableConfigSource.update(xx, Hx), this._onConfigUpdated()
          }
        }
      },
      mX = {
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
            var xx, Hx;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (xx = null === (Hx = this._lazyLoadedSessionRecording) || void 0 === Hx ? void 0 : Hx.status) && void 0 !== xx ? xx : this._recordingStatus
          }
          constructor(xx) {
            if (this._instance = xx, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = ii, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var xx, Hx;
                if (!(null == vH ? void 0 : vH.visibilityState) || "visible" === vH.visibilityState) return !0;
                const Ox = null == CH || null === (xx = CH.performance) || void 0 === xx || null === (Hx = xx.getEntriesByType) || void 0 === Hx ? void 0 : Hx.call(xx, "visibility-state");
                return !(null == Ox ? void 0 : Ox.length) || Ox.some((xx => "visible" === xx.name))
              })(), this._onVisibilityChange = () => {
                var xx, Hx;
                "visible" === (null == vH ? void 0 : vH.visibilityState) && (this._documentWasEverVisible = !0, null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || null === (Hx = xx.setDocumentWasEverVisible) || void 0 === Hx || Hx.call(xx, !0))
              }, !this._instance.sessionManager) throw Ii.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == vH ? void 0 : vH.addEventListener) && Zc(vH, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: xx = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Hx;
            this._sessionRecordingDisposed = !0, null == vH || null === (Hx = vH.removeEventListener) || void 0 === Hx || Hx.call(vH, "visibilitychange", this._onVisibilityChange), xx ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var xx;
            const Hx = !!(null === (xx = this._instance.get_property("$session_recording_remote_config")) || void 0 === xx ? void 0 : xx.enabled),
              Ox = !this._config.disable_session_recording,
              rx = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return CH && Hx && Ox && !rx
          }
          startIfEnabledOrStop(xx) {
            var Hx;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Hx = this._lazyLoadedSessionRecording) || void 0 === Hx ? void 0 : Hx.isStarted)) return;
            const Ox = !WO(Object.assign) && !WO(Array.from);
            this._isRecordingEnabled && Ox ? (this._lazyLoadAndStart(xx), Ii.info("starting")) : (this._recordingStatus = ii, this.stopRecording())
          }
          _lazyLoadAndStart(xx) {
            var Hx, Ox;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = Xi), (null == JO || null === (Hx = JO.__PosthogExtensions__) || void 0 === Hx || null === (Hx = Hx.rrweb) || void 0 === Hx ? void 0 : Hx.record) && (null === (Ox = JO.__PosthogExtensions__) || void 0 === Ox ? void 0 : Ox.initSessionRecording)) this._onScriptLoaded(xx);
              else {
                var rx, Kx;
                const Hx = this._instance.sessionManager;
                null === (rx = JO.__PosthogExtensions__) || void 0 === rx || null === (Kx = rx.loadExternalDependency) || void 0 === Kx || Kx.call(rx, this._instance, this._scriptName, (Ox => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Hx) return Ox ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Ii.error("could not load recorder", Ox)) : void this._onScriptLoaded(xx);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var xx, Hx;
            null === (xx = this._persistFlagsOnSessionListener) || void 0 === xx || xx.call(this), this._persistFlagsOnSessionListener = void 0, null === (Hx = this._lazyLoadedSessionRecording) || void 0 === Hx || Hx.stop()
          }
          _discardRecording() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Hx, Ox;
            null === (Hx = this._persistFlagsOnSessionListener) || void 0 === Hx || Hx.call(this), this._persistFlagsOnSessionListener = void 0, null === (Ox = this._lazyLoadedSessionRecording) || void 0 === Ox || Ox.discard({
              discardProducerEvents: xx
            })
          }
          _resetSampling() {
            var xx, Hx;
            null === (xx = this._persistence) || void 0 === xx || xx.unregister("$session_is_sampled"), null === (Hx = this._persistence) || void 0 === Hx || Hx.unregister("$replay_sample_rate")
          }
          _validateSampleRate(xx, Hx) {
            if (dO(xx)) return null;
            const Ox = GO(xx) ? xx : parseFloat(xx);
            return "number" != typeof(rx = Ox) || !Number.isFinite(rx) || 0 > rx || rx > 1 ? (Ii.warn(`${Hx} must be between 0 and 1. Ignoring invalid value:`, xx), null) : Ox;
            var rx
          }
          _persistRemoteConfig(xx) {
            if (this._persistence) {
              var Hx, Ox;
              const rx = this._persistence,
                Kx = () => {
                  var Hx;
                  const Ox = !1 === xx.sessionRecording ? void 0 : xx.sessionRecording,
                    Kx = this._validateSampleRate(null === (Hx = this._config.session_recording) || void 0 === Hx ? void 0 : Hx.sampleRate, "session_recording.sampleRate"),
                    hx = this._validateSampleRate(null == Ox ? void 0 : Ox.sampleRate, "remote config sampleRate"),
                    cx = null != Kx ? Kx : hx;
                  dO(cx) && this._resetSampling();
                  const Jx = null == Ox ? void 0 : Ox.minimumDurationMilliseconds;
                  rx.register({
                    [Vx]: fK(fK({
                      cache_timestamp: Date.now(),
                      enabled: !!Ox
                    }, Ox), {}, {
                      networkPayloadCapture: fK({
                        capturePerformance: xx.capturePerformance
                      }, null == Ox ? void 0 : Ox.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Ox ? void 0 : Ox.recordCanvas,
                        fps: null == Ox ? void 0 : Ox.canvasFps,
                        quality: null == Ox ? void 0 : Ox.canvasQuality
                      },
                      sampleRate: cx,
                      minimumDurationMilliseconds: WO(Jx) ? null : Jx,
                      endpoint: null == Ox ? void 0 : Ox.endpoint,
                      triggerMatchType: null == Ox ? void 0 : Ox.triggerMatchType,
                      masking: null == Ox ? void 0 : Ox.masking,
                      urlTriggers: null == Ox ? void 0 : Ox.urlTriggers,
                      version: null == Ox ? void 0 : Ox.version,
                      triggerGroups: null == Ox ? void 0 : Ox.triggerGroups
                    })
                  })
                };
              Kx(), null === (Hx = this._persistFlagsOnSessionListener) || void 0 === Hx || Hx.call(this), this._persistFlagsOnSessionListener = null === (Ox = this._instance.sessionManager) || void 0 === Ox ? void 0 : Ox.onSessionId(Kx)
            }
          }
          onRemoteConfig(xx) {
            const Hx = xx.ok ? xx.config : void 0;
            return Hx && "sessionRecording" in Hx ? !1 === Hx.sessionRecording ? (this._persistRemoteConfig(Hx), void this._discardRecording()) : (this._persistRemoteConfig(Hx), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [MH]: !0
            }), Ii.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Ox;
            (null === (Ox = this._lazyLoadedSessionRecording) || void 0 === Ox ? void 0 : Ox.log) ? this._lazyLoadedSessionRecording.log(xx, Hx): Ii.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var xx, Hx;
            const Ox = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.persistence) || void 0 === xx ? void 0 : xx.get_property(Vx);
            return (null == Ox || null === (Hx = Ox.scriptConfig) || void 0 === Hx ? void 0 : Hx.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const xx = this._instance.get_property(Vx);
            if (!xx) return !1;
            let Hx;
            try {
              Hx = "object" == typeof xx ? xx : JSON.parse(xx)
            } catch (xx) {
              return Ii.warn("persisted remote config for session recording is invalid and will be ignored", xx), !1
            }
            return !dO(Hx.cache_timestamp) && 36e5 >= Date.now() - Hx.cache_timestamp
          }
          _onScriptLoaded(xx) {
            var Hx, Ox, rx;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Hx = JO.__PosthogExtensions__) || void 0 === Hx ? void 0 : Hx.initSessionRecording)) return Ii.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [bH]: !0
              });
              var Kx;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Kx = JO.__PosthogExtensions__) || void 0 === Kx ? void 0 : Kx.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Ii.info("persisted remote config is stale, requesting fresh config before starting"), void new pS(this._instance).load()
              }
              this._recordingStatus = Xi, null === (Ox = (rx = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Ox || Ox.call(rx, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(xx)
            } else this._recordingStatus = ii
          }
          onRRwebEmit(xx) {
            var Hx, Ox;
            null === (Hx = this._lazyLoadedSessionRecording) || void 0 === Hx || null === (Ox = Hx.onRRwebEmit) || void 0 === Ox || Ox.call(Hx, xx)
          }
          overrideLinkedFlag() {
            var xx, Hx;
            this._lazyLoadedSessionRecording || null === (Hx = this._persistence) || void 0 === Hx || Hx.register({
              $replay_override_linked_flag: !0
            }), null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || xx.overrideLinkedFlag()
          }
          overrideSampling() {
            var xx, Hx;
            this._lazyLoadedSessionRecording || null === (Hx = this._persistence) || void 0 === Hx || Hx.register({
              $replay_override_sampling: !0
            }), null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || xx.overrideSampling()
          }
          overrideTrigger(xx) {
            var Hx, Ox;
            this._lazyLoadedSessionRecording || null === (Ox = this._persistence) || void 0 === Ox || Ox.register({
              ["url" === xx ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Hx = this._lazyLoadedSessionRecording) || void 0 === Hx || Hx.overrideTrigger(xx)
          }
          get sdkDebugProperties() {
            var xx;
            const Hx = {};
            for (const rx of ji) {
              var Ox;
              const xx = null === (Ox = this._instance.sessionPersistence) || void 0 === Ox ? void 0 : Ox.get_property(rx);
              WO(xx) || (Hx[rx] = xx)
            }
            return fK(fK({}, Hx), (null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx ? void 0 : xx.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(xx, Hx) {
            var Ox;
            return !!(null === (Ox = this._lazyLoadedSessionRecording) || void 0 === Ox ? void 0 : Ox.tryAddCustomEvent(xx, Hx))
          }
          flushBeforeIdentityReset() {
            var xx, Hx;
            null === (xx = this._lazyLoadedSessionRecording) || void 0 === xx || null === (Hx = xx.flushBeforeIdentityReset) || void 0 === Hx || Hx.call(xx)
          }
        }
      },
      sX = {
        autocapture: class extends vo {
          constructor(xx) {
            super(new xi(xx)), this.instance = xx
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
            this.isEnabled && (lc.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, lc.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            CH && CH.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(xx) {
            var Hx;
            if (!CH || (null === (Hx = CH.history[xx]) || void 0 === Hx ? void 0 : Hx.__posthog_wrapped__)) return;
            const Ox = this;
            Ki(CH.history, xx, (Hx => function(rx, Kx, hx) {
              var cx;
              Ox._isUrlChanging(hx) && Ox._flushPendingPageview(), Hx.call(this, rx, Kx, hx), Ox._capturePageview(xx, !Ox._isFlushingPageview && "popstate" !== (null == CH || null === (cx = CH.event) || void 0 === cx ? void 0 : cx.type))
            }))
          }
          _getCurrentLocation() {
            const xx = null == CH ? void 0 : CH.location;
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
            } : PO(xx) ? xx : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(xx) {
            const Hx = this._getCaptureOptions(),
              Ox = this._lastLocation;
            return !(!Ox || !(Hx.path && xx.pathname !== Ox.pathname || Hx.search && xx.search !== Ox.search || this._shouldCaptureHashChanges(Hx) && xx.hash !== Ox.hash))
          }
          _capturePageview(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Hx || this._flushPendingPageview();
              const Ox = this._getCurrentLocation();
              if (!Ox) return;
              if (this._hasLocationChanged(Ox)) {
                const Ox = () => this._instance.capture(wH, {
                  navigation_type: xx
                });
                Hx ? (this._pendingPageview = Ox, Promise.resolve().then((() => this._flushPendingPageview()))) : Ox()
              }
              this._lastLocation = Ox
            } catch (Hx) {
              lc.error(`Error capturing ${xx} pageview`, Hx)
            }
          }
          _isUrlChanging(xx) {
            var Hx, Ox;
            return !(dO(xx) || !CH) && (null === (Hx = pt(String(xx))) || void 0 === Hx ? void 0 : Hx.href) !== (null === (Ox = CH.location) || void 0 === Ox ? void 0 : Ox.href)
          }
          _flushPendingPageview() {
            const xx = this._pendingPageview;
            if (xx) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                xx()
              } catch (xx) {
                lc.error("Error capturing deferred pageview", xx)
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
            Zc(CH, "popstate", xx), this._popstateListener = () => {
              CH && CH.removeEventListener("popstate", xx)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const xx = () => {
              this._capturePageview("hashchange")
            };
            Zc(CH, "hashchange", xx), this._hashchangeListener = () => {
              CH && CH.removeEventListener("hashchange", xx)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(xx) {
            var Hx;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = xx, this._enabledServerSide = !!(null === (Hx = this.instance.persistence) || void 0 === Hx ? void 0 : Hx.props[nx]), this.rageclicks = new Zo(xx.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let xx = 5e3;
            return PO(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (xx = this._config.capture_heatmaps.flush_interval_milliseconds), xx
          }
          get isEnabled() {
            return dO(this._config.capture_heatmaps) ? dO(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Ni.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var xx;
              clearInterval(null !== (xx = this._flushInterval) && void 0 !== xx ? xx : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const Hx = xx.config;
            if (!("heatmaps" in Hx)) return;
            const Ox = !!Hx.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [nx]: Ox
            }), this._enabledServerSide = Ox, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const xx = this._buffer;
            return this._buffer = void 0, xx
          }
          _onDeadClick(xx) {
            Ai(xx.originalEvent) && this._onClick(xx.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == vH ? void 0 : vH.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            CH && vH && (this._flushHandler = this._flush.bind(this), Zc(CH, VH, this._flushHandler), this._onClickHandler = xx => this._onClick(xx || (null == CH ? void 0 : CH.event)), Zc(vH, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = xx => this._onMouseMove(xx || (null == CH ? void 0 : CH.event)), Zc(vH, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Pt(this.instance, ft, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Zc(vH, Px, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var xx;
            CH && vH && (this._flushHandler && CH.removeEventListener(VH, this._flushHandler), this._onClickHandler && vH.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && vH.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && vH.removeEventListener(Px, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (xx = this._deadClicksCapture) || void 0 === xx || xx.stop(), this._initialized = !1)
          }
          _getProperties(xx, Hx) {
            const Ox = this.instance.scrollManager.scrollY(),
              rx = this.instance.scrollManager.scrollX(),
              Kx = this.instance.scrollManager.scrollElement(),
              hx = function(xx, Hx, Ox) {
                let rx = xx;
                for (; rx && dJ(rx) && !GJ(rx, "body");) {
                  if (rx === Ox) return !1;
                  let Jx;
                  try {
                    var Kx, hx, cx;
                    Jx = null === (Kx = null !== (hx = null === (cx = rx.ownerDocument) || void 0 === cx ? void 0 : cx.defaultView) && void 0 !== hx ? hx : CH) || void 0 === Kx ? void 0 : Kx.getComputedStyle(rx).position
                  } catch (xx) {
                    return !1
                  }
                  if (iO(Hx, Jx)) return !0;
                  rx = UJ(rx)
                }
                return !1
              }(eJ(xx), ["fixed", "sticky"], Kx);
            return {
              x: xx.clientX + (hx ? 0 : rx),
              y: xx.clientY + (hx ? 0 : Ox),
              target_fixed: hx,
              type: Hx
            }
          }
          _onClick(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Ox;
            if (uJ(xx.target) || !Ai(xx)) return;
            const rx = this._getProperties(xx, Hx);
            (null === (Ox = this.rageclicks) || void 0 === Ox ? void 0 : Ox.isRageClick(xx.clientX, xx.clientY, (new Date).getTime())) && xt(eJ(xx), this.instance.config.rageclick) && this._capture(fK(fK({}, rx), {}, {
              type: "rageclick"
            })), this._capture(rx)
          }
          _onMouseMove(xx) {
            !uJ(xx.target) && Ai(xx) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(xx, "mousemove"))
            }), 500))
          }
          _capture(xx) {
            if (!CH) return;
            const Hx = this._config.disable_capture_url_hashes ? DK(CH.location.href) : CH.location.href,
              Ox = this._config.custom_personal_data_properties,
              rx = this._config.mask_personal_data_properties ? [...qt, ...Ox || []] : [],
              Kx = Rt(Hx, rx, Vt);
            this._buffer = this._buffer || {}, this._buffer[Kx] || (this._buffer[Kx] = []), this._buffer[Kx].push(xx)
          }
          _flush() {
            this._buffer && !zO(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Pt,
        webVitalsAutocapture: class {
          constructor(xx) {
            var Hx;
            this._instance = xx, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", fK({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((xx, Hx) => fK(fK({}, xx), {}, {
                [`$web_vitals_${Hx.name}_event`]: fK({}, Hx),
                [`$web_vitals_${Hx.name}_value`]: Hx.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = xx => {
              var Hx;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, dO(null == xx ? void 0 : xx.name) || dO(null == xx ? void 0 : xx.value)) return void Ji.error("Invalid metric received", xx);
              const Ox = "string" == typeof xx.navigationURL ? xx.navigationURL : void 0,
                rx = this._maskedURL(Ox);
              if (WO(rx)) return;
              const Kx = GO(xx.navigationId) || "string" == typeof xx.navigationId ? `navigation:${xx.navigationId}` : `url:${rx}`;
              if (this._maxAllowedValue && xx.value >= this._maxAllowedValue) return void Ji.error("Ignoring metric with value >= " + this._maxAllowedValue, xx);
              this._buffer.navigationKey !== Kx && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), WO(this._buffer.navigationKey) && (this._buffer.navigationKey = Kx, this._buffer.url = rx), this._buffer.firstMetricTimestamp = WO(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const hx = null === (Hx = this._instance.sessionManager) || void 0 === Hx ? void 0 : Hx.checkAndGetSessionAndWindowId(!0),
                cx = fK(fK(fK({}, xx), Ox ? {
                  navigationURL: rx
                } : {}), {}, {
                  $current_url: rx,
                  timestamp: Date.now()
                });
              if (delete cx.entries, PO(xx.attribution) && this.attributionMetrics.indexOf(xx.name) > -1) {
                const Hx = {};
                for (const Ox of oi) {
                  const rx = "url" === Ox && "string" == typeof xx.attribution[Ox] ? this._maskedURL(xx.attribution[Ox]) : xx.attribution[Ox];
                  WO(rx) || (Hx[Ox] = rx)
                }
                cx.attribution = Hx
              } else delete cx.attribution;
              WO(hx) || (cx.$session_id = hx.sessionId, cx.$window_id = hx.windowId), this._buffer.metrics.push(cx), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let xx, Hx, Ox, rx, Kx = !1;
              const hx = JO.__PosthogExtensions__,
                cx = null == hx ? void 0 : hx.postHogWebVitalsCallbacksByFlavor,
                Jx = (null == cx ? void 0 : cx[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && WO(cx) ? null == hx ? void 0 : hx.postHogWebVitalsCallbacks : void 0);
              if (!WO(Jx)) {
                const hx = Jx.withoutAttribution,
                  cx = this.attributionMetrics;
                Kx = !WO(hx), xx = cx.indexOf("LCP") > -1 ? Jx.onLCP : (null == hx ? void 0 : hx.onLCP) || Jx.onLCP, Hx = cx.indexOf("CLS") > -1 ? Jx.onCLS : (null == hx ? void 0 : hx.onCLS) || Jx.onCLS, Ox = cx.indexOf("FCP") > -1 ? Jx.onFCP : (null == hx ? void 0 : hx.onFCP) || Jx.onFCP, rx = cx.indexOf("INP") > -1 ? Jx.onINP : (null == hx ? void 0 : hx.onINP) || Jx.onINP
              }
              if (!(xx && Hx && Ox && rx)) return void Ji.error("web vitals callbacks not loaded - not starting");
              const tx = {
                  reportSoftNavs: this.useSoftNavs
                },
                Sx = Kx && this.attributionMetrics.indexOf("INP") > -1 ? fK(fK({}, tx), {}, {
                  includeProcessedEventEntries: !1
                }) : tx;
              this.allowedMetrics.indexOf("LCP") > -1 && xx(this._addToBuffer.bind(this), tx), this.allowedMetrics.indexOf("CLS") > -1 && Hx(this._addToBuffer.bind(this), tx), this.allowedMetrics.indexOf("FCP") > -1 && Ox(this._addToBuffer.bind(this), tx), this.allowedMetrics.indexOf("INP") > -1 && rx(this._addToBuffer.bind(this), Sx), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Hx = this._instance.persistence) || void 0 === Hx ? void 0 : Hx.props[Ex]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var xx, Hx;
            const Ox = PO(this._perfConfig) ? null === (xx = this._perfConfig) || void 0 === xx ? void 0 : xx.web_vitals_allowed_metrics : void 0;
            return dO(Ox) ? (null === (Hx = this._instance.persistence) || void 0 === Hx ? void 0 : Hx.props.$web_vitals_allowed_metrics) || Si : Ox
          }
          get flushToCaptureTimeoutMs() {
            return (PO(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const xx = PO(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return MO(xx) ? xx ? Si : [] : TO(xx) ? xx : Di
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const xx = PO(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != xx && xx
          }
          get _maxAllowedValue() {
            const xx = PO(this._perfConfig) && GO(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : ti;
            return xx > 0 && 6e4 >= xx ? ti : xx
          }
          get isEnabled() {
            const xx = null == xO ? void 0 : xO.protocol;
            if ("http:" !== xx && "https:" !== xx) return Ji.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Hx = PO(this._perfConfig) ? this._perfConfig.web_vitals : MO(this._perfConfig) ? this._perfConfig : void 0;
            return MO(Hx) ? Hx : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Ji.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const Hx = xx.config;
            if (!("capturePerformance" in Hx)) return;
            const Ox = PO(Hx.capturePerformance) && !!Hx.capturePerformance.web_vitals,
              rx = PO(Hx.capturePerformance) ? Hx.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [Ex]: Ox
            }), this._instance.persistence.register({
              [Lx]: rx
            })), this._enabledServerSide = Ox, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(xx) {
            var Hx;
            const Ox = JO.__PosthogExtensions__,
              rx = this._callbackFlavor,
              Kx = null == Ox ? void 0 : Ox.postHogWebVitalsCallbacksByFlavor;
            (null == Kx ? void 0 : Kx[rx]) || "web-vitals" === rx && WO(Kx) && (null == Ox ? void 0 : Ox.postHogWebVitalsCallbacks) ? xx() : null == Ox || null === (Hx = Ox.loadExternalDependency) || void 0 === Hx || Hx.call(Ox, this._instance, rx, (Hx => {
              Hx ? Ji.error("failed to load script", Hx) : xx()
            }))
          }
          _maskedURL(xx) {
            const Hx = xx || (null == CH ? void 0 : CH.location.href);
            if (!Hx) return void Ji.error("Could not determine current URL");
            const Ox = this._instance.config.disable_capture_url_hashes ? DK(Hx) : Hx,
              rx = this._instance.config.custom_personal_data_properties,
              Kx = this._instance.config.mask_personal_data_properties ? [...qt, ...rx || []] : [];
            return Rt(Ox, Kx, Vt)
          }
        }
      },
      nX = {
        exceptionObserver: class {
          constructor(xx) {
            var Hx;
            this._startCapturing = () => {
              var xx;
              if (!CH || !this.isEnabled || !(null === (xx = JO.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.errorWrappingFunctions)) return;
              const Hx = JO.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Ox = JO.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                rx = JO.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Hx(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Ox(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = rx(this.captureException.bind(this)))
              } catch (xx) {
                Hi.error("failed to start", xx), this._stopCapturing()
              }
            }, this._instance = xx, this._remoteEnabled = !!(null === (Hx = this._instance.persistence) || void 0 === Hx ? void 0 : Hx.props[lx]), this._rateLimiter = new gO(fK(fK({}, function() {
              let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Hx, Ox, rx, Kx;
              return {
                refillRate: null !== (Hx = null !== (Ox = xx.exceptionRateLimiterRefillRate) && void 0 !== Ox ? Ox : xx.__exceptionRateLimiterRefillRate) && void 0 !== Hx ? Hx : 1,
                bucketSize: null !== (rx = null !== (Kx = xx.exceptionRateLimiterBucketSize) && void 0 !== Kx ? Kx : xx.__exceptionRateLimiterBucketSize) && void 0 !== rx ? rx : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Hi
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const xx = this._instance.config.capture_exceptions;
            let Hx = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return PO(xx) ? Hx = fK(fK({}, Hx), xx) : (WO(xx) ? this._remoteEnabled : xx) && (Hx = fK(fK({}, Hx), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Hx
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Hi.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(xx) {
            var Hx, Ox, rx;
            (null === (Hx = JO.__PosthogExtensions__) || void 0 === Hx ? void 0 : Hx.errorWrappingFunctions) ? xx(): null === (Ox = JO.__PosthogExtensions__) || void 0 === Ox || null === (rx = Ox.loadExternalDependency) || void 0 === rx || rx.call(Ox, this._instance, "exception-autocapture", (Hx => {
              if (Hx) return Hi.error("failed to load script", Hx);
              xx()
            }))
          }
          _stopCapturing() {
            var xx, Hx, Ox;
            null === (xx = this._unwrapOnError) || void 0 === xx || xx.call(this), this._unwrapOnError = void 0, null === (Hx = this._unwrapUnhandledRejection) || void 0 === Hx || Hx.call(this), this._unwrapUnhandledRejection = void 0, null === (Ox = this._unwrapConsoleError) || void 0 === Ox || Ox.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(xx) {
            if (!xx.ok) return;
            const Hx = xx.config;
            "autocaptureExceptions" in Hx && (this._remoteEnabled = !!Hx.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [lx]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(xx) {
            try {
              var Hx, Ox, rx;
              const Kx = null !== (Hx = null == xx || null === (Ox = xx.$exception_list) || void 0 === Ox || null === (Ox = Ox[0]) || void 0 === Ox ? void 0 : Ox.type) && void 0 !== Hx ? Hx : "Exception";
              if (this._rateLimiter.consumeRateLimit(Kx)) return void Hi.info("Skipping exception capture because of client rate limiting.", {
                exception: Kx
              });
              null === (rx = this._instance.exceptions) || void 0 === rx || rx.sendExceptionEvent(xx)
            } catch (xx) {}
          }
        },
        exceptions: class {
          constructor(xx) {
            var Hx, Ox;
            this._suppressionRules = [], this._errorPropertiesBuilder = new FK([new ZK, new Kh, new CK, new gK, new Oh, new Hh, new yK, new rh], function(xx) {
              for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
              return function(Hx) {
                let rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Kx = [],
                  hx = Hx.split("\n"),
                  cx = Math.min(hx.length, rx + 1e3),
                  Jx = [];
                for (let Dx = rx; cx > Dx; Dx++) {
                  const Hx = hx[Dx];
                  if (Hx.length > 1024) continue;
                  const rx = EK.test(Hx) ? Hx.replace(EK, "$1") : Hx;
                  if (!rx.match(/\S*Error: /)) {
                    for (const Hx of Ox) {
                      const Ox = Hx(rx, xx);
                      if (Ox) {
                        Kx.push(Ox);
                        const xx = UK(Kx);
                        if (xx) {
                          for (let Hx = Jx.length - 1; Hx >= 0; Hx--) {
                            const Ox = Jx[Hx];
                            if (xx.start >= Ox.start + Ox.length) break;
                            Jx.pop()
                          }
                          Jx.push(xx)
                        }
                        break
                      }
                    }
                    if (wK(Kx, Jx) >= 50) break
                  }
                }
                const tx = [...Jx].sort(((xx, Hx) => Hx.start - xx.start)),
                  Sx = tx[tx.length - 1];
                if (Sx) {
                  const xx = LK(Kx, Sx);
                  Kx.splice(Sx.start - xx, xx);
                  for (const Hx of tx) Hx.start -= xx
                }
                for (const xx of tx) qK(Kx, xx);
                return Jx.some((xx => 0 === xx.start && Kx.length === xx.length)) && function(xx) {
                    const Hx = xx.map((xx => `${xx.function}|${xx.filename}|${xx.lineno}|${xx.colno}|${xx.module}`));
                    let Ox = 0;
                    for (let rx = 1; Hx.length > rx; rx++) BK(Hx, rx, Ox) && (Ox = rx);
                    xx.push(...xx.splice(0, Ox))
                  }(Kx),
                  function(xx) {
                    if (!xx.length) return [];
                    const Hx = Array.from(xx);
                    return Hx.reverse(), Hx.slice(0, 50).map((xx => {
                      return fK(fK({}, xx), {}, {
                        filename: xx.filename || (Ox = Hx, Ox[Ox.length - 1] || {}).filename,
                        function: xx.function || "?"
                      });
                      var Ox
                    }))
                  }(Kx)
              }
            }("web:javascript", nK, pK)), this._instance = xx, this._suppressionRules = null !== (Hx = null === (Ox = this._instance.persistence) || void 0 === Ox ? void 0 : Ox.get_property("$error_tracking_suppression_rules")) && void 0 !== Hx ? Hx : [], this._exceptionStepsConfig = Sh(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new Dh(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = Sh(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(xx) {
            var Hx, Ox, rx;
            if (!xx.ok) return;
            const Kx = xx.config;
            if (!("errorTracking" in Kx)) return;
            const hx = null !== (Hx = null === (Ox = Kx.errorTracking) || void 0 === Ox ? void 0 : Ox.suppressionRules) && void 0 !== Hx ? Hx : [],
              cx = null === (rx = Kx.errorTracking) || void 0 === rx ? void 0 : rx.captureExtensionExceptions;
            this._suppressionRules = hx, this._instance.persistence && this._instance.persistence.register({
              [ex]: this._suppressionRules,
              [px]: cx
            })
          }
          get _captureExtensionExceptions() {
            var xx;
            const Hx = !!this._instance.get_property(px),
              Ox = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (xx = null != Ox ? Ox : Hx) && void 0 !== xx && xx
          }
          buildProperties(xx, Hx) {
            return this._errorPropertiesBuilder.buildFromUnknown(xx, {
              syntheticException: null == Hx ? void 0 : Hx.syntheticException,
              mechanism: {
                handled: null == Hx ? void 0 : Hx.handled
              }
            })
          }
          addExceptionStep(xx, Hx) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!YO(xx) || 0 === xx.trim().length) return void ki.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Ox,
                droppedKeys: rx
              } = function(xx) {
                if (!xx) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Hx = [];
                return {
                  sanitizedProperties: Object.keys(xx).reduce(((Ox, rx) => Jh.has(rx) ? (Hx.push(rx), Ox) : (Ox[rx] = xx[rx], Ox)), {}),
                  droppedKeys: Hx
                }
              }(this._coerceExceptionStepProperties(Hx));
              rx.length > 0 && ki.warn("Ignoring reserved exception step fields", {
                droppedKeys: rx
              }), this._exceptionStepsBuffer.add(fK({
                [hh]: xx,
                [ch]: (new Date).toISOString()
              }, Ox))
            } catch (xx) {
              ki.error("Failed to add exception step. Ignoring breadcrumb.", xx)
            }
          }
          sendExceptionEvent(xx) {
            try {
              const Hx = xx.$exception_list;
              if (this._isExceptionList(Hx)) {
                if (this._matchesSuppressionRule(Hx)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void ki.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Hx)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void ki.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Hx)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void ki.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Hx)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void ki.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Ox = this._exceptionStepsConfig.enabled && dO(xx.$exception_steps) ? this._addBufferedExceptionSteps(xx) : xx,
                rx = function() {
                  if ("u" > typeof process) {
                    var xx;
                    const Hx = null === (xx = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === xx ? void 0 : xx.trim();
                    if (Hx) return Hx
                  }
                  const Hx = globalThis._posthogReleaseId;
                  return "string" == typeof Hx && Hx.length > 0 ? Hx : void 0
                }();
              rx && (Ox.$release_id = rx);
              try {
                const xx = this._instance.capture("$exception", Ox, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return xx && this._exceptionStepsBuffer.clear(), xx
              } catch (xx) {
                return Ci(xx) || ki.error("Failed to capture exception event. Dropping this exception.", xx), void this._exceptionStepsBuffer.clear()
              }
            } catch (xx) {
              return void(Ci(xx) || ki.error("Failed to process exception event. Ignoring this exception.", xx))
            }
          }
          _addBufferedExceptionSteps(xx) {
            try {
              const Hx = this._exceptionStepsBuffer.getAttachable();
              return 0 === Hx.length ? xx : fK(fK({}, xx), {}, {
                $exception_steps: Hx
              })
            } catch (Kx) {
              return ki.error("Failed to read buffered exception steps. Capturing exception without steps.", Kx), xx
            }
          }
          _addDroppedExceptionStep(xx) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [hh]: xx,
              [ch]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(xx) {
            return PO(xx) ? fK({}, xx) : {}
          }
          _getExceptionStepsConfig() {
            var xx, Hx;
            return null !== (xx = null === (Hx = this._instance.config.error_tracking) || void 0 === Hx ? void 0 : Hx.exception_steps) && void 0 !== xx ? xx : {}
          }
          _matchesSuppressionRule(xx) {
            if (0 === xx.length) return !1;
            try {
              const Hx = xx.reduce(((xx, Hx) => {
                let {
                  type: Ox,
                  value: rx
                } = Hx;
                return YO(Ox) && Ox.length > 0 && xx.$exception_types.push(Ox), YO(rx) && rx.length > 0 && xx.$exception_values.push(rx), xx
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((xx => {
                const Ox = xx.values.map((xx => {
                  const Ox = Oo[xx.operator],
                    rx = Hx[xx.key];
                  if (!Ox || !rx) return !1;
                  const Kx = TO(xx.value) ? xx.value : [xx.value];
                  return Kx.length > 0 && Ox(Kx, rx)
                }));
                return "OR" === xx.type ? Ox.some(Boolean) : Ox.every(Boolean)
              }))
            } catch (xx) {
              return ki.warn("Failed to evaluate suppression rules. Capturing the exception.", xx), !1
            }
          }
          _isExtensionException(xx) {
            const Hx = xx.flatMap((xx => {
                var Hx, Ox;
                return null !== (Hx = null === (Ox = xx.stacktrace) || void 0 === Ox ? void 0 : Ox.frames) && void 0 !== Hx ? Hx : []
              })),
              Ox = Hx.filter((xx => {
                let {
                  filename: Hx
                } = xx;
                return !!Hx && xX.some((xx => Hx.startsWith(xx)))
              }));
            return 0 !== Ox.length && (!Ox.every((xx => {
              let {
                filename: Hx
              } = xx;
              return !!Hx && Hx.startsWith(yi)
            })) || xx.some((xx => {
              let {
                type: Hx,
                value: Ox
              } = xx;
              return "NoResponse" === Hx || YO(Ox) && vi.some((xx => {
                let {
                  value: Hx,
                  exact: rx
                } = xx;
                return rx ? Ox === Hx : Ox.includes(Hx)
              }))
            })) && !Hx.some((xx => {
              let {
                in_app: Hx,
                filename: Ox
              } = xx;
              return Hx && !(null == Ox ? void 0 : Ox.startsWith(yi))
            })))
          }
          _isInjectedBrowserScriptException(xx) {
            return xx.some((xx => {
              let {
                value: Hx
              } = xx;
              return YO(Hx) && HX.some((xx => Hx.includes(xx)))
            }))
          }
          _isPostHogException(xx) {
            if (xx.length > 0) {
              var Hx, Ox, rx, Kx;
              const hx = null !== (Hx = null === (Ox = xx[0].stacktrace) || void 0 === Ox ? void 0 : Ox.frames) && void 0 !== Hx ? Hx : [],
                cx = hx[hx.length - 1];
              return null !== (rx = null == cx || null === (Kx = cx.filename) || void 0 === Kx ? void 0 : Kx.includes("posthog.com/static")) && void 0 !== rx && rx
            }
            return !1
          }
          _isExceptionList(xx) {
            return !dO(xx) && TO(xx)
          }
        }
      },
      lX = fK({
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
            const Hx = xx.config;
            if ("productTours" in Hx) {
              var Ox, rx;
              if (this._persistence && this._persistence.register({
                  [Ux]: !!Hx.productTours
                }), !Ti(this._instance)) return !this._productTourManager && dO(null === (Ox = this._persistence) || void 0 === Ox ? void 0 : Ox.props.ph_product_tours) || fi.info("product tours disabled; stopping and clearing cached tours"), null === (rx = this._productTourManager) || void 0 === rx || rx.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Ti(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(xx) {
            var Hx, Ox, rx;
            (null === (Hx = JO.__PosthogExtensions__) || void 0 === Hx ? void 0 : Hx.generateProductTours) ? xx(): null === (Ox = JO.__PosthogExtensions__) || void 0 === Ox || null === (rx = Ox.loadExternalDependency) || void 0 === rx || rx.call(Ox, this._instance, "product-tours", (Hx => {
              Hx ? fi.error("Could not load product tours script", Hx) : xx()
            }))
          }
          _startProductTours() {
            var xx;
            !this._productTourManager && (null === (xx = JO.__PosthogExtensions__) || void 0 === xx ? void 0 : xx.generateProductTours) && (this._productTourManager = JO.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (TO(this._cachedTours) && !Hx) return void xx(this._cachedTours, {
              isLoaded: !0
            });
            const Ox = this._persistence;
            if (Ox) {
              const rx = Ox.props[oH];
              if (TO(rx) && !Hx) return this._cachedTours = rx, void xx(rx, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Hx => {
                if (!Ti(this._instance)) return void xx([], {
                  isLoaded: !0
                });
                const rx = Hx.statusCode;
                if (200 !== rx || !Hx.json) {
                  const Ox = `Product Tours API could not be loaded, status: ${rx}`;
                  return 0 === rx ? Hx.error || fi.warn(Ox) : fi.error(Ox), void xx([], {
                    isLoaded: !1,
                    error: Ox
                  })
                }
                const Kx = TO(Hx.json.product_tours) ? Hx.json.product_tours : [];
                this._cachedTours = Kx, Ox && Ox.register({
                  [oH]: Kx
                }), xx(Kx, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(xx) {
            dO(this._productTourManager) ? xx([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(xx)
          }
          showProductTour(xx) {
            var Hx;
            null === (Hx = this._productTourManager) || void 0 === Hx || Hx.showTourById(xx)
          }
          previewTour(xx) {
            this._productTourManager ? this._productTourManager.previewTour(xx) : this._loadScript((() => {
              var Hx;
              this._startProductTours(), null === (Hx = this._productTourManager) || void 0 === Hx || Hx.previewTour(xx)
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
            var Hx;
            null === (Hx = this._productTourManager) || void 0 === Hx || Hx.resetTour(xx)
          }
          resetAllTours() {
            var xx;
            null === (xx = this._productTourManager) || void 0 === xx || xx.resetAllTours()
          }
          cancelPendingTour(xx) {
            var Hx;
            null === (Hx = this._productTourManager) || void 0 === Hx || Hx.cancelPendingTour(xx)
          }
        }
      }, QX),
      eX = {
        siteApps: class {
          constructor(xx) {
            this._instance = xx, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(xx, Hx) {
            if (!Hx) return;
            const Ox = this.globalsForEvent(Hx);
            this._bufferedInvocations.push(Ox), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var xx;
            return null === (xx = JO._POSTHOG_REMOTE_CONFIG) || void 0 === xx || null === (xx = xx[this._instance.config.token]) || void 0 === xx ? void 0 : xx.siteApps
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
            var Hx, Ox, rx, Kx, hx, cx, Jx;
            if (!xx) throw new Error("Event payload is required");
            const tx = {},
              Sx = this._instance.get_property("$groups") || [],
              Dx = this._instance.get_property("$stored_group_properties") || {};
            for (const [Xx, Ix] of Object.entries(Dx)) tx[Xx] = {
              id: Sx[Xx],
              type: Xx,
              properties: Ix
            };
            const {
              $set_once: ox,
              $set: ix
            } = xx;
            return {
              event: fK(fK({}, Fh(xx, ai)), {}, {
                properties: fK(fK(fK({}, xx.properties), ix ? {
                  $set: fK(fK({}, null !== (Hx = null === (Ox = xx.properties) || void 0 === Ox ? void 0 : Ox.$set) && void 0 !== Hx ? Hx : {}), ix)
                } : {}), ox ? {
                  $set_once: fK(fK({}, null !== (rx = null === (Kx = xx.properties) || void 0 === Kx ? void 0 : Kx.$set_once) && void 0 !== rx ? rx : {}), ox)
                } : {}),
                elements_chain: null !== (hx = null === (cx = xx.properties) || void 0 === cx ? void 0 : cx.$elements_chain) && void 0 !== hx ? hx : "",
                distinct_id: null === (Jx = xx.properties) || void 0 === Jx ? void 0 : Jx.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: tx
            }
          }
          _prepareElementForSiteApp(xx) {
            var Hx;
            const Ox = null === (Hx = xx.tagName) || void 0 === Hx ? void 0 : Hx.toLowerCase();
            return "style" === Ox && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(xx) || (Pi.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Ox && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(xx) || (Pi.error("prepare_external_dependency_script returned null"), null) : xx
          }
          _patchSiteAppElementInsertionMethods() {
            var xx, Hx, Ox, rx, Kx, hx, cx, Jx;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const tx = null == vH ? void 0 : vH.defaultView,
              Sx = null == tx || null === (xx = tx.Node) || void 0 === xx ? void 0 : xx.prototype;
            if (!tx || !Sx) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Dx = [],
              ox = this,
              ix = new WeakSet,
              Xx = (xx, Hx, Ox) => {
                if (!(null == xx ? void 0 : xx[Hx])) return;
                const rx = xx[Hx];
                xx[Hx] = Ox(rx), Dx.push((() => {
                  xx[Hx] = rx
                }))
              },
              Ix = xx => {
                if (ix.has(xx)) return xx;
                const Hx = ox._prepareElementForSiteApp(xx);
                return Hx && ix.add(Hx), Hx
              },
              jx = xx => xx.map((xx => "string" == typeof xx ? xx : Ix(xx))).filter((xx => !uO(xx)));
            return Xx(Sx, "appendChild", (xx => function(Hx) {
              const Ox = Ix(Hx);
              return Ox ? xx.call(this, Ox) : Hx
            })), Xx(Sx, "insertBefore", (xx => function(Hx, Ox) {
              const rx = Ix(Hx);
              return rx ? xx.call(this, rx, Ox) : Hx
            })), Xx(Sx, "replaceChild", (xx => function(Hx, Ox) {
              const rx = Ix(Hx);
              return rx ? xx.call(this, rx, Ox) : Ox
            })), [null === (Hx = tx.Element) || void 0 === Hx ? void 0 : Hx.prototype, null === (Ox = tx.Document) || void 0 === Ox ? void 0 : Ox.prototype, null === (rx = tx.DocumentFragment) || void 0 === rx ? void 0 : rx.prototype].forEach((xx => {
              Xx(xx, "append", (xx => function() {
                for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
                return xx.apply(this, jx(Ox))
              })), Xx(xx, "prepend", (xx => function() {
                for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
                return xx.apply(this, jx(Ox))
              }))
            })), [null === (Kx = tx.Element) || void 0 === Kx ? void 0 : Kx.prototype, null === (hx = tx.CharacterData) || void 0 === hx ? void 0 : hx.prototype, null === (cx = tx.DocumentType) || void 0 === cx ? void 0 : cx.prototype].forEach((xx => {
              Xx(xx, "before", (xx => function() {
                for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
                return xx.apply(this, jx(Ox))
              })), Xx(xx, "after", (xx => function() {
                for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
                return xx.apply(this, jx(Ox))
              })), Xx(xx, "replaceWith", (xx => function() {
                for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
                const Kx = jx(Ox);
                return Ox.length && !Kx.length ? void 0 : xx.apply(this, Kx)
              }))
            })), Xx(null === (Jx = tx.Element) || void 0 === Jx ? void 0 : Jx.prototype, "insertAdjacentElement", (xx => function(Hx, Ox) {
              const rx = Ix(Ox);
              return rx ? xx.call(this, Hx, rx) : null
            })), this._restoreSiteAppElementPatches = () => {
              Dx.forEach((xx => xx())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let xx = !1;
            return () => {
              var Hx;
              xx || (xx = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Hx = this._restoreSiteAppElementPatches) || void 0 === Hx || Hx.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(xx) {
            let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Ox = this._patchSiteAppElementInsertionMethods();
            try {
              const rx = xx(Ox);
              return Hx && Ox(), rx
            } catch (xx) {
              throw Ox(), xx
            }
          }
          setupSiteApp(xx) {
            const Hx = this.apps[xx.id],
              Ox = () => {
                var Ox;
                !Hx.errored && this._bufferedInvocations.length && (Pi.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${xx.id}`), this._bufferedInvocations.forEach((xx => this._runWithPreparedSiteAppElements((() => {
                  var Ox;
                  return null === (Ox = Hx.processEvent) || void 0 === Ox ? void 0 : Ox.call(Hx, xx)
                })))), Hx.processedBuffer = !0), Object.values(this.apps).every((xx => xx.processedBuffer || xx.errored)) && (null === (Ox = this._stopBuffering) || void 0 === Ox || Ox.call(this))
              };
            let rx = !1;
            const Kx = Kx => {
              Hx.errored = !Kx, Hx.loaded = !0, Pi.info(`Site app with id ${xx.id} ${Kx?"loaded":"errored"}`), rx && Ox()
            };
            try {
              const {
                processEvent: Ox
              } = this._runWithPreparedSiteAppElements((Hx => xx.init({
                posthog: this._instance,
                callback(xx) {
                  Hx(), Kx(xx)
                }
              })), !1);
              Ox && (Hx.processEvent = Ox), rx = !0
            } catch (Hx) {
              Pi.error(zi + xx.id, Hx), Kx(!1)
            }
            if (rx && Hx.loaded) try {
              Ox()
            } catch (Ox) {
              Pi.error(`Error while processing buffered events PostHog app with config id ${xx.id}`, Ox), Hx.errored = !0
            }
          }
          _setupSiteApps() {
            const xx = this.siteAppLoaders || [];
            for (const Hx of xx) this.apps[Hx.id] = {
              id: Hx.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Hx of xx) this.setupSiteApp(Hx)
          }
          _onCapturedEvent(xx) {
            if (0 === Object.keys(this.apps).length) return;
            const Hx = this.globalsForEvent(xx);
            for (const Ox of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var xx;
                return null === (xx = Ox.processEvent) || void 0 === xx ? void 0 : xx.call(Ox, Hx)
              }))
            } catch (Hx) {
              Pi.error(`Error while processing event ${xx.event} for site app ${Ox.id}`, Hx)
            }
          }
          onRemoteConfig(xx) {
            var Hx, Ox, rx;
            if (null === (Hx = this.siteAppLoaders) || void 0 === Hx ? void 0 : Hx.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (xx => this._onCapturedEvent(xx)))) : void Pi.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Ox = this._stopBuffering) || void 0 === Ox || Ox.call(this), !xx.ok) return;
            const Kx = xx.config;
            if (null === (rx = Kx.siteApps) || void 0 === rx ? void 0 : rx.length)
              if (this.isEnabled)
                for (const {
                    id: Jx,
                    url: tx
                  }
                  of Kx.siteApps) {
                  var hx, cx;
                  JO[`__$$ph_site_app_${Jx}`] = this._instance, null === (hx = JO.__PosthogExtensions__) || void 0 === hx || null === (cx = hx.loadSiteApp) || void 0 === cx || cx.call(hx, this._instance, tx, (xx => {
                    if (xx) return Pi.error(zi + Jx, xx)
                  }))
                } else Pi.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      pX = {
        tracingHeaders: class {
          constructor(xx) {
            this._instance = xx, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const xx = this._syncHostnamesForPatch();
              var Hx, Ox;
              xx ? (WO(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Hx = JO.__PosthogExtensions__) || void 0 === Hx || null === (Hx = Hx.tracingHeadersPatchFns) || void 0 === Hx ? void 0 : Hx._patchXHR(xx, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), WO(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Ox = JO.__PosthogExtensions__) || void 0 === Ox || null === (Ox = Ox.tracingHeadersPatchFns) || void 0 === Ox ? void 0 : Ox._patchFetch(xx, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(xx) {
            var Hx, Ox, rx;
            (null === (Hx = JO.__PosthogExtensions__) || void 0 === Hx ? void 0 : Hx.tracingHeadersPatchFns) ? xx(): null === (Ox = JO.__PosthogExtensions__) || void 0 === Ox || null === (rx = Ox.loadExternalDependency) || void 0 === rx || rx.call(Ox, this._instance, "tracing-headers", (Hx => {
              if (Hx) return ci.error("failed to load script", Hx);
              xx()
            }))
          }
          _getConfiguredHostnames() {
            var xx, Hx;
            return null !== (xx = null !== (Hx = this._instance.config.tracing_headers) && void 0 !== Hx ? Hx : this._instance.config.addTracingHeaders) && void 0 !== xx ? xx : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const xx = this._getConfiguredHostnames();
            return TO(xx) ? (TO(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...xx) : this._hostnamesForPatch = [...xx], xx.length > 0 ? this._hostnamesForPatch : void 0) : (TO(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = xx || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var xx, Hx;
            null === (xx = this._restoreXHRPatch) || void 0 === xx || xx.call(this), null === (Hx = this._restoreFetchPatch) || void 0 === Hx || Hx.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      EX = fK({
        surveys: class extends ui {
          constructor(xx) {
            var Hx;
            super(new mi(xx), (Hx = xx, {
              get projectToken() {
                return Hx.config.token
              },
              kv: new Qi(Hx)
            })), this._instance = xx
          }
          _sendSurveysRequest(xx, Hx) {
            const Ox = Hx.query ? WD(xx, Hx.query) : xx;
            return new Promise((xx => {
              var rx;
              this._instance._send_request({
                method: Hx.method,
                url: this._instance.requestRouter.endpointFor(null !== (rx = Hx.target) && void 0 !== rx ? rx : "api", Ox),
                data: Hx.body,
                headers: Hx.headers,
                timeout: Hx.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Hx.transport,
                compression: Hx.compression,
                timestampMode: Hx.sentAt,
                callback: xx
              })
            }))
          }
        }
      }, QX),
      RX = {
        toolbar: class {
          constructor(xx) {
            this.instance = xx
          }
          _setToolbarState(xx) {
            JO.ph_toolbar_state = xx
          }
          _getToolbarState() {
            var xx;
            return null !== (xx = JO.ph_toolbar_state) && void 0 !== xx ? xx : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var rx, Kx;
            if (gc(this.instance.config)) return !1;
            if (!CH || !vH) return !1;
            xx = null !== (rx = xx) && void 0 !== rx ? rx : CH.location, Ox = null !== (Kx = Ox) && void 0 !== Kx ? Kx : CH.history;
            try {
              if (!Hx) {
                try {
                  CH.localStorage.setItem("test", "test"), CH.localStorage.removeItem("test")
                } catch (xx) {
                  return !1
                }
                Hx = null == CH ? void 0 : CH.localStorage
              }
              const rx = si || Ut(xx.hash, "__posthog") || Ut(xx.hash, "state");
              let Kx;
              const hx = rx ? oK((() => JSON.parse(atob(decodeURIComponent(rx))))) || oK((() => JSON.parse(decodeURIComponent(rx)))) : null;
              return hx && "ph_authorize" === hx.action ? (Kx = hx, Kx.source = "url", Kx && Object.keys(Kx).length > 0 && (hx.desiredHash ? xx.hash = hx.desiredHash : Ox ? Ox.replaceState(Ox.state, "", xx.pathname + xx.search) : xx.hash = "")) : (Kx = JSON.parse(Hx.getItem(ni) || "{}"), Kx.source = "localstorage", delete Kx.userIntent), !(!Kx.token || this.instance.config.token !== Kx.token || (this.loadToolbar(Kx), 0))
            } catch (xx) {
              return !1
            }
          }
          _callLoadToolbar(xx) {
            const Hx = JO.ph_load_toolbar || JO.ph_load_editor;
            !dO(Hx) && aO(Hx) ? Hx(xx, this.instance) : li.warn("No toolbar load function found")
          }
          loadToolbar(xx) {
            const Hx = !!(null == vH ? void 0 : vH.getElementById("__POSTHOG_TOOLBAR__"));
            if (!CH || Hx) return !1;
            const Ox = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              rx = fK(fK({
                token: this.instance.config.token
              }, xx), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Ox ? {
                instrument: !1
              } : {});
            if (CH.localStorage.setItem(ni, JSON.stringify(fK(fK({}, rx), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(rx);
            else if (0 === this._getToolbarState()) {
              var Kx, hx;
              this._setToolbarState(1), null === (Kx = JO.__PosthogExtensions__) || void 0 === Kx || null === (hx = Kx.loadExternalDependency) || void 0 === hx || hx.call(Kx, this.instance, "toolbar", (xx => {
                if (xx) return li.error("[Toolbar] Failed to load", xx), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(rx)
              })), Zc(CH, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(rx)
              }))
            }
            return !0
          }
          _loadEditor(xx) {
            return this.loadToolbar(xx)
          }
          maybeLoadEditor() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(xx, Hx, Ox)
          }
        }
      },
      UX = fK({
        experiments: class xx {
          get _config() {
            return this._instance.config
          }
          constructor(Hx) {
            var Ox = this;
            this._instance = Hx, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Ox.getWebExperiments((Hx => {
                xx._logInfo("retrieved web experiments from the server"), Ox._flagToExperiments = new Map, Hx.forEach((Hx => {
                  if (Hx.feature_flag_key) {
                    var rx;
                    Ox._flagToExperiments && (xx._logInfo("setting flag key ", Hx.feature_flag_key, " to web experiment ", Hx), null === (rx = Ox._flagToExperiments) || void 0 === rx || rx.set(Hx.feature_flag_key, Hx));
                    const Kx = Ox._instance.getFeatureFlag(Hx.feature_flag_key);
                    YO(Kx) && Hx.variants[Kx] && Ox._applyTransforms(Hx.name, Kx, Hx.variants[Kx].transforms)
                  } else if (Hx.variants)
                    for (const Kx in Hx.variants) {
                      const rx = Hx.variants[Kx];
                      xx._matchesTestVariant(rx, Ox._instance) && Ox._applyTransforms(Hx.name, Kx, rx.transforms)
                    }
                }))
              }), Hx)
            }, this._instance.onFeatureFlags((xx => {
              this.onFeatureFlags(xx)
            }))
          }
          initialize() {}
          onFeatureFlags(Hx) {
            if (this._is_bot()) xx._logInfo(OX);
            else if (!this._config.disable_web_experiments) {
              if (dO(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              xx._logInfo("applying feature flags", Hx), Hx.forEach((xx => {
                var Hx;
                if (this._flagToExperiments && (null === (Hx = this._flagToExperiments) || void 0 === Hx ? void 0 : Hx.has(xx))) {
                  var Ox;
                  const Hx = this._instance.getFeatureFlag(xx),
                    rx = null === (Ox = this._flagToExperiments) || void 0 === Ox ? void 0 : Ox.get(xx);
                  Hx && (null == rx ? void 0 : rx.variants[Hx]) && this._applyTransforms(rx.name, Hx, rx.variants[Hx].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Hx = xx.getWindowLocation();
            if (null == Hx ? void 0 : Hx.search) {
              const Ox = Et(null == Hx ? void 0 : Hx.search, "__experiment_id"),
                rx = Et(null == Hx ? void 0 : Hx.search, "__experiment_variant");
              Ox && rx && (xx._logInfo(`previewing web experiments ${Ox} && ${rx}`), this.getWebExperiments((xx => {
                this._showPreviewWebExperiment(parseInt(Ox), rx, xx)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(xx, Hx, Ox) {
            if (this._config.disable_web_experiments && !Ox) return xx([]);
            const rx = this._instance.get_property("$web_experiments");
            if (rx && !Hx) return xx(rx);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Hx => xx(200 === Hx.statusCode && Hx.json && Hx.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Hx, Ox, rx) {
            const Kx = rx.filter((xx => xx.id === Hx));
            Kx && Kx.length > 0 && (xx._logInfo(`Previewing web experiment [${Kx[0].name}] with variant [${Ox}]`), this._applyTransforms(Kx[0].name, Ox, Kx[0].variants[Ox].transforms))
          }
          static _matchesTestVariant(Hx, Ox) {
            return !dO(Hx.conditions) && xx._matchUrlConditions(Hx, Ox) && xx._matchUTMConditions(Hx)
          }
          static _matchUrlConditions(Hx, Ox) {
            var rx;
            if (dO(Hx.conditions) || dO(null === (rx = Hx.conditions) || void 0 === rx ? void 0 : rx.url)) return !0;
            const Kx = xx.getWindowLocation();
            if (Kx) {
              var hx, cx, Jx;
              const xx = FJ(Ox, Kx.href);
              return !(null === (hx = Hx.conditions) || void 0 === hx ? void 0 : hx.url) || rX[null !== (cx = null === (Jx = Hx.conditions) || void 0 === Jx ? void 0 : Jx.urlMatchType) && void 0 !== cx ? cx : "icontains"](Hx.conditions.url, xx)
            }
            return !1
          }
          static getWindowLocation() {
            return null == CH ? void 0 : CH.location
          }
          static _matchUTMConditions(xx) {
            var Hx;
            if (dO(xx.conditions) || dO(null === (Hx = xx.conditions) || void 0 === Hx ? void 0 : Hx.utm)) return !0;
            const Ox = Bt();
            if (Ox.utm_source) {
              var rx, Kx, hx, cx, Jx, tx, Sx, Dx;
              const Hx = !(null === (rx = xx.conditions) || void 0 === rx || null === (rx = rx.utm) || void 0 === rx ? void 0 : rx.utm_campaign) || (null === (Kx = xx.conditions) || void 0 === Kx || null === (Kx = Kx.utm) || void 0 === Kx ? void 0 : Kx.utm_campaign) == Ox.utm_campaign,
                ox = !(null === (hx = xx.conditions) || void 0 === hx || null === (hx = hx.utm) || void 0 === hx ? void 0 : hx.utm_source) || (null === (cx = xx.conditions) || void 0 === cx || null === (cx = cx.utm) || void 0 === cx ? void 0 : cx.utm_source) == Ox.utm_source,
                ix = !(null === (Jx = xx.conditions) || void 0 === Jx || null === (Jx = Jx.utm) || void 0 === Jx ? void 0 : Jx.utm_medium) || (null === (tx = xx.conditions) || void 0 === tx || null === (tx = tx.utm) || void 0 === tx ? void 0 : tx.utm_medium) == Ox.utm_medium,
                Xx = !(null === (Sx = xx.conditions) || void 0 === Sx || null === (Sx = Sx.utm) || void 0 === Sx ? void 0 : Sx.utm_term) || (null === (Dx = xx.conditions) || void 0 === Dx || null === (Dx = Dx.utm) || void 0 === Dx ? void 0 : Dx.utm_term) == Ox.utm_term;
              return Hx && ix && Xx && ox
            }
            return !1
          }
          static _logInfo(xx) {
            for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
            lc.info(`[WebExperiments] ${xx}`, Ox)
          }
          _applyTransforms(Hx, Ox, rx) {
            this._is_bot() ? xx._logInfo(OX) : "control" !== Ox ? rx.forEach((rx => {
              if (rx.selector) {
                var Kx;
                xx._logInfo(`applying transform of variant ${Ox} for experiment ${Hx} `, rx);
                const hx = null === (Kx = document) || void 0 === Kx ? void 0 : Kx.querySelectorAll(rx.selector);
                null == hx || hx.forEach((xx => {
                  const Hx = xx;
                  rx.html && (Hx.innerHTML = rx.html), rx.css && Hx.setAttribute("style", rx.css)
                }))
              }
            })) : xx._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return yH && this._instance ? CD(yH, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, QX),
      qX = {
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
            const Hx = xx.config.conversations;
            dO(Hx) || (MO(Hx) ? this._isConversationsEnabled = Hx : (this._isConversationsEnabled = Hx.enabled, this._remoteConfig = Hx), this.loadIfEnabled())
          }
          reset() {
            var xx;
            null === (xx = this._conversationsManager) || void 0 === xx || xx.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (gc(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const xx = null == JO ? void 0 : JO.__PosthogExtensions__;
            if (xx && !WO(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Hx = xx.initConversations;
                  if (Hx) return this._completeInitialization(Hx), void(this._isInitializing = !1);
                  const Ox = xx.loadExternalDependency;
                  if (!Ox) return void this._handleLoadError(RH);
                  Ox(this._instance, "conversations", (Hx => {
                    Hx || !xx.initConversations ? this._handleLoadError("Could not load conversations script", Hx) : this._completeInitialization(xx.initConversations), this._isInitializing = !1
                  }))
                } catch (xx) {
                  this._handleLoadError("Error initializing conversations", xx), this._isInitializing = !1
                }
              } else KX.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(xx) {
            if (this._remoteConfig) try {
              this._conversationsManager = xx(this._remoteConfig, this._instance), this._loadFailed = !1, KX.info("Conversations loaded successfully")
            } catch (xx) {
              this._handleLoadError("Error completing conversations initialization", xx)
            } else KX.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(xx, Hx) {
            KX.error(xx, Hx), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : KX.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !uO(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : gc(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : WO(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? dO(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == JO ? void 0 : JO.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var xx, Hx;
            return null !== (xx = null === (Hx = this._conversationsManager) || void 0 === Hx ? void 0 : Hx.isVisible()) && void 0 !== xx && xx
          }
          sendMessage(xx, Hx, Ox) {
            var rx = this;
            return LO((function*() {
              return rx._conversationsManager ? rx._conversationsManager.sendMessage(xx, Hx, Ox) : (KX.warn(hX), null)
            }))()
          }
          getMessages(xx, Hx) {
            var Ox = this;
            return LO((function*() {
              return Ox._conversationsManager ? Ox._conversationsManager.getMessages(xx, Hx) : (KX.warn(hX), null)
            }))()
          }
          markAsRead(xx) {
            var Hx = this;
            return LO((function*() {
              return Hx._conversationsManager ? Hx._conversationsManager.markAsRead(xx) : (KX.warn(hX), null)
            }))()
          }
          getTickets(xx) {
            var Hx = this;
            return LO((function*() {
              return Hx._conversationsManager ? Hx._conversationsManager.getTickets(xx) : (KX.warn(hX), null)
            }))()
          }
          requestRestoreLink(xx) {
            var Hx = this;
            return LO((function*() {
              return Hx._conversationsManager ? Hx._conversationsManager.requestRestoreLink(xx) : (KX.warn(hX), null)
            }))()
          }
          restoreFromToken(xx) {
            var Hx = this;
            return LO((function*() {
              return Hx._conversationsManager ? Hx._conversationsManager.restoreFromToken(xx) : (KX.warn(hX), null)
            }))()
          }
          restoreFromUrlToken() {
            var xx = this;
            return LO((function*() {
              return xx._conversationsManager ? xx._conversationsManager.restoreFromUrlToken() : (KX.warn(hX), null)
            }))()
          }
          getCurrentTicketId() {
            var xx, Hx;
            return null !== (xx = null === (Hx = this._conversationsManager) || void 0 === Hx ? void 0 : Hx.getCurrentTicketId()) && void 0 !== xx ? xx : null
          }
          getWidgetSessionId() {
            var xx, Hx;
            return null !== (xx = null === (Hx = this._conversationsManager) || void 0 === Hx ? void 0 : Hx.getWidgetSessionId()) && void 0 !== xx ? xx : null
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
      LX = {
        logs: class extends XX {
          constructor(xx) {
            super({
              get() {
                var Hx;
                return null == xx || null === (Hx = xx.config) || void 0 === Hx ? void 0 : Hx.logs
              },
              captureHintKey: qx,
              get remoteConfigWillArrive() {
                var Hx, Ox;
                return !(null === (Hx = xx._shouldDisableFlags) || void 0 === Hx ? void 0 : Hx.call(xx)) || !!(null === (Ox = JO._POSTHOG_REMOTE_CONFIG) || void 0 === Ox || null === (Ox = Ox[xx.config.token]) || void 0 === Ox ? void 0 : Ox.config)
              }
            }, (() => function(xx) {
              var Hx;
              const Ox = {};
              if (Ox.distinctId = xx.get_distinct_id(), xx.sessionManager) {
                const {
                  sessionId: Hx,
                  windowId: rx,
                  sessionStartTimestamp: Kx,
                  lastActivityTimestamp: hx
                } = xx.sessionManager.checkAndGetSessionAndWindowId(!0);
                Ox.sessionId = Hx, Ox.windowId = rx, dO(Kx) || (Ox.sessionStartTimestamp = Kx), dO(hx) || (Ox.lastActivityTimestamp = hx)
              }
              if ((null == JO || null === (Hx = JO.location) || void 0 === Hx ? void 0 : Hx.href) && (Ox.currentUrl = xx.config.disable_capture_url_hashes ? DK(JO.location.href) : JO.location.href), xx.featureFlags) {
                const Hx = xx.featureFlags.getFlags();
                Hx && Hx.length > 0 && (Ox.activeFeatureFlags = Hx)
              }
              return Ox
            }(xx))), this._instance = xx, this.name = To, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const xx = ec("[logs]"),
              Hx = null == JO ? void 0 : JO.__PosthogExtensions__;
            if (!Hx) return void xx.error("PostHog Extensions not found.");
            const Ox = Hx.loadExternalDependency;
            if (Ox) return xx => {
              Ox(this._instance, "logs", (Ox => {
                const rx = Hx.logs;
                xx(Ox, (null == rx ? void 0 : rx.initializeLogs) ? {
                  initialize: xx => rx.initializeLogs(xx),
                  replay(xx, Hx) {
                    var Ox;
                    return null === (Ox = rx.replayConsoleBuffer) || void 0 === Ox ? void 0 : Ox.call(rx, xx, Hx)
                  }
                } : void 0)
              }))
            };
            xx.error(RH)
          }
        }
      },
      VX = {
        metrics: class {
          constructor(xx) {
            this._instance = xx, this._logger = ec("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var xx;
            if (this._disposed) return;
            const Hx = !!(null === (xx = this._instance.config.metrics) || void 0 === xx ? void 0 : xx.network);
            Hx && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (xx => {
              let Hx = !0;
              const Ox = () => Hx ? (xx => {
                  var Hx;
                  const Ox = null === (Hx = xx.config.metrics) || void 0 === Hx ? void 0 : Hx.network;
                  return !0 === Ox ? {} : Ox || void 0
                })(xx) : void 0,
                rx = PX(xx, Ox),
                Kx = zX(xx, Ox);
              return () => {
                Hx = !1, rx(), Kx()
              }
            })(this._instance) : !Hx && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var xx;
            const Hx = null === (xx = this._instance) || void 0 === xx || null === (xx = xx.config) || void 0 === xx ? void 0 : xx.metrics;
            var Ox;
            return this._core && this._resolvedFrom === Hx || (null === (Ox = this._core) || void 0 === Ox || Ox.reset(), this._resolvedFrom = Hx, this._core = new sc(this._createHost(), function(xx) {
              var Hx, Ox, rx, Kx, hx;
              const cx = null == xx ? void 0 : xx.resourceAttributes;
              return {
                serviceName: null !== (Hx = null == cx ? void 0 : cx["service.name"]) && void 0 !== Hx ? Hx : null == xx ? void 0 : xx.serviceName,
                serviceVersion: null !== (Ox = null == cx ? void 0 : cx["service.version"]) && void 0 !== Ox ? Ox : null == xx ? void 0 : xx.serviceVersion,
                environment: null !== (rx = null == cx ? void 0 : cx["deployment.environment"]) && void 0 !== rx ? rx : null == xx ? void 0 : xx.environment,
                resourceAttributes: cx,
                beforeSend: null == xx ? void 0 : xx.beforeSend,
                flushIntervalMs: null !== (Kx = null == xx ? void 0 : xx.flushIntervalMs) && void 0 !== Kx ? Kx : 1e4,
                maxSeriesPerFlush: null !== (hx = null == xx ? void 0 : xx.maxSeriesPerFlush) && void 0 !== hx ? hx : 1e3
              }
            }(Hx), this._logger)), this._core
          }
          count(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Ox = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(xx, Hx, Ox)
          }
          gauge(xx, Hx, Ox) {
            this._getCore().gauge(xx, Hx, Ox)
          }
          histogram(xx, Hx, Ox) {
            this._getCore().histogram(xx, Hx, Ox)
          }
          flush(xx) {
            if (!this._core) return Promise.resolve();
            if (xx) {
              const Hx = this._core.drainWindow();
              return Hx && this._sendMetricsBatch(Hx, xx), Promise.resolve()
            }
            return this._core.flush().catch((xx => this._logger.error("PostHog metrics flush failed:", xx)))
          }
          reset() {
            var xx;
            null === (xx = this._core) || void 0 === xx || xx.reset()
          }
          dispose() {
            var xx, Hx;
            this._disposed = !0, null === (xx = this._stopNetworkMetrics) || void 0 === xx || xx.call(this), this._stopNetworkMetrics = void 0, null === (Hx = this._core) || void 0 === Hx || Hx.reset()
          }
          _createHost() {
            const xx = this._instance,
              Hx = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !xx.is_capturing()
              },
              _sendMetricsBatch: xx => Hx._sendMetricsBatch(xx),
              getLibraryId: () => hx.LIB_NAME,
              getLibraryVersion: () => hx.LIB_VERSION
            }
          }
          _sendMetricsBatch(xx, Hx) {
            return new Promise((Ox => {
              let rx = !1;
              const Kx = xx => {
                  rx || (rx = !0, clearTimeout(hx), Ox(xx))
                },
                hx = setTimeout((() => Kx({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(fK(fK({
                method: "POST",
                url: this._metricsUrl(),
                data: xx,
                compression: "best-available",
                batchKey: "metrics"
              }, Hx && {
                transport: Hx
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(xx) {
                  const Hx = xx.statusCode;
                  if (Hx >= 200 && 300 > Hx) Kx({
                    kind: "ok"
                  });
                  else if (413 === Hx) Kx({
                    kind: "too-large"
                  });
                  else if (0 !== Hx && 408 !== Hx && 429 !== Hx && 500 > Hx) Kx({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Hx}`)
                  });
                  else {
                    var Ox;
                    Kx({
                      kind: "retry-later",
                      error: null !== (Ox = xx.error) && void 0 !== Ox ? Ox : new Error(`metrics request failed with status ${Hx}`)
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
      wX = {
        webMCP: class {
          constructor(xx) {
            this._instance = xx, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const xx = null == vH ? void 0 : vH.modelContext;
            if (!xx || !aO(xx.registerTool)) return;
            const Hx = WX.get(xx);
            if (Hx) return Hx.instances.add(this._instance), void(this._isPatched = !0);
            const Ox = {
                instances: new Set([this._instance])
              },
              rx = xx.registerTool,
              Kx = this;
            Ki(xx, "registerTool", (xx => {
              const Hx = xx;
              return function(xx) {
                let rx = xx;
                for (var hx = arguments.length, cx = new Array(hx > 1 ? hx - 1 : 0), Jx = 1; Jx < hx; Jx++) cx[Jx - 1] = arguments[Jx];
                try {
                  rx = Kx._wrapTool(xx, Ox)
                } catch (Ox) {
                  return Hx.call(this, xx, ...cx)
                }
                return Hx.call(this, rx, ...cx)
              }
            })), xx.registerTool !== rx && (WX.set(xx, Ox), this._isPatched = !0)
          }
          _wrapTool(xx, Hx) {
            if (!xx || !aO(xx.execute)) return xx;
            const Ox = xx.execute,
              rx = this,
              {
                tool: Kx,
                injected: hx
              } = function(xx, Hx) {
                const Ox = {
                    intent: !1,
                    model: !1
                  },
                  rx = xx.inputSchema;
                if (! function(xx) {
                    return !!WO(xx) || PO(xx) && Object.keys(xx).every((xx => YX.has(xx) || xx.startsWith("x-"))) && !0 !== xx.additionalProperties && !PO(xx.additionalProperties) && (!xx.type || "object" === xx.type) && (!xx.properties || PO(xx.properties)) && (!xx.required || TO(xx.required))
                  }(rx)) return {
                  tool: GX(xx),
                  injected: Ox
                };
                const Kx = (null == rx ? void 0 : rx.properties) || {},
                  hx = xx => dX(Kx, xx) || TO(null == rx ? void 0 : rx.required) && rx.required.includes(xx);
                if (Ox.intent = Hx.intent && !hx("context"), Ox.model = Hx.model && !hx("llm_model"), !Ox.intent && !Ox.model) return {
                  tool: GX(xx),
                  injected: Ox
                };
                const cx = fK({}, Kx),
                  Jx = TO(null == rx ? void 0 : rx.required) ? [...rx.required] : [];
                return Ox.intent && (cx.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Jx.includes("context") || Jx.push("context")), Ox.model && (cx.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Jx.includes("llm_model") || Jx.push("llm_model")), {
                  tool: GX(xx, fK(fK({}, rx), {}, {
                    type: (null == rx ? void 0 : rx.type) || "object",
                    properties: cx,
                    required: Jx
                  })),
                  injected: Ox
                }
              }(xx, function(xx) {
                const Hx = {
                  intent: !1,
                  model: !1
                };
                for (const Ox of xx.instances) {
                  const xx = uX(Ox.config.capture_webmcp);
                  Hx.intent || (Hx.intent = !0 === (null == xx ? void 0 : xx.intent)), Hx.model || (Hx.model = !0 === (null == xx ? void 0 : xx.model))
                }
                return Hx
              }(Hx));
            return Object.defineProperty(Kx, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var cx = arguments.length, Jx = new Array(cx), tx = 0; tx < cx; tx++) Jx[tx] = arguments[tx];
                const Sx = new Date,
                  Dx = function(xx, Hx) {
                    if (!PO(xx)) return {};
                    try {
                      const Ox = Hx.intent ? bX(xx.context, 2048, !0) : void 0,
                        rx = Hx.model ? bX(xx.llm_model, 256) : void 0;
                      return fK(fK({}, Ox && "{}" !== Ox ? {
                        intent: Ox
                      } : {}), rx && "unknown" !== rx.toLowerCase() ? {
                        model: rx
                      } : {})
                    } catch (xx) {
                      return {}
                    }
                  }(Jx[0], hx),
                  ox = function(xx, Hx) {
                    const Ox = xx[0];
                    if (!PO(Ox)) return xx;
                    try {
                      const rx = Hx.intent && dX(Ox, "context"),
                        Kx = Hx.model && dX(Ox, "llm_model");
                      if (!rx && !Kx) return xx;
                      const hx = fK({}, Ox);
                      return rx && delete hx.context, Kx && delete hx.llm_model, [hx, ...xx.slice(1)]
                    } catch (Hx) {
                      return xx
                    }
                  }(Jx, hx);
                let ix;
                try {
                  ix = Ox.apply(this === Kx ? xx : this, ox)
                } catch (xx) {
                  throw rx._captureToolCall(Hx, Kx, Sx, !0, Dx), xx
                }
                return (Xx = ix) && "function" == typeof Xx.then ? Promise.resolve(ix).then((xx => (rx._captureToolCall(Hx, Kx, Sx, MX(xx), Dx), xx)), (xx => {
                  throw rx._captureToolCall(Hx, Kx, Sx, !0, Dx), xx
                })) : (rx._captureToolCall(Hx, Kx, Sx, MX(ix), Dx), ix);
                var Xx
              }
            }), Kx
          }
          _captureToolCall(xx, Hx, Ox, rx, Kx) {
            const hx = Date.now() - Ox.getTime();
            for (const cx of xx.instances) {
              const Jx = uX(cx.config.capture_webmcp);
              if (Jx) try {
                cx.capture("$mcp_tool_call", fK(fK({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Hx.name,
                  $mcp_resource_name: Hx.name,
                  $mcp_tool_description: Hx.description,
                  $mcp_server_name: null == xO ? void 0 : xO.hostname,
                  $mcp_duration_ms: hx,
                  $mcp_is_error: rx
                }, Jx.intent && Kx.intent ? {
                  $mcp_intent: Kx.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Jx.model && Kx.model ? {
                  $mcp_llm_model: Kx.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Ox
                })
              } catch (xx) {
                continue
              }
            }
          }
        }
      };
    Bo.__defaultExtensionClasses = fK({}, fK(fK(fK(fK(fK(fK(fK(fK(fK(fK(fK(fK(fK(fK({}, QX), mX), sX), nX), lX), eX), EX), pX), RX), UX), qX), LX), VX), wX));
    const BX = function() {
      hx.SDK_DIST_CHANNEL = "npm";
      const xx = Wo[Ro] = new Bo;
      return function() {
        function xx() {
          xx.done || (xx.done = !0, eD = !1, Ec(Wo, (function(xx) {
            xx._dom_loaded()
          })))
        }(null == vH ? void 0 : vH.addEventListener) ? "complete" === vH.readyState ? xx() : Zc(vH, "DOMContentLoaded", xx, {
          capture: !1
        }): CH && lc.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), xx
    }()
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);