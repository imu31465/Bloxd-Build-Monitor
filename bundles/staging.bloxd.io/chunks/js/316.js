export const id = 316;
export const ids = [316];
export const modules = {
  41910: (pp, op, gp) => {
    gp.d(op, {
      c: () => rB,
      e: () => xj
    });
    const Zp = "0.9.4",
      Tp = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Zp
      };
    var zp = Tp;
    const Op = "$early_access_features",
      Dp = "$active_feature_flags",
      ap = "$feature_flag_details",
      Bp = "$feature_flag_errors",
      Ip = "$feature_flag_evaluated_at",
      lp = "$feature_flag_request_id",
      bp = "$minimal_flag_called_events",
      jp = "$enabled_feature_flags",
      qp = "$stored_group_properties",
      Cp = "$stored_person_properties",
      ip = "$flag_call_reported",
      Up = "$flag_call_reported_session_id",
      rp = "$feature_flag_payloads",
      dp = "$override_feature_flags",
      Vp = "$override_feature_flag_payloads",
      vp = "visibilitychange",
      Sp = "$people_distinct_id",
      Rp = "distinct_id",
      Fp = "$device_id",
      Ap = "$device_model",
      yp = "__alias",
      sp = "__cmpns",
      Jp = "$fbc",
      Lp = "$fbc_persistence",
      kp = "$fbp",
      Mp = "$fbp_persistence",
      np = "__timers",
      Xp = "$autocapture_disabled_server_side",
      mp = "$heatmaps_enabled_server_side",
      Wp = "$exception_capture_enabled_server_side",
      cp = "$error_tracking_suppression_rules",
      Gp = "$error_tracking_capture_extension_exceptions",
      wp = "$web_vitals_enabled_server_side",
      Pp = "$dead_clicks_enabled_server_side",
      Hp = "$product_tours_enabled_server_side",
      Yp = "$logs_capture_enabled_server_side",
      xp = "$web_vitals_allowed_metrics",
      Qp = "$session_recording_remote_config",
      Ep = "$session_recording_enabled_server_side",
      hp = "$replay_sample_rate",
      tp = "$replay_override_sampling",
      ep = "$replay_override_linked_flag",
      fp = "$replay_override_url_trigger",
      Kp = "$replay_override_event_trigger",
      Np = "$sesid",
      po = "$session_is_sampled",
      oo = "$session_past_minimum_duration",
      go = "$session_recording_url_trigger_activated_session",
      Zo = "$session_recording_event_trigger_activated_session",
      To = "$debug_first_full_snapshot_timestamp",
      zo = "$sess_rec_flush_size",
      Oo = "$groups",
      Do = "$surveys",
      ao = "$surveys_loaded_at",
      Bo = "$surveys_activated",
      Io = "$surveys_activated_session",
      bo = "$surveys_activated_timestamps",
      jo = "ph_product_tours",
      qo = "$product_tours_activated",
      Co = "$product_tours_activated_session",
      io = "$conversations_widget_session_id",
      Uo = "$conversations_ticket_id",
      ro = "$conversations_widget_state",
      Vo = "$conversations_user_traits",
      vo = "$user_state",
      So = "$client_session_props",
      Ro = "$capture_rate_limit",
      Fo = "$initial_campaign_params",
      Ao = "$initial_referrer_info",
      yo = "$initial_person_info",
      so = "$epp",
      Jo = "$posthog_cookieless",
      Lo = "$cookieless_mode",
      ko = "$sdk_debug_extensions_init_method",
      Mo = "$sdk_debug_extensions_init_time_ms",
      no = "$sdk_debug_recording_script_not_loaded",
      Xo = "$sdk_debug_replay_stale_config",
      mo = "$sdk_debug_replay_event_trigger_status",
      Wo = "$sdk_debug_replay_linked_flag_trigger_status",
      co = "$sdk_debug_replay_matched_recording_trigger_groups",
      Go = "$sdk_debug_replay_pending_trigger_conditions",
      wo = "$sdk_debug_replay_remote_trigger_matching_config",
      Po = "$sdk_debug_replay_trigger_groups_count",
      Ho = "$sdk_debug_replay_url_trigger_status",
      uo = "$session_recording_start_reason",
      Yo = "PostHog loadExternalDependency extension not found.",
      xo = "anonymous",
      Qo = "identified",
      Eo = "identified_only",
      ho = "beforeunload",
      to = "$pageview",
      eo = "$pageleave",
      fo = "$identify",
      Ko = "$groupidentify",
      No = "u" > typeof window ? window : void 0,
      pg = "u" > typeof globalThis ? globalThis : No,
      og = null == pg ? void 0 : pg.navigator,
      gg = null == pg ? void 0 : pg.document,
      Zg = null == pg ? void 0 : pg.location,
      Tg = null == pg ? void 0 : pg.fetch,
      zg = (null == pg ? void 0 : pg.XMLHttpRequest) && "withCredentials" in new pg.XMLHttpRequest ? pg.XMLHttpRequest : void 0,
      Og = null == pg ? void 0 : pg.AbortController,
      Dg = null == pg ? void 0 : pg.CompressionStream,
      ag = null == og ? void 0 : og.userAgent,
      Bg = "undefined" != typeof globalThis ? globalThis : No;
    Bg && "undefined" == typeof self && (Bg.self = Bg), Bg && "undefined" == typeof File && (Bg.File = function() {});
    const Ig = null != No ? No : {};
    var lg = function(pp) {
        return pp.AnonymousId = "anonymous_id", pp.DistinctId = "distinct_id", pp.Props = "props", pp.EnablePersonProcessing = "enable_person_processing", pp.PersonMode = "person_mode", pp.FeatureFlagDetails = "feature_flag_details", pp.FeatureFlags = "feature_flags", pp.FeatureFlagPayloads = "feature_flag_payloads", pp.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", pp.BootstrapFeatureFlags = "bootstrap_feature_flags", pp.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", pp.OverrideFeatureFlags = "override_feature_flags", pp.Queue = "queue", pp.AiQueue = "ai_queue", pp.AiCaptureQueue = "ai_capture_queue", pp.LogsQueue = "logs_queue", pp.OptedOut = "opted_out", pp.SessionId = "session_id", pp.SessionStartTimestamp = "session_start_timestamp", pp.SessionLastTimestamp = "session_timestamp", pp.PersonProperties = "person_properties", pp.GroupProperties = "group_properties", pp.InstalledAppBuild = "installed_app_build", pp.InstalledAppVersion = "installed_app_version", pp.SessionReplay = "session_replay", pp.PushRegistered = "push_registered", pp.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", pp.SurveyLastSeenDate = "survey_last_seen_date", pp.SurveysInProgress = "surveys_in_progress", pp.SurveysSeen = "surveys_seen", pp.Surveys = "surveys", pp.RemoteConfig = "remote_config", pp.FlagsEndpointWasHit = "flags_endpoint_was_hit", pp.DeviceId = "device_id", pp
      }({}),
      bg = function(pp) {
        return pp.GZipJS = "gzip-js", pp.Base64 = "base64", pp
      }({});
    const jg = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      qg = ["token"];

    function Cg(pp, op) {
      return -1 !== pp.indexOf(op)
    }
    const ig = function(pp) {
        return pp.trim()
      },
      Ug = function(pp) {
        return pp.replace(/^\$/, "")
      };

    function rg(pp) {
      var op;
      const gp = [];
      return null !== (op = JSON.stringify(pp, (function(pp, op) {
        if ("bigint" == typeof op) return op.toString();
        if ("function" != typeof op && "symbol" != typeof op) {
          if (op instanceof Error) return {
            name: op.name,
            message: op.message,
            stack: op.stack
          };
          if (op && "object" == typeof op) {
            for (; gp.length > 0 && gp[gp.length - 1] !== this;) gp.pop();
            if (gp.includes(op)) return "[Circular]";
            gp.push(op)
          }
          return op
        }
      }))) && void 0 !== op ? op : "null"
    }
    const dg = Object.prototype,
      Vg = dg.hasOwnProperty,
      vg = dg.toString,
      Sg = Array.isArray || function(pp) {
        return "[object Array]" === vg.call(pp)
      },
      Rg = pp => "function" == typeof pp,
      Fg = pp => pp === Object(pp) && !Sg(pp),
      Ag = pp => {
        if (Fg(pp)) {
          for (const op in pp)
            if (Vg.call(pp, op)) return !1;
          return !0
        }
        return !1
      },
      yg = pp => void 0 === pp,
      sg = pp => "[object String]" == vg.call(pp),
      Jg = pp => sg(pp) && 0 === pp.trim().length,
      Lg = pp => null === pp,
      kg = pp => yg(pp) || Lg(pp),
      Mg = pp => "[object Number]" == vg.call(pp) && pp == pp,
      ng = pp => Mg(pp) && pp > 0,
      Xg = pp => "[object Boolean]" === vg.call(pp),
      mg = pp => Cg(jg, pp),
      Wg = pp => Cg(qg, pp);

    function cg(pp) {
      return null === pp || "object" != typeof pp
    }

    function Gg(pp, op) {
      return {}.toString.call(pp) === `[object ${op}]`
    }

    function wg(pp) {
      switch ({}.toString.call(pp)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return Hg(pp, Error)
      }
    }

    function Pg(pp) {
      return "u" > typeof Event && Hg(pp, Event)
    }

    function Hg(pp, op) {
      try {
        return pp instanceof op
      } catch (pp) {
        return !1
      }
    }
    const ug = [!0, "true", 1, "1", "yes"],
      Yg = pp => Cg(ug, pp),
      xg = [!1, "false", 0, "0", "no"];

    function Qg(pp, op, gp, Zp, Tp, zp, Op) {
      try {
        var Dp = pp[zp](Op),
          ap = Dp.value
      } catch (pp) {
        return void gp(pp)
      }
      Dp.done ? op(ap) : Promise.resolve(ap).then(Zp, Tp)
    }

    function Eg(pp) {
      return function() {
        var op = this,
          gp = arguments;
        return new Promise((function(Zp, Tp) {
          var zp = pp.apply(op, gp);

          function Op(pp) {
            Qg(zp, Zp, Tp, Op, Dp, "next", pp)
          }

          function Dp(pp) {
            Qg(zp, Zp, Tp, Op, Dp, "throw", pp)
          }
          Op(void 0)
        }))
      }
    }
    const hg = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      tg = new Map,
      eg = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!pp) return !1;
        const gp = function(pp, op) {
            let gp = "";
            for (let Zp = 0; op.length > Zp; Zp++) {
              const pp = op[Zp];
              gp += pp.length + ":" + pp
            }
            return pp.length + ":" + pp + "|" + op.length + ":" + gp
          }(pp, op),
          Zp = tg.get(gp);
        if (void 0 !== Zp) return Zp;
        const Tp = pp.toLowerCase(),
          zp = hg.concat(op).some((pp => -1 !== Tp.indexOf(pp.toLowerCase())));
        return 256 > tg.size || tg.clear(), tg.set(gp, zp), zp
      };

    function fg(pp, op, gp, Zp, Tp) {
      return op > gp && (Zp.warn("min cannot be greater than max."), op = gp), Mg(pp) ? pp > gp ? (Zp.warn(" cannot be  greater than max: " + gp + ". Using max value instead."), gp) : op > pp ? (Zp.warn(" cannot be less than min: " + op + ". Using min value instead."), op) : pp : (Zp.warn(" must be a number. using max or fallback. max: " + gp + ", fallback: " + Tp), fg(null != Tp ? Tp : gp, op, gp, Zp))
    }
    var Kg = class {
      constructor(pp) {
        this._buckets = {}, this._onBucketRateLimited = pp._onBucketRateLimited, this._bucketSize = fg(pp.bucketSize, 0, 100, pp._logger), this._refillRate = fg(pp.refillRate, 0, this._bucketSize, pp._logger), this._refillInterval = fg(pp.refillInterval, 0, 864e5, pp._logger)
      }
      _applyRefill(pp, op) {
        const gp = Math.floor((op - pp.lastAccess) / this._refillInterval);
        gp > 0 && (pp.tokens = Math.min(pp.tokens + gp * this._refillRate, this._bucketSize), pp.lastAccess = pp.lastAccess + gp * this._refillInterval)
      }
      consumeRateLimit(pp) {
        var op;
        const gp = Date.now(),
          Zp = String(pp);
        let Tp = this._buckets[Zp];
        return Tp ? this._applyRefill(Tp, gp) : (Tp = {
          tokens: this._bucketSize,
          lastAccess: gp
        }, this._buckets[Zp] = Tp), 0 === Tp.tokens || (Tp.tokens--, 0 === Tp.tokens && (null === (op = this._onBucketRateLimited) || void 0 === op || op.call(this, pp)), 0 === Tp.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Ng = "Mobile",
      pZ = "Android",
      oZ = "Tablet",
      gZ = "Android Tablet",
      ZZ = "iPad",
      TZ = "Apple Watch",
      zZ = "Safari",
      OZ = "BlackBerry",
      DZ = "Samsung Internet",
      aZ = "Chrome",
      BZ = "Chrome iOS",
      IZ = "Internet Explorer",
      lZ = "Internet Explorer Mobile",
      bZ = "Opera",
      jZ = "Microsoft Edge",
      qZ = "Firefox",
      CZ = "Firefox iOS",
      iZ = "Nintendo",
      UZ = "PlayStation",
      rZ = "Xbox",
      dZ = "Android Mobile",
      VZ = "Mobile Safari",
      vZ = "Windows",
      SZ = "Windows Phone",
      RZ = "Nokia",
      FZ = "Ouya",
      AZ = "Generic " + Ng.toLowerCase(),
      yZ = "Generic " + oZ.toLowerCase(),
      sZ = "Konqueror",
      JZ = "Oculus Browser",
      LZ = "Vivaldi",
      kZ = "Yandex",
      MZ = "Whale",
      nZ = "DuckDuckGo",
      XZ = "Pale Moon",
      mZ = "Waterfox",
      WZ = "Brave",
      cZ = "Claude",
      GZ = "Codex",
      wZ = "ChatGPT",
      PZ = "Google Search App",
      HZ = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      uZ = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      YZ = new RegExp(rZ, "i"),
      xZ = new RegExp("PlayStation \\w+", "i"),
      QZ = new RegExp("Nintendo \\w+", "i"),
      EZ = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      hZ = {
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
      tZ = function(pp, op, gp, Zp) {
        op = op || "";
        const Tp = function(pp) {
          return (null == pp ? void 0 : pp.brave) ? WZ : null
        }(gp);
        return Tp || ((null == Zp ? void 0 : Zp.detectGoogleSearchApp) && Cg(pp, "GSA/") ? PZ : Cg(pp, " OPR/") && Cg(pp, "Mini") ? "Opera Mini" : Cg(pp, " OPR/") ? bZ : EZ.test(pp) ? OZ : Cg(pp, "IEMobile") || Cg(pp, "WPDesktop") ? lZ : Cg(pp, "OculusBrowser") ? JZ : Cg(pp, "SamsungBrowser") ? DZ : Cg(pp, "Edge") || Cg(pp, "Edg/") ? jZ : Cg(pp, "Vivaldi/") ? LZ : Cg(pp, "YaBrowser/") ? kZ : Cg(pp, "Whale/") ? MZ : Cg(pp, "DuckDuckGo/") || Cg(pp, "Ddg/") ? nZ : Cg(pp, "Claude/") ? cZ : Cg(pp, "Codex/") ? GZ : Cg(pp, "ChatGPT/") ? wZ : Cg(pp, "FBIOS") ? "Facebook Mobile" : Cg(pp, "UCWEB") || Cg(pp, "UCBrowser") ? "UC Browser" : Cg(pp, "CriOS") ? BZ : Cg(pp, "CrMo") || Cg(pp, aZ) ? aZ : Cg(pp, pZ) && Cg(pp, zZ) ? dZ : Cg(pp, "FxiOS") ? CZ : Cg(pp.toLowerCase(), sZ.toLowerCase()) ? sZ : Cg(pp, "Brave/") ? WZ : ((pp, op) => op && Cg(op, "Apple") || function(pp) {
          return Cg(pp, zZ) && !Cg(pp, aZ) && !Cg(pp, pZ)
        }(pp))(pp, op) ? Cg(pp, Ng) ? VZ : zZ : Cg(pp, "PaleMoon/") ? XZ : Cg(pp, "Waterfox/") ? mZ : Cg(pp, qZ) ? qZ : Cg(pp, "MSIE") || Cg(pp, "Trident/") ? IZ : Cg(pp, "Gecko") ? qZ : "")
      },
      eZ = {
        [lZ]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [jZ]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [aZ]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [BZ]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [zZ]: [HZ],
        [VZ]: [HZ],
        [bZ]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [qZ]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [CZ]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [sZ]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [OZ]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), HZ],
        [dZ]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [DZ]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [JZ]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [LZ]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [kZ]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [MZ]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [WZ]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [cZ]: [uZ],
        [GZ]: [uZ],
        [wZ]: [uZ],
        [nZ]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [XZ]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [mZ]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [PZ]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [IZ]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      fZ = function(pp, op, gp, Zp) {
        const Tp = tZ(pp, op, gp, Zp),
          zp = eZ[Tp];
        if (yg(zp)) return null;
        for (let Op = 0; zp.length > Op; Op++) {
          const op = pp.match(zp[Op]);
          if (op) return parseFloat(op[op.length - 2])
        }
        return null
      },
      KZ = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), pp => [rZ, pp && pp[1] || ""]],
        [new RegExp(iZ, "i"), [iZ, ""]],
        [new RegExp(UZ, "i"), [UZ, ""]],
        [EZ, [OZ, ""]],
        [new RegExp(vZ, "i"), (pp, op) => {
          if (/Phone/.test(op) || /WPDesktop/.test(op)) return [SZ, ""];
          if (new RegExp(Ng).test(op) && !/IEMobile\b/.test(op)) return ["Windows Mobile", ""];
          const gp = /Windows NT ([0-9.]+)/i.exec(op);
          if (gp && gp[1]) {
            let pp = hZ[gp[1]] || "";
            return /arm/i.test(op) && (pp = "RT"), [vZ, pp]
          }
          return [vZ, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, pp => pp && pp[3] ? ["iOS", [pp[3], pp[4], pp[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, pp => {
          let op = "";
          return pp && pp.length >= 3 && (op = yg(pp[2]) ? pp[3] : pp[2]), ["watchOS", op]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), pp => pp && pp[2] ? [pZ, [pp[2], pp[3], pp[4] || "0"].join(".")] : [pZ, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, pp => {
          const op = ["Mac OS X", ""];
          return pp && pp[1] && (op[1] = [pp[1], pp[2], pp[3] || "0"].join(".")), op
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      NZ = function(pp) {
        for (let op = 0; KZ.length > op; op++) {
          const [gp, Zp] = KZ[op], Tp = gp.exec(pp), zp = Tp && (Rg(Zp) ? Zp(Tp, pp) : Zp);
          if (zp) return zp
        }
        return ["", ""]
      },
      pT = function(pp) {
        return QZ.test(pp) ? iZ : xZ.test(pp) ? UZ : YZ.test(pp) ? rZ : new RegExp(FZ, "i").test(pp) ? FZ : new RegExp("(Windows Phone|WPDesktop)", "i").test(pp) ? SZ : /iPad/.test(pp) ? ZZ : /iPod/.test(pp) ? "iPod Touch" : /iPhone/.test(pp) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(pp) ? TZ : EZ.test(pp) ? OZ : /(kobo)\s(ereader|touch)/i.test(pp) ? "Kobo" : new RegExp(RZ, "i").test(pp) ? RZ : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(pp) || /(kf[a-z]+)( bui|\)).+silk\//i.test(pp) ? "Kindle Fire" : /(Android|ZTE)/i.test(pp) ? new RegExp(Ng).test(pp) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(pp) || /pixel[\daxl ]{1,6}/i.test(pp) && !/pixel c/i.test(pp) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(pp) || /lmy47v/i.test(pp) && !/QTAQZ3/i.test(pp) ? pZ : gZ : new RegExp("(pda|Mobile)", "i").test(pp) ? AZ : new RegExp(oZ, "i").test(pp) && !new RegExp("Tablet pc", "i").test(pp) ? yZ : ""
      },
      oT = function(pp, op) {
        var gp;
        const Zp = pT(pp);
        return Zp === ZZ || Zp === gZ || "Kobo" === Zp || "Kindle Fire" === Zp || Zp === yZ ? oZ : Zp === iZ || Zp === rZ || Zp === UZ || Zp === FZ ? "Console" : Zp === TZ ? "Wearable" : Zp ? Ng : "Android" === (null == op ? void 0 : op.userAgentDataPlatform) && (null !== (gp = null == op ? void 0 : op.maxTouchPoints) && void 0 !== gp ? gp : 0) > 0 ? 600 > Math.min(null !== (Tp = null == op ? void 0 : op.screenWidth) && void 0 !== Tp ? Tp : 0, null !== (zp = null == op ? void 0 : op.screenHeight) && void 0 !== zp ? zp : 0) / (null !== (Op = null == op ? void 0 : op.devicePixelRatio) && void 0 !== Op ? Op : 1) ? Ng : oZ : "Desktop";
        var Tp, zp, Op
      },
      gT = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      ZT = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", gT],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", gT],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", gT],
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
      TT = "[Truncated]",
      zT = "[Unserializable]";

    function OT(pp) {
      let op = "";
      for (let gp = 0; pp.length > gp; gp++) {
        const Zp = pp.charCodeAt(gp);
        if (55296 > Zp || Zp > 56319) op += 56320 > Zp || Zp > 57343 ? pp[gp] : "\ufffd";
        else {
          const Zp = pp.charCodeAt(gp + 1);
          56320 > Zp || Zp > 57343 ? op += "\ufffd" : (op += pp[gp] + pp[gp + 1], gp++)
        }
      }
      return op
    }

    function DT(pp, op) {
      if (!op) return pp;
      let gp = [];
      try {
        gp = Object.keys(op)
      } catch (pp) {
        gp = []
      }
      for (const Zp of gp) {
        let gp;
        try {
          gp = op[Zp]
        } catch (pp) {
          gp = zT
        }
        Object.defineProperty(pp, Zp, {
          value: gp,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return pp
    }
    Date, Date;
    const aT = 3e5;
    var BT = class {
      record(pp) {
        if ("too-large" === pp.kind) return;
        if ("retry-later" !== pp.kind) return void this.reset();
        if (!pp.retryAfterMs) return;
        const op = this.isOpen(),
          gp = Date.now(),
          Zp = Math.min(pp.retryAfterMs, aT);
        if (!op) return this._installedAt = gp, void(this._until = gp + Zp);
        this._until = Math.max(this._until, Math.min(gp + Zp, this._installedAt + aT))
      }
      remainingMs() {
        const pp = Date.now();
        if (this._installedAt - 5e3 > pp) return this.reset(), 0;
        const op = Math.min(aT, Math.max(0, this._until - pp));
        return 0 === op && this.reset(), op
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
    const IT = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function lT(pp, op) {
      return "string" == typeof(gp = pp) && IT.test(gp) ? pp : op();
      var gp
    }

    function bT(pp, op) {
      const gp = new Error(op);
      try {
        Object.defineProperty(gp, "name", {
          value: pp,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (pp) {}
      return gp
    }

    function jT(pp) {
      return pp ? pp.split("#")[0] : pp
    }

    function qT(pp) {
      try {
        return pp()
      } catch (pp) {
        return
      }
    }

    function CT(pp, op) {
      const gp = setTimeout(pp, op);
      return null != gp && gp.unref && (null == gp || gp.unref()), gp
    }

    function iT(pp, op, gp) {
      return UT.apply(this, arguments)
    }

    function UT() {
      return (UT = Eg((function*(pp, op, gp) {
        let Zp;
        try {
          return yield Promise.race([pp, new Promise(((pp, Tp) => {
            Zp = CT((() => {
              try {
                null == gp || gp(), pp()
              } catch (pp) {
                Tp(pp)
              }
            }), op)
          }))])
        } finally {
          clearTimeout(Zp)
        }
      }))).apply(this, arguments)
    }

    function rT(pp) {
      return rT = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
        return typeof pp
      } : function(pp) {
        return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
      }, rT(pp)
    }

    function dT(pp, op, gp) {
      return (op = function(pp) {
        var op = function(pp) {
          if ("object" != rT(pp) || !pp) return pp;
          var op = pp[Symbol.toPrimitive];
          if (void 0 !== op) {
            var gp = op.call(pp, "string");
            if ("object" != rT(gp)) return gp;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(pp)
        }(pp);
        return "symbol" == rT(op) ? op : op + ""
      }(op)) in pp ? Object.defineProperty(pp, op, {
        value: gp,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : pp[op] = gp, pp
    }

    function VT(pp, op) {
      var gp = Object.keys(pp);
      if (Object.getOwnPropertySymbols) {
        var Zp = Object.getOwnPropertySymbols(pp);
        op && (Zp = Zp.filter((function(op) {
          return Object.getOwnPropertyDescriptor(pp, op).enumerable
        }))), gp.push.apply(gp, Zp)
      }
      return gp
    }

    function vT(pp) {
      for (var op = 1; arguments.length > op; op++) {
        var gp = null != arguments[op] ? arguments[op] : {};
        op % 2 ? VT(Object(gp), !0).forEach((function(op) {
          dT(pp, op, gp[op])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : VT(Object(gp)).forEach((function(op) {
          Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
        }))
      }
      return pp
    }
    let ST, RT, FT, AT;

    function yT(pp) {
      var op;
      const gp = globalThis._posthogChunkIds,
        Zp = globalThis._debugIds;
      if (!gp && !Zp) return;
      const Tp = gp ? Object.keys(gp) : [],
        zp = Zp ? Object.keys(Zp) : [];
      if (AT && sT(gp, Tp, RT) && sT(Zp, zp, FT)) return AT;
      RT = gp ? vT({}, gp) : void 0, FT = Zp ? vT({}, Zp) : void 0, AT = {}, null !== (op = ST) && void 0 !== op || (ST = {});
      const Op = (op, gp) => {
        for (const Tp of op) {
          const op = gp[Tp];
          if (!op) continue;
          const zp = null == ST ? void 0 : ST[Tp];
          if (zp) {
            AT[zp] = op;
            continue
          }
          const Op = pp(Tp);
          for (let pp = Op.length - 1; pp >= 0; pp--) {
            var Zp;
            const gp = null === (Zp = Op[pp]) || void 0 === Zp ? void 0 : Zp.filename;
            if (gp) {
              AT[gp] = op, ST[Tp] = gp;
              break
            }
          }
        }
      };
      return Zp && Op(zp, Zp), gp && Op(Tp, gp), AT
    }

    function sT(pp, op, gp) {
      return pp && gp ? op.length === Object.keys(gp).length && op.every((op => pp[op] === gp[op])) : pp === gp
    }
    var JT = class {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = pp, this.stackParser = op, this.modifiers = gp
      }
      buildFromUnknown(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gp = op && op.mechanism || {
            handled: !0,
            type: "generic"
          },
          Zp = this.buildCoercingContext(gp, op, 0).apply(pp),
          Tp = this.buildParsingContext(op),
          zp = this.parseStacktrace(Zp, Tp);
        return {
          $exception_list: this.convertToExceptionList(zp, gp),
          $exception_level: "error"
        }
      }
      modifyFrames(pp) {
        var op = this;
        return Eg((function*() {
          for (const gp of pp) gp.stacktrace && gp.stacktrace.frames && Sg(gp.stacktrace.frames) && (gp.stacktrace.frames = yield op.applyModifiers(gp.stacktrace.frames));
          return pp
        }))()
      }
      coerceFallback(pp) {
        var op;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (op = pp.syntheticException) || void 0 === op ? void 0 : op.stack,
          synthetic: !0
        }
      }
      parseStacktrace(pp, op) {
        var gp;
        let Zp, Tp;
        if (null != pp.cause && (Zp = this.parseStacktrace(pp.cause, op)), "" != pp.stack && null != pp.stack) try {
          Tp = this.applyChunkIds(this.stackParser(pp.stack, pp.synthetic ? op.skipFirstLines : 0), op.chunkIdMap)
        } catch (pp) {}
        return vT(vT({}, pp), {}, {
          cause: Zp,
          stack: Tp,
          errors: null === (gp = pp.errors) || void 0 === gp ? void 0 : gp.map((pp => this.parseStacktrace(pp, op)))
        })
      }
      applyChunkIds(pp, op) {
        return pp.map((pp => (pp.filename && op && (pp.chunk_id = op[pp.filename]), pp)))
      }
      applyCoercers(pp, op) {
        for (const gp of this.coercers)
          if (gp.match(pp)) return gp.coerce(pp, op);
        return this.coerceFallback(op)
      }
      applyModifiers(pp) {
        var op = this;
        return Eg((function*() {
          let gp = pp;
          for (const pp of op.modifiers) gp = yield pp(gp);
          return gp
        }))()
      }
      convertToExceptionList(pp, op) {
        const gp = [],
          Zp = (pp, Tp, zp) => {
            var Op;
            const Dp = gp.length,
              ap = void 0 === Tp ? vT(vT({
                type: "string" == typeof op.type && op.type.length > 0 ? op.type : "generic"
              }, "boolean" == typeof op.handled ? {
                handled: op.handled
              } : void 0 === op.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof op.synthetic ? op.synthetic : pp.synthetic,
                exception_id: Dp
              }) : {
                type: "chained",
                source: zp,
                synthetic: pp.synthetic,
                exception_id: Dp,
                parent_id: Tp
              },
              Bp = {
                type: pp.type,
                value: pp.value,
                mechanism: ap
              };
            pp.stack && (Bp.stacktrace = {
              type: "raw",
              frames: pp.stack
            }), gp.push(Bp), pp.cause && Zp(pp.cause, Dp, "cause");
            for (const op of null !== (Op = pp.errors) && void 0 !== Op ? Op : []) Zp(op, Dp, "member")
          };
        return Zp(pp), gp
      }
      buildParsingContext(pp) {
        var op;
        return {
          chunkIdMap: yT(this.stackParser),
          skipFirstLines: null !== (op = pp.skipFirstLines) && void 0 !== op ? op : 1
        }
      }
      getAggregateErrors(pp) {
        try {
          if (wg(pp)) {
            let gp = Object.getPrototypeOf(pp);
            for (let Zp = 0; gp && 100 > Zp; Zp++) {
              var op;
              const Zp = null === (op = Object.getOwnPropertyDescriptor(gp, "constructor")) || void 0 === op ? void 0 : op.value;
              if ("function" == typeof Zp && "AggregateError" === Zp.name) {
                const op = pp.errors;
                return Sg(op) ? op : void 0
              }
              gp = Object.getPrototypeOf(gp)
            }
          }
        } catch (pp) {}
      }
      buildCoercingContext(pp, op) {
        var gp = this;
        let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Tp = 0,
          zp = 0,
          Op = !1;
        const Dp = new Set,
          ap = [],
          Bp = {},
          Ip = function(pp, op) {
            let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ip = lp(op, Zp),
              bp = Ip.apply;
            if (Ip.apply = op => {
                ap.push(pp);
                try {
                  return bp(op)
                } finally {
                  ap.pop()
                }
              }, Zp > 4 || Zp > 0 && -1 !== ap.indexOf(pp)) return gp.coerceFallback(Ip);
            const jp = "object" == typeof pp && null !== pp || "function" == typeof pp;
            if (0 === Zp && Tp >= 50 || jp && Dp.has(pp)) return;
            jp && Dp.add(pp), 0 === Zp && Tp++;
            const qp = gp.getAggregateErrors(pp);
            let Cp, ip;
            Op || (Op = !!qp);
            try {
              if (Cp = gp.applyCoercers(pp, Ip), !Cp) throw Bp
            } catch (pp) {
              if (pp === Bp) return void(0 === Zp && Tp--);
              if (!Op) throw pp;
              Cp = gp.coerceFallback(Ip)
            }
            if (!qp || Tp >= 50) return Cp;
            try {
              ip = qp.length
            } catch (pp) {
              return Cp
            }
            if (!Number.isInteger(ip) || 0 > ip || ip > 4294967295) return Cp;
            const Up = [];
            for (let Op = 0; 50 > Tp && 1e3 > zp && ip > Op; Op++) {
              let Zp;
              zp++;
              try {
                Zp = Ip.next(qp[Op])
              } catch (pp) {
                Tp++, Zp = gp.coerceFallback(lp(op + 1))
              }
              Zp && Up.push(Zp)
            }
            return vT(vT({}, Cp), {}, {
              errors: Up
            })
          },
          lp = function(gp) {
            let Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return vT(vT({}, op), {}, {
              syntheticException: 0 == gp ? op.syntheticException : void 0,
              mechanism: 0 == gp ? pp : {},
              apply(pp) {
                const op = Ip(pp, gp, Zp + 1);
                if (!op) throw Bp;
                return op
              },
              next: pp => Ip(pp, gp + 1)
            })
          },
          bp = lp(Zp);
        return vT(vT({}, bp), {}, {
          apply: pp => {
            var op;
            return null !== (op = Ip(pp, Zp)) && void 0 !== op ? op : this.coerceFallback(bp)
          }
        })
      }
    };
    const LT = /^([a-z][a-z0-9.+-]+):/i,
      kT = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function MT(pp) {
      if (!pp || "<anonymous>" === pp) return !1;
      const op = LT.exec(pp);
      return !op || kT.includes(op[1].toLowerCase())
    }

    function nT(pp, op, gp, Zp, Tp) {
      const zp = {
        platform: pp,
        filename: op,
        function: "<anonymous>" === gp ? "?" : gp,
        in_app: MT(op)
      };
      return yg(Zp) || (zp.lineno = Zp), yg(Tp) || (zp.colno = Tp), zp
    }
    const XT = (pp, op) => {
        const gp = -1 !== pp.indexOf("safari-extension"),
          Zp = -1 !== pp.indexOf("safari-web-extension");
        return gp || Zp ? [-1 !== pp.indexOf("@") ? pp.split("@")[0] : "?", gp ? `safari-extension:${op}` : `safari-web-extension:${op}`] : [pp, op]
      },
      mT = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      WT = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      cT = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      GT = (pp, op) => {
        const gp = mT.exec(pp);
        if (gp) {
          const [, pp, Zp, Tp] = gp;
          return nT(op, pp, "?", +Zp, +Tp)
        }
        const Zp = WT.exec(pp);
        if (Zp) {
          if (Zp[2] && 0 === Zp[2].indexOf("eval")) {
            const pp = cT.exec(Zp[2]);
            pp && (Zp[2] = pp[1], Zp[3] = pp[2], Zp[4] = pp[3])
          }
          const [pp, gp] = XT(Zp[1] || "?", Zp[2]);
          return nT(op, gp, pp, Zp[3] ? +Zp[3] : void 0, Zp[4] ? +Zp[4] : void 0)
        }
      },
      wT = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      PT = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      HT = (pp, op) => {
        const gp = wT.exec(pp);
        if (gp) {
          if (gp[3] && gp[3].indexOf(" > eval") > -1) {
            const pp = PT.exec(gp[3]);
            pp && (gp[1] = gp[1] || "eval", gp[3] = pp[1], gp[4] = pp[2], gp[5] = "")
          }
          let pp = gp[3],
            Zp = gp[1] || "?";
          return [Zp, pp] = XT(Zp, pp), nT(op, pp, Zp, gp[4] ? +gp[4] : void 0, gp[5] ? +gp[5] : void 0)
        }
      },
      uT = /\(error: (.*)\)/;

    function YT(pp, op) {
      return pp.filename === op.filename && pp.function === op.function && pp.module === op.module && pp.lineno === op.lineno && pp.colno === op.colno
    }

    function xT(pp) {
      for (let op = 1; 10 >= op; op++) {
        const gp = pp.length - 2 * op;
        if (0 > gp) break;
        let Zp = !0;
        for (let Tp = 0; op > Tp; Tp++)
          if (!YT(pp[gp + Tp], pp[gp + op + Tp])) {
            Zp = !1;
            break
          } if (Zp) {
          for (let Zp = 0; op > Zp; Zp++) pp[gp + Zp] = pp[gp + op + Zp];
          return pp.length = gp + op, {
            start: gp,
            length: op
          }
        }
      }
    }

    function QT(pp, op) {
      const gp = op.start + op.length,
        Zp = hT(pp, op);
      Zp && pp.splice(gp + Zp === pp.length ? gp : op.start, Zp)
    }

    function ET(pp, op) {
      let gp = op.start;
      for (; gp > 0 && YT(pp[gp - 1], pp[gp - 1 + op.length]);) gp--;
      return op.start - gp
    }

    function hT(pp, op) {
      const gp = op.start + op.length;
      let Zp = gp;
      for (; pp.length > Zp && YT(pp[Zp], pp[Zp - op.length]);) Zp++;
      return Zp - gp
    }

    function tT(pp, op) {
      const gp = op[0];
      let Zp = pp.length - (gp ? ET(pp, gp) : 0);
      for (const Tp of op) Zp -= hT(pp, Tp);
      return Zp
    }

    function eT(pp, op, gp) {
      for (let Zp = 0; pp.length > Zp; Zp++) {
        const Tp = pp[(op + Zp) % pp.length],
          zp = pp[(gp + Zp) % pp.length];
        if (Tp !== zp) return zp > Tp
      }
      return !1
    }
    var fT = class {
        match(pp) {
          return this.isDOMException(pp) || this.isDOMError(pp)
        }
        coerce(pp, op) {
          const gp = sg(pp.stack);
          return {
            type: this.getType(pp),
            value: this.getValue(pp),
            stack: gp ? pp.stack : void 0,
            cause: pp.cause ? op.next(pp.cause) : void 0,
            synthetic: !1
          }
        }
        getType(pp) {
          return this.isDOMError(pp) ? "DOMError" : "DOMException"
        }
        getValue(pp) {
          const op = pp.name || (this.isDOMError(pp) ? "DOMError" : "DOMException");
          return pp.message ? `${op}: ${pp.message}` : op
        }
        isDOMException(pp) {
          return Gg(pp, "DOMException")
        }
        isDOMError(pp) {
          return Gg(pp, "DOMError")
        }
      },
      KT = class {
        match(pp) {
          return wg(pp)
        }
        coerce(pp, op) {
          var gp;
          const Zp = this.getStack(pp),
            Tp = void 0 === Zp ? null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack : void 0,
            zp = !!Tp;
          return {
            type: this.getType(pp),
            value: this.getMessage(pp, op),
            stack: null != Zp ? Zp : Tp,
            cause: pp.cause ? op.next(pp.cause) : void 0,
            synthetic: zp
          }
        }
        getType(pp) {
          return pp.name || pp.constructor.name
        }
        getMessage(pp, op) {
          const gp = pp.message;
          return String(gp.error && "string" == typeof gp.error.message ? gp.error.message : gp)
        }
        getStack(pp) {
          try {
            const op = pp.stacktrace;
            if ("string" == typeof op && op.length > 0) return op;
            const gp = pp.stack;
            return "string" == typeof gp && gp.length > 0 ? gp : void 0
          } catch (pp) {
            return
          }
        }
      },
      NT = class {
        match(pp) {
          return !!Gg(pp, "ErrorEvent") && (null != pp.error || this._hasUsableMessage(pp))
        }
        coerce(pp, op) {
          var gp;
          if (null != pp.error) return op.apply(pp.error);
          const Zp = op.apply(pp.message);
          return vT(vT({}, Zp), {}, {
            stack: null !== (gp = this._buildLocationStack(pp)) && void 0 !== gp ? gp : Zp.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(pp) {
          return sg(pp.message) && pp.message.length > 0
        }
        _buildLocationStack(pp) {
          var op, gp;
          const Zp = pp,
            Tp = null !== (op = Zp.lineno) && void 0 !== op ? op : 0,
            zp = null !== (gp = Zp.colno) && void 0 !== gp ? gp : 0;
          if (sg(Zp.filename) && 0 !== Zp.filename.length && 0 !== Tp) return `Error\n    at ${Zp.filename}:${Tp}:${zp}`
        }
      };
    const pz = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var oz = class {
      match(pp) {
        return "string" == typeof pp
      }
      coerce(pp, op) {
        var gp;
        const [Zp, Tp] = this.getInfos(pp);
        return {
          type: null != Zp ? Zp : "Error",
          value: null != Tp ? Tp : pp,
          stack: null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack,
          synthetic: !0
        }
      }
      getInfos(pp) {
        let op = "Error",
          gp = pp;
        const Zp = pp.match(pz);
        return Zp && (op = Zp[1], gp = Zp[2]), [op, gp]
      }
    };
    const gz = ["fatal", "error", "warning", "log", "info", "debug"];

    function Zz(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const gp = Object.keys(pp);
      if (gp.sort(), !gp.length) return "[object has no keys]";
      for (let Zp = gp.length; Zp > 0; Zp--) {
        const pp = gp.slice(0, Zp).join(", ");
        if (op >= pp.length) return Zp === gp.length ? pp : pp.length > op ? `${pp.slice(0,op)}...` : pp
      }
      return ""
    }
    var Tz = class {
        match(pp) {
          return "object" == typeof pp && null !== pp
        }
        coerce(pp, op) {
          var gp, Zp;
          const Tp = this.getErrorPropertyFromObject(pp);
          return Tp ? op.apply(Tp) : {
            type: this.getType(pp),
            value: this.getValue(pp),
            stack: null !== (gp = this.getStack(pp)) && void 0 !== gp ? gp : null === (Zp = op.syntheticException) || void 0 === Zp ? void 0 : Zp.stack,
            level: this.isSeverityLevel(pp.level) ? pp.level : "error",
            synthetic: !0
          }
        }
        getType(pp) {
          if (Pg(pp)) return pp.constructor.name;
          const op = "name" in pp ? pp.name : void 0;
          return sg(op) && !Jg(op) ? op : "Error"
        }
        getValue(pp) {
          if ("name" in pp && "string" == typeof pp.name) {
            let op = `'${pp.name}' captured as exception`;
            return "message" in pp && "string" == typeof pp.message && (op += ` with message: '${pp.message}'`), op
          }
          if ("message" in pp && "string" == typeof pp.message) return pp.message;
          const op = this.getObjectClassName(pp);
          return `${op&&"Object"!==op?`'${op}'`:"Object"} captured as exception with keys: ${Zz(pp)}`
        }
        isSeverityLevel(pp) {
          return sg(pp) && !Jg(pp) && gz.indexOf(pp) >= 0
        }
        getStack(pp) {
          try {
            return sg(pp.stacktrace) && pp.stacktrace.length > 0 ? pp.stacktrace : sg(pp.stack) && pp.stack.length > 0 ? pp.stack : void 0
          } catch (pp) {
            return
          }
        }
        getErrorPropertyFromObject(pp) {
          for (const op in pp)
            if ({}.hasOwnProperty.call(pp, op)) {
              const gp = pp[op];
              if (wg(gp)) return gp
            }
        }
        getObjectClassName(pp) {
          try {
            const op = Object.getPrototypeOf(pp);
            return op ? op.constructor.name : void 0
          } catch (pp) {
            return
          }
        }
      },
      zz = class {
        match(pp) {
          return Pg(pp)
        }
        coerce(pp, op) {
          var gp;
          const Zp = pp.constructor.name;
          return {
            type: Zp,
            value: `${Zp} captured as exception with keys: ${Zz(pp)}`,
            stack: null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack,
            synthetic: !0
          }
        }
      },
      Oz = class {
        match(pp) {
          return cg(pp)
        }
        coerce(pp, op) {
          var gp;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(pp)}`,
            stack: null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack,
            synthetic: !0
          }
        }
      },
      Dz = class {
        match(pp) {
          return Gg(pp, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(pp)
        }
        isCustomEventWrappingRejection(pp) {
          if (!Pg(pp)) return !1;
          try {
            const op = pp.detail;
            return null != op && "object" == typeof op && "reason" in op
          } catch (pp) {
            return !1
          }
        }
        coerce(pp, op) {
          var gp;
          const Zp = this.getUnhandledRejectionReason(pp);
          return cg(Zp) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Zp)}`,
            stack: null === (gp = op.syntheticException) || void 0 === gp ? void 0 : gp.stack,
            synthetic: !0
          } : op.apply(Zp)
        }
        getUnhandledRejectionReason(pp) {
          try {
            if ("reason" in pp) return pp.reason;
            if ("detail" in pp && null != pp.detail && "object" == typeof pp.detail && "reason" in pp.detail) return pp.detail.reason
          } catch (pp) {}
          return pp
        }
      };
    const az = "$message",
      Bz = "$timestamp",
      Iz = new Set([az, Bz]),
      lz = {
        enabled: !0,
        max_bytes: 32768
      };

    function bz(pp) {
      var op;
      return pp ? {
        enabled: null !== (op = pp.enabled) && void 0 !== op ? op : lz.enabled,
        max_bytes: qz(pp.max_bytes, lz.max_bytes)
      } : vT({}, lz)
    }
    var jz = class {
      constructor(pp) {
        this._entries = [], this._totalBytes = 0, this._config = bz(pp)
      }
      setConfig(pp) {
        this._config = bz(pp), this._trimToMaxBytes()
      }
      add(pp) {
        const op = function(pp) {
          let op;
          try {
            op = rg(pp)
          } catch (pp) {
            return
          }
          try {
            const pp = JSON.parse(op);
            if (!Fg(pp)) return;
            const gp = pp,
              Zp = gp[az],
              Tp = gp[Bz];
            if (!sg(Zp) || 0 === Zp.trim().length) return;
            if (!sg(Tp) && !Mg(Tp)) return;
            return {
              step: gp,
              json: op
            }
          } catch (pp) {
            return
          }
        }(pp);
        if (!op) return;
        const gp = function(pp) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(pp).length;
          const op = encodeURIComponent(pp);
          let gp = 0;
          for (let Zp = 0; op.length > Zp; Zp++) "%" === op[Zp] ? (gp += 1, Zp += 2) : gp += 1;
          return gp
        }(op.json);
        gp > this._config.max_bytes || (this._entries.push({
          step: op.step,
          bytes: gp
        }), this._totalBytes += gp, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((pp => pp.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const pp = this._entries.shift();
          pp && (this._totalBytes -= pp.bytes)
        }
      }
    };

    function qz(pp, op) {
      if (!Mg(pp) || 1 / 0 === pp || -1 / 0 === pp) return op;
      const gp = Math.floor(pp);
      return 0 > gp ? op : gp
    }
    const Cz = pp => {
      if ("string" != typeof pp) return pp;
      try {
        return JSON.parse(pp)
      } catch (Tp) {
        return pp
      }
    };

    function iz(pp) {
      return "string" == typeof pp || pp
    }

    function Uz(pp) {
      return "string" == typeof pp ? pp : void 0
    }
    const rz = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      dz = "NativeGzipValidationError",
      Vz = pp => pp.length >= 2 && 31 === pp[0] && 139 === pp[1],
      vz = (pp, op) => pp === bg.GZipJS || op === bg.GZipJS || "gzip" === op,
      Sz = pp => !(!pp || "object" != typeof pp) && "NotReadableError" === ("name" in pp ? String(pp.name) : "");
    let Rz;
    const Fz = pp => {
        throw bT(dz, `Native gzip produced invalid output: ${pp}`)
      },
      Az = (yz = Eg((function*(pp, op) {
        18 > pp.size && Fz("too-short");
        const gp = new Uint8Array(yield pp.slice(0, 10).arrayBuffer());
        Vz(gp) && 8 === gp[2] || Fz("invalid-header");
        const Zp = new DataView(yield pp.slice(pp.size - 8).arrayBuffer());
        Zp.getUint32(0, !0) !== (pp => {
          const op = (() => {
            if (Rz) return Rz;
            Rz = [];
            for (let pp = 0; 256 > pp; pp++) {
              let op = pp;
              for (let pp = 0; 8 > pp; pp++) op = 1 & op ? 3988292384 ^ op >>> 1 : op >>> 1;
              Rz[pp] = op >>> 0
            }
            return Rz
          })();
          let gp = 4294967295;
          for (let Zp = 0; pp.length > Zp; Zp++) gp = op[255 & (gp ^ pp[Zp])] ^ gp >>> 8;
          return (4294967295 ^ gp) >>> 0
        })(op) && Fz("invalid-crc");
        const Tp = op.length >>> 0;
        Zp.getUint32(4, !0) !== Tp && Fz("invalid-size")
      })), function(pp, op) {
        return yz.apply(this, arguments)
      });
    var yz;

    function sz() {
      return sz = Eg((function*(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          gp = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const op = (new TextEncoder).encode(pp),
            gp = new globalThis.CompressionStream("gzip"),
            Tp = gp.writable.getWriter(),
            zp = Tp.write(op).then((() => Tp.close())).catch((Zp = Eg((function*(pp) {
              try {
                yield Tp.abort(pp)
              } catch (pp) {}
              throw pp
            })), function(pp) {
              return Zp.apply(this, arguments)
            })),
            Op = new Response(gp.readable).blob(),
            [Dp] = yield Promise.all([Op, zp]);
          return yield Az(Dp, op), Dp
        } catch (pp) {
          if (null == gp ? void 0 : gp.rethrow) throw pp;
          return op && console.error("Failed to gzip compress data", pp), null
        }
        var Zp
      })), sz.apply(this, arguments)
    }

    function Jz(pp, op) {
      if (null == pp) return {};
      var gp, Zp, Tp = function(pp, op) {
        if (null == pp) return {};
        var gp = {};
        for (var Zp in pp)
          if ({}.hasOwnProperty.call(pp, Zp)) {
            if (op.includes(Zp)) continue;
            gp[Zp] = pp[Zp]
          } return gp
      }(pp, op);
      if (Object.getOwnPropertySymbols) {
        var zp = Object.getOwnPropertySymbols(pp);
        for (Zp = 0; zp.length > Zp; Zp++) op.includes(gp = zp[Zp]) || {}.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
      }
      return Tp
    }
    const Lz = "[redacted]",
      kz = /^[A-Za-z0-9+/\n\r]+=*$/,
      Mz = /^[A-Za-z0-9_-]+={0,2}$/,
      nz = /[-_]/,
      Xz = /^data:[^,\s]*;base64,/i,
      mz = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Wz = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      cz = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Gz = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      wz = /[\s<>"]/,
      Pz = new RegExp(Gz.source, "i"),
      Hz = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      uz = new RegExp(`^${Hz.source}`, "i"),
      Yz = new RegExp(Hz.source, "gi"),
      xz = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Qz = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Ez = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      hz = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      tz = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      ez = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      fz = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Kz = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Nz = /\d+/g,
      pO = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      oO = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function gO(pp) {
      return function(pp) {
        return cz.test(pp)
      }(pp) || xz.test(pp) || Qz.test(pp)
    }

    function ZO(pp) {
      return pp.split("&", 129).length > 128
    }

    function TO(pp, op, gp) {
      return gO(pp) || op.includes(";") && function(pp) {
        return pp.split(";").some((pp => gO(pp.split("=", 1)[0])))
      }(op) ? Lz : Pz.test(op) ? gp ? IO(op, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Lz : op
    }

    function zO(pp, op) {
      const gp = new URLSearchParams;
      let Zp = !1,
        Tp = !1;
      for (const [zp, Op] of new URLSearchParams(pp)) {
        const pp = lO(zp),
          Dp = lO(Op);
        Zp || (Zp = pp !== zp || Dp !== Op);
        const ap = TO(pp, Dp, op);
        Zp || (Zp = ap !== Dp), Tp = gO(pp) || ap !== Dp, gp.append(pp, ap)
      }
      return {
        changed: Zp,
        lastFieldSensitive: Tp,
        serialized: gp.toString()
      }
    }

    function OO(pp, op) {
      if (!pp.includes("=")) return {
        value: DO(pp, op),
        lastFieldSensitive: !1
      };
      const gp = zO(pp, op);
      return {
        value: gp.changed ? gp.serialized : pp,
        lastFieldSensitive: gp.lastFieldSensitive
      }
    }

    function DO(pp, op) {
      return op ? IO(pp, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Pz.test(pp) ? Lz : pp
    }

    function aO(pp, op, gp) {
      return "#" === pp ? !op.fragment && (op.fragment = !0) : "?" === pp && (op.fragment ? "=" !== gp && !op.fragmentQuery && (op.fragmentQuery = !0) : !op.query && (op.query = !0))
    }

    function BO(pp, op) {
      var gp;
      if (pp.length > 8192 && uz.test(pp)) return Lz;
      const {
        address: Zp,
        suffix: Tp
      } = op.stripPunctuation ? function(pp) {
        let op = pp.length;
        for (; op > 0 && ".,;:!?)]}'".includes(pp[op - 1]);) op--;
        return {
          address: pp.slice(0, op),
          suffix: pp.slice(op)
        }
      }(pp) : {
        address: pp,
        suffix: ""
      };
      let zp;
      try {
        zp = new URL(Zp)
      } catch (pp) {
        return Lz + Tp
      }
      const Op = zp.search.slice(1),
        Dp = "" !== zp.hash,
        ap = function(pp) {
          const op = pp.slice(1),
            gp = op.indexOf("?");
          return 0 > gp ? {
            head: op,
            tail: null
          } : {
            head: op.slice(0, gp),
            tail: op.slice(gp + 1)
          }
        }(zp.hash);
      if (ZO(Op) || ZO(ap.head) || ZO(null !== (gp = ap.tail) && void 0 !== gp ? gp : "")) return Lz + Tp;
      let Bp = !1;
      (zp.username || zp.password) && (zp.username = Lz, zp.password = "", Bp = !0);
      const Ip = zO(Op, op.allowNestedUrls);
      Ip.changed && (zp.search = Ip.serialized, Bp = !0);
      const lp = OO(ap.head, op.allowNestedUrls),
        bp = null === ap.tail ? null : (jp = ap.tail, lp.lastFieldSensitive ? {
          value: "" === jp ? "" : Lz,
          lastFieldSensitive: !0
        } : OO(jp, op.allowNestedUrls));
      var jp;
      const qp = null === bp ? lp.value : `${lp.value}?${bp.value}`;
      qp !== zp.hash.slice(1) && (zp.hash = qp, Bp = !0);
      const Cp = Dp ? null != bp ? bp : lp : Ip;
      return (Bp ? lO(zp.toString()) : Zp) + (Cp.lastFieldSensitive ? "" : Tp)
    }

    function IO(pp, op) {
      return pp.replace(Gz, (gp => function(pp, op) {
        const gp = function(pp) {
          if (!pp.includes("://")) return [];
          const op = [...pp.matchAll(Yz)].map((pp => pp.index)),
            gp = [],
            Zp = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Tp = 0,
            zp = !1,
            Op = "";
          for (let Dp = 0; pp.length > Dp && op.length > Tp; Dp++) {
            op[Tp] === Dp && (Dp > 0 && "=" !== Op && gp.push(Dp), Tp++);
            const ap = pp[Dp];
            aO(ap, Zp, Op) ? (Op = ap, zp = !0) : zp && "=&".includes(ap) && (Op = ap)
          }
          return gp
        }(pp);
        if (0 === gp.length) return BO(pp, op);
        let Zp = "",
          Tp = 0;
        for (const zp of gp) Zp += BO(pp.slice(Tp, zp), vT(vT({}, op), {}, {
          stripPunctuation: !1
        })), Tp = zp;
        return Zp + BO(pp.slice(Tp), op)
      }(gp, vT(vT({}, op), {}, {
        stripPunctuation: op.stripPunctuation && gp.length !== pp.length
      }))))
    }

    function lO(pp) {
      return pp.replace(Wz, Lz)
    }

    function bO(pp) {
      let op = 0,
        gp = !1;
      for (let Zp = pp.length - 1; Zp >= 0; Zp--) {
        let Tp = pp.charCodeAt(Zp) - 48;
        if (0 > Tp || Tp > 9) return !1;
        gp && (Tp *= 2, Tp > 9 && (Tp -= 9)), op += Tp, gp = !gp
      }
      return op % 10 == 0
    }

    function jO(pp) {
      const op = [];
      for (let zp = Nz.exec(pp); null !== zp; zp = Nz.exec(pp)) op.push({
        digits: zp[0],
        start: zp.index,
        end: zp.index + zp[0].length
      });
      let gp = "",
        Zp = 0,
        Tp = 0;
      for (; op.length > Tp;) {
        let zp = "",
          Op = -1;
        for (let pp = Tp; op.length > pp && (zp += op[pp].digits, 19 >= zp.length); pp++) zp.length >= 13 && bO(zp) && (Op = pp);
        0 > Op ? Tp++ : (gp += pp.slice(Zp, op[Tp].start) + Lz, Zp = op[Op].end, Tp = Op + 1)
      }
      return gp + pp.slice(Zp)
    }
    const qO = {}.propertyIsEnumerable;

    function CO(pp, op) {
      try {
        return rO(pp, op, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (pp) {
        return []
      }
    }

    function iO(pp, op, gp, Zp) {
      if (0 >= gp.remainingNodes) return {
        stringValue: TT
      };
      if (gp.remainingNodes--, Xg(pp)) return {
        boolValue: pp
      };
      if ("bigint" == typeof pp) return function(pp, op) {
        const gp = pp.toString(),
          Zp = BigInt("9223372036854775808");
        return pp >= Zp || -Zp > pp ? (null == op || op.debug(`Attribute ${gp} is outside the int64 range; encoding it as a string`), {
          stringValue: gp
        }) : {
          intValue: gp
        }
      }(pp, op);
      if ("number" == typeof pp) {
        if (!Number.isFinite(pp)) return {
          stringValue: String(pp)
        };
        if (Number.isInteger(pp)) {
          if (Number.isSafeInteger(pp)) return {
            intValue: String(pp)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(pp)
          };
          const gp = BigInt(pp).toString();
          return pp >= 0x8000000000000000 || -0x8000000000000000 > pp ? (null == op || op.debug(`Attribute ${gp} is outside the int64 range; encoding it as a string`), {
            stringValue: gp
          }) : {
            intValue: gp
          }
        }
        return {
          doubleValue: pp
        }
      }
      if ("string" == typeof pp) return {
        stringValue: OT(pp)
      };
      if ("function" == typeof pp) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof pp) return {
        stringValue: String(pp)
      };
      if ("object" == typeof pp && null !== pp) {
        if (gp.ancestors.has(pp)) return {
          stringValue: "[Circular]"
        };
        if (Zp >= 20) return {
          stringValue: TT
        };
        if (pp instanceof Date) {
          const op = pp.getTime(),
            gp = Number.isFinite(op) ? pp.toISOString() : String(pp);
          return {
            stringValue: "string" == typeof gp ? OT(gp) : String(gp)
          }
        }
        gp.ancestors.add(pp);
        try {
          try {
            const Tp = pp.toJSON;
            if ("function" == typeof Tp) return iO(Tp.call(pp), op, gp, Zp + 1)
          } catch (pp) {}
          return Sg(pp) ? {
            arrayValue: {
              values: UO(pp, op, gp, Zp + 1)
            }
          } : {
            kvlistValue: {
              values: rO(pp, op, gp, Zp + 1)
            }
          }
        } finally {
          gp.ancestors.delete(pp)
        }
      }
      return {
        stringValue: OT(String(pp))
      }
    }

    function UO(pp, op, gp, Zp) {
      const Tp = [],
        zp = Math.min(pp.length, 1e3);
      let Op = 0;
      for (; zp > Op && gp.remainingNodes > 0; Op++) try {
        const zp = Op in pp ? pp[Op] : void 0;
        if (kg(zp)) continue;
        Tp.push(iO(zp, op, gp, Zp))
      } catch (pp) {
        Tp.push({
          stringValue: zT
        })
      }
      return pp.length > Op && Tp.push({
        stringValue: TT
      }), Tp
    }

    function rO(pp, op, gp, Zp) {
      const Tp = [];
      for (const zp in pp)
        if (qO.call(pp, zp)) {
          if (!zp) {
            null == op || op.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Tp.length >= 1e3 || 0 >= gp.remainingNodes) {
            null == op || op.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Op = pp[zp];
            if (Lg(Op) || yg(Op)) continue;
            Tp.push({
              key: OT(zp),
              value: iO(Op, op, gp, Zp)
            })
          } catch (pp) {
            Tp.push({
              key: OT(zp),
              value: {
                stringValue: zT
              }
            })
          }
        } return Tp
    }

    function dO(pp, op, gp) {
      return vT(vT(vT(vT({}, DT({}, pp.resourceAttributes)), {}, {
        "service.name": pp.serviceName || "unknown_service"
      }, pp.environment && {
        "deployment.environment": pp.environment
      }), pp.serviceVersion && {
        "service.version": pp.serviceVersion
      }), {}, {
        "telemetry.sdk.name": op,
        "telemetry.sdk.version": gp
      })
    }
    const VO = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function vO(pp, op) {
      const gp = DT({}, pp),
        Zp = {};
      for (const Tp of VO)({}).hasOwnProperty.call(gp, Tp) && (Zp[Tp] = gp[Tp], delete gp[Tp]);
      return [...CO(gp, op), ...CO(Zp, op)]
    }
    const SO = {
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
      RO = {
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
      FO = RO.info;

    function AO(pp) {
      try {
        return OT(String(pp))
      } catch (pp) {
        return zT
      }
    }

    function yO(pp, op, gp, Zp) {
      const Tp = pp.level || "info",
        {
          text: zp,
          number: Op
        } = RO[Tp] || FO,
        Dp = function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(pp) + "000000"
        }(Mg(Zp) ? Zp : void 0),
        ap = {};
      op.distinctId && (ap.posthogDistinctId = op.distinctId), op.sessionId && (ap.sessionId = op.sessionId), op.windowId && (ap["window.id"] = op.windowId), kg(op.sessionStartTimestamp) || (ap.sessionStartTimestamp = String(op.sessionStartTimestamp)), kg(op.lastActivityTimestamp) || (ap.lastActivityTimestamp = String(op.lastActivityTimestamp)), op.currentUrl && (ap["url.full"] = op.currentUrl), op.screenName && (ap["screen.name"] = op.screenName), op.appState && (ap["app.state"] = op.appState), op.activeFeatureFlags && op.activeFeatureFlags.length > 0 && (ap.feature_flags = op.activeFeatureFlags);
      const Bp = vT({}, ap),
        Ip = pp.attributes;
      if (Ip) {
        let pp = [];
        try {
          pp = Object.keys(Ip)
        } catch (op) {
          pp = []
        }
        for (const gp of pp) {
          let pp;
          try {
            pp = Ip[gp]
          } catch (op) {
            pp = zT
          }
          Object.defineProperty(Bp, gp, {
            value: pp,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const lp = {
        timeUnixNano: Dp,
        observedTimeUnixNano: Dp,
        severityNumber: Op,
        severityText: zp,
        body: {
          stringValue: AO(pp.body)
        },
        attributes: CO(Bp, gp)
      };
      return pp.trace_id && (lp.traceId = pp.trace_id), pp.span_id && (lp.spanId = pp.span_id), yg(pp.trace_flags) || (lp.flags = pp.trace_flags), lp
    }

    function sO(pp, op, gp) {
      return dO(pp, op, gp)
    }

    function JO(pp, op, gp, Zp) {
      return {
        resourceLogs: [{
          resource: {
            attributes: vO(op)
          },
          scopeLogs: [{
            scope: {
              name: gp,
              version: Zp
            },
            logRecords: pp
          }]
        }]
      }
    }
    var LO = class {
      constructor(pp) {
        this._onFire = pp, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(pp) {
        this.clear(), this._firesAt = Date.now() + pp, this._timer = CT((() => {
          this._timer = void 0, this._onFire()
        }), pp)
      }
      armNoEarlierThan(pp) {
        this._timer && Date.now() + pp <= this._firesAt || this.arm(pp)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function kO() {
      return .75 + .5 * Math.random()
    }

    function MO(pp, op, gp, Zp) {
      const Tp = Math.min(Math.max(0, op - 1), 6),
        zp = pp * Math.pow(2, Tp);
      return Math.round((void 0 === Zp ? zp : Math.min(zp, Math.max(Zp, pp))) * gp)
    }
    var nO = class {
      constructor(pp, op, gp, Zp, Tp) {
        let zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Op = arguments.length > 6 ? arguments[6] : void 0;
        var Dp;
        this._instance = pp, this._config = op, this._logger = gp, this._getContext = Zp, this._onReady = Tp, this._waitForStoragePersist = zp, this._scopeName = Op, this._flushTimer = new LO((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new BT, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = op.maxBufferSize, this._maxQueueSize = Math.max(null !== (Dp = op.maxQueueSize) && void 0 !== Dp ? Dp : op.maxBufferSize, op.maxBufferSize), this._flushIntervalMs = op.flushIntervalMs, this._maxBatchRecordsPerPost = op.maxBatchRecordsPerPost, this._rateCapWindowMs = op.rateCapWindowMs, this._maxLogsPerInterval = op.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(lg.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(pp, op) {
        var gp;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == pp ? void 0 : pp.body)) return;
        const Zp = this._runBeforeSend(pp);
        if (null === Zp) return;
        if (!Zp.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Tp = {
          record: yO(Zp, null !== (gp = null == op ? void 0 : op.context) && void 0 !== gp ? gp : this._getContext(), this._logger, null == op ? void 0 : op.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Tp)))
      }
      _runBeforeSend(pp) {
        const op = this._config.beforeSend;
        if (!op) return pp;
        const gp = Sg(op) ? op : [op];
        let Zp = pp;
        for (const Tp of gp) try {
          const pp = Tp(Zp);
          if (!pp) return this._logger.info("Log was rejected in beforeSend function"), null;
          Zp = pp
        } catch (pp) {
          return this._logger.error("Error in beforeSend function for log:", pp), null
        }
        return Zp
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const pp = Date.now(),
          op = pp - this._intervalWindowStart;
        return this._rateCapWindowMs > op && op >= 0 || (this._intervalWindowStart = pp, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var pp = this;
        return Eg((function*() {
          if (!pp._instance.isDisabled) return pp._flushPromise || (pp._flushPromise = pp._flushInner().finally((() => {
            pp._flushPromise = null
          }))), pp._flushPromise
        }))()
      }
      _flushInner() {
        var pp = this;
        return Eg((function*() {
          var op;
          pp._flushTimer.clear();
          let gp = null !== (op = pp._instance.getPersistedProperty(lg.LogsQueue)) && void 0 !== op ? op : [];
          if (0 === gp.length) return;
          const Zp = gp.length;
          let Tp = 0;
          for (; gp.length > 0 && Zp > Tp;) {
            var zp, Op;
            const op = pp._queueGeneration;
            pp._evictedSinceAdvance = 0;
            const Zp = Math.min(gp.length, pp._maxBatchRecordsPerPost),
              Dp = gp.slice(0, Zp),
              ap = JO(Dp.map((pp => pp.record)), pp._buildResourceAttributes(), null !== (zp = pp._scopeName) && void 0 !== zp ? zp : pp._instance.getLibraryId(), pp._instance.getLibraryVersion()),
              Bp = yield pp._instance._sendLogsBatch(ap);
            if (pp._queueGeneration !== op) return;
            if ("too-large" === Bp.kind && Dp.length > 1) pp._maxBatchRecordsPerPost = Math.max(1, Math.floor(Dp.length / 2)), pp._logger.warn(`Logs batch of size ${Dp.length} was too large for the ingestion endpoint, reducing batch size to ${pp._maxBatchRecordsPerPost}`);
            else {
              if (pp._retryAfter.record(Bp), pp._flushTimer.pending && pp._flushTimer.arm(Math.max(pp._flushIntervalMs, pp._retryAfter.remainingMs())), "retry-later" === Bp.kind) throw Bp.error;
              if ("too-large" === Bp.kind ? pp._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Bp.kind && pp._config.maxBatchRecordsPerPost > pp._maxBatchRecordsPerPost && (pp._maxBatchRecordsPerPost = Math.min(pp._config.maxBatchRecordsPerPost, pp._maxBatchRecordsPerPost + 1)), yield pp._persistQueueAdvance(Dp.length), gp = null !== (Op = pp._instance.getPersistedProperty(lg.LogsQueue)) && void 0 !== Op ? Op : [], Tp += Dp.length, "fatal" === Bp.kind) throw Bp.error
            }
          }
        }))()
      }
      _persistQueueAdvance(pp) {
        var op = this;
        return Eg((function*() {
          var gp;
          const Zp = Math.max(0, pp - op._evictedSinceAdvance),
            Tp = null !== (gp = op._instance.getPersistedProperty(lg.LogsQueue)) && void 0 !== gp ? gp : [];
          op._instance.setPersistedProperty(lg.LogsQueue, Tp.slice(Zp)), yield op._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return sO(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(pp) {
        var op;
        if (this._instance.optedOut) return;
        const gp = null !== (op = this._instance.getPersistedProperty(lg.LogsQueue)) && void 0 !== op ? op : [];
        this._maxQueueSize > gp.length || (gp.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), gp.push(pp), this._instance.setPersistedProperty(lg.LogsQueue, gp), this._maxBufferSize > gp.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(MO(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const pp = this._instance.getPersistedProperty(lg.LogsQueue);
        return !!pp && pp.length > 0
      }
      shutdown(pp) {
        var op = this;
        return Eg((function*() {
          op._flushTimer.clear();
          const gp = op.flush().catch((() => {}));
          void 0 !== pp ? yield iT(gp, pp): yield gp
        }))()
      }
      flushWithTimeout(pp) {
        var op = this;
        return Eg((function*() {
          const gp = op.flush();
          yield iT(gp, pp, (() => {
            gp.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (pp => {
          this._consecutiveFlushFailures++, this._flushJitter = kO(), this._logger.error("PostHog logs flush failed:", pp)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const XO = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function mO(pp) {
      return String(pp) + "000000"
    }

    function WO(pp, op, gp, Zp) {
      let Tp = "";
      return Zp && (Tp = Object.keys(Zp).sort().map((pp => `${JSON.stringify(pp)}:${JSON.stringify(Zp[pp])}`)).join(",")), `${pp}\0${op}\0${null!=gp?gp:""}\0${Tp}`
    }
    var cO = class {
      constructor(pp, op, gp) {
        this._instance = pp, this._config = op, this._logger = gp, this._series = new Map, this._flushTimer = new LO((() => this.flush().catch((pp => {
          this._logger.error("Metrics flush failed:", pp)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new BT, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gp = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: pp,
          type: "count",
          value: op,
          unit: null == gp ? void 0 : gp.unit,
          attributes: null == gp ? void 0 : gp.attributes
        })
      }
      gauge(pp, op, gp) {
        this._capture({
          name: pp,
          type: "gauge",
          value: op,
          unit: null == gp ? void 0 : gp.unit,
          attributes: null == gp ? void 0 : gp.attributes
        })
      }
      histogram(pp, op, gp) {
        this._capture({
          name: pp,
          type: "histogram",
          value: op,
          unit: null == gp ? void 0 : gp.unit,
          attributes: null == gp ? void 0 : gp.attributes
        })
      }
      flush() {
        var pp = this;
        const op = this._flushPromise,
          gp = function() {
            var gp = Eg((function*() {
              op && (yield op.catch((() => {}))), yield pp._doFlush()
            }));
            return function() {
              return gp.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === gp && (this._flushPromise = null)
          }));
        return this._flushPromise = gp, gp
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const pp = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(pp)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(pp) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const op = this._runBeforeSend(pp);
        if (null === op) return;
        if (!op.name || "string" != typeof op.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof op.value || !Number.isFinite(op.value)) return void this._logger.warn(`Dropping metric '${op.name}': value must be a finite number`);
        if ("count" === op.type && 0 > op.value) return void this._logger.warn(`Dropping count '${op.name}': counters are monotonic, value must be >= 0`);
        let gp, Zp;
        try {
          gp = op.attributes ? vT({}, op.attributes) : void 0, Zp = WO(op.type, op.name, op.unit, gp)
        } catch (pp) {
          return void this._logger.warn(`Dropping metric '${op.name}': attributes could not be serialized`, pp)
        }
        let Tp = this._series.get(Zp);
        if (!Tp) {
          if (!this._admitNewSeries()) return;
          Tp = {
            name: op.name,
            type: op.type,
            unit: op.unit,
            attributes: gp,
            windowStartMs: Date.now()
          }, this._series.set(Zp, Tp)
        }
        const zp = this._typeByName.get(op.name);
        void 0 === zp ? this._typeByName.set(op.name, op.type) : zp === op.type || this._typeCollisionWarned.has(op.name) || (this._typeCollisionWarned.add(op.name), this._logger.warn(`Metric name '${op.name}' is already used as a ${zp}; recording it as a ${op.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Tp, op.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(pp, op) {
        switch (pp.type) {
          case "count":
            var gp;
            pp.total = (null !== (gp = pp.total) && void 0 !== gp ? gp : 0) + op;
            break;
          case "gauge":
            pp.last = op;
            break;
          case "histogram": {
            pp.hist || (pp.hist = {
              count: 0,
              sum: 0,
              min: op,
              max: op,
              bucketCounts: new Array(XO.length + 1).fill(0)
            });
            const gp = pp.hist;
            gp.count += 1, gp.sum += op, gp.min = Math.min(gp.min, op), gp.max = Math.max(gp.max, op), gp.bucketCounts[function(pp, op) {
              for (let gp = 0; op.length > gp; gp++)
                if (op[gp] >= pp) return gp;
              return op.length
            }(op, XO)] += 1;
            break
          }
        }
      }
      _runBeforeSend(pp) {
        const op = this._config.beforeSend;
        if (!op) return pp;
        const gp = Sg(op) ? op : [op];
        let Zp = pp;
        for (const Tp of gp) try {
          const pp = Tp(Zp);
          if (!pp) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Zp = pp
        } catch (pp) {
          return this._logger.error("Error in beforeSend function for metric:", pp), null
        }
        return Zp
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(MO(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var pp = this;
        return Eg((function*() {
          if (pp._flushTimer.clear(), 0 === pp._series.size) return;
          const op = pp._series;
          pp._series = new Map, pp._seriesCapWarned = !1, pp._typeByName = new Map, pp._typeCollisionWarned = new Set;
          const gp = pp._generation,
            Zp = yield pp._instance._sendMetricsBatch(pp._buildPayload(op));
          if (gp === pp._generation) switch (pp._retryAfter.record(Zp), "retry-later" === Zp.kind ? (pp._consecutiveFlushFailures++, pp._flushJitter = kO()) : (pp._consecutiveFlushFailures = 0, pp._flushJitter = 1), pp._flushTimer.pending && pp._flushTimer.arm(pp._nextFlushDelay()), Zp.kind) {
            case "ok":
              return;
            case "retry-later":
              return pp._mergeWindowBack(op), void pp._flushTimer.armNoEarlierThan(pp._nextFlushDelay());
            case "too-large":
              return void pp._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void pp._logger.error("Failed to send metrics batch:", Zp.error)
          }
        }))()
      }
      _buildPayload(pp) {
        return op = this._buildMetrics(pp), gp = function(pp, op, gp) {
          return dO(pp, op, gp)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Zp = this._instance.getLibraryId(), Tp = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: vO(gp)
            },
            scopeMetrics: [{
              scope: {
                name: Zp,
                version: Tp
              },
              metrics: op
            }]
          }]
        };
        var op, gp, Zp, Tp
      }
      _buildMetrics(pp) {
        const op = mO(Date.now()),
          gp = new Map;
        for (const Op of pp.values()) {
          var Zp;
          const pp = WO(Op.type, Op.name, Op.unit, void 0);
          let Dp = gp.get(pp);
          Dp || (Dp = vT({
            name: Op.name
          }, Op.unit && {
            unit: Op.unit
          }), "count" === Op.type ? Dp.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Op.type ? Dp.gauge = {
            dataPoints: []
          } : Dp.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, gp.set(pp, Dp));
          const ap = CO(null !== (Zp = Op.attributes) && void 0 !== Zp ? Zp : {}, this._logger),
            Bp = mO(Op.windowStartMs);
          if ("count" === Op.type) {
            var Tp;
            const pp = {
              attributes: ap,
              startTimeUnixNano: Bp,
              timeUnixNano: op,
              asDouble: null !== (Tp = Op.total) && void 0 !== Tp ? Tp : 0
            };
            Dp.sum.dataPoints.push(pp)
          } else if ("gauge" === Op.type) {
            var zp;
            const pp = {
              attributes: ap,
              timeUnixNano: op,
              asDouble: null !== (zp = Op.last) && void 0 !== zp ? zp : 0
            };
            Dp.gauge.dataPoints.push(pp)
          } else Op.hist && Dp.histogram.dataPoints.push({
            attributes: ap,
            startTimeUnixNano: Bp,
            timeUnixNano: op,
            count: Op.hist.count,
            sum: Op.hist.sum,
            min: Op.hist.min,
            max: Op.hist.max,
            bucketCounts: Op.hist.bucketCounts,
            explicitBounds: XO
          })
        }
        return Array.from(gp.values())
      }
      _mergeWindowBack(pp) {
        for (const [Zp, Tp] of pp) {
          const pp = this._series.get(Zp);
          if (pp) switch (pp.windowStartMs = Math.min(pp.windowStartMs, Tp.windowStartMs), pp.type) {
            case "count":
              var op, gp;
              pp.total = (null !== (op = pp.total) && void 0 !== op ? op : 0) + (null !== (gp = Tp.total) && void 0 !== gp ? gp : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Tp.hist)
                if (pp.hist) {
                  pp.hist.count += Tp.hist.count, pp.hist.sum += Tp.hist.sum, pp.hist.min = Math.min(pp.hist.min, Tp.hist.min), pp.hist.max = Math.max(pp.hist.max, Tp.hist.max);
                  for (let op = 0; pp.hist.bucketCounts.length > op; op++) pp.hist.bucketCounts[op] += Tp.hist.bucketCounts[op]
                } else pp.hist = Tp.hist
          } else this._admitNewSeries() && this._series.set(Zp, Tp)
        }
      }
    };
    const GO = function(pp) {
        let {
          debugEnabled: op
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gp = {
          _log(gp) {
            let Zp;
            try {
              Zp = typeof window > "u" ? void 0 : window
            } catch (pp) {
              return
            }
            for (var zp = arguments.length, Op = new Array(zp > 1 ? zp - 1 : 0), Dp = 1; Dp < zp; Dp++) Op[Dp - 1] = arguments[Dp];
            Zp && (Tp.DEBUG || Zp.POSTHOG_DEBUG || op) && !yg(Zp.console) && Zp.console && ("__rrweb_original__" in Zp.console[gp] ? Zp.console[gp].__rrweb_original__ : Zp.console[gp])(pp, ...Op)
          },
          debug() {
            for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
            gp._log("debug", ...op)
          },
          info() {
            for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
            gp._log("log", ...op)
          },
          warn() {
            for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
            gp._log("warn", ...op)
          },
          error() {
            for (var pp = arguments.length, op = new Array(pp), Zp = 0; Zp < pp; Zp++) op[Zp] = arguments[Zp];
            gp._log("error", ...op)
          },
          critical() {
            for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
            console.error(pp, ...gp)
          },
          uninitializedWarning(pp) {
            gp.error(`You must initialize PostHog before calling ${pp}`)
          },
          createLogger: (op, gp) => GO(`${pp} ${op}`, gp)
        };
        return gp
      },
      wO = GO("[PostHog.js]"),
      PO = wO.createLogger;

    function HO(pp, op) {
      Sg(pp) && pp.forEach(op)
    }

    function uO(pp, op) {
      if (!kg(pp))
        if (Sg(pp)) pp.forEach(op);
        else if ((pp => pp instanceof FormData)(pp)) pp.forEach(((pp, gp) => op(pp, gp)));
      else
        for (const gp in pp) Vg.call(pp, gp) && op(pp[gp], gp)
    }
    const YO = function(pp) {
      for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
      for (const Tp of gp)
        for (const op in Tp) void 0 !== Tp[op] && (pp[op] = Tp[op]);
      return pp
    };

    function xO(pp) {
      const op = Object.keys(pp);
      let gp = op.length;
      const Zp = new Array(gp);
      for (; gp--;) Zp[gp] = [op[gp], pp[op[gp]]];
      return Zp
    }
    const QO = function(pp) {
        return function() {
          try {
            for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
            return pp.apply(this, gp)
          } catch (pp) {
            wO.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), wO.critical(pp)
          }
        }
      },
      EO = function(pp) {
        const op = {};
        return uO(pp, (function(pp, gp) {
          (sg(pp) && pp.length > 0 || Mg(pp)) && (op[gp] = pp)
        })), op
      };

    function hO(pp) {
      const op = vT({}, pp);
      for (const gp of ["name", "message", "stack", "cause", "errors"]) try {
        gp in pp && (op[gp] = pp[gp])
      } catch (pp) {}
      return op
    }
    const tO = ["herokuapp.com", "vercel.app", "netlify.app"];

    function eO(pp) {
      const op = null == pp ? void 0 : pp.hostname;
      if (!sg(op)) return !1;
      const gp = op.split(".").slice(-2).join(".");
      for (const Zp of tO)
        if (gp === Zp) return !1;
      return !0
    }

    function fO(pp, op, gp, Zp) {
      const {
        capture: Tp = !1,
        passive: zp = !0
      } = null != Zp ? Zp : {};
      null == pp || pp.addEventListener(op, gp, {
        capture: Tp,
        passive: zp
      })
    }

    function KO(pp) {
      return "ph_toolbar_internal" === pp.name
    }
    const NO = pp => {
      if (gg) {
        try {
          const op = pp + "=",
            gp = gg.cookie.split(";").filter((pp => pp.length));
          for (let pp = 0; gp.length > pp; pp++) {
            let Zp = gp[pp];
            for (;
              " " == Zp.charAt(0);) Zp = Zp.substring(1, Zp.length);
            if (0 === Zp.indexOf(op)) return decodeURIComponent(Zp.substring(op.length, Zp.length))
          }
        } catch (pp) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(pp) {
      return 0 > pp ? Math.ceil(pp) : Math.floor(pp)
    }), Number.isInteger || (Number.isInteger = function(pp) {
      return Mg(pp) && isFinite(pp) && Math.floor(pp) === pp
    });
    var pD = class pp {
        constructor(pp) {
          if (this.bytes = pp, 16 !== pp.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(op, gp, Zp, Tp) {
          if (!Number.isInteger(op) || !Number.isInteger(gp) || !Number.isInteger(Zp) || !Number.isInteger(Tp) || 0 > op || 0 > gp || 0 > Zp || 0 > Tp || op > 0xffffffffffff || gp > 4095 || Zp > 1073741823 || Tp > 4294967295) throw new RangeError("invalid field value");
          const zp = new Uint8Array(16);
          return zp[0] = op / Math.pow(2, 40), zp[1] = op / Math.pow(2, 32), zp[2] = op / Math.pow(2, 24), zp[3] = op / Math.pow(2, 16), zp[4] = op / 256, zp[5] = op, zp[6] = 112 | gp >>> 8, zp[7] = gp, zp[8] = 128 | Zp >>> 24, zp[9] = Zp >>> 16, zp[10] = Zp >>> 8, zp[11] = Zp, zp[12] = Tp >>> 24, zp[13] = Tp >>> 16, zp[14] = Tp >>> 8, zp[15] = Tp, new pp(zp)
        }
        toString() {
          let pp = "";
          for (let op = 0; this.bytes.length > op; op++) pp = pp + (this.bytes[op] >>> 4).toString(16) + (15 & this.bytes[op]).toString(16), 3 !== op && 5 !== op && 7 !== op && 9 !== op || (pp += "-");
          if (36 !== pp.length) throw new Error("Invalid UUIDv7 was generated");
          return pp
        }
        clone() {
          return new pp(this.bytes.slice(0))
        }
        equals(pp) {
          return 0 === this.compareTo(pp)
        }
        compareTo(pp) {
          for (let op = 0; 16 > op; op++) {
            const gp = this.bytes[op] - pp.bytes[op];
            if (0 !== gp) return Math.sign(gp)
          }
          return 0
        }
      },
      oD = class {
        generate() {
          const pp = this.generateOrAbort();
          if (!yg(pp)) return pp;
          {
            this._timestamp = 0;
            const pp = this.generateOrAbort();
            if (yg(pp)) throw new Error("Could not generate UUID after timestamp reset");
            return pp
          }
        }
        generateOrAbort() {
          const pp = (() => {
            const pp = Date.now();
            return Mg(pp) && isFinite(pp) ? Math.min(Math.max(Math.floor(pp), 0), 0xffffffffffff) : 0
          })();
          if (pp > this._timestamp) this._timestamp = pp, this._resetCounter();
          else {
            if (this._timestamp >= pp + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return pD.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new ZD
        }
      };
    let gD = pp => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let op = 0; pp.length > op; op++) pp[op] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return pp
    };
    No && !yg(No.crypto) && crypto.getRandomValues && (gD = pp => crypto.getRandomValues(pp));
    var ZD = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (gD(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let TD;
    const zD = () => OD().toString(),
      OD = () => (TD || (TD = new oD)).generate();
    let DD = "";
    const aD = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let BD = null;
    const ID = {
      _is_supported() {
        if (!Lg(BD)) return BD;
        if (BD = !1, gg) try {
          const pp = `__ph_cookie_support_${zD()}`;
          ID._set(pp, "xyz"), BD = '"xyz"' === NO(pp), ID._remove(pp)
        } catch (Zp) {
          BD = !1
        }
        return BD
      },
      _error(pp) {
        wO.error("cookieStore error: " + pp)
      },
      _get: NO,
      _parse(pp) {
        let op;
        try {
          op = JSON.parse(ID._get(pp)) || {}
        } catch (pp) {}
        return op
      },
      _set(pp, op, gp, Zp, Tp) {
        if (!gg) return !1;
        try {
          let zp = "",
            Op = "";
          const Dp = function(pp, op) {
            if (op) {
              let op = function(pp) {
                let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gg;
                if (DD) return DD;
                if (!op) return "";
                if (["localhost", "127.0.0.1"].includes(pp)) return "";
                const gp = pp.split(".");
                let Zp = Math.min(gp.length, 8);
                const Tp = "dmn_chk_" + zD();
                for (; !DD && Zp--;) {
                  const pp = gp.slice(Zp).join("."),
                    zp = Tp + "=1;domain=." + pp + ";path=/";
                  op.cookie = zp + ";max-age=3", op.cookie.includes(Tp) && (op.cookie = zp + ";max-age=0", DD = pp)
                }
                return DD
              }(pp);
              if (!op) {
                const gp = (pp => {
                  const op = pp.match(aD);
                  return op ? op[0] : ""
                })(pp);
                gp !== op && wO.info("Warning: cookie subdomain discovery mismatch", gp, op), op = gp
              }
              return op ? "; domain=." + op : ""
            }
            return ""
          }(gg.location.hostname, Zp);
          if (gp) {
            const pp = new Date;
            pp.setTime(pp.getTime() + 864e5 * gp), zp = "; expires=" + pp.toUTCString()
          }
          Tp && (Op = "; secure");
          const ap = pp + "=" + encodeURIComponent(JSON.stringify(op)) + zp + "; SameSite=Lax; path=/" + Dp + Op;
          return ap.length > 3686.4 && wO.warn("cookieStore warning: large cookie, len=" + ap.length), gg.cookie = ap, !0
        } catch (pp) {
          return !1
        }
      },
      _remove(pp, op) {
        if ((null == gg ? void 0 : gg.cookie) && (!op || !Lg(NO(pp)))) try {
          ID._set(pp, "", -1, op)
        } catch (pp) {
          return
        }
      }
    };
    let lD = null;
    const bD = {
        _is_supported() {
          if (!Lg(lD)) return lD;
          let pp = !0;
          if (yg(No)) pp = !1;
          else try {
            const op = "__mplssupport__";
            bD._set(op, "xyz"), '"xyz"' !== bD._get(op) && (pp = !1), bD._remove(op)
          } catch (Tp) {
            pp = !1
          }
          return pp || wO.error("localStorage unsupported; falling back to cookie store"), lD = pp, pp
        },
        _error(pp) {
          wO.error("localStorage error: " + pp)
        },
        _get(pp) {
          try {
            return null == No ? void 0 : No.localStorage.getItem(pp)
          } catch (pp) {
            bD._error(pp)
          }
          return null
        },
        _parse(pp) {
          try {
            return JSON.parse(bD._get(pp)) || {}
          } catch (pp) {}
          return null
        },
        _set(pp, op) {
          try {
            return null == No || No.localStorage.setItem(pp, JSON.stringify(op)), !0
          } catch (pp) {
            bD._error(pp)
          }
          return !1
        },
        _remove(pp) {
          try {
            null == No || No.localStorage.removeItem(pp)
          } catch (pp) {
            bD._error(pp)
          }
        }
      },
      jD = [Cp, Dp, jp, ap, rp, lp, Ip, Bp, ip],
      qD = [Fp, Rp, Np, po, so, yo, Lp, vo],
      CD = pp => pp + "_cpm",
      iD = ["__proto__", "constructor", "prototype"],
      UD = pp => {
        if (!Fg(pp)) return {};
        const op = {};
        return Object.keys(pp).forEach((gp => {
          -1 === iD.indexOf(gp) && (op[gp] = pp[gp])
        })), op
      },
      rD = function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const gp = {};
        return [...qD, ...op].forEach((op => {
          const Zp = pp[op];
          yg(Zp) || Lg(Zp) || "" === Zp || (gp[op] = Zp)
        })), gp
      },
      dD = pp => {
        let op = 5381,
          gp = 2166136261;
        for (let Zp = 0; pp.length > Zp; Zp++) {
          const Tp = pp.charCodeAt(Zp);
          op = 33 * op ^ Tp, gp = Math.imul(gp ^ Tp, 16777619)
        }
        return pp.length.toString(36) + "." + (op >>> 0).toString(36) + "." + (gp >>> 0).toString(36)
      },
      VD = (pp, op) => ({
        p: op,
        f: dD(JSON.stringify(pp))
      }),
      vD = (pp, op) => {
        if (!op) return {
          properties: [],
          isValid: !1
        };
        try {
          const gp = ID._parse(CD(pp)),
            Zp = (null == gp ? void 0 : gp.f) === dD(op) && Sg(gp.p);
          return {
            properties: Zp ? gp.p : [],
            isValid: Zp
          }
        } catch (pp) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      SD = (pp, op) => op + "|" + (ID._get(CD(pp)) || ""),
      RD = {},
      FD = {
        _is_supported: () => !0,
        _error(pp) {
          wO.error("memoryStorage error: " + pp)
        },
        _get: pp => pp in RD ? RD[pp] : null,
        _parse: pp => pp in RD ? RD[pp] : null,
        _set: (pp, op) => (RD[pp] = op, !0),
        _remove(pp) {
          delete RD[pp]
        }
      };
    let AD = null;
    const yD = {
      _is_supported() {
        if (!Lg(AD)) return AD;
        if (AD = !0, yg(No)) AD = !1;
        else try {
          const pp = "__support__";
          yD._set(pp, "xyz"), '"xyz"' !== yD._get(pp) && (AD = !1), yD._remove(pp)
        } catch (Zp) {
          AD = !1
        }
        return AD
      },
      _error(pp) {
        wO.error("sessionStorage error: ", pp)
      },
      _get(pp) {
        try {
          return null == No ? void 0 : No.sessionStorage.getItem(pp)
        } catch (pp) {
          yD._error(pp)
        }
        return null
      },
      _parse(pp) {
        try {
          return JSON.parse(yD._get(pp)) || null
        } catch (pp) {}
        return null
      },
      _set(pp, op) {
        try {
          return null == No || No.sessionStorage.setItem(pp, JSON.stringify(op)), !0
        } catch (pp) {
          yD._error(pp)
        }
        return !1
      },
      _remove(pp) {
        try {
          null == No || No.sessionStorage.removeItem(pp)
        } catch (pp) {
          yD._error(pp)
        }
      }
    };
    var sD = class {
      constructor(pp) {
        this._instance = pp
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
      optInOut(pp) {
        this.NZp._set(this._storageKey, pp ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.NZp._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: pp,
          opt_out_capturing_cookie_prefix: op,
          consent_persistence_name: gp
        } = this._instance.config;
        return gp || (op ? op + pp : "__ph_opt_in_out_" + pp)
      }
      get _storedConsent() {
        const pp = this.NZp._get(this._storageKey);
        return Yg(pp) ? 1 : Cg(xg, pp) ? 0 : -1
      }
      get NZp() {
        const pp = this._config.opt_out_capturing_persistence_type,
          op = "localStorage" === pp ? bD : ID,
          gp = op._is_supported() ? op : FD;
        if (!this._persistentStore || this._persistentStore !== gp) {
          this._persistentStore = gp;
          const op = "localStorage" === pp ? ID : bD;
          op._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Yg(op._get(this._storageKey))), op._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == og ? void 0 : og.doNotTrack, null == og ? void 0 : og.msDoNotTrack, Ig.doNotTrack, null == og ? void 0 : og.globalPrivacyControl].some((pp => Yg(pp)))
      }
    };

    function JD(pp, op) {
      var gp;
      const Zp = null == pp || null === (gp = pp.config) || void 0 === gp ? void 0 : gp.get_current_url;
      if (!Rg(Zp)) return op;
      try {
        const pp = Zp(op);
        return sg(pp) && pp ? pp : op
      } catch (pp) {
        return wO.error("Error in get_current_url, falling back to window.location.href", pp), op
      }
    }

    function LD(pp) {
      var op;
      return pp instanceof Element && ("__POSTHOG_TOOLBAR__" === pp.id || !!(null === (op = pp.closest) || void 0 === op ? void 0 : op.call(pp, ".toolbar-global-fade-container")))
    }

    function kD(pp) {
      return !!pp && 1 === pp.nodeType
    }

    function MD(pp, op) {
      return !!pp && !!pp.tagName && pp.tagName.toLowerCase() === op.toLowerCase()
    }

    function nD(pp) {
      return !!pp && 3 === pp.nodeType
    }

    function XD(pp) {
      return !!pp && 11 === pp.nodeType && kD(pp.host)
    }

    function mD(pp) {
      return pp ? ig(pp).split(/\s+/) : []
    }

    function WD(pp, op) {
      const gp = function(pp) {
        var op;
        const gp = null == No || null === (op = No.location) || void 0 === op ? void 0 : op.href;
        return yg(gp) ? void 0 : JD(pp, gp)
      }(op);
      return !!(gp && pp && pp.some((pp => gp.match(pp))))
    }

    function cD(pp) {
      let op = "";
      switch (typeof pp.className) {
        case "string":
          op = pp.className;
          break;
        case "object":
          op = (pp.className && "baseVal" in pp.className ? pp.className.baseVal : null) || pp.getAttribute("class") || "";
          break;
        default:
          op = ""
      }
      return mD(op)
    }

    function GD(pp) {
      return kg(pp) ? null : ig(pp).split(/(\s+)/).filter((pp => Ca(pp))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function wD(pp) {
      let op = "";
      return Oa(pp) && !Da(pp) && pp.childNodes && pp.childNodes.length && uO(pp.childNodes, (function(pp) {
        var gp;
        nD(pp) && pp.textContent && (op += null !== (gp = GD(pp.textContent)) && void 0 !== gp ? gp : "")
      })), ig(op)
    }

    function PD(pp) {
      var op;
      return yg(pp.target) ? pp.srcElement || null : (null === (op = pp.target) || void 0 === op ? void 0 : op.shadowRoot) ? pp.composedPath()[0] || null : pp.target || null
    }
    const HD = ["a", "button", "form", "input", "select", "textarea", "label"];

    function uD(pp, op) {
      const gp = pp.matches || pp.matchesSelector || pp.msMatchesSelector || pp.mozMatchesSelector || pp.webkitMatchesSelector || pp.oMatchesSelector;
      try {
        return !!gp && gp.call(pp, op)
      } catch (pp) {
        return !1
      }
    }

    function YD(pp, op) {
      if (yg(op)) return !0;
      for (const gp of pp)
        if (op.some((pp => uD(gp, pp)))) return !0;
      return !1
    }

    function xD(pp) {
      const op = pp.parentNode;
      return !(!op || !kD(op)) && op
    }
    const QD = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      ED = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      hD = [...ED, "+", "-", "\u2212", "\u2013"],
      tD = hD.length + 10,
      eD = ["button", "a", "input", "select", "textarea", "label"],
      fD = ["button", "link", "tab", "menuitem", "option"],
      KD = (pp, op) => /[a-z0-9]/i.test(op) ? Cg(hD, op) ? new RegExp(`\\b${op}\\b`).test(pp) : pp.includes(op) : pp === op,
      ND = pp => Cg(eD, pp.tagName.toLowerCase()) || Cg(fD, (pp.getAttribute("role") || "").toLowerCase());

    function pa(pp) {
      let op = "",
        gp = "";
      const Zp = pp => {
        kD(pp) && Oa(pp) && !Da(pp) && (op += ` ${wD(pp)}`, gp = gp || pp.getAttribute("aria-label") || "", uO(pp.childNodes, Zp))
      };
      Zp(pp), op = ig(op.replace(/\s+/g, " "));
      const Tp = (Ca(op) ? op : "").toLowerCase(),
        zp = pp.getAttribute("aria-label") || (Tp ? "" : gp);
      return {
        safeText: Tp,
        ariaLabel: ig(zp).toLowerCase()
      }
    }
    const oa = [".ph-no-rageclick", ".ph-no-capture"],
      ga = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function Za(pp, op) {
      if (!No || Ta(pp)) return !1;
      let gp, Zp, Tp;
      var zp, Op;
      if (Xg(op) ? (gp = !!op && oa, Zp = void 0, Tp = !1) : (gp = null !== (zp = null == op ? void 0 : op.css_selector_ignorelist) && void 0 !== zp ? zp : oa, Zp = null == op ? void 0 : op.content_ignorelist, Tp = null !== (Op = null == op ? void 0 : op.ignore_text_selection) && void 0 !== Op && Op), !1 === gp) return !1;
      if (Tp && function(pp) {
          return !(!pp || !kD(pp)) && (!!MD(pp, "textarea") || (MD(pp, "input") ? Cg(ga, (pp.getAttribute("type") || "").toLowerCase()) : function(pp) {
            var op;
            if (pp.isContentEditable) return !0;
            const gp = null === (op = pp.getAttribute) || void 0 === op ? void 0 : op.call(pp, "contenteditable");
            return "true" === gp || "" === gp
          }(pp)))
        }(pp)) return !1;
      const {
        targetElementList: Dp
      } = za(pp, !1);
      return !(Zp && function(pp, op) {
        let gp, {
          safeText: Zp,
          ariaLabel: Tp
        } = op;
        if (!0 === pp) gp = ED;
        else {
          if (!Sg(pp)) return !1;
          if (pp.length > tD) return wO.error(`[PostHog] content_ignorelist array cannot exceed ${tD} items. Use css_selector_ignorelist for more complex matching.`), !1;
          gp = pp.map((pp => pp.toLowerCase()))
        }
        return gp.some((pp => KD(Zp, pp) || KD(Tp, pp)))
      }(Zp, function(pp, op) {
        for (const gp of op)
          if (ND(gp)) return pa(gp);
        for (const gp of op) {
          try {
            if ("pointer" !== (null == No ? void 0 : No.getComputedStyle(gp).getPropertyValue("cursor"))) break
          } catch (pp) {
            break
          }
          const op = pa(gp);
          if (op.safeText || op.ariaLabel) return op
        }
        return pa(pp)
      }(pp, Dp)) || YD(Dp, gp))
    }
    const Ta = pp => !pp || MD(pp, "html") || !kD(pp),
      za = (pp, op) => {
        if (!No || Ta(pp)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let gp = !1;
        const Zp = [pp];
        let Tp = pp;
        for (; Tp.parentNode && !MD(Tp, "body");) {
          if (XD(Tp.parentNode)) {
            Zp.push(Tp.parentNode.host), Tp = Tp.parentNode.host;
            continue
          }
          const zp = xD(Tp);
          if (!zp) break;
          if (op || HD.indexOf(zp.tagName.toLowerCase()) > -1) gp = !0;
          else try {
            const pp = No.getComputedStyle(zp);
            pp && "pointer" === pp.getPropertyValue("cursor") && (gp = !0)
          } catch (pp) {}
          Zp.push(zp), Tp = zp
        }
        return {
          parentIsUsefulElement: gp,
          targetElementList: Zp
        }
      };

    function Oa(pp) {
      const op = new Set;
      let gp = 0;
      for (let zp = pp; zp.parentNode && !MD(zp, "body"); zp = zp.parentNode) {
        if (gp++ >= 1e3 || op.has(zp)) return !1;
        op.add(zp);
        const pp = cD(zp);
        if (Cg(pp, "ph-sensitive") || Cg(pp, "ph-no-capture")) return !1
      }
      if (Cg(cD(pp), "ph-include")) return !0;
      const Zp = pp.type || "";
      if (sg(Zp)) switch (Zp.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Tp = pp.name || pp.id || "";
      return !sg(Tp) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Tp.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Da(pp) {
      return !!(MD(pp, "input") && !["button", "checkbox", "submit", "reset"].includes(pp.type) || MD(pp, "select") || MD(pp, "textarea") || "true" === pp.getAttribute("contenteditable"))
    }
    const aa = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Ba = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Ia = [16, 15, 14, 13],
      la = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      ba = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      ja = /[0-9A-Za-z_]/;

    function qa(pp) {
      let op = 0,
        gp = !1;
      for (let Zp = pp.length - 1; Zp >= 0; Zp--) {
        let Tp = pp.charCodeAt(Zp) - 48;
        gp && (Tp *= 2, Tp > 9 && (Tp -= 9)), op += Tp, gp = !gp
      }
      return op % 10 == 0
    }

    function Ca(pp) {
      let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (kg(pp)) return !1;
      if (sg(pp)) {
        if (pp = ig(pp), op ? aa.test((pp || "").replace(/[- ]/g, "")) : function(pp) {
            let op;
            for (Ba.lastIndex = 0; op = Ba.exec(pp);) {
              const pp = op[2];
              if (!pp) continue;
              const gp = pp.replace(/[- ]/g, "");
              for (let op = 0; gp.length > op; op++)
                for (const pp of Ia) {
                  const Zp = op + pp;
                  if (gp.length >= Zp) {
                    const pp = gp.slice(op, Zp);
                    if (aa.test(pp) && qa(pp)) return !0
                  }
                }
            }
            return !1
          }(pp)) return !1;
        if (op ? la.test(pp) : function(pp) {
            let op;
            for (ba.lastIndex = 0; op = ba.exec(pp);) {
              const pp = op[1],
                gp = op[3];
              if (!(pp && gp && ja.test(pp) && ja.test(gp))) return !0
            }
            return !1
          }(pp)) return !1
      }
      return !0
    }

    function ia(pp) {
      let op = wD(pp);
      return op = `${op} ${Ua(pp)}`.trim(), Ca(op) ? op : ""
    }

    function Ua(pp) {
      let op = "";
      return pp && pp.childNodes && pp.childNodes.length && uO(pp.childNodes, (function(pp) {
        var gp;
        if (pp && "span" === (null === (gp = pp.tagName) || void 0 === gp ? void 0 : gp.toLowerCase())) try {
          const gp = wD(pp);
          op = `${op} ${gp}`.trim(), pp.childNodes && pp.childNodes.length && (op = `${op} ${Ua(pp)}`.trim())
        } catch (pp) {
          wO.error("[AutoCapture]", pp)
        }
      })), op
    }

    function ra(pp) {
      return pp.replace(/"|\\"/g, '\\"')
    }

    function da(pp) {
      const op = pp.attr__class;
      if (op) return Sg(op) ? op : mD(op)
    }
    const Va = PO("[Dead Clicks]"),
      va = () => !0,
      Sa = pp => {
        var op;
        const gp = !!(null === (op = pp.instance.persistence) || void 0 === op ? void 0 : op.get_property(Pp)),
          Zp = pp.instance.config.capture_dead_clicks;
        return Xg(Zp) ? Zp : !!Fg(Zp) || gp
      };
    var Ra = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(pp, op, gp) {
        this.instance = pp, this.isEnabled = op, this.onCapture = gp, this.startIfEnabledOrStop()
      }
      onRemoteConfig(pp) {
        if (!pp.ok) return;
        const op = pp.config;
        "captureDeadClicks" in op && (this.instance.persistence && this.instance.persistence.register({
          [Pp]: op.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(pp) {
        var op, gp, Zp;
        (null === (op = Ig.__PosthogExtensions__) || void 0 === op ? void 0 : op.initDeadClicksAutocapture) ? pp(): null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (Zp = gp.loadExternalDependency) || void 0 === Zp || Zp.call(gp, this.instance, "dead-clicks-autocapture", (op => {
          op ? Va.error("failed to load script", op) : pp()
        }))
      }
      _start() {
        var pp;
        if (gg) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (pp = Ig.__PosthogExtensions__) || void 0 === pp ? void 0 : pp.initDeadClicksAutocapture)) {
            const pp = Fg(this.instance.config.capture_dead_clicks) ? vT({}, this.instance.config.capture_dead_clicks) : {};
            pp.__onCapture = this.onCapture, this.onCapture && (pp.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = Ig.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, pp), this._lazyLoadedDeadClicksAutocapture.start(gg), Va.info("starting...")
          }
        } else Va.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Va.info("stopping..."))
      }
    };
    const Fa = PO("[SegmentIntegration]");

    function Aa(pp, op) {
      let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Zp = pp.config.segment;
      if (!Zp) return op();
      const {
        analytics: Tp,
        filterProperties: zp
      } = (pp => Rg(pp.register))(Op = Zp) ? {
        analytics: Op
      } : Op;
      var Op;
      ! function(pp, op, gp, Zp) {
        const Tp = op => {
            const Tp = () => op.anonymousId() || zD();
            pp.config.get_device_id = Tp, Zp && op.id() && (pp.register({
              distinct_id: op.id(),
              $device_id: Tp()
            }), pp.persistence.set_property(vo, Qo)), gp(Zp ? void 0 : op.anonymousId() || void 0)
          },
          zp = op.user();
        "then" in zp && Rg(zp.then) ? zp.then(Tp) : Tp(zp)
      }(pp, Tp, (gp => {
        Tp.register(function(pp, op) {
          let {
            filterProperties: gp
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Fa.warn("This browser does not have Promise support, and can not use the segment integration");
          const Zp = (Zp, Tp) => {
            if (!Tp) return Zp;
            const zp = !!op && Zp.event.anonymousId === op && !Zp.event.userId;
            zp || Zp.event.userId || Zp.event.anonymousId === pp.get_distinct_id() || (Fa.info("No userId set, resetting PostHog"), pp.reset()), zp || (op = void 0), Zp.event.userId && Zp.event.userId !== pp.get_distinct_id() && (Fa.info("UserId set, identifying with PostHog"), pp.identify(Zp.event.userId));
            let Op = pp.calculateEventProperties(Tp, Zp.event.properties);
            if (!kg(gp)) {
              const pp = Zp.event.properties || {},
                op = {};
              for (const gp of Object.keys(Op)) Vg.call(pp, gp) || (op[gp] = Op[gp]);
              const Tp = ((pp, op) => {
                const gp = Sg(pp) ? pp : [pp];
                let Zp = vT({}, op);
                for (const Tp of gp) try {
                  if (Zp = Tp(Zp), kg(Zp)) return null
                } catch (pp) {
                  return Fa.error("Error in Segment filterProperties:", pp), null
                }
                return Zp
              })(gp, op);
              if (kg(Tp)) return Zp;
              Op = Tp
            }
            return Zp.event.properties = Object.assign({}, Op, Zp.event.properties), Zp
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: pp => Zp(pp, pp.event.event),
            page: pp => Zp(pp, to),
            identify: pp => Zp(pp, fo),
            screen: pp => Zp(pp, "$screen")
          }
        }(pp, gp, {
          filterProperties: zp
        })).then((() => {
          op()
        }), (pp => {
          Fa.error("Failed to register the Segment integration", pp), op()
        }))
      }), gp)
    }
    const ya = "posthog-js";

    function sa(pp) {
      let {
        organization: op,
        projectId: gp,
        prefix: Zp,
        severityAllowList: Tp = ["error"],
        sendExceptionsToPostHog: zp = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Op => {
        var Dp, ap, Bp, Ip, lp;
        if ("*" !== Tp && !Tp.includes(Op.level) || !pp.__loaded) return Op;
        Op.tags || (Op.tags = {});
        const bp = pp.requestRouter.endpointFor("ui", `/project/${pp.config.token}/person/${pp.get_distinct_id()}`);
        Op.tags["PostHog Person URL"] = bp, pp.sessionRecordingStarted() && (Op.tags["PostHog Recording URL"] = pp.get_session_replay_url({
          withTimestamp: !0
        }));
        const jp = (null === (Dp = Op.exception) || void 0 === Dp ? void 0 : Dp.values) || [],
          qp = jp.map((pp => vT(vT({}, pp), {}, {
            stacktrace: pp.stacktrace ? vT(vT({}, pp.stacktrace), {}, {
              type: "raw",
              frames: (pp.stacktrace.frames || []).map((pp => vT(vT({}, pp), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Cp = {
            $exception_message: (null === (ap = jp[0]) || void 0 === ap ? void 0 : ap.value) || Op.message,
            $exception_type: null === (Bp = jp[0]) || void 0 === Bp ? void 0 : Bp.type,
            $exception_level: Op.level,
            $exception_list: qp,
            $sentry_event_id: Op.event_id,
            $sentry_exception: Op.exception,
            $sentry_exception_message: (null === (Ip = jp[0]) || void 0 === Ip ? void 0 : Ip.value) || Op.message,
            $sentry_exception_type: null === (lp = jp[0]) || void 0 === lp ? void 0 : lp.type,
            $sentry_tags: Op.tags
          };
        var ip;
        return op && gp && (Cp.$sentry_url = (Zp || "https://sentry.io/organizations/") + op + "/issues/?project=" + gp + "&query=" + Op.event_id), zp && (null === (ip = pp.exceptions) || void 0 === ip || ip.sendExceptionEvent(Cp)), Op
      }
    }
    var Ja = class {
        constructor(pp, op, gp, Zp, Tp, zp) {
          this.name = ya, this.setupOnce = function(Op) {
            Op(sa(pp, {
              organization: op,
              projectId: gp,
              prefix: Zp,
              severityAllowList: Tp,
              sendExceptionsToPostHog: null == zp || zp
            }))
          }
        }
      },
      La = class {
        constructor(pp) {
          this._onSessionIdChange = (pp, op, gp) => {
            gp && (gp.noSessionId || gp.activityTimeout || gp.sessionPastMaximumLength || gp.crossTabAdoption) && (wO.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: pp,
              changeReason: gp
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = pp, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var pp;
          this._unsubscribeSessionId = null === (pp = this._instance.sessionManager) || void 0 === pp ? void 0 : pp.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var pp;
          null === (pp = this._unsubscribeSessionId) || void 0 === pp || pp.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(pp, op) {
          var gp;
          const Zp = this._previousPageViewProperties(pp, op);
          return this._currentPageview = {
            pathname: null !== (gp = null == No ? void 0 : No.location.pathname) && void 0 !== gp ? gp : "",
            pageViewId: op,
            timestamp: pp
          }, this._instance.scrollManager.resetContext(), Zp
        }
        doPageLeave(pp) {
          var op;
          return this._previousPageViewProperties(pp, null === (op = this._currentPageview) || void 0 === op ? void 0 : op.pageViewId)
        }
        doEvent() {
          var pp;
          return {
            $pageview_id: null === (pp = this._currentPageview) || void 0 === pp ? void 0 : pp.pageViewId
          }
        }
        _previousPageViewProperties(pp, op) {
          const gp = this._currentPageview;
          if (!gp) return {
            $pageview_id: op
          };
          let Zp = {
            $pageview_id: op,
            $prev_pageview_id: gp.pageViewId
          };
          const Tp = this._instance.scrollManager.getContext();
          if (Tp && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: pp,
              lastScrollY: op,
              maxScrollY: gp,
              maxContentHeight: zp,
              lastContentY: Op,
              maxContentY: Dp
            } = Tp;
            if (!(yg(pp) || yg(op) || yg(gp) || yg(zp) || yg(Op) || yg(Dp))) {
              pp = Math.ceil(pp), op = Math.ceil(op), gp = Math.ceil(gp), zp = Math.ceil(zp), Op = Math.ceil(Op), Dp = Math.ceil(Dp);
              const Tp = pp > 1 ? fg(op / pp, 0, 1, wO) : 1,
                ap = pp > 1 ? fg(gp / pp, 0, 1, wO) : 1,
                Bp = zp > 1 ? fg(Op / zp, 0, 1, wO) : 1,
                Ip = zp > 1 ? fg(Dp / zp, 0, 1, wO) : 1;
              Zp = YO(Zp, {
                $prev_pageview_last_scroll: op,
                $prev_pageview_last_scroll_percentage: Tp,
                $prev_pageview_max_scroll: gp,
                $prev_pageview_max_scroll_percentage: ap,
                $prev_pageview_last_content: Op,
                $prev_pageview_last_content_percentage: Bp,
                $prev_pageview_max_content: Dp,
                $prev_pageview_max_content_percentage: Ip
              })
            }
          }
          return gp.pathname && (Zp.$prev_pageview_pathname = gp.pathname), gp.timestamp && (Zp.$prev_pageview_duration = (pp.getTime() - gp.timestamp.getTime()) / 1e3), Zp
        }
      };
    const ka = ["flags", "surveys"],
      Ma = {
        [Sp]: {
          exposure: "hidden"
        },
        [yp]: {
          exposure: "hidden"
        },
        [sp]: {
          exposure: "hidden"
        },
        [np]: {
          exposure: "hidden"
        },
        [Lp]: {
          exposure: "hidden"
        },
        [Mp]: {
          exposure: "hidden"
        },
        [Xp]: {
          exposure: "event"
        },
        [mp]: {
          exposure: "hidden"
        },
        [Yp]: {
          exposure: "hidden"
        },
        [Wp]: {
          exposure: "event"
        },
        [cp]: {
          exposure: "hidden"
        },
        [Gp]: {
          exposure: "event"
        },
        [wp]: {
          exposure: "event"
        },
        [Pp]: {
          exposure: "event"
        },
        [Hp]: {
          exposure: "hidden"
        },
        [xp]: {
          exposure: "event"
        },
        [Qp]: {
          exposure: "hidden"
        },
        [Ep]: {
          exposure: "hidden"
        },
        [Np]: {
          exposure: "hidden"
        },
        [po]: {
          exposure: "event"
        },
        [hp]: {
          exposure: "event",
          shouldSkipFromEventProperties: pp => Lg(pp)
        },
        [oo]: {
          exposure: "event"
        },
        [go]: {
          exposure: "event"
        },
        [Zo]: {
          exposure: "event"
        },
        [To]: {
          exposure: "event"
        },
        [zo]: {
          exposure: "hidden"
        },
        [jp]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Dp]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Op]: {
          exposure: "hidden"
        },
        [ap]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [rp]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [lp]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [bp]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [dp]: {
          exposure: "hidden"
        },
        [Vp]: {
          exposure: "hidden"
        },
        [Cp]: {
          exposure: "hidden"
        },
        [qp]: {
          exposure: "hidden"
        },
        [Do]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [ao]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Bo]: {
          exposure: "event"
        },
        [Io]: {
          exposure: "hidden"
        },
        [bo]: {
          exposure: "hidden"
        },
        [jo]: {
          exposure: "hidden"
        },
        [qo]: {
          exposure: "hidden"
        },
        [Co]: {
          exposure: "hidden"
        },
        [io]: {
          exposure: "event"
        },
        [Uo]: {
          exposure: "event"
        },
        [ro]: {
          exposure: "event"
        },
        [Vo]: {
          exposure: "event"
        },
        [ip]: {
          exposure: "hidden"
        },
        [Up]: {
          exposure: "hidden"
        },
        [Oo]: {
          exposure: "event"
        },
        [Bp]: {
          exposure: "hidden"
        },
        [Ip]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [vo]: {
          exposure: "hidden"
        },
        [So]: {
          exposure: "hidden"
        },
        [Ro]: {
          exposure: "hidden"
        },
        [Fo]: {
          exposure: "hidden"
        },
        [Ao]: {
          exposure: "hidden"
        },
        [yo]: {
          exposure: "hidden"
        },
        [so]: {
          exposure: "hidden"
        },
        [tp]: {
          exposure: "event"
        },
        [ep]: {
          exposure: "event"
        },
        [fp]: {
          exposure: "event"
        },
        [Kp]: {
          exposure: "event"
        },
        [ko]: {
          exposure: "event"
        },
        [Mo]: {
          exposure: "event"
        },
        [no]: {
          exposure: "hidden"
        },
        [Xo]: {
          exposure: "hidden"
        },
        [mo]: {
          exposure: "hidden"
        },
        [Wo]: {
          exposure: "hidden"
        },
        [co]: {
          exposure: "hidden"
        },
        [Go]: {
          exposure: "hidden"
        },
        [wo]: {
          exposure: "hidden"
        },
        [Po]: {
          exposure: "hidden"
        },
        [Ho]: {
          exposure: "hidden"
        },
        [uo]: {
          exposure: "event"
        }
      },
      na = [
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
      Xa = pp => {
        const op = Ma[pp];
        if (op) return op;
        for (const [gp, Zp] of na)
          if (0 === pp.indexOf(gp)) return Zp
      };

    function ma() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Zp) {
        return
      }
    }
    const Wa = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Zp) {
          return !1
        }
      },
      ca = (pp, op) => pp >= op && Wa(),
      Ga = (pp, op, gp, Zp) => {
        if (0 === pp) {
          if (Wa()) {
            const pp = op + 1;
            return pp === gp && Zp(), pp
          }
          return op
        }
        return 0
      },
      wa = (pp, op) => {
        try {
          let gp;
          return JSON.stringify(pp, ((pp, op) => {
            var Zp;
            return wg(op) ? (null !== (Zp = gp) && void 0 !== Zp || (gp = new WeakMap), gp.has(op) || gp.set(op, hO(op)), gp.get(op)) : "bigint" == typeof op ? op.toString() : op
          }), op)
        } catch (op) {
          return rg(pp)
        }
      },
      Pa = pp => {
        const op = null == gg ? void 0 : gg.createElement("a");
        return yg(op) ? null : (op.href = pp, op)
      },
      Ha = function(pp, op) {
        const gp = ((pp.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Zp;
        for (let Tp = 0; gp.length > Tp; Tp++) {
          const pp = gp[Tp].split("=");
          if (pp[0] === op) {
            Zp = pp;
            break
          }
        }
        if (!Sg(Zp) || 2 > Zp.length) return "";
        {
          let pp = Zp[1];
          try {
            pp = decodeURIComponent(pp)
          } catch (op) {
            wO.error("Skipping decoding for malformed query param: " + pp)
          }
          return pp.replace(/\+/g, " ")
        }
      },
      ua = function(pp, op, gp) {
        if (!pp || !op || !op.length) return pp;
        const Zp = pp.split("#"),
          Tp = Zp[1],
          zp = (Zp[0] || "").split("?"),
          Op = zp[1],
          Dp = zp[0],
          ap = (Op || "").split("&"),
          Bp = [];
        for (let lp = 0; ap.length > lp; lp++) {
          const pp = ap[lp].split("=");
          Sg(pp) && (op.includes(pp[0]) ? Bp.push(pp[0] + "=" + gp) : Bp.push(ap[lp]))
        }
        let Ip = Dp;
        return null != Op && (Ip += "?" + Bp.join("&")), null != Tp && (Ip += "#" + Tp), Ip
      },
      Ya = function(pp, op) {
        const gp = pp.match(new RegExp(op + "=([^&]*)"));
        return gp ? gp[1] : null
      },
      xa = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Qa = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...xa],
      Ea = "<masked>",
      ha = ["li_fat_id"];

    function ta(pp, op, gp) {
      if (!gg) return {};
      const Zp = op ? [...xa, ...gp || []] : [],
        Tp = ea(ua(gg.URL, Zp, Ea), pp),
        zp = function() {
          const pp = {};
          return uO(ha, (function(op) {
            const gp = NO(op);
            pp[op] = gp || null
          })), pp
        }();
      return YO(zp, Tp)
    }

    function ea(pp, op) {
      const gp = Qa.concat(op || []),
        Zp = {};
      return uO(gp, (function(op) {
        const gp = Ha(pp, op);
        Zp[op] = gp || null
      })), Zp
    }

    function fa(pp) {
      const op = function(pp) {
          return pp ? 0 === pp.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === pp.search("https?://(.*)bing.com") ? "bing" : 0 === pp.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === pp.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(pp),
        gp = "yahoo" != op ? "q" : "p",
        Zp = {};
      if (!Lg(op)) {
        Zp.$search_engine = op;
        const pp = gg ? Ha(gg.referrer, gp) : "";
        pp.length && (Zp.ph_keyword = pp)
      }
      return Zp
    }

    function Ka() {
      return navigator.language || navigator.userLanguage
    }

    function Na() {
      const pp = Ka();
      return "string" == typeof pp ? pp.split("-")[0] : void 0
    }
    const pB = "$direct";

    function oB() {
      return (null == gg ? void 0 : gg.referrer) || pB
    }

    function gB(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Zp = pp ? [...xa, ...op || []] : [],
        Tp = gp ? jT(null == Zg ? void 0 : Zg.href) : null == Zg ? void 0 : Zg.href,
        zp = null == Tp ? void 0 : Tp.substring(0, 1e3);
      return {
        r: oB().substring(0, 1e3),
        u: zp ? ua(zp, Zp, Ea) : void 0
      }
    }

    function ZB(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var gp;
      const {
        r: Zp,
        u: Tp
      } = pp, zp = op ? jT(Tp) : Tp, Op = {
        $referrer: Zp,
        $referring_domain: null == Zp ? void 0 : Zp == pB ? pB : null === (gp = Pa(Zp)) || void 0 === gp ? void 0 : gp.host
      };
      if (zp) {
        Op.$current_url = zp;
        const pp = Pa(zp);
        Op.$host = null == pp ? void 0 : pp.host, Op.$pathname = null == pp ? void 0 : pp.pathname;
        const op = ea(zp);
        YO(Op, op)
      }
      if (Zp) {
        const pp = fa(Zp);
        YO(Op, pp)
      }
      return Op
    }

    function TB() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Zp) {
        return
      }
    }
    const zB = {
        flags: Ip,
        surveys: ao
      },
      OB = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      DB = pp => `${pp}_cookie_identity_change_pending`,
      aB = pp => {
        let op = "",
          gp = 0;
        for (const Zp of pp) {
          const pp = encodeURIComponent(JSON.stringify(Zp).slice(1, -1)).length;
          if (gp + pp > 1e3) break;
          op += Zp, gp += pp
        }
        return op
      },
      BB = "main",
      IB = [jp, Dp, ap, rp, lp, Ip, bp, Cp],
      lB = pp => -1 !== IB.indexOf(pp),
      bB = [Lp, Mp],
      jB = pp => -1 !== bB.indexOf(pp),
      qB = (pp, op) => {
        try {
          return JSON.stringify(pp) === JSON.stringify(op)
        } catch (zp) {
          return pp === op
        }
      },
      CB = pp => {
        if (!pp) return {};
        const op = JSON.parse(pp);
        return Fg(op) ? op : {}
      },
      iB = (pp, op) => {
        uO(pp, ((gp, Zp) => {
          const Tp = Xa(Zp);
          Tp && "event" !== Tp.exposure || {}.hasOwnProperty.call(op, Zp) || delete pp[Zp]
        }))
      };
    var UB = class {
      constructor(pp, op) {
        let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !pp.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = pp, this._ownsSplitStorage = gp, this.props = {}, this._campaign_params_url = void 0, this._name = (pp => {
            let op = "";
            return pp.token && (op = pp.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), pp.persistence_name ? "ph_" + pp.persistence_name : "ph_" + op + "_posthog"
          })(pp), this._disabled = pp.disable_persistence || !!op, this.NZp = this._buildStorage(pp), this._splitStorage = this._resolveSplitStorage(pp), this.load(Zp), this._markLoadedCrossTabFeatureFlagChangesPending(), pp.debug && wO.info("Persistence loaded", pp.persistence, vT({}, this.props)), this.update_config(pp, pp, op), this.save(), No) {
          const pp = () => this.flush();
          fO(No, "beforeunload", pp, {
            capture: !1
          }), fO(No, "pagehide", pp, {
            capture: !1
          }), this._onStorage = pp => {
            if (this._splitStorageEligible && (!pp.storageArea || pp.storageArea === (null == No ? void 0 : No.localStorage)) && pp.key)
              if (pp.key !== this._name) {
                if (this._splitStorage) {
                  const op = ka.find((op => pp.key === this._groupEntryName(op)));
                  op && this._syncCrossTabFeatureFlagProperties(pp.key, op)
                }
              } else this._syncCrossTabFeatureFlagProperties(pp.key, BB)
          }, fO(No, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(pp) {
        Object.entries(pp).forEach((pp => {
          let [op, gp] = pp;
          const Zp = this._pendingCrossTabFeatureFlagChanges.get(op);
          if (!lB(op) || !0 === Zp) return;
          if (!0 === gp) return void this._setCrossTabFeatureFlagChangesPending(op, !0);
          const Tp = new Set(Zp || []);
          gp.forEach((pp => Tp.add(pp))), Tp.size && this._setCrossTabFeatureFlagChangesPending(op, Tp)
        }))
      }
      onCrossTabFeatureFlagChange(pp) {
        return this._crossTabFeatureFlagHandlers.add(pp), () => this._crossTabFeatureFlagHandlers.delete(pp)
      }
      destroy() {
        this._onStorage && No && (No.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(pp, op) {
        let gp, Zp, Tp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Zp = bD._get(pp), Lg(Zp)) {
            const pp = this._slotWriteState(op);
            return pp.storageValue = null, op !== BB && (pp.persisted = !1), !1
          }
          gp = CB(Zp)
        } catch (pp) {
          return !1
        }
        const zp = op === BB ? gp : bD._parse(this._name);
        if (zp && this._hasCrossTabFeatureFlagIdentityMismatch(zp)) return !1;
        const Op = this._mergeCrossTabFeatureFlagProperties(gp, op, Tp);
        return op === BB && this._splitStorage && !qB(this._partitionProps().main, gp) || this._rememberCrossTabStorageFingerprint(gp, op, !0, Zp), Op
      }
      _hasCrossTabFeatureFlagIdentityMismatch(pp) {
        const op = this.props[Rp],
          gp = pp[Rp];
        return !yg(op) && !yg(gp) && op !== gp
      }
      _rememberCrossTabStorageFingerprint(pp, op, gp, Zp) {
        const Tp = this._slotWriteState(op);
        Tp.storageValue = Zp, op !== BB && (Tp.persisted = gp);
        try {
          Tp.fingerprint = this._entryFingerprint(pp, op)
        } catch (pp) {
          Tp.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(pp, op, gp) {
        let Zp = !1;
        return IB.forEach((gp => {
          var Tp;
          const zp = null === (Tp = Xa(gp)) || void 0 === Tp ? void 0 : Tp.storageGroup;
          if (op === BB && this._splitStorage && zp || op !== BB && zp !== op) return;
          const Op = gp in pp,
            Dp = this._mergePendingCrossTabFeatureFlagChanges(gp, Op ? pp[gp] : void 0),
            ap = this._pendingCrossTabFeatureFlagChanges.has(gp) ? gp in this.props : Op;
          ap === gp in this.props && qB(Dp, this.props[gp]) || (ap ? this._setProp(gp, Dp, !1) : this._deleteProp(gp, !1), Zp = !0)
        })), Zp && gp && this._crossTabFeatureFlagHandlers.forEach((pp => pp())), Zp
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const pp = bD._get(this._name),
            op = this._slotWriteState(BB);
          let gp, Zp = !1,
            Tp = !1;
          if (pp !== op.storageValue)
            if (Lg(pp)) op.storageValue = null;
            else {
              if (gp = CB(pp), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(gp), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Tp = this._mergeCrossTabFeatureFlagProperties(gp, BB, !1), !this._splitStorage || qB(this._partitionProps().main, gp) ? this._rememberCrossTabStorageFingerprint(gp, BB, !0, pp) : op.storageValue = pp, Zp = !0
            } return this._splitStorage && ka.forEach((pp => {
            const op = bD._get(this._groupEntryName(pp)),
              zp = this._slotWriteState(pp),
              Op = gp || {},
              Dp = Zp && IB.some((op => {
                var gp;
                return (null === (gp = Xa(op)) || void 0 === gp ? void 0 : gp.storageGroup) === pp && op in Op
              }));
            if (op === zp.storageValue && !Dp) return;
            if (Lg(op)) return zp.storageValue = null, zp.persisted = !1, void(Dp && (Tp = this._mergeCrossTabFeatureFlagProperties(Op, pp, !1) || Tp));
            const ap = CB(op);
            Tp = this._mergeCrossTabFeatureFlagProperties(ap, pp, !1) || Tp, this._rememberCrossTabStorageFingerprint(ap, pp, !0, op)
          })), Tp
        } catch (Zp) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(pp, op) {
        this._pendingCrossTabFeatureFlagChanges.set(pp, op);
        const gp = Xa(pp);
        (null == gp ? void 0 : gp.volatile) || (this._slotWriteState((this._splitStorage ? null == gp ? void 0 : gp.storageGroup : void 0) || BB).fingerprint = void 0, this._markGroupDirty(pp))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        IB.forEach((pp => this._pendingCrossTabFeatureFlagChanges.set(pp, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const pp = bD._get(this._name),
            op = CB(pp);
          this._slotWriteState(BB).storageValue = pp, IB.forEach((pp => {
            var gp;
            const Zp = this._splitStorage ? null === (gp = Xa(pp)) || void 0 === gp ? void 0 : gp.storageGroup : void 0,
              Tp = Zp ? bD._get(this._groupEntryName(Zp)) : null;
            if (Zp) {
              const pp = this._slotWriteState(Zp);
              pp.storageValue = Tp, pp.persisted = !Lg(Tp)
            }
            const zp = Zp && !Lg(Tp) ? CB(Tp) : op;
            pp in this.props ? this._markPendingCrossTabFeatureFlagChanges(pp, zp[pp], this.props[pp]) : pp in zp && this._setCrossTabFeatureFlagChangesPending(pp, !0)
          }))
        } catch (Zp) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(pp, op) {
        const gp = this._pendingCrossTabFeatureFlagChanges.get(pp);
        if (!gp) return op;
        if (!0 === gp) return this.props[pp];
        if ("$active_feature_flags" === pp) {
          const Zp = new Set(Sg(op) ? op : []),
            Tp = new Set(Sg(this.props[pp]) ? this.props[pp] : []);
          return gp.forEach((pp => Tp.has(pp) ? Zp.add(pp) : Zp.delete(pp))), Array.from(Zp)
        }
        const Zp = Fg(op) ? vT({}, op) : {},
          Tp = Fg(this.props[pp]) ? this.props[pp] : {};
        return gp.forEach((pp => {
          pp in Tp ? Zp[pp] = Tp[pp] : delete Zp[pp]
        })), Zp
      }
      _markPendingCrossTabFeatureFlagChanges(pp, op, gp) {
        if (!lB(pp)) return;
        const Zp = this._pendingCrossTabFeatureFlagChanges.get(pp);
        if (!0 === Zp) return;
        let Tp = op;
        if (this._splitStorageEligible) try {
          var zp;
          const op = this._splitStorage ? null === (zp = Xa(pp)) || void 0 === zp ? void 0 : zp.storageGroup : void 0,
            gp = op ? this._groupEntryName(op) : this._name;
          Tp = CB(bD._get(gp))[pp]
        } catch (pp) {}
        const Op = new Set(Zp || []);
        if ("$active_feature_flags" === pp) {
          if (!yg(op) && !Sg(op) || !yg(Tp) && !Sg(Tp) || !Sg(gp)) return void this._setCrossTabFeatureFlagChangesPending(pp, !0);
          const Zp = new Set(op || []),
            zp = new Set(Tp || []),
            Dp = new Set(gp);
          new Set([...Zp, ...Dp]).forEach((pp => {
            Zp.has(pp) !== Dp.has(pp) && Op.add(pp)
          })), Op.forEach((pp => {
            zp.has(pp) === Dp.has(pp) && Op.delete(pp)
          }))
        } else {
          if (!Fg(gp)) return void(qB(Tp, gp) ? this._pendingCrossTabFeatureFlagChanges.delete(pp) : this._setCrossTabFeatureFlagChangesPending(pp, !0));
          {
            if (!yg(op) && !Fg(op) || yg(op) && Ag(gp) && yg(Tp)) return void this._setCrossTabFeatureFlagChangesPending(pp, !0);
            const Zp = Fg(op) ? op : {},
              zp = Fg(Tp) ? Tp : {};
            new Set([...Object.keys(Zp), ...Object.keys(gp)]).forEach((pp => {
              pp in Zp == pp in gp && qB(Zp[pp], gp[pp]) || Op.add(pp)
            })), Op.forEach((pp => {
              pp in zp == pp in gp && qB(zp[pp], gp[pp]) && Op.delete(pp)
            }))
          }
        }
        Op.size ? this._setCrossTabFeatureFlagChangesPending(pp, Op) : this._pendingCrossTabFeatureFlagChanges.delete(pp)
      }
      _saveDebounceMs() {
        var pp;
        const op = null === (pp = this._config) || void 0 === pp ? void 0 : pp.persistence_save_debounce_ms;
        return Mg(op) && op > 0 ? op : 0
      }
      _rememberCurrentCookieProperties(pp) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (pp) try {
            const op = rD(pp, this._config.cookie_persisted_properties || []),
              gp = VD(op, this._config.cookie_persisted_properties || []),
              Zp = JSON.stringify(op) + "|" + JSON.stringify(gp),
              Tp = ID._get(this._name) || void 0;
            Tp && SD(this._name, Tp) === Zp && (this._lastSeenCookiePropertiesFingerprint = Zp, this._lastSeenMainCookieValue = Tp)
          } catch (pp) {} else try {
            const pp = ID._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = pp ? SD(this._name, pp) : void 0, this._lastSeenMainCookieValue = pp
          } catch (pp) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(pp) {
        let op, gp = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !gp || this._cookieSyncSuppressed || !pp.cookieWinsOnConflict || "localstorage+cookie" !== pp.persistence.toLowerCase()) return !1;
        try {
          op = ID._get(this._name) || void 0
        } catch (pp) {}
        if (!op || op === this._lastSeenMainCookieValue) return !1;
        const Zp = SD(this._name, op);
        let Tp;
        try {
          Tp = UD(JSON.parse(op))
        } catch (pp) {
          return !1
        }
        if ((ID._get(this._name) || void 0) !== op) return !1;
        this._lastSeenCookiePropertiesFingerprint = Zp, this._lastSeenMainCookieValue = op;
        const zp = vD(this._name, op),
          Op = [...qD, ...zp.properties],
          bp = {};
        if (Object.keys(Tp).forEach((pp => {
            const op = Tp[pp];
            (yg(op) || Lg(op) || "" === op || "$user_state" === pp && "anonymous" !== op && "identified" !== op) && (bp[pp] = !0, delete Tp[pp])
          })), Ag(Tp)) return !1;
        const Up = "distinct_id" in Tp || "anonymous" === Tp.$user_state || "identified" === Tp.$user_state,
          dp = this.props,
          Vp = dp[Rp],
          vp = dp[vo],
          Sp = YO({}, dp);
        [...qD, ...pp.cookie_persisted_properties || []].forEach((pp => {
          if (-1 !== Op.indexOf(pp) && !(pp in Tp) && !bp[pp] && (Up || "distinct_id" !== pp && "$user_state" !== pp)) {
            const op = Sp[pp];
            (zp.isValid || -1 === qD.indexOf(pp) || !1 !== op && 0 !== op) && delete Sp[pp]
          }
        })), this.props = YO(Sp, Tp), IB.forEach((pp => {
          const op = pp in this.props;
          pp in dp === op && qB(dp[pp], this.props[pp]) || (op ? this._markPendingCrossTabFeatureFlagChanges(pp, dp[pp], this.props[pp]) : this._setCrossTabFeatureFlagChangesPending(pp, !0))
        })), !Up || "$user_state" in Tp || "$user_state" in this.props || this._setProp(vo, xo);
        const Fp = this.props[Rp],
          Ap = this.props[vo];
        return !Up || Fp === Vp && Ap === vp || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, yD._set(DB(this._name), !0), this._deleteProp(Cp), this._deleteProp(Dp), this._deleteProp(jp), this._deleteProp(ap), this._deleteProp(rp), this._deleteProp(lp), this._deleteProp(Ip), this._deleteProp(Bp), this._deleteProp(ip), "anonymous" !== Ap || "identified" !== vp && "anonymous" !== Tp.$user_state && (yg(Vp) || Fp === Vp) || (iB(this.props, Tp), this._deleteProp(qp)), "identified" === Ap ? this.props.$user_id = Fp : delete this.props.$user_id, this._deleteProp(yp)), !0
      }
      consumeCookieIdentityChange() {
        const pp = DB(this._name),
          op = this._cookieIdentityChangePending || !!yD._get(pp);
        return this._cookieIdentityChangePending = !1, op && yD._remove(pp), op
      }
      _beginCookieSyncSuppression() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !pp || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (yg(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[BB], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          pp ? this._publishSuppressedCookieSnapshot() : yg(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(pp) {
        -1 === OB.indexOf(pp.persistence.toLowerCase()) && (wO.critical("Unknown persistence type " + pp.persistence + "; falling back to localStorage+cookie"), pp.persistence = "localStorage+cookie");
        const op = function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Zp = [...qD, ...pp];
          return vT(vT({}, bD), {}, {
            _parse(pp) {
              try {
                let zp, Op = {};
                try {
                  zp = ID._get(pp) || void 0, Op = zp ? UD(JSON.parse(zp)) : {}
                } catch (pp) {}
                const Dp = JSON.parse(bD._get(pp) || "{}");
                let ap;
                if (op) {
                  const op = vD(pp, zp),
                    gp = [...qD, ...op.properties],
                    Bp = {};
                  Object.keys(Op).forEach((pp => {
                    const op = Op[pp];
                    Lg(op) || "" === op || "$user_state" === pp && "anonymous" !== op && "identified" !== op || (Bp[pp] = op)
                  }));
                  const Ip = "distinct_id" in Bp || "anonymous" === Bp.$user_state || "identified" === Bp.$user_state;
                  if (Object.keys(Bp).length > 0) {
                    var Tp;
                    const pp = Dp[Rp],
                      zp = null !== (Tp = Dp.$user_state) && void 0 !== Tp ? Tp : xo;
                    Zp.forEach((pp => {
                      if (-1 !== gp.indexOf(pp) && !(pp in Op) && (Ip || "distinct_id" !== pp && "$user_state" !== pp)) {
                        const gp = Dp[pp];
                        (op.isValid || -1 === qD.indexOf(pp) || !1 !== gp && 0 !== gp) && delete Dp[pp]
                      }
                    })), !Ip || "$user_state" in Op || "$user_state" in Dp || (Dp[vo] = xo), !Ip || ("distinct_id" in Bp ? Bp[Rp] : Dp[Rp]) === pp && ("$user_state" in Bp ? Bp[vo] : Dp[vo]) === zp || (jD.forEach((pp => delete Dp[pp])), "identified" === Bp.$user_state && "distinct_id" in Bp ? Dp.$user_id = Bp[Rp] : delete Dp.$user_id, "identified" !== Bp.$user_state && (delete Dp[Oo], delete Dp[qp]), delete Dp.__alias)
                  }
                  ap = YO(Dp, Bp)
                } else ap = YO(Op, Dp);
                return gp() || bD._set(pp, ap), ap
              } catch (pp) {}
              return null
            },
            _set(gp, Zp, Tp, zp, Op, Dp) {
              const ap = bD._set(gp, Zp, void 0, void 0, Dp);
              try {
                const Bp = rD(Zp, pp);
                if (Object.keys(Bp).length) {
                  if (op) {
                    const op = CD(gp),
                      Ip = VD(Bp, pp);
                    if (ID._set(op, Ip, Tp, zp, Op, Dp), ID._get(op) !== JSON.stringify(Ip)) {
                      ID._remove(op, zp);
                      const pp = rD(Zp);
                      return ID._set(gp, pp, Tp, zp, Op, Dp), ap
                    }
                  }
                  ID._set(gp, Bp, Tp, zp, Op, Dp)
                }
              } catch (pp) {
                bD._error(pp)
              }
              return ap
            },
            _remove(pp, op) {
              try {
                null == No || No.localStorage.removeItem(pp), ID._remove(pp, op), ID._remove(CD(pp), op)
              } catch (pp) {
                bD._error(pp)
              }
            }
          })
        }(pp.cookie_persisted_properties || [], pp.cookieWinsOnConflict, (() => !!this._disabled));
        let gp, Zp = !1,
          Tp = !1;
        const zp = pp.persistence.toLowerCase();
        return "localstorage" === zp && bD._is_supported() ? (gp = bD, Tp = !0) : "localstorage+cookie" === zp && op._is_supported() ? (gp = op, Tp = !0, Zp = !0) : "sessionstorage" === zp && yD._is_supported() ? gp = yD : "memory" === zp ? gp = FD : "cookie" === zp && ID._is_supported() ? (gp = ID, Zp = !0) : op._is_supported() ? (gp = op, Tp = !0, Zp = !0) : ID._is_supported() ? (gp = ID, Zp = !0) : gp = FD, this._splitStorageEligible = Tp, this._storesIdentityInCookie = Zp, gp
      }
      _groupEntryName(pp) {
        return `${this._name}__${pp}`
      }
      _resolveSplitStorage(pp) {
        return this._splitStorageEligible && !!pp.split_storage
      }
      properties() {
        const pp = {};
        return uO(this.props, ((op, gp) => {
          const Zp = Xa(gp);
          if (!Zp || "event" === Zp.exposure) {
            var Tp;
            if (null == Zp || null === (Tp = Zp.shouldSkipFromEventProperties) || void 0 === Tp ? void 0 : Tp.call(Zp, op)) return;
            pp[gp] = op
          }
        })), pp
      }
      load() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !pp) return;
        const op = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          gp = op ? bD._parse(this._name) : null;
        let Zp = {};
        if (op) try {
          Zp = UD(ID._parse(this._name)), uO(Zp, ((pp, op) => {
            (yg(pp) || Lg(pp) || "" === pp) && delete Zp[op]
          }))
        } catch (pp) {}
        const Tp = this.NZp._parse(this._name);
        if (Tp && (this.props = YO({}, Tp)), this._splitStorage && this._loadGroupEntries(), op && Tp) {
          var zp, Op;
          const pp = null == gp ? void 0 : gp[Rp],
            op = null !== (zp = null == gp ? void 0 : gp.$user_state) && void 0 !== zp ? zp : xo,
            Dp = Tp[Rp],
            ap = null !== (Op = Tp.$user_state) && void 0 !== Op ? Op : xo;
          if (Dp !== pp || ap !== op) {
            this._cookieIdentityChangePending = !0, this._disabled || yD._set(DB(this._name), !0);
            const gp = YO({}, this.props);
            jD.forEach((pp => delete gp[pp])), "anonymous" !== ap || "identified" !== op && "anonymous" !== Zp.$user_state && (yg(pp) || Dp === pp) || (iB(gp, Zp), delete gp[qp]), this.props = gp;
            const Tp = new Set;
            jD.forEach((pp => {
              var op;
              const gp = null === (op = Xa(pp)) || void 0 === op ? void 0 : op.storageGroup;
              gp && Tp.add(gp)
            })), Tp.forEach((pp => {
              if (this._disabled) return;
              const op = {};
              uO(this.props, ((gp, Zp) => {
                var Tp;
                (null === (Tp = Xa(Zp)) || void 0 === Tp ? void 0 : Tp.storageGroup) === pp && (op[Zp] = gp)
              })), Ag(op) ? (bD._remove(this._groupEntryName(pp)), this._slotState[pp] = {}) : bD._set(this._groupEntryName(pp), op) && (this._slotState[pp] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(op, pp)
              })
            }))
          }
        }
        yD._get(DB(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const pp of ka) {
          const op = bD._parse(this._groupEntryName(pp));
          if (op && !Ag(op)) {
            const gp = this._slotWriteState(pp);
            gp.persisted = !0, this._mainCarriesGroupKey(pp) || (gp.fingerprint = this._entryFingerprint(op, pp)), this._groupEntryIsStale(pp, op) || YO(this.props, op)
          }
        }
      }
      _mainCarriesGroupKey(pp) {
        return Object.keys(this.props).some((op => {
          var gp;
          return (null === (gp = Xa(op)) || void 0 === gp ? void 0 : gp.storageGroup) === pp
        }))
      }
      _groupEntryIsStale(pp, op) {
        const gp = zB[pp];
        if (!gp) return !1;
        const Zp = op[gp],
          Tp = this.props[gp];
        return Mg(Zp) && Mg(Tp) && Tp > Zp
      }
      refreshKey(pp) {
        var op;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(pp)) return;
        const gp = this._splitStorage ? null === (op = Xa(pp)) || void 0 === op ? void 0 : op.storageGroup : void 0,
          Zp = gp ? bD._parse(this._groupEntryName(gp)) : this.NZp._parse(this._name);
        if (Zp && pp in Zp) this._setProp(pp, Zp[pp], !1);
        else {
          if (gp) {
            const op = this.NZp._parse(this._name);
            if (op && pp in op) return void this._setProp(pp, op[pp], !1)
          }
          this._deleteProp(pp, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const pp = this._saveDebounceMs();
        pp > 0 ? yg(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), pp)) : this._writeNow()
      }
      flush() {
        yg(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !pp) return;
        pp || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || bB.forEach((pp => this.refreshKey(pp))));
        const op = !pp && !this._storageMigrationInProgress;
        op || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const gp = !!op && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && wO.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(gp && this._crossTabFeatureFlagHandlers.forEach((pp => pp())));
        const Zp = this._writeEntry(this.NZp, this._name, this.props, BB);
        "written" === Zp && this._rememberCurrentCookieProperties(this.props), "failed" !== Zp && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), gp && this._crossTabFeatureFlagHandlers.forEach((pp => pp()))
      }
      _writeNowSplit() {
        const {
          main: pp,
          groups: op
        } = this._partitionProps(), gp = this._writeEntry(this.NZp, this._name, pp, BB);
        "written" === gp && this._rememberCurrentCookieProperties(pp), "failed" !== gp && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), IB.forEach((pp => {
          var op;
          (null === (op = Xa(pp)) || void 0 === op ? void 0 : op.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(pp)
        })));
        for (const Tp of ka) {
          var Zp;
          const pp = op[Tp];
          if (Ag(pp) && !(null === (Zp = this._slotState[Tp]) || void 0 === Zp ? void 0 : Zp.persisted)) {
            IB.forEach((pp => {
              var op;
              (null === (op = Xa(pp)) || void 0 === op ? void 0 : op.storageGroup) === Tp && this._pendingCrossTabFeatureFlagChanges.delete(pp)
            }));
            continue
          }
          const gp = this._writeEntry(bD, this._groupEntryName(Tp), pp, Tp);
          "failed" !== gp && IB.forEach((pp => {
            const op = Xa(pp);
            (null == op ? void 0 : op.storageGroup) !== Tp || "written" !== gp && op.volatile || this._pendingCrossTabFeatureFlagChanges.delete(pp)
          }))
        }
      }
      _partitionProps() {
        const pp = {},
          op = {
            flags: {},
            surveys: {}
          };
        return uO(this.props, ((gp, Zp) => {
          var Tp;
          const zp = null === (Tp = Xa(Zp)) || void 0 === Tp ? void 0 : Tp.storageGroup;
          zp ? op[zp][Zp] = gp : pp[Zp] = gp
        })), {
          main: pp,
          groups: op
        }
      }
      _entryFingerprint(pp, op) {
        if (op === BB) return JSON.stringify(pp) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const gp = {};
        return uO(pp, ((pp, op) => {
          var Zp;
          gp[op] = (null === (Zp = Xa(op)) || void 0 === Zp ? void 0 : Zp.volatile) ? "__volatile__" : pp
        })), JSON.stringify(gp)
      }
      _writeEntry(pp, op, gp, Zp) {
        const Tp = this._slotWriteState(Zp);
        if (Zp !== BB && !Tp.pM && !yg(Tp.fingerprint)) return "skipped";
        let zp;
        try {
          if (zp = this._entryFingerprint(gp, Zp), zp === Tp.fingerprint) return Tp.pM = !1, "skipped"
        } catch (pp) {
          zp = void 0
        }
        return pp._set(op, gp, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Tp.pM = !1, Zp !== BB && (Tp.persisted = !0), yg(zp) || (Tp.fingerprint = zp), this._splitStorageEligible && (Tp.storageValue = bD._get(op)), "written") : (this._config.debug && wO.warn(`failed to persist storage entry "${op}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: pp = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), yg(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.NZp._remove(this._name, !1), this.NZp._remove(this._name, !0), !pp && this._ownsSplitStorage)
          for (const op of ka) bD._remove(this._groupEntryName(op));
        pp ? delete this._slotState[BB] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(pp, op, gp) {
        if (Fg(pp)) {
          this.syncCookieProperties(), yg(op) && (op = "None"), this._expire_days = yg(gp) ? this._default_expiry : gp;
          let Zp = !1;
          if (uO(pp, ((pp, gp) => {
              this.props.hasOwnProperty(gp) && this.props[gp] !== op || (this._setProp(gp, pp), Zp = !0)
            })), Zp) return this.save(), !0
        }
        return !1
      }
      register(pp, op) {
        if (Fg(pp)) {
          this.syncCookieProperties(), this._expire_days = yg(op) ? this._default_expiry : op;
          let gp = !1;
          if (uO(pp, ((op, Zp) => {
              pp.hasOwnProperty(Zp) && (this.props[Zp] !== op || Fg(op) || Sg(op)) && (this._setProp(Zp, op), gp = !0)
            })), gp) return this.save(), !0
        }
        return !1
      }
      unregister(pp) {
        this.syncCookieProperties();
        const op = "string" == typeof pp ? [pp] : pp;
        let gp = !1;
        for (const Zp of op) Zp in this.props && (this._deleteProp(Zp), gp = !0);
        gp && this.save()
      }
      update_campaign_params() {
        const pp = null == gg ? void 0 : gg.URL;
        if (pp === this._campaign_params_url) return;
        const op = ta(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          gp = !Ag(EO(op));
        return gp && this.register(op), this._campaign_params_url = pp, gp ? op : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const pp = null == gg ? void 0 : gg.referrer;
          return pp ? fa(pp) : {}
        }())
      }
      update_referrer_info() {
        var pp;
        this.register_once({
          $referrer: oB(),
          $referring_domain: (null == gg ? void 0 : gg.referrer) && (null === (pp = Pa(gg.referrer)) || void 0 === pp ? void 0 : pp.host) || pB
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const pp = gB(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [yo]: this._storesIdentityInCookie ? {
            r: aB(pp.r),
            u: pp.u ? aB(pp.u) : void 0
          } : pp
        }, void 0)
      }
      get_initial_props() {
        const pp = {};
        uO([Ao, Fo], (op => {
          const gp = this.props[op];
          gp && uO(gp, (function(op, gp) {
            pp["$initial_" + Ug(gp)] = op
          }))
        }));
        const op = this.props[yo];
        if (op) {
          const gp = function(pp) {
            const op = ZB(pp, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              gp = {};
            return uO(op, (function(pp, op) {
              gp[`$initial_${Ug(op)}`] = pp
            })), gp
          }(op, this._config.disable_capture_url_hashes);
          YO(pp, gp)
        }
        return pp
      }
      safe_merge(pp) {
        return uO(this.props, (function(op, gp) {
          gp in pp || (pp[gp] = op)
        })), pp
      }
      update_config(pp, op, gp) {
        const Zp = pp.persistence !== op.persistence,
          Tp = !((pp, op) => {
            if (pp.length !== op.length) return !1;
            const gp = [...pp].sort(),
              Zp = [...op].sort();
            return gp.every(((pp, op) => pp === Zp[op]))
          })(pp.cookie_persisted_properties || [], op.cookie_persisted_properties || []),
          zp = Zp || Tp,
          Op = pp.cookieWinsOnConflict !== op.cookieWinsOnConflict,
          Dp = pp.disable_persistence || !!gp,
          ap = !!this._disabled && !Dp;
        Dp || this._syncCookieProperties(op, ap), this._config = pp, !Dp && (Zp || Tp || Op) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(vT(vT({}, pp), {}, {
          cookie_persisted_properties: op.cookie_persisted_properties
        }), ap));
        const Bp = zp || Op ? this._buildStorage(pp) : this.NZp;
        this._truncateExistingPersonInfoForCookie();
        const Ip = this._resolveSplitStorage(pp),
          lp = zp || Ip !== this._splitStorage,
          bp = !Dp && (lp || pp.cross_subdomain_cookie !== this._cross_subdomain || pp.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(ap);
        this._storageMigrationInProgress = lp;
        try {
          if (this._default_expiry = this._expire_days = pp.cookie_expiration, this.set_disabled(Dp), this.set_cross_subdomain(pp.cross_subdomain_cookie), this.set_secure(pp.secure_cookie), lp) {
            const pp = this.props;
            this.clear(), this.NZp = Bp, this._splitStorage = Ip, this.props = pp, this.save()
          } else Op && (this.NZp = Bp, Dp || (delete this._slotState[BB], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, bp && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const pp = this.props[yo];
        if (!this._storesIdentityInCookie || !Fg(pp) || "string" != typeof pp.r) return;
        const op = aB(pp.r),
          gp = "string" == typeof pp.u ? aB(pp.u) : pp.u;
        op === pp.r && gp === pp.u || this._setProp(yo, vT(vT({}, pp), {}, {
          r: op,
          u: gp
        }))
      }
      set_disabled(pp) {
        this._disabled = pp, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(pp) {
        pp !== this._cross_subdomain && (this._cross_subdomain = pp, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(pp) {
        pp !== this._secure && (this._secure = pp, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(pp, op) {
        const gp = this.props.__timers || {};
        gp[pp] = op, this._setProp(np, gp), this.save()
      }
      remove_event_timer(pp) {
        const op = this.props.__timers || {},
          gp = op[pp];
        return yg(gp) || (delete op[pp], this._setProp(np, op), this.save()), gp
      }
      get_property(pp) {
        return this.props[pp]
      }
      set_property(pp, op) {
        this._setProp(pp, op), this.save()
      }
      _setProp(pp, op) {
        let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Zp;
        const Tp = this.props[pp];
        this.props[pp] = op, gp && ("distinct_id" !== pp && "$user_state" !== pp || Tp === op || (this._localIdentityChangePending = !0), jB(pp) && !qB(Tp, op) && this._metaIdentifierChangePending.add(pp), this._markPendingCrossTabFeatureFlagChanges(pp, Tp, op), (null === (Zp = Xa(pp)) || void 0 === Zp ? void 0 : Zp.volatile) || this._markGroupDirty(pp))
      }
      _deleteProp(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[pp], op && (lB(pp) && this._setCrossTabFeatureFlagChangesPending(pp, !0), jB(pp) && this._metaIdentifierChangePending.add(pp), this._markGroupDirty(pp))
      }
      _markGroupDirty(pp) {
        var op;
        const gp = null === (op = Xa(pp)) || void 0 === op ? void 0 : op.storageGroup;
        gp && (this._slotWriteState(gp).pM = !0)
      }
      _slotWriteState(pp) {
        return this._slotState[pp] || (this._slotState[pp] = {})
      }
    };
    const rB = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      dB = "events",
      VB = "cancelEvents",
      vB = "popover",
      SB = "api",
      RB = "widget",
      FB = "survey shown",
      AB = "survey dismissed",
      yB = "survey sent",
      sB = "$survey_id",
      JB = "$survey_iteration",
      LB = "$survey_last_seen_date",
      kB = "popover",
      MB = "inline";

    function nB(pp) {
      let op = !0;
      return {
        dispose() {
          if (op) {
            op = !1;
            const gp = pp();
            gp && Rg(gp.then) && gp.then(void 0, (() => {}))
          }
        }
      }
    }
    const XB = "product tour shown",
      mB = "$product_tour_last_seen_date",
      WB = "$product_tour_type",
      cB = PO("[RateLimiter]");
    var GB = class {
      constructor(pp) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = pp => {
          const op = pp.text;
          if (op && op.length) try {
            (JSON.parse(op).quota_limited || []).forEach((pp => {
              cB.info(`${pp||"events"} is quota limited.`), this.serverLimits[pp] = (new Date).getTime() + 6e4
            }))
          } catch (pp) {
            return void cB.warn(`could not rate limit - continuing. Error: "${null==pp?void 0:pp.message}"`, {
              text: op
            })
          }
        }, this.instance = pp, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var pp;
        return (null === (pp = this.instance.config.rate_limiting) || void 0 === pp ? void 0 : pp.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var pp;
        return Math.max((null === (pp = this.instance.config.rate_limiting) || void 0 === pp ? void 0 : pp.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var op, gp, Zp;
        const {
          captureEventsBurstLimit: Tp,
          captureEventsPerSecond: zp
        } = this, Op = (new Date).getTime(), Dp = null !== (op = null === (gp = this.instance.persistence) || void 0 === gp ? void 0 : gp.get_property("$capture_rate_limit")) && void 0 !== op ? op : {
          tokens: Tp,
          last: Op
        };
        Dp.tokens += (Op - Dp.last) / 1e3 * zp, Dp.last = Op, Dp.tokens > Tp && (Dp.tokens = Tp);
        const ap = 1 > Dp.tokens;
        if (ap || pp || (Dp.tokens = Math.max(0, Dp.tokens - 1)), ap && !pp) {
          const pp = (Mg(Dp.dropped) ? Dp.dropped : 0) + 1;
          Dp.dropped = pp, !this.lastEventRateLimited && this._captureWarning(pp) && (Dp.dropped = 0)
        }
        return this.lastEventRateLimited = ap, null === (Zp = this.instance.persistence) || void 0 === Zp || Zp.set_property("$capture_rate_limit", Dp), {
          isRateLimited: ap,
          remainingTokens: Dp.tokens
        }
      }
      _isPropertyAllowed(pp) {
        const op = this.instance.config.property_denylist;
        return !Sg(op) || !op.includes(pp)
      }
      _triggeringPage() {
        var pp;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Zg ? void 0 : Zg.pathname)) return `${null!==(pp=Zg.origin)&&void 0!==pp?pp:""}${Zg.pathname}`
      }
      _captureWarning(pp) {
        var op, gp;
        const {
          captureEventsBurstLimit: Zp,
          captureEventsPerSecond: Tp
        } = this, zp = this._triggeringPage(), Op = this._isPropertyAllowed("$session_id") ? null === (op = (gp = this.instance).get_session_id) || void 0 === op ? void 0 : op.call(gp) : void 0, Dp = [`${pp} event(s) dropped since the last warning`, zp ? `triggered on ${zp}` : void 0, Op ? `session ${Op}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Dp}. Config is set to ${Tp} events per second and ${Zp} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(pp) {
        const op = this.serverLimits[pp || "events"] || !1;
        return !1 !== op && (new Date).getTime() < op
      }
    };
    const wB = PO("[RemoteConfig]");
    var PB = class {
      constructor(pp) {
        this._instance = pp
      }
      get remoteConfig() {
        var pp;
        return null === (pp = Ig._POSTHOG_REMOTE_CONFIG) || void 0 === pp || null === (pp = pp[this._instance.config.token]) || void 0 === pp ? void 0 : pp.config
      }
      _loadRemoteConfigJs(pp) {
        var op, gp, Zp;
        (null === (op = Ig.__PosthogExtensions__) || void 0 === op ? void 0 : op.loadExternalDependency) ? null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (Zp = gp.loadExternalDependency) || void 0 === Zp || Zp.call(gp, this._instance, "remote-config", (() => pp(this.remoteConfig))): pp()
      }
      _loadRemoteConfigJSON(pp) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: pp
        })
      }
      load() {
        try {
          if (this.remoteConfig) return wB.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void wB.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((pp => {
            if (!pp) return wB.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((pp => {
              this._onRemoteConfig(pp.json, pp)
            }));
            this._onRemoteConfig(pp)
          }))
        } catch (Zp) {
          wB.error("Error loading remote config", Zp), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(pp, op) {
        !pp && op && (0 === op.statusCode ? op.error || wB.warn("Failed to fetch remote config from PostHog.") : wB.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(pp ? {
            ok: !0,
            config: pp
          } : {
            ok: !1
          })
        } catch (pp) {
          wB.error("Error applying remote config", pp)
        }
        if (!1 !== (null == pp ? void 0 : pp.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var gp;
          null === (gp = this._instance.featureFlags) || void 0 === gp || gp.ensureFlagsLoaded()
        } catch (pp) {
          wB.error("Error loading feature flags", pp)
        }
      }
    };
    var HB = Uint8Array,
      uB = Uint16Array,
      YB = Uint32Array,
      xB = new HB([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      QB = new HB([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      EB = new HB([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      hB = function(pp, op) {
        for (var gp = new uB(31), Zp = 0; 31 > Zp; ++Zp) gp[Zp] = op += 1 << pp[Zp - 1];
        var Tp = new YB(gp[30]);
        for (Zp = 1; 30 > Zp; ++Zp)
          for (var zp = gp[Zp]; gp[Zp + 1] > zp; ++zp) Tp[zp] = zp - gp[Zp] << 5 | Zp;
        return [gp, Tp]
      },
      tB = hB(xB, 2),
      eB = tB[1];
    tB[0][28] = 258, eB[258] = 28;
    for (var fB = hB(QB, 0)[1], KB = new uB(32768), NB = 0; 32768 > NB; ++NB) {
      var pI = (43690 & NB) >>> 1 | (21845 & NB) << 1;
      KB[NB] = ((65280 & (pI = (61680 & (pI = (52428 & pI) >>> 2 | (13107 & pI) << 2)) >>> 4 | (3855 & pI) << 4)) >>> 8 | (255 & pI) << 8) >>> 1
    }
    var oI = function(pp, op, gp) {
        for (var Zp = pp.length, Tp = 0, zp = new uB(op); Zp > Tp; ++Tp) ++zp[pp[Tp] - 1];
        var Op, Dp = new uB(op);
        for (Tp = 0; op > Tp; ++Tp) Dp[Tp] = Dp[Tp - 1] + zp[Tp - 1] << 1;
        if (gp) {
          Op = new uB(1 << op);
          var ap = 15 - op;
          for (Tp = 0; Zp > Tp; ++Tp)
            if (pp[Tp])
              for (var Bp = Tp << 4 | pp[Tp], Ip = op - pp[Tp], lp = Dp[pp[Tp] - 1]++ << Ip, bp = lp | (1 << Ip) - 1; bp >= lp; ++lp) Op[KB[lp] >>> ap] = Bp
        } else
          for (Op = new uB(Zp), Tp = 0; Zp > Tp; ++Tp) Op[Tp] = KB[Dp[pp[Tp] - 1]++] >>> 15 - pp[Tp];
        return Op
      },
      gI = new HB(288);
    for (NB = 0; 144 > NB; ++NB) gI[NB] = 8;
    for (NB = 144; 256 > NB; ++NB) gI[NB] = 9;
    for (NB = 256; 280 > NB; ++NB) gI[NB] = 7;
    for (NB = 280; 288 > NB; ++NB) gI[NB] = 8;
    var ZI = new HB(32);
    for (NB = 0; 32 > NB; ++NB) ZI[NB] = 5;
    var TI = oI(gI, 9, 0),
      zI = oI(ZI, 5, 0),
      OI = function(pp) {
        return (pp / 8 | 0) + (7 & pp && 1)
      },
      DI = function(pp, op, gp) {
        (null == op || 0 > op) && (op = 0), (null == gp || gp > pp.length) && (gp = pp.length);
        var Zp = new(pp instanceof uB ? uB : pp instanceof YB ? YB : HB)(gp - op);
        return Zp.set(pp.subarray(op, gp)), Zp
      },
      aI = function(pp, op, gp) {
        var Zp = op / 8 | 0;
        pp[Zp] |= gp <<= 7 & op, pp[Zp + 1] |= gp >>> 8
      },
      BI = function(pp, op, gp) {
        var Zp = op / 8 | 0;
        pp[Zp] |= gp <<= 7 & op, pp[Zp + 1] |= gp >>> 8, pp[Zp + 2] |= gp >>> 16
      },
      II = function(pp, op) {
        for (var gp = [], Zp = 0; pp.length > Zp; ++Zp) pp[Zp] && gp.push({
          s: Zp,
          f: pp[Zp]
        });
        var Tp = gp.length,
          zp = gp.slice();
        if (!Tp) return [new HB(0), 0];
        if (1 == Tp) {
          var Op = new HB(gp[0].s + 1);
          return Op[gp[0].s] = 1, [Op, 1]
        }
        gp.sort((function(pp, op) {
          return pp.f - op.f
        })), gp.push({
          s: -1,
          f: 25001
        });
        var Dp = gp[0],
          ap = gp[1],
          Bp = 0,
          Ip = 1,
          lp = 2;
        for (gp[0] = {
            s: -1,
            f: Dp.f + ap.f,
            l: Dp,
            r: ap
          }; Ip != Tp - 1;) Dp = gp[gp[lp].f > gp[Bp].f ? Bp++ : lp++], ap = gp[Bp != Ip && gp[lp].f > gp[Bp].f ? Bp++ : lp++], gp[Ip++] = {
          s: -1,
          f: Dp.f + ap.f,
          l: Dp,
          r: ap
        };
        var bp = zp[0].s;
        for (Zp = 1; Tp > Zp; ++Zp) zp[Zp].s > bp && (bp = zp[Zp].s);
        var jp = new uB(bp + 1),
          qp = lI(gp[Ip - 1], jp, 0);
        if (qp > op) {
          Zp = 0;
          var Cp = 0,
            ip = qp - op,
            Up = 1 << ip;
          for (zp.sort((function(pp, op) {
              return jp[op.s] - jp[pp.s] || pp.f - op.f
            })); Tp > Zp; ++Zp) {
            var rp = zp[Zp].s;
            if (op >= jp[rp]) break;
            Cp += Up - (1 << qp - jp[rp]), jp[rp] = op
          }
          for (Cp >>>= ip; Cp > 0;) {
            var dp = zp[Zp].s;
            op > jp[dp] ? Cp -= 1 << op - jp[dp]++ - 1 : ++Zp
          }
          for (; Zp >= 0 && Cp; --Zp) {
            var Vp = zp[Zp].s;
            jp[Vp] == op && (--jp[Vp], ++Cp)
          }
          qp = op
        }
        return [new HB(jp), qp]
      },
      lI = function(pp, op, gp) {
        return -1 == pp.s ? Math.max(lI(pp.l, op, gp + 1), lI(pp.r, op, gp + 1)) : op[pp.s] = gp
      },
      bI = function(pp) {
        for (var op = pp.length; op && !pp[--op];);
        for (var gp = new uB(++op), Zp = 0, Tp = pp[0], zp = 1, Op = function(pp) {
            gp[Zp++] = pp
          }, Dp = 1; op >= Dp; ++Dp)
          if (pp[Dp] == Tp && Dp != op) ++zp;
          else {
            if (!Tp && zp > 2) {
              for (; zp > 138; zp -= 138) Op(32754);
              zp > 2 && (Op(zp > 10 ? zp - 11 << 5 | 28690 : zp - 3 << 5 | 12305), zp = 0)
            } else if (zp > 3) {
              for (Op(Tp), --zp; zp > 6; zp -= 6) Op(8304);
              zp > 2 && (Op(zp - 3 << 5 | 8208), zp = 0)
            }
            for (; zp--;) Op(Tp);
            zp = 1, Tp = pp[Dp]
          } return [gp.subarray(0, Zp), op]
      },
      jI = function(pp, op) {
        for (var gp = 0, Zp = 0; op.length > Zp; ++Zp) gp += pp[Zp] * op[Zp];
        return gp
      },
      qI = function(pp, op, gp) {
        var Zp = gp.length,
          Tp = OI(op + 2);
        pp[Tp] = 255 & Zp, pp[Tp + 1] = Zp >>> 8, pp[Tp + 2] = 255 ^ pp[Tp], pp[Tp + 3] = 255 ^ pp[Tp + 1];
        for (var zp = 0; Zp > zp; ++zp) pp[Tp + zp + 4] = gp[zp];
        return 8 * (Tp + 4 + Zp)
      },
      CI = function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip) {
        aI(op, Ip++, gp), ++Tp[256];
        for (var lp = II(Tp, 15), bp = lp[0], jp = lp[1], qp = II(zp, 15), Cp = qp[0], ip = qp[1], Up = bI(bp), rp = Up[0], dp = Up[1], Vp = bI(Cp), vp = Vp[0], Sp = Vp[1], Rp = new uB(19), Fp = 0; rp.length > Fp; ++Fp) Rp[31 & rp[Fp]]++;
        for (Fp = 0; vp.length > Fp; ++Fp) Rp[31 & vp[Fp]]++;
        for (var Ap = II(Rp, 7), yp = Ap[0], sp = Ap[1], Jp = 19; Jp > 4 && !yp[EB[Jp - 1]]; --Jp);
        var Lp, kp, Mp, np, Xp = Bp + 5 << 3,
          mp = jI(Tp, gI) + jI(zp, ZI) + Op,
          Wp = jI(Tp, bp) + jI(zp, Cp) + Op + 14 + 3 * Jp + jI(Rp, yp) + (2 * Rp[16] + 3 * Rp[17] + 7 * Rp[18]);
        if (mp >= Xp && Wp >= Xp) return qI(op, Ip, pp.subarray(ap, ap + Bp));
        if (aI(op, Ip, 1 + (mp > Wp)), Ip += 2, mp > Wp) {
          Lp = oI(bp, jp, 0), kp = bp, Mp = oI(Cp, ip, 0), np = Cp;
          var cp = oI(yp, sp, 0);
          for (aI(op, Ip, dp - 257), aI(op, Ip + 5, Sp - 1), aI(op, Ip + 10, Jp - 4), Ip += 14, Fp = 0; Jp > Fp; ++Fp) aI(op, Ip + 3 * Fp, yp[EB[Fp]]);
          Ip += 3 * Jp;
          for (var Gp = [rp, vp], wp = 0; 2 > wp; ++wp) {
            var Pp = Gp[wp];
            for (Fp = 0; Pp.length > Fp; ++Fp) aI(op, Ip, cp[Hp = 31 & Pp[Fp]]), Ip += yp[Hp], Hp > 15 && (aI(op, Ip, Pp[Fp] >>> 5 & 127), Ip += Pp[Fp] >>> 12)
          }
        } else Lp = TI, kp = gI, Mp = zI, np = ZI;
        for (Fp = 0; Dp > Fp; ++Fp)
          if (Zp[Fp] > 255) {
            var Hp;
            BI(op, Ip, Lp[257 + (Hp = Zp[Fp] >>> 18 & 31)]), Ip += kp[Hp + 257], Hp > 7 && (aI(op, Ip, Zp[Fp] >>> 23 & 31), Ip += xB[Hp]);
            var Yp = 31 & Zp[Fp];
            BI(op, Ip, Mp[Yp]), Ip += np[Yp], Yp > 3 && (BI(op, Ip, Zp[Fp] >>> 5 & 8191), Ip += QB[Yp])
          } else BI(op, Ip, Lp[Zp[Fp]]), Ip += kp[Zp[Fp]];
        return BI(op, Ip, Lp[256]), Ip + kp[256]
      },
      iI = new YB([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      UI = (new HB(0), function() {
        for (var pp = new YB(256), op = 0; 256 > op; ++op) {
          for (var gp = op, Zp = 9; --Zp;) gp = (1 & gp && 3988292384) ^ gp >>> 1;
          pp[op] = gp
        }
        return pp
      }()),
      rI = function(pp, op, gp) {
        for (; gp; ++op) pp[op] = gp, gp >>>= 8
      };
    const dI = !!zg || !!Tg,
      VI = new WeakMap,
      vI = "text/plain";
    let SI = 0,
      RI = !1;
    const FI = (pp, op) => {
        const [gp, Zp] = pp.split("#"), [Tp, zp] = gp.split("?");
        if (!zp) return pp;
        const Op = zp.split("&").filter((pp => pp.split("=")[0] !== op)).join("&");
        return `${Tp}${Op?`?${Op}`:""}${Zp?`#${Zp}`:""}`
      },
      AI = function(pp, op) {
        let gp = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Zp;
        const [Tp, zp] = pp.split("?"), Op = vT({}, op), Dp = null !== (Zp = null == zp ? void 0 : zp.split("&").map((pp => {
          var op;
          const [Zp, Tp] = pp.split("="), zp = gp && null !== (op = Op[Zp]) && void 0 !== op ? op : Tp;
          return delete Op[Zp], `${Zp}=${zp}`
        }))) && void 0 !== Zp ? Zp : [], ap = function(pp) {
          let op, gp, Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Tp = [];
          return uO(pp, (function(pp, Zp) {
            yg(pp) || yg(Zp) || "undefined" === Zp || (op = encodeURIComponent((pp => pp instanceof File)(pp) ? pp.name : pp.toString()), gp = encodeURIComponent(Zp), Tp[Tp.length] = gp + "=" + op)
          })), Tp.join(Zp)
        }(Op);
        return ap && Dp.push(ap), Dp.length > 0 ? `${Tp}?${Dp.join("&")}` : Tp
      },
      yI = pp => {
        if (pp._encodedBody) return pp._encodedBody;
        const {
          data: op,
          compression: gp
        } = pp;
        if (!op) return;
        if (gp === rB.GZipJS) {
          const pp = function(pp, op) {
            void 0 === op && (op = {});
            var gp = function() {
                var pp = 4294967295;
                return {
                  p(op) {
                    for (var gp = pp, Zp = 0; op.length > Zp; ++Zp) gp = UI[255 & gp ^ op[Zp]] ^ gp >>> 8;
                    pp = gp
                  },
                  d: () => 4294967295 ^ pp
                }
              }(),
              Zp = pp.length;
            gp.p(pp);
            var Tp, zp, Op, Dp, ap = (Dp = 10 + ((Tp = op).filename && Tp.filename.length + 1 || 0), function(pp, op, gp, Zp, Tp, zp) {
                var Op = pp.length,
                  Dp = new HB(Zp + Op + 5 * (1 + Math.floor(Op / 7e3)) + 8),
                  ap = Dp.subarray(Zp, Dp.length - 8),
                  Bp = 0;
                if (!op || 8 > Op)
                  for (var Ip = 0; Op >= Ip; Ip += 65535) {
                    var lp = Ip + 65535;
                    Op > lp ? Bp = qI(ap, Bp, pp.subarray(Ip, lp)) : (ap[Ip] = zp, Bp = qI(ap, Bp, pp.subarray(Ip, Op)))
                  } else {
                    for (var bp = iI[op - 1], jp = bp >>> 13, qp = 8191 & bp, Cp = (1 << gp) - 1, ip = new uB(32768), Up = new uB(Cp + 1), rp = Math.ceil(gp / 3), dp = 2 * rp, Vp = function(op) {
                        return (pp[op] ^ pp[op + 1] << rp ^ pp[op + 2] << dp) & Cp
                      }, vp = new YB(25e3), Sp = new uB(288), Rp = new uB(32), Fp = 0, Ap = 0, yp = (Ip = 0, 0), sp = 0, Jp = 0; Op > Ip; ++Ip) {
                      var Lp = Vp(Ip),
                        kp = 32767 & Ip,
                        Mp = Up[Lp];
                      if (ip[kp] = Mp, Up[Lp] = kp, Ip >= sp) {
                        var np = Op - Ip;
                        if ((Fp > 7e3 || yp > 24576) && np > 423) {
                          Bp = CI(pp, ap, 0, vp, Sp, Rp, Ap, yp, Jp, Ip - Jp, Bp), yp = Fp = Ap = 0, Jp = Ip;
                          for (var Xp = 0; 286 > Xp; ++Xp) Sp[Xp] = 0;
                          for (Xp = 0; 30 > Xp; ++Xp) Rp[Xp] = 0
                        }
                        var mp = 2,
                          Wp = 0,
                          cp = qp,
                          Gp = kp - Mp & 32767;
                        if (np > 2 && Lp == Vp(Ip - Gp))
                          for (var wp = Math.min(jp, np) - 1, Pp = Math.min(32767, Ip), Hp = Math.min(258, np); Pp >= Gp && --cp && kp != Mp;) {
                            if (pp[Ip + mp] == pp[Ip + mp - Gp]) {
                              for (var Yp = 0; Hp > Yp && pp[Ip + Yp] == pp[Ip + Yp - Gp]; ++Yp);
                              if (Yp > mp) {
                                if (mp = Yp, Wp = Gp, Yp > wp) break;
                                var xp = Math.min(Gp, Yp - 2),
                                  Qp = 0;
                                for (Xp = 0; xp > Xp; ++Xp) {
                                  var Ep = Ip - Gp + Xp + 32768 & 32767,
                                    hp = Ep - ip[Ep] + 32768 & 32767;
                                  hp > Qp && (Qp = hp, Mp = Ep)
                                }
                              }
                            }
                            Gp += (kp = Mp) - (Mp = ip[kp]) + 32768 & 32767
                          }
                        if (Wp) {
                          vp[yp++] = 268435456 | eB[mp] << 18 | fB[Wp];
                          var tp = 31 & eB[mp],
                            ep = 31 & fB[Wp];
                          Ap += xB[tp] + QB[ep], ++Sp[257 + tp], ++Rp[ep], sp = Ip + mp, ++Fp
                        } else vp[yp++] = pp[Ip], ++Sp[pp[Ip]]
                      }
                    }
                    Bp = CI(pp, ap, zp, vp, Sp, Rp, Ap, yp, Jp, Ip - Jp, Bp)
                  }
                return DI(Dp, 0, Zp + OI(Bp) + 8)
              }(zp = pp, null == (Op = op).level ? 6 : Op.level, null == Op.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(zp.length)))) : 12 + Op.mem, Dp, 0, !0)),
              Bp = ap.length;
            return function(pp, op) {
              var gp = op.filename;
              if (pp[0] = 31, pp[1] = 139, pp[2] = 8, pp[8] = 2 > op.level ? 4 : 9 == op.level ? 2 : 0, pp[9] = 3, 0 != op.mtime && rI(pp, 4, Math.floor(new Date(op.mtime || Date.now()) / 1e3)), gp) {
                pp[3] = 8;
                for (var Zp = 0; gp.length >= Zp; ++Zp) pp[Zp + 10] = gp.charCodeAt(Zp)
              }
            }(ap, op), rI(ap, Bp - 8, gp.d()), rI(ap, Bp - 4, Zp), ap
          }(function(pp) {
            var op = pp.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(pp);
            for (var gp = new HB(pp.length + (pp.length >>> 1)), Zp = 0, Tp = function(pp) {
                gp[Zp++] = pp
              }, zp = 0; op > zp; ++zp) {
              if (Zp + 5 > gp.length) {
                var Op = new HB(Zp + 8 + (op - zp << 1));
                Op.set(gp), gp = Op
              }
              var Dp = pp.charCodeAt(zp);
              128 > Dp ? Tp(Dp) : 2048 > Dp ? (Tp(192 | Dp >>> 6), Tp(128 | 63 & Dp)) : Dp > 55295 && 57344 > Dp ? (Tp(240 | (Dp = 65536 + (1047552 & Dp) | 1023 & pp.charCodeAt(++zp)) >>> 18), Tp(128 | Dp >>> 12 & 63), Tp(128 | Dp >>> 6 & 63), Tp(128 | 63 & Dp)) : (Tp(224 | Dp >>> 12), Tp(128 | Dp >>> 6 & 63), Tp(128 | 63 & Dp))
            }
            return DI(gp, 0, Zp)
          }(wa(op)), {
            mtime: 0
          });
          return {
            contentType: vI,
            body: pp.buffer.slice(pp.byteOffset, pp.byteOffset + pp.byteLength),
            estimatedSize: pp.byteLength
          }
        }
        if (gp === rB.Base64) {
          const pp = function(pp) {
              return pp ? btoa(encodeURIComponent(pp).replace(/%([0-9A-F]{2})/g, ((pp, op) => String.fromCharCode(parseInt(op, 16))))) : pp
            }(wa(op)),
            gp = (pp => "data=" + encodeURIComponent("string" == typeof pp ? pp : wa(pp)))(pp);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: gp,
            estimatedSize: new Blob([gp]).size
          }
        }
        const Zp = wa(op);
        return {
          contentType: "application/json",
          body: Zp,
          estimatedSize: new Blob([Zp]).size
        }
      },
      sI = pp => {
        const op = () => "sendBeacon" === pp.transport ? {
          url: AI(pp.url, {
            compression: rB.Base64
          }),
          encodedBody: yI(vT(vT({}, pp), {}, {
            compression: rB.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: FI(pp.url, "compression"),
          encodedBody: yI(vT(vT({}, pp), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let gp;
        try {
          gp = yI(pp)
        } catch (gp) {
          if (vz(pp.compression, Ha(pp.url, "compression"))) return wO.error("Failed to gzip request body, sending uncompressed payload", gp), op();
          throw gp
        }
        return gp && vz(pp.compression, Ha(pp.url, "compression")) && !((Zp = gp.body) instanceof ArrayBuffer ? Vz(new Uint8Array(Zp)) : ArrayBuffer.isView(Zp) && Vz(new Uint8Array(Zp.buffer, Zp.byteOffset, Zp.byteLength))) ? (RI = !0, op()) : {
          url: pp.url,
          encodedBody: gp
        };
        var Zp
      },
      JI = pp => {
        try {
          return sI(pp)
        } catch (zp) {
          var op;
          return wO.error(zp), void(null === (op = pp.callback) || void 0 === op || op.call(pp, {
            statusCode: 0,
            error: zp
          }))
        }
      },
      LI = function() {
        var pp = Eg((function*(pp) {
          const op = yield function(pp) {
            return sz.apply(this, arguments)
          }(wa(pp.data), zp.DEBUG, {
            rethrow: !0
          });
          if (!op) return pp;
          const gp = yield op.arrayBuffer();
          return vT(vT({}, pp), {}, {
            _encodedBody: {
              contentType: vI,
              body: gp,
              estimatedSize: gp.byteLength
            }
          })
        }));
        return function(op) {
          return pp.apply(this, arguments)
        }
      }(),
      kI = /Failed to fetch|NetworkError|Load failed/i,
      MI = pp => "TypeError" === (null == pp ? void 0 : pp.name) && kI.test((null == pp ? void 0 : pp.message) || ""),
      nI = pp => {
        try {
          const op = function(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof pp || !pp) return;
            const gp = pp.trim(),
              Zp = /^\d+\s*,/.test(gp) ? gp.slice(0, gp.indexOf(",")).trim() : gp;
            if (/^\d+$/.test(Zp)) {
              const pp = 1e3 * Math.min(Number(Zp), 300);
              return pp > 0 ? pp : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Zp)) return;
            const Tp = /^\w{3} \w{3} /.test(Zp) ? Zp + " GMT" : Zp,
              zp = Date.parse(Tp) - op;
            return Number.isFinite(zp) && zp > 0 ? Math.min(zp, aT) : void 0
          }(pp());
          return yg(op) ? void 0 : Math.min(op, 3e4)
        } catch (pp) {
          return
        }
      },
      XI = pp => {
        const op = JI(pp);
        if (!op) return;
        const gp = new zg;
        VI.set(gp, !0);
        const {
          url: Zp,
          encodedBody: Tp
        } = op;
        gp.open(pp.method || "GET", Zp, !0);
        const {
          contentType: zp,
          body: Op
        } = null != Tp ? Tp : {};
        uO(pp.headers, (function(pp, op) {
          gp.setRequestHeader(op, pp)
        })), zp && gp.setRequestHeader("Content-Type", zp), pp.timeout && (gp.timeout = pp.timeout), gp.onreadystatechange = () => {
          if (4 === gp.readyState) {
            var op;
            const Zp = {
              statusCode: gp.status,
              text: gp.responseText
            };
            if (200 === gp.status) try {
              Zp.json = JSON.parse(gp.responseText)
            } catch (pp) {}
            null === (op = pp.callback) || void 0 === op || op.call(pp, Zp, nI((() => gp.getResponseHeader("Retry-After"))))
          }
        }, gp.send(Op)
      },
      mI = pp => {
        const op = JI(pp);
        if (!op) return;
        const {
          url: gp,
          encodedBody: Zp
        } = op, {
          contentType: Tp,
          body: zp,
          estimatedSize: Op
        } = null != Zp ? Zp : {}, Dp = new Headers;
        uO(pp.headers, (function(pp, op) {
          Dp.append(op, pp)
        })), Tp && Dp.append("Content-Type", Tp);
        let ap = null,
          Bp = !1;
        if (Og) {
          const op = new Og;
          ap = {
            signal: op.signal,
            timeout: setTimeout((() => {
              Bp = !0;
              try {
                op.abort(bT("AbortError", "PostHog request timed out" + ((gp = pp.timeout) ? ` after ${gp}ms` : "")))
              } catch (pp) {
                lp(pp)
              }
              var gp
            }), pp.timeout)
          }
        }
        let Ip = !1;
        const lp = op => {
          var gp;
          Ip || (Ip = !0, Bp && "AbortError" === (null == op ? void 0 : op.name) || MI(op) ? wO.warn(op) : wO.error(op), null === (gp = pp.callback) || void 0 === gp || gp.call(pp, {
            statusCode: 0,
            error: op
          }))
        };
        let bp = 0;
        const jp = () => {
          SI -= bp, bp = 0, ap && clearTimeout(ap.timeout)
        };
        try {
          const op = vT({
              method: (null == pp ? void 0 : pp.method) || "GET",
              headers: Dp,
              referrerPolicy: "strict-origin",
              body: zp,
              signal: null == ap ? void 0 : ap.signal
            }, pp.fetchOptions),
            Zp = null != Op ? Op : yg(zp) ? 0 : void 0;
          op.keepalive = "POST" === op.method && !pp._keepaliveDisabled && !1 !== op.keepalive && op.body === zp && !yg(Zp) && Zp >= 0 && 52428.8 > SI + Zp, op.keepalive && (bp = Zp, SI += bp), Tg(gp, op).then((op => op.text().then((gp => {
            var Zp;
            if (Ip) return;
            const Tp = {
              statusCode: op.status,
              text: gp
            };
            if (200 === op.status) try {
              Tp.json = JSON.parse(gp)
            } catch (pp) {
              wO.error(pp)
            }
            Ip = !0, jp(), null === (Zp = pp.callback) || void 0 === Zp || Zp.call(pp, Tp, nI((() => op.headers.get("Retry-After"))))
          })))).catch((pp => {
            jp(), lp(pp)
          })).finally(jp)
        } catch (pp) {
          jp(), lp(pp)
        }
      },
      WI = pp => {
        try {
          var op;
          const {
            url: gp,
            encodedBody: Zp
          } = sI(pp), {
            contentType: Tp,
            body: zp,
            estimatedSize: Op
          } = null != Zp ? Zp : {};
          if (!zp) return;
          const Dp = zp instanceof Blob ? zp : new Blob([zp], {
            type: Tp
          });
          if (og.sendBeacon(gp, Dp)) return;
          const ap = Sg(pp.data) ? pp.data : null === (op = pp.data) || void 0 === op ? void 0 : op.batch;
          if (Sg(ap) && ap.length > 1 && (null != Op ? Op : 0) > 16384) {
            const op = Math.ceil(ap.length / 2),
              gp = op => Sg(pp.data) ? op : vT(vT({}, pp.data), {}, {
                batch: op
              });
            return WI(vT(vT({}, pp), {}, {
              data: gp(ap.slice(0, op))
            })), void WI(vT(vT({}, pp), {}, {
              data: gp(ap.slice(op))
            }))
          }
          wO.warn(`Beacon of ~${null!=Op?Op:0} bytes was rejected by the browser, falling back to ${Tg?"fetch":"XHR"}`), Tg ? mI(vT(vT({}, pp), {}, {
            _keepaliveDisabled: !0
          })) : XI(pp)
        } catch (pp) {
          wO.warn("Beacon send failed", pp)
        }
      },
      cI = (pp, op, gp, Zp) => {
        const Tp = "query" === Zp ? "POST" === op ? "sent_at" : "_" : void 0;
        return AI(gp === rB.GZipJS ? FI(pp, "compression") : pp, vT(vT({}, Tp ? {
          [Tp]: Date.now().toString()
        } : {}), gp === rB.GZipJS ? {} : {
          compression: gp
        }))
      },
      GI = (() => {
        const pp = [];
        return Tg && pp.push({
          transport: "fetch",
          method: mI
        }), zg && pp.push({
          transport: "XHR",
          method: XI
        }), (null == og ? void 0 : og.sendBeacon) && pp.push({
          transport: "sendBeacon",
          method: WI
        }), pp
      })();
    let wI = !dI && -1 === (null == ag ? void 0 : ag.indexOf("MSIE")) && -1 === (null == ag ? void 0 : ag.indexOf("Mozilla"));

    function PI(pp, op, gp) {
      var Zp, Tp, zp;
      gp && (op = vT(vT({}, op), {}, {
        callback: pp => gp(pp)
      })), pp.__loaded ? wI ? pp.__request_queue.push(op) : pp.rateLimiter.isServerRateLimited(op.batchKey) ? op.fireCallbackOnDrop && (null === (Tp = op.callback) || void 0 === Tp || Tp.call(op, {
        statusCode: 429
      })) : (op.transport = op.transport || pp.config.api_transport, op.headers = vT(vT({}, pp.config.request_headers), op.headers), op.compression = "best-available" === op.compression ? null !== (Zp = pp.compression) && void 0 !== Zp ? Zp : op.compressionFallback : op.compression, (yg(pp.config.disable_beacon) ? pp.config.__preview_disable_beacon : pp.config.disable_beacon) && (op.disableTransport = ["sendBeacon"]), op.fetchOptions = op.fetchOptions || pp.config.fetch_options, ((pp, op) => {
        var gp, Zp, Tp;
        const zp = vT(vT({}, pp), {}, {
          callback: null != op ? op : op => {
            var gp;
            return null === (gp = pp.callback) || void 0 === gp ? void 0 : gp.call(pp, op)
          }
        });
        zp.timeout = zp.timeout || 6e4;
        const Op = null !== (gp = zp.transport) && void 0 !== gp ? gp : "fetch";
        "sendBeacon" === Op && yg(zp.compression) && zp.data && (zp.compression = rB.Base64), "POST" === zp.method && zp.data && ("capture-body" === zp.timestampMode ? zp.data = (pp => {
          var op, gp;
          const Zp = (Sg(pp) ? pp : [pp]).map((pp => vT(vT({}, pp), pp.timestamp instanceof Date && !isNaN(pp.timestamp.getTime()) ? {
              timestamp: pp.timestamp.toISOString()
            } : {}))),
            Tp = Zp[0];
          return {
            api_key: null !== (op = null == Tp || null === (gp = Tp.properties) || void 0 === gp ? void 0 : gp.token) && void 0 !== op ? op : null == Tp ? void 0 : Tp.token,
            batch: Zp,
            sent_at: (new Date).toISOString()
          }
        })(zp.data) : "body" === zp.timestampMode && (zp.data = function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Sg(pp) ? pp.map((pp => vT(vT({}, pp), {}, {
            sent_at: op
          }))) : vT(vT({}, pp), {}, {
            sent_at: op
          })
        }(zp.data))), zp.url = cI(zp.url, zp.method, zp.compression, zp.timestampMode);
        const Dp = GI.filter((pp => !zp.disableTransport || !pp.transport || !zp.disableTransport.includes(pp.transport))),
          ap = null !== (Zp = null === (Tp = function(pp, op) {
            for (let gp = 0; pp.length > gp; gp++)
              if (op(pp[gp])) return pp[gp]
          }(Dp, (pp => pp.transport === Op))) || void 0 === Tp ? void 0 : Tp.method) && void 0 !== Zp ? Zp : Dp[0].method;
        if (!ap) throw new Error("No available transport method");
        const Bp = pp => {
          try {
            ap(pp)
          } catch (pp) {
            var op;
            MI(pp) ? wO.warn(pp) : wO.error(pp), null === (op = zp.callback) || void 0 === op || op.call(zp, {
              statusCode: 0,
              error: pp
            })
          }
        };
        "sendBeacon" !== Op && !zp.preferSyncCompression && zp.data && zp.compression === rB.GZipJS && Dg && "undefined" != typeof Promise && !RI ? LI(zp).then((pp => {
          Bp(pp)
        })).catch((op => {
          if (Sz(op)) return RI = !0, void Bp(vT(vT({}, zp), {}, {
            compression: void 0,
            url: cI(pp.url, pp.method, void 0, pp.timestampMode)
          }));
          (pp => {
            if (!pp || "object" != typeof pp) return !1;
            const op = "name" in pp ? String(pp.name) : "";
            return Sz(pp) || op === dz
          })(op) && (RI = !0), Bp(zp)
        })) : Bp(zp)
      })(op, ((Zp, Tp) => {
        var zp, Op, Dp;
        pp.rateLimiter.checkForLimiting(Zp), 400 > Zp.statusCode || null === (zp = (Op = pp.config).on_request_error) || void 0 === zp || zp.call(Op, Zp), gp ? gp(Zp, Tp) : null === (Dp = op.callback) || void 0 === Dp || Dp.call(op, Zp)
      }))) : op.fireCallbackOnDrop && (null === (zp = op.callback) || void 0 === zp || zp.call(op, {
        statusCode: 0
      }))
    }
    var HI = class {
      constructor(pp, op) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = fg((null == op ? void 0 : op.flush_interval_ms) || 3e3, 250, 5e3, wO.createLogger("flush interval"), 3e3), this._sendRequest = pp
      }
      enqueue(pp) {
        this._queue.push(pp), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const pp = this._queue.length > 0 ? this._formatQueue() : {},
          op = Object.values(pp);
        [...op.filter((pp => 0 === pp.url.indexOf("/e"))), ...op.filter((pp => 0 !== pp.url.indexOf("/e")))].map((pp => {
          this._sendRequestSafely(vT(vT({}, pp), {}, {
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
          const pp = this._formatQueue();
          for (const op in pp) this._sendRequestSafely(pp[op])
        }
      }
      _sendRequestSafely(pp, op) {
        try {
          this._sendRequest(pp, op)
        } catch (pp) {
          wO.error(pp)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const pp = {},
          op = {};
        uO(this._queue, (gp => {
          var Zp;
          const Tp = gp,
            zp = ((Tp ? Tp.batchKey : null) || Tp.url) + (Tp.batchGroup ? `:${Tp.batchGroup}` : "");
          yg(pp[zp]) && (pp[zp] = vT(vT({}, Tp), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), op[zp] = []), null === (Zp = pp[zp].data) || void 0 === Zp || Zp.push(Tp.data), Tp.callback && op[zp].push(Tp.callback)
        }));
        for (const gp in op) {
          const Zp = op[gp];
          Zp.length && (pp[gp].callback = pp => {
            for (const op of Zp) op(pp)
          })
        }
        return this._queue = [], pp
      }
    };
    const uI = ["retriesPerformedSoFar"];
    var YI = class {
        constructor(pp) {
          this._instance = pp, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!yg(No) && "onLine" in No.navigator) {
            if (this._areWeOnline = No.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, fO(No, "online", this._onlineListener), fO(No, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(pp, op) {
          let {
            retriesPerformedSoFar: gp
          } = pp, Zp = Jz(pp, uI);
          ng(gp) && (Zp.url = AI(Zp.url, {
            retry_count: gp
          })), PI(this._instance, op ? vT(vT({}, Zp), {}, {
            transport: op
          }) : Zp, ((pp, op) => {
            var Tp;
            if (200 !== pp.statusCode && (400 > pp.statusCode || pp.statusCode >= 500)) {
              if ((0 === pp.statusCode ? 3 : 10) > (null != gp ? gp : 0)) return void this._enqueue(vT({
                retriesPerformedSoFar: gp
              }, Zp), op);
              0 === pp.statusCode && wO.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=gp?gp:0} retries.`)
            }
            null === (Tp = Zp.callback) || void 0 === Tp || Tp.call(Zp, pp)
          }))
        }
        _enqueue(pp, op) {
          const gp = pp.retriesPerformedSoFar || 0;
          pp.retriesPerformedSoFar = gp + 1;
          const Zp = Math.max(function(pp) {
              const op = 3e3 * Math.pow(2, pp),
                gp = op / 2,
                Zp = Math.min(18e5, op),
                Tp = (Math.random() - .5) * (Zp - gp);
              return Math.ceil(Zp + Tp)
            }(gp), null != op ? op : 0),
            Tp = Date.now() + Zp;
          this._queue.push({
            retryAt: Tp,
            requestOptions: pp
          });
          let zp = `Enqueued failed request for retry in ${Zp}`;
          navigator.onLine || (zp += " (Browser is offline)"), wO.warn(zp), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const pp = Date.now(),
            op = [],
            gp = this._queue.filter((gp => pp > gp.retryAt || (op.push(gp), !1)));
          if (this._queue = op, gp.length > 0)
            for (const {
                requestOptions: Zp
              }
              of gp) this.retriableRequest(Zp)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, yg(No) || (this._onlineListener && (No.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (No.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: pp
            }
            of this._queue) try {
            this._instance._send_request(vT(vT({}, pp), {}, {
              callback: Sg(pp.data) ? void 0 : pp.callback,
              transport: "sendBeacon"
            }))
          } catch (Zp) {
            wO.error(Zp)
          }
          this._queue = []
        }
      },
      xI = class {
        constructor(pp) {
          this._instance = pp, this._updateScrollData = () => {
            var pp, op, gp, Zp;
            this._context || (this._context = {});
            const Tp = this.scrollElement(),
              zp = this.scrollY(),
              Op = Tp ? Math.max(0, Tp.scrollHeight - Tp.clientHeight) : 0,
              Dp = zp + ((null == Tp ? void 0 : Tp.clientHeight) || 0),
              ap = (null == Tp ? void 0 : Tp.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(zp), this._context.maxScrollY = Math.max(zp, null !== (pp = this._context.maxScrollY) && void 0 !== pp ? pp : 0), this._context.maxScrollHeight = Math.max(Op, null !== (op = this._context.maxScrollHeight) && void 0 !== op ? op : 0), this._context.lastContentY = Dp, this._context.maxContentY = Math.max(Dp, null !== (gp = this._context.maxContentY) && void 0 !== gp ? gp : 0), this._context.maxContentHeight = Math.max(ap, null !== (Zp = this._context.maxContentHeight) && void 0 !== Zp ? Zp : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const pp = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), pp
        }
        startMeasuringScrollPosition() {
          fO(No, "scroll", this._updateScrollData, {
            capture: !0
          }), fO(No, "scrollend", this._updateScrollData, {
            capture: !0
          }), fO(No, "resize", this._updateScrollData)
        }
        scrollElement() {
          var pp;
          if (!this._scrollRoot) return null == No || null === (pp = No.document) || void 0 === pp ? void 0 : pp.documentElement;
          {
            const pp = Sg(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const gp of pp) {
              var op;
              const pp = null == No || null === (op = No.document) || void 0 === op ? void 0 : op.querySelector(gp);
              if (pp) return pp
            }
          }
        }
        _scrollPosition(pp) {
          var op, gp;
          const Zp = "y" === pp ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const pp = this.scrollElement();
            return pp && pp[Zp] || 0
          }
          return No ? "y" === pp ? No.scrollY || No.pageYOffset || (null === (op = No.document) || void 0 === op || null === (op = op.documentElement) || void 0 === op ? void 0 : op.scrollTop) || 0 : No.scrollX || No.pageXOffset || (null === (gp = No.document) || void 0 === gp || null === (gp = gp.documentElement) || void 0 === gp ? void 0 : gp.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const QI = pp => gB(null == pp ? void 0 : pp.config.mask_personal_data_properties, null == pp ? void 0 : pp.config.custom_personal_data_properties, null == pp ? void 0 : pp.config.disable_capture_url_hashes);
    var EI = class {
        constructor(pp, op, gp, Zp) {
          this._onSessionIdCallback = pp => {
            const op = this._getStored();
            if (op && op.sessionId === pp) return;
            const gp = {
              sessionId: pp,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [So]: gp
            })
          }, this._instance = pp, this._sessionIdManager = op, this._persistence = gp, this._sessionSourceParamGenerator = Zp || QI, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[So]
        }
        getSetOnceProps() {
          var pp;
          const op = null === (pp = this._getStored()) || void 0 === pp ? void 0 : pp.props;
          return op ? "r" in op ? ZB(op, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: op.referringDomain,
            $pathname: op.initialPathName,
            utm_source: op.utm_source,
            utm_campaign: op.utm_campaign,
            utm_medium: op.utm_medium,
            utm_content: op.utm_content,
            utm_term: op.utm_term
          } : {}
        }
        getSessionProps() {
          const pp = {};
          return uO(EO(this.getSetOnceProps()), ((op, gp) => {
            "$current_url" === gp && (gp = "url"), pp[`$session_entry_${Ug(gp)}`] = op
          })), pp
        }
      },
      hI = class {
        on(pp, op) {
          return this._events[pp] || (this._events[pp] = []), this._events[pp].push(op), () => {
            this._events[pp] = this._events[pp].filter((pp => pp !== op))
          }
        }
        emit(pp, op) {
          for (const gp of this._events[pp] || []) gp(op);
          for (const gp of this._events["*"] || []) gp(pp, op)
        }
        constructor() {
          this._events = {}
        }
      };
    const tI = PO("[SessionId]"),
      eI = 864e5;
    var fI = class {
      on(pp, op) {
        return this._eventEmitter.on(pp, op)
      }
      constructor(pp, op, gp) {
        var Zp;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new hI, this._sessionHasBeenIdleTooLong = (pp, op) => !(!ng(pp) || !ng(op)) && Math.abs(pp - op) > this.sessionTimeoutMs, !pp.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === pp.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = pp.config, this._persistence = pp.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = op || zD, this._windowIdGenerator = gp || zD;
        const Tp = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * fg(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, tI.createLogger("session_idle_timeout_seconds"), 1800), pp.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Tp + "_window_id", this._primary_window_exists_storage_key = "ph_" + Tp + "_primary_window_exists", this._canUseSessionStorage()) {
          const pp = yD._parse(this._window_id_storage_key),
            op = yD._parse(this._primary_window_exists_storage_key);
          pp && !op ? this._windowId = pp : yD._remove(this._window_id_storage_key), yD._set(this._primary_window_exists_storage_key, !0)
        }(null === (Zp = this._config.bootstrap) || void 0 === Zp ? void 0 : Zp.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(pp) {
        return yg(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(pp), this._sessionId && pp(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((op => op !== pp))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && yD._is_supported()
      }
      _setWindowId(pp) {
        pp !== this._windowId && (this._windowId = pp, this._canUseSessionStorage() && yD._set(this._window_id_storage_key, pp))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? yD._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(pp) {
        const op = this._lastPersistedActivityTimestamp;
        return !Lg(op) && !Lg(pp) && 5e3 > Math.abs(pp - op)
      }
      _setSessionId(pp, op, gp) {
        const Zp = op !== this._sessionActivityTimestamp,
          Tp = !(pp !== this._sessionId || gp !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = gp, this._sessionActivityTimestamp = op, this._sessionId = pp, Tp && !Zp || Tp && this._isActivityChangeBelowGranularity(op) || (this._lastPersistedActivityTimestamp = op, this._persistence.register({
          [Np]: [op, pp, gp]
        }))
      }
      _useCrossTabRefreshHardening() {
        var pp;
        const op = null === (pp = this._config) || void 0 === pp ? void 0 : pp.persistence_save_debounce_ms;
        return ng(op) && op > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Np) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var pp;
        if (Lg(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, op, gp] = this._getSessionId();
        op === this._sessionId && gp === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Np]: [this._sessionActivityTimestamp, null !== (pp = this._sessionId) && void 0 !== pp ? pp : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [pp] = this._getSessionId(), op = ng(pp) ? pp : 0, gp = ng(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(op, gp)
      }
      _isSessionIdleAfterCrossTabRefresh(pp) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(pp, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const pp = this._persistence.props[Np];
        return Sg(pp) && 2 === pp.length && pp.push(pp[0]), pp || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gp = function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const gp = (pp => {
              const op = pp.replace(/-/g, "");
              if (32 !== op.length) throw new Error("Not a valid UUID");
              if ("7" !== op[12]) throw new Error("Not a UUIDv7");
              return parseInt(op.substring(0, 12), 16)
            })(pp);
            return gp > op + 6e4 ? void tI.error("Bootstrap sessionID cannot be in the future") : gp
          } catch (pp) {
            return void tI.error("Invalid sessionID in bootstrap", pp)
          }
        }(pp);
        return !yg(gp) && (op ? this._pendingBootstrapSession = {
          sessionId: pp,
          sessionStartTimestamp: gp
        } : this._setSessionId(pp, (new Date).getTime(), gp), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && No && (No.removeEventListener(ho, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && yD._remove(this._primary_window_exists_storage_key)
        }, fO(No, ho, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Zp = op || (new Date).getTime(),
          Tp = this._sessionId;
        if (gp) this._lastCookieSyncTimestamp = Zp;
        else if (Lg(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Zp || Zp - this._lastCookieSyncTimestamp >= 1e3) {
          var zp, Op;
          null === (zp = (Op = this._persistence).syncCookieProperties) || void 0 === zp || zp.call(Op), this._lastCookieSyncTimestamp = Zp
        }
        let [, Dp, ap] = this._getSessionId();
        const Bp = !yg(Tp) && Dp !== Tp,
          Ip = this._freshestActivityTimestamp();
        let lp = this._getWindowId();
        const bp = this._pendingBootstrapSession,
          jp = !!bp && (bp.sessionStartTimestamp > Zp + 6e4 || Zp - bp.sessionStartTimestamp > eI),
          qp = bp ? jp : ng(ap) && Math.abs(Zp - ap) > eI;
        let Cp = !1,
          ip = Bp,
          Up = !Dp || !!bp;
        const rp = Dp;
        let dp = !Up && !pp && this._sessionHasBeenIdleTooLong(Zp, Ip);
        if (dp && (dp = this._isSessionIdleAfterCrossTabRefresh(Zp), dp || tI.info("cross-tab refresh kept the session alive", {
            sessionId: Dp
          }), [, Dp, ap] = this._getSessionId(), dp || (Up = !Dp || !!bp)), Up || dp || qp) {
          ip = !1;
          const pp = bp && !jp;
          Dp = pp ? bp.sessionId : this._sessionIdGenerator(), lp = this._windowIdGenerator(), tI.info("new session ID assigned", {
            sessionId: Dp,
            windowId: lp,
            bootstrapped: !!pp,
            changeReason: {
              noSessionId: Up,
              activityTimeout: dp,
              sessionPastMaximumLength: qp
            }
          }), ap = pp ? bp.sessionStartTimestamp : Zp, this._pendingBootstrapSession = void 0, Cp = !0
        } else lp || (lp = this._windowIdGenerator(), Cp = !0), ip = ip || Dp !== rp, ip && (tI.info("adopted cross-tab session id", {
          sessionId: Dp,
          windowId: lp
        }), Cp = !0);
        const Vp = ng(Ip) && pp && !qp ? Ip : Zp,
          vp = ng(ap) ? ap : (new Date).getTime();
        this._setWindowId(lp), this._setSessionId(Dp, Vp, vp), pp || this._resetIdleTimer();
        const Sp = {
          noSessionId: Up,
          activityTimeout: dp,
          sessionPastMaximumLength: qp,
          crossTabAdoption: ip
        };
        return Cp && this._sessionIdChangedHandlers.forEach((pp => pp(Dp, lp, Sp))), {
          sessionId: Dp,
          windowId: lp,
          sessionStartTimestamp: vp,
          changeReason: Cp ? Sp : void 0,
          lastActivityTimestamp: Ip
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const pp = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: pp
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const KI = function(pp, op) {
      if (!pp) return !1;
      const gp = pp.userAgent;
      if (gp && eg(gp, op)) return !0;
      try {
        const gp = null == pp ? void 0 : pp.userAgentData;
        if ((null == gp ? void 0 : gp.brands) && gp.brands.some((pp => eg(null == pp ? void 0 : pp.brand, op)))) return !0
      } catch (pp) {}
      return !!pp.webdriver
    };

    function NI() {
      return (NI = Eg((function*() {
        const pp = null == og ? void 0 : og.userAgentData;
        if (null == pp ? void 0 : pp.getHighEntropyValues) try {
          const op = yield pp.getHighEntropyValues(["model"]), gp = null == op ? void 0 : op.model;
          return sg(gp) && gp.length > 0 ? gp : void 0
        } catch (pp) {
          return void wO.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", pp)
        }
      }))).apply(this, arguments)
    }

    function pl(pp, op) {
      let gp = `$survey_${op}/${pp.id}`;
      return pp.current_iteration && pp.current_iteration > 0 && (gp = `$survey_${op}/${pp.id}/${pp.current_iteration}`), gp
    }

    function ol(pp) {
      var op;
      return !!(null === (op = pp.conditions) || void 0 === op || null === (op = op.events) || void 0 === op || null === (op = op.values) || void 0 === op ? void 0 : op.length)
    }
    const gl = (pp, op) => {
        if (!(pp => {
            try {
              new RegExp(pp)
            } catch (pp) {
              return !1
            }
            return !0
          })(op)) return !1;
        try {
          return new RegExp(op).test(pp)
        } catch (pp) {
          return !1
        }
      },
      Zl = pp => pp.toLowerCase(),
      Tl = {
        exact: (pp, op) => op.some((op => pp.some((pp => op === pp)))),
        is_not: (pp, op) => op.every((op => pp.every((pp => op !== pp)))),
        regex: (pp, op) => op.some((op => pp.some((pp => gl(op, pp))))),
        not_regex: (pp, op) => op.every((op => pp.every((pp => !gl(op, pp))))),
        icontains: (pp, op) => op.map(Zl).some((op => pp.map(Zl).some((pp => op.includes(pp))))),
        not_icontains: (pp, op) => op.map(Zl).every((op => pp.map(Zl).every((pp => !op.includes(pp))))),
        gt: (pp, op) => op.some((op => {
          const gp = parseFloat(op);
          return !isNaN(gp) && pp.some((pp => gp > parseFloat(pp)))
        })),
        lt: (pp, op) => op.some((op => {
          const gp = parseFloat(op);
          return !isNaN(gp) && pp.some((pp => gp < parseFloat(pp)))
        }))
      };

    function zl(pp, op) {
      return !pp || Object.entries(pp).every((pp => {
        let [gp, Zp] = pp;
        const Tp = null == op ? void 0 : op[gp];
        if (null == Tp) return !1;
        const zp = Tl[Zp.operator];
        return !!zp && zp(Zp.values.map(String), [String(Tp)])
      }))
    }

    function Ol(pp, op, gp) {
      return wa({
        distinct_id: pp,
        userPropertiesToSet: op,
        userPropertiesToSetOnce: gp
      })
    }
    const Dl = "custom",
      al = "i.posthog.com",
      Bl = /^\/static\//,
      Il = ["/s/", "/e/", "/i/"];
    var ll = class {
      constructor(pp) {
        this._regionCache = {}, this.instance = pp
      }
      get apiHost() {
        const pp = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === pp ? "https://us.i.posthog.com" : pp
      }
      get flagsApiHost() {
        const pp = this.instance.config.flags_api_host;
        return pp ? pp.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var pp;
        let op = null === (pp = this.instance.config.ui_host) || void 0 === pp ? void 0 : pp.replace(/\/$/, "");
        return op || (op = this.apiHost.replace(`.${al}`, ".posthog.com")), "https://app.posthog.com" === op ? "https://us.posthog.com" : op
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Dl), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(pp) {
        if (!Bl.test(pp)) return;
        const op = this.instance.config.asset_host;
        return "string" == typeof op && op.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(pp) {
        const op = Pa(pp);
        return op ? op.protocol + "//" + op.host + op.pathname : void 0
      }
      _prepareEndpoint(pp, op, gp) {
        if ("ui" === pp) return gp;
        let Zp = gp;
        const Tp = this.instance.config.rewriteRequestPath;
        if (Tp) {
          var zp;
          const pp = (null === (zp = Pa(gp)) || void 0 === zp ? void 0 : zp.href) || gp;
          Zp = Tp(new URL(pp)).toString()
        }
        if (Tp && "api" === pp && Il.some((pp => 0 === op.indexOf(pp)))) {
          const pp = this._urlKey(Zp);
          if (pp) {
            const op = this.apiHost;
            let gp = this._ingestionEndpoints;
            (null == gp ? void 0 : gp.apiHost) === op && gp.rewriteRequestPath === Tp || (gp = {
              apiHost: op,
              rewriteRequestPath: Tp,
              urls: new Set
            }, this._ingestionEndpoints = gp), gp.urls.add(pp)
          }
        }
        return Zp
      }
      isIngestionEndpoint(pp) {
        const op = this._ingestionEndpoints,
          gp = this._urlKey(pp);
        return (null == op ? void 0 : op.apiHost) === this.apiHost && op.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!gp && op.urls.has(gp)
      }
      endpointFor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (op && (op = "/" === op[0] ? op : `/${op}`), "ui" === pp) return this._prepareEndpoint(pp, op, this.uiHost + op);
        if ("flags" === pp) return this._prepareEndpoint(pp, op, this.flagsApiHost + op);
        if ("assets" === pp) {
          const gp = this._staticAssetHostOverride(op);
          if (gp) return this._prepareEndpoint(pp, op, `${gp}${op}`)
        }
        if (this.region === Dl) return this._prepareEndpoint(pp, op, this.apiHost + op);
        const gp = al + op;
        switch (pp) {
          case "assets":
            return this._prepareEndpoint(pp, op, `https://${this.region}-assets.${gp}`);
          case "api":
            return this._prepareEndpoint(pp, op, `https://${this.region}.${gp}`)
        }
      }
    };
    const bl = PO("[Surveys]"),
      jl = pp => {
        try {
          const op = (pp => ((pp, op) => `seenSurvey_${function(pp){return pp.current_iteration&&pp.current_iteration>0?`${pp.id}_${pp.current_iteration}`:pp.id}(op)}`)(0, pp))(pp);
          if (localStorage.getItem(op)) return;
          localStorage.setItem(op, "true")
        } catch (pp) {
          bl.error("Failed to persist survey seen state", pp)
        }
      },
      ql = [vB, RB, SB],
      Cl = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: kB
      },
      il = PO("[PostHog ExternalIntegrations]"),
      Ul = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var rl = class {
      constructor(pp) {
        this._instance = pp
      }
      _loadScript(pp, op) {
        var gp, Zp;
        null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (Zp = gp.loadExternalDependency) || void 0 === Zp || Zp.call(gp, this._instance, pp, (pp => {
          if (pp) return il.error("failed to load script", pp);
          op()
        }))
      }
      startIfEnabledOrStop() {
        var pp;
        for (const [Tp, zp] of Object.entries(null !== (pp = this._instance.config.integrations) && void 0 !== pp ? pp : {})) {
          var op, gp, Zp;
          zp && !(null === (op = Ig.__PosthogExtensions__) || void 0 === op || null === (op = op.integrations) || void 0 === op ? void 0 : op[Tp]) && this._loadScript(Ul[Tp], (() => {
            var pp;
            null === (pp = Ig.__PosthogExtensions__) || void 0 === pp || null === (pp = pp.integrations) || void 0 === pp || null === (pp = pp[Tp]) || void 0 === pp || pp.start(this._instance)
          })), !zp && (null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (gp = gp.integrations) || void 0 === gp ? void 0 : gp[Tp]) && (null === (Zp = Ig.__PosthogExtensions__) || void 0 === Zp || null === (Zp = Zp.integrations) || void 0 === Zp || null === (Zp = Zp[Tp]) || void 0 === Zp || Zp.stop())
        }
      }
    };
    const dl = "autocapture",
      Vl = "featureFlags",
      vl = "logs",
      Sl = "surveys";
    var Rl = class {
        constructor(pp) {
          this._instance = pp
        }
        initialize() {}
        get(pp) {
          const op = this._instance.persistence;
          if ("string" == typeof pp) return null == op ? void 0 : op.get_property(pp);
          const gp = {};
          for (const Zp of pp) {
            const pp = null == op ? void 0 : op.get_property(Zp);
            yg(pp) || (gp[Zp] = pp)
          }
          return gp
        }
        set(pp, op) {
          var gp;
          null === (gp = this._instance.persistence) || void 0 === gp || gp.register("string" == typeof pp ? {
            [pp]: op
          } : pp)
        }
        remove(pp) {
          var op;
          null === (op = this._instance.persistence) || void 0 === op || op.unregister(pp)
        }
      },
      Fl = class {
        constructor(pp) {
          this.instance = pp, this._logger = wO, this.kv = new Rl(pp), this.onEvent = pp => nB(this.instance._addCaptureHook(((op, gp) => {
            if (gp) try {
              pp({
                event: op,
                properties: gp.properties
              })
            } catch (pp) {
              this._logger.error("Browser extension event listener failed", pp)
            }
          }))), this.onRemoteConfig = pp => {
            const op = op => {
                try {
                  pp(op)
                } catch (pp) {
                  this._logger.error("Browser extension remote config listener failed", pp)
                }
              },
              gp = this.instance._internalEventEmitter.on("extensionsRemoteConfig", op);
            return this.instance._lastRemoteConfig && op(this.instance._lastRemoteConfig), nB(gp)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var pp;
          return null !== (pp = this.instance.get_property("$device_id")) && void 0 !== pp ? pp : this.distinctId
        }
        get deviceId() {
          const pp = this.instance.get_property(Fp);
          return "string" == typeof pp ? pp : void 0
        }
        get library() {
          return {
            name: zp.LIB_NAME,
            version: zp.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var pp, op;
          return null !== (pp = null === (op = this.instance.persistence) || void 0 === op ? void 0 : op.get_initial_props()) && void 0 !== pp ? pp : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var pp, op, gp, Zp, Tp;
            const zp = null === (pp = this.instance.sessionManager) || void 0 === pp ? void 0 : pp.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (op = null == zp ? void 0 : zp.sessionId) && void 0 !== op ? op : "",
              windowId: null !== (gp = null == zp ? void 0 : zp.windowId) && void 0 !== gp ? gp : "",
              sessionStartTimestamp: null !== (Zp = null == zp ? void 0 : zp.sessionStartTimestamp) && void 0 !== Zp ? Zp : 0,
              lastActivityTimestamp: null !== (Tp = null == zp ? void 0 : zp.lastActivityTimestamp) && void 0 !== Tp ? Tp : 0
            }
          } catch (pp) {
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
          return Rg(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(pp) {
          let op;
          switch (pp) {
            case Vl:
            case "featureFlagsCommon":
              op = this.instance.featureFlags;
              break;
            case vl:
              op = this.instance.logs;
              break;
            case Sl:
              op = this.instance.surveys;
              break;
            case dl:
              op = this.instance.autocapture
          }
          return op
        }
        capture(pp, op, gp) {
          gp ? this.instance.capture(pp, op, {
            timestamp: gp.timestamp,
            uuid: gp.uuid,
            $set: gp.set,
            $set_once: gp.setOnce
          }) : this.instance.capture(pp, op)
        }
        registerDynamicEventProperties(pp) {
          return nB(this.instance._registerExtensionEventProperties(pp))
        }
        sendRequest(pp) {
          var op = this;
          return Eg((function*(pp) {
            let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Zp;
            const Tp = null !== (Zp = gp.target) && void 0 !== Zp ? Zp : "api",
              zp = op.instance.requestRouter.endpointFor(Tp, pp),
              Op = "api" === Tp && "/i/v1/logs" === pp,
              Dp = {
                method: gp.method,
                url: gp.query ? AI(zp, gp.query) : zp,
                data: gp.body,
                headers: gp.headers,
                timeout: gp.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: gp.transport,
                compression: gp.compression,
                compressionFallback: "flags" === gp.target && "best-available" === gp.compression ? bg.Base64 : void 0,
                timestampMode: gp.sentAt
              };
            return Op && (Dp.batchKey = "logs"), "sendBeacon" === gp.transport ? (op.instance._send_request(Dp), {
              statusCode: 202
            }) : new Promise((pp => {
              Dp.callback = pp, op.instance._send_request(Dp)
            }))
          })).apply(this, arguments)
        }
      };
    const Al = {};
    let yl = 0;
    const sl = () => {},
      Jl = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Ll = "Surveys module not available",
      kl = "sanitize_properties is deprecated. Use before_send instead",
      Ml = "Invalid value for property_denylist config: ",
      nl = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      Xl = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      ml = pp => "$" === pp.charAt(0) && !Cg(Xl, pp),
      Wl = /^[A-Za-z0-9_-]{1,400}$/,
      cl = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Gl = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      wl = ["token", "distinct_id", Lo],
      Pl = "posthog",
      Hl = pp => {
        const op = {};
        return pp && "unset" !== pp ? ("2025-11-30" > pp || (op.strictMinimumDuration = !0), "2026-05-30" > pp || (op.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > pp || (op.streamNetworkBody = !0), "2026-08-30" > pp || (op.captureJsonLd = !0), op) : op
      },
      ul = pp => {
        var op;
        return vT({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: eO(null == gg ? void 0 : gg.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: sl,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != pp ? pp : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Zg && sg(null == Zg ? void 0 : Zg.search) && -1 !== Zg.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == No || null === (op = No.location) || void 0 === op ? void 0 : op.protocol),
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
          on_request_error(pp) {
            wO.error("Bad HTTP status: " + pp.statusCode + " " + pp.text)
          },
          get_device_id: pp => pp,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Eo,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: sl
        }, (pp => ({
          rageclick: pp && pp >= "2026-05-30" ? {
            content_ignorelist: hD,
            ignore_text_selection: !0
          } : !pp || "2025-11-30" > pp || {
            content_ignorelist: !0
          },
          capture_pageview: !pp || "2025-05-24" > pp || "history_change",
          session_recording: Hl(pp),
          external_scripts_inject_target: pp && pp >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: pp && pp >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: pp && pp >= "2026-05-30" ? 250 : 0,
          split_storage: !(!pp || "2026-05-30" > pp),
          detect_google_search_app: !(!pp || "2026-05-30" > pp),
          disable_capture_url_hashes: !(!pp || "2026-06-25" > pp),
          cookieWinsOnConflict: !(!pp || "unset" === pp || "2026-08-29" > pp)
        }))(pp))
      },
      Yl = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      xl = pp => {
        const op = {};
        for (const [Tp, zp] of Yl) yg(pp[Tp]) || (op[zp] = pp[Tp]);
        const gp = YO({}, op, pp),
          Zp = pp.__preview_external_dependency_versioned_paths;
        return yg(Zp) || (yg(pp.strict_script_versioning) && (gp.strict_script_versioning = !!Zp), sg(Zp) && yg(pp.asset_host) && (gp.asset_host = Zp)), Sg(pp.property_blacklist) && (yg(pp.property_denylist) ? gp.property_denylist = pp.property_blacklist : Sg(pp.property_denylist) ? gp.property_denylist = [...pp.property_blacklist, ...pp.property_denylist] : wO.error(Ml + pp.property_denylist)), gp
      };
    var Ql = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(pp) {
          wO.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = pp
        }
      },
      El = class pp {
        _removeExtension(pp) {
          if (!pp) return;
          const op = this._extensions.indexOf(pp); - 1 !== op && this._extensions.splice(op, 1)
        }
        _replaceExtension(pp, op) {
          var gp;
          return this._removeExtension(pp), this._extensions.push(op), null === (gp = op.initialize) || void 0 === gp || gp.call(op), op
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const pp = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!pp && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let op, gp, Zp;
          pp ? (op = `persistence is set to '${this.config.persistence}'`, gp = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Zp = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (op = "persistence is disabled (disable_persistence is true)", gp = "on every page load", Zp = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${op} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${gp}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Zp}`)
        }
        _syncCookielessIdentity() {
          const pp = this.persistence;
          if (!pp || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || pp.load(!0);
          const op = this.get_distinct_id();
          if (!op || "$posthog_cookieless" === op) {
            const op = this.config.get_device_id(zD());
            this.register({
              distinct_id: op,
              $device_id: op
            }), pp.set_property(vo, xo)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var pp, op;
          return null !== (pp = null === (op = this.featureFlags) || void 0 === op ? void 0 : op.hasLoadedFlags) && void 0 !== pp && pp
        }
        get flagsEndpointWasHit() {
          var pp, op;
          return null !== (pp = null === (op = this.featureFlags) || void 0 === op ? void 0 : op.hasLoadedFlags) && void 0 !== pp && pp
        }
        constructor() {
          var op;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Ql, this._personProcessingSetOncePropertiesSent = !1, this.version = zp.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new hI, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = ul(), this.SentryIntegration = Ja, this.sentryIntegration = pp => function(pp, op) {
            const gp = sa(pp, op);
            return {
              name: ya,
              processEvent: pp => gp(pp)
            }
          }(this, pp), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new xI(this), this.pageViewManager = new La(this), this.rateLimiter = new GB(this), this.requestRouter = new ll(this), this.consent = new sD(this), this.externalIntegrations = new rl(this);
          const gp = null !== (op = pp.__defaultExtensionClasses) && void 0 !== op ? op : {};
          this.featureFlags = gp.featureFlags && new gp.featureFlags(this), this.toolbar = gp.toolbar && new gp.toolbar(this), this.surveys = gp.surveys && new gp.surveys(this), this.conversations = gp.conversations && new gp.conversations(this), this.logs = gp.logs && new gp.logs(this), this.metrics = gp.metrics && new gp.metrics(this), this.experiments = gp.experiments && new gp.experiments(this), this.exceptions = gp.exceptions && new gp.exceptions(this), this.people = {
            set: (pp, op, gp) => {
              const Zp = sg(pp) ? {
                [pp]: op
              } : pp;
              this.setPersonProperties(Zp), null == gp || gp({})
            },
            set_once: (pp, op, gp) => {
              const Zp = sg(pp) ? {
                [pp]: op
              } : pp;
              this.setPersonProperties(void 0, Zp), null == gp || gp({})
            }
          }, this.on("eventCaptured", (pp => wO.info(`send "${null==pp?void 0:pp.event}"`, pp)))
        }
        init(op, gp, Zp) {
          if (Zp && Zp !== Pl) {
            var Tp;
            const zp = null !== (Tp = Al[Zp]) && void 0 !== Tp ? Tp : new pp;
            return zp._init(op, gp, Zp), Al[Zp] = zp, Al[Pl][Zp] = zp, zp
          }
          return this._init(op, gp, Zp)
        }
        _init(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gp = arguments.length > 2 ? arguments[2] : void 0;
          var Zp, Tp, Op;
          const Dp = sg(pp) ? pp.trim() : "";
          if (!Dp) return wO.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var ap;
          if (this.__loaded) return Dp !== (null === (ap = this.config) || void 0 === ap ? void 0 : ap.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Dp}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = ul(op.defaults), op.debug = this._checkLocalStorageForDebug(op.debug), this._originalUserConfig = op, this._triggered_notifs = [], op.person_profiles ? this._initialPersonProfilesConfig = op.person_profiles : op.process_person && (this._initialPersonProfilesConfig = op.process_person);
          const Bp = ul(op.defaults),
            Ip = xl(op),
            lp = YO({}, Bp, Ip, {
              name: gp,
              token: Dp
            });
          Fg(Bp.rageclick) && Fg(Ip.rageclick) && (lp.rageclick = YO({}, Bp.rageclick, Ip.rageclick)), Fg(Bp.session_recording) && Fg(Ip.session_recording) && (lp.session_recording = YO({}, Bp.session_recording, Ip.session_recording)), this.set_config(lp), this.config.on_xhr_error && wO.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = op.disable_compression ? void 0 : rB.GZipJS;
          const bp = this._is_persistence_disabled(),
            jp = !this._inCookielessMode();
          if (this.persistence = new UB(this.config, bp, !0, jp), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new UB(vT(vT({}, this.config), {}, {
              persistence: "sessionStorage"
            }), bp, !1, jp), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !bp && yD._is_supported()) {
            const pp = yD._parse(this._sessionRegisteredPropertiesStorageKey);
            Sg(pp) && pp.forEach((pp => {
              sg(pp) && this._sessionRegisteredPropKeys.add(pp)
            }))
          } else yD._remove(this._sessionRegisteredPropertiesStorageKey);
          const qp = vT({}, this.persistence.props),
            Cp = vT({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new HI(((pp, op) => this._send_retriable_request(pp, op)), this.config.request_queue_config), this._retryQueue = new YI(this), this.__request_queue = [];
          const ip = this._inCookielessMode();
          ip || (this.sessionManager = new fI(this), this.sessionPropsManager = new EI(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((pp, op, gp) => {
            ((null == gp ? void 0 : gp.activityTimeout) || (null == gp ? void 0 : gp.sessionPastMaximumLength) || (null == gp ? void 0 : gp.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (wO.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(ip)
          }), 0)) : (wO.info("Initializing extensions synchronously"), this._initExtensions(ip)), zp.DEBUG = zp.DEBUG || this.config.debug, zp.DEBUG && wO.info("Starting in debug mode", {
            this: this,
            config: op,
            thisC: vT({}, this.config),
            p: qp,
            s: Cp
          }), this.config.identity_distinct_id && !(null === (Zp = op.bootstrap) || void 0 === Zp ? void 0 : Zp.distinctID) && (op.bootstrap = vT(vT({}, op.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Up = null === (Tp = op.bootstrap) || void 0 === Tp ? void 0 : Tp.distinctID;
          if (this._hasStableInitialDistinctId = !!Up && !Jg(Up), null === (Op = op.bootstrap) || void 0 === Op ? void 0 : Op.distinctID) {
            const pp = op.bootstrap.distinctID,
              gp = this.get_distinct_id(),
              Zp = this.persistence.get_property(vo);
            if (op.bootstrap.isIdentifiedID && null != gp && gp !== pp && "anonymous" === Zp) this.identify(pp);
            else if (op.bootstrap.isIdentifiedID && null != gp && gp !== pp && "identified" === Zp) wO.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const gp = this.config.get_device_id(zD()),
                Zp = op.bootstrap.isIdentifiedID ? gp : pp;
              this.persistence.set_property(vo, op.bootstrap.isIdentifiedID ? Qo : xo), this.register({
                distinct_id: pp,
                $device_id: Zp
              })
            }
          }
          if (ip) this.register_once({
            distinct_id: Jo,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const pp = this.config.get_device_id(zD());
            this.register_once({
              distinct_id: pp,
              $device_id: pp
            }, ""), this.persistence.set_property(vo, xo)
          }
          return fO(No, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), fO(No, "pageshow", (() => {
            var pp;
            this._isPageUnloading = !1, this._isShutdown || null === (pp = this._retryQueue) || void 0 === pp || pp.resume()
          })), op.segment ? Aa(this, (() => this._loaded())) : this._loaded(), Rg(this.config._onCapture) && this.config._onCapture !== sl && (wO.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (pp => this.config._onCapture(pp.event, pp)))), this.config.ip && wO.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return NI.apply(this, arguments)
          }().then((pp => {
            pp && this.register({
              [Ap]: pp
            })
          })).catch(sl), this
        }
        _isSharedExtension(pp) {
          const op = pp;
          return sg(op.name) && Rg(op.setup)
        }
        _enrollExtension(pp, op) {
          var gp = this;
          this._isSharedExtension(pp) ? op.push(Eg((function*() {
            try {
              yield pp.setup(gp._getBrowserClientAdapter())
            } catch (gp) {
              wO.error(`Failed to set up extension "${pp.name}"`, gp);
              try {
                var op;
                yield null === (op = pp.dispose) || void 0 === op ? void 0 : op.call(pp)
              } catch (op) {
                wO.error(`Failed to dispose extension "${pp.name}"`, op)
              }
            }
          }))) : this._extensions.push(pp)
        }
        _enrollFeatureFlags() {
          var op, gp, Zp, Tp = this;
          const zp = null !== (op = null === (gp = this.config.__extensionClasses) || void 0 === gp ? void 0 : gp.featureFlags) && void 0 !== op ? op : null === (Zp = pp.__defaultExtensionClasses) || void 0 === Zp ? void 0 : Zp.featureFlags;
          var Op, Dp, ap;
          if (zp)
            if (this.featureFlags && this.featureFlags instanceof zp || (null === (Op = this._featureFlagsReloadingUnsubscribe) || void 0 === Op || Op.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new zp(this)), Rg(this.featureFlags.onReloading) && Rg(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const pp = this.featureFlags;
                Eg((function*() {
                  try {
                    yield pp.setup(Tp._getBrowserClientAdapter())
                  } catch (op) {
                    wO.error("Failed to set up feature flags", op);
                    const Zp = Tp._featureFlagsReloadingUnsubscribe;
                    Tp._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Zp || Zp()
                    } catch (pp) {
                      wO.error("Failed to unsubscribe feature flag reloading", pp)
                    }
                    try {
                      yield pp.dispose()
                    } catch (pp) {
                      wO.error("Failed to dispose feature flags", pp)
                    }
                  }
                }))()
              }
            } else null === (Dp = (ap = this.featureFlags).initialize) || void 0 === Dp || Dp.call(ap)
        }
        _initExtensions(op) {
          const gp = performance.now(),
            Zp = vT(vT({}, pp.__defaultExtensionClasses), this.config.__extensionClasses),
            Tp = [];
          var zp, Op, Dp, ap, Bp, Ip, lp, bp;
          Zp.exceptions && this._extensions.push(this.exceptions = null !== (zp = this.exceptions) && void 0 !== zp ? zp : new Zp.exceptions(this)), Zp.historyAutocapture && this._extensions.push(this.historyAutocapture = new Zp.historyAutocapture(this)), Zp.tracingHeaders && this._extensions.push(this.tracingHeaders = new Zp.tracingHeaders(this)), Zp.siteApps && this._extensions.push(this.siteApps = new Zp.siteApps(this)), Zp.sessionRecording && !op && this._extensions.push(this.sessionRecording = new Zp.sessionRecording(this)), this.config.disable_scroll_properties || Tp.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Zp.autocapture && this._enrollExtension(this.autocapture = new Zp.autocapture(this), Tp), Zp.surveys && this._enrollExtension(this.surveys = null !== (Op = this.surveys) && void 0 !== Op ? Op : new Zp.surveys(this), Tp), Zp.logs && this._enrollExtension(this.logs = null !== (Dp = this.logs) && void 0 !== Dp ? Dp : new Zp.logs(this), Tp), Zp.metrics && this._extensions.push(this.metrics = null !== (ap = this.metrics) && void 0 !== ap ? ap : new Zp.metrics(this)), Zp.conversations && this._extensions.push(this.conversations = null !== (Bp = this.conversations) && void 0 !== Bp ? Bp : new Zp.conversations(this)), Zp.productTours && this._extensions.push(this.productTours = new Zp.productTours(this)), Zp.heatmaps && this._extensions.push(this.heatmaps = new Zp.heatmaps(this)), Zp.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Zp.webVitalsAutocapture(this)), Zp.exceptionObserver && this._extensions.push(this.exceptionObserver = new Zp.exceptionObserver(this)), Zp.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Zp.deadClicksAutocapture(this, Sa)), Zp.toolbar && this._extensions.push(this.toolbar = null !== (Ip = this.toolbar) && void 0 !== Ip ? Ip : new Zp.toolbar(this)), Zp.experiments && this._extensions.push(this.experiments = null !== (lp = this.experiments) && void 0 !== lp ? lp : new Zp.experiments(this)), Zp.webMCP && this._extensions.push(this.webMCP = null !== (bp = this.webMCP) && void 0 !== bp ? bp : new Zp.webMCP(this)), this._extensions.forEach((pp => {
            pp.initialize && Tp.push((() => {
              var op;
              null === (op = pp.initialize) || void 0 === op || op.call(pp)
            }))
          })), Tp.push((() => {
            if (this._pendingRemoteConfig) {
              const pp = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((op => {
                var gp;
                return null === (gp = op.onRemoteConfig) || void 0 === gp ? void 0 : gp.call(op, pp)
              }))
            }
          })), this._processInitTaskQueue(Tp, gp)
        }
        _processInitTaskQueue(pp, op) {
          for (; pp.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - op >= 30 && pp.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(pp, op)
            }), 0));
            const gp = pp.shift();
            if (gp) try {
              gp()
            } catch (pp) {
              wO.error("Error initializing extension:", pp)
            }
          }
          const gp = Math.round(performance.now() - op);
          this.register_for_session({
            [ko]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Mo]: gp
          }), this.config.__preview_deferred_init_extensions && wO.info(`PostHog extensions initialized (${gp}ms)`)
        }
        _onRemoteConfig(pp) {
          if (!gg || !gg.body) return wO.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(pp)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = pp), this._lastRemoteConfig = pp, this.compression = void 0, pp.ok) {
            var op;
            const gp = pp.config;
            gp.supportedCompression && !this.config.disable_compression && (this.compression = Cg(gp.supportedCompression, rB.GZipJS) ? rB.GZipJS : Cg(gp.supportedCompression, rB.Base64) ? rB.Base64 : void 0), (null === (op = gp.analytics) || void 0 === op ? void 0 : op.endpoint) && (this.analyticsDefaultEndpoint = gp.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Eo
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", pp), this._extensions.forEach((op => {
            var gp;
            return null === (gp = op.onRemoteConfig) || void 0 === gp ? void 0 : gp.call(op, pp)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (pp) {
            wO.critical("`loaded` function failed", pp)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Zg ? void 0 : Zg.hostname)) {
            const pp = Zg.hostname,
              op = this.config.internal_or_test_user_hostname;
            ("string" == typeof op ? pp === op : op.test(pp)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new PB(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var pp;
          this.is_capturing() && this.config.request_batching && (null === (pp = this._requestQueue) || void 0 === pp || pp.enable())
        }
        _dom_loaded() {
          this.is_capturing() && HO(this.__request_queue, (pp => this._send_retriable_request(pp))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var pp, op, gp, Zp, Tp, zp;
          this._isPageUnloading = !0, null === (pp = this.surveys) || void 0 === pp || null === (op = pp.handlePageUnload) || void 0 === op || op.call(pp), null === (gp = this.metrics) || void 0 === gp || gp.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(eo), null === (Zp = this.logs) || void 0 === Zp || Zp.flushLogs("sendBeacon"), null === (Tp = this._requestQueue) || void 0 === Tp || Tp.unload(), null === (zp = this._retryQueue) || void 0 === zp || zp.unload()) : this._shouldCapturePageleave() && this.capture(eo, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(pp) {
          PI(this, pp)
        }
        _send_retriable_request(pp, op) {
          this._retryQueue ? this._retryQueue.retriableRequest(pp, op) : this._send_request(op ? vT(vT({}, pp), {}, {
            transport: op
          }) : pp)
        }
        _execute_array(pp) {
          yl++;
          try {
            let op;
            const gp = [],
              Zp = [],
              Tp = [];
            HO(pp, (pp => {
              if (pp)
                if (op = pp[0], Sg(op)) Tp.push(pp);
                else if (Rg(pp)) try {
                pp.call(this)
              } catch (op) {
                wO.error("Error executing queued PostHog call", pp, op)
              } else Sg(pp) && "alias" === op ? gp.push(pp) : Sg(pp) && -1 !== op.indexOf("capture") && Rg(this[op]) ? Tp.push(pp) : Zp.push(pp)
            }));
            const zp = function(pp, op) {
              HO(pp, (function(pp) {
                try {
                  if (Sg(pp[0])) {
                    let gp = op;
                    uO(pp, (function(pp) {
                      gp = gp[pp[0]].apply(gp, pp.slice(1))
                    }))
                  } else op[pp[0]].apply(op, pp.slice(1))
                } catch (op) {
                  wO.error("Error executing queued PostHog call", pp, op)
                }
              }))
            };
            zp(gp, this), zp(Zp, this), zp(Tp, this)
          } finally {
            yl--
          }
        }
        push(op) {
          if (yl > 0 && Sg(op) && sg(op[0])) {
            const gp = pp.prototype[op[0]];
            Rg(gp) && gp.apply(this, op.slice(1))
          } else this._execute_array([op])
        }
        get _facebookClickIdChannel() {
          return {
            property: Jp,
            persistenceKey: Lp,
            cookieName: "_fbc",
            pattern: cl,
            register: (pp, op) => {
              var gp;
              return null === (gp = this.persistence) || void 0 === gp ? void 0 : gp.register({
                [Lp]: {
                  value: pp,
                  delivered: op
                }
              })
            },
            unregister: () => {
              var pp;
              return null === (pp = this.persistence) || void 0 === pp ? void 0 : pp.unregister(Lp)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: kp,
            persistenceKey: Mp,
            cookieName: "_fbp",
            pattern: Gl,
            register: (pp, op) => {
              var gp;
              return null === (gp = this.persistence) || void 0 === gp ? void 0 : gp.register({
                [Mp]: {
                  value: pp,
                  delivered: op
                }
              })
            },
            unregister: () => {
              var pp;
              return null === (pp = this.persistence) || void 0 === pp ? void 0 : pp.unregister(Mp)
            }
          }
        }
        _getPersistedMetaIdentifier(pp) {
          var op;
          const gp = null === (op = this.persistence) || void 0 === op ? void 0 : op.get_property(pp.persistenceKey);
          return sg(gp) && pp.pattern.test(gp) ? {
            value: gp,
            delivered: !1
          } : Fg(gp) && sg(gp.value) && pp.pattern.test(gp.value) ? {
            value: gp.value,
            delivered: !0 === gp.delivered
          } : void 0
        }
        _storeMetaIdentifier(pp, op, gp) {
          return op === (null == gp ? void 0 : gp.value) ? {
            value: op,
            pending: !gp.delivered
          } : (pp.register(op, !1), {
            value: op,
            pending: !0
          })
        }
        _readMetaCookie(pp) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const op = NO(pp.cookieName);
          return sg(op) && pp.pattern.test(op) ? op : void 0
        }
        _updateFacebookClickId(pp, op, gp, Zp) {
          if (!this.persistence) return;
          const Tp = this._facebookClickIdChannel;
          this.persistence.refreshKey(Tp.persistenceKey);
          const zp = this._getPersistedMetaIdentifier(Tp);
          if (Zp) return void Tp.unregister();
          if (gp) return sg(op) && cl.test(op) ? this._storeMetaIdentifier(Tp, op, zp) : void Tp.unregister();
          const Op = sg(pp) && Wl.test(pp) ? pp : void 0,
            Dp = this._readMetaCookie(Tp);
          return Dp && ((pp, op, gp) => {
            const Zp = pp.split(".");
            if (op) return Zp[3] === op;
            if (!gp) return !0;
            const Tp = gp.value.split(".");
            return Zp[3] === Tp[3] || Number(Zp[2]) > Number(Tp[2])
          })(Dp, Op, zp) ? this._storeMetaIdentifier(Tp, Dp, zp) : Op ? (null == zp ? void 0 : zp.value.split(".")[3]) === Op ? {
            value: zp.value,
            pending: !zp.delivered
          } : this._storeMetaIdentifier(Tp, `fb.1.${Date.now()}.${Op}`, zp) : zp ? {
            value: zp.value,
            pending: !zp.delivered
          } : void 0
        }
        _updateFacebookBrowserId(pp, op, gp) {
          if (!this.persistence) return;
          const Zp = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Zp.persistenceKey);
          const Tp = this._getPersistedMetaIdentifier(Zp);
          if (gp) return void Zp.unregister();
          if (op) return sg(pp) && Gl.test(pp) ? this._storeMetaIdentifier(Zp, pp, Tp) : void Zp.unregister();
          const zp = this._readMetaCookie(Zp);
          return zp ? this._storeMetaIdentifier(Zp, zp, Tp) : Tp ? {
            value: Tp.value,
            pending: !Tp.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(pp, op) {
          if (!this.persistence) return;
          this.persistence.refreshKey(pp.persistenceKey);
          const gp = this._getPersistedMetaIdentifier(pp);
          (null == gp ? void 0 : gp.value) !== op || gp.delivered || pp.register(op, !0)
        }
        capture(pp, op, gp) {
          var Zp, Tp;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void wO.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (yg(pp) || !sg(pp)) return void wO.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === pp && this._inCookielessMode()) return;
          const zp = !this.config.opt_out_useragent_filter && this._is_bot();
          if (zp && !this.config.__preview_capture_bot_pageviews) return;
          const Op = (null == gp ? void 0 : gp.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Op ? void 0 : Op.isRateLimited) return void wO.critical("This capture call is ignored due to client rate limiting.");
          let Dp;
          (null == op ? void 0 : op.$current_url) && !sg(null == op ? void 0 : op.$current_url) && (wO.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == op || delete op.$current_url), "$exception" !== pp || (null == gp ? void 0 : gp._originatedFromCaptureException) || wO.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Dp = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const ap = new Date,
            Bp = (null == gp ? void 0 : gp.timestamp) || ap,
            Ip = lT(null == gp ? void 0 : gp.uuid, zD);
          let lp = {
            uuid: Ip,
            event: pp,
            properties: this.calculateEventProperties(pp, op || {}, Bp, Ip)
          };
          "$pageview" === pp && this.config.__preview_capture_bot_pageviews && zp && (lp.event = "$bot_pageview", lp.properties.$browser_type = "bot"), Op && (lp.properties.$lib_rate_limit_remaining_tokens = Op.remainingTokens);
          const bp = "$feature_flag_called" === pp && !1 === lp.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == gp ? void 0 : gp.$set) && !bp && (lp.$set = null == gp ? void 0 : gp.$set);
          const jp = Fg(null == op ? void 0 : op.$set) ? op.$set : void 0,
            qp = Sg(null == op ? void 0 : op.$unset) ? op.$unset : [],
            Cp = (null == gp ? void 0 : gp.$unset) || [],
            ip = pp => {
              var op;
              const Zp = !!(null == gp ? void 0 : gp.$set) && pp in gp.$set;
              return {
                hasProvided: Zp || !!jp && pp in jp,
                provided: Zp ? null == gp || null === (op = gp.$set) || void 0 === op ? void 0 : op[pp] : null == jp ? void 0 : jp[pp],
                unset: -1 !== qp.indexOf(pp) || -1 !== Cp.indexOf(pp)
              }
            },
            Up = ip(Jp),
            rp = ip(kp),
            dp = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Up.hasProvided,
              update: this._updateFacebookClickId(null == Dp ? void 0 : Dp.fbclid, Up.provided, Up.hasProvided, Up.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: rp.hasProvided,
              update: this._updateFacebookBrowserId(rp.provided, rp.hasProvided, rp.unset)
            }];
          for (const {
              channel: Jp,
              hasProvided: kp,
              update: Mp
            }
            of dp) Mp && !0 === lp.properties.$process_person_profile && Mp.pending && !kp && !bp && (lp.$set = vT({
            [Jp.property]: Mp.value
          }, lp.$set));
          const Vp = null == gp ? void 0 : gp.$unset;
          Vp && (lp.$unset = Vp);
          const vp = bp ? void 0 : this._calculate_set_once_properties(null == gp ? void 0 : gp.$set_once, pp !== Ko, pp === fo);
          if (vp && (lp.$set_once = vp), (null == gp ? void 0 : gp._noTruncate) || (Sp = this.config.properties_string_max_length, lp = function(pp, op) {
              const gp = new Set;
              return function pp(Zp, Tp) {
                if (Zp !== Object(Zp)) return op ? op(Zp) : Zp;
                if (gp.has(Zp)) return;
                let zp;
                if (gp.add(Zp), Sg(Zp)) zp = [], HO(Zp, (op => {
                  zp.push(pp(op))
                }));
                else {
                  const op = {};
                  uO(wg(Zp) ? hO(Zp) : Zp, ((Zp, Tp) => {
                    gp.has(Zp) || (op[Tp] = pp(Zp, Tp))
                  })), zp = op
                }
                return zp
              }(pp)
            }(lp, (pp => sg(pp) ? pp.slice(0, Sp) : pp))), lp.timestamp = Bp, yg(null == gp ? void 0 : gp.timestamp) || (lp.properties.$event_time_override_provided = !0, lp.properties.$event_time_override_system_time = ap), bp && (lp.properties = function(pp) {
              let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const gp = {},
                Zp = op => {
                  void 0 !== pp[op] && (gp[op] = pp[op])
                };
              return rz.forEach(Zp), op.forEach(Zp), gp
            }(lp.properties, wl)), pp === AB || pp === yB) {
            const gp = null == op ? void 0 : op[sB],
              Zp = null == op ? void 0 : op[JB];
            jl({
              id: gp,
              current_iteration: Zp
            }), lp.$set = vT(vT({}, lp.$set), {}, {
              [pl({
                id: gp,
                current_iteration: Zp
              }, pp === yB ? "responded" : "dismissed")]: !0
            })
          } else pp === FB && (lp.$set = vT(vT({}, lp.$set), {}, {
            [LB]: (new Date).toISOString()
          }));
          var Sp;
          if (pp === XB) {
            const pp = null == op ? void 0 : op[WB];
            pp && (lp.$set = vT(vT({}, lp.$set), {}, {
              [`${mB}/${pp}`]: (new Date).toISOString()
            }))
          }
          const Rp = vT(vT({}, lp.properties.$set), lp.$set);
          if (Ag(Rp) || this.setPersonPropertiesForFlags(Rp), !kg(this.config.before_send)) {
            const pp = this._runBeforeSend(lp);
            if (!pp) return;
            lp = pp, lp.uuid = lT(lp.uuid, zD)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && ml(pp) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Fp = dp.filter((pp => {
            let {
              channel: op,
              update: gp
            } = pp;
            var Zp, Tp, zp;
            const Op = null !== (Zp = null === (Tp = lp.$set) || void 0 === Tp ? void 0 : Tp[op.property]) && void 0 !== Zp ? Zp : Fg(null === (zp = lp.properties) || void 0 === zp ? void 0 : zp.$set) ? lp.properties.$set[op.property] : void 0;
            return (null == gp ? void 0 : gp.pending) && Op === gp.value
          }));
          this._internalEventEmitter.emit("eventCaptured", lp);
          const Ap = null !== (Zp = null == gp ? void 0 : gp._url) && void 0 !== Zp ? Zp : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            yp = "recordings" === (null == gp ? void 0 : gp._batchKey) || /\/s\/(?:\?|$)/.test(Ap),
            sp = vT(vT(vT({
              method: "POST",
              url: Ap,
              data: lp,
              compression: "best-available",
              preferSyncCompression: null == gp ? void 0 : gp.send_instantly,
              timestampMode: yp ? "body" : "capture-body",
              batchKey: null == gp ? void 0 : gp._batchKey
            }, yp && (null === (Tp = lp.properties) || void 0 === Tp ? void 0 : Tp.$session_id) ? {
              batchGroup: lp.properties.$session_id + (lp.properties.$window_id ? `-${lp.properties.$window_id}` : "")
            } : {}), (null == gp ? void 0 : gp.transport) ? {
              transport: gp.transport
            } : {}), Fp.length ? {
              fireCallbackOnDrop: !0,
              callback: pp => {
                if (pp.statusCode >= 200 && 300 > pp.statusCode)
                  for (const {
                      channel: op,
                      update: gp
                    }
                    of Fp) this._markMetaIdentifierDelivered(op, gp.value)
              }
            } : {});
          if (!this.config.request_batching || gp && !(null == gp ? void 0 : gp._batchKey) || (null == gp ? void 0 : gp.send_instantly)) {
            var Lp;
            let pp;
            !sp.transport && !sp.callback && Ag(null !== (Lp = this.config.request_headers) && void 0 !== Lp ? Lp : {}) && this._isPageUnloading && (pp = "sendBeacon"), this._send_retriable_request(sp, pp)
          } else this._requestQueue.enqueue(sp);
          return lp
        }
        _addCaptureHook(pp) {
          return this.on("eventCaptured", (op => pp(op.event, op)))
        }
        getExtension(pp) {
          var op;
          return null === (op = this._browserClientAdapter) || void 0 === op ? void 0 : op.getExtension(pp)
        }
        _getBrowserClientAdapter() {
          var pp;
          return null !== (pp = this._browserClientAdapter) && void 0 !== pp ? pp : this._browserClientAdapter = new Fl(this)
        }
        _registerExtensionEventProperties(pp) {
          this._extensionEventPropertyProducers.push(pp);
          let op = !0;
          return () => {
            if (!op) return;
            op = !1;
            const gp = this._extensionEventPropertyProducers.indexOf(pp); - 1 !== gp && this._extensionEventPropertyProducers.splice(gp, 1)
          }
        }
        _processCookieIdentityChange() {
          let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var op, gp, Zp;
          return !!(null === (op = this.persistence) || void 0 === op ? void 0 : op.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Zp = this.sessionPersistence) || void 0 === Zp || Zp.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (gp = this.featureFlags) || void 0 === gp || gp.reset(), pp && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(pp, op, gp, Zp, zp) {
          if (gp = gp || new Date, !this.persistence || !this.sessionPersistence) return op;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Op = zp ? void 0 : this.persistence.remove_event_timer(pp);
          let Dp = vT({}, op);
          if (Dp.token = this.config.token, Dp.$config_defaults = this.config.defaults, this._inCookielessMode() && (Dp[Lo] = !0), "$snapshot" === pp) {
            const pp = vT(vT({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Dp.distinct_id = pp.distinct_id, (!sg(Dp.distinct_id) && !Mg(Dp.distinct_id) || Jg(Dp.distinct_id)) && wO.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Dp
          }
          const ap = function(pp, op, gp) {
            let Zp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var zp, Op, Dp, ap;
            if (!ag) return {};
            const Bp = pp ? [...xa, ...op || []] : [],
              [Ip, lp] = NZ(ag),
              [bp, jp] = function(pp) {
                for (let op = 0; ZT.length > op; op++) {
                  const [gp, Zp, Tp] = ZT[op], zp = pp.match(gp);
                  if (zp) {
                    const op = Tp && pp.match(Tp) || zp;
                    return [Zp, (null == op ? void 0 : op[1]) || ""]
                  }
                }
                return ["", ""]
              }(ag),
              qp = function() {
                const pp = "u" > typeof navigator ? navigator : void 0;
                return (null == pp ? void 0 : pp.brave) ? {
                  brave: !0
                } : {}
              }(),
              Cp = {};
            yg(gp) || (Cp.detectGoogleSearchApp = gp);
            const ip = {},
              Up = null === (zp = navigator) || void 0 === zp || null === (zp = zp.userAgentData) || void 0 === zp ? void 0 : zp.platform,
              rp = null === (Op = navigator) || void 0 === Op ? void 0 : Op.maxTouchPoints,
              dp = null == No || null === (Dp = No.screen) || void 0 === Dp ? void 0 : Dp.width,
              Vp = null == No || null === (ap = No.screen) || void 0 === ap ? void 0 : ap.height,
              vp = null == No ? void 0 : No.devicePixelRatio;
            yg(Up) || (ip.userAgentDataPlatform = Up), yg(rp) || (ip.maxTouchPoints = rp), yg(dp) || (ip.screenWidth = dp), yg(Vp) || (ip.screenHeight = Vp), yg(vp) || (ip.devicePixelRatio = vp);
            const Sp = YO(EO({
              $os: Ip,
              $os_version: lp,
              $browser: tZ(ag, navigator.vendor, qp, Cp),
              $webview_app: bp,
              $webview_app_version: jp,
              $device: pT(ag),
              $device_type: oT(ag, ip),
              $timezone: ma(),
              $timezone_offset: TB()
            }), {
              $current_url: ua(Zp ? jT(null == Zg ? void 0 : Zg.href) : null == Zg ? void 0 : Zg.href, Bp, Ea),
              $host: null == Zg ? void 0 : Zg.host,
              $pathname: null == Zg ? void 0 : Zg.pathname,
              $raw_user_agent: ag.length > 1e3 ? ag.substring(0, 997) + "..." : ag,
              $browser_version: fZ(ag, navigator.vendor, qp, Cp),
              $browser_language: Ka(),
              $browser_language_prefix: Na(),
              $screen_height: null == No ? void 0 : No.screen.height,
              $screen_width: null == No ? void 0 : No.screen.width,
              $viewport_height: null == No ? void 0 : No.innerHeight,
              $viewport_width: null == No ? void 0 : No.innerWidth,
              $lib: Tp.LIB_NAME,
              $lib_version: Tp.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Tp.SDK_DIST_CHANNEL && (Sp.$sdk_dist_channel = Tp.SDK_DIST_CHANNEL), Sp
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: pp,
              windowId: op
            } = this.sessionManager.checkAndGetSessionAndWindowId(zp, gp.getTime(), !0);
            Dp.$session_id = pp, Dp.$window_id = op
          }
          this.sessionPropsManager && YO(Dp, this.sessionPropsManager.getSessionProps());
          try {
            var Bp;
            if (this.sessionRecording) {
              const op = this.sessionRecording.sdkDebugProperties,
                gp = !this._replayDebugPropertiesPaused && ml(pp);
              for (const pp in op)(gp || Cg(nl, pp)) && (Dp[pp] = op[pp])
            }
            Dp.$sdk_debug_retry_queue_size = null === (Bp = this._retryQueue) || void 0 === Bp ? void 0 : Bp.length
          } catch (pp) {
            Dp.$sdk_debug_error_capturing_properties = String(pp)
          }
          let Ip;
          if (this.requestRouter.region === Dl && (Dp.$lib_custom_api_host = this.config.api_host), Ip = "$pageview" !== pp || zp ? "$pageleave" !== pp || zp ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(gp) : this.pageViewManager.doPageView(gp, Zp), Dp = YO(Dp, Ip), "$pageview" === pp && gg && (Dp.title = gg.title), !yg(Op)) {
            const pp = gp.getTime() - Op;
            Dp.$duration = parseFloat((pp / 1e3).toFixed(3))
          }
          ag && this.config.opt_out_useragent_filter && (Dp.$browser_type = this._is_bot() ? "bot" : "browser");
          const lp = this.persistence.properties(),
            bp = this.sessionPersistence.properties(),
            jp = Dp.$groups,
            qp = lp.$groups;
          Fg(jp) && !Ag(jp) && (Dp.$groups = vT(vT({}, Fg(qp) ? qp : {}), jp)), uO(["$referrer", "$referring_domain"], (pp => {
            pp in lp && delete bp[pp]
          }));
          const Cp = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Tp of this._extensionEventPropertyProducers.slice()) try {
              YO(Cp, Tp())
            } catch (pp) {
              wO.error("Failed to produce browser extension event properties", pp)
            }
          Dp = YO({}, ap, lp, bp, vT(vT({}, Cp), Dp)), Dp.$is_identified = this._isIdentified(), Sg(this.config.property_denylist) ? uO(this.config.property_denylist, (function(pp) {
            delete Dp[pp]
          })) : wO.error(Ml + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const ip = this.config.sanitize_properties;
          ip && (wO.error(kl), Dp = ip(Dp, pp));
          const Up = this._hasPersonProcessing();
          return Dp.$process_person_profile = Up, Up && !zp && this._requirePersonProcessing("_calculate_event_properties"), Dp
        }
        _calculate_set_once_properties(pp) {
          let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Zp;
          if (!this.persistence || !this._hasPersonProcessing()) return pp;
          if (this._personProcessingSetOncePropertiesSent && !gp) return pp;
          const Tp = this.persistence.get_initial_props(),
            zp = null === (Zp = this.sessionPropsManager) || void 0 === Zp ? void 0 : Zp.getSetOnceProps();
          let Op = YO({}, Tp, zp || {}, pp || {});
          const Dp = this.config.sanitize_properties;
          return Dp && (wO.error(kl), Op = Dp(Op, "$set_once")), op && (this._personProcessingSetOncePropertiesSent = !0), Ag(Op) ? void 0 : Op
        }
        register(pp, op) {
          var gp;
          null === (gp = this.persistence) || void 0 === gp || gp.register(pp, op)
        }
        register_once(pp, op, gp) {
          var Zp;
          null === (Zp = this.persistence) || void 0 === Zp || Zp.register_once(pp, op, gp)
        }
        register_for_session(pp) {
          var op, gp;
          null === (op = this.persistence) || void 0 === op || op.syncCookieProperties(), this._processCookieIdentityChange(), null === (gp = this.sessionPersistence) || void 0 === gp || gp.register(pp), Object.keys(pp).forEach((pp => this._sessionRegisteredPropKeys.add(pp))), this._persistSessionRegisteredPropKeys()
        }
        unregister(pp) {
          var op;
          null === (op = this.persistence) || void 0 === op || op.unregister(pp)
        }
        unregister_for_session(pp) {
          var op;
          null === (op = this.sessionPersistence) || void 0 === op || op.unregister(pp), this._sessionRegisteredPropKeys.delete(pp), this._persistSessionRegisteredPropKeys()
        }
        _register_single(pp, op) {
          this.register({
            [pp]: op
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((pp => {
            var op;
            null === (op = this.sessionPersistence) || void 0 === op || op.unregister(pp)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var pp;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (pp = this.sessionPersistence) || void 0 === pp ? void 0 : pp._disabled) || !yD._is_supported()) return void yD._remove(this._sessionRegisteredPropertiesStorageKey);
          const op = [];
          this._sessionRegisteredPropKeys.forEach((pp => op.push(pp))), op.length > 0 ? yD._set(this._sessionRegisteredPropertiesStorageKey, op) : yD._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(pp, op) {
          var gp;
          return null === (gp = this.featureFlags) || void 0 === gp ? void 0 : gp.getFeatureFlag(pp, op)
        }
        getFeatureFlagPayload(pp) {
          var op;
          return null === (op = this.featureFlags) || void 0 === op ? void 0 : op.getFeatureFlagPayload(pp)
        }
        getFeatureFlagResult(pp, op) {
          var gp;
          return null === (gp = this.featureFlags) || void 0 === gp ? void 0 : gp.getFeatureFlagResult(pp, op)
        }
        getAllFeatureFlags() {
          var pp, op;
          return null !== (pp = null === (op = this.featureFlags) || void 0 === op ? void 0 : op.getAllFeatureFlags()) && void 0 !== pp ? pp : []
        }
        isFeatureEnabled(pp, op) {
          var gp, Zp;
          return null !== (gp = null === (Zp = this.featureFlags) || void 0 === Zp ? void 0 : Zp.isFeatureEnabled(pp, op)) && void 0 !== gp ? gp : null == op ? void 0 : op.defaultValue
        }
        reloadFeatureFlags() {
          var pp;
          null === (pp = this.featureFlags) || void 0 === pp || pp.reloadFeatureFlags()
        }
        updateFlags(pp, op, gp) {
          var Zp;
          null === (Zp = this.featureFlags) || void 0 === Zp || Zp.updateFlags(pp, op, gp)
        }
        updateEarlyAccessFeatureEnrollment(pp, op, gp) {
          var Zp;
          null === (Zp = this.featureFlags) || void 0 === Zp || Zp.updateEarlyAccessFeatureEnrollment(pp, op, gp)
        }
        getEarlyAccessFeatures(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            gp = arguments.length > 2 ? arguments[2] : void 0;
          var Zp;
          return null === (Zp = this.featureFlags) || void 0 === Zp ? void 0 : Zp.getEarlyAccessFeatures(pp, op, gp)
        }
        on(pp, op) {
          return this._internalEventEmitter.on(pp, op)
        }
        onFeatureFlags(pp) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(pp) : (pp([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(pp) {
          return this.surveys ? this.surveys.onSurveysLoaded(pp) : (pp([], {
            isLoaded: !1,
            error: Ll
          }), () => {})
        }
        onSessionId(pp) {
          var op, gp;
          return null !== (op = null === (gp = this.sessionManager) || void 0 === gp ? void 0 : gp.onSessionId(pp)) && void 0 !== op ? op : () => {}
        }
        getSurveys(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(pp, op) : pp([], {
            isLoaded: !1,
            error: Ll
          })
        }
        getActiveMatchingSurveys(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(pp, op) : pp([], {
            isLoaded: !1,
            error: Ll
          })
        }
        onActiveMatchingSurveysChanged(pp) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(pp) : (pp([], {
            isLoaded: !1,
            error: Ll
          }), () => {})
        }
        renderSurvey(pp, op) {
          var gp;
          null === (gp = this.surveys) || void 0 === gp || gp.renderSurvey(pp, op)
        }
        displaySurvey(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cl;
          var gp;
          null === (gp = this.surveys) || void 0 === gp || gp.displaySurvey(pp, op)
        }
        cancelPendingSurvey(pp) {
          var op;
          null === (op = this.surveys) || void 0 === op || op.cancelPendingSurvey(pp)
        }
        canRenderSurvey(pp) {
          var op, gp;
          return null !== (op = null === (gp = this.surveys) || void 0 === gp ? void 0 : gp.canRenderSurvey(pp)) && void 0 !== op ? op : {
            visible: !1,
            disabledReason: Ll
          }
        }
        canRenderSurveyAsync(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var gp, Zp;
          return null !== (gp = null === (Zp = this.surveys) || void 0 === Zp ? void 0 : Zp.canRenderSurveyAsync(pp, op)) && void 0 !== gp ? gp : Promise.resolve({
            visible: !1,
            disabledReason: Ll
          })
        }
        _validateIdentifyId(pp) {
          return !pp || Jg(pp) ? (wO.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === pp ? (wO.critical(`The string "${pp}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(pp.toLowerCase()) && !["undefined", "null"].includes(pp.toLowerCase()) || (wO.critical(`The string "${pp}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(pp, op, gp) {
          if (!this.__loaded || !this.persistence) return wO.uninitializedWarning("posthog.identify");
          if (Mg(pp) && (pp = pp.toString(), wO.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(pp)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Zp = this.get_distinct_id(),
            Tp = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Zp,
            zp = this._processCookieIdentityChange(!1),
            Op = this.persistence._beginCookieSyncSuppression();
          let Dp = !1;
          try {
            const Zp = this.get_distinct_id();
            this.register({
              $user_id: pp
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Zp
            }, ""), pp !== Zp && pp !== this.get_property("__alias") && (this.unregister(yp), this.register({
              distinct_id: pp
            }));
            const Op = (this.persistence.get_property("$user_state") || "anonymous") === xo,
              Bp = pp !== Zp,
              Ip = !Bp && Op;
            if (Bp && Op) {
              var ap;
              const Tp = this.config.reuseAnonymousId ? {
                distinct_id: pp
              } : {
                distinct_id: pp,
                $anon_distinct_id: Zp
              };
              this.persistence.set_property(vo, Qo), this.setPersonPropertiesForFlags({
                $set: op || {},
                $set_once: gp || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Tp, {
                $set: op || {},
                $set_once: gp || {}
              }) && (this._cachedPersonProperties = Ol(pp, op, gp)), null === (ap = this.featureFlags) || void 0 === ap || ap.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Zp)
            } else if (Ip) {
              this.persistence.set_property(vo, Qo);
              const Zp = op || {},
                Tp = gp || {};
              this.setPersonPropertiesForFlags({
                $set: Zp,
                $set_once: Tp
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Zp,
                $set_once: Tp
              }) && (this._cachedPersonProperties = Ol(pp, op, gp))
            } else(op || gp) && this.setPersonProperties(op, gp);
            Bp || Tp || zp ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(ip)) : Ip && (op || gp) && this.reloadFeatureFlags(), Dp = !0
          } finally {
            Op && this.persistence._endCookieSyncSuppression(Dp)
          }
        }
        setPersonProperties(pp, op) {
          if (!pp && !op) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const gp = Ol(this.get_distinct_id(), pp, op);
          this._cachedPersonProperties !== gp ? (this.setPersonPropertiesForFlags({
            $set: pp || {},
            $set_once: op || {}
          }, !0), this.capture("$set", {
            $set: pp || {},
            $set_once: op || {}
          }) && (this._cachedPersonProperties = gp)) : wO.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(pp) {
          var op;
          const gp = (Sg(pp) ? pp : [pp]).filter((pp => sg(pp) && pp.length > 0));
          0 !== gp.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (op = this.featureFlags) || void 0 === op || op.unsetPersonPropertiesForFlags(gp, !0), this.capture("$set", {
            $unset: gp
          }), this._cachedPersonProperties = null)
        }
        group(pp, op, gp) {
          var Zp;
          if (!pp || !op) return void wO.error("posthog.group requires a group type and group key");
          null === (Zp = this.persistence) || void 0 === Zp || Zp.syncCookieProperties(), this._processCookieIdentityChange();
          const Tp = this.getGroups(),
            zp = Tp[pp] !== op;
          if (zp && this.resetGroupPropertiesForFlags(pp), this.register({
              $groups: vT(vT({}, Tp), {}, {
                [pp]: op
              })
            }), (zp || gp) && this._hasPersonProcessing()) {
            const Zp = {
              $group_type: pp,
              $group_key: op
            };
            gp && (Zp.$group_set = gp), this.capture(Ko, Zp)
          }
          gp && this.setGroupPropertiesForFlags({
            [pp]: gp
          }), zp && !gp && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(pp) {
          let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var gp;
          null === (gp = this.featureFlags) || void 0 === gp || gp.setPersonPropertiesForFlags(pp, op)
        }
        resetPersonPropertiesForFlags() {
          let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var op;
          null === (op = this.featureFlags) || void 0 === op || op.resetPersonPropertiesForFlags(pp)
        }
        setGroupPropertiesForFlags(pp) {
          let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var gp;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (gp = this.featureFlags) || void 0 === gp || gp.setGroupPropertiesForFlags(pp, op))
        }
        resetGroupPropertiesForFlags(pp) {
          var op;
          null === (op = this.featureFlags) || void 0 === op || op.resetGroupPropertiesForFlags(pp)
        }
        reset(pp) {
          const op = Xg(pp) ? pp : null == pp ? void 0 : pp.resetDeviceID,
            gp = Xg(pp) || null == pp ? void 0 : pp.bootstrap;
          this._reset(op, !1, gp)
        }
        _reset(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            gp = arguments.length > 2 ? arguments[2] : void 0;
          var Zp, Tp, zp, Op, Dp, ap;
          if (wO.info("reset"), !this.__loaded) return wO.uninitializedWarning("posthog.reset");
          const Bp = null == gp ? void 0 : gp.sessionID;
          this.config.bootstrap = gp || (null === (Zp = this._originalUserConfig) || void 0 === Zp ? void 0 : Zp.bootstrap) || {}, null === (Tp = this.featureFlags) || void 0 === Tp || null === (zp = Tp.updateConfig) || void 0 === zp || zp.call(Tp, this.config, this._shouldDisableFlags());
          const Ip = this.get_property(Fp),
            lp = this.get_property(Ap),
            bp = this.get_property(Qp);
          null === (Op = this.sessionRecording) || void 0 === Op || Op.flushBeforeIdentityReset();
          const jp = this.is_capturing();
          op || this.consent.reset(), op || !jp || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const qp = null === (Dp = this.persistence) || void 0 === Dp || null === (ap = Dp._beginCookieSyncSuppression) || void 0 === ap ? void 0 : ap.call(Dp),
            Cp = this._isConsentTransition;
          this._isConsentTransition = Cp || op;
          let ip = !1;
          try {
            var Up, rp, dp, Vp, vp, Sp, Rp, yp, sp, Jp, Lp, kp, Mp;
            if (null === (Up = this.persistence) || void 0 === Up || Up.clear(), null === (rp = this.sessionPersistence) || void 0 === rp || rp.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), yg(bp) || null === (Jp = this.persistence) || void 0 === Jp || Jp.register({
                $session_recording_remote_config: bp
              }), null === (dp = this.surveys) || void 0 === dp || dp.reset(), null === (Vp = this.featureFlags) || void 0 === Vp || Vp.reset(), null === (vp = this.conversations) || void 0 === vp || vp.reset(), null === (Sp = this.logs) || void 0 === Sp || Sp.reset(), null === (Rp = this.metrics) || void 0 === Rp || Rp.reset(), null === (yp = this.persistence) || void 0 === yp || yp.set_property("$user_state", "anonymous"), null === (sp = this.sessionManager) || void 0 === sp || sp.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Jo,
              $device_id: null
            }, "");
            else {
              const op = this.config.get_device_id(zD());
              this.register_once({
                distinct_id: op,
                $device_id: pp ? op : Ip
              }, ""), pp || yg(lp) || this.register({
                [Ap]: lp
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), gp && (gp.distinctID && !this._inCookielessMode() && (null === (Mp = this.persistence) || void 0 === Mp || Mp.set_property("$user_state", gp.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: gp.distinctID
              })), null === (Lp = this.featureFlags) || void 0 === Lp || Lp.initialize(), !kg(Bp) && !(null === (kp = this.sessionManager) || void 0 === kp ? void 0 : kp.setBootstrapSessionId(Bp, !0)))) {
              const pp = vT({}, gp);
              delete pp.sessionID, this.config.bootstrap = pp
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, ip = !0
          } finally {
            var np, Xp;
            this._isConsentTransition = Cp, qp && (null === (np = this.persistence) || void 0 === np || null === (Xp = np._endCookieSyncSuppression) || void 0 === Xp || Xp.call(np, ip))
          }
          this.reloadFeatureFlags()
        }
        shutdown(pp) {
          var op = this;
          return Eg((function*() {
            if (!op.__loaded) return void wO.uninitializedWarning("posthog.shutdown");
            op._isShutdown = !0, clearTimeout(op._extensionInitTimeout), op._extensionInitTimeout = void 0;
            const pp = op._featureFlagsReloadingUnsubscribe;
            op._featureFlagsReloadingUnsubscribe = void 0;
            for (const gp of [() => {
                var pp;
                return null === (pp = op.sessionRecording) || void 0 === pp ? void 0 : pp.dispose()
              }, () => {
                var pp;
                return null === (pp = op.logs) || void 0 === pp ? void 0 : pp.flushLogs("sendBeacon")
              }, () => {
                var pp;
                return null === (pp = op.metrics) || void 0 === pp ? void 0 : pp.flush("sendBeacon")
              }, () => {
                var pp;
                return null === (pp = op.metrics) || void 0 === pp ? void 0 : pp.dispose()
              }, () => {
                var pp;
                return null === (pp = op.logs) || void 0 === pp ? void 0 : pp.dispose()
              }, () => {
                var pp;
                return null === (pp = op.surveys) || void 0 === pp ? void 0 : pp.dispose()
              }, () => {
                var pp;
                return null === (pp = op.autocapture) || void 0 === pp ? void 0 : pp.dispose()
              }, () => null == pp ? void 0 : pp(), () => {
                var pp;
                return null === (pp = op._requestQueue) || void 0 === pp ? void 0 : pp.unload()
              }, () => {
                var pp;
                return null === (pp = op._retryQueue) || void 0 === pp ? void 0 : pp.unload()
              }, () => {
                var pp;
                return null === (pp = op.featureFlags) || void 0 === pp ? void 0 : pp.destroy()
              }, () => {
                var pp;
                return null === (pp = op.persistence) || void 0 === pp ? void 0 : pp.destroy()
              }, () => {
                var pp;
                return null === (pp = op.sessionPersistence) || void 0 === pp ? void 0 : pp.destroy()
              }]) try {
              const pp = gp();
              pp && Rg(pp.then) && pp.then(void 0, (pp => {
                wO.error("Error during shutdown", pp)
              }))
            } catch (pp) {
              wO.error("Error during shutdown", pp)
            }
          }))()
        }
        setIdentity(pp, op) {
          var gp;
          delete this.config.identity_claims, this.config.identity_distinct_id = pp, this.config.identity_hash = op, this.alias(pp), null === (gp = this.conversations) || void 0 === gp || gp._onIdentityChanged()
        }
        clearIdentity() {
          var pp;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (pp = this.conversations) || void 0 === pp || pp._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var pp, op;
          return null !== (pp = null === (op = this.sessionManager) || void 0 === op ? void 0 : op.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== pp ? pp : ""
        }
        get_session_replay_url(pp) {
          if (!this.sessionManager) return "";
          const {
            sessionId: op,
            sessionStartTimestamp: gp
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Zp = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${op}`);
          if ((null == pp ? void 0 : pp.withTimestamp) && gp) {
            var Tp;
            const op = null !== (Tp = pp.timestampLookBack) && void 0 !== Tp ? Tp : 10;
            if (!gp) return Zp;
            Zp += `?t=${Math.max(Math.floor(((new Date).getTime()-gp)/1e3)-op,0)}`
          }
          return Zp
        }
        alias(pp, op) {
          return pp === this.get_property("$people_distinct_id") ? (wO.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (yg(op) && (op = this.get_distinct_id()), pp !== op ? (this._register_single(yp, pp), this.capture("$create_alias", {
            alias: pp,
            distinct_id: op
          })) : (wO.warn("alias matches current distinct_id - skipping api call."), this.identify(pp), -1)) : void 0
        }
        set_config(pp) {
          const op = vT({}, this.config);
          if (Fg(pp)) {
            var gp, Zp, Tp, Op, Dp, ap, Bp, Ip, lp, bp, jp, qp, Cp, ip;
            YO(this.config, xl(pp));
            const vp = this._is_persistence_disabled();
            if (this.persistence) {
              const pp = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Up, rp;
              if (pp && this.sessionPersistence !== this.persistence && (null === (Up = this.sessionPersistence) || void 0 === Up || Up.remove(), null === (rp = this.sessionPersistence) || void 0 === rp || rp.destroy()), this.persistence.update_config(this.config, op, vp), pp) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new UB(vT(vT({}, this.config), {}, {
                persistence: "sessionStorage"
              }), vp, !1);
              else {
                var dp;
                null === (dp = this.sessionPersistence) || void 0 === dp || dp.update_config(vT(vT({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), vT(vT({}, op), {}, {
                  persistence: "sessionStorage"
                }), vp)
              }
            }
            const Sp = this._checkLocalStorageForDebug(this.config.debug);
            var Vp;
            Xg(Sp) && (this.config.debug = Sp), Xg(this.config.debug) && (this.config.debug ? (zp.DEBUG = !0, bD._is_supported() && bD._set("ph_debug", !0), wO.info("set_config", {
              config: pp,
              oldConfig: op,
              newConfig: vT({}, this.config)
            })) : (zp.DEBUG = !1, bD._is_supported() && bD._remove("ph_debug"))), null === (gp = this.featureFlags) || void 0 === gp || null === (Zp = gp.updateConfig) || void 0 === Zp || Zp.call(gp, this.config, this._shouldDisableFlags()), null === (Tp = this.exceptionObserver) || void 0 === Tp || Tp.onConfigChange(), null === (Op = this.exceptions) || void 0 === Op || Op.onConfigChange(), null === (Dp = this.metrics) || void 0 === Dp || Dp.onConfigChange(), null === (ap = this.webMCP) || void 0 === ap || ap.startIfEnabled(), null === (Bp = this.sessionRecording) || void 0 === Bp || Bp.startIfEnabledOrStop(), null === (Ip = this.tracingHeaders) || void 0 === Ip || Ip.startIfEnabledOrStop(), null === (lp = this.autocapture) || void 0 === lp || lp.startIfEnabled(), null === (bp = this.heatmaps) || void 0 === bp || bp.startIfEnabled(), ("capture_pageview" in pp || "disable_capture_url_hashes" in pp) && (null === (Vp = this.historyAutocapture) || void 0 === Vp || Vp.startIfEnabledOrStop()), null === (jp = this.exceptionObserver) || void 0 === jp || jp.startIfEnabledOrStop(), null === (qp = this.deadClicksAutocapture) || void 0 === qp || qp.startIfEnabledOrStop(), null === (Cp = this.surveys) || void 0 === Cp || Cp.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (ip = this.externalIntegrations) || void 0 === ip || ip.startIfEnabledOrStop(), !op.segment && this.config.segment && this.persistence && Aa(this, sl, !1)
          }
        }
        _overrideSDKInfo(pp, op) {
          zp.LIB_NAME = pp, zp.LIB_VERSION = op
        }
        startSessionRecording(pp) {
          const op = !0 === pp,
            gp = {
              sampling: op || !!(null == pp ? void 0 : pp.sampling),
              linked_flag: op || !!(null == pp ? void 0 : pp.linked_flag),
              url_trigger: op || !!(null == pp ? void 0 : pp.url_trigger),
              event_trigger: op || !!(null == pp ? void 0 : pp.event_trigger)
            };
          var Zp, Tp, zp, Op, Dp;
          Object.values(gp).some(Boolean) && (null === (Zp = this.sessionManager) || void 0 === Zp || Zp.checkAndGetSessionAndWindowId(), gp.sampling && (null === (Tp = this.sessionRecording) || void 0 === Tp || Tp.overrideSampling()), gp.linked_flag && (null === (zp = this.sessionRecording) || void 0 === zp || zp.overrideLinkedFlag()), gp.url_trigger && (null === (Op = this.sessionRecording) || void 0 === Op || Op.overrideTrigger("url")), gp.event_trigger && (null === (Dp = this.sessionRecording) || void 0 === Dp || Dp.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var pp;
          return !!(null === (pp = this.sessionRecording) || void 0 === pp ? void 0 : pp.started)
        }
        captureException(pp, op) {
          try {
            if (!this.exceptions) return;
            const gp = this.exceptions.buildProperties(pp, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(vT(vT({}, gp), op))
          } catch (pp) {
            return
          }
        }
        addExceptionStep(pp, op) {
          var gp;
          null === (gp = this.exceptions) || void 0 === gp || gp.addExceptionStep(pp, op)
        }
        captureLog(pp) {
          var op;
          null === (op = this.logs) || void 0 === op || op.captureLog(pp)
        }
        get logger() {
          var op, gp;
          return null !== (op = null === (gp = this.logs) || void 0 === gp ? void 0 : gp.logger) && void 0 !== op ? op : pp._noopLogger
        }
        startExceptionAutocapture(pp) {
          this.set_config({
            capture_exceptions: null == pp || pp
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(pp) {
          var op, gp;
          return null !== (op = null === (gp = this.toolbar) || void 0 === gp ? void 0 : gp.loadToolbar(pp)) && void 0 !== op && op
        }
        get_property(pp) {
          var op;
          return null === (op = this.persistence) || void 0 === op ? void 0 : op.props[pp]
        }
        getSessionProperty(pp) {
          var op;
          return null === (op = this.sessionPersistence) || void 0 === op ? void 0 : op.props[pp]
        }
        toString() {
          var pp;
          let op = null !== (pp = this.config.name) && void 0 !== pp ? pp : Pl;
          return op !== Pl && (op = "posthog." + op), op
        }
        _isIdentified() {
          var pp, op;
          return "identified" === (null === (pp = this.persistence) || void 0 === pp ? void 0 : pp.get_property("$user_state")) || "identified" === (null === (op = this.sessionPersistence) || void 0 === op ? void 0 : op.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var pp, op;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Ag(this.getGroups()) && !(null === (pp = this.persistence) || void 0 === pp || null === (pp = pp.props) || void 0 === pp ? void 0 : pp.__alias) && !(null === (op = this.persistence) || void 0 === op || null === (op = op.props) || void 0 === op ? void 0 : op.$epp))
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
        _requirePersonProcessing(pp) {
          return "never" === this.config.person_profiles ? (wO.error(pp + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(so, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const pp = this.consent.isOptedOut();
          return this.config.disable_persistence || pp && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var pp, op;
          const gp = this._is_persistence_disabled();
          var Zp, Tp, zp;
          return this.is_capturing() || null === (Zp = this.logs) || void 0 === Zp || Zp._onOptOut(), (null === (pp = this.persistence) || void 0 === pp ? void 0 : pp._disabled) !== gp && (null === (Tp = this.persistence) || void 0 === Tp || Tp.set_disabled(gp)), (null === (op = this.sessionPersistence) || void 0 === op ? void 0 : op._disabled) !== gp && (null === (zp = this.sessionPersistence) || void 0 === zp || zp.set_disabled(gp)), this._persistSessionRegisteredPropKeys(), gp
        }
        opt_in_capturing(op) {
          var gp;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Zp, Tp, zp, Op, Dp, ap;
              null === (Zp = this.sessionRecording) || void 0 === Zp || Zp.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Tp = this.sessionManager) || void 0 === Tp || Tp.destroy(), null === (zp = this.pageViewManager) || void 0 === zp || zp.destroy(), this.sessionManager = new fI(this), this.pageViewManager = new La(this), this.persistence && (this.sessionPropsManager = new EI(this, this.sessionManager, this.persistence));
              const op = null !== (Op = null === (Dp = this.config.__extensionClasses) || void 0 === Dp ? void 0 : Dp.sessionRecording) && void 0 !== Op ? Op : null === (ap = pp.__defaultExtensionClasses) || void 0 === ap ? void 0 : ap.sessionRecording;
              var Bp, Ip;
              op && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new op(this)), this._lastRemoteConfig && (null === (Bp = this.sessionRecording) || void 0 === Bp || null === (Ip = Bp.onRemoteConfig) || void 0 === Ip || Ip.call(Bp, this._lastRemoteConfig)))
            }
            var lp, bp;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (gp = this.sessionRecording) || void 0 === gp || gp.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (lp = this.surveys) || void 0 === lp || lp.loadIfEnabled()), (yg(null == op ? void 0 : op.captureEventName) || (null == op ? void 0 : op.captureEventName)) && this.capture(null !== (bp = null == op ? void 0 : op.captureEventName) && void 0 !== bp ? bp : "$opt_in", null == op ? void 0 : op.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else wO.warn(Jl)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : wO.warn(Jl)
        }
        _enterCookielessMode() {
          var pp, op;
          const gp = this.sessionRecording;
          null == gp || gp.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Jo,
            $device_id: null
          }), this._removeExtension(gp), this.sessionRecording = void 0, null === (pp = this.sessionManager) || void 0 === pp || pp.destroy(), null === (op = this.pageViewManager) || void 0 === op || op.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const pp = this.consent.consent;
          return 1 === pp ? "granted" : 0 === pp ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return og ? KI(og, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          gg && ("visible" === gg.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(to, {
            title: gg.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (gg.removeEventListener(vp, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), fO(gg, vp, this._visibilityStateListener)))
        }
        debug(pp) {
          !1 === pp ? (null == No || No.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == No || No.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const pp = this._originalUserConfig || {};
          return "advanced_disable_flags" in pp ? !!pp.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (wO.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(pp, op, gp, Zp, Tp) {
            const zp = op in pp && !kg(pp[op]),
              Op = gp in pp && !kg(pp[gp]);
            return zp ? pp[op] : !!Op && (Tp && Tp.warn(`Config field '${gp}' is deprecated. Please use '${op}' instead. The old field will be removed in a future major version.`), pp[gp])
          }(pp, "advanced_disable_flags", "advanced_disable_decide", 0, wO)
        }
        _runBeforeSend(pp) {
          var op;
          if (kg(this.config.before_send)) return pp;
          const gp = Object.keys(null !== (op = pp.properties) && void 0 !== op ? op : {}).filter(Wg),
            Zp = Sg(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Tp = pp;
          for (const zp of Zp) try {
            if (Tp = zp(Tp), kg(Tp)) {
              const op = `Event '${pp.event}' was rejected in beforeSend function`;
              return mg(pp.event) ? wO.warn(`${op}. This can cause unexpected behavior.`) : wO.info(op), null
            }
            Tp.properties && !Ag(Tp.properties) || wO.warn(`Event '${pp.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (op) {
            return wO.error(`Error in beforeSend function for event '${pp.event}':`, op), null
          }
          for (const zp of gp)
            if (Tp.properties && kg(Tp.properties[zp])) return wO.warn(`Event '${pp.event}' had its '${zp}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Tp
        }
        getPageViewId() {
          var pp;
          return null === (pp = this.pageViewManager._currentPageview) || void 0 === pp ? void 0 : pp.pageViewId
        }
        captureTraceFeedback(pp, op) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(pp),
            $ai_feedback_text: op
          })
        }
        captureTraceMetric(pp, op, gp) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(pp),
            $ai_metric_name: op,
            $ai_metric_value: String(gp)
          })
        }
        _checkLocalStorageForDebug(pp) {
          const op = Xg(pp) && !pp,
            gp = bD._is_supported() && "true" === bD._get("ph_debug");
          return !op && (!!gp || pp)
        }
      };
    El.__defaultExtensionClasses = {}, El._noopLogger = (() => {
        const pp = () => {};
        return {
          trace: pp,
          debug: pp,
          info: pp,
          warn: pp,
          error: pp,
          fatal: pp
        }
      })(),
      function(pp, op) {
        for (let gp = 0; op.length > gp; gp++) pp.prototype[op[gp]] = QO(pp.prototype[op[gp]])
      }(El, ["identify"]);
    var hl = class {
      constructor(pp) {
        this.disabled = !1 === pp;
        const op = Fg(pp) ? pp : {};
        this.thresholdPx = op.threshold_px || 30, this.timeoutMs = op.timeout_ms || 1e3, this.clickCount = op.click_count || 3, this.clicks = []
      }
      isRageClick(pp, op, gp) {
        if (this.disabled) return !1;
        const Zp = this.clicks[this.clicks.length - 1];
        if (Zp && Math.abs(pp - Zp.x) + Math.abs(op - Zp.y) < this.thresholdPx && this.timeoutMs > gp - Zp.timestamp) {
          if (this.clicks.push({
              x: pp,
              y: op,
              timestamp: gp
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: pp,
          y: op,
          timestamp: gp
        }];
        return !1
      }
    };
    const tl = "$copy_autocapture",
      el = PO("[AutoCapture]");

    function fl(pp, op) {
      return op.length > pp ? op.slice(0, pp) + "..." : op
    }

    function Kl(pp) {
      if (pp.previousElementSibling) return pp.previousElementSibling;
      let op = pp;
      do {
        op = op.previousSibling
      } while (op && !kD(op));
      return op
    }
    var Nl = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(pp) {
          var op;
          if (!Oa(pp)) return !0;
          const gp = null !== (op = this._refreshConfig().css_selector_ignorelist) && void 0 !== op ? op : QD,
            Zp = new Set;
          let Tp = pp;
          for (; Tp;) {
            if (Zp.size >= 1e3 || Zp.has(Tp)) return !0;
            Zp.add(Tp);
            const pp = Tp,
              op = cD(pp);
            if (Cg(op, "ph-no-capture") || Cg(op, "ph-sensitive") || Da(pp) || gp.some((op => uD(pp, op)))) return !0;
            const zp = Tp.parentNode;
            Tp = XD(zp) ? zp.host : zp && kD(zp) ? zp : null
          }
          return !1
        }
        _trackPointer(pp) {
          if (!this.isEnabled || "pointercancel" === pp.type) return void this._clearPointer();
          if ("pointerdown" === pp.type) {
            this._clearPointer();
            const gp = PD(pp);
            var op;
            return void(pp.isPrimary && 0 === pp.button && !pp.ctrlKey && gp && kD(gp) && (this._pointerDown = {
              target: gp,
              excluded: this._isExcludedPointerTarget(gp),
              id: pp.pointerId,
              x: pp.clientX,
              y: pp.clientY,
              released: !1,
              distinctId: null === (op = this._client) || void 0 === op ? void 0 : op.distinctId
            }))
          }
          const gp = this._pointerDown;
          gp && (pp.pointerId !== gp.id || Math.abs(pp.clientX - gp.x) > 5 || Math.abs(pp.clientY - gp.y) > 5 ? this._clearPointer() : "pointerup" === pp.type && (gp.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(pp) {
          var op;
          const gp = this._pointerDown;
          this._clearPointer();
          const Zp = PD(pp);
          if ((null == gp ? void 0 : gp.released) && gp.target.isConnected && gp.distinctId === (null === (op = this._client) || void 0 === op ? void 0 : op.distinctId) && pp.pointerId === gp.id && (pp.detail > 0 || "touch" === pp.pointerType || "pen" === pp.pointerType) && 0 === pp.button && 5 >= Math.abs(pp.clientX - gp.x) && 5 >= Math.abs(pp.clientY - gp.y) && Zp && (MD(Zp, "html") || MD(Zp, "body"))) {
            var Tp;
            if (gp.excluded) return null;
            const pp = null !== (Tp = this._refreshConfig().css_selector_ignorelist) && void 0 !== Tp ? Tp : QD;
            return [Zp, null == gg ? void 0 : gg.documentElement, null == gg ? void 0 : gg.body].some((op => {
              if (!op) return !1;
              const gp = cD(op);
              return Cg(gp, "ph-no-capture") || Cg(gp, "ph-sensitive") || !Oa(op) || Da(op) || pp.some((pp => uD(op, pp)))
            })) ? null : gp.target
          }
        }
        constructor(pp) {
          this._configSource = pp, this.name = dl, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new hl(this._config.rageclick), this._elementSelectors = null
        }
        setup(pp) {
          this._compileUrlPatterns(), this._client = pp;
          const op = pp.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? op.dispose() : (this._remoteConfigSubscription = op, this.startIfEnabled())
        }
        dispose() {
          var pp;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (pp = this._remoteConfigSubscription) || void 0 === pp || pp.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var pp, op;
          return this._refreshConfig(), this._config.url_allowlist = null === (pp = this._config.url_allowlist) || void 0 === pp ? void 0 : pp.map((pp => new RegExp(pp))), this._config.url_ignorelist = null === (op = this._config.url_ignorelist) || void 0 === op ? void 0 : op.map((pp => new RegExp(pp))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void el.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!No || !gg) return;
          const pp = this._domEventHandler = pp => {
            pp = pp || (null == No ? void 0 : No.event);
            try {
              if ("blur" === pp.type) return void this._clearPointer();
              if (0 === pp.type.indexOf("pointer")) return void this._trackPointer(pp);
              const op = "click" === pp.type ? this._recoverClickTarget(pp) : void 0;
              if (Lg(op)) return;
              this._captureEvent(pp, "$autocapture", op)
            } catch (pp) {
              el.error("Failed to capture event", pp)
            }
          };
          if (fO(No, "blur", pp), fO(gg, "submit", pp, {
              capture: !0
            }), fO(gg, "change", pp, {
              capture: !0
            }), fO(gg, "click", pp, {
              capture: !0
            }), uO(["pointerdown", "pointermove", "pointerup", "pointercancel"], (op => {
              fO(gg, op, pp, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const pp = this._copiedTextHandler = pp => {
              pp = pp || (null == No ? void 0 : No.event);
              try {
                this._captureEvent(pp, tl)
              } catch (pp) {
                el.error("Failed to capture clipboard event", pp)
              }
            };
            fO(gg, "copy", pp, {
              capture: !0
            }), fO(gg, "cut", pp, {
              capture: !0
            }), fO(gg, "paste", pp, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == No || No.removeEventListener("blur", this._domEventHandler), uO(["pointerdown", "pointermove", "pointerup", "pointercancel"], (pp => {
            null == gg || gg.removeEventListener(pp, this._domEventHandler, !0)
          })), null == gg || gg.removeEventListener("submit", this._domEventHandler, !0), null == gg || gg.removeEventListener("change", this._domEventHandler, !0), null == gg || gg.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == gg || gg.removeEventListener("copy", this._copiedTextHandler, !0), null == gg || gg.removeEventListener("cut", this._copiedTextHandler, !0), null == gg || gg.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(pp) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !pp.ok) return void this.startIfEnabled();
          const op = pp.config;
          op.elementsChainAsString && (this._elementsChainAsString = op.elementsChainAsString);
          const gp = op.autocapture_opt_out;
          var Zp;
          Xg(gp) && (null === (Zp = this._client) || void 0 === Zp || Zp.kv.set("$autocapture_disabled_server_side", gp), this._isDisabledServerSide = gp), this.startIfEnabled()
        }
        setElementSelectors(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          pp.size ? this._elementSelectorsByOwner.set(op, new Set(pp)) : this._elementSelectorsByOwner.delete(op);
          const gp = new Set;
          this._elementSelectorsByOwner.forEach((pp => {
            pp.forEach((pp => gp.add(pp)))
          })), this._elementSelectors = gp
        }
        getElementSelectors(pp, op) {
          var gp;
          const Zp = [];
          return null === (gp = this._elementSelectors) || void 0 === gp || gp.forEach((gp => {
            const Tp = null == gg ? void 0 : gg.querySelectorAll(gp);
            null == Tp || Tp.forEach((Tp => {
              pp !== Tp && op !== Tp || Cg(Zp, gp) || Zp.push(gp)
            }))
          })), Zp
        }
        get isEnabled() {
          var pp, op;
          if (this._disposed) return !1;
          const gp = null === (pp = this._client) || void 0 === pp ? void 0 : pp.kv.get(Xp),
            Zp = this._isDisabledServerSide,
            Tp = this._refreshConfig();
          if (!Tp.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const zp = Tp.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Lg(Zp) && !Xg(gp) && !zp) return !1;
          const Op = null !== (op = this._isDisabledServerSide) && void 0 !== op ? op : !!gp;
          return !!Tp.enabled && !Op
        }
        _captureEvent(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            gp = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Zp = gp || PD(pp);
          nD(Zp) && (Zp = Zp.parentNode || null);
          const Tp = this._compileUrlPatterns();
          var zp;
          "$autocapture" === op && "click" === pp.type && pp instanceof MouseEvent && Tp.rageclick && (null === (zp = this.rageclicks) || void 0 === zp ? void 0 : zp.isRageClick(pp.clientX, pp.clientY, pp.timeStamp || (new Date).getTime())) && Za(Zp, Tp.rageclick) && this._captureEvent(pp, "$rageclick", gp);
          const Op = op === tl,
            Dp = Op ? vT(vT({}, Tp), {}, {
              dom_event_allowlist: void 0
            }) : Tp;
          if (Zp && function(pp, op, gp, Zp, Tp, zp) {
              var Op;
              if (!No || Ta(pp)) return !1;
              if ((null == gp ? void 0 : gp.url_allowlist) && !WD(gp.url_allowlist, zp)) return !1;
              if ((null == gp ? void 0 : gp.url_ignorelist) && WD(gp.url_ignorelist, zp)) return !1;
              if (null == gp ? void 0 : gp.dom_event_allowlist) {
                const pp = gp.dom_event_allowlist;
                if (pp && !pp.some((pp => op.type === pp))) return !1
              }
              const {
                parentIsUsefulElement: Dp,
                targetElementList: ap
              } = za(pp, Zp);
              if (! function(pp, op) {
                  const gp = null == op ? void 0 : op.element_allowlist;
                  if (yg(gp)) return !0;
                  for (const Zp of pp)
                    if (gp.some((pp => Zp.tagName.toLowerCase() === pp))) return !0;
                  return !1
                }(ap, gp)) return !1;
              if (!YD(ap, null == gp ? void 0 : gp.css_selector_allowlist)) return !1;
              if (YD(ap, null !== (Op = null == gp ? void 0 : gp.css_selector_ignorelist) && void 0 !== Op ? Op : QD)) return !1;
              try {
                const gp = No.getComputedStyle(pp);
                if (gp && "pointer" === gp.getPropertyValue("cursor") && "click" === op.type) return !0
              } catch (pp) {}
              const Bp = pp.tagName.toLowerCase();
              switch (Bp) {
                case "html":
                  return !1;
                case "form":
                  return (Tp || ["submit"]).indexOf(op.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Tp || ["change", "click"]).indexOf(op.type) >= 0;
                default:
                  return Dp ? (Tp || ["click"]).indexOf(op.type) >= 0 : (Tp || ["click"]).indexOf(op.type) >= 0 && (HD.indexOf(Bp) > -1 || "true" === pp.getAttribute("contenteditable"))
              }
            }(Zp, pp, Dp, Op, Op ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Tp.getCurrentUrl
              }
            })) {
            var ap;
            const {
              props: gp,
              explicitNoCapture: zp,
              target: Op
            } = function(pp, op) {
              let {
                e: gp,
                maskAllElementAttributes: Zp,
                maskAllText: Tp,
                elementAttributeIgnoreList: zp,
                elementsChainAsString: Op,
                disableCaptureUrlHashes: Dp
              } = op;
              var ap, Bp;
              if (!kD(pp)) return {
                props: {}
              };
              const Ip = [pp],
                lp = new Set([pp]);
              let bp = pp;
              for (; bp.parentNode && !MD(bp, "body") && 1e3 > Ip.length;)
                if (XD(bp.parentNode)) {
                  const pp = bp.parentNode.host;
                  if (lp.has(pp)) break;
                  lp.add(pp), Ip.push(pp), bp = pp
                } else {
                  if (!kD(bp.parentNode)) break;
                  if (lp.has(bp.parentNode)) break;
                  lp.add(bp.parentNode), Ip.push(bp.parentNode), bp = bp.parentNode
                } const jp = "click" === gp.type && "http://www.w3.org/2000/svg" === pp.namespaceURI ? Ip.findIndex((pp => MD(pp, "button") || MD(pp, "a"))) : -1;
              jp > 0 && (Tp = Tp || Ip.slice(0, jp + 1).some((pp => !Oa(pp) || Da(pp))));
              const qp = [],
                Cp = {};
              let ip, Up = !1,
                rp = !1;
              if (uO(Ip, (pp => {
                  const op = Oa(pp);
                  if (MD(pp, "a") && !Zp && !(null == zp ? void 0 : zp.includes("href"))) {
                    const gp = pp.getAttribute("href");
                    Up = !!(op && gp && Ca(gp)) && (Dp ? jT(gp) : gp)
                  }
                  Cg(cD(pp), "ph-no-capture") && (rp = !0), qp.push(function(pp, op, gp, Zp) {
                    let Tp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const zp = pp.tagName.toLowerCase(),
                      Op = {
                        tag_name: zp
                      };
                    HD.indexOf(zp) > -1 && !gp && (Op.$el_text = "a" === zp.toLowerCase() || "button" === zp.toLowerCase() ? fl(1024, ia(pp)) : fl(1024, wD(pp)));
                    const Dp = cD(pp);
                    op || (null == Zp ? void 0 : Zp.includes("class")) || 0 >= Dp.length || (Op.classes = Dp.filter((function(pp) {
                      return "" !== pp
                    }))), uO(pp.attributes, (function(gp) {
                      var zp;
                      if ((!Da(pp) || -1 !== ["name", "id", "class", "aria-label"].indexOf(gp.name)) && !(null == Zp ? void 0 : Zp.includes(gp.name)) && !op && Ca(gp.value) && (!sg(zp = gp.name) || "_ngcontent" !== zp.substring(0, 10) && "_nghost" !== zp.substring(0, 7))) {
                        let pp = gp.value;
                        "class" === gp.name && (pp = mD(pp).join(" ")), Op["attr__" + gp.name] = fl(1024, "href" === gp.name && Tp ? jT(pp) : pp)
                      }
                    }));
                    let ap = 1,
                      Bp = 1,
                      Ip = pp;
                    for (; Ip = Kl(Ip);) ap++, Ip.tagName === pp.tagName && Bp++;
                    return Op.nth_child = ap, Op.nth_of_type = Bp, Op
                  }(pp, Zp, Tp, zp, Dp)), uO(function(pp) {
                    if (!Oa(pp)) return {};
                    const op = {};
                    return uO(pp.attributes, (function(pp) {
                      if (pp.name && 0 === pp.name.indexOf("data-ph-capture-attribute")) {
                        const gp = pp.name.replace("data-ph-capture-attribute-", ""),
                          Zp = pp.value;
                        gp && Zp && Ca(Zp) && (op[gp] = Zp)
                      }
                    })), op
                  }(pp), ((pp, op) => {
                    ({}).hasOwnProperty.call(Cp, op) || (Cp[op] = pp)
                  }))
                })), rp) return {
                props: {},
                explicitNoCapture: rp
              };
              if (jp > 0 && (pp = Ip[jp], qp.splice(0, jp)), Tp || (qp[0].$el_text = MD(pp, "a") || MD(pp, "button") ? ia(pp) : wD(pp)), Up) {
                var dp, Vp;
                qp[0].attr__href = Up;
                const pp = null === (dp = Pa(Up)) || void 0 === dp ? void 0 : dp.host,
                  op = null == No || null === (Vp = No.location) || void 0 === Vp ? void 0 : Vp.host;
                pp && op && pp !== op && (ip = Up)
              }
              return {
                props: YO((Sp = gp.type, {
                  $event_type: Sp,
                  $ce_version: 1
                }), Op ? {} : {
                  $elements: qp
                }, {
                  $elements_chain: (vp = qp, Sg(vp) ? function(pp) {
                    return pp.map((pp => {
                      var op, gp;
                      let Zp = "";
                      if (pp.tag_name && (Zp += pp.tag_name), pp.attr_class) {
                        pp.attr_class.sort();
                        for (const op of pp.attr_class) Zp += `.${op.replace(/"/g,"")}`
                      }
                      const Tp = vT(vT(vT(vT({}, pp.text ? {
                          text: pp.text
                        } : {}), {}, {
                          "nth-child": null !== (op = pp.nth_child) && void 0 !== op ? op : 0,
                          "nth-of-type": null !== (gp = pp.nth_of_type) && void 0 !== gp ? gp : 0
                        }, pp.href ? {
                          href: pp.href
                        } : {}), pp.attr_id ? {
                          attr_id: pp.attr_id
                        } : {}), pp.attributes),
                        zp = {};
                      return xO(Tp).sort(((pp, op) => {
                        let [gp] = pp, [Zp] = op;
                        return function(pp, op) {
                          return op > pp ? -1 : pp > op ? 1 : 0
                        }(gp, Zp)
                      })).forEach((pp => {
                        let [op, gp] = pp;
                        return zp[ra(op.toString())] = ra(gp.toString())
                      })), Zp += ":", Zp += xO(zp).map((pp => {
                        let [op, gp] = pp;
                        return `${op}="${gp}"`
                      })).join(""), Zp
                    })).join(";")
                  }(function(pp) {
                    return pp.map((pp => {
                      var op, gp;
                      const Zp = {
                        text: null === (op = pp.$el_text) || void 0 === op ? void 0 : op.slice(0, 400),
                        tag_name: pp.tag_name,
                        href: null === (gp = pp.attr__href) || void 0 === gp ? void 0 : gp.slice(0, 2048),
                        attr_class: da(pp),
                        attr_id: pp.attr__id,
                        nth_child: pp.nth_child,
                        nth_of_type: pp.nth_of_type,
                        attributes: {}
                      };
                      return xO(pp).filter((pp => {
                        let [op] = pp;
                        return 0 === op.indexOf("attr__")
                      })).forEach((pp => {
                        let [op, gp] = pp;
                        return Zp.attributes[op] = gp
                      })), Zp
                    }))
                  }(vp)) : "")
                }, (null === (ap = qp[0]) || void 0 === ap ? void 0 : ap.$el_text) ? {
                  $el_text: null === (Bp = qp[0]) || void 0 === Bp ? void 0 : Bp.$el_text
                } : {}, ip && "click" === gp.type ? {
                  $external_click_url: ip
                } : {}, Cp),
                target: pp
              };
              var vp, Sp
            }(Zp, {
              e: pp,
              maskAllElementAttributes: Tp.maskAllElementAttributes,
              maskAllText: Tp.maskAllText,
              elementAttributeIgnoreList: Tp.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Tp.disableCaptureUrlHashes
            });
            if (zp) return !1;
            const Dp = this.getElementSelectors(Zp, Op);
            if (Dp && Dp.length > 0 && (gp.$element_selectors = Dp), op === tl) {
              const op = pp.type || "clipboard";
              if ("paste" !== op) {
                var Bp, Ip;
                const pp = null == No || null === (Bp = No.getSelection()) || void 0 === Bp ? void 0 : Bp.toString(),
                  op = GD(pp);
                if (!op) return !1;
                gp.$selected_content = op, gp.$clipboard_text_length = null !== (Ip = null == pp ? void 0 : pp.length) && void 0 !== Ip ? Ip : 0
              }
              gp.$copy_type = op
            }
            return null === (ap = this._client) || void 0 === ap || ap.capture(op, gp), !0
          }
        }
        isBrowserSupported() {
          return Rg(null == gg ? void 0 : gg.querySelectorAll)
        }
      },
      pb = class {
        constructor(pp) {
          this._instance = pp
        }
        refresh(pp) {
          const op = this._instance.config,
            gp = Fg(op.autocapture) ? op.autocapture : void 0;
          pp.enabled = !!op.autocapture, pp.rageclick = op.rageclick, pp.maskAllElementAttributes = op.mask_all_element_attributes, pp.maskAllText = op.mask_all_text, pp.disableCaptureUrlHashes = op.disable_capture_url_hashes, pp.getCurrentUrl = op.get_current_url, pp.remoteRequestsDisabled = this._instance._shouldDisableFlags(), pp.url_allowlist = null == gp ? void 0 : gp.url_allowlist, pp.url_ignorelist = null == gp ? void 0 : gp.url_ignorelist, pp.dom_event_allowlist = null == gp ? void 0 : gp.dom_event_allowlist, pp.element_allowlist = null == gp ? void 0 : gp.element_allowlist, pp.css_selector_allowlist = null == gp ? void 0 : gp.css_selector_allowlist, pp.css_selector_ignorelist = null == gp ? void 0 : gp.css_selector_ignorelist, pp.element_attribute_ignorelist = null == gp ? void 0 : gp.element_attribute_ignorelist, pp.capture_copied_text = null == gp ? void 0 : gp.capture_copied_text
        }
      };
    const ob = PO("[ExceptionAutocapture]"),
      gb = () => {},
      Zb = pp => {
        var op;
        if (Rg(pp)) return null !== (op = pp.__posthog_layer__) && void 0 !== op ? op : pp.__rrweb_layer__
      };

    function Tb(pp, op, gp) {
      try {
        if (!(op in pp)) return gb;
        const Zp = {
            next: pp[op]
          },
          Tp = gp((function() {
            for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
            return Zp.next.apply(this, op)
          }));
        return Rg(Tp) && (Tp.prototype = Tp.prototype || {}, Object.defineProperties(Tp, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Zp
          }
        })), pp[op] = Tp, () => {
          if (pp[op] === Tp) return void(pp[op] = Zp.next);
          let gp = pp[op],
            zp = Zb(gp);
          for (; zp;) {
            if (zp.next === Tp) return void(zp.next = Zp.next);
            gp = zp.next, zp = Zb(gp)
          }
        }
      } catch (pp) {
        return gb
      }
    }
    const zb = PO("[TracingHeaders]"),
      Ob = PO("[Web Vitals]"),
      Db = 9e5,
      ab = ["CLS", "FCP", "INP", "LCP"],
      Bb = ["INP", "LCP"],
      Ib = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      lb = "disabled",
      bb = "lazy_loading",
      jb = PO("[SessionRecording]"),
      qb = [no, Xo, mo, Wo, co, Go, wo, Po, Ho],
      Cb = PO("[Heatmaps]");

    function ib(pp) {
      return Fg(pp) && "clientX" in pp && "clientY" in pp && Mg(pp.clientX) && Mg(pp.clientY)
    }
    const Ub = PO("[Product Tours]"),
      rb = pp => {
        var op;
        return !pp.config.disable_product_tours && !!(null === (op = pp.persistence) || void 0 === op ? void 0 : op.get_property(Hp))
      },
      db = ["$set_once", "$set"],
      Vb = PO("[SiteApps]"),
      vb = "Error while initializing PostHog app with config id ",
      Sb = (pp, op) => (null == pp ? void 0 : pp.then) ? pp.then(op) : op(pp),
      Rb = "SDK is not enabled or survey functionality is not yet loaded",
      Fb = "Disabled. Not loading surveys.";
    var Ab = class {
      constructor(pp, op) {
        this._configSource = pp, this._initialClientState = op, this.name = Sl, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = pp => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!pp.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), bl.warn("Remote config unavailable. Not loading surveys.");
          const op = pp.config.surveys;
          if (kg(op)) return bl.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Xg(op) ? op : op.length > 0, bl.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = pp => {
          this._activeMatchingSurveyCallbacks.slice().forEach((op => this._notifyActiveMatchingSurveyCallback(op, pp)))
        }
      }
      setup(pp) {
        if (!this._disposed) return this._initializingClient = pp, Sb(pp.kv.initialize(), (() => {
          if (this._initializingClient !== pp || this._disposed) return;
          this._initializingClient = void 0, this._client = pp;
          const op = pp.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? op.dispose() : (this._remoteConfigSubscription = op, this.loadIfEnabled())
        }))
      }
      dispose() {
        var pp, op, gp, Zp, Tp;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (pp = this._remoteConfigSubscription) || void 0 === pp || pp.dispose(), this._remoteConfigSubscription = void 0, null === (op = this._surveyEventReceiver) || void 0 === op || op.dispose(), this._surveyEventReceiver = null, null === (gp = this._surveyManager) || void 0 === gp || null === (Zp = gp.dispose) || void 0 === Zp || Zp.call(gp), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((pp => {
          pp.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Tp = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Tp || Tp.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((pp => clearTimeout(pp))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var pp, op;
        null === (pp = this._surveyManager) || void 0 === pp || null === (op = pp.clearInMemoryInProgressSurveyState) || void 0 === op || op.call(pp);
        try {
          var gp;
          null === (gp = this._surveyEventReceiver) || void 0 === gp || gp.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const pp = [];
          for (let op = 0; op < localStorage.length; op++) {
            const gp = localStorage.key(op);
            ((null == gp ? void 0 : gp.startsWith("seenSurvey_")) || (null == gp ? void 0 : gp.startsWith("inProgressSurvey_"))) && pp.push(gp)
          }
          pp.forEach((pp => localStorage.removeItem(pp)))
        } catch (pp) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const pp = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void bl.info("Already initializing surveys, skipping...");
        if (pp.disableSurveys) return void bl.info(Fb);
        if (pp.cookielessMode && this._configSource.isOptedOut()) return void bl.info("Not loading surveys in cookieless mode without consent.");
        const op = this._configSource.getExtensions();
        if (!op) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (yg(this._isSurveysEnabled) && !pp.advancedEnableSurveys) return;
        const gp = this._isSurveysEnabled || pp.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const pp = op.generateSurveys;
          if (pp) return this._completeSurveyInitialization(pp, gp), void(this._isInitializingSurveys = !1);
          const Zp = op.loadExternalDependency;
          if (!Zp) return this._handleSurveyLoadError(Yo), void(this._isInitializingSurveys = !1);
          Zp((pp => {
            try {
              if (this._disposed) return;
              const op = this._configSource.getExtensions();
              pp || !(null == op ? void 0 : op.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", pp) : this._completeSurveyInitialization(op.generateSurveys, gp)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (pp) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", pp), pp
        }
      }
      _completeSurveyInitialization(pp, op) {
        var gp, Zp;
        if (this._disposed) return;
        this._surveyManager = pp(op), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Tp = null === (gp = null !== (Zp = this._client) && void 0 !== Zp ? Zp : this._initialClientState) || void 0 === gp ? void 0 : gp.kv.get(Do);
        Tp && this._registerEventOrActionBasedSurveys(Tp), bl.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(pp, op) {
        this._surveyInitializationFailed = !0, bl.error(pp, op), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: pp
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: pp
        })
      }
      onSurveysLoaded(pp) {
        return this._surveyCallbacks.push(pp), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((op => op !== pp))
        }
      }
      getSurveys(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var gp;
        const Zp = null !== (gp = this._client) && void 0 !== gp ? gp : this._initialClientState;
        if (!Zp || this._disposed) return;
        if (this._config.disableSurveys) return bl.info(Fb), pp([]);
        const Tp = Zp.kv.get(Do);
        if (Tp && !op) return pp(Tp, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((op => {
          let {
            surveys: gp,
            context: Zp
          } = op;
          this._disposed || pp(gp, Zp)
        })).catch((pp => bl.error("Error in survey callback", pp)));
        const zp = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Zp.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((pp => {
          try {
            return this._handleSurveyResponse(Zp, pp)
          } catch (pp) {
            return bl.error("Error processing surveys response", pp), this._handleSurveyResponse(Zp, {
              statusCode: 0,
              error: pp
            })
          }
        }), (pp => this._handleSurveyResponse(Zp, {
          statusCode: 0,
          error: pp
        })));
        this._getSurveysInFlightPromise = zp;
        const Op = () => {
          this._getSurveysInFlightPromise === zp && (this._getSurveysInFlightPromise = null)
        };
        zp.then((op => {
          Op(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(op.context), pp(op.surveys, op.context))
        }), Op).catch((pp => bl.error("Error in survey callback", pp)))
      }
      _sendSurveysRequest(pp, op) {
        const gp = this._client;
        return gp ? gp.sendRequest(pp, op) : new Promise((pp => pp({
          statusCode: 0,
          error: new Error(Rb)
        })))
      }
      _handleSurveyResponse(pp, op) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Rb
          }
        };
        const gp = op.statusCode;
        if (200 !== gp || !op.json) {
          const pp = `Surveys API could not be loaded, status: ${gp}`;
          return 0 !== gp ? bl.error(pp) : op.error || bl.warn(pp), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: pp
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Zp = op.json.surveys || [];
        return pp.kv.set({
          [Do]: Zp,
          [ao]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Zp), {
          surveys: Zp,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(pp) {
        var op;
        const gp = pp.filter((pp => function(pp) {
          return !(!pp.start_date || pp.end_date)
        }(pp) && (ol(pp) || function(pp) {
          var op;
          return !!(null === (op = pp.conditions) || void 0 === op || null === (op = op.actions) || void 0 === op || null === (op = op.values) || void 0 === op ? void 0 : op.length)
        }(pp))));
        null === (op = this._surveyEventReceiver) || void 0 === op || op.replace(gp)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var pp, op;
        const gp = null === (pp = null !== (op = this._client) && void 0 !== op ? op : this._initialClientState) || void 0 === pp ? void 0 : pp.kv.get(ao);
        return Mg(gp) && Date.now() - gp > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Mg(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(pp, op) {
        var gp;
        const Zp = {
          id: pp,
          current_iteration: null !== (gp = null == op ? void 0 : op.iteration) && void 0 !== gp ? gp : null
        };
        jl(Zp);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (pp) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(pp) {
        for (const op of this._surveyCallbacks) try {
          if (!pp.isLoaded) return op([], pp);
          this.getSurveys(op)
        } catch (pp) {
          bl.error("Error in survey callback", pp)
        }
      }
      getActiveMatchingSurveys(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!kg(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(pp, op);
        bl.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(pp) {
        var op, gp;
        if (this._disposed) return () => {};
        const Zp = {
          callback: pp,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Zp), this._startActiveMatchingSurveyConditions();
        const Tp = null === (op = null !== (gp = this._client) && void 0 !== gp ? gp : this._initialClientState) || void 0 === op ? void 0 : op.kv.get(Do);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Tp && !kg(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Zp, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Zp), () => {
          var pp;
          Zp.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((pp => pp !== Zp)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (pp = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === pp || pp.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var pp, op, gp;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (pp = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== pp || (this._activeMatchingSurveyConditionsUnsubscribe = null === (op = (gp = this._configSource).onMatchingConditionsChanged) || void 0 === op ? void 0 : op.call(gp, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(pp, op) {
        if (this._disposed || !pp.active) return;
        const gp = ++pp.revision,
          Zp = Zp => {
            if (!this._disposed && pp.active && gp === pp.revision) try {
              const gp = null != op ? op : {
                  isLoaded: !0
                },
                Tp = JSON.stringify([Zp, gp]);
              if (Tp === pp.lastResult) return;
              pp.lastResult = Tp, pp.callback(Zp, gp)
            } catch (pp) {
              bl.error("Error in active matching surveys callback", pp)
            }
          };
        try {
          op && !op.isLoaded ? Zp([]) : this.getActiveMatchingSurveys(Zp)
        } catch (pp) {
          bl.error("Error in active matching surveys callback", pp)
        }
      }
      _getSurveyById(pp) {
        let op = null;
        return this.getSurveys((gp => {
          var Zp;
          op = null !== (Zp = gp.find((op => op.id === pp))) && void 0 !== Zp ? Zp : null
        })), op
      }
      _checkSurveyEligibility(pp) {
        if (kg(this._surveyManager)) return {
          eligible: !1,
          reason: Rb
        };
        const op = "string" == typeof pp ? this._getSurveyById(pp) : pp;
        return op ? this._surveyManager.checkSurveyEligibility(op) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(pp) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (kg(this._surveyManager)) return {
          eligible: !1,
          reason: Rb
        };
        const op = "string" == typeof pp ? this._getSurveyById(pp) : pp;
        return op ? this._surveyManager.checkSurveyRenderability(op) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(pp) {
        if (kg(this._surveyManager)) return bl.warn("init was not called"), {
          visible: !1,
          disabledReason: Rb
        };
        const op = this._checkSurveyRenderability(pp);
        return {
          visible: op.eligible,
          disabledReason: op.reason
        }
      }
      canRenderSurveyAsync(pp, op) {
        return kg(this._surveyManager) ? (bl.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Rb
        })) : new Promise((gp => {
          this.getSurveys((op => {
            var Zp;
            const Tp = null !== (Zp = op.find((op => op.id === pp))) && void 0 !== Zp ? Zp : null;
            if (Tp) {
              const pp = this._checkSurveyRenderability(Tp);
              gp({
                visible: pp.eligible,
                disabledReason: pp.reason
              })
            } else gp({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), op)
        }))
      }
      renderSurvey(pp, op, gp) {
        var Zp;
        if (!this._configSource.isCapturing()) return;
        if (kg(this._surveyManager)) return void bl.warn("init was not called");
        const Tp = "string" == typeof pp ? this._getSurveyById(pp) : pp;
        if (!(null == Tp ? void 0 : Tp.id)) return void bl.warn("Survey not found");
        if (!ql.includes(Tp.type)) return void bl.warn(`Surveys of type ${Tp.type} cannot be rendered in the app`);
        const zp = null == gg ? void 0 : gg.querySelector(op);
        if (zp) {
          if (null === (Zp = Tp.appearance) || void 0 === Zp ? void 0 : Zp.surveyPopupDelaySeconds) {
            bl.info(`Rendering survey ${Tp.id} with delay of ${Tp.appearance.surveyPopupDelaySeconds} seconds`);
            const pp = setTimeout((() => {
              var op, Zp;
              this._renderTimeouts.delete(pp), !this._disposed && this._configSource.isCapturing() && (bl.info(`Rendering survey ${Tp.id} with delay of ${null===(op=Tp.appearance)||void 0===op?void 0:op.surveyPopupDelaySeconds} seconds`), null === (Zp = this._surveyManager) || void 0 === Zp || Zp.renderSurvey(Tp, zp, gp), bl.info(`Survey ${Tp.id} rendered`))
            }), 1e3 * Tp.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(pp)
          }
          this._surveyManager.renderSurvey(Tp, zp, gp)
        } else bl.warn("Survey element not found")
      }
      displaySurvey(pp, op) {
        var gp;
        if (!this._configSource.isCapturing()) return;
        if (kg(this._surveyManager)) return void bl.warn("init was not called");
        const Zp = this._getSurveyById(pp);
        if (!Zp) return void bl.warn("Survey not found");
        let Tp = Zp;
        if ((null === (gp = Zp.appearance) || void 0 === gp ? void 0 : gp.surveyPopupDelaySeconds) && op.ignoreDelay && (Tp = vT(vT({}, Zp), {}, {
            appearance: vT(vT({}, Zp.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), op.displayType !== kB && op.initialResponses && bl.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === op.ignoreConditions) {
          const pp = this._checkSurveyEligibility(Zp);
          if (!pp.eligible) return void bl.warn("Survey is not eligible to be displayed: ", pp.reason)
        }
        op.displayType !== MB ? this._surveyManager.handlePopoverSurvey(Tp, op) : this.renderSurvey(Tp, op.selector, op.properties)
      }
      cancelPendingSurvey(pp) {
        kg(this._surveyManager) ? bl.warn("init was not called") : this._surveyManager.cancelSurvey(pp)
      }
      handlePageUnload() {
        var pp, op;
        null === (pp = this._surveyManager) || void 0 === pp || null === (op = pp.handlePageUnload) || void 0 === op || op.call(pp)
      }
    };

    function yb(pp, op, gp) {
      if (kg(pp)) return !1;
      switch (gp) {
        case "exact":
          return pp === op;
        case "contains": {
          const gp = op.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(gp, "i").test(pp)
        }
        case "regex":
          try {
            return new RegExp(op).test(pp)
          } catch (pp) {
            return !1
          }
        default:
          return !1
      }
    }
    var sb = class {
        constructor(pp) {
          this._instance = pp, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new hI, this._checkStep = (pp, op) => this._checkStepEvent(pp, op) && this._checkStepUrl(pp, op) && this._checkStepElement(pp, op) && this._checkStepProperties(pp, op), this._checkStepEvent = (pp, op) => !(null == op ? void 0 : op.event) || (null == pp ? void 0 : pp.event) === (null == op ? void 0 : op.event)
        }
        init() {
          var pp, op;
          yg(null === (pp = this._instance) || void 0 === pp ? void 0 : pp._addCaptureHook) || (this._captureHookUnsubscribe = null === (op = this._instance) || void 0 === op ? void 0 : op._addCaptureHook(((pp, op) => {
            this.on(pp, op)
          })))
        }
        dispose() {
          var pp, op;
          null === (pp = this._captureHookUnsubscribe) || void 0 === pp || pp.call(this), this._captureHookUnsubscribe = void 0, null === (op = this._instance) || void 0 === op || null === (op = op.autocapture) || void 0 === op || op.setElementSelectors(new Set, this), this._debugEventEmitter = new hI
        }
        register(pp) {
          var op, gp;
          if (!yg(null === (op = this._instance) || void 0 === op ? void 0 : op._addCaptureHook) && (pp.forEach((pp => {
              var op;
              this._actionRegistry.add(pp), null === (op = pp.steps) || void 0 === op || op.forEach((pp => {
                this._actionEvents.add((null == pp ? void 0 : pp.event) || "")
              }))
            })), null === (gp = this._instance) || void 0 === gp ? void 0 : gp.autocapture)) {
            const pp = new Set;
            this._actionRegistry.forEach((op => {
              var gp;
              null === (gp = op.steps) || void 0 === gp || gp.forEach((op => {
                (null == op ? void 0 : op.selector) && pp.add(op.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(pp, this)
          }
        }
        replace(pp) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(pp)
        }
        on(pp, op) {
          null != op && 0 != pp.length && (this._actionEvents.has(pp) || this._actionEvents.has(op.event)) && this._actionRegistry.forEach((pp => {
            this._checkAction(op, pp) && this._debugEventEmitter.emit("actionCaptured", pp.name)
          }))
        }
        _addActionHook(pp) {
          this.onAction("actionCaptured", (op => pp(op)))
        }
        _checkAction(pp, op) {
          if (null == (null == op ? void 0 : op.steps)) return !1;
          for (const gp of op.steps)
            if (this._checkStep(pp, gp)) return !0;
          return !1
        }
        onAction(pp, op) {
          return this._debugEventEmitter.on(pp, op)
        }
        _checkStepUrl(pp, op) {
          if (null == op ? void 0 : op.url) {
            var gp;
            const Zp = null == pp || null === (gp = pp.properties) || void 0 === gp ? void 0 : gp.$current_url;
            if (!Zp || "string" != typeof Zp) return !1;
            if (!yb(Zp, op.url, op.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(pp, op) {
          return !!this._checkStepHref(pp, op) && !!this._checkStepText(pp, op) && !!this._checkStepSelector(pp, op)
        }
        _checkStepHref(pp, op) {
          var gp;
          if (!(null == op ? void 0 : op.href)) return !0;
          const Zp = this._getElementsList(pp);
          if (Zp.length > 0) return Zp.some((pp => yb(pp.href, op.href, op.href_matching || "exact")));
          const Tp = (null == pp || null === (gp = pp.properties) || void 0 === gp ? void 0 : gp.$elements_chain) || "";
          return !!Tp && yb(function(pp) {
            const op = pp.match(/(?::|")href="(.*?)"/);
            return op ? op[1] : ""
          }(Tp), op.href, op.href_matching || "exact")
        }
        _checkStepText(pp, op) {
          var gp;
          if (!(null == op ? void 0 : op.text)) return !0;
          const Zp = this._getElementsList(pp);
          if (Zp.length > 0) return Zp.some((pp => yb(pp.text, op.text, op.text_matching || "exact") || yb(pp.$el_text, op.text, op.text_matching || "exact")));
          const Tp = (null == pp || null === (gp = pp.properties) || void 0 === gp ? void 0 : gp.$elements_chain) || "";
          return !!Tp && (zp = function(pp) {
            const op = [],
              gp = /(?::|")text="(.*?)"/g;
            let Zp;
            for (; !kg(Zp = gp.exec(pp));) op.includes(Zp[1]) || op.push(Zp[1]);
            return op
          }(Tp), Op = op.text, Dp = op.text_matching || "exact", zp.some((pp => yb(pp, Op, Dp))));
          var zp, Op, Dp
        }
        _checkStepSelector(pp, op) {
          var gp, Zp;
          if (!(null == op ? void 0 : op.selector)) return !0;
          const Tp = null == pp || null === (gp = pp.properties) || void 0 === gp ? void 0 : gp.$element_selectors;
          if (null == Tp ? void 0 : Tp.includes(op.selector)) return !0;
          const zp = (null == pp || null === (Zp = pp.properties) || void 0 === Zp ? void 0 : Zp.$elements_chain) || "";
          if (op.selector_regex && zp) try {
            return new RegExp(op.selector_regex).test(zp)
          } catch (pp) {
            return !1
          }
          return !1
        }
        _getElementsList(pp) {
          var op;
          return null == (null == pp || null === (op = pp.properties) || void 0 === op ? void 0 : op.$elements) ? [] : null == pp ? void 0 : pp.properties.$elements
        }
        _checkStepProperties(pp, op) {
          return !(null == op ? void 0 : op.properties) || 0 === op.properties.length || zl(op.properties.reduce(((pp, op) => {
            const gp = Sg(op.value) ? op.value.map(String) : null != op.value ? [String(op.value)] : [];
            return pp[op.key] = {
              values: gp,
              operator: op.operator || "exact"
            }, pp
          }), {}), null == pp ? void 0 : pp.properties)
        }
      },
      Jb = class {
        constructor(pp, op) {
          var gp, Zp;
          this._pendingActivatedItems = [], this._instance = pp, this._onActivationChanged = op, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (gp = this._instance) || void 0 === gp || null === (Zp = gp.onSessionId) || void 0 === Zp ? void 0 : Zp.call(gp, (pp => this._onSessionIdChanged(pp)))
        }
        _shouldPersistArmedActivation(pp) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(pp) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(pp, op) {
          return !!pp && zl(pp.propertyFilters, null == op ? void 0 : op.properties)
        }
        _buildEventToItemMap(pp, op) {
          const gp = new Map;
          return pp.forEach((pp => {
            var Zp;
            null === (Zp = pp.conditions) || void 0 === Zp || null === (Zp = Zp[op]) || void 0 === Zp || null === (Zp = Zp.values) || void 0 === Zp || Zp.forEach((op => {
              if (null == op ? void 0 : op.name) {
                const Zp = gp.get(op.name) || [];
                Zp.push(pp.id), gp.set(op.name, Zp)
              }
            }))
          })), gp
        }
        _getMatchingItems(pp, op, gp) {
          const Zp = (gp === dB ? this._eventToItems : this._cancelEventToItems).get(pp);
          let Tp = [];
          return this._getItems((pp => {
            Tp = pp.filter((pp => null == Zp ? void 0 : Zp.includes(pp.id)))
          })), Tp.filter((Zp => {
            var Tp;
            const zp = null === (Tp = Zp.conditions) || void 0 === Tp || null === (Tp = Tp[gp]) || void 0 === Tp || null === (Tp = Tp.values) || void 0 === Tp ? void 0 : Tp.find((op => op.name === pp));
            return this._doesEventMatchFilter(zp, op)
          }))
        }
        register(pp) {
          this._register(pp, !1)
        }
        replace(pp) {
          this._register(pp, !0)
        }
        _register(pp, op) {
          var gp;
          yg(null === (gp = this._instance) || void 0 === gp ? void 0 : gp._addCaptureHook) || (this._setupEventBasedItems(pp, op), this._setupActionBasedItems(pp, op))
        }
        _setupActionBasedItems(pp, op) {
          const gp = pp.filter((pp => {
            var op;
            return null === (op = pp.conditions) || void 0 === op || null === (op = op.actions) || void 0 === op || null === (op = op.values) || void 0 === op ? void 0 : op.length
          }));
          var Zp;
          if (op && this._actionToItems.clear(), 0 === gp.length) return void(op && (null === (Zp = this._actionMatcher) || void 0 === Zp || Zp.replace([])));
          this._actionMatcher || (this._actionMatcher = new sb(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((pp => this.onAction(pp))));
          const Tp = [];
          gp.forEach((pp => {
            var op;
            null === (op = pp.conditions) || void 0 === op || null === (op = op.actions) || void 0 === op || op.values.forEach((op => {
              if (Tp.push(op), op.name) {
                var gp;
                const Zp = null !== (gp = this._actionToItems.get(op.name)) && void 0 !== gp ? gp : [];
                Zp.includes(pp.id) || Zp.push(pp.id), this._actionToItems.set(op.name, Zp)
              }
            }))
          })), op ? this._actionMatcher.replace(Tp) : this._actionMatcher.register(Tp)
        }
        _mergeItemMaps(pp, op) {
          op.forEach(((op, gp) => {
            var Zp;
            const Tp = null !== (Zp = pp.get(gp)) && void 0 !== Zp ? Zp : [];
            op.forEach((pp => {
              Tp.includes(pp) || Tp.push(pp)
            })), pp.set(gp, Tp)
          }))
        }
        _setupEventBasedItems(pp, op) {
          var gp, Zp;
          const Tp = pp.filter((pp => {
              var op, gp;
              return (null === (op = pp.conditions) || void 0 === op ? void 0 : op.events) && (null === (gp = pp.conditions) || void 0 === gp || null === (gp = gp.events) || void 0 === gp || null === (gp = gp.values) || void 0 === gp ? void 0 : gp.length) > 0
            })),
            zp = pp.filter((pp => {
              var op, gp;
              return (null === (op = pp.conditions) || void 0 === op ? void 0 : op.cancelEvents) && (null === (gp = pp.conditions) || void 0 === gp || null === (gp = gp.cancelEvents) || void 0 === gp || null === (gp = gp.values) || void 0 === gp ? void 0 : gp.length) > 0
            })),
            Op = this._buildEventToItemMap(pp, dB),
            Dp = this._buildEventToItemMap(pp, VB);
          op ? (this._eventToItems = Op, this._cancelEventToItems = Dp) : (this._mergeItemMaps(this._eventToItems, Op), this._mergeItemMaps(this._cancelEventToItems, Dp)), (0 !== Tp.length || 0 !== zp.length || pp.some((pp => {
            var op;
            return null === (op = pp.conditions) || void 0 === op || null === (op = op.actions) || void 0 === op || null === (op = op.values) || void 0 === op ? void 0 : op.length
          }))) && (null !== (gp = this._captureHookUnsubscribe) && void 0 !== gp || (this._captureHookUnsubscribe = null === (Zp = this._instance) || void 0 === Zp ? void 0 : Zp._addCaptureHook(((pp, op) => {
            this.onEvent(pp, op)
          }))))
        }
        onEvent(pp, op) {
          var gp, Zp;
          const Tp = this._getLogger(),
            zp = (null == op || null === (gp = op.properties) || void 0 === gp ? void 0 : gp.$survey_id) || (null == op || null === (Zp = op.properties) || void 0 === Zp ? void 0 : Zp.$product_tour_id);
          if (zp && this.getActivatedIds().includes(zp)) {
            const gp = this._activationOutcome(pp, zp, op);
            if ("consume" === gp) return Tp.info("event consumed activated item, removing it", {
              event: pp,
              itemId: zp
            }), void this._deactivateItems([zp]);
            if ("persist" === gp) return Tp.info("shown item promoted to persisted activation", {
              event: pp,
              itemId: zp
            }), this._persistActivation(zp), void this._clearActivationTimestamps([zp])
          }
          if (this._cancelEventToItems.has(pp)) {
            const gp = this._getMatchingItems(pp, op, VB);
            gp.length > 0 && (Tp.info("cancel event matched, cancelling items", {
              event: pp,
              itemsToCancel: gp.map((pp => pp.id))
            }), this._deactivateItems(gp.map((pp => pp.id))), gp.forEach((pp => this._cancelPendingItem(pp.id))))
          }
          if (!this._eventToItems.has(pp)) return;
          Tp.info("event name matched", {
            event: pp,
            eventPayload: op,
            items: this._eventToItems.get(pp)
          });
          const Op = this._getMatchingItems(pp, op, dB);
          this._activateItems(Op.map((pp => pp.id)))
        }
        onAction(pp) {
          this._actionToItems.has(pp) && this._activateItems(this._actionToItems.get(pp) || [])
        }
        _activateItems(pp) {
          var op, gp;
          if (0 === pp.length) return;
          const Zp = !!(null === (op = this._instance) || void 0 === op || null === (gp = op.get_session_id) || void 0 === gp ? void 0 : gp.call(op)),
            Tp = [];
          for (const zp of pp) Zp && this._shouldPersistArmedActivation(zp) ? this._persistActivation(zp) && this._recordActivationTimestamp(zp) : Tp.push(zp);
          Tp.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Tp])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(pp) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((op => op !== pp));
          const op = this._getPersistedActivatedIds();
          return !op.includes(pp) && (this._setActivatedItems([...op, pp]), this._stampActivationSession(), !0)
        }
        _deactivateItems(pp) {
          const op = new Set(pp);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((pp => !op.has(pp)));
          const gp = this._getRawPersistedActivatedIds(),
            Zp = gp.filter((pp => !op.has(pp)));
          Zp.length !== gp.length && (this._setActivatedItems(Zp), 0 === Zp.length && this._clearActivationSession()), this._clearActivationTimestamps(pp), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var pp;
            null === (pp = this._onActivationChanged) || void 0 === pp || pp.call(this)
          } catch (pp) {
            this._getLogger().error("Error while handling activated items change", pp)
          }
        }
        _getRawActivationTimestamps() {
          var pp;
          const op = this._getActivationTimestampsKey();
          if (!op) return {};
          const gp = null === (pp = this._instance) || void 0 === pp || null === (pp = pp.persistence) || void 0 === pp ? void 0 : pp.props[op];
          return gp && "object" == typeof gp ? gp : {}
        }
        _recordActivationTimestamp(pp) {
          if (!this._getActivationTimestampsKey()) return;
          const op = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(vT(vT({}, op), {}, {
            [pp]: Date.now()
          }))
        }
        _clearActivationTimestamps(pp) {
          if (!this._getActivationTimestampsKey()) return;
          const op = this._getRawActivationTimestamps(),
            gp = {};
          let Zp = !1;
          for (const [Tp, zp] of Object.entries(op)) pp.includes(Tp) ? Zp = !0 : gp[Tp] = zp;
          Zp && (Ag(gp) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(gp))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(pp) {
          if (!this._getPersistedActivatedIds().includes(pp)) return;
          const op = this._getRawActivationTimestamps()[pp];
          return Mg(op) ? op : void 0
        }
        _getRawPersistedActivatedIds() {
          var pp;
          const op = this._getActivatedKey();
          return (null === (pp = this._instance) || void 0 === pp || null === (pp = pp.persistence) || void 0 === pp ? void 0 : pp.props[op]) || []
        }
        _getPersistedActivatedIds() {
          var pp, op, gp;
          const Zp = this._getRawPersistedActivatedIds();
          if (0 === Zp.length) return [];
          const Tp = null === (pp = this._instance) || void 0 === pp || null === (pp = pp.persistence) || void 0 === pp ? void 0 : pp.props[this._getActivatedSessionKey()],
            zp = null === (op = this._instance) || void 0 === op || null === (gp = op.get_session_id) || void 0 === gp ? void 0 : gp.call(op);
          return zp && Tp === zp ? Zp : []
        }
        _stampActivationSession() {
          var pp, op;
          const gp = null === (pp = this._instance) || void 0 === pp || null === (op = pp.get_session_id) || void 0 === op ? void 0 : op.call(pp);
          gp && this._setActivatedSession(gp)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(pp) {
          var op;
          const gp = null === (op = this._instance) || void 0 === op || null === (op = op.persistence) || void 0 === op ? void 0 : op.props[this._getActivatedSessionKey()];
          if (gp && gp !== pp) {
            const pp = this._getRawPersistedActivatedIds(),
              op = this._getRawActivationTimestamps();
            pp.length > 0 && (this._setActivatedItems([]), pp.filter((pp => Mg(op[pp]))).forEach((pp => this._cancelPendingItem(pp)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), pp.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((pp => !this._isItemPermanentlyIneligible(pp)))
        }
        dispose() {
          var pp, op, gp;
          null === (pp = this._sessionIdUnsubscribe) || void 0 === pp || pp.call(this), this._sessionIdUnsubscribe = void 0, null === (op = this._captureHookUnsubscribe) || void 0 === op || op.call(this), this._captureHookUnsubscribe = void 0, null === (gp = this._actionMatcher) || void 0 === gp || gp.dispose(), this._actionMatcher = void 0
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
      Lb = class extends Jb {
        constructor(pp, op) {
          super(pp, op)
        }
        _getActivatedKey() {
          return Bo
        }
        _getActivatedSessionKey() {
          return Io
        }
        _getActivationTimestampsKey() {
          return bo
        }
        _writeActivationTimestamps(pp) {
          var op;
          null === (op = this._instance) || void 0 === op || null === (op = op.persistence) || void 0 === op || op.register({
            $surveys_activated_timestamps: pp
          })
        }
        _clearActivationTimestampsStore() {
          var pp;
          null === (pp = this._instance) || void 0 === pp || null === (pp = pp.persistence) || void 0 === pp || pp.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(pp) {
          var op;
          let gp;
          this._getItems((op => {
            gp = op.find((op => op.id === pp))
          }));
          const Zp = null == gp || null === (op = gp.appearance) || void 0 === op ? void 0 : op.surveyPopupDelaySeconds;
          return Mg(Zp) && Zp > 0
        }
        _getShownEventName() {
          return FB
        }
        _getItems(pp) {
          var op;
          null === (op = this._instance) || void 0 === op || op.getSurveys(pp)
        }
        _cancelPendingItem(pp) {
          var op;
          null === (op = this._instance) || void 0 === op || op.cancelPendingSurvey(pp)
        }
        _getLogger() {
          return bl
        }
        _setActivatedItems(pp) {
          var op;
          null === (op = this._instance) || void 0 === op || null === (op = op.persistence) || void 0 === op || op.register({
            $surveys_activated: pp
          })
        }
        _setActivatedSession(pp) {
          var op;
          null === (op = this._instance) || void 0 === op || null === (op = op.persistence) || void 0 === op || op.register({
            $surveys_activated_session: pp
          })
        }
        _clearActivatedSession() {
          var pp;
          null === (pp = this._instance) || void 0 === pp || null === (pp = pp.persistence) || void 0 === pp || pp.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(pp, op, gp) {
          var Zp;
          if (pp === yB && !1 === (null == gp || null === (Zp = gp.properties) || void 0 === Zp ? void 0 : Zp.$survey_completed)) return "ignore";
          let Tp;
          return this._getItems((pp => {
            Tp = pp.find((pp => pp.id === op))
          })), !Tp || function(pp) {
            var op;
            return ol(pp) && !!(null === (op = pp.conditions) || void 0 === op || null === (op = op.events) || void 0 === op ? void 0 : op.repeatedActivation) || "always" === pp.schedule
          }(Tp) ? pp === FB ? "consume" : "ignore" : pp === FB ? "persist" : pp === AB || pp === yB ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      kb = class {
        constructor(pp) {
          this._instance = pp
        }
        initialize() {}
        get(pp) {
          if ("string" == typeof pp) return this._instance.get_property(pp);
          const op = {};
          for (const gp of pp) {
            const pp = this._instance.get_property(gp);
            yg(pp) || (op[gp] = pp)
          }
          return op
        }
        set(pp, op) {
          this._instance.register("string" == typeof pp ? {
            [pp]: op
          } : pp)
        }
        remove(pp) {
          "string" != typeof pp ? pp.forEach((pp => this._instance.unregister(pp))) : this._instance.unregister(pp)
        }
      },
      Mb = class {
        constructor(pp) {
          this._instance = pp
        }
        get() {
          const pp = this._instance.config;
          return {
            disableSurveys: pp.disable_surveys,
            cookielessMode: !!pp.cookieless_mode,
            advancedEnableSurveys: pp.advanced_enable_surveys,
            requestTimeoutMs: pp.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const pp = null == Ig ? void 0 : Ig.__PosthogExtensions__;
          if (!pp) return;
          const {
            generateSurveys: op,
            loadExternalDependency: gp
          } = pp;
          return {
            generateSurveys: op ? pp => op(this._instance, pp) : void 0,
            loadExternalDependency: gp ? pp => gp(this._instance, "surveys", pp) : void 0
          }
        }
        createEventReceiver(pp) {
          return new Lb(this._instance, pp)
        }
        onMatchingConditionsChanged(pp) {
          const op = this._instance._addCaptureHook((op => {
              "$pageview" !== op && op !== FB && op !== AB && op !== yB || pp()
            })),
            gp = () => pp();
          fO(No, "PHSurveyShown", gp);
          let Zp = !1;
          const Tp = this._instance.onFeatureFlags((() => {
            Zp && pp()
          }));
          return Zp = !0, () => {
            Zp = !1, op(), Tp(), null == No || No.removeEventListener("PHSurveyShown", gp)
          }
        }
      };
    const nb = (null == No ? void 0 : No.location) ? Ya(No.location.hash, "__posthog") || Ya(location.hash, "state") : null,
      Xb = "_postHogToolbarParams",
      mb = PO("[Toolbar]"),
      Wb = PO("[FeatureFlags]"),
      cb = PO("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Gb = "\" failed. Feature flags didn't load in time.",
      wb = [502, 504],
      Pb = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Hb = "connection_error",
      ub = pp => {
        const op = {};
        for (let gp = 0; pp.length > gp; gp++) op[pp[gp]] = !0;
        return op
      },
      Yb = pp => {
        const op = {};
        for (const [gp, Zp] of xO(pp || {})) Zp && (op[gp] = Zp);
        return op
      };
    var xb = class {
      constructor(pp) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Wb, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const pp = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, pp && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var pp, op;
          const gp = this._refreshIntervalMs,
            Zp = null !== (pp = this._dueRefreshIntervalMs) && void 0 !== pp ? pp : gp;
          yg(gp) || yg(Zp) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (op = this._lastRefreshAt) && void 0 !== op ? op : 0) < Zp || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? gp : Math.min(2 * Zp, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var pp;
          "visible" === (null === (pp = this._document) || void 0 === pp ? void 0 : pp.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = pp
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(pp) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (pp) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = pp, this._logger = pp.logger.createLogger("[FeatureFlags]"), Sb(pp.kv.initialize(), (() => {
          this._initializingClient === pp && (this._initializingClient = void 0, this._client = pp, this._finishSetup(pp))
        }))
      }
      _finishSetup(pp) {
        var op;
        if (this._client === pp) return this._window && fO(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = pp.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (op = this._crossTabPersistence) || void 0 === op ? void 0 : op.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var pp;
        const op = this._config.refreshIntervalMs,
          gp = !this._config.remoteRequestsDisabled && this._document && !yg(op) && op > 0 ? op : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = gp), gp !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), yg(gp) || (this._refreshIntervalMs = gp, this._dueRefreshIntervalMs = gp, this._scheduleNextRefresh(), (null === (pp = this._document) || void 0 === pp ? void 0 : pp.addEventListener) && (fO(this._document, vp, this._onVisibilityChange), HO(Pb, (pp => {
          fO(this._document, pp, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        yg(this._refreshIntervalMs) || (yg(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var pp, op;
        yg(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (pp = this._document) || void 0 === pp || null === (op = pp.removeEventListener) || void 0 === op || op.call(pp, "visibilitychange", this._onVisibilityChange), HO(Pb, (pp => {
          var op, gp;
          null === (op = this._document) || void 0 === op || null === (gp = op.removeEventListener) || void 0 === gp || gp.call(op, pp, this._onUserInteraction, {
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
        var pp, op, gp;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Qo"), this._settleReloads(this._activeReloads, "Qo"), this._client && (this._clearDebouncer(), null === (pp = this._dynamicProperties) || void 0 === pp || pp.dispose(), this._dynamicProperties = void 0, null === (op = this._crossTabPersistenceUnsubscribe) || void 0 === op || op.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (gp = this._window) || void 0 === gp || gp.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(pp) {
        var op;
        return this._bootstrapState && pp in this._bootstrapState ? this._bootstrapState[pp] : null === (op = this._client) || void 0 === op ? void 0 : op.kv.get(pp)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var pp;
        return !yg(null === (pp = this._client) || void 0 === pp ? void 0 : pp.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(pp) {
        this._persist((() => {
          var op;
          return null === (op = this._client) || void 0 === op ? void 0 : op.kv.set(pp)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(pp, op, gp) {
        if (!this._crossTabPersistence || !pp.$enabled_feature_flags) return;
        const Zp = this._prop("$enabled_feature_flags") || {},
          Tp = pp.$enabled_feature_flags || {},
          zp = op.flags || op.featureFlags,
          Op = op.flags ? Object.entries(op.flags).filter((pp => {
            let [, op] = pp;
            return !(null == op ? void 0 : op.failed)
          })).map((pp => {
            let [op] = pp;
            return op
          })) : [],
          Bp = !!op.errorsWhileComputingFlags && !!op.flags,
          qp = Bp ? Op : gp && !Sg(zp) ? Object.keys(zp || {}) : Array.from(new Set([...Object.keys(Zp), ...Object.keys(Tp)])),
          Cp = this._prop("$feature_flag_payloads") || {},
          ip = pp.$feature_flag_payloads || {},
          Up = Bp || gp ? qp : Array.from(new Set([...Object.keys(Cp), ...Object.keys(ip)])),
          dp = !Bp && !gp,
          Vp = !!dp || qp,
          vp = !!dp || Up,
          Sp = {
            [Dp]: Vp,
            [jp]: Vp,
            [rp]: vp
          };
        pp.$feature_flag_details && (Sp[ap] = Vp);
        for (const Dp of [lp, Ip, bp]) yg(pp[Dp]) || (Sp[Dp] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Sp)
      }
      _remove(pp) {
        this._persist((() => {
          var op;
          return null === (op = this._client) || void 0 === op ? void 0 : op.kv.remove(pp)
        }))
      }
      _persist(pp) {
        try {
          pp()
        } catch (pp) {
          this._logger.error("Failed to update feature flag persistence", pp)
        }
      }
      _rebuildEventProperties() {
        const pp = {};
        for (const Zp of [Dp, rp, lp, dp]) {
          const op = this._prop(Zp);
          yg(op) || (pp[Zp] = op)
        }
        this._baseEventProperties = pp;
        const op = vT({}, pp),
          gp = this._prop(jp);
        if (gp)
          for (const [Zp, Tp] of Object.entries(gp)) op[`$feature/${Zp}`] = Tp;
        this._eventPropertiesWithFlagValues = op
      }
      _isCacheStale() {
        const pp = this._config.cacheTtlMs;
        if (!pp || 0 >= pp) return !1;
        const op = this._prop(Ip);
        return "number" != typeof op || Date.now() - op > pp
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const pp = this._config.evaluationContexts;
        return (null == pp ? void 0 : pp.length) ? pp.filter((pp => {
          const op = pp && "string" == typeof pp && pp.trim().length > 0;
          return op || this._logger.error("Invalid evaluation context found:", pp, "Expected non-empty string"), op
        })) : []
      }
      _getValidFlagKeys() {
        const pp = this._config.flagKeys;
        if (!yg(pp)) return pp.filter((pp => {
          const op = pp && "string" == typeof pp && pp.trim().length > 0;
          return op || this._logger.error("Invalid flag key found:", pp, "Expected non-empty string"), op
        }))
      }
      initialize() {
        var pp, op;
        const gp = this._config,
          Zp = null !== (pp = null === (op = gp.bootstrap) || void 0 === op ? void 0 : op.featureFlags) && void 0 !== pp ? pp : {};
        if (Object.keys(Zp).length) {
          var Tp, zp;
          const pp = null !== (Tp = null === (zp = gp.bootstrap) || void 0 === zp ? void 0 : zp.featureFlagPayloads) && void 0 !== Tp ? Tp : {},
            op = Object.keys(Zp).filter((pp => !yg(Zp[pp]))).reduce(((pp, op) => (pp[op] = Zp[op], pp)), {}),
            Op = Object.keys(pp).filter((pp => op[pp])).reduce(((op, gp) => (op[gp] = pp[gp], op)), {});
          return this._receivedFeatureFlags({
            featureFlags: op,
            featureFlagPayloads: Op
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(pp, op, gp) {
        var Zp, Tp;
        const zp = (null == gp ? void 0 : gp.merge) && null !== (Zp = this._prop("$enabled_feature_flags")) && void 0 !== Zp ? Zp : {},
          Op = (null == gp ? void 0 : gp.merge) && null !== (Tp = this._prop("$feature_flag_payloads")) && void 0 !== Tp ? Tp : {},
          Dp = vT(vT({}, zp), pp),
          ap = vT(vT({}, Op), op),
          Bp = {};
        for (const [Ip, lp] of Object.entries(Dp)) Bp[Ip] = {
          key: Ip,
          enabled: iz(lp),
          variant: Uz(lp),
          reason: void 0,
          metadata: yg(null == ap ? void 0 : ap[Ip]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: ap[Ip]
          }
        };
        this._receivedFeatureFlags({
          flags: Bp
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const pp = this._prop(ap),
          op = this._prop(dp),
          gp = this._prop(Vp);
        if (!gp && !op) return pp || {};
        const Zp = YO({}, pp || {}),
          Tp = [...new Set([...Object.keys(gp || {}), ...Object.keys(op || {})])];
        for (const Dp of Tp) {
          var zp, Op;
          const pp = Zp[Dp],
            Tp = null == op ? void 0 : op[Dp],
            ap = yg(Tp) ? null !== (zp = null == pp ? void 0 : pp.enabled) && void 0 !== zp && zp : !!Tp,
            Bp = yg(Tp) ? null == pp ? void 0 : pp.variant : "string" == typeof Tp ? Tp : void 0,
            Ip = null == gp ? void 0 : gp[Dp],
            lp = vT(vT({}, pp), {}, {
              enabled: ap,
              variant: ap ? null != Bp ? Bp : null == pp ? void 0 : pp.variant : void 0
            });
          ap !== (null == pp ? void 0 : pp.enabled) && (lp.original_enabled = null == pp ? void 0 : pp.enabled), Bp !== (null == pp ? void 0 : pp.variant) && (lp.original_variant = null == pp ? void 0 : pp.variant), Ip && (lp.metadata = vT(vT({}, null == pp ? void 0 : pp.metadata), {}, {
            payload: Ip,
            original_payload: null == pp || null === (Op = pp.metadata) || void 0 === Op ? void 0 : Op.payload
          })), Zp[Dp] = lp
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: pp,
          overriddenPayloads: gp,
          finalDetails: Zp
        }), this._override_warning = !0), Zp
      }
      getAllFeatureFlags() {
        const pp = this.getFlagVariants(),
          op = this.getFlagPayloads();
        return Object.keys(pp).map((gp => {
          const Zp = pp[gp];
          return {
            key: gp,
            enabled: iz(Zp),
            variant: Uz(Zp),
            payload: Cz(op[gp])
          }
        }))
      }
      getFlagVariants() {
        const pp = this._prop(jp),
          op = this._prop(dp);
        if (!op) return pp || {};
        const gp = YO({}, pp || {}),
          Zp = Object.keys(op);
        for (let Tp = 0; Zp.length > Tp; Tp++) gp[Zp[Tp]] = op[Zp[Tp]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: pp,
          overriddenFlags: op,
          finalFlags: gp
        }), this._override_warning = !0), gp
      }
      getFlagPayloads() {
        const pp = this._prop(rp),
          op = this._prop(Vp);
        if (!op) return pp || {};
        const gp = YO({}, pp || {}),
          Zp = Object.keys(op);
        for (let Tp = 0; Zp.length > Tp; Tp++) gp[Zp[Tp]] = op[Zp[Tp]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: pp,
          overriddenPayloads: op,
          finalPayloads: gp
        }), this._override_warning = !0), gp
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((pp => {
          try {
            pp()
          } catch (pp) {
            this._logger.error("Error while running feature flags reloading callback", pp)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((pp => {
          this._pendingReloads.add(pp), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(pp, op) {
        pp.forEach((pp => pp({
          status: op
        }))), pp.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(pp) {
        return this._reloadingHandlers.push(pp), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((op => op !== pp))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(pp) {
        this.$anon_distinct_id = pp
      }
      setReloadingPaused(pp) {
        this._reloadingDisabled = pp
      }
      resetFlagCallReported() {
        this._remove(ip)
      }
      _callFlagsEndpoint(pp) {
        var op;
        this._clearDebouncer();
        const gp = this._client;
        if (!gp || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Zp = {
          token: gp.projectToken,
          distinct_id: gp.distinctId,
          groups: gp.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: vT(vT(vT({}, gp.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: gp.library.name,
            $lib_version: gp.library.version
          }),
          group_properties: this._prop(qp),
          timezone: ma()
        };
        yg(gp.deviceId) || (Zp.$device_id = gp.deviceId), ((null == pp ? void 0 : pp.disableFlags) || this._config.featureFlagsDisabled) && (Zp.disable_flags = !0);
        const Tp = this._getValidEvaluationEnvironments();
        Tp.length && (Zp.evaluation_contexts = Tp);
        const zp = this._getValidFlagKeys();
        yg(zp) || (Zp.flag_keys = zp);
        const Op = this._config.onlyEvaluateSurveyFeatureFlags,
          Dp = "/flags/?v=2" + (Op ? "&only_evaluate_survey_feature_flags=true" : ""),
          ap = this._requestGeneration,
          Ip = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Ip, this._requestInFlight = !0;
        const lp = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          bp = pp => {
            var op, gp;
            const Tp = null !== (op = pp.json) && void 0 !== op ? op : {},
              zp = 200 !== pp.statusCode;
            if (this._requestInFlight = !1, ap !== this._requestGeneration) return void lp();
            if (this._trackStatusZeroReachability(pp.statusCode), zp || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Zp.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Ip, "skipped");
            this._flagsLoadedFromRemote = !zp;
            const Dp = [];
            pp.error ? Dp.push(pp.error instanceof Error && "AbortError" === pp.error.name ? "timeout" : pp.error instanceof Error ? Hb : "unknown_error") : 200 !== pp.statusCode && Dp.push(`api_error_${pp.statusCode}`), Tp.errorsWhileComputingFlags && Dp.push("errors_while_computing_flags");
            const bp = !!(null === (gp = Tp.quotaLimited) || void 0 === gp ? void 0 : gp.includes("feature_flags"));
            bp && Dp.push("quota_limited"), this._set({
              [Bp]: Dp
            }), bp ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Zp.disable_flags || this._receivedFeatureFlags(Tp, zp, {
              partialResponse: Op
            }), this._settleReloads(Ip, Zp.disable_flags ? "skipped" : Dp.length || !Tp.flags && !Tp.featureFlags ? "error" : "loaded"), lp()
          },
          jp = pp => {
            this._requestInFlight = !1, ap === this._requestGeneration ? (this._set({
              [Bp]: [Hb]
            }), this._logger.error("Feature flag request failed", pp), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Ip, "error"), lp()) : lp()
          };
        let Cp = null !== (op = this._config.requestMaxRetries) && void 0 !== op ? op : 1;
        const ip = () => Cp > 0 && ap === this._requestGeneration,
          Up = () => {
            if (ap !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Ip, "skipped"), void lp();
            try {
              gp.sendRequest(Dp, {
                target: "flags",
                method: "POST",
                body: Zp,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((pp => {
                if ((pp => wb.includes(pp.statusCode) || (pp => 0 === pp.statusCode && pp.error instanceof Error && "AbortError" === pp.error.name)(pp))(pp) && ip()) return Cp--, void setTimeout(Up, 500);
                bp(pp)
              })).catch(jp)
            } catch (pp) {
              jp(pp)
            }
          };
        Up()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return ca(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(pp) {
        this._consecutiveStatusZeroFailures = Ga(pp, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var gp;
        if (op.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + pp + Gb);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Zp = this.getFeatureFlagResult(pp, op);
        return null !== (gp = null == Zp ? void 0 : Zp.variant) && void 0 !== gp ? gp : null == Zp ? void 0 : Zp.enabled
      }
      getFeatureFlagDetails(pp) {
        return this.getFlagsWithDetails()[pp]
      }
      getFeatureFlagPayload(pp) {
        const op = this.getFeatureFlagResult(pp, {
          send_event: !1
        });
        return null == op ? void 0 : op.payload
      }
      getFeatureFlagResult(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (op.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + pp + Gb);
        if (this._checkAndTriggerStaleRefresh()) return;
        const gp = this.getFlagVariants(),
          Zp = pp in gp,
          Tp = gp[pp],
          zp = this.getFlagPayloads()[pp],
          Op = String(Tp),
          Dp = this._prop("$feature_flag_request_id") || void 0,
          ap = this._prop("$feature_flag_evaluated_at") || void 0;
        let Bp, Ip = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var lp;
          const pp = null === (lp = this._client) || void 0 === lp || null === (lp = lp.session) || void 0 === lp ? void 0 : lp.sessionId,
            op = this._prop(Up);
          pp && pp !== op && (Ip = {}, Bp = pp)
        }
        if (!op.send_event && "send_event" in op) Bp && this._set({
          [ip]: Ip,
          [Up]: Bp
        });
        else if (pp in Ip && Ip[pp].includes(Op)) Bp && this._set({
          [ip]: Ip,
          [Up]: Bp
        });
        else {
          var bp, jp, qp, Cp, rp, dp, Vp, vp, Sp, Rp, Fp, Ap, yp;
          Sg(Ip[pp]) ? Ip[pp].push(Op) : Ip[pp] = [Op], this._set(vT({
            [ip]: Ip
          }, Bp ? {
            [Up]: Bp
          } : {}));
          const op = this.getFeatureFlagDetails(pp),
            gp = [...null !== (bp = this._prop("$feature_flag_errors")) && void 0 !== bp ? bp : []];
          yg(Tp) && gp.push("flag_missing");
          const Zp = {
            $feature_flag: pp,
            $feature_flag_response: Tp,
            $feature_flag_payload: null != zp ? zp : null,
            $feature_flag_request_id: Dp,
            $feature_flag_evaluated_at: ap,
            $feature_flag_bootstrapped_response: null !== (jp = null === (qp = this._config.bootstrap) || void 0 === qp || null === (qp = qp.featureFlags) || void 0 === qp ? void 0 : qp[pp]) && void 0 !== jp ? jp : null,
            $feature_flag_bootstrapped_payload: null !== (Cp = null === (rp = this._config.bootstrap) || void 0 === rp || null === (rp = rp.featureFlagPayloads) || void 0 === rp ? void 0 : rp[pp]) && void 0 !== Cp ? Cp : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          yg(null == op || null === (dp = op.metadata) || void 0 === dp ? void 0 : dp.has_experiment) || (Zp.$feature_flag_has_experiment = op.metadata.has_experiment), yg(null == op || null === (Vp = op.metadata) || void 0 === Vp ? void 0 : Vp.version) || (Zp.$feature_flag_version = op.metadata.version);
          const lp = null !== (vp = null == op || null === (Sp = op.reason) || void 0 === Sp ? void 0 : Sp.description) && void 0 !== vp ? vp : null == op || null === (Rp = op.reason) || void 0 === Rp ? void 0 : Rp.code;
          lp && (Zp.$feature_flag_reason = lp), (null == op || null === (Fp = op.metadata) || void 0 === Fp ? void 0 : Fp.id) && (Zp.$feature_flag_id = op.metadata.id), yg(null == op ? void 0 : op.original_variant) && yg(null == op ? void 0 : op.original_enabled) || (Zp.$feature_flag_original_response = yg(op.original_variant) ? op.original_enabled : op.original_variant), (null == op || null === (Ap = op.metadata) || void 0 === Ap ? void 0 : Ap.original_payload) && (Zp.$feature_flag_original_payload = null == op || null === (yp = op.metadata) || void 0 === yp ? void 0 : yp.original_payload), gp.length && (Zp.$feature_flag_error = gp.join(",")), this._captureFeatureFlagCalled(Zp)
        }
        return Zp ? {
          key: pp,
          enabled: !!Tp,
          variant: "string" == typeof Tp ? Tp : void 0,
          payload: Cz(zp)
        } : void 0
      }
      _captureFeatureFlagCalled(pp) {
        try {
          var op;
          null === (op = this._client) || void 0 === op || op.capture("$feature_flag_called", pp)
        } catch (pp) {
          this._logger.error("Failed to capture feature flag call", pp)
        }
      }
      getRemoteConfigPayload(pp, op) {
        this._getRemoteConfigPayload(pp, op)
      }
      _getRemoteConfigPayload(pp, op) {
        var gp = this;
        return Eg((function*() {
          const Zp = gp._client;
          if (!Zp) return;
          const Tp = {
              distinct_id: Zp.distinctId,
              token: Zp.projectToken,
              person_properties: {
                $lib: Zp.library.name,
                $lib_version: Zp.library.version
              }
            },
            zp = gp._getValidEvaluationEnvironments();
          zp.length && (Tp.evaluation_contexts = zp);
          const Op = gp._getValidFlagKeys();
          let Dp;
          yg(Op) || (Tp.flag_keys = Op);
          try {
            var ap;
            const op = null === (ap = (yield Zp.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Tp,
              compression: gp._config.compression,
              sentAt: "body",
              timeoutMs: gp._config.requestTimeoutMs
            })).json) || void 0 === ap ? void 0 : ap.featureFlagPayloads;
            Dp = (null == op ? void 0 : op[pp]) || void 0
          } catch (pp) {
            return void gp._logger.error("Remote config feature flag request failed", pp)
          }
          try {
            op(Dp)
          } catch (pp) {
            gp._logger.error("Remote config feature flag callback failed", pp)
          }
        }))()
      }
      isFeatureEnabled(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (op.fresh && !this._flagsLoadedFromRemote) return op.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + pp + Gb), op.defaultValue;
        const gp = this.getFeatureFlag(pp, op);
        return yg(gp) ? op.defaultValue : !!gp
      }
      addFeatureFlagsHandler(pp) {
        this.featureFlagEventHandlers.push(pp)
      }
      removeFeatureFlagsHandler(pp) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((op => op !== pp))
      }
      receivedFeatureFlags(pp, op, gp) {
        this._receivedFeatureFlags(pp, op, gp)
      }
      _receivedFeatureFlags(pp, op, gp) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Zp = function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Tp = arguments.length > 4 ? arguments[4] : void 0,
            zp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Wb;
          const Op = ((pp, op) => {
              const gp = pp.flags;
              if (gp) {
                const op = Object.fromEntries(Object.keys(gp).map((pp => {
                    var op;
                    return [pp, null !== (op = gp[pp].variant) && void 0 !== op ? op : gp[pp].enabled]
                  }))),
                  Zp = Object.fromEntries(Object.keys(gp).filter((pp => gp[pp].enabled)).filter((pp => {
                    var op;
                    return !yg(null === (op = gp[pp].metadata) || void 0 === op ? void 0 : op.payload)
                  })).map((pp => {
                    var op;
                    return [pp, null === (op = gp[pp].metadata) || void 0 === op ? void 0 : op.payload]
                  })));
                return vT(vT({}, pp), {}, {
                  featureFlags: op,
                  featureFlagPayloads: Zp
                })
              }
              return pp.featureFlags && op.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), pp
            })(pp, zp),
            Bp = Op.flags,
            qp = Op.featureFlags,
            Cp = Op.featureFlagPayloads;
          if (!qp) return;
          const ip = pp.requestId,
            Up = pp.evaluatedAt;
          if (Sg(qp)) {
            zp.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const pp = {};
            if (qp)
              for (let op = 0; qp.length > op; op++) pp[qp[op]] = !0;
            return {
              [Dp]: qp,
              [jp]: pp,
              [bp]: !1
            }
          }
          let dp = qp,
            Vp = Cp,
            vp = Bp;
          if (null == Tp ? void 0 : Tp.partialResponse) {
            const pp = Object.keys(dp),
              Tp = Vp || {};
            dp = vT(vT({}, op), dp), Vp = vT(vT({}, gp), Tp), pp.forEach((pp => {
              pp in Tp || null == Vp || delete Vp[pp]
            })), vp = vT(vT({}, Zp), vp)
          } else if (pp.errorsWhileComputingFlags)
            if (Bp) {
              const pp = new Set(Object.keys(Bp).filter((pp => {
                var op;
                return !(null === (op = Bp[pp]) || void 0 === op ? void 0 : op.failed)
              })));
              dp = vT(vT({}, op), Object.fromEntries(Object.entries(dp).filter((op => {
                let [gp] = op;
                return pp.has(gp)
              }))));
              const Tp = Object.fromEntries(Object.entries(Vp || {}).filter((op => {
                let [gp] = op;
                return pp.has(gp)
              })));
              Vp = vT(vT({}, gp), Tp), pp.forEach((pp => {
                pp in Tp || null == Vp || delete Vp[pp]
              })), vp = vT(vT({}, Zp), Object.fromEntries(Object.entries(vp || {}).filter((op => {
                let [gp] = op;
                return pp.has(gp)
              }))))
            } else dp = vT(vT({}, op), dp), Vp = vT(vT({}, gp), Vp), vp = vT(vT({}, Zp), vp);
          return vT(vT({
            [Dp]: Object.keys(Yb(dp)),
            [jp]: dp || {},
            [rp]: Vp || {},
            [ap]: vp || {},
            [bp]: !0 === pp.minimalFlagCalledEvents
          }, ip ? {
            [lp]: ip
          } : {}), Up ? {
            [Ip]: Up
          } : {})
        }(pp, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), gp, this._logger);
        if (Zp)
          if (!1 === (null == gp ? void 0 : gp.persist)) {
            const pp = !yg(this._client.kv.get(jp));
            this._bootstrapState = Zp, pp || this._set(Zp)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Zp, pp, !!(null == gp ? void 0 : gp.partialResponse)), this._set(Zp);
        else op && this._fallBackToPersistedFlags();
        op || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(op)
      }
      override(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: pp,
          suppressWarning: op
        })
      }
      overrideFeatureFlags(pp) {
        this._overrideFeatureFlags(pp)
      }
      _overrideFeatureFlags(pp) {
        if (this._client) {
          if (!1 === pp) return this._remove([dp, Vp]), this._fireFeatureFlagsCallbacks(), void cb.info("All overrides cleared");
          if (Sg(pp)) return this._set({
            [dp]: ub(pp)
          }), this._fireFeatureFlagsCallbacks(), void cb.info("Flag overrides set", {
            flags: pp
          });
          if (pp && "object" == typeof pp && ("flags" in pp || "payloads" in pp)) {
            var op;
            const gp = pp;
            this._override_warning = Boolean(null !== (op = gp.suppressWarning) && void 0 !== op && op);
            const Zp = {},
              Tp = gp.flags,
              zp = gp.payloads;
            return Tp && (Zp[dp] = Sg(Tp) ? ub(Tp) : Tp), zp && (Zp[Vp] = zp), Object.keys(Zp).length && this._set(Zp), !1 === Tp && !1 === zp ? this._remove([dp, Vp]) : !1 === Tp ? this._remove(dp) : !1 === zp && this._remove(Vp), this._fireFeatureFlagsCallbacks(), !1 === Tp ? cb.info("Flag overrides cleared") : Tp && cb.info("Flag overrides set", {
              flags: Tp
            }), void(!1 === zp ? cb.info("Payload overrides cleared") : zp && cb.info("Payload overrides set", {
              payloads: zp
            }))
          }
          if (pp && "object" == typeof pp) return this._set({
            [dp]: pp
          }), this._fireFeatureFlagsCallbacks(), void cb.info("Flag overrides set", {
            flags: pp
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: pp
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(pp) {
        if (this.addFeatureFlagsHandler(pp), this._hasLoadedFlags) {
          const {
            flags: op,
            flagVariants: gp
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            pp(op, gp)
          } catch (pp) {
            this._logger.error("Error while running feature flags callback", pp)
          }
        }
        return () => this.removeFeatureFlagsHandler(pp)
      }
      updateEarlyAccessFeatureEnrollment(pp, op, gp) {
        var Zp;
        const Tp = (this._prop("$early_access_features") || []).find((op => op.flagKey === pp)),
          zp = {
            [`$feature_enrollment/${pp}`]: op
          },
          Op = {
            $feature_flag: pp,
            $feature_enrollment: op,
            $set: zp
          };
        Tp && (Op.$early_access_feature_name = Tp.name), gp && (Op.$feature_enrollment_stage = gp);
        const ap = vT(vT({}, this.getFlagVariants()), {}, {
          [pp]: op
        });
        null === (Zp = this._crossTabPersistence) || void 0 === Zp || Zp.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [pp],
          $enabled_feature_flags: [pp],
          $stored_person_properties: Object.keys(zp)
        }), this._set({
          [Dp]: Object.keys(Yb(ap)),
          [jp]: ap,
          [Cp]: vT(vT({}, this._prop("$stored_person_properties") || {}), zp)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Bp;
          null === (Bp = this._client) || void 0 === Bp || Bp.capture("$feature_enrollment_update", Op)
        } catch (pp) {
          this._logger.error("Failed to capture early access feature enrollment", pp)
        }
      }
      getEarlyAccessFeatures(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gp = arguments.length > 2 ? arguments[2] : void 0;
        const Zp = this._prop(Op);
        !Zp || op ? this._getEarlyAccessFeatures(pp, gp) : pp(Zp)
      }
      _getEarlyAccessFeatures(pp, op) {
        var gp = this;
        return Eg((function*() {
          const Zp = gp._client;
          if (!Zp) return;
          const Tp = op ? `&${op.map((pp=>`stage=${pp}`)).join("&")}` : "";
          let zp;
          try {
            const pp = yield Zp.sendRequest(`/api/early_access_features/?token=${Zp.projectToken}${Tp}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!pp.json) return;
            zp = pp.json.earlyAccessFeatures, gp._set({
              [Op]: zp
            })
          } catch (pp) {
            return void gp._logger.error("Early access feature request failed", pp)
          }
          try {
            pp(zp)
          } catch (pp) {
            gp._logger.error("Early access feature callback failed", pp)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const pp = this.getFlags(),
          op = this.getFlagVariants();
        return {
          flags: pp.filter((pp => op[pp])),
          flagVariants: Object.keys(op).filter((pp => op[pp])).reduce(((pp, gp) => (pp[gp] = op[gp], pp)), {})
        }
      }
      _fireFeatureFlagsCallbacks(pp) {
        this._rebuildEventProperties();
        const {
          flags: op,
          flagVariants: gp
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Zp => {
          try {
            Zp(op, gp, {
              errorsLoading: pp
            })
          } catch (pp) {
            this._logger.error("Error while running feature flags callback", pp)
          }
        }))
      }
      setPersonPropertiesForFlags(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(pp, op)
      }
      _setPersonPropertiesForFlags(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gp = this._prop("$stored_person_properties") || {},
          Zp = (null == pp ? void 0 : pp.$set) || ((null == pp ? void 0 : pp.$set_once) ? {} : pp),
          Tp = null == pp ? void 0 : pp.$set_once,
          zp = {};
        if (Tp)
          for (const Op in Tp)({}).hasOwnProperty.call(Tp, Op) && (Op in gp || (zp[Op] = Tp[Op]));
        this._set({
          [Cp]: vT(vT(vT({}, gp), zp), Zp)
        }), op && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gp = vT({}, this._prop("$stored_person_properties") || {});
        pp.forEach((pp => {
          delete gp[pp]
        })), this._set({
          [Cp]: gp
        }), op && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Cp), pp && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(pp) {
        let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const gp = this._prop("$stored_group_properties") || {},
          Zp = vT({}, gp);
        for (const Tp of Object.keys(pp)) Zp[Tp] = vT(vT({}, gp[Tp]), pp[Tp]);
        this._set({
          [qp]: Zp
        }), op && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(pp) {
        if (pp) {
          const op = this._prop("$stored_group_properties") || {};
          this._set({
            [qp]: vT(vT({}, op), {}, {
              [pp]: {}
            })
          })
        } else this._remove(qp)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Qo"), this._settleReloads(this._activeReloads, "Qo"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Qb = PO("[FeatureFlags]");
    var Eb = class {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(pp, op)
      }
      update(pp, op) {
        this._snapshot = ((pp, op) => {
          var gp, Zp, Tp, zp, Op, Dp, ap, Bp;
          return {
            bootstrap: {
              featureFlags: null !== (gp = null === (Zp = pp.bootstrap) || void 0 === Zp ? void 0 : Zp.featureFlags) && void 0 !== gp ? gp : void 0,
              featureFlagPayloads: null !== (Tp = null === (zp = pp.bootstrap) || void 0 === zp ? void 0 : zp.featureFlagPayloads) && void 0 !== Tp ? Tp : void 0
            },
            remoteRequestsDisabled: op,
            featureFlagsDisabled: !!pp.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!pp.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!pp.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: pp.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Op = pp.remote_config_refresh_interval_ms) && void 0 !== Op ? Op : 3e5,
            idleRefreshBackoff: yg(pp.remote_config_refresh_interval_ms),
            requestTimeoutMs: pp.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Dp = pp.feature_flag_request_max_retries) && void 0 !== Dp ? Dp : 1),
            compression: pp.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (ap = null !== (Bp = pp.evaluation_contexts) && void 0 !== Bp ? Bp : pp.evaluation_environments) && void 0 !== ap ? ap : [],
            flagKeys: Sg(pp.flag_keys) ? pp.flag_keys : void 0
          }
        })(pp, op), !pp.evaluation_environments || pp.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Qb.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), yg(pp.flag_keys) || Sg(pp.flag_keys) || Qb.error("Invalid flag_keys found:", pp.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const hb = pp => wg(pp) && ("RangeError" === pp.name && 0 === pp.message.indexOf("Maximum call stack size exceeded") || "InternalError" === pp.name && "too much recursion" === pp.message),
      tb = PO("[Error tracking]"),
      eb = "webkit-masked-url:",
      fb = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Kb = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", eb],
      Nb = ["__firefox__", "__gCrWeb"],
      pj = "Refusing to render web experiment since the viewer is a likely bot",
      oj = {
        icontains: (pp, op) => op.toLowerCase().indexOf(pp.toLowerCase()) > -1,
        not_icontains: (pp, op) => -1 === op.toLowerCase().indexOf(pp.toLowerCase()),
        regex: (pp, op) => gl(op, pp),
        not_regex: (pp, op) => !gl(op, pp),
        exact: (pp, op) => op === pp,
        is_not: (pp, op) => op !== pp
      },
      gj = PO("[Conversations]"),
      Zj = "Conversations not available yet.";

    function Tj(pp, op) {
      var gp, Zp, Tp, zp, Op, Dp, ap;
      const Bp = null !== (gp = null == pp ? void 0 : pp.flushIntervalMs) && void 0 !== gp ? gp : 3e3,
        Ip = null !== (Zp = null == pp ? void 0 : pp.maxBufferSize) && void 0 !== Zp ? Zp : 100,
        lp = (null == op ? void 0 : op.consoleCapture) ? void 0 : null !== (Tp = null == pp ? void 0 : pp.maxLogsPerInterval) && void 0 !== Tp ? Tp : 1e3,
        bp = yg(lp) ? Math.max(Ip, 2048) : Math.max(Ip, lp),
        jp = vT(vT({}, function() {
          let pp = "",
            op = "";
          try {
            var gp;
            const Zp = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Tp = null == Zp || null === (gp = Zp.navigator) || void 0 === gp ? void 0 : gp.userAgent;
            Tp && ([pp, op] = NZ(Tp))
          } catch (pp) {}
          return function(pp, op) {
            const gp = function(pp) {
              if (pp) return {}.hasOwnProperty.call(SO, pp) ? SO[pp] : pp
            }(pp);
            return vT(vT({}, gp ? {
              "os.name": gp
            } : {}), op ? {
              "os.version": op
            } : {})
          }(pp, op)
        }()), null == pp ? void 0 : pp.resourceAttributes);
      return {
        serviceName: null !== (zp = null !== (Op = null == jp ? void 0 : jp["service.name"]) && void 0 !== Op ? Op : null == pp ? void 0 : pp.serviceName) && void 0 !== zp ? zp : null == op ? void 0 : op.serviceNameDefault,
        serviceVersion: null !== (Dp = null == jp ? void 0 : jp["service.version"]) && void 0 !== Dp ? Dp : null == pp ? void 0 : pp.serviceVersion,
        environment: null !== (ap = null == jp ? void 0 : jp["deployment.environment"]) && void 0 !== ap ? ap : null == pp ? void 0 : pp.environment,
        resourceAttributes: jp,
        beforeSend: null == pp ? void 0 : pp.beforeSend,
        flushIntervalMs: Bp,
        maxBufferSize: Ip,
        maxQueueSize: bp,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Bp,
        maxLogsPerInterval: lp,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const zj = ["debug", "log", "warn", "error", "info"],
      Oj = pp => {
        for (; null == pp ? void 0 : pp.__rrweb_original__;) pp = pp.__rrweb_original__;
        return pp
      },
      Dj = "console",
      aj = "__posthogHandledLogsRequestError",
      Bj = (pp, op) => {
        const gp = pp instanceof Error ? pp : new Error(op);
        return gp[aj] = !0, gp
      },
      Ij = pp => !!pp && "object" == typeof pp && !0 === pp[aj];
    var lj = class {
      get _coreLogger() {
        var pp = this;
        return vT(vT({}, this._logger), {}, {
          error: function() {
            for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
            gp.some(Ij) || pp._logger.error(...gp)
          }
        })
      }
      constructor(pp, op) {
        var gp;
        this._configSource = pp, this._getSdkContext = op, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = PO("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var pp, op;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (pp = this._core) || void 0 === pp || pp.onReconnect(), null === (op = this._consoleCore) || void 0 === op || op.onReconnect())
        }, this._isLogsEnabled = !!(null === (gp = pp.get()) || void 0 === gp ? void 0 : gp.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Zp) {
            this._window = void 0
          }
          this._window && (fO(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(pp, op, gp, Zp) {
        this._listenForReconnect();
        const Tp = Tj(this._configSource.get(), gp);
        return [new nO(this._createHost(pp, op), Tp, this._coreLogger, (() => this._getSdkContext()), (pp => pp()), void 0, Zp), Tp]
      }
      _getCore() {
        const pp = this._configSource.get();
        var op;
        return this._core && this._resolvedFrom === pp || (null === (op = this._core) || void 0 === op || op.reset(), this._resolvedFrom = pp, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (pp => {
          this._queue = pp
        }))), this._core
      }
      _getConsoleCore() {
        const pp = this._configSource.get();
        var op;
        return this._consoleCore && this._consoleResolvedFrom === pp || (null === (op = this._consoleCore) || void 0 === op || op.reset(), this._consoleResolvedFrom = pp, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (pp => {
          this._consoleQueue = pp
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Dj)), this._consoleCore
      }
      setup(pp) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = pp, this._logger = pp.logger.createLogger("[logs]"), Sb(pp.kv.initialize(), (() => {
          this._disposed || this._finishSetup(pp)
        }))
      }
      _finishSetup(pp) {
        var op;
        this._listenForReconnect(), (null === (op = this._configSource.get()) || void 0 === op ? void 0 : op.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && pp.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let gp = !1;
        const Zp = pp.onRemoteConfig((pp => {
          var op;
          gp = pp.ok && !0 === (null === (op = pp.config.logs) || void 0 === op ? void 0 : op.captureConsoleLogs), this.onRemoteConfig(pp)
        }));
        this._disposed ? Zp.dispose() : (this._remoteConfigSubscription = Zp, gp || this.loadIfEnabled())
      }
      dispose() {
        var pp, op, gp, Zp, Tp, zp, Op;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (pp = this._remoteConfigSubscription) || void 0 === pp || pp.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (op = this._window) || void 0 === op || op.removeEventListener("online", this._onReconnect), null === (gp = this._consoleLogsDispose) || void 0 === gp || gp.call(this), this._consoleLogsDispose = void 0, null === (Zp = this._core) || void 0 === Zp || Zp.clearQueue(), null === (Tp = this._consoleCore) || void 0 === Tp || Tp.clearQueue(), null === (zp = this._core) || void 0 === zp || zp.reset(), null === (Op = this._consoleCore) || void 0 === Op || Op.reset())
      }
      onRemoteConfig(pp) {
        var op, gp;
        if (this._disposed) return;
        const Zp = pp.ok ? null === (op = pp.config.logs) || void 0 === op ? void 0 : op.captureConsoleLogs : void 0;
        kg(Zp) ? this._stopRecorderStartedByPersistedHint() : (null === (gp = this._client) || void 0 === gp || gp.kv.set(this._configSource.captureHintKey, !!Zp), Zp ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var pp, op, gp, Zp;
        this._stopConsoleRecorder(), null === (pp = this._core) || void 0 === pp || pp.clearQueue(), this._queue = [], null === (op = this._core) || void 0 === op || op.reset(), null === (gp = this._consoleCore) || void 0 === gp || gp.clearQueue(), this._consoleQueue = [], null === (Zp = this._consoleCore) || void 0 === Zp || Zp.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(pp) {
        !this._disposed && this._client && this._getCore().captureLog(pp)
      }
      captureConsoleLog(pp) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(pp)
      }
      captureBufferedConsoleLog(pp, op, gp) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(pp, {
          context: op,
          occurredAtMs: gp
        })
      }
      _onOptOut() {
        var pp;
        this._stopConsoleRecorder(), null === (pp = this._consoleCore) || void 0 === pp || pp.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var pp, op = this;
        if (this._isRecordingConsole || !(null === (pp = this._window) || void 0 === pp ? void 0 : pp.console)) return;
        const gp = Tj(this._configSource.get()).maxBufferSize;
        let Zp = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Zp = !1
        }));
        for (const Tp of zj) {
          let zp;
          try {
            zp = Oj(this._window.console[Tp])
          } catch (pp) {
            continue
          }
          zp && this._consoleRecorderUnpatchers.push(Tb(this._window.console, Tp, (pp => {
            const Op = function() {
              for (var zp = arguments.length, Op = new Array(zp), Dp = 0; Dp < zp; Dp++) Op[Dp] = arguments[Dp];
              try {
                Zp && op._recordConsoleEntry(Tp, Op, gp)
              } catch (Tp) {}
              return pp.apply(op._window.console, Op)
            };
            return Op.__rrweb_original__ = zp, Op
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(pp, op, gp) {
        var Zp;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== op.length)
          if (null === (Zp = this._client) || void 0 === Zp ? void 0 : Zp.canCapture) {
            if (gp > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: pp,
                  args: op,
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
          for (const pp of this._consoleRecorderUnpatchers) pp();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const pp = this._consoleBuffer;
        return this._stopConsoleRecorder(), pp
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (pp, op) => this.captureLog({
            body: pp,
            level: "trace",
            attributes: op
          }),
          debug: (pp, op) => this.captureLog({
            body: pp,
            level: "debug",
            attributes: op
          }),
          info: (pp, op) => this.captureLog({
            body: pp,
            level: "info",
            attributes: op
          }),
          warn: (pp, op) => this.captureLog({
            body: pp,
            level: "warn",
            attributes: op
          }),
          error: (pp, op) => this.captureLog({
            body: pp,
            level: "error",
            attributes: op
          }),
          fatal: (pp, op) => this.captureLog({
            body: pp,
            level: "fatal",
            attributes: op
          })
        }), this._capture_logger
      }
      flushLogs(pp) {
        this._client && (pp ? this._flushViaTransport(pp) : (this._core && this._core.flush().catch((pp => this._logFlushError(pp))), this._consoleCore && this._consoleCore.flush().catch((pp => this._logFlushError(pp)))))
      }
      flush() {
        var pp = this;
        return Eg((function*() {
          var op, gp;
          const Zp = null === (op = pp._core) || void 0 === op ? void 0 : op.flush().catch((op => pp._logFlushError(op))),
            Tp = null === (gp = pp._consoleCore) || void 0 === gp ? void 0 : gp.flush().catch((op => pp._logFlushError(op)));
          yield Zp, yield Tp
        }))()
      }
      _logFlushError(pp) {
        Ij(pp) || this._logger.error("PostHog logs flush failed:", pp)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const pp = this._getConsoleLoader();
        if (pp) {
          this._isLoading = !0;
          try {
            pp(((pp, op) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (pp || !op) this._logger.error("Could not load logs script", pp), this._stopConsoleRecorder();
                else {
                  const pp = this._takeConsoleBuffer();
                  this._consoleLogsDispose = op.initialize(this._client), this._isLoaded = !0, pp.length > 0 && op.replay(this._client, pp)
                }
            }))
          } catch (pp) {
            throw this._isLoading = !1, pp
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(pp, op) {
        const gp = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !gp.canCapture
          },
          getPersistedProperty: op => op === lg.LogsQueue ? pp() : void 0,
          setPersistedProperty(pp, gp) {
            pp === lg.LogsQueue && op(null != gp ? gp : [])
          },
          _sendLogsBatch: pp => this._sendLogsBatch(pp),
          getLibraryId: () => gp.library.name,
          getLibraryVersion: () => gp.library.version
        }
      }
      _sendLogsBatch(pp) {
        return new Promise((op => {
          if (ca(this._consecutiveStatusZeroFailures, 3)) return void op({
            kind: "fatal",
            error: Bj(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let gp = !1;
          const Zp = pp => {
              gp || (gp = !0, clearTimeout(Tp), op(pp))
            },
            Tp = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Zp({
                kind: "retry-later",
                error: Bj(void 0, "logs request timed out")
              })
            }), 9e4),
            zp = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: pp,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((pp => {
            var op;
            const gp = pp.statusCode;
            this._trackEndpointReachability(gp, zp), gp >= 200 && 300 > gp ? Zp({
              kind: "ok"
            }) : 413 === gp ? Zp({
              kind: "too-large"
            }) : 0 !== gp && 408 !== gp && 429 !== gp && 500 > gp ? Zp({
              kind: "fatal",
              error: new Error(`logs request failed with status ${gp}`)
            }) : 0 === gp ? (pp.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Zp({
              kind: "retry-later",
              error: Bj(pp.error, "logs request failed before receiving an HTTP response")
            })) : Zp({
              kind: "retry-later",
              error: null !== (op = pp.error) && void 0 !== op ? op : new Error(`logs request failed with status ${gp}`)
            })
          }), (pp => {
            Zp({
              kind: "retry-later",
              error: pp
            })
          }))
        }))
      }
      _trackEndpointReachability(pp, op) {
        (0 !== pp || op) && (this._consecutiveStatusZeroFailures = Ga(pp, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(pp) {
        this._queue.length > 0 && this._drainQueueViaTransport(pp, this._queue, this._resolvedConfig, this._client.library.name, (pp => {
          this._queue = pp
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(pp, this._consoleQueue, this._consoleResolvedConfig, Dj, (pp => {
          this._consoleQueue = pp
        }))
      }
      _drainQueueViaTransport(pp, op, gp, Zp, Tp) {
        if (0 === op.length) return;
        const zp = op.map((pp => pp.record));
        Tp([]);
        const Op = JO(zp, sO(gp, this._client.library.name, this._client.library.version), Zp, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Op,
          compression: "best-available",
          transport: pp,
          timeoutMs: 6e4
        }).catch((pp => this._logFlushError(pp)))
      }
    };
    const bj = PO("[NetworkMetrics]"),
      jj = () => {
        var pp;
        return (null == No || null === (pp = No.performance) || void 0 === pp ? void 0 : pp.now) ? No.performance.now() : Date.now()
      },
      qj = {
        "http:": 80,
        "https:": 443
      },
      Cj = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      ij = (pp, op) => {
        var gp;
        const Zp = String(op);
        return {
          method: String(pp).toUpperCase(),
          url: (null === (gp = Pa(Zp)) || void 0 === gp ? void 0 : gp.href) || Zp
        }
      },
      Uj = function(pp, op, gp, Zp, Tp, zp) {
        let Op = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Dp, ap;
          const Bp = Tp();
          if (!Bp) return;
          const Ip = gp || void 0,
            lp = jj() - Zp,
            bp = Pa(op.url);
          if (bp && "http:" !== bp.protocol && "https:" !== bp.protocol) return;
          const jp = {
              url: (null == bp ? void 0 : bp.href) || op.url,
              method: op.method
            },
            qp = Rg(Bp.name) ? Bp.name(jp) : sg(Bp.name) ? Bp.name : "http.client.request.duration";
          if (!qp) return;
          const Cp = Op && !Ip ? void 0 : ((pp, op) => pp ? 400 > pp ? void 0 : String(pp) : (null == op ? void 0 : op.name) || "_OTHER")(Ip, zp),
            ip = vT(vT(vT(vT(vT({}, (pp => {
              const op = Cj.has(pp) ? pp : "_OTHER";
              return vT({
                "http.request.method": op
              }, "_OTHER" === op && pp !== op ? {
                "http.request.method_original": pp
              } : {})
            })(jp.method)), bp ? (pp => {
              return {
                "server.address": pp.hostname.startsWith("[") && pp.hostname.endsWith("]") ? pp.hostname.slice(1, -1) : pp.hostname,
                "server.port": Number(pp.port) || qj[pp.protocol],
                "url.scheme": pp.protocol.slice(0, -1),
                "url.template": (op = pp.pathname, op.split("/").map((pp => (pp => /^\d+$/.test(pp) || pp.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(pp))(pp) ? ":id" : pp)).join("/"))
              };
              var op
            })(bp) : {}), Ip ? {
              "http.response.status_code": Ip
            } : {}), Cp ? {
              "error.type": Cp
            } : {}), null === (Dp = Bp.attributes) || void 0 === Dp ? void 0 : Dp.call(Bp, jp, {
              status: Ip,
              durationMs: lp
            }));
          null === (ap = pp.metrics) || void 0 === ap || ap.histogram(qp, lp, {
            unit: "ms",
            attributes: ip
          })
        } catch (pp) {
          bj.error("Failed to record network metric", pp)
        }
      },
      rj = () => {},
      dj = (pp, op) => Rg(null == No ? void 0 : No.fetch) ? Tb(No, "fetch", (gp => function() {
        for (var Zp = arguments.length, Tp = new Array(Zp), zp = 0; zp < Zp; zp++) Tp[zp] = arguments[zp];
        const Op = jj(),
          Dp = gp.apply(this, Tp);
        if (!op()) return Dp;
        try {
          var ap, Bp, Ip;
          const [gp, Zp] = Tp, zp = ij(null !== (ap = null !== (Bp = null == Zp ? void 0 : Zp.method) && void 0 !== Bp ? Bp : null == gp ? void 0 : gp.method) && void 0 !== ap ? ap : "GET", null !== (Ip = null == gp ? void 0 : gp.url) && void 0 !== Ip ? Ip : gp);
          return Dp.then((gp => (Uj(pp, zp, null == gp ? void 0 : gp.status, Op, op, void 0, !0), gp)), (gp => {
            throw Uj(pp, zp, void 0, Op, op, gp), gp
          }))
        } catch (pp) {
          return bj.error("Failed to observe fetch", pp), Dp
        }
      })) : rj,
      Vj = (pp, op) => {
        var gp;
        const Zp = null == No || null === (gp = No.XMLHttpRequest) || void 0 === gp ? void 0 : gp.prototype;
        if (!Zp) return rj;
        const Tp = new WeakMap,
          zp = Tb(Zp, "open", (pp => function() {
            for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
            try {
              (() => VI.has(this))() || Tp.set(this, ij(gp[0], gp[1]))
            } catch (pp) {
              bj.error("Failed to observe XHR open", pp)
            }
            return pp.apply(this, gp)
          })),
          Op = Tb(Zp, "send", (gp => function() {
            let Zp;
            try {
              const gp = Tp.get(this);
              if (gp && op()) {
                const Tp = jj();
                Zp = () => {
                  this.removeEventListener("loadend", Zp), Uj(pp, gp, this.status, Tp, op)
                }, fO(this, "loadend", Zp)
              }
            } catch (pp) {
              bj.error("Failed to observe XHR send", pp)
            }
            try {
              for (var zp = arguments.length, Op = new Array(zp), Dp = 0; Dp < zp; Dp++) Op[Dp] = arguments[Dp];
              return gp.apply(this, Op)
            } catch (pp) {
              throw Zp && this.removeEventListener("loadend", Zp), pp
            }
          }));
        return () => {
          zp(), Op()
        }
      },
      vj = new WeakMap,
      Sj = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Rj = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Fj(pp) {
      if (pp) return !0 === pp ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== pp.intent,
        model: !1 !== pp.model
      }
    }

    function Aj(pp, op) {
      return {}.hasOwnProperty.call(pp, op)
    }

    function yj(pp, op) {
      const gp = Object.create(pp);
      return op && Object.defineProperty(gp, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: op
      }), gp
    }

    function sj(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!sg(pp)) return;
      const Zp = pp.trim();
      return Zp ? (gp ? function(pp, op) {
        return function(pp) {
          return pp.length >= 10240 && (kz.test(pp) || function(pp) {
            const op = Xz.exec(pp);
            if (!op) return !1;
            let gp;
            try {
              gp = decodeURIComponent(pp.slice(op[0].length))
            } catch (pp) {
              return !1
            }
            return mz.test(gp.replace(/[\r\n]/g, ""))
          }(pp) || nz.test(pp) && Mz.test(pp))
        }(pp) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(pp, op, gp) {
          const Zp = 4 * gp.maxStringLength;
          if (pp.length > Zp) {
            const Tp = op(pp.slice(0, function(pp, op) {
              let gp = op;
              for (; gp > 0 && !wz.test(pp[gp - 1]);) gp--;
              return gp
            }(pp, Zp)));
            if (Tp.length >= 2 * gp.maxStringLength) return Tp + gp.truncationSuffix
          }
          return op(pp)
        }(pp, (pp => function(pp) {
          return IO(pp, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(pp) {
          let op = pp.replace(Ez, " ");
          return op = op.replace(hz, Lz), op = op.replace(tz, Lz), op = op.replace(ez, `$1${Lz}`), op = op.replace(Kz, jO), op = op.replace(fz, Lz), op = op.replace(pO, `$1${Lz}`), op = op.replace(oO, `$1${Lz}`), op
        }(lO(pp)))), op)
      }(Zp, Rj) : Zp).slice(0, op) : void 0
    }

    function Jj(pp) {
      try {
        return Fg(pp) && !0 === pp.isError
      } catch (pp) {
        return !1
      }
    }
    const Lj = {
        featureFlags: class extends xb {
          constructor(pp) {
            const op = new Eb(pp.config, pp._shouldDisableFlags());
            super(op), this.name = Vl, this._instance = pp, this._mutableConfigSource = op
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(pp, op) {
            this._mutableConfigSource.update(pp, op), this._onConfigUpdated()
          }
        }
      },
      kj = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var pp;
            return !!(null === (pp = this._lazyLoadedSessionRecording) || void 0 === pp ? void 0 : pp.isStarted)
          }
          get status() {
            var pp, op;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (pp = null === (op = this._lazyLoadedSessionRecording) || void 0 === op ? void 0 : op.status) && void 0 !== pp ? pp : this._recordingStatus
          }
          constructor(pp) {
            if (this._instance = pp, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = lb, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var pp, op;
                if (!(null == gg ? void 0 : gg.visibilityState) || "visible" === gg.visibilityState) return !0;
                const gp = null == No || null === (pp = No.performance) || void 0 === pp || null === (op = pp.getEntriesByType) || void 0 === op ? void 0 : op.call(pp, "visibility-state");
                return !(null == gp ? void 0 : gp.length) || gp.some((pp => "visible" === pp.name))
              })(), this._onVisibilityChange = () => {
                var pp, op;
                "visible" === (null == gg ? void 0 : gg.visibilityState) && (this._documentWasEverVisible = !0, null === (pp = this._lazyLoadedSessionRecording) || void 0 === pp || null === (op = pp.setDocumentWasEverVisible) || void 0 === op || op.call(pp, !0))
              }, !this._instance.sessionManager) throw jb.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == gg ? void 0 : gg.addEventListener) && fO(gg, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: pp = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var op;
            this._sessionRecordingDisposed = !0, null == gg || null === (op = gg.removeEventListener) || void 0 === op || op.call(gg, "visibilitychange", this._onVisibilityChange), pp ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var pp;
            const op = !!(null === (pp = this._instance.get_property("$session_recording_remote_config")) || void 0 === pp ? void 0 : pp.enabled),
              gp = !this._config.disable_session_recording,
              Zp = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return No && op && gp && !Zp
          }
          startIfEnabledOrStop(pp) {
            var op;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (op = this._lazyLoadedSessionRecording) || void 0 === op ? void 0 : op.isStarted)) return;
            const gp = !yg(Object.assign) && !yg(Array.from);
            this._isRecordingEnabled && gp ? (this._lazyLoadAndStart(pp), jb.info("starting")) : (this._recordingStatus = lb, this.stopRecording())
          }
          _lazyLoadAndStart(pp) {
            var op, gp;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = bb), (null == Ig || null === (op = Ig.__PosthogExtensions__) || void 0 === op || null === (op = op.rrweb) || void 0 === op ? void 0 : op.record) && (null === (gp = Ig.__PosthogExtensions__) || void 0 === gp ? void 0 : gp.initSessionRecording)) this._onScriptLoaded(pp);
              else {
                var Zp, Tp;
                const op = this._instance.sessionManager;
                null === (Zp = Ig.__PosthogExtensions__) || void 0 === Zp || null === (Tp = Zp.loadExternalDependency) || void 0 === Tp || Tp.call(Zp, this._instance, this._scriptName, (gp => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === op) return gp ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), jb.error("could not load recorder", gp)) : void this._onScriptLoaded(pp);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var pp, op;
            null === (pp = this._persistFlagsOnSessionListener) || void 0 === pp || pp.call(this), this._persistFlagsOnSessionListener = void 0, null === (op = this._lazyLoadedSessionRecording) || void 0 === op || op.stop()
          }
          _discardRecording() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var op, gp;
            null === (op = this._persistFlagsOnSessionListener) || void 0 === op || op.call(this), this._persistFlagsOnSessionListener = void 0, null === (gp = this._lazyLoadedSessionRecording) || void 0 === gp || gp.discard({
              discardProducerEvents: pp
            })
          }
          _resetSampling() {
            var pp, op;
            null === (pp = this._persistence) || void 0 === pp || pp.unregister("$session_is_sampled"), null === (op = this._persistence) || void 0 === op || op.unregister("$replay_sample_rate")
          }
          _validateSampleRate(pp, op) {
            if (kg(pp)) return null;
            const gp = Mg(pp) ? pp : parseFloat(pp);
            return "number" != typeof(Zp = gp) || !Number.isFinite(Zp) || 0 > Zp || Zp > 1 ? (jb.warn(`${op} must be between 0 and 1. Ignoring invalid value:`, pp), null) : gp;
            var Zp
          }
          _persistRemoteConfig(pp) {
            if (this._persistence) {
              var op, gp;
              const Zp = this._persistence,
                Tp = () => {
                  var op;
                  const gp = !1 === pp.sessionRecording ? void 0 : pp.sessionRecording,
                    Tp = this._validateSampleRate(null === (op = this._config.session_recording) || void 0 === op ? void 0 : op.sampleRate, "session_recording.sampleRate"),
                    zp = this._validateSampleRate(null == gp ? void 0 : gp.sampleRate, "remote config sampleRate"),
                    Op = null != Tp ? Tp : zp;
                  kg(Op) && this._resetSampling();
                  const Dp = null == gp ? void 0 : gp.minimumDurationMilliseconds;
                  Zp.register({
                    [Qp]: vT(vT({
                      cache_timestamp: Date.now(),
                      enabled: !!gp
                    }, gp), {}, {
                      networkPayloadCapture: vT({
                        capturePerformance: pp.capturePerformance
                      }, null == gp ? void 0 : gp.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == gp ? void 0 : gp.recordCanvas,
                        fps: null == gp ? void 0 : gp.canvasFps,
                        quality: null == gp ? void 0 : gp.canvasQuality
                      },
                      sampleRate: Op,
                      minimumDurationMilliseconds: yg(Dp) ? null : Dp,
                      endpoint: null == gp ? void 0 : gp.endpoint,
                      triggerMatchType: null == gp ? void 0 : gp.triggerMatchType,
                      masking: null == gp ? void 0 : gp.masking,
                      urlTriggers: null == gp ? void 0 : gp.urlTriggers,
                      version: null == gp ? void 0 : gp.version,
                      triggerGroups: null == gp ? void 0 : gp.triggerGroups
                    })
                  })
                };
              Tp(), null === (op = this._persistFlagsOnSessionListener) || void 0 === op || op.call(this), this._persistFlagsOnSessionListener = null === (gp = this._instance.sessionManager) || void 0 === gp ? void 0 : gp.onSessionId(Tp)
            }
          }
          onRemoteConfig(pp) {
            const op = pp.ok ? pp.config : void 0;
            return op && "sessionRecording" in op ? !1 === op.sessionRecording ? (this._persistRemoteConfig(op), void this._discardRecording()) : (this._persistRemoteConfig(op), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Xo]: !0
            }), jb.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var gp;
            (null === (gp = this._lazyLoadedSessionRecording) || void 0 === gp ? void 0 : gp.log) ? this._lazyLoadedSessionRecording.log(pp, op): jb.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var pp, op;
            const gp = null === (pp = this._instance) || void 0 === pp || null === (pp = pp.persistence) || void 0 === pp ? void 0 : pp.get_property(Qp);
            return (null == gp || null === (op = gp.scriptConfig) || void 0 === op ? void 0 : op.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const pp = this._instance.get_property(Qp);
            if (!pp) return !1;
            let op;
            try {
              op = "object" == typeof pp ? pp : JSON.parse(pp)
            } catch (pp) {
              return jb.warn("persisted remote config for session recording is invalid and will be ignored", pp), !1
            }
            return !kg(op.cache_timestamp) && 36e5 >= Date.now() - op.cache_timestamp
          }
          _onScriptLoaded(pp) {
            var op, gp, Zp;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (op = Ig.__PosthogExtensions__) || void 0 === op ? void 0 : op.initSessionRecording)) return jb.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [no]: !0
              });
              var Tp;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Tp = Ig.__PosthogExtensions__) || void 0 === Tp ? void 0 : Tp.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", jb.info("persisted remote config is stale, requesting fresh config before starting"), void new PB(this._instance).load()
              }
              this._recordingStatus = bb, null === (gp = (Zp = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === gp || gp.call(Zp, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(pp)
            } else this._recordingStatus = lb
          }
          onRRwebEmit(pp) {
            var op, gp;
            null === (op = this._lazyLoadedSessionRecording) || void 0 === op || null === (gp = op.onRRwebEmit) || void 0 === gp || gp.call(op, pp)
          }
          overrideLinkedFlag() {
            var pp, op;
            this._lazyLoadedSessionRecording || null === (op = this._persistence) || void 0 === op || op.register({
              $replay_override_linked_flag: !0
            }), null === (pp = this._lazyLoadedSessionRecording) || void 0 === pp || pp.overrideLinkedFlag()
          }
          overrideSampling() {
            var pp, op;
            this._lazyLoadedSessionRecording || null === (op = this._persistence) || void 0 === op || op.register({
              $replay_override_sampling: !0
            }), null === (pp = this._lazyLoadedSessionRecording) || void 0 === pp || pp.overrideSampling()
          }
          overrideTrigger(pp) {
            var op, gp;
            this._lazyLoadedSessionRecording || null === (gp = this._persistence) || void 0 === gp || gp.register({
              ["url" === pp ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (op = this._lazyLoadedSessionRecording) || void 0 === op || op.overrideTrigger(pp)
          }
          get sdkDebugProperties() {
            var pp;
            const op = {};
            for (const Zp of qb) {
              var gp;
              const pp = null === (gp = this._instance.sessionPersistence) || void 0 === gp ? void 0 : gp.get_property(Zp);
              yg(pp) || (op[Zp] = pp)
            }
            return vT(vT({}, op), (null === (pp = this._lazyLoadedSessionRecording) || void 0 === pp ? void 0 : pp.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(pp, op) {
            var gp;
            return !!(null === (gp = this._lazyLoadedSessionRecording) || void 0 === gp ? void 0 : gp.tryAddCustomEvent(pp, op))
          }
          flushBeforeIdentityReset() {
            var pp, op;
            null === (pp = this._lazyLoadedSessionRecording) || void 0 === pp || null === (op = pp.flushBeforeIdentityReset) || void 0 === op || op.call(pp)
          }
        }
      },
      Mj = {
        autocapture: class extends Nl {
          constructor(pp) {
            super(new pb(pp)), this.instance = pp
          }
        },
        historyAutocapture: class {
          constructor(pp) {
            this._isFlushingPageview = !1, this._instance = pp, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const pp = this._getCaptureOptions();
            return !!(pp.path || pp.search || this._shouldCaptureHashChanges(pp))
          }
          startIfEnabled() {
            this.isEnabled && (wO.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, wO.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            No && No.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(pp) {
            var op;
            if (!No || (null === (op = No.history[pp]) || void 0 === op ? void 0 : op.__posthog_wrapped__)) return;
            const gp = this;
            Tb(No.history, pp, (op => function(Zp, Tp, zp) {
              var Op;
              gp._isUrlChanging(zp) && gp._flushPendingPageview(), op.call(this, Zp, Tp, zp), gp._capturePageview(pp, !gp._isFlushingPageview && "popstate" !== (null == No || null === (Op = No.event) || void 0 === Op ? void 0 : Op.type))
            }))
          }
          _getCurrentLocation() {
            const pp = null == No ? void 0 : No.location;
            if (null == pp ? void 0 : pp.pathname) return {
              pathname: pp.pathname,
              search: pp.search,
              hash: pp.hash
            }
          }
          _getCaptureOptions() {
            const pp = this._instance.config.capture_pageview;
            return "history_change" === pp ? {
              path: !0
            } : Fg(pp) ? pp : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(pp) {
            const op = this._getCaptureOptions(),
              gp = this._lastLocation;
            return !(!gp || !(op.path && pp.pathname !== gp.pathname || op.search && pp.search !== gp.search || this._shouldCaptureHashChanges(op) && pp.hash !== gp.hash))
          }
          _capturePageview(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              op || this._flushPendingPageview();
              const gp = this._getCurrentLocation();
              if (!gp) return;
              if (this._hasLocationChanged(gp)) {
                const gp = () => this._instance.capture(to, {
                  navigation_type: pp
                });
                op ? (this._pendingPageview = gp, Promise.resolve().then((() => this._flushPendingPageview()))) : gp()
              }
              this._lastLocation = gp
            } catch (op) {
              wO.error(`Error capturing ${pp} pageview`, op)
            }
          }
          _isUrlChanging(pp) {
            var op, gp;
            return !(kg(pp) || !No) && (null === (op = Pa(String(pp))) || void 0 === op ? void 0 : op.href) !== (null === (gp = No.location) || void 0 === gp ? void 0 : gp.href)
          }
          _flushPendingPageview() {
            const pp = this._pendingPageview;
            if (pp) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                pp()
              } catch (pp) {
                wO.error("Error capturing deferred pageview", pp)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const pp = () => {
              this._capturePageview("popstate")
            };
            fO(No, "popstate", pp), this._popstateListener = () => {
              No && No.removeEventListener("popstate", pp)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const pp = () => {
              this._capturePageview("hashchange")
            };
            fO(No, "hashchange", pp), this._hashchangeListener = () => {
              No && No.removeEventListener("hashchange", pp)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(pp) {
            var op;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = pp, this._enabledServerSide = !!(null === (op = this.instance.persistence) || void 0 === op ? void 0 : op.props[mp]), this.rageclicks = new hl(pp.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let pp = 5e3;
            return Fg(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (pp = this._config.capture_heatmaps.flush_interval_milliseconds), pp
          }
          get isEnabled() {
            return kg(this._config.capture_heatmaps) ? kg(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Cb.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var pp;
              clearInterval(null !== (pp = this._flushInterval) && void 0 !== pp ? pp : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(pp) {
            if (!pp.ok) return;
            const op = pp.config;
            if (!("heatmaps" in op)) return;
            const gp = !!op.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [mp]: gp
            }), this._enabledServerSide = gp, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const pp = this._buffer;
            return this._buffer = void 0, pp
          }
          _onDeadClick(pp) {
            ib(pp.originalEvent) && this._onClick(pp.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == gg ? void 0 : gg.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            No && gg && (this._flushHandler = this._flush.bind(this), fO(No, ho, this._flushHandler), this._onClickHandler = pp => this._onClick(pp || (null == No ? void 0 : No.event)), fO(gg, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = pp => this._onMouseMove(pp || (null == No ? void 0 : No.event)), fO(gg, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Ra(this.instance, va, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), fO(gg, vp, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var pp;
            No && gg && (this._flushHandler && No.removeEventListener(ho, this._flushHandler), this._onClickHandler && gg.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && gg.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && gg.removeEventListener(vp, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (pp = this._deadClicksCapture) || void 0 === pp || pp.stop(), this._initialized = !1)
          }
          _getProperties(pp, op) {
            const gp = this.instance.scrollManager.scrollY(),
              Zp = this.instance.scrollManager.scrollX(),
              Tp = this.instance.scrollManager.scrollElement(),
              zp = function(pp, op, gp) {
                let Zp = pp;
                for (; Zp && kD(Zp) && !MD(Zp, "body");) {
                  if (Zp === gp) return !1;
                  let Dp;
                  try {
                    var Tp, zp, Op;
                    Dp = null === (Tp = null !== (zp = null === (Op = Zp.ownerDocument) || void 0 === Op ? void 0 : Op.defaultView) && void 0 !== zp ? zp : No) || void 0 === Tp ? void 0 : Tp.getComputedStyle(Zp).position
                  } catch (pp) {
                    return !1
                  }
                  if (Cg(op, Dp)) return !0;
                  Zp = xD(Zp)
                }
                return !1
              }(PD(pp), ["fixed", "sticky"], Tp);
            return {
              x: pp.clientX + (zp ? 0 : Zp),
              y: pp.clientY + (zp ? 0 : gp),
              target_fixed: zp,
              type: op
            }
          }
          _onClick(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var gp;
            if (LD(pp.target) || !ib(pp)) return;
            const Zp = this._getProperties(pp, op);
            (null === (gp = this.rageclicks) || void 0 === gp ? void 0 : gp.isRageClick(pp.clientX, pp.clientY, (new Date).getTime())) && Za(PD(pp), this.instance.config.rageclick) && this._capture(vT(vT({}, Zp), {}, {
              type: "rageclick"
            })), this._capture(Zp)
          }
          _onMouseMove(pp) {
            !LD(pp.target) && ib(pp) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(pp, "mousemove"))
            }), 500))
          }
          _capture(pp) {
            if (!No) return;
            const op = this._config.disable_capture_url_hashes ? jT(No.location.href) : No.location.href,
              gp = this._config.custom_personal_data_properties,
              Zp = this._config.mask_personal_data_properties ? [...xa, ...gp || []] : [],
              Tp = ua(op, Zp, Ea);
            this._buffer = this._buffer || {}, this._buffer[Tp] || (this._buffer[Tp] = []), this._buffer[Tp].push(pp)
          }
          _flush() {
            this._buffer && !Ag(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Ra,
        webVitalsAutocapture: class {
          constructor(pp) {
            var op;
            this._instance = pp, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", vT({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((pp, op) => vT(vT({}, pp), {}, {
                [`$web_vitals_${op.name}_event`]: vT({}, op),
                [`$web_vitals_${op.name}_value`]: op.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = pp => {
              var op;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, kg(null == pp ? void 0 : pp.name) || kg(null == pp ? void 0 : pp.value)) return void Ob.error("Invalid metric received", pp);
              const gp = "string" == typeof pp.navigationURL ? pp.navigationURL : void 0,
                Zp = this._maskedURL(gp);
              if (yg(Zp)) return;
              const Tp = Mg(pp.navigationId) || "string" == typeof pp.navigationId ? `navigation:${pp.navigationId}` : `url:${Zp}`;
              if (this._maxAllowedValue && pp.value >= this._maxAllowedValue) return void Ob.error("Ignoring metric with value >= " + this._maxAllowedValue, pp);
              this._buffer.navigationKey !== Tp && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), yg(this._buffer.navigationKey) && (this._buffer.navigationKey = Tp, this._buffer.url = Zp), this._buffer.firstMetricTimestamp = yg(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const zp = null === (op = this._instance.sessionManager) || void 0 === op ? void 0 : op.checkAndGetSessionAndWindowId(!0),
                Op = vT(vT(vT({}, pp), gp ? {
                  navigationURL: Zp
                } : {}), {}, {
                  $current_url: Zp,
                  timestamp: Date.now()
                });
              if (delete Op.entries, Fg(pp.attribution) && this.attributionMetrics.indexOf(pp.name) > -1) {
                const op = {};
                for (const gp of Ib) {
                  const Zp = "url" === gp && "string" == typeof pp.attribution[gp] ? this._maskedURL(pp.attribution[gp]) : pp.attribution[gp];
                  yg(Zp) || (op[gp] = Zp)
                }
                Op.attribution = op
              } else delete Op.attribution;
              yg(zp) || (Op.$session_id = zp.sessionId, Op.$window_id = zp.windowId), this._buffer.metrics.push(Op), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let pp, op, gp, Zp, Tp = !1;
              const zp = Ig.__PosthogExtensions__,
                Op = null == zp ? void 0 : zp.postHogWebVitalsCallbacksByFlavor,
                Dp = (null == Op ? void 0 : Op[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && yg(Op) ? null == zp ? void 0 : zp.postHogWebVitalsCallbacks : void 0);
              if (!yg(Dp)) {
                const zp = Dp.withoutAttribution,
                  Op = this.attributionMetrics;
                Tp = !yg(zp), pp = Op.indexOf("LCP") > -1 ? Dp.onLCP : (null == zp ? void 0 : zp.onLCP) || Dp.onLCP, op = Op.indexOf("CLS") > -1 ? Dp.onCLS : (null == zp ? void 0 : zp.onCLS) || Dp.onCLS, gp = Op.indexOf("FCP") > -1 ? Dp.onFCP : (null == zp ? void 0 : zp.onFCP) || Dp.onFCP, Zp = Op.indexOf("INP") > -1 ? Dp.onINP : (null == zp ? void 0 : zp.onINP) || Dp.onINP
              }
              if (!(pp && op && gp && Zp)) return void Ob.error("web vitals callbacks not loaded - not starting");
              const ap = {
                  reportSoftNavs: this.useSoftNavs
                },
                Bp = Tp && this.attributionMetrics.indexOf("INP") > -1 ? vT(vT({}, ap), {}, {
                  includeProcessedEventEntries: !1
                }) : ap;
              this.allowedMetrics.indexOf("LCP") > -1 && pp(this._addToBuffer.bind(this), ap), this.allowedMetrics.indexOf("CLS") > -1 && op(this._addToBuffer.bind(this), ap), this.allowedMetrics.indexOf("FCP") > -1 && gp(this._addToBuffer.bind(this), ap), this.allowedMetrics.indexOf("INP") > -1 && Zp(this._addToBuffer.bind(this), Bp), this._initialized = !0
            }, this._enabledServerSide = !!(null === (op = this._instance.persistence) || void 0 === op ? void 0 : op.props[wp]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var pp, op;
            const gp = Fg(this._perfConfig) ? null === (pp = this._perfConfig) || void 0 === pp ? void 0 : pp.web_vitals_allowed_metrics : void 0;
            return kg(gp) ? (null === (op = this._instance.persistence) || void 0 === op ? void 0 : op.props.$web_vitals_allowed_metrics) || ab : gp
          }
          get flushToCaptureTimeoutMs() {
            return (Fg(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const pp = Fg(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Xg(pp) ? pp ? ab : [] : Sg(pp) ? pp : Bb
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const pp = Fg(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != pp && pp
          }
          get _maxAllowedValue() {
            const pp = Fg(this._perfConfig) && Mg(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Db;
            return pp > 0 && 6e4 >= pp ? Db : pp
          }
          get isEnabled() {
            const pp = null == Zg ? void 0 : Zg.protocol;
            if ("http:" !== pp && "https:" !== pp) return Ob.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const op = Fg(this._perfConfig) ? this._perfConfig.web_vitals : Xg(this._perfConfig) ? this._perfConfig : void 0;
            return Xg(op) ? op : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Ob.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(pp) {
            if (!pp.ok) return;
            const op = pp.config;
            if (!("capturePerformance" in op)) return;
            const gp = Fg(op.capturePerformance) && !!op.capturePerformance.web_vitals,
              Zp = Fg(op.capturePerformance) ? op.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [wp]: gp
            }), this._instance.persistence.register({
              [xp]: Zp
            })), this._enabledServerSide = gp, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(pp) {
            var op;
            const gp = Ig.__PosthogExtensions__,
              Zp = this._callbackFlavor,
              Tp = null == gp ? void 0 : gp.postHogWebVitalsCallbacksByFlavor;
            (null == Tp ? void 0 : Tp[Zp]) || "web-vitals" === Zp && yg(Tp) && (null == gp ? void 0 : gp.postHogWebVitalsCallbacks) ? pp() : null == gp || null === (op = gp.loadExternalDependency) || void 0 === op || op.call(gp, this._instance, Zp, (op => {
              op ? Ob.error("failed to load script", op) : pp()
            }))
          }
          _maskedURL(pp) {
            const op = pp || (null == No ? void 0 : No.location.href);
            if (!op) return void Ob.error("Could not determine current URL");
            const gp = this._instance.config.disable_capture_url_hashes ? jT(op) : op,
              Zp = this._instance.config.custom_personal_data_properties,
              Tp = this._instance.config.mask_personal_data_properties ? [...xa, ...Zp || []] : [];
            return ua(gp, Tp, Ea)
          }
        }
      },
      nj = {
        exceptionObserver: class {
          constructor(pp) {
            var op;
            this._startCapturing = () => {
              var pp;
              if (!No || !this.isEnabled || !(null === (pp = Ig.__PosthogExtensions__) || void 0 === pp ? void 0 : pp.errorWrappingFunctions)) return;
              const op = Ig.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                gp = Ig.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Zp = Ig.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = op(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = gp(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Zp(this.captureException.bind(this)))
              } catch (pp) {
                ob.error("failed to start", pp), this._stopCapturing()
              }
            }, this._instance = pp, this._remoteEnabled = !!(null === (op = this._instance.persistence) || void 0 === op ? void 0 : op.props[Wp]), this._rateLimiter = new Kg(vT(vT({}, function() {
              let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var op, gp, Zp, Tp;
              return {
                refillRate: null !== (op = null !== (gp = pp.exceptionRateLimiterRefillRate) && void 0 !== gp ? gp : pp.__exceptionRateLimiterRefillRate) && void 0 !== op ? op : 1,
                bucketSize: null !== (Zp = null !== (Tp = pp.exceptionRateLimiterBucketSize) && void 0 !== Tp ? Tp : pp.__exceptionRateLimiterBucketSize) && void 0 !== Zp ? Zp : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: ob
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const pp = this._instance.config.capture_exceptions;
            let op = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Fg(pp) ? op = vT(vT({}, op), pp) : (yg(pp) ? this._remoteEnabled : pp) && (op = vT(vT({}, op), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), op
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (ob.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(pp) {
            var op, gp, Zp;
            (null === (op = Ig.__PosthogExtensions__) || void 0 === op ? void 0 : op.errorWrappingFunctions) ? pp(): null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (Zp = gp.loadExternalDependency) || void 0 === Zp || Zp.call(gp, this._instance, "exception-autocapture", (op => {
              if (op) return ob.error("failed to load script", op);
              pp()
            }))
          }
          _stopCapturing() {
            var pp, op, gp;
            null === (pp = this._unwrapOnError) || void 0 === pp || pp.call(this), this._unwrapOnError = void 0, null === (op = this._unwrapUnhandledRejection) || void 0 === op || op.call(this), this._unwrapUnhandledRejection = void 0, null === (gp = this._unwrapConsoleError) || void 0 === gp || gp.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(pp) {
            if (!pp.ok) return;
            const op = pp.config;
            "autocaptureExceptions" in op && (this._remoteEnabled = !!op.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Wp]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(pp) {
            try {
              var op, gp, Zp;
              const Tp = null !== (op = null == pp || null === (gp = pp.$exception_list) || void 0 === gp || null === (gp = gp[0]) || void 0 === gp ? void 0 : gp.type) && void 0 !== op ? op : "Exception";
              if (this._rateLimiter.consumeRateLimit(Tp)) return void ob.info("Skipping exception capture because of client rate limiting.", {
                exception: Tp
              });
              null === (Zp = this._instance.exceptions) || void 0 === Zp || Zp.sendExceptionEvent(pp)
            } catch (pp) {}
          }
        },
        exceptions: class {
          constructor(pp) {
            var op, gp;
            this._suppressionRules = [], this._errorPropertiesBuilder = new JT([new fT, new Dz, new NT, new KT, new zz, new Tz, new oz, new Oz], function(pp) {
              for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
              return function(op) {
                let Zp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Tp = [],
                  zp = op.split("\n"),
                  Op = Math.min(zp.length, Zp + 1e3),
                  Dp = [];
                for (let Ip = Zp; Op > Ip; Ip++) {
                  const op = zp[Ip];
                  if (op.length > 1024) continue;
                  const Zp = uT.test(op) ? op.replace(uT, "$1") : op;
                  if (!Zp.match(/\S*Error: /)) {
                    for (const op of gp) {
                      const gp = op(Zp, pp);
                      if (gp) {
                        Tp.push(gp);
                        const pp = xT(Tp);
                        if (pp) {
                          for (let op = Dp.length - 1; op >= 0; op--) {
                            const gp = Dp[op];
                            if (pp.start >= gp.start + gp.length) break;
                            Dp.pop()
                          }
                          Dp.push(pp)
                        }
                        break
                      }
                    }
                    if (tT(Tp, Dp) >= 50) break
                  }
                }
                const ap = [...Dp].sort(((pp, op) => op.start - pp.start)),
                  Bp = ap[ap.length - 1];
                if (Bp) {
                  const pp = ET(Tp, Bp);
                  Tp.splice(Bp.start - pp, pp);
                  for (const op of ap) op.start -= pp
                }
                for (const pp of ap) QT(Tp, pp);
                return Dp.some((pp => 0 === pp.start && Tp.length === pp.length)) && function(pp) {
                    const op = pp.map((pp => `${pp.function}|${pp.filename}|${pp.lineno}|${pp.colno}|${pp.module}`));
                    let gp = 0;
                    for (let Zp = 1; op.length > Zp; Zp++) eT(op, Zp, gp) && (gp = Zp);
                    pp.push(...pp.splice(0, gp))
                  }(Tp),
                  function(pp) {
                    if (!pp.length) return [];
                    const op = Array.from(pp);
                    return op.reverse(), op.slice(0, 50).map((pp => {
                      return vT(vT({}, pp), {}, {
                        filename: pp.filename || (gp = op, gp[gp.length - 1] || {}).filename,
                        function: pp.function || "?"
                      });
                      var gp
                    }))
                  }(Tp)
              }
            }("web:javascript", GT, HT)), this._instance = pp, this._suppressionRules = null !== (op = null === (gp = this._instance.persistence) || void 0 === gp ? void 0 : gp.get_property("$error_tracking_suppression_rules")) && void 0 !== op ? op : [], this._exceptionStepsConfig = bz(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new jz(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = bz(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(pp) {
            var op, gp, Zp;
            if (!pp.ok) return;
            const Tp = pp.config;
            if (!("errorTracking" in Tp)) return;
            const zp = null !== (op = null === (gp = Tp.errorTracking) || void 0 === gp ? void 0 : gp.suppressionRules) && void 0 !== op ? op : [],
              Op = null === (Zp = Tp.errorTracking) || void 0 === Zp ? void 0 : Zp.captureExtensionExceptions;
            this._suppressionRules = zp, this._instance.persistence && this._instance.persistence.register({
              [cp]: this._suppressionRules,
              [Gp]: Op
            })
          }
          get _captureExtensionExceptions() {
            var pp;
            const op = !!this._instance.get_property(Gp),
              gp = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (pp = null != gp ? gp : op) && void 0 !== pp && pp
          }
          buildProperties(pp, op) {
            return this._errorPropertiesBuilder.buildFromUnknown(pp, {
              syntheticException: null == op ? void 0 : op.syntheticException,
              mechanism: {
                handled: null == op ? void 0 : op.handled
              }
            })
          }
          addExceptionStep(pp, op) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!sg(pp) || 0 === pp.trim().length) return void tb.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: gp,
                droppedKeys: Zp
              } = function(pp) {
                if (!pp) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const op = [];
                return {
                  sanitizedProperties: Object.keys(pp).reduce(((gp, Zp) => Iz.has(Zp) ? (op.push(Zp), gp) : (gp[Zp] = pp[Zp], gp)), {}),
                  droppedKeys: op
                }
              }(this._coerceExceptionStepProperties(op));
              Zp.length > 0 && tb.warn("Ignoring reserved exception step fields", {
                droppedKeys: Zp
              }), this._exceptionStepsBuffer.add(vT({
                [az]: pp,
                [Bz]: (new Date).toISOString()
              }, gp))
            } catch (pp) {
              tb.error("Failed to add exception step. Ignoring breadcrumb.", pp)
            }
          }
          sendExceptionEvent(pp) {
            try {
              const op = pp.$exception_list;
              if (this._isExceptionList(op)) {
                if (this._matchesSuppressionRule(op)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void tb.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(op)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void tb.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(op)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void tb.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(op)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void tb.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const gp = this._exceptionStepsConfig.enabled && kg(pp.$exception_steps) ? this._addBufferedExceptionSteps(pp) : pp,
                Zp = function() {
                  if ("u" > typeof process) {
                    var pp;
                    const op = null === (pp = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === pp ? void 0 : pp.trim();
                    if (op) return op
                  }
                  const op = globalThis._posthogReleaseId;
                  return "string" == typeof op && op.length > 0 ? op : void 0
                }();
              Zp && (gp.$release_id = Zp);
              try {
                const pp = this._instance.capture("$exception", gp, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return pp && this._exceptionStepsBuffer.clear(), pp
              } catch (pp) {
                return hb(pp) || tb.error("Failed to capture exception event. Dropping this exception.", pp), void this._exceptionStepsBuffer.clear()
              }
            } catch (pp) {
              return void(hb(pp) || tb.error("Failed to process exception event. Ignoring this exception.", pp))
            }
          }
          _addBufferedExceptionSteps(pp) {
            try {
              const op = this._exceptionStepsBuffer.getAttachable();
              return 0 === op.length ? pp : vT(vT({}, pp), {}, {
                $exception_steps: op
              })
            } catch (Tp) {
              return tb.error("Failed to read buffered exception steps. Capturing exception without steps.", Tp), pp
            }
          }
          _addDroppedExceptionStep(pp) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [az]: pp,
              [Bz]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(pp) {
            return Fg(pp) ? vT({}, pp) : {}
          }
          _getExceptionStepsConfig() {
            var pp, op;
            return null !== (pp = null === (op = this._instance.config.error_tracking) || void 0 === op ? void 0 : op.exception_steps) && void 0 !== pp ? pp : {}
          }
          _matchesSuppressionRule(pp) {
            if (0 === pp.length) return !1;
            try {
              const op = pp.reduce(((pp, op) => {
                let {
                  type: gp,
                  value: Zp
                } = op;
                return sg(gp) && gp.length > 0 && pp.$exception_types.push(gp), sg(Zp) && Zp.length > 0 && pp.$exception_values.push(Zp), pp
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((pp => {
                const gp = pp.values.map((pp => {
                  const gp = Tl[pp.operator],
                    Zp = op[pp.key];
                  if (!gp || !Zp) return !1;
                  const Tp = Sg(pp.value) ? pp.value : [pp.value];
                  return Tp.length > 0 && gp(Tp, Zp)
                }));
                return "OR" === pp.type ? gp.some(Boolean) : gp.every(Boolean)
              }))
            } catch (pp) {
              return tb.warn("Failed to evaluate suppression rules. Capturing the exception.", pp), !1
            }
          }
          _isExtensionException(pp) {
            const op = pp.flatMap((pp => {
                var op, gp;
                return null !== (op = null === (gp = pp.stacktrace) || void 0 === gp ? void 0 : gp.frames) && void 0 !== op ? op : []
              })),
              gp = op.filter((pp => {
                let {
                  filename: op
                } = pp;
                return !!op && Kb.some((pp => op.startsWith(pp)))
              }));
            return 0 !== gp.length && (!gp.every((pp => {
              let {
                filename: op
              } = pp;
              return !!op && op.startsWith(eb)
            })) || pp.some((pp => {
              let {
                type: op,
                value: gp
              } = pp;
              return "NoResponse" === op || sg(gp) && fb.some((pp => {
                let {
                  value: op,
                  exact: Zp
                } = pp;
                return Zp ? gp === op : gp.includes(op)
              }))
            })) && !op.some((pp => {
              let {
                in_app: op,
                filename: gp
              } = pp;
              return op && !(null == gp ? void 0 : gp.startsWith(eb))
            })))
          }
          _isInjectedBrowserScriptException(pp) {
            return pp.some((pp => {
              let {
                value: op
              } = pp;
              return sg(op) && Nb.some((pp => op.includes(pp)))
            }))
          }
          _isPostHogException(pp) {
            if (pp.length > 0) {
              var op, gp, Zp, Tp;
              const zp = null !== (op = null === (gp = pp[0].stacktrace) || void 0 === gp ? void 0 : gp.frames) && void 0 !== op ? op : [],
                Op = zp[zp.length - 1];
              return null !== (Zp = null == Op || null === (Tp = Op.filename) || void 0 === Tp ? void 0 : Tp.includes("posthog.com/static")) && void 0 !== Zp && Zp
            }
            return !1
          }
          _isExceptionList(pp) {
            return !kg(pp) && Sg(pp)
          }
        }
      },
      Xj = vT({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(pp) {
            this._productTourManager = null, this._cachedTours = null, this._instance = pp
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(pp) {
            if (!pp.ok) return;
            const op = pp.config;
            if ("productTours" in op) {
              var gp, Zp;
              if (this._persistence && this._persistence.register({
                  [Hp]: !!op.productTours
                }), !rb(this._instance)) return !this._productTourManager && kg(null === (gp = this._persistence) || void 0 === gp ? void 0 : gp.props.ph_product_tours) || Ub.info("product tours disabled; stopping and clearing cached tours"), null === (Zp = this._productTourManager) || void 0 === Zp || Zp.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && rb(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(pp) {
            var op, gp, Zp;
            (null === (op = Ig.__PosthogExtensions__) || void 0 === op ? void 0 : op.generateProductTours) ? pp(): null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (Zp = gp.loadExternalDependency) || void 0 === Zp || Zp.call(gp, this._instance, "product-tours", (op => {
              op ? Ub.error("Could not load product tours script", op) : pp()
            }))
          }
          _startProductTours() {
            var pp;
            !this._productTourManager && (null === (pp = Ig.__PosthogExtensions__) || void 0 === pp ? void 0 : pp.generateProductTours) && (this._productTourManager = Ig.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Sg(this._cachedTours) && !op) return void pp(this._cachedTours, {
              isLoaded: !0
            });
            const gp = this._persistence;
            if (gp) {
              const Zp = gp.props[jo];
              if (Sg(Zp) && !op) return this._cachedTours = Zp, void pp(Zp, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: op => {
                if (!rb(this._instance)) return void pp([], {
                  isLoaded: !0
                });
                const Zp = op.statusCode;
                if (200 !== Zp || !op.json) {
                  const gp = `Product Tours API could not be loaded, status: ${Zp}`;
                  return 0 === Zp ? op.error || Ub.warn(gp) : Ub.error(gp), void pp([], {
                    isLoaded: !1,
                    error: gp
                  })
                }
                const Tp = Sg(op.json.product_tours) ? op.json.product_tours : [];
                this._cachedTours = Tp, gp && gp.register({
                  [jo]: Tp
                }), pp(Tp, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(pp) {
            kg(this._productTourManager) ? pp([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(pp)
          }
          showProductTour(pp) {
            var op;
            null === (op = this._productTourManager) || void 0 === op || op.showTourById(pp)
          }
          previewTour(pp) {
            this._productTourManager ? this._productTourManager.previewTour(pp) : this._loadScript((() => {
              var op;
              this._startProductTours(), null === (op = this._productTourManager) || void 0 === op || op.previewTour(pp)
            }))
          }
          dismissProductTour() {
            var pp;
            null === (pp = this._productTourManager) || void 0 === pp || pp.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var pp;
            null === (pp = this._productTourManager) || void 0 === pp || pp.nextStep()
          }
          previousStep() {
            var pp;
            null === (pp = this._productTourManager) || void 0 === pp || pp.previousStep()
          }
          clearCache() {
            var pp;
            this._cachedTours = null, null === (pp = this._persistence) || void 0 === pp || pp.unregister("ph_product_tours")
          }
          resetTour(pp) {
            var op;
            null === (op = this._productTourManager) || void 0 === op || op.resetTour(pp)
          }
          resetAllTours() {
            var pp;
            null === (pp = this._productTourManager) || void 0 === pp || pp.resetAllTours()
          }
          cancelPendingTour(pp) {
            var op;
            null === (op = this._productTourManager) || void 0 === op || op.cancelPendingTour(pp)
          }
        }
      }, Lj),
      mj = {
        siteApps: class {
          constructor(pp) {
            this._instance = pp, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(pp, op) {
            if (!op) return;
            const gp = this.globalsForEvent(op);
            this._bufferedInvocations.push(gp), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var pp;
            return null === (pp = Ig._POSTHOG_REMOTE_CONFIG) || void 0 === pp || null === (pp = pp[this._instance.config.token]) || void 0 === pp ? void 0 : pp.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const pp = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                pp(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(pp) {
            var op, gp, Zp, Tp, zp, Op, Dp;
            if (!pp) throw new Error("Event payload is required");
            const ap = {},
              Bp = this._instance.get_property("$groups") || [],
              Ip = this._instance.get_property("$stored_group_properties") || {};
            for (const [jp, qp] of Object.entries(Ip)) ap[jp] = {
              id: Bp[jp],
              type: jp,
              properties: qp
            };
            const {
              $set_once: lp,
              $set: bp
            } = pp;
            return {
              event: vT(vT({}, Jz(pp, db)), {}, {
                properties: vT(vT(vT({}, pp.properties), bp ? {
                  $set: vT(vT({}, null !== (op = null === (gp = pp.properties) || void 0 === gp ? void 0 : gp.$set) && void 0 !== op ? op : {}), bp)
                } : {}), lp ? {
                  $set_once: vT(vT({}, null !== (Zp = null === (Tp = pp.properties) || void 0 === Tp ? void 0 : Tp.$set_once) && void 0 !== Zp ? Zp : {}), lp)
                } : {}),
                elements_chain: null !== (zp = null === (Op = pp.properties) || void 0 === Op ? void 0 : Op.$elements_chain) && void 0 !== zp ? zp : "",
                distinct_id: null === (Dp = pp.properties) || void 0 === Dp ? void 0 : Dp.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: ap
            }
          }
          _prepareElementForSiteApp(pp) {
            var op;
            const gp = null === (op = pp.tagName) || void 0 === op ? void 0 : op.toLowerCase();
            return "style" === gp && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(pp) || (Vb.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === gp && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(pp) || (Vb.error("prepare_external_dependency_script returned null"), null) : pp
          }
          _patchSiteAppElementInsertionMethods() {
            var pp, op, gp, Zp, Tp, zp, Op, Dp;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const ap = null == gg ? void 0 : gg.defaultView,
              Bp = null == ap || null === (pp = ap.Node) || void 0 === pp ? void 0 : pp.prototype;
            if (!ap || !Bp) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Ip = [],
              lp = this,
              bp = new WeakSet,
              jp = (pp, op, gp) => {
                if (!(null == pp ? void 0 : pp[op])) return;
                const Zp = pp[op];
                pp[op] = gp(Zp), Ip.push((() => {
                  pp[op] = Zp
                }))
              },
              qp = pp => {
                if (bp.has(pp)) return pp;
                const op = lp._prepareElementForSiteApp(pp);
                return op && bp.add(op), op
              },
              Cp = pp => pp.map((pp => "string" == typeof pp ? pp : qp(pp))).filter((pp => !Lg(pp)));
            return jp(Bp, "appendChild", (pp => function(op) {
              const gp = qp(op);
              return gp ? pp.call(this, gp) : op
            })), jp(Bp, "insertBefore", (pp => function(op, gp) {
              const Zp = qp(op);
              return Zp ? pp.call(this, Zp, gp) : op
            })), jp(Bp, "replaceChild", (pp => function(op, gp) {
              const Zp = qp(op);
              return Zp ? pp.call(this, Zp, gp) : gp
            })), [null === (op = ap.Element) || void 0 === op ? void 0 : op.prototype, null === (gp = ap.Document) || void 0 === gp ? void 0 : gp.prototype, null === (Zp = ap.DocumentFragment) || void 0 === Zp ? void 0 : Zp.prototype].forEach((pp => {
              jp(pp, "append", (pp => function() {
                for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
                return pp.apply(this, Cp(gp))
              })), jp(pp, "prepend", (pp => function() {
                for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
                return pp.apply(this, Cp(gp))
              }))
            })), [null === (Tp = ap.Element) || void 0 === Tp ? void 0 : Tp.prototype, null === (zp = ap.CharacterData) || void 0 === zp ? void 0 : zp.prototype, null === (Op = ap.DocumentType) || void 0 === Op ? void 0 : Op.prototype].forEach((pp => {
              jp(pp, "before", (pp => function() {
                for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
                return pp.apply(this, Cp(gp))
              })), jp(pp, "after", (pp => function() {
                for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
                return pp.apply(this, Cp(gp))
              })), jp(pp, "replaceWith", (pp => function() {
                for (var op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
                const Tp = Cp(gp);
                return gp.length && !Tp.length ? void 0 : pp.apply(this, Tp)
              }))
            })), jp(null === (Dp = ap.Element) || void 0 === Dp ? void 0 : Dp.prototype, "insertAdjacentElement", (pp => function(op, gp) {
              const Zp = qp(gp);
              return Zp ? pp.call(this, op, Zp) : null
            })), this._restoreSiteAppElementPatches = () => {
              Ip.forEach((pp => pp())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let pp = !1;
            return () => {
              var op;
              pp || (pp = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (op = this._restoreSiteAppElementPatches) || void 0 === op || op.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(pp) {
            let op = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const gp = this._patchSiteAppElementInsertionMethods();
            try {
              const Zp = pp(gp);
              return op && gp(), Zp
            } catch (pp) {
              throw gp(), pp
            }
          }
          setupSiteApp(pp) {
            const op = this.apps[pp.id],
              gp = () => {
                var gp;
                !op.errored && this._bufferedInvocations.length && (Vb.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${pp.id}`), this._bufferedInvocations.forEach((pp => this._runWithPreparedSiteAppElements((() => {
                  var gp;
                  return null === (gp = op.processEvent) || void 0 === gp ? void 0 : gp.call(op, pp)
                })))), op.processedBuffer = !0), Object.values(this.apps).every((pp => pp.processedBuffer || pp.errored)) && (null === (gp = this._stopBuffering) || void 0 === gp || gp.call(this))
              };
            let Zp = !1;
            const Tp = Tp => {
              op.errored = !Tp, op.loaded = !0, Vb.info(`Site app with id ${pp.id} ${Tp?"loaded":"errored"}`), Zp && gp()
            };
            try {
              const {
                processEvent: gp
              } = this._runWithPreparedSiteAppElements((op => pp.init({
                posthog: this._instance,
                callback(pp) {
                  op(), Tp(pp)
                }
              })), !1);
              gp && (op.processEvent = gp), Zp = !0
            } catch (op) {
              Vb.error(vb + pp.id, op), Tp(!1)
            }
            if (Zp && op.loaded) try {
              gp()
            } catch (gp) {
              Vb.error(`Error while processing buffered events PostHog app with config id ${pp.id}`, gp), op.errored = !0
            }
          }
          _setupSiteApps() {
            const pp = this.siteAppLoaders || [];
            for (const op of pp) this.apps[op.id] = {
              id: op.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const op of pp) this.setupSiteApp(op)
          }
          _onCapturedEvent(pp) {
            if (0 === Object.keys(this.apps).length) return;
            const op = this.globalsForEvent(pp);
            for (const gp of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var pp;
                return null === (pp = gp.processEvent) || void 0 === pp ? void 0 : pp.call(gp, op)
              }))
            } catch (op) {
              Vb.error(`Error while processing event ${pp.event} for site app ${gp.id}`, op)
            }
          }
          onRemoteConfig(pp) {
            var op, gp, Zp;
            if (null === (op = this.siteAppLoaders) || void 0 === op ? void 0 : op.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (pp => this._onCapturedEvent(pp)))) : void Vb.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (gp = this._stopBuffering) || void 0 === gp || gp.call(this), !pp.ok) return;
            const Tp = pp.config;
            if (null === (Zp = Tp.siteApps) || void 0 === Zp ? void 0 : Zp.length)
              if (this.isEnabled)
                for (const {
                    id: Dp,
                    url: ap
                  }
                  of Tp.siteApps) {
                  var zp, Op;
                  Ig[`__$$ph_site_app_${Dp}`] = this._instance, null === (zp = Ig.__PosthogExtensions__) || void 0 === zp || null === (Op = zp.loadSiteApp) || void 0 === Op || Op.call(zp, this._instance, ap, (pp => {
                    if (pp) return Vb.error(vb + Dp, pp)
                  }))
                } else Vb.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Wj = {
        tracingHeaders: class {
          constructor(pp) {
            this._instance = pp, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const pp = this._syncHostnamesForPatch();
              var op, gp;
              pp ? (yg(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (op = Ig.__PosthogExtensions__) || void 0 === op || null === (op = op.tracingHeadersPatchFns) || void 0 === op ? void 0 : op._patchXHR(pp, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), yg(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (gp = gp.tracingHeadersPatchFns) || void 0 === gp ? void 0 : gp._patchFetch(pp, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(pp) {
            var op, gp, Zp;
            (null === (op = Ig.__PosthogExtensions__) || void 0 === op ? void 0 : op.tracingHeadersPatchFns) ? pp(): null === (gp = Ig.__PosthogExtensions__) || void 0 === gp || null === (Zp = gp.loadExternalDependency) || void 0 === Zp || Zp.call(gp, this._instance, "tracing-headers", (op => {
              if (op) return zb.error("failed to load script", op);
              pp()
            }))
          }
          _getConfiguredHostnames() {
            var pp, op;
            return null !== (pp = null !== (op = this._instance.config.tracing_headers) && void 0 !== op ? op : this._instance.config.addTracingHeaders) && void 0 !== pp ? pp : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const pp = this._getConfiguredHostnames();
            return Sg(pp) ? (Sg(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...pp) : this._hostnamesForPatch = [...pp], pp.length > 0 ? this._hostnamesForPatch : void 0) : (Sg(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = pp || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var pp, op;
            null === (pp = this._restoreXHRPatch) || void 0 === pp || pp.call(this), null === (op = this._restoreFetchPatch) || void 0 === op || op.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      cj = vT({
        surveys: class extends Ab {
          constructor(pp) {
            var op;
            super(new Mb(pp), (op = pp, {
              get projectToken() {
                return op.config.token
              },
              kv: new kb(op)
            })), this._instance = pp
          }
          _sendSurveysRequest(pp, op) {
            const gp = op.query ? AI(pp, op.query) : pp;
            return new Promise((pp => {
              var Zp;
              this._instance._send_request({
                method: op.method,
                url: this._instance.requestRouter.endpointFor(null !== (Zp = op.target) && void 0 !== Zp ? Zp : "api", gp),
                data: op.body,
                headers: op.headers,
                timeout: op.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: op.transport,
                compression: op.compression,
                timestampMode: op.sentAt,
                callback: pp
              })
            }))
          }
        }
      }, Lj),
      Gj = {
        toolbar: class {
          constructor(pp) {
            this.instance = pp
          }
          _setToolbarState(pp) {
            Ig.ph_toolbar_state = pp
          }
          _getToolbarState() {
            var pp;
            return null !== (pp = Ig.ph_toolbar_state) && void 0 !== pp ? pp : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Zp, Tp;
            if (KO(this.instance.config)) return !1;
            if (!No || !gg) return !1;
            pp = null !== (Zp = pp) && void 0 !== Zp ? Zp : No.location, gp = null !== (Tp = gp) && void 0 !== Tp ? Tp : No.history;
            try {
              if (!op) {
                try {
                  No.localStorage.setItem("test", "test"), No.localStorage.removeItem("test")
                } catch (pp) {
                  return !1
                }
                op = null == No ? void 0 : No.localStorage
              }
              const Zp = nb || Ya(pp.hash, "__posthog") || Ya(pp.hash, "state");
              let Tp;
              const zp = Zp ? qT((() => JSON.parse(atob(decodeURIComponent(Zp))))) || qT((() => JSON.parse(decodeURIComponent(Zp)))) : null;
              return zp && "ph_authorize" === zp.action ? (Tp = zp, Tp.source = "url", Tp && Object.keys(Tp).length > 0 && (zp.desiredHash ? pp.hash = zp.desiredHash : gp ? gp.replaceState(gp.state, "", pp.pathname + pp.search) : pp.hash = "")) : (Tp = JSON.parse(op.getItem(Xb) || "{}"), Tp.source = "localstorage", delete Tp.userIntent), !(!Tp.token || this.instance.config.token !== Tp.token || (this.loadToolbar(Tp), 0))
            } catch (pp) {
              return !1
            }
          }
          _callLoadToolbar(pp) {
            const op = Ig.ph_load_toolbar || Ig.ph_load_editor;
            !kg(op) && Rg(op) ? op(pp, this.instance) : mb.warn("No toolbar load function found")
          }
          loadToolbar(pp) {
            const op = !!(null == gg ? void 0 : gg.getElementById("__POSTHOG_TOOLBAR__"));
            if (!No || op) return !1;
            const gp = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Zp = vT(vT({
                token: this.instance.config.token
              }, pp), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, gp ? {
                instrument: !1
              } : {});
            if (No.localStorage.setItem(Xb, JSON.stringify(vT(vT({}, Zp), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Zp);
            else if (0 === this._getToolbarState()) {
              var Tp, zp;
              this._setToolbarState(1), null === (Tp = Ig.__PosthogExtensions__) || void 0 === Tp || null === (zp = Tp.loadExternalDependency) || void 0 === zp || zp.call(Tp, this.instance, "toolbar", (pp => {
                if (pp) return mb.error("[Toolbar] Failed to load", pp), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Zp)
              })), fO(No, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Zp)
              }))
            }
            return !0
          }
          _loadEditor(pp) {
            return this.loadToolbar(pp)
          }
          maybeLoadEditor() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(pp, op, gp)
          }
        }
      },
      wj = vT({
        experiments: class pp {
          get _config() {
            return this._instance.config
          }
          constructor(op) {
            var gp = this;
            this._instance = op, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let op = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              gp.getWebExperiments((op => {
                pp._logInfo("retrieved web experiments from the server"), gp._flagToExperiments = new Map, op.forEach((op => {
                  if (op.feature_flag_key) {
                    var Zp;
                    gp._flagToExperiments && (pp._logInfo("setting flag key ", op.feature_flag_key, " to web experiment ", op), null === (Zp = gp._flagToExperiments) || void 0 === Zp || Zp.set(op.feature_flag_key, op));
                    const Tp = gp._instance.getFeatureFlag(op.feature_flag_key);
                    sg(Tp) && op.variants[Tp] && gp._applyTransforms(op.name, Tp, op.variants[Tp].transforms)
                  } else if (op.variants)
                    for (const Tp in op.variants) {
                      const Zp = op.variants[Tp];
                      pp._matchesTestVariant(Zp, gp._instance) && gp._applyTransforms(op.name, Tp, Zp.transforms)
                    }
                }))
              }), op)
            }, this._instance.onFeatureFlags((pp => {
              this.onFeatureFlags(pp)
            }))
          }
          initialize() {}
          onFeatureFlags(op) {
            if (this._is_bot()) pp._logInfo(pj);
            else if (!this._config.disable_web_experiments) {
              if (kg(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              pp._logInfo("applying feature flags", op), op.forEach((pp => {
                var op;
                if (this._flagToExperiments && (null === (op = this._flagToExperiments) || void 0 === op ? void 0 : op.has(pp))) {
                  var gp;
                  const op = this._instance.getFeatureFlag(pp),
                    Zp = null === (gp = this._flagToExperiments) || void 0 === gp ? void 0 : gp.get(pp);
                  op && (null == Zp ? void 0 : Zp.variants[op]) && this._applyTransforms(Zp.name, op, Zp.variants[op].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const op = pp.getWindowLocation();
            if (null == op ? void 0 : op.search) {
              const gp = Ha(null == op ? void 0 : op.search, "__experiment_id"),
                Zp = Ha(null == op ? void 0 : op.search, "__experiment_variant");
              gp && Zp && (pp._logInfo(`previewing web experiments ${gp} && ${Zp}`), this.getWebExperiments((pp => {
                this._showPreviewWebExperiment(parseInt(gp), Zp, pp)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(pp, op, gp) {
            if (this._config.disable_web_experiments && !gp) return pp([]);
            const Zp = this._instance.get_property("$web_experiments");
            if (Zp && !op) return pp(Zp);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: op => pp(200 === op.statusCode && op.json && op.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(op, gp, Zp) {
            const Tp = Zp.filter((pp => pp.id === op));
            Tp && Tp.length > 0 && (pp._logInfo(`Previewing web experiment [${Tp[0].name}] with variant [${gp}]`), this._applyTransforms(Tp[0].name, gp, Tp[0].variants[gp].transforms))
          }
          static _matchesTestVariant(op, gp) {
            return !kg(op.conditions) && pp._matchUrlConditions(op, gp) && pp._matchUTMConditions(op)
          }
          static _matchUrlConditions(op, gp) {
            var Zp;
            if (kg(op.conditions) || kg(null === (Zp = op.conditions) || void 0 === Zp ? void 0 : Zp.url)) return !0;
            const Tp = pp.getWindowLocation();
            if (Tp) {
              var zp, Op, Dp;
              const pp = JD(gp, Tp.href);
              return !(null === (zp = op.conditions) || void 0 === zp ? void 0 : zp.url) || oj[null !== (Op = null === (Dp = op.conditions) || void 0 === Dp ? void 0 : Dp.urlMatchType) && void 0 !== Op ? Op : "icontains"](op.conditions.url, pp)
            }
            return !1
          }
          static getWindowLocation() {
            return null == No ? void 0 : No.location
          }
          static _matchUTMConditions(pp) {
            var op;
            if (kg(pp.conditions) || kg(null === (op = pp.conditions) || void 0 === op ? void 0 : op.utm)) return !0;
            const gp = ta();
            if (gp.utm_source) {
              var Zp, Tp, zp, Op, Dp, ap, Bp, Ip;
              const op = !(null === (Zp = pp.conditions) || void 0 === Zp || null === (Zp = Zp.utm) || void 0 === Zp ? void 0 : Zp.utm_campaign) || (null === (Tp = pp.conditions) || void 0 === Tp || null === (Tp = Tp.utm) || void 0 === Tp ? void 0 : Tp.utm_campaign) == gp.utm_campaign,
                lp = !(null === (zp = pp.conditions) || void 0 === zp || null === (zp = zp.utm) || void 0 === zp ? void 0 : zp.utm_source) || (null === (Op = pp.conditions) || void 0 === Op || null === (Op = Op.utm) || void 0 === Op ? void 0 : Op.utm_source) == gp.utm_source,
                bp = !(null === (Dp = pp.conditions) || void 0 === Dp || null === (Dp = Dp.utm) || void 0 === Dp ? void 0 : Dp.utm_medium) || (null === (ap = pp.conditions) || void 0 === ap || null === (ap = ap.utm) || void 0 === ap ? void 0 : ap.utm_medium) == gp.utm_medium,
                jp = !(null === (Bp = pp.conditions) || void 0 === Bp || null === (Bp = Bp.utm) || void 0 === Bp ? void 0 : Bp.utm_term) || (null === (Ip = pp.conditions) || void 0 === Ip || null === (Ip = Ip.utm) || void 0 === Ip ? void 0 : Ip.utm_term) == gp.utm_term;
              return op && bp && jp && lp
            }
            return !1
          }
          static _logInfo(pp) {
            for (var op = arguments.length, gp = new Array(op > 1 ? op - 1 : 0), Zp = 1; Zp < op; Zp++) gp[Zp - 1] = arguments[Zp];
            wO.info(`[WebExperiments] ${pp}`, gp)
          }
          _applyTransforms(op, gp, Zp) {
            this._is_bot() ? pp._logInfo(pj) : "control" !== gp ? Zp.forEach((Zp => {
              if (Zp.selector) {
                var Tp;
                pp._logInfo(`applying transform of variant ${gp} for experiment ${op} `, Zp);
                const zp = null === (Tp = document) || void 0 === Tp ? void 0 : Tp.querySelectorAll(Zp.selector);
                null == zp || zp.forEach((pp => {
                  const op = pp;
                  Zp.html && (op.innerHTML = Zp.html), Zp.css && op.setAttribute("style", Zp.css)
                }))
              }
            })) : pp._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return og && this._instance ? KI(og, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, Lj),
      Pj = {
        conversations: class {
          constructor(pp) {
            this._instance = pp, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(pp) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = pp.ok, !pp.ok) return;
            const op = pp.config.conversations;
            kg(op) || (Xg(op) ? this._isConversationsEnabled = op : (this._isConversationsEnabled = op.enabled, this._remoteConfig = op), this.loadIfEnabled())
          }
          reset() {
            var pp;
            null === (pp = this._conversationsManager) || void 0 === pp || pp.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (KO(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const pp = null == Ig ? void 0 : Ig.__PosthogExtensions__;
            if (pp && !yg(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const op = pp.initConversations;
                  if (op) return this._completeInitialization(op), void(this._isInitializing = !1);
                  const gp = pp.loadExternalDependency;
                  if (!gp) return void this._handleLoadError(Yo);
                  gp(this._instance, "conversations", (op => {
                    op || !pp.initConversations ? this._handleLoadError("Could not load conversations script", op) : this._completeInitialization(pp.initConversations), this._isInitializing = !1
                  }))
                } catch (pp) {
                  this._handleLoadError("Error initializing conversations", pp), this._isInitializing = !1
                }
              } else gj.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(pp) {
            if (this._remoteConfig) try {
              this._conversationsManager = pp(this._remoteConfig, this._instance), this._loadFailed = !1, gj.info("Conversations loaded successfully")
            } catch (pp) {
              this._handleLoadError("Error completing conversations initialization", pp)
            } else gj.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(pp, op) {
            gj.error(pp, op), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : gj.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Lg(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : KO(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : yg(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? kg(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == Ig ? void 0 : Ig.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var pp, op;
            return null !== (pp = null === (op = this._conversationsManager) || void 0 === op ? void 0 : op.isVisible()) && void 0 !== pp && pp
          }
          sendMessage(pp, op, gp) {
            var Zp = this;
            return Eg((function*() {
              return Zp._conversationsManager ? Zp._conversationsManager.sendMessage(pp, op, gp) : (gj.warn(Zj), null)
            }))()
          }
          getMessages(pp, op) {
            var gp = this;
            return Eg((function*() {
              return gp._conversationsManager ? gp._conversationsManager.getMessages(pp, op) : (gj.warn(Zj), null)
            }))()
          }
          markAsRead(pp) {
            var op = this;
            return Eg((function*() {
              return op._conversationsManager ? op._conversationsManager.markAsRead(pp) : (gj.warn(Zj), null)
            }))()
          }
          getTickets(pp) {
            var op = this;
            return Eg((function*() {
              return op._conversationsManager ? op._conversationsManager.getTickets(pp) : (gj.warn(Zj), null)
            }))()
          }
          requestRestoreLink(pp) {
            var op = this;
            return Eg((function*() {
              return op._conversationsManager ? op._conversationsManager.requestRestoreLink(pp) : (gj.warn(Zj), null)
            }))()
          }
          restoreFromToken(pp) {
            var op = this;
            return Eg((function*() {
              return op._conversationsManager ? op._conversationsManager.restoreFromToken(pp) : (gj.warn(Zj), null)
            }))()
          }
          restoreFromUrlToken() {
            var pp = this;
            return Eg((function*() {
              return pp._conversationsManager ? pp._conversationsManager.restoreFromUrlToken() : (gj.warn(Zj), null)
            }))()
          }
          getCurrentTicketId() {
            var pp, op;
            return null !== (pp = null === (op = this._conversationsManager) || void 0 === op ? void 0 : op.getCurrentTicketId()) && void 0 !== pp ? pp : null
          }
          getWidgetSessionId() {
            var pp, op;
            return null !== (pp = null === (op = this._conversationsManager) || void 0 === op ? void 0 : op.getWidgetSessionId()) && void 0 !== pp ? pp : null
          }
          _onIdentityChanged() {
            var pp;
            null === (pp = this._conversationsManager) || void 0 === pp || pp.setIdentity()
          }
          _onIdentityCleared() {
            var pp;
            null === (pp = this._conversationsManager) || void 0 === pp || pp.clearIdentity()
          }
        }
      },
      Hj = {
        logs: class extends lj {
          constructor(pp) {
            super({
              get() {
                var op;
                return null == pp || null === (op = pp.config) || void 0 === op ? void 0 : op.logs
              },
              captureHintKey: Yp,
              get remoteConfigWillArrive() {
                var op, gp;
                return !(null === (op = pp._shouldDisableFlags) || void 0 === op ? void 0 : op.call(pp)) || !!(null === (gp = Ig._POSTHOG_REMOTE_CONFIG) || void 0 === gp || null === (gp = gp[pp.config.token]) || void 0 === gp ? void 0 : gp.config)
              }
            }, (() => function(pp) {
              var op;
              const gp = {};
              if (gp.distinctId = pp.get_distinct_id(), pp.sessionManager) {
                const {
                  sessionId: op,
                  windowId: Zp,
                  sessionStartTimestamp: Tp,
                  lastActivityTimestamp: zp
                } = pp.sessionManager.checkAndGetSessionAndWindowId(!0);
                gp.sessionId = op, gp.windowId = Zp, kg(Tp) || (gp.sessionStartTimestamp = Tp), kg(zp) || (gp.lastActivityTimestamp = zp)
              }
              if ((null == Ig || null === (op = Ig.location) || void 0 === op ? void 0 : op.href) && (gp.currentUrl = pp.config.disable_capture_url_hashes ? jT(Ig.location.href) : Ig.location.href), pp.featureFlags) {
                const op = pp.featureFlags.getFlags();
                op && op.length > 0 && (gp.activeFeatureFlags = op)
              }
              return gp
            }(pp))), this._instance = pp, this.name = vl, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const pp = PO("[logs]"),
              op = null == Ig ? void 0 : Ig.__PosthogExtensions__;
            if (!op) return void pp.error("PostHog Extensions not found.");
            const gp = op.loadExternalDependency;
            if (gp) return pp => {
              gp(this._instance, "logs", (gp => {
                const Zp = op.logs;
                pp(gp, (null == Zp ? void 0 : Zp.initializeLogs) ? {
                  initialize: pp => Zp.initializeLogs(pp),
                  replay(pp, op) {
                    var gp;
                    return null === (gp = Zp.replayConsoleBuffer) || void 0 === gp ? void 0 : gp.call(Zp, pp, op)
                  }
                } : void 0)
              }))
            };
            pp.error(Yo)
          }
        }
      },
      uj = {
        metrics: class {
          constructor(pp) {
            this._instance = pp, this._logger = PO("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var pp;
            if (this._disposed) return;
            const op = !!(null === (pp = this._instance.config.metrics) || void 0 === pp ? void 0 : pp.network);
            op && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (pp => {
              let op = !0;
              const gp = () => op ? (pp => {
                  var op;
                  const gp = null === (op = pp.config.metrics) || void 0 === op ? void 0 : op.network;
                  return !0 === gp ? {} : gp || void 0
                })(pp) : void 0,
                Zp = dj(pp, gp),
                Tp = Vj(pp, gp);
              return () => {
                op = !1, Zp(), Tp()
              }
            })(this._instance) : !op && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var pp;
            const op = null === (pp = this._instance) || void 0 === pp || null === (pp = pp.config) || void 0 === pp ? void 0 : pp.metrics;
            var gp;
            return this._core && this._resolvedFrom === op || (null === (gp = this._core) || void 0 === gp || gp.reset(), this._resolvedFrom = op, this._core = new cO(this._createHost(), function(pp) {
              var op, gp, Zp, Tp, zp;
              const Op = null == pp ? void 0 : pp.resourceAttributes;
              return {
                serviceName: null !== (op = null == Op ? void 0 : Op["service.name"]) && void 0 !== op ? op : null == pp ? void 0 : pp.serviceName,
                serviceVersion: null !== (gp = null == Op ? void 0 : Op["service.version"]) && void 0 !== gp ? gp : null == pp ? void 0 : pp.serviceVersion,
                environment: null !== (Zp = null == Op ? void 0 : Op["deployment.environment"]) && void 0 !== Zp ? Zp : null == pp ? void 0 : pp.environment,
                resourceAttributes: Op,
                beforeSend: null == pp ? void 0 : pp.beforeSend,
                flushIntervalMs: null !== (Tp = null == pp ? void 0 : pp.flushIntervalMs) && void 0 !== Tp ? Tp : 1e4,
                maxSeriesPerFlush: null !== (zp = null == pp ? void 0 : pp.maxSeriesPerFlush) && void 0 !== zp ? zp : 1e3
              }
            }(op), this._logger)), this._core
          }
          count(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              gp = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(pp, op, gp)
          }
          gauge(pp, op, gp) {
            this._getCore().gauge(pp, op, gp)
          }
          histogram(pp, op, gp) {
            this._getCore().histogram(pp, op, gp)
          }
          flush(pp) {
            if (!this._core) return Promise.resolve();
            if (pp) {
              const op = this._core.drainWindow();
              return op && this._sendMetricsBatch(op, pp), Promise.resolve()
            }
            return this._core.flush().catch((pp => this._logger.error("PostHog metrics flush failed:", pp)))
          }
          reset() {
            var pp;
            null === (pp = this._core) || void 0 === pp || pp.reset()
          }
          dispose() {
            var pp, op;
            this._disposed = !0, null === (pp = this._stopNetworkMetrics) || void 0 === pp || pp.call(this), this._stopNetworkMetrics = void 0, null === (op = this._core) || void 0 === op || op.reset()
          }
          _createHost() {
            const pp = this._instance,
              op = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !pp.is_capturing()
              },
              _sendMetricsBatch: pp => op._sendMetricsBatch(pp),
              getLibraryId: () => zp.LIB_NAME,
              getLibraryVersion: () => zp.LIB_VERSION
            }
          }
          _sendMetricsBatch(pp, op) {
            return new Promise((gp => {
              let Zp = !1;
              const Tp = pp => {
                  Zp || (Zp = !0, clearTimeout(zp), gp(pp))
                },
                zp = setTimeout((() => Tp({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(vT(vT({
                method: "POST",
                url: this._metricsUrl(),
                data: pp,
                compression: "best-available",
                batchKey: "metrics"
              }, op && {
                transport: op
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(pp) {
                  const op = pp.statusCode;
                  if (op >= 200 && 300 > op) Tp({
                    kind: "ok"
                  });
                  else if (413 === op) Tp({
                    kind: "too-large"
                  });
                  else if (0 !== op && 408 !== op && 429 !== op && 500 > op) Tp({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${op}`)
                  });
                  else {
                    var gp;
                    Tp({
                      kind: "retry-later",
                      error: null !== (gp = pp.error) && void 0 !== gp ? gp : new Error(`metrics request failed with status ${op}`)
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
      Yj = {
        webMCP: class {
          constructor(pp) {
            this._instance = pp, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const pp = null == gg ? void 0 : gg.modelContext;
            if (!pp || !Rg(pp.registerTool)) return;
            const op = vj.get(pp);
            if (op) return op.instances.add(this._instance), void(this._isPatched = !0);
            const gp = {
                instances: new Set([this._instance])
              },
              Zp = pp.registerTool,
              Tp = this;
            Tb(pp, "registerTool", (pp => {
              const op = pp;
              return function(pp) {
                let Zp = pp;
                for (var zp = arguments.length, Op = new Array(zp > 1 ? zp - 1 : 0), Dp = 1; Dp < zp; Dp++) Op[Dp - 1] = arguments[Dp];
                try {
                  Zp = Tp._wrapTool(pp, gp)
                } catch (gp) {
                  return op.call(this, pp, ...Op)
                }
                return op.call(this, Zp, ...Op)
              }
            })), pp.registerTool !== Zp && (vj.set(pp, gp), this._isPatched = !0)
          }
          _wrapTool(pp, op) {
            if (!pp || !Rg(pp.execute)) return pp;
            const gp = pp.execute,
              Zp = this,
              {
                tool: Tp,
                injected: zp
              } = function(pp, op) {
                const gp = {
                    intent: !1,
                    model: !1
                  },
                  Zp = pp.inputSchema;
                if (! function(pp) {
                    return !!yg(pp) || Fg(pp) && Object.keys(pp).every((pp => Sj.has(pp) || pp.startsWith("x-"))) && !0 !== pp.additionalProperties && !Fg(pp.additionalProperties) && (!pp.type || "object" === pp.type) && (!pp.properties || Fg(pp.properties)) && (!pp.required || Sg(pp.required))
                  }(Zp)) return {
                  tool: yj(pp),
                  injected: gp
                };
                const Tp = (null == Zp ? void 0 : Zp.properties) || {},
                  zp = pp => Aj(Tp, pp) || Sg(null == Zp ? void 0 : Zp.required) && Zp.required.includes(pp);
                if (gp.intent = op.intent && !zp("context"), gp.model = op.model && !zp("llm_model"), !gp.intent && !gp.model) return {
                  tool: yj(pp),
                  injected: gp
                };
                const Op = vT({}, Tp),
                  Dp = Sg(null == Zp ? void 0 : Zp.required) ? [...Zp.required] : [];
                return gp.intent && (Op.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Dp.includes("context") || Dp.push("context")), gp.model && (Op.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Dp.includes("llm_model") || Dp.push("llm_model")), {
                  tool: yj(pp, vT(vT({}, Zp), {}, {
                    type: (null == Zp ? void 0 : Zp.type) || "object",
                    properties: Op,
                    required: Dp
                  })),
                  injected: gp
                }
              }(pp, function(pp) {
                const op = {
                  intent: !1,
                  model: !1
                };
                for (const gp of pp.instances) {
                  const pp = Fj(gp.config.capture_webmcp);
                  op.intent || (op.intent = !0 === (null == pp ? void 0 : pp.intent)), op.model || (op.model = !0 === (null == pp ? void 0 : pp.model))
                }
                return op
              }(op));
            return Object.defineProperty(Tp, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Op = arguments.length, Dp = new Array(Op), ap = 0; ap < Op; ap++) Dp[ap] = arguments[ap];
                const Bp = new Date,
                  Ip = function(pp, op) {
                    if (!Fg(pp)) return {};
                    try {
                      const gp = op.intent ? sj(pp.context, 2048, !0) : void 0,
                        Zp = op.model ? sj(pp.llm_model, 256) : void 0;
                      return vT(vT({}, gp && "{}" !== gp ? {
                        intent: gp
                      } : {}), Zp && "unknown" !== Zp.toLowerCase() ? {
                        model: Zp
                      } : {})
                    } catch (pp) {
                      return {}
                    }
                  }(Dp[0], zp),
                  lp = function(pp, op) {
                    const gp = pp[0];
                    if (!Fg(gp)) return pp;
                    try {
                      const Zp = op.intent && Aj(gp, "context"),
                        Tp = op.model && Aj(gp, "llm_model");
                      if (!Zp && !Tp) return pp;
                      const zp = vT({}, gp);
                      return Zp && delete zp.context, Tp && delete zp.llm_model, [zp, ...pp.slice(1)]
                    } catch (op) {
                      return pp
                    }
                  }(Dp, zp);
                let bp;
                try {
                  bp = gp.apply(this === Tp ? pp : this, lp)
                } catch (pp) {
                  throw Zp._captureToolCall(op, Tp, Bp, !0, Ip), pp
                }
                return (jp = bp) && "function" == typeof jp.then ? Promise.resolve(bp).then((pp => (Zp._captureToolCall(op, Tp, Bp, Jj(pp), Ip), pp)), (pp => {
                  throw Zp._captureToolCall(op, Tp, Bp, !0, Ip), pp
                })) : (Zp._captureToolCall(op, Tp, Bp, Jj(bp), Ip), bp);
                var jp
              }
            }), Tp
          }
          _captureToolCall(pp, op, gp, Zp, Tp) {
            const zp = Date.now() - gp.getTime();
            for (const Op of pp.instances) {
              const Dp = Fj(Op.config.capture_webmcp);
              if (Dp) try {
                Op.capture("$mcp_tool_call", vT(vT({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: op.name,
                  $mcp_resource_name: op.name,
                  $mcp_tool_description: op.description,
                  $mcp_server_name: null == Zg ? void 0 : Zg.hostname,
                  $mcp_duration_ms: zp,
                  $mcp_is_error: Zp
                }, Dp.intent && Tp.intent ? {
                  $mcp_intent: Tp.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Dp.model && Tp.model ? {
                  $mcp_llm_model: Tp.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: gp
                })
              } catch (pp) {
                continue
              }
            }
          }
        }
      };
    El.__defaultExtensionClasses = vT({}, vT(vT(vT(vT(vT(vT(vT(vT(vT(vT(vT(vT(vT(vT({}, Lj), kj), Mj), nj), Xj), mj), cj), Wj), Gj), wj), Pj), Hj), uj), Yj));
    const xj = function() {
      zp.SDK_DIST_CHANNEL = "npm";
      const pp = Al[Pl] = new El;
      return function() {
        function pp() {
          pp.done || (pp.done = !0, wI = !1, uO(Al, (function(pp) {
            pp._dom_loaded()
          })))
        }(null == gg ? void 0 : gg.addEventListener) ? "complete" === gg.readyState ? pp() : fO(gg, "DOMContentLoaded", pp, {
          capture: !1
        }): No && wO.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), pp
    }()
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);