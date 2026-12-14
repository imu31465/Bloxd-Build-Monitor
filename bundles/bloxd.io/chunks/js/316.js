export const id = 316;
export const ids = [316];
export const modules = {
  42189: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => Fy,
      e: () => nC
    });
    const lY = "0.9.4",
      HY = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: lY
      };
    var vY = HY;
    const qY = "$early_access_features",
      BY = "$active_feature_flags",
      VY = "$feature_flag_details",
      yY = "$feature_flag_errors",
      pY = "$feature_flag_evaluated_at",
      ZY = "$feature_flag_request_id",
      fY = "$minimal_flag_called_events",
      CY = "$enabled_feature_flags",
      oY = "$stored_group_properties",
      FY = "$stored_person_properties",
      xY = "$flag_call_reported",
      KY = "$flag_call_reported_session_id",
      eY = "$feature_flag_payloads",
      DY = "$override_feature_flags",
      GY = "$override_feature_flag_payloads",
      AY = "visibilitychange",
      LY = "$people_distinct_id",
      mY = "distinct_id",
      PY = "$device_id",
      rY = "$device_model",
      jY = "__alias",
      cY = "__cmpns",
      hY = "$fbc",
      wY = "$fbc_persistence",
      dY = "$fbp",
      gY = "$fbp_persistence",
      zY = "__timers",
      iY = "$autocapture_disabled_server_side",
      uY = "$heatmaps_enabled_server_side",
      OY = "$exception_capture_enabled_server_side",
      WY = "$error_tracking_suppression_rules",
      tY = "$error_tracking_capture_extension_exceptions",
      EY = "$web_vitals_enabled_server_side",
      UY = "$dead_clicks_enabled_server_side",
      NY = "$product_tours_enabled_server_side",
      IY = "$logs_capture_enabled_server_side",
      sY = "$web_vitals_allowed_metrics",
      nY = "$session_recording_remote_config",
      MY = "$session_recording_enabled_server_side",
      aY = "$replay_sample_rate",
      XY = "$replay_override_sampling",
      TY = "$replay_override_linked_flag",
      RY = "$replay_override_url_trigger",
      SY = "$replay_override_event_trigger",
      JY = "$sesid",
      kY = "$session_is_sampled",
      YQ = "$session_past_minimum_duration",
      QQ = "$session_recording_url_trigger_activated_session",
      bQ = "$session_recording_event_trigger_activated_session",
      lQ = "$debug_first_full_snapshot_timestamp",
      HQ = "$sess_rec_flush_size",
      vQ = "$groups",
      qQ = "$surveys",
      BQ = "$surveys_loaded_at",
      VQ = "$surveys_activated",
      yQ = "$surveys_activated_session",
      pQ = "$surveys_activated_timestamps",
      ZQ = "ph_product_tours",
      fQ = "$product_tours_activated",
      CQ = "$product_tours_activated_session",
      oQ = "$conversations_widget_session_id",
      FQ = "$conversations_ticket_id",
      xQ = "$conversations_widget_state",
      KQ = "$conversations_user_traits",
      eQ = "$user_state",
      DQ = "$client_session_props",
      GQ = "$capture_rate_limit",
      AQ = "$initial_campaign_params",
      LQ = "$initial_referrer_info",
      mQ = "$initial_person_info",
      PQ = "$epp",
      rQ = "$posthog_cookieless",
      jQ = "$cookieless_mode",
      cQ = "$sdk_debug_extensions_init_method",
      hQ = "$sdk_debug_extensions_init_time_ms",
      wQ = "$sdk_debug_recording_script_not_loaded",
      dQ = "$sdk_debug_replay_stale_config",
      gQ = "$sdk_debug_replay_event_trigger_status",
      zQ = "$sdk_debug_replay_linked_flag_trigger_status",
      iQ = "$sdk_debug_replay_matched_recording_trigger_groups",
      uQ = "$sdk_debug_replay_pending_trigger_conditions",
      OQ = "$sdk_debug_replay_remote_trigger_matching_config",
      WQ = "$sdk_debug_replay_trigger_groups_count",
      tQ = "$sdk_debug_replay_url_trigger_status",
      EQ = "$session_recording_start_reason",
      UQ = "PostHog loadExternalDependency extension not found.",
      NQ = "anonymous",
      IQ = "identified",
      sQ = "identified_only",
      nQ = "beforeunload",
      MQ = "$pageview",
      aQ = "$pageleave",
      XQ = "$identify",
      TQ = "$groupidentify",
      RQ = "u" > typeof window ? window : void 0,
      SQ = "u" > typeof globalThis ? globalThis : RQ,
      JQ = null == SQ ? void 0 : SQ.navigator,
      kQ = null == SQ ? void 0 : SQ.document,
      Yb = null == SQ ? void 0 : SQ.location,
      Qb = null == SQ ? void 0 : SQ.fetch,
      bb = (null == SQ ? void 0 : SQ.XMLHttpRequest) && "withCredentials" in new SQ.XMLHttpRequest ? SQ.XMLHttpRequest : void 0,
      lb = null == SQ ? void 0 : SQ.AbortController,
      Hb = null == SQ ? void 0 : SQ.CompressionStream,
      vb = null == JQ ? void 0 : JQ.userAgent,
      qb = "undefined" != typeof globalThis ? globalThis : RQ;
    qb && "undefined" == typeof self && (qb.self = qb), qb && "undefined" == typeof File && (qb.File = function() {});
    const Bb = null != RQ ? RQ : {};
    var Vb = function(YY) {
        return YY.AnonymousId = "anonymous_id", YY.DistinctId = "distinct_id", YY.Props = "props", YY.EnablePersonProcessing = "enable_person_processing", YY.PersonMode = "person_mode", YY.FeatureFlagDetails = "feature_flag_details", YY.FeatureFlags = "feature_flags", YY.FeatureFlagPayloads = "feature_flag_payloads", YY.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", YY.BootstrapFeatureFlags = "bootstrap_feature_flags", YY.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", YY.OverrideFeatureFlags = "override_feature_flags", YY.Queue = "queue", YY.AiQueue = "ai_queue", YY.AiCaptureQueue = "ai_capture_queue", YY.LogsQueue = "logs_queue", YY.OptedOut = "opted_out", YY.SessionId = "session_id", YY.SessionStartTimestamp = "session_start_timestamp", YY.SessionLastTimestamp = "session_timestamp", YY.PersonProperties = "person_properties", YY.GroupProperties = "group_properties", YY.InstalledAppBuild = "installed_app_build", YY.InstalledAppVersion = "installed_app_version", YY.SessionReplay = "session_replay", YY.PushRegistered = "push_registered", YY.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", YY.SurveyLastSeenDate = "survey_last_seen_date", YY.SurveysInProgress = "surveys_in_progress", YY.SurveysSeen = "surveys_seen", YY.Surveys = "surveys", YY.RemoteConfig = "remote_config", YY.FlagsEndpointWasHit = "flags_endpoint_was_hit", YY.DeviceId = "device_id", YY
      }({}),
      yb = function(YY) {
        return YY.GZipJS = "gzip-js", YY.Base64 = "base64", YY
      }({});
    const pb = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Zb = ["token"];

    function fb(YY, QY) {
      return -1 !== YY.indexOf(QY)
    }
    const Cb = function(YY) {
        return YY.trim()
      },
      ob = function(YY) {
        return YY.replace(/^\$/, "")
      };

    function Fb(YY) {
      var QY;
      const bY = [];
      return null !== (QY = JSON.stringify(YY, (function(YY, QY) {
        if ("bigint" == typeof QY) return QY.toString();
        if ("function" != typeof QY && "symbol" != typeof QY) {
          if (QY instanceof Error) return {
            name: QY.name,
            message: QY.message,
            stack: QY.stack
          };
          if (QY && "object" == typeof QY) {
            for (; bY.length > 0 && bY[bY.length - 1] !== this;) bY.pop();
            if (bY.includes(QY)) return "[Circular]";
            bY.push(QY)
          }
          return QY
        }
      }))) && void 0 !== QY ? QY : "null"
    }
    const xb = Object.prototype,
      Kb = xb.hasOwnProperty,
      eb = xb.toString,
      Db = Array.isArray || function(YY) {
        return "[object Array]" === eb.call(YY)
      },
      Gb = YY => "function" == typeof YY,
      Ab = YY => YY === Object(YY) && !Db(YY),
      Lb = YY => {
        if (Ab(YY)) {
          for (const QY in YY)
            if (Kb.call(YY, QY)) return !1;
          return !0
        }
        return !1
      },
      mb = YY => void 0 === YY,
      Pb = YY => "[object String]" == eb.call(YY),
      rb = YY => Pb(YY) && 0 === YY.trim().length,
      jb = YY => null === YY,
      cb = YY => mb(YY) || jb(YY),
      hb = YY => "[object Number]" == eb.call(YY) && YY == YY,
      wb = YY => hb(YY) && YY > 0,
      db = YY => "[object Boolean]" === eb.call(YY),
      gb = YY => fb(pb, YY),
      zb = YY => fb(Zb, YY);

    function ib(YY) {
      return null === YY || "object" != typeof YY
    }

    function ub(YY, QY) {
      return {}.toString.call(YY) === `[object ${QY}]`
    }

    function Ob(YY) {
      switch ({}.toString.call(YY)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return tb(YY, Error)
      }
    }

    function Wb(YY) {
      return "u" > typeof Event && tb(YY, Event)
    }

    function tb(YY, QY) {
      try {
        return YY instanceof QY
      } catch (YY) {
        return !1
      }
    }
    const Eb = [!0, "true", 1, "1", "yes"],
      Ub = YY => fb(Eb, YY),
      Nb = [!1, "false", 0, "0", "no"];

    function Ib(YY, QY, bY, lY, HY, vY, qY) {
      try {
        var BY = YY[vY](qY),
          VY = BY.value
      } catch (YY) {
        return void bY(YY)
      }
      BY.done ? QY(VY) : Promise.resolve(VY).then(lY, HY)
    }

    function sb(YY) {
      return function() {
        var QY = this,
          bY = arguments;
        return new Promise((function(lY, HY) {
          var vY = YY.apply(QY, bY);

          function qY(YY) {
            Ib(vY, lY, HY, qY, BY, "next", YY)
          }

          function BY(YY) {
            Ib(vY, lY, HY, qY, BY, "throw", YY)
          }
          qY(void 0)
        }))
      }
    }
    const nb = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Mb = new Map,
      ab = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!YY) return !1;
        const bY = function(YY, QY) {
            let bY = "";
            for (let lY = 0; QY.length > lY; lY++) {
              const YY = QY[lY];
              bY += YY.length + ":" + YY
            }
            return YY.length + ":" + YY + "|" + QY.length + ":" + bY
          }(YY, QY),
          lY = Mb.get(bY);
        if (void 0 !== lY) return lY;
        const HY = YY.toLowerCase(),
          vY = nb.concat(QY).some((YY => -1 !== HY.indexOf(YY.toLowerCase())));
        return 256 > Mb.size || Mb.clear(), Mb.set(bY, vY), vY
      };

    function Xb(YY, QY, bY, lY, HY) {
      return QY > bY && (lY.warn("min cannot be greater than max."), QY = bY), hb(YY) ? YY > bY ? (lY.warn(" cannot be  greater than max: " + bY + ". Using max value instead."), bY) : QY > YY ? (lY.warn(" cannot be less than min: " + QY + ". Using min value instead."), QY) : YY : (lY.warn(" must be a number. using max or fallback. max: " + bY + ", fallback: " + HY), Xb(null != HY ? HY : bY, QY, bY, lY))
    }
    var Tb = class {
      constructor(YY) {
        this._buckets = {}, this._onBucketRateLimited = YY._onBucketRateLimited, this._bucketSize = Xb(YY.bucketSize, 0, 100, YY._logger), this._refillRate = Xb(YY.refillRate, 0, this._bucketSize, YY._logger), this._refillInterval = Xb(YY.refillInterval, 0, 864e5, YY._logger)
      }
      _applyRefill(YY, QY) {
        const bY = Math.floor((QY - YY.lastAccess) / this._refillInterval);
        bY > 0 && (YY.tokens = Math.min(YY.tokens + bY * this._refillRate, this._bucketSize), YY.lastAccess = YY.lastAccess + bY * this._refillInterval)
      }
      consumeRateLimit(YY) {
        var QY;
        const bY = Date.now(),
          lY = String(YY);
        let HY = this._buckets[lY];
        return HY ? this._applyRefill(HY, bY) : (HY = {
          tokens: this._bucketSize,
          lastAccess: bY
        }, this._buckets[lY] = HY), 0 === HY.tokens || (HY.tokens--, 0 === HY.tokens && (null === (QY = this._onBucketRateLimited) || void 0 === QY || QY.call(this, YY)), 0 === HY.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Rb = "Mobile",
      Sb = "Android",
      Jb = "Tablet",
      kb = "Android Tablet",
      Yl = "iPad",
      Ql = "Apple Watch",
      bl = "Safari",
      ll = "BlackBerry",
      Hl = "Samsung Internet",
      vl = "Chrome",
      ql = "Chrome iOS",
      Bl = "Internet Explorer",
      Vl = "Internet Explorer Mobile",
      yl = "Opera",
      pl = "Microsoft Edge",
      Zl = "Firefox",
      fl = "Firefox iOS",
      Cl = "Nintendo",
      ol = "PlayStation",
      Fl = "Xbox",
      xl = "Android Mobile",
      Kl = "Mobile Safari",
      el = "Windows",
      Dl = "Windows Phone",
      Gl = "Nokia",
      Al = "Ouya",
      Ll = "Generic " + Rb.toLowerCase(),
      ml = "Generic " + Jb.toLowerCase(),
      Pl = "Konqueror",
      rl = "Oculus Browser",
      jl = "Vivaldi",
      cl = "Yandex",
      hl = "Whale",
      wl = "DuckDuckGo",
      dl = "Pale Moon",
      gl = "Waterfox",
      zl = "Brave",
      il = "Claude",
      ul = "Codex",
      Ol = "ChatGPT",
      Wl = "Google Search App",
      tl = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      El = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      Ul = new RegExp(Fl, "i"),
      Nl = new RegExp("PlayStation \\w+", "i"),
      Il = new RegExp("Nintendo \\w+", "i"),
      sl = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      nl = {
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
      Ml = function(YY, QY, bY, lY) {
        QY = QY || "";
        const HY = function(YY) {
          return (null == YY ? void 0 : YY.brave) ? zl : null
        }(bY);
        return HY || ((null == lY ? void 0 : lY.detectGoogleSearchApp) && fb(YY, "GSA/") ? Wl : fb(YY, " OPR/") && fb(YY, "Mini") ? "Opera Mini" : fb(YY, " OPR/") ? yl : sl.test(YY) ? ll : fb(YY, "IEMobile") || fb(YY, "WPDesktop") ? Vl : fb(YY, "OculusBrowser") ? rl : fb(YY, "SamsungBrowser") ? Hl : fb(YY, "Edge") || fb(YY, "Edg/") ? pl : fb(YY, "Vivaldi/") ? jl : fb(YY, "YaBrowser/") ? cl : fb(YY, "Whale/") ? hl : fb(YY, "DuckDuckGo/") || fb(YY, "Ddg/") ? wl : fb(YY, "Claude/") ? il : fb(YY, "Codex/") ? ul : fb(YY, "ChatGPT/") ? Ol : fb(YY, "FBIOS") ? "Facebook Mobile" : fb(YY, "UCWEB") || fb(YY, "UCBrowser") ? "UC Browser" : fb(YY, "CriOS") ? ql : fb(YY, "CrMo") || fb(YY, vl) ? vl : fb(YY, Sb) && fb(YY, bl) ? xl : fb(YY, "FxiOS") ? fl : fb(YY.toLowerCase(), Pl.toLowerCase()) ? Pl : fb(YY, "Brave/") ? zl : ((YY, QY) => QY && fb(QY, "Apple") || function(YY) {
          return fb(YY, bl) && !fb(YY, vl) && !fb(YY, Sb)
        }(YY))(YY, QY) ? fb(YY, Rb) ? Kl : bl : fb(YY, "PaleMoon/") ? dl : fb(YY, "Waterfox/") ? gl : fb(YY, Zl) ? Zl : fb(YY, "MSIE") || fb(YY, "Trident/") ? Bl : fb(YY, "Gecko") ? Zl : "")
      },
      al = {
        [Vl]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [pl]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [vl]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [ql]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [bl]: [tl],
        [Kl]: [tl],
        [yl]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Zl]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [fl]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Pl]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [ll]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), tl],
        [xl]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Hl]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [rl]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [jl]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [cl]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [hl]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [zl]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [il]: [El],
        [ul]: [El],
        [Ol]: [El],
        [wl]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [dl]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [gl]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Wl]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [Bl]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Xl = function(YY, QY, bY, lY) {
        const HY = Ml(YY, QY, bY, lY),
          vY = al[HY];
        if (mb(vY)) return null;
        for (let qY = 0; vY.length > qY; qY++) {
          const QY = YY.match(vY[qY]);
          if (QY) return parseFloat(QY[QY.length - 2])
        }
        return null
      },
      Tl = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), YY => [Fl, YY && YY[1] || ""]],
        [new RegExp(Cl, "i"), [Cl, ""]],
        [new RegExp(ol, "i"), [ol, ""]],
        [sl, [ll, ""]],
        [new RegExp(el, "i"), (YY, QY) => {
          if (/Phone/.test(QY) || /WPDesktop/.test(QY)) return [Dl, ""];
          if (new RegExp(Rb).test(QY) && !/IEMobile\b/.test(QY)) return ["Windows Mobile", ""];
          const bY = /Windows NT ([0-9.]+)/i.exec(QY);
          if (bY && bY[1]) {
            let YY = nl[bY[1]] || "";
            return /arm/i.test(QY) && (YY = "RT"), [el, YY]
          }
          return [el, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, YY => YY && YY[3] ? ["iOS", [YY[3], YY[4], YY[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, YY => {
          let QY = "";
          return YY && YY.length >= 3 && (QY = mb(YY[2]) ? YY[3] : YY[2]), ["watchOS", QY]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), YY => YY && YY[2] ? [Sb, [YY[2], YY[3], YY[4] || "0"].join(".")] : [Sb, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, YY => {
          const QY = ["Mac OS X", ""];
          return YY && YY[1] && (QY[1] = [YY[1], YY[2], YY[3] || "0"].join(".")), QY
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Rl = function(YY) {
        for (let QY = 0; Tl.length > QY; QY++) {
          const [bY, lY] = Tl[QY], HY = bY.exec(YY), vY = HY && (Gb(lY) ? lY(HY, YY) : lY);
          if (vY) return vY
        }
        return ["", ""]
      },
      Sl = function(YY) {
        return Il.test(YY) ? Cl : Nl.test(YY) ? ol : Ul.test(YY) ? Fl : new RegExp(Al, "i").test(YY) ? Al : new RegExp("(Windows Phone|WPDesktop)", "i").test(YY) ? Dl : /iPad/.test(YY) ? Yl : /iPod/.test(YY) ? "iPod Touch" : /iPhone/.test(YY) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(YY) ? Ql : sl.test(YY) ? ll : /(kobo)\s(ereader|touch)/i.test(YY) ? "Kobo" : new RegExp(Gl, "i").test(YY) ? Gl : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(YY) || /(kf[a-z]+)( bui|\)).+silk\//i.test(YY) ? "Kindle Fire" : /(Android|ZTE)/i.test(YY) ? new RegExp(Rb).test(YY) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(YY) || /pixel[\daxl ]{1,6}/i.test(YY) && !/pixel c/i.test(YY) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(YY) || /lmy47v/i.test(YY) && !/QTAQZ3/i.test(YY) ? Sb : kb : new RegExp("(pda|Mobile)", "i").test(YY) ? Ll : new RegExp(Jb, "i").test(YY) && !new RegExp("Tablet pc", "i").test(YY) ? ml : ""
      },
      Jl = function(YY, QY) {
        var bY;
        const lY = Sl(YY);
        return lY === Yl || lY === kb || "Kobo" === lY || "Kindle Fire" === lY || lY === ml ? Jb : lY === Cl || lY === Fl || lY === ol || lY === Al ? "Console" : lY === Ql ? "Wearable" : lY ? Rb : "Android" === (null == QY ? void 0 : QY.userAgentDataPlatform) && (null !== (bY = null == QY ? void 0 : QY.maxTouchPoints) && void 0 !== bY ? bY : 0) > 0 ? 600 > Math.min(null !== (HY = null == QY ? void 0 : QY.screenWidth) && void 0 !== HY ? HY : 0, null !== (vY = null == QY ? void 0 : QY.screenHeight) && void 0 !== vY ? vY : 0) / (null !== (qY = null == QY ? void 0 : QY.devicePixelRatio) && void 0 !== qY ? qY : 1) ? Rb : Jb : "Desktop";
        var HY, vY, qY
      },
      kl = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      YH = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", kl],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", kl],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", kl],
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
      QH = "[Truncated]",
      bH = "[Unserializable]";

    function lH(YY) {
      let QY = "";
      for (let bY = 0; YY.length > bY; bY++) {
        const lY = YY.charCodeAt(bY);
        if (55296 > lY || lY > 56319) QY += 56320 > lY || lY > 57343 ? YY[bY] : "\ufffd";
        else {
          const lY = YY.charCodeAt(bY + 1);
          56320 > lY || lY > 57343 ? QY += "\ufffd" : (QY += YY[bY] + YY[bY + 1], bY++)
        }
      }
      return QY
    }

    function HH(YY, QY) {
      if (!QY) return YY;
      let bY = [];
      try {
        bY = Object.keys(QY)
      } catch (YY) {
        bY = []
      }
      for (const lY of bY) {
        let bY;
        try {
          bY = QY[lY]
        } catch (YY) {
          bY = bH
        }
        Object.defineProperty(YY, lY, {
          value: bY,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return YY
    }
    Date, Date;
    const vH = 3e5;
    var qH = class {
      record(YY) {
        if ("too-large" === YY.kind) return;
        if ("retry-later" !== YY.kind) return void this.reset();
        if (!YY.retryAfterMs) return;
        const QY = this.isOpen(),
          bY = Date.now(),
          lY = Math.min(YY.retryAfterMs, vH);
        if (!QY) return this._installedAt = bY, void(this._until = bY + lY);
        this._until = Math.max(this._until, Math.min(bY + lY, this._installedAt + vH))
      }
      remainingMs() {
        const YY = Date.now();
        if (this._installedAt - 5e3 > YY) return this.reset(), 0;
        const QY = Math.min(vH, Math.max(0, this._until - YY));
        return 0 === QY && this.reset(), QY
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
    const BH = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function VH(YY, QY) {
      return "string" == typeof(bY = YY) && BH.test(bY) ? YY : QY();
      var bY
    }

    function yH(YY, QY) {
      const bY = new Error(QY);
      try {
        Object.defineProperty(bY, "name", {
          value: YY,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (YY) {}
      return bY
    }

    function pH(YY) {
      return YY ? YY.split("#")[0] : YY
    }

    function ZH(YY) {
      try {
        return YY()
      } catch (YY) {
        return
      }
    }

    function fH(YY, QY) {
      const bY = setTimeout(YY, QY);
      return null != bY && bY.unref && (null == bY || bY.unref()), bY
    }

    function CH(YY, QY, bY) {
      return oH.apply(this, arguments)
    }

    function oH() {
      return (oH = sb((function*(YY, QY, bY) {
        let lY;
        try {
          return yield Promise.race([YY, new Promise(((YY, HY) => {
            lY = fH((() => {
              try {
                null == bY || bY(), YY()
              } catch (YY) {
                HY(YY)
              }
            }), QY)
          }))])
        } finally {
          clearTimeout(lY)
        }
      }))).apply(this, arguments)
    }

    function FH(YY) {
      return FH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(YY) {
        return typeof YY
      } : function(YY) {
        return YY && "function" == typeof Symbol && YY.constructor === Symbol && YY !== Symbol.prototype ? "symbol" : typeof YY
      }, FH(YY)
    }

    function xH(YY, QY, bY) {
      return (QY = function(YY) {
        var QY = function(YY) {
          if ("object" != FH(YY) || !YY) return YY;
          var QY = YY[Symbol.toPrimitive];
          if (void 0 !== QY) {
            var bY = QY.call(YY, "string");
            if ("object" != FH(bY)) return bY;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(YY)
        }(YY);
        return "symbol" == FH(QY) ? QY : QY + ""
      }(QY)) in YY ? Object.defineProperty(YY, QY, {
        value: bY,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : YY[QY] = bY, YY
    }

    function KH(YY, QY) {
      var bY = Object.keys(YY);
      if (Object.getOwnPropertySymbols) {
        var lY = Object.getOwnPropertySymbols(YY);
        QY && (lY = lY.filter((function(QY) {
          return Object.getOwnPropertyDescriptor(YY, QY).enumerable
        }))), bY.push.apply(bY, lY)
      }
      return bY
    }

    function eH(YY) {
      for (var QY = 1; arguments.length > QY; QY++) {
        var bY = null != arguments[QY] ? arguments[QY] : {};
        QY % 2 ? KH(Object(bY), !0).forEach((function(QY) {
          xH(YY, QY, bY[QY])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(YY, Object.getOwnPropertyDescriptors(bY)) : KH(Object(bY)).forEach((function(QY) {
          Object.defineProperty(YY, QY, Object.getOwnPropertyDescriptor(bY, QY))
        }))
      }
      return YY
    }
    let DH, GH, AH, LH;

    function mH(YY) {
      var QY;
      const bY = globalThis._posthogChunkIds,
        lY = globalThis._debugIds;
      if (!bY && !lY) return;
      const HY = bY ? Object.keys(bY) : [],
        vY = lY ? Object.keys(lY) : [];
      if (LH && PH(bY, HY, GH) && PH(lY, vY, AH)) return LH;
      GH = bY ? eH({}, bY) : void 0, AH = lY ? eH({}, lY) : void 0, LH = {}, null !== (QY = DH) && void 0 !== QY || (DH = {});
      const qY = (QY, bY) => {
        for (const HY of QY) {
          const QY = bY[HY];
          if (!QY) continue;
          const vY = null == DH ? void 0 : DH[HY];
          if (vY) {
            LH[vY] = QY;
            continue
          }
          const qY = YY(HY);
          for (let YY = qY.length - 1; YY >= 0; YY--) {
            var lY;
            const bY = null === (lY = qY[YY]) || void 0 === lY ? void 0 : lY.filename;
            if (bY) {
              LH[bY] = QY, DH[HY] = bY;
              break
            }
          }
        }
      };
      return lY && qY(vY, lY), bY && qY(HY, bY), LH
    }

    function PH(YY, QY, bY) {
      return YY && bY ? QY.length === Object.keys(bY).length && QY.every((QY => YY[QY] === bY[QY])) : YY === bY
    }
    var rH = class {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = YY, this.stackParser = QY, this.modifiers = bY
      }
      buildFromUnknown(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bY = QY && QY.mechanism || {
            handled: !0,
            type: "generic"
          },
          lY = this.buildCoercingContext(bY, QY, 0).apply(YY),
          HY = this.buildParsingContext(QY),
          vY = this.parseStacktrace(lY, HY);
        return {
          $exception_list: this.convertToExceptionList(vY, bY),
          $exception_level: "error"
        }
      }
      modifyFrames(YY) {
        var QY = this;
        return sb((function*() {
          for (const bY of YY) bY.stacktrace && bY.stacktrace.frames && Db(bY.stacktrace.frames) && (bY.stacktrace.frames = yield QY.applyModifiers(bY.stacktrace.frames));
          return YY
        }))()
      }
      coerceFallback(YY) {
        var QY;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (QY = YY.syntheticException) || void 0 === QY ? void 0 : QY.stack,
          synthetic: !0
        }
      }
      parseStacktrace(YY, QY) {
        var bY;
        let lY, HY;
        if (null != YY.cause && (lY = this.parseStacktrace(YY.cause, QY)), "" != YY.stack && null != YY.stack) try {
          HY = this.applyChunkIds(this.stackParser(YY.stack, YY.synthetic ? QY.skipFirstLines : 0), QY.chunkIdMap)
        } catch (YY) {}
        return eH(eH({}, YY), {}, {
          cause: lY,
          stack: HY,
          errors: null === (bY = YY.errors) || void 0 === bY ? void 0 : bY.map((YY => this.parseStacktrace(YY, QY)))
        })
      }
      applyChunkIds(YY, QY) {
        return YY.map((YY => (YY.filename && QY && (YY.chunk_id = QY[YY.filename]), YY)))
      }
      applyCoercers(YY, QY) {
        for (const bY of this.coercers)
          if (bY.match(YY)) return bY.coerce(YY, QY);
        return this.coerceFallback(QY)
      }
      applyModifiers(YY) {
        var QY = this;
        return sb((function*() {
          let bY = YY;
          for (const YY of QY.modifiers) bY = yield YY(bY);
          return bY
        }))()
      }
      convertToExceptionList(YY, QY) {
        const bY = [],
          lY = (YY, HY, vY) => {
            var qY;
            const BY = bY.length,
              VY = void 0 === HY ? eH(eH({
                type: "string" == typeof QY.type && QY.type.length > 0 ? QY.type : "generic"
              }, "boolean" == typeof QY.handled ? {
                handled: QY.handled
              } : void 0 === QY.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof QY.synthetic ? QY.synthetic : YY.synthetic,
                exception_id: BY
              }) : {
                type: "chained",
                source: vY,
                synthetic: YY.synthetic,
                exception_id: BY,
                parent_id: HY
              },
              yY = {
                type: YY.type,
                value: YY.value,
                mechanism: VY
              };
            YY.stack && (yY.stacktrace = {
              type: "raw",
              frames: YY.stack
            }), bY.push(yY), YY.cause && lY(YY.cause, BY, "cause");
            for (const QY of null !== (qY = YY.errors) && void 0 !== qY ? qY : []) lY(QY, BY, "member")
          };
        return lY(YY), bY
      }
      buildParsingContext(YY) {
        var QY;
        return {
          chunkIdMap: mH(this.stackParser),
          skipFirstLines: null !== (QY = YY.skipFirstLines) && void 0 !== QY ? QY : 1
        }
      }
      getAggregateErrors(YY) {
        try {
          if (Ob(YY)) {
            let bY = Object.getPrototypeOf(YY);
            for (let lY = 0; bY && 100 > lY; lY++) {
              var QY;
              const lY = null === (QY = Object.getOwnPropertyDescriptor(bY, "constructor")) || void 0 === QY ? void 0 : QY.value;
              if ("function" == typeof lY && "AggregateError" === lY.name) {
                const QY = YY.errors;
                return Db(QY) ? QY : void 0
              }
              bY = Object.getPrototypeOf(bY)
            }
          }
        } catch (YY) {}
      }
      buildCoercingContext(YY, QY) {
        var bY = this;
        let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HY = 0,
          vY = 0,
          qY = !1;
        const BY = new Set,
          VY = [],
          yY = {},
          pY = function(YY, QY) {
            let lY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const pY = ZY(QY, lY),
              fY = pY.apply;
            if (pY.apply = QY => {
                VY.push(YY);
                try {
                  return fY(QY)
                } finally {
                  VY.pop()
                }
              }, lY > 4 || lY > 0 && -1 !== VY.indexOf(YY)) return bY.coerceFallback(pY);
            const CY = "object" == typeof YY && null !== YY || "function" == typeof YY;
            if (0 === lY && HY >= 50 || CY && BY.has(YY)) return;
            CY && BY.add(YY), 0 === lY && HY++;
            const oY = bY.getAggregateErrors(YY);
            let FY, xY;
            qY || (qY = !!oY);
            try {
              if (FY = bY.applyCoercers(YY, pY), !FY) throw yY
            } catch (YY) {
              if (YY === yY) return void(0 === lY && HY--);
              if (!qY) throw YY;
              FY = bY.coerceFallback(pY)
            }
            if (!oY || HY >= 50) return FY;
            try {
              xY = oY.length
            } catch (YY) {
              return FY
            }
            if (!Number.isInteger(xY) || 0 > xY || xY > 4294967295) return FY;
            const KY = [];
            for (let qY = 0; 50 > HY && 1e3 > vY && xY > qY; qY++) {
              let lY;
              vY++;
              try {
                lY = pY.next(oY[qY])
              } catch (YY) {
                HY++, lY = bY.coerceFallback(ZY(QY + 1))
              }
              lY && KY.push(lY)
            }
            return eH(eH({}, FY), {}, {
              errors: KY
            })
          },
          ZY = function(bY) {
            let lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return eH(eH({}, QY), {}, {
              syntheticException: 0 == bY ? QY.syntheticException : void 0,
              mechanism: 0 == bY ? YY : {},
              apply(YY) {
                const QY = pY(YY, bY, lY + 1);
                if (!QY) throw yY;
                return QY
              },
              next: YY => pY(YY, bY + 1)
            })
          },
          fY = ZY(lY);
        return eH(eH({}, fY), {}, {
          apply: YY => {
            var QY;
            return null !== (QY = pY(YY, lY)) && void 0 !== QY ? QY : this.coerceFallback(fY)
          }
        })
      }
    };
    const jH = /^([a-z][a-z0-9.+-]+):/i,
      cH = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function hH(YY) {
      if (!YY || "<anonymous>" === YY) return !1;
      const QY = jH.exec(YY);
      return !QY || cH.includes(QY[1].toLowerCase())
    }

    function wH(YY, QY, bY, lY, HY) {
      const vY = {
        platform: YY,
        filename: QY,
        function: "<anonymous>" === bY ? "?" : bY,
        in_app: hH(QY)
      };
      return mb(lY) || (vY.lineno = lY), mb(HY) || (vY.colno = HY), vY
    }
    const dH = (YY, QY) => {
        const bY = -1 !== YY.indexOf("safari-extension"),
          lY = -1 !== YY.indexOf("safari-web-extension");
        return bY || lY ? [-1 !== YY.indexOf("@") ? YY.split("@")[0] : "?", bY ? `safari-extension:${QY}` : `safari-web-extension:${QY}`] : [YY, QY]
      },
      gH = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      zH = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      iH = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      uH = (YY, QY) => {
        const bY = gH.exec(YY);
        if (bY) {
          const [, YY, lY, HY] = bY;
          return wH(QY, YY, "?", +lY, +HY)
        }
        const lY = zH.exec(YY);
        if (lY) {
          if (lY[2] && 0 === lY[2].indexOf("eval")) {
            const YY = iH.exec(lY[2]);
            YY && (lY[2] = YY[1], lY[3] = YY[2], lY[4] = YY[3])
          }
          const [YY, bY] = dH(lY[1] || "?", lY[2]);
          return wH(QY, bY, YY, lY[3] ? +lY[3] : void 0, lY[4] ? +lY[4] : void 0)
        }
      },
      OH = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      WH = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      tH = (YY, QY) => {
        const bY = OH.exec(YY);
        if (bY) {
          if (bY[3] && bY[3].indexOf(" > eval") > -1) {
            const YY = WH.exec(bY[3]);
            YY && (bY[1] = bY[1] || "eval", bY[3] = YY[1], bY[4] = YY[2], bY[5] = "")
          }
          let YY = bY[3],
            lY = bY[1] || "?";
          return [lY, YY] = dH(lY, YY), wH(QY, YY, lY, bY[4] ? +bY[4] : void 0, bY[5] ? +bY[5] : void 0)
        }
      },
      EH = /\(error: (.*)\)/;

    function UH(YY, QY) {
      return YY.filename === QY.filename && YY.function === QY.function && YY.module === QY.module && YY.lineno === QY.lineno && YY.colno === QY.colno
    }

    function NH(YY) {
      for (let QY = 1; 10 >= QY; QY++) {
        const bY = YY.length - 2 * QY;
        if (0 > bY) break;
        let lY = !0;
        for (let HY = 0; QY > HY; HY++)
          if (!UH(YY[bY + HY], YY[bY + QY + HY])) {
            lY = !1;
            break
          } if (lY) {
          for (let lY = 0; QY > lY; lY++) YY[bY + lY] = YY[bY + QY + lY];
          return YY.length = bY + QY, {
            start: bY,
            length: QY
          }
        }
      }
    }

    function IH(YY, QY) {
      const bY = QY.start + QY.length,
        lY = nH(YY, QY);
      lY && YY.splice(bY + lY === YY.length ? bY : QY.start, lY)
    }

    function sH(YY, QY) {
      let bY = QY.start;
      for (; bY > 0 && UH(YY[bY - 1], YY[bY - 1 + QY.length]);) bY--;
      return QY.start - bY
    }

    function nH(YY, QY) {
      const bY = QY.start + QY.length;
      let lY = bY;
      for (; YY.length > lY && UH(YY[lY], YY[lY - QY.length]);) lY++;
      return lY - bY
    }

    function MH(YY, QY) {
      const bY = QY[0];
      let lY = YY.length - (bY ? sH(YY, bY) : 0);
      for (const HY of QY) lY -= nH(YY, HY);
      return lY
    }

    function aH(YY, QY, bY) {
      for (let lY = 0; YY.length > lY; lY++) {
        const HY = YY[(QY + lY) % YY.length],
          vY = YY[(bY + lY) % YY.length];
        if (HY !== vY) return vY > HY
      }
      return !1
    }
    var XH = class {
        match(YY) {
          return this.isDOMException(YY) || this.isDOMError(YY)
        }
        coerce(YY, QY) {
          const bY = Pb(YY.stack);
          return {
            type: this.getType(YY),
            value: this.getValue(YY),
            stack: bY ? YY.stack : void 0,
            cause: YY.cause ? QY.next(YY.cause) : void 0,
            synthetic: !1
          }
        }
        getType(YY) {
          return this.isDOMError(YY) ? "DOMError" : "DOMException"
        }
        getValue(YY) {
          const QY = YY.name || (this.isDOMError(YY) ? "DOMError" : "DOMException");
          return YY.message ? `${QY}: ${YY.message}` : QY
        }
        isDOMException(YY) {
          return ub(YY, "DOMException")
        }
        isDOMError(YY) {
          return ub(YY, "DOMError")
        }
      },
      TH = class {
        match(YY) {
          return Ob(YY)
        }
        coerce(YY, QY) {
          var bY;
          const lY = this.getStack(YY),
            HY = void 0 === lY ? null === (bY = QY.syntheticException) || void 0 === bY ? void 0 : bY.stack : void 0,
            vY = !!HY;
          return {
            type: this.getType(YY),
            value: this.getMessage(YY, QY),
            stack: null != lY ? lY : HY,
            cause: YY.cause ? QY.next(YY.cause) : void 0,
            synthetic: vY
          }
        }
        getType(YY) {
          return YY.name || YY.constructor.name
        }
        getMessage(YY, QY) {
          const bY = YY.message;
          return String(bY.error && "string" == typeof bY.error.message ? bY.error.message : bY)
        }
        getStack(YY) {
          try {
            const QY = YY.stacktrace;
            if ("string" == typeof QY && QY.length > 0) return QY;
            const bY = YY.stack;
            return "string" == typeof bY && bY.length > 0 ? bY : void 0
          } catch (YY) {
            return
          }
        }
      },
      RH = class {
        match(YY) {
          return !!ub(YY, "ErrorEvent") && (null != YY.error || this._hasUsableMessage(YY))
        }
        coerce(YY, QY) {
          var bY;
          if (null != YY.error) return QY.apply(YY.error);
          const lY = QY.apply(YY.message);
          return eH(eH({}, lY), {}, {
            stack: null !== (bY = this._buildLocationStack(YY)) && void 0 !== bY ? bY : lY.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(YY) {
          return Pb(YY.message) && YY.message.length > 0
        }
        _buildLocationStack(YY) {
          var QY, bY;
          const lY = YY,
            HY = null !== (QY = lY.lineno) && void 0 !== QY ? QY : 0,
            vY = null !== (bY = lY.colno) && void 0 !== bY ? bY : 0;
          if (Pb(lY.filename) && 0 !== lY.filename.length && 0 !== HY) return `Error\n    at ${lY.filename}:${HY}:${vY}`
        }
      };
    const SH = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var JH = class {
      match(YY) {
        return "string" == typeof YY
      }
      coerce(YY, QY) {
        var bY;
        const [lY, HY] = this.getInfos(YY);
        return {
          type: null != lY ? lY : "Error",
          value: null != HY ? HY : YY,
          stack: null === (bY = QY.syntheticException) || void 0 === bY ? void 0 : bY.stack,
          synthetic: !0
        }
      }
      getInfos(YY) {
        let QY = "Error",
          bY = YY;
        const lY = YY.match(SH);
        return lY && (QY = lY[1], bY = lY[2]), [QY, bY]
      }
    };
    const kH = ["fatal", "error", "warning", "log", "info", "debug"];

    function Yv(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const bY = Object.keys(YY);
      if (bY.sort(), !bY.length) return "[object has no keys]";
      for (let lY = bY.length; lY > 0; lY--) {
        const YY = bY.slice(0, lY).join(", ");
        if (QY >= YY.length) return lY === bY.length ? YY : YY.length > QY ? `${YY.slice(0,QY)}...` : YY
      }
      return ""
    }
    var Qv = class {
        match(YY) {
          return "object" == typeof YY && null !== YY
        }
        coerce(YY, QY) {
          var bY, lY;
          const HY = this.getErrorPropertyFromObject(YY);
          return HY ? QY.apply(HY) : {
            type: this.getType(YY),
            value: this.getValue(YY),
            stack: null !== (bY = this.getStack(YY)) && void 0 !== bY ? bY : null === (lY = QY.syntheticException) || void 0 === lY ? void 0 : lY.stack,
            level: this.isSeverityLevel(YY.level) ? YY.level : "error",
            synthetic: !0
          }
        }
        getType(YY) {
          if (Wb(YY)) return YY.constructor.name;
          const QY = "name" in YY ? YY.name : void 0;
          return Pb(QY) && !rb(QY) ? QY : "Error"
        }
        getValue(YY) {
          if ("name" in YY && "string" == typeof YY.name) {
            let QY = `'${YY.name}' captured as exception`;
            return "message" in YY && "string" == typeof YY.message && (QY += ` with message: '${YY.message}'`), QY
          }
          if ("message" in YY && "string" == typeof YY.message) return YY.message;
          const QY = this.getObjectClassName(YY);
          return `${QY&&"Object"!==QY?`'${QY}'`:"Object"} captured as exception with keys: ${Yv(YY)}`
        }
        isSeverityLevel(YY) {
          return Pb(YY) && !rb(YY) && kH.indexOf(YY) >= 0
        }
        getStack(YY) {
          try {
            return Pb(YY.stacktrace) && YY.stacktrace.length > 0 ? YY.stacktrace : Pb(YY.stack) && YY.stack.length > 0 ? YY.stack : void 0
          } catch (YY) {
            return
          }
        }
        getErrorPropertyFromObject(YY) {
          for (const QY in YY)
            if ({}.hasOwnProperty.call(YY, QY)) {
              const bY = YY[QY];
              if (Ob(bY)) return bY
            }
        }
        getObjectClassName(YY) {
          try {
            const QY = Object.getPrototypeOf(YY);
            return QY ? QY.constructor.name : void 0
          } catch (YY) {
            return
          }
        }
      },
      bv = class {
        match(YY) {
          return Wb(YY)
        }
        coerce(YY, QY) {
          var bY;
          const lY = YY.constructor.name;
          return {
            type: lY,
            value: `${lY} captured as exception with keys: ${Yv(YY)}`,
            stack: null === (bY = QY.syntheticException) || void 0 === bY ? void 0 : bY.stack,
            synthetic: !0
          }
        }
      },
      lv = class {
        match(YY) {
          return ib(YY)
        }
        coerce(YY, QY) {
          var bY;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(YY)}`,
            stack: null === (bY = QY.syntheticException) || void 0 === bY ? void 0 : bY.stack,
            synthetic: !0
          }
        }
      },
      Hv = class {
        match(YY) {
          return ub(YY, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(YY)
        }
        isCustomEventWrappingRejection(YY) {
          if (!Wb(YY)) return !1;
          try {
            const QY = YY.detail;
            return null != QY && "object" == typeof QY && "reason" in QY
          } catch (YY) {
            return !1
          }
        }
        coerce(YY, QY) {
          var bY;
          const lY = this.getUnhandledRejectionReason(YY);
          return ib(lY) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(lY)}`,
            stack: null === (bY = QY.syntheticException) || void 0 === bY ? void 0 : bY.stack,
            synthetic: !0
          } : QY.apply(lY)
        }
        getUnhandledRejectionReason(YY) {
          try {
            if ("reason" in YY) return YY.reason;
            if ("detail" in YY && null != YY.detail && "object" == typeof YY.detail && "reason" in YY.detail) return YY.detail.reason
          } catch (YY) {}
          return YY
        }
      };
    const vv = "$message",
      qv = "$timestamp",
      Bv = new Set([vv, qv]),
      Vv = {
        enabled: !0,
        max_bytes: 32768
      };

    function yv(YY) {
      var QY;
      return YY ? {
        enabled: null !== (QY = YY.enabled) && void 0 !== QY ? QY : Vv.enabled,
        max_bytes: Zv(YY.max_bytes, Vv.max_bytes)
      } : eH({}, Vv)
    }
    var pv = class {
      constructor(YY) {
        this._entries = [], this._totalBytes = 0, this._config = yv(YY)
      }
      setConfig(YY) {
        this._config = yv(YY), this._trimToMaxBytes()
      }
      add(YY) {
        const QY = function(YY) {
          let QY;
          try {
            QY = Fb(YY)
          } catch (YY) {
            return
          }
          try {
            const YY = JSON.parse(QY);
            if (!Ab(YY)) return;
            const bY = YY,
              lY = bY[vv],
              HY = bY[qv];
            if (!Pb(lY) || 0 === lY.trim().length) return;
            if (!Pb(HY) && !hb(HY)) return;
            return {
              step: bY,
              json: QY
            }
          } catch (YY) {
            return
          }
        }(YY);
        if (!QY) return;
        const bY = function(YY) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(YY).length;
          const QY = encodeURIComponent(YY);
          let bY = 0;
          for (let lY = 0; QY.length > lY; lY++) "%" === QY[lY] ? (bY += 1, lY += 2) : bY += 1;
          return bY
        }(QY.json);
        bY > this._config.max_bytes || (this._entries.push({
          step: QY.step,
          bytes: bY
        }), this._totalBytes += bY, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((YY => YY.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const YY = this._entries.shift();
          YY && (this._totalBytes -= YY.bytes)
        }
      }
    };

    function Zv(YY, QY) {
      if (!hb(YY) || 1 / 0 === YY || -1 / 0 === YY) return QY;
      const bY = Math.floor(YY);
      return 0 > bY ? QY : bY
    }
    const fv = YY => {
      if ("string" != typeof YY) return YY;
      try {
        return JSON.parse(YY)
      } catch (HY) {
        return YY
      }
    };

    function Cv(YY) {
      return "string" == typeof YY || YY
    }

    function ov(YY) {
      return "string" == typeof YY ? YY : void 0
    }
    const Fv = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      xv = "NativeGzipValidationError",
      Kv = YY => YY.length >= 2 && 31 === YY[0] && 139 === YY[1],
      ev = (YY, QY) => YY === yb.GZipJS || QY === yb.GZipJS || "gzip" === QY,
      Dv = YY => !(!YY || "object" != typeof YY) && "NotReadableError" === ("name" in YY ? String(YY.name) : "");
    let Gv;
    const Av = YY => {
        throw yH(xv, `Native gzip produced invalid output: ${YY}`)
      },
      Lv = (mv = sb((function*(YY, QY) {
        18 > YY.size && Av("too-short");
        const bY = new Uint8Array(yield YY.slice(0, 10).arrayBuffer());
        Kv(bY) && 8 === bY[2] || Av("invalid-header");
        const lY = new DataView(yield YY.slice(YY.size - 8).arrayBuffer());
        lY.getUint32(0, !0) !== (YY => {
          const QY = (() => {
            if (Gv) return Gv;
            Gv = [];
            for (let YY = 0; 256 > YY; YY++) {
              let QY = YY;
              for (let YY = 0; 8 > YY; YY++) QY = 1 & QY ? 3988292384 ^ QY >>> 1 : QY >>> 1;
              Gv[YY] = QY >>> 0
            }
            return Gv
          })();
          let bY = 4294967295;
          for (let lY = 0; YY.length > lY; lY++) bY = QY[255 & (bY ^ YY[lY])] ^ bY >>> 8;
          return (4294967295 ^ bY) >>> 0
        })(QY) && Av("invalid-crc");
        const HY = QY.length >>> 0;
        lY.getUint32(4, !0) !== HY && Av("invalid-size")
      })), function(YY, QY) {
        return mv.apply(this, arguments)
      });
    var mv;

    function Pv() {
      return Pv = sb((function*(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          bY = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const QY = (new TextEncoder).encode(YY),
            bY = new globalThis.CompressionStream("gzip"),
            HY = bY.writable.getWriter(),
            vY = HY.write(QY).then((() => HY.close())).catch((lY = sb((function*(YY) {
              try {
                yield HY.abort(YY)
              } catch (YY) {}
              throw YY
            })), function(YY) {
              return lY.apply(this, arguments)
            })),
            qY = new Response(bY.readable).blob(),
            [BY] = yield Promise.all([qY, vY]);
          return yield Lv(BY, QY), BY
        } catch (YY) {
          if (null == bY ? void 0 : bY.rethrow) throw YY;
          return QY && console.error("Failed to gzip compress data", YY), null
        }
        var lY
      })), Pv.apply(this, arguments)
    }

    function rv(YY, QY) {
      if (null == YY) return {};
      var bY, lY, HY = function(YY, QY) {
        if (null == YY) return {};
        var bY = {};
        for (var lY in YY)
          if ({}.hasOwnProperty.call(YY, lY)) {
            if (QY.includes(lY)) continue;
            bY[lY] = YY[lY]
          } return bY
      }(YY, QY);
      if (Object.getOwnPropertySymbols) {
        var vY = Object.getOwnPropertySymbols(YY);
        for (lY = 0; vY.length > lY; lY++) QY.includes(bY = vY[lY]) || {}.propertyIsEnumerable.call(YY, bY) && (HY[bY] = YY[bY])
      }
      return HY
    }
    const jv = "[redacted]",
      cv = /^[A-Za-z0-9+/\n\r]+=*$/,
      hv = /^[A-Za-z0-9_-]+={0,2}$/,
      wv = /[-_]/,
      dv = /^data:[^,\s]*;base64,/i,
      gv = /^[A-Za-z0-9+/_-]+={0,2}$/,
      zv = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      iv = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      uv = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      Ov = /[\s<>"]/,
      Wv = new RegExp(uv.source, "i"),
      tv = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Ev = new RegExp(`^${tv.source}`, "i"),
      Uv = new RegExp(tv.source, "gi"),
      Nv = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Iv = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      sv = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      nv = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      Mv = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      av = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Xv = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Tv = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Rv = /\d+/g,
      Sv = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      Jv = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function kv(YY) {
      return function(YY) {
        return iv.test(YY)
      }(YY) || Nv.test(YY) || Iv.test(YY)
    }

    function Yq(YY) {
      return YY.split("&", 129).length > 128
    }

    function Qq(YY, QY, bY) {
      return kv(YY) || QY.includes(";") && function(YY) {
        return YY.split(";").some((YY => kv(YY.split("=", 1)[0])))
      }(QY) ? jv : Wv.test(QY) ? bY ? Bq(QY, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : jv : QY
    }

    function bq(YY, QY) {
      const bY = new URLSearchParams;
      let lY = !1,
        HY = !1;
      for (const [vY, qY] of new URLSearchParams(YY)) {
        const YY = Vq(vY),
          BY = Vq(qY);
        lY || (lY = YY !== vY || BY !== qY);
        const VY = Qq(YY, BY, QY);
        lY || (lY = VY !== BY), HY = kv(YY) || VY !== BY, bY.append(YY, VY)
      }
      return {
        changed: lY,
        lastFieldSensitive: HY,
        serialized: bY.toString()
      }
    }

    function lq(YY, QY) {
      if (!YY.includes("=")) return {
        value: Hq(YY, QY),
        lastFieldSensitive: !1
      };
      const bY = bq(YY, QY);
      return {
        value: bY.changed ? bY.serialized : YY,
        lastFieldSensitive: bY.lastFieldSensitive
      }
    }

    function Hq(YY, QY) {
      return QY ? Bq(YY, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Wv.test(YY) ? jv : YY
    }

    function vq(YY, QY, bY) {
      return "#" === YY ? !QY.fragment && (QY.fragment = !0) : "?" === YY && (QY.fragment ? "=" !== bY && !QY.fragmentQuery && (QY.fragmentQuery = !0) : !QY.query && (QY.query = !0))
    }

    function qq(YY, QY) {
      var bY;
      if (YY.length > 8192 && Ev.test(YY)) return jv;
      const {
        address: lY,
        suffix: HY
      } = QY.stripPunctuation ? function(YY) {
        let QY = YY.length;
        for (; QY > 0 && ".,;:!?)]}'".includes(YY[QY - 1]);) QY--;
        return {
          address: YY.slice(0, QY),
          suffix: YY.slice(QY)
        }
      }(YY) : {
        address: YY,
        suffix: ""
      };
      let vY;
      try {
        vY = new URL(lY)
      } catch (YY) {
        return jv + HY
      }
      const qY = vY.search.slice(1),
        BY = "" !== vY.hash,
        VY = function(YY) {
          const QY = YY.slice(1),
            bY = QY.indexOf("?");
          return 0 > bY ? {
            head: QY,
            tail: null
          } : {
            head: QY.slice(0, bY),
            tail: QY.slice(bY + 1)
          }
        }(vY.hash);
      if (Yq(qY) || Yq(VY.head) || Yq(null !== (bY = VY.tail) && void 0 !== bY ? bY : "")) return jv + HY;
      let yY = !1;
      (vY.username || vY.password) && (vY.username = jv, vY.password = "", yY = !0);
      const pY = bq(qY, QY.allowNestedUrls);
      pY.changed && (vY.search = pY.serialized, yY = !0);
      const ZY = lq(VY.head, QY.allowNestedUrls),
        fY = null === VY.tail ? null : (CY = VY.tail, ZY.lastFieldSensitive ? {
          value: "" === CY ? "" : jv,
          lastFieldSensitive: !0
        } : lq(CY, QY.allowNestedUrls));
      var CY;
      const oY = null === fY ? ZY.value : `${ZY.value}?${fY.value}`;
      oY !== vY.hash.slice(1) && (vY.hash = oY, yY = !0);
      const FY = BY ? null != fY ? fY : ZY : pY;
      return (yY ? Vq(vY.toString()) : lY) + (FY.lastFieldSensitive ? "" : HY)
    }

    function Bq(YY, QY) {
      return YY.replace(uv, (bY => function(YY, QY) {
        const bY = function(YY) {
          if (!YY.includes("://")) return [];
          const QY = [...YY.matchAll(Uv)].map((YY => YY.index)),
            bY = [],
            lY = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let HY = 0,
            vY = !1,
            qY = "";
          for (let BY = 0; YY.length > BY && QY.length > HY; BY++) {
            QY[HY] === BY && (BY > 0 && "=" !== qY && bY.push(BY), HY++);
            const VY = YY[BY];
            vq(VY, lY, qY) ? (qY = VY, vY = !0) : vY && "=&".includes(VY) && (qY = VY)
          }
          return bY
        }(YY);
        if (0 === bY.length) return qq(YY, QY);
        let lY = "",
          HY = 0;
        for (const vY of bY) lY += qq(YY.slice(HY, vY), eH(eH({}, QY), {}, {
          stripPunctuation: !1
        })), HY = vY;
        return lY + qq(YY.slice(HY), QY)
      }(bY, eH(eH({}, QY), {}, {
        stripPunctuation: QY.stripPunctuation && bY.length !== YY.length
      }))))
    }

    function Vq(YY) {
      return YY.replace(zv, jv)
    }

    function yq(YY) {
      let QY = 0,
        bY = !1;
      for (let lY = YY.length - 1; lY >= 0; lY--) {
        let HY = YY.charCodeAt(lY) - 48;
        if (0 > HY || HY > 9) return !1;
        bY && (HY *= 2, HY > 9 && (HY -= 9)), QY += HY, bY = !bY
      }
      return QY % 10 == 0
    }

    function pq(YY) {
      const QY = [];
      for (let vY = Rv.exec(YY); null !== vY; vY = Rv.exec(YY)) QY.push({
        digits: vY[0],
        start: vY.index,
        end: vY.index + vY[0].length
      });
      let bY = "",
        lY = 0,
        HY = 0;
      for (; QY.length > HY;) {
        let vY = "",
          qY = -1;
        for (let YY = HY; QY.length > YY && (vY += QY[YY].digits, 19 >= vY.length); YY++) vY.length >= 13 && yq(vY) && (qY = YY);
        0 > qY ? HY++ : (bY += YY.slice(lY, QY[HY].start) + jv, lY = QY[qY].end, HY = qY + 1)
      }
      return bY + YY.slice(lY)
    }
    const Zq = {}.propertyIsEnumerable;

    function fq(YY, QY) {
      try {
        return Fq(YY, QY, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (YY) {
        return []
      }
    }

    function Cq(YY, QY, bY, lY) {
      if (0 >= bY.remainingNodes) return {
        stringValue: QH
      };
      if (bY.remainingNodes--, db(YY)) return {
        boolValue: YY
      };
      if ("bigint" == typeof YY) return function(YY, QY) {
        const bY = YY.toString(),
          lY = BigInt("9223372036854775808");
        return YY >= lY || -lY > YY ? (null == QY || QY.debug(`Attribute ${bY} is outside the int64 range; encoding it as a string`), {
          stringValue: bY
        }) : {
          intValue: bY
        }
      }(YY, QY);
      if ("number" == typeof YY) {
        if (!Number.isFinite(YY)) return {
          stringValue: String(YY)
        };
        if (Number.isInteger(YY)) {
          if (Number.isSafeInteger(YY)) return {
            intValue: String(YY)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(YY)
          };
          const bY = BigInt(YY).toString();
          return YY >= 0x8000000000000000 || -0x8000000000000000 > YY ? (null == QY || QY.debug(`Attribute ${bY} is outside the int64 range; encoding it as a string`), {
            stringValue: bY
          }) : {
            intValue: bY
          }
        }
        return {
          doubleValue: YY
        }
      }
      if ("string" == typeof YY) return {
        stringValue: lH(YY)
      };
      if ("function" == typeof YY) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof YY) return {
        stringValue: String(YY)
      };
      if ("object" == typeof YY && null !== YY) {
        if (bY.ancestors.has(YY)) return {
          stringValue: "[Circular]"
        };
        if (lY >= 20) return {
          stringValue: QH
        };
        if (YY instanceof Date) {
          const QY = YY.getTime(),
            bY = Number.isFinite(QY) ? YY.toISOString() : String(YY);
          return {
            stringValue: "string" == typeof bY ? lH(bY) : String(bY)
          }
        }
        bY.ancestors.add(YY);
        try {
          try {
            const HY = YY.toJSON;
            if ("function" == typeof HY) return Cq(HY.call(YY), QY, bY, lY + 1)
          } catch (YY) {}
          return Db(YY) ? {
            arrayValue: {
              values: oq(YY, QY, bY, lY + 1)
            }
          } : {
            kvlistValue: {
              values: Fq(YY, QY, bY, lY + 1)
            }
          }
        } finally {
          bY.ancestors.delete(YY)
        }
      }
      return {
        stringValue: lH(String(YY))
      }
    }

    function oq(YY, QY, bY, lY) {
      const HY = [],
        vY = Math.min(YY.length, 1e3);
      let qY = 0;
      for (; vY > qY && bY.remainingNodes > 0; qY++) try {
        const vY = qY in YY ? YY[qY] : void 0;
        if (cb(vY)) continue;
        HY.push(Cq(vY, QY, bY, lY))
      } catch (YY) {
        HY.push({
          stringValue: bH
        })
      }
      return YY.length > qY && HY.push({
        stringValue: QH
      }), HY
    }

    function Fq(YY, QY, bY, lY) {
      const HY = [];
      for (const vY in YY)
        if (Zq.call(YY, vY)) {
          if (!vY) {
            null == QY || QY.debug("Dropping an attribute with an empty key");
            continue
          }
          if (HY.length >= 1e3 || 0 >= bY.remainingNodes) {
            null == QY || QY.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const qY = YY[vY];
            if (jb(qY) || mb(qY)) continue;
            HY.push({
              key: lH(vY),
              value: Cq(qY, QY, bY, lY)
            })
          } catch (YY) {
            HY.push({
              key: lH(vY),
              value: {
                stringValue: bH
              }
            })
          }
        } return HY
    }

    function xq(YY, QY, bY) {
      return eH(eH(eH(eH({}, HH({}, YY.resourceAttributes)), {}, {
        "service.name": YY.serviceName || "unknown_service"
      }, YY.environment && {
        "deployment.environment": YY.environment
      }), YY.serviceVersion && {
        "service.version": YY.serviceVersion
      }), {}, {
        "telemetry.sdk.name": QY,
        "telemetry.sdk.version": bY
      })
    }
    const Kq = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function eq(YY, QY) {
      const bY = HH({}, YY),
        lY = {};
      for (const HY of Kq)({}).hasOwnProperty.call(bY, HY) && (lY[HY] = bY[HY], delete bY[HY]);
      return [...fq(bY, QY), ...fq(lY, QY)]
    }
    const Dq = {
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
      Gq = {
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
      Aq = Gq.info;

    function Lq(YY) {
      try {
        return lH(String(YY))
      } catch (YY) {
        return bH
      }
    }

    function mq(YY, QY, bY, lY) {
      const HY = YY.level || "info",
        {
          text: vY,
          number: qY
        } = Gq[HY] || Aq,
        BY = function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(YY) + "000000"
        }(hb(lY) ? lY : void 0),
        VY = {};
      QY.distinctId && (VY.posthogDistinctId = QY.distinctId), QY.sessionId && (VY.sessionId = QY.sessionId), QY.windowId && (VY["window.id"] = QY.windowId), cb(QY.sessionStartTimestamp) || (VY.sessionStartTimestamp = String(QY.sessionStartTimestamp)), cb(QY.lastActivityTimestamp) || (VY.lastActivityTimestamp = String(QY.lastActivityTimestamp)), QY.currentUrl && (VY["url.full"] = QY.currentUrl), QY.screenName && (VY["screen.name"] = QY.screenName), QY.appState && (VY["app.state"] = QY.appState), QY.activeFeatureFlags && QY.activeFeatureFlags.length > 0 && (VY.feature_flags = QY.activeFeatureFlags);
      const yY = eH({}, VY),
        pY = YY.attributes;
      if (pY) {
        let YY = [];
        try {
          YY = Object.keys(pY)
        } catch (QY) {
          YY = []
        }
        for (const bY of YY) {
          let YY;
          try {
            YY = pY[bY]
          } catch (QY) {
            YY = bH
          }
          Object.defineProperty(yY, bY, {
            value: YY,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const ZY = {
        timeUnixNano: BY,
        observedTimeUnixNano: BY,
        severityNumber: qY,
        severityText: vY,
        body: {
          stringValue: Lq(YY.body)
        },
        attributes: fq(yY, bY)
      };
      return YY.trace_id && (ZY.traceId = YY.trace_id), YY.span_id && (ZY.spanId = YY.span_id), mb(YY.trace_flags) || (ZY.flags = YY.trace_flags), ZY
    }

    function Pq(YY, QY, bY) {
      return xq(YY, QY, bY)
    }

    function rq(YY, QY, bY, lY) {
      return {
        resourceLogs: [{
          resource: {
            attributes: eq(QY)
          },
          scopeLogs: [{
            scope: {
              name: bY,
              version: lY
            },
            logRecords: YY
          }]
        }]
      }
    }
    var jq = class {
      constructor(YY) {
        this._onFire = YY, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(YY) {
        this.clear(), this._firesAt = Date.now() + YY, this._timer = fH((() => {
          this._timer = void 0, this._onFire()
        }), YY)
      }
      armNoEarlierThan(YY) {
        this._timer && Date.now() + YY <= this._firesAt || this.arm(YY)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function cq() {
      return .75 + .5 * Math.random()
    }

    function hq(YY, QY, bY, lY) {
      const HY = Math.min(Math.max(0, QY - 1), 6),
        vY = YY * Math.pow(2, HY);
      return Math.round((void 0 === lY ? vY : Math.min(vY, Math.max(lY, YY))) * bY)
    }
    var wq = class {
      constructor(YY, QY, bY, lY, HY) {
        let vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          qY = arguments.length > 6 ? arguments[6] : void 0;
        var BY;
        this._instance = YY, this._config = QY, this._logger = bY, this._getContext = lY, this._onReady = HY, this._waitForStoragePersist = vY, this._scopeName = qY, this._flushTimer = new jq((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new qH, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = QY.maxBufferSize, this._maxQueueSize = Math.max(null !== (BY = QY.maxQueueSize) && void 0 !== BY ? BY : QY.maxBufferSize, QY.maxBufferSize), this._flushIntervalMs = QY.flushIntervalMs, this._maxBatchRecordsPerPost = QY.maxBatchRecordsPerPost, this._rateCapWindowMs = QY.rateCapWindowMs, this._maxLogsPerInterval = QY.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Vb.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(YY, QY) {
        var bY;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == YY ? void 0 : YY.body)) return;
        const lY = this._runBeforeSend(YY);
        if (null === lY) return;
        if (!lY.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const HY = {
          record: mq(lY, null !== (bY = null == QY ? void 0 : QY.context) && void 0 !== bY ? bY : this._getContext(), this._logger, null == QY ? void 0 : QY.occurredAtMs)
        };
        this._onReady((() => this._enqueue(HY)))
      }
      _runBeforeSend(YY) {
        const QY = this._config.beforeSend;
        if (!QY) return YY;
        const bY = Db(QY) ? QY : [QY];
        let lY = YY;
        for (const HY of bY) try {
          const YY = HY(lY);
          if (!YY) return this._logger.info("Log was rejected in beforeSend function"), null;
          lY = YY
        } catch (YY) {
          return this._logger.error("Error in beforeSend function for log:", YY), null
        }
        return lY
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const YY = Date.now(),
          QY = YY - this._intervalWindowStart;
        return this._rateCapWindowMs > QY && QY >= 0 || (this._intervalWindowStart = YY, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var YY = this;
        return sb((function*() {
          if (!YY._instance.isDisabled) return YY._flushPromise || (YY._flushPromise = YY._flushInner().finally((() => {
            YY._flushPromise = null
          }))), YY._flushPromise
        }))()
      }
      _flushInner() {
        var YY = this;
        return sb((function*() {
          var QY;
          YY._flushTimer.clear();
          let bY = null !== (QY = YY._instance.getPersistedProperty(Vb.LogsQueue)) && void 0 !== QY ? QY : [];
          if (0 === bY.length) return;
          const lY = bY.length;
          let HY = 0;
          for (; bY.length > 0 && lY > HY;) {
            var vY, qY;
            const QY = YY._queueGeneration;
            YY._evictedSinceAdvance = 0;
            const lY = Math.min(bY.length, YY._maxBatchRecordsPerPost),
              BY = bY.slice(0, lY),
              VY = rq(BY.map((YY => YY.record)), YY._buildResourceAttributes(), null !== (vY = YY._scopeName) && void 0 !== vY ? vY : YY._instance.getLibraryId(), YY._instance.getLibraryVersion()),
              yY = yield YY._instance._sendLogsBatch(VY);
            if (YY._queueGeneration !== QY) return;
            if ("too-large" === yY.kind && BY.length > 1) YY._maxBatchRecordsPerPost = Math.max(1, Math.floor(BY.length / 2)), YY._logger.warn(`Logs batch of size ${BY.length} was too large for the ingestion endpoint, reducing batch size to ${YY._maxBatchRecordsPerPost}`);
            else {
              if (YY._retryAfter.record(yY), YY._flushTimer.pending && YY._flushTimer.arm(Math.max(YY._flushIntervalMs, YY._retryAfter.remainingMs())), "retry-later" === yY.kind) throw yY.error;
              if ("too-large" === yY.kind ? YY._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === yY.kind && YY._config.maxBatchRecordsPerPost > YY._maxBatchRecordsPerPost && (YY._maxBatchRecordsPerPost = Math.min(YY._config.maxBatchRecordsPerPost, YY._maxBatchRecordsPerPost + 1)), yield YY._persistQueueAdvance(BY.length), bY = null !== (qY = YY._instance.getPersistedProperty(Vb.LogsQueue)) && void 0 !== qY ? qY : [], HY += BY.length, "fatal" === yY.kind) throw yY.error
            }
          }
        }))()
      }
      _persistQueueAdvance(YY) {
        var QY = this;
        return sb((function*() {
          var bY;
          const lY = Math.max(0, YY - QY._evictedSinceAdvance),
            HY = null !== (bY = QY._instance.getPersistedProperty(Vb.LogsQueue)) && void 0 !== bY ? bY : [];
          QY._instance.setPersistedProperty(Vb.LogsQueue, HY.slice(lY)), yield QY._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Pq(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(YY) {
        var QY;
        if (this._instance.optedOut) return;
        const bY = null !== (QY = this._instance.getPersistedProperty(Vb.LogsQueue)) && void 0 !== QY ? QY : [];
        this._maxQueueSize > bY.length || (bY.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), bY.push(YY), this._instance.setPersistedProperty(Vb.LogsQueue, bY), this._maxBufferSize > bY.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(hq(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const YY = this._instance.getPersistedProperty(Vb.LogsQueue);
        return !!YY && YY.length > 0
      }
      shutdown(YY) {
        var QY = this;
        return sb((function*() {
          QY._flushTimer.clear();
          const bY = QY.flush().catch((() => {}));
          void 0 !== YY ? yield CH(bY, YY): yield bY
        }))()
      }
      flushWithTimeout(YY) {
        var QY = this;
        return sb((function*() {
          const bY = QY.flush();
          yield CH(bY, YY, (() => {
            bY.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (YY => {
          this._consecutiveFlushFailures++, this._flushJitter = cq(), this._logger.error("PostHog logs flush failed:", YY)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const dq = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function gq(YY) {
      return String(YY) + "000000"
    }

    function zq(YY, QY, bY, lY) {
      let HY = "";
      return lY && (HY = Object.keys(lY).sort().map((YY => `${JSON.stringify(YY)}:${JSON.stringify(lY[YY])}`)).join(",")), `${YY}\0${QY}\0${null!=bY?bY:""}\0${HY}`
    }
    var iq = class {
      constructor(YY, QY, bY) {
        this._instance = YY, this._config = QY, this._logger = bY, this._series = new Map, this._flushTimer = new jq((() => this.flush().catch((YY => {
          this._logger.error("Metrics flush failed:", YY)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new qH, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bY = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: YY,
          type: "count",
          value: QY,
          unit: null == bY ? void 0 : bY.unit,
          attributes: null == bY ? void 0 : bY.attributes
        })
      }
      gauge(YY, QY, bY) {
        this._capture({
          name: YY,
          type: "gauge",
          value: QY,
          unit: null == bY ? void 0 : bY.unit,
          attributes: null == bY ? void 0 : bY.attributes
        })
      }
      histogram(YY, QY, bY) {
        this._capture({
          name: YY,
          type: "histogram",
          value: QY,
          unit: null == bY ? void 0 : bY.unit,
          attributes: null == bY ? void 0 : bY.attributes
        })
      }
      flush() {
        var YY = this;
        const QY = this._flushPromise,
          bY = function() {
            var bY = sb((function*() {
              QY && (yield QY.catch((() => {}))), yield YY._doFlush()
            }));
            return function() {
              return bY.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === bY && (this._flushPromise = null)
          }));
        return this._flushPromise = bY, bY
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const YY = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(YY)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(YY) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const QY = this._runBeforeSend(YY);
        if (null === QY) return;
        if (!QY.name || "string" != typeof QY.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof QY.value || !Number.isFinite(QY.value)) return void this._logger.warn(`Dropping metric '${QY.name}': value must be a finite number`);
        if ("count" === QY.type && 0 > QY.value) return void this._logger.warn(`Dropping count '${QY.name}': counters are monotonic, value must be >= 0`);
        let bY, lY;
        try {
          bY = QY.attributes ? eH({}, QY.attributes) : void 0, lY = zq(QY.type, QY.name, QY.unit, bY)
        } catch (YY) {
          return void this._logger.warn(`Dropping metric '${QY.name}': attributes could not be serialized`, YY)
        }
        let HY = this._series.get(lY);
        if (!HY) {
          if (!this._admitNewSeries()) return;
          HY = {
            name: QY.name,
            type: QY.type,
            unit: QY.unit,
            attributes: bY,
            windowStartMs: Date.now()
          }, this._series.set(lY, HY)
        }
        const vY = this._typeByName.get(QY.name);
        void 0 === vY ? this._typeByName.set(QY.name, QY.type) : vY === QY.type || this._typeCollisionWarned.has(QY.name) || (this._typeCollisionWarned.add(QY.name), this._logger.warn(`Metric name '${QY.name}' is already used as a ${vY}; recording it as a ${QY.type} too will blend both series in charts. Use a distinct name.`)), this._fold(HY, QY.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(YY, QY) {
        switch (YY.type) {
          case "count":
            var bY;
            YY.total = (null !== (bY = YY.total) && void 0 !== bY ? bY : 0) + QY;
            break;
          case "gauge":
            YY.last = QY;
            break;
          case "histogram": {
            YY.hist || (YY.hist = {
              count: 0,
              sum: 0,
              min: QY,
              max: QY,
              bucketCounts: new Array(dq.length + 1).fill(0)
            });
            const bY = YY.hist;
            bY.count += 1, bY.sum += QY, bY.min = Math.min(bY.min, QY), bY.max = Math.max(bY.max, QY), bY.bucketCounts[function(YY, QY) {
              for (let bY = 0; QY.length > bY; bY++)
                if (QY[bY] >= YY) return bY;
              return QY.length
            }(QY, dq)] += 1;
            break
          }
        }
      }
      _runBeforeSend(YY) {
        const QY = this._config.beforeSend;
        if (!QY) return YY;
        const bY = Db(QY) ? QY : [QY];
        let lY = YY;
        for (const HY of bY) try {
          const YY = HY(lY);
          if (!YY) return this._logger.info("Metric was rejected in beforeSend function"), null;
          lY = YY
        } catch (YY) {
          return this._logger.error("Error in beforeSend function for metric:", YY), null
        }
        return lY
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(hq(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var YY = this;
        return sb((function*() {
          if (YY._flushTimer.clear(), 0 === YY._series.size) return;
          const QY = YY._series;
          YY._series = new Map, YY._seriesCapWarned = !1, YY._typeByName = new Map, YY._typeCollisionWarned = new Set;
          const bY = YY._generation,
            lY = yield YY._instance._sendMetricsBatch(YY._buildPayload(QY));
          if (bY === YY._generation) switch (YY._retryAfter.record(lY), "retry-later" === lY.kind ? (YY._consecutiveFlushFailures++, YY._flushJitter = cq()) : (YY._consecutiveFlushFailures = 0, YY._flushJitter = 1), YY._flushTimer.pending && YY._flushTimer.arm(YY._nextFlushDelay()), lY.kind) {
            case "ok":
              return;
            case "retry-later":
              return YY._mergeWindowBack(QY), void YY._flushTimer.armNoEarlierThan(YY._nextFlushDelay());
            case "too-large":
              return void YY._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void YY._logger.error("Failed to send metrics batch:", lY.error)
          }
        }))()
      }
      _buildPayload(YY) {
        return QY = this._buildMetrics(YY), bY = function(YY, QY, bY) {
          return xq(YY, QY, bY)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), lY = this._instance.getLibraryId(), HY = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: eq(bY)
            },
            scopeMetrics: [{
              scope: {
                name: lY,
                version: HY
              },
              metrics: QY
            }]
          }]
        };
        var QY, bY, lY, HY
      }
      _buildMetrics(YY) {
        const QY = gq(Date.now()),
          bY = new Map;
        for (const qY of YY.values()) {
          var lY;
          const YY = zq(qY.type, qY.name, qY.unit, void 0);
          let BY = bY.get(YY);
          BY || (BY = eH({
            name: qY.name
          }, qY.unit && {
            unit: qY.unit
          }), "count" === qY.type ? BY.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === qY.type ? BY.gauge = {
            dataPoints: []
          } : BY.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, bY.set(YY, BY));
          const VY = fq(null !== (lY = qY.attributes) && void 0 !== lY ? lY : {}, this._logger),
            yY = gq(qY.windowStartMs);
          if ("count" === qY.type) {
            var HY;
            const YY = {
              attributes: VY,
              startTimeUnixNano: yY,
              timeUnixNano: QY,
              asDouble: null !== (HY = qY.total) && void 0 !== HY ? HY : 0
            };
            BY.sum.dataPoints.push(YY)
          } else if ("gauge" === qY.type) {
            var vY;
            const YY = {
              attributes: VY,
              timeUnixNano: QY,
              asDouble: null !== (vY = qY.last) && void 0 !== vY ? vY : 0
            };
            BY.gauge.dataPoints.push(YY)
          } else qY.hist && BY.histogram.dataPoints.push({
            attributes: VY,
            startTimeUnixNano: yY,
            timeUnixNano: QY,
            count: qY.hist.count,
            sum: qY.hist.sum,
            min: qY.hist.min,
            max: qY.hist.max,
            bucketCounts: qY.hist.bucketCounts,
            explicitBounds: dq
          })
        }
        return Array.from(bY.values())
      }
      _mergeWindowBack(YY) {
        for (const [lY, HY] of YY) {
          const YY = this._series.get(lY);
          if (YY) switch (YY.windowStartMs = Math.min(YY.windowStartMs, HY.windowStartMs), YY.type) {
            case "count":
              var QY, bY;
              YY.total = (null !== (QY = YY.total) && void 0 !== QY ? QY : 0) + (null !== (bY = HY.total) && void 0 !== bY ? bY : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (HY.hist)
                if (YY.hist) {
                  YY.hist.count += HY.hist.count, YY.hist.sum += HY.hist.sum, YY.hist.min = Math.min(YY.hist.min, HY.hist.min), YY.hist.max = Math.max(YY.hist.max, HY.hist.max);
                  for (let QY = 0; YY.hist.bucketCounts.length > QY; QY++) YY.hist.bucketCounts[QY] += HY.hist.bucketCounts[QY]
                } else YY.hist = HY.hist
          } else this._admitNewSeries() && this._series.set(lY, HY)
        }
      }
    };
    const uq = function(YY) {
        let {
          debugEnabled: QY
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const bY = {
          _log(bY) {
            let lY;
            try {
              lY = typeof window > "u" ? void 0 : window
            } catch (YY) {
              return
            }
            for (var vY = arguments.length, qY = new Array(vY > 1 ? vY - 1 : 0), BY = 1; BY < vY; BY++) qY[BY - 1] = arguments[BY];
            lY && (HY.DEBUG || lY.POSTHOG_DEBUG || QY) && !mb(lY.console) && lY.console && ("__rrweb_original__" in lY.console[bY] ? lY.console[bY].__rrweb_original__ : lY.console[bY])(YY, ...qY)
          },
          debug() {
            for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
            bY._log("debug", ...QY)
          },
          info() {
            for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
            bY._log("log", ...QY)
          },
          warn() {
            for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
            bY._log("warn", ...QY)
          },
          error() {
            for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
            bY._log("error", ...QY)
          },
          critical() {
            for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
            console.error(YY, ...bY)
          },
          uninitializedWarning(YY) {
            bY.error(`You must initialize PostHog before calling ${YY}`)
          },
          createLogger: (QY, bY) => uq(`${YY} ${QY}`, bY)
        };
        return bY
      },
      Oq = uq("[PostHog.js]"),
      Wq = Oq.createLogger;

    function tq(YY, QY) {
      Db(YY) && YY.forEach(QY)
    }

    function Eq(YY, QY) {
      if (!cb(YY))
        if (Db(YY)) YY.forEach(QY);
        else if ((YY => YY instanceof FormData)(YY)) YY.forEach(((YY, bY) => QY(YY, bY)));
      else
        for (const bY in YY) Kb.call(YY, bY) && QY(YY[bY], bY)
    }
    const Uq = function(YY) {
      for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
      for (const HY of bY)
        for (const QY in HY) void 0 !== HY[QY] && (YY[QY] = HY[QY]);
      return YY
    };

    function Nq(YY) {
      const QY = Object.keys(YY);
      let bY = QY.length;
      const lY = new Array(bY);
      for (; bY--;) lY[bY] = [QY[bY], YY[QY[bY]]];
      return lY
    }
    const Iq = function(YY) {
        return function() {
          try {
            for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
            return YY.apply(this, bY)
          } catch (YY) {
            Oq.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Oq.critical(YY)
          }
        }
      },
      sq = function(YY) {
        const QY = {};
        return Eq(YY, (function(YY, bY) {
          (Pb(YY) && YY.length > 0 || hb(YY)) && (QY[bY] = YY)
        })), QY
      };

    function nq(YY) {
      const QY = eH({}, YY);
      for (const bY of ["name", "message", "stack", "cause", "errors"]) try {
        bY in YY && (QY[bY] = YY[bY])
      } catch (YY) {}
      return QY
    }
    const Mq = ["herokuapp.com", "vercel.app", "netlify.app"];

    function aq(YY) {
      const QY = null == YY ? void 0 : YY.hostname;
      if (!Pb(QY)) return !1;
      const bY = QY.split(".").slice(-2).join(".");
      for (const lY of Mq)
        if (bY === lY) return !1;
      return !0
    }

    function Xq(YY, QY, bY, lY) {
      const {
        capture: HY = !1,
        passive: vY = !0
      } = null != lY ? lY : {};
      null == YY || YY.addEventListener(QY, bY, {
        capture: HY,
        passive: vY
      })
    }

    function Tq(YY) {
      return "ph_toolbar_internal" === YY.name
    }
    const Rq = YY => {
      if (kQ) {
        try {
          const QY = YY + "=",
            bY = kQ.cookie.split(";").filter((YY => YY.length));
          for (let YY = 0; bY.length > YY; YY++) {
            let lY = bY[YY];
            for (;
              " " == lY.charAt(0);) lY = lY.substring(1, lY.length);
            if (0 === lY.indexOf(QY)) return decodeURIComponent(lY.substring(QY.length, lY.length))
          }
        } catch (YY) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(YY) {
      return 0 > YY ? Math.ceil(YY) : Math.floor(YY)
    }), Number.isInteger || (Number.isInteger = function(YY) {
      return hb(YY) && isFinite(YY) && Math.floor(YY) === YY
    });
    var Sq = class YY {
        constructor(YY) {
          if (this.bytes = YY, 16 !== YY.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(QY, bY, lY, HY) {
          if (!Number.isInteger(QY) || !Number.isInteger(bY) || !Number.isInteger(lY) || !Number.isInteger(HY) || 0 > QY || 0 > bY || 0 > lY || 0 > HY || QY > 0xffffffffffff || bY > 4095 || lY > 1073741823 || HY > 4294967295) throw new RangeError("invalid field value");
          const vY = new Uint8Array(16);
          return vY[0] = QY / Math.pow(2, 40), vY[1] = QY / Math.pow(2, 32), vY[2] = QY / Math.pow(2, 24), vY[3] = QY / Math.pow(2, 16), vY[4] = QY / 256, vY[5] = QY, vY[6] = 112 | bY >>> 8, vY[7] = bY, vY[8] = 128 | lY >>> 24, vY[9] = lY >>> 16, vY[10] = lY >>> 8, vY[11] = lY, vY[12] = HY >>> 24, vY[13] = HY >>> 16, vY[14] = HY >>> 8, vY[15] = HY, new YY(vY)
        }
        toString() {
          let YY = "";
          for (let QY = 0; this.bytes.length > QY; QY++) YY = YY + (this.bytes[QY] >>> 4).toString(16) + (15 & this.bytes[QY]).toString(16), 3 !== QY && 5 !== QY && 7 !== QY && 9 !== QY || (YY += "-");
          if (36 !== YY.length) throw new Error("Invalid UUIDv7 was generated");
          return YY
        }
        clone() {
          return new YY(this.bytes.slice(0))
        }
        equals(YY) {
          return 0 === this.compareTo(YY)
        }
        compareTo(YY) {
          for (let QY = 0; 16 > QY; QY++) {
            const bY = this.bytes[QY] - YY.bytes[QY];
            if (0 !== bY) return Math.sign(bY)
          }
          return 0
        }
      },
      Jq = class {
        generate() {
          const YY = this.generateOrAbort();
          if (!mb(YY)) return YY;
          {
            this._timestamp = 0;
            const YY = this.generateOrAbort();
            if (mb(YY)) throw new Error("Could not generate UUID after timestamp reset");
            return YY
          }
        }
        generateOrAbort() {
          const YY = (() => {
            const YY = Date.now();
            return hb(YY) && isFinite(YY) ? Math.min(Math.max(Math.floor(YY), 0), 0xffffffffffff) : 0
          })();
          if (YY > this._timestamp) this._timestamp = YY, this._resetCounter();
          else {
            if (this._timestamp >= YY + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Sq.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new YB
        }
      };
    let kq = YY => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let QY = 0; YY.length > QY; QY++) YY[QY] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return YY
    };
    RQ && !mb(RQ.crypto) && crypto.getRandomValues && (kq = YY => crypto.getRandomValues(YY));
    var YB = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (kq(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let QB;
    const bB = () => lB().toString(),
      lB = () => (QB || (QB = new Jq)).generate();
    let HB = "";
    const vB = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let qB = null;
    const BB = {
      _is_supported() {
        if (!jb(qB)) return qB;
        if (qB = !1, kQ) try {
          const YY = `__ph_cookie_support_${bB()}`;
          BB._set(YY, "xyz"), qB = '"xyz"' === Rq(YY), BB._remove(YY)
        } catch (lY) {
          qB = !1
        }
        return qB
      },
      _error(YY) {
        Oq.error("cookieStore error: " + YY)
      },
      _get: Rq,
      _parse(YY) {
        let QY;
        try {
          QY = JSON.parse(BB._get(YY)) || {}
        } catch (YY) {}
        return QY
      },
      _set(YY, QY, bY, lY, HY) {
        if (!kQ) return !1;
        try {
          let vY = "",
            qY = "";
          const BY = function(YY, QY) {
            if (QY) {
              let QY = function(YY) {
                let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kQ;
                if (HB) return HB;
                if (!QY) return "";
                if (["localhost", "127.0.0.1"].includes(YY)) return "";
                const bY = YY.split(".");
                let lY = Math.min(bY.length, 8);
                const HY = "dmn_chk_" + bB();
                for (; !HB && lY--;) {
                  const YY = bY.slice(lY).join("."),
                    vY = HY + "=1;domain=." + YY + ";path=/";
                  QY.cookie = vY + ";max-age=3", QY.cookie.includes(HY) && (QY.cookie = vY + ";max-age=0", HB = YY)
                }
                return HB
              }(YY);
              if (!QY) {
                const bY = (YY => {
                  const QY = YY.match(vB);
                  return QY ? QY[0] : ""
                })(YY);
                bY !== QY && Oq.info("Warning: cookie subdomain discovery mismatch", bY, QY), QY = bY
              }
              return QY ? "; domain=." + QY : ""
            }
            return ""
          }(kQ.location.hostname, lY);
          if (bY) {
            const YY = new Date;
            YY.setTime(YY.getTime() + 864e5 * bY), vY = "; expires=" + YY.toUTCString()
          }
          HY && (qY = "; secure");
          const VY = YY + "=" + encodeURIComponent(JSON.stringify(QY)) + vY + "; SameSite=Lax; path=/" + BY + qY;
          return VY.length > 3686.4 && Oq.warn("cookieStore warning: large cookie, len=" + VY.length), kQ.cookie = VY, !0
        } catch (YY) {
          return !1
        }
      },
      _remove(YY, QY) {
        if ((null == kQ ? void 0 : kQ.cookie) && (!QY || !jb(Rq(YY)))) try {
          BB._set(YY, "", -1, QY)
        } catch (YY) {
          return
        }
      }
    };
    let VB = null;
    const yB = {
        _is_supported() {
          if (!jb(VB)) return VB;
          let YY = !0;
          if (mb(RQ)) YY = !1;
          else try {
            const QY = "__mplssupport__";
            yB._set(QY, "xyz"), '"xyz"' !== yB._get(QY) && (YY = !1), yB._remove(QY)
          } catch (HY) {
            YY = !1
          }
          return YY || Oq.error("localStorage unsupported; falling back to cookie store"), VB = YY, YY
        },
        _error(YY) {
          Oq.error("localStorage error: " + YY)
        },
        _get(YY) {
          try {
            return null == RQ ? void 0 : RQ.localStorage.getItem(YY)
          } catch (YY) {
            yB._error(YY)
          }
          return null
        },
        _parse(YY) {
          try {
            return JSON.parse(yB._get(YY)) || {}
          } catch (YY) {}
          return null
        },
        _set(YY, QY) {
          try {
            return null == RQ || RQ.localStorage.setItem(YY, JSON.stringify(QY)), !0
          } catch (YY) {
            yB._error(YY)
          }
          return !1
        },
        _remove(YY) {
          try {
            null == RQ || RQ.localStorage.removeItem(YY)
          } catch (YY) {
            yB._error(YY)
          }
        }
      },
      pB = [FY, BY, CY, VY, eY, ZY, pY, yY, xY],
      ZB = [PY, mY, JY, kY, PQ, mQ, wY, eQ],
      fB = YY => YY + "_cpm",
      CB = ["__proto__", "constructor", "prototype"],
      oB = YY => {
        if (!Ab(YY)) return {};
        const QY = {};
        return Object.keys(YY).forEach((bY => {
          -1 === CB.indexOf(bY) && (QY[bY] = YY[bY])
        })), QY
      },
      FB = function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const bY = {};
        return [...ZB, ...QY].forEach((QY => {
          const lY = YY[QY];
          mb(lY) || jb(lY) || "" === lY || (bY[QY] = lY)
        })), bY
      },
      xB = YY => {
        let QY = 5381,
          bY = 2166136261;
        for (let lY = 0; YY.length > lY; lY++) {
          const HY = YY.charCodeAt(lY);
          QY = 33 * QY ^ HY, bY = Math.imul(bY ^ HY, 16777619)
        }
        return YY.length.toString(36) + "." + (QY >>> 0).toString(36) + "." + (bY >>> 0).toString(36)
      },
      KB = (YY, QY) => ({
        p: QY,
        f: xB(JSON.stringify(YY))
      }),
      eB = (YY, QY) => {
        if (!QY) return {
          properties: [],
          isValid: !1
        };
        try {
          const bY = BB._parse(fB(YY)),
            lY = (null == bY ? void 0 : bY.f) === xB(QY) && Db(bY.p);
          return {
            properties: lY ? bY.p : [],
            isValid: lY
          }
        } catch (YY) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      DB = (YY, QY) => QY + "|" + (BB._get(fB(YY)) || ""),
      GB = {},
      AB = {
        _is_supported: () => !0,
        _error(YY) {
          Oq.error("memoryStorage error: " + YY)
        },
        _get: YY => YY in GB ? GB[YY] : null,
        _parse: YY => YY in GB ? GB[YY] : null,
        _set: (YY, QY) => (GB[YY] = QY, !0),
        _remove(YY) {
          delete GB[YY]
        }
      };
    let LB = null;
    const mB = {
      _is_supported() {
        if (!jb(LB)) return LB;
        if (LB = !0, mb(RQ)) LB = !1;
        else try {
          const YY = "__support__";
          mB._set(YY, "xyz"), '"xyz"' !== mB._get(YY) && (LB = !1), mB._remove(YY)
        } catch (lY) {
          LB = !1
        }
        return LB
      },
      _error(YY) {
        Oq.error("sessionStorage error: ", YY)
      },
      _get(YY) {
        try {
          return null == RQ ? void 0 : RQ.sessionStorage.getItem(YY)
        } catch (YY) {
          mB._error(YY)
        }
        return null
      },
      _parse(YY) {
        try {
          return JSON.parse(mB._get(YY)) || null
        } catch (YY) {}
        return null
      },
      _set(YY, QY) {
        try {
          return null == RQ || RQ.sessionStorage.setItem(YY, JSON.stringify(QY)), !0
        } catch (YY) {
          mB._error(YY)
        }
        return !1
      },
      _remove(YY) {
        try {
          null == RQ || RQ.sessionStorage.removeItem(YY)
        } catch (YY) {
          mB._error(YY)
        }
      }
    };
    var PB = class {
      constructor(YY) {
        this._instance = YY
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
      optInOut(YY) {
        this.zHY._set(this._storageKey, YY ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.zHY._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: YY,
          opt_out_capturing_cookie_prefix: QY,
          consent_persistence_name: bY
        } = this._instance.config;
        return bY || (QY ? QY + YY : "__ph_opt_in_out_" + YY)
      }
      get _storedConsent() {
        const YY = this.zHY._get(this._storageKey);
        return Ub(YY) ? 1 : fb(Nb, YY) ? 0 : -1
      }
      get zHY() {
        const YY = this._config.opt_out_capturing_persistence_type,
          QY = "localStorage" === YY ? yB : BB,
          bY = QY._is_supported() ? QY : AB;
        if (!this._persistentStore || this._persistentStore !== bY) {
          this._persistentStore = bY;
          const QY = "localStorage" === YY ? BB : yB;
          QY._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Ub(QY._get(this._storageKey))), QY._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == JQ ? void 0 : JQ.doNotTrack, null == JQ ? void 0 : JQ.msDoNotTrack, Bb.doNotTrack, null == JQ ? void 0 : JQ.globalPrivacyControl].some((YY => Ub(YY)))
      }
    };

    function rB(YY, QY) {
      var bY;
      const lY = null == YY || null === (bY = YY.config) || void 0 === bY ? void 0 : bY.get_current_url;
      if (!Gb(lY)) return QY;
      try {
        const YY = lY(QY);
        return Pb(YY) && YY ? YY : QY
      } catch (YY) {
        return Oq.error("Error in get_current_url, falling back to window.location.href", YY), QY
      }
    }

    function jB(YY) {
      var QY;
      return YY instanceof Element && ("__POSTHOG_TOOLBAR__" === YY.id || !!(null === (QY = YY.closest) || void 0 === QY ? void 0 : QY.call(YY, ".toolbar-global-fade-container")))
    }

    function cB(YY) {
      return !!YY && 1 === YY.nodeType
    }

    function hB(YY, QY) {
      return !!YY && !!YY.tagName && YY.tagName.toLowerCase() === QY.toLowerCase()
    }

    function wB(YY) {
      return !!YY && 3 === YY.nodeType
    }

    function dB(YY) {
      return !!YY && 11 === YY.nodeType && cB(YY.host)
    }

    function gB(YY) {
      return YY ? Cb(YY).split(/\s+/) : []
    }

    function zB(YY, QY) {
      const bY = function(YY) {
        var QY;
        const bY = null == RQ || null === (QY = RQ.location) || void 0 === QY ? void 0 : QY.href;
        return mb(bY) ? void 0 : rB(YY, bY)
      }(QY);
      return !!(bY && YY && YY.some((YY => bY.match(YY))))
    }

    function iB(YY) {
      let QY = "";
      switch (typeof YY.className) {
        case "string":
          QY = YY.className;
          break;
        case "object":
          QY = (YY.className && "baseVal" in YY.className ? YY.className.baseVal : null) || YY.getAttribute("class") || "";
          break;
        default:
          QY = ""
      }
      return gB(QY)
    }

    function uB(YY) {
      return cb(YY) ? null : Cb(YY).split(/(\s+)/).filter((YY => fV(YY))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function OB(YY) {
      let QY = "";
      return lV(YY) && !HV(YY) && YY.childNodes && YY.childNodes.length && Eq(YY.childNodes, (function(YY) {
        var bY;
        wB(YY) && YY.textContent && (QY += null !== (bY = uB(YY.textContent)) && void 0 !== bY ? bY : "")
      })), Cb(QY)
    }

    function WB(YY) {
      var QY;
      return mb(YY.target) ? YY.srcElement || null : (null === (QY = YY.target) || void 0 === QY ? void 0 : QY.shadowRoot) ? YY.composedPath()[0] || null : YY.target || null
    }
    const tB = ["a", "button", "form", "input", "select", "textarea", "label"];

    function EB(YY, QY) {
      const bY = YY.matches || YY.matchesSelector || YY.msMatchesSelector || YY.mozMatchesSelector || YY.webkitMatchesSelector || YY.oMatchesSelector;
      try {
        return !!bY && bY.call(YY, QY)
      } catch (YY) {
        return !1
      }
    }

    function UB(YY, QY) {
      if (mb(QY)) return !0;
      for (const bY of YY)
        if (QY.some((YY => EB(bY, YY)))) return !0;
      return !1
    }

    function NB(YY) {
      const QY = YY.parentNode;
      return !(!QY || !cB(QY)) && QY
    }
    const IB = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      sB = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      nB = [...sB, "+", "-", "\u2212", "\u2013"],
      MB = nB.length + 10,
      aB = ["button", "a", "input", "select", "textarea", "label"],
      XB = ["button", "link", "tab", "menuitem", "option"],
      TB = (YY, QY) => /[a-z0-9]/i.test(QY) ? fb(nB, QY) ? new RegExp(`\\b${QY}\\b`).test(YY) : YY.includes(QY) : YY === QY,
      RB = YY => fb(aB, YY.tagName.toLowerCase()) || fb(XB, (YY.getAttribute("role") || "").toLowerCase());

    function SB(YY) {
      let QY = "",
        bY = "";
      const lY = YY => {
        cB(YY) && lV(YY) && !HV(YY) && (QY += ` ${OB(YY)}`, bY = bY || YY.getAttribute("aria-label") || "", Eq(YY.childNodes, lY))
      };
      lY(YY), QY = Cb(QY.replace(/\s+/g, " "));
      const HY = (fV(QY) ? QY : "").toLowerCase(),
        vY = YY.getAttribute("aria-label") || (HY ? "" : bY);
      return {
        safeText: HY,
        ariaLabel: Cb(vY).toLowerCase()
      }
    }
    const JB = [".ph-no-rageclick", ".ph-no-capture"],
      kB = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function YV(YY, QY) {
      if (!RQ || QV(YY)) return !1;
      let bY, lY, HY;
      var vY, qY;
      if (db(QY) ? (bY = !!QY && JB, lY = void 0, HY = !1) : (bY = null !== (vY = null == QY ? void 0 : QY.css_selector_ignorelist) && void 0 !== vY ? vY : JB, lY = null == QY ? void 0 : QY.content_ignorelist, HY = null !== (qY = null == QY ? void 0 : QY.ignore_text_selection) && void 0 !== qY && qY), !1 === bY) return !1;
      if (HY && function(YY) {
          return !(!YY || !cB(YY)) && (!!hB(YY, "textarea") || (hB(YY, "input") ? fb(kB, (YY.getAttribute("type") || "").toLowerCase()) : function(YY) {
            var QY;
            if (YY.isContentEditable) return !0;
            const bY = null === (QY = YY.getAttribute) || void 0 === QY ? void 0 : QY.call(YY, "contenteditable");
            return "true" === bY || "" === bY
          }(YY)))
        }(YY)) return !1;
      const {
        targetElementList: BY
      } = bV(YY, !1);
      return !(lY && function(YY, QY) {
        let bY, {
          safeText: lY,
          ariaLabel: HY
        } = QY;
        if (!0 === YY) bY = sB;
        else {
          if (!Db(YY)) return !1;
          if (YY.length > MB) return Oq.error(`[PostHog] content_ignorelist array cannot exceed ${MB} items. Use css_selector_ignorelist for more complex matching.`), !1;
          bY = YY.map((YY => YY.toLowerCase()))
        }
        return bY.some((YY => TB(lY, YY) || TB(HY, YY)))
      }(lY, function(YY, QY) {
        for (const bY of QY)
          if (RB(bY)) return SB(bY);
        for (const bY of QY) {
          try {
            if ("pointer" !== (null == RQ ? void 0 : RQ.getComputedStyle(bY).getPropertyValue("cursor"))) break
          } catch (YY) {
            break
          }
          const QY = SB(bY);
          if (QY.safeText || QY.ariaLabel) return QY
        }
        return SB(YY)
      }(YY, BY)) || UB(BY, bY))
    }
    const QV = YY => !YY || hB(YY, "html") || !cB(YY),
      bV = (YY, QY) => {
        if (!RQ || QV(YY)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let bY = !1;
        const lY = [YY];
        let HY = YY;
        for (; HY.parentNode && !hB(HY, "body");) {
          if (dB(HY.parentNode)) {
            lY.push(HY.parentNode.host), HY = HY.parentNode.host;
            continue
          }
          const vY = NB(HY);
          if (!vY) break;
          if (QY || tB.indexOf(vY.tagName.toLowerCase()) > -1) bY = !0;
          else try {
            const YY = RQ.getComputedStyle(vY);
            YY && "pointer" === YY.getPropertyValue("cursor") && (bY = !0)
          } catch (YY) {}
          lY.push(vY), HY = vY
        }
        return {
          parentIsUsefulElement: bY,
          targetElementList: lY
        }
      };

    function lV(YY) {
      const QY = new Set;
      let bY = 0;
      for (let vY = YY; vY.parentNode && !hB(vY, "body"); vY = vY.parentNode) {
        if (bY++ >= 1e3 || QY.has(vY)) return !1;
        QY.add(vY);
        const YY = iB(vY);
        if (fb(YY, "ph-sensitive") || fb(YY, "ph-no-capture")) return !1
      }
      if (fb(iB(YY), "ph-include")) return !0;
      const lY = YY.type || "";
      if (Pb(lY)) switch (lY.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const HY = YY.name || YY.id || "";
      return !Pb(HY) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(HY.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function HV(YY) {
      return !!(hB(YY, "input") && !["button", "checkbox", "submit", "reset"].includes(YY.type) || hB(YY, "select") || hB(YY, "textarea") || "true" === YY.getAttribute("contenteditable"))
    }
    const vV = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      qV = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      BV = [16, 15, 14, 13],
      VV = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      yV = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      pV = /[0-9A-Za-z_]/;

    function ZV(YY) {
      let QY = 0,
        bY = !1;
      for (let lY = YY.length - 1; lY >= 0; lY--) {
        let HY = YY.charCodeAt(lY) - 48;
        bY && (HY *= 2, HY > 9 && (HY -= 9)), QY += HY, bY = !bY
      }
      return QY % 10 == 0
    }

    function fV(YY) {
      let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (cb(YY)) return !1;
      if (Pb(YY)) {
        if (YY = Cb(YY), QY ? vV.test((YY || "").replace(/[- ]/g, "")) : function(YY) {
            let QY;
            for (qV.lastIndex = 0; QY = qV.exec(YY);) {
              const YY = QY[2];
              if (!YY) continue;
              const bY = YY.replace(/[- ]/g, "");
              for (let QY = 0; bY.length > QY; QY++)
                for (const YY of BV) {
                  const lY = QY + YY;
                  if (bY.length >= lY) {
                    const YY = bY.slice(QY, lY);
                    if (vV.test(YY) && ZV(YY)) return !0
                  }
                }
            }
            return !1
          }(YY)) return !1;
        if (QY ? VV.test(YY) : function(YY) {
            let QY;
            for (yV.lastIndex = 0; QY = yV.exec(YY);) {
              const YY = QY[1],
                bY = QY[3];
              if (!(YY && bY && pV.test(YY) && pV.test(bY))) return !0
            }
            return !1
          }(YY)) return !1
      }
      return !0
    }

    function CV(YY) {
      let QY = OB(YY);
      return QY = `${QY} ${oV(YY)}`.trim(), fV(QY) ? QY : ""
    }

    function oV(YY) {
      let QY = "";
      return YY && YY.childNodes && YY.childNodes.length && Eq(YY.childNodes, (function(YY) {
        var bY;
        if (YY && "span" === (null === (bY = YY.tagName) || void 0 === bY ? void 0 : bY.toLowerCase())) try {
          const bY = OB(YY);
          QY = `${QY} ${bY}`.trim(), YY.childNodes && YY.childNodes.length && (QY = `${QY} ${oV(YY)}`.trim())
        } catch (YY) {
          Oq.error("[AutoCapture]", YY)
        }
      })), QY
    }

    function FV(YY) {
      return YY.replace(/"|\\"/g, '\\"')
    }

    function xV(YY) {
      const QY = YY.attr__class;
      if (QY) return Db(QY) ? QY : gB(QY)
    }
    const KV = Wq("[Dead Clicks]"),
      eV = () => !0,
      DV = YY => {
        var QY;
        const bY = !!(null === (QY = YY.instance.persistence) || void 0 === QY ? void 0 : QY.get_property(UY)),
          lY = YY.instance.config.capture_dead_clicks;
        return db(lY) ? lY : !!Ab(lY) || bY
      };
    var GV = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(YY, QY, bY) {
        this.instance = YY, this.isEnabled = QY, this.onCapture = bY, this.startIfEnabledOrStop()
      }
      onRemoteConfig(YY) {
        if (!YY.ok) return;
        const QY = YY.config;
        "captureDeadClicks" in QY && (this.instance.persistence && this.instance.persistence.register({
          [UY]: QY.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(YY) {
        var QY, bY, lY;
        (null === (QY = Bb.__PosthogExtensions__) || void 0 === QY ? void 0 : QY.initDeadClicksAutocapture) ? YY(): null === (bY = Bb.__PosthogExtensions__) || void 0 === bY || null === (lY = bY.loadExternalDependency) || void 0 === lY || lY.call(bY, this.instance, "dead-clicks-autocapture", (QY => {
          QY ? KV.error("failed to load script", QY) : YY()
        }))
      }
      _start() {
        var YY;
        if (kQ) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (YY = Bb.__PosthogExtensions__) || void 0 === YY ? void 0 : YY.initDeadClicksAutocapture)) {
            const YY = Ab(this.instance.config.capture_dead_clicks) ? eH({}, this.instance.config.capture_dead_clicks) : {};
            YY.__onCapture = this.onCapture, this.onCapture && (YY.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Bb.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, YY), this._lazyLoadedDeadClicksAutocapture.start(kQ), KV.info("starting...")
          }
        } else KV.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, KV.info("stopping..."))
      }
    };
    const AV = Wq("[SegmentIntegration]");

    function LV(YY, QY) {
      let bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const lY = YY.config.segment;
      if (!lY) return QY();
      const {
        analytics: HY,
        filterProperties: vY
      } = (YY => Gb(YY.register))(qY = lY) ? {
        analytics: qY
      } : qY;
      var qY;
      ! function(YY, QY, bY, lY) {
        const HY = QY => {
            const HY = () => QY.anonymousId() || bB();
            YY.config.get_device_id = HY, lY && QY.id() && (YY.register({
              distinct_id: QY.id(),
              $device_id: HY()
            }), YY.persistence.set_property(eQ, IQ)), bY(lY ? void 0 : QY.anonymousId() || void 0)
          },
          vY = QY.user();
        "then" in vY && Gb(vY.then) ? vY.then(HY) : HY(vY)
      }(YY, HY, (bY => {
        HY.register(function(YY, QY) {
          let {
            filterProperties: bY
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || AV.warn("This browser does not have Promise support, and can not use the segment integration");
          const lY = (lY, HY) => {
            if (!HY) return lY;
            const vY = !!QY && lY.event.anonymousId === QY && !lY.event.userId;
            vY || lY.event.userId || lY.event.anonymousId === YY.get_distinct_id() || (AV.info("No userId set, resetting PostHog"), YY.reset()), vY || (QY = void 0), lY.event.userId && lY.event.userId !== YY.get_distinct_id() && (AV.info("UserId set, identifying with PostHog"), YY.identify(lY.event.userId));
            let qY = YY.calculateEventProperties(HY, lY.event.properties);
            if (!cb(bY)) {
              const YY = lY.event.properties || {},
                QY = {};
              for (const bY of Object.keys(qY)) Kb.call(YY, bY) || (QY[bY] = qY[bY]);
              const HY = ((YY, QY) => {
                const bY = Db(YY) ? YY : [YY];
                let lY = eH({}, QY);
                for (const HY of bY) try {
                  if (lY = HY(lY), cb(lY)) return null
                } catch (YY) {
                  return AV.error("Error in Segment filterProperties:", YY), null
                }
                return lY
              })(bY, QY);
              if (cb(HY)) return lY;
              qY = HY
            }
            return lY.event.properties = Object.assign({}, qY, lY.event.properties), lY
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: YY => lY(YY, YY.event.event),
            page: YY => lY(YY, MQ),
            identify: YY => lY(YY, XQ),
            screen: YY => lY(YY, "$screen")
          }
        }(YY, bY, {
          filterProperties: vY
        })).then((() => {
          QY()
        }), (YY => {
          AV.error("Failed to register the Segment integration", YY), QY()
        }))
      }), bY)
    }
    const mV = "posthog-js";

    function PV(YY) {
      let {
        organization: QY,
        projectId: bY,
        prefix: lY,
        severityAllowList: HY = ["error"],
        sendExceptionsToPostHog: vY = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return qY => {
        var BY, VY, yY, pY, ZY;
        if ("*" !== HY && !HY.includes(qY.level) || !YY.__loaded) return qY;
        qY.tags || (qY.tags = {});
        const fY = YY.requestRouter.endpointFor("ui", `/project/${YY.config.token}/person/${YY.get_distinct_id()}`);
        qY.tags["PostHog Person URL"] = fY, YY.sessionRecordingStarted() && (qY.tags["PostHog Recording URL"] = YY.get_session_replay_url({
          withTimestamp: !0
        }));
        const CY = (null === (BY = qY.exception) || void 0 === BY ? void 0 : BY.values) || [],
          oY = CY.map((YY => eH(eH({}, YY), {}, {
            stacktrace: YY.stacktrace ? eH(eH({}, YY.stacktrace), {}, {
              type: "raw",
              frames: (YY.stacktrace.frames || []).map((YY => eH(eH({}, YY), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          FY = {
            $exception_message: (null === (VY = CY[0]) || void 0 === VY ? void 0 : VY.value) || qY.message,
            $exception_type: null === (yY = CY[0]) || void 0 === yY ? void 0 : yY.type,
            $exception_level: qY.level,
            $exception_list: oY,
            $sentry_event_id: qY.event_id,
            $sentry_exception: qY.exception,
            $sentry_exception_message: (null === (pY = CY[0]) || void 0 === pY ? void 0 : pY.value) || qY.message,
            $sentry_exception_type: null === (ZY = CY[0]) || void 0 === ZY ? void 0 : ZY.type,
            $sentry_tags: qY.tags
          };
        var xY;
        return QY && bY && (FY.$sentry_url = (lY || "https://sentry.io/organizations/") + QY + "/issues/?project=" + bY + "&query=" + qY.event_id), vY && (null === (xY = YY.exceptions) || void 0 === xY || xY.sendExceptionEvent(FY)), qY
      }
    }
    var rV = class {
        constructor(YY, QY, bY, lY, HY, vY) {
          this.name = mV, this.setupOnce = function(qY) {
            qY(PV(YY, {
              organization: QY,
              projectId: bY,
              prefix: lY,
              severityAllowList: HY,
              sendExceptionsToPostHog: null == vY || vY
            }))
          }
        }
      },
      jV = class {
        constructor(YY) {
          this._onSessionIdChange = (YY, QY, bY) => {
            bY && (bY.noSessionId || bY.activityTimeout || bY.sessionPastMaximumLength || bY.crossTabAdoption) && (Oq.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: YY,
              changeReason: bY
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = YY, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var YY;
          this._unsubscribeSessionId = null === (YY = this._instance.sessionManager) || void 0 === YY ? void 0 : YY.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var YY;
          null === (YY = this._unsubscribeSessionId) || void 0 === YY || YY.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(YY, QY) {
          var bY;
          const lY = this._previousPageViewProperties(YY, QY);
          return this._currentPageview = {
            pathname: null !== (bY = null == RQ ? void 0 : RQ.location.pathname) && void 0 !== bY ? bY : "",
            pageViewId: QY,
            timestamp: YY
          }, this._instance.scrollManager.resetContext(), lY
        }
        doPageLeave(YY) {
          var QY;
          return this._previousPageViewProperties(YY, null === (QY = this._currentPageview) || void 0 === QY ? void 0 : QY.pageViewId)
        }
        doEvent() {
          var YY;
          return {
            $pageview_id: null === (YY = this._currentPageview) || void 0 === YY ? void 0 : YY.pageViewId
          }
        }
        _previousPageViewProperties(YY, QY) {
          const bY = this._currentPageview;
          if (!bY) return {
            $pageview_id: QY
          };
          let lY = {
            $pageview_id: QY,
            $prev_pageview_id: bY.pageViewId
          };
          const HY = this._instance.scrollManager.getContext();
          if (HY && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: YY,
              lastScrollY: QY,
              maxScrollY: bY,
              maxContentHeight: vY,
              lastContentY: qY,
              maxContentY: BY
            } = HY;
            if (!(mb(YY) || mb(QY) || mb(bY) || mb(vY) || mb(qY) || mb(BY))) {
              YY = Math.ceil(YY), QY = Math.ceil(QY), bY = Math.ceil(bY), vY = Math.ceil(vY), qY = Math.ceil(qY), BY = Math.ceil(BY);
              const HY = YY > 1 ? Xb(QY / YY, 0, 1, Oq) : 1,
                VY = YY > 1 ? Xb(bY / YY, 0, 1, Oq) : 1,
                yY = vY > 1 ? Xb(qY / vY, 0, 1, Oq) : 1,
                pY = vY > 1 ? Xb(BY / vY, 0, 1, Oq) : 1;
              lY = Uq(lY, {
                $prev_pageview_last_scroll: QY,
                $prev_pageview_last_scroll_percentage: HY,
                $prev_pageview_max_scroll: bY,
                $prev_pageview_max_scroll_percentage: VY,
                $prev_pageview_last_content: qY,
                $prev_pageview_last_content_percentage: yY,
                $prev_pageview_max_content: BY,
                $prev_pageview_max_content_percentage: pY
              })
            }
          }
          return bY.pathname && (lY.$prev_pageview_pathname = bY.pathname), bY.timestamp && (lY.$prev_pageview_duration = (YY.getTime() - bY.timestamp.getTime()) / 1e3), lY
        }
      };
    const cV = ["flags", "surveys"],
      hV = {
        [LY]: {
          exposure: "hidden"
        },
        [jY]: {
          exposure: "hidden"
        },
        [cY]: {
          exposure: "hidden"
        },
        [zY]: {
          exposure: "hidden"
        },
        [wY]: {
          exposure: "hidden"
        },
        [gY]: {
          exposure: "hidden"
        },
        [iY]: {
          exposure: "event"
        },
        [uY]: {
          exposure: "hidden"
        },
        [IY]: {
          exposure: "hidden"
        },
        [OY]: {
          exposure: "event"
        },
        [WY]: {
          exposure: "hidden"
        },
        [tY]: {
          exposure: "event"
        },
        [EY]: {
          exposure: "event"
        },
        [UY]: {
          exposure: "event"
        },
        [NY]: {
          exposure: "hidden"
        },
        [sY]: {
          exposure: "event"
        },
        [nY]: {
          exposure: "hidden"
        },
        [MY]: {
          exposure: "hidden"
        },
        [JY]: {
          exposure: "hidden"
        },
        [kY]: {
          exposure: "event"
        },
        [aY]: {
          exposure: "event",
          shouldSkipFromEventProperties: YY => jb(YY)
        },
        [YQ]: {
          exposure: "event"
        },
        [QQ]: {
          exposure: "event"
        },
        [bQ]: {
          exposure: "event"
        },
        [lQ]: {
          exposure: "event"
        },
        [HQ]: {
          exposure: "hidden"
        },
        [CY]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [BY]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [qY]: {
          exposure: "hidden"
        },
        [VY]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [eY]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ZY]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [fY]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [DY]: {
          exposure: "hidden"
        },
        [GY]: {
          exposure: "hidden"
        },
        [FY]: {
          exposure: "hidden"
        },
        [oY]: {
          exposure: "hidden"
        },
        [qQ]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [BQ]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [VQ]: {
          exposure: "event"
        },
        [yQ]: {
          exposure: "hidden"
        },
        [pQ]: {
          exposure: "hidden"
        },
        [ZQ]: {
          exposure: "hidden"
        },
        [fQ]: {
          exposure: "hidden"
        },
        [CQ]: {
          exposure: "hidden"
        },
        [oQ]: {
          exposure: "event"
        },
        [FQ]: {
          exposure: "event"
        },
        [xQ]: {
          exposure: "event"
        },
        [KQ]: {
          exposure: "event"
        },
        [xY]: {
          exposure: "hidden"
        },
        [KY]: {
          exposure: "hidden"
        },
        [vQ]: {
          exposure: "event"
        },
        [yY]: {
          exposure: "hidden"
        },
        [pY]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [eQ]: {
          exposure: "hidden"
        },
        [DQ]: {
          exposure: "hidden"
        },
        [GQ]: {
          exposure: "hidden"
        },
        [AQ]: {
          exposure: "hidden"
        },
        [LQ]: {
          exposure: "hidden"
        },
        [mQ]: {
          exposure: "hidden"
        },
        [PQ]: {
          exposure: "hidden"
        },
        [XY]: {
          exposure: "event"
        },
        [TY]: {
          exposure: "event"
        },
        [RY]: {
          exposure: "event"
        },
        [SY]: {
          exposure: "event"
        },
        [cQ]: {
          exposure: "event"
        },
        [hQ]: {
          exposure: "event"
        },
        [wQ]: {
          exposure: "hidden"
        },
        [dQ]: {
          exposure: "hidden"
        },
        [gQ]: {
          exposure: "hidden"
        },
        [zQ]: {
          exposure: "hidden"
        },
        [iQ]: {
          exposure: "hidden"
        },
        [uQ]: {
          exposure: "hidden"
        },
        [OQ]: {
          exposure: "hidden"
        },
        [WQ]: {
          exposure: "hidden"
        },
        [tQ]: {
          exposure: "hidden"
        },
        [EQ]: {
          exposure: "event"
        }
      },
      wV = [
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
      dV = YY => {
        const QY = hV[YY];
        if (QY) return QY;
        for (const [bY, lY] of wV)
          if (0 === YY.indexOf(bY)) return lY
      };

    function gV() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (lY) {
        return
      }
    }
    const zV = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (lY) {
          return !1
        }
      },
      iV = (YY, QY) => YY >= QY && zV(),
      uV = (YY, QY, bY, lY) => {
        if (0 === YY) {
          if (zV()) {
            const YY = QY + 1;
            return YY === bY && lY(), YY
          }
          return QY
        }
        return 0
      },
      OV = (YY, QY) => {
        try {
          let bY;
          return JSON.stringify(YY, ((YY, QY) => {
            var lY;
            return Ob(QY) ? (null !== (lY = bY) && void 0 !== lY || (bY = new WeakMap), bY.has(QY) || bY.set(QY, nq(QY)), bY.get(QY)) : "bigint" == typeof QY ? QY.toString() : QY
          }), QY)
        } catch (QY) {
          return Fb(YY)
        }
      },
      WV = YY => {
        const QY = null == kQ ? void 0 : kQ.createElement("a");
        return mb(QY) ? null : (QY.href = YY, QY)
      },
      tV = function(YY, QY) {
        const bY = ((YY.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let lY;
        for (let HY = 0; bY.length > HY; HY++) {
          const YY = bY[HY].split("=");
          if (YY[0] === QY) {
            lY = YY;
            break
          }
        }
        if (!Db(lY) || 2 > lY.length) return "";
        {
          let YY = lY[1];
          try {
            YY = decodeURIComponent(YY)
          } catch (QY) {
            Oq.error("Skipping decoding for malformed query param: " + YY)
          }
          return YY.replace(/\+/g, " ")
        }
      },
      EV = function(YY, QY, bY) {
        if (!YY || !QY || !QY.length) return YY;
        const lY = YY.split("#"),
          HY = lY[1],
          vY = (lY[0] || "").split("?"),
          qY = vY[1],
          BY = vY[0],
          VY = (qY || "").split("&"),
          yY = [];
        for (let ZY = 0; VY.length > ZY; ZY++) {
          const YY = VY[ZY].split("=");
          Db(YY) && (QY.includes(YY[0]) ? yY.push(YY[0] + "=" + bY) : yY.push(VY[ZY]))
        }
        let pY = BY;
        return null != qY && (pY += "?" + yY.join("&")), null != HY && (pY += "#" + HY), pY
      },
      UV = function(YY, QY) {
        const bY = YY.match(new RegExp(QY + "=([^&]*)"));
        return bY ? bY[1] : null
      },
      NV = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      IV = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...NV],
      sV = "<masked>",
      nV = ["li_fat_id"];

    function MV(YY, QY, bY) {
      if (!kQ) return {};
      const lY = QY ? [...NV, ...bY || []] : [],
        HY = aV(EV(kQ.URL, lY, sV), YY),
        vY = function() {
          const YY = {};
          return Eq(nV, (function(QY) {
            const bY = Rq(QY);
            YY[QY] = bY || null
          })), YY
        }();
      return Uq(vY, HY)
    }

    function aV(YY, QY) {
      const bY = IV.concat(QY || []),
        lY = {};
      return Eq(bY, (function(QY) {
        const bY = tV(YY, QY);
        lY[QY] = bY || null
      })), lY
    }

    function XV(YY) {
      const QY = function(YY) {
          return YY ? 0 === YY.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === YY.search("https?://(.*)bing.com") ? "bing" : 0 === YY.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === YY.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(YY),
        bY = "yahoo" != QY ? "q" : "p",
        lY = {};
      if (!jb(QY)) {
        lY.$search_engine = QY;
        const YY = kQ ? tV(kQ.referrer, bY) : "";
        YY.length && (lY.ph_keyword = YY)
      }
      return lY
    }

    function TV() {
      return navigator.language || navigator.userLanguage
    }

    function RV() {
      const YY = TV();
      return "string" == typeof YY ? YY.split("-")[0] : void 0
    }
    const SV = "$direct";

    function JV() {
      return (null == kQ ? void 0 : kQ.referrer) || SV
    }

    function kV(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const lY = YY ? [...NV, ...QY || []] : [],
        HY = bY ? pH(null == Yb ? void 0 : Yb.href) : null == Yb ? void 0 : Yb.href,
        vY = null == HY ? void 0 : HY.substring(0, 1e3);
      return {
        r: JV().substring(0, 1e3),
        u: vY ? EV(vY, lY, sV) : void 0
      }
    }

    function Yy(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var bY;
      const {
        r: lY,
        u: HY
      } = YY, vY = QY ? pH(HY) : HY, qY = {
        $referrer: lY,
        $referring_domain: null == lY ? void 0 : lY == SV ? SV : null === (bY = WV(lY)) || void 0 === bY ? void 0 : bY.host
      };
      if (vY) {
        qY.$current_url = vY;
        const YY = WV(vY);
        qY.$host = null == YY ? void 0 : YY.host, qY.$pathname = null == YY ? void 0 : YY.pathname;
        const QY = aV(vY);
        Uq(qY, QY)
      }
      if (lY) {
        const YY = XV(lY);
        Uq(qY, YY)
      }
      return qY
    }

    function Qy() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (lY) {
        return
      }
    }
    const by = {
        flags: pY,
        surveys: BQ
      },
      ly = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Hy = YY => `${YY}_cookie_identity_change_pending`,
      vy = YY => {
        let QY = "",
          bY = 0;
        for (const lY of YY) {
          const YY = encodeURIComponent(JSON.stringify(lY).slice(1, -1)).length;
          if (bY + YY > 1e3) break;
          QY += lY, bY += YY
        }
        return QY
      },
      qy = "main",
      By = [CY, BY, VY, eY, ZY, pY, fY, FY],
      Vy = YY => -1 !== By.indexOf(YY),
      yy = [wY, gY],
      py = YY => -1 !== yy.indexOf(YY),
      Zy = (YY, QY) => {
        try {
          return JSON.stringify(YY) === JSON.stringify(QY)
        } catch (vY) {
          return YY === QY
        }
      },
      fy = YY => {
        if (!YY) return {};
        const QY = JSON.parse(YY);
        return Ab(QY) ? QY : {}
      },
      Cy = (YY, QY) => {
        Eq(YY, ((bY, lY) => {
          const HY = dV(lY);
          HY && "event" !== HY.exposure || {}.hasOwnProperty.call(QY, lY) || delete YY[lY]
        }))
      };
    var oy = class {
      constructor(YY, QY) {
        let bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !YY.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = YY, this._ownsSplitStorage = bY, this.props = {}, this._campaign_params_url = void 0, this._name = (YY => {
            let QY = "";
            return YY.token && (QY = YY.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), YY.persistence_name ? "ph_" + YY.persistence_name : "ph_" + QY + "_posthog"
          })(YY), this._disabled = YY.disable_persistence || !!QY, this.zHY = this._buildStorage(YY), this._splitStorage = this._resolveSplitStorage(YY), this.load(lY), this._markLoadedCrossTabFeatureFlagChangesPending(), YY.debug && Oq.info("Persistence loaded", YY.persistence, eH({}, this.props)), this.update_config(YY, YY, QY), this.save(), RQ) {
          const YY = () => this.flush();
          Xq(RQ, "beforeunload", YY, {
            capture: !1
          }), Xq(RQ, "pagehide", YY, {
            capture: !1
          }), this._onStorage = YY => {
            if (this._splitStorageEligible && (!YY.storageArea || YY.storageArea === (null == RQ ? void 0 : RQ.localStorage)) && YY.key)
              if (YY.key !== this._name) {
                if (this._splitStorage) {
                  const QY = cV.find((QY => YY.key === this._groupEntryName(QY)));
                  QY && this._syncCrossTabFeatureFlagProperties(YY.key, QY)
                }
              } else this._syncCrossTabFeatureFlagProperties(YY.key, qy)
          }, Xq(RQ, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(YY) {
        Object.entries(YY).forEach((YY => {
          let [QY, bY] = YY;
          const lY = this._pendingCrossTabFeatureFlagChanges.get(QY);
          if (!Vy(QY) || !0 === lY) return;
          if (!0 === bY) return void this._setCrossTabFeatureFlagChangesPending(QY, !0);
          const HY = new Set(lY || []);
          bY.forEach((YY => HY.add(YY))), HY.size && this._setCrossTabFeatureFlagChangesPending(QY, HY)
        }))
      }
      onCrossTabFeatureFlagChange(YY) {
        return this._crossTabFeatureFlagHandlers.add(YY), () => this._crossTabFeatureFlagHandlers.delete(YY)
      }
      destroy() {
        this._onStorage && RQ && (RQ.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(YY, QY) {
        let bY, lY, HY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (lY = yB._get(YY), jb(lY)) {
            const YY = this._slotWriteState(QY);
            return YY.storageValue = null, QY !== qy && (YY.persisted = !1), !1
          }
          bY = fy(lY)
        } catch (YY) {
          return !1
        }
        const vY = QY === qy ? bY : yB._parse(this._name);
        if (vY && this._hasCrossTabFeatureFlagIdentityMismatch(vY)) return !1;
        const qY = this._mergeCrossTabFeatureFlagProperties(bY, QY, HY);
        return QY === qy && this._splitStorage && !Zy(this._partitionProps().main, bY) || this._rememberCrossTabStorageFingerprint(bY, QY, !0, lY), qY
      }
      _hasCrossTabFeatureFlagIdentityMismatch(YY) {
        const QY = this.props[mY],
          bY = YY[mY];
        return !mb(QY) && !mb(bY) && QY !== bY
      }
      _rememberCrossTabStorageFingerprint(YY, QY, bY, lY) {
        const HY = this._slotWriteState(QY);
        HY.storageValue = lY, QY !== qy && (HY.persisted = bY);
        try {
          HY.fingerprint = this._entryFingerprint(YY, QY)
        } catch (YY) {
          HY.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(YY, QY, bY) {
        let lY = !1;
        return By.forEach((bY => {
          var HY;
          const vY = null === (HY = dV(bY)) || void 0 === HY ? void 0 : HY.storageGroup;
          if (QY === qy && this._splitStorage && vY || QY !== qy && vY !== QY) return;
          const qY = bY in YY,
            BY = this._mergePendingCrossTabFeatureFlagChanges(bY, qY ? YY[bY] : void 0),
            VY = this._pendingCrossTabFeatureFlagChanges.has(bY) ? bY in this.props : qY;
          VY === bY in this.props && Zy(BY, this.props[bY]) || (VY ? this._setProp(bY, BY, !1) : this._deleteProp(bY, !1), lY = !0)
        })), lY && bY && this._crossTabFeatureFlagHandlers.forEach((YY => YY())), lY
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const YY = yB._get(this._name),
            QY = this._slotWriteState(qy);
          let bY, lY = !1,
            HY = !1;
          if (YY !== QY.storageValue)
            if (jb(YY)) QY.storageValue = null;
            else {
              if (bY = fy(YY), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(bY), this._crossTabFeatureFlagIdentityMismatch) return !1;
              HY = this._mergeCrossTabFeatureFlagProperties(bY, qy, !1), !this._splitStorage || Zy(this._partitionProps().main, bY) ? this._rememberCrossTabStorageFingerprint(bY, qy, !0, YY) : QY.storageValue = YY, lY = !0
            } return this._splitStorage && cV.forEach((YY => {
            const QY = yB._get(this._groupEntryName(YY)),
              vY = this._slotWriteState(YY),
              qY = bY || {},
              BY = lY && By.some((QY => {
                var bY;
                return (null === (bY = dV(QY)) || void 0 === bY ? void 0 : bY.storageGroup) === YY && QY in qY
              }));
            if (QY === vY.storageValue && !BY) return;
            if (jb(QY)) return vY.storageValue = null, vY.persisted = !1, void(BY && (HY = this._mergeCrossTabFeatureFlagProperties(qY, YY, !1) || HY));
            const VY = fy(QY);
            HY = this._mergeCrossTabFeatureFlagProperties(VY, YY, !1) || HY, this._rememberCrossTabStorageFingerprint(VY, YY, !0, QY)
          })), HY
        } catch (lY) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(YY, QY) {
        this._pendingCrossTabFeatureFlagChanges.set(YY, QY);
        const bY = dV(YY);
        (null == bY ? void 0 : bY.volatile) || (this._slotWriteState((this._splitStorage ? null == bY ? void 0 : bY.storageGroup : void 0) || qy).fingerprint = void 0, this._markGroupDirty(YY))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        By.forEach((YY => this._pendingCrossTabFeatureFlagChanges.set(YY, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const YY = yB._get(this._name),
            QY = fy(YY);
          this._slotWriteState(qy).storageValue = YY, By.forEach((YY => {
            var bY;
            const lY = this._splitStorage ? null === (bY = dV(YY)) || void 0 === bY ? void 0 : bY.storageGroup : void 0,
              HY = lY ? yB._get(this._groupEntryName(lY)) : null;
            if (lY) {
              const YY = this._slotWriteState(lY);
              YY.storageValue = HY, YY.persisted = !jb(HY)
            }
            const vY = lY && !jb(HY) ? fy(HY) : QY;
            YY in this.props ? this._markPendingCrossTabFeatureFlagChanges(YY, vY[YY], this.props[YY]) : YY in vY && this._setCrossTabFeatureFlagChangesPending(YY, !0)
          }))
        } catch (lY) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(YY, QY) {
        const bY = this._pendingCrossTabFeatureFlagChanges.get(YY);
        if (!bY) return QY;
        if (!0 === bY) return this.props[YY];
        if ("$active_feature_flags" === YY) {
          const lY = new Set(Db(QY) ? QY : []),
            HY = new Set(Db(this.props[YY]) ? this.props[YY] : []);
          return bY.forEach((YY => HY.has(YY) ? lY.add(YY) : lY.delete(YY))), Array.from(lY)
        }
        const lY = Ab(QY) ? eH({}, QY) : {},
          HY = Ab(this.props[YY]) ? this.props[YY] : {};
        return bY.forEach((YY => {
          YY in HY ? lY[YY] = HY[YY] : delete lY[YY]
        })), lY
      }
      _markPendingCrossTabFeatureFlagChanges(YY, QY, bY) {
        if (!Vy(YY)) return;
        const lY = this._pendingCrossTabFeatureFlagChanges.get(YY);
        if (!0 === lY) return;
        let HY = QY;
        if (this._splitStorageEligible) try {
          var vY;
          const QY = this._splitStorage ? null === (vY = dV(YY)) || void 0 === vY ? void 0 : vY.storageGroup : void 0,
            bY = QY ? this._groupEntryName(QY) : this._name;
          HY = fy(yB._get(bY))[YY]
        } catch (YY) {}
        const qY = new Set(lY || []);
        if ("$active_feature_flags" === YY) {
          if (!mb(QY) && !Db(QY) || !mb(HY) && !Db(HY) || !Db(bY)) return void this._setCrossTabFeatureFlagChangesPending(YY, !0);
          const lY = new Set(QY || []),
            vY = new Set(HY || []),
            BY = new Set(bY);
          new Set([...lY, ...BY]).forEach((YY => {
            lY.has(YY) !== BY.has(YY) && qY.add(YY)
          })), qY.forEach((YY => {
            vY.has(YY) === BY.has(YY) && qY.delete(YY)
          }))
        } else {
          if (!Ab(bY)) return void(Zy(HY, bY) ? this._pendingCrossTabFeatureFlagChanges.delete(YY) : this._setCrossTabFeatureFlagChangesPending(YY, !0));
          {
            if (!mb(QY) && !Ab(QY) || mb(QY) && Lb(bY) && mb(HY)) return void this._setCrossTabFeatureFlagChangesPending(YY, !0);
            const lY = Ab(QY) ? QY : {},
              vY = Ab(HY) ? HY : {};
            new Set([...Object.keys(lY), ...Object.keys(bY)]).forEach((YY => {
              YY in lY == YY in bY && Zy(lY[YY], bY[YY]) || qY.add(YY)
            })), qY.forEach((YY => {
              YY in vY == YY in bY && Zy(vY[YY], bY[YY]) && qY.delete(YY)
            }))
          }
        }
        qY.size ? this._setCrossTabFeatureFlagChangesPending(YY, qY) : this._pendingCrossTabFeatureFlagChanges.delete(YY)
      }
      _saveDebounceMs() {
        var YY;
        const QY = null === (YY = this._config) || void 0 === YY ? void 0 : YY.persistence_save_debounce_ms;
        return hb(QY) && QY > 0 ? QY : 0
      }
      _rememberCurrentCookieProperties(YY) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (YY) try {
            const QY = FB(YY, this._config.cookie_persisted_properties || []),
              bY = KB(QY, this._config.cookie_persisted_properties || []),
              lY = JSON.stringify(QY) + "|" + JSON.stringify(bY),
              HY = BB._get(this._name) || void 0;
            HY && DB(this._name, HY) === lY && (this._lastSeenCookiePropertiesFingerprint = lY, this._lastSeenMainCookieValue = HY)
          } catch (YY) {} else try {
            const YY = BB._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = YY ? DB(this._name, YY) : void 0, this._lastSeenMainCookieValue = YY
          } catch (YY) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(YY) {
        let QY, bY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !bY || this._cookieSyncSuppressed || !YY.cookieWinsOnConflict || "localstorage+cookie" !== YY.persistence.toLowerCase()) return !1;
        try {
          QY = BB._get(this._name) || void 0
        } catch (YY) {}
        if (!QY || QY === this._lastSeenMainCookieValue) return !1;
        const lY = DB(this._name, QY);
        let HY;
        try {
          HY = oB(JSON.parse(QY))
        } catch (YY) {
          return !1
        }
        if ((BB._get(this._name) || void 0) !== QY) return !1;
        this._lastSeenCookiePropertiesFingerprint = lY, this._lastSeenMainCookieValue = QY;
        const vY = eB(this._name, QY),
          qY = [...ZB, ...vY.properties],
          fY = {};
        if (Object.keys(HY).forEach((YY => {
            const QY = HY[YY];
            (mb(QY) || jb(QY) || "" === QY || "$user_state" === YY && "anonymous" !== QY && "identified" !== QY) && (fY[YY] = !0, delete HY[YY])
          })), Lb(HY)) return !1;
        const KY = "distinct_id" in HY || "anonymous" === HY.$user_state || "identified" === HY.$user_state,
          DY = this.props,
          GY = DY[mY],
          AY = DY[eQ],
          LY = Uq({}, DY);
        [...ZB, ...YY.cookie_persisted_properties || []].forEach((YY => {
          if (-1 !== qY.indexOf(YY) && !(YY in HY) && !fY[YY] && (KY || "distinct_id" !== YY && "$user_state" !== YY)) {
            const QY = LY[YY];
            (vY.isValid || -1 === ZB.indexOf(YY) || !1 !== QY && 0 !== QY) && delete LY[YY]
          }
        })), this.props = Uq(LY, HY), By.forEach((YY => {
          const QY = YY in this.props;
          YY in DY === QY && Zy(DY[YY], this.props[YY]) || (QY ? this._markPendingCrossTabFeatureFlagChanges(YY, DY[YY], this.props[YY]) : this._setCrossTabFeatureFlagChangesPending(YY, !0))
        })), !KY || "$user_state" in HY || "$user_state" in this.props || this._setProp(eQ, NQ);
        const PY = this.props[mY],
          rY = this.props[eQ];
        return !KY || PY === GY && rY === AY || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, mB._set(Hy(this._name), !0), this._deleteProp(FY), this._deleteProp(BY), this._deleteProp(CY), this._deleteProp(VY), this._deleteProp(eY), this._deleteProp(ZY), this._deleteProp(pY), this._deleteProp(yY), this._deleteProp(xY), "anonymous" !== rY || "identified" !== AY && "anonymous" !== HY.$user_state && (mb(GY) || PY === GY) || (Cy(this.props, HY), this._deleteProp(oY)), "identified" === rY ? this.props.$user_id = PY : delete this.props.$user_id, this._deleteProp(jY)), !0
      }
      consumeCookieIdentityChange() {
        const YY = Hy(this._name),
          QY = this._cookieIdentityChangePending || !!mB._get(YY);
        return this._cookieIdentityChangePending = !1, QY && mB._remove(YY), QY
      }
      _beginCookieSyncSuppression() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !YY || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (mb(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[qy], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          YY ? this._publishSuppressedCookieSnapshot() : mb(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(YY) {
        -1 === ly.indexOf(YY.persistence.toLowerCase()) && (Oq.critical("Unknown persistence type " + YY.persistence + "; falling back to localStorage+cookie"), YY.persistence = "localStorage+cookie");
        const QY = function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const lY = [...ZB, ...YY];
          return eH(eH({}, yB), {}, {
            _parse(YY) {
              try {
                let vY, qY = {};
                try {
                  vY = BB._get(YY) || void 0, qY = vY ? oB(JSON.parse(vY)) : {}
                } catch (YY) {}
                const BY = JSON.parse(yB._get(YY) || "{}");
                let VY;
                if (QY) {
                  const QY = eB(YY, vY),
                    bY = [...ZB, ...QY.properties],
                    yY = {};
                  Object.keys(qY).forEach((YY => {
                    const QY = qY[YY];
                    jb(QY) || "" === QY || "$user_state" === YY && "anonymous" !== QY && "identified" !== QY || (yY[YY] = QY)
                  }));
                  const pY = "distinct_id" in yY || "anonymous" === yY.$user_state || "identified" === yY.$user_state;
                  if (Object.keys(yY).length > 0) {
                    var HY;
                    const YY = BY[mY],
                      vY = null !== (HY = BY.$user_state) && void 0 !== HY ? HY : NQ;
                    lY.forEach((YY => {
                      if (-1 !== bY.indexOf(YY) && !(YY in qY) && (pY || "distinct_id" !== YY && "$user_state" !== YY)) {
                        const bY = BY[YY];
                        (QY.isValid || -1 === ZB.indexOf(YY) || !1 !== bY && 0 !== bY) && delete BY[YY]
                      }
                    })), !pY || "$user_state" in qY || "$user_state" in BY || (BY[eQ] = NQ), !pY || ("distinct_id" in yY ? yY[mY] : BY[mY]) === YY && ("$user_state" in yY ? yY[eQ] : BY[eQ]) === vY || (pB.forEach((YY => delete BY[YY])), "identified" === yY.$user_state && "distinct_id" in yY ? BY.$user_id = yY[mY] : delete BY.$user_id, "identified" !== yY.$user_state && (delete BY[vQ], delete BY[oY]), delete BY.__alias)
                  }
                  VY = Uq(BY, yY)
                } else VY = Uq(qY, BY);
                return bY() || yB._set(YY, VY), VY
              } catch (YY) {}
              return null
            },
            _set(bY, lY, HY, vY, qY, BY) {
              const VY = yB._set(bY, lY, void 0, void 0, BY);
              try {
                const yY = FB(lY, YY);
                if (Object.keys(yY).length) {
                  if (QY) {
                    const QY = fB(bY),
                      pY = KB(yY, YY);
                    if (BB._set(QY, pY, HY, vY, qY, BY), BB._get(QY) !== JSON.stringify(pY)) {
                      BB._remove(QY, vY);
                      const YY = FB(lY);
                      return BB._set(bY, YY, HY, vY, qY, BY), VY
                    }
                  }
                  BB._set(bY, yY, HY, vY, qY, BY)
                }
              } catch (YY) {
                yB._error(YY)
              }
              return VY
            },
            _remove(YY, QY) {
              try {
                null == RQ || RQ.localStorage.removeItem(YY), BB._remove(YY, QY), BB._remove(fB(YY), QY)
              } catch (YY) {
                yB._error(YY)
              }
            }
          })
        }(YY.cookie_persisted_properties || [], YY.cookieWinsOnConflict, (() => !!this._disabled));
        let bY, lY = !1,
          HY = !1;
        const vY = YY.persistence.toLowerCase();
        return "localstorage" === vY && yB._is_supported() ? (bY = yB, HY = !0) : "localstorage+cookie" === vY && QY._is_supported() ? (bY = QY, HY = !0, lY = !0) : "sessionstorage" === vY && mB._is_supported() ? bY = mB : "memory" === vY ? bY = AB : "cookie" === vY && BB._is_supported() ? (bY = BB, lY = !0) : QY._is_supported() ? (bY = QY, HY = !0, lY = !0) : BB._is_supported() ? (bY = BB, lY = !0) : bY = AB, this._splitStorageEligible = HY, this._storesIdentityInCookie = lY, bY
      }
      _groupEntryName(YY) {
        return `${this._name}__${YY}`
      }
      _resolveSplitStorage(YY) {
        return this._splitStorageEligible && !!YY.split_storage
      }
      properties() {
        const YY = {};
        return Eq(this.props, ((QY, bY) => {
          const lY = dV(bY);
          if (!lY || "event" === lY.exposure) {
            var HY;
            if (null == lY || null === (HY = lY.shouldSkipFromEventProperties) || void 0 === HY ? void 0 : HY.call(lY, QY)) return;
            YY[bY] = QY
          }
        })), YY
      }
      load() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !YY) return;
        const QY = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          bY = QY ? yB._parse(this._name) : null;
        let lY = {};
        if (QY) try {
          lY = oB(BB._parse(this._name)), Eq(lY, ((YY, QY) => {
            (mb(YY) || jb(YY) || "" === YY) && delete lY[QY]
          }))
        } catch (YY) {}
        const HY = this.zHY._parse(this._name);
        if (HY && (this.props = Uq({}, HY)), this._splitStorage && this._loadGroupEntries(), QY && HY) {
          var vY, qY;
          const YY = null == bY ? void 0 : bY[mY],
            QY = null !== (vY = null == bY ? void 0 : bY.$user_state) && void 0 !== vY ? vY : NQ,
            BY = HY[mY],
            VY = null !== (qY = HY.$user_state) && void 0 !== qY ? qY : NQ;
          if (BY !== YY || VY !== QY) {
            this._cookieIdentityChangePending = !0, this._disabled || mB._set(Hy(this._name), !0);
            const bY = Uq({}, this.props);
            pB.forEach((YY => delete bY[YY])), "anonymous" !== VY || "identified" !== QY && "anonymous" !== lY.$user_state && (mb(YY) || BY === YY) || (Cy(bY, lY), delete bY[oY]), this.props = bY;
            const HY = new Set;
            pB.forEach((YY => {
              var QY;
              const bY = null === (QY = dV(YY)) || void 0 === QY ? void 0 : QY.storageGroup;
              bY && HY.add(bY)
            })), HY.forEach((YY => {
              if (this._disabled) return;
              const QY = {};
              Eq(this.props, ((bY, lY) => {
                var HY;
                (null === (HY = dV(lY)) || void 0 === HY ? void 0 : HY.storageGroup) === YY && (QY[lY] = bY)
              })), Lb(QY) ? (yB._remove(this._groupEntryName(YY)), this._slotState[YY] = {}) : yB._set(this._groupEntryName(YY), QY) && (this._slotState[YY] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(QY, YY)
              })
            }))
          }
        }
        mB._get(Hy(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const YY of cV) {
          const QY = yB._parse(this._groupEntryName(YY));
          if (QY && !Lb(QY)) {
            const bY = this._slotWriteState(YY);
            bY.persisted = !0, this._mainCarriesGroupKey(YY) || (bY.fingerprint = this._entryFingerprint(QY, YY)), this._groupEntryIsStale(YY, QY) || Uq(this.props, QY)
          }
        }
      }
      _mainCarriesGroupKey(YY) {
        return Object.keys(this.props).some((QY => {
          var bY;
          return (null === (bY = dV(QY)) || void 0 === bY ? void 0 : bY.storageGroup) === YY
        }))
      }
      _groupEntryIsStale(YY, QY) {
        const bY = by[YY];
        if (!bY) return !1;
        const lY = QY[bY],
          HY = this.props[bY];
        return hb(lY) && hb(HY) && HY > lY
      }
      refreshKey(YY) {
        var QY;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(YY)) return;
        const bY = this._splitStorage ? null === (QY = dV(YY)) || void 0 === QY ? void 0 : QY.storageGroup : void 0,
          lY = bY ? yB._parse(this._groupEntryName(bY)) : this.zHY._parse(this._name);
        if (lY && YY in lY) this._setProp(YY, lY[YY], !1);
        else {
          if (bY) {
            const QY = this.zHY._parse(this._name);
            if (QY && YY in QY) return void this._setProp(YY, QY[YY], !1)
          }
          this._deleteProp(YY, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const YY = this._saveDebounceMs();
        YY > 0 ? mb(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), YY)) : this._writeNow()
      }
      flush() {
        mb(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !YY) return;
        YY || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || yy.forEach((YY => this.refreshKey(YY))));
        const QY = !YY && !this._storageMigrationInProgress;
        QY || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const bY = !!QY && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Oq.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(bY && this._crossTabFeatureFlagHandlers.forEach((YY => YY())));
        const lY = this._writeEntry(this.zHY, this._name, this.props, qy);
        "written" === lY && this._rememberCurrentCookieProperties(this.props), "failed" !== lY && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), bY && this._crossTabFeatureFlagHandlers.forEach((YY => YY()))
      }
      _writeNowSplit() {
        const {
          main: YY,
          groups: QY
        } = this._partitionProps(), bY = this._writeEntry(this.zHY, this._name, YY, qy);
        "written" === bY && this._rememberCurrentCookieProperties(YY), "failed" !== bY && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), By.forEach((YY => {
          var QY;
          (null === (QY = dV(YY)) || void 0 === QY ? void 0 : QY.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(YY)
        })));
        for (const HY of cV) {
          var lY;
          const YY = QY[HY];
          if (Lb(YY) && !(null === (lY = this._slotState[HY]) || void 0 === lY ? void 0 : lY.persisted)) {
            By.forEach((YY => {
              var QY;
              (null === (QY = dV(YY)) || void 0 === QY ? void 0 : QY.storageGroup) === HY && this._pendingCrossTabFeatureFlagChanges.delete(YY)
            }));
            continue
          }
          const bY = this._writeEntry(yB, this._groupEntryName(HY), YY, HY);
          "failed" !== bY && By.forEach((YY => {
            const QY = dV(YY);
            (null == QY ? void 0 : QY.storageGroup) !== HY || "written" !== bY && QY.volatile || this._pendingCrossTabFeatureFlagChanges.delete(YY)
          }))
        }
      }
      _partitionProps() {
        const YY = {},
          QY = {
            flags: {},
            surveys: {}
          };
        return Eq(this.props, ((bY, lY) => {
          var HY;
          const vY = null === (HY = dV(lY)) || void 0 === HY ? void 0 : HY.storageGroup;
          vY ? QY[vY][lY] = bY : YY[lY] = bY
        })), {
          main: YY,
          groups: QY
        }
      }
      _entryFingerprint(YY, QY) {
        if (QY === qy) return JSON.stringify(YY) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const bY = {};
        return Eq(YY, ((YY, QY) => {
          var lY;
          bY[QY] = (null === (lY = dV(QY)) || void 0 === lY ? void 0 : lY.volatile) ? "__volatile__" : YY
        })), JSON.stringify(bY)
      }
      _writeEntry(YY, QY, bY, lY) {
        const HY = this._slotWriteState(lY);
        if (lY !== qy && !HY.IU && !mb(HY.fingerprint)) return "skipped";
        let vY;
        try {
          if (vY = this._entryFingerprint(bY, lY), vY === HY.fingerprint) return HY.IU = !1, "skipped"
        } catch (YY) {
          vY = void 0
        }
        return YY._set(QY, bY, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (HY.IU = !1, lY !== qy && (HY.persisted = !0), mb(vY) || (HY.fingerprint = vY), this._splitStorageEligible && (HY.storageValue = yB._get(QY)), "written") : (this._config.debug && Oq.warn(`failed to persist storage entry "${QY}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: YY = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), mb(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.zHY._remove(this._name, !1), this.zHY._remove(this._name, !0), !YY && this._ownsSplitStorage)
          for (const QY of cV) yB._remove(this._groupEntryName(QY));
        YY ? delete this._slotState[qy] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(YY, QY, bY) {
        if (Ab(YY)) {
          this.syncCookieProperties(), mb(QY) && (QY = "None"), this._expire_days = mb(bY) ? this._default_expiry : bY;
          let lY = !1;
          if (Eq(YY, ((YY, bY) => {
              this.props.hasOwnProperty(bY) && this.props[bY] !== QY || (this._setProp(bY, YY), lY = !0)
            })), lY) return this.save(), !0
        }
        return !1
      }
      register(YY, QY) {
        if (Ab(YY)) {
          this.syncCookieProperties(), this._expire_days = mb(QY) ? this._default_expiry : QY;
          let bY = !1;
          if (Eq(YY, ((QY, lY) => {
              YY.hasOwnProperty(lY) && (this.props[lY] !== QY || Ab(QY) || Db(QY)) && (this._setProp(lY, QY), bY = !0)
            })), bY) return this.save(), !0
        }
        return !1
      }
      unregister(YY) {
        this.syncCookieProperties();
        const QY = "string" == typeof YY ? [YY] : YY;
        let bY = !1;
        for (const lY of QY) lY in this.props && (this._deleteProp(lY), bY = !0);
        bY && this.save()
      }
      update_campaign_params() {
        const YY = null == kQ ? void 0 : kQ.URL;
        if (YY === this._campaign_params_url) return;
        const QY = MV(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          bY = !Lb(sq(QY));
        return bY && this.register(QY), this._campaign_params_url = YY, bY ? QY : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const YY = null == kQ ? void 0 : kQ.referrer;
          return YY ? XV(YY) : {}
        }())
      }
      update_referrer_info() {
        var YY;
        this.register_once({
          $referrer: JV(),
          $referring_domain: (null == kQ ? void 0 : kQ.referrer) && (null === (YY = WV(kQ.referrer)) || void 0 === YY ? void 0 : YY.host) || SV
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const YY = kV(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [mQ]: this._storesIdentityInCookie ? {
            r: vy(YY.r),
            u: YY.u ? vy(YY.u) : void 0
          } : YY
        }, void 0)
      }
      get_initial_props() {
        const YY = {};
        Eq([LQ, AQ], (QY => {
          const bY = this.props[QY];
          bY && Eq(bY, (function(QY, bY) {
            YY["$initial_" + ob(bY)] = QY
          }))
        }));
        const QY = this.props[mQ];
        if (QY) {
          const bY = function(YY) {
            const QY = Yy(YY, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              bY = {};
            return Eq(QY, (function(YY, QY) {
              bY[`$initial_${ob(QY)}`] = YY
            })), bY
          }(QY, this._config.disable_capture_url_hashes);
          Uq(YY, bY)
        }
        return YY
      }
      safe_merge(YY) {
        return Eq(this.props, (function(QY, bY) {
          bY in YY || (YY[bY] = QY)
        })), YY
      }
      update_config(YY, QY, bY) {
        const lY = YY.persistence !== QY.persistence,
          HY = !((YY, QY) => {
            if (YY.length !== QY.length) return !1;
            const bY = [...YY].sort(),
              lY = [...QY].sort();
            return bY.every(((YY, QY) => YY === lY[QY]))
          })(YY.cookie_persisted_properties || [], QY.cookie_persisted_properties || []),
          vY = lY || HY,
          qY = YY.cookieWinsOnConflict !== QY.cookieWinsOnConflict,
          BY = YY.disable_persistence || !!bY,
          VY = !!this._disabled && !BY;
        BY || this._syncCookieProperties(QY, VY), this._config = YY, !BY && (lY || HY || qY) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(eH(eH({}, YY), {}, {
          cookie_persisted_properties: QY.cookie_persisted_properties
        }), VY));
        const yY = vY || qY ? this._buildStorage(YY) : this.zHY;
        this._truncateExistingPersonInfoForCookie();
        const pY = this._resolveSplitStorage(YY),
          ZY = vY || pY !== this._splitStorage,
          fY = !BY && (ZY || YY.cross_subdomain_cookie !== this._cross_subdomain || YY.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(VY);
        this._storageMigrationInProgress = ZY;
        try {
          if (this._default_expiry = this._expire_days = YY.cookie_expiration, this.set_disabled(BY), this.set_cross_subdomain(YY.cross_subdomain_cookie), this.set_secure(YY.secure_cookie), ZY) {
            const YY = this.props;
            this.clear(), this.zHY = yY, this._splitStorage = pY, this.props = YY, this.save()
          } else qY && (this.zHY = yY, BY || (delete this._slotState[qy], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, fY && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const YY = this.props[mQ];
        if (!this._storesIdentityInCookie || !Ab(YY) || "string" != typeof YY.r) return;
        const QY = vy(YY.r),
          bY = "string" == typeof YY.u ? vy(YY.u) : YY.u;
        QY === YY.r && bY === YY.u || this._setProp(mQ, eH(eH({}, YY), {}, {
          r: QY,
          u: bY
        }))
      }
      set_disabled(YY) {
        this._disabled = YY, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(YY) {
        YY !== this._cross_subdomain && (this._cross_subdomain = YY, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(YY) {
        YY !== this._secure && (this._secure = YY, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(YY, QY) {
        const bY = this.props.__timers || {};
        bY[YY] = QY, this._setProp(zY, bY), this.save()
      }
      remove_event_timer(YY) {
        const QY = this.props.__timers || {},
          bY = QY[YY];
        return mb(bY) || (delete QY[YY], this._setProp(zY, QY), this.save()), bY
      }
      get_property(YY) {
        return this.props[YY]
      }
      set_property(YY, QY) {
        this._setProp(YY, QY), this.save()
      }
      _setProp(YY, QY) {
        let bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var lY;
        const HY = this.props[YY];
        this.props[YY] = QY, bY && ("distinct_id" !== YY && "$user_state" !== YY || HY === QY || (this._localIdentityChangePending = !0), py(YY) && !Zy(HY, QY) && this._metaIdentifierChangePending.add(YY), this._markPendingCrossTabFeatureFlagChanges(YY, HY, QY), (null === (lY = dV(YY)) || void 0 === lY ? void 0 : lY.volatile) || this._markGroupDirty(YY))
      }
      _deleteProp(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[YY], QY && (Vy(YY) && this._setCrossTabFeatureFlagChangesPending(YY, !0), py(YY) && this._metaIdentifierChangePending.add(YY), this._markGroupDirty(YY))
      }
      _markGroupDirty(YY) {
        var QY;
        const bY = null === (QY = dV(YY)) || void 0 === QY ? void 0 : QY.storageGroup;
        bY && (this._slotWriteState(bY).IU = !0)
      }
      _slotWriteState(YY) {
        return this._slotState[YY] || (this._slotState[YY] = {})
      }
    };
    const Fy = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      xy = "events",
      Ky = "cancelEvents",
      ey = "popover",
      Dy = "api",
      Gy = "widget",
      Ay = "survey shown",
      Ly = "survey dismissed",
      my = "survey sent",
      Py = "$survey_id",
      ry = "$survey_iteration",
      jy = "$survey_last_seen_date",
      cy = "popover",
      hy = "inline";

    function wy(YY) {
      let QY = !0;
      return {
        dispose() {
          if (QY) {
            QY = !1;
            const bY = YY();
            bY && Gb(bY.then) && bY.then(void 0, (() => {}))
          }
        }
      }
    }
    const dy = "product tour shown",
      gy = "$product_tour_last_seen_date",
      zy = "$product_tour_type",
      iy = Wq("[RateLimiter]");
    var uy = class {
      constructor(YY) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = YY => {
          const QY = YY.text;
          if (QY && QY.length) try {
            (JSON.parse(QY).quota_limited || []).forEach((YY => {
              iy.info(`${YY||"events"} is quota limited.`), this.serverLimits[YY] = (new Date).getTime() + 6e4
            }))
          } catch (YY) {
            return void iy.warn(`could not rate limit - continuing. Error: "${null==YY?void 0:YY.message}"`, {
              text: QY
            })
          }
        }, this.instance = YY, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var YY;
        return (null === (YY = this.instance.config.rate_limiting) || void 0 === YY ? void 0 : YY.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var YY;
        return Math.max((null === (YY = this.instance.config.rate_limiting) || void 0 === YY ? void 0 : YY.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var QY, bY, lY;
        const {
          captureEventsBurstLimit: HY,
          captureEventsPerSecond: vY
        } = this, qY = (new Date).getTime(), BY = null !== (QY = null === (bY = this.instance.persistence) || void 0 === bY ? void 0 : bY.get_property("$capture_rate_limit")) && void 0 !== QY ? QY : {
          tokens: HY,
          last: qY
        };
        BY.tokens += (qY - BY.last) / 1e3 * vY, BY.last = qY, BY.tokens > HY && (BY.tokens = HY);
        const VY = 1 > BY.tokens;
        if (VY || YY || (BY.tokens = Math.max(0, BY.tokens - 1)), VY && !YY) {
          const YY = (hb(BY.dropped) ? BY.dropped : 0) + 1;
          BY.dropped = YY, !this.lastEventRateLimited && this._captureWarning(YY) && (BY.dropped = 0)
        }
        return this.lastEventRateLimited = VY, null === (lY = this.instance.persistence) || void 0 === lY || lY.set_property("$capture_rate_limit", BY), {
          isRateLimited: VY,
          remainingTokens: BY.tokens
        }
      }
      _isPropertyAllowed(YY) {
        const QY = this.instance.config.property_denylist;
        return !Db(QY) || !QY.includes(YY)
      }
      _triggeringPage() {
        var YY;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Yb ? void 0 : Yb.pathname)) return `${null!==(YY=Yb.origin)&&void 0!==YY?YY:""}${Yb.pathname}`
      }
      _captureWarning(YY) {
        var QY, bY;
        const {
          captureEventsBurstLimit: lY,
          captureEventsPerSecond: HY
        } = this, vY = this._triggeringPage(), qY = this._isPropertyAllowed("$session_id") ? null === (QY = (bY = this.instance).get_session_id) || void 0 === QY ? void 0 : QY.call(bY) : void 0, BY = [`${YY} event(s) dropped since the last warning`, vY ? `triggered on ${vY}` : void 0, qY ? `session ${qY}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${BY}. Config is set to ${HY} events per second and ${lY} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(YY) {
        const QY = this.serverLimits[YY || "events"] || !1;
        return !1 !== QY && (new Date).getTime() < QY
      }
    };
    const Oy = Wq("[RemoteConfig]");
    var Wy = class {
      constructor(YY) {
        this._instance = YY
      }
      get remoteConfig() {
        var YY;
        return null === (YY = Bb._POSTHOG_REMOTE_CONFIG) || void 0 === YY || null === (YY = YY[this._instance.config.token]) || void 0 === YY ? void 0 : YY.config
      }
      _loadRemoteConfigJs(YY) {
        var QY, bY, lY;
        (null === (QY = Bb.__PosthogExtensions__) || void 0 === QY ? void 0 : QY.loadExternalDependency) ? null === (bY = Bb.__PosthogExtensions__) || void 0 === bY || null === (lY = bY.loadExternalDependency) || void 0 === lY || lY.call(bY, this._instance, "remote-config", (() => YY(this.remoteConfig))): YY()
      }
      _loadRemoteConfigJSON(YY) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: YY
        })
      }
      load() {
        try {
          if (this.remoteConfig) return Oy.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Oy.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((YY => {
            if (!YY) return Oy.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((YY => {
              this._onRemoteConfig(YY.json, YY)
            }));
            this._onRemoteConfig(YY)
          }))
        } catch (lY) {
          Oy.error("Error loading remote config", lY), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(YY, QY) {
        !YY && QY && (0 === QY.statusCode ? QY.error || Oy.warn("Failed to fetch remote config from PostHog.") : Oy.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(YY ? {
            ok: !0,
            config: YY
          } : {
            ok: !1
          })
        } catch (YY) {
          Oy.error("Error applying remote config", YY)
        }
        if (!1 !== (null == YY ? void 0 : YY.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var bY;
          null === (bY = this._instance.featureFlags) || void 0 === bY || bY.ensureFlagsLoaded()
        } catch (YY) {
          Oy.error("Error loading feature flags", YY)
        }
      }
    };
    var ty = Uint8Array,
      Ey = Uint16Array,
      Uy = Uint32Array,
      Ny = new ty([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Iy = new ty([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      sy = new ty([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      ny = function(YY, QY) {
        for (var bY = new Ey(31), lY = 0; 31 > lY; ++lY) bY[lY] = QY += 1 << YY[lY - 1];
        var HY = new Uy(bY[30]);
        for (lY = 1; 30 > lY; ++lY)
          for (var vY = bY[lY]; bY[lY + 1] > vY; ++vY) HY[vY] = vY - bY[lY] << 5 | lY;
        return [bY, HY]
      },
      My = ny(Ny, 2),
      ay = My[1];
    My[0][28] = 258, ay[258] = 28;
    for (var Xy = ny(Iy, 0)[1], Ty = new Ey(32768), Ry = 0; 32768 > Ry; ++Ry) {
      var Sy = (43690 & Ry) >>> 1 | (21845 & Ry) << 1;
      Ty[Ry] = ((65280 & (Sy = (61680 & (Sy = (52428 & Sy) >>> 2 | (13107 & Sy) << 2)) >>> 4 | (3855 & Sy) << 4)) >>> 8 | (255 & Sy) << 8) >>> 1
    }
    var Jy = function(YY, QY, bY) {
        for (var lY = YY.length, HY = 0, vY = new Ey(QY); lY > HY; ++HY) ++vY[YY[HY] - 1];
        var qY, BY = new Ey(QY);
        for (HY = 0; QY > HY; ++HY) BY[HY] = BY[HY - 1] + vY[HY - 1] << 1;
        if (bY) {
          qY = new Ey(1 << QY);
          var VY = 15 - QY;
          for (HY = 0; lY > HY; ++HY)
            if (YY[HY])
              for (var yY = HY << 4 | YY[HY], pY = QY - YY[HY], ZY = BY[YY[HY] - 1]++ << pY, fY = ZY | (1 << pY) - 1; fY >= ZY; ++ZY) qY[Ty[ZY] >>> VY] = yY
        } else
          for (qY = new Ey(lY), HY = 0; lY > HY; ++HY) qY[HY] = Ty[BY[YY[HY] - 1]++] >>> 15 - YY[HY];
        return qY
      },
      ky = new ty(288);
    for (Ry = 0; 144 > Ry; ++Ry) ky[Ry] = 8;
    for (Ry = 144; 256 > Ry; ++Ry) ky[Ry] = 9;
    for (Ry = 256; 280 > Ry; ++Ry) ky[Ry] = 7;
    for (Ry = 280; 288 > Ry; ++Ry) ky[Ry] = 8;
    var Yp = new ty(32);
    for (Ry = 0; 32 > Ry; ++Ry) Yp[Ry] = 5;
    var Qp = Jy(ky, 9, 0),
      bp = Jy(Yp, 5, 0),
      lp = function(YY) {
        return (YY / 8 | 0) + (7 & YY && 1)
      },
      Hp = function(YY, QY, bY) {
        (null == QY || 0 > QY) && (QY = 0), (null == bY || bY > YY.length) && (bY = YY.length);
        var lY = new(YY instanceof Ey ? Ey : YY instanceof Uy ? Uy : ty)(bY - QY);
        return lY.set(YY.subarray(QY, bY)), lY
      },
      vp = function(YY, QY, bY) {
        var lY = QY / 8 | 0;
        YY[lY] |= bY <<= 7 & QY, YY[lY + 1] |= bY >>> 8
      },
      qp = function(YY, QY, bY) {
        var lY = QY / 8 | 0;
        YY[lY] |= bY <<= 7 & QY, YY[lY + 1] |= bY >>> 8, YY[lY + 2] |= bY >>> 16
      },
      Bp = function(YY, QY) {
        for (var bY = [], lY = 0; YY.length > lY; ++lY) YY[lY] && bY.push({
          s: lY,
          f: YY[lY]
        });
        var HY = bY.length,
          vY = bY.slice();
        if (!HY) return [new ty(0), 0];
        if (1 == HY) {
          var qY = new ty(bY[0].s + 1);
          return qY[bY[0].s] = 1, [qY, 1]
        }
        bY.sort((function(YY, QY) {
          return YY.f - QY.f
        })), bY.push({
          s: -1,
          f: 25001
        });
        var BY = bY[0],
          VY = bY[1],
          yY = 0,
          pY = 1,
          ZY = 2;
        for (bY[0] = {
            s: -1,
            f: BY.f + VY.f,
            l: BY,
            r: VY
          }; pY != HY - 1;) BY = bY[bY[ZY].f > bY[yY].f ? yY++ : ZY++], VY = bY[yY != pY && bY[ZY].f > bY[yY].f ? yY++ : ZY++], bY[pY++] = {
          s: -1,
          f: BY.f + VY.f,
          l: BY,
          r: VY
        };
        var fY = vY[0].s;
        for (lY = 1; HY > lY; ++lY) vY[lY].s > fY && (fY = vY[lY].s);
        var CY = new Ey(fY + 1),
          oY = Vp(bY[pY - 1], CY, 0);
        if (oY > QY) {
          lY = 0;
          var FY = 0,
            xY = oY - QY,
            KY = 1 << xY;
          for (vY.sort((function(YY, QY) {
              return CY[QY.s] - CY[YY.s] || YY.f - QY.f
            })); HY > lY; ++lY) {
            var eY = vY[lY].s;
            if (QY >= CY[eY]) break;
            FY += KY - (1 << oY - CY[eY]), CY[eY] = QY
          }
          for (FY >>>= xY; FY > 0;) {
            var DY = vY[lY].s;
            QY > CY[DY] ? FY -= 1 << QY - CY[DY]++ - 1 : ++lY
          }
          for (; lY >= 0 && FY; --lY) {
            var GY = vY[lY].s;
            CY[GY] == QY && (--CY[GY], ++FY)
          }
          oY = QY
        }
        return [new ty(CY), oY]
      },
      Vp = function(YY, QY, bY) {
        return -1 == YY.s ? Math.max(Vp(YY.l, QY, bY + 1), Vp(YY.r, QY, bY + 1)) : QY[YY.s] = bY
      },
      yp = function(YY) {
        for (var QY = YY.length; QY && !YY[--QY];);
        for (var bY = new Ey(++QY), lY = 0, HY = YY[0], vY = 1, qY = function(YY) {
            bY[lY++] = YY
          }, BY = 1; QY >= BY; ++BY)
          if (YY[BY] == HY && BY != QY) ++vY;
          else {
            if (!HY && vY > 2) {
              for (; vY > 138; vY -= 138) qY(32754);
              vY > 2 && (qY(vY > 10 ? vY - 11 << 5 | 28690 : vY - 3 << 5 | 12305), vY = 0)
            } else if (vY > 3) {
              for (qY(HY), --vY; vY > 6; vY -= 6) qY(8304);
              vY > 2 && (qY(vY - 3 << 5 | 8208), vY = 0)
            }
            for (; vY--;) qY(HY);
            vY = 1, HY = YY[BY]
          } return [bY.subarray(0, lY), QY]
      },
      pp = function(YY, QY) {
        for (var bY = 0, lY = 0; QY.length > lY; ++lY) bY += YY[lY] * QY[lY];
        return bY
      },
      Zp = function(YY, QY, bY) {
        var lY = bY.length,
          HY = lp(QY + 2);
        YY[HY] = 255 & lY, YY[HY + 1] = lY >>> 8, YY[HY + 2] = 255 ^ YY[HY], YY[HY + 3] = 255 ^ YY[HY + 1];
        for (var vY = 0; lY > vY; ++vY) YY[HY + vY + 4] = bY[vY];
        return 8 * (HY + 4 + lY)
      },
      fp = function(YY, QY, bY, lY, HY, vY, qY, BY, VY, yY, pY) {
        vp(QY, pY++, bY), ++HY[256];
        for (var ZY = Bp(HY, 15), fY = ZY[0], CY = ZY[1], oY = Bp(vY, 15), FY = oY[0], xY = oY[1], KY = yp(fY), eY = KY[0], DY = KY[1], GY = yp(FY), AY = GY[0], LY = GY[1], mY = new Ey(19), PY = 0; eY.length > PY; ++PY) mY[31 & eY[PY]]++;
        for (PY = 0; AY.length > PY; ++PY) mY[31 & AY[PY]]++;
        for (var rY = Bp(mY, 7), jY = rY[0], cY = rY[1], hY = 19; hY > 4 && !jY[sy[hY - 1]]; --hY);
        var wY, dY, gY, zY, iY = yY + 5 << 3,
          uY = pp(HY, ky) + pp(vY, Yp) + qY,
          OY = pp(HY, fY) + pp(vY, FY) + qY + 14 + 3 * hY + pp(mY, jY) + (2 * mY[16] + 3 * mY[17] + 7 * mY[18]);
        if (uY >= iY && OY >= iY) return Zp(QY, pY, YY.subarray(VY, VY + yY));
        if (vp(QY, pY, 1 + (uY > OY)), pY += 2, uY > OY) {
          wY = Jy(fY, CY, 0), dY = fY, gY = Jy(FY, xY, 0), zY = FY;
          var WY = Jy(jY, cY, 0);
          for (vp(QY, pY, DY - 257), vp(QY, pY + 5, LY - 1), vp(QY, pY + 10, hY - 4), pY += 14, PY = 0; hY > PY; ++PY) vp(QY, pY + 3 * PY, jY[sy[PY]]);
          pY += 3 * hY;
          for (var tY = [eY, AY], EY = 0; 2 > EY; ++EY) {
            var UY = tY[EY];
            for (PY = 0; UY.length > PY; ++PY) vp(QY, pY, WY[NY = 31 & UY[PY]]), pY += jY[NY], NY > 15 && (vp(QY, pY, UY[PY] >>> 5 & 127), pY += UY[PY] >>> 12)
          }
        } else wY = Qp, dY = ky, gY = bp, zY = Yp;
        for (PY = 0; BY > PY; ++PY)
          if (lY[PY] > 255) {
            var NY;
            qp(QY, pY, wY[257 + (NY = lY[PY] >>> 18 & 31)]), pY += dY[NY + 257], NY > 7 && (vp(QY, pY, lY[PY] >>> 23 & 31), pY += Ny[NY]);
            var IY = 31 & lY[PY];
            qp(QY, pY, gY[IY]), pY += zY[IY], IY > 3 && (qp(QY, pY, lY[PY] >>> 5 & 8191), pY += Iy[IY])
          } else qp(QY, pY, wY[lY[PY]]), pY += dY[lY[PY]];
        return qp(QY, pY, wY[256]), pY + dY[256]
      },
      Cp = new Uy([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      op = (new ty(0), function() {
        for (var YY = new Uy(256), QY = 0; 256 > QY; ++QY) {
          for (var bY = QY, lY = 9; --lY;) bY = (1 & bY && 3988292384) ^ bY >>> 1;
          YY[QY] = bY
        }
        return YY
      }()),
      Fp = function(YY, QY, bY) {
        for (; bY; ++QY) YY[QY] = bY, bY >>>= 8
      };
    const xp = !!bb || !!Qb,
      Kp = new WeakMap,
      ep = "text/plain";
    let Dp = 0,
      Gp = !1;
    const Ap = (YY, QY) => {
        const [bY, lY] = YY.split("#"), [HY, vY] = bY.split("?");
        if (!vY) return YY;
        const qY = vY.split("&").filter((YY => YY.split("=")[0] !== QY)).join("&");
        return `${HY}${qY?`?${qY}`:""}${lY?`#${lY}`:""}`
      },
      Lp = function(YY, QY) {
        let bY = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var lY;
        const [HY, vY] = YY.split("?"), qY = eH({}, QY), BY = null !== (lY = null == vY ? void 0 : vY.split("&").map((YY => {
          var QY;
          const [lY, HY] = YY.split("="), vY = bY && null !== (QY = qY[lY]) && void 0 !== QY ? QY : HY;
          return delete qY[lY], `${lY}=${vY}`
        }))) && void 0 !== lY ? lY : [], VY = function(YY) {
          let QY, bY, lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const HY = [];
          return Eq(YY, (function(YY, lY) {
            mb(YY) || mb(lY) || "undefined" === lY || (QY = encodeURIComponent((YY => YY instanceof File)(YY) ? YY.name : YY.toString()), bY = encodeURIComponent(lY), HY[HY.length] = bY + "=" + QY)
          })), HY.join(lY)
        }(qY);
        return VY && BY.push(VY), BY.length > 0 ? `${HY}?${BY.join("&")}` : HY
      },
      mp = YY => {
        if (YY._encodedBody) return YY._encodedBody;
        const {
          data: QY,
          compression: bY
        } = YY;
        if (!QY) return;
        if (bY === Fy.GZipJS) {
          const YY = function(YY, QY) {
            void 0 === QY && (QY = {});
            var bY = function() {
                var YY = 4294967295;
                return {
                  p(QY) {
                    for (var bY = YY, lY = 0; QY.length > lY; ++lY) bY = op[255 & bY ^ QY[lY]] ^ bY >>> 8;
                    YY = bY
                  },
                  d: () => 4294967295 ^ YY
                }
              }(),
              lY = YY.length;
            bY.p(YY);
            var HY, vY, qY, BY, VY = (BY = 10 + ((HY = QY).filename && HY.filename.length + 1 || 0), function(YY, QY, bY, lY, HY, vY) {
                var qY = YY.length,
                  BY = new ty(lY + qY + 5 * (1 + Math.floor(qY / 7e3)) + 8),
                  VY = BY.subarray(lY, BY.length - 8),
                  yY = 0;
                if (!QY || 8 > qY)
                  for (var pY = 0; qY >= pY; pY += 65535) {
                    var ZY = pY + 65535;
                    qY > ZY ? yY = Zp(VY, yY, YY.subarray(pY, ZY)) : (VY[pY] = vY, yY = Zp(VY, yY, YY.subarray(pY, qY)))
                  } else {
                    for (var fY = Cp[QY - 1], CY = fY >>> 13, oY = 8191 & fY, FY = (1 << bY) - 1, xY = new Ey(32768), KY = new Ey(FY + 1), eY = Math.ceil(bY / 3), DY = 2 * eY, GY = function(QY) {
                        return (YY[QY] ^ YY[QY + 1] << eY ^ YY[QY + 2] << DY) & FY
                      }, AY = new Uy(25e3), LY = new Ey(288), mY = new Ey(32), PY = 0, rY = 0, jY = (pY = 0, 0), cY = 0, hY = 0; qY > pY; ++pY) {
                      var wY = GY(pY),
                        dY = 32767 & pY,
                        gY = KY[wY];
                      if (xY[dY] = gY, KY[wY] = dY, pY >= cY) {
                        var zY = qY - pY;
                        if ((PY > 7e3 || jY > 24576) && zY > 423) {
                          yY = fp(YY, VY, 0, AY, LY, mY, rY, jY, hY, pY - hY, yY), jY = PY = rY = 0, hY = pY;
                          for (var iY = 0; 286 > iY; ++iY) LY[iY] = 0;
                          for (iY = 0; 30 > iY; ++iY) mY[iY] = 0
                        }
                        var uY = 2,
                          OY = 0,
                          WY = oY,
                          tY = dY - gY & 32767;
                        if (zY > 2 && wY == GY(pY - tY))
                          for (var EY = Math.min(CY, zY) - 1, UY = Math.min(32767, pY), NY = Math.min(258, zY); UY >= tY && --WY && dY != gY;) {
                            if (YY[pY + uY] == YY[pY + uY - tY]) {
                              for (var IY = 0; NY > IY && YY[pY + IY] == YY[pY + IY - tY]; ++IY);
                              if (IY > uY) {
                                if (uY = IY, OY = tY, IY > EY) break;
                                var sY = Math.min(tY, IY - 2),
                                  nY = 0;
                                for (iY = 0; sY > iY; ++iY) {
                                  var MY = pY - tY + iY + 32768 & 32767,
                                    aY = MY - xY[MY] + 32768 & 32767;
                                  aY > nY && (nY = aY, gY = MY)
                                }
                              }
                            }
                            tY += (dY = gY) - (gY = xY[dY]) + 32768 & 32767
                          }
                        if (OY) {
                          AY[jY++] = 268435456 | ay[uY] << 18 | Xy[OY];
                          var XY = 31 & ay[uY],
                            TY = 31 & Xy[OY];
                          rY += Ny[XY] + Iy[TY], ++LY[257 + XY], ++mY[TY], cY = pY + uY, ++PY
                        } else AY[jY++] = YY[pY], ++LY[YY[pY]]
                      }
                    }
                    yY = fp(YY, VY, vY, AY, LY, mY, rY, jY, hY, pY - hY, yY)
                  }
                return Hp(BY, 0, lY + lp(yY) + 8)
              }(vY = YY, null == (qY = QY).level ? 6 : qY.level, null == qY.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(vY.length)))) : 12 + qY.mem, BY, 0, !0)),
              yY = VY.length;
            return function(YY, QY) {
              var bY = QY.filename;
              if (YY[0] = 31, YY[1] = 139, YY[2] = 8, YY[8] = 2 > QY.level ? 4 : 9 == QY.level ? 2 : 0, YY[9] = 3, 0 != QY.mtime && Fp(YY, 4, Math.floor(new Date(QY.mtime || Date.now()) / 1e3)), bY) {
                YY[3] = 8;
                for (var lY = 0; bY.length >= lY; ++lY) YY[lY + 10] = bY.charCodeAt(lY)
              }
            }(VY, QY), Fp(VY, yY - 8, bY.d()), Fp(VY, yY - 4, lY), VY
          }(function(YY) {
            var QY = YY.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(YY);
            for (var bY = new ty(YY.length + (YY.length >>> 1)), lY = 0, HY = function(YY) {
                bY[lY++] = YY
              }, vY = 0; QY > vY; ++vY) {
              if (lY + 5 > bY.length) {
                var qY = new ty(lY + 8 + (QY - vY << 1));
                qY.set(bY), bY = qY
              }
              var BY = YY.charCodeAt(vY);
              128 > BY ? HY(BY) : 2048 > BY ? (HY(192 | BY >>> 6), HY(128 | 63 & BY)) : BY > 55295 && 57344 > BY ? (HY(240 | (BY = 65536 + (1047552 & BY) | 1023 & YY.charCodeAt(++vY)) >>> 18), HY(128 | BY >>> 12 & 63), HY(128 | BY >>> 6 & 63), HY(128 | 63 & BY)) : (HY(224 | BY >>> 12), HY(128 | BY >>> 6 & 63), HY(128 | 63 & BY))
            }
            return Hp(bY, 0, lY)
          }(OV(QY)), {
            mtime: 0
          });
          return {
            contentType: ep,
            body: YY.buffer.slice(YY.byteOffset, YY.byteOffset + YY.byteLength),
            estimatedSize: YY.byteLength
          }
        }
        if (bY === Fy.Base64) {
          const YY = function(YY) {
              return YY ? btoa(encodeURIComponent(YY).replace(/%([0-9A-F]{2})/g, ((YY, QY) => String.fromCharCode(parseInt(QY, 16))))) : YY
            }(OV(QY)),
            bY = (YY => "data=" + encodeURIComponent("string" == typeof YY ? YY : OV(YY)))(YY);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: bY,
            estimatedSize: new Blob([bY]).size
          }
        }
        const lY = OV(QY);
        return {
          contentType: "application/json",
          body: lY,
          estimatedSize: new Blob([lY]).size
        }
      },
      Pp = YY => {
        const QY = () => "sendBeacon" === YY.transport ? {
          url: Lp(YY.url, {
            compression: Fy.Base64
          }),
          encodedBody: mp(eH(eH({}, YY), {}, {
            compression: Fy.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Ap(YY.url, "compression"),
          encodedBody: mp(eH(eH({}, YY), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let bY;
        try {
          bY = mp(YY)
        } catch (bY) {
          if (ev(YY.compression, tV(YY.url, "compression"))) return Oq.error("Failed to gzip request body, sending uncompressed payload", bY), QY();
          throw bY
        }
        return bY && ev(YY.compression, tV(YY.url, "compression")) && !((lY = bY.body) instanceof ArrayBuffer ? Kv(new Uint8Array(lY)) : ArrayBuffer.isView(lY) && Kv(new Uint8Array(lY.buffer, lY.byteOffset, lY.byteLength))) ? (Gp = !0, QY()) : {
          url: YY.url,
          encodedBody: bY
        };
        var lY
      },
      rp = YY => {
        try {
          return Pp(YY)
        } catch (vY) {
          var QY;
          return Oq.error(vY), void(null === (QY = YY.callback) || void 0 === QY || QY.call(YY, {
            statusCode: 0,
            error: vY
          }))
        }
      },
      jp = function() {
        var YY = sb((function*(YY) {
          const QY = yield function(YY) {
            return Pv.apply(this, arguments)
          }(OV(YY.data), vY.DEBUG, {
            rethrow: !0
          });
          if (!QY) return YY;
          const bY = yield QY.arrayBuffer();
          return eH(eH({}, YY), {}, {
            _encodedBody: {
              contentType: ep,
              body: bY,
              estimatedSize: bY.byteLength
            }
          })
        }));
        return function(QY) {
          return YY.apply(this, arguments)
        }
      }(),
      cp = /Failed to fetch|NetworkError|Load failed/i,
      hp = YY => "TypeError" === (null == YY ? void 0 : YY.name) && cp.test((null == YY ? void 0 : YY.message) || ""),
      wp = YY => {
        try {
          const QY = function(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof YY || !YY) return;
            const bY = YY.trim(),
              lY = /^\d+\s*,/.test(bY) ? bY.slice(0, bY.indexOf(",")).trim() : bY;
            if (/^\d+$/.test(lY)) {
              const YY = 1e3 * Math.min(Number(lY), 300);
              return YY > 0 ? YY : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(lY)) return;
            const HY = /^\w{3} \w{3} /.test(lY) ? lY + " GMT" : lY,
              vY = Date.parse(HY) - QY;
            return Number.isFinite(vY) && vY > 0 ? Math.min(vY, vH) : void 0
          }(YY());
          return mb(QY) ? void 0 : Math.min(QY, 3e4)
        } catch (YY) {
          return
        }
      },
      dp = YY => {
        const QY = rp(YY);
        if (!QY) return;
        const bY = new bb;
        Kp.set(bY, !0);
        const {
          url: lY,
          encodedBody: HY
        } = QY;
        bY.open(YY.method || "GET", lY, !0);
        const {
          contentType: vY,
          body: qY
        } = null != HY ? HY : {};
        Eq(YY.headers, (function(YY, QY) {
          bY.setRequestHeader(QY, YY)
        })), vY && bY.setRequestHeader("Content-Type", vY), YY.timeout && (bY.timeout = YY.timeout), bY.onreadystatechange = () => {
          if (4 === bY.readyState) {
            var QY;
            const lY = {
              statusCode: bY.status,
              text: bY.responseText
            };
            if (200 === bY.status) try {
              lY.json = JSON.parse(bY.responseText)
            } catch (YY) {}
            null === (QY = YY.callback) || void 0 === QY || QY.call(YY, lY, wp((() => bY.getResponseHeader("Retry-After"))))
          }
        }, bY.send(qY)
      },
      gp = YY => {
        const QY = rp(YY);
        if (!QY) return;
        const {
          url: bY,
          encodedBody: lY
        } = QY, {
          contentType: HY,
          body: vY,
          estimatedSize: qY
        } = null != lY ? lY : {}, BY = new Headers;
        Eq(YY.headers, (function(YY, QY) {
          BY.append(QY, YY)
        })), HY && BY.append("Content-Type", HY);
        let VY = null,
          yY = !1;
        if (lb) {
          const QY = new lb;
          VY = {
            signal: QY.signal,
            timeout: setTimeout((() => {
              yY = !0;
              try {
                QY.abort(yH("AbortError", "PostHog request timed out" + ((bY = YY.timeout) ? ` after ${bY}ms` : "")))
              } catch (YY) {
                ZY(YY)
              }
              var bY
            }), YY.timeout)
          }
        }
        let pY = !1;
        const ZY = QY => {
          var bY;
          pY || (pY = !0, yY && "AbortError" === (null == QY ? void 0 : QY.name) || hp(QY) ? Oq.warn(QY) : Oq.error(QY), null === (bY = YY.callback) || void 0 === bY || bY.call(YY, {
            statusCode: 0,
            error: QY
          }))
        };
        let fY = 0;
        const CY = () => {
          Dp -= fY, fY = 0, VY && clearTimeout(VY.timeout)
        };
        try {
          const QY = eH({
              method: (null == YY ? void 0 : YY.method) || "GET",
              headers: BY,
              referrerPolicy: "strict-origin",
              body: vY,
              signal: null == VY ? void 0 : VY.signal
            }, YY.fetchOptions),
            lY = null != qY ? qY : mb(vY) ? 0 : void 0;
          QY.keepalive = "POST" === QY.method && !YY._keepaliveDisabled && !1 !== QY.keepalive && QY.body === vY && !mb(lY) && lY >= 0 && 52428.8 > Dp + lY, QY.keepalive && (fY = lY, Dp += fY), Qb(bY, QY).then((QY => QY.text().then((bY => {
            var lY;
            if (pY) return;
            const HY = {
              statusCode: QY.status,
              text: bY
            };
            if (200 === QY.status) try {
              HY.json = JSON.parse(bY)
            } catch (YY) {
              Oq.error(YY)
            }
            pY = !0, CY(), null === (lY = YY.callback) || void 0 === lY || lY.call(YY, HY, wp((() => QY.headers.get("Retry-After"))))
          })))).catch((YY => {
            CY(), ZY(YY)
          })).finally(CY)
        } catch (YY) {
          CY(), ZY(YY)
        }
      },
      zp = YY => {
        try {
          var QY;
          const {
            url: bY,
            encodedBody: lY
          } = Pp(YY), {
            contentType: HY,
            body: vY,
            estimatedSize: qY
          } = null != lY ? lY : {};
          if (!vY) return;
          const BY = vY instanceof Blob ? vY : new Blob([vY], {
            type: HY
          });
          if (JQ.sendBeacon(bY, BY)) return;
          const VY = Db(YY.data) ? YY.data : null === (QY = YY.data) || void 0 === QY ? void 0 : QY.batch;
          if (Db(VY) && VY.length > 1 && (null != qY ? qY : 0) > 16384) {
            const QY = Math.ceil(VY.length / 2),
              bY = QY => Db(YY.data) ? QY : eH(eH({}, YY.data), {}, {
                batch: QY
              });
            return zp(eH(eH({}, YY), {}, {
              data: bY(VY.slice(0, QY))
            })), void zp(eH(eH({}, YY), {}, {
              data: bY(VY.slice(QY))
            }))
          }
          Oq.warn(`Beacon of ~${null!=qY?qY:0} bytes was rejected by the browser, falling back to ${Qb?"fetch":"XHR"}`), Qb ? gp(eH(eH({}, YY), {}, {
            _keepaliveDisabled: !0
          })) : dp(YY)
        } catch (YY) {
          Oq.warn("Beacon send failed", YY)
        }
      },
      ip = (YY, QY, bY, lY) => {
        const HY = "query" === lY ? "POST" === QY ? "sent_at" : "_" : void 0;
        return Lp(bY === Fy.GZipJS ? Ap(YY, "compression") : YY, eH(eH({}, HY ? {
          [HY]: Date.now().toString()
        } : {}), bY === Fy.GZipJS ? {} : {
          compression: bY
        }))
      },
      Op = (() => {
        const YY = [];
        return Qb && YY.push({
          transport: "fetch",
          method: gp
        }), bb && YY.push({
          transport: "XHR",
          method: dp
        }), (null == JQ ? void 0 : JQ.sendBeacon) && YY.push({
          transport: "sendBeacon",
          method: zp
        }), YY
      })();
    let Wp = !xp && -1 === (null == vb ? void 0 : vb.indexOf("MSIE")) && -1 === (null == vb ? void 0 : vb.indexOf("Mozilla"));

    function tp(YY, QY, bY) {
      var lY, HY, vY;
      bY && (QY = eH(eH({}, QY), {}, {
        callback: YY => bY(YY)
      })), YY.__loaded ? Wp ? YY.__request_queue.push(QY) : YY.rateLimiter.isServerRateLimited(QY.batchKey) ? QY.fireCallbackOnDrop && (null === (HY = QY.callback) || void 0 === HY || HY.call(QY, {
        statusCode: 429
      })) : (QY.transport = QY.transport || YY.config.api_transport, QY.headers = eH(eH({}, YY.config.request_headers), QY.headers), QY.compression = "best-available" === QY.compression ? null !== (lY = YY.compression) && void 0 !== lY ? lY : QY.compressionFallback : QY.compression, (mb(YY.config.disable_beacon) ? YY.config.__preview_disable_beacon : YY.config.disable_beacon) && (QY.disableTransport = ["sendBeacon"]), QY.fetchOptions = QY.fetchOptions || YY.config.fetch_options, ((YY, QY) => {
        var bY, lY, HY;
        const vY = eH(eH({}, YY), {}, {
          callback: null != QY ? QY : QY => {
            var bY;
            return null === (bY = YY.callback) || void 0 === bY ? void 0 : bY.call(YY, QY)
          }
        });
        vY.timeout = vY.timeout || 6e4;
        const qY = null !== (bY = vY.transport) && void 0 !== bY ? bY : "fetch";
        "sendBeacon" === qY && mb(vY.compression) && vY.data && (vY.compression = Fy.Base64), "POST" === vY.method && vY.data && ("capture-body" === vY.timestampMode ? vY.data = (YY => {
          var QY, bY;
          const lY = (Db(YY) ? YY : [YY]).map((YY => eH(eH({}, YY), YY.timestamp instanceof Date && !isNaN(YY.timestamp.getTime()) ? {
              timestamp: YY.timestamp.toISOString()
            } : {}))),
            HY = lY[0];
          return {
            api_key: null !== (QY = null == HY || null === (bY = HY.properties) || void 0 === bY ? void 0 : bY.token) && void 0 !== QY ? QY : null == HY ? void 0 : HY.token,
            batch: lY,
            sent_at: (new Date).toISOString()
          }
        })(vY.data) : "body" === vY.timestampMode && (vY.data = function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Db(YY) ? YY.map((YY => eH(eH({}, YY), {}, {
            sent_at: QY
          }))) : eH(eH({}, YY), {}, {
            sent_at: QY
          })
        }(vY.data))), vY.url = ip(vY.url, vY.method, vY.compression, vY.timestampMode);
        const BY = Op.filter((YY => !vY.disableTransport || !YY.transport || !vY.disableTransport.includes(YY.transport))),
          VY = null !== (lY = null === (HY = function(YY, QY) {
            for (let bY = 0; YY.length > bY; bY++)
              if (QY(YY[bY])) return YY[bY]
          }(BY, (YY => YY.transport === qY))) || void 0 === HY ? void 0 : HY.method) && void 0 !== lY ? lY : BY[0].method;
        if (!VY) throw new Error("No available transport method");
        const yY = YY => {
          try {
            VY(YY)
          } catch (YY) {
            var QY;
            hp(YY) ? Oq.warn(YY) : Oq.error(YY), null === (QY = vY.callback) || void 0 === QY || QY.call(vY, {
              statusCode: 0,
              error: YY
            })
          }
        };
        "sendBeacon" !== qY && !vY.preferSyncCompression && vY.data && vY.compression === Fy.GZipJS && Hb && "undefined" != typeof Promise && !Gp ? jp(vY).then((YY => {
          yY(YY)
        })).catch((QY => {
          if (Dv(QY)) return Gp = !0, void yY(eH(eH({}, vY), {}, {
            compression: void 0,
            url: ip(YY.url, YY.method, void 0, YY.timestampMode)
          }));
          (YY => {
            if (!YY || "object" != typeof YY) return !1;
            const QY = "name" in YY ? String(YY.name) : "";
            return Dv(YY) || QY === xv
          })(QY) && (Gp = !0), yY(vY)
        })) : yY(vY)
      })(QY, ((lY, HY) => {
        var vY, qY, BY;
        YY.rateLimiter.checkForLimiting(lY), 400 > lY.statusCode || null === (vY = (qY = YY.config).on_request_error) || void 0 === vY || vY.call(qY, lY), bY ? bY(lY, HY) : null === (BY = QY.callback) || void 0 === BY || BY.call(QY, lY)
      }))) : QY.fireCallbackOnDrop && (null === (vY = QY.callback) || void 0 === vY || vY.call(QY, {
        statusCode: 0
      }))
    }
    var Ep = class {
      constructor(YY, QY) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = Xb((null == QY ? void 0 : QY.flush_interval_ms) || 3e3, 250, 5e3, Oq.createLogger("flush interval"), 3e3), this._sendRequest = YY
      }
      enqueue(YY) {
        this._queue.push(YY), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const YY = this._queue.length > 0 ? this._formatQueue() : {},
          QY = Object.values(YY);
        [...QY.filter((YY => 0 === YY.url.indexOf("/e"))), ...QY.filter((YY => 0 !== YY.url.indexOf("/e")))].map((YY => {
          this._sendRequestSafely(eH(eH({}, YY), {}, {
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
          const YY = this._formatQueue();
          for (const QY in YY) this._sendRequestSafely(YY[QY])
        }
      }
      _sendRequestSafely(YY, QY) {
        try {
          this._sendRequest(YY, QY)
        } catch (YY) {
          Oq.error(YY)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const YY = {},
          QY = {};
        Eq(this._queue, (bY => {
          var lY;
          const HY = bY,
            vY = ((HY ? HY.batchKey : null) || HY.url) + (HY.batchGroup ? `:${HY.batchGroup}` : "");
          mb(YY[vY]) && (YY[vY] = eH(eH({}, HY), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), QY[vY] = []), null === (lY = YY[vY].data) || void 0 === lY || lY.push(HY.data), HY.callback && QY[vY].push(HY.callback)
        }));
        for (const bY in QY) {
          const lY = QY[bY];
          lY.length && (YY[bY].callback = YY => {
            for (const QY of lY) QY(YY)
          })
        }
        return this._queue = [], YY
      }
    };
    const Up = ["retriesPerformedSoFar"];
    var Np = class {
        constructor(YY) {
          this._instance = YY, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!mb(RQ) && "onLine" in RQ.navigator) {
            if (this._areWeOnline = RQ.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, Xq(RQ, "online", this._onlineListener), Xq(RQ, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(YY, QY) {
          let {
            retriesPerformedSoFar: bY
          } = YY, lY = rv(YY, Up);
          wb(bY) && (lY.url = Lp(lY.url, {
            retry_count: bY
          })), tp(this._instance, QY ? eH(eH({}, lY), {}, {
            transport: QY
          }) : lY, ((YY, QY) => {
            var HY;
            if (200 !== YY.statusCode && (400 > YY.statusCode || YY.statusCode >= 500)) {
              if ((0 === YY.statusCode ? 3 : 10) > (null != bY ? bY : 0)) return void this._enqueue(eH({
                retriesPerformedSoFar: bY
              }, lY), QY);
              0 === YY.statusCode && Oq.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=bY?bY:0} retries.`)
            }
            null === (HY = lY.callback) || void 0 === HY || HY.call(lY, YY)
          }))
        }
        _enqueue(YY, QY) {
          const bY = YY.retriesPerformedSoFar || 0;
          YY.retriesPerformedSoFar = bY + 1;
          const lY = Math.max(function(YY) {
              const QY = 3e3 * Math.pow(2, YY),
                bY = QY / 2,
                lY = Math.min(18e5, QY),
                HY = (Math.random() - .5) * (lY - bY);
              return Math.ceil(lY + HY)
            }(bY), null != QY ? QY : 0),
            HY = Date.now() + lY;
          this._queue.push({
            retryAt: HY,
            requestOptions: YY
          });
          let vY = `Enqueued failed request for retry in ${lY}`;
          navigator.onLine || (vY += " (Browser is offline)"), Oq.warn(vY), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const YY = Date.now(),
            QY = [],
            bY = this._queue.filter((bY => YY > bY.retryAt || (QY.push(bY), !1)));
          if (this._queue = QY, bY.length > 0)
            for (const {
                requestOptions: lY
              }
              of bY) this.retriableRequest(lY)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, mb(RQ) || (this._onlineListener && (RQ.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (RQ.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: YY
            }
            of this._queue) try {
            this._instance._send_request(eH(eH({}, YY), {}, {
              callback: Db(YY.data) ? void 0 : YY.callback,
              transport: "sendBeacon"
            }))
          } catch (lY) {
            Oq.error(lY)
          }
          this._queue = []
        }
      },
      Ip = class {
        constructor(YY) {
          this._instance = YY, this._updateScrollData = () => {
            var YY, QY, bY, lY;
            this._context || (this._context = {});
            const HY = this.scrollElement(),
              vY = this.scrollY(),
              qY = HY ? Math.max(0, HY.scrollHeight - HY.clientHeight) : 0,
              BY = vY + ((null == HY ? void 0 : HY.clientHeight) || 0),
              VY = (null == HY ? void 0 : HY.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(vY), this._context.maxScrollY = Math.max(vY, null !== (YY = this._context.maxScrollY) && void 0 !== YY ? YY : 0), this._context.maxScrollHeight = Math.max(qY, null !== (QY = this._context.maxScrollHeight) && void 0 !== QY ? QY : 0), this._context.lastContentY = BY, this._context.maxContentY = Math.max(BY, null !== (bY = this._context.maxContentY) && void 0 !== bY ? bY : 0), this._context.maxContentHeight = Math.max(VY, null !== (lY = this._context.maxContentHeight) && void 0 !== lY ? lY : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const YY = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), YY
        }
        startMeasuringScrollPosition() {
          Xq(RQ, "scroll", this._updateScrollData, {
            capture: !0
          }), Xq(RQ, "scrollend", this._updateScrollData, {
            capture: !0
          }), Xq(RQ, "resize", this._updateScrollData)
        }
        scrollElement() {
          var YY;
          if (!this._scrollRoot) return null == RQ || null === (YY = RQ.document) || void 0 === YY ? void 0 : YY.documentElement;
          {
            const YY = Db(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const bY of YY) {
              var QY;
              const YY = null == RQ || null === (QY = RQ.document) || void 0 === QY ? void 0 : QY.querySelector(bY);
              if (YY) return YY
            }
          }
        }
        _scrollPosition(YY) {
          var QY, bY;
          const lY = "y" === YY ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const YY = this.scrollElement();
            return YY && YY[lY] || 0
          }
          return RQ ? "y" === YY ? RQ.scrollY || RQ.pageYOffset || (null === (QY = RQ.document) || void 0 === QY || null === (QY = QY.documentElement) || void 0 === QY ? void 0 : QY.scrollTop) || 0 : RQ.scrollX || RQ.pageXOffset || (null === (bY = RQ.document) || void 0 === bY || null === (bY = bY.documentElement) || void 0 === bY ? void 0 : bY.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const sp = YY => kV(null == YY ? void 0 : YY.config.mask_personal_data_properties, null == YY ? void 0 : YY.config.custom_personal_data_properties, null == YY ? void 0 : YY.config.disable_capture_url_hashes);
    var np = class {
        constructor(YY, QY, bY, lY) {
          this._onSessionIdCallback = YY => {
            const QY = this._getStored();
            if (QY && QY.sessionId === YY) return;
            const bY = {
              sessionId: YY,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [DQ]: bY
            })
          }, this._instance = YY, this._sessionIdManager = QY, this._persistence = bY, this._sessionSourceParamGenerator = lY || sp, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[DQ]
        }
        getSetOnceProps() {
          var YY;
          const QY = null === (YY = this._getStored()) || void 0 === YY ? void 0 : YY.props;
          return QY ? "r" in QY ? Yy(QY, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: QY.referringDomain,
            $pathname: QY.initialPathName,
            utm_source: QY.utm_source,
            utm_campaign: QY.utm_campaign,
            utm_medium: QY.utm_medium,
            utm_content: QY.utm_content,
            utm_term: QY.utm_term
          } : {}
        }
        getSessionProps() {
          const YY = {};
          return Eq(sq(this.getSetOnceProps()), ((QY, bY) => {
            "$current_url" === bY && (bY = "url"), YY[`$session_entry_${ob(bY)}`] = QY
          })), YY
        }
      },
      Mp = class {
        on(YY, QY) {
          return this._events[YY] || (this._events[YY] = []), this._events[YY].push(QY), () => {
            this._events[YY] = this._events[YY].filter((YY => YY !== QY))
          }
        }
        emit(YY, QY) {
          for (const bY of this._events[YY] || []) bY(QY);
          for (const bY of this._events["*"] || []) bY(YY, QY)
        }
        constructor() {
          this._events = {}
        }
      };
    const ap = Wq("[SessionId]"),
      Xp = 864e5;
    var Tp = class {
      on(YY, QY) {
        return this._eventEmitter.on(YY, QY)
      }
      constructor(YY, QY, bY) {
        var lY;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new Mp, this._sessionHasBeenIdleTooLong = (YY, QY) => !(!wb(YY) || !wb(QY)) && Math.abs(YY - QY) > this.sessionTimeoutMs, !YY.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === YY.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = YY.config, this._persistence = YY.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = QY || bB, this._windowIdGenerator = bY || bB;
        const HY = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * Xb(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, ap.createLogger("session_idle_timeout_seconds"), 1800), YY.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + HY + "_window_id", this._primary_window_exists_storage_key = "ph_" + HY + "_primary_window_exists", this._canUseSessionStorage()) {
          const YY = mB._parse(this._window_id_storage_key),
            QY = mB._parse(this._primary_window_exists_storage_key);
          YY && !QY ? this._windowId = YY : mB._remove(this._window_id_storage_key), mB._set(this._primary_window_exists_storage_key, !0)
        }(null === (lY = this._config.bootstrap) || void 0 === lY ? void 0 : lY.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(YY) {
        return mb(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(YY), this._sessionId && YY(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((QY => QY !== YY))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && mB._is_supported()
      }
      _setWindowId(YY) {
        YY !== this._windowId && (this._windowId = YY, this._canUseSessionStorage() && mB._set(this._window_id_storage_key, YY))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? mB._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(YY) {
        const QY = this._lastPersistedActivityTimestamp;
        return !jb(QY) && !jb(YY) && 5e3 > Math.abs(YY - QY)
      }
      _setSessionId(YY, QY, bY) {
        const lY = QY !== this._sessionActivityTimestamp,
          HY = !(YY !== this._sessionId || bY !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = bY, this._sessionActivityTimestamp = QY, this._sessionId = YY, HY && !lY || HY && this._isActivityChangeBelowGranularity(QY) || (this._lastPersistedActivityTimestamp = QY, this._persistence.register({
          [JY]: [QY, YY, bY]
        }))
      }
      _useCrossTabRefreshHardening() {
        var YY;
        const QY = null === (YY = this._config) || void 0 === YY ? void 0 : YY.persistence_save_debounce_ms;
        return wb(QY) && QY > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(JY) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var YY;
        if (jb(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, QY, bY] = this._getSessionId();
        QY === this._sessionId && bY === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [JY]: [this._sessionActivityTimestamp, null !== (YY = this._sessionId) && void 0 !== YY ? YY : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [YY] = this._getSessionId(), QY = wb(YY) ? YY : 0, bY = wb(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(QY, bY)
      }
      _isSessionIdleAfterCrossTabRefresh(YY) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(YY, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const YY = this._persistence.props[JY];
        return Db(YY) && 2 === YY.length && YY.push(YY[0]), YY || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bY = function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const bY = (YY => {
              const QY = YY.replace(/-/g, "");
              if (32 !== QY.length) throw new Error("Not a valid UUID");
              if ("7" !== QY[12]) throw new Error("Not a UUIDv7");
              return parseInt(QY.substring(0, 12), 16)
            })(YY);
            return bY > QY + 6e4 ? void ap.error("Bootstrap sessionID cannot be in the future") : bY
          } catch (YY) {
            return void ap.error("Invalid sessionID in bootstrap", YY)
          }
        }(YY);
        return !mb(bY) && (QY ? this._pendingBootstrapSession = {
          sessionId: YY,
          sessionStartTimestamp: bY
        } : this._setSessionId(YY, (new Date).getTime(), bY), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && RQ && (RQ.removeEventListener(nQ, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && mB._remove(this._primary_window_exists_storage_key)
        }, Xq(RQ, nQ, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const lY = QY || (new Date).getTime(),
          HY = this._sessionId;
        if (bY) this._lastCookieSyncTimestamp = lY;
        else if (jb(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > lY || lY - this._lastCookieSyncTimestamp >= 1e3) {
          var vY, qY;
          null === (vY = (qY = this._persistence).syncCookieProperties) || void 0 === vY || vY.call(qY), this._lastCookieSyncTimestamp = lY
        }
        let [, BY, VY] = this._getSessionId();
        const yY = !mb(HY) && BY !== HY,
          pY = this._freshestActivityTimestamp();
        let ZY = this._getWindowId();
        const fY = this._pendingBootstrapSession,
          CY = !!fY && (fY.sessionStartTimestamp > lY + 6e4 || lY - fY.sessionStartTimestamp > Xp),
          oY = fY ? CY : wb(VY) && Math.abs(lY - VY) > Xp;
        let FY = !1,
          xY = yY,
          KY = !BY || !!fY;
        const eY = BY;
        let DY = !KY && !YY && this._sessionHasBeenIdleTooLong(lY, pY);
        if (DY && (DY = this._isSessionIdleAfterCrossTabRefresh(lY), DY || ap.info("cross-tab refresh kept the session alive", {
            sessionId: BY
          }), [, BY, VY] = this._getSessionId(), DY || (KY = !BY || !!fY)), KY || DY || oY) {
          xY = !1;
          const YY = fY && !CY;
          BY = YY ? fY.sessionId : this._sessionIdGenerator(), ZY = this._windowIdGenerator(), ap.info("new session ID assigned", {
            sessionId: BY,
            windowId: ZY,
            bootstrapped: !!YY,
            changeReason: {
              noSessionId: KY,
              activityTimeout: DY,
              sessionPastMaximumLength: oY
            }
          }), VY = YY ? fY.sessionStartTimestamp : lY, this._pendingBootstrapSession = void 0, FY = !0
        } else ZY || (ZY = this._windowIdGenerator(), FY = !0), xY = xY || BY !== eY, xY && (ap.info("adopted cross-tab session id", {
          sessionId: BY,
          windowId: ZY
        }), FY = !0);
        const GY = wb(pY) && YY && !oY ? pY : lY,
          AY = wb(VY) ? VY : (new Date).getTime();
        this._setWindowId(ZY), this._setSessionId(BY, GY, AY), YY || this._resetIdleTimer();
        const LY = {
          noSessionId: KY,
          activityTimeout: DY,
          sessionPastMaximumLength: oY,
          crossTabAdoption: xY
        };
        return FY && this._sessionIdChangedHandlers.forEach((YY => YY(BY, ZY, LY))), {
          sessionId: BY,
          windowId: ZY,
          sessionStartTimestamp: AY,
          changeReason: FY ? LY : void 0,
          lastActivityTimestamp: pY
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const YY = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: YY
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Rp = function(YY, QY) {
      if (!YY) return !1;
      const bY = YY.userAgent;
      if (bY && ab(bY, QY)) return !0;
      try {
        const bY = null == YY ? void 0 : YY.userAgentData;
        if ((null == bY ? void 0 : bY.brands) && bY.brands.some((YY => ab(null == YY ? void 0 : YY.brand, QY)))) return !0
      } catch (YY) {}
      return !!YY.webdriver
    };

    function Sp() {
      return (Sp = sb((function*() {
        const YY = null == JQ ? void 0 : JQ.userAgentData;
        if (null == YY ? void 0 : YY.getHighEntropyValues) try {
          const QY = yield YY.getHighEntropyValues(["model"]), bY = null == QY ? void 0 : QY.model;
          return Pb(bY) && bY.length > 0 ? bY : void 0
        } catch (YY) {
          return void Oq.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", YY)
        }
      }))).apply(this, arguments)
    }

    function Jp(YY, QY) {
      let bY = `$survey_${QY}/${YY.id}`;
      return YY.current_iteration && YY.current_iteration > 0 && (bY = `$survey_${QY}/${YY.id}/${YY.current_iteration}`), bY
    }

    function kp(YY) {
      var QY;
      return !!(null === (QY = YY.conditions) || void 0 === QY || null === (QY = QY.events) || void 0 === QY || null === (QY = QY.values) || void 0 === QY ? void 0 : QY.length)
    }
    const YZ = (YY, QY) => {
        if (!(YY => {
            try {
              new RegExp(YY)
            } catch (YY) {
              return !1
            }
            return !0
          })(QY)) return !1;
        try {
          return new RegExp(QY).test(YY)
        } catch (YY) {
          return !1
        }
      },
      QZ = YY => YY.toLowerCase(),
      bZ = {
        exact: (YY, QY) => QY.some((QY => YY.some((YY => QY === YY)))),
        is_not: (YY, QY) => QY.every((QY => YY.every((YY => QY !== YY)))),
        regex: (YY, QY) => QY.some((QY => YY.some((YY => YZ(QY, YY))))),
        not_regex: (YY, QY) => QY.every((QY => YY.every((YY => !YZ(QY, YY))))),
        icontains: (YY, QY) => QY.map(QZ).some((QY => YY.map(QZ).some((YY => QY.includes(YY))))),
        not_icontains: (YY, QY) => QY.map(QZ).every((QY => YY.map(QZ).every((YY => !QY.includes(YY))))),
        gt: (YY, QY) => QY.some((QY => {
          const bY = parseFloat(QY);
          return !isNaN(bY) && YY.some((YY => bY > parseFloat(YY)))
        })),
        lt: (YY, QY) => QY.some((QY => {
          const bY = parseFloat(QY);
          return !isNaN(bY) && YY.some((YY => bY < parseFloat(YY)))
        }))
      };

    function lZ(YY, QY) {
      return !YY || Object.entries(YY).every((YY => {
        let [bY, lY] = YY;
        const HY = null == QY ? void 0 : QY[bY];
        if (null == HY) return !1;
        const vY = bZ[lY.operator];
        return !!vY && vY(lY.values.map(String), [String(HY)])
      }))
    }

    function HZ(YY, QY, bY) {
      return OV({
        distinct_id: YY,
        userPropertiesToSet: QY,
        userPropertiesToSetOnce: bY
      })
    }
    const vZ = "custom",
      qZ = "i.posthog.com",
      BZ = /^\/static\//,
      VZ = ["/s/", "/e/", "/i/"];
    var yZ = class {
      constructor(YY) {
        this._regionCache = {}, this.instance = YY
      }
      get apiHost() {
        const YY = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === YY ? "https://us.i.posthog.com" : YY
      }
      get flagsApiHost() {
        const YY = this.instance.config.flags_api_host;
        return YY ? YY.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var YY;
        let QY = null === (YY = this.instance.config.ui_host) || void 0 === YY ? void 0 : YY.replace(/\/$/, "");
        return QY || (QY = this.apiHost.replace(`.${qZ}`, ".posthog.com")), "https://app.posthog.com" === QY ? "https://us.posthog.com" : QY
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : vZ), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(YY) {
        if (!BZ.test(YY)) return;
        const QY = this.instance.config.asset_host;
        return "string" == typeof QY && QY.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(YY) {
        const QY = WV(YY);
        return QY ? QY.protocol + "//" + QY.host + QY.pathname : void 0
      }
      _prepareEndpoint(YY, QY, bY) {
        if ("ui" === YY) return bY;
        let lY = bY;
        const HY = this.instance.config.rewriteRequestPath;
        if (HY) {
          var vY;
          const YY = (null === (vY = WV(bY)) || void 0 === vY ? void 0 : vY.href) || bY;
          lY = HY(new URL(YY)).toString()
        }
        if (HY && "api" === YY && VZ.some((YY => 0 === QY.indexOf(YY)))) {
          const YY = this._urlKey(lY);
          if (YY) {
            const QY = this.apiHost;
            let bY = this._ingestionEndpoints;
            (null == bY ? void 0 : bY.apiHost) === QY && bY.rewriteRequestPath === HY || (bY = {
              apiHost: QY,
              rewriteRequestPath: HY,
              urls: new Set
            }, this._ingestionEndpoints = bY), bY.urls.add(YY)
          }
        }
        return lY
      }
      isIngestionEndpoint(YY) {
        const QY = this._ingestionEndpoints,
          bY = this._urlKey(YY);
        return (null == QY ? void 0 : QY.apiHost) === this.apiHost && QY.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!bY && QY.urls.has(bY)
      }
      endpointFor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (QY && (QY = "/" === QY[0] ? QY : `/${QY}`), "ui" === YY) return this._prepareEndpoint(YY, QY, this.uiHost + QY);
        if ("flags" === YY) return this._prepareEndpoint(YY, QY, this.flagsApiHost + QY);
        if ("assets" === YY) {
          const bY = this._staticAssetHostOverride(QY);
          if (bY) return this._prepareEndpoint(YY, QY, `${bY}${QY}`)
        }
        if (this.region === vZ) return this._prepareEndpoint(YY, QY, this.apiHost + QY);
        const bY = qZ + QY;
        switch (YY) {
          case "assets":
            return this._prepareEndpoint(YY, QY, `https://${this.region}-assets.${bY}`);
          case "api":
            return this._prepareEndpoint(YY, QY, `https://${this.region}.${bY}`)
        }
      }
    };
    const pZ = Wq("[Surveys]"),
      ZZ = YY => {
        try {
          const QY = (YY => ((YY, QY) => `seenSurvey_${function(YY){return YY.current_iteration&&YY.current_iteration>0?`${YY.id}_${YY.current_iteration}`:YY.id}(QY)}`)(0, YY))(YY);
          if (localStorage.getItem(QY)) return;
          localStorage.setItem(QY, "true")
        } catch (YY) {
          pZ.error("Failed to persist survey seen state", YY)
        }
      },
      fZ = [ey, Gy, Dy],
      CZ = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: cy
      },
      oZ = Wq("[PostHog ExternalIntegrations]"),
      FZ = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var xZ = class {
      constructor(YY) {
        this._instance = YY
      }
      _loadScript(YY, QY) {
        var bY, lY;
        null === (bY = Bb.__PosthogExtensions__) || void 0 === bY || null === (lY = bY.loadExternalDependency) || void 0 === lY || lY.call(bY, this._instance, YY, (YY => {
          if (YY) return oZ.error("failed to load script", YY);
          QY()
        }))
      }
      startIfEnabledOrStop() {
        var YY;
        for (const [HY, vY] of Object.entries(null !== (YY = this._instance.config.integrations) && void 0 !== YY ? YY : {})) {
          var QY, bY, lY;
          vY && !(null === (QY = Bb.__PosthogExtensions__) || void 0 === QY || null === (QY = QY.integrations) || void 0 === QY ? void 0 : QY[HY]) && this._loadScript(FZ[HY], (() => {
            var YY;
            null === (YY = Bb.__PosthogExtensions__) || void 0 === YY || null === (YY = YY.integrations) || void 0 === YY || null === (YY = YY[HY]) || void 0 === YY || YY.start(this._instance)
          })), !vY && (null === (bY = Bb.__PosthogExtensions__) || void 0 === bY || null === (bY = bY.integrations) || void 0 === bY ? void 0 : bY[HY]) && (null === (lY = Bb.__PosthogExtensions__) || void 0 === lY || null === (lY = lY.integrations) || void 0 === lY || null === (lY = lY[HY]) || void 0 === lY || lY.stop())
        }
      }
    };
    const KZ = "autocapture",
      eZ = "featureFlags",
      DZ = "logs",
      GZ = "surveys";
    var AZ = class {
        constructor(YY) {
          this._instance = YY
        }
        initialize() {}
        get(YY) {
          const QY = this._instance.persistence;
          if ("string" == typeof YY) return null == QY ? void 0 : QY.get_property(YY);
          const bY = {};
          for (const lY of YY) {
            const YY = null == QY ? void 0 : QY.get_property(lY);
            mb(YY) || (bY[lY] = YY)
          }
          return bY
        }
        set(YY, QY) {
          var bY;
          null === (bY = this._instance.persistence) || void 0 === bY || bY.register("string" == typeof YY ? {
            [YY]: QY
          } : YY)
        }
        remove(YY) {
          var QY;
          null === (QY = this._instance.persistence) || void 0 === QY || QY.unregister(YY)
        }
      },
      LZ = class {
        constructor(YY) {
          this.instance = YY, this._logger = Oq, this.kv = new AZ(YY), this.onEvent = YY => wy(this.instance._addCaptureHook(((QY, bY) => {
            if (bY) try {
              YY({
                event: QY,
                properties: bY.properties
              })
            } catch (YY) {
              this._logger.error("Browser extension event listener failed", YY)
            }
          }))), this.onRemoteConfig = YY => {
            const QY = QY => {
                try {
                  YY(QY)
                } catch (YY) {
                  this._logger.error("Browser extension remote config listener failed", YY)
                }
              },
              bY = this.instance._internalEventEmitter.on("extensionsRemoteConfig", QY);
            return this.instance._lastRemoteConfig && QY(this.instance._lastRemoteConfig), wy(bY)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var YY;
          return null !== (YY = this.instance.get_property("$device_id")) && void 0 !== YY ? YY : this.distinctId
        }
        get deviceId() {
          const YY = this.instance.get_property(PY);
          return "string" == typeof YY ? YY : void 0
        }
        get library() {
          return {
            name: vY.LIB_NAME,
            version: vY.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var YY, QY;
          return null !== (YY = null === (QY = this.instance.persistence) || void 0 === QY ? void 0 : QY.get_initial_props()) && void 0 !== YY ? YY : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var YY, QY, bY, lY, HY;
            const vY = null === (YY = this.instance.sessionManager) || void 0 === YY ? void 0 : YY.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (QY = null == vY ? void 0 : vY.sessionId) && void 0 !== QY ? QY : "",
              windowId: null !== (bY = null == vY ? void 0 : vY.windowId) && void 0 !== bY ? bY : "",
              sessionStartTimestamp: null !== (lY = null == vY ? void 0 : vY.sessionStartTimestamp) && void 0 !== lY ? lY : 0,
              lastActivityTimestamp: null !== (HY = null == vY ? void 0 : vY.lastActivityTimestamp) && void 0 !== HY ? HY : 0
            }
          } catch (YY) {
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
          return Gb(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(YY) {
          let QY;
          switch (YY) {
            case eZ:
            case "featureFlagsCommon":
              QY = this.instance.featureFlags;
              break;
            case DZ:
              QY = this.instance.logs;
              break;
            case GZ:
              QY = this.instance.surveys;
              break;
            case KZ:
              QY = this.instance.autocapture
          }
          return QY
        }
        capture(YY, QY, bY) {
          bY ? this.instance.capture(YY, QY, {
            timestamp: bY.timestamp,
            uuid: bY.uuid,
            $set: bY.set,
            $set_once: bY.setOnce
          }) : this.instance.capture(YY, QY)
        }
        registerDynamicEventProperties(YY) {
          return wy(this.instance._registerExtensionEventProperties(YY))
        }
        sendRequest(YY) {
          var QY = this;
          return sb((function*(YY) {
            let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var lY;
            const HY = null !== (lY = bY.target) && void 0 !== lY ? lY : "api",
              vY = QY.instance.requestRouter.endpointFor(HY, YY),
              qY = "api" === HY && "/i/v1/logs" === YY,
              BY = {
                method: bY.method,
                url: bY.query ? Lp(vY, bY.query) : vY,
                data: bY.body,
                headers: bY.headers,
                timeout: bY.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: bY.transport,
                compression: bY.compression,
                compressionFallback: "flags" === bY.target && "best-available" === bY.compression ? yb.Base64 : void 0,
                timestampMode: bY.sentAt
              };
            return qY && (BY.batchKey = "logs"), "sendBeacon" === bY.transport ? (QY.instance._send_request(BY), {
              statusCode: 202
            }) : new Promise((YY => {
              BY.callback = YY, QY.instance._send_request(BY)
            }))
          })).apply(this, arguments)
        }
      };
    const mZ = {};
    let PZ = 0;
    const rZ = () => {},
      jZ = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      cZ = "Surveys module not available",
      hZ = "sanitize_properties is deprecated. Use before_send instead",
      wZ = "Invalid value for property_denylist config: ",
      dZ = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      gZ = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      zZ = YY => "$" === YY.charAt(0) && !fb(gZ, YY),
      iZ = /^[A-Za-z0-9_-]{1,400}$/,
      uZ = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      OZ = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      WZ = ["token", "distinct_id", jQ],
      tZ = "posthog",
      EZ = YY => {
        const QY = {};
        return YY && "unset" !== YY ? ("2025-11-30" > YY || (QY.strictMinimumDuration = !0), "2026-05-30" > YY || (QY.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > YY || (QY.streamNetworkBody = !0), "2026-08-30" > YY || (QY.captureJsonLd = !0), QY) : QY
      },
      UZ = YY => {
        var QY;
        return eH({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: aq(null == kQ ? void 0 : kQ.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: rZ,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != YY ? YY : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Yb && Pb(null == Yb ? void 0 : Yb.search) && -1 !== Yb.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == RQ || null === (QY = RQ.location) || void 0 === QY ? void 0 : QY.protocol),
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
          on_request_error(YY) {
            Oq.error("Bad HTTP status: " + YY.statusCode + " " + YY.text)
          },
          get_device_id: YY => YY,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: sQ,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: rZ
        }, (YY => ({
          rageclick: YY && YY >= "2026-05-30" ? {
            content_ignorelist: nB,
            ignore_text_selection: !0
          } : !YY || "2025-11-30" > YY || {
            content_ignorelist: !0
          },
          capture_pageview: !YY || "2025-05-24" > YY || "history_change",
          session_recording: EZ(YY),
          external_scripts_inject_target: YY && YY >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: YY && YY >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: YY && YY >= "2026-05-30" ? 250 : 0,
          split_storage: !(!YY || "2026-05-30" > YY),
          detect_google_search_app: !(!YY || "2026-05-30" > YY),
          disable_capture_url_hashes: !(!YY || "2026-06-25" > YY),
          cookieWinsOnConflict: !(!YY || "unset" === YY || "2026-08-29" > YY)
        }))(YY))
      },
      NZ = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      IZ = YY => {
        const QY = {};
        for (const [HY, vY] of NZ) mb(YY[HY]) || (QY[vY] = YY[HY]);
        const bY = Uq({}, QY, YY),
          lY = YY.__preview_external_dependency_versioned_paths;
        return mb(lY) || (mb(YY.strict_script_versioning) && (bY.strict_script_versioning = !!lY), Pb(lY) && mb(YY.asset_host) && (bY.asset_host = lY)), Db(YY.property_blacklist) && (mb(YY.property_denylist) ? bY.property_denylist = YY.property_blacklist : Db(YY.property_denylist) ? bY.property_denylist = [...YY.property_blacklist, ...YY.property_denylist] : Oq.error(wZ + YY.property_denylist)), bY
      };
    var sZ = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(YY) {
          Oq.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = YY
        }
      },
      nZ = class YY {
        _removeExtension(YY) {
          if (!YY) return;
          const QY = this._extensions.indexOf(YY); - 1 !== QY && this._extensions.splice(QY, 1)
        }
        _replaceExtension(YY, QY) {
          var bY;
          return this._removeExtension(YY), this._extensions.push(QY), null === (bY = QY.initialize) || void 0 === bY || bY.call(QY), QY
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const YY = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!YY && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let QY, bY, lY;
          YY ? (QY = `persistence is set to '${this.config.persistence}'`, bY = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", lY = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (QY = "persistence is disabled (disable_persistence is true)", bY = "on every page load", lY = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${QY} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${bY}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${lY}`)
        }
        _syncCookielessIdentity() {
          const YY = this.persistence;
          if (!YY || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || YY.load(!0);
          const QY = this.get_distinct_id();
          if (!QY || "$posthog_cookieless" === QY) {
            const QY = this.config.get_device_id(bB());
            this.register({
              distinct_id: QY,
              $device_id: QY
            }), YY.set_property(eQ, NQ)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var YY, QY;
          return null !== (YY = null === (QY = this.featureFlags) || void 0 === QY ? void 0 : QY.hasLoadedFlags) && void 0 !== YY && YY
        }
        get flagsEndpointWasHit() {
          var YY, QY;
          return null !== (YY = null === (QY = this.featureFlags) || void 0 === QY ? void 0 : QY.hasLoadedFlags) && void 0 !== YY && YY
        }
        constructor() {
          var QY;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new sZ, this._personProcessingSetOncePropertiesSent = !1, this.version = vY.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new Mp, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = UZ(), this.SentryIntegration = rV, this.sentryIntegration = YY => function(YY, QY) {
            const bY = PV(YY, QY);
            return {
              name: mV,
              processEvent: YY => bY(YY)
            }
          }(this, YY), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new Ip(this), this.pageViewManager = new jV(this), this.rateLimiter = new uy(this), this.requestRouter = new yZ(this), this.consent = new PB(this), this.externalIntegrations = new xZ(this);
          const bY = null !== (QY = YY.__defaultExtensionClasses) && void 0 !== QY ? QY : {};
          this.featureFlags = bY.featureFlags && new bY.featureFlags(this), this.toolbar = bY.toolbar && new bY.toolbar(this), this.surveys = bY.surveys && new bY.surveys(this), this.conversations = bY.conversations && new bY.conversations(this), this.logs = bY.logs && new bY.logs(this), this.metrics = bY.metrics && new bY.metrics(this), this.experiments = bY.experiments && new bY.experiments(this), this.exceptions = bY.exceptions && new bY.exceptions(this), this.people = {
            set: (YY, QY, bY) => {
              const lY = Pb(YY) ? {
                [YY]: QY
              } : YY;
              this.setPersonProperties(lY), null == bY || bY({})
            },
            set_once: (YY, QY, bY) => {
              const lY = Pb(YY) ? {
                [YY]: QY
              } : YY;
              this.setPersonProperties(void 0, lY), null == bY || bY({})
            }
          }, this.on("eventCaptured", (YY => Oq.info(`send "${null==YY?void 0:YY.event}"`, YY)))
        }
        init(QY, bY, lY) {
          if (lY && lY !== tZ) {
            var HY;
            const vY = null !== (HY = mZ[lY]) && void 0 !== HY ? HY : new YY;
            return vY._init(QY, bY, lY), mZ[lY] = vY, mZ[tZ][lY] = vY, vY
          }
          return this._init(QY, bY, lY)
        }
        _init(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bY = arguments.length > 2 ? arguments[2] : void 0;
          var lY, HY, qY;
          const BY = Pb(YY) ? YY.trim() : "";
          if (!BY) return Oq.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var VY;
          if (this.__loaded) return BY !== (null === (VY = this.config) || void 0 === VY ? void 0 : VY.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${BY}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = UZ(QY.defaults), QY.debug = this._checkLocalStorageForDebug(QY.debug), this._originalUserConfig = QY, this._triggered_notifs = [], QY.person_profiles ? this._initialPersonProfilesConfig = QY.person_profiles : QY.process_person && (this._initialPersonProfilesConfig = QY.process_person);
          const yY = UZ(QY.defaults),
            pY = IZ(QY),
            ZY = Uq({}, yY, pY, {
              name: bY,
              token: BY
            });
          Ab(yY.rageclick) && Ab(pY.rageclick) && (ZY.rageclick = Uq({}, yY.rageclick, pY.rageclick)), Ab(yY.session_recording) && Ab(pY.session_recording) && (ZY.session_recording = Uq({}, yY.session_recording, pY.session_recording)), this.set_config(ZY), this.config.on_xhr_error && Oq.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = QY.disable_compression ? void 0 : Fy.GZipJS;
          const fY = this._is_persistence_disabled(),
            CY = !this._inCookielessMode();
          if (this.persistence = new oy(this.config, fY, !0, CY), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new oy(eH(eH({}, this.config), {}, {
              persistence: "sessionStorage"
            }), fY, !1, CY), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !fY && mB._is_supported()) {
            const YY = mB._parse(this._sessionRegisteredPropertiesStorageKey);
            Db(YY) && YY.forEach((YY => {
              Pb(YY) && this._sessionRegisteredPropKeys.add(YY)
            }))
          } else mB._remove(this._sessionRegisteredPropertiesStorageKey);
          const oY = eH({}, this.persistence.props),
            FY = eH({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new Ep(((YY, QY) => this._send_retriable_request(YY, QY)), this.config.request_queue_config), this._retryQueue = new Np(this), this.__request_queue = [];
          const xY = this._inCookielessMode();
          xY || (this.sessionManager = new Tp(this), this.sessionPropsManager = new np(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((YY, QY, bY) => {
            ((null == bY ? void 0 : bY.activityTimeout) || (null == bY ? void 0 : bY.sessionPastMaximumLength) || (null == bY ? void 0 : bY.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (Oq.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(xY)
          }), 0)) : (Oq.info("Initializing extensions synchronously"), this._initExtensions(xY)), vY.DEBUG = vY.DEBUG || this.config.debug, vY.DEBUG && Oq.info("Starting in debug mode", {
            this: this,
            config: QY,
            thisC: eH({}, this.config),
            p: oY,
            s: FY
          }), this.config.identity_distinct_id && !(null === (lY = QY.bootstrap) || void 0 === lY ? void 0 : lY.distinctID) && (QY.bootstrap = eH(eH({}, QY.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const KY = null === (HY = QY.bootstrap) || void 0 === HY ? void 0 : HY.distinctID;
          if (this._hasStableInitialDistinctId = !!KY && !rb(KY), null === (qY = QY.bootstrap) || void 0 === qY ? void 0 : qY.distinctID) {
            const YY = QY.bootstrap.distinctID,
              bY = this.get_distinct_id(),
              lY = this.persistence.get_property(eQ);
            if (QY.bootstrap.isIdentifiedID && null != bY && bY !== YY && "anonymous" === lY) this.identify(YY);
            else if (QY.bootstrap.isIdentifiedID && null != bY && bY !== YY && "identified" === lY) Oq.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const bY = this.config.get_device_id(bB()),
                lY = QY.bootstrap.isIdentifiedID ? bY : YY;
              this.persistence.set_property(eQ, QY.bootstrap.isIdentifiedID ? IQ : NQ), this.register({
                distinct_id: YY,
                $device_id: lY
              })
            }
          }
          if (xY) this.register_once({
            distinct_id: rQ,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const YY = this.config.get_device_id(bB());
            this.register_once({
              distinct_id: YY,
              $device_id: YY
            }, ""), this.persistence.set_property(eQ, NQ)
          }
          return Xq(RQ, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), Xq(RQ, "pageshow", (() => {
            var YY;
            this._isPageUnloading = !1, this._isShutdown || null === (YY = this._retryQueue) || void 0 === YY || YY.resume()
          })), QY.segment ? LV(this, (() => this._loaded())) : this._loaded(), Gb(this.config._onCapture) && this.config._onCapture !== rZ && (Oq.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (YY => this.config._onCapture(YY.event, YY)))), this.config.ip && Oq.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Sp.apply(this, arguments)
          }().then((YY => {
            YY && this.register({
              [rY]: YY
            })
          })).catch(rZ), this
        }
        _isSharedExtension(YY) {
          const QY = YY;
          return Pb(QY.name) && Gb(QY.setup)
        }
        _enrollExtension(YY, QY) {
          var bY = this;
          this._isSharedExtension(YY) ? QY.push(sb((function*() {
            try {
              yield YY.setup(bY._getBrowserClientAdapter())
            } catch (bY) {
              Oq.error(`Failed to set up extension "${YY.name}"`, bY);
              try {
                var QY;
                yield null === (QY = YY.dispose) || void 0 === QY ? void 0 : QY.call(YY)
              } catch (QY) {
                Oq.error(`Failed to dispose extension "${YY.name}"`, QY)
              }
            }
          }))) : this._extensions.push(YY)
        }
        _enrollFeatureFlags() {
          var QY, bY, lY, HY = this;
          const vY = null !== (QY = null === (bY = this.config.__extensionClasses) || void 0 === bY ? void 0 : bY.featureFlags) && void 0 !== QY ? QY : null === (lY = YY.__defaultExtensionClasses) || void 0 === lY ? void 0 : lY.featureFlags;
          var qY, BY, VY;
          if (vY)
            if (this.featureFlags && this.featureFlags instanceof vY || (null === (qY = this._featureFlagsReloadingUnsubscribe) || void 0 === qY || qY.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new vY(this)), Gb(this.featureFlags.onReloading) && Gb(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const YY = this.featureFlags;
                sb((function*() {
                  try {
                    yield YY.setup(HY._getBrowserClientAdapter())
                  } catch (QY) {
                    Oq.error("Failed to set up feature flags", QY);
                    const lY = HY._featureFlagsReloadingUnsubscribe;
                    HY._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == lY || lY()
                    } catch (YY) {
                      Oq.error("Failed to unsubscribe feature flag reloading", YY)
                    }
                    try {
                      yield YY.dispose()
                    } catch (YY) {
                      Oq.error("Failed to dispose feature flags", YY)
                    }
                  }
                }))()
              }
            } else null === (BY = (VY = this.featureFlags).initialize) || void 0 === BY || BY.call(VY)
        }
        _initExtensions(QY) {
          const bY = performance.now(),
            lY = eH(eH({}, YY.__defaultExtensionClasses), this.config.__extensionClasses),
            HY = [];
          var vY, qY, BY, VY, yY, pY, ZY, fY;
          lY.exceptions && this._extensions.push(this.exceptions = null !== (vY = this.exceptions) && void 0 !== vY ? vY : new lY.exceptions(this)), lY.historyAutocapture && this._extensions.push(this.historyAutocapture = new lY.historyAutocapture(this)), lY.tracingHeaders && this._extensions.push(this.tracingHeaders = new lY.tracingHeaders(this)), lY.siteApps && this._extensions.push(this.siteApps = new lY.siteApps(this)), lY.sessionRecording && !QY && this._extensions.push(this.sessionRecording = new lY.sessionRecording(this)), this.config.disable_scroll_properties || HY.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), lY.autocapture && this._enrollExtension(this.autocapture = new lY.autocapture(this), HY), lY.surveys && this._enrollExtension(this.surveys = null !== (qY = this.surveys) && void 0 !== qY ? qY : new lY.surveys(this), HY), lY.logs && this._enrollExtension(this.logs = null !== (BY = this.logs) && void 0 !== BY ? BY : new lY.logs(this), HY), lY.metrics && this._extensions.push(this.metrics = null !== (VY = this.metrics) && void 0 !== VY ? VY : new lY.metrics(this)), lY.conversations && this._extensions.push(this.conversations = null !== (yY = this.conversations) && void 0 !== yY ? yY : new lY.conversations(this)), lY.productTours && this._extensions.push(this.productTours = new lY.productTours(this)), lY.heatmaps && this._extensions.push(this.heatmaps = new lY.heatmaps(this)), lY.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new lY.webVitalsAutocapture(this)), lY.exceptionObserver && this._extensions.push(this.exceptionObserver = new lY.exceptionObserver(this)), lY.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new lY.deadClicksAutocapture(this, DV)), lY.toolbar && this._extensions.push(this.toolbar = null !== (pY = this.toolbar) && void 0 !== pY ? pY : new lY.toolbar(this)), lY.experiments && this._extensions.push(this.experiments = null !== (ZY = this.experiments) && void 0 !== ZY ? ZY : new lY.experiments(this)), lY.webMCP && this._extensions.push(this.webMCP = null !== (fY = this.webMCP) && void 0 !== fY ? fY : new lY.webMCP(this)), this._extensions.forEach((YY => {
            YY.initialize && HY.push((() => {
              var QY;
              null === (QY = YY.initialize) || void 0 === QY || QY.call(YY)
            }))
          })), HY.push((() => {
            if (this._pendingRemoteConfig) {
              const YY = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((QY => {
                var bY;
                return null === (bY = QY.onRemoteConfig) || void 0 === bY ? void 0 : bY.call(QY, YY)
              }))
            }
          })), this._processInitTaskQueue(HY, bY)
        }
        _processInitTaskQueue(YY, QY) {
          for (; YY.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - QY >= 30 && YY.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(YY, QY)
            }), 0));
            const bY = YY.shift();
            if (bY) try {
              bY()
            } catch (YY) {
              Oq.error("Error initializing extension:", YY)
            }
          }
          const bY = Math.round(performance.now() - QY);
          this.register_for_session({
            [cQ]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [hQ]: bY
          }), this.config.__preview_deferred_init_extensions && Oq.info(`PostHog extensions initialized (${bY}ms)`)
        }
        _onRemoteConfig(YY) {
          if (!kQ || !kQ.body) return Oq.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(YY)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = YY), this._lastRemoteConfig = YY, this.compression = void 0, YY.ok) {
            var QY;
            const bY = YY.config;
            bY.supportedCompression && !this.config.disable_compression && (this.compression = fb(bY.supportedCompression, Fy.GZipJS) ? Fy.GZipJS : fb(bY.supportedCompression, Fy.Base64) ? Fy.Base64 : void 0), (null === (QY = bY.analytics) || void 0 === QY ? void 0 : QY.endpoint) && (this.analyticsDefaultEndpoint = bY.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : sQ
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", YY), this._extensions.forEach((QY => {
            var bY;
            return null === (bY = QY.onRemoteConfig) || void 0 === bY ? void 0 : bY.call(QY, YY)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (YY) {
            Oq.critical("`loaded` function failed", YY)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Yb ? void 0 : Yb.hostname)) {
            const YY = Yb.hostname,
              QY = this.config.internal_or_test_user_hostname;
            ("string" == typeof QY ? YY === QY : QY.test(YY)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Wy(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var YY;
          this.is_capturing() && this.config.request_batching && (null === (YY = this._requestQueue) || void 0 === YY || YY.enable())
        }
        _dom_loaded() {
          this.is_capturing() && tq(this.__request_queue, (YY => this._send_retriable_request(YY))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var YY, QY, bY, lY, HY, vY;
          this._isPageUnloading = !0, null === (YY = this.surveys) || void 0 === YY || null === (QY = YY.handlePageUnload) || void 0 === QY || QY.call(YY), null === (bY = this.metrics) || void 0 === bY || bY.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(aQ), null === (lY = this.logs) || void 0 === lY || lY.flushLogs("sendBeacon"), null === (HY = this._requestQueue) || void 0 === HY || HY.unload(), null === (vY = this._retryQueue) || void 0 === vY || vY.unload()) : this._shouldCapturePageleave() && this.capture(aQ, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(YY) {
          tp(this, YY)
        }
        _send_retriable_request(YY, QY) {
          this._retryQueue ? this._retryQueue.retriableRequest(YY, QY) : this._send_request(QY ? eH(eH({}, YY), {}, {
            transport: QY
          }) : YY)
        }
        _execute_array(YY) {
          PZ++;
          try {
            let QY;
            const bY = [],
              lY = [],
              HY = [];
            tq(YY, (YY => {
              if (YY)
                if (QY = YY[0], Db(QY)) HY.push(YY);
                else if (Gb(YY)) try {
                YY.call(this)
              } catch (QY) {
                Oq.error("Error executing queued PostHog call", YY, QY)
              } else Db(YY) && "alias" === QY ? bY.push(YY) : Db(YY) && -1 !== QY.indexOf("capture") && Gb(this[QY]) ? HY.push(YY) : lY.push(YY)
            }));
            const vY = function(YY, QY) {
              tq(YY, (function(YY) {
                try {
                  if (Db(YY[0])) {
                    let bY = QY;
                    Eq(YY, (function(YY) {
                      bY = bY[YY[0]].apply(bY, YY.slice(1))
                    }))
                  } else QY[YY[0]].apply(QY, YY.slice(1))
                } catch (QY) {
                  Oq.error("Error executing queued PostHog call", YY, QY)
                }
              }))
            };
            vY(bY, this), vY(lY, this), vY(HY, this)
          } finally {
            PZ--
          }
        }
        push(QY) {
          if (PZ > 0 && Db(QY) && Pb(QY[0])) {
            const bY = YY.prototype[QY[0]];
            Gb(bY) && bY.apply(this, QY.slice(1))
          } else this._execute_array([QY])
        }
        get _facebookClickIdChannel() {
          return {
            property: hY,
            persistenceKey: wY,
            cookieName: "_fbc",
            pattern: uZ,
            register: (YY, QY) => {
              var bY;
              return null === (bY = this.persistence) || void 0 === bY ? void 0 : bY.register({
                [wY]: {
                  value: YY,
                  delivered: QY
                }
              })
            },
            unregister: () => {
              var YY;
              return null === (YY = this.persistence) || void 0 === YY ? void 0 : YY.unregister(wY)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: dY,
            persistenceKey: gY,
            cookieName: "_fbp",
            pattern: OZ,
            register: (YY, QY) => {
              var bY;
              return null === (bY = this.persistence) || void 0 === bY ? void 0 : bY.register({
                [gY]: {
                  value: YY,
                  delivered: QY
                }
              })
            },
            unregister: () => {
              var YY;
              return null === (YY = this.persistence) || void 0 === YY ? void 0 : YY.unregister(gY)
            }
          }
        }
        _getPersistedMetaIdentifier(YY) {
          var QY;
          const bY = null === (QY = this.persistence) || void 0 === QY ? void 0 : QY.get_property(YY.persistenceKey);
          return Pb(bY) && YY.pattern.test(bY) ? {
            value: bY,
            delivered: !1
          } : Ab(bY) && Pb(bY.value) && YY.pattern.test(bY.value) ? {
            value: bY.value,
            delivered: !0 === bY.delivered
          } : void 0
        }
        _storeMetaIdentifier(YY, QY, bY) {
          return QY === (null == bY ? void 0 : bY.value) ? {
            value: QY,
            pending: !bY.delivered
          } : (YY.register(QY, !1), {
            value: QY,
            pending: !0
          })
        }
        _readMetaCookie(YY) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const QY = Rq(YY.cookieName);
          return Pb(QY) && YY.pattern.test(QY) ? QY : void 0
        }
        _updateFacebookClickId(YY, QY, bY, lY) {
          if (!this.persistence) return;
          const HY = this._facebookClickIdChannel;
          this.persistence.refreshKey(HY.persistenceKey);
          const vY = this._getPersistedMetaIdentifier(HY);
          if (lY) return void HY.unregister();
          if (bY) return Pb(QY) && uZ.test(QY) ? this._storeMetaIdentifier(HY, QY, vY) : void HY.unregister();
          const qY = Pb(YY) && iZ.test(YY) ? YY : void 0,
            BY = this._readMetaCookie(HY);
          return BY && ((YY, QY, bY) => {
            const lY = YY.split(".");
            if (QY) return lY[3] === QY;
            if (!bY) return !0;
            const HY = bY.value.split(".");
            return lY[3] === HY[3] || Number(lY[2]) > Number(HY[2])
          })(BY, qY, vY) ? this._storeMetaIdentifier(HY, BY, vY) : qY ? (null == vY ? void 0 : vY.value.split(".")[3]) === qY ? {
            value: vY.value,
            pending: !vY.delivered
          } : this._storeMetaIdentifier(HY, `fb.1.${Date.now()}.${qY}`, vY) : vY ? {
            value: vY.value,
            pending: !vY.delivered
          } : void 0
        }
        _updateFacebookBrowserId(YY, QY, bY) {
          if (!this.persistence) return;
          const lY = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(lY.persistenceKey);
          const HY = this._getPersistedMetaIdentifier(lY);
          if (bY) return void lY.unregister();
          if (QY) return Pb(YY) && OZ.test(YY) ? this._storeMetaIdentifier(lY, YY, HY) : void lY.unregister();
          const vY = this._readMetaCookie(lY);
          return vY ? this._storeMetaIdentifier(lY, vY, HY) : HY ? {
            value: HY.value,
            pending: !HY.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(YY, QY) {
          if (!this.persistence) return;
          this.persistence.refreshKey(YY.persistenceKey);
          const bY = this._getPersistedMetaIdentifier(YY);
          (null == bY ? void 0 : bY.value) !== QY || bY.delivered || YY.register(QY, !0)
        }
        capture(YY, QY, bY) {
          var lY, HY;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void Oq.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (mb(YY) || !Pb(YY)) return void Oq.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === YY && this._inCookielessMode()) return;
          const vY = !this.config.opt_out_useragent_filter && this._is_bot();
          if (vY && !this.config.__preview_capture_bot_pageviews) return;
          const qY = (null == bY ? void 0 : bY.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == qY ? void 0 : qY.isRateLimited) return void Oq.critical("This capture call is ignored due to client rate limiting.");
          let BY;
          (null == QY ? void 0 : QY.$current_url) && !Pb(null == QY ? void 0 : QY.$current_url) && (Oq.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == QY || delete QY.$current_url), "$exception" !== YY || (null == bY ? void 0 : bY._originatedFromCaptureException) || Oq.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (BY = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const VY = new Date,
            yY = (null == bY ? void 0 : bY.timestamp) || VY,
            pY = VH(null == bY ? void 0 : bY.uuid, bB);
          let ZY = {
            uuid: pY,
            event: YY,
            properties: this.calculateEventProperties(YY, QY || {}, yY, pY)
          };
          "$pageview" === YY && this.config.__preview_capture_bot_pageviews && vY && (ZY.event = "$bot_pageview", ZY.properties.$browser_type = "bot"), qY && (ZY.properties.$lib_rate_limit_remaining_tokens = qY.remainingTokens);
          const fY = "$feature_flag_called" === YY && !1 === ZY.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == bY ? void 0 : bY.$set) && !fY && (ZY.$set = null == bY ? void 0 : bY.$set);
          const CY = Ab(null == QY ? void 0 : QY.$set) ? QY.$set : void 0,
            oY = Db(null == QY ? void 0 : QY.$unset) ? QY.$unset : [],
            FY = (null == bY ? void 0 : bY.$unset) || [],
            xY = YY => {
              var QY;
              const lY = !!(null == bY ? void 0 : bY.$set) && YY in bY.$set;
              return {
                hasProvided: lY || !!CY && YY in CY,
                provided: lY ? null == bY || null === (QY = bY.$set) || void 0 === QY ? void 0 : QY[YY] : null == CY ? void 0 : CY[YY],
                unset: -1 !== oY.indexOf(YY) || -1 !== FY.indexOf(YY)
              }
            },
            KY = xY(hY),
            eY = xY(dY),
            DY = [{
              channel: this._facebookClickIdChannel,
              hasProvided: KY.hasProvided,
              update: this._updateFacebookClickId(null == BY ? void 0 : BY.fbclid, KY.provided, KY.hasProvided, KY.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: eY.hasProvided,
              update: this._updateFacebookBrowserId(eY.provided, eY.hasProvided, eY.unset)
            }];
          for (const {
              channel: hY,
              hasProvided: dY,
              update: gY
            }
            of DY) gY && !0 === ZY.properties.$process_person_profile && gY.pending && !dY && !fY && (ZY.$set = eH({
            [hY.property]: gY.value
          }, ZY.$set));
          const GY = null == bY ? void 0 : bY.$unset;
          GY && (ZY.$unset = GY);
          const AY = fY ? void 0 : this._calculate_set_once_properties(null == bY ? void 0 : bY.$set_once, YY !== TQ, YY === XQ);
          if (AY && (ZY.$set_once = AY), (null == bY ? void 0 : bY._noTruncate) || (LY = this.config.properties_string_max_length, ZY = function(YY, QY) {
              const bY = new Set;
              return function YY(lY, HY) {
                if (lY !== Object(lY)) return QY ? QY(lY) : lY;
                if (bY.has(lY)) return;
                let vY;
                if (bY.add(lY), Db(lY)) vY = [], tq(lY, (QY => {
                  vY.push(YY(QY))
                }));
                else {
                  const QY = {};
                  Eq(Ob(lY) ? nq(lY) : lY, ((lY, HY) => {
                    bY.has(lY) || (QY[HY] = YY(lY, HY))
                  })), vY = QY
                }
                return vY
              }(YY)
            }(ZY, (YY => Pb(YY) ? YY.slice(0, LY) : YY))), ZY.timestamp = yY, mb(null == bY ? void 0 : bY.timestamp) || (ZY.properties.$event_time_override_provided = !0, ZY.properties.$event_time_override_system_time = VY), fY && (ZY.properties = function(YY) {
              let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const bY = {},
                lY = QY => {
                  void 0 !== YY[QY] && (bY[QY] = YY[QY])
                };
              return Fv.forEach(lY), QY.forEach(lY), bY
            }(ZY.properties, WZ)), YY === Ly || YY === my) {
            const bY = null == QY ? void 0 : QY[Py],
              lY = null == QY ? void 0 : QY[ry];
            ZZ({
              id: bY,
              current_iteration: lY
            }), ZY.$set = eH(eH({}, ZY.$set), {}, {
              [Jp({
                id: bY,
                current_iteration: lY
              }, YY === my ? "responded" : "dismissed")]: !0
            })
          } else YY === Ay && (ZY.$set = eH(eH({}, ZY.$set), {}, {
            [jy]: (new Date).toISOString()
          }));
          var LY;
          if (YY === dy) {
            const YY = null == QY ? void 0 : QY[zy];
            YY && (ZY.$set = eH(eH({}, ZY.$set), {}, {
              [`${gy}/${YY}`]: (new Date).toISOString()
            }))
          }
          const mY = eH(eH({}, ZY.properties.$set), ZY.$set);
          if (Lb(mY) || this.setPersonPropertiesForFlags(mY), !cb(this.config.before_send)) {
            const YY = this._runBeforeSend(ZY);
            if (!YY) return;
            ZY = YY, ZY.uuid = VH(ZY.uuid, bB)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && zZ(YY) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const PY = DY.filter((YY => {
            let {
              channel: QY,
              update: bY
            } = YY;
            var lY, HY, vY;
            const qY = null !== (lY = null === (HY = ZY.$set) || void 0 === HY ? void 0 : HY[QY.property]) && void 0 !== lY ? lY : Ab(null === (vY = ZY.properties) || void 0 === vY ? void 0 : vY.$set) ? ZY.properties.$set[QY.property] : void 0;
            return (null == bY ? void 0 : bY.pending) && qY === bY.value
          }));
          this._internalEventEmitter.emit("eventCaptured", ZY);
          const rY = null !== (lY = null == bY ? void 0 : bY._url) && void 0 !== lY ? lY : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            jY = "recordings" === (null == bY ? void 0 : bY._batchKey) || /\/s\/(?:\?|$)/.test(rY),
            cY = eH(eH(eH({
              method: "POST",
              url: rY,
              data: ZY,
              compression: "best-available",
              preferSyncCompression: null == bY ? void 0 : bY.send_instantly,
              timestampMode: jY ? "body" : "capture-body",
              batchKey: null == bY ? void 0 : bY._batchKey
            }, jY && (null === (HY = ZY.properties) || void 0 === HY ? void 0 : HY.$session_id) ? {
              batchGroup: ZY.properties.$session_id + (ZY.properties.$window_id ? `-${ZY.properties.$window_id}` : "")
            } : {}), (null == bY ? void 0 : bY.transport) ? {
              transport: bY.transport
            } : {}), PY.length ? {
              fireCallbackOnDrop: !0,
              callback: YY => {
                if (YY.statusCode >= 200 && 300 > YY.statusCode)
                  for (const {
                      channel: QY,
                      update: bY
                    }
                    of PY) this._markMetaIdentifierDelivered(QY, bY.value)
              }
            } : {});
          if (!this.config.request_batching || bY && !(null == bY ? void 0 : bY._batchKey) || (null == bY ? void 0 : bY.send_instantly)) {
            var wY;
            let YY;
            !cY.transport && !cY.callback && Lb(null !== (wY = this.config.request_headers) && void 0 !== wY ? wY : {}) && this._isPageUnloading && (YY = "sendBeacon"), this._send_retriable_request(cY, YY)
          } else this._requestQueue.enqueue(cY);
          return ZY
        }
        _addCaptureHook(YY) {
          return this.on("eventCaptured", (QY => YY(QY.event, QY)))
        }
        getExtension(YY) {
          var QY;
          return null === (QY = this._browserClientAdapter) || void 0 === QY ? void 0 : QY.getExtension(YY)
        }
        _getBrowserClientAdapter() {
          var YY;
          return null !== (YY = this._browserClientAdapter) && void 0 !== YY ? YY : this._browserClientAdapter = new LZ(this)
        }
        _registerExtensionEventProperties(YY) {
          this._extensionEventPropertyProducers.push(YY);
          let QY = !0;
          return () => {
            if (!QY) return;
            QY = !1;
            const bY = this._extensionEventPropertyProducers.indexOf(YY); - 1 !== bY && this._extensionEventPropertyProducers.splice(bY, 1)
          }
        }
        _processCookieIdentityChange() {
          let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var QY, bY, lY;
          return !!(null === (QY = this.persistence) || void 0 === QY ? void 0 : QY.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (lY = this.sessionPersistence) || void 0 === lY || lY.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (bY = this.featureFlags) || void 0 === bY || bY.reset(), YY && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(YY, QY, bY, lY, vY) {
          if (bY = bY || new Date, !this.persistence || !this.sessionPersistence) return QY;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const qY = vY ? void 0 : this.persistence.remove_event_timer(YY);
          let BY = eH({}, QY);
          if (BY.token = this.config.token, BY.$config_defaults = this.config.defaults, this._inCookielessMode() && (BY[jQ] = !0), "$snapshot" === YY) {
            const YY = eH(eH({}, this.persistence.properties()), this.sessionPersistence.properties());
            return BY.distinct_id = YY.distinct_id, (!Pb(BY.distinct_id) && !hb(BY.distinct_id) || rb(BY.distinct_id)) && Oq.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), BY
          }
          const VY = function(YY, QY, bY) {
            let lY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var vY, qY, BY, VY;
            if (!vb) return {};
            const yY = YY ? [...NV, ...QY || []] : [],
              [pY, ZY] = Rl(vb),
              [fY, CY] = function(YY) {
                for (let QY = 0; YH.length > QY; QY++) {
                  const [bY, lY, HY] = YH[QY], vY = YY.match(bY);
                  if (vY) {
                    const QY = HY && YY.match(HY) || vY;
                    return [lY, (null == QY ? void 0 : QY[1]) || ""]
                  }
                }
                return ["", ""]
              }(vb),
              oY = function() {
                const YY = "u" > typeof navigator ? navigator : void 0;
                return (null == YY ? void 0 : YY.brave) ? {
                  brave: !0
                } : {}
              }(),
              FY = {};
            mb(bY) || (FY.detectGoogleSearchApp = bY);
            const xY = {},
              KY = null === (vY = navigator) || void 0 === vY || null === (vY = vY.userAgentData) || void 0 === vY ? void 0 : vY.platform,
              eY = null === (qY = navigator) || void 0 === qY ? void 0 : qY.maxTouchPoints,
              DY = null == RQ || null === (BY = RQ.screen) || void 0 === BY ? void 0 : BY.width,
              GY = null == RQ || null === (VY = RQ.screen) || void 0 === VY ? void 0 : VY.height,
              AY = null == RQ ? void 0 : RQ.devicePixelRatio;
            mb(KY) || (xY.userAgentDataPlatform = KY), mb(eY) || (xY.maxTouchPoints = eY), mb(DY) || (xY.screenWidth = DY), mb(GY) || (xY.screenHeight = GY), mb(AY) || (xY.devicePixelRatio = AY);
            const LY = Uq(sq({
              $os: pY,
              $os_version: ZY,
              $browser: Ml(vb, navigator.vendor, oY, FY),
              $webview_app: fY,
              $webview_app_version: CY,
              $device: Sl(vb),
              $device_type: Jl(vb, xY),
              $timezone: gV(),
              $timezone_offset: Qy()
            }), {
              $current_url: EV(lY ? pH(null == Yb ? void 0 : Yb.href) : null == Yb ? void 0 : Yb.href, yY, sV),
              $host: null == Yb ? void 0 : Yb.host,
              $pathname: null == Yb ? void 0 : Yb.pathname,
              $raw_user_agent: vb.length > 1e3 ? vb.substring(0, 997) + "..." : vb,
              $browser_version: Xl(vb, navigator.vendor, oY, FY),
              $browser_language: TV(),
              $browser_language_prefix: RV(),
              $screen_height: null == RQ ? void 0 : RQ.screen.height,
              $screen_width: null == RQ ? void 0 : RQ.screen.width,
              $viewport_height: null == RQ ? void 0 : RQ.innerHeight,
              $viewport_width: null == RQ ? void 0 : RQ.innerWidth,
              $lib: HY.LIB_NAME,
              $lib_version: HY.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return HY.SDK_DIST_CHANNEL && (LY.$sdk_dist_channel = HY.SDK_DIST_CHANNEL), LY
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: YY,
              windowId: QY
            } = this.sessionManager.checkAndGetSessionAndWindowId(vY, bY.getTime(), !0);
            BY.$session_id = YY, BY.$window_id = QY
          }
          this.sessionPropsManager && Uq(BY, this.sessionPropsManager.getSessionProps());
          try {
            var yY;
            if (this.sessionRecording) {
              const QY = this.sessionRecording.sdkDebugProperties,
                bY = !this._replayDebugPropertiesPaused && zZ(YY);
              for (const YY in QY)(bY || fb(dZ, YY)) && (BY[YY] = QY[YY])
            }
            BY.$sdk_debug_retry_queue_size = null === (yY = this._retryQueue) || void 0 === yY ? void 0 : yY.length
          } catch (YY) {
            BY.$sdk_debug_error_capturing_properties = String(YY)
          }
          let pY;
          if (this.requestRouter.region === vZ && (BY.$lib_custom_api_host = this.config.api_host), pY = "$pageview" !== YY || vY ? "$pageleave" !== YY || vY ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(bY) : this.pageViewManager.doPageView(bY, lY), BY = Uq(BY, pY), "$pageview" === YY && kQ && (BY.title = kQ.title), !mb(qY)) {
            const YY = bY.getTime() - qY;
            BY.$duration = parseFloat((YY / 1e3).toFixed(3))
          }
          vb && this.config.opt_out_useragent_filter && (BY.$browser_type = this._is_bot() ? "bot" : "browser");
          const ZY = this.persistence.properties(),
            fY = this.sessionPersistence.properties(),
            CY = BY.$groups,
            oY = ZY.$groups;
          Ab(CY) && !Lb(CY) && (BY.$groups = eH(eH({}, Ab(oY) ? oY : {}), CY)), Eq(["$referrer", "$referring_domain"], (YY => {
            YY in ZY && delete fY[YY]
          }));
          const FY = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const HY of this._extensionEventPropertyProducers.slice()) try {
              Uq(FY, HY())
            } catch (YY) {
              Oq.error("Failed to produce browser extension event properties", YY)
            }
          BY = Uq({}, VY, ZY, fY, eH(eH({}, FY), BY)), BY.$is_identified = this._isIdentified(), Db(this.config.property_denylist) ? Eq(this.config.property_denylist, (function(YY) {
            delete BY[YY]
          })) : Oq.error(wZ + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const xY = this.config.sanitize_properties;
          xY && (Oq.error(hZ), BY = xY(BY, YY));
          const KY = this._hasPersonProcessing();
          return BY.$process_person_profile = KY, KY && !vY && this._requirePersonProcessing("_calculate_event_properties"), BY
        }
        _calculate_set_once_properties(YY) {
          let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var lY;
          if (!this.persistence || !this._hasPersonProcessing()) return YY;
          if (this._personProcessingSetOncePropertiesSent && !bY) return YY;
          const HY = this.persistence.get_initial_props(),
            vY = null === (lY = this.sessionPropsManager) || void 0 === lY ? void 0 : lY.getSetOnceProps();
          let qY = Uq({}, HY, vY || {}, YY || {});
          const BY = this.config.sanitize_properties;
          return BY && (Oq.error(hZ), qY = BY(qY, "$set_once")), QY && (this._personProcessingSetOncePropertiesSent = !0), Lb(qY) ? void 0 : qY
        }
        register(YY, QY) {
          var bY;
          null === (bY = this.persistence) || void 0 === bY || bY.register(YY, QY)
        }
        register_once(YY, QY, bY) {
          var lY;
          null === (lY = this.persistence) || void 0 === lY || lY.register_once(YY, QY, bY)
        }
        register_for_session(YY) {
          var QY, bY;
          null === (QY = this.persistence) || void 0 === QY || QY.syncCookieProperties(), this._processCookieIdentityChange(), null === (bY = this.sessionPersistence) || void 0 === bY || bY.register(YY), Object.keys(YY).forEach((YY => this._sessionRegisteredPropKeys.add(YY))), this._persistSessionRegisteredPropKeys()
        }
        unregister(YY) {
          var QY;
          null === (QY = this.persistence) || void 0 === QY || QY.unregister(YY)
        }
        unregister_for_session(YY) {
          var QY;
          null === (QY = this.sessionPersistence) || void 0 === QY || QY.unregister(YY), this._sessionRegisteredPropKeys.delete(YY), this._persistSessionRegisteredPropKeys()
        }
        _register_single(YY, QY) {
          this.register({
            [YY]: QY
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((YY => {
            var QY;
            null === (QY = this.sessionPersistence) || void 0 === QY || QY.unregister(YY)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var YY;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (YY = this.sessionPersistence) || void 0 === YY ? void 0 : YY._disabled) || !mB._is_supported()) return void mB._remove(this._sessionRegisteredPropertiesStorageKey);
          const QY = [];
          this._sessionRegisteredPropKeys.forEach((YY => QY.push(YY))), QY.length > 0 ? mB._set(this._sessionRegisteredPropertiesStorageKey, QY) : mB._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(YY, QY) {
          var bY;
          return null === (bY = this.featureFlags) || void 0 === bY ? void 0 : bY.getFeatureFlag(YY, QY)
        }
        getFeatureFlagPayload(YY) {
          var QY;
          return null === (QY = this.featureFlags) || void 0 === QY ? void 0 : QY.getFeatureFlagPayload(YY)
        }
        getFeatureFlagResult(YY, QY) {
          var bY;
          return null === (bY = this.featureFlags) || void 0 === bY ? void 0 : bY.getFeatureFlagResult(YY, QY)
        }
        getAllFeatureFlags() {
          var YY, QY;
          return null !== (YY = null === (QY = this.featureFlags) || void 0 === QY ? void 0 : QY.getAllFeatureFlags()) && void 0 !== YY ? YY : []
        }
        isFeatureEnabled(YY, QY) {
          var bY, lY;
          return null !== (bY = null === (lY = this.featureFlags) || void 0 === lY ? void 0 : lY.isFeatureEnabled(YY, QY)) && void 0 !== bY ? bY : null == QY ? void 0 : QY.defaultValue
        }
        reloadFeatureFlags() {
          var YY;
          null === (YY = this.featureFlags) || void 0 === YY || YY.reloadFeatureFlags()
        }
        updateFlags(YY, QY, bY) {
          var lY;
          null === (lY = this.featureFlags) || void 0 === lY || lY.updateFlags(YY, QY, bY)
        }
        updateEarlyAccessFeatureEnrollment(YY, QY, bY) {
          var lY;
          null === (lY = this.featureFlags) || void 0 === lY || lY.updateEarlyAccessFeatureEnrollment(YY, QY, bY)
        }
        getEarlyAccessFeatures(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            bY = arguments.length > 2 ? arguments[2] : void 0;
          var lY;
          return null === (lY = this.featureFlags) || void 0 === lY ? void 0 : lY.getEarlyAccessFeatures(YY, QY, bY)
        }
        on(YY, QY) {
          return this._internalEventEmitter.on(YY, QY)
        }
        onFeatureFlags(YY) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(YY) : (YY([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(YY) {
          return this.surveys ? this.surveys.onSurveysLoaded(YY) : (YY([], {
            isLoaded: !1,
            error: cZ
          }), () => {})
        }
        onSessionId(YY) {
          var QY, bY;
          return null !== (QY = null === (bY = this.sessionManager) || void 0 === bY ? void 0 : bY.onSessionId(YY)) && void 0 !== QY ? QY : () => {}
        }
        getSurveys(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(YY, QY) : YY([], {
            isLoaded: !1,
            error: cZ
          })
        }
        getActiveMatchingSurveys(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(YY, QY) : YY([], {
            isLoaded: !1,
            error: cZ
          })
        }
        onActiveMatchingSurveysChanged(YY) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(YY) : (YY([], {
            isLoaded: !1,
            error: cZ
          }), () => {})
        }
        renderSurvey(YY, QY) {
          var bY;
          null === (bY = this.surveys) || void 0 === bY || bY.renderSurvey(YY, QY)
        }
        displaySurvey(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CZ;
          var bY;
          null === (bY = this.surveys) || void 0 === bY || bY.displaySurvey(YY, QY)
        }
        cancelPendingSurvey(YY) {
          var QY;
          null === (QY = this.surveys) || void 0 === QY || QY.cancelPendingSurvey(YY)
        }
        canRenderSurvey(YY) {
          var QY, bY;
          return null !== (QY = null === (bY = this.surveys) || void 0 === bY ? void 0 : bY.canRenderSurvey(YY)) && void 0 !== QY ? QY : {
            visible: !1,
            disabledReason: cZ
          }
        }
        canRenderSurveyAsync(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var bY, lY;
          return null !== (bY = null === (lY = this.surveys) || void 0 === lY ? void 0 : lY.canRenderSurveyAsync(YY, QY)) && void 0 !== bY ? bY : Promise.resolve({
            visible: !1,
            disabledReason: cZ
          })
        }
        _validateIdentifyId(YY) {
          return !YY || rb(YY) ? (Oq.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === YY ? (Oq.critical(`The string "${YY}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(YY.toLowerCase()) && !["undefined", "null"].includes(YY.toLowerCase()) || (Oq.critical(`The string "${YY}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(YY, QY, bY) {
          if (!this.__loaded || !this.persistence) return Oq.uninitializedWarning("posthog.identify");
          if (hb(YY) && (YY = YY.toString(), Oq.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(YY)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const lY = this.get_distinct_id(),
            HY = this.persistence.syncCookieProperties() && this.get_distinct_id() !== lY,
            vY = this._processCookieIdentityChange(!1),
            qY = this.persistence._beginCookieSyncSuppression();
          let BY = !1;
          try {
            const lY = this.get_distinct_id();
            this.register({
              $user_id: YY
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: lY
            }, ""), YY !== lY && YY !== this.get_property("__alias") && (this.unregister(jY), this.register({
              distinct_id: YY
            }));
            const qY = (this.persistence.get_property("$user_state") || "anonymous") === NQ,
              yY = YY !== lY,
              pY = !yY && qY;
            if (yY && qY) {
              var VY;
              const HY = this.config.reuseAnonymousId ? {
                distinct_id: YY
              } : {
                distinct_id: YY,
                $anon_distinct_id: lY
              };
              this.persistence.set_property(eQ, IQ), this.setPersonPropertiesForFlags({
                $set: QY || {},
                $set_once: bY || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", HY, {
                $set: QY || {},
                $set_once: bY || {}
              }) && (this._cachedPersonProperties = HZ(YY, QY, bY)), null === (VY = this.featureFlags) || void 0 === VY || VY.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : lY)
            } else if (pY) {
              this.persistence.set_property(eQ, IQ);
              const lY = QY || {},
                HY = bY || {};
              this.setPersonPropertiesForFlags({
                $set: lY,
                $set_once: HY
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: lY,
                $set_once: HY
              }) && (this._cachedPersonProperties = HZ(YY, QY, bY))
            } else(QY || bY) && this.setPersonProperties(QY, bY);
            yY || HY || vY ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(xY)) : pY && (QY || bY) && this.reloadFeatureFlags(), BY = !0
          } finally {
            qY && this.persistence._endCookieSyncSuppression(BY)
          }
        }
        setPersonProperties(YY, QY) {
          if (!YY && !QY) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const bY = HZ(this.get_distinct_id(), YY, QY);
          this._cachedPersonProperties !== bY ? (this.setPersonPropertiesForFlags({
            $set: YY || {},
            $set_once: QY || {}
          }, !0), this.capture("$set", {
            $set: YY || {},
            $set_once: QY || {}
          }) && (this._cachedPersonProperties = bY)) : Oq.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(YY) {
          var QY;
          const bY = (Db(YY) ? YY : [YY]).filter((YY => Pb(YY) && YY.length > 0));
          0 !== bY.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (QY = this.featureFlags) || void 0 === QY || QY.unsetPersonPropertiesForFlags(bY, !0), this.capture("$set", {
            $unset: bY
          }), this._cachedPersonProperties = null)
        }
        group(YY, QY, bY) {
          var lY;
          if (!YY || !QY) return void Oq.error("posthog.group requires a group type and group key");
          null === (lY = this.persistence) || void 0 === lY || lY.syncCookieProperties(), this._processCookieIdentityChange();
          const HY = this.getGroups(),
            vY = HY[YY] !== QY;
          if (vY && this.resetGroupPropertiesForFlags(YY), this.register({
              $groups: eH(eH({}, HY), {}, {
                [YY]: QY
              })
            }), (vY || bY) && this._hasPersonProcessing()) {
            const lY = {
              $group_type: YY,
              $group_key: QY
            };
            bY && (lY.$group_set = bY), this.capture(TQ, lY)
          }
          bY && this.setGroupPropertiesForFlags({
            [YY]: bY
          }), vY && !bY && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(YY) {
          let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var bY;
          null === (bY = this.featureFlags) || void 0 === bY || bY.setPersonPropertiesForFlags(YY, QY)
        }
        resetPersonPropertiesForFlags() {
          let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var QY;
          null === (QY = this.featureFlags) || void 0 === QY || QY.resetPersonPropertiesForFlags(YY)
        }
        setGroupPropertiesForFlags(YY) {
          let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var bY;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (bY = this.featureFlags) || void 0 === bY || bY.setGroupPropertiesForFlags(YY, QY))
        }
        resetGroupPropertiesForFlags(YY) {
          var QY;
          null === (QY = this.featureFlags) || void 0 === QY || QY.resetGroupPropertiesForFlags(YY)
        }
        reset(YY) {
          const QY = db(YY) ? YY : null == YY ? void 0 : YY.resetDeviceID,
            bY = db(YY) || null == YY ? void 0 : YY.bootstrap;
          this._reset(QY, !1, bY)
        }
        _reset(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            bY = arguments.length > 2 ? arguments[2] : void 0;
          var lY, HY, vY, qY, BY, VY;
          if (Oq.info("reset"), !this.__loaded) return Oq.uninitializedWarning("posthog.reset");
          const yY = null == bY ? void 0 : bY.sessionID;
          this.config.bootstrap = bY || (null === (lY = this._originalUserConfig) || void 0 === lY ? void 0 : lY.bootstrap) || {}, null === (HY = this.featureFlags) || void 0 === HY || null === (vY = HY.updateConfig) || void 0 === vY || vY.call(HY, this.config, this._shouldDisableFlags());
          const pY = this.get_property(PY),
            ZY = this.get_property(rY),
            fY = this.get_property(nY);
          null === (qY = this.sessionRecording) || void 0 === qY || qY.flushBeforeIdentityReset();
          const CY = this.is_capturing();
          QY || this.consent.reset(), QY || !CY || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const oY = null === (BY = this.persistence) || void 0 === BY || null === (VY = BY._beginCookieSyncSuppression) || void 0 === VY ? void 0 : VY.call(BY),
            FY = this._isConsentTransition;
          this._isConsentTransition = FY || QY;
          let xY = !1;
          try {
            var KY, eY, DY, GY, AY, LY, mY, jY, cY, hY, wY, dY, gY;
            if (null === (KY = this.persistence) || void 0 === KY || KY.clear(), null === (eY = this.sessionPersistence) || void 0 === eY || eY.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), mb(fY) || null === (hY = this.persistence) || void 0 === hY || hY.register({
                $session_recording_remote_config: fY
              }), null === (DY = this.surveys) || void 0 === DY || DY.reset(), null === (GY = this.featureFlags) || void 0 === GY || GY.reset(), null === (AY = this.conversations) || void 0 === AY || AY.reset(), null === (LY = this.logs) || void 0 === LY || LY.reset(), null === (mY = this.metrics) || void 0 === mY || mY.reset(), null === (jY = this.persistence) || void 0 === jY || jY.set_property("$user_state", "anonymous"), null === (cY = this.sessionManager) || void 0 === cY || cY.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: rQ,
              $device_id: null
            }, "");
            else {
              const QY = this.config.get_device_id(bB());
              this.register_once({
                distinct_id: QY,
                $device_id: YY ? QY : pY
              }, ""), YY || mb(ZY) || this.register({
                [rY]: ZY
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), bY && (bY.distinctID && !this._inCookielessMode() && (null === (gY = this.persistence) || void 0 === gY || gY.set_property("$user_state", bY.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: bY.distinctID
              })), null === (wY = this.featureFlags) || void 0 === wY || wY.initialize(), !cb(yY) && !(null === (dY = this.sessionManager) || void 0 === dY ? void 0 : dY.setBootstrapSessionId(yY, !0)))) {
              const YY = eH({}, bY);
              delete YY.sessionID, this.config.bootstrap = YY
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, xY = !0
          } finally {
            var zY, iY;
            this._isConsentTransition = FY, oY && (null === (zY = this.persistence) || void 0 === zY || null === (iY = zY._endCookieSyncSuppression) || void 0 === iY || iY.call(zY, xY))
          }
          this.reloadFeatureFlags()
        }
        shutdown(YY) {
          var QY = this;
          return sb((function*() {
            if (!QY.__loaded) return void Oq.uninitializedWarning("posthog.shutdown");
            QY._isShutdown = !0, clearTimeout(QY._extensionInitTimeout), QY._extensionInitTimeout = void 0;
            const YY = QY._featureFlagsReloadingUnsubscribe;
            QY._featureFlagsReloadingUnsubscribe = void 0;
            for (const bY of [() => {
                var YY;
                return null === (YY = QY.sessionRecording) || void 0 === YY ? void 0 : YY.dispose()
              }, () => {
                var YY;
                return null === (YY = QY.logs) || void 0 === YY ? void 0 : YY.flushLogs("sendBeacon")
              }, () => {
                var YY;
                return null === (YY = QY.metrics) || void 0 === YY ? void 0 : YY.flush("sendBeacon")
              }, () => {
                var YY;
                return null === (YY = QY.metrics) || void 0 === YY ? void 0 : YY.dispose()
              }, () => {
                var YY;
                return null === (YY = QY.logs) || void 0 === YY ? void 0 : YY.dispose()
              }, () => {
                var YY;
                return null === (YY = QY.surveys) || void 0 === YY ? void 0 : YY.dispose()
              }, () => {
                var YY;
                return null === (YY = QY.autocapture) || void 0 === YY ? void 0 : YY.dispose()
              }, () => null == YY ? void 0 : YY(), () => {
                var YY;
                return null === (YY = QY._requestQueue) || void 0 === YY ? void 0 : YY.unload()
              }, () => {
                var YY;
                return null === (YY = QY._retryQueue) || void 0 === YY ? void 0 : YY.unload()
              }, () => {
                var YY;
                return null === (YY = QY.featureFlags) || void 0 === YY ? void 0 : YY.destroy()
              }, () => {
                var YY;
                return null === (YY = QY.persistence) || void 0 === YY ? void 0 : YY.destroy()
              }, () => {
                var YY;
                return null === (YY = QY.sessionPersistence) || void 0 === YY ? void 0 : YY.destroy()
              }]) try {
              const YY = bY();
              YY && Gb(YY.then) && YY.then(void 0, (YY => {
                Oq.error("Error during shutdown", YY)
              }))
            } catch (YY) {
              Oq.error("Error during shutdown", YY)
            }
          }))()
        }
        setIdentity(YY, QY) {
          var bY;
          delete this.config.identity_claims, this.config.identity_distinct_id = YY, this.config.identity_hash = QY, this.alias(YY), null === (bY = this.conversations) || void 0 === bY || bY._onIdentityChanged()
        }
        clearIdentity() {
          var YY;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (YY = this.conversations) || void 0 === YY || YY._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var YY, QY;
          return null !== (YY = null === (QY = this.sessionManager) || void 0 === QY ? void 0 : QY.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== YY ? YY : ""
        }
        get_session_replay_url(YY) {
          if (!this.sessionManager) return "";
          const {
            sessionId: QY,
            sessionStartTimestamp: bY
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let lY = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${QY}`);
          if ((null == YY ? void 0 : YY.withTimestamp) && bY) {
            var HY;
            const QY = null !== (HY = YY.timestampLookBack) && void 0 !== HY ? HY : 10;
            if (!bY) return lY;
            lY += `?t=${Math.max(Math.floor(((new Date).getTime()-bY)/1e3)-QY,0)}`
          }
          return lY
        }
        alias(YY, QY) {
          return YY === this.get_property("$people_distinct_id") ? (Oq.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (mb(QY) && (QY = this.get_distinct_id()), YY !== QY ? (this._register_single(jY, YY), this.capture("$create_alias", {
            alias: YY,
            distinct_id: QY
          })) : (Oq.warn("alias matches current distinct_id - skipping api call."), this.identify(YY), -1)) : void 0
        }
        set_config(YY) {
          const QY = eH({}, this.config);
          if (Ab(YY)) {
            var bY, lY, HY, qY, BY, VY, yY, pY, ZY, fY, CY, oY, FY, xY;
            Uq(this.config, IZ(YY));
            const AY = this._is_persistence_disabled();
            if (this.persistence) {
              const YY = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var KY, eY;
              if (YY && this.sessionPersistence !== this.persistence && (null === (KY = this.sessionPersistence) || void 0 === KY || KY.remove(), null === (eY = this.sessionPersistence) || void 0 === eY || eY.destroy()), this.persistence.update_config(this.config, QY, AY), YY) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new oy(eH(eH({}, this.config), {}, {
                persistence: "sessionStorage"
              }), AY, !1);
              else {
                var DY;
                null === (DY = this.sessionPersistence) || void 0 === DY || DY.update_config(eH(eH({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), eH(eH({}, QY), {}, {
                  persistence: "sessionStorage"
                }), AY)
              }
            }
            const LY = this._checkLocalStorageForDebug(this.config.debug);
            var GY;
            db(LY) && (this.config.debug = LY), db(this.config.debug) && (this.config.debug ? (vY.DEBUG = !0, yB._is_supported() && yB._set("ph_debug", !0), Oq.info("set_config", {
              config: YY,
              oldConfig: QY,
              newConfig: eH({}, this.config)
            })) : (vY.DEBUG = !1, yB._is_supported() && yB._remove("ph_debug"))), null === (bY = this.featureFlags) || void 0 === bY || null === (lY = bY.updateConfig) || void 0 === lY || lY.call(bY, this.config, this._shouldDisableFlags()), null === (HY = this.exceptionObserver) || void 0 === HY || HY.onConfigChange(), null === (qY = this.exceptions) || void 0 === qY || qY.onConfigChange(), null === (BY = this.metrics) || void 0 === BY || BY.onConfigChange(), null === (VY = this.webMCP) || void 0 === VY || VY.startIfEnabled(), null === (yY = this.sessionRecording) || void 0 === yY || yY.startIfEnabledOrStop(), null === (pY = this.tracingHeaders) || void 0 === pY || pY.startIfEnabledOrStop(), null === (ZY = this.autocapture) || void 0 === ZY || ZY.startIfEnabled(), null === (fY = this.heatmaps) || void 0 === fY || fY.startIfEnabled(), ("capture_pageview" in YY || "disable_capture_url_hashes" in YY) && (null === (GY = this.historyAutocapture) || void 0 === GY || GY.startIfEnabledOrStop()), null === (CY = this.exceptionObserver) || void 0 === CY || CY.startIfEnabledOrStop(), null === (oY = this.deadClicksAutocapture) || void 0 === oY || oY.startIfEnabledOrStop(), null === (FY = this.surveys) || void 0 === FY || FY.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (xY = this.externalIntegrations) || void 0 === xY || xY.startIfEnabledOrStop(), !QY.segment && this.config.segment && this.persistence && LV(this, rZ, !1)
          }
        }
        _overrideSDKInfo(YY, QY) {
          vY.LIB_NAME = YY, vY.LIB_VERSION = QY
        }
        startSessionRecording(YY) {
          const QY = !0 === YY,
            bY = {
              sampling: QY || !!(null == YY ? void 0 : YY.sampling),
              linked_flag: QY || !!(null == YY ? void 0 : YY.linked_flag),
              url_trigger: QY || !!(null == YY ? void 0 : YY.url_trigger),
              event_trigger: QY || !!(null == YY ? void 0 : YY.event_trigger)
            };
          var lY, HY, vY, qY, BY;
          Object.values(bY).some(Boolean) && (null === (lY = this.sessionManager) || void 0 === lY || lY.checkAndGetSessionAndWindowId(), bY.sampling && (null === (HY = this.sessionRecording) || void 0 === HY || HY.overrideSampling()), bY.linked_flag && (null === (vY = this.sessionRecording) || void 0 === vY || vY.overrideLinkedFlag()), bY.url_trigger && (null === (qY = this.sessionRecording) || void 0 === qY || qY.overrideTrigger("url")), bY.event_trigger && (null === (BY = this.sessionRecording) || void 0 === BY || BY.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var YY;
          return !!(null === (YY = this.sessionRecording) || void 0 === YY ? void 0 : YY.started)
        }
        captureException(YY, QY) {
          try {
            if (!this.exceptions) return;
            const bY = this.exceptions.buildProperties(YY, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(eH(eH({}, bY), QY))
          } catch (YY) {
            return
          }
        }
        addExceptionStep(YY, QY) {
          var bY;
          null === (bY = this.exceptions) || void 0 === bY || bY.addExceptionStep(YY, QY)
        }
        captureLog(YY) {
          var QY;
          null === (QY = this.logs) || void 0 === QY || QY.captureLog(YY)
        }
        get logger() {
          var QY, bY;
          return null !== (QY = null === (bY = this.logs) || void 0 === bY ? void 0 : bY.logger) && void 0 !== QY ? QY : YY._noopLogger
        }
        startExceptionAutocapture(YY) {
          this.set_config({
            capture_exceptions: null == YY || YY
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(YY) {
          var QY, bY;
          return null !== (QY = null === (bY = this.toolbar) || void 0 === bY ? void 0 : bY.loadToolbar(YY)) && void 0 !== QY && QY
        }
        get_property(YY) {
          var QY;
          return null === (QY = this.persistence) || void 0 === QY ? void 0 : QY.props[YY]
        }
        getSessionProperty(YY) {
          var QY;
          return null === (QY = this.sessionPersistence) || void 0 === QY ? void 0 : QY.props[YY]
        }
        toString() {
          var YY;
          let QY = null !== (YY = this.config.name) && void 0 !== YY ? YY : tZ;
          return QY !== tZ && (QY = "posthog." + QY), QY
        }
        _isIdentified() {
          var YY, QY;
          return "identified" === (null === (YY = this.persistence) || void 0 === YY ? void 0 : YY.get_property("$user_state")) || "identified" === (null === (QY = this.sessionPersistence) || void 0 === QY ? void 0 : QY.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var YY, QY;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Lb(this.getGroups()) && !(null === (YY = this.persistence) || void 0 === YY || null === (YY = YY.props) || void 0 === YY ? void 0 : YY.__alias) && !(null === (QY = this.persistence) || void 0 === QY || null === (QY = QY.props) || void 0 === QY ? void 0 : QY.$epp))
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
        _requirePersonProcessing(YY) {
          return "never" === this.config.person_profiles ? (Oq.error(YY + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(PQ, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const YY = this.consent.isOptedOut();
          return this.config.disable_persistence || YY && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var YY, QY;
          const bY = this._is_persistence_disabled();
          var lY, HY, vY;
          return this.is_capturing() || null === (lY = this.logs) || void 0 === lY || lY._onOptOut(), (null === (YY = this.persistence) || void 0 === YY ? void 0 : YY._disabled) !== bY && (null === (HY = this.persistence) || void 0 === HY || HY.set_disabled(bY)), (null === (QY = this.sessionPersistence) || void 0 === QY ? void 0 : QY._disabled) !== bY && (null === (vY = this.sessionPersistence) || void 0 === vY || vY.set_disabled(bY)), this._persistSessionRegisteredPropKeys(), bY
        }
        opt_in_capturing(QY) {
          var bY;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var lY, HY, vY, qY, BY, VY;
              null === (lY = this.sessionRecording) || void 0 === lY || lY.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (HY = this.sessionManager) || void 0 === HY || HY.destroy(), null === (vY = this.pageViewManager) || void 0 === vY || vY.destroy(), this.sessionManager = new Tp(this), this.pageViewManager = new jV(this), this.persistence && (this.sessionPropsManager = new np(this, this.sessionManager, this.persistence));
              const QY = null !== (qY = null === (BY = this.config.__extensionClasses) || void 0 === BY ? void 0 : BY.sessionRecording) && void 0 !== qY ? qY : null === (VY = YY.__defaultExtensionClasses) || void 0 === VY ? void 0 : VY.sessionRecording;
              var yY, pY;
              QY && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new QY(this)), this._lastRemoteConfig && (null === (yY = this.sessionRecording) || void 0 === yY || null === (pY = yY.onRemoteConfig) || void 0 === pY || pY.call(yY, this._lastRemoteConfig)))
            }
            var ZY, fY;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (bY = this.sessionRecording) || void 0 === bY || bY.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (ZY = this.surveys) || void 0 === ZY || ZY.loadIfEnabled()), (mb(null == QY ? void 0 : QY.captureEventName) || (null == QY ? void 0 : QY.captureEventName)) && this.capture(null !== (fY = null == QY ? void 0 : QY.captureEventName) && void 0 !== fY ? fY : "$opt_in", null == QY ? void 0 : QY.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else Oq.warn(jZ)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : Oq.warn(jZ)
        }
        _enterCookielessMode() {
          var YY, QY;
          const bY = this.sessionRecording;
          null == bY || bY.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: rQ,
            $device_id: null
          }), this._removeExtension(bY), this.sessionRecording = void 0, null === (YY = this.sessionManager) || void 0 === YY || YY.destroy(), null === (QY = this.pageViewManager) || void 0 === QY || QY.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const YY = this.consent.consent;
          return 1 === YY ? "granted" : 0 === YY ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return JQ ? Rp(JQ, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          kQ && ("visible" === kQ.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(MQ, {
            title: kQ.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (kQ.removeEventListener(AY, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), Xq(kQ, AY, this._visibilityStateListener)))
        }
        debug(YY) {
          !1 === YY ? (null == RQ || RQ.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == RQ || RQ.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const YY = this._originalUserConfig || {};
          return "advanced_disable_flags" in YY ? !!YY.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (Oq.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(YY, QY, bY, lY, HY) {
            const vY = QY in YY && !cb(YY[QY]),
              qY = bY in YY && !cb(YY[bY]);
            return vY ? YY[QY] : !!qY && (HY && HY.warn(`Config field '${bY}' is deprecated. Please use '${QY}' instead. The old field will be removed in a future major version.`), YY[bY])
          }(YY, "advanced_disable_flags", "advanced_disable_decide", 0, Oq)
        }
        _runBeforeSend(YY) {
          var QY;
          if (cb(this.config.before_send)) return YY;
          const bY = Object.keys(null !== (QY = YY.properties) && void 0 !== QY ? QY : {}).filter(zb),
            lY = Db(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let HY = YY;
          for (const vY of lY) try {
            if (HY = vY(HY), cb(HY)) {
              const QY = `Event '${YY.event}' was rejected in beforeSend function`;
              return gb(YY.event) ? Oq.warn(`${QY}. This can cause unexpected behavior.`) : Oq.info(QY), null
            }
            HY.properties && !Lb(HY.properties) || Oq.warn(`Event '${YY.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (QY) {
            return Oq.error(`Error in beforeSend function for event '${YY.event}':`, QY), null
          }
          for (const vY of bY)
            if (HY.properties && cb(HY.properties[vY])) return Oq.warn(`Event '${YY.event}' had its '${vY}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return HY
        }
        getPageViewId() {
          var YY;
          return null === (YY = this.pageViewManager._currentPageview) || void 0 === YY ? void 0 : YY.pageViewId
        }
        captureTraceFeedback(YY, QY) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(YY),
            $ai_feedback_text: QY
          })
        }
        captureTraceMetric(YY, QY, bY) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(YY),
            $ai_metric_name: QY,
            $ai_metric_value: String(bY)
          })
        }
        _checkLocalStorageForDebug(YY) {
          const QY = db(YY) && !YY,
            bY = yB._is_supported() && "true" === yB._get("ph_debug");
          return !QY && (!!bY || YY)
        }
      };
    nZ.__defaultExtensionClasses = {}, nZ._noopLogger = (() => {
        const YY = () => {};
        return {
          trace: YY,
          debug: YY,
          info: YY,
          warn: YY,
          error: YY,
          fatal: YY
        }
      })(),
      function(YY, QY) {
        for (let bY = 0; QY.length > bY; bY++) YY.prototype[QY[bY]] = Iq(YY.prototype[QY[bY]])
      }(nZ, ["identify"]);
    var MZ = class {
      constructor(YY) {
        this.disabled = !1 === YY;
        const QY = Ab(YY) ? YY : {};
        this.thresholdPx = QY.threshold_px || 30, this.timeoutMs = QY.timeout_ms || 1e3, this.clickCount = QY.click_count || 3, this.clicks = []
      }
      isRageClick(YY, QY, bY) {
        if (this.disabled) return !1;
        const lY = this.clicks[this.clicks.length - 1];
        if (lY && Math.abs(YY - lY.x) + Math.abs(QY - lY.y) < this.thresholdPx && this.timeoutMs > bY - lY.timestamp) {
          if (this.clicks.push({
              x: YY,
              y: QY,
              timestamp: bY
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: YY,
          y: QY,
          timestamp: bY
        }];
        return !1
      }
    };
    const aZ = "$copy_autocapture",
      XZ = Wq("[AutoCapture]");

    function TZ(YY, QY) {
      return QY.length > YY ? QY.slice(0, YY) + "..." : QY
    }

    function RZ(YY) {
      if (YY.previousElementSibling) return YY.previousElementSibling;
      let QY = YY;
      do {
        QY = QY.previousSibling
      } while (QY && !cB(QY));
      return QY
    }
    var SZ = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(YY) {
          var QY;
          if (!lV(YY)) return !0;
          const bY = null !== (QY = this._refreshConfig().css_selector_ignorelist) && void 0 !== QY ? QY : IB,
            lY = new Set;
          let HY = YY;
          for (; HY;) {
            if (lY.size >= 1e3 || lY.has(HY)) return !0;
            lY.add(HY);
            const YY = HY,
              QY = iB(YY);
            if (fb(QY, "ph-no-capture") || fb(QY, "ph-sensitive") || HV(YY) || bY.some((QY => EB(YY, QY)))) return !0;
            const vY = HY.parentNode;
            HY = dB(vY) ? vY.host : vY && cB(vY) ? vY : null
          }
          return !1
        }
        _trackPointer(YY) {
          if (!this.isEnabled || "pointercancel" === YY.type) return void this._clearPointer();
          if ("pointerdown" === YY.type) {
            this._clearPointer();
            const bY = WB(YY);
            var QY;
            return void(YY.isPrimary && 0 === YY.button && !YY.ctrlKey && bY && cB(bY) && (this._pointerDown = {
              target: bY,
              excluded: this._isExcludedPointerTarget(bY),
              id: YY.pointerId,
              x: YY.clientX,
              y: YY.clientY,
              released: !1,
              distinctId: null === (QY = this._client) || void 0 === QY ? void 0 : QY.distinctId
            }))
          }
          const bY = this._pointerDown;
          bY && (YY.pointerId !== bY.id || Math.abs(YY.clientX - bY.x) > 5 || Math.abs(YY.clientY - bY.y) > 5 ? this._clearPointer() : "pointerup" === YY.type && (bY.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(YY) {
          var QY;
          const bY = this._pointerDown;
          this._clearPointer();
          const lY = WB(YY);
          if ((null == bY ? void 0 : bY.released) && bY.target.isConnected && bY.distinctId === (null === (QY = this._client) || void 0 === QY ? void 0 : QY.distinctId) && YY.pointerId === bY.id && (YY.detail > 0 || "touch" === YY.pointerType || "pen" === YY.pointerType) && 0 === YY.button && 5 >= Math.abs(YY.clientX - bY.x) && 5 >= Math.abs(YY.clientY - bY.y) && lY && (hB(lY, "html") || hB(lY, "body"))) {
            var HY;
            if (bY.excluded) return null;
            const YY = null !== (HY = this._refreshConfig().css_selector_ignorelist) && void 0 !== HY ? HY : IB;
            return [lY, null == kQ ? void 0 : kQ.documentElement, null == kQ ? void 0 : kQ.body].some((QY => {
              if (!QY) return !1;
              const bY = iB(QY);
              return fb(bY, "ph-no-capture") || fb(bY, "ph-sensitive") || !lV(QY) || HV(QY) || YY.some((YY => EB(QY, YY)))
            })) ? null : bY.target
          }
        }
        constructor(YY) {
          this._configSource = YY, this.name = KZ, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new MZ(this._config.rageclick), this._elementSelectors = null
        }
        setup(YY) {
          this._compileUrlPatterns(), this._client = YY;
          const QY = YY.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? QY.dispose() : (this._remoteConfigSubscription = QY, this.startIfEnabled())
        }
        dispose() {
          var YY;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (YY = this._remoteConfigSubscription) || void 0 === YY || YY.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var YY, QY;
          return this._refreshConfig(), this._config.url_allowlist = null === (YY = this._config.url_allowlist) || void 0 === YY ? void 0 : YY.map((YY => new RegExp(YY))), this._config.url_ignorelist = null === (QY = this._config.url_ignorelist) || void 0 === QY ? void 0 : QY.map((YY => new RegExp(YY))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void XZ.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!RQ || !kQ) return;
          const YY = this._domEventHandler = YY => {
            YY = YY || (null == RQ ? void 0 : RQ.event);
            try {
              if ("blur" === YY.type) return void this._clearPointer();
              if (0 === YY.type.indexOf("pointer")) return void this._trackPointer(YY);
              const QY = "click" === YY.type ? this._recoverClickTarget(YY) : void 0;
              if (jb(QY)) return;
              this._captureEvent(YY, "$autocapture", QY)
            } catch (YY) {
              XZ.error("Failed to capture event", YY)
            }
          };
          if (Xq(RQ, "blur", YY), Xq(kQ, "submit", YY, {
              capture: !0
            }), Xq(kQ, "change", YY, {
              capture: !0
            }), Xq(kQ, "click", YY, {
              capture: !0
            }), Eq(["pointerdown", "pointermove", "pointerup", "pointercancel"], (QY => {
              Xq(kQ, QY, YY, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const YY = this._copiedTextHandler = YY => {
              YY = YY || (null == RQ ? void 0 : RQ.event);
              try {
                this._captureEvent(YY, aZ)
              } catch (YY) {
                XZ.error("Failed to capture clipboard event", YY)
              }
            };
            Xq(kQ, "copy", YY, {
              capture: !0
            }), Xq(kQ, "cut", YY, {
              capture: !0
            }), Xq(kQ, "paste", YY, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == RQ || RQ.removeEventListener("blur", this._domEventHandler), Eq(["pointerdown", "pointermove", "pointerup", "pointercancel"], (YY => {
            null == kQ || kQ.removeEventListener(YY, this._domEventHandler, !0)
          })), null == kQ || kQ.removeEventListener("submit", this._domEventHandler, !0), null == kQ || kQ.removeEventListener("change", this._domEventHandler, !0), null == kQ || kQ.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == kQ || kQ.removeEventListener("copy", this._copiedTextHandler, !0), null == kQ || kQ.removeEventListener("cut", this._copiedTextHandler, !0), null == kQ || kQ.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(YY) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !YY.ok) return void this.startIfEnabled();
          const QY = YY.config;
          QY.elementsChainAsString && (this._elementsChainAsString = QY.elementsChainAsString);
          const bY = QY.autocapture_opt_out;
          var lY;
          db(bY) && (null === (lY = this._client) || void 0 === lY || lY.kv.set("$autocapture_disabled_server_side", bY), this._isDisabledServerSide = bY), this.startIfEnabled()
        }
        setElementSelectors(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          YY.size ? this._elementSelectorsByOwner.set(QY, new Set(YY)) : this._elementSelectorsByOwner.delete(QY);
          const bY = new Set;
          this._elementSelectorsByOwner.forEach((YY => {
            YY.forEach((YY => bY.add(YY)))
          })), this._elementSelectors = bY
        }
        getElementSelectors(YY, QY) {
          var bY;
          const lY = [];
          return null === (bY = this._elementSelectors) || void 0 === bY || bY.forEach((bY => {
            const HY = null == kQ ? void 0 : kQ.querySelectorAll(bY);
            null == HY || HY.forEach((HY => {
              YY !== HY && QY !== HY || fb(lY, bY) || lY.push(bY)
            }))
          })), lY
        }
        get isEnabled() {
          var YY, QY;
          if (this._disposed) return !1;
          const bY = null === (YY = this._client) || void 0 === YY ? void 0 : YY.kv.get(iY),
            lY = this._isDisabledServerSide,
            HY = this._refreshConfig();
          if (!HY.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const vY = HY.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (jb(lY) && !db(bY) && !vY) return !1;
          const qY = null !== (QY = this._isDisabledServerSide) && void 0 !== QY ? QY : !!bY;
          return !!HY.enabled && !qY
        }
        _captureEvent(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            bY = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let lY = bY || WB(YY);
          wB(lY) && (lY = lY.parentNode || null);
          const HY = this._compileUrlPatterns();
          var vY;
          "$autocapture" === QY && "click" === YY.type && YY instanceof MouseEvent && HY.rageclick && (null === (vY = this.rageclicks) || void 0 === vY ? void 0 : vY.isRageClick(YY.clientX, YY.clientY, YY.timeStamp || (new Date).getTime())) && YV(lY, HY.rageclick) && this._captureEvent(YY, "$rageclick", bY);
          const qY = QY === aZ,
            BY = qY ? eH(eH({}, HY), {}, {
              dom_event_allowlist: void 0
            }) : HY;
          if (lY && function(YY, QY, bY, lY, HY, vY) {
              var qY;
              if (!RQ || QV(YY)) return !1;
              if ((null == bY ? void 0 : bY.url_allowlist) && !zB(bY.url_allowlist, vY)) return !1;
              if ((null == bY ? void 0 : bY.url_ignorelist) && zB(bY.url_ignorelist, vY)) return !1;
              if (null == bY ? void 0 : bY.dom_event_allowlist) {
                const YY = bY.dom_event_allowlist;
                if (YY && !YY.some((YY => QY.type === YY))) return !1
              }
              const {
                parentIsUsefulElement: BY,
                targetElementList: VY
              } = bV(YY, lY);
              if (! function(YY, QY) {
                  const bY = null == QY ? void 0 : QY.element_allowlist;
                  if (mb(bY)) return !0;
                  for (const lY of YY)
                    if (bY.some((YY => lY.tagName.toLowerCase() === YY))) return !0;
                  return !1
                }(VY, bY)) return !1;
              if (!UB(VY, null == bY ? void 0 : bY.css_selector_allowlist)) return !1;
              if (UB(VY, null !== (qY = null == bY ? void 0 : bY.css_selector_ignorelist) && void 0 !== qY ? qY : IB)) return !1;
              try {
                const bY = RQ.getComputedStyle(YY);
                if (bY && "pointer" === bY.getPropertyValue("cursor") && "click" === QY.type) return !0
              } catch (YY) {}
              const yY = YY.tagName.toLowerCase();
              switch (yY) {
                case "html":
                  return !1;
                case "form":
                  return (HY || ["submit"]).indexOf(QY.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (HY || ["change", "click"]).indexOf(QY.type) >= 0;
                default:
                  return BY ? (HY || ["click"]).indexOf(QY.type) >= 0 : (HY || ["click"]).indexOf(QY.type) >= 0 && (tB.indexOf(yY) > -1 || "true" === YY.getAttribute("contenteditable"))
              }
            }(lY, YY, BY, qY, qY ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: HY.getCurrentUrl
              }
            })) {
            var VY;
            const {
              props: bY,
              explicitNoCapture: vY,
              target: qY
            } = function(YY, QY) {
              let {
                e: bY,
                maskAllElementAttributes: lY,
                maskAllText: HY,
                elementAttributeIgnoreList: vY,
                elementsChainAsString: qY,
                disableCaptureUrlHashes: BY
              } = QY;
              var VY, yY;
              if (!cB(YY)) return {
                props: {}
              };
              const pY = [YY],
                ZY = new Set([YY]);
              let fY = YY;
              for (; fY.parentNode && !hB(fY, "body") && 1e3 > pY.length;)
                if (dB(fY.parentNode)) {
                  const YY = fY.parentNode.host;
                  if (ZY.has(YY)) break;
                  ZY.add(YY), pY.push(YY), fY = YY
                } else {
                  if (!cB(fY.parentNode)) break;
                  if (ZY.has(fY.parentNode)) break;
                  ZY.add(fY.parentNode), pY.push(fY.parentNode), fY = fY.parentNode
                } const CY = "click" === bY.type && "http://www.w3.org/2000/svg" === YY.namespaceURI ? pY.findIndex((YY => hB(YY, "button") || hB(YY, "a"))) : -1;
              CY > 0 && (HY = HY || pY.slice(0, CY + 1).some((YY => !lV(YY) || HV(YY))));
              const oY = [],
                FY = {};
              let xY, KY = !1,
                eY = !1;
              if (Eq(pY, (YY => {
                  const QY = lV(YY);
                  if (hB(YY, "a") && !lY && !(null == vY ? void 0 : vY.includes("href"))) {
                    const bY = YY.getAttribute("href");
                    KY = !!(QY && bY && fV(bY)) && (BY ? pH(bY) : bY)
                  }
                  fb(iB(YY), "ph-no-capture") && (eY = !0), oY.push(function(YY, QY, bY, lY) {
                    let HY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const vY = YY.tagName.toLowerCase(),
                      qY = {
                        tag_name: vY
                      };
                    tB.indexOf(vY) > -1 && !bY && (qY.$el_text = "a" === vY.toLowerCase() || "button" === vY.toLowerCase() ? TZ(1024, CV(YY)) : TZ(1024, OB(YY)));
                    const BY = iB(YY);
                    QY || (null == lY ? void 0 : lY.includes("class")) || 0 >= BY.length || (qY.classes = BY.filter((function(YY) {
                      return "" !== YY
                    }))), Eq(YY.attributes, (function(bY) {
                      var vY;
                      if ((!HV(YY) || -1 !== ["name", "id", "class", "aria-label"].indexOf(bY.name)) && !(null == lY ? void 0 : lY.includes(bY.name)) && !QY && fV(bY.value) && (!Pb(vY = bY.name) || "_ngcontent" !== vY.substring(0, 10) && "_nghost" !== vY.substring(0, 7))) {
                        let YY = bY.value;
                        "class" === bY.name && (YY = gB(YY).join(" ")), qY["attr__" + bY.name] = TZ(1024, "href" === bY.name && HY ? pH(YY) : YY)
                      }
                    }));
                    let VY = 1,
                      yY = 1,
                      pY = YY;
                    for (; pY = RZ(pY);) VY++, pY.tagName === YY.tagName && yY++;
                    return qY.nth_child = VY, qY.nth_of_type = yY, qY
                  }(YY, lY, HY, vY, BY)), Eq(function(YY) {
                    if (!lV(YY)) return {};
                    const QY = {};
                    return Eq(YY.attributes, (function(YY) {
                      if (YY.name && 0 === YY.name.indexOf("data-ph-capture-attribute")) {
                        const bY = YY.name.replace("data-ph-capture-attribute-", ""),
                          lY = YY.value;
                        bY && lY && fV(lY) && (QY[bY] = lY)
                      }
                    })), QY
                  }(YY), ((YY, QY) => {
                    ({}).hasOwnProperty.call(FY, QY) || (FY[QY] = YY)
                  }))
                })), eY) return {
                props: {},
                explicitNoCapture: eY
              };
              if (CY > 0 && (YY = pY[CY], oY.splice(0, CY)), HY || (oY[0].$el_text = hB(YY, "a") || hB(YY, "button") ? CV(YY) : OB(YY)), KY) {
                var DY, GY;
                oY[0].attr__href = KY;
                const YY = null === (DY = WV(KY)) || void 0 === DY ? void 0 : DY.host,
                  QY = null == RQ || null === (GY = RQ.location) || void 0 === GY ? void 0 : GY.host;
                YY && QY && YY !== QY && (xY = KY)
              }
              return {
                props: Uq((LY = bY.type, {
                  $event_type: LY,
                  $ce_version: 1
                }), qY ? {} : {
                  $elements: oY
                }, {
                  $elements_chain: (AY = oY, Db(AY) ? function(YY) {
                    return YY.map((YY => {
                      var QY, bY;
                      let lY = "";
                      if (YY.tag_name && (lY += YY.tag_name), YY.attr_class) {
                        YY.attr_class.sort();
                        for (const QY of YY.attr_class) lY += `.${QY.replace(/"/g,"")}`
                      }
                      const HY = eH(eH(eH(eH({}, YY.text ? {
                          text: YY.text
                        } : {}), {}, {
                          "nth-child": null !== (QY = YY.nth_child) && void 0 !== QY ? QY : 0,
                          "nth-of-type": null !== (bY = YY.nth_of_type) && void 0 !== bY ? bY : 0
                        }, YY.href ? {
                          href: YY.href
                        } : {}), YY.attr_id ? {
                          attr_id: YY.attr_id
                        } : {}), YY.attributes),
                        vY = {};
                      return Nq(HY).sort(((YY, QY) => {
                        let [bY] = YY, [lY] = QY;
                        return function(YY, QY) {
                          return QY > YY ? -1 : YY > QY ? 1 : 0
                        }(bY, lY)
                      })).forEach((YY => {
                        let [QY, bY] = YY;
                        return vY[FV(QY.toString())] = FV(bY.toString())
                      })), lY += ":", lY += Nq(vY).map((YY => {
                        let [QY, bY] = YY;
                        return `${QY}="${bY}"`
                      })).join(""), lY
                    })).join(";")
                  }(function(YY) {
                    return YY.map((YY => {
                      var QY, bY;
                      const lY = {
                        text: null === (QY = YY.$el_text) || void 0 === QY ? void 0 : QY.slice(0, 400),
                        tag_name: YY.tag_name,
                        href: null === (bY = YY.attr__href) || void 0 === bY ? void 0 : bY.slice(0, 2048),
                        attr_class: xV(YY),
                        attr_id: YY.attr__id,
                        nth_child: YY.nth_child,
                        nth_of_type: YY.nth_of_type,
                        attributes: {}
                      };
                      return Nq(YY).filter((YY => {
                        let [QY] = YY;
                        return 0 === QY.indexOf("attr__")
                      })).forEach((YY => {
                        let [QY, bY] = YY;
                        return lY.attributes[QY] = bY
                      })), lY
                    }))
                  }(AY)) : "")
                }, (null === (VY = oY[0]) || void 0 === VY ? void 0 : VY.$el_text) ? {
                  $el_text: null === (yY = oY[0]) || void 0 === yY ? void 0 : yY.$el_text
                } : {}, xY && "click" === bY.type ? {
                  $external_click_url: xY
                } : {}, FY),
                target: YY
              };
              var AY, LY
            }(lY, {
              e: YY,
              maskAllElementAttributes: HY.maskAllElementAttributes,
              maskAllText: HY.maskAllText,
              elementAttributeIgnoreList: HY.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: HY.disableCaptureUrlHashes
            });
            if (vY) return !1;
            const BY = this.getElementSelectors(lY, qY);
            if (BY && BY.length > 0 && (bY.$element_selectors = BY), QY === aZ) {
              const QY = YY.type || "clipboard";
              if ("paste" !== QY) {
                var yY, pY;
                const YY = null == RQ || null === (yY = RQ.getSelection()) || void 0 === yY ? void 0 : yY.toString(),
                  QY = uB(YY);
                if (!QY) return !1;
                bY.$selected_content = QY, bY.$clipboard_text_length = null !== (pY = null == YY ? void 0 : YY.length) && void 0 !== pY ? pY : 0
              }
              bY.$copy_type = QY
            }
            return null === (VY = this._client) || void 0 === VY || VY.capture(QY, bY), !0
          }
        }
        isBrowserSupported() {
          return Gb(null == kQ ? void 0 : kQ.querySelectorAll)
        }
      },
      JZ = class {
        constructor(YY) {
          this._instance = YY
        }
        refresh(YY) {
          const QY = this._instance.config,
            bY = Ab(QY.autocapture) ? QY.autocapture : void 0;
          YY.enabled = !!QY.autocapture, YY.rageclick = QY.rageclick, YY.maskAllElementAttributes = QY.mask_all_element_attributes, YY.maskAllText = QY.mask_all_text, YY.disableCaptureUrlHashes = QY.disable_capture_url_hashes, YY.getCurrentUrl = QY.get_current_url, YY.remoteRequestsDisabled = this._instance._shouldDisableFlags(), YY.url_allowlist = null == bY ? void 0 : bY.url_allowlist, YY.url_ignorelist = null == bY ? void 0 : bY.url_ignorelist, YY.dom_event_allowlist = null == bY ? void 0 : bY.dom_event_allowlist, YY.element_allowlist = null == bY ? void 0 : bY.element_allowlist, YY.css_selector_allowlist = null == bY ? void 0 : bY.css_selector_allowlist, YY.css_selector_ignorelist = null == bY ? void 0 : bY.css_selector_ignorelist, YY.element_attribute_ignorelist = null == bY ? void 0 : bY.element_attribute_ignorelist, YY.capture_copied_text = null == bY ? void 0 : bY.capture_copied_text
        }
      };
    const kZ = Wq("[ExceptionAutocapture]"),
      Yf = () => {},
      Qf = YY => {
        var QY;
        if (Gb(YY)) return null !== (QY = YY.__posthog_layer__) && void 0 !== QY ? QY : YY.__rrweb_layer__
      };

    function bf(YY, QY, bY) {
      try {
        if (!(QY in YY)) return Yf;
        const lY = {
            next: YY[QY]
          },
          HY = bY((function() {
            for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
            return lY.next.apply(this, QY)
          }));
        return Gb(HY) && (HY.prototype = HY.prototype || {}, Object.defineProperties(HY, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: lY
          }
        })), YY[QY] = HY, () => {
          if (YY[QY] === HY) return void(YY[QY] = lY.next);
          let bY = YY[QY],
            vY = Qf(bY);
          for (; vY;) {
            if (vY.next === HY) return void(vY.next = lY.next);
            bY = vY.next, vY = Qf(bY)
          }
        }
      } catch (YY) {
        return Yf
      }
    }
    const lf = Wq("[TracingHeaders]"),
      Hf = Wq("[Web Vitals]"),
      vf = 9e5,
      qf = ["CLS", "FCP", "INP", "LCP"],
      Bf = ["INP", "LCP"],
      Vf = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      yf = "disabled",
      pf = "lazy_loading",
      Zf = Wq("[SessionRecording]"),
      ff = [wQ, dQ, gQ, zQ, iQ, uQ, OQ, WQ, tQ],
      Cf = Wq("[Heatmaps]");

    function of(YY) {
      return Ab(YY) && "clientX" in YY && "clientY" in YY && hb(YY.clientX) && hb(YY.clientY)
    }
    const Ff = Wq("[Product Tours]"),
      xf = YY => {
        var QY;
        return !YY.config.disable_product_tours && !!(null === (QY = YY.persistence) || void 0 === QY ? void 0 : QY.get_property(NY))
      },
      Kf = ["$set_once", "$set"],
      ef = Wq("[SiteApps]"),
      Df = "Error while initializing PostHog app with config id ",
      Gf = (YY, QY) => (null == YY ? void 0 : YY.then) ? YY.then(QY) : QY(YY),
      Af = "SDK is not enabled or survey functionality is not yet loaded",
      Lf = "Disabled. Not loading surveys.";
    var mf = class {
      constructor(YY, QY) {
        this._configSource = YY, this._initialClientState = QY, this.name = GZ, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = YY => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!YY.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), pZ.warn("Remote config unavailable. Not loading surveys.");
          const QY = YY.config.surveys;
          if (cb(QY)) return pZ.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = db(QY) ? QY : QY.length > 0, pZ.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = YY => {
          this._activeMatchingSurveyCallbacks.slice().forEach((QY => this._notifyActiveMatchingSurveyCallback(QY, YY)))
        }
      }
      setup(YY) {
        if (!this._disposed) return this._initializingClient = YY, Gf(YY.kv.initialize(), (() => {
          if (this._initializingClient !== YY || this._disposed) return;
          this._initializingClient = void 0, this._client = YY;
          const QY = YY.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? QY.dispose() : (this._remoteConfigSubscription = QY, this.loadIfEnabled())
        }))
      }
      dispose() {
        var YY, QY, bY, lY, HY;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (YY = this._remoteConfigSubscription) || void 0 === YY || YY.dispose(), this._remoteConfigSubscription = void 0, null === (QY = this._surveyEventReceiver) || void 0 === QY || QY.dispose(), this._surveyEventReceiver = null, null === (bY = this._surveyManager) || void 0 === bY || null === (lY = bY.dispose) || void 0 === lY || lY.call(bY), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((YY => {
          YY.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (HY = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === HY || HY.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((YY => clearTimeout(YY))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var YY, QY;
        null === (YY = this._surveyManager) || void 0 === YY || null === (QY = YY.clearInMemoryInProgressSurveyState) || void 0 === QY || QY.call(YY);
        try {
          var bY;
          null === (bY = this._surveyEventReceiver) || void 0 === bY || bY.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const YY = [];
          for (let QY = 0; QY < localStorage.length; QY++) {
            const bY = localStorage.key(QY);
            ((null == bY ? void 0 : bY.startsWith("seenSurvey_")) || (null == bY ? void 0 : bY.startsWith("inProgressSurvey_"))) && YY.push(bY)
          }
          YY.forEach((YY => localStorage.removeItem(YY)))
        } catch (YY) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const YY = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void pZ.info("Already initializing surveys, skipping...");
        if (YY.disableSurveys) return void pZ.info(Lf);
        if (YY.cookielessMode && this._configSource.isOptedOut()) return void pZ.info("Not loading surveys in cookieless mode without consent.");
        const QY = this._configSource.getExtensions();
        if (!QY) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (mb(this._isSurveysEnabled) && !YY.advancedEnableSurveys) return;
        const bY = this._isSurveysEnabled || YY.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const YY = QY.generateSurveys;
          if (YY) return this._completeSurveyInitialization(YY, bY), void(this._isInitializingSurveys = !1);
          const lY = QY.loadExternalDependency;
          if (!lY) return this._handleSurveyLoadError(UQ), void(this._isInitializingSurveys = !1);
          lY((YY => {
            try {
              if (this._disposed) return;
              const QY = this._configSource.getExtensions();
              YY || !(null == QY ? void 0 : QY.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", YY) : this._completeSurveyInitialization(QY.generateSurveys, bY)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (YY) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", YY), YY
        }
      }
      _completeSurveyInitialization(YY, QY) {
        var bY, lY;
        if (this._disposed) return;
        this._surveyManager = YY(QY), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const HY = null === (bY = null !== (lY = this._client) && void 0 !== lY ? lY : this._initialClientState) || void 0 === bY ? void 0 : bY.kv.get(qQ);
        HY && this._registerEventOrActionBasedSurveys(HY), pZ.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(YY, QY) {
        this._surveyInitializationFailed = !0, pZ.error(YY, QY), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: YY
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: YY
        })
      }
      onSurveysLoaded(YY) {
        return this._surveyCallbacks.push(YY), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((QY => QY !== YY))
        }
      }
      getSurveys(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var bY;
        const lY = null !== (bY = this._client) && void 0 !== bY ? bY : this._initialClientState;
        if (!lY || this._disposed) return;
        if (this._config.disableSurveys) return pZ.info(Lf), YY([]);
        const HY = lY.kv.get(qQ);
        if (HY && !QY) return YY(HY, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((QY => {
          let {
            surveys: bY,
            context: lY
          } = QY;
          this._disposed || YY(bY, lY)
        })).catch((YY => pZ.error("Error in survey callback", YY)));
        const vY = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: lY.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((YY => {
          try {
            return this._handleSurveyResponse(lY, YY)
          } catch (YY) {
            return pZ.error("Error processing surveys response", YY), this._handleSurveyResponse(lY, {
              statusCode: 0,
              error: YY
            })
          }
        }), (YY => this._handleSurveyResponse(lY, {
          statusCode: 0,
          error: YY
        })));
        this._getSurveysInFlightPromise = vY;
        const qY = () => {
          this._getSurveysInFlightPromise === vY && (this._getSurveysInFlightPromise = null)
        };
        vY.then((QY => {
          qY(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(QY.context), YY(QY.surveys, QY.context))
        }), qY).catch((YY => pZ.error("Error in survey callback", YY)))
      }
      _sendSurveysRequest(YY, QY) {
        const bY = this._client;
        return bY ? bY.sendRequest(YY, QY) : new Promise((YY => YY({
          statusCode: 0,
          error: new Error(Af)
        })))
      }
      _handleSurveyResponse(YY, QY) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Af
          }
        };
        const bY = QY.statusCode;
        if (200 !== bY || !QY.json) {
          const YY = `Surveys API could not be loaded, status: ${bY}`;
          return 0 !== bY ? pZ.error(YY) : QY.error || pZ.warn(YY), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: YY
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const lY = QY.json.surveys || [];
        return YY.kv.set({
          [qQ]: lY,
          [BQ]: Date.now()
        }), this._registerEventOrActionBasedSurveys(lY), {
          surveys: lY,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(YY) {
        var QY;
        const bY = YY.filter((YY => function(YY) {
          return !(!YY.start_date || YY.end_date)
        }(YY) && (kp(YY) || function(YY) {
          var QY;
          return !!(null === (QY = YY.conditions) || void 0 === QY || null === (QY = QY.actions) || void 0 === QY || null === (QY = QY.values) || void 0 === QY ? void 0 : QY.length)
        }(YY))));
        null === (QY = this._surveyEventReceiver) || void 0 === QY || QY.replace(bY)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var YY, QY;
        const bY = null === (YY = null !== (QY = this._client) && void 0 !== QY ? QY : this._initialClientState) || void 0 === YY ? void 0 : YY.kv.get(BQ);
        return hb(bY) && Date.now() - bY > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return hb(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(YY, QY) {
        var bY;
        const lY = {
          id: YY,
          current_iteration: null !== (bY = null == QY ? void 0 : QY.iteration) && void 0 !== bY ? bY : null
        };
        ZZ(lY);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (YY) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(YY) {
        for (const QY of this._surveyCallbacks) try {
          if (!YY.isLoaded) return QY([], YY);
          this.getSurveys(QY)
        } catch (YY) {
          pZ.error("Error in survey callback", YY)
        }
      }
      getActiveMatchingSurveys(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!cb(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(YY, QY);
        pZ.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(YY) {
        var QY, bY;
        if (this._disposed) return () => {};
        const lY = {
          callback: YY,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(lY), this._startActiveMatchingSurveyConditions();
        const HY = null === (QY = null !== (bY = this._client) && void 0 !== bY ? bY : this._initialClientState) || void 0 === QY ? void 0 : QY.kv.get(qQ);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !HY && !cb(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(lY, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(lY), () => {
          var YY;
          lY.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((YY => YY !== lY)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (YY = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === YY || YY.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var YY, QY, bY;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (YY = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== YY || (this._activeMatchingSurveyConditionsUnsubscribe = null === (QY = (bY = this._configSource).onMatchingConditionsChanged) || void 0 === QY ? void 0 : QY.call(bY, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(YY, QY) {
        if (this._disposed || !YY.active) return;
        const bY = ++YY.revision,
          lY = lY => {
            if (!this._disposed && YY.active && bY === YY.revision) try {
              const bY = null != QY ? QY : {
                  isLoaded: !0
                },
                HY = JSON.stringify([lY, bY]);
              if (HY === YY.lastResult) return;
              YY.lastResult = HY, YY.callback(lY, bY)
            } catch (YY) {
              pZ.error("Error in active matching surveys callback", YY)
            }
          };
        try {
          QY && !QY.isLoaded ? lY([]) : this.getActiveMatchingSurveys(lY)
        } catch (YY) {
          pZ.error("Error in active matching surveys callback", YY)
        }
      }
      _getSurveyById(YY) {
        let QY = null;
        return this.getSurveys((bY => {
          var lY;
          QY = null !== (lY = bY.find((QY => QY.id === YY))) && void 0 !== lY ? lY : null
        })), QY
      }
      _checkSurveyEligibility(YY) {
        if (cb(this._surveyManager)) return {
          eligible: !1,
          reason: Af
        };
        const QY = "string" == typeof YY ? this._getSurveyById(YY) : YY;
        return QY ? this._surveyManager.checkSurveyEligibility(QY) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(YY) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (cb(this._surveyManager)) return {
          eligible: !1,
          reason: Af
        };
        const QY = "string" == typeof YY ? this._getSurveyById(YY) : YY;
        return QY ? this._surveyManager.checkSurveyRenderability(QY) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(YY) {
        if (cb(this._surveyManager)) return pZ.warn("init was not called"), {
          visible: !1,
          disabledReason: Af
        };
        const QY = this._checkSurveyRenderability(YY);
        return {
          visible: QY.eligible,
          disabledReason: QY.reason
        }
      }
      canRenderSurveyAsync(YY, QY) {
        return cb(this._surveyManager) ? (pZ.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Af
        })) : new Promise((bY => {
          this.getSurveys((QY => {
            var lY;
            const HY = null !== (lY = QY.find((QY => QY.id === YY))) && void 0 !== lY ? lY : null;
            if (HY) {
              const YY = this._checkSurveyRenderability(HY);
              bY({
                visible: YY.eligible,
                disabledReason: YY.reason
              })
            } else bY({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), QY)
        }))
      }
      renderSurvey(YY, QY, bY) {
        var lY;
        if (!this._configSource.isCapturing()) return;
        if (cb(this._surveyManager)) return void pZ.warn("init was not called");
        const HY = "string" == typeof YY ? this._getSurveyById(YY) : YY;
        if (!(null == HY ? void 0 : HY.id)) return void pZ.warn("Survey not found");
        if (!fZ.includes(HY.type)) return void pZ.warn(`Surveys of type ${HY.type} cannot be rendered in the app`);
        const vY = null == kQ ? void 0 : kQ.querySelector(QY);
        if (vY) {
          if (null === (lY = HY.appearance) || void 0 === lY ? void 0 : lY.surveyPopupDelaySeconds) {
            pZ.info(`Rendering survey ${HY.id} with delay of ${HY.appearance.surveyPopupDelaySeconds} seconds`);
            const YY = setTimeout((() => {
              var QY, lY;
              this._renderTimeouts.delete(YY), !this._disposed && this._configSource.isCapturing() && (pZ.info(`Rendering survey ${HY.id} with delay of ${null===(QY=HY.appearance)||void 0===QY?void 0:QY.surveyPopupDelaySeconds} seconds`), null === (lY = this._surveyManager) || void 0 === lY || lY.renderSurvey(HY, vY, bY), pZ.info(`Survey ${HY.id} rendered`))
            }), 1e3 * HY.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(YY)
          }
          this._surveyManager.renderSurvey(HY, vY, bY)
        } else pZ.warn("Survey element not found")
      }
      displaySurvey(YY, QY) {
        var bY;
        if (!this._configSource.isCapturing()) return;
        if (cb(this._surveyManager)) return void pZ.warn("init was not called");
        const lY = this._getSurveyById(YY);
        if (!lY) return void pZ.warn("Survey not found");
        let HY = lY;
        if ((null === (bY = lY.appearance) || void 0 === bY ? void 0 : bY.surveyPopupDelaySeconds) && QY.ignoreDelay && (HY = eH(eH({}, lY), {}, {
            appearance: eH(eH({}, lY.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), QY.displayType !== cy && QY.initialResponses && pZ.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === QY.ignoreConditions) {
          const YY = this._checkSurveyEligibility(lY);
          if (!YY.eligible) return void pZ.warn("Survey is not eligible to be displayed: ", YY.reason)
        }
        QY.displayType !== hy ? this._surveyManager.handlePopoverSurvey(HY, QY) : this.renderSurvey(HY, QY.selector, QY.properties)
      }
      cancelPendingSurvey(YY) {
        cb(this._surveyManager) ? pZ.warn("init was not called") : this._surveyManager.cancelSurvey(YY)
      }
      handlePageUnload() {
        var YY, QY;
        null === (YY = this._surveyManager) || void 0 === YY || null === (QY = YY.handlePageUnload) || void 0 === QY || QY.call(YY)
      }
    };

    function Pf(YY, QY, bY) {
      if (cb(YY)) return !1;
      switch (bY) {
        case "exact":
          return YY === QY;
        case "contains": {
          const bY = QY.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(bY, "i").test(YY)
        }
        case "regex":
          try {
            return new RegExp(QY).test(YY)
          } catch (YY) {
            return !1
          }
        default:
          return !1
      }
    }
    var rf = class {
        constructor(YY) {
          this._instance = YY, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new Mp, this._checkStep = (YY, QY) => this._checkStepEvent(YY, QY) && this._checkStepUrl(YY, QY) && this._checkStepElement(YY, QY) && this._checkStepProperties(YY, QY), this._checkStepEvent = (YY, QY) => !(null == QY ? void 0 : QY.event) || (null == YY ? void 0 : YY.event) === (null == QY ? void 0 : QY.event)
        }
        init() {
          var YY, QY;
          mb(null === (YY = this._instance) || void 0 === YY ? void 0 : YY._addCaptureHook) || (this._captureHookUnsubscribe = null === (QY = this._instance) || void 0 === QY ? void 0 : QY._addCaptureHook(((YY, QY) => {
            this.on(YY, QY)
          })))
        }
        dispose() {
          var YY, QY;
          null === (YY = this._captureHookUnsubscribe) || void 0 === YY || YY.call(this), this._captureHookUnsubscribe = void 0, null === (QY = this._instance) || void 0 === QY || null === (QY = QY.autocapture) || void 0 === QY || QY.setElementSelectors(new Set, this), this._debugEventEmitter = new Mp
        }
        register(YY) {
          var QY, bY;
          if (!mb(null === (QY = this._instance) || void 0 === QY ? void 0 : QY._addCaptureHook) && (YY.forEach((YY => {
              var QY;
              this._actionRegistry.add(YY), null === (QY = YY.steps) || void 0 === QY || QY.forEach((YY => {
                this._actionEvents.add((null == YY ? void 0 : YY.event) || "")
              }))
            })), null === (bY = this._instance) || void 0 === bY ? void 0 : bY.autocapture)) {
            const YY = new Set;
            this._actionRegistry.forEach((QY => {
              var bY;
              null === (bY = QY.steps) || void 0 === bY || bY.forEach((QY => {
                (null == QY ? void 0 : QY.selector) && YY.add(QY.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(YY, this)
          }
        }
        replace(YY) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(YY)
        }
        on(YY, QY) {
          null != QY && 0 != YY.length && (this._actionEvents.has(YY) || this._actionEvents.has(QY.event)) && this._actionRegistry.forEach((YY => {
            this._checkAction(QY, YY) && this._debugEventEmitter.emit("actionCaptured", YY.name)
          }))
        }
        _addActionHook(YY) {
          this.onAction("actionCaptured", (QY => YY(QY)))
        }
        _checkAction(YY, QY) {
          if (null == (null == QY ? void 0 : QY.steps)) return !1;
          for (const bY of QY.steps)
            if (this._checkStep(YY, bY)) return !0;
          return !1
        }
        onAction(YY, QY) {
          return this._debugEventEmitter.on(YY, QY)
        }
        _checkStepUrl(YY, QY) {
          if (null == QY ? void 0 : QY.url) {
            var bY;
            const lY = null == YY || null === (bY = YY.properties) || void 0 === bY ? void 0 : bY.$current_url;
            if (!lY || "string" != typeof lY) return !1;
            if (!Pf(lY, QY.url, QY.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(YY, QY) {
          return !!this._checkStepHref(YY, QY) && !!this._checkStepText(YY, QY) && !!this._checkStepSelector(YY, QY)
        }
        _checkStepHref(YY, QY) {
          var bY;
          if (!(null == QY ? void 0 : QY.href)) return !0;
          const lY = this._getElementsList(YY);
          if (lY.length > 0) return lY.some((YY => Pf(YY.href, QY.href, QY.href_matching || "exact")));
          const HY = (null == YY || null === (bY = YY.properties) || void 0 === bY ? void 0 : bY.$elements_chain) || "";
          return !!HY && Pf(function(YY) {
            const QY = YY.match(/(?::|")href="(.*?)"/);
            return QY ? QY[1] : ""
          }(HY), QY.href, QY.href_matching || "exact")
        }
        _checkStepText(YY, QY) {
          var bY;
          if (!(null == QY ? void 0 : QY.text)) return !0;
          const lY = this._getElementsList(YY);
          if (lY.length > 0) return lY.some((YY => Pf(YY.text, QY.text, QY.text_matching || "exact") || Pf(YY.$el_text, QY.text, QY.text_matching || "exact")));
          const HY = (null == YY || null === (bY = YY.properties) || void 0 === bY ? void 0 : bY.$elements_chain) || "";
          return !!HY && (vY = function(YY) {
            const QY = [],
              bY = /(?::|")text="(.*?)"/g;
            let lY;
            for (; !cb(lY = bY.exec(YY));) QY.includes(lY[1]) || QY.push(lY[1]);
            return QY
          }(HY), qY = QY.text, BY = QY.text_matching || "exact", vY.some((YY => Pf(YY, qY, BY))));
          var vY, qY, BY
        }
        _checkStepSelector(YY, QY) {
          var bY, lY;
          if (!(null == QY ? void 0 : QY.selector)) return !0;
          const HY = null == YY || null === (bY = YY.properties) || void 0 === bY ? void 0 : bY.$element_selectors;
          if (null == HY ? void 0 : HY.includes(QY.selector)) return !0;
          const vY = (null == YY || null === (lY = YY.properties) || void 0 === lY ? void 0 : lY.$elements_chain) || "";
          if (QY.selector_regex && vY) try {
            return new RegExp(QY.selector_regex).test(vY)
          } catch (YY) {
            return !1
          }
          return !1
        }
        _getElementsList(YY) {
          var QY;
          return null == (null == YY || null === (QY = YY.properties) || void 0 === QY ? void 0 : QY.$elements) ? [] : null == YY ? void 0 : YY.properties.$elements
        }
        _checkStepProperties(YY, QY) {
          return !(null == QY ? void 0 : QY.properties) || 0 === QY.properties.length || lZ(QY.properties.reduce(((YY, QY) => {
            const bY = Db(QY.value) ? QY.value.map(String) : null != QY.value ? [String(QY.value)] : [];
            return YY[QY.key] = {
              values: bY,
              operator: QY.operator || "exact"
            }, YY
          }), {}), null == YY ? void 0 : YY.properties)
        }
      },
      jf = class {
        constructor(YY, QY) {
          var bY, lY;
          this._pendingActivatedItems = [], this._instance = YY, this._onActivationChanged = QY, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (bY = this._instance) || void 0 === bY || null === (lY = bY.onSessionId) || void 0 === lY ? void 0 : lY.call(bY, (YY => this._onSessionIdChanged(YY)))
        }
        _shouldPersistArmedActivation(YY) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(YY) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(YY, QY) {
          return !!YY && lZ(YY.propertyFilters, null == QY ? void 0 : QY.properties)
        }
        _buildEventToItemMap(YY, QY) {
          const bY = new Map;
          return YY.forEach((YY => {
            var lY;
            null === (lY = YY.conditions) || void 0 === lY || null === (lY = lY[QY]) || void 0 === lY || null === (lY = lY.values) || void 0 === lY || lY.forEach((QY => {
              if (null == QY ? void 0 : QY.name) {
                const lY = bY.get(QY.name) || [];
                lY.push(YY.id), bY.set(QY.name, lY)
              }
            }))
          })), bY
        }
        _getMatchingItems(YY, QY, bY) {
          const lY = (bY === xy ? this._eventToItems : this._cancelEventToItems).get(YY);
          let HY = [];
          return this._getItems((YY => {
            HY = YY.filter((YY => null == lY ? void 0 : lY.includes(YY.id)))
          })), HY.filter((lY => {
            var HY;
            const vY = null === (HY = lY.conditions) || void 0 === HY || null === (HY = HY[bY]) || void 0 === HY || null === (HY = HY.values) || void 0 === HY ? void 0 : HY.find((QY => QY.name === YY));
            return this._doesEventMatchFilter(vY, QY)
          }))
        }
        register(YY) {
          this._register(YY, !1)
        }
        replace(YY) {
          this._register(YY, !0)
        }
        _register(YY, QY) {
          var bY;
          mb(null === (bY = this._instance) || void 0 === bY ? void 0 : bY._addCaptureHook) || (this._setupEventBasedItems(YY, QY), this._setupActionBasedItems(YY, QY))
        }
        _setupActionBasedItems(YY, QY) {
          const bY = YY.filter((YY => {
            var QY;
            return null === (QY = YY.conditions) || void 0 === QY || null === (QY = QY.actions) || void 0 === QY || null === (QY = QY.values) || void 0 === QY ? void 0 : QY.length
          }));
          var lY;
          if (QY && this._actionToItems.clear(), 0 === bY.length) return void(QY && (null === (lY = this._actionMatcher) || void 0 === lY || lY.replace([])));
          this._actionMatcher || (this._actionMatcher = new rf(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((YY => this.onAction(YY))));
          const HY = [];
          bY.forEach((YY => {
            var QY;
            null === (QY = YY.conditions) || void 0 === QY || null === (QY = QY.actions) || void 0 === QY || QY.values.forEach((QY => {
              if (HY.push(QY), QY.name) {
                var bY;
                const lY = null !== (bY = this._actionToItems.get(QY.name)) && void 0 !== bY ? bY : [];
                lY.includes(YY.id) || lY.push(YY.id), this._actionToItems.set(QY.name, lY)
              }
            }))
          })), QY ? this._actionMatcher.replace(HY) : this._actionMatcher.register(HY)
        }
        _mergeItemMaps(YY, QY) {
          QY.forEach(((QY, bY) => {
            var lY;
            const HY = null !== (lY = YY.get(bY)) && void 0 !== lY ? lY : [];
            QY.forEach((YY => {
              HY.includes(YY) || HY.push(YY)
            })), YY.set(bY, HY)
          }))
        }
        _setupEventBasedItems(YY, QY) {
          var bY, lY;
          const HY = YY.filter((YY => {
              var QY, bY;
              return (null === (QY = YY.conditions) || void 0 === QY ? void 0 : QY.events) && (null === (bY = YY.conditions) || void 0 === bY || null === (bY = bY.events) || void 0 === bY || null === (bY = bY.values) || void 0 === bY ? void 0 : bY.length) > 0
            })),
            vY = YY.filter((YY => {
              var QY, bY;
              return (null === (QY = YY.conditions) || void 0 === QY ? void 0 : QY.cancelEvents) && (null === (bY = YY.conditions) || void 0 === bY || null === (bY = bY.cancelEvents) || void 0 === bY || null === (bY = bY.values) || void 0 === bY ? void 0 : bY.length) > 0
            })),
            qY = this._buildEventToItemMap(YY, xy),
            BY = this._buildEventToItemMap(YY, Ky);
          QY ? (this._eventToItems = qY, this._cancelEventToItems = BY) : (this._mergeItemMaps(this._eventToItems, qY), this._mergeItemMaps(this._cancelEventToItems, BY)), (0 !== HY.length || 0 !== vY.length || YY.some((YY => {
            var QY;
            return null === (QY = YY.conditions) || void 0 === QY || null === (QY = QY.actions) || void 0 === QY || null === (QY = QY.values) || void 0 === QY ? void 0 : QY.length
          }))) && (null !== (bY = this._captureHookUnsubscribe) && void 0 !== bY || (this._captureHookUnsubscribe = null === (lY = this._instance) || void 0 === lY ? void 0 : lY._addCaptureHook(((YY, QY) => {
            this.onEvent(YY, QY)
          }))))
        }
        onEvent(YY, QY) {
          var bY, lY;
          const HY = this._getLogger(),
            vY = (null == QY || null === (bY = QY.properties) || void 0 === bY ? void 0 : bY.$survey_id) || (null == QY || null === (lY = QY.properties) || void 0 === lY ? void 0 : lY.$product_tour_id);
          if (vY && this.getActivatedIds().includes(vY)) {
            const bY = this._activationOutcome(YY, vY, QY);
            if ("consume" === bY) return HY.info("event consumed activated item, removing it", {
              event: YY,
              itemId: vY
            }), void this._deactivateItems([vY]);
            if ("persist" === bY) return HY.info("shown item promoted to persisted activation", {
              event: YY,
              itemId: vY
            }), this._persistActivation(vY), void this._clearActivationTimestamps([vY])
          }
          if (this._cancelEventToItems.has(YY)) {
            const bY = this._getMatchingItems(YY, QY, Ky);
            bY.length > 0 && (HY.info("cancel event matched, cancelling items", {
              event: YY,
              itemsToCancel: bY.map((YY => YY.id))
            }), this._deactivateItems(bY.map((YY => YY.id))), bY.forEach((YY => this._cancelPendingItem(YY.id))))
          }
          if (!this._eventToItems.has(YY)) return;
          HY.info("event name matched", {
            event: YY,
            eventPayload: QY,
            items: this._eventToItems.get(YY)
          });
          const qY = this._getMatchingItems(YY, QY, xy);
          this._activateItems(qY.map((YY => YY.id)))
        }
        onAction(YY) {
          this._actionToItems.has(YY) && this._activateItems(this._actionToItems.get(YY) || [])
        }
        _activateItems(YY) {
          var QY, bY;
          if (0 === YY.length) return;
          const lY = !!(null === (QY = this._instance) || void 0 === QY || null === (bY = QY.get_session_id) || void 0 === bY ? void 0 : bY.call(QY)),
            HY = [];
          for (const vY of YY) lY && this._shouldPersistArmedActivation(vY) ? this._persistActivation(vY) && this._recordActivationTimestamp(vY) : HY.push(vY);
          HY.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...HY])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(YY) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((QY => QY !== YY));
          const QY = this._getPersistedActivatedIds();
          return !QY.includes(YY) && (this._setActivatedItems([...QY, YY]), this._stampActivationSession(), !0)
        }
        _deactivateItems(YY) {
          const QY = new Set(YY);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((YY => !QY.has(YY)));
          const bY = this._getRawPersistedActivatedIds(),
            lY = bY.filter((YY => !QY.has(YY)));
          lY.length !== bY.length && (this._setActivatedItems(lY), 0 === lY.length && this._clearActivationSession()), this._clearActivationTimestamps(YY), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var YY;
            null === (YY = this._onActivationChanged) || void 0 === YY || YY.call(this)
          } catch (YY) {
            this._getLogger().error("Error while handling activated items change", YY)
          }
        }
        _getRawActivationTimestamps() {
          var YY;
          const QY = this._getActivationTimestampsKey();
          if (!QY) return {};
          const bY = null === (YY = this._instance) || void 0 === YY || null === (YY = YY.persistence) || void 0 === YY ? void 0 : YY.props[QY];
          return bY && "object" == typeof bY ? bY : {}
        }
        _recordActivationTimestamp(YY) {
          if (!this._getActivationTimestampsKey()) return;
          const QY = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(eH(eH({}, QY), {}, {
            [YY]: Date.now()
          }))
        }
        _clearActivationTimestamps(YY) {
          if (!this._getActivationTimestampsKey()) return;
          const QY = this._getRawActivationTimestamps(),
            bY = {};
          let lY = !1;
          for (const [HY, vY] of Object.entries(QY)) YY.includes(HY) ? lY = !0 : bY[HY] = vY;
          lY && (Lb(bY) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(bY))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(YY) {
          if (!this._getPersistedActivatedIds().includes(YY)) return;
          const QY = this._getRawActivationTimestamps()[YY];
          return hb(QY) ? QY : void 0
        }
        _getRawPersistedActivatedIds() {
          var YY;
          const QY = this._getActivatedKey();
          return (null === (YY = this._instance) || void 0 === YY || null === (YY = YY.persistence) || void 0 === YY ? void 0 : YY.props[QY]) || []
        }
        _getPersistedActivatedIds() {
          var YY, QY, bY;
          const lY = this._getRawPersistedActivatedIds();
          if (0 === lY.length) return [];
          const HY = null === (YY = this._instance) || void 0 === YY || null === (YY = YY.persistence) || void 0 === YY ? void 0 : YY.props[this._getActivatedSessionKey()],
            vY = null === (QY = this._instance) || void 0 === QY || null === (bY = QY.get_session_id) || void 0 === bY ? void 0 : bY.call(QY);
          return vY && HY === vY ? lY : []
        }
        _stampActivationSession() {
          var YY, QY;
          const bY = null === (YY = this._instance) || void 0 === YY || null === (QY = YY.get_session_id) || void 0 === QY ? void 0 : QY.call(YY);
          bY && this._setActivatedSession(bY)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(YY) {
          var QY;
          const bY = null === (QY = this._instance) || void 0 === QY || null === (QY = QY.persistence) || void 0 === QY ? void 0 : QY.props[this._getActivatedSessionKey()];
          if (bY && bY !== YY) {
            const YY = this._getRawPersistedActivatedIds(),
              QY = this._getRawActivationTimestamps();
            YY.length > 0 && (this._setActivatedItems([]), YY.filter((YY => hb(QY[YY]))).forEach((YY => this._cancelPendingItem(YY)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), YY.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((YY => !this._isItemPermanentlyIneligible(YY)))
        }
        dispose() {
          var YY, QY, bY;
          null === (YY = this._sessionIdUnsubscribe) || void 0 === YY || YY.call(this), this._sessionIdUnsubscribe = void 0, null === (QY = this._captureHookUnsubscribe) || void 0 === QY || QY.call(this), this._captureHookUnsubscribe = void 0, null === (bY = this._actionMatcher) || void 0 === bY || bY.dispose(), this._actionMatcher = void 0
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
      hf = class extends jf {
        constructor(YY, QY) {
          super(YY, QY)
        }
        _getActivatedKey() {
          return VQ
        }
        _getActivatedSessionKey() {
          return yQ
        }
        _getActivationTimestampsKey() {
          return pQ
        }
        _writeActivationTimestamps(YY) {
          var QY;
          null === (QY = this._instance) || void 0 === QY || null === (QY = QY.persistence) || void 0 === QY || QY.register({
            $surveys_activated_timestamps: YY
          })
        }
        _clearActivationTimestampsStore() {
          var YY;
          null === (YY = this._instance) || void 0 === YY || null === (YY = YY.persistence) || void 0 === YY || YY.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(YY) {
          var QY;
          let bY;
          this._getItems((QY => {
            bY = QY.find((QY => QY.id === YY))
          }));
          const lY = null == bY || null === (QY = bY.appearance) || void 0 === QY ? void 0 : QY.surveyPopupDelaySeconds;
          return hb(lY) && lY > 0
        }
        _getShownEventName() {
          return Ay
        }
        _getItems(YY) {
          var QY;
          null === (QY = this._instance) || void 0 === QY || QY.getSurveys(YY)
        }
        _cancelPendingItem(YY) {
          var QY;
          null === (QY = this._instance) || void 0 === QY || QY.cancelPendingSurvey(YY)
        }
        _getLogger() {
          return pZ
        }
        _setActivatedItems(YY) {
          var QY;
          null === (QY = this._instance) || void 0 === QY || null === (QY = QY.persistence) || void 0 === QY || QY.register({
            $surveys_activated: YY
          })
        }
        _setActivatedSession(YY) {
          var QY;
          null === (QY = this._instance) || void 0 === QY || null === (QY = QY.persistence) || void 0 === QY || QY.register({
            $surveys_activated_session: YY
          })
        }
        _clearActivatedSession() {
          var YY;
          null === (YY = this._instance) || void 0 === YY || null === (YY = YY.persistence) || void 0 === YY || YY.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(YY, QY, bY) {
          var lY;
          if (YY === my && !1 === (null == bY || null === (lY = bY.properties) || void 0 === lY ? void 0 : lY.$survey_completed)) return "ignore";
          let HY;
          return this._getItems((YY => {
            HY = YY.find((YY => YY.id === QY))
          })), !HY || function(YY) {
            var QY;
            return kp(YY) && !!(null === (QY = YY.conditions) || void 0 === QY || null === (QY = QY.events) || void 0 === QY ? void 0 : QY.repeatedActivation) || "always" === YY.schedule
          }(HY) ? YY === Ay ? "consume" : "ignore" : YY === Ay ? "persist" : YY === Ly || YY === my ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      wf = class {
        constructor(YY) {
          this._instance = YY
        }
        initialize() {}
        get(YY) {
          if ("string" == typeof YY) return this._instance.get_property(YY);
          const QY = {};
          for (const bY of YY) {
            const YY = this._instance.get_property(bY);
            mb(YY) || (QY[bY] = YY)
          }
          return QY
        }
        set(YY, QY) {
          this._instance.register("string" == typeof YY ? {
            [YY]: QY
          } : YY)
        }
        remove(YY) {
          "string" != typeof YY ? YY.forEach((YY => this._instance.unregister(YY))) : this._instance.unregister(YY)
        }
      },
      df = class {
        constructor(YY) {
          this._instance = YY
        }
        get() {
          const YY = this._instance.config;
          return {
            disableSurveys: YY.disable_surveys,
            cookielessMode: !!YY.cookieless_mode,
            advancedEnableSurveys: YY.advanced_enable_surveys,
            requestTimeoutMs: YY.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const YY = null == Bb ? void 0 : Bb.__PosthogExtensions__;
          if (!YY) return;
          const {
            generateSurveys: QY,
            loadExternalDependency: bY
          } = YY;
          return {
            generateSurveys: QY ? YY => QY(this._instance, YY) : void 0,
            loadExternalDependency: bY ? YY => bY(this._instance, "surveys", YY) : void 0
          }
        }
        createEventReceiver(YY) {
          return new hf(this._instance, YY)
        }
        onMatchingConditionsChanged(YY) {
          const QY = this._instance._addCaptureHook((QY => {
              "$pageview" !== QY && QY !== Ay && QY !== Ly && QY !== my || YY()
            })),
            bY = () => YY();
          Xq(RQ, "PHSurveyShown", bY);
          let lY = !1;
          const HY = this._instance.onFeatureFlags((() => {
            lY && YY()
          }));
          return lY = !0, () => {
            lY = !1, QY(), HY(), null == RQ || RQ.removeEventListener("PHSurveyShown", bY)
          }
        }
      };
    const gf = (null == RQ ? void 0 : RQ.location) ? UV(RQ.location.hash, "__posthog") || UV(location.hash, "state") : null,
      zf = "_postHogToolbarParams",
      uf = Wq("[Toolbar]"),
      Of = Wq("[FeatureFlags]"),
      Wf = Wq("[FeatureFlags]", {
        debugEnabled: !0
      }),
      tf = "\" failed. Feature flags didn't load in time.",
      Ef = [502, 504],
      Uf = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Nf = "connection_error",
      If = YY => {
        const QY = {};
        for (let bY = 0; YY.length > bY; bY++) QY[YY[bY]] = !0;
        return QY
      },
      sf = YY => {
        const QY = {};
        for (const [bY, lY] of Nq(YY || {})) lY && (QY[bY] = lY);
        return QY
      };
    var nf = class {
      constructor(YY) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Of, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const YY = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, YY && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var YY, QY;
          const bY = this._refreshIntervalMs,
            lY = null !== (YY = this._dueRefreshIntervalMs) && void 0 !== YY ? YY : bY;
          mb(bY) || mb(lY) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (QY = this._lastRefreshAt) && void 0 !== QY ? QY : 0) < lY || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? bY : Math.min(2 * lY, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var YY;
          "visible" === (null === (YY = this._document) || void 0 === YY ? void 0 : YY.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = YY
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(YY) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (YY) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = YY, this._logger = YY.logger.createLogger("[FeatureFlags]"), Gf(YY.kv.initialize(), (() => {
          this._initializingClient === YY && (this._initializingClient = void 0, this._client = YY, this._finishSetup(YY))
        }))
      }
      _finishSetup(YY) {
        var QY;
        if (this._client === YY) return this._window && Xq(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = YY.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (QY = this._crossTabPersistence) || void 0 === QY ? void 0 : QY.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var YY;
        const QY = this._config.refreshIntervalMs,
          bY = !this._config.remoteRequestsDisabled && this._document && !mb(QY) && QY > 0 ? QY : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = bY), bY !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), mb(bY) || (this._refreshIntervalMs = bY, this._dueRefreshIntervalMs = bY, this._scheduleNextRefresh(), (null === (YY = this._document) || void 0 === YY ? void 0 : YY.addEventListener) && (Xq(this._document, AY, this._onVisibilityChange), tq(Uf, (YY => {
          Xq(this._document, YY, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        mb(this._refreshIntervalMs) || (mb(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var YY, QY;
        mb(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (YY = this._document) || void 0 === YY || null === (QY = YY.removeEventListener) || void 0 === QY || QY.call(YY, "visibilitychange", this._onVisibilityChange), tq(Uf, (YY => {
          var QY, bY;
          null === (QY = this._document) || void 0 === QY || null === (bY = QY.removeEventListener) || void 0 === bY || bY.call(QY, YY, this._onUserInteraction, {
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
        var YY, QY, bY;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "iQ"), this._settleReloads(this._activeReloads, "iQ"), this._client && (this._clearDebouncer(), null === (YY = this._dynamicProperties) || void 0 === YY || YY.dispose(), this._dynamicProperties = void 0, null === (QY = this._crossTabPersistenceUnsubscribe) || void 0 === QY || QY.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (bY = this._window) || void 0 === bY || bY.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(YY) {
        var QY;
        return this._bootstrapState && YY in this._bootstrapState ? this._bootstrapState[YY] : null === (QY = this._client) || void 0 === QY ? void 0 : QY.kv.get(YY)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var YY;
        return !mb(null === (YY = this._client) || void 0 === YY ? void 0 : YY.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(YY) {
        this._persist((() => {
          var QY;
          return null === (QY = this._client) || void 0 === QY ? void 0 : QY.kv.set(YY)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(YY, QY, bY) {
        if (!this._crossTabPersistence || !YY.$enabled_feature_flags) return;
        const lY = this._prop("$enabled_feature_flags") || {},
          HY = YY.$enabled_feature_flags || {},
          vY = QY.flags || QY.featureFlags,
          qY = QY.flags ? Object.entries(QY.flags).filter((YY => {
            let [, QY] = YY;
            return !(null == QY ? void 0 : QY.failed)
          })).map((YY => {
            let [QY] = YY;
            return QY
          })) : [],
          yY = !!QY.errorsWhileComputingFlags && !!QY.flags,
          oY = yY ? qY : bY && !Db(vY) ? Object.keys(vY || {}) : Array.from(new Set([...Object.keys(lY), ...Object.keys(HY)])),
          FY = this._prop("$feature_flag_payloads") || {},
          xY = YY.$feature_flag_payloads || {},
          KY = yY || bY ? oY : Array.from(new Set([...Object.keys(FY), ...Object.keys(xY)])),
          DY = !yY && !bY,
          GY = !!DY || oY,
          AY = !!DY || KY,
          LY = {
            [BY]: GY,
            [CY]: GY,
            [eY]: AY
          };
        YY.$feature_flag_details && (LY[VY] = GY);
        for (const BY of [ZY, pY, fY]) mb(YY[BY]) || (LY[BY] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(LY)
      }
      _remove(YY) {
        this._persist((() => {
          var QY;
          return null === (QY = this._client) || void 0 === QY ? void 0 : QY.kv.remove(YY)
        }))
      }
      _persist(YY) {
        try {
          YY()
        } catch (YY) {
          this._logger.error("Failed to update feature flag persistence", YY)
        }
      }
      _rebuildEventProperties() {
        const YY = {};
        for (const lY of [BY, eY, ZY, DY]) {
          const QY = this._prop(lY);
          mb(QY) || (YY[lY] = QY)
        }
        this._baseEventProperties = YY;
        const QY = eH({}, YY),
          bY = this._prop(CY);
        if (bY)
          for (const [lY, HY] of Object.entries(bY)) QY[`$feature/${lY}`] = HY;
        this._eventPropertiesWithFlagValues = QY
      }
      _isCacheStale() {
        const YY = this._config.cacheTtlMs;
        if (!YY || 0 >= YY) return !1;
        const QY = this._prop(pY);
        return "number" != typeof QY || Date.now() - QY > YY
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const YY = this._config.evaluationContexts;
        return (null == YY ? void 0 : YY.length) ? YY.filter((YY => {
          const QY = YY && "string" == typeof YY && YY.trim().length > 0;
          return QY || this._logger.error("Invalid evaluation context found:", YY, "Expected non-empty string"), QY
        })) : []
      }
      _getValidFlagKeys() {
        const YY = this._config.flagKeys;
        if (!mb(YY)) return YY.filter((YY => {
          const QY = YY && "string" == typeof YY && YY.trim().length > 0;
          return QY || this._logger.error("Invalid flag key found:", YY, "Expected non-empty string"), QY
        }))
      }
      initialize() {
        var YY, QY;
        const bY = this._config,
          lY = null !== (YY = null === (QY = bY.bootstrap) || void 0 === QY ? void 0 : QY.featureFlags) && void 0 !== YY ? YY : {};
        if (Object.keys(lY).length) {
          var HY, vY;
          const YY = null !== (HY = null === (vY = bY.bootstrap) || void 0 === vY ? void 0 : vY.featureFlagPayloads) && void 0 !== HY ? HY : {},
            QY = Object.keys(lY).filter((YY => !mb(lY[YY]))).reduce(((YY, QY) => (YY[QY] = lY[QY], YY)), {}),
            qY = Object.keys(YY).filter((YY => QY[YY])).reduce(((QY, bY) => (QY[bY] = YY[bY], QY)), {});
          return this._receivedFeatureFlags({
            featureFlags: QY,
            featureFlagPayloads: qY
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(YY, QY, bY) {
        var lY, HY;
        const vY = (null == bY ? void 0 : bY.merge) && null !== (lY = this._prop("$enabled_feature_flags")) && void 0 !== lY ? lY : {},
          qY = (null == bY ? void 0 : bY.merge) && null !== (HY = this._prop("$feature_flag_payloads")) && void 0 !== HY ? HY : {},
          BY = eH(eH({}, vY), YY),
          VY = eH(eH({}, qY), QY),
          yY = {};
        for (const [pY, ZY] of Object.entries(BY)) yY[pY] = {
          key: pY,
          enabled: Cv(ZY),
          variant: ov(ZY),
          reason: void 0,
          metadata: mb(null == VY ? void 0 : VY[pY]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: VY[pY]
          }
        };
        this._receivedFeatureFlags({
          flags: yY
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const YY = this._prop(VY),
          QY = this._prop(DY),
          bY = this._prop(GY);
        if (!bY && !QY) return YY || {};
        const lY = Uq({}, YY || {}),
          HY = [...new Set([...Object.keys(bY || {}), ...Object.keys(QY || {})])];
        for (const BY of HY) {
          var vY, qY;
          const YY = lY[BY],
            HY = null == QY ? void 0 : QY[BY],
            VY = mb(HY) ? null !== (vY = null == YY ? void 0 : YY.enabled) && void 0 !== vY && vY : !!HY,
            yY = mb(HY) ? null == YY ? void 0 : YY.variant : "string" == typeof HY ? HY : void 0,
            pY = null == bY ? void 0 : bY[BY],
            ZY = eH(eH({}, YY), {}, {
              enabled: VY,
              variant: VY ? null != yY ? yY : null == YY ? void 0 : YY.variant : void 0
            });
          VY !== (null == YY ? void 0 : YY.enabled) && (ZY.original_enabled = null == YY ? void 0 : YY.enabled), yY !== (null == YY ? void 0 : YY.variant) && (ZY.original_variant = null == YY ? void 0 : YY.variant), pY && (ZY.metadata = eH(eH({}, null == YY ? void 0 : YY.metadata), {}, {
            payload: pY,
            original_payload: null == YY || null === (qY = YY.metadata) || void 0 === qY ? void 0 : qY.payload
          })), lY[BY] = ZY
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: YY,
          overriddenPayloads: bY,
          finalDetails: lY
        }), this._override_warning = !0), lY
      }
      getAllFeatureFlags() {
        const YY = this.getFlagVariants(),
          QY = this.getFlagPayloads();
        return Object.keys(YY).map((bY => {
          const lY = YY[bY];
          return {
            key: bY,
            enabled: Cv(lY),
            variant: ov(lY),
            payload: fv(QY[bY])
          }
        }))
      }
      getFlagVariants() {
        const YY = this._prop(CY),
          QY = this._prop(DY);
        if (!QY) return YY || {};
        const bY = Uq({}, YY || {}),
          lY = Object.keys(QY);
        for (let HY = 0; lY.length > HY; HY++) bY[lY[HY]] = QY[lY[HY]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: YY,
          overriddenFlags: QY,
          finalFlags: bY
        }), this._override_warning = !0), bY
      }
      getFlagPayloads() {
        const YY = this._prop(eY),
          QY = this._prop(GY);
        if (!QY) return YY || {};
        const bY = Uq({}, YY || {}),
          lY = Object.keys(QY);
        for (let HY = 0; lY.length > HY; HY++) bY[lY[HY]] = QY[lY[HY]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: YY,
          overriddenPayloads: QY,
          finalPayloads: bY
        }), this._override_warning = !0), bY
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((YY => {
          try {
            YY()
          } catch (YY) {
            this._logger.error("Error while running feature flags reloading callback", YY)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((YY => {
          this._pendingReloads.add(YY), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(YY, QY) {
        YY.forEach((YY => YY({
          status: QY
        }))), YY.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(YY) {
        return this._reloadingHandlers.push(YY), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((QY => QY !== YY))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(YY) {
        this.$anon_distinct_id = YY
      }
      setReloadingPaused(YY) {
        this._reloadingDisabled = YY
      }
      resetFlagCallReported() {
        this._remove(xY)
      }
      _callFlagsEndpoint(YY) {
        var QY;
        this._clearDebouncer();
        const bY = this._client;
        if (!bY || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const lY = {
          token: bY.projectToken,
          distinct_id: bY.distinctId,
          groups: bY.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: eH(eH(eH({}, bY.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: bY.library.name,
            $lib_version: bY.library.version
          }),
          group_properties: this._prop(oY),
          timezone: gV()
        };
        mb(bY.deviceId) || (lY.$device_id = bY.deviceId), ((null == YY ? void 0 : YY.disableFlags) || this._config.featureFlagsDisabled) && (lY.disable_flags = !0);
        const HY = this._getValidEvaluationEnvironments();
        HY.length && (lY.evaluation_contexts = HY);
        const vY = this._getValidFlagKeys();
        mb(vY) || (lY.flag_keys = vY);
        const qY = this._config.onlyEvaluateSurveyFeatureFlags,
          BY = "/flags/?v=2" + (qY ? "&only_evaluate_survey_feature_flags=true" : ""),
          VY = this._requestGeneration,
          pY = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = pY, this._requestInFlight = !0;
        const ZY = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          fY = YY => {
            var QY, bY;
            const HY = null !== (QY = YY.json) && void 0 !== QY ? QY : {},
              vY = 200 !== YY.statusCode;
            if (this._requestInFlight = !1, VY !== this._requestGeneration) return void ZY();
            if (this._trackStatusZeroReachability(YY.statusCode), vY || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), lY.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(pY, "skipped");
            this._flagsLoadedFromRemote = !vY;
            const BY = [];
            YY.error ? BY.push(YY.error instanceof Error && "AbortError" === YY.error.name ? "timeout" : YY.error instanceof Error ? Nf : "unknown_error") : 200 !== YY.statusCode && BY.push(`api_error_${YY.statusCode}`), HY.errorsWhileComputingFlags && BY.push("errors_while_computing_flags");
            const fY = !!(null === (bY = HY.quotaLimited) || void 0 === bY ? void 0 : bY.includes("feature_flags"));
            fY && BY.push("quota_limited"), this._set({
              [yY]: BY
            }), fY ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : lY.disable_flags || this._receivedFeatureFlags(HY, vY, {
              partialResponse: qY
            }), this._settleReloads(pY, lY.disable_flags ? "skipped" : BY.length || !HY.flags && !HY.featureFlags ? "error" : "loaded"), ZY()
          },
          CY = YY => {
            this._requestInFlight = !1, VY === this._requestGeneration ? (this._set({
              [yY]: [Nf]
            }), this._logger.error("Feature flag request failed", YY), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(pY, "error"), ZY()) : ZY()
          };
        let FY = null !== (QY = this._config.requestMaxRetries) && void 0 !== QY ? QY : 1;
        const xY = () => FY > 0 && VY === this._requestGeneration,
          KY = () => {
            if (VY !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(pY, "skipped"), void ZY();
            try {
              bY.sendRequest(BY, {
                target: "flags",
                method: "POST",
                body: lY,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((YY => {
                if ((YY => Ef.includes(YY.statusCode) || (YY => 0 === YY.statusCode && YY.error instanceof Error && "AbortError" === YY.error.name)(YY))(YY) && xY()) return FY--, void setTimeout(KY, 500);
                fY(YY)
              })).catch(CY)
            } catch (YY) {
              CY(YY)
            }
          };
        KY()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return iV(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(YY) {
        this._consecutiveStatusZeroFailures = uV(YY, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var bY;
        if (QY.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + YY + tf);
        if (this._checkAndTriggerStaleRefresh()) return;
        const lY = this.getFeatureFlagResult(YY, QY);
        return null !== (bY = null == lY ? void 0 : lY.variant) && void 0 !== bY ? bY : null == lY ? void 0 : lY.enabled
      }
      getFeatureFlagDetails(YY) {
        return this.getFlagsWithDetails()[YY]
      }
      getFeatureFlagPayload(YY) {
        const QY = this.getFeatureFlagResult(YY, {
          send_event: !1
        });
        return null == QY ? void 0 : QY.payload
      }
      getFeatureFlagResult(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (QY.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + YY + tf);
        if (this._checkAndTriggerStaleRefresh()) return;
        const bY = this.getFlagVariants(),
          lY = YY in bY,
          HY = bY[YY],
          vY = this.getFlagPayloads()[YY],
          qY = String(HY),
          BY = this._prop("$feature_flag_request_id") || void 0,
          VY = this._prop("$feature_flag_evaluated_at") || void 0;
        let yY, pY = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var ZY;
          const YY = null === (ZY = this._client) || void 0 === ZY || null === (ZY = ZY.session) || void 0 === ZY ? void 0 : ZY.sessionId,
            QY = this._prop(KY);
          YY && YY !== QY && (pY = {}, yY = YY)
        }
        if (!QY.send_event && "send_event" in QY) yY && this._set({
          [xY]: pY,
          [KY]: yY
        });
        else if (YY in pY && pY[YY].includes(qY)) yY && this._set({
          [xY]: pY,
          [KY]: yY
        });
        else {
          var fY, CY, oY, FY, eY, DY, GY, AY, LY, mY, PY, rY, jY;
          Db(pY[YY]) ? pY[YY].push(qY) : pY[YY] = [qY], this._set(eH({
            [xY]: pY
          }, yY ? {
            [KY]: yY
          } : {}));
          const QY = this.getFeatureFlagDetails(YY),
            bY = [...null !== (fY = this._prop("$feature_flag_errors")) && void 0 !== fY ? fY : []];
          mb(HY) && bY.push("flag_missing");
          const lY = {
            $feature_flag: YY,
            $feature_flag_response: HY,
            $feature_flag_payload: null != vY ? vY : null,
            $feature_flag_request_id: BY,
            $feature_flag_evaluated_at: VY,
            $feature_flag_bootstrapped_response: null !== (CY = null === (oY = this._config.bootstrap) || void 0 === oY || null === (oY = oY.featureFlags) || void 0 === oY ? void 0 : oY[YY]) && void 0 !== CY ? CY : null,
            $feature_flag_bootstrapped_payload: null !== (FY = null === (eY = this._config.bootstrap) || void 0 === eY || null === (eY = eY.featureFlagPayloads) || void 0 === eY ? void 0 : eY[YY]) && void 0 !== FY ? FY : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          mb(null == QY || null === (DY = QY.metadata) || void 0 === DY ? void 0 : DY.has_experiment) || (lY.$feature_flag_has_experiment = QY.metadata.has_experiment), mb(null == QY || null === (GY = QY.metadata) || void 0 === GY ? void 0 : GY.version) || (lY.$feature_flag_version = QY.metadata.version);
          const ZY = null !== (AY = null == QY || null === (LY = QY.reason) || void 0 === LY ? void 0 : LY.description) && void 0 !== AY ? AY : null == QY || null === (mY = QY.reason) || void 0 === mY ? void 0 : mY.code;
          ZY && (lY.$feature_flag_reason = ZY), (null == QY || null === (PY = QY.metadata) || void 0 === PY ? void 0 : PY.id) && (lY.$feature_flag_id = QY.metadata.id), mb(null == QY ? void 0 : QY.original_variant) && mb(null == QY ? void 0 : QY.original_enabled) || (lY.$feature_flag_original_response = mb(QY.original_variant) ? QY.original_enabled : QY.original_variant), (null == QY || null === (rY = QY.metadata) || void 0 === rY ? void 0 : rY.original_payload) && (lY.$feature_flag_original_payload = null == QY || null === (jY = QY.metadata) || void 0 === jY ? void 0 : jY.original_payload), bY.length && (lY.$feature_flag_error = bY.join(",")), this._captureFeatureFlagCalled(lY)
        }
        return lY ? {
          key: YY,
          enabled: !!HY,
          variant: "string" == typeof HY ? HY : void 0,
          payload: fv(vY)
        } : void 0
      }
      _captureFeatureFlagCalled(YY) {
        try {
          var QY;
          null === (QY = this._client) || void 0 === QY || QY.capture("$feature_flag_called", YY)
        } catch (YY) {
          this._logger.error("Failed to capture feature flag call", YY)
        }
      }
      getRemoteConfigPayload(YY, QY) {
        this._getRemoteConfigPayload(YY, QY)
      }
      _getRemoteConfigPayload(YY, QY) {
        var bY = this;
        return sb((function*() {
          const lY = bY._client;
          if (!lY) return;
          const HY = {
              distinct_id: lY.distinctId,
              token: lY.projectToken,
              person_properties: {
                $lib: lY.library.name,
                $lib_version: lY.library.version
              }
            },
            vY = bY._getValidEvaluationEnvironments();
          vY.length && (HY.evaluation_contexts = vY);
          const qY = bY._getValidFlagKeys();
          let BY;
          mb(qY) || (HY.flag_keys = qY);
          try {
            var VY;
            const QY = null === (VY = (yield lY.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: HY,
              compression: bY._config.compression,
              sentAt: "body",
              timeoutMs: bY._config.requestTimeoutMs
            })).json) || void 0 === VY ? void 0 : VY.featureFlagPayloads;
            BY = (null == QY ? void 0 : QY[YY]) || void 0
          } catch (YY) {
            return void bY._logger.error("Remote config feature flag request failed", YY)
          }
          try {
            QY(BY)
          } catch (YY) {
            bY._logger.error("Remote config feature flag callback failed", YY)
          }
        }))()
      }
      isFeatureEnabled(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (QY.fresh && !this._flagsLoadedFromRemote) return QY.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + YY + tf), QY.defaultValue;
        const bY = this.getFeatureFlag(YY, QY);
        return mb(bY) ? QY.defaultValue : !!bY
      }
      addFeatureFlagsHandler(YY) {
        this.featureFlagEventHandlers.push(YY)
      }
      removeFeatureFlagsHandler(YY) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((QY => QY !== YY))
      }
      receivedFeatureFlags(YY, QY, bY) {
        this._receivedFeatureFlags(YY, QY, bY)
      }
      _receivedFeatureFlags(YY, QY, bY) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const lY = function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            HY = arguments.length > 4 ? arguments[4] : void 0,
            vY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Of;
          const qY = ((YY, QY) => {
              const bY = YY.flags;
              if (bY) {
                const QY = Object.fromEntries(Object.keys(bY).map((YY => {
                    var QY;
                    return [YY, null !== (QY = bY[YY].variant) && void 0 !== QY ? QY : bY[YY].enabled]
                  }))),
                  lY = Object.fromEntries(Object.keys(bY).filter((YY => bY[YY].enabled)).filter((YY => {
                    var QY;
                    return !mb(null === (QY = bY[YY].metadata) || void 0 === QY ? void 0 : QY.payload)
                  })).map((YY => {
                    var QY;
                    return [YY, null === (QY = bY[YY].metadata) || void 0 === QY ? void 0 : QY.payload]
                  })));
                return eH(eH({}, YY), {}, {
                  featureFlags: QY,
                  featureFlagPayloads: lY
                })
              }
              return YY.featureFlags && QY.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), YY
            })(YY, vY),
            yY = qY.flags,
            oY = qY.featureFlags,
            FY = qY.featureFlagPayloads;
          if (!oY) return;
          const xY = YY.requestId,
            KY = YY.evaluatedAt;
          if (Db(oY)) {
            vY.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const YY = {};
            if (oY)
              for (let QY = 0; oY.length > QY; QY++) YY[oY[QY]] = !0;
            return {
              [BY]: oY,
              [CY]: YY,
              [fY]: !1
            }
          }
          let DY = oY,
            GY = FY,
            AY = yY;
          if (null == HY ? void 0 : HY.partialResponse) {
            const YY = Object.keys(DY),
              HY = GY || {};
            DY = eH(eH({}, QY), DY), GY = eH(eH({}, bY), HY), YY.forEach((YY => {
              YY in HY || null == GY || delete GY[YY]
            })), AY = eH(eH({}, lY), AY)
          } else if (YY.errorsWhileComputingFlags)
            if (yY) {
              const YY = new Set(Object.keys(yY).filter((YY => {
                var QY;
                return !(null === (QY = yY[YY]) || void 0 === QY ? void 0 : QY.failed)
              })));
              DY = eH(eH({}, QY), Object.fromEntries(Object.entries(DY).filter((QY => {
                let [bY] = QY;
                return YY.has(bY)
              }))));
              const HY = Object.fromEntries(Object.entries(GY || {}).filter((QY => {
                let [bY] = QY;
                return YY.has(bY)
              })));
              GY = eH(eH({}, bY), HY), YY.forEach((YY => {
                YY in HY || null == GY || delete GY[YY]
              })), AY = eH(eH({}, lY), Object.fromEntries(Object.entries(AY || {}).filter((QY => {
                let [bY] = QY;
                return YY.has(bY)
              }))))
            } else DY = eH(eH({}, QY), DY), GY = eH(eH({}, bY), GY), AY = eH(eH({}, lY), AY);
          return eH(eH({
            [BY]: Object.keys(sf(DY)),
            [CY]: DY || {},
            [eY]: GY || {},
            [VY]: AY || {},
            [fY]: !0 === YY.minimalFlagCalledEvents
          }, xY ? {
            [ZY]: xY
          } : {}), KY ? {
            [pY]: KY
          } : {})
        }(YY, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), bY, this._logger);
        if (lY)
          if (!1 === (null == bY ? void 0 : bY.persist)) {
            const YY = !mb(this._client.kv.get(CY));
            this._bootstrapState = lY, YY || this._set(lY)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(lY, YY, !!(null == bY ? void 0 : bY.partialResponse)), this._set(lY);
        else QY && this._fallBackToPersistedFlags();
        QY || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(QY)
      }
      override(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: YY,
          suppressWarning: QY
        })
      }
      overrideFeatureFlags(YY) {
        this._overrideFeatureFlags(YY)
      }
      _overrideFeatureFlags(YY) {
        if (this._client) {
          if (!1 === YY) return this._remove([DY, GY]), this._fireFeatureFlagsCallbacks(), void Wf.info("All overrides cleared");
          if (Db(YY)) return this._set({
            [DY]: If(YY)
          }), this._fireFeatureFlagsCallbacks(), void Wf.info("Flag overrides set", {
            flags: YY
          });
          if (YY && "object" == typeof YY && ("flags" in YY || "payloads" in YY)) {
            var QY;
            const bY = YY;
            this._override_warning = Boolean(null !== (QY = bY.suppressWarning) && void 0 !== QY && QY);
            const lY = {},
              HY = bY.flags,
              vY = bY.payloads;
            return HY && (lY[DY] = Db(HY) ? If(HY) : HY), vY && (lY[GY] = vY), Object.keys(lY).length && this._set(lY), !1 === HY && !1 === vY ? this._remove([DY, GY]) : !1 === HY ? this._remove(DY) : !1 === vY && this._remove(GY), this._fireFeatureFlagsCallbacks(), !1 === HY ? Wf.info("Flag overrides cleared") : HY && Wf.info("Flag overrides set", {
              flags: HY
            }), void(!1 === vY ? Wf.info("Payload overrides cleared") : vY && Wf.info("Payload overrides set", {
              payloads: vY
            }))
          }
          if (YY && "object" == typeof YY) return this._set({
            [DY]: YY
          }), this._fireFeatureFlagsCallbacks(), void Wf.info("Flag overrides set", {
            flags: YY
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: YY
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(YY) {
        if (this.addFeatureFlagsHandler(YY), this._hasLoadedFlags) {
          const {
            flags: QY,
            flagVariants: bY
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            YY(QY, bY)
          } catch (YY) {
            this._logger.error("Error while running feature flags callback", YY)
          }
        }
        return () => this.removeFeatureFlagsHandler(YY)
      }
      updateEarlyAccessFeatureEnrollment(YY, QY, bY) {
        var lY;
        const HY = (this._prop("$early_access_features") || []).find((QY => QY.flagKey === YY)),
          vY = {
            [`$feature_enrollment/${YY}`]: QY
          },
          qY = {
            $feature_flag: YY,
            $feature_enrollment: QY,
            $set: vY
          };
        HY && (qY.$early_access_feature_name = HY.name), bY && (qY.$feature_enrollment_stage = bY);
        const VY = eH(eH({}, this.getFlagVariants()), {}, {
          [YY]: QY
        });
        null === (lY = this._crossTabPersistence) || void 0 === lY || lY.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [YY],
          $enabled_feature_flags: [YY],
          $stored_person_properties: Object.keys(vY)
        }), this._set({
          [BY]: Object.keys(sf(VY)),
          [CY]: VY,
          [FY]: eH(eH({}, this._prop("$stored_person_properties") || {}), vY)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var yY;
          null === (yY = this._client) || void 0 === yY || yY.capture("$feature_enrollment_update", qY)
        } catch (YY) {
          this._logger.error("Failed to capture early access feature enrollment", YY)
        }
      }
      getEarlyAccessFeatures(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bY = arguments.length > 2 ? arguments[2] : void 0;
        const lY = this._prop(qY);
        !lY || QY ? this._getEarlyAccessFeatures(YY, bY) : YY(lY)
      }
      _getEarlyAccessFeatures(YY, QY) {
        var bY = this;
        return sb((function*() {
          const lY = bY._client;
          if (!lY) return;
          const HY = QY ? `&${QY.map((YY=>`stage=${YY}`)).join("&")}` : "";
          let vY;
          try {
            const YY = yield lY.sendRequest(`/api/early_access_features/?token=${lY.projectToken}${HY}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!YY.json) return;
            vY = YY.json.earlyAccessFeatures, bY._set({
              [qY]: vY
            })
          } catch (YY) {
            return void bY._logger.error("Early access feature request failed", YY)
          }
          try {
            YY(vY)
          } catch (YY) {
            bY._logger.error("Early access feature callback failed", YY)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const YY = this.getFlags(),
          QY = this.getFlagVariants();
        return {
          flags: YY.filter((YY => QY[YY])),
          flagVariants: Object.keys(QY).filter((YY => QY[YY])).reduce(((YY, bY) => (YY[bY] = QY[bY], YY)), {})
        }
      }
      _fireFeatureFlagsCallbacks(YY) {
        this._rebuildEventProperties();
        const {
          flags: QY,
          flagVariants: bY
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((lY => {
          try {
            lY(QY, bY, {
              errorsLoading: YY
            })
          } catch (YY) {
            this._logger.error("Error while running feature flags callback", YY)
          }
        }))
      }
      setPersonPropertiesForFlags(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(YY, QY)
      }
      _setPersonPropertiesForFlags(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bY = this._prop("$stored_person_properties") || {},
          lY = (null == YY ? void 0 : YY.$set) || ((null == YY ? void 0 : YY.$set_once) ? {} : YY),
          HY = null == YY ? void 0 : YY.$set_once,
          vY = {};
        if (HY)
          for (const qY in HY)({}).hasOwnProperty.call(HY, qY) && (qY in bY || (vY[qY] = HY[qY]));
        this._set({
          [FY]: eH(eH(eH({}, bY), vY), lY)
        }), QY && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bY = eH({}, this._prop("$stored_person_properties") || {});
        YY.forEach((YY => {
          delete bY[YY]
        })), this._set({
          [FY]: bY
        }), QY && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let YY = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(FY), YY && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(YY) {
        let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const bY = this._prop("$stored_group_properties") || {},
          lY = eH({}, bY);
        for (const HY of Object.keys(YY)) lY[HY] = eH(eH({}, bY[HY]), YY[HY]);
        this._set({
          [oY]: lY
        }), QY && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(YY) {
        if (YY) {
          const QY = this._prop("$stored_group_properties") || {};
          this._set({
            [oY]: eH(eH({}, QY), {}, {
              [YY]: {}
            })
          })
        } else this._remove(oY)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "iQ"), this._settleReloads(this._activeReloads, "iQ"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Mf = Wq("[FeatureFlags]");
    var af = class {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(YY, QY)
      }
      update(YY, QY) {
        this._snapshot = ((YY, QY) => {
          var bY, lY, HY, vY, qY, BY, VY, yY;
          return {
            bootstrap: {
              featureFlags: null !== (bY = null === (lY = YY.bootstrap) || void 0 === lY ? void 0 : lY.featureFlags) && void 0 !== bY ? bY : void 0,
              featureFlagPayloads: null !== (HY = null === (vY = YY.bootstrap) || void 0 === vY ? void 0 : vY.featureFlagPayloads) && void 0 !== HY ? HY : void 0
            },
            remoteRequestsDisabled: QY,
            featureFlagsDisabled: !!YY.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!YY.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!YY.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: YY.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (qY = YY.remote_config_refresh_interval_ms) && void 0 !== qY ? qY : 3e5,
            idleRefreshBackoff: mb(YY.remote_config_refresh_interval_ms),
            requestTimeoutMs: YY.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (BY = YY.feature_flag_request_max_retries) && void 0 !== BY ? BY : 1),
            compression: YY.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (VY = null !== (yY = YY.evaluation_contexts) && void 0 !== yY ? yY : YY.evaluation_environments) && void 0 !== VY ? VY : [],
            flagKeys: Db(YY.flag_keys) ? YY.flag_keys : void 0
          }
        })(YY, QY), !YY.evaluation_environments || YY.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Mf.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), mb(YY.flag_keys) || Db(YY.flag_keys) || Mf.error("Invalid flag_keys found:", YY.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Xf = YY => Ob(YY) && ("RangeError" === YY.name && 0 === YY.message.indexOf("Maximum call stack size exceeded") || "InternalError" === YY.name && "too much recursion" === YY.message),
      Tf = Wq("[Error tracking]"),
      Rf = "webkit-masked-url:",
      Sf = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Jf = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", Rf],
      kf = ["__firefox__", "__gCrWeb"],
      YC = "Refusing to render web experiment since the viewer is a likely bot",
      QC = {
        icontains: (YY, QY) => QY.toLowerCase().indexOf(YY.toLowerCase()) > -1,
        not_icontains: (YY, QY) => -1 === QY.toLowerCase().indexOf(YY.toLowerCase()),
        regex: (YY, QY) => YZ(QY, YY),
        not_regex: (YY, QY) => !YZ(QY, YY),
        exact: (YY, QY) => QY === YY,
        is_not: (YY, QY) => QY !== YY
      },
      bC = Wq("[Conversations]"),
      lC = "Conversations not available yet.";

    function HC(YY, QY) {
      var bY, lY, HY, vY, qY, BY, VY;
      const yY = null !== (bY = null == YY ? void 0 : YY.flushIntervalMs) && void 0 !== bY ? bY : 3e3,
        pY = null !== (lY = null == YY ? void 0 : YY.maxBufferSize) && void 0 !== lY ? lY : 100,
        ZY = (null == QY ? void 0 : QY.consoleCapture) ? void 0 : null !== (HY = null == YY ? void 0 : YY.maxLogsPerInterval) && void 0 !== HY ? HY : 1e3,
        fY = mb(ZY) ? Math.max(pY, 2048) : Math.max(pY, ZY),
        CY = eH(eH({}, function() {
          let YY = "",
            QY = "";
          try {
            var bY;
            const lY = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              HY = null == lY || null === (bY = lY.navigator) || void 0 === bY ? void 0 : bY.userAgent;
            HY && ([YY, QY] = Rl(HY))
          } catch (YY) {}
          return function(YY, QY) {
            const bY = function(YY) {
              if (YY) return {}.hasOwnProperty.call(Dq, YY) ? Dq[YY] : YY
            }(YY);
            return eH(eH({}, bY ? {
              "os.name": bY
            } : {}), QY ? {
              "os.version": QY
            } : {})
          }(YY, QY)
        }()), null == YY ? void 0 : YY.resourceAttributes);
      return {
        serviceName: null !== (vY = null !== (qY = null == CY ? void 0 : CY["service.name"]) && void 0 !== qY ? qY : null == YY ? void 0 : YY.serviceName) && void 0 !== vY ? vY : null == QY ? void 0 : QY.serviceNameDefault,
        serviceVersion: null !== (BY = null == CY ? void 0 : CY["service.version"]) && void 0 !== BY ? BY : null == YY ? void 0 : YY.serviceVersion,
        environment: null !== (VY = null == CY ? void 0 : CY["deployment.environment"]) && void 0 !== VY ? VY : null == YY ? void 0 : YY.environment,
        resourceAttributes: CY,
        beforeSend: null == YY ? void 0 : YY.beforeSend,
        flushIntervalMs: yY,
        maxBufferSize: pY,
        maxQueueSize: fY,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: yY,
        maxLogsPerInterval: ZY,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const vC = ["debug", "log", "warn", "error", "info"],
      qC = YY => {
        for (; null == YY ? void 0 : YY.__rrweb_original__;) YY = YY.__rrweb_original__;
        return YY
      },
      BC = "console",
      VC = "__posthogHandledLogsRequestError",
      yC = (YY, QY) => {
        const bY = YY instanceof Error ? YY : new Error(QY);
        return bY[VC] = !0, bY
      },
      pC = YY => !!YY && "object" == typeof YY && !0 === YY[VC];
    var ZC = class {
      get _coreLogger() {
        var YY = this;
        return eH(eH({}, this._logger), {}, {
          error: function() {
            for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
            bY.some(pC) || YY._logger.error(...bY)
          }
        })
      }
      constructor(YY, QY) {
        var bY;
        this._configSource = YY, this._getSdkContext = QY, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = Wq("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var YY, QY;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (YY = this._core) || void 0 === YY || YY.onReconnect(), null === (QY = this._consoleCore) || void 0 === QY || QY.onReconnect())
        }, this._isLogsEnabled = !!(null === (bY = YY.get()) || void 0 === bY ? void 0 : bY.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (lY) {
            this._window = void 0
          }
          this._window && (Xq(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(YY, QY, bY, lY) {
        this._listenForReconnect();
        const HY = HC(this._configSource.get(), bY);
        return [new wq(this._createHost(YY, QY), HY, this._coreLogger, (() => this._getSdkContext()), (YY => YY()), void 0, lY), HY]
      }
      _getCore() {
        const YY = this._configSource.get();
        var QY;
        return this._core && this._resolvedFrom === YY || (null === (QY = this._core) || void 0 === QY || QY.reset(), this._resolvedFrom = YY, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (YY => {
          this._queue = YY
        }))), this._core
      }
      _getConsoleCore() {
        const YY = this._configSource.get();
        var QY;
        return this._consoleCore && this._consoleResolvedFrom === YY || (null === (QY = this._consoleCore) || void 0 === QY || QY.reset(), this._consoleResolvedFrom = YY, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (YY => {
          this._consoleQueue = YY
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, BC)), this._consoleCore
      }
      setup(YY) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = YY, this._logger = YY.logger.createLogger("[logs]"), Gf(YY.kv.initialize(), (() => {
          this._disposed || this._finishSetup(YY)
        }))
      }
      _finishSetup(YY) {
        var QY;
        this._listenForReconnect(), (null === (QY = this._configSource.get()) || void 0 === QY ? void 0 : QY.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && YY.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let bY = !1;
        const lY = YY.onRemoteConfig((YY => {
          var QY;
          bY = YY.ok && !0 === (null === (QY = YY.config.logs) || void 0 === QY ? void 0 : QY.captureConsoleLogs), this.onRemoteConfig(YY)
        }));
        this._disposed ? lY.dispose() : (this._remoteConfigSubscription = lY, bY || this.loadIfEnabled())
      }
      dispose() {
        var YY, QY, bY, lY, HY, vY, qY;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (YY = this._remoteConfigSubscription) || void 0 === YY || YY.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (QY = this._window) || void 0 === QY || QY.removeEventListener("online", this._onReconnect), null === (bY = this._consoleLogsDispose) || void 0 === bY || bY.call(this), this._consoleLogsDispose = void 0, null === (lY = this._core) || void 0 === lY || lY.clearQueue(), null === (HY = this._consoleCore) || void 0 === HY || HY.clearQueue(), null === (vY = this._core) || void 0 === vY || vY.reset(), null === (qY = this._consoleCore) || void 0 === qY || qY.reset())
      }
      onRemoteConfig(YY) {
        var QY, bY;
        if (this._disposed) return;
        const lY = YY.ok ? null === (QY = YY.config.logs) || void 0 === QY ? void 0 : QY.captureConsoleLogs : void 0;
        cb(lY) ? this._stopRecorderStartedByPersistedHint() : (null === (bY = this._client) || void 0 === bY || bY.kv.set(this._configSource.captureHintKey, !!lY), lY ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var YY, QY, bY, lY;
        this._stopConsoleRecorder(), null === (YY = this._core) || void 0 === YY || YY.clearQueue(), this._queue = [], null === (QY = this._core) || void 0 === QY || QY.reset(), null === (bY = this._consoleCore) || void 0 === bY || bY.clearQueue(), this._consoleQueue = [], null === (lY = this._consoleCore) || void 0 === lY || lY.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(YY) {
        !this._disposed && this._client && this._getCore().captureLog(YY)
      }
      captureConsoleLog(YY) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(YY)
      }
      captureBufferedConsoleLog(YY, QY, bY) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(YY, {
          context: QY,
          occurredAtMs: bY
        })
      }
      _onOptOut() {
        var YY;
        this._stopConsoleRecorder(), null === (YY = this._consoleCore) || void 0 === YY || YY.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var YY, QY = this;
        if (this._isRecordingConsole || !(null === (YY = this._window) || void 0 === YY ? void 0 : YY.console)) return;
        const bY = HC(this._configSource.get()).maxBufferSize;
        let lY = !0;
        this._consoleRecorderUnpatchers.push((() => {
          lY = !1
        }));
        for (const HY of vC) {
          let vY;
          try {
            vY = qC(this._window.console[HY])
          } catch (YY) {
            continue
          }
          vY && this._consoleRecorderUnpatchers.push(bf(this._window.console, HY, (YY => {
            const qY = function() {
              for (var vY = arguments.length, qY = new Array(vY), BY = 0; BY < vY; BY++) qY[BY] = arguments[BY];
              try {
                lY && QY._recordConsoleEntry(HY, qY, bY)
              } catch (HY) {}
              return YY.apply(QY._window.console, qY)
            };
            return qY.__rrweb_original__ = vY, qY
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(YY, QY, bY) {
        var lY;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== QY.length)
          if (null === (lY = this._client) || void 0 === lY ? void 0 : lY.canCapture) {
            if (bY > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: YY,
                  args: QY,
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
          for (const YY of this._consoleRecorderUnpatchers) YY();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const YY = this._consoleBuffer;
        return this._stopConsoleRecorder(), YY
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (YY, QY) => this.captureLog({
            body: YY,
            level: "trace",
            attributes: QY
          }),
          debug: (YY, QY) => this.captureLog({
            body: YY,
            level: "debug",
            attributes: QY
          }),
          info: (YY, QY) => this.captureLog({
            body: YY,
            level: "info",
            attributes: QY
          }),
          warn: (YY, QY) => this.captureLog({
            body: YY,
            level: "warn",
            attributes: QY
          }),
          error: (YY, QY) => this.captureLog({
            body: YY,
            level: "error",
            attributes: QY
          }),
          fatal: (YY, QY) => this.captureLog({
            body: YY,
            level: "fatal",
            attributes: QY
          })
        }), this._capture_logger
      }
      flushLogs(YY) {
        this._client && (YY ? this._flushViaTransport(YY) : (this._core && this._core.flush().catch((YY => this._logFlushError(YY))), this._consoleCore && this._consoleCore.flush().catch((YY => this._logFlushError(YY)))))
      }
      flush() {
        var YY = this;
        return sb((function*() {
          var QY, bY;
          const lY = null === (QY = YY._core) || void 0 === QY ? void 0 : QY.flush().catch((QY => YY._logFlushError(QY))),
            HY = null === (bY = YY._consoleCore) || void 0 === bY ? void 0 : bY.flush().catch((QY => YY._logFlushError(QY)));
          yield lY, yield HY
        }))()
      }
      _logFlushError(YY) {
        pC(YY) || this._logger.error("PostHog logs flush failed:", YY)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const YY = this._getConsoleLoader();
        if (YY) {
          this._isLoading = !0;
          try {
            YY(((YY, QY) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (YY || !QY) this._logger.error("Could not load logs script", YY), this._stopConsoleRecorder();
                else {
                  const YY = this._takeConsoleBuffer();
                  this._consoleLogsDispose = QY.initialize(this._client), this._isLoaded = !0, YY.length > 0 && QY.replay(this._client, YY)
                }
            }))
          } catch (YY) {
            throw this._isLoading = !1, YY
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(YY, QY) {
        const bY = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !bY.canCapture
          },
          getPersistedProperty: QY => QY === Vb.LogsQueue ? YY() : void 0,
          setPersistedProperty(YY, bY) {
            YY === Vb.LogsQueue && QY(null != bY ? bY : [])
          },
          _sendLogsBatch: YY => this._sendLogsBatch(YY),
          getLibraryId: () => bY.library.name,
          getLibraryVersion: () => bY.library.version
        }
      }
      _sendLogsBatch(YY) {
        return new Promise((QY => {
          if (iV(this._consecutiveStatusZeroFailures, 3)) return void QY({
            kind: "fatal",
            error: yC(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let bY = !1;
          const lY = YY => {
              bY || (bY = !0, clearTimeout(HY), QY(YY))
            },
            HY = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), lY({
                kind: "retry-later",
                error: yC(void 0, "logs request timed out")
              })
            }), 9e4),
            vY = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: YY,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((YY => {
            var QY;
            const bY = YY.statusCode;
            this._trackEndpointReachability(bY, vY), bY >= 200 && 300 > bY ? lY({
              kind: "ok"
            }) : 413 === bY ? lY({
              kind: "too-large"
            }) : 0 !== bY && 408 !== bY && 429 !== bY && 500 > bY ? lY({
              kind: "fatal",
              error: new Error(`logs request failed with status ${bY}`)
            }) : 0 === bY ? (YY.error || this._logger.warn("Logs request failed before receiving an HTTP response"), lY({
              kind: "retry-later",
              error: yC(YY.error, "logs request failed before receiving an HTTP response")
            })) : lY({
              kind: "retry-later",
              error: null !== (QY = YY.error) && void 0 !== QY ? QY : new Error(`logs request failed with status ${bY}`)
            })
          }), (YY => {
            lY({
              kind: "retry-later",
              error: YY
            })
          }))
        }))
      }
      _trackEndpointReachability(YY, QY) {
        (0 !== YY || QY) && (this._consecutiveStatusZeroFailures = uV(YY, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(YY) {
        this._queue.length > 0 && this._drainQueueViaTransport(YY, this._queue, this._resolvedConfig, this._client.library.name, (YY => {
          this._queue = YY
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(YY, this._consoleQueue, this._consoleResolvedConfig, BC, (YY => {
          this._consoleQueue = YY
        }))
      }
      _drainQueueViaTransport(YY, QY, bY, lY, HY) {
        if (0 === QY.length) return;
        const vY = QY.map((YY => YY.record));
        HY([]);
        const qY = rq(vY, Pq(bY, this._client.library.name, this._client.library.version), lY, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: qY,
          compression: "best-available",
          transport: YY,
          timeoutMs: 6e4
        }).catch((YY => this._logFlushError(YY)))
      }
    };
    const fC = Wq("[NetworkMetrics]"),
      CC = () => {
        var YY;
        return (null == RQ || null === (YY = RQ.performance) || void 0 === YY ? void 0 : YY.now) ? RQ.performance.now() : Date.now()
      },
      oC = {
        "http:": 80,
        "https:": 443
      },
      FC = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      xC = (YY, QY) => {
        var bY;
        const lY = String(QY);
        return {
          method: String(YY).toUpperCase(),
          url: (null === (bY = WV(lY)) || void 0 === bY ? void 0 : bY.href) || lY
        }
      },
      KC = function(YY, QY, bY, lY, HY, vY) {
        let qY = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var BY, VY;
          const yY = HY();
          if (!yY) return;
          const pY = bY || void 0,
            ZY = CC() - lY,
            fY = WV(QY.url);
          if (fY && "http:" !== fY.protocol && "https:" !== fY.protocol) return;
          const CY = {
              url: (null == fY ? void 0 : fY.href) || QY.url,
              method: QY.method
            },
            oY = Gb(yY.name) ? yY.name(CY) : Pb(yY.name) ? yY.name : "http.client.request.duration";
          if (!oY) return;
          const FY = qY && !pY ? void 0 : ((YY, QY) => YY ? 400 > YY ? void 0 : String(YY) : (null == QY ? void 0 : QY.name) || "_OTHER")(pY, vY),
            xY = eH(eH(eH(eH(eH({}, (YY => {
              const QY = FC.has(YY) ? YY : "_OTHER";
              return eH({
                "http.request.method": QY
              }, "_OTHER" === QY && YY !== QY ? {
                "http.request.method_original": YY
              } : {})
            })(CY.method)), fY ? (YY => {
              return {
                "server.address": YY.hostname.startsWith("[") && YY.hostname.endsWith("]") ? YY.hostname.slice(1, -1) : YY.hostname,
                "server.port": Number(YY.port) || oC[YY.protocol],
                "url.scheme": YY.protocol.slice(0, -1),
                "url.template": (QY = YY.pathname, QY.split("/").map((YY => (YY => /^\d+$/.test(YY) || YY.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(YY))(YY) ? ":id" : YY)).join("/"))
              };
              var QY
            })(fY) : {}), pY ? {
              "http.response.status_code": pY
            } : {}), FY ? {
              "error.type": FY
            } : {}), null === (BY = yY.attributes) || void 0 === BY ? void 0 : BY.call(yY, CY, {
              status: pY,
              durationMs: ZY
            }));
          null === (VY = YY.metrics) || void 0 === VY || VY.histogram(oY, ZY, {
            unit: "ms",
            attributes: xY
          })
        } catch (YY) {
          fC.error("Failed to record network metric", YY)
        }
      },
      eC = () => {},
      DC = (YY, QY) => Gb(null == RQ ? void 0 : RQ.fetch) ? bf(RQ, "fetch", (bY => function() {
        for (var lY = arguments.length, HY = new Array(lY), vY = 0; vY < lY; vY++) HY[vY] = arguments[vY];
        const qY = CC(),
          BY = bY.apply(this, HY);
        if (!QY()) return BY;
        try {
          var VY, yY, pY;
          const [bY, lY] = HY, vY = xC(null !== (VY = null !== (yY = null == lY ? void 0 : lY.method) && void 0 !== yY ? yY : null == bY ? void 0 : bY.method) && void 0 !== VY ? VY : "GET", null !== (pY = null == bY ? void 0 : bY.url) && void 0 !== pY ? pY : bY);
          return BY.then((bY => (KC(YY, vY, null == bY ? void 0 : bY.status, qY, QY, void 0, !0), bY)), (bY => {
            throw KC(YY, vY, void 0, qY, QY, bY), bY
          }))
        } catch (YY) {
          return fC.error("Failed to observe fetch", YY), BY
        }
      })) : eC,
      GC = (YY, QY) => {
        var bY;
        const lY = null == RQ || null === (bY = RQ.XMLHttpRequest) || void 0 === bY ? void 0 : bY.prototype;
        if (!lY) return eC;
        const HY = new WeakMap,
          vY = bf(lY, "open", (YY => function() {
            for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
            try {
              (() => Kp.has(this))() || HY.set(this, xC(bY[0], bY[1]))
            } catch (YY) {
              fC.error("Failed to observe XHR open", YY)
            }
            return YY.apply(this, bY)
          })),
          qY = bf(lY, "send", (bY => function() {
            let lY;
            try {
              const bY = HY.get(this);
              if (bY && QY()) {
                const HY = CC();
                lY = () => {
                  this.removeEventListener("loadend", lY), KC(YY, bY, this.status, HY, QY)
                }, Xq(this, "loadend", lY)
              }
            } catch (YY) {
              fC.error("Failed to observe XHR send", YY)
            }
            try {
              for (var vY = arguments.length, qY = new Array(vY), BY = 0; BY < vY; BY++) qY[BY] = arguments[BY];
              return bY.apply(this, qY)
            } catch (YY) {
              throw lY && this.removeEventListener("loadend", lY), YY
            }
          }));
        return () => {
          vY(), qY()
        }
      },
      AC = new WeakMap,
      LC = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      mC = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function PC(YY) {
      if (YY) return !0 === YY ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== YY.intent,
        model: !1 !== YY.model
      }
    }

    function rC(YY, QY) {
      return {}.hasOwnProperty.call(YY, QY)
    }

    function jC(YY, QY) {
      const bY = Object.create(YY);
      return QY && Object.defineProperty(bY, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: QY
      }), bY
    }

    function cC(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Pb(YY)) return;
      const lY = YY.trim();
      return lY ? (bY ? function(YY, QY) {
        return function(YY) {
          return YY.length >= 10240 && (cv.test(YY) || function(YY) {
            const QY = dv.exec(YY);
            if (!QY) return !1;
            let bY;
            try {
              bY = decodeURIComponent(YY.slice(QY[0].length))
            } catch (YY) {
              return !1
            }
            return gv.test(bY.replace(/[\r\n]/g, ""))
          }(YY) || wv.test(YY) && hv.test(YY))
        }(YY) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(YY, QY, bY) {
          const lY = 4 * bY.maxStringLength;
          if (YY.length > lY) {
            const HY = QY(YY.slice(0, function(YY, QY) {
              let bY = QY;
              for (; bY > 0 && !Ov.test(YY[bY - 1]);) bY--;
              return bY
            }(YY, lY)));
            if (HY.length >= 2 * bY.maxStringLength) return HY + bY.truncationSuffix
          }
          return QY(YY)
        }(YY, (YY => function(YY) {
          return Bq(YY, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(YY) {
          let QY = YY.replace(sv, " ");
          return QY = QY.replace(nv, jv), QY = QY.replace(Mv, jv), QY = QY.replace(av, `$1${jv}`), QY = QY.replace(Tv, pq), QY = QY.replace(Xv, jv), QY = QY.replace(Sv, `$1${jv}`), QY = QY.replace(Jv, `$1${jv}`), QY
        }(Vq(YY)))), QY)
      }(lY, mC) : lY).slice(0, QY) : void 0
    }

    function hC(YY) {
      try {
        return Ab(YY) && !0 === YY.isError
      } catch (YY) {
        return !1
      }
    }
    const wC = {
        featureFlags: class extends nf {
          constructor(YY) {
            const QY = new af(YY.config, YY._shouldDisableFlags());
            super(QY), this.name = eZ, this._instance = YY, this._mutableConfigSource = QY
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(YY, QY) {
            this._mutableConfigSource.update(YY, QY), this._onConfigUpdated()
          }
        }
      },
      dC = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var YY;
            return !!(null === (YY = this._lazyLoadedSessionRecording) || void 0 === YY ? void 0 : YY.isStarted)
          }
          get status() {
            var YY, QY;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (YY = null === (QY = this._lazyLoadedSessionRecording) || void 0 === QY ? void 0 : QY.status) && void 0 !== YY ? YY : this._recordingStatus
          }
          constructor(YY) {
            if (this._instance = YY, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = yf, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var YY, QY;
                if (!(null == kQ ? void 0 : kQ.visibilityState) || "visible" === kQ.visibilityState) return !0;
                const bY = null == RQ || null === (YY = RQ.performance) || void 0 === YY || null === (QY = YY.getEntriesByType) || void 0 === QY ? void 0 : QY.call(YY, "visibility-state");
                return !(null == bY ? void 0 : bY.length) || bY.some((YY => "visible" === YY.name))
              })(), this._onVisibilityChange = () => {
                var YY, QY;
                "visible" === (null == kQ ? void 0 : kQ.visibilityState) && (this._documentWasEverVisible = !0, null === (YY = this._lazyLoadedSessionRecording) || void 0 === YY || null === (QY = YY.setDocumentWasEverVisible) || void 0 === QY || QY.call(YY, !0))
              }, !this._instance.sessionManager) throw Zf.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == kQ ? void 0 : kQ.addEventListener) && Xq(kQ, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: YY = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var QY;
            this._sessionRecordingDisposed = !0, null == kQ || null === (QY = kQ.removeEventListener) || void 0 === QY || QY.call(kQ, "visibilitychange", this._onVisibilityChange), YY ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var YY;
            const QY = !!(null === (YY = this._instance.get_property("$session_recording_remote_config")) || void 0 === YY ? void 0 : YY.enabled),
              bY = !this._config.disable_session_recording,
              lY = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return RQ && QY && bY && !lY
          }
          startIfEnabledOrStop(YY) {
            var QY;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (QY = this._lazyLoadedSessionRecording) || void 0 === QY ? void 0 : QY.isStarted)) return;
            const bY = !mb(Object.assign) && !mb(Array.from);
            this._isRecordingEnabled && bY ? (this._lazyLoadAndStart(YY), Zf.info("starting")) : (this._recordingStatus = yf, this.stopRecording())
          }
          _lazyLoadAndStart(YY) {
            var QY, bY;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = pf), (null == Bb || null === (QY = Bb.__PosthogExtensions__) || void 0 === QY || null === (QY = QY.rrweb) || void 0 === QY ? void 0 : QY.record) && (null === (bY = Bb.__PosthogExtensions__) || void 0 === bY ? void 0 : bY.initSessionRecording)) this._onScriptLoaded(YY);
              else {
                var lY, HY;
                const QY = this._instance.sessionManager;
                null === (lY = Bb.__PosthogExtensions__) || void 0 === lY || null === (HY = lY.loadExternalDependency) || void 0 === HY || HY.call(lY, this._instance, this._scriptName, (bY => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === QY) return bY ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Zf.error("could not load recorder", bY)) : void this._onScriptLoaded(YY);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var YY, QY;
            null === (YY = this._persistFlagsOnSessionListener) || void 0 === YY || YY.call(this), this._persistFlagsOnSessionListener = void 0, null === (QY = this._lazyLoadedSessionRecording) || void 0 === QY || QY.stop()
          }
          _discardRecording() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var QY, bY;
            null === (QY = this._persistFlagsOnSessionListener) || void 0 === QY || QY.call(this), this._persistFlagsOnSessionListener = void 0, null === (bY = this._lazyLoadedSessionRecording) || void 0 === bY || bY.discard({
              discardProducerEvents: YY
            })
          }
          _resetSampling() {
            var YY, QY;
            null === (YY = this._persistence) || void 0 === YY || YY.unregister("$session_is_sampled"), null === (QY = this._persistence) || void 0 === QY || QY.unregister("$replay_sample_rate")
          }
          _validateSampleRate(YY, QY) {
            if (cb(YY)) return null;
            const bY = hb(YY) ? YY : parseFloat(YY);
            return "number" != typeof(lY = bY) || !Number.isFinite(lY) || 0 > lY || lY > 1 ? (Zf.warn(`${QY} must be between 0 and 1. Ignoring invalid value:`, YY), null) : bY;
            var lY
          }
          _persistRemoteConfig(YY) {
            if (this._persistence) {
              var QY, bY;
              const lY = this._persistence,
                HY = () => {
                  var QY;
                  const bY = !1 === YY.sessionRecording ? void 0 : YY.sessionRecording,
                    HY = this._validateSampleRate(null === (QY = this._config.session_recording) || void 0 === QY ? void 0 : QY.sampleRate, "session_recording.sampleRate"),
                    vY = this._validateSampleRate(null == bY ? void 0 : bY.sampleRate, "remote config sampleRate"),
                    qY = null != HY ? HY : vY;
                  cb(qY) && this._resetSampling();
                  const BY = null == bY ? void 0 : bY.minimumDurationMilliseconds;
                  lY.register({
                    [nY]: eH(eH({
                      cache_timestamp: Date.now(),
                      enabled: !!bY
                    }, bY), {}, {
                      networkPayloadCapture: eH({
                        capturePerformance: YY.capturePerformance
                      }, null == bY ? void 0 : bY.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == bY ? void 0 : bY.recordCanvas,
                        fps: null == bY ? void 0 : bY.canvasFps,
                        quality: null == bY ? void 0 : bY.canvasQuality
                      },
                      sampleRate: qY,
                      minimumDurationMilliseconds: mb(BY) ? null : BY,
                      endpoint: null == bY ? void 0 : bY.endpoint,
                      triggerMatchType: null == bY ? void 0 : bY.triggerMatchType,
                      masking: null == bY ? void 0 : bY.masking,
                      urlTriggers: null == bY ? void 0 : bY.urlTriggers,
                      version: null == bY ? void 0 : bY.version,
                      triggerGroups: null == bY ? void 0 : bY.triggerGroups
                    })
                  })
                };
              HY(), null === (QY = this._persistFlagsOnSessionListener) || void 0 === QY || QY.call(this), this._persistFlagsOnSessionListener = null === (bY = this._instance.sessionManager) || void 0 === bY ? void 0 : bY.onSessionId(HY)
            }
          }
          onRemoteConfig(YY) {
            const QY = YY.ok ? YY.config : void 0;
            return QY && "sessionRecording" in QY ? !1 === QY.sessionRecording ? (this._persistRemoteConfig(QY), void this._discardRecording()) : (this._persistRemoteConfig(QY), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [dQ]: !0
            }), Zf.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var bY;
            (null === (bY = this._lazyLoadedSessionRecording) || void 0 === bY ? void 0 : bY.log) ? this._lazyLoadedSessionRecording.log(YY, QY): Zf.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var YY, QY;
            const bY = null === (YY = this._instance) || void 0 === YY || null === (YY = YY.persistence) || void 0 === YY ? void 0 : YY.get_property(nY);
            return (null == bY || null === (QY = bY.scriptConfig) || void 0 === QY ? void 0 : QY.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const YY = this._instance.get_property(nY);
            if (!YY) return !1;
            let QY;
            try {
              QY = "object" == typeof YY ? YY : JSON.parse(YY)
            } catch (YY) {
              return Zf.warn("persisted remote config for session recording is invalid and will be ignored", YY), !1
            }
            return !cb(QY.cache_timestamp) && 36e5 >= Date.now() - QY.cache_timestamp
          }
          _onScriptLoaded(YY) {
            var QY, bY, lY;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (QY = Bb.__PosthogExtensions__) || void 0 === QY ? void 0 : QY.initSessionRecording)) return Zf.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [wQ]: !0
              });
              var HY;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (HY = Bb.__PosthogExtensions__) || void 0 === HY ? void 0 : HY.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Zf.info("persisted remote config is stale, requesting fresh config before starting"), void new Wy(this._instance).load()
              }
              this._recordingStatus = pf, null === (bY = (lY = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === bY || bY.call(lY, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(YY)
            } else this._recordingStatus = yf
          }
          onRRwebEmit(YY) {
            var QY, bY;
            null === (QY = this._lazyLoadedSessionRecording) || void 0 === QY || null === (bY = QY.onRRwebEmit) || void 0 === bY || bY.call(QY, YY)
          }
          overrideLinkedFlag() {
            var YY, QY;
            this._lazyLoadedSessionRecording || null === (QY = this._persistence) || void 0 === QY || QY.register({
              $replay_override_linked_flag: !0
            }), null === (YY = this._lazyLoadedSessionRecording) || void 0 === YY || YY.overrideLinkedFlag()
          }
          overrideSampling() {
            var YY, QY;
            this._lazyLoadedSessionRecording || null === (QY = this._persistence) || void 0 === QY || QY.register({
              $replay_override_sampling: !0
            }), null === (YY = this._lazyLoadedSessionRecording) || void 0 === YY || YY.overrideSampling()
          }
          overrideTrigger(YY) {
            var QY, bY;
            this._lazyLoadedSessionRecording || null === (bY = this._persistence) || void 0 === bY || bY.register({
              ["url" === YY ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (QY = this._lazyLoadedSessionRecording) || void 0 === QY || QY.overrideTrigger(YY)
          }
          get sdkDebugProperties() {
            var YY;
            const QY = {};
            for (const lY of ff) {
              var bY;
              const YY = null === (bY = this._instance.sessionPersistence) || void 0 === bY ? void 0 : bY.get_property(lY);
              mb(YY) || (QY[lY] = YY)
            }
            return eH(eH({}, QY), (null === (YY = this._lazyLoadedSessionRecording) || void 0 === YY ? void 0 : YY.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(YY, QY) {
            var bY;
            return !!(null === (bY = this._lazyLoadedSessionRecording) || void 0 === bY ? void 0 : bY.tryAddCustomEvent(YY, QY))
          }
          flushBeforeIdentityReset() {
            var YY, QY;
            null === (YY = this._lazyLoadedSessionRecording) || void 0 === YY || null === (QY = YY.flushBeforeIdentityReset) || void 0 === QY || QY.call(YY)
          }
        }
      },
      gC = {
        autocapture: class extends SZ {
          constructor(YY) {
            super(new JZ(YY)), this.instance = YY
          }
        },
        historyAutocapture: class {
          constructor(YY) {
            this._isFlushingPageview = !1, this._instance = YY, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const YY = this._getCaptureOptions();
            return !!(YY.path || YY.search || this._shouldCaptureHashChanges(YY))
          }
          startIfEnabled() {
            this.isEnabled && (Oq.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, Oq.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            RQ && RQ.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(YY) {
            var QY;
            if (!RQ || (null === (QY = RQ.history[YY]) || void 0 === QY ? void 0 : QY.__posthog_wrapped__)) return;
            const bY = this;
            bf(RQ.history, YY, (QY => function(lY, HY, vY) {
              var qY;
              bY._isUrlChanging(vY) && bY._flushPendingPageview(), QY.call(this, lY, HY, vY), bY._capturePageview(YY, !bY._isFlushingPageview && "popstate" !== (null == RQ || null === (qY = RQ.event) || void 0 === qY ? void 0 : qY.type))
            }))
          }
          _getCurrentLocation() {
            const YY = null == RQ ? void 0 : RQ.location;
            if (null == YY ? void 0 : YY.pathname) return {
              pathname: YY.pathname,
              search: YY.search,
              hash: YY.hash
            }
          }
          _getCaptureOptions() {
            const YY = this._instance.config.capture_pageview;
            return "history_change" === YY ? {
              path: !0
            } : Ab(YY) ? YY : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(YY) {
            const QY = this._getCaptureOptions(),
              bY = this._lastLocation;
            return !(!bY || !(QY.path && YY.pathname !== bY.pathname || QY.search && YY.search !== bY.search || this._shouldCaptureHashChanges(QY) && YY.hash !== bY.hash))
          }
          _capturePageview(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              QY || this._flushPendingPageview();
              const bY = this._getCurrentLocation();
              if (!bY) return;
              if (this._hasLocationChanged(bY)) {
                const bY = () => this._instance.capture(MQ, {
                  navigation_type: YY
                });
                QY ? (this._pendingPageview = bY, Promise.resolve().then((() => this._flushPendingPageview()))) : bY()
              }
              this._lastLocation = bY
            } catch (QY) {
              Oq.error(`Error capturing ${YY} pageview`, QY)
            }
          }
          _isUrlChanging(YY) {
            var QY, bY;
            return !(cb(YY) || !RQ) && (null === (QY = WV(String(YY))) || void 0 === QY ? void 0 : QY.href) !== (null === (bY = RQ.location) || void 0 === bY ? void 0 : bY.href)
          }
          _flushPendingPageview() {
            const YY = this._pendingPageview;
            if (YY) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                YY()
              } catch (YY) {
                Oq.error("Error capturing deferred pageview", YY)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const YY = () => {
              this._capturePageview("popstate")
            };
            Xq(RQ, "popstate", YY), this._popstateListener = () => {
              RQ && RQ.removeEventListener("popstate", YY)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const YY = () => {
              this._capturePageview("hashchange")
            };
            Xq(RQ, "hashchange", YY), this._hashchangeListener = () => {
              RQ && RQ.removeEventListener("hashchange", YY)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(YY) {
            var QY;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = YY, this._enabledServerSide = !!(null === (QY = this.instance.persistence) || void 0 === QY ? void 0 : QY.props[uY]), this.rageclicks = new MZ(YY.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let YY = 5e3;
            return Ab(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (YY = this._config.capture_heatmaps.flush_interval_milliseconds), YY
          }
          get isEnabled() {
            return cb(this._config.capture_heatmaps) ? cb(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Cf.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var YY;
              clearInterval(null !== (YY = this._flushInterval) && void 0 !== YY ? YY : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(YY) {
            if (!YY.ok) return;
            const QY = YY.config;
            if (!("heatmaps" in QY)) return;
            const bY = !!QY.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [uY]: bY
            }), this._enabledServerSide = bY, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const YY = this._buffer;
            return this._buffer = void 0, YY
          }
          _onDeadClick(YY) {
            of(YY.originalEvent) && this._onClick(YY.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == kQ ? void 0 : kQ.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            RQ && kQ && (this._flushHandler = this._flush.bind(this), Xq(RQ, nQ, this._flushHandler), this._onClickHandler = YY => this._onClick(YY || (null == RQ ? void 0 : RQ.event)), Xq(kQ, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = YY => this._onMouseMove(YY || (null == RQ ? void 0 : RQ.event)), Xq(kQ, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new GV(this.instance, eV, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), Xq(kQ, AY, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var YY;
            RQ && kQ && (this._flushHandler && RQ.removeEventListener(nQ, this._flushHandler), this._onClickHandler && kQ.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && kQ.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && kQ.removeEventListener(AY, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (YY = this._deadClicksCapture) || void 0 === YY || YY.stop(), this._initialized = !1)
          }
          _getProperties(YY, QY) {
            const bY = this.instance.scrollManager.scrollY(),
              lY = this.instance.scrollManager.scrollX(),
              HY = this.instance.scrollManager.scrollElement(),
              vY = function(YY, QY, bY) {
                let lY = YY;
                for (; lY && cB(lY) && !hB(lY, "body");) {
                  if (lY === bY) return !1;
                  let BY;
                  try {
                    var HY, vY, qY;
                    BY = null === (HY = null !== (vY = null === (qY = lY.ownerDocument) || void 0 === qY ? void 0 : qY.defaultView) && void 0 !== vY ? vY : RQ) || void 0 === HY ? void 0 : HY.getComputedStyle(lY).position
                  } catch (YY) {
                    return !1
                  }
                  if (fb(QY, BY)) return !0;
                  lY = NB(lY)
                }
                return !1
              }(WB(YY), ["fixed", "sticky"], HY);
            return {
              x: YY.clientX + (vY ? 0 : lY),
              y: YY.clientY + (vY ? 0 : bY),
              target_fixed: vY,
              type: QY
            }
          }
          _onClick(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var bY;
            if (jB(YY.target) || !of(YY)) return;
            const lY = this._getProperties(YY, QY);
            (null === (bY = this.rageclicks) || void 0 === bY ? void 0 : bY.isRageClick(YY.clientX, YY.clientY, (new Date).getTime())) && YV(WB(YY), this.instance.config.rageclick) && this._capture(eH(eH({}, lY), {}, {
              type: "rageclick"
            })), this._capture(lY)
          }
          _onMouseMove(YY) {
            !jB(YY.target) && of(YY) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(YY, "mousemove"))
            }), 500))
          }
          _capture(YY) {
            if (!RQ) return;
            const QY = this._config.disable_capture_url_hashes ? pH(RQ.location.href) : RQ.location.href,
              bY = this._config.custom_personal_data_properties,
              lY = this._config.mask_personal_data_properties ? [...NV, ...bY || []] : [],
              HY = EV(QY, lY, sV);
            this._buffer = this._buffer || {}, this._buffer[HY] || (this._buffer[HY] = []), this._buffer[HY].push(YY)
          }
          _flush() {
            this._buffer && !Lb(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: GV,
        webVitalsAutocapture: class {
          constructor(YY) {
            var QY;
            this._instance = YY, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", eH({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((YY, QY) => eH(eH({}, YY), {}, {
                [`$web_vitals_${QY.name}_event`]: eH({}, QY),
                [`$web_vitals_${QY.name}_value`]: QY.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = YY => {
              var QY;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, cb(null == YY ? void 0 : YY.name) || cb(null == YY ? void 0 : YY.value)) return void Hf.error("Invalid metric received", YY);
              const bY = "string" == typeof YY.navigationURL ? YY.navigationURL : void 0,
                lY = this._maskedURL(bY);
              if (mb(lY)) return;
              const HY = hb(YY.navigationId) || "string" == typeof YY.navigationId ? `navigation:${YY.navigationId}` : `url:${lY}`;
              if (this._maxAllowedValue && YY.value >= this._maxAllowedValue) return void Hf.error("Ignoring metric with value >= " + this._maxAllowedValue, YY);
              this._buffer.navigationKey !== HY && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), mb(this._buffer.navigationKey) && (this._buffer.navigationKey = HY, this._buffer.url = lY), this._buffer.firstMetricTimestamp = mb(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const vY = null === (QY = this._instance.sessionManager) || void 0 === QY ? void 0 : QY.checkAndGetSessionAndWindowId(!0),
                qY = eH(eH(eH({}, YY), bY ? {
                  navigationURL: lY
                } : {}), {}, {
                  $current_url: lY,
                  timestamp: Date.now()
                });
              if (delete qY.entries, Ab(YY.attribution) && this.attributionMetrics.indexOf(YY.name) > -1) {
                const QY = {};
                for (const bY of Vf) {
                  const lY = "url" === bY && "string" == typeof YY.attribution[bY] ? this._maskedURL(YY.attribution[bY]) : YY.attribution[bY];
                  mb(lY) || (QY[bY] = lY)
                }
                qY.attribution = QY
              } else delete qY.attribution;
              mb(vY) || (qY.$session_id = vY.sessionId, qY.$window_id = vY.windowId), this._buffer.metrics.push(qY), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let YY, QY, bY, lY, HY = !1;
              const vY = Bb.__PosthogExtensions__,
                qY = null == vY ? void 0 : vY.postHogWebVitalsCallbacksByFlavor,
                BY = (null == qY ? void 0 : qY[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && mb(qY) ? null == vY ? void 0 : vY.postHogWebVitalsCallbacks : void 0);
              if (!mb(BY)) {
                const vY = BY.withoutAttribution,
                  qY = this.attributionMetrics;
                HY = !mb(vY), YY = qY.indexOf("LCP") > -1 ? BY.onLCP : (null == vY ? void 0 : vY.onLCP) || BY.onLCP, QY = qY.indexOf("CLS") > -1 ? BY.onCLS : (null == vY ? void 0 : vY.onCLS) || BY.onCLS, bY = qY.indexOf("FCP") > -1 ? BY.onFCP : (null == vY ? void 0 : vY.onFCP) || BY.onFCP, lY = qY.indexOf("INP") > -1 ? BY.onINP : (null == vY ? void 0 : vY.onINP) || BY.onINP
              }
              if (!(YY && QY && bY && lY)) return void Hf.error("web vitals callbacks not loaded - not starting");
              const VY = {
                  reportSoftNavs: this.useSoftNavs
                },
                yY = HY && this.attributionMetrics.indexOf("INP") > -1 ? eH(eH({}, VY), {}, {
                  includeProcessedEventEntries: !1
                }) : VY;
              this.allowedMetrics.indexOf("LCP") > -1 && YY(this._addToBuffer.bind(this), VY), this.allowedMetrics.indexOf("CLS") > -1 && QY(this._addToBuffer.bind(this), VY), this.allowedMetrics.indexOf("FCP") > -1 && bY(this._addToBuffer.bind(this), VY), this.allowedMetrics.indexOf("INP") > -1 && lY(this._addToBuffer.bind(this), yY), this._initialized = !0
            }, this._enabledServerSide = !!(null === (QY = this._instance.persistence) || void 0 === QY ? void 0 : QY.props[EY]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var YY, QY;
            const bY = Ab(this._perfConfig) ? null === (YY = this._perfConfig) || void 0 === YY ? void 0 : YY.web_vitals_allowed_metrics : void 0;
            return cb(bY) ? (null === (QY = this._instance.persistence) || void 0 === QY ? void 0 : QY.props.$web_vitals_allowed_metrics) || qf : bY
          }
          get flushToCaptureTimeoutMs() {
            return (Ab(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const YY = Ab(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return db(YY) ? YY ? qf : [] : Db(YY) ? YY : Bf
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const YY = Ab(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != YY && YY
          }
          get _maxAllowedValue() {
            const YY = Ab(this._perfConfig) && hb(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : vf;
            return YY > 0 && 6e4 >= YY ? vf : YY
          }
          get isEnabled() {
            const YY = null == Yb ? void 0 : Yb.protocol;
            if ("http:" !== YY && "https:" !== YY) return Hf.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const QY = Ab(this._perfConfig) ? this._perfConfig.web_vitals : db(this._perfConfig) ? this._perfConfig : void 0;
            return db(QY) ? QY : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Hf.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(YY) {
            if (!YY.ok) return;
            const QY = YY.config;
            if (!("capturePerformance" in QY)) return;
            const bY = Ab(QY.capturePerformance) && !!QY.capturePerformance.web_vitals,
              lY = Ab(QY.capturePerformance) ? QY.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [EY]: bY
            }), this._instance.persistence.register({
              [sY]: lY
            })), this._enabledServerSide = bY, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(YY) {
            var QY;
            const bY = Bb.__PosthogExtensions__,
              lY = this._callbackFlavor,
              HY = null == bY ? void 0 : bY.postHogWebVitalsCallbacksByFlavor;
            (null == HY ? void 0 : HY[lY]) || "web-vitals" === lY && mb(HY) && (null == bY ? void 0 : bY.postHogWebVitalsCallbacks) ? YY() : null == bY || null === (QY = bY.loadExternalDependency) || void 0 === QY || QY.call(bY, this._instance, lY, (QY => {
              QY ? Hf.error("failed to load script", QY) : YY()
            }))
          }
          _maskedURL(YY) {
            const QY = YY || (null == RQ ? void 0 : RQ.location.href);
            if (!QY) return void Hf.error("Could not determine current URL");
            const bY = this._instance.config.disable_capture_url_hashes ? pH(QY) : QY,
              lY = this._instance.config.custom_personal_data_properties,
              HY = this._instance.config.mask_personal_data_properties ? [...NV, ...lY || []] : [];
            return EV(bY, HY, sV)
          }
        }
      },
      zC = {
        exceptionObserver: class {
          constructor(YY) {
            var QY;
            this._startCapturing = () => {
              var YY;
              if (!RQ || !this.isEnabled || !(null === (YY = Bb.__PosthogExtensions__) || void 0 === YY ? void 0 : YY.errorWrappingFunctions)) return;
              const QY = Bb.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                bY = Bb.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                lY = Bb.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = QY(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = bY(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = lY(this.captureException.bind(this)))
              } catch (YY) {
                kZ.error("failed to start", YY), this._stopCapturing()
              }
            }, this._instance = YY, this._remoteEnabled = !!(null === (QY = this._instance.persistence) || void 0 === QY ? void 0 : QY.props[OY]), this._rateLimiter = new Tb(eH(eH({}, function() {
              let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var QY, bY, lY, HY;
              return {
                refillRate: null !== (QY = null !== (bY = YY.exceptionRateLimiterRefillRate) && void 0 !== bY ? bY : YY.__exceptionRateLimiterRefillRate) && void 0 !== QY ? QY : 1,
                bucketSize: null !== (lY = null !== (HY = YY.exceptionRateLimiterBucketSize) && void 0 !== HY ? HY : YY.__exceptionRateLimiterBucketSize) && void 0 !== lY ? lY : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: kZ
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const YY = this._instance.config.capture_exceptions;
            let QY = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Ab(YY) ? QY = eH(eH({}, QY), YY) : (mb(YY) ? this._remoteEnabled : YY) && (QY = eH(eH({}, QY), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), QY
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (kZ.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(YY) {
            var QY, bY, lY;
            (null === (QY = Bb.__PosthogExtensions__) || void 0 === QY ? void 0 : QY.errorWrappingFunctions) ? YY(): null === (bY = Bb.__PosthogExtensions__) || void 0 === bY || null === (lY = bY.loadExternalDependency) || void 0 === lY || lY.call(bY, this._instance, "exception-autocapture", (QY => {
              if (QY) return kZ.error("failed to load script", QY);
              YY()
            }))
          }
          _stopCapturing() {
            var YY, QY, bY;
            null === (YY = this._unwrapOnError) || void 0 === YY || YY.call(this), this._unwrapOnError = void 0, null === (QY = this._unwrapUnhandledRejection) || void 0 === QY || QY.call(this), this._unwrapUnhandledRejection = void 0, null === (bY = this._unwrapConsoleError) || void 0 === bY || bY.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(YY) {
            if (!YY.ok) return;
            const QY = YY.config;
            "autocaptureExceptions" in QY && (this._remoteEnabled = !!QY.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [OY]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(YY) {
            try {
              var QY, bY, lY;
              const HY = null !== (QY = null == YY || null === (bY = YY.$exception_list) || void 0 === bY || null === (bY = bY[0]) || void 0 === bY ? void 0 : bY.type) && void 0 !== QY ? QY : "Exception";
              if (this._rateLimiter.consumeRateLimit(HY)) return void kZ.info("Skipping exception capture because of client rate limiting.", {
                exception: HY
              });
              null === (lY = this._instance.exceptions) || void 0 === lY || lY.sendExceptionEvent(YY)
            } catch (YY) {}
          }
        },
        exceptions: class {
          constructor(YY) {
            var QY, bY;
            this._suppressionRules = [], this._errorPropertiesBuilder = new rH([new XH, new Hv, new RH, new TH, new bv, new Qv, new JH, new lv], function(YY) {
              for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
              return function(QY) {
                let lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const HY = [],
                  vY = QY.split("\n"),
                  qY = Math.min(vY.length, lY + 1e3),
                  BY = [];
                for (let pY = lY; qY > pY; pY++) {
                  const QY = vY[pY];
                  if (QY.length > 1024) continue;
                  const lY = EH.test(QY) ? QY.replace(EH, "$1") : QY;
                  if (!lY.match(/\S*Error: /)) {
                    for (const QY of bY) {
                      const bY = QY(lY, YY);
                      if (bY) {
                        HY.push(bY);
                        const YY = NH(HY);
                        if (YY) {
                          for (let QY = BY.length - 1; QY >= 0; QY--) {
                            const bY = BY[QY];
                            if (YY.start >= bY.start + bY.length) break;
                            BY.pop()
                          }
                          BY.push(YY)
                        }
                        break
                      }
                    }
                    if (MH(HY, BY) >= 50) break
                  }
                }
                const VY = [...BY].sort(((YY, QY) => QY.start - YY.start)),
                  yY = VY[VY.length - 1];
                if (yY) {
                  const YY = sH(HY, yY);
                  HY.splice(yY.start - YY, YY);
                  for (const QY of VY) QY.start -= YY
                }
                for (const YY of VY) IH(HY, YY);
                return BY.some((YY => 0 === YY.start && HY.length === YY.length)) && function(YY) {
                    const QY = YY.map((YY => `${YY.function}|${YY.filename}|${YY.lineno}|${YY.colno}|${YY.module}`));
                    let bY = 0;
                    for (let lY = 1; QY.length > lY; lY++) aH(QY, lY, bY) && (bY = lY);
                    YY.push(...YY.splice(0, bY))
                  }(HY),
                  function(YY) {
                    if (!YY.length) return [];
                    const QY = Array.from(YY);
                    return QY.reverse(), QY.slice(0, 50).map((YY => {
                      return eH(eH({}, YY), {}, {
                        filename: YY.filename || (bY = QY, bY[bY.length - 1] || {}).filename,
                        function: YY.function || "?"
                      });
                      var bY
                    }))
                  }(HY)
              }
            }("web:javascript", uH, tH)), this._instance = YY, this._suppressionRules = null !== (QY = null === (bY = this._instance.persistence) || void 0 === bY ? void 0 : bY.get_property("$error_tracking_suppression_rules")) && void 0 !== QY ? QY : [], this._exceptionStepsConfig = yv(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new pv(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = yv(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(YY) {
            var QY, bY, lY;
            if (!YY.ok) return;
            const HY = YY.config;
            if (!("errorTracking" in HY)) return;
            const vY = null !== (QY = null === (bY = HY.errorTracking) || void 0 === bY ? void 0 : bY.suppressionRules) && void 0 !== QY ? QY : [],
              qY = null === (lY = HY.errorTracking) || void 0 === lY ? void 0 : lY.captureExtensionExceptions;
            this._suppressionRules = vY, this._instance.persistence && this._instance.persistence.register({
              [WY]: this._suppressionRules,
              [tY]: qY
            })
          }
          get _captureExtensionExceptions() {
            var YY;
            const QY = !!this._instance.get_property(tY),
              bY = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (YY = null != bY ? bY : QY) && void 0 !== YY && YY
          }
          buildProperties(YY, QY) {
            return this._errorPropertiesBuilder.buildFromUnknown(YY, {
              syntheticException: null == QY ? void 0 : QY.syntheticException,
              mechanism: {
                handled: null == QY ? void 0 : QY.handled
              }
            })
          }
          addExceptionStep(YY, QY) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Pb(YY) || 0 === YY.trim().length) return void Tf.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: bY,
                droppedKeys: lY
              } = function(YY) {
                if (!YY) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const QY = [];
                return {
                  sanitizedProperties: Object.keys(YY).reduce(((bY, lY) => Bv.has(lY) ? (QY.push(lY), bY) : (bY[lY] = YY[lY], bY)), {}),
                  droppedKeys: QY
                }
              }(this._coerceExceptionStepProperties(QY));
              lY.length > 0 && Tf.warn("Ignoring reserved exception step fields", {
                droppedKeys: lY
              }), this._exceptionStepsBuffer.add(eH({
                [vv]: YY,
                [qv]: (new Date).toISOString()
              }, bY))
            } catch (YY) {
              Tf.error("Failed to add exception step. Ignoring breadcrumb.", YY)
            }
          }
          sendExceptionEvent(YY) {
            try {
              const QY = YY.$exception_list;
              if (this._isExceptionList(QY)) {
                if (this._matchesSuppressionRule(QY)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Tf.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(QY)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Tf.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(QY)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Tf.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(QY)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Tf.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const bY = this._exceptionStepsConfig.enabled && cb(YY.$exception_steps) ? this._addBufferedExceptionSteps(YY) : YY,
                lY = function() {
                  if ("u" > typeof process) {
                    var YY;
                    const QY = null === (YY = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === YY ? void 0 : YY.trim();
                    if (QY) return QY
                  }
                  const QY = globalThis._posthogReleaseId;
                  return "string" == typeof QY && QY.length > 0 ? QY : void 0
                }();
              lY && (bY.$release_id = lY);
              try {
                const YY = this._instance.capture("$exception", bY, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return YY && this._exceptionStepsBuffer.clear(), YY
              } catch (YY) {
                return Xf(YY) || Tf.error("Failed to capture exception event. Dropping this exception.", YY), void this._exceptionStepsBuffer.clear()
              }
            } catch (YY) {
              return void(Xf(YY) || Tf.error("Failed to process exception event. Ignoring this exception.", YY))
            }
          }
          _addBufferedExceptionSteps(YY) {
            try {
              const QY = this._exceptionStepsBuffer.getAttachable();
              return 0 === QY.length ? YY : eH(eH({}, YY), {}, {
                $exception_steps: QY
              })
            } catch (HY) {
              return Tf.error("Failed to read buffered exception steps. Capturing exception without steps.", HY), YY
            }
          }
          _addDroppedExceptionStep(YY) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [vv]: YY,
              [qv]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(YY) {
            return Ab(YY) ? eH({}, YY) : {}
          }
          _getExceptionStepsConfig() {
            var YY, QY;
            return null !== (YY = null === (QY = this._instance.config.error_tracking) || void 0 === QY ? void 0 : QY.exception_steps) && void 0 !== YY ? YY : {}
          }
          _matchesSuppressionRule(YY) {
            if (0 === YY.length) return !1;
            try {
              const QY = YY.reduce(((YY, QY) => {
                let {
                  type: bY,
                  value: lY
                } = QY;
                return Pb(bY) && bY.length > 0 && YY.$exception_types.push(bY), Pb(lY) && lY.length > 0 && YY.$exception_values.push(lY), YY
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((YY => {
                const bY = YY.values.map((YY => {
                  const bY = bZ[YY.operator],
                    lY = QY[YY.key];
                  if (!bY || !lY) return !1;
                  const HY = Db(YY.value) ? YY.value : [YY.value];
                  return HY.length > 0 && bY(HY, lY)
                }));
                return "OR" === YY.type ? bY.some(Boolean) : bY.every(Boolean)
              }))
            } catch (YY) {
              return Tf.warn("Failed to evaluate suppression rules. Capturing the exception.", YY), !1
            }
          }
          _isExtensionException(YY) {
            const QY = YY.flatMap((YY => {
                var QY, bY;
                return null !== (QY = null === (bY = YY.stacktrace) || void 0 === bY ? void 0 : bY.frames) && void 0 !== QY ? QY : []
              })),
              bY = QY.filter((YY => {
                let {
                  filename: QY
                } = YY;
                return !!QY && Jf.some((YY => QY.startsWith(YY)))
              }));
            return 0 !== bY.length && (!bY.every((YY => {
              let {
                filename: QY
              } = YY;
              return !!QY && QY.startsWith(Rf)
            })) || YY.some((YY => {
              let {
                type: QY,
                value: bY
              } = YY;
              return "NoResponse" === QY || Pb(bY) && Sf.some((YY => {
                let {
                  value: QY,
                  exact: lY
                } = YY;
                return lY ? bY === QY : bY.includes(QY)
              }))
            })) && !QY.some((YY => {
              let {
                in_app: QY,
                filename: bY
              } = YY;
              return QY && !(null == bY ? void 0 : bY.startsWith(Rf))
            })))
          }
          _isInjectedBrowserScriptException(YY) {
            return YY.some((YY => {
              let {
                value: QY
              } = YY;
              return Pb(QY) && kf.some((YY => QY.includes(YY)))
            }))
          }
          _isPostHogException(YY) {
            if (YY.length > 0) {
              var QY, bY, lY, HY;
              const vY = null !== (QY = null === (bY = YY[0].stacktrace) || void 0 === bY ? void 0 : bY.frames) && void 0 !== QY ? QY : [],
                qY = vY[vY.length - 1];
              return null !== (lY = null == qY || null === (HY = qY.filename) || void 0 === HY ? void 0 : HY.includes("posthog.com/static")) && void 0 !== lY && lY
            }
            return !1
          }
          _isExceptionList(YY) {
            return !cb(YY) && Db(YY)
          }
        }
      },
      iC = eH({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(YY) {
            this._productTourManager = null, this._cachedTours = null, this._instance = YY
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(YY) {
            if (!YY.ok) return;
            const QY = YY.config;
            if ("productTours" in QY) {
              var bY, lY;
              if (this._persistence && this._persistence.register({
                  [NY]: !!QY.productTours
                }), !xf(this._instance)) return !this._productTourManager && cb(null === (bY = this._persistence) || void 0 === bY ? void 0 : bY.props.ph_product_tours) || Ff.info("product tours disabled; stopping and clearing cached tours"), null === (lY = this._productTourManager) || void 0 === lY || lY.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && xf(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(YY) {
            var QY, bY, lY;
            (null === (QY = Bb.__PosthogExtensions__) || void 0 === QY ? void 0 : QY.generateProductTours) ? YY(): null === (bY = Bb.__PosthogExtensions__) || void 0 === bY || null === (lY = bY.loadExternalDependency) || void 0 === lY || lY.call(bY, this._instance, "product-tours", (QY => {
              QY ? Ff.error("Could not load product tours script", QY) : YY()
            }))
          }
          _startProductTours() {
            var YY;
            !this._productTourManager && (null === (YY = Bb.__PosthogExtensions__) || void 0 === YY ? void 0 : YY.generateProductTours) && (this._productTourManager = Bb.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Db(this._cachedTours) && !QY) return void YY(this._cachedTours, {
              isLoaded: !0
            });
            const bY = this._persistence;
            if (bY) {
              const lY = bY.props[ZQ];
              if (Db(lY) && !QY) return this._cachedTours = lY, void YY(lY, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: QY => {
                if (!xf(this._instance)) return void YY([], {
                  isLoaded: !0
                });
                const lY = QY.statusCode;
                if (200 !== lY || !QY.json) {
                  const bY = `Product Tours API could not be loaded, status: ${lY}`;
                  return 0 === lY ? QY.error || Ff.warn(bY) : Ff.error(bY), void YY([], {
                    isLoaded: !1,
                    error: bY
                  })
                }
                const HY = Db(QY.json.product_tours) ? QY.json.product_tours : [];
                this._cachedTours = HY, bY && bY.register({
                  [ZQ]: HY
                }), YY(HY, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(YY) {
            cb(this._productTourManager) ? YY([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(YY)
          }
          showProductTour(YY) {
            var QY;
            null === (QY = this._productTourManager) || void 0 === QY || QY.showTourById(YY)
          }
          previewTour(YY) {
            this._productTourManager ? this._productTourManager.previewTour(YY) : this._loadScript((() => {
              var QY;
              this._startProductTours(), null === (QY = this._productTourManager) || void 0 === QY || QY.previewTour(YY)
            }))
          }
          dismissProductTour() {
            var YY;
            null === (YY = this._productTourManager) || void 0 === YY || YY.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var YY;
            null === (YY = this._productTourManager) || void 0 === YY || YY.nextStep()
          }
          previousStep() {
            var YY;
            null === (YY = this._productTourManager) || void 0 === YY || YY.previousStep()
          }
          clearCache() {
            var YY;
            this._cachedTours = null, null === (YY = this._persistence) || void 0 === YY || YY.unregister("ph_product_tours")
          }
          resetTour(YY) {
            var QY;
            null === (QY = this._productTourManager) || void 0 === QY || QY.resetTour(YY)
          }
          resetAllTours() {
            var YY;
            null === (YY = this._productTourManager) || void 0 === YY || YY.resetAllTours()
          }
          cancelPendingTour(YY) {
            var QY;
            null === (QY = this._productTourManager) || void 0 === QY || QY.cancelPendingTour(YY)
          }
        }
      }, wC),
      uC = {
        siteApps: class {
          constructor(YY) {
            this._instance = YY, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(YY, QY) {
            if (!QY) return;
            const bY = this.globalsForEvent(QY);
            this._bufferedInvocations.push(bY), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var YY;
            return null === (YY = Bb._POSTHOG_REMOTE_CONFIG) || void 0 === YY || null === (YY = YY[this._instance.config.token]) || void 0 === YY ? void 0 : YY.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const YY = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                YY(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(YY) {
            var QY, bY, lY, HY, vY, qY, BY;
            if (!YY) throw new Error("Event payload is required");
            const VY = {},
              yY = this._instance.get_property("$groups") || [],
              pY = this._instance.get_property("$stored_group_properties") || {};
            for (const [CY, oY] of Object.entries(pY)) VY[CY] = {
              id: yY[CY],
              type: CY,
              properties: oY
            };
            const {
              $set_once: ZY,
              $set: fY
            } = YY;
            return {
              event: eH(eH({}, rv(YY, Kf)), {}, {
                properties: eH(eH(eH({}, YY.properties), fY ? {
                  $set: eH(eH({}, null !== (QY = null === (bY = YY.properties) || void 0 === bY ? void 0 : bY.$set) && void 0 !== QY ? QY : {}), fY)
                } : {}), ZY ? {
                  $set_once: eH(eH({}, null !== (lY = null === (HY = YY.properties) || void 0 === HY ? void 0 : HY.$set_once) && void 0 !== lY ? lY : {}), ZY)
                } : {}),
                elements_chain: null !== (vY = null === (qY = YY.properties) || void 0 === qY ? void 0 : qY.$elements_chain) && void 0 !== vY ? vY : "",
                distinct_id: null === (BY = YY.properties) || void 0 === BY ? void 0 : BY.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: VY
            }
          }
          _prepareElementForSiteApp(YY) {
            var QY;
            const bY = null === (QY = YY.tagName) || void 0 === QY ? void 0 : QY.toLowerCase();
            return "style" === bY && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(YY) || (ef.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === bY && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(YY) || (ef.error("prepare_external_dependency_script returned null"), null) : YY
          }
          _patchSiteAppElementInsertionMethods() {
            var YY, QY, bY, lY, HY, vY, qY, BY;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const VY = null == kQ ? void 0 : kQ.defaultView,
              yY = null == VY || null === (YY = VY.Node) || void 0 === YY ? void 0 : YY.prototype;
            if (!VY || !yY) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const pY = [],
              ZY = this,
              fY = new WeakSet,
              CY = (YY, QY, bY) => {
                if (!(null == YY ? void 0 : YY[QY])) return;
                const lY = YY[QY];
                YY[QY] = bY(lY), pY.push((() => {
                  YY[QY] = lY
                }))
              },
              oY = YY => {
                if (fY.has(YY)) return YY;
                const QY = ZY._prepareElementForSiteApp(YY);
                return QY && fY.add(QY), QY
              },
              FY = YY => YY.map((YY => "string" == typeof YY ? YY : oY(YY))).filter((YY => !jb(YY)));
            return CY(yY, "appendChild", (YY => function(QY) {
              const bY = oY(QY);
              return bY ? YY.call(this, bY) : QY
            })), CY(yY, "insertBefore", (YY => function(QY, bY) {
              const lY = oY(QY);
              return lY ? YY.call(this, lY, bY) : QY
            })), CY(yY, "replaceChild", (YY => function(QY, bY) {
              const lY = oY(QY);
              return lY ? YY.call(this, lY, bY) : bY
            })), [null === (QY = VY.Element) || void 0 === QY ? void 0 : QY.prototype, null === (bY = VY.Document) || void 0 === bY ? void 0 : bY.prototype, null === (lY = VY.DocumentFragment) || void 0 === lY ? void 0 : lY.prototype].forEach((YY => {
              CY(YY, "append", (YY => function() {
                for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
                return YY.apply(this, FY(bY))
              })), CY(YY, "prepend", (YY => function() {
                for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
                return YY.apply(this, FY(bY))
              }))
            })), [null === (HY = VY.Element) || void 0 === HY ? void 0 : HY.prototype, null === (vY = VY.CharacterData) || void 0 === vY ? void 0 : vY.prototype, null === (qY = VY.DocumentType) || void 0 === qY ? void 0 : qY.prototype].forEach((YY => {
              CY(YY, "before", (YY => function() {
                for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
                return YY.apply(this, FY(bY))
              })), CY(YY, "after", (YY => function() {
                for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
                return YY.apply(this, FY(bY))
              })), CY(YY, "replaceWith", (YY => function() {
                for (var QY = arguments.length, bY = new Array(QY), lY = 0; lY < QY; lY++) bY[lY] = arguments[lY];
                const HY = FY(bY);
                return bY.length && !HY.length ? void 0 : YY.apply(this, HY)
              }))
            })), CY(null === (BY = VY.Element) || void 0 === BY ? void 0 : BY.prototype, "insertAdjacentElement", (YY => function(QY, bY) {
              const lY = oY(bY);
              return lY ? YY.call(this, QY, lY) : null
            })), this._restoreSiteAppElementPatches = () => {
              pY.forEach((YY => YY())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let YY = !1;
            return () => {
              var QY;
              YY || (YY = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (QY = this._restoreSiteAppElementPatches) || void 0 === QY || QY.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(YY) {
            let QY = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const bY = this._patchSiteAppElementInsertionMethods();
            try {
              const lY = YY(bY);
              return QY && bY(), lY
            } catch (YY) {
              throw bY(), YY
            }
          }
          setupSiteApp(YY) {
            const QY = this.apps[YY.id],
              bY = () => {
                var bY;
                !QY.errored && this._bufferedInvocations.length && (ef.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${YY.id}`), this._bufferedInvocations.forEach((YY => this._runWithPreparedSiteAppElements((() => {
                  var bY;
                  return null === (bY = QY.processEvent) || void 0 === bY ? void 0 : bY.call(QY, YY)
                })))), QY.processedBuffer = !0), Object.values(this.apps).every((YY => YY.processedBuffer || YY.errored)) && (null === (bY = this._stopBuffering) || void 0 === bY || bY.call(this))
              };
            let lY = !1;
            const HY = HY => {
              QY.errored = !HY, QY.loaded = !0, ef.info(`Site app with id ${YY.id} ${HY?"loaded":"errored"}`), lY && bY()
            };
            try {
              const {
                processEvent: bY
              } = this._runWithPreparedSiteAppElements((QY => YY.init({
                posthog: this._instance,
                callback(YY) {
                  QY(), HY(YY)
                }
              })), !1);
              bY && (QY.processEvent = bY), lY = !0
            } catch (QY) {
              ef.error(Df + YY.id, QY), HY(!1)
            }
            if (lY && QY.loaded) try {
              bY()
            } catch (bY) {
              ef.error(`Error while processing buffered events PostHog app with config id ${YY.id}`, bY), QY.errored = !0
            }
          }
          _setupSiteApps() {
            const YY = this.siteAppLoaders || [];
            for (const QY of YY) this.apps[QY.id] = {
              id: QY.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const QY of YY) this.setupSiteApp(QY)
          }
          _onCapturedEvent(YY) {
            if (0 === Object.keys(this.apps).length) return;
            const QY = this.globalsForEvent(YY);
            for (const bY of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var YY;
                return null === (YY = bY.processEvent) || void 0 === YY ? void 0 : YY.call(bY, QY)
              }))
            } catch (QY) {
              ef.error(`Error while processing event ${YY.event} for site app ${bY.id}`, QY)
            }
          }
          onRemoteConfig(YY) {
            var QY, bY, lY;
            if (null === (QY = this.siteAppLoaders) || void 0 === QY ? void 0 : QY.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (YY => this._onCapturedEvent(YY)))) : void ef.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (bY = this._stopBuffering) || void 0 === bY || bY.call(this), !YY.ok) return;
            const HY = YY.config;
            if (null === (lY = HY.siteApps) || void 0 === lY ? void 0 : lY.length)
              if (this.isEnabled)
                for (const {
                    id: BY,
                    url: VY
                  }
                  of HY.siteApps) {
                  var vY, qY;
                  Bb[`__$$ph_site_app_${BY}`] = this._instance, null === (vY = Bb.__PosthogExtensions__) || void 0 === vY || null === (qY = vY.loadSiteApp) || void 0 === qY || qY.call(vY, this._instance, VY, (YY => {
                    if (YY) return ef.error(Df + BY, YY)
                  }))
                } else ef.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      OC = {
        tracingHeaders: class {
          constructor(YY) {
            this._instance = YY, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const YY = this._syncHostnamesForPatch();
              var QY, bY;
              YY ? (mb(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (QY = Bb.__PosthogExtensions__) || void 0 === QY || null === (QY = QY.tracingHeadersPatchFns) || void 0 === QY ? void 0 : QY._patchXHR(YY, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), mb(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (bY = Bb.__PosthogExtensions__) || void 0 === bY || null === (bY = bY.tracingHeadersPatchFns) || void 0 === bY ? void 0 : bY._patchFetch(YY, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(YY) {
            var QY, bY, lY;
            (null === (QY = Bb.__PosthogExtensions__) || void 0 === QY ? void 0 : QY.tracingHeadersPatchFns) ? YY(): null === (bY = Bb.__PosthogExtensions__) || void 0 === bY || null === (lY = bY.loadExternalDependency) || void 0 === lY || lY.call(bY, this._instance, "tracing-headers", (QY => {
              if (QY) return lf.error("failed to load script", QY);
              YY()
            }))
          }
          _getConfiguredHostnames() {
            var YY, QY;
            return null !== (YY = null !== (QY = this._instance.config.tracing_headers) && void 0 !== QY ? QY : this._instance.config.addTracingHeaders) && void 0 !== YY ? YY : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const YY = this._getConfiguredHostnames();
            return Db(YY) ? (Db(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...YY) : this._hostnamesForPatch = [...YY], YY.length > 0 ? this._hostnamesForPatch : void 0) : (Db(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = YY || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var YY, QY;
            null === (YY = this._restoreXHRPatch) || void 0 === YY || YY.call(this), null === (QY = this._restoreFetchPatch) || void 0 === QY || QY.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      WC = eH({
        surveys: class extends mf {
          constructor(YY) {
            var QY;
            super(new df(YY), (QY = YY, {
              get projectToken() {
                return QY.config.token
              },
              kv: new wf(QY)
            })), this._instance = YY
          }
          _sendSurveysRequest(YY, QY) {
            const bY = QY.query ? Lp(YY, QY.query) : YY;
            return new Promise((YY => {
              var lY;
              this._instance._send_request({
                method: QY.method,
                url: this._instance.requestRouter.endpointFor(null !== (lY = QY.target) && void 0 !== lY ? lY : "api", bY),
                data: QY.body,
                headers: QY.headers,
                timeout: QY.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: QY.transport,
                compression: QY.compression,
                timestampMode: QY.sentAt,
                callback: YY
              })
            }))
          }
        }
      }, wC),
      tC = {
        toolbar: class {
          constructor(YY) {
            this.instance = YY
          }
          _setToolbarState(YY) {
            Bb.ph_toolbar_state = YY
          }
          _getToolbarState() {
            var YY;
            return null !== (YY = Bb.ph_toolbar_state) && void 0 !== YY ? YY : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var lY, HY;
            if (Tq(this.instance.config)) return !1;
            if (!RQ || !kQ) return !1;
            YY = null !== (lY = YY) && void 0 !== lY ? lY : RQ.location, bY = null !== (HY = bY) && void 0 !== HY ? HY : RQ.history;
            try {
              if (!QY) {
                try {
                  RQ.localStorage.setItem("test", "test"), RQ.localStorage.removeItem("test")
                } catch (YY) {
                  return !1
                }
                QY = null == RQ ? void 0 : RQ.localStorage
              }
              const lY = gf || UV(YY.hash, "__posthog") || UV(YY.hash, "state");
              let HY;
              const vY = lY ? ZH((() => JSON.parse(atob(decodeURIComponent(lY))))) || ZH((() => JSON.parse(decodeURIComponent(lY)))) : null;
              return vY && "ph_authorize" === vY.action ? (HY = vY, HY.source = "url", HY && Object.keys(HY).length > 0 && (vY.desiredHash ? YY.hash = vY.desiredHash : bY ? bY.replaceState(bY.state, "", YY.pathname + YY.search) : YY.hash = "")) : (HY = JSON.parse(QY.getItem(zf) || "{}"), HY.source = "localstorage", delete HY.userIntent), !(!HY.token || this.instance.config.token !== HY.token || (this.loadToolbar(HY), 0))
            } catch (YY) {
              return !1
            }
          }
          _callLoadToolbar(YY) {
            const QY = Bb.ph_load_toolbar || Bb.ph_load_editor;
            !cb(QY) && Gb(QY) ? QY(YY, this.instance) : uf.warn("No toolbar load function found")
          }
          loadToolbar(YY) {
            const QY = !!(null == kQ ? void 0 : kQ.getElementById("__POSTHOG_TOOLBAR__"));
            if (!RQ || QY) return !1;
            const bY = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              lY = eH(eH({
                token: this.instance.config.token
              }, YY), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, bY ? {
                instrument: !1
              } : {});
            if (RQ.localStorage.setItem(zf, JSON.stringify(eH(eH({}, lY), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(lY);
            else if (0 === this._getToolbarState()) {
              var HY, vY;
              this._setToolbarState(1), null === (HY = Bb.__PosthogExtensions__) || void 0 === HY || null === (vY = HY.loadExternalDependency) || void 0 === vY || vY.call(HY, this.instance, "toolbar", (YY => {
                if (YY) return uf.error("[Toolbar] Failed to load", YY), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(lY)
              })), Xq(RQ, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(lY)
              }))
            }
            return !0
          }
          _loadEditor(YY) {
            return this.loadToolbar(YY)
          }
          maybeLoadEditor() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(YY, QY, bY)
          }
        }
      },
      EC = eH({
        experiments: class YY {
          get _config() {
            return this._instance.config
          }
          constructor(QY) {
            var bY = this;
            this._instance = QY, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let QY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              bY.getWebExperiments((QY => {
                YY._logInfo("retrieved web experiments from the server"), bY._flagToExperiments = new Map, QY.forEach((QY => {
                  if (QY.feature_flag_key) {
                    var lY;
                    bY._flagToExperiments && (YY._logInfo("setting flag key ", QY.feature_flag_key, " to web experiment ", QY), null === (lY = bY._flagToExperiments) || void 0 === lY || lY.set(QY.feature_flag_key, QY));
                    const HY = bY._instance.getFeatureFlag(QY.feature_flag_key);
                    Pb(HY) && QY.variants[HY] && bY._applyTransforms(QY.name, HY, QY.variants[HY].transforms)
                  } else if (QY.variants)
                    for (const HY in QY.variants) {
                      const lY = QY.variants[HY];
                      YY._matchesTestVariant(lY, bY._instance) && bY._applyTransforms(QY.name, HY, lY.transforms)
                    }
                }))
              }), QY)
            }, this._instance.onFeatureFlags((YY => {
              this.onFeatureFlags(YY)
            }))
          }
          initialize() {}
          onFeatureFlags(QY) {
            if (this._is_bot()) YY._logInfo(YC);
            else if (!this._config.disable_web_experiments) {
              if (cb(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              YY._logInfo("applying feature flags", QY), QY.forEach((YY => {
                var QY;
                if (this._flagToExperiments && (null === (QY = this._flagToExperiments) || void 0 === QY ? void 0 : QY.has(YY))) {
                  var bY;
                  const QY = this._instance.getFeatureFlag(YY),
                    lY = null === (bY = this._flagToExperiments) || void 0 === bY ? void 0 : bY.get(YY);
                  QY && (null == lY ? void 0 : lY.variants[QY]) && this._applyTransforms(lY.name, QY, lY.variants[QY].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const QY = YY.getWindowLocation();
            if (null == QY ? void 0 : QY.search) {
              const bY = tV(null == QY ? void 0 : QY.search, "__experiment_id"),
                lY = tV(null == QY ? void 0 : QY.search, "__experiment_variant");
              bY && lY && (YY._logInfo(`previewing web experiments ${bY} && ${lY}`), this.getWebExperiments((YY => {
                this._showPreviewWebExperiment(parseInt(bY), lY, YY)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(YY, QY, bY) {
            if (this._config.disable_web_experiments && !bY) return YY([]);
            const lY = this._instance.get_property("$web_experiments");
            if (lY && !QY) return YY(lY);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: QY => YY(200 === QY.statusCode && QY.json && QY.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(QY, bY, lY) {
            const HY = lY.filter((YY => YY.id === QY));
            HY && HY.length > 0 && (YY._logInfo(`Previewing web experiment [${HY[0].name}] with variant [${bY}]`), this._applyTransforms(HY[0].name, bY, HY[0].variants[bY].transforms))
          }
          static _matchesTestVariant(QY, bY) {
            return !cb(QY.conditions) && YY._matchUrlConditions(QY, bY) && YY._matchUTMConditions(QY)
          }
          static _matchUrlConditions(QY, bY) {
            var lY;
            if (cb(QY.conditions) || cb(null === (lY = QY.conditions) || void 0 === lY ? void 0 : lY.url)) return !0;
            const HY = YY.getWindowLocation();
            if (HY) {
              var vY, qY, BY;
              const YY = rB(bY, HY.href);
              return !(null === (vY = QY.conditions) || void 0 === vY ? void 0 : vY.url) || QC[null !== (qY = null === (BY = QY.conditions) || void 0 === BY ? void 0 : BY.urlMatchType) && void 0 !== qY ? qY : "icontains"](QY.conditions.url, YY)
            }
            return !1
          }
          static getWindowLocation() {
            return null == RQ ? void 0 : RQ.location
          }
          static _matchUTMConditions(YY) {
            var QY;
            if (cb(YY.conditions) || cb(null === (QY = YY.conditions) || void 0 === QY ? void 0 : QY.utm)) return !0;
            const bY = MV();
            if (bY.utm_source) {
              var lY, HY, vY, qY, BY, VY, yY, pY;
              const QY = !(null === (lY = YY.conditions) || void 0 === lY || null === (lY = lY.utm) || void 0 === lY ? void 0 : lY.utm_campaign) || (null === (HY = YY.conditions) || void 0 === HY || null === (HY = HY.utm) || void 0 === HY ? void 0 : HY.utm_campaign) == bY.utm_campaign,
                ZY = !(null === (vY = YY.conditions) || void 0 === vY || null === (vY = vY.utm) || void 0 === vY ? void 0 : vY.utm_source) || (null === (qY = YY.conditions) || void 0 === qY || null === (qY = qY.utm) || void 0 === qY ? void 0 : qY.utm_source) == bY.utm_source,
                fY = !(null === (BY = YY.conditions) || void 0 === BY || null === (BY = BY.utm) || void 0 === BY ? void 0 : BY.utm_medium) || (null === (VY = YY.conditions) || void 0 === VY || null === (VY = VY.utm) || void 0 === VY ? void 0 : VY.utm_medium) == bY.utm_medium,
                CY = !(null === (yY = YY.conditions) || void 0 === yY || null === (yY = yY.utm) || void 0 === yY ? void 0 : yY.utm_term) || (null === (pY = YY.conditions) || void 0 === pY || null === (pY = pY.utm) || void 0 === pY ? void 0 : pY.utm_term) == bY.utm_term;
              return QY && fY && CY && ZY
            }
            return !1
          }
          static _logInfo(YY) {
            for (var QY = arguments.length, bY = new Array(QY > 1 ? QY - 1 : 0), lY = 1; lY < QY; lY++) bY[lY - 1] = arguments[lY];
            Oq.info(`[WebExperiments] ${YY}`, bY)
          }
          _applyTransforms(QY, bY, lY) {
            this._is_bot() ? YY._logInfo(YC) : "control" !== bY ? lY.forEach((lY => {
              if (lY.selector) {
                var HY;
                YY._logInfo(`applying transform of variant ${bY} for experiment ${QY} `, lY);
                const vY = null === (HY = document) || void 0 === HY ? void 0 : HY.querySelectorAll(lY.selector);
                null == vY || vY.forEach((YY => {
                  const QY = YY;
                  lY.html && (QY.innerHTML = lY.html), lY.css && QY.setAttribute("style", lY.css)
                }))
              }
            })) : YY._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return JQ && this._instance ? Rp(JQ, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, wC),
      UC = {
        conversations: class {
          constructor(YY) {
            this._instance = YY, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(YY) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = YY.ok, !YY.ok) return;
            const QY = YY.config.conversations;
            cb(QY) || (db(QY) ? this._isConversationsEnabled = QY : (this._isConversationsEnabled = QY.enabled, this._remoteConfig = QY), this.loadIfEnabled())
          }
          reset() {
            var YY;
            null === (YY = this._conversationsManager) || void 0 === YY || YY.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Tq(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const YY = null == Bb ? void 0 : Bb.__PosthogExtensions__;
            if (YY && !mb(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const QY = YY.initConversations;
                  if (QY) return this._completeInitialization(QY), void(this._isInitializing = !1);
                  const bY = YY.loadExternalDependency;
                  if (!bY) return void this._handleLoadError(UQ);
                  bY(this._instance, "conversations", (QY => {
                    QY || !YY.initConversations ? this._handleLoadError("Could not load conversations script", QY) : this._completeInitialization(YY.initConversations), this._isInitializing = !1
                  }))
                } catch (YY) {
                  this._handleLoadError("Error initializing conversations", YY), this._isInitializing = !1
                }
              } else bC.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(YY) {
            if (this._remoteConfig) try {
              this._conversationsManager = YY(this._remoteConfig, this._instance), this._loadFailed = !1, bC.info("Conversations loaded successfully")
            } catch (YY) {
              this._handleLoadError("Error completing conversations initialization", YY)
            } else bC.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(YY, QY) {
            bC.error(YY, QY), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : bC.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !jb(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Tq(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : mb(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? cb(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Bb ? void 0 : Bb.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var YY, QY;
            return null !== (YY = null === (QY = this._conversationsManager) || void 0 === QY ? void 0 : QY.isVisible()) && void 0 !== YY && YY
          }
          sendMessage(YY, QY, bY) {
            var lY = this;
            return sb((function*() {
              return lY._conversationsManager ? lY._conversationsManager.sendMessage(YY, QY, bY) : (bC.warn(lC), null)
            }))()
          }
          getMessages(YY, QY) {
            var bY = this;
            return sb((function*() {
              return bY._conversationsManager ? bY._conversationsManager.getMessages(YY, QY) : (bC.warn(lC), null)
            }))()
          }
          markAsRead(YY) {
            var QY = this;
            return sb((function*() {
              return QY._conversationsManager ? QY._conversationsManager.markAsRead(YY) : (bC.warn(lC), null)
            }))()
          }
          getTickets(YY) {
            var QY = this;
            return sb((function*() {
              return QY._conversationsManager ? QY._conversationsManager.getTickets(YY) : (bC.warn(lC), null)
            }))()
          }
          requestRestoreLink(YY) {
            var QY = this;
            return sb((function*() {
              return QY._conversationsManager ? QY._conversationsManager.requestRestoreLink(YY) : (bC.warn(lC), null)
            }))()
          }
          restoreFromToken(YY) {
            var QY = this;
            return sb((function*() {
              return QY._conversationsManager ? QY._conversationsManager.restoreFromToken(YY) : (bC.warn(lC), null)
            }))()
          }
          restoreFromUrlToken() {
            var YY = this;
            return sb((function*() {
              return YY._conversationsManager ? YY._conversationsManager.restoreFromUrlToken() : (bC.warn(lC), null)
            }))()
          }
          getCurrentTicketId() {
            var YY, QY;
            return null !== (YY = null === (QY = this._conversationsManager) || void 0 === QY ? void 0 : QY.getCurrentTicketId()) && void 0 !== YY ? YY : null
          }
          getWidgetSessionId() {
            var YY, QY;
            return null !== (YY = null === (QY = this._conversationsManager) || void 0 === QY ? void 0 : QY.getWidgetSessionId()) && void 0 !== YY ? YY : null
          }
          _onIdentityChanged() {
            var YY;
            null === (YY = this._conversationsManager) || void 0 === YY || YY.setIdentity()
          }
          _onIdentityCleared() {
            var YY;
            null === (YY = this._conversationsManager) || void 0 === YY || YY.clearIdentity()
          }
        }
      },
      NC = {
        logs: class extends ZC {
          constructor(YY) {
            super({
              get() {
                var QY;
                return null == YY || null === (QY = YY.config) || void 0 === QY ? void 0 : QY.logs
              },
              captureHintKey: IY,
              get remoteConfigWillArrive() {
                var QY, bY;
                return !(null === (QY = YY._shouldDisableFlags) || void 0 === QY ? void 0 : QY.call(YY)) || !!(null === (bY = Bb._POSTHOG_REMOTE_CONFIG) || void 0 === bY || null === (bY = bY[YY.config.token]) || void 0 === bY ? void 0 : bY.config)
              }
            }, (() => function(YY) {
              var QY;
              const bY = {};
              if (bY.distinctId = YY.get_distinct_id(), YY.sessionManager) {
                const {
                  sessionId: QY,
                  windowId: lY,
                  sessionStartTimestamp: HY,
                  lastActivityTimestamp: vY
                } = YY.sessionManager.checkAndGetSessionAndWindowId(!0);
                bY.sessionId = QY, bY.windowId = lY, cb(HY) || (bY.sessionStartTimestamp = HY), cb(vY) || (bY.lastActivityTimestamp = vY)
              }
              if ((null == Bb || null === (QY = Bb.location) || void 0 === QY ? void 0 : QY.href) && (bY.currentUrl = YY.config.disable_capture_url_hashes ? pH(Bb.location.href) : Bb.location.href), YY.featureFlags) {
                const QY = YY.featureFlags.getFlags();
                QY && QY.length > 0 && (bY.activeFeatureFlags = QY)
              }
              return bY
            }(YY))), this._instance = YY, this.name = DZ, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const YY = Wq("[logs]"),
              QY = null == Bb ? void 0 : Bb.__PosthogExtensions__;
            if (!QY) return void YY.error("PostHog Extensions not found.");
            const bY = QY.loadExternalDependency;
            if (bY) return YY => {
              bY(this._instance, "logs", (bY => {
                const lY = QY.logs;
                YY(bY, (null == lY ? void 0 : lY.initializeLogs) ? {
                  initialize: YY => lY.initializeLogs(YY),
                  replay(YY, QY) {
                    var bY;
                    return null === (bY = lY.replayConsoleBuffer) || void 0 === bY ? void 0 : bY.call(lY, YY, QY)
                  }
                } : void 0)
              }))
            };
            YY.error(UQ)
          }
        }
      },
      IC = {
        metrics: class {
          constructor(YY) {
            this._instance = YY, this._logger = Wq("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var YY;
            if (this._disposed) return;
            const QY = !!(null === (YY = this._instance.config.metrics) || void 0 === YY ? void 0 : YY.network);
            QY && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (YY => {
              let QY = !0;
              const bY = () => QY ? (YY => {
                  var QY;
                  const bY = null === (QY = YY.config.metrics) || void 0 === QY ? void 0 : QY.network;
                  return !0 === bY ? {} : bY || void 0
                })(YY) : void 0,
                lY = DC(YY, bY),
                HY = GC(YY, bY);
              return () => {
                QY = !1, lY(), HY()
              }
            })(this._instance) : !QY && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var YY;
            const QY = null === (YY = this._instance) || void 0 === YY || null === (YY = YY.config) || void 0 === YY ? void 0 : YY.metrics;
            var bY;
            return this._core && this._resolvedFrom === QY || (null === (bY = this._core) || void 0 === bY || bY.reset(), this._resolvedFrom = QY, this._core = new iq(this._createHost(), function(YY) {
              var QY, bY, lY, HY, vY;
              const qY = null == YY ? void 0 : YY.resourceAttributes;
              return {
                serviceName: null !== (QY = null == qY ? void 0 : qY["service.name"]) && void 0 !== QY ? QY : null == YY ? void 0 : YY.serviceName,
                serviceVersion: null !== (bY = null == qY ? void 0 : qY["service.version"]) && void 0 !== bY ? bY : null == YY ? void 0 : YY.serviceVersion,
                environment: null !== (lY = null == qY ? void 0 : qY["deployment.environment"]) && void 0 !== lY ? lY : null == YY ? void 0 : YY.environment,
                resourceAttributes: qY,
                beforeSend: null == YY ? void 0 : YY.beforeSend,
                flushIntervalMs: null !== (HY = null == YY ? void 0 : YY.flushIntervalMs) && void 0 !== HY ? HY : 1e4,
                maxSeriesPerFlush: null !== (vY = null == YY ? void 0 : YY.maxSeriesPerFlush) && void 0 !== vY ? vY : 1e3
              }
            }(QY), this._logger)), this._core
          }
          count(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              bY = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(YY, QY, bY)
          }
          gauge(YY, QY, bY) {
            this._getCore().gauge(YY, QY, bY)
          }
          histogram(YY, QY, bY) {
            this._getCore().histogram(YY, QY, bY)
          }
          flush(YY) {
            if (!this._core) return Promise.resolve();
            if (YY) {
              const QY = this._core.drainWindow();
              return QY && this._sendMetricsBatch(QY, YY), Promise.resolve()
            }
            return this._core.flush().catch((YY => this._logger.error("PostHog metrics flush failed:", YY)))
          }
          reset() {
            var YY;
            null === (YY = this._core) || void 0 === YY || YY.reset()
          }
          dispose() {
            var YY, QY;
            this._disposed = !0, null === (YY = this._stopNetworkMetrics) || void 0 === YY || YY.call(this), this._stopNetworkMetrics = void 0, null === (QY = this._core) || void 0 === QY || QY.reset()
          }
          _createHost() {
            const YY = this._instance,
              QY = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !YY.is_capturing()
              },
              _sendMetricsBatch: YY => QY._sendMetricsBatch(YY),
              getLibraryId: () => vY.LIB_NAME,
              getLibraryVersion: () => vY.LIB_VERSION
            }
          }
          _sendMetricsBatch(YY, QY) {
            return new Promise((bY => {
              let lY = !1;
              const HY = YY => {
                  lY || (lY = !0, clearTimeout(vY), bY(YY))
                },
                vY = setTimeout((() => HY({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(eH(eH({
                method: "POST",
                url: this._metricsUrl(),
                data: YY,
                compression: "best-available",
                batchKey: "metrics"
              }, QY && {
                transport: QY
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(YY) {
                  const QY = YY.statusCode;
                  if (QY >= 200 && 300 > QY) HY({
                    kind: "ok"
                  });
                  else if (413 === QY) HY({
                    kind: "too-large"
                  });
                  else if (0 !== QY && 408 !== QY && 429 !== QY && 500 > QY) HY({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${QY}`)
                  });
                  else {
                    var bY;
                    HY({
                      kind: "retry-later",
                      error: null !== (bY = YY.error) && void 0 !== bY ? bY : new Error(`metrics request failed with status ${QY}`)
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
      sC = {
        webMCP: class {
          constructor(YY) {
            this._instance = YY, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const YY = null == kQ ? void 0 : kQ.modelContext;
            if (!YY || !Gb(YY.registerTool)) return;
            const QY = AC.get(YY);
            if (QY) return QY.instances.add(this._instance), void(this._isPatched = !0);
            const bY = {
                instances: new Set([this._instance])
              },
              lY = YY.registerTool,
              HY = this;
            bf(YY, "registerTool", (YY => {
              const QY = YY;
              return function(YY) {
                let lY = YY;
                for (var vY = arguments.length, qY = new Array(vY > 1 ? vY - 1 : 0), BY = 1; BY < vY; BY++) qY[BY - 1] = arguments[BY];
                try {
                  lY = HY._wrapTool(YY, bY)
                } catch (bY) {
                  return QY.call(this, YY, ...qY)
                }
                return QY.call(this, lY, ...qY)
              }
            })), YY.registerTool !== lY && (AC.set(YY, bY), this._isPatched = !0)
          }
          _wrapTool(YY, QY) {
            if (!YY || !Gb(YY.execute)) return YY;
            const bY = YY.execute,
              lY = this,
              {
                tool: HY,
                injected: vY
              } = function(YY, QY) {
                const bY = {
                    intent: !1,
                    model: !1
                  },
                  lY = YY.inputSchema;
                if (! function(YY) {
                    return !!mb(YY) || Ab(YY) && Object.keys(YY).every((YY => LC.has(YY) || YY.startsWith("x-"))) && !0 !== YY.additionalProperties && !Ab(YY.additionalProperties) && (!YY.type || "object" === YY.type) && (!YY.properties || Ab(YY.properties)) && (!YY.required || Db(YY.required))
                  }(lY)) return {
                  tool: jC(YY),
                  injected: bY
                };
                const HY = (null == lY ? void 0 : lY.properties) || {},
                  vY = YY => rC(HY, YY) || Db(null == lY ? void 0 : lY.required) && lY.required.includes(YY);
                if (bY.intent = QY.intent && !vY("context"), bY.model = QY.model && !vY("llm_model"), !bY.intent && !bY.model) return {
                  tool: jC(YY),
                  injected: bY
                };
                const qY = eH({}, HY),
                  BY = Db(null == lY ? void 0 : lY.required) ? [...lY.required] : [];
                return bY.intent && (qY.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, BY.includes("context") || BY.push("context")), bY.model && (qY.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, BY.includes("llm_model") || BY.push("llm_model")), {
                  tool: jC(YY, eH(eH({}, lY), {}, {
                    type: (null == lY ? void 0 : lY.type) || "object",
                    properties: qY,
                    required: BY
                  })),
                  injected: bY
                }
              }(YY, function(YY) {
                const QY = {
                  intent: !1,
                  model: !1
                };
                for (const bY of YY.instances) {
                  const YY = PC(bY.config.capture_webmcp);
                  QY.intent || (QY.intent = !0 === (null == YY ? void 0 : YY.intent)), QY.model || (QY.model = !0 === (null == YY ? void 0 : YY.model))
                }
                return QY
              }(QY));
            return Object.defineProperty(HY, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var qY = arguments.length, BY = new Array(qY), VY = 0; VY < qY; VY++) BY[VY] = arguments[VY];
                const yY = new Date,
                  pY = function(YY, QY) {
                    if (!Ab(YY)) return {};
                    try {
                      const bY = QY.intent ? cC(YY.context, 2048, !0) : void 0,
                        lY = QY.model ? cC(YY.llm_model, 256) : void 0;
                      return eH(eH({}, bY && "{}" !== bY ? {
                        intent: bY
                      } : {}), lY && "unknown" !== lY.toLowerCase() ? {
                        model: lY
                      } : {})
                    } catch (YY) {
                      return {}
                    }
                  }(BY[0], vY),
                  ZY = function(YY, QY) {
                    const bY = YY[0];
                    if (!Ab(bY)) return YY;
                    try {
                      const lY = QY.intent && rC(bY, "context"),
                        HY = QY.model && rC(bY, "llm_model");
                      if (!lY && !HY) return YY;
                      const vY = eH({}, bY);
                      return lY && delete vY.context, HY && delete vY.llm_model, [vY, ...YY.slice(1)]
                    } catch (QY) {
                      return YY
                    }
                  }(BY, vY);
                let fY;
                try {
                  fY = bY.apply(this === HY ? YY : this, ZY)
                } catch (YY) {
                  throw lY._captureToolCall(QY, HY, yY, !0, pY), YY
                }
                return (CY = fY) && "function" == typeof CY.then ? Promise.resolve(fY).then((YY => (lY._captureToolCall(QY, HY, yY, hC(YY), pY), YY)), (YY => {
                  throw lY._captureToolCall(QY, HY, yY, !0, pY), YY
                })) : (lY._captureToolCall(QY, HY, yY, hC(fY), pY), fY);
                var CY
              }
            }), HY
          }
          _captureToolCall(YY, QY, bY, lY, HY) {
            const vY = Date.now() - bY.getTime();
            for (const qY of YY.instances) {
              const BY = PC(qY.config.capture_webmcp);
              if (BY) try {
                qY.capture("$mcp_tool_call", eH(eH({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: QY.name,
                  $mcp_resource_name: QY.name,
                  $mcp_tool_description: QY.description,
                  $mcp_server_name: null == Yb ? void 0 : Yb.hostname,
                  $mcp_duration_ms: vY,
                  $mcp_is_error: lY
                }, BY.intent && HY.intent ? {
                  $mcp_intent: HY.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), BY.model && HY.model ? {
                  $mcp_llm_model: HY.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: bY
                })
              } catch (YY) {
                continue
              }
            }
          }
        }
      };
    nZ.__defaultExtensionClasses = eH({}, eH(eH(eH(eH(eH(eH(eH(eH(eH(eH(eH(eH(eH(eH({}, wC), dC), gC), zC), iC), uC), WC), OC), tC), EC), UC), NC), IC), sC));
    const nC = function() {
      vY.SDK_DIST_CHANNEL = "npm";
      const YY = mZ[tZ] = new nZ;
      return function() {
        function YY() {
          YY.done || (YY.done = !0, Wp = !1, Eq(mZ, (function(YY) {
            YY._dom_loaded()
          })))
        }(null == kQ ? void 0 : kQ.addEventListener) ? "complete" === kQ.readyState ? YY() : Xq(kQ, "DOMContentLoaded", YY, {
          capture: !1
        }): RQ && Oq.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), YY
    }()
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);