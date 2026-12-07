export const id = 317;
export const ids = [317];
export const modules = {
  43697: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => im,
      f: () => WX
    });
    const Yb = "0.9.4",
      Vb = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Yb
      };
    var Hb = Vb;
    const Sb = "$early_access_features",
      rb = "$active_feature_flags",
      fb = "$feature_flag_details",
      mb = "$feature_flag_errors",
      Ab = "$feature_flag_evaluated_at",
      Fb = "$feature_flag_request_id",
      wb = "$minimal_flag_called_events",
      Xb = "$enabled_feature_flags",
      Gb = "$stored_group_properties",
      Tb = "$stored_person_properties",
      kb = "$flag_call_reported",
      ib = "$flag_call_reported_session_id",
      ab = "$feature_flag_payloads",
      lb = "$override_feature_flags",
      Nb = "$override_feature_flag_payloads",
      sb = "visibilitychange",
      xb = "$people_distinct_id",
      zb = "distinct_id",
      Pb = "$device_id",
      gb = "$device_model",
      Jb = "__alias",
      eb = "__cmpns",
      Kb = "$fbc",
      pb = "$fbc_persistence",
      Mb = "$fbp",
      ob = "$fbp_persistence",
      jb = "__timers",
      Ib = "$autocapture_disabled_server_side",
      Eb = "$heatmaps_enabled_server_side",
      Ob = "$exception_capture_enabled_server_side",
      Bb = "$error_tracking_suppression_rules",
      hb = "$error_tracking_capture_extension_exceptions",
      tb = "$web_vitals_enabled_server_side",
      Cb = "$dead_clicks_enabled_server_side",
      qb = "$product_tours_enabled_server_side",
      ub = "$logs_capture_enabled_server_side",
      cb = "$web_vitals_allowed_metrics",
      yb = "$session_recording_remote_config",
      Wb = "$session_recording_enabled_server_side",
      Db = "$replay_sample_rate",
      Ub = "$replay_override_sampling",
      Zb = "$replay_override_linked_flag",
      nb = "$replay_override_url_trigger",
      vb = "$replay_override_event_trigger",
      Rb = "$sesid",
      db = "$session_is_sampled",
      bL = "$session_past_minimum_duration",
      LL = "$session_recording_url_trigger_activated_session",
      QL = "$session_recording_event_trigger_activated_session",
      YL = "$debug_first_full_snapshot_timestamp",
      VL = "$sess_rec_flush_size",
      HL = "$groups",
      SL = "$surveys",
      rL = "$surveys_loaded_at",
      fL = "$surveys_activated",
      mL = "$surveys_activated_session",
      AL = "$surveys_activated_timestamps",
      FL = "ph_product_tours",
      wL = "$product_tours_activated",
      XL = "$product_tours_activated_session",
      GL = "$conversations_widget_session_id",
      TL = "$conversations_ticket_id",
      kL = "$conversations_widget_state",
      iL = "$conversations_user_traits",
      aL = "$user_state",
      lL = "$client_session_props",
      NL = "$capture_rate_limit",
      sL = "$initial_campaign_params",
      xL = "$initial_referrer_info",
      zL = "$initial_person_info",
      PL = "$epp",
      gL = "$posthog_cookieless",
      JL = "$cookieless_mode",
      eL = "$sdk_debug_extensions_init_method",
      KL = "$sdk_debug_extensions_init_time_ms",
      pL = "$sdk_debug_recording_script_not_loaded",
      ML = "$sdk_debug_replay_stale_config",
      oL = "$sdk_debug_replay_event_trigger_status",
      jL = "$sdk_debug_replay_linked_flag_trigger_status",
      IL = "$sdk_debug_replay_matched_recording_trigger_groups",
      EL = "$sdk_debug_replay_pending_trigger_conditions",
      OL = "$sdk_debug_replay_remote_trigger_matching_config",
      BL = "$sdk_debug_replay_trigger_groups_count",
      hL = "$sdk_debug_replay_url_trigger_status",
      tL = "$session_recording_start_reason",
      CL = "PostHog loadExternalDependency extension not found.",
      qL = "anonymous",
      uL = "identified",
      cL = "identified_only",
      yL = "beforeunload",
      WL = "$pageview",
      DL = "$pageleave",
      UL = "$identify",
      ZL = "$groupidentify",
      nL = "u" > typeof window ? window : void 0,
      vL = "u" > typeof globalThis ? globalThis : nL,
      RL = null == vL ? void 0 : vL.navigator,
      dL = null == vL ? void 0 : vL.document,
      bQ = null == vL ? void 0 : vL.location,
      LQ = null == vL ? void 0 : vL.fetch,
      QQ = (null == vL ? void 0 : vL.XMLHttpRequest) && "withCredentials" in new vL.XMLHttpRequest ? vL.XMLHttpRequest : void 0,
      YQ = null == vL ? void 0 : vL.AbortController,
      VQ = null == vL ? void 0 : vL.CompressionStream,
      HQ = null == RL ? void 0 : RL.userAgent,
      SQ = "undefined" != typeof globalThis ? globalThis : nL;
    SQ && "undefined" == typeof self && (SQ.self = SQ), SQ && "undefined" == typeof File && (SQ.File = function() {});
    const rQ = null != nL ? nL : {};
    var fQ = function(bb) {
        return bb.AnonymousId = "anonymous_id", bb.DistinctId = "distinct_id", bb.Props = "props", bb.EnablePersonProcessing = "enable_person_processing", bb.PersonMode = "person_mode", bb.FeatureFlagDetails = "feature_flag_details", bb.FeatureFlags = "feature_flags", bb.FeatureFlagPayloads = "feature_flag_payloads", bb.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", bb.BootstrapFeatureFlags = "bootstrap_feature_flags", bb.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", bb.OverrideFeatureFlags = "override_feature_flags", bb.Queue = "queue", bb.AiQueue = "ai_queue", bb.AiCaptureQueue = "ai_capture_queue", bb.LogsQueue = "logs_queue", bb.OptedOut = "opted_out", bb.SessionId = "session_id", bb.SessionStartTimestamp = "session_start_timestamp", bb.SessionLastTimestamp = "session_timestamp", bb.PersonProperties = "person_properties", bb.GroupProperties = "group_properties", bb.InstalledAppBuild = "installed_app_build", bb.InstalledAppVersion = "installed_app_version", bb.SessionReplay = "session_replay", bb.PushRegistered = "push_registered", bb.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", bb.SurveyLastSeenDate = "survey_last_seen_date", bb.SurveysInProgress = "surveys_in_progress", bb.SurveysSeen = "surveys_seen", bb.Surveys = "surveys", bb.RemoteConfig = "remote_config", bb.FlagsEndpointWasHit = "flags_endpoint_was_hit", bb.DeviceId = "device_id", bb
      }({}),
      mQ = function(bb) {
        return bb.GZipJS = "gzip-js", bb.Base64 = "base64", bb
      }({});
    const AQ = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      FQ = ["token"];

    function wQ(bb, Lb) {
      return -1 !== bb.indexOf(Lb)
    }
    const XQ = function(bb) {
        return bb.trim()
      },
      GQ = function(bb) {
        return bb.replace(/^\$/, "")
      };

    function TQ(bb) {
      var Lb;
      const Qb = [];
      return null !== (Lb = JSON.stringify(bb, (function(bb, Lb) {
        if ("bigint" == typeof Lb) return Lb.toString();
        if ("function" != typeof Lb && "symbol" != typeof Lb) {
          if (Lb instanceof Error) return {
            name: Lb.name,
            message: Lb.message,
            stack: Lb.stack
          };
          if (Lb && "object" == typeof Lb) {
            for (; Qb.length > 0 && Qb[Qb.length - 1] !== this;) Qb.pop();
            if (Qb.includes(Lb)) return "[Circular]";
            Qb.push(Lb)
          }
          return Lb
        }
      }))) && void 0 !== Lb ? Lb : "null"
    }
    const kQ = Object.prototype,
      iQ = kQ.hasOwnProperty,
      aQ = kQ.toString,
      lQ = Array.isArray || function(bb) {
        return "[object Array]" === aQ.call(bb)
      },
      NQ = bb => "function" == typeof bb,
      sQ = bb => bb === Object(bb) && !lQ(bb),
      xQ = bb => {
        if (sQ(bb)) {
          for (const Lb in bb)
            if (iQ.call(bb, Lb)) return !1;
          return !0
        }
        return !1
      },
      zQ = bb => void 0 === bb,
      PQ = bb => "[object String]" == aQ.call(bb),
      gQ = bb => PQ(bb) && 0 === bb.trim().length,
      JQ = bb => null === bb,
      eQ = bb => zQ(bb) || JQ(bb),
      KQ = bb => "[object Number]" == aQ.call(bb) && bb == bb,
      pQ = bb => KQ(bb) && bb > 0,
      MQ = bb => "[object Boolean]" === aQ.call(bb),
      oQ = bb => wQ(AQ, bb),
      jQ = bb => wQ(FQ, bb);

    function IQ(bb) {
      return null === bb || "object" != typeof bb
    }

    function EQ(bb, Lb) {
      return {}.toString.call(bb) === `[object ${Lb}]`
    }

    function OQ(bb) {
      switch ({}.toString.call(bb)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return hQ(bb, Error)
      }
    }

    function BQ(bb) {
      return "u" > typeof Event && hQ(bb, Event)
    }

    function hQ(bb, Lb) {
      try {
        return bb instanceof Lb
      } catch (bb) {
        return !1
      }
    }
    const tQ = [!0, "true", 1, "1", "yes"],
      CQ = bb => wQ(tQ, bb),
      qQ = [!1, "false", 0, "0", "no"];

    function uQ(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
      try {
        var rb = bb[Hb](Sb),
          fb = rb.value
      } catch (bb) {
        return void Qb(bb)
      }
      rb.done ? Lb(fb) : Promise.resolve(fb).then(Yb, Vb)
    }

    function cQ(bb) {
      return function() {
        var Lb = this,
          Qb = arguments;
        return new Promise((function(Yb, Vb) {
          var Hb = bb.apply(Lb, Qb);

          function Sb(bb) {
            uQ(Hb, Yb, Vb, Sb, rb, "next", bb)
          }

          function rb(bb) {
            uQ(Hb, Yb, Vb, Sb, rb, "throw", bb)
          }
          Sb(void 0)
        }))
      }
    }
    const yQ = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      WQ = new Map,
      DQ = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!bb) return !1;
        const Qb = function(bb, Lb) {
            let Qb = "";
            for (let Yb = 0; Lb.length > Yb; Yb++) {
              const bb = Lb[Yb];
              Qb += bb.length + ":" + bb
            }
            return bb.length + ":" + bb + "|" + Lb.length + ":" + Qb
          }(bb, Lb),
          Yb = WQ.get(Qb);
        if (void 0 !== Yb) return Yb;
        const Vb = bb.toLowerCase(),
          Hb = yQ.concat(Lb).some((bb => -1 !== Vb.indexOf(bb.toLowerCase())));
        return 256 > WQ.size || WQ.clear(), WQ.set(Qb, Hb), Hb
      };

    function UQ(bb, Lb, Qb, Yb, Vb) {
      return Lb > Qb && (Yb.warn("min cannot be greater than max."), Lb = Qb), KQ(bb) ? bb > Qb ? (Yb.warn(" cannot be  greater than max: " + Qb + ". Using max value instead."), Qb) : Lb > bb ? (Yb.warn(" cannot be less than min: " + Lb + ". Using min value instead."), Lb) : bb : (Yb.warn(" must be a number. using max or fallback. max: " + Qb + ", fallback: " + Vb), UQ(null != Vb ? Vb : Qb, Lb, Qb, Yb))
    }
    var ZQ = class {
      constructor(bb) {
        this._buckets = {}, this._onBucketRateLimited = bb._onBucketRateLimited, this._bucketSize = UQ(bb.bucketSize, 0, 100, bb._logger), this._refillRate = UQ(bb.refillRate, 0, this._bucketSize, bb._logger), this._refillInterval = UQ(bb.refillInterval, 0, 864e5, bb._logger)
      }
      _applyRefill(bb, Lb) {
        const Qb = Math.floor((Lb - bb.lastAccess) / this._refillInterval);
        Qb > 0 && (bb.tokens = Math.min(bb.tokens + Qb * this._refillRate, this._bucketSize), bb.lastAccess = bb.lastAccess + Qb * this._refillInterval)
      }
      consumeRateLimit(bb) {
        var Lb;
        const Qb = Date.now(),
          Yb = String(bb);
        let Vb = this._buckets[Yb];
        return Vb ? this._applyRefill(Vb, Qb) : (Vb = {
          tokens: this._bucketSize,
          lastAccess: Qb
        }, this._buckets[Yb] = Vb), 0 === Vb.tokens || (Vb.tokens--, 0 === Vb.tokens && (null === (Lb = this._onBucketRateLimited) || void 0 === Lb || Lb.call(this, bb)), 0 === Vb.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const nQ = "Mobile",
      vQ = "Android",
      RQ = "Tablet",
      dQ = "Android Tablet",
      bY = "iPad",
      LY = "Apple Watch",
      QY = "Safari",
      YY = "BlackBerry",
      VY = "Samsung Internet",
      HY = "Chrome",
      SY = "Chrome iOS",
      rY = "Internet Explorer",
      fY = "Internet Explorer Mobile",
      mY = "Opera",
      AY = "Microsoft Edge",
      FY = "Firefox",
      wY = "Firefox iOS",
      XY = "Nintendo",
      GY = "PlayStation",
      TY = "Xbox",
      kY = "Android Mobile",
      iY = "Mobile Safari",
      aY = "Windows",
      lY = "Windows Phone",
      NY = "Nokia",
      sY = "Ouya",
      xY = "Generic " + nQ.toLowerCase(),
      zY = "Generic " + RQ.toLowerCase(),
      PY = "Konqueror",
      gY = "Oculus Browser",
      JY = "Vivaldi",
      eY = "Yandex",
      KY = "Whale",
      pY = "DuckDuckGo",
      MY = "Pale Moon",
      oY = "Waterfox",
      jY = "Brave",
      IY = "Claude",
      EY = "Codex",
      OY = "ChatGPT",
      BY = "Google Search App",
      hY = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      tY = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      CY = new RegExp(TY, "i"),
      qY = new RegExp("PlayStation \\w+", "i"),
      uY = new RegExp("Nintendo \\w+", "i"),
      cY = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      yY = {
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
      WY = function(bb, Lb, Qb, Yb) {
        Lb = Lb || "";
        const Vb = function(bb) {
          return (null == bb ? void 0 : bb.brave) ? jY : null
        }(Qb);
        return Vb || ((null == Yb ? void 0 : Yb.detectGoogleSearchApp) && wQ(bb, "GSA/") ? BY : wQ(bb, " OPR/") && wQ(bb, "Mini") ? "Opera Mini" : wQ(bb, " OPR/") ? mY : cY.test(bb) ? YY : wQ(bb, "IEMobile") || wQ(bb, "WPDesktop") ? fY : wQ(bb, "OculusBrowser") ? gY : wQ(bb, "SamsungBrowser") ? VY : wQ(bb, "Edge") || wQ(bb, "Edg/") ? AY : wQ(bb, "Vivaldi/") ? JY : wQ(bb, "YaBrowser/") ? eY : wQ(bb, "Whale/") ? KY : wQ(bb, "DuckDuckGo/") || wQ(bb, "Ddg/") ? pY : wQ(bb, "Claude/") ? IY : wQ(bb, "Codex/") ? EY : wQ(bb, "ChatGPT/") ? OY : wQ(bb, "FBIOS") ? "Facebook Mobile" : wQ(bb, "UCWEB") || wQ(bb, "UCBrowser") ? "UC Browser" : wQ(bb, "CriOS") ? SY : wQ(bb, "CrMo") || wQ(bb, HY) ? HY : wQ(bb, vQ) && wQ(bb, QY) ? kY : wQ(bb, "FxiOS") ? wY : wQ(bb.toLowerCase(), PY.toLowerCase()) ? PY : wQ(bb, "Brave/") ? jY : ((bb, Lb) => Lb && wQ(Lb, "Apple") || function(bb) {
          return wQ(bb, QY) && !wQ(bb, HY) && !wQ(bb, vQ)
        }(bb))(bb, Lb) ? wQ(bb, nQ) ? iY : QY : wQ(bb, "PaleMoon/") ? MY : wQ(bb, "Waterfox/") ? oY : wQ(bb, FY) ? FY : wQ(bb, "MSIE") || wQ(bb, "Trident/") ? rY : wQ(bb, "Gecko") ? FY : "")
      },
      DY = {
        [fY]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [AY]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [HY]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [SY]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [QY]: [hY],
        [iY]: [hY],
        [mY]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [FY]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [wY]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [PY]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [YY]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), hY],
        [kY]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [VY]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [gY]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [JY]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [eY]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [KY]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [jY]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [IY]: [tY],
        [EY]: [tY],
        [OY]: [tY],
        [pY]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [MY]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [oY]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [BY]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [rY]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      UY = function(bb, Lb, Qb, Yb) {
        const Vb = WY(bb, Lb, Qb, Yb),
          Hb = DY[Vb];
        if (zQ(Hb)) return null;
        for (let Sb = 0; Hb.length > Sb; Sb++) {
          const Lb = bb.match(Hb[Sb]);
          if (Lb) return parseFloat(Lb[Lb.length - 2])
        }
        return null
      },
      ZY = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), bb => [TY, bb && bb[1] || ""]],
        [new RegExp(XY, "i"), [XY, ""]],
        [new RegExp(GY, "i"), [GY, ""]],
        [cY, [YY, ""]],
        [new RegExp(aY, "i"), (bb, Lb) => {
          if (/Phone/.test(Lb) || /WPDesktop/.test(Lb)) return [lY, ""];
          if (new RegExp(nQ).test(Lb) && !/IEMobile\b/.test(Lb)) return ["Windows Mobile", ""];
          const Qb = /Windows NT ([0-9.]+)/i.exec(Lb);
          if (Qb && Qb[1]) {
            let bb = yY[Qb[1]] || "";
            return /arm/i.test(Lb) && (bb = "RT"), [aY, bb]
          }
          return [aY, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, bb => bb && bb[3] ? ["iOS", [bb[3], bb[4], bb[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, bb => {
          let Lb = "";
          return bb && bb.length >= 3 && (Lb = zQ(bb[2]) ? bb[3] : bb[2]), ["watchOS", Lb]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), bb => bb && bb[2] ? [vQ, [bb[2], bb[3], bb[4] || "0"].join(".")] : [vQ, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, bb => {
          const Lb = ["Mac OS X", ""];
          return bb && bb[1] && (Lb[1] = [bb[1], bb[2], bb[3] || "0"].join(".")), Lb
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      nY = function(bb) {
        for (let Lb = 0; ZY.length > Lb; Lb++) {
          const [Qb, Yb] = ZY[Lb], Vb = Qb.exec(bb), Hb = Vb && (NQ(Yb) ? Yb(Vb, bb) : Yb);
          if (Hb) return Hb
        }
        return ["", ""]
      },
      vY = function(bb) {
        return uY.test(bb) ? XY : qY.test(bb) ? GY : CY.test(bb) ? TY : new RegExp(sY, "i").test(bb) ? sY : new RegExp("(Windows Phone|WPDesktop)", "i").test(bb) ? lY : /iPad/.test(bb) ? bY : /iPod/.test(bb) ? "iPod Touch" : /iPhone/.test(bb) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(bb) ? LY : cY.test(bb) ? YY : /(kobo)\s(ereader|touch)/i.test(bb) ? "Kobo" : new RegExp(NY, "i").test(bb) ? NY : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(bb) || /(kf[a-z]+)( bui|\)).+silk\//i.test(bb) ? "Kindle Fire" : /(Android|ZTE)/i.test(bb) ? new RegExp(nQ).test(bb) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(bb) || /pixel[\daxl ]{1,6}/i.test(bb) && !/pixel c/i.test(bb) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(bb) || /lmy47v/i.test(bb) && !/QTAQZ3/i.test(bb) ? vQ : dQ : new RegExp("(pda|Mobile)", "i").test(bb) ? xY : new RegExp(RQ, "i").test(bb) && !new RegExp("Tablet pc", "i").test(bb) ? zY : ""
      },
      RY = function(bb, Lb) {
        var Qb;
        const Yb = vY(bb);
        return Yb === bY || Yb === dQ || "Kobo" === Yb || "Kindle Fire" === Yb || Yb === zY ? RQ : Yb === XY || Yb === TY || Yb === GY || Yb === sY ? "Console" : Yb === LY ? "Wearable" : Yb ? nQ : "Android" === (null == Lb ? void 0 : Lb.userAgentDataPlatform) && (null !== (Qb = null == Lb ? void 0 : Lb.maxTouchPoints) && void 0 !== Qb ? Qb : 0) > 0 ? 600 > Math.min(null !== (Vb = null == Lb ? void 0 : Lb.screenWidth) && void 0 !== Vb ? Vb : 0, null !== (Hb = null == Lb ? void 0 : Lb.screenHeight) && void 0 !== Hb ? Hb : 0) / (null !== (Sb = null == Lb ? void 0 : Lb.devicePixelRatio) && void 0 !== Sb ? Sb : 1) ? nQ : RQ : "Desktop";
        var Vb, Hb, Sb
      },
      dY = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      bV = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", dY],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", dY],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", dY],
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
      LV = "[Truncated]",
      QV = "[Unserializable]";

    function YV(bb) {
      let Lb = "";
      for (let Qb = 0; bb.length > Qb; Qb++) {
        const Yb = bb.charCodeAt(Qb);
        if (55296 > Yb || Yb > 56319) Lb += 56320 > Yb || Yb > 57343 ? bb[Qb] : "\ufffd";
        else {
          const Yb = bb.charCodeAt(Qb + 1);
          56320 > Yb || Yb > 57343 ? Lb += "\ufffd" : (Lb += bb[Qb] + bb[Qb + 1], Qb++)
        }
      }
      return Lb
    }

    function VV(bb, Lb) {
      if (!Lb) return bb;
      let Qb = [];
      try {
        Qb = Object.keys(Lb)
      } catch (bb) {
        Qb = []
      }
      for (const Yb of Qb) {
        let Qb;
        try {
          Qb = Lb[Yb]
        } catch (bb) {
          Qb = QV
        }
        Object.defineProperty(bb, Yb, {
          value: Qb,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return bb
    }
    Date, Date;
    const HV = 3e5;
    var SV = class {
      record(bb) {
        if ("too-large" === bb.kind) return;
        if ("retry-later" !== bb.kind) return void this.reset();
        if (!bb.retryAfterMs) return;
        const Lb = this.isOpen(),
          Qb = Date.now(),
          Yb = Math.min(bb.retryAfterMs, HV);
        if (!Lb) return this._installedAt = Qb, void(this._until = Qb + Yb);
        this._until = Math.max(this._until, Math.min(Qb + Yb, this._installedAt + HV))
      }
      remainingMs() {
        const bb = Date.now();
        if (this._installedAt - 5e3 > bb) return this.reset(), 0;
        const Lb = Math.min(HV, Math.max(0, this._until - bb));
        return 0 === Lb && this.reset(), Lb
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
    const rV = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function fV(bb, Lb) {
      return "string" == typeof(Qb = bb) && rV.test(Qb) ? bb : Lb();
      var Qb
    }

    function mV(bb, Lb) {
      const Qb = new Error(Lb);
      try {
        Object.defineProperty(Qb, "name", {
          value: bb,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (bb) {}
      return Qb
    }

    function AV(bb) {
      return bb ? bb.split("#")[0] : bb
    }

    function FV(bb) {
      try {
        return bb()
      } catch (bb) {
        return
      }
    }

    function wV(bb, Lb) {
      const Qb = setTimeout(bb, Lb);
      return null != Qb && Qb.unref && (null == Qb || Qb.unref()), Qb
    }

    function XV(bb, Lb, Qb) {
      return GV.apply(this, arguments)
    }

    function GV() {
      return (GV = cQ((function*(bb, Lb, Qb) {
        let Yb;
        try {
          return yield Promise.race([bb, new Promise(((bb, Vb) => {
            Yb = wV((() => {
              try {
                null == Qb || Qb(), bb()
              } catch (bb) {
                Vb(bb)
              }
            }), Lb)
          }))])
        } finally {
          clearTimeout(Yb)
        }
      }))).apply(this, arguments)
    }

    function TV(bb) {
      return TV = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(bb) {
        return typeof bb
      } : function(bb) {
        return bb && "function" == typeof Symbol && bb.constructor === Symbol && bb !== Symbol.prototype ? "symbol" : typeof bb
      }, TV(bb)
    }

    function kV(bb, Lb, Qb) {
      return (Lb = function(bb) {
        var Lb = function(bb) {
          if ("object" != TV(bb) || !bb) return bb;
          var Lb = bb[Symbol.toPrimitive];
          if (void 0 !== Lb) {
            var Qb = Lb.call(bb, "string");
            if ("object" != TV(Qb)) return Qb;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(bb)
        }(bb);
        return "symbol" == TV(Lb) ? Lb : Lb + ""
      }(Lb)) in bb ? Object.defineProperty(bb, Lb, {
        value: Qb,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : bb[Lb] = Qb, bb
    }

    function iV(bb, Lb) {
      var Qb = Object.keys(bb);
      if (Object.getOwnPropertySymbols) {
        var Yb = Object.getOwnPropertySymbols(bb);
        Lb && (Yb = Yb.filter((function(Lb) {
          return Object.getOwnPropertyDescriptor(bb, Lb).enumerable
        }))), Qb.push.apply(Qb, Yb)
      }
      return Qb
    }

    function aV(bb) {
      for (var Lb = 1; arguments.length > Lb; Lb++) {
        var Qb = null != arguments[Lb] ? arguments[Lb] : {};
        Lb % 2 ? iV(Object(Qb), !0).forEach((function(Lb) {
          kV(bb, Lb, Qb[Lb])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(bb, Object.getOwnPropertyDescriptors(Qb)) : iV(Object(Qb)).forEach((function(Lb) {
          Object.defineProperty(bb, Lb, Object.getOwnPropertyDescriptor(Qb, Lb))
        }))
      }
      return bb
    }
    let lV, NV, sV, xV;

    function zV(bb) {
      var Lb;
      const Qb = globalThis._posthogChunkIds,
        Yb = globalThis._debugIds;
      if (!Qb && !Yb) return;
      const Vb = Qb ? Object.keys(Qb) : [],
        Hb = Yb ? Object.keys(Yb) : [];
      if (xV && PV(Qb, Vb, NV) && PV(Yb, Hb, sV)) return xV;
      NV = Qb ? aV({}, Qb) : void 0, sV = Yb ? aV({}, Yb) : void 0, xV = {}, null !== (Lb = lV) && void 0 !== Lb || (lV = {});
      const Sb = (Lb, Qb) => {
        for (const Vb of Lb) {
          const Lb = Qb[Vb];
          if (!Lb) continue;
          const Hb = null == lV ? void 0 : lV[Vb];
          if (Hb) {
            xV[Hb] = Lb;
            continue
          }
          const Sb = bb(Vb);
          for (let bb = Sb.length - 1; bb >= 0; bb--) {
            var Yb;
            const Qb = null === (Yb = Sb[bb]) || void 0 === Yb ? void 0 : Yb.filename;
            if (Qb) {
              xV[Qb] = Lb, lV[Vb] = Qb;
              break
            }
          }
        }
      };
      return Yb && Sb(Hb, Yb), Qb && Sb(Vb, Qb), xV
    }

    function PV(bb, Lb, Qb) {
      return bb && Qb ? Lb.length === Object.keys(Qb).length && Lb.every((Lb => bb[Lb] === Qb[Lb])) : bb === Qb
    }
    var gV = class {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = bb, this.stackParser = Lb, this.modifiers = Qb
      }
      buildFromUnknown(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qb = Lb && Lb.mechanism || {
            handled: !0,
            type: "generic"
          },
          Yb = this.buildCoercingContext(Qb, Lb, 0).apply(bb),
          Vb = this.buildParsingContext(Lb),
          Hb = this.parseStacktrace(Yb, Vb);
        return {
          $exception_list: this.convertToExceptionList(Hb, Qb),
          $exception_level: "error"
        }
      }
      modifyFrames(bb) {
        var Lb = this;
        return cQ((function*() {
          for (const Qb of bb) Qb.stacktrace && Qb.stacktrace.frames && lQ(Qb.stacktrace.frames) && (Qb.stacktrace.frames = yield Lb.applyModifiers(Qb.stacktrace.frames));
          return bb
        }))()
      }
      coerceFallback(bb) {
        var Lb;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Lb = bb.syntheticException) || void 0 === Lb ? void 0 : Lb.stack,
          synthetic: !0
        }
      }
      parseStacktrace(bb, Lb) {
        var Qb;
        let Yb, Vb;
        if (null != bb.cause && (Yb = this.parseStacktrace(bb.cause, Lb)), "" != bb.stack && null != bb.stack) try {
          Vb = this.applyChunkIds(this.stackParser(bb.stack, bb.synthetic ? Lb.skipFirstLines : 0), Lb.chunkIdMap)
        } catch (bb) {}
        return aV(aV({}, bb), {}, {
          cause: Yb,
          stack: Vb,
          errors: null === (Qb = bb.errors) || void 0 === Qb ? void 0 : Qb.map((bb => this.parseStacktrace(bb, Lb)))
        })
      }
      applyChunkIds(bb, Lb) {
        return bb.map((bb => (bb.filename && Lb && (bb.chunk_id = Lb[bb.filename]), bb)))
      }
      applyCoercers(bb, Lb) {
        for (const Qb of this.coercers)
          if (Qb.match(bb)) return Qb.coerce(bb, Lb);
        return this.coerceFallback(Lb)
      }
      applyModifiers(bb) {
        var Lb = this;
        return cQ((function*() {
          let Qb = bb;
          for (const bb of Lb.modifiers) Qb = yield bb(Qb);
          return Qb
        }))()
      }
      convertToExceptionList(bb, Lb) {
        const Qb = [],
          Yb = (bb, Vb, Hb) => {
            var Sb;
            const rb = Qb.length,
              fb = void 0 === Vb ? aV(aV({
                type: "string" == typeof Lb.type && Lb.type.length > 0 ? Lb.type : "generic"
              }, "boolean" == typeof Lb.handled ? {
                handled: Lb.handled
              } : void 0 === Lb.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Lb.synthetic ? Lb.synthetic : bb.synthetic,
                exception_id: rb
              }) : {
                type: "chained",
                source: Hb,
                synthetic: bb.synthetic,
                exception_id: rb,
                parent_id: Vb
              },
              mb = {
                type: bb.type,
                value: bb.value,
                mechanism: fb
              };
            bb.stack && (mb.stacktrace = {
              type: "raw",
              frames: bb.stack
            }), Qb.push(mb), bb.cause && Yb(bb.cause, rb, "cause");
            for (const Lb of null !== (Sb = bb.errors) && void 0 !== Sb ? Sb : []) Yb(Lb, rb, "member")
          };
        return Yb(bb), Qb
      }
      buildParsingContext(bb) {
        var Lb;
        return {
          chunkIdMap: zV(this.stackParser),
          skipFirstLines: null !== (Lb = bb.skipFirstLines) && void 0 !== Lb ? Lb : 1
        }
      }
      getAggregateErrors(bb) {
        try {
          if (OQ(bb)) {
            let Qb = Object.getPrototypeOf(bb);
            for (let Yb = 0; Qb && 100 > Yb; Yb++) {
              var Lb;
              const Yb = null === (Lb = Object.getOwnPropertyDescriptor(Qb, "constructor")) || void 0 === Lb ? void 0 : Lb.value;
              if ("function" == typeof Yb && "AggregateError" === Yb.name) {
                const Lb = bb.errors;
                return lQ(Lb) ? Lb : void 0
              }
              Qb = Object.getPrototypeOf(Qb)
            }
          }
        } catch (bb) {}
      }
      buildCoercingContext(bb, Lb) {
        var Qb = this;
        let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Vb = 0,
          Hb = 0,
          Sb = !1;
        const rb = new Set,
          fb = [],
          mb = {},
          Ab = function(bb, Lb) {
            let Yb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Ab = Fb(Lb, Yb),
              wb = Ab.apply;
            if (Ab.apply = Lb => {
                fb.push(bb);
                try {
                  return wb(Lb)
                } finally {
                  fb.pop()
                }
              }, Yb > 4 || Yb > 0 && -1 !== fb.indexOf(bb)) return Qb.coerceFallback(Ab);
            const Xb = "object" == typeof bb && null !== bb || "function" == typeof bb;
            if (0 === Yb && Vb >= 50 || Xb && rb.has(bb)) return;
            Xb && rb.add(bb), 0 === Yb && Vb++;
            const Gb = Qb.getAggregateErrors(bb);
            let Tb, kb;
            Sb || (Sb = !!Gb);
            try {
              if (Tb = Qb.applyCoercers(bb, Ab), !Tb) throw mb
            } catch (bb) {
              if (bb === mb) return void(0 === Yb && Vb--);
              if (!Sb) throw bb;
              Tb = Qb.coerceFallback(Ab)
            }
            if (!Gb || Vb >= 50) return Tb;
            try {
              kb = Gb.length
            } catch (bb) {
              return Tb
            }
            if (!Number.isInteger(kb) || 0 > kb || kb > 4294967295) return Tb;
            const ib = [];
            for (let Sb = 0; 50 > Vb && 1e3 > Hb && kb > Sb; Sb++) {
              let Yb;
              Hb++;
              try {
                Yb = Ab.next(Gb[Sb])
              } catch (bb) {
                Vb++, Yb = Qb.coerceFallback(Fb(Lb + 1))
              }
              Yb && ib.push(Yb)
            }
            return aV(aV({}, Tb), {}, {
              errors: ib
            })
          },
          Fb = function(Qb) {
            let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return aV(aV({}, Lb), {}, {
              syntheticException: 0 == Qb ? Lb.syntheticException : void 0,
              mechanism: 0 == Qb ? bb : {},
              apply(bb) {
                const Lb = Ab(bb, Qb, Yb + 1);
                if (!Lb) throw mb;
                return Lb
              },
              next: bb => Ab(bb, Qb + 1)
            })
          },
          wb = Fb(Yb);
        return aV(aV({}, wb), {}, {
          apply: bb => {
            var Lb;
            return null !== (Lb = Ab(bb, Yb)) && void 0 !== Lb ? Lb : this.coerceFallback(wb)
          }
        })
      }
    };
    const JV = /^([a-z][a-z0-9.+-]+):/i,
      eV = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function KV(bb) {
      if (!bb || "<anonymous>" === bb) return !1;
      const Lb = JV.exec(bb);
      return !Lb || eV.includes(Lb[1].toLowerCase())
    }

    function pV(bb, Lb, Qb, Yb, Vb) {
      const Hb = {
        platform: bb,
        filename: Lb,
        function: "<anonymous>" === Qb ? "?" : Qb,
        in_app: KV(Lb)
      };
      return zQ(Yb) || (Hb.lineno = Yb), zQ(Vb) || (Hb.colno = Vb), Hb
    }
    const MV = (bb, Lb) => {
        const Qb = -1 !== bb.indexOf("safari-extension"),
          Yb = -1 !== bb.indexOf("safari-web-extension");
        return Qb || Yb ? [-1 !== bb.indexOf("@") ? bb.split("@")[0] : "?", Qb ? `safari-extension:${Lb}` : `safari-web-extension:${Lb}`] : [bb, Lb]
      },
      oV = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      jV = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      IV = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      EV = (bb, Lb) => {
        const Qb = oV.exec(bb);
        if (Qb) {
          const [, bb, Yb, Vb] = Qb;
          return pV(Lb, bb, "?", +Yb, +Vb)
        }
        const Yb = jV.exec(bb);
        if (Yb) {
          if (Yb[2] && 0 === Yb[2].indexOf("eval")) {
            const bb = IV.exec(Yb[2]);
            bb && (Yb[2] = bb[1], Yb[3] = bb[2], Yb[4] = bb[3])
          }
          const [bb, Qb] = MV(Yb[1] || "?", Yb[2]);
          return pV(Lb, Qb, bb, Yb[3] ? +Yb[3] : void 0, Yb[4] ? +Yb[4] : void 0)
        }
      },
      OV = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      BV = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      hV = (bb, Lb) => {
        const Qb = OV.exec(bb);
        if (Qb) {
          if (Qb[3] && Qb[3].indexOf(" > eval") > -1) {
            const bb = BV.exec(Qb[3]);
            bb && (Qb[1] = Qb[1] || "eval", Qb[3] = bb[1], Qb[4] = bb[2], Qb[5] = "")
          }
          let bb = Qb[3],
            Yb = Qb[1] || "?";
          return [Yb, bb] = MV(Yb, bb), pV(Lb, bb, Yb, Qb[4] ? +Qb[4] : void 0, Qb[5] ? +Qb[5] : void 0)
        }
      },
      tV = /\(error: (.*)\)/;

    function CV(bb, Lb) {
      return bb.filename === Lb.filename && bb.function === Lb.function && bb.module === Lb.module && bb.lineno === Lb.lineno && bb.colno === Lb.colno
    }

    function qV(bb) {
      for (let Lb = 1; 10 >= Lb; Lb++) {
        const Qb = bb.length - 2 * Lb;
        if (0 > Qb) break;
        let Yb = !0;
        for (let Vb = 0; Lb > Vb; Vb++)
          if (!CV(bb[Qb + Vb], bb[Qb + Lb + Vb])) {
            Yb = !1;
            break
          } if (Yb) {
          for (let Yb = 0; Lb > Yb; Yb++) bb[Qb + Yb] = bb[Qb + Lb + Yb];
          return bb.length = Qb + Lb, {
            start: Qb,
            length: Lb
          }
        }
      }
    }

    function uV(bb, Lb) {
      const Qb = Lb.start + Lb.length,
        Yb = yV(bb, Lb);
      Yb && bb.splice(Qb + Yb === bb.length ? Qb : Lb.start, Yb)
    }

    function cV(bb, Lb) {
      let Qb = Lb.start;
      for (; Qb > 0 && CV(bb[Qb - 1], bb[Qb - 1 + Lb.length]);) Qb--;
      return Lb.start - Qb
    }

    function yV(bb, Lb) {
      const Qb = Lb.start + Lb.length;
      let Yb = Qb;
      for (; bb.length > Yb && CV(bb[Yb], bb[Yb - Lb.length]);) Yb++;
      return Yb - Qb
    }

    function WV(bb, Lb) {
      const Qb = Lb[0];
      let Yb = bb.length - (Qb ? cV(bb, Qb) : 0);
      for (const Vb of Lb) Yb -= yV(bb, Vb);
      return Yb
    }

    function DV(bb, Lb, Qb) {
      for (let Yb = 0; bb.length > Yb; Yb++) {
        const Vb = bb[(Lb + Yb) % bb.length],
          Hb = bb[(Qb + Yb) % bb.length];
        if (Vb !== Hb) return Hb > Vb
      }
      return !1
    }
    var UV = class {
        match(bb) {
          return this.isDOMException(bb) || this.isDOMError(bb)
        }
        coerce(bb, Lb) {
          const Qb = PQ(bb.stack);
          return {
            type: this.getType(bb),
            value: this.getValue(bb),
            stack: Qb ? bb.stack : void 0,
            cause: bb.cause ? Lb.next(bb.cause) : void 0,
            synthetic: !1
          }
        }
        getType(bb) {
          return this.isDOMError(bb) ? "DOMError" : "DOMException"
        }
        getValue(bb) {
          const Lb = bb.name || (this.isDOMError(bb) ? "DOMError" : "DOMException");
          return bb.message ? `${Lb}: ${bb.message}` : Lb
        }
        isDOMException(bb) {
          return EQ(bb, "DOMException")
        }
        isDOMError(bb) {
          return EQ(bb, "DOMError")
        }
      },
      ZV = class {
        match(bb) {
          return OQ(bb)
        }
        coerce(bb, Lb) {
          var Qb;
          const Yb = this.getStack(bb),
            Vb = void 0 === Yb ? null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack : void 0,
            Hb = !!Vb;
          return {
            type: this.getType(bb),
            value: this.getMessage(bb, Lb),
            stack: null != Yb ? Yb : Vb,
            cause: bb.cause ? Lb.next(bb.cause) : void 0,
            synthetic: Hb
          }
        }
        getType(bb) {
          return bb.name || bb.constructor.name
        }
        getMessage(bb, Lb) {
          const Qb = bb.message;
          return String(Qb.error && "string" == typeof Qb.error.message ? Qb.error.message : Qb)
        }
        getStack(bb) {
          try {
            const Lb = bb.stacktrace;
            if ("string" == typeof Lb && Lb.length > 0) return Lb;
            const Qb = bb.stack;
            return "string" == typeof Qb && Qb.length > 0 ? Qb : void 0
          } catch (bb) {
            return
          }
        }
      },
      nV = class {
        match(bb) {
          return !!EQ(bb, "ErrorEvent") && (null != bb.error || this._hasUsableMessage(bb))
        }
        coerce(bb, Lb) {
          var Qb;
          if (null != bb.error) return Lb.apply(bb.error);
          const Yb = Lb.apply(bb.message);
          return aV(aV({}, Yb), {}, {
            stack: null !== (Qb = this._buildLocationStack(bb)) && void 0 !== Qb ? Qb : Yb.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(bb) {
          return PQ(bb.message) && bb.message.length > 0
        }
        _buildLocationStack(bb) {
          var Lb, Qb;
          const Yb = bb,
            Vb = null !== (Lb = Yb.lineno) && void 0 !== Lb ? Lb : 0,
            Hb = null !== (Qb = Yb.colno) && void 0 !== Qb ? Qb : 0;
          if (PQ(Yb.filename) && 0 !== Yb.filename.length && 0 !== Vb) return `Error\n    at ${Yb.filename}:${Vb}:${Hb}`
        }
      };
    const vV = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var RV = class {
      match(bb) {
        return "string" == typeof bb
      }
      coerce(bb, Lb) {
        var Qb;
        const [Yb, Vb] = this.getInfos(bb);
        return {
          type: null != Yb ? Yb : "Error",
          value: null != Vb ? Vb : bb,
          stack: null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack,
          synthetic: !0
        }
      }
      getInfos(bb) {
        let Lb = "Error",
          Qb = bb;
        const Yb = bb.match(vV);
        return Yb && (Lb = Yb[1], Qb = Yb[2]), [Lb, Qb]
      }
    };
    const dV = ["fatal", "error", "warning", "log", "info", "debug"];

    function bH(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const Qb = Object.keys(bb);
      if (Qb.sort(), !Qb.length) return "[object has no keys]";
      for (let Yb = Qb.length; Yb > 0; Yb--) {
        const bb = Qb.slice(0, Yb).join(", ");
        if (Lb >= bb.length) return Yb === Qb.length ? bb : bb.length > Lb ? `${bb.slice(0,Lb)}...` : bb
      }
      return ""
    }
    var LH = class {
        match(bb) {
          return "object" == typeof bb && null !== bb
        }
        coerce(bb, Lb) {
          var Qb, Yb;
          const Vb = this.getErrorPropertyFromObject(bb);
          return Vb ? Lb.apply(Vb) : {
            type: this.getType(bb),
            value: this.getValue(bb),
            stack: null !== (Qb = this.getStack(bb)) && void 0 !== Qb ? Qb : null === (Yb = Lb.syntheticException) || void 0 === Yb ? void 0 : Yb.stack,
            level: this.isSeverityLevel(bb.level) ? bb.level : "error",
            synthetic: !0
          }
        }
        getType(bb) {
          if (BQ(bb)) return bb.constructor.name;
          const Lb = "name" in bb ? bb.name : void 0;
          return PQ(Lb) && !gQ(Lb) ? Lb : "Error"
        }
        getValue(bb) {
          if ("name" in bb && "string" == typeof bb.name) {
            let Lb = `'${bb.name}' captured as exception`;
            return "message" in bb && "string" == typeof bb.message && (Lb += ` with message: '${bb.message}'`), Lb
          }
          if ("message" in bb && "string" == typeof bb.message) return bb.message;
          const Lb = this.getObjectClassName(bb);
          return `${Lb&&"Object"!==Lb?`'${Lb}'`:"Object"} captured as exception with keys: ${bH(bb)}`
        }
        isSeverityLevel(bb) {
          return PQ(bb) && !gQ(bb) && dV.indexOf(bb) >= 0
        }
        getStack(bb) {
          try {
            return PQ(bb.stacktrace) && bb.stacktrace.length > 0 ? bb.stacktrace : PQ(bb.stack) && bb.stack.length > 0 ? bb.stack : void 0
          } catch (bb) {
            return
          }
        }
        getErrorPropertyFromObject(bb) {
          for (const Lb in bb)
            if ({}.hasOwnProperty.call(bb, Lb)) {
              const Qb = bb[Lb];
              if (OQ(Qb)) return Qb
            }
        }
        getObjectClassName(bb) {
          try {
            const Lb = Object.getPrototypeOf(bb);
            return Lb ? Lb.constructor.name : void 0
          } catch (bb) {
            return
          }
        }
      },
      QH = class {
        match(bb) {
          return BQ(bb)
        }
        coerce(bb, Lb) {
          var Qb;
          const Yb = bb.constructor.name;
          return {
            type: Yb,
            value: `${Yb} captured as exception with keys: ${bH(bb)}`,
            stack: null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack,
            synthetic: !0
          }
        }
      },
      YH = class {
        match(bb) {
          return IQ(bb)
        }
        coerce(bb, Lb) {
          var Qb;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(bb)}`,
            stack: null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack,
            synthetic: !0
          }
        }
      },
      VH = class {
        match(bb) {
          return EQ(bb, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(bb)
        }
        isCustomEventWrappingRejection(bb) {
          if (!BQ(bb)) return !1;
          try {
            const Lb = bb.detail;
            return null != Lb && "object" == typeof Lb && "reason" in Lb
          } catch (bb) {
            return !1
          }
        }
        coerce(bb, Lb) {
          var Qb;
          const Yb = this.getUnhandledRejectionReason(bb);
          return IQ(Yb) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Yb)}`,
            stack: null === (Qb = Lb.syntheticException) || void 0 === Qb ? void 0 : Qb.stack,
            synthetic: !0
          } : Lb.apply(Yb)
        }
        getUnhandledRejectionReason(bb) {
          try {
            if ("reason" in bb) return bb.reason;
            if ("detail" in bb && null != bb.detail && "object" == typeof bb.detail && "reason" in bb.detail) return bb.detail.reason
          } catch (bb) {}
          return bb
        }
      };
    const HH = "$message",
      SH = "$timestamp",
      rH = new Set([HH, SH]),
      fH = {
        enabled: !0,
        max_bytes: 32768
      };

    function mH(bb) {
      var Lb;
      return bb ? {
        enabled: null !== (Lb = bb.enabled) && void 0 !== Lb ? Lb : fH.enabled,
        max_bytes: FH(bb.max_bytes, fH.max_bytes)
      } : aV({}, fH)
    }
    var AH = class {
      constructor(bb) {
        this._entries = [], this._totalBytes = 0, this._config = mH(bb)
      }
      setConfig(bb) {
        this._config = mH(bb), this._trimToMaxBytes()
      }
      add(bb) {
        const Lb = function(bb) {
          let Lb;
          try {
            Lb = TQ(bb)
          } catch (bb) {
            return
          }
          try {
            const bb = JSON.parse(Lb);
            if (!sQ(bb)) return;
            const Qb = bb,
              Yb = Qb[HH],
              Vb = Qb[SH];
            if (!PQ(Yb) || 0 === Yb.trim().length) return;
            if (!PQ(Vb) && !KQ(Vb)) return;
            return {
              step: Qb,
              json: Lb
            }
          } catch (bb) {
            return
          }
        }(bb);
        if (!Lb) return;
        const Qb = function(bb) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(bb).length;
          const Lb = encodeURIComponent(bb);
          let Qb = 0;
          for (let Yb = 0; Lb.length > Yb; Yb++) "%" === Lb[Yb] ? (Qb += 1, Yb += 2) : Qb += 1;
          return Qb
        }(Lb.json);
        Qb > this._config.max_bytes || (this._entries.push({
          step: Lb.step,
          bytes: Qb
        }), this._totalBytes += Qb, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((bb => bb.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const bb = this._entries.shift();
          bb && (this._totalBytes -= bb.bytes)
        }
      }
    };

    function FH(bb, Lb) {
      if (!KQ(bb) || 1 / 0 === bb || -1 / 0 === bb) return Lb;
      const Qb = Math.floor(bb);
      return 0 > Qb ? Lb : Qb
    }
    const wH = bb => {
      if ("string" != typeof bb) return bb;
      try {
        return JSON.parse(bb)
      } catch (Vb) {
        return bb
      }
    };

    function XH(bb) {
      return "string" == typeof bb || bb
    }

    function GH(bb) {
      return "string" == typeof bb ? bb : void 0
    }
    const TH = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      kH = "NativeGzipValidationError",
      iH = bb => bb.length >= 2 && 31 === bb[0] && 139 === bb[1],
      aH = (bb, Lb) => bb === mQ.GZipJS || Lb === mQ.GZipJS || "gzip" === Lb,
      lH = bb => !(!bb || "object" != typeof bb) && "NotReadableError" === ("name" in bb ? String(bb.name) : "");
    let NH;
    const sH = bb => {
        throw mV(kH, `Native gzip produced invalid output: ${bb}`)
      },
      xH = (zH = cQ((function*(bb, Lb) {
        18 > bb.size && sH("too-short");
        const Qb = new Uint8Array(yield bb.slice(0, 10).arrayBuffer());
        iH(Qb) && 8 === Qb[2] || sH("invalid-header");
        const Yb = new DataView(yield bb.slice(bb.size - 8).arrayBuffer());
        Yb.getUint32(0, !0) !== (bb => {
          const Lb = (() => {
            if (NH) return NH;
            NH = [];
            for (let bb = 0; 256 > bb; bb++) {
              let Lb = bb;
              for (let bb = 0; 8 > bb; bb++) Lb = 1 & Lb ? 3988292384 ^ Lb >>> 1 : Lb >>> 1;
              NH[bb] = Lb >>> 0
            }
            return NH
          })();
          let Qb = 4294967295;
          for (let Yb = 0; bb.length > Yb; Yb++) Qb = Lb[255 & (Qb ^ bb[Yb])] ^ Qb >>> 8;
          return (4294967295 ^ Qb) >>> 0
        })(Lb) && sH("invalid-crc");
        const Vb = Lb.length >>> 0;
        Yb.getUint32(4, !0) !== Vb && sH("invalid-size")
      })), function(bb, Lb) {
        return zH.apply(this, arguments)
      });
    var zH;

    function PH() {
      return PH = cQ((function*(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Lb = (new TextEncoder).encode(bb),
            Qb = new globalThis.CompressionStream("gzip"),
            Vb = Qb.writable.getWriter(),
            Hb = Vb.write(Lb).then((() => Vb.close())).catch((Yb = cQ((function*(bb) {
              try {
                yield Vb.abort(bb)
              } catch (bb) {}
              throw bb
            })), function(bb) {
              return Yb.apply(this, arguments)
            })),
            Sb = new Response(Qb.readable).blob(),
            [rb] = yield Promise.all([Sb, Hb]);
          return yield xH(rb, Lb), rb
        } catch (bb) {
          if (null == Qb ? void 0 : Qb.rethrow) throw bb;
          return Lb && console.error("Failed to gzip compress data", bb), null
        }
        var Yb
      })), PH.apply(this, arguments)
    }

    function gH(bb, Lb) {
      if (null == bb) return {};
      var Qb, Yb, Vb = function(bb, Lb) {
        if (null == bb) return {};
        var Qb = {};
        for (var Yb in bb)
          if ({}.hasOwnProperty.call(bb, Yb)) {
            if (Lb.includes(Yb)) continue;
            Qb[Yb] = bb[Yb]
          } return Qb
      }(bb, Lb);
      if (Object.getOwnPropertySymbols) {
        var Hb = Object.getOwnPropertySymbols(bb);
        for (Yb = 0; Hb.length > Yb; Yb++) Lb.includes(Qb = Hb[Yb]) || {}.propertyIsEnumerable.call(bb, Qb) && (Vb[Qb] = bb[Qb])
      }
      return Vb
    }
    const JH = "[redacted]",
      eH = /^[A-Za-z0-9+/\n\r]+=*$/,
      KH = /^[A-Za-z0-9_-]+={0,2}$/,
      pH = /[-_]/,
      MH = /^data:[^,\s]*;base64,/i,
      oH = /^[A-Za-z0-9+/_-]+={0,2}$/,
      jH = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      IH = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      EH = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      OH = /[\s<>"]/,
      BH = new RegExp(EH.source, "i"),
      hH = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      tH = new RegExp(`^${hH.source}`, "i"),
      CH = new RegExp(hH.source, "gi"),
      qH = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      uH = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      cH = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      yH = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      WH = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      DH = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      UH = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      ZH = /\b\d(?:[ ./-]?\d){12,}\b/g,
      nH = /\d+/g,
      vH = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      RH = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function dH(bb) {
      return function(bb) {
        return IH.test(bb)
      }(bb) || qH.test(bb) || uH.test(bb)
    }

    function bS(bb) {
      return bb.split("&", 129).length > 128
    }

    function LS(bb, Lb, Qb) {
      return dH(bb) || Lb.includes(";") && function(bb) {
        return bb.split(";").some((bb => dH(bb.split("=", 1)[0])))
      }(Lb) ? JH : BH.test(Lb) ? Qb ? rS(Lb, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : JH : Lb
    }

    function QS(bb, Lb) {
      const Qb = new URLSearchParams;
      let Yb = !1,
        Vb = !1;
      for (const [Hb, Sb] of new URLSearchParams(bb)) {
        const bb = fS(Hb),
          rb = fS(Sb);
        Yb || (Yb = bb !== Hb || rb !== Sb);
        const fb = LS(bb, rb, Lb);
        Yb || (Yb = fb !== rb), Vb = dH(bb) || fb !== rb, Qb.append(bb, fb)
      }
      return {
        changed: Yb,
        lastFieldSensitive: Vb,
        serialized: Qb.toString()
      }
    }

    function YS(bb, Lb) {
      if (!bb.includes("=")) return {
        value: VS(bb, Lb),
        lastFieldSensitive: !1
      };
      const Qb = QS(bb, Lb);
      return {
        value: Qb.changed ? Qb.serialized : bb,
        lastFieldSensitive: Qb.lastFieldSensitive
      }
    }

    function VS(bb, Lb) {
      return Lb ? rS(bb, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : BH.test(bb) ? JH : bb
    }

    function HS(bb, Lb, Qb) {
      return "#" === bb ? !Lb.fragment && (Lb.fragment = !0) : "?" === bb && (Lb.fragment ? "=" !== Qb && !Lb.fragmentQuery && (Lb.fragmentQuery = !0) : !Lb.query && (Lb.query = !0))
    }

    function SS(bb, Lb) {
      var Qb;
      if (bb.length > 8192 && tH.test(bb)) return JH;
      const {
        address: Yb,
        suffix: Vb
      } = Lb.stripPunctuation ? function(bb) {
        let Lb = bb.length;
        for (; Lb > 0 && ".,;:!?)]}'".includes(bb[Lb - 1]);) Lb--;
        return {
          address: bb.slice(0, Lb),
          suffix: bb.slice(Lb)
        }
      }(bb) : {
        address: bb,
        suffix: ""
      };
      let Hb;
      try {
        Hb = new URL(Yb)
      } catch (bb) {
        return JH + Vb
      }
      const Sb = Hb.search.slice(1),
        rb = "" !== Hb.hash,
        fb = function(bb) {
          const Lb = bb.slice(1),
            Qb = Lb.indexOf("?");
          return 0 > Qb ? {
            head: Lb,
            tail: null
          } : {
            head: Lb.slice(0, Qb),
            tail: Lb.slice(Qb + 1)
          }
        }(Hb.hash);
      if (bS(Sb) || bS(fb.head) || bS(null !== (Qb = fb.tail) && void 0 !== Qb ? Qb : "")) return JH + Vb;
      let mb = !1;
      (Hb.username || Hb.password) && (Hb.username = JH, Hb.password = "", mb = !0);
      const Ab = QS(Sb, Lb.allowNestedUrls);
      Ab.changed && (Hb.search = Ab.serialized, mb = !0);
      const Fb = YS(fb.head, Lb.allowNestedUrls),
        wb = null === fb.tail ? null : (Xb = fb.tail, Fb.lastFieldSensitive ? {
          value: "" === Xb ? "" : JH,
          lastFieldSensitive: !0
        } : YS(Xb, Lb.allowNestedUrls));
      var Xb;
      const Gb = null === wb ? Fb.value : `${Fb.value}?${wb.value}`;
      Gb !== Hb.hash.slice(1) && (Hb.hash = Gb, mb = !0);
      const Tb = rb ? null != wb ? wb : Fb : Ab;
      return (mb ? fS(Hb.toString()) : Yb) + (Tb.lastFieldSensitive ? "" : Vb)
    }

    function rS(bb, Lb) {
      return bb.replace(EH, (Qb => function(bb, Lb) {
        const Qb = function(bb) {
          if (!bb.includes("://")) return [];
          const Lb = [...bb.matchAll(CH)].map((bb => bb.index)),
            Qb = [],
            Yb = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Vb = 0,
            Hb = !1,
            Sb = "";
          for (let rb = 0; bb.length > rb && Lb.length > Vb; rb++) {
            Lb[Vb] === rb && (rb > 0 && "=" !== Sb && Qb.push(rb), Vb++);
            const fb = bb[rb];
            HS(fb, Yb, Sb) ? (Sb = fb, Hb = !0) : Hb && "=&".includes(fb) && (Sb = fb)
          }
          return Qb
        }(bb);
        if (0 === Qb.length) return SS(bb, Lb);
        let Yb = "",
          Vb = 0;
        for (const Hb of Qb) Yb += SS(bb.slice(Vb, Hb), aV(aV({}, Lb), {}, {
          stripPunctuation: !1
        })), Vb = Hb;
        return Yb + SS(bb.slice(Vb), Lb)
      }(Qb, aV(aV({}, Lb), {}, {
        stripPunctuation: Lb.stripPunctuation && Qb.length !== bb.length
      }))))
    }

    function fS(bb) {
      return bb.replace(jH, JH)
    }

    function mS(bb) {
      let Lb = 0,
        Qb = !1;
      for (let Yb = bb.length - 1; Yb >= 0; Yb--) {
        let Vb = bb.charCodeAt(Yb) - 48;
        if (0 > Vb || Vb > 9) return !1;
        Qb && (Vb *= 2, Vb > 9 && (Vb -= 9)), Lb += Vb, Qb = !Qb
      }
      return Lb % 10 == 0
    }

    function AS(bb) {
      const Lb = [];
      for (let Hb = nH.exec(bb); null !== Hb; Hb = nH.exec(bb)) Lb.push({
        digits: Hb[0],
        start: Hb.index,
        end: Hb.index + Hb[0].length
      });
      let Qb = "",
        Yb = 0,
        Vb = 0;
      for (; Lb.length > Vb;) {
        let Hb = "",
          Sb = -1;
        for (let bb = Vb; Lb.length > bb && (Hb += Lb[bb].digits, 19 >= Hb.length); bb++) Hb.length >= 13 && mS(Hb) && (Sb = bb);
        0 > Sb ? Vb++ : (Qb += bb.slice(Yb, Lb[Vb].start) + JH, Yb = Lb[Sb].end, Vb = Sb + 1)
      }
      return Qb + bb.slice(Yb)
    }
    const FS = {}.propertyIsEnumerable;

    function wS(bb, Lb) {
      try {
        return TS(bb, Lb, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (bb) {
        return []
      }
    }

    function XS(bb, Lb, Qb, Yb) {
      if (0 >= Qb.remainingNodes) return {
        stringValue: LV
      };
      if (Qb.remainingNodes--, MQ(bb)) return {
        boolValue: bb
      };
      if ("bigint" == typeof bb) return function(bb, Lb) {
        const Qb = bb.toString(),
          Yb = BigInt("9223372036854775808");
        return bb >= Yb || -Yb > bb ? (null == Lb || Lb.debug(`Attribute ${Qb} is outside the int64 range; encoding it as a string`), {
          stringValue: Qb
        }) : {
          intValue: Qb
        }
      }(bb, Lb);
      if ("number" == typeof bb) {
        if (!Number.isFinite(bb)) return {
          stringValue: String(bb)
        };
        if (Number.isInteger(bb)) {
          if (Number.isSafeInteger(bb)) return {
            intValue: String(bb)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(bb)
          };
          const Qb = BigInt(bb).toString();
          return bb >= 0x8000000000000000 || -0x8000000000000000 > bb ? (null == Lb || Lb.debug(`Attribute ${Qb} is outside the int64 range; encoding it as a string`), {
            stringValue: Qb
          }) : {
            intValue: Qb
          }
        }
        return {
          doubleValue: bb
        }
      }
      if ("string" == typeof bb) return {
        stringValue: YV(bb)
      };
      if ("function" == typeof bb) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof bb) return {
        stringValue: String(bb)
      };
      if ("object" == typeof bb && null !== bb) {
        if (Qb.ancestors.has(bb)) return {
          stringValue: "[Circular]"
        };
        if (Yb >= 20) return {
          stringValue: LV
        };
        if (bb instanceof Date) {
          const Lb = bb.getTime(),
            Qb = Number.isFinite(Lb) ? bb.toISOString() : String(bb);
          return {
            stringValue: "string" == typeof Qb ? YV(Qb) : String(Qb)
          }
        }
        Qb.ancestors.add(bb);
        try {
          try {
            const Vb = bb.toJSON;
            if ("function" == typeof Vb) return XS(Vb.call(bb), Lb, Qb, Yb + 1)
          } catch (bb) {}
          return lQ(bb) ? {
            arrayValue: {
              values: GS(bb, Lb, Qb, Yb + 1)
            }
          } : {
            kvlistValue: {
              values: TS(bb, Lb, Qb, Yb + 1)
            }
          }
        } finally {
          Qb.ancestors.delete(bb)
        }
      }
      return {
        stringValue: YV(String(bb))
      }
    }

    function GS(bb, Lb, Qb, Yb) {
      const Vb = [],
        Hb = Math.min(bb.length, 1e3);
      let Sb = 0;
      for (; Hb > Sb && Qb.remainingNodes > 0; Sb++) try {
        const Hb = Sb in bb ? bb[Sb] : void 0;
        if (eQ(Hb)) continue;
        Vb.push(XS(Hb, Lb, Qb, Yb))
      } catch (bb) {
        Vb.push({
          stringValue: QV
        })
      }
      return bb.length > Sb && Vb.push({
        stringValue: LV
      }), Vb
    }

    function TS(bb, Lb, Qb, Yb) {
      const Vb = [];
      for (const Hb in bb)
        if (FS.call(bb, Hb)) {
          if (!Hb) {
            null == Lb || Lb.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Vb.length >= 1e3 || 0 >= Qb.remainingNodes) {
            null == Lb || Lb.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Sb = bb[Hb];
            if (JQ(Sb) || zQ(Sb)) continue;
            Vb.push({
              key: YV(Hb),
              value: XS(Sb, Lb, Qb, Yb)
            })
          } catch (bb) {
            Vb.push({
              key: YV(Hb),
              value: {
                stringValue: QV
              }
            })
          }
        } return Vb
    }

    function kS(bb, Lb, Qb) {
      return aV(aV(aV(aV({}, VV({}, bb.resourceAttributes)), {}, {
        "service.name": bb.serviceName || "unknown_service"
      }, bb.environment && {
        "deployment.environment": bb.environment
      }), bb.serviceVersion && {
        "service.version": bb.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Lb,
        "telemetry.sdk.version": Qb
      })
    }
    const iS = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function aS(bb, Lb) {
      const Qb = VV({}, bb),
        Yb = {};
      for (const Vb of iS)({}).hasOwnProperty.call(Qb, Vb) && (Yb[Vb] = Qb[Vb], delete Qb[Vb]);
      return [...wS(Qb, Lb), ...wS(Yb, Lb)]
    }
    const lS = {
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
      NS = {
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
      sS = NS.info;

    function xS(bb) {
      try {
        return YV(String(bb))
      } catch (bb) {
        return QV
      }
    }

    function zS(bb, Lb, Qb, Yb) {
      const Vb = bb.level || "info",
        {
          text: Hb,
          number: Sb
        } = NS[Vb] || sS,
        rb = function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(bb) + "000000"
        }(KQ(Yb) ? Yb : void 0),
        fb = {};
      Lb.distinctId && (fb.posthogDistinctId = Lb.distinctId), Lb.sessionId && (fb.sessionId = Lb.sessionId), Lb.windowId && (fb["window.id"] = Lb.windowId), eQ(Lb.sessionStartTimestamp) || (fb.sessionStartTimestamp = String(Lb.sessionStartTimestamp)), eQ(Lb.lastActivityTimestamp) || (fb.lastActivityTimestamp = String(Lb.lastActivityTimestamp)), Lb.currentUrl && (fb["url.full"] = Lb.currentUrl), Lb.screenName && (fb["screen.name"] = Lb.screenName), Lb.appState && (fb["app.state"] = Lb.appState), Lb.activeFeatureFlags && Lb.activeFeatureFlags.length > 0 && (fb.feature_flags = Lb.activeFeatureFlags);
      const mb = aV({}, fb),
        Ab = bb.attributes;
      if (Ab) {
        let bb = [];
        try {
          bb = Object.keys(Ab)
        } catch (Lb) {
          bb = []
        }
        for (const Qb of bb) {
          let bb;
          try {
            bb = Ab[Qb]
          } catch (Lb) {
            bb = QV
          }
          Object.defineProperty(mb, Qb, {
            value: bb,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Fb = {
        timeUnixNano: rb,
        observedTimeUnixNano: rb,
        severityNumber: Sb,
        severityText: Hb,
        body: {
          stringValue: xS(bb.body)
        },
        attributes: wS(mb, Qb)
      };
      return bb.trace_id && (Fb.traceId = bb.trace_id), bb.span_id && (Fb.spanId = bb.span_id), zQ(bb.trace_flags) || (Fb.flags = bb.trace_flags), Fb
    }

    function PS(bb, Lb, Qb) {
      return kS(bb, Lb, Qb)
    }

    function gS(bb, Lb, Qb, Yb) {
      return {
        resourceLogs: [{
          resource: {
            attributes: aS(Lb)
          },
          scopeLogs: [{
            scope: {
              name: Qb,
              version: Yb
            },
            logRecords: bb
          }]
        }]
      }
    }
    var JS = class {
      constructor(bb) {
        this._onFire = bb, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(bb) {
        this.clear(), this._firesAt = Date.now() + bb, this._timer = wV((() => {
          this._timer = void 0, this._onFire()
        }), bb)
      }
      armNoEarlierThan(bb) {
        this._timer && Date.now() + bb <= this._firesAt || this.arm(bb)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function eS() {
      return .75 + .5 * Math.random()
    }

    function KS(bb, Lb, Qb, Yb) {
      const Vb = Math.min(Math.max(0, Lb - 1), 6),
        Hb = bb * Math.pow(2, Vb);
      return Math.round((void 0 === Yb ? Hb : Math.min(Hb, Math.max(Yb, bb))) * Qb)
    }
    var pS = class {
      constructor(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Sb = arguments.length > 6 ? arguments[6] : void 0;
        var rb;
        this._instance = bb, this._config = Lb, this._logger = Qb, this._getContext = Yb, this._onReady = Vb, this._waitForStoragePersist = Hb, this._scopeName = Sb, this._flushTimer = new JS((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new SV, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Lb.maxBufferSize, this._maxQueueSize = Math.max(null !== (rb = Lb.maxQueueSize) && void 0 !== rb ? rb : Lb.maxBufferSize, Lb.maxBufferSize), this._flushIntervalMs = Lb.flushIntervalMs, this._maxBatchRecordsPerPost = Lb.maxBatchRecordsPerPost, this._rateCapWindowMs = Lb.rateCapWindowMs, this._maxLogsPerInterval = Lb.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(fQ.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(bb, Lb) {
        var Qb;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == bb ? void 0 : bb.body)) return;
        const Yb = this._runBeforeSend(bb);
        if (null === Yb) return;
        if (!Yb.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Vb = {
          record: zS(Yb, null !== (Qb = null == Lb ? void 0 : Lb.context) && void 0 !== Qb ? Qb : this._getContext(), this._logger, null == Lb ? void 0 : Lb.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Vb)))
      }
      _runBeforeSend(bb) {
        const Lb = this._config.beforeSend;
        if (!Lb) return bb;
        const Qb = lQ(Lb) ? Lb : [Lb];
        let Yb = bb;
        for (const Vb of Qb) try {
          const bb = Vb(Yb);
          if (!bb) return this._logger.info("Log was rejected in beforeSend function"), null;
          Yb = bb
        } catch (bb) {
          return this._logger.error("Error in beforeSend function for log:", bb), null
        }
        return Yb
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const bb = Date.now(),
          Lb = bb - this._intervalWindowStart;
        return this._rateCapWindowMs > Lb && Lb >= 0 || (this._intervalWindowStart = bb, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var bb = this;
        return cQ((function*() {
          if (!bb._instance.isDisabled) return bb._flushPromise || (bb._flushPromise = bb._flushInner().finally((() => {
            bb._flushPromise = null
          }))), bb._flushPromise
        }))()
      }
      _flushInner() {
        var bb = this;
        return cQ((function*() {
          var Lb;
          bb._flushTimer.clear();
          let Qb = null !== (Lb = bb._instance.getPersistedProperty(fQ.LogsQueue)) && void 0 !== Lb ? Lb : [];
          if (0 === Qb.length) return;
          const Yb = Qb.length;
          let Vb = 0;
          for (; Qb.length > 0 && Yb > Vb;) {
            var Hb, Sb;
            const Lb = bb._queueGeneration;
            bb._evictedSinceAdvance = 0;
            const Yb = Math.min(Qb.length, bb._maxBatchRecordsPerPost),
              rb = Qb.slice(0, Yb),
              fb = gS(rb.map((bb => bb.record)), bb._buildResourceAttributes(), null !== (Hb = bb._scopeName) && void 0 !== Hb ? Hb : bb._instance.getLibraryId(), bb._instance.getLibraryVersion()),
              mb = yield bb._instance._sendLogsBatch(fb);
            if (bb._queueGeneration !== Lb) return;
            if ("too-large" === mb.kind && rb.length > 1) bb._maxBatchRecordsPerPost = Math.max(1, Math.floor(rb.length / 2)), bb._logger.warn(`Logs batch of size ${rb.length} was too large for the ingestion endpoint, reducing batch size to ${bb._maxBatchRecordsPerPost}`);
            else {
              if (bb._retryAfter.record(mb), bb._flushTimer.pending && bb._flushTimer.arm(Math.max(bb._flushIntervalMs, bb._retryAfter.remainingMs())), "retry-later" === mb.kind) throw mb.error;
              if ("too-large" === mb.kind ? bb._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === mb.kind && bb._config.maxBatchRecordsPerPost > bb._maxBatchRecordsPerPost && (bb._maxBatchRecordsPerPost = Math.min(bb._config.maxBatchRecordsPerPost, bb._maxBatchRecordsPerPost + 1)), yield bb._persistQueueAdvance(rb.length), Qb = null !== (Sb = bb._instance.getPersistedProperty(fQ.LogsQueue)) && void 0 !== Sb ? Sb : [], Vb += rb.length, "fatal" === mb.kind) throw mb.error
            }
          }
        }))()
      }
      _persistQueueAdvance(bb) {
        var Lb = this;
        return cQ((function*() {
          var Qb;
          const Yb = Math.max(0, bb - Lb._evictedSinceAdvance),
            Vb = null !== (Qb = Lb._instance.getPersistedProperty(fQ.LogsQueue)) && void 0 !== Qb ? Qb : [];
          Lb._instance.setPersistedProperty(fQ.LogsQueue, Vb.slice(Yb)), yield Lb._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return PS(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(bb) {
        var Lb;
        if (this._instance.optedOut) return;
        const Qb = null !== (Lb = this._instance.getPersistedProperty(fQ.LogsQueue)) && void 0 !== Lb ? Lb : [];
        this._maxQueueSize > Qb.length || (Qb.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), Qb.push(bb), this._instance.setPersistedProperty(fQ.LogsQueue, Qb), this._maxBufferSize > Qb.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(KS(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const bb = this._instance.getPersistedProperty(fQ.LogsQueue);
        return !!bb && bb.length > 0
      }
      shutdown(bb) {
        var Lb = this;
        return cQ((function*() {
          Lb._flushTimer.clear();
          const Qb = Lb.flush().catch((() => {}));
          void 0 !== bb ? yield XV(Qb, bb): yield Qb
        }))()
      }
      flushWithTimeout(bb) {
        var Lb = this;
        return cQ((function*() {
          const Qb = Lb.flush();
          yield XV(Qb, bb, (() => {
            Qb.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (bb => {
          this._consecutiveFlushFailures++, this._flushJitter = eS(), this._logger.error("PostHog logs flush failed:", bb)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const MS = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function oS(bb) {
      return String(bb) + "000000"
    }

    function jS(bb, Lb, Qb, Yb) {
      let Vb = "";
      return Yb && (Vb = Object.keys(Yb).sort().map((bb => `${JSON.stringify(bb)}:${JSON.stringify(Yb[bb])}`)).join(",")), `${bb}\0${Lb}\0${null!=Qb?Qb:""}\0${Vb}`
    }
    var IS = class {
      constructor(bb, Lb, Qb) {
        this._instance = bb, this._config = Lb, this._logger = Qb, this._series = new Map, this._flushTimer = new JS((() => this.flush().catch((bb => {
          this._logger.error("Metrics flush failed:", bb)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new SV, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: bb,
          type: "count",
          value: Lb,
          unit: null == Qb ? void 0 : Qb.unit,
          attributes: null == Qb ? void 0 : Qb.attributes
        })
      }
      gauge(bb, Lb, Qb) {
        this._capture({
          name: bb,
          type: "gauge",
          value: Lb,
          unit: null == Qb ? void 0 : Qb.unit,
          attributes: null == Qb ? void 0 : Qb.attributes
        })
      }
      histogram(bb, Lb, Qb) {
        this._capture({
          name: bb,
          type: "histogram",
          value: Lb,
          unit: null == Qb ? void 0 : Qb.unit,
          attributes: null == Qb ? void 0 : Qb.attributes
        })
      }
      flush() {
        var bb = this;
        const Lb = this._flushPromise,
          Qb = function() {
            var Qb = cQ((function*() {
              Lb && (yield Lb.catch((() => {}))), yield bb._doFlush()
            }));
            return function() {
              return Qb.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === Qb && (this._flushPromise = null)
          }));
        return this._flushPromise = Qb, Qb
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const bb = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(bb)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(bb) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const Lb = this._runBeforeSend(bb);
        if (null === Lb) return;
        if (!Lb.name || "string" != typeof Lb.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Lb.value || !Number.isFinite(Lb.value)) return void this._logger.warn(`Dropping metric '${Lb.name}': value must be a finite number`);
        if ("count" === Lb.type && 0 > Lb.value) return void this._logger.warn(`Dropping count '${Lb.name}': counters are monotonic, value must be >= 0`);
        let Qb, Yb;
        try {
          Qb = Lb.attributes ? aV({}, Lb.attributes) : void 0, Yb = jS(Lb.type, Lb.name, Lb.unit, Qb)
        } catch (bb) {
          return void this._logger.warn(`Dropping metric '${Lb.name}': attributes could not be serialized`, bb)
        }
        let Vb = this._series.get(Yb);
        if (!Vb) {
          if (!this._admitNewSeries()) return;
          Vb = {
            name: Lb.name,
            type: Lb.type,
            unit: Lb.unit,
            attributes: Qb,
            windowStartMs: Date.now()
          }, this._series.set(Yb, Vb)
        }
        const Hb = this._typeByName.get(Lb.name);
        void 0 === Hb ? this._typeByName.set(Lb.name, Lb.type) : Hb === Lb.type || this._typeCollisionWarned.has(Lb.name) || (this._typeCollisionWarned.add(Lb.name), this._logger.warn(`Metric name '${Lb.name}' is already used as a ${Hb}; recording it as a ${Lb.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Vb, Lb.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(bb, Lb) {
        switch (bb.type) {
          case "count":
            var Qb;
            bb.total = (null !== (Qb = bb.total) && void 0 !== Qb ? Qb : 0) + Lb;
            break;
          case "gauge":
            bb.last = Lb;
            break;
          case "histogram": {
            bb.hist || (bb.hist = {
              count: 0,
              sum: 0,
              min: Lb,
              max: Lb,
              bucketCounts: new Array(MS.length + 1).fill(0)
            });
            const Qb = bb.hist;
            Qb.count += 1, Qb.sum += Lb, Qb.min = Math.min(Qb.min, Lb), Qb.max = Math.max(Qb.max, Lb), Qb.bucketCounts[function(bb, Lb) {
              for (let Qb = 0; Lb.length > Qb; Qb++)
                if (Lb[Qb] >= bb) return Qb;
              return Lb.length
            }(Lb, MS)] += 1;
            break
          }
        }
      }
      _runBeforeSend(bb) {
        const Lb = this._config.beforeSend;
        if (!Lb) return bb;
        const Qb = lQ(Lb) ? Lb : [Lb];
        let Yb = bb;
        for (const Vb of Qb) try {
          const bb = Vb(Yb);
          if (!bb) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Yb = bb
        } catch (bb) {
          return this._logger.error("Error in beforeSend function for metric:", bb), null
        }
        return Yb
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(KS(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var bb = this;
        return cQ((function*() {
          if (bb._flushTimer.clear(), 0 === bb._series.size) return;
          const Lb = bb._series;
          bb._series = new Map, bb._seriesCapWarned = !1, bb._typeByName = new Map, bb._typeCollisionWarned = new Set;
          const Qb = bb._generation,
            Yb = yield bb._instance._sendMetricsBatch(bb._buildPayload(Lb));
          if (Qb === bb._generation) switch (bb._retryAfter.record(Yb), "retry-later" === Yb.kind ? (bb._consecutiveFlushFailures++, bb._flushJitter = eS()) : (bb._consecutiveFlushFailures = 0, bb._flushJitter = 1), bb._flushTimer.pending && bb._flushTimer.arm(bb._nextFlushDelay()), Yb.kind) {
            case "ok":
              return;
            case "retry-later":
              return bb._mergeWindowBack(Lb), void bb._flushTimer.armNoEarlierThan(bb._nextFlushDelay());
            case "too-large":
              return void bb._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void bb._logger.error("Failed to send metrics batch:", Yb.error)
          }
        }))()
      }
      _buildPayload(bb) {
        return Lb = this._buildMetrics(bb), Qb = function(bb, Lb, Qb) {
          return kS(bb, Lb, Qb)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Yb = this._instance.getLibraryId(), Vb = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: aS(Qb)
            },
            scopeMetrics: [{
              scope: {
                name: Yb,
                version: Vb
              },
              metrics: Lb
            }]
          }]
        };
        var Lb, Qb, Yb, Vb
      }
      _buildMetrics(bb) {
        const Lb = oS(Date.now()),
          Qb = new Map;
        for (const Sb of bb.values()) {
          var Yb;
          const bb = jS(Sb.type, Sb.name, Sb.unit, void 0);
          let rb = Qb.get(bb);
          rb || (rb = aV({
            name: Sb.name
          }, Sb.unit && {
            unit: Sb.unit
          }), "count" === Sb.type ? rb.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Sb.type ? rb.gauge = {
            dataPoints: []
          } : rb.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, Qb.set(bb, rb));
          const fb = wS(null !== (Yb = Sb.attributes) && void 0 !== Yb ? Yb : {}, this._logger),
            mb = oS(Sb.windowStartMs);
          if ("count" === Sb.type) {
            var Vb;
            const bb = {
              attributes: fb,
              startTimeUnixNano: mb,
              timeUnixNano: Lb,
              asDouble: null !== (Vb = Sb.total) && void 0 !== Vb ? Vb : 0
            };
            rb.sum.dataPoints.push(bb)
          } else if ("gauge" === Sb.type) {
            var Hb;
            const bb = {
              attributes: fb,
              timeUnixNano: Lb,
              asDouble: null !== (Hb = Sb.last) && void 0 !== Hb ? Hb : 0
            };
            rb.gauge.dataPoints.push(bb)
          } else Sb.hist && rb.histogram.dataPoints.push({
            attributes: fb,
            startTimeUnixNano: mb,
            timeUnixNano: Lb,
            count: Sb.hist.count,
            sum: Sb.hist.sum,
            min: Sb.hist.min,
            max: Sb.hist.max,
            bucketCounts: Sb.hist.bucketCounts,
            explicitBounds: MS
          })
        }
        return Array.from(Qb.values())
      }
      _mergeWindowBack(bb) {
        for (const [Yb, Vb] of bb) {
          const bb = this._series.get(Yb);
          if (bb) switch (bb.windowStartMs = Math.min(bb.windowStartMs, Vb.windowStartMs), bb.type) {
            case "count":
              var Lb, Qb;
              bb.total = (null !== (Lb = bb.total) && void 0 !== Lb ? Lb : 0) + (null !== (Qb = Vb.total) && void 0 !== Qb ? Qb : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Vb.hist)
                if (bb.hist) {
                  bb.hist.count += Vb.hist.count, bb.hist.sum += Vb.hist.sum, bb.hist.min = Math.min(bb.hist.min, Vb.hist.min), bb.hist.max = Math.max(bb.hist.max, Vb.hist.max);
                  for (let Lb = 0; bb.hist.bucketCounts.length > Lb; Lb++) bb.hist.bucketCounts[Lb] += Vb.hist.bucketCounts[Lb]
                } else bb.hist = Vb.hist
          } else this._admitNewSeries() && this._series.set(Yb, Vb)
        }
      }
    };
    const ES = function(bb) {
        let {
          debugEnabled: Lb
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Qb = {
          _log(Qb) {
            let Yb;
            try {
              Yb = typeof window > "u" ? void 0 : window
            } catch (bb) {
              return
            }
            for (var Hb = arguments.length, Sb = new Array(Hb > 1 ? Hb - 1 : 0), rb = 1; rb < Hb; rb++) Sb[rb - 1] = arguments[rb];
            Yb && (Vb.DEBUG || Yb.POSTHOG_DEBUG || Lb) && !zQ(Yb.console) && Yb.console && ("__rrweb_original__" in Yb.console[Qb] ? Yb.console[Qb].__rrweb_original__ : Yb.console[Qb])(bb, ...Sb)
          },
          debug() {
            for (var bb = arguments.length, Lb = new Array(bb), Yb = 0; Yb < bb; Yb++) Lb[Yb] = arguments[Yb];
            Qb._log("debug", ...Lb)
          },
          info() {
            for (var bb = arguments.length, Lb = new Array(bb), Yb = 0; Yb < bb; Yb++) Lb[Yb] = arguments[Yb];
            Qb._log("log", ...Lb)
          },
          warn() {
            for (var bb = arguments.length, Lb = new Array(bb), Yb = 0; Yb < bb; Yb++) Lb[Yb] = arguments[Yb];
            Qb._log("warn", ...Lb)
          },
          error() {
            for (var bb = arguments.length, Lb = new Array(bb), Yb = 0; Yb < bb; Yb++) Lb[Yb] = arguments[Yb];
            Qb._log("error", ...Lb)
          },
          critical() {
            for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
            console.error(bb, ...Qb)
          },
          uninitializedWarning(bb) {
            Qb.error(`You must initialize PostHog before calling ${bb}`)
          },
          createLogger: (Lb, Qb) => ES(`${bb} ${Lb}`, Qb)
        };
        return Qb
      },
      OS = ES("[PostHog.js]"),
      BS = OS.createLogger;

    function hS(bb, Lb) {
      lQ(bb) && bb.forEach(Lb)
    }

    function tS(bb, Lb) {
      if (!eQ(bb))
        if (lQ(bb)) bb.forEach(Lb);
        else if ((bb => bb instanceof FormData)(bb)) bb.forEach(((bb, Qb) => Lb(bb, Qb)));
      else
        for (const Qb in bb) iQ.call(bb, Qb) && Lb(bb[Qb], Qb)
    }
    const CS = function(bb) {
      for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
      for (const Vb of Qb)
        for (const Lb in Vb) void 0 !== Vb[Lb] && (bb[Lb] = Vb[Lb]);
      return bb
    };

    function qS(bb) {
      const Lb = Object.keys(bb);
      let Qb = Lb.length;
      const Yb = new Array(Qb);
      for (; Qb--;) Yb[Qb] = [Lb[Qb], bb[Lb[Qb]]];
      return Yb
    }
    const uS = function(bb) {
        return function() {
          try {
            for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
            return bb.apply(this, Qb)
          } catch (bb) {
            OS.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), OS.critical(bb)
          }
        }
      },
      cS = function(bb) {
        const Lb = {};
        return tS(bb, (function(bb, Qb) {
          (PQ(bb) && bb.length > 0 || KQ(bb)) && (Lb[Qb] = bb)
        })), Lb
      };

    function yS(bb) {
      const Lb = aV({}, bb);
      for (const Qb of ["name", "message", "stack", "cause", "errors"]) try {
        Qb in bb && (Lb[Qb] = bb[Qb])
      } catch (bb) {}
      return Lb
    }
    const WS = ["herokuapp.com", "vercel.app", "netlify.app"];

    function DS(bb) {
      const Lb = null == bb ? void 0 : bb.hostname;
      if (!PQ(Lb)) return !1;
      const Qb = Lb.split(".").slice(-2).join(".");
      for (const Yb of WS)
        if (Qb === Yb) return !1;
      return !0
    }

    function US(bb, Lb, Qb, Yb) {
      const {
        capture: Vb = !1,
        passive: Hb = !0
      } = null != Yb ? Yb : {};
      null == bb || bb.addEventListener(Lb, Qb, {
        capture: Vb,
        passive: Hb
      })
    }

    function ZS(bb) {
      return "ph_toolbar_internal" === bb.name
    }
    const nS = bb => {
      if (dL) {
        try {
          const Lb = bb + "=",
            Qb = dL.cookie.split(";").filter((bb => bb.length));
          for (let bb = 0; Qb.length > bb; bb++) {
            let Yb = Qb[bb];
            for (;
              " " == Yb.charAt(0);) Yb = Yb.substring(1, Yb.length);
            if (0 === Yb.indexOf(Lb)) return decodeURIComponent(Yb.substring(Lb.length, Yb.length))
          }
        } catch (bb) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(bb) {
      return 0 > bb ? Math.ceil(bb) : Math.floor(bb)
    }), Number.isInteger || (Number.isInteger = function(bb) {
      return KQ(bb) && isFinite(bb) && Math.floor(bb) === bb
    });
    var vS = class bb {
        constructor(bb) {
          if (this.bytes = bb, 16 !== bb.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Lb, Qb, Yb, Vb) {
          if (!Number.isInteger(Lb) || !Number.isInteger(Qb) || !Number.isInteger(Yb) || !Number.isInteger(Vb) || 0 > Lb || 0 > Qb || 0 > Yb || 0 > Vb || Lb > 0xffffffffffff || Qb > 4095 || Yb > 1073741823 || Vb > 4294967295) throw new RangeError("invalid field value");
          const Hb = new Uint8Array(16);
          return Hb[0] = Lb / Math.pow(2, 40), Hb[1] = Lb / Math.pow(2, 32), Hb[2] = Lb / Math.pow(2, 24), Hb[3] = Lb / Math.pow(2, 16), Hb[4] = Lb / 256, Hb[5] = Lb, Hb[6] = 112 | Qb >>> 8, Hb[7] = Qb, Hb[8] = 128 | Yb >>> 24, Hb[9] = Yb >>> 16, Hb[10] = Yb >>> 8, Hb[11] = Yb, Hb[12] = Vb >>> 24, Hb[13] = Vb >>> 16, Hb[14] = Vb >>> 8, Hb[15] = Vb, new bb(Hb)
        }
        toString() {
          let bb = "";
          for (let Lb = 0; this.bytes.length > Lb; Lb++) bb = bb + (this.bytes[Lb] >>> 4).toString(16) + (15 & this.bytes[Lb]).toString(16), 3 !== Lb && 5 !== Lb && 7 !== Lb && 9 !== Lb || (bb += "-");
          if (36 !== bb.length) throw new Error("Invalid UUIDv7 was generated");
          return bb
        }
        clone() {
          return new bb(this.bytes.slice(0))
        }
        equals(bb) {
          return 0 === this.compareTo(bb)
        }
        compareTo(bb) {
          for (let Lb = 0; 16 > Lb; Lb++) {
            const Qb = this.bytes[Lb] - bb.bytes[Lb];
            if (0 !== Qb) return Math.sign(Qb)
          }
          return 0
        }
      },
      RS = class {
        generate() {
          const bb = this.generateOrAbort();
          if (!zQ(bb)) return bb;
          {
            this._timestamp = 0;
            const bb = this.generateOrAbort();
            if (zQ(bb)) throw new Error("Could not generate UUID after timestamp reset");
            return bb
          }
        }
        generateOrAbort() {
          const bb = (() => {
            const bb = Date.now();
            return KQ(bb) && isFinite(bb) ? Math.min(Math.max(Math.floor(bb), 0), 0xffffffffffff) : 0
          })();
          if (bb > this._timestamp) this._timestamp = bb, this._resetCounter();
          else {
            if (this._timestamp >= bb + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return vS.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new br
        }
      };
    let dS = bb => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Lb = 0; bb.length > Lb; Lb++) bb[Lb] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return bb
    };
    nL && !zQ(nL.crypto) && crypto.getRandomValues && (dS = bb => crypto.getRandomValues(bb));
    var br = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (dS(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Lr;
    const Qr = () => Yr().toString(),
      Yr = () => (Lr || (Lr = new RS)).generate();
    let Vr = "";
    const Hr = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Sr = null;
    const rr = {
      _is_supported() {
        if (!JQ(Sr)) return Sr;
        if (Sr = !1, dL) try {
          const bb = `__ph_cookie_support_${Qr()}`;
          rr._set(bb, "xyz"), Sr = '"xyz"' === nS(bb), rr._remove(bb)
        } catch (Yb) {
          Sr = !1
        }
        return Sr
      },
      _error(bb) {
        OS.error("cookieStore error: " + bb)
      },
      _get: nS,
      _parse(bb) {
        let Lb;
        try {
          Lb = JSON.parse(rr._get(bb)) || {}
        } catch (bb) {}
        return Lb
      },
      _set(bb, Lb, Qb, Yb, Vb) {
        if (!dL) return !1;
        try {
          let Hb = "",
            Sb = "";
          const rb = function(bb, Lb) {
            if (Lb) {
              let Lb = function(bb) {
                let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dL;
                if (Vr) return Vr;
                if (!Lb) return "";
                if (["localhost", "127.0.0.1"].includes(bb)) return "";
                const Qb = bb.split(".");
                let Yb = Math.min(Qb.length, 8);
                const Vb = "dmn_chk_" + Qr();
                for (; !Vr && Yb--;) {
                  const bb = Qb.slice(Yb).join("."),
                    Hb = Vb + "=1;domain=." + bb + ";path=/";
                  Lb.cookie = Hb + ";max-age=3", Lb.cookie.includes(Vb) && (Lb.cookie = Hb + ";max-age=0", Vr = bb)
                }
                return Vr
              }(bb);
              if (!Lb) {
                const Qb = (bb => {
                  const Lb = bb.match(Hr);
                  return Lb ? Lb[0] : ""
                })(bb);
                Qb !== Lb && OS.info("Warning: cookie subdomain discovery mismatch", Qb, Lb), Lb = Qb
              }
              return Lb ? "; domain=." + Lb : ""
            }
            return ""
          }(dL.location.hostname, Yb);
          if (Qb) {
            const bb = new Date;
            bb.setTime(bb.getTime() + 864e5 * Qb), Hb = "; expires=" + bb.toUTCString()
          }
          Vb && (Sb = "; secure");
          const fb = bb + "=" + encodeURIComponent(JSON.stringify(Lb)) + Hb + "; SameSite=Lax; path=/" + rb + Sb;
          return fb.length > 3686.4 && OS.warn("cookieStore warning: large cookie, len=" + fb.length), dL.cookie = fb, !0
        } catch (bb) {
          return !1
        }
      },
      _remove(bb, Lb) {
        if ((null == dL ? void 0 : dL.cookie) && (!Lb || !JQ(nS(bb)))) try {
          rr._set(bb, "", -1, Lb)
        } catch (bb) {
          return
        }
      }
    };
    let fr = null;
    const mr = {
        _is_supported() {
          if (!JQ(fr)) return fr;
          let bb = !0;
          if (zQ(nL)) bb = !1;
          else try {
            const Lb = "__mplssupport__";
            mr._set(Lb, "xyz"), '"xyz"' !== mr._get(Lb) && (bb = !1), mr._remove(Lb)
          } catch (Vb) {
            bb = !1
          }
          return bb || OS.error("localStorage unsupported; falling back to cookie store"), fr = bb, bb
        },
        _error(bb) {
          OS.error("localStorage error: " + bb)
        },
        _get(bb) {
          try {
            return null == nL ? void 0 : nL.localStorage.getItem(bb)
          } catch (bb) {
            mr._error(bb)
          }
          return null
        },
        _parse(bb) {
          try {
            return JSON.parse(mr._get(bb)) || {}
          } catch (bb) {}
          return null
        },
        _set(bb, Lb) {
          try {
            return null == nL || nL.localStorage.setItem(bb, JSON.stringify(Lb)), !0
          } catch (bb) {
            mr._error(bb)
          }
          return !1
        },
        _remove(bb) {
          try {
            null == nL || nL.localStorage.removeItem(bb)
          } catch (bb) {
            mr._error(bb)
          }
        }
      },
      Ar = [Tb, rb, Xb, fb, ab, Fb, Ab, mb, kb],
      Fr = [Pb, zb, Rb, db, PL, zL, pb, aL],
      wr = bb => bb + "_cpm",
      Xr = ["__proto__", "constructor", "prototype"],
      Gr = bb => {
        if (!sQ(bb)) return {};
        const Lb = {};
        return Object.keys(bb).forEach((Qb => {
          -1 === Xr.indexOf(Qb) && (Lb[Qb] = bb[Qb])
        })), Lb
      },
      Tr = function(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const Qb = {};
        return [...Fr, ...Lb].forEach((Lb => {
          const Yb = bb[Lb];
          zQ(Yb) || JQ(Yb) || "" === Yb || (Qb[Lb] = Yb)
        })), Qb
      },
      kr = bb => {
        let Lb = 5381,
          Qb = 2166136261;
        for (let Yb = 0; bb.length > Yb; Yb++) {
          const Vb = bb.charCodeAt(Yb);
          Lb = 33 * Lb ^ Vb, Qb = Math.imul(Qb ^ Vb, 16777619)
        }
        return bb.length.toString(36) + "." + (Lb >>> 0).toString(36) + "." + (Qb >>> 0).toString(36)
      },
      ir = (bb, Lb) => ({
        p: Lb,
        f: kr(JSON.stringify(bb))
      }),
      ar = (bb, Lb) => {
        if (!Lb) return {
          properties: [],
          isValid: !1
        };
        try {
          const Qb = rr._parse(wr(bb)),
            Yb = (null == Qb ? void 0 : Qb.f) === kr(Lb) && lQ(Qb.p);
          return {
            properties: Yb ? Qb.p : [],
            isValid: Yb
          }
        } catch (bb) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      lr = (bb, Lb) => Lb + "|" + (rr._get(wr(bb)) || ""),
      Nr = {},
      sr = {
        _is_supported: () => !0,
        _error(bb) {
          OS.error("memoryStorage error: " + bb)
        },
        _get: bb => bb in Nr ? Nr[bb] : null,
        _parse: bb => bb in Nr ? Nr[bb] : null,
        _set: (bb, Lb) => (Nr[bb] = Lb, !0),
        _remove(bb) {
          delete Nr[bb]
        }
      };
    let xr = null;
    const zr = {
      _is_supported() {
        if (!JQ(xr)) return xr;
        if (xr = !0, zQ(nL)) xr = !1;
        else try {
          const bb = "__support__";
          zr._set(bb, "xyz"), '"xyz"' !== zr._get(bb) && (xr = !1), zr._remove(bb)
        } catch (Yb) {
          xr = !1
        }
        return xr
      },
      _error(bb) {
        OS.error("sessionStorage error: ", bb)
      },
      _get(bb) {
        try {
          return null == nL ? void 0 : nL.sessionStorage.getItem(bb)
        } catch (bb) {
          zr._error(bb)
        }
        return null
      },
      _parse(bb) {
        try {
          return JSON.parse(zr._get(bb)) || null
        } catch (bb) {}
        return null
      },
      _set(bb, Lb) {
        try {
          return null == nL || nL.sessionStorage.setItem(bb, JSON.stringify(Lb)), !0
        } catch (bb) {
          zr._error(bb)
        }
        return !1
      },
      _remove(bb) {
        try {
          null == nL || nL.sessionStorage.removeItem(bb)
        } catch (bb) {
          zr._error(bb)
        }
      }
    };
    var Pr = class {
      constructor(bb) {
        this._instance = bb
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
      optInOut(bb) {
        this.kT._set(this._storageKey, bb ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.kT._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: bb,
          opt_out_capturing_cookie_prefix: Lb,
          consent_persistence_name: Qb
        } = this._instance.config;
        return Qb || (Lb ? Lb + bb : "__ph_opt_in_out_" + bb)
      }
      get _storedConsent() {
        const bb = this.kT._get(this._storageKey);
        return CQ(bb) ? 1 : wQ(qQ, bb) ? 0 : -1
      }
      get kT() {
        const bb = this._config.opt_out_capturing_persistence_type,
          Lb = "localStorage" === bb ? mr : rr,
          Qb = Lb._is_supported() ? Lb : sr;
        if (!this._persistentStore || this._persistentStore !== Qb) {
          this._persistentStore = Qb;
          const Lb = "localStorage" === bb ? rr : mr;
          Lb._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(CQ(Lb._get(this._storageKey))), Lb._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == RL ? void 0 : RL.doNotTrack, null == RL ? void 0 : RL.msDoNotTrack, rQ.doNotTrack, null == RL ? void 0 : RL.globalPrivacyControl].some((bb => CQ(bb)))
      }
    };

    function gr(bb, Lb) {
      var Qb;
      const Yb = null == bb || null === (Qb = bb.config) || void 0 === Qb ? void 0 : Qb.get_current_url;
      if (!NQ(Yb)) return Lb;
      try {
        const bb = Yb(Lb);
        return PQ(bb) && bb ? bb : Lb
      } catch (bb) {
        return OS.error("Error in get_current_url, falling back to window.location.href", bb), Lb
      }
    }

    function Jr(bb) {
      var Lb;
      return bb instanceof Element && ("__POSTHOG_TOOLBAR__" === bb.id || !!(null === (Lb = bb.closest) || void 0 === Lb ? void 0 : Lb.call(bb, ".toolbar-global-fade-container")))
    }

    function er(bb) {
      return !!bb && 1 === bb.nodeType
    }

    function Kr(bb, Lb) {
      return !!bb && !!bb.tagName && bb.tagName.toLowerCase() === Lb.toLowerCase()
    }

    function pr(bb) {
      return !!bb && 3 === bb.nodeType
    }

    function Mr(bb) {
      return !!bb && 11 === bb.nodeType && er(bb.host)
    }

    function or(bb) {
      return bb ? XQ(bb).split(/\s+/) : []
    }

    function jr(bb, Lb) {
      const Qb = function(bb) {
        var Lb;
        const Qb = null == nL || null === (Lb = nL.location) || void 0 === Lb ? void 0 : Lb.href;
        return zQ(Qb) ? void 0 : gr(bb, Qb)
      }(Lb);
      return !!(Qb && bb && bb.some((bb => Qb.match(bb))))
    }

    function Ir(bb) {
      let Lb = "";
      switch (typeof bb.className) {
        case "string":
          Lb = bb.className;
          break;
        case "object":
          Lb = (bb.className && "baseVal" in bb.className ? bb.className.baseVal : null) || bb.getAttribute("class") || "";
          break;
        default:
          Lb = ""
      }
      return or(Lb)
    }

    function Er(bb) {
      return eQ(bb) ? null : XQ(bb).split(/(\s+)/).filter((bb => wf(bb))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Or(bb) {
      let Lb = "";
      return Yf(bb) && !Vf(bb) && bb.childNodes && bb.childNodes.length && tS(bb.childNodes, (function(bb) {
        var Qb;
        pr(bb) && bb.textContent && (Lb += null !== (Qb = Er(bb.textContent)) && void 0 !== Qb ? Qb : "")
      })), XQ(Lb)
    }

    function Br(bb) {
      var Lb;
      return zQ(bb.target) ? bb.srcElement || null : (null === (Lb = bb.target) || void 0 === Lb ? void 0 : Lb.shadowRoot) ? bb.composedPath()[0] || null : bb.target || null
    }
    const hr = ["a", "button", "form", "input", "select", "textarea", "label"];

    function tr(bb, Lb) {
      const Qb = bb.matches || bb.matchesSelector || bb.msMatchesSelector || bb.mozMatchesSelector || bb.webkitMatchesSelector || bb.oMatchesSelector;
      try {
        return !!Qb && Qb.call(bb, Lb)
      } catch (bb) {
        return !1
      }
    }

    function Cr(bb, Lb) {
      if (zQ(Lb)) return !0;
      for (const Qb of bb)
        if (Lb.some((bb => tr(Qb, bb)))) return !0;
      return !1
    }

    function qr(bb) {
      const Lb = bb.parentNode;
      return !(!Lb || !er(Lb)) && Lb
    }
    const ur = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      cr = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      yr = [...cr, "+", "-", "\u2212", "\u2013"],
      Wr = yr.length + 10,
      Dr = ["button", "a", "input", "select", "textarea", "label"],
      Ur = ["button", "link", "tab", "menuitem", "option"],
      Zr = (bb, Lb) => /[a-z0-9]/i.test(Lb) ? wQ(yr, Lb) ? new RegExp(`\\b${Lb}\\b`).test(bb) : bb.includes(Lb) : bb === Lb,
      nr = bb => wQ(Dr, bb.tagName.toLowerCase()) || wQ(Ur, (bb.getAttribute("role") || "").toLowerCase());

    function vr(bb) {
      let Lb = "",
        Qb = "";
      const Yb = bb => {
        er(bb) && Yf(bb) && !Vf(bb) && (Lb += ` ${Or(bb)}`, Qb = Qb || bb.getAttribute("aria-label") || "", tS(bb.childNodes, Yb))
      };
      Yb(bb), Lb = XQ(Lb.replace(/\s+/g, " "));
      const Vb = (wf(Lb) ? Lb : "").toLowerCase(),
        Hb = bb.getAttribute("aria-label") || (Vb ? "" : Qb);
      return {
        safeText: Vb,
        ariaLabel: XQ(Hb).toLowerCase()
      }
    }
    const Rr = [".ph-no-rageclick", ".ph-no-capture"],
      dr = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function bf(bb, Lb) {
      if (!nL || Lf(bb)) return !1;
      let Qb, Yb, Vb;
      var Hb, Sb;
      if (MQ(Lb) ? (Qb = !!Lb && Rr, Yb = void 0, Vb = !1) : (Qb = null !== (Hb = null == Lb ? void 0 : Lb.css_selector_ignorelist) && void 0 !== Hb ? Hb : Rr, Yb = null == Lb ? void 0 : Lb.content_ignorelist, Vb = null !== (Sb = null == Lb ? void 0 : Lb.ignore_text_selection) && void 0 !== Sb && Sb), !1 === Qb) return !1;
      if (Vb && function(bb) {
          return !(!bb || !er(bb)) && (!!Kr(bb, "textarea") || (Kr(bb, "input") ? wQ(dr, (bb.getAttribute("type") || "").toLowerCase()) : function(bb) {
            var Lb;
            if (bb.isContentEditable) return !0;
            const Qb = null === (Lb = bb.getAttribute) || void 0 === Lb ? void 0 : Lb.call(bb, "contenteditable");
            return "true" === Qb || "" === Qb
          }(bb)))
        }(bb)) return !1;
      const {
        targetElementList: rb
      } = Qf(bb, !1);
      return !(Yb && function(bb, Lb) {
        let Qb, {
          safeText: Yb,
          ariaLabel: Vb
        } = Lb;
        if (!0 === bb) Qb = cr;
        else {
          if (!lQ(bb)) return !1;
          if (bb.length > Wr) return OS.error(`[PostHog] content_ignorelist array cannot exceed ${Wr} items. Use css_selector_ignorelist for more complex matching.`), !1;
          Qb = bb.map((bb => bb.toLowerCase()))
        }
        return Qb.some((bb => Zr(Yb, bb) || Zr(Vb, bb)))
      }(Yb, function(bb, Lb) {
        for (const Qb of Lb)
          if (nr(Qb)) return vr(Qb);
        for (const Qb of Lb) {
          try {
            if ("pointer" !== (null == nL ? void 0 : nL.getComputedStyle(Qb).getPropertyValue("cursor"))) break
          } catch (bb) {
            break
          }
          const Lb = vr(Qb);
          if (Lb.safeText || Lb.ariaLabel) return Lb
        }
        return vr(bb)
      }(bb, rb)) || Cr(rb, Qb))
    }
    const Lf = bb => !bb || Kr(bb, "html") || !er(bb),
      Qf = (bb, Lb) => {
        if (!nL || Lf(bb)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let Qb = !1;
        const Yb = [bb];
        let Vb = bb;
        for (; Vb.parentNode && !Kr(Vb, "body");) {
          if (Mr(Vb.parentNode)) {
            Yb.push(Vb.parentNode.host), Vb = Vb.parentNode.host;
            continue
          }
          const Hb = qr(Vb);
          if (!Hb) break;
          if (Lb || hr.indexOf(Hb.tagName.toLowerCase()) > -1) Qb = !0;
          else try {
            const bb = nL.getComputedStyle(Hb);
            bb && "pointer" === bb.getPropertyValue("cursor") && (Qb = !0)
          } catch (bb) {}
          Yb.push(Hb), Vb = Hb
        }
        return {
          parentIsUsefulElement: Qb,
          targetElementList: Yb
        }
      };

    function Yf(bb) {
      const Lb = new Set;
      let Qb = 0;
      for (let Hb = bb; Hb.parentNode && !Kr(Hb, "body"); Hb = Hb.parentNode) {
        if (Qb++ >= 1e3 || Lb.has(Hb)) return !1;
        Lb.add(Hb);
        const bb = Ir(Hb);
        if (wQ(bb, "ph-sensitive") || wQ(bb, "ph-no-capture")) return !1
      }
      if (wQ(Ir(bb), "ph-include")) return !0;
      const Yb = bb.type || "";
      if (PQ(Yb)) switch (Yb.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Vb = bb.name || bb.id || "";
      return !PQ(Vb) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Vb.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function Vf(bb) {
      return !!(Kr(bb, "input") && !["button", "checkbox", "submit", "reset"].includes(bb.type) || Kr(bb, "select") || Kr(bb, "textarea") || "true" === bb.getAttribute("contenteditable"))
    }
    const Hf = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Sf = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      rf = [16, 15, 14, 13],
      ff = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      mf = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Af = /[0-9A-Za-z_]/;

    function Ff(bb) {
      let Lb = 0,
        Qb = !1;
      for (let Yb = bb.length - 1; Yb >= 0; Yb--) {
        let Vb = bb.charCodeAt(Yb) - 48;
        Qb && (Vb *= 2, Vb > 9 && (Vb -= 9)), Lb += Vb, Qb = !Qb
      }
      return Lb % 10 == 0
    }

    function wf(bb) {
      let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (eQ(bb)) return !1;
      if (PQ(bb)) {
        if (bb = XQ(bb), Lb ? Hf.test((bb || "").replace(/[- ]/g, "")) : function(bb) {
            let Lb;
            for (Sf.lastIndex = 0; Lb = Sf.exec(bb);) {
              const bb = Lb[2];
              if (!bb) continue;
              const Qb = bb.replace(/[- ]/g, "");
              for (let Lb = 0; Qb.length > Lb; Lb++)
                for (const bb of rf) {
                  const Yb = Lb + bb;
                  if (Qb.length >= Yb) {
                    const bb = Qb.slice(Lb, Yb);
                    if (Hf.test(bb) && Ff(bb)) return !0
                  }
                }
            }
            return !1
          }(bb)) return !1;
        if (Lb ? ff.test(bb) : function(bb) {
            let Lb;
            for (mf.lastIndex = 0; Lb = mf.exec(bb);) {
              const bb = Lb[1],
                Qb = Lb[3];
              if (!(bb && Qb && Af.test(bb) && Af.test(Qb))) return !0
            }
            return !1
          }(bb)) return !1
      }
      return !0
    }

    function Xf(bb) {
      let Lb = Or(bb);
      return Lb = `${Lb} ${Gf(bb)}`.trim(), wf(Lb) ? Lb : ""
    }

    function Gf(bb) {
      let Lb = "";
      return bb && bb.childNodes && bb.childNodes.length && tS(bb.childNodes, (function(bb) {
        var Qb;
        if (bb && "span" === (null === (Qb = bb.tagName) || void 0 === Qb ? void 0 : Qb.toLowerCase())) try {
          const Qb = Or(bb);
          Lb = `${Lb} ${Qb}`.trim(), bb.childNodes && bb.childNodes.length && (Lb = `${Lb} ${Gf(bb)}`.trim())
        } catch (bb) {
          OS.error("[AutoCapture]", bb)
        }
      })), Lb
    }

    function Tf(bb) {
      return bb.replace(/"|\\"/g, '\\"')
    }

    function kf(bb) {
      const Lb = bb.attr__class;
      if (Lb) return lQ(Lb) ? Lb : or(Lb)
    }
    const af = BS("[Dead Clicks]"),
      lf = () => !0,
      Nf = bb => {
        var Lb;
        const Qb = !!(null === (Lb = bb.instance.persistence) || void 0 === Lb ? void 0 : Lb.get_property(Cb)),
          Yb = bb.instance.config.capture_dead_clicks;
        return MQ(Yb) ? Yb : !!sQ(Yb) || Qb
      };
    var sf = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(bb, Lb, Qb) {
        this.instance = bb, this.isEnabled = Lb, this.onCapture = Qb, this.startIfEnabledOrStop()
      }
      onRemoteConfig(bb) {
        if (!bb.ok) return;
        const Lb = bb.config;
        "captureDeadClicks" in Lb && (this.instance.persistence && this.instance.persistence.register({
          [Cb]: Lb.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(bb) {
        var Lb, Qb, Yb;
        (null === (Lb = rQ.__PosthogExtensions__) || void 0 === Lb ? void 0 : Lb.initDeadClicksAutocapture) ? bb(): null === (Qb = rQ.__PosthogExtensions__) || void 0 === Qb || null === (Yb = Qb.loadExternalDependency) || void 0 === Yb || Yb.call(Qb, this.instance, "dead-clicks-autocapture", (Lb => {
          Lb ? af.error("failed to load script", Lb) : bb()
        }))
      }
      _start() {
        var bb;
        if (dL) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (bb = rQ.__PosthogExtensions__) || void 0 === bb ? void 0 : bb.initDeadClicksAutocapture)) {
            const bb = sQ(this.instance.config.capture_dead_clicks) ? aV({}, this.instance.config.capture_dead_clicks) : {};
            bb.__onCapture = this.onCapture, this.onCapture && (bb.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = rQ.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, bb), this._lazyLoadedDeadClicksAutocapture.start(dL), af.info("starting...")
          }
        } else af.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, af.info("stopping..."))
      }
    };
    const xf = BS("[SegmentIntegration]");

    function zf(bb, Lb) {
      let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Yb = bb.config.segment;
      if (!Yb) return Lb();
      const {
        analytics: Vb,
        filterProperties: Hb
      } = (bb => NQ(bb.register))(Sb = Yb) ? {
        analytics: Sb
      } : Sb;
      var Sb;
      ! function(bb, Lb, Qb, Yb) {
        const Vb = Lb => {
            const Vb = () => Lb.anonymousId() || Qr();
            bb.config.get_device_id = Vb, Yb && Lb.id() && (bb.register({
              distinct_id: Lb.id(),
              $device_id: Vb()
            }), bb.persistence.set_property(aL, uL)), Qb(Yb ? void 0 : Lb.anonymousId() || void 0)
          },
          Hb = Lb.user();
        "then" in Hb && NQ(Hb.then) ? Hb.then(Vb) : Vb(Hb)
      }(bb, Vb, (Qb => {
        Vb.register(function(bb, Lb) {
          let {
            filterProperties: Qb
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || xf.warn("This browser does not have Promise support, and can not use the segment integration");
          const Yb = (Yb, Vb) => {
            if (!Vb) return Yb;
            const Hb = !!Lb && Yb.event.anonymousId === Lb && !Yb.event.userId;
            Hb || Yb.event.userId || Yb.event.anonymousId === bb.get_distinct_id() || (xf.info("No userId set, resetting PostHog"), bb.reset()), Hb || (Lb = void 0), Yb.event.userId && Yb.event.userId !== bb.get_distinct_id() && (xf.info("UserId set, identifying with PostHog"), bb.identify(Yb.event.userId));
            let Sb = bb.calculateEventProperties(Vb, Yb.event.properties);
            if (!eQ(Qb)) {
              const bb = Yb.event.properties || {},
                Lb = {};
              for (const Qb of Object.keys(Sb)) iQ.call(bb, Qb) || (Lb[Qb] = Sb[Qb]);
              const Vb = ((bb, Lb) => {
                const Qb = lQ(bb) ? bb : [bb];
                let Yb = aV({}, Lb);
                for (const Vb of Qb) try {
                  if (Yb = Vb(Yb), eQ(Yb)) return null
                } catch (bb) {
                  return xf.error("Error in Segment filterProperties:", bb), null
                }
                return Yb
              })(Qb, Lb);
              if (eQ(Vb)) return Yb;
              Sb = Vb
            }
            return Yb.event.properties = Object.assign({}, Sb, Yb.event.properties), Yb
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: bb => Yb(bb, bb.event.event),
            page: bb => Yb(bb, WL),
            identify: bb => Yb(bb, UL),
            screen: bb => Yb(bb, "$screen")
          }
        }(bb, Qb, {
          filterProperties: Hb
        })).then((() => {
          Lb()
        }), (bb => {
          xf.error("Failed to register the Segment integration", bb), Lb()
        }))
      }), Qb)
    }
    const Pf = "posthog-js";

    function gf(bb) {
      let {
        organization: Lb,
        projectId: Qb,
        prefix: Yb,
        severityAllowList: Vb = ["error"],
        sendExceptionsToPostHog: Hb = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Sb => {
        var rb, fb, mb, Ab, Fb;
        if ("*" !== Vb && !Vb.includes(Sb.level) || !bb.__loaded) return Sb;
        Sb.tags || (Sb.tags = {});
        const wb = bb.requestRouter.endpointFor("ui", `/project/${bb.config.token}/person/${bb.get_distinct_id()}`);
        Sb.tags["PostHog Person URL"] = wb, bb.sessionRecordingStarted() && (Sb.tags["PostHog Recording URL"] = bb.get_session_replay_url({
          withTimestamp: !0
        }));
        const Xb = (null === (rb = Sb.exception) || void 0 === rb ? void 0 : rb.values) || [],
          Gb = Xb.map((bb => aV(aV({}, bb), {}, {
            stacktrace: bb.stacktrace ? aV(aV({}, bb.stacktrace), {}, {
              type: "raw",
              frames: (bb.stacktrace.frames || []).map((bb => aV(aV({}, bb), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Tb = {
            $exception_message: (null === (fb = Xb[0]) || void 0 === fb ? void 0 : fb.value) || Sb.message,
            $exception_type: null === (mb = Xb[0]) || void 0 === mb ? void 0 : mb.type,
            $exception_level: Sb.level,
            $exception_list: Gb,
            $sentry_event_id: Sb.event_id,
            $sentry_exception: Sb.exception,
            $sentry_exception_message: (null === (Ab = Xb[0]) || void 0 === Ab ? void 0 : Ab.value) || Sb.message,
            $sentry_exception_type: null === (Fb = Xb[0]) || void 0 === Fb ? void 0 : Fb.type,
            $sentry_tags: Sb.tags
          };
        var kb;
        return Lb && Qb && (Tb.$sentry_url = (Yb || "https://sentry.io/organizations/") + Lb + "/issues/?project=" + Qb + "&query=" + Sb.event_id), Hb && (null === (kb = bb.exceptions) || void 0 === kb || kb.sendExceptionEvent(Tb)), Sb
      }
    }
    var Jf = class {
        constructor(bb, Lb, Qb, Yb, Vb, Hb) {
          this.name = Pf, this.setupOnce = function(Sb) {
            Sb(gf(bb, {
              organization: Lb,
              projectId: Qb,
              prefix: Yb,
              severityAllowList: Vb,
              sendExceptionsToPostHog: null == Hb || Hb
            }))
          }
        }
      },
      ef = class {
        constructor(bb) {
          this._onSessionIdChange = (bb, Lb, Qb) => {
            Qb && (Qb.noSessionId || Qb.activityTimeout || Qb.sessionPastMaximumLength || Qb.crossTabAdoption) && (OS.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: bb,
              changeReason: Qb
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = bb, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var bb;
          this._unsubscribeSessionId = null === (bb = this._instance.sessionManager) || void 0 === bb ? void 0 : bb.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var bb;
          null === (bb = this._unsubscribeSessionId) || void 0 === bb || bb.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(bb, Lb) {
          var Qb;
          const Yb = this._previousPageViewProperties(bb, Lb);
          return this._currentPageview = {
            pathname: null !== (Qb = null == nL ? void 0 : nL.location.pathname) && void 0 !== Qb ? Qb : "",
            pageViewId: Lb,
            timestamp: bb
          }, this._instance.scrollManager.resetContext(), Yb
        }
        doPageLeave(bb) {
          var Lb;
          return this._previousPageViewProperties(bb, null === (Lb = this._currentPageview) || void 0 === Lb ? void 0 : Lb.pageViewId)
        }
        doEvent() {
          var bb;
          return {
            $pageview_id: null === (bb = this._currentPageview) || void 0 === bb ? void 0 : bb.pageViewId
          }
        }
        _previousPageViewProperties(bb, Lb) {
          const Qb = this._currentPageview;
          if (!Qb) return {
            $pageview_id: Lb
          };
          let Yb = {
            $pageview_id: Lb,
            $prev_pageview_id: Qb.pageViewId
          };
          const Vb = this._instance.scrollManager.getContext();
          if (Vb && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: bb,
              lastScrollY: Lb,
              maxScrollY: Qb,
              maxContentHeight: Hb,
              lastContentY: Sb,
              maxContentY: rb
            } = Vb;
            if (!(zQ(bb) || zQ(Lb) || zQ(Qb) || zQ(Hb) || zQ(Sb) || zQ(rb))) {
              bb = Math.ceil(bb), Lb = Math.ceil(Lb), Qb = Math.ceil(Qb), Hb = Math.ceil(Hb), Sb = Math.ceil(Sb), rb = Math.ceil(rb);
              const Vb = bb > 1 ? UQ(Lb / bb, 0, 1, OS) : 1,
                fb = bb > 1 ? UQ(Qb / bb, 0, 1, OS) : 1,
                mb = Hb > 1 ? UQ(Sb / Hb, 0, 1, OS) : 1,
                Ab = Hb > 1 ? UQ(rb / Hb, 0, 1, OS) : 1;
              Yb = CS(Yb, {
                $prev_pageview_last_scroll: Lb,
                $prev_pageview_last_scroll_percentage: Vb,
                $prev_pageview_max_scroll: Qb,
                $prev_pageview_max_scroll_percentage: fb,
                $prev_pageview_last_content: Sb,
                $prev_pageview_last_content_percentage: mb,
                $prev_pageview_max_content: rb,
                $prev_pageview_max_content_percentage: Ab
              })
            }
          }
          return Qb.pathname && (Yb.$prev_pageview_pathname = Qb.pathname), Qb.timestamp && (Yb.$prev_pageview_duration = (bb.getTime() - Qb.timestamp.getTime()) / 1e3), Yb
        }
      };
    const Kf = ["flags", "surveys"],
      pf = {
        [xb]: {
          exposure: "hidden"
        },
        [Jb]: {
          exposure: "hidden"
        },
        [eb]: {
          exposure: "hidden"
        },
        [jb]: {
          exposure: "hidden"
        },
        [pb]: {
          exposure: "hidden"
        },
        [ob]: {
          exposure: "hidden"
        },
        [Ib]: {
          exposure: "event"
        },
        [Eb]: {
          exposure: "hidden"
        },
        [ub]: {
          exposure: "hidden"
        },
        [Ob]: {
          exposure: "event"
        },
        [Bb]: {
          exposure: "hidden"
        },
        [hb]: {
          exposure: "event"
        },
        [tb]: {
          exposure: "event"
        },
        [Cb]: {
          exposure: "event"
        },
        [qb]: {
          exposure: "hidden"
        },
        [cb]: {
          exposure: "event"
        },
        [yb]: {
          exposure: "hidden"
        },
        [Wb]: {
          exposure: "hidden"
        },
        [Rb]: {
          exposure: "hidden"
        },
        [db]: {
          exposure: "event"
        },
        [Db]: {
          exposure: "event",
          shouldSkipFromEventProperties: bb => JQ(bb)
        },
        [bL]: {
          exposure: "event"
        },
        [LL]: {
          exposure: "event"
        },
        [QL]: {
          exposure: "event"
        },
        [YL]: {
          exposure: "event"
        },
        [VL]: {
          exposure: "hidden"
        },
        [Xb]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [rb]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Sb]: {
          exposure: "hidden"
        },
        [fb]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ab]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Fb]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [wb]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [lb]: {
          exposure: "hidden"
        },
        [Nb]: {
          exposure: "hidden"
        },
        [Tb]: {
          exposure: "hidden"
        },
        [Gb]: {
          exposure: "hidden"
        },
        [SL]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [rL]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [fL]: {
          exposure: "event"
        },
        [mL]: {
          exposure: "hidden"
        },
        [AL]: {
          exposure: "hidden"
        },
        [FL]: {
          exposure: "hidden"
        },
        [wL]: {
          exposure: "hidden"
        },
        [XL]: {
          exposure: "hidden"
        },
        [GL]: {
          exposure: "event"
        },
        [TL]: {
          exposure: "event"
        },
        [kL]: {
          exposure: "event"
        },
        [iL]: {
          exposure: "event"
        },
        [kb]: {
          exposure: "hidden"
        },
        [ib]: {
          exposure: "hidden"
        },
        [HL]: {
          exposure: "event"
        },
        [mb]: {
          exposure: "hidden"
        },
        [Ab]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [aL]: {
          exposure: "hidden"
        },
        [lL]: {
          exposure: "hidden"
        },
        [NL]: {
          exposure: "hidden"
        },
        [sL]: {
          exposure: "hidden"
        },
        [xL]: {
          exposure: "hidden"
        },
        [zL]: {
          exposure: "hidden"
        },
        [PL]: {
          exposure: "hidden"
        },
        [Ub]: {
          exposure: "event"
        },
        [Zb]: {
          exposure: "event"
        },
        [nb]: {
          exposure: "event"
        },
        [vb]: {
          exposure: "event"
        },
        [eL]: {
          exposure: "event"
        },
        [KL]: {
          exposure: "event"
        },
        [pL]: {
          exposure: "hidden"
        },
        [ML]: {
          exposure: "hidden"
        },
        [oL]: {
          exposure: "hidden"
        },
        [jL]: {
          exposure: "hidden"
        },
        [IL]: {
          exposure: "hidden"
        },
        [EL]: {
          exposure: "hidden"
        },
        [OL]: {
          exposure: "hidden"
        },
        [BL]: {
          exposure: "hidden"
        },
        [hL]: {
          exposure: "hidden"
        },
        [tL]: {
          exposure: "event"
        }
      },
      Mf = [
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
      of = bb => {
        const Lb = pf[bb];
        if (Lb) return Lb;
        for (const [Qb, Yb] of Mf)
          if (0 === bb.indexOf(Qb)) return Yb
      };

    function jf() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Yb) {
        return
      }
    }
    const If = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Yb) {
          return !1
        }
      },
      Ef = (bb, Lb) => bb >= Lb && If(),
      Of = (bb, Lb, Qb, Yb) => {
        if (0 === bb) {
          if (If()) {
            const bb = Lb + 1;
            return bb === Qb && Yb(), bb
          }
          return Lb
        }
        return 0
      },
      Bf = (bb, Lb) => {
        try {
          let Qb;
          return JSON.stringify(bb, ((bb, Lb) => {
            var Yb;
            return OQ(Lb) ? (null !== (Yb = Qb) && void 0 !== Yb || (Qb = new WeakMap), Qb.has(Lb) || Qb.set(Lb, yS(Lb)), Qb.get(Lb)) : "bigint" == typeof Lb ? Lb.toString() : Lb
          }), Lb)
        } catch (Lb) {
          return TQ(bb)
        }
      },
      hf = bb => {
        const Lb = null == dL ? void 0 : dL.createElement("a");
        return zQ(Lb) ? null : (Lb.href = bb, Lb)
      },
      tf = function(bb, Lb) {
        const Qb = ((bb.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Yb;
        for (let Vb = 0; Qb.length > Vb; Vb++) {
          const bb = Qb[Vb].split("=");
          if (bb[0] === Lb) {
            Yb = bb;
            break
          }
        }
        if (!lQ(Yb) || 2 > Yb.length) return "";
        {
          let bb = Yb[1];
          try {
            bb = decodeURIComponent(bb)
          } catch (Lb) {
            OS.error("Skipping decoding for malformed query param: " + bb)
          }
          return bb.replace(/\+/g, " ")
        }
      },
      Cf = function(bb, Lb, Qb) {
        if (!bb || !Lb || !Lb.length) return bb;
        const Yb = bb.split("#"),
          Vb = Yb[1],
          Hb = (Yb[0] || "").split("?"),
          Sb = Hb[1],
          rb = Hb[0],
          fb = (Sb || "").split("&"),
          mb = [];
        for (let Fb = 0; fb.length > Fb; Fb++) {
          const bb = fb[Fb].split("=");
          lQ(bb) && (Lb.includes(bb[0]) ? mb.push(bb[0] + "=" + Qb) : mb.push(fb[Fb]))
        }
        let Ab = rb;
        return null != Sb && (Ab += "?" + mb.join("&")), null != Vb && (Ab += "#" + Vb), Ab
      },
      qf = function(bb, Lb) {
        const Qb = bb.match(new RegExp(Lb + "=([^&]*)"));
        return Qb ? Qb[1] : null
      },
      uf = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      yf = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...uf],
      Wf = "<masked>",
      Df = ["li_fat_id"];

    function Uf(bb, Lb, Qb) {
      if (!dL) return {};
      const Yb = Lb ? [...uf, ...Qb || []] : [],
        Vb = Zf(Cf(dL.URL, Yb, Wf), bb),
        Hb = function() {
          const bb = {};
          return tS(Df, (function(Lb) {
            const Qb = nS(Lb);
            bb[Lb] = Qb || null
          })), bb
        }();
      return CS(Hb, Vb)
    }

    function Zf(bb, Lb) {
      const Qb = yf.concat(Lb || []),
        Yb = {};
      return tS(Qb, (function(Lb) {
        const Qb = tf(bb, Lb);
        Yb[Lb] = Qb || null
      })), Yb
    }

    function nf(bb) {
      const Lb = function(bb) {
          return bb ? 0 === bb.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === bb.search("https?://(.*)bing.com") ? "bing" : 0 === bb.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === bb.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(bb),
        Qb = "yahoo" != Lb ? "q" : "p",
        Yb = {};
      if (!JQ(Lb)) {
        Yb.$search_engine = Lb;
        const bb = dL ? tf(dL.referrer, Qb) : "";
        bb.length && (Yb.ph_keyword = bb)
      }
      return Yb
    }

    function vf() {
      return navigator.language || navigator.userLanguage
    }

    function Rf() {
      const bb = vf();
      return "string" == typeof bb ? bb.split("-")[0] : void 0
    }
    const df = "$direct";

    function bm() {
      return (null == dL ? void 0 : dL.referrer) || df
    }

    function Lm(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Yb = bb ? [...uf, ...Lb || []] : [],
        Vb = Qb ? AV(null == bQ ? void 0 : bQ.href) : null == bQ ? void 0 : bQ.href,
        Hb = null == Vb ? void 0 : Vb.substring(0, 1e3);
      return {
        r: bm().substring(0, 1e3),
        u: Hb ? Cf(Hb, Yb, Wf) : void 0
      }
    }

    function Qm(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var Qb;
      const {
        r: Yb,
        u: Vb
      } = bb, Hb = Lb ? AV(Vb) : Vb, Sb = {
        $referrer: Yb,
        $referring_domain: null == Yb ? void 0 : Yb == df ? df : null === (Qb = hf(Yb)) || void 0 === Qb ? void 0 : Qb.host
      };
      if (Hb) {
        Sb.$current_url = Hb;
        const bb = hf(Hb);
        Sb.$host = null == bb ? void 0 : bb.host, Sb.$pathname = null == bb ? void 0 : bb.pathname;
        const Lb = Zf(Hb);
        CS(Sb, Lb)
      }
      if (Yb) {
        const bb = nf(Yb);
        CS(Sb, bb)
      }
      return Sb
    }

    function Ym() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Yb) {
        return
      }
    }
    const Vm = {
        flags: Ab,
        surveys: rL
      },
      Hm = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Sm = bb => `${bb}_cookie_identity_change_pending`,
      rm = bb => {
        let Lb = "",
          Qb = 0;
        for (const Yb of bb) {
          const bb = encodeURIComponent(JSON.stringify(Yb).slice(1, -1)).length;
          if (Qb + bb > 1e3) break;
          Lb += Yb, Qb += bb
        }
        return Lb
      },
      fm = "main",
      mm = [Xb, rb, fb, ab, Fb, Ab, wb, Tb],
      Am = bb => -1 !== mm.indexOf(bb),
      Fm = [pb, ob],
      wm = bb => -1 !== Fm.indexOf(bb),
      Xm = (bb, Lb) => {
        try {
          return JSON.stringify(bb) === JSON.stringify(Lb)
        } catch (Hb) {
          return bb === Lb
        }
      },
      Gm = bb => {
        if (!bb) return {};
        const Lb = JSON.parse(bb);
        return sQ(Lb) ? Lb : {}
      },
      Tm = (bb, Lb) => {
        tS(bb, ((Qb, Yb) => {
          const Vb = of(Yb);
          Vb && "event" !== Vb.exposure || {}.hasOwnProperty.call(Lb, Yb) || delete bb[Yb]
        }))
      };
    var km = class {
      constructor(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !bb.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = bb, this._ownsSplitStorage = Qb, this.props = {}, this._campaign_params_url = void 0, this._name = (bb => {
            let Lb = "";
            return bb.token && (Lb = bb.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), bb.persistence_name ? "ph_" + bb.persistence_name : "ph_" + Lb + "_posthog"
          })(bb), this._disabled = bb.disable_persistence || !!Lb, this.kT = this._buildStorage(bb), this._splitStorage = this._resolveSplitStorage(bb), this.load(Yb), this._markLoadedCrossTabFeatureFlagChangesPending(), bb.debug && OS.info("Persistence loaded", bb.persistence, aV({}, this.props)), this.update_config(bb, bb, Lb), this.save(), nL) {
          const bb = () => this.flush();
          US(nL, "beforeunload", bb, {
            capture: !1
          }), US(nL, "pagehide", bb, {
            capture: !1
          }), this._onStorage = bb => {
            if (this._splitStorageEligible && (!bb.storageArea || bb.storageArea === (null == nL ? void 0 : nL.localStorage)) && bb.key)
              if (bb.key !== this._name) {
                if (this._splitStorage) {
                  const Lb = Kf.find((Lb => bb.key === this._groupEntryName(Lb)));
                  Lb && this._syncCrossTabFeatureFlagProperties(bb.key, Lb)
                }
              } else this._syncCrossTabFeatureFlagProperties(bb.key, fm)
          }, US(nL, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(bb) {
        Object.entries(bb).forEach((bb => {
          let [Lb, Qb] = bb;
          const Yb = this._pendingCrossTabFeatureFlagChanges.get(Lb);
          if (!Am(Lb) || !0 === Yb) return;
          if (!0 === Qb) return void this._setCrossTabFeatureFlagChangesPending(Lb, !0);
          const Vb = new Set(Yb || []);
          Qb.forEach((bb => Vb.add(bb))), Vb.size && this._setCrossTabFeatureFlagChangesPending(Lb, Vb)
        }))
      }
      onCrossTabFeatureFlagChange(bb) {
        return this._crossTabFeatureFlagHandlers.add(bb), () => this._crossTabFeatureFlagHandlers.delete(bb)
      }
      destroy() {
        this._onStorage && nL && (nL.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(bb, Lb) {
        let Qb, Yb, Vb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Yb = mr._get(bb), JQ(Yb)) {
            const bb = this._slotWriteState(Lb);
            return bb.storageValue = null, Lb !== fm && (bb.persisted = !1), !1
          }
          Qb = Gm(Yb)
        } catch (bb) {
          return !1
        }
        const Hb = Lb === fm ? Qb : mr._parse(this._name);
        if (Hb && this._hasCrossTabFeatureFlagIdentityMismatch(Hb)) return !1;
        const Sb = this._mergeCrossTabFeatureFlagProperties(Qb, Lb, Vb);
        return Lb === fm && this._splitStorage && !Xm(this._partitionProps().main, Qb) || this._rememberCrossTabStorageFingerprint(Qb, Lb, !0, Yb), Sb
      }
      _hasCrossTabFeatureFlagIdentityMismatch(bb) {
        const Lb = this.props[zb],
          Qb = bb[zb];
        return !zQ(Lb) && !zQ(Qb) && Lb !== Qb
      }
      _rememberCrossTabStorageFingerprint(bb, Lb, Qb, Yb) {
        const Vb = this._slotWriteState(Lb);
        Vb.storageValue = Yb, Lb !== fm && (Vb.persisted = Qb);
        try {
          Vb.fingerprint = this._entryFingerprint(bb, Lb)
        } catch (bb) {
          Vb.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(bb, Lb, Qb) {
        let Yb = !1;
        return mm.forEach((Qb => {
          var Vb;
          const Hb = null === (Vb = of(Qb)) || void 0 === Vb ? void 0 : Vb.storageGroup;
          if (Lb === fm && this._splitStorage && Hb || Lb !== fm && Hb !== Lb) return;
          const Sb = Qb in bb,
            rb = this._mergePendingCrossTabFeatureFlagChanges(Qb, Sb ? bb[Qb] : void 0),
            fb = this._pendingCrossTabFeatureFlagChanges.has(Qb) ? Qb in this.props : Sb;
          fb === Qb in this.props && Xm(rb, this.props[Qb]) || (fb ? this._setProp(Qb, rb, !1) : this._deleteProp(Qb, !1), Yb = !0)
        })), Yb && Qb && this._crossTabFeatureFlagHandlers.forEach((bb => bb())), Yb
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const bb = mr._get(this._name),
            Lb = this._slotWriteState(fm);
          let Qb, Yb = !1,
            Vb = !1;
          if (bb !== Lb.storageValue)
            if (JQ(bb)) Lb.storageValue = null;
            else {
              if (Qb = Gm(bb), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(Qb), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Vb = this._mergeCrossTabFeatureFlagProperties(Qb, fm, !1), !this._splitStorage || Xm(this._partitionProps().main, Qb) ? this._rememberCrossTabStorageFingerprint(Qb, fm, !0, bb) : Lb.storageValue = bb, Yb = !0
            } return this._splitStorage && Kf.forEach((bb => {
            const Lb = mr._get(this._groupEntryName(bb)),
              Hb = this._slotWriteState(bb),
              Sb = Qb || {},
              rb = Yb && mm.some((Lb => {
                var Qb;
                return (null === (Qb = of(Lb)) || void 0 === Qb ? void 0 : Qb.storageGroup) === bb && Lb in Sb
              }));
            if (Lb === Hb.storageValue && !rb) return;
            if (JQ(Lb)) return Hb.storageValue = null, Hb.persisted = !1, void(rb && (Vb = this._mergeCrossTabFeatureFlagProperties(Sb, bb, !1) || Vb));
            const fb = Gm(Lb);
            Vb = this._mergeCrossTabFeatureFlagProperties(fb, bb, !1) || Vb, this._rememberCrossTabStorageFingerprint(fb, bb, !0, Lb)
          })), Vb
        } catch (Yb) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(bb, Lb) {
        this._pendingCrossTabFeatureFlagChanges.set(bb, Lb);
        const Qb = of(bb);
        (null == Qb ? void 0 : Qb.volatile) || (this._slotWriteState((this._splitStorage ? null == Qb ? void 0 : Qb.storageGroup : void 0) || fm).fingerprint = void 0, this._markGroupDirty(bb))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        mm.forEach((bb => this._pendingCrossTabFeatureFlagChanges.set(bb, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const bb = mr._get(this._name),
            Lb = Gm(bb);
          this._slotWriteState(fm).storageValue = bb, mm.forEach((bb => {
            var Qb;
            const Yb = this._splitStorage ? null === (Qb = of(bb)) || void 0 === Qb ? void 0 : Qb.storageGroup : void 0,
              Vb = Yb ? mr._get(this._groupEntryName(Yb)) : null;
            if (Yb) {
              const bb = this._slotWriteState(Yb);
              bb.storageValue = Vb, bb.persisted = !JQ(Vb)
            }
            const Hb = Yb && !JQ(Vb) ? Gm(Vb) : Lb;
            bb in this.props ? this._markPendingCrossTabFeatureFlagChanges(bb, Hb[bb], this.props[bb]) : bb in Hb && this._setCrossTabFeatureFlagChangesPending(bb, !0)
          }))
        } catch (Yb) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(bb, Lb) {
        const Qb = this._pendingCrossTabFeatureFlagChanges.get(bb);
        if (!Qb) return Lb;
        if (!0 === Qb) return this.props[bb];
        if ("$active_feature_flags" === bb) {
          const Yb = new Set(lQ(Lb) ? Lb : []),
            Vb = new Set(lQ(this.props[bb]) ? this.props[bb] : []);
          return Qb.forEach((bb => Vb.has(bb) ? Yb.add(bb) : Yb.delete(bb))), Array.from(Yb)
        }
        const Yb = sQ(Lb) ? aV({}, Lb) : {},
          Vb = sQ(this.props[bb]) ? this.props[bb] : {};
        return Qb.forEach((bb => {
          bb in Vb ? Yb[bb] = Vb[bb] : delete Yb[bb]
        })), Yb
      }
      _markPendingCrossTabFeatureFlagChanges(bb, Lb, Qb) {
        if (!Am(bb)) return;
        const Yb = this._pendingCrossTabFeatureFlagChanges.get(bb);
        if (!0 === Yb) return;
        let Vb = Lb;
        if (this._splitStorageEligible) try {
          var Hb;
          const Lb = this._splitStorage ? null === (Hb = of(bb)) || void 0 === Hb ? void 0 : Hb.storageGroup : void 0,
            Qb = Lb ? this._groupEntryName(Lb) : this._name;
          Vb = Gm(mr._get(Qb))[bb]
        } catch (bb) {}
        const Sb = new Set(Yb || []);
        if ("$active_feature_flags" === bb) {
          if (!zQ(Lb) && !lQ(Lb) || !zQ(Vb) && !lQ(Vb) || !lQ(Qb)) return void this._setCrossTabFeatureFlagChangesPending(bb, !0);
          const Yb = new Set(Lb || []),
            Hb = new Set(Vb || []),
            rb = new Set(Qb);
          new Set([...Yb, ...rb]).forEach((bb => {
            Yb.has(bb) !== rb.has(bb) && Sb.add(bb)
          })), Sb.forEach((bb => {
            Hb.has(bb) === rb.has(bb) && Sb.delete(bb)
          }))
        } else {
          if (!sQ(Qb)) return void(Xm(Vb, Qb) ? this._pendingCrossTabFeatureFlagChanges.delete(bb) : this._setCrossTabFeatureFlagChangesPending(bb, !0));
          {
            if (!zQ(Lb) && !sQ(Lb) || zQ(Lb) && xQ(Qb) && zQ(Vb)) return void this._setCrossTabFeatureFlagChangesPending(bb, !0);
            const Yb = sQ(Lb) ? Lb : {},
              Hb = sQ(Vb) ? Vb : {};
            new Set([...Object.keys(Yb), ...Object.keys(Qb)]).forEach((bb => {
              bb in Yb == bb in Qb && Xm(Yb[bb], Qb[bb]) || Sb.add(bb)
            })), Sb.forEach((bb => {
              bb in Hb == bb in Qb && Xm(Hb[bb], Qb[bb]) && Sb.delete(bb)
            }))
          }
        }
        Sb.size ? this._setCrossTabFeatureFlagChangesPending(bb, Sb) : this._pendingCrossTabFeatureFlagChanges.delete(bb)
      }
      _saveDebounceMs() {
        var bb;
        const Lb = null === (bb = this._config) || void 0 === bb ? void 0 : bb.persistence_save_debounce_ms;
        return KQ(Lb) && Lb > 0 ? Lb : 0
      }
      _rememberCurrentCookieProperties(bb) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (bb) try {
            const Lb = Tr(bb, this._config.cookie_persisted_properties || []),
              Qb = ir(Lb, this._config.cookie_persisted_properties || []),
              Yb = JSON.stringify(Lb) + "|" + JSON.stringify(Qb),
              Vb = rr._get(this._name) || void 0;
            Vb && lr(this._name, Vb) === Yb && (this._lastSeenCookiePropertiesFingerprint = Yb, this._lastSeenMainCookieValue = Vb)
          } catch (bb) {} else try {
            const bb = rr._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = bb ? lr(this._name, bb) : void 0, this._lastSeenMainCookieValue = bb
          } catch (bb) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(bb) {
        let Lb, Qb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !Qb || this._cookieSyncSuppressed || !bb.cookieWinsOnConflict || "localstorage+cookie" !== bb.persistence.toLowerCase()) return !1;
        try {
          Lb = rr._get(this._name) || void 0
        } catch (bb) {}
        if (!Lb || Lb === this._lastSeenMainCookieValue) return !1;
        const Yb = lr(this._name, Lb);
        let Vb;
        try {
          Vb = Gr(JSON.parse(Lb))
        } catch (bb) {
          return !1
        }
        if ((rr._get(this._name) || void 0) !== Lb) return !1;
        this._lastSeenCookiePropertiesFingerprint = Yb, this._lastSeenMainCookieValue = Lb;
        const Hb = ar(this._name, Lb),
          Sb = [...Fr, ...Hb.properties],
          wb = {};
        if (Object.keys(Vb).forEach((bb => {
            const Lb = Vb[bb];
            (zQ(Lb) || JQ(Lb) || "" === Lb || "$user_state" === bb && "anonymous" !== Lb && "identified" !== Lb) && (wb[bb] = !0, delete Vb[bb])
          })), xQ(Vb)) return !1;
        const ib = "distinct_id" in Vb || "anonymous" === Vb.$user_state || "identified" === Vb.$user_state,
          lb = this.props,
          Nb = lb[zb],
          sb = lb[aL],
          xb = CS({}, lb);
        [...Fr, ...bb.cookie_persisted_properties || []].forEach((bb => {
          if (-1 !== Sb.indexOf(bb) && !(bb in Vb) && !wb[bb] && (ib || "distinct_id" !== bb && "$user_state" !== bb)) {
            const Lb = xb[bb];
            (Hb.isValid || -1 === Fr.indexOf(bb) || !1 !== Lb && 0 !== Lb) && delete xb[bb]
          }
        })), this.props = CS(xb, Vb), mm.forEach((bb => {
          const Lb = bb in this.props;
          bb in lb === Lb && Xm(lb[bb], this.props[bb]) || (Lb ? this._markPendingCrossTabFeatureFlagChanges(bb, lb[bb], this.props[bb]) : this._setCrossTabFeatureFlagChangesPending(bb, !0))
        })), !ib || "$user_state" in Vb || "$user_state" in this.props || this._setProp(aL, qL);
        const Pb = this.props[zb],
          gb = this.props[aL];
        return !ib || Pb === Nb && gb === sb || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, zr._set(Sm(this._name), !0), this._deleteProp(Tb), this._deleteProp(rb), this._deleteProp(Xb), this._deleteProp(fb), this._deleteProp(ab), this._deleteProp(Fb), this._deleteProp(Ab), this._deleteProp(mb), this._deleteProp(kb), "anonymous" !== gb || "identified" !== sb && "anonymous" !== Vb.$user_state && (zQ(Nb) || Pb === Nb) || (Tm(this.props, Vb), this._deleteProp(Gb)), "identified" === gb ? this.props.$user_id = Pb : delete this.props.$user_id, this._deleteProp(Jb)), !0
      }
      consumeCookieIdentityChange() {
        const bb = Sm(this._name),
          Lb = this._cookieIdentityChangePending || !!zr._get(bb);
        return this._cookieIdentityChangePending = !1, Lb && zr._remove(bb), Lb
      }
      _beginCookieSyncSuppression() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !bb || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (zQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[fm], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          bb ? this._publishSuppressedCookieSnapshot() : zQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(bb) {
        -1 === Hm.indexOf(bb.persistence.toLowerCase()) && (OS.critical("Unknown persistence type " + bb.persistence + "; falling back to localStorage+cookie"), bb.persistence = "localStorage+cookie");
        const Lb = function() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Yb = [...Fr, ...bb];
          return aV(aV({}, mr), {}, {
            _parse(bb) {
              try {
                let Hb, Sb = {};
                try {
                  Hb = rr._get(bb) || void 0, Sb = Hb ? Gr(JSON.parse(Hb)) : {}
                } catch (bb) {}
                const rb = JSON.parse(mr._get(bb) || "{}");
                let fb;
                if (Lb) {
                  const Lb = ar(bb, Hb),
                    Qb = [...Fr, ...Lb.properties],
                    mb = {};
                  Object.keys(Sb).forEach((bb => {
                    const Lb = Sb[bb];
                    JQ(Lb) || "" === Lb || "$user_state" === bb && "anonymous" !== Lb && "identified" !== Lb || (mb[bb] = Lb)
                  }));
                  const Ab = "distinct_id" in mb || "anonymous" === mb.$user_state || "identified" === mb.$user_state;
                  if (Object.keys(mb).length > 0) {
                    var Vb;
                    const bb = rb[zb],
                      Hb = null !== (Vb = rb.$user_state) && void 0 !== Vb ? Vb : qL;
                    Yb.forEach((bb => {
                      if (-1 !== Qb.indexOf(bb) && !(bb in Sb) && (Ab || "distinct_id" !== bb && "$user_state" !== bb)) {
                        const Qb = rb[bb];
                        (Lb.isValid || -1 === Fr.indexOf(bb) || !1 !== Qb && 0 !== Qb) && delete rb[bb]
                      }
                    })), !Ab || "$user_state" in Sb || "$user_state" in rb || (rb[aL] = qL), !Ab || ("distinct_id" in mb ? mb[zb] : rb[zb]) === bb && ("$user_state" in mb ? mb[aL] : rb[aL]) === Hb || (Ar.forEach((bb => delete rb[bb])), "identified" === mb.$user_state && "distinct_id" in mb ? rb.$user_id = mb[zb] : delete rb.$user_id, "identified" !== mb.$user_state && (delete rb[HL], delete rb[Gb]), delete rb.__alias)
                  }
                  fb = CS(rb, mb)
                } else fb = CS(Sb, rb);
                return Qb() || mr._set(bb, fb), fb
              } catch (bb) {}
              return null
            },
            _set(Qb, Yb, Vb, Hb, Sb, rb) {
              const fb = mr._set(Qb, Yb, void 0, void 0, rb);
              try {
                const mb = Tr(Yb, bb);
                if (Object.keys(mb).length) {
                  if (Lb) {
                    const Lb = wr(Qb),
                      Ab = ir(mb, bb);
                    if (rr._set(Lb, Ab, Vb, Hb, Sb, rb), rr._get(Lb) !== JSON.stringify(Ab)) {
                      rr._remove(Lb, Hb);
                      const bb = Tr(Yb);
                      return rr._set(Qb, bb, Vb, Hb, Sb, rb), fb
                    }
                  }
                  rr._set(Qb, mb, Vb, Hb, Sb, rb)
                }
              } catch (bb) {
                mr._error(bb)
              }
              return fb
            },
            _remove(bb, Lb) {
              try {
                null == nL || nL.localStorage.removeItem(bb), rr._remove(bb, Lb), rr._remove(wr(bb), Lb)
              } catch (bb) {
                mr._error(bb)
              }
            }
          })
        }(bb.cookie_persisted_properties || [], bb.cookieWinsOnConflict, (() => !!this._disabled));
        let Qb, Yb = !1,
          Vb = !1;
        const Hb = bb.persistence.toLowerCase();
        return "localstorage" === Hb && mr._is_supported() ? (Qb = mr, Vb = !0) : "localstorage+cookie" === Hb && Lb._is_supported() ? (Qb = Lb, Vb = !0, Yb = !0) : "sessionstorage" === Hb && zr._is_supported() ? Qb = zr : "memory" === Hb ? Qb = sr : "cookie" === Hb && rr._is_supported() ? (Qb = rr, Yb = !0) : Lb._is_supported() ? (Qb = Lb, Vb = !0, Yb = !0) : rr._is_supported() ? (Qb = rr, Yb = !0) : Qb = sr, this._splitStorageEligible = Vb, this._storesIdentityInCookie = Yb, Qb
      }
      _groupEntryName(bb) {
        return `${this._name}__${bb}`
      }
      _resolveSplitStorage(bb) {
        return this._splitStorageEligible && !!bb.split_storage
      }
      properties() {
        const bb = {};
        return tS(this.props, ((Lb, Qb) => {
          const Yb = of(Qb);
          if (!Yb || "event" === Yb.exposure) {
            var Vb;
            if (null == Yb || null === (Vb = Yb.shouldSkipFromEventProperties) || void 0 === Vb ? void 0 : Vb.call(Yb, Lb)) return;
            bb[Qb] = Lb
          }
        })), bb
      }
      load() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !bb) return;
        const Lb = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          Qb = Lb ? mr._parse(this._name) : null;
        let Yb = {};
        if (Lb) try {
          Yb = Gr(rr._parse(this._name)), tS(Yb, ((bb, Lb) => {
            (zQ(bb) || JQ(bb) || "" === bb) && delete Yb[Lb]
          }))
        } catch (bb) {}
        const Vb = this.kT._parse(this._name);
        if (Vb && (this.props = CS({}, Vb)), this._splitStorage && this._loadGroupEntries(), Lb && Vb) {
          var Hb, Sb;
          const bb = null == Qb ? void 0 : Qb[zb],
            Lb = null !== (Hb = null == Qb ? void 0 : Qb.$user_state) && void 0 !== Hb ? Hb : qL,
            rb = Vb[zb],
            fb = null !== (Sb = Vb.$user_state) && void 0 !== Sb ? Sb : qL;
          if (rb !== bb || fb !== Lb) {
            this._cookieIdentityChangePending = !0, this._disabled || zr._set(Sm(this._name), !0);
            const Qb = CS({}, this.props);
            Ar.forEach((bb => delete Qb[bb])), "anonymous" !== fb || "identified" !== Lb && "anonymous" !== Yb.$user_state && (zQ(bb) || rb === bb) || (Tm(Qb, Yb), delete Qb[Gb]), this.props = Qb;
            const Vb = new Set;
            Ar.forEach((bb => {
              var Lb;
              const Qb = null === (Lb = of(bb)) || void 0 === Lb ? void 0 : Lb.storageGroup;
              Qb && Vb.add(Qb)
            })), Vb.forEach((bb => {
              if (this._disabled) return;
              const Lb = {};
              tS(this.props, ((Qb, Yb) => {
                var Vb;
                (null === (Vb = of(Yb)) || void 0 === Vb ? void 0 : Vb.storageGroup) === bb && (Lb[Yb] = Qb)
              })), xQ(Lb) ? (mr._remove(this._groupEntryName(bb)), this._slotState[bb] = {}) : mr._set(this._groupEntryName(bb), Lb) && (this._slotState[bb] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Lb, bb)
              })
            }))
          }
        }
        zr._get(Sm(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const bb of Kf) {
          const Lb = mr._parse(this._groupEntryName(bb));
          if (Lb && !xQ(Lb)) {
            const Qb = this._slotWriteState(bb);
            Qb.persisted = !0, this._mainCarriesGroupKey(bb) || (Qb.fingerprint = this._entryFingerprint(Lb, bb)), this._groupEntryIsStale(bb, Lb) || CS(this.props, Lb)
          }
        }
      }
      _mainCarriesGroupKey(bb) {
        return Object.keys(this.props).some((Lb => {
          var Qb;
          return (null === (Qb = of(Lb)) || void 0 === Qb ? void 0 : Qb.storageGroup) === bb
        }))
      }
      _groupEntryIsStale(bb, Lb) {
        const Qb = Vm[bb];
        if (!Qb) return !1;
        const Yb = Lb[Qb],
          Vb = this.props[Qb];
        return KQ(Yb) && KQ(Vb) && Vb > Yb
      }
      refreshKey(bb) {
        var Lb;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(bb)) return;
        const Qb = this._splitStorage ? null === (Lb = of(bb)) || void 0 === Lb ? void 0 : Lb.storageGroup : void 0,
          Yb = Qb ? mr._parse(this._groupEntryName(Qb)) : this.kT._parse(this._name);
        if (Yb && bb in Yb) this._setProp(bb, Yb[bb], !1);
        else {
          if (Qb) {
            const Lb = this.kT._parse(this._name);
            if (Lb && bb in Lb) return void this._setProp(bb, Lb[bb], !1)
          }
          this._deleteProp(bb, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const bb = this._saveDebounceMs();
        bb > 0 ? zQ(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), bb)) : this._writeNow()
      }
      flush() {
        zQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !bb) return;
        bb || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Fm.forEach((bb => this.refreshKey(bb))));
        const Lb = !bb && !this._storageMigrationInProgress;
        Lb || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const Qb = !!Lb && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && OS.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(Qb && this._crossTabFeatureFlagHandlers.forEach((bb => bb())));
        const Yb = this._writeEntry(this.kT, this._name, this.props, fm);
        "written" === Yb && this._rememberCurrentCookieProperties(this.props), "failed" !== Yb && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Qb && this._crossTabFeatureFlagHandlers.forEach((bb => bb()))
      }
      _writeNowSplit() {
        const {
          main: bb,
          groups: Lb
        } = this._partitionProps(), Qb = this._writeEntry(this.kT, this._name, bb, fm);
        "written" === Qb && this._rememberCurrentCookieProperties(bb), "failed" !== Qb && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), mm.forEach((bb => {
          var Lb;
          (null === (Lb = of(bb)) || void 0 === Lb ? void 0 : Lb.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(bb)
        })));
        for (const Vb of Kf) {
          var Yb;
          const bb = Lb[Vb];
          if (xQ(bb) && !(null === (Yb = this._slotState[Vb]) || void 0 === Yb ? void 0 : Yb.persisted)) {
            mm.forEach((bb => {
              var Lb;
              (null === (Lb = of(bb)) || void 0 === Lb ? void 0 : Lb.storageGroup) === Vb && this._pendingCrossTabFeatureFlagChanges.delete(bb)
            }));
            continue
          }
          const Qb = this._writeEntry(mr, this._groupEntryName(Vb), bb, Vb);
          "failed" !== Qb && mm.forEach((bb => {
            const Lb = of(bb);
            (null == Lb ? void 0 : Lb.storageGroup) !== Vb || "written" !== Qb && Lb.volatile || this._pendingCrossTabFeatureFlagChanges.delete(bb)
          }))
        }
      }
      _partitionProps() {
        const bb = {},
          Lb = {
            flags: {},
            surveys: {}
          };
        return tS(this.props, ((Qb, Yb) => {
          var Vb;
          const Hb = null === (Vb = of(Yb)) || void 0 === Vb ? void 0 : Vb.storageGroup;
          Hb ? Lb[Hb][Yb] = Qb : bb[Yb] = Qb
        })), {
          main: bb,
          groups: Lb
        }
      }
      _entryFingerprint(bb, Lb) {
        if (Lb === fm) return JSON.stringify(bb) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const Qb = {};
        return tS(bb, ((bb, Lb) => {
          var Yb;
          Qb[Lb] = (null === (Yb = of(Lb)) || void 0 === Yb ? void 0 : Yb.volatile) ? "__volatile__" : bb
        })), JSON.stringify(Qb)
      }
      _writeEntry(bb, Lb, Qb, Yb) {
        const Vb = this._slotWriteState(Yb);
        if (Yb !== fm && !Vb.hG && !zQ(Vb.fingerprint)) return "skipped";
        let Hb;
        try {
          if (Hb = this._entryFingerprint(Qb, Yb), Hb === Vb.fingerprint) return Vb.hG = !1, "skipped"
        } catch (bb) {
          Hb = void 0
        }
        return bb._set(Lb, Qb, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Vb.hG = !1, Yb !== fm && (Vb.persisted = !0), zQ(Hb) || (Vb.fingerprint = Hb), this._splitStorageEligible && (Vb.storageValue = mr._get(Lb)), "written") : (this._config.debug && OS.warn(`failed to persist storage entry "${Lb}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: bb = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), zQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.kT._remove(this._name, !1), this.kT._remove(this._name, !0), !bb && this._ownsSplitStorage)
          for (const Lb of Kf) mr._remove(this._groupEntryName(Lb));
        bb ? delete this._slotState[fm] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(bb, Lb, Qb) {
        if (sQ(bb)) {
          this.syncCookieProperties(), zQ(Lb) && (Lb = "None"), this._expire_days = zQ(Qb) ? this._default_expiry : Qb;
          let Yb = !1;
          if (tS(bb, ((bb, Qb) => {
              this.props.hasOwnProperty(Qb) && this.props[Qb] !== Lb || (this._setProp(Qb, bb), Yb = !0)
            })), Yb) return this.save(), !0
        }
        return !1
      }
      register(bb, Lb) {
        if (sQ(bb)) {
          this.syncCookieProperties(), this._expire_days = zQ(Lb) ? this._default_expiry : Lb;
          let Qb = !1;
          if (tS(bb, ((Lb, Yb) => {
              bb.hasOwnProperty(Yb) && (this.props[Yb] !== Lb || sQ(Lb) || lQ(Lb)) && (this._setProp(Yb, Lb), Qb = !0)
            })), Qb) return this.save(), !0
        }
        return !1
      }
      unregister(bb) {
        this.syncCookieProperties();
        const Lb = "string" == typeof bb ? [bb] : bb;
        let Qb = !1;
        for (const Yb of Lb) Yb in this.props && (this._deleteProp(Yb), Qb = !0);
        Qb && this.save()
      }
      update_campaign_params() {
        const bb = null == dL ? void 0 : dL.URL;
        if (bb === this._campaign_params_url) return;
        const Lb = Uf(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          Qb = !xQ(cS(Lb));
        return Qb && this.register(Lb), this._campaign_params_url = bb, Qb ? Lb : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const bb = null == dL ? void 0 : dL.referrer;
          return bb ? nf(bb) : {}
        }())
      }
      update_referrer_info() {
        var bb;
        this.register_once({
          $referrer: bm(),
          $referring_domain: (null == dL ? void 0 : dL.referrer) && (null === (bb = hf(dL.referrer)) || void 0 === bb ? void 0 : bb.host) || df
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const bb = Lm(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [zL]: this._storesIdentityInCookie ? {
            r: rm(bb.r),
            u: bb.u ? rm(bb.u) : void 0
          } : bb
        }, void 0)
      }
      get_initial_props() {
        const bb = {};
        tS([xL, sL], (Lb => {
          const Qb = this.props[Lb];
          Qb && tS(Qb, (function(Lb, Qb) {
            bb["$initial_" + GQ(Qb)] = Lb
          }))
        }));
        const Lb = this.props[zL];
        if (Lb) {
          const Qb = function(bb) {
            const Lb = Qm(bb, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              Qb = {};
            return tS(Lb, (function(bb, Lb) {
              Qb[`$initial_${GQ(Lb)}`] = bb
            })), Qb
          }(Lb, this._config.disable_capture_url_hashes);
          CS(bb, Qb)
        }
        return bb
      }
      safe_merge(bb) {
        return tS(this.props, (function(Lb, Qb) {
          Qb in bb || (bb[Qb] = Lb)
        })), bb
      }
      update_config(bb, Lb, Qb) {
        const Yb = bb.persistence !== Lb.persistence,
          Vb = !((bb, Lb) => {
            if (bb.length !== Lb.length) return !1;
            const Qb = [...bb].sort(),
              Yb = [...Lb].sort();
            return Qb.every(((bb, Lb) => bb === Yb[Lb]))
          })(bb.cookie_persisted_properties || [], Lb.cookie_persisted_properties || []),
          Hb = Yb || Vb,
          Sb = bb.cookieWinsOnConflict !== Lb.cookieWinsOnConflict,
          rb = bb.disable_persistence || !!Qb,
          fb = !!this._disabled && !rb;
        rb || this._syncCookieProperties(Lb, fb), this._config = bb, !rb && (Yb || Vb || Sb) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(aV(aV({}, bb), {}, {
          cookie_persisted_properties: Lb.cookie_persisted_properties
        }), fb));
        const mb = Hb || Sb ? this._buildStorage(bb) : this.kT;
        this._truncateExistingPersonInfoForCookie();
        const Ab = this._resolveSplitStorage(bb),
          Fb = Hb || Ab !== this._splitStorage,
          wb = !rb && (Fb || bb.cross_subdomain_cookie !== this._cross_subdomain || bb.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(fb);
        this._storageMigrationInProgress = Fb;
        try {
          if (this._default_expiry = this._expire_days = bb.cookie_expiration, this.set_disabled(rb), this.set_cross_subdomain(bb.cross_subdomain_cookie), this.set_secure(bb.secure_cookie), Fb) {
            const bb = this.props;
            this.clear(), this.kT = mb, this._splitStorage = Ab, this.props = bb, this.save()
          } else Sb && (this.kT = mb, rb || (delete this._slotState[fm], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, wb && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const bb = this.props[zL];
        if (!this._storesIdentityInCookie || !sQ(bb) || "string" != typeof bb.r) return;
        const Lb = rm(bb.r),
          Qb = "string" == typeof bb.u ? rm(bb.u) : bb.u;
        Lb === bb.r && Qb === bb.u || this._setProp(zL, aV(aV({}, bb), {}, {
          r: Lb,
          u: Qb
        }))
      }
      set_disabled(bb) {
        this._disabled = bb, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(bb) {
        bb !== this._cross_subdomain && (this._cross_subdomain = bb, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(bb) {
        bb !== this._secure && (this._secure = bb, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(bb, Lb) {
        const Qb = this.props.__timers || {};
        Qb[bb] = Lb, this._setProp(jb, Qb), this.save()
      }
      remove_event_timer(bb) {
        const Lb = this.props.__timers || {},
          Qb = Lb[bb];
        return zQ(Qb) || (delete Lb[bb], this._setProp(jb, Lb), this.save()), Qb
      }
      get_property(bb) {
        return this.props[bb]
      }
      set_property(bb, Lb) {
        this._setProp(bb, Lb), this.save()
      }
      _setProp(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Yb;
        const Vb = this.props[bb];
        this.props[bb] = Lb, Qb && ("distinct_id" !== bb && "$user_state" !== bb || Vb === Lb || (this._localIdentityChangePending = !0), wm(bb) && !Xm(Vb, Lb) && this._metaIdentifierChangePending.add(bb), this._markPendingCrossTabFeatureFlagChanges(bb, Vb, Lb), (null === (Yb = of(bb)) || void 0 === Yb ? void 0 : Yb.volatile) || this._markGroupDirty(bb))
      }
      _deleteProp(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[bb], Lb && (Am(bb) && this._setCrossTabFeatureFlagChangesPending(bb, !0), wm(bb) && this._metaIdentifierChangePending.add(bb), this._markGroupDirty(bb))
      }
      _markGroupDirty(bb) {
        var Lb;
        const Qb = null === (Lb = of(bb)) || void 0 === Lb ? void 0 : Lb.storageGroup;
        Qb && (this._slotWriteState(Qb).hG = !0)
      }
      _slotWriteState(bb) {
        return this._slotState[bb] || (this._slotState[bb] = {})
      }
    };
    const im = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      am = "events",
      lm = "cancelEvents",
      Nm = "popover",
      sm = "api",
      xm = "widget",
      zm = "survey shown",
      Pm = "survey dismissed",
      gm = "survey sent",
      Jm = "$survey_id",
      em = "$survey_iteration",
      Km = "$survey_last_seen_date",
      pm = "popover",
      Mm = "inline";

    function om(bb) {
      let Lb = !0;
      return {
        dispose() {
          if (Lb) {
            Lb = !1;
            const Qb = bb();
            Qb && NQ(Qb.then) && Qb.then(void 0, (() => {}))
          }
        }
      }
    }
    const jm = "product tour shown",
      Im = "$product_tour_last_seen_date",
      Em = "$product_tour_type",
      Om = BS("[RateLimiter]");
    var Bm = class {
      constructor(bb) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = bb => {
          const Lb = bb.text;
          if (Lb && Lb.length) try {
            (JSON.parse(Lb).quota_limited || []).forEach((bb => {
              Om.info(`${bb||"events"} is quota limited.`), this.serverLimits[bb] = (new Date).getTime() + 6e4
            }))
          } catch (bb) {
            return void Om.warn(`could not rate limit - continuing. Error: "${null==bb?void 0:bb.message}"`, {
              text: Lb
            })
          }
        }, this.instance = bb, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var bb;
        return (null === (bb = this.instance.config.rate_limiting) || void 0 === bb ? void 0 : bb.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var bb;
        return Math.max((null === (bb = this.instance.config.rate_limiting) || void 0 === bb ? void 0 : bb.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var Lb, Qb, Yb;
        const {
          captureEventsBurstLimit: Vb,
          captureEventsPerSecond: Hb
        } = this, Sb = (new Date).getTime(), rb = null !== (Lb = null === (Qb = this.instance.persistence) || void 0 === Qb ? void 0 : Qb.get_property("$capture_rate_limit")) && void 0 !== Lb ? Lb : {
          tokens: Vb,
          last: Sb
        };
        rb.tokens += (Sb - rb.last) / 1e3 * Hb, rb.last = Sb, rb.tokens > Vb && (rb.tokens = Vb);
        const fb = 1 > rb.tokens;
        if (fb || bb || (rb.tokens = Math.max(0, rb.tokens - 1)), fb && !bb) {
          const bb = (KQ(rb.dropped) ? rb.dropped : 0) + 1;
          rb.dropped = bb, !this.lastEventRateLimited && this._captureWarning(bb) && (rb.dropped = 0)
        }
        return this.lastEventRateLimited = fb, null === (Yb = this.instance.persistence) || void 0 === Yb || Yb.set_property("$capture_rate_limit", rb), {
          isRateLimited: fb,
          remainingTokens: rb.tokens
        }
      }
      _isPropertyAllowed(bb) {
        const Lb = this.instance.config.property_denylist;
        return !lQ(Lb) || !Lb.includes(bb)
      }
      _triggeringPage() {
        var bb;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == bQ ? void 0 : bQ.pathname)) return `${null!==(bb=bQ.origin)&&void 0!==bb?bb:""}${bQ.pathname}`
      }
      _captureWarning(bb) {
        var Lb, Qb;
        const {
          captureEventsBurstLimit: Yb,
          captureEventsPerSecond: Vb
        } = this, Hb = this._triggeringPage(), Sb = this._isPropertyAllowed("$session_id") ? null === (Lb = (Qb = this.instance).get_session_id) || void 0 === Lb ? void 0 : Lb.call(Qb) : void 0, rb = [`${bb} event(s) dropped since the last warning`, Hb ? `triggered on ${Hb}` : void 0, Sb ? `session ${Sb}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${rb}. Config is set to ${Vb} events per second and ${Yb} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(bb) {
        const Lb = this.serverLimits[bb || "events"] || !1;
        return !1 !== Lb && (new Date).getTime() < Lb
      }
    };
    const hm = BS("[RemoteConfig]");
    var tm = class {
      constructor(bb) {
        this._instance = bb
      }
      get remoteConfig() {
        var bb;
        return null === (bb = rQ._POSTHOG_REMOTE_CONFIG) || void 0 === bb || null === (bb = bb[this._instance.config.token]) || void 0 === bb ? void 0 : bb.config
      }
      _loadRemoteConfigJs(bb) {
        var Lb, Qb, Yb;
        (null === (Lb = rQ.__PosthogExtensions__) || void 0 === Lb ? void 0 : Lb.loadExternalDependency) ? null === (Qb = rQ.__PosthogExtensions__) || void 0 === Qb || null === (Yb = Qb.loadExternalDependency) || void 0 === Yb || Yb.call(Qb, this._instance, "remote-config", (() => bb(this.remoteConfig))): bb()
      }
      _loadRemoteConfigJSON(bb) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: bb
        })
      }
      load() {
        try {
          if (this.remoteConfig) return hm.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void hm.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((bb => {
            if (!bb) return hm.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((bb => {
              this._onRemoteConfig(bb.json, bb)
            }));
            this._onRemoteConfig(bb)
          }))
        } catch (Yb) {
          hm.error("Error loading remote config", Yb), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(bb, Lb) {
        !bb && Lb && (0 === Lb.statusCode ? Lb.error || hm.warn("Failed to fetch remote config from PostHog.") : hm.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(bb ? {
            ok: !0,
            config: bb
          } : {
            ok: !1
          })
        } catch (bb) {
          hm.error("Error applying remote config", bb)
        }
        if (!1 !== (null == bb ? void 0 : bb.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var Qb;
          null === (Qb = this._instance.featureFlags) || void 0 === Qb || Qb.ensureFlagsLoaded()
        } catch (bb) {
          hm.error("Error loading feature flags", bb)
        }
      }
    };
    var Cm = Uint8Array,
      qm = Uint16Array,
      um = Uint32Array,
      cm = new Cm([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      ym = new Cm([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Wm = new Cm([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Dm = function(bb, Lb) {
        for (var Qb = new qm(31), Yb = 0; 31 > Yb; ++Yb) Qb[Yb] = Lb += 1 << bb[Yb - 1];
        var Vb = new um(Qb[30]);
        for (Yb = 1; 30 > Yb; ++Yb)
          for (var Hb = Qb[Yb]; Qb[Yb + 1] > Hb; ++Hb) Vb[Hb] = Hb - Qb[Yb] << 5 | Yb;
        return [Qb, Vb]
      },
      Um = Dm(cm, 2),
      Zm = Um[1];
    Um[0][28] = 258, Zm[258] = 28;
    for (var nm = Dm(ym, 0)[1], Rm = new qm(32768), dm = 0; 32768 > dm; ++dm) {
      var bA = (43690 & dm) >>> 1 | (21845 & dm) << 1;
      Rm[dm] = ((65280 & (bA = (61680 & (bA = (52428 & bA) >>> 2 | (13107 & bA) << 2)) >>> 4 | (3855 & bA) << 4)) >>> 8 | (255 & bA) << 8) >>> 1
    }
    var LA = function(bb, Lb, Qb) {
        for (var Yb = bb.length, Vb = 0, Hb = new qm(Lb); Yb > Vb; ++Vb) ++Hb[bb[Vb] - 1];
        var Sb, rb = new qm(Lb);
        for (Vb = 0; Lb > Vb; ++Vb) rb[Vb] = rb[Vb - 1] + Hb[Vb - 1] << 1;
        if (Qb) {
          Sb = new qm(1 << Lb);
          var fb = 15 - Lb;
          for (Vb = 0; Yb > Vb; ++Vb)
            if (bb[Vb])
              for (var mb = Vb << 4 | bb[Vb], Ab = Lb - bb[Vb], Fb = rb[bb[Vb] - 1]++ << Ab, wb = Fb | (1 << Ab) - 1; wb >= Fb; ++Fb) Sb[Rm[Fb] >>> fb] = mb
        } else
          for (Sb = new qm(Yb), Vb = 0; Yb > Vb; ++Vb) Sb[Vb] = Rm[rb[bb[Vb] - 1]++] >>> 15 - bb[Vb];
        return Sb
      },
      QA = new Cm(288);
    for (dm = 0; 144 > dm; ++dm) QA[dm] = 8;
    for (dm = 144; 256 > dm; ++dm) QA[dm] = 9;
    for (dm = 256; 280 > dm; ++dm) QA[dm] = 7;
    for (dm = 280; 288 > dm; ++dm) QA[dm] = 8;
    var YA = new Cm(32);
    for (dm = 0; 32 > dm; ++dm) YA[dm] = 5;
    var VA = LA(QA, 9, 0),
      HA = LA(YA, 5, 0),
      SA = function(bb) {
        return (bb / 8 | 0) + (7 & bb && 1)
      },
      rA = function(bb, Lb, Qb) {
        (null == Lb || 0 > Lb) && (Lb = 0), (null == Qb || Qb > bb.length) && (Qb = bb.length);
        var Yb = new(bb instanceof qm ? qm : bb instanceof um ? um : Cm)(Qb - Lb);
        return Yb.set(bb.subarray(Lb, Qb)), Yb
      },
      fA = function(bb, Lb, Qb) {
        var Yb = Lb / 8 | 0;
        bb[Yb] |= Qb <<= 7 & Lb, bb[Yb + 1] |= Qb >>> 8
      },
      mA = function(bb, Lb, Qb) {
        var Yb = Lb / 8 | 0;
        bb[Yb] |= Qb <<= 7 & Lb, bb[Yb + 1] |= Qb >>> 8, bb[Yb + 2] |= Qb >>> 16
      },
      AA = function(bb, Lb) {
        for (var Qb = [], Yb = 0; bb.length > Yb; ++Yb) bb[Yb] && Qb.push({
          s: Yb,
          f: bb[Yb]
        });
        var Vb = Qb.length,
          Hb = Qb.slice();
        if (!Vb) return [new Cm(0), 0];
        if (1 == Vb) {
          var Sb = new Cm(Qb[0].s + 1);
          return Sb[Qb[0].s] = 1, [Sb, 1]
        }
        Qb.sort((function(bb, Lb) {
          return bb.f - Lb.f
        })), Qb.push({
          s: -1,
          f: 25001
        });
        var rb = Qb[0],
          fb = Qb[1],
          mb = 0,
          Ab = 1,
          Fb = 2;
        for (Qb[0] = {
            s: -1,
            f: rb.f + fb.f,
            l: rb,
            r: fb
          }; Ab != Vb - 1;) rb = Qb[Qb[Fb].f > Qb[mb].f ? mb++ : Fb++], fb = Qb[mb != Ab && Qb[Fb].f > Qb[mb].f ? mb++ : Fb++], Qb[Ab++] = {
          s: -1,
          f: rb.f + fb.f,
          l: rb,
          r: fb
        };
        var wb = Hb[0].s;
        for (Yb = 1; Vb > Yb; ++Yb) Hb[Yb].s > wb && (wb = Hb[Yb].s);
        var Xb = new qm(wb + 1),
          Gb = FA(Qb[Ab - 1], Xb, 0);
        if (Gb > Lb) {
          Yb = 0;
          var Tb = 0,
            kb = Gb - Lb,
            ib = 1 << kb;
          for (Hb.sort((function(bb, Lb) {
              return Xb[Lb.s] - Xb[bb.s] || bb.f - Lb.f
            })); Vb > Yb; ++Yb) {
            var ab = Hb[Yb].s;
            if (Lb >= Xb[ab]) break;
            Tb += ib - (1 << Gb - Xb[ab]), Xb[ab] = Lb
          }
          for (Tb >>>= kb; Tb > 0;) {
            var lb = Hb[Yb].s;
            Lb > Xb[lb] ? Tb -= 1 << Lb - Xb[lb]++ - 1 : ++Yb
          }
          for (; Yb >= 0 && Tb; --Yb) {
            var Nb = Hb[Yb].s;
            Xb[Nb] == Lb && (--Xb[Nb], ++Tb)
          }
          Gb = Lb
        }
        return [new Cm(Xb), Gb]
      },
      FA = function(bb, Lb, Qb) {
        return -1 == bb.s ? Math.max(FA(bb.l, Lb, Qb + 1), FA(bb.r, Lb, Qb + 1)) : Lb[bb.s] = Qb
      },
      wA = function(bb) {
        for (var Lb = bb.length; Lb && !bb[--Lb];);
        for (var Qb = new qm(++Lb), Yb = 0, Vb = bb[0], Hb = 1, Sb = function(bb) {
            Qb[Yb++] = bb
          }, rb = 1; Lb >= rb; ++rb)
          if (bb[rb] == Vb && rb != Lb) ++Hb;
          else {
            if (!Vb && Hb > 2) {
              for (; Hb > 138; Hb -= 138) Sb(32754);
              Hb > 2 && (Sb(Hb > 10 ? Hb - 11 << 5 | 28690 : Hb - 3 << 5 | 12305), Hb = 0)
            } else if (Hb > 3) {
              for (Sb(Vb), --Hb; Hb > 6; Hb -= 6) Sb(8304);
              Hb > 2 && (Sb(Hb - 3 << 5 | 8208), Hb = 0)
            }
            for (; Hb--;) Sb(Vb);
            Hb = 1, Vb = bb[rb]
          } return [Qb.subarray(0, Yb), Lb]
      },
      XA = function(bb, Lb) {
        for (var Qb = 0, Yb = 0; Lb.length > Yb; ++Yb) Qb += bb[Yb] * Lb[Yb];
        return Qb
      },
      GA = function(bb, Lb, Qb) {
        var Yb = Qb.length,
          Vb = SA(Lb + 2);
        bb[Vb] = 255 & Yb, bb[Vb + 1] = Yb >>> 8, bb[Vb + 2] = 255 ^ bb[Vb], bb[Vb + 3] = 255 ^ bb[Vb + 1];
        for (var Hb = 0; Yb > Hb; ++Hb) bb[Vb + Hb + 4] = Qb[Hb];
        return 8 * (Vb + 4 + Yb)
      },
      TA = function(bb, Lb, Qb, Yb, Vb, Hb, Sb, rb, fb, mb, Ab) {
        fA(Lb, Ab++, Qb), ++Vb[256];
        for (var Fb = AA(Vb, 15), wb = Fb[0], Xb = Fb[1], Gb = AA(Hb, 15), Tb = Gb[0], kb = Gb[1], ib = wA(wb), ab = ib[0], lb = ib[1], Nb = wA(Tb), sb = Nb[0], xb = Nb[1], zb = new qm(19), Pb = 0; ab.length > Pb; ++Pb) zb[31 & ab[Pb]]++;
        for (Pb = 0; sb.length > Pb; ++Pb) zb[31 & sb[Pb]]++;
        for (var gb = AA(zb, 7), Jb = gb[0], eb = gb[1], Kb = 19; Kb > 4 && !Jb[Wm[Kb - 1]]; --Kb);
        var pb, Mb, ob, jb, Ib = mb + 5 << 3,
          Eb = XA(Vb, QA) + XA(Hb, YA) + Sb,
          Ob = XA(Vb, wb) + XA(Hb, Tb) + Sb + 14 + 3 * Kb + XA(zb, Jb) + (2 * zb[16] + 3 * zb[17] + 7 * zb[18]);
        if (Eb >= Ib && Ob >= Ib) return GA(Lb, Ab, bb.subarray(fb, fb + mb));
        if (fA(Lb, Ab, 1 + (Eb > Ob)), Ab += 2, Eb > Ob) {
          pb = LA(wb, Xb, 0), Mb = wb, ob = LA(Tb, kb, 0), jb = Tb;
          var Bb = LA(Jb, eb, 0);
          for (fA(Lb, Ab, lb - 257), fA(Lb, Ab + 5, xb - 1), fA(Lb, Ab + 10, Kb - 4), Ab += 14, Pb = 0; Kb > Pb; ++Pb) fA(Lb, Ab + 3 * Pb, Jb[Wm[Pb]]);
          Ab += 3 * Kb;
          for (var hb = [ab, sb], tb = 0; 2 > tb; ++tb) {
            var Cb = hb[tb];
            for (Pb = 0; Cb.length > Pb; ++Pb) fA(Lb, Ab, Bb[qb = 31 & Cb[Pb]]), Ab += Jb[qb], qb > 15 && (fA(Lb, Ab, Cb[Pb] >>> 5 & 127), Ab += Cb[Pb] >>> 12)
          }
        } else pb = VA, Mb = QA, ob = HA, jb = YA;
        for (Pb = 0; rb > Pb; ++Pb)
          if (Yb[Pb] > 255) {
            var qb;
            mA(Lb, Ab, pb[257 + (qb = Yb[Pb] >>> 18 & 31)]), Ab += Mb[qb + 257], qb > 7 && (fA(Lb, Ab, Yb[Pb] >>> 23 & 31), Ab += cm[qb]);
            var ub = 31 & Yb[Pb];
            mA(Lb, Ab, ob[ub]), Ab += jb[ub], ub > 3 && (mA(Lb, Ab, Yb[Pb] >>> 5 & 8191), Ab += ym[ub])
          } else mA(Lb, Ab, pb[Yb[Pb]]), Ab += Mb[Yb[Pb]];
        return mA(Lb, Ab, pb[256]), Ab + Mb[256]
      },
      kA = new um([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      iA = (new Cm(0), function() {
        for (var bb = new um(256), Lb = 0; 256 > Lb; ++Lb) {
          for (var Qb = Lb, Yb = 9; --Yb;) Qb = (1 & Qb && 3988292384) ^ Qb >>> 1;
          bb[Lb] = Qb
        }
        return bb
      }()),
      aA = function(bb, Lb, Qb) {
        for (; Qb; ++Lb) bb[Lb] = Qb, Qb >>>= 8
      };
    const lA = !!QQ || !!LQ,
      NA = new WeakMap,
      sA = "text/plain";
    let xA = 0,
      zA = !1;
    const PA = (bb, Lb) => {
        const [Qb, Yb] = bb.split("#"), [Vb, Hb] = Qb.split("?");
        if (!Hb) return bb;
        const Sb = Hb.split("&").filter((bb => bb.split("=")[0] !== Lb)).join("&");
        return `${Vb}${Sb?`?${Sb}`:""}${Yb?`#${Yb}`:""}`
      },
      gA = function(bb, Lb) {
        let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Yb;
        const [Vb, Hb] = bb.split("?"), Sb = aV({}, Lb), rb = null !== (Yb = null == Hb ? void 0 : Hb.split("&").map((bb => {
          var Lb;
          const [Yb, Vb] = bb.split("="), Hb = Qb && null !== (Lb = Sb[Yb]) && void 0 !== Lb ? Lb : Vb;
          return delete Sb[Yb], `${Yb}=${Hb}`
        }))) && void 0 !== Yb ? Yb : [], fb = function(bb) {
          let Lb, Qb, Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Vb = [];
          return tS(bb, (function(bb, Yb) {
            zQ(bb) || zQ(Yb) || "undefined" === Yb || (Lb = encodeURIComponent((bb => bb instanceof File)(bb) ? bb.name : bb.toString()), Qb = encodeURIComponent(Yb), Vb[Vb.length] = Qb + "=" + Lb)
          })), Vb.join(Yb)
        }(Sb);
        return fb && rb.push(fb), rb.length > 0 ? `${Vb}?${rb.join("&")}` : Vb
      },
      JA = bb => {
        if (bb._encodedBody) return bb._encodedBody;
        const {
          data: Lb,
          compression: Qb
        } = bb;
        if (!Lb) return;
        if (Qb === im.GZipJS) {
          const bb = function(bb, Lb) {
            void 0 === Lb && (Lb = {});
            var Qb = function() {
                var bb = 4294967295;
                return {
                  p(Lb) {
                    for (var Qb = bb, Yb = 0; Lb.length > Yb; ++Yb) Qb = iA[255 & Qb ^ Lb[Yb]] ^ Qb >>> 8;
                    bb = Qb
                  },
                  d: () => 4294967295 ^ bb
                }
              }(),
              Yb = bb.length;
            Qb.p(bb);
            var Vb, Hb, Sb, rb, fb = (rb = 10 + ((Vb = Lb).filename && Vb.filename.length + 1 || 0), function(bb, Lb, Qb, Yb, Vb, Hb) {
                var Sb = bb.length,
                  rb = new Cm(Yb + Sb + 5 * (1 + Math.floor(Sb / 7e3)) + 8),
                  fb = rb.subarray(Yb, rb.length - 8),
                  mb = 0;
                if (!Lb || 8 > Sb)
                  for (var Ab = 0; Sb >= Ab; Ab += 65535) {
                    var Fb = Ab + 65535;
                    Sb > Fb ? mb = GA(fb, mb, bb.subarray(Ab, Fb)) : (fb[Ab] = Hb, mb = GA(fb, mb, bb.subarray(Ab, Sb)))
                  } else {
                    for (var wb = kA[Lb - 1], Xb = wb >>> 13, Gb = 8191 & wb, Tb = (1 << Qb) - 1, kb = new qm(32768), ib = new qm(Tb + 1), ab = Math.ceil(Qb / 3), lb = 2 * ab, Nb = function(Lb) {
                        return (bb[Lb] ^ bb[Lb + 1] << ab ^ bb[Lb + 2] << lb) & Tb
                      }, sb = new um(25e3), xb = new qm(288), zb = new qm(32), Pb = 0, gb = 0, Jb = (Ab = 0, 0), eb = 0, Kb = 0; Sb > Ab; ++Ab) {
                      var pb = Nb(Ab),
                        Mb = 32767 & Ab,
                        ob = ib[pb];
                      if (kb[Mb] = ob, ib[pb] = Mb, Ab >= eb) {
                        var jb = Sb - Ab;
                        if ((Pb > 7e3 || Jb > 24576) && jb > 423) {
                          mb = TA(bb, fb, 0, sb, xb, zb, gb, Jb, Kb, Ab - Kb, mb), Jb = Pb = gb = 0, Kb = Ab;
                          for (var Ib = 0; 286 > Ib; ++Ib) xb[Ib] = 0;
                          for (Ib = 0; 30 > Ib; ++Ib) zb[Ib] = 0
                        }
                        var Eb = 2,
                          Ob = 0,
                          Bb = Gb,
                          hb = Mb - ob & 32767;
                        if (jb > 2 && pb == Nb(Ab - hb))
                          for (var tb = Math.min(Xb, jb) - 1, Cb = Math.min(32767, Ab), qb = Math.min(258, jb); Cb >= hb && --Bb && Mb != ob;) {
                            if (bb[Ab + Eb] == bb[Ab + Eb - hb]) {
                              for (var ub = 0; qb > ub && bb[Ab + ub] == bb[Ab + ub - hb]; ++ub);
                              if (ub > Eb) {
                                if (Eb = ub, Ob = hb, ub > tb) break;
                                var cb = Math.min(hb, ub - 2),
                                  yb = 0;
                                for (Ib = 0; cb > Ib; ++Ib) {
                                  var Wb = Ab - hb + Ib + 32768 & 32767,
                                    Db = Wb - kb[Wb] + 32768 & 32767;
                                  Db > yb && (yb = Db, ob = Wb)
                                }
                              }
                            }
                            hb += (Mb = ob) - (ob = kb[Mb]) + 32768 & 32767
                          }
                        if (Ob) {
                          sb[Jb++] = 268435456 | Zm[Eb] << 18 | nm[Ob];
                          var Ub = 31 & Zm[Eb],
                            Zb = 31 & nm[Ob];
                          gb += cm[Ub] + ym[Zb], ++xb[257 + Ub], ++zb[Zb], eb = Ab + Eb, ++Pb
                        } else sb[Jb++] = bb[Ab], ++xb[bb[Ab]]
                      }
                    }
                    mb = TA(bb, fb, Hb, sb, xb, zb, gb, Jb, Kb, Ab - Kb, mb)
                  }
                return rA(rb, 0, Yb + SA(mb) + 8)
              }(Hb = bb, null == (Sb = Lb).level ? 6 : Sb.level, null == Sb.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Hb.length)))) : 12 + Sb.mem, rb, 0, !0)),
              mb = fb.length;
            return function(bb, Lb) {
              var Qb = Lb.filename;
              if (bb[0] = 31, bb[1] = 139, bb[2] = 8, bb[8] = 2 > Lb.level ? 4 : 9 == Lb.level ? 2 : 0, bb[9] = 3, 0 != Lb.mtime && aA(bb, 4, Math.floor(new Date(Lb.mtime || Date.now()) / 1e3)), Qb) {
                bb[3] = 8;
                for (var Yb = 0; Qb.length >= Yb; ++Yb) bb[Yb + 10] = Qb.charCodeAt(Yb)
              }
            }(fb, Lb), aA(fb, mb - 8, Qb.d()), aA(fb, mb - 4, Yb), fb
          }(function(bb) {
            var Lb = bb.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(bb);
            for (var Qb = new Cm(bb.length + (bb.length >>> 1)), Yb = 0, Vb = function(bb) {
                Qb[Yb++] = bb
              }, Hb = 0; Lb > Hb; ++Hb) {
              if (Yb + 5 > Qb.length) {
                var Sb = new Cm(Yb + 8 + (Lb - Hb << 1));
                Sb.set(Qb), Qb = Sb
              }
              var rb = bb.charCodeAt(Hb);
              128 > rb ? Vb(rb) : 2048 > rb ? (Vb(192 | rb >>> 6), Vb(128 | 63 & rb)) : rb > 55295 && 57344 > rb ? (Vb(240 | (rb = 65536 + (1047552 & rb) | 1023 & bb.charCodeAt(++Hb)) >>> 18), Vb(128 | rb >>> 12 & 63), Vb(128 | rb >>> 6 & 63), Vb(128 | 63 & rb)) : (Vb(224 | rb >>> 12), Vb(128 | rb >>> 6 & 63), Vb(128 | 63 & rb))
            }
            return rA(Qb, 0, Yb)
          }(Bf(Lb)), {
            mtime: 0
          });
          return {
            contentType: sA,
            body: bb.buffer.slice(bb.byteOffset, bb.byteOffset + bb.byteLength),
            estimatedSize: bb.byteLength
          }
        }
        if (Qb === im.Base64) {
          const bb = function(bb) {
              return bb ? btoa(encodeURIComponent(bb).replace(/%([0-9A-F]{2})/g, ((bb, Lb) => String.fromCharCode(parseInt(Lb, 16))))) : bb
            }(Bf(Lb)),
            Qb = (bb => "data=" + encodeURIComponent("string" == typeof bb ? bb : Bf(bb)))(bb);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: Qb,
            estimatedSize: new Blob([Qb]).size
          }
        }
        const Yb = Bf(Lb);
        return {
          contentType: "application/json",
          body: Yb,
          estimatedSize: new Blob([Yb]).size
        }
      },
      eA = bb => {
        const Lb = () => "sendBeacon" === bb.transport ? {
          url: gA(bb.url, {
            compression: im.Base64
          }),
          encodedBody: JA(aV(aV({}, bb), {}, {
            compression: im.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: PA(bb.url, "compression"),
          encodedBody: JA(aV(aV({}, bb), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let Qb;
        try {
          Qb = JA(bb)
        } catch (Qb) {
          if (aH(bb.compression, tf(bb.url, "compression"))) return OS.error("Failed to gzip request body, sending uncompressed payload", Qb), Lb();
          throw Qb
        }
        return Qb && aH(bb.compression, tf(bb.url, "compression")) && !((Yb = Qb.body) instanceof ArrayBuffer ? iH(new Uint8Array(Yb)) : ArrayBuffer.isView(Yb) && iH(new Uint8Array(Yb.buffer, Yb.byteOffset, Yb.byteLength))) ? (zA = !0, Lb()) : {
          url: bb.url,
          encodedBody: Qb
        };
        var Yb
      },
      KA = bb => {
        try {
          return eA(bb)
        } catch (Hb) {
          var Lb;
          return OS.error(Hb), void(null === (Lb = bb.callback) || void 0 === Lb || Lb.call(bb, {
            statusCode: 0,
            error: Hb
          }))
        }
      },
      pA = function() {
        var bb = cQ((function*(bb) {
          const Lb = yield function(bb) {
            return PH.apply(this, arguments)
          }(Bf(bb.data), Hb.DEBUG, {
            rethrow: !0
          });
          if (!Lb) return bb;
          const Qb = yield Lb.arrayBuffer();
          return aV(aV({}, bb), {}, {
            _encodedBody: {
              contentType: sA,
              body: Qb,
              estimatedSize: Qb.byteLength
            }
          })
        }));
        return function(Lb) {
          return bb.apply(this, arguments)
        }
      }(),
      MA = /Failed to fetch|NetworkError|Load failed/i,
      oA = bb => "TypeError" === (null == bb ? void 0 : bb.name) && MA.test((null == bb ? void 0 : bb.message) || ""),
      jA = bb => {
        try {
          const Lb = function(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof bb || !bb) return;
            const Qb = bb.trim(),
              Yb = /^\d+\s*,/.test(Qb) ? Qb.slice(0, Qb.indexOf(",")).trim() : Qb;
            if (/^\d+$/.test(Yb)) {
              const bb = 1e3 * Math.min(Number(Yb), 300);
              return bb > 0 ? bb : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Yb)) return;
            const Vb = /^\w{3} \w{3} /.test(Yb) ? Yb + " GMT" : Yb,
              Hb = Date.parse(Vb) - Lb;
            return Number.isFinite(Hb) && Hb > 0 ? Math.min(Hb, HV) : void 0
          }(bb());
          return zQ(Lb) ? void 0 : Math.min(Lb, 3e4)
        } catch (bb) {
          return
        }
      },
      IA = bb => {
        const Lb = KA(bb);
        if (!Lb) return;
        const Qb = new QQ;
        NA.set(Qb, !0);
        const {
          url: Yb,
          encodedBody: Vb
        } = Lb;
        Qb.open(bb.method || "GET", Yb, !0);
        const {
          contentType: Hb,
          body: Sb
        } = null != Vb ? Vb : {};
        tS(bb.headers, (function(bb, Lb) {
          Qb.setRequestHeader(Lb, bb)
        })), Hb && Qb.setRequestHeader("Content-Type", Hb), bb.timeout && (Qb.timeout = bb.timeout), Qb.onreadystatechange = () => {
          if (4 === Qb.readyState) {
            var Lb;
            const Yb = {
              statusCode: Qb.status,
              text: Qb.responseText
            };
            if (200 === Qb.status) try {
              Yb.json = JSON.parse(Qb.responseText)
            } catch (bb) {}
            null === (Lb = bb.callback) || void 0 === Lb || Lb.call(bb, Yb, jA((() => Qb.getResponseHeader("Retry-After"))))
          }
        }, Qb.send(Sb)
      },
      EA = bb => {
        const Lb = KA(bb);
        if (!Lb) return;
        const {
          url: Qb,
          encodedBody: Yb
        } = Lb, {
          contentType: Vb,
          body: Hb,
          estimatedSize: Sb
        } = null != Yb ? Yb : {}, rb = new Headers;
        tS(bb.headers, (function(bb, Lb) {
          rb.append(Lb, bb)
        })), Vb && rb.append("Content-Type", Vb);
        let fb = null,
          mb = !1;
        if (YQ) {
          const Lb = new YQ;
          fb = {
            signal: Lb.signal,
            timeout: setTimeout((() => {
              mb = !0;
              try {
                Lb.abort(mV("AbortError", "PostHog request timed out" + ((Qb = bb.timeout) ? ` after ${Qb}ms` : "")))
              } catch (bb) {
                Fb(bb)
              }
              var Qb
            }), bb.timeout)
          }
        }
        let Ab = !1;
        const Fb = Lb => {
          var Qb;
          Ab || (Ab = !0, mb && "AbortError" === (null == Lb ? void 0 : Lb.name) || oA(Lb) ? OS.warn(Lb) : OS.error(Lb), null === (Qb = bb.callback) || void 0 === Qb || Qb.call(bb, {
            statusCode: 0,
            error: Lb
          }))
        };
        let wb = 0;
        const Xb = () => {
          xA -= wb, wb = 0, fb && clearTimeout(fb.timeout)
        };
        try {
          const Lb = aV({
              method: (null == bb ? void 0 : bb.method) || "GET",
              headers: rb,
              referrerPolicy: "strict-origin",
              body: Hb,
              signal: null == fb ? void 0 : fb.signal
            }, bb.fetchOptions),
            Yb = null != Sb ? Sb : zQ(Hb) ? 0 : void 0;
          Lb.keepalive = "POST" === Lb.method && !bb._keepaliveDisabled && !1 !== Lb.keepalive && Lb.body === Hb && !zQ(Yb) && Yb >= 0 && 52428.8 > xA + Yb, Lb.keepalive && (wb = Yb, xA += wb), LQ(Qb, Lb).then((Lb => Lb.text().then((Qb => {
            var Yb;
            if (Ab) return;
            const Vb = {
              statusCode: Lb.status,
              text: Qb
            };
            if (200 === Lb.status) try {
              Vb.json = JSON.parse(Qb)
            } catch (bb) {
              OS.error(bb)
            }
            Ab = !0, Xb(), null === (Yb = bb.callback) || void 0 === Yb || Yb.call(bb, Vb, jA((() => Lb.headers.get("Retry-After"))))
          })))).catch((bb => {
            Xb(), Fb(bb)
          })).finally(Xb)
        } catch (bb) {
          Xb(), Fb(bb)
        }
      },
      OA = bb => {
        try {
          var Lb;
          const {
            url: Qb,
            encodedBody: Yb
          } = eA(bb), {
            contentType: Vb,
            body: Hb,
            estimatedSize: Sb
          } = null != Yb ? Yb : {};
          if (!Hb) return;
          const rb = Hb instanceof Blob ? Hb : new Blob([Hb], {
            type: Vb
          });
          if (RL.sendBeacon(Qb, rb)) return;
          const fb = lQ(bb.data) ? bb.data : null === (Lb = bb.data) || void 0 === Lb ? void 0 : Lb.batch;
          if (lQ(fb) && fb.length > 1 && (null != Sb ? Sb : 0) > 16384) {
            const Lb = Math.ceil(fb.length / 2),
              Qb = Lb => lQ(bb.data) ? Lb : aV(aV({}, bb.data), {}, {
                batch: Lb
              });
            return OA(aV(aV({}, bb), {}, {
              data: Qb(fb.slice(0, Lb))
            })), void OA(aV(aV({}, bb), {}, {
              data: Qb(fb.slice(Lb))
            }))
          }
          OS.warn(`Beacon of ~${null!=Sb?Sb:0} bytes was rejected by the browser, falling back to ${LQ?"fetch":"XHR"}`), LQ ? EA(aV(aV({}, bb), {}, {
            _keepaliveDisabled: !0
          })) : IA(bb)
        } catch (bb) {
          OS.warn("Beacon send failed", bb)
        }
      },
      BA = (bb, Lb, Qb, Yb) => {
        const Vb = "query" === Yb ? "POST" === Lb ? "sent_at" : "_" : void 0;
        return gA(Qb === im.GZipJS ? PA(bb, "compression") : bb, aV(aV({}, Vb ? {
          [Vb]: Date.now().toString()
        } : {}), Qb === im.GZipJS ? {} : {
          compression: Qb
        }))
      },
      hA = (() => {
        const bb = [];
        return LQ && bb.push({
          transport: "fetch",
          method: EA
        }), QQ && bb.push({
          transport: "XHR",
          method: IA
        }), (null == RL ? void 0 : RL.sendBeacon) && bb.push({
          transport: "sendBeacon",
          method: OA
        }), bb
      })();
    let tA = !lA && -1 === (null == HQ ? void 0 : HQ.indexOf("MSIE")) && -1 === (null == HQ ? void 0 : HQ.indexOf("Mozilla"));

    function CA(bb, Lb, Qb) {
      var Yb, Vb, Hb;
      Qb && (Lb = aV(aV({}, Lb), {}, {
        callback: bb => Qb(bb)
      })), bb.__loaded ? tA ? bb.__request_queue.push(Lb) : bb.rateLimiter.isServerRateLimited(Lb.batchKey) ? Lb.fireCallbackOnDrop && (null === (Vb = Lb.callback) || void 0 === Vb || Vb.call(Lb, {
        statusCode: 429
      })) : (Lb.transport = Lb.transport || bb.config.api_transport, Lb.headers = aV(aV({}, bb.config.request_headers), Lb.headers), Lb.compression = "best-available" === Lb.compression ? null !== (Yb = bb.compression) && void 0 !== Yb ? Yb : Lb.compressionFallback : Lb.compression, (zQ(bb.config.disable_beacon) ? bb.config.__preview_disable_beacon : bb.config.disable_beacon) && (Lb.disableTransport = ["sendBeacon"]), Lb.fetchOptions = Lb.fetchOptions || bb.config.fetch_options, ((bb, Lb) => {
        var Qb, Yb, Vb;
        const Hb = aV(aV({}, bb), {}, {
          callback: null != Lb ? Lb : Lb => {
            var Qb;
            return null === (Qb = bb.callback) || void 0 === Qb ? void 0 : Qb.call(bb, Lb)
          }
        });
        Hb.timeout = Hb.timeout || 6e4;
        const Sb = null !== (Qb = Hb.transport) && void 0 !== Qb ? Qb : "fetch";
        "sendBeacon" === Sb && zQ(Hb.compression) && Hb.data && (Hb.compression = im.Base64), "POST" === Hb.method && Hb.data && ("capture-body" === Hb.timestampMode ? Hb.data = (bb => {
          var Lb, Qb;
          const Yb = (lQ(bb) ? bb : [bb]).map((bb => aV(aV({}, bb), bb.timestamp instanceof Date && !isNaN(bb.timestamp.getTime()) ? {
              timestamp: bb.timestamp.toISOString()
            } : {}))),
            Vb = Yb[0];
          return {
            api_key: null !== (Lb = null == Vb || null === (Qb = Vb.properties) || void 0 === Qb ? void 0 : Qb.token) && void 0 !== Lb ? Lb : null == Vb ? void 0 : Vb.token,
            batch: Yb,
            sent_at: (new Date).toISOString()
          }
        })(Hb.data) : "body" === Hb.timestampMode && (Hb.data = function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return lQ(bb) ? bb.map((bb => aV(aV({}, bb), {}, {
            sent_at: Lb
          }))) : aV(aV({}, bb), {}, {
            sent_at: Lb
          })
        }(Hb.data))), Hb.url = BA(Hb.url, Hb.method, Hb.compression, Hb.timestampMode);
        const rb = hA.filter((bb => !Hb.disableTransport || !bb.transport || !Hb.disableTransport.includes(bb.transport))),
          fb = null !== (Yb = null === (Vb = function(bb, Lb) {
            for (let Qb = 0; bb.length > Qb; Qb++)
              if (Lb(bb[Qb])) return bb[Qb]
          }(rb, (bb => bb.transport === Sb))) || void 0 === Vb ? void 0 : Vb.method) && void 0 !== Yb ? Yb : rb[0].method;
        if (!fb) throw new Error("No available transport method");
        const mb = bb => {
          try {
            fb(bb)
          } catch (bb) {
            var Lb;
            oA(bb) ? OS.warn(bb) : OS.error(bb), null === (Lb = Hb.callback) || void 0 === Lb || Lb.call(Hb, {
              statusCode: 0,
              error: bb
            })
          }
        };
        "sendBeacon" !== Sb && !Hb.preferSyncCompression && Hb.data && Hb.compression === im.GZipJS && VQ && "undefined" != typeof Promise && !zA ? pA(Hb).then((bb => {
          mb(bb)
        })).catch((Lb => {
          if (lH(Lb)) return zA = !0, void mb(aV(aV({}, Hb), {}, {
            compression: void 0,
            url: BA(bb.url, bb.method, void 0, bb.timestampMode)
          }));
          (bb => {
            if (!bb || "object" != typeof bb) return !1;
            const Lb = "name" in bb ? String(bb.name) : "";
            return lH(bb) || Lb === kH
          })(Lb) && (zA = !0), mb(Hb)
        })) : mb(Hb)
      })(Lb, ((Yb, Vb) => {
        var Hb, Sb, rb;
        bb.rateLimiter.checkForLimiting(Yb), 400 > Yb.statusCode || null === (Hb = (Sb = bb.config).on_request_error) || void 0 === Hb || Hb.call(Sb, Yb), Qb ? Qb(Yb, Vb) : null === (rb = Lb.callback) || void 0 === rb || rb.call(Lb, Yb)
      }))) : Lb.fireCallbackOnDrop && (null === (Hb = Lb.callback) || void 0 === Hb || Hb.call(Lb, {
        statusCode: 0
      }))
    }
    var qA = class {
      constructor(bb, Lb) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = UQ((null == Lb ? void 0 : Lb.flush_interval_ms) || 3e3, 250, 5e3, OS.createLogger("flush interval"), 3e3), this._sendRequest = bb
      }
      enqueue(bb) {
        this._queue.push(bb), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const bb = this._queue.length > 0 ? this._formatQueue() : {},
          Lb = Object.values(bb);
        [...Lb.filter((bb => 0 === bb.url.indexOf("/e"))), ...Lb.filter((bb => 0 !== bb.url.indexOf("/e")))].map((bb => {
          this._sendRequestSafely(aV(aV({}, bb), {}, {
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
          const bb = this._formatQueue();
          for (const Lb in bb) this._sendRequestSafely(bb[Lb])
        }
      }
      _sendRequestSafely(bb, Lb) {
        try {
          this._sendRequest(bb, Lb)
        } catch (bb) {
          OS.error(bb)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const bb = {},
          Lb = {};
        tS(this._queue, (Qb => {
          var Yb;
          const Vb = Qb,
            Hb = ((Vb ? Vb.batchKey : null) || Vb.url) + (Vb.batchGroup ? `:${Vb.batchGroup}` : "");
          zQ(bb[Hb]) && (bb[Hb] = aV(aV({}, Vb), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Lb[Hb] = []), null === (Yb = bb[Hb].data) || void 0 === Yb || Yb.push(Vb.data), Vb.callback && Lb[Hb].push(Vb.callback)
        }));
        for (const Qb in Lb) {
          const Yb = Lb[Qb];
          Yb.length && (bb[Qb].callback = bb => {
            for (const Lb of Yb) Lb(bb)
          })
        }
        return this._queue = [], bb
      }
    };
    const uA = ["retriesPerformedSoFar"];
    var cA = class {
        constructor(bb) {
          this._instance = bb, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!zQ(nL) && "onLine" in nL.navigator) {
            if (this._areWeOnline = nL.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, US(nL, "online", this._onlineListener), US(nL, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(bb, Lb) {
          let {
            retriesPerformedSoFar: Qb
          } = bb, Yb = gH(bb, uA);
          pQ(Qb) && (Yb.url = gA(Yb.url, {
            retry_count: Qb
          })), CA(this._instance, Lb ? aV(aV({}, Yb), {}, {
            transport: Lb
          }) : Yb, ((bb, Lb) => {
            var Vb;
            if (200 !== bb.statusCode && (400 > bb.statusCode || bb.statusCode >= 500)) {
              if ((0 === bb.statusCode ? 3 : 10) > (null != Qb ? Qb : 0)) return void this._enqueue(aV({
                retriesPerformedSoFar: Qb
              }, Yb), Lb);
              0 === bb.statusCode && OS.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=Qb?Qb:0} retries.`)
            }
            null === (Vb = Yb.callback) || void 0 === Vb || Vb.call(Yb, bb)
          }))
        }
        _enqueue(bb, Lb) {
          const Qb = bb.retriesPerformedSoFar || 0;
          bb.retriesPerformedSoFar = Qb + 1;
          const Yb = Math.max(function(bb) {
              const Lb = 3e3 * Math.pow(2, bb),
                Qb = Lb / 2,
                Yb = Math.min(18e5, Lb),
                Vb = (Math.random() - .5) * (Yb - Qb);
              return Math.ceil(Yb + Vb)
            }(Qb), null != Lb ? Lb : 0),
            Vb = Date.now() + Yb;
          this._queue.push({
            retryAt: Vb,
            requestOptions: bb
          });
          let Hb = `Enqueued failed request for retry in ${Yb}`;
          navigator.onLine || (Hb += " (Browser is offline)"), OS.warn(Hb), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const bb = Date.now(),
            Lb = [],
            Qb = this._queue.filter((Qb => bb > Qb.retryAt || (Lb.push(Qb), !1)));
          if (this._queue = Lb, Qb.length > 0)
            for (const {
                requestOptions: Yb
              }
              of Qb) this.retriableRequest(Yb)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, zQ(nL) || (this._onlineListener && (nL.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (nL.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: bb
            }
            of this._queue) try {
            this._instance._send_request(aV(aV({}, bb), {}, {
              callback: lQ(bb.data) ? void 0 : bb.callback,
              transport: "sendBeacon"
            }))
          } catch (Yb) {
            OS.error(Yb)
          }
          this._queue = []
        }
      },
      yA = class {
        constructor(bb) {
          this._instance = bb, this._updateScrollData = () => {
            var bb, Lb, Qb, Yb;
            this._context || (this._context = {});
            const Vb = this.scrollElement(),
              Hb = this.scrollY(),
              Sb = Vb ? Math.max(0, Vb.scrollHeight - Vb.clientHeight) : 0,
              rb = Hb + ((null == Vb ? void 0 : Vb.clientHeight) || 0),
              fb = (null == Vb ? void 0 : Vb.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Hb), this._context.maxScrollY = Math.max(Hb, null !== (bb = this._context.maxScrollY) && void 0 !== bb ? bb : 0), this._context.maxScrollHeight = Math.max(Sb, null !== (Lb = this._context.maxScrollHeight) && void 0 !== Lb ? Lb : 0), this._context.lastContentY = rb, this._context.maxContentY = Math.max(rb, null !== (Qb = this._context.maxContentY) && void 0 !== Qb ? Qb : 0), this._context.maxContentHeight = Math.max(fb, null !== (Yb = this._context.maxContentHeight) && void 0 !== Yb ? Yb : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const bb = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), bb
        }
        startMeasuringScrollPosition() {
          US(nL, "scroll", this._updateScrollData, {
            capture: !0
          }), US(nL, "scrollend", this._updateScrollData, {
            capture: !0
          }), US(nL, "resize", this._updateScrollData)
        }
        scrollElement() {
          var bb;
          if (!this._scrollRoot) return null == nL || null === (bb = nL.document) || void 0 === bb ? void 0 : bb.documentElement;
          {
            const bb = lQ(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const Qb of bb) {
              var Lb;
              const bb = null == nL || null === (Lb = nL.document) || void 0 === Lb ? void 0 : Lb.querySelector(Qb);
              if (bb) return bb
            }
          }
        }
        _scrollPosition(bb) {
          var Lb, Qb;
          const Yb = "y" === bb ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const bb = this.scrollElement();
            return bb && bb[Yb] || 0
          }
          return nL ? "y" === bb ? nL.scrollY || nL.pageYOffset || (null === (Lb = nL.document) || void 0 === Lb || null === (Lb = Lb.documentElement) || void 0 === Lb ? void 0 : Lb.scrollTop) || 0 : nL.scrollX || nL.pageXOffset || (null === (Qb = nL.document) || void 0 === Qb || null === (Qb = Qb.documentElement) || void 0 === Qb ? void 0 : Qb.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const WA = bb => Lm(null == bb ? void 0 : bb.config.mask_personal_data_properties, null == bb ? void 0 : bb.config.custom_personal_data_properties, null == bb ? void 0 : bb.config.disable_capture_url_hashes);
    var DA = class {
        constructor(bb, Lb, Qb, Yb) {
          this._onSessionIdCallback = bb => {
            const Lb = this._getStored();
            if (Lb && Lb.sessionId === bb) return;
            const Qb = {
              sessionId: bb,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [lL]: Qb
            })
          }, this._instance = bb, this._sessionIdManager = Lb, this._persistence = Qb, this._sessionSourceParamGenerator = Yb || WA, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[lL]
        }
        getSetOnceProps() {
          var bb;
          const Lb = null === (bb = this._getStored()) || void 0 === bb ? void 0 : bb.props;
          return Lb ? "r" in Lb ? Qm(Lb, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Lb.referringDomain,
            $pathname: Lb.initialPathName,
            utm_source: Lb.utm_source,
            utm_campaign: Lb.utm_campaign,
            utm_medium: Lb.utm_medium,
            utm_content: Lb.utm_content,
            utm_term: Lb.utm_term
          } : {}
        }
        getSessionProps() {
          const bb = {};
          return tS(cS(this.getSetOnceProps()), ((Lb, Qb) => {
            "$current_url" === Qb && (Qb = "url"), bb[`$session_entry_${GQ(Qb)}`] = Lb
          })), bb
        }
      },
      UA = class {
        on(bb, Lb) {
          return this._events[bb] || (this._events[bb] = []), this._events[bb].push(Lb), () => {
            this._events[bb] = this._events[bb].filter((bb => bb !== Lb))
          }
        }
        emit(bb, Lb) {
          for (const Qb of this._events[bb] || []) Qb(Lb);
          for (const Qb of this._events["*"] || []) Qb(bb, Lb)
        }
        constructor() {
          this._events = {}
        }
      };
    const ZA = BS("[SessionId]"),
      nA = 864e5;
    var vA = class {
      on(bb, Lb) {
        return this._eventEmitter.on(bb, Lb)
      }
      constructor(bb, Lb, Qb) {
        var Yb;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new UA, this._sessionHasBeenIdleTooLong = (bb, Lb) => !(!pQ(bb) || !pQ(Lb)) && Math.abs(bb - Lb) > this.sessionTimeoutMs, !bb.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === bb.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = bb.config, this._persistence = bb.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Lb || Qr, this._windowIdGenerator = Qb || Qr;
        const Vb = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * UQ(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, ZA.createLogger("session_idle_timeout_seconds"), 1800), bb.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Vb + "_window_id", this._primary_window_exists_storage_key = "ph_" + Vb + "_primary_window_exists", this._canUseSessionStorage()) {
          const bb = zr._parse(this._window_id_storage_key),
            Lb = zr._parse(this._primary_window_exists_storage_key);
          bb && !Lb ? this._windowId = bb : zr._remove(this._window_id_storage_key), zr._set(this._primary_window_exists_storage_key, !0)
        }(null === (Yb = this._config.bootstrap) || void 0 === Yb ? void 0 : Yb.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(bb) {
        return zQ(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(bb), this._sessionId && bb(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Lb => Lb !== bb))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && zr._is_supported()
      }
      _setWindowId(bb) {
        bb !== this._windowId && (this._windowId = bb, this._canUseSessionStorage() && zr._set(this._window_id_storage_key, bb))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? zr._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(bb) {
        const Lb = this._lastPersistedActivityTimestamp;
        return !JQ(Lb) && !JQ(bb) && 5e3 > Math.abs(bb - Lb)
      }
      _setSessionId(bb, Lb, Qb) {
        const Yb = Lb !== this._sessionActivityTimestamp,
          Vb = !(bb !== this._sessionId || Qb !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = Qb, this._sessionActivityTimestamp = Lb, this._sessionId = bb, Vb && !Yb || Vb && this._isActivityChangeBelowGranularity(Lb) || (this._lastPersistedActivityTimestamp = Lb, this._persistence.register({
          [Rb]: [Lb, bb, Qb]
        }))
      }
      _useCrossTabRefreshHardening() {
        var bb;
        const Lb = null === (bb = this._config) || void 0 === bb ? void 0 : bb.persistence_save_debounce_ms;
        return pQ(Lb) && Lb > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Rb) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var bb;
        if (JQ(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Lb, Qb] = this._getSessionId();
        Lb === this._sessionId && Qb === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Rb]: [this._sessionActivityTimestamp, null !== (bb = this._sessionId) && void 0 !== bb ? bb : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [bb] = this._getSessionId(), Lb = pQ(bb) ? bb : 0, Qb = pQ(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Lb, Qb)
      }
      _isSessionIdleAfterCrossTabRefresh(bb) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(bb, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const bb = this._persistence.props[Rb];
        return lQ(bb) && 2 === bb.length && bb.push(bb[0]), bb || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const Qb = (bb => {
              const Lb = bb.replace(/-/g, "");
              if (32 !== Lb.length) throw new Error("Not a valid UUID");
              if ("7" !== Lb[12]) throw new Error("Not a UUIDv7");
              return parseInt(Lb.substring(0, 12), 16)
            })(bb);
            return Qb > Lb + 6e4 ? void ZA.error("Bootstrap sessionID cannot be in the future") : Qb
          } catch (bb) {
            return void ZA.error("Invalid sessionID in bootstrap", bb)
          }
        }(bb);
        return !zQ(Qb) && (Lb ? this._pendingBootstrapSession = {
          sessionId: bb,
          sessionStartTimestamp: Qb
        } : this._setSessionId(bb, (new Date).getTime(), Qb), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && nL && (nL.removeEventListener(yL, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && zr._remove(this._primary_window_exists_storage_key)
        }, US(nL, yL, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Yb = Lb || (new Date).getTime(),
          Vb = this._sessionId;
        if (Qb) this._lastCookieSyncTimestamp = Yb;
        else if (JQ(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Yb || Yb - this._lastCookieSyncTimestamp >= 1e3) {
          var Hb, Sb;
          null === (Hb = (Sb = this._persistence).syncCookieProperties) || void 0 === Hb || Hb.call(Sb), this._lastCookieSyncTimestamp = Yb
        }
        let [, rb, fb] = this._getSessionId();
        const mb = !zQ(Vb) && rb !== Vb,
          Ab = this._freshestActivityTimestamp();
        let Fb = this._getWindowId();
        const wb = this._pendingBootstrapSession,
          Xb = !!wb && (wb.sessionStartTimestamp > Yb + 6e4 || Yb - wb.sessionStartTimestamp > nA),
          Gb = wb ? Xb : pQ(fb) && Math.abs(Yb - fb) > nA;
        let Tb = !1,
          kb = mb,
          ib = !rb || !!wb;
        const ab = rb;
        let lb = !ib && !bb && this._sessionHasBeenIdleTooLong(Yb, Ab);
        if (lb && (lb = this._isSessionIdleAfterCrossTabRefresh(Yb), lb || ZA.info("cross-tab refresh kept the session alive", {
            sessionId: rb
          }), [, rb, fb] = this._getSessionId(), lb || (ib = !rb || !!wb)), ib || lb || Gb) {
          kb = !1;
          const bb = wb && !Xb;
          rb = bb ? wb.sessionId : this._sessionIdGenerator(), Fb = this._windowIdGenerator(), ZA.info("new session ID assigned", {
            sessionId: rb,
            windowId: Fb,
            bootstrapped: !!bb,
            changeReason: {
              noSessionId: ib,
              activityTimeout: lb,
              sessionPastMaximumLength: Gb
            }
          }), fb = bb ? wb.sessionStartTimestamp : Yb, this._pendingBootstrapSession = void 0, Tb = !0
        } else Fb || (Fb = this._windowIdGenerator(), Tb = !0), kb = kb || rb !== ab, kb && (ZA.info("adopted cross-tab session id", {
          sessionId: rb,
          windowId: Fb
        }), Tb = !0);
        const Nb = pQ(Ab) && bb && !Gb ? Ab : Yb,
          sb = pQ(fb) ? fb : (new Date).getTime();
        this._setWindowId(Fb), this._setSessionId(rb, Nb, sb), bb || this._resetIdleTimer();
        const xb = {
          noSessionId: ib,
          activityTimeout: lb,
          sessionPastMaximumLength: Gb,
          crossTabAdoption: kb
        };
        return Tb && this._sessionIdChangedHandlers.forEach((bb => bb(rb, Fb, xb))), {
          sessionId: rb,
          windowId: Fb,
          sessionStartTimestamp: sb,
          changeReason: Tb ? xb : void 0,
          lastActivityTimestamp: Ab
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const bb = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: bb
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const RA = function(bb, Lb) {
      if (!bb) return !1;
      const Qb = bb.userAgent;
      if (Qb && DQ(Qb, Lb)) return !0;
      try {
        const Qb = null == bb ? void 0 : bb.userAgentData;
        if ((null == Qb ? void 0 : Qb.brands) && Qb.brands.some((bb => DQ(null == bb ? void 0 : bb.brand, Lb)))) return !0
      } catch (bb) {}
      return !!bb.webdriver
    };

    function dA() {
      return (dA = cQ((function*() {
        const bb = null == RL ? void 0 : RL.userAgentData;
        if (null == bb ? void 0 : bb.getHighEntropyValues) try {
          const Lb = yield bb.getHighEntropyValues(["model"]), Qb = null == Lb ? void 0 : Lb.model;
          return PQ(Qb) && Qb.length > 0 ? Qb : void 0
        } catch (bb) {
          return void OS.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", bb)
        }
      }))).apply(this, arguments)
    }

    function bF(bb, Lb) {
      let Qb = `$survey_${Lb}/${bb.id}`;
      return bb.current_iteration && bb.current_iteration > 0 && (Qb = `$survey_${Lb}/${bb.id}/${bb.current_iteration}`), Qb
    }

    function LF(bb) {
      var Lb;
      return !!(null === (Lb = bb.conditions) || void 0 === Lb || null === (Lb = Lb.events) || void 0 === Lb || null === (Lb = Lb.values) || void 0 === Lb ? void 0 : Lb.length)
    }
    const QF = (bb, Lb) => {
        if (!(bb => {
            try {
              new RegExp(bb)
            } catch (bb) {
              return !1
            }
            return !0
          })(Lb)) return !1;
        try {
          return new RegExp(Lb).test(bb)
        } catch (bb) {
          return !1
        }
      },
      YF = bb => bb.toLowerCase(),
      VF = {
        exact: (bb, Lb) => Lb.some((Lb => bb.some((bb => Lb === bb)))),
        is_not: (bb, Lb) => Lb.every((Lb => bb.every((bb => Lb !== bb)))),
        regex: (bb, Lb) => Lb.some((Lb => bb.some((bb => QF(Lb, bb))))),
        not_regex: (bb, Lb) => Lb.every((Lb => bb.every((bb => !QF(Lb, bb))))),
        icontains: (bb, Lb) => Lb.map(YF).some((Lb => bb.map(YF).some((bb => Lb.includes(bb))))),
        not_icontains: (bb, Lb) => Lb.map(YF).every((Lb => bb.map(YF).every((bb => !Lb.includes(bb))))),
        gt: (bb, Lb) => Lb.some((Lb => {
          const Qb = parseFloat(Lb);
          return !isNaN(Qb) && bb.some((bb => Qb > parseFloat(bb)))
        })),
        lt: (bb, Lb) => Lb.some((Lb => {
          const Qb = parseFloat(Lb);
          return !isNaN(Qb) && bb.some((bb => Qb < parseFloat(bb)))
        }))
      };

    function HF(bb, Lb) {
      return !bb || Object.entries(bb).every((bb => {
        let [Qb, Yb] = bb;
        const Vb = null == Lb ? void 0 : Lb[Qb];
        if (null == Vb) return !1;
        const Hb = VF[Yb.operator];
        return !!Hb && Hb(Yb.values.map(String), [String(Vb)])
      }))
    }

    function SF(bb, Lb, Qb) {
      return Bf({
        distinct_id: bb,
        userPropertiesToSet: Lb,
        userPropertiesToSetOnce: Qb
      })
    }
    const rF = "custom",
      fF = "i.posthog.com",
      mF = /^\/static\//,
      AF = ["/s/", "/e/", "/i/"];
    var FF = class {
      constructor(bb) {
        this._regionCache = {}, this.instance = bb
      }
      get apiHost() {
        const bb = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === bb ? "https://us.i.posthog.com" : bb
      }
      get flagsApiHost() {
        const bb = this.instance.config.flags_api_host;
        return bb ? bb.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var bb;
        let Lb = null === (bb = this.instance.config.ui_host) || void 0 === bb ? void 0 : bb.replace(/\/$/, "");
        return Lb || (Lb = this.apiHost.replace(`.${fF}`, ".posthog.com")), "https://app.posthog.com" === Lb ? "https://us.posthog.com" : Lb
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : rF), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(bb) {
        if (!mF.test(bb)) return;
        const Lb = this.instance.config.asset_host;
        return "string" == typeof Lb && Lb.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(bb) {
        const Lb = hf(bb);
        return Lb ? Lb.protocol + "//" + Lb.host + Lb.pathname : void 0
      }
      _prepareEndpoint(bb, Lb, Qb) {
        if ("ui" === bb) return Qb;
        let Yb = Qb;
        const Vb = this.instance.config.rewriteRequestPath;
        if (Vb) {
          var Hb;
          const bb = (null === (Hb = hf(Qb)) || void 0 === Hb ? void 0 : Hb.href) || Qb;
          Yb = Vb(new URL(bb)).toString()
        }
        if (Vb && "api" === bb && AF.some((bb => 0 === Lb.indexOf(bb)))) {
          const bb = this._urlKey(Yb);
          if (bb) {
            const Lb = this.apiHost;
            let Qb = this._ingestionEndpoints;
            (null == Qb ? void 0 : Qb.apiHost) === Lb && Qb.rewriteRequestPath === Vb || (Qb = {
              apiHost: Lb,
              rewriteRequestPath: Vb,
              urls: new Set
            }, this._ingestionEndpoints = Qb), Qb.urls.add(bb)
          }
        }
        return Yb
      }
      isIngestionEndpoint(bb) {
        const Lb = this._ingestionEndpoints,
          Qb = this._urlKey(bb);
        return (null == Lb ? void 0 : Lb.apiHost) === this.apiHost && Lb.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Qb && Lb.urls.has(Qb)
      }
      endpointFor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Lb && (Lb = "/" === Lb[0] ? Lb : `/${Lb}`), "ui" === bb) return this._prepareEndpoint(bb, Lb, this.uiHost + Lb);
        if ("flags" === bb) return this._prepareEndpoint(bb, Lb, this.flagsApiHost + Lb);
        if ("assets" === bb) {
          const Qb = this._staticAssetHostOverride(Lb);
          if (Qb) return this._prepareEndpoint(bb, Lb, `${Qb}${Lb}`)
        }
        if (this.region === rF) return this._prepareEndpoint(bb, Lb, this.apiHost + Lb);
        const Qb = fF + Lb;
        switch (bb) {
          case "assets":
            return this._prepareEndpoint(bb, Lb, `https://${this.region}-assets.${Qb}`);
          case "api":
            return this._prepareEndpoint(bb, Lb, `https://${this.region}.${Qb}`)
        }
      }
    };
    const wF = BS("[Surveys]"),
      XF = bb => {
        try {
          const Lb = (bb => ((bb, Lb) => `seenSurvey_${function(bb){return bb.current_iteration&&bb.current_iteration>0?`${bb.id}_${bb.current_iteration}`:bb.id}(Lb)}`)(0, bb))(bb);
          if (localStorage.getItem(Lb)) return;
          localStorage.setItem(Lb, "true")
        } catch (bb) {
          wF.error("Failed to persist survey seen state", bb)
        }
      },
      GF = [Nm, xm, sm],
      TF = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: pm
      },
      kF = BS("[PostHog ExternalIntegrations]"),
      iF = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var aF = class {
      constructor(bb) {
        this._instance = bb
      }
      _loadScript(bb, Lb) {
        var Qb, Yb;
        null === (Qb = rQ.__PosthogExtensions__) || void 0 === Qb || null === (Yb = Qb.loadExternalDependency) || void 0 === Yb || Yb.call(Qb, this._instance, bb, (bb => {
          if (bb) return kF.error("failed to load script", bb);
          Lb()
        }))
      }
      startIfEnabledOrStop() {
        var bb;
        for (const [Vb, Hb] of Object.entries(null !== (bb = this._instance.config.integrations) && void 0 !== bb ? bb : {})) {
          var Lb, Qb, Yb;
          Hb && !(null === (Lb = rQ.__PosthogExtensions__) || void 0 === Lb || null === (Lb = Lb.integrations) || void 0 === Lb ? void 0 : Lb[Vb]) && this._loadScript(iF[Vb], (() => {
            var bb;
            null === (bb = rQ.__PosthogExtensions__) || void 0 === bb || null === (bb = bb.integrations) || void 0 === bb || null === (bb = bb[Vb]) || void 0 === bb || bb.start(this._instance)
          })), !Hb && (null === (Qb = rQ.__PosthogExtensions__) || void 0 === Qb || null === (Qb = Qb.integrations) || void 0 === Qb ? void 0 : Qb[Vb]) && (null === (Yb = rQ.__PosthogExtensions__) || void 0 === Yb || null === (Yb = Yb.integrations) || void 0 === Yb || null === (Yb = Yb[Vb]) || void 0 === Yb || Yb.stop())
        }
      }
    };
    const lF = "autocapture",
      NF = "featureFlags",
      sF = "logs",
      xF = "surveys";
    var zF = class {
        constructor(bb) {
          this._instance = bb
        }
        initialize() {}
        get(bb) {
          const Lb = this._instance.persistence;
          if ("string" == typeof bb) return null == Lb ? void 0 : Lb.get_property(bb);
          const Qb = {};
          for (const Yb of bb) {
            const bb = null == Lb ? void 0 : Lb.get_property(Yb);
            zQ(bb) || (Qb[Yb] = bb)
          }
          return Qb
        }
        set(bb, Lb) {
          var Qb;
          null === (Qb = this._instance.persistence) || void 0 === Qb || Qb.register("string" == typeof bb ? {
            [bb]: Lb
          } : bb)
        }
        remove(bb) {
          var Lb;
          null === (Lb = this._instance.persistence) || void 0 === Lb || Lb.unregister(bb)
        }
      },
      PF = class {
        constructor(bb) {
          this.instance = bb, this._logger = OS, this.kv = new zF(bb), this.onEvent = bb => om(this.instance._addCaptureHook(((Lb, Qb) => {
            if (Qb) try {
              bb({
                event: Lb,
                properties: Qb.properties
              })
            } catch (bb) {
              this._logger.error("Browser extension event listener failed", bb)
            }
          }))), this.onRemoteConfig = bb => {
            const Lb = Lb => {
                try {
                  bb(Lb)
                } catch (bb) {
                  this._logger.error("Browser extension remote config listener failed", bb)
                }
              },
              Qb = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Lb);
            return this.instance._lastRemoteConfig && Lb(this.instance._lastRemoteConfig), om(Qb)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var bb;
          return null !== (bb = this.instance.get_property("$device_id")) && void 0 !== bb ? bb : this.distinctId
        }
        get deviceId() {
          const bb = this.instance.get_property(Pb);
          return "string" == typeof bb ? bb : void 0
        }
        get library() {
          return {
            name: Hb.LIB_NAME,
            version: Hb.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var bb, Lb;
          return null !== (bb = null === (Lb = this.instance.persistence) || void 0 === Lb ? void 0 : Lb.get_initial_props()) && void 0 !== bb ? bb : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var bb, Lb, Qb, Yb, Vb;
            const Hb = null === (bb = this.instance.sessionManager) || void 0 === bb ? void 0 : bb.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Lb = null == Hb ? void 0 : Hb.sessionId) && void 0 !== Lb ? Lb : "",
              windowId: null !== (Qb = null == Hb ? void 0 : Hb.windowId) && void 0 !== Qb ? Qb : "",
              sessionStartTimestamp: null !== (Yb = null == Hb ? void 0 : Hb.sessionStartTimestamp) && void 0 !== Yb ? Yb : 0,
              lastActivityTimestamp: null !== (Vb = null == Hb ? void 0 : Hb.lastActivityTimestamp) && void 0 !== Vb ? Vb : 0
            }
          } catch (bb) {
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
          return NQ(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(bb) {
          let Lb;
          switch (bb) {
            case NF:
            case "featureFlagsCommon":
              Lb = this.instance.featureFlags;
              break;
            case sF:
              Lb = this.instance.logs;
              break;
            case xF:
              Lb = this.instance.surveys;
              break;
            case lF:
              Lb = this.instance.autocapture
          }
          return Lb
        }
        capture(bb, Lb, Qb) {
          Qb ? this.instance.capture(bb, Lb, {
            timestamp: Qb.timestamp,
            uuid: Qb.uuid,
            $set: Qb.set,
            $set_once: Qb.setOnce
          }) : this.instance.capture(bb, Lb)
        }
        registerDynamicEventProperties(bb) {
          return om(this.instance._registerExtensionEventProperties(bb))
        }
        sendRequest(bb) {
          var Lb = this;
          return cQ((function*(bb) {
            let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Yb;
            const Vb = null !== (Yb = Qb.target) && void 0 !== Yb ? Yb : "api",
              Hb = Lb.instance.requestRouter.endpointFor(Vb, bb),
              Sb = "api" === Vb && "/i/v1/logs" === bb,
              rb = {
                method: Qb.method,
                url: Qb.query ? gA(Hb, Qb.query) : Hb,
                data: Qb.body,
                headers: Qb.headers,
                timeout: Qb.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Qb.transport,
                compression: Qb.compression,
                compressionFallback: "flags" === Qb.target && "best-available" === Qb.compression ? mQ.Base64 : void 0,
                timestampMode: Qb.sentAt
              };
            return Sb && (rb.batchKey = "logs"), "sendBeacon" === Qb.transport ? (Lb.instance._send_request(rb), {
              statusCode: 202
            }) : new Promise((bb => {
              rb.callback = bb, Lb.instance._send_request(rb)
            }))
          })).apply(this, arguments)
        }
      };
    const gF = {};
    let JF = 0;
    const eF = () => {},
      KF = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      pF = "Surveys module not available",
      MF = "sanitize_properties is deprecated. Use before_send instead",
      oF = "Invalid value for property_denylist config: ",
      jF = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      IF = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      EF = bb => "$" === bb.charAt(0) && !wQ(IF, bb),
      OF = /^[A-Za-z0-9_-]{1,400}$/,
      BF = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      hF = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      tF = ["token", "distinct_id", JL],
      CF = "posthog",
      qF = bb => {
        const Lb = {};
        return bb && "unset" !== bb ? ("2025-11-30" > bb || (Lb.strictMinimumDuration = !0), "2026-05-30" > bb || (Lb.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > bb || (Lb.streamNetworkBody = !0), "2026-08-30" > bb || (Lb.captureJsonLd = !0), Lb) : Lb
      },
      uF = bb => {
        var Lb;
        return aV({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: DS(null == dL ? void 0 : dL.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: eF,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != bb ? bb : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: bQ && PQ(null == bQ ? void 0 : bQ.search) && -1 !== bQ.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == nL || null === (Lb = nL.location) || void 0 === Lb ? void 0 : Lb.protocol),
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
          on_request_error(bb) {
            OS.error("Bad HTTP status: " + bb.statusCode + " " + bb.text)
          },
          get_device_id: bb => bb,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: cL,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: eF
        }, (bb => ({
          rageclick: bb && bb >= "2026-05-30" ? {
            content_ignorelist: yr,
            ignore_text_selection: !0
          } : !bb || "2025-11-30" > bb || {
            content_ignorelist: !0
          },
          capture_pageview: !bb || "2025-05-24" > bb || "history_change",
          session_recording: qF(bb),
          external_scripts_inject_target: bb && bb >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: bb && bb >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: bb && bb >= "2026-05-30" ? 250 : 0,
          split_storage: !(!bb || "2026-05-30" > bb),
          detect_google_search_app: !(!bb || "2026-05-30" > bb),
          disable_capture_url_hashes: !(!bb || "2026-06-25" > bb),
          cookieWinsOnConflict: !(!bb || "unset" === bb || "2026-08-29" > bb)
        }))(bb))
      },
      cF = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      yF = bb => {
        const Lb = {};
        for (const [Vb, Hb] of cF) zQ(bb[Vb]) || (Lb[Hb] = bb[Vb]);
        const Qb = CS({}, Lb, bb),
          Yb = bb.__preview_external_dependency_versioned_paths;
        return zQ(Yb) || (zQ(bb.strict_script_versioning) && (Qb.strict_script_versioning = !!Yb), PQ(Yb) && zQ(bb.asset_host) && (Qb.asset_host = Yb)), lQ(bb.property_blacklist) && (zQ(bb.property_denylist) ? Qb.property_denylist = bb.property_blacklist : lQ(bb.property_denylist) ? Qb.property_denylist = [...bb.property_blacklist, ...bb.property_denylist] : OS.error(oF + bb.property_denylist)), Qb
      };
    var WF = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(bb) {
          OS.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = bb
        }
      },
      DF = class bb {
        _removeExtension(bb) {
          if (!bb) return;
          const Lb = this._extensions.indexOf(bb); - 1 !== Lb && this._extensions.splice(Lb, 1)
        }
        _replaceExtension(bb, Lb) {
          var Qb;
          return this._removeExtension(bb), this._extensions.push(Lb), null === (Qb = Lb.initialize) || void 0 === Qb || Qb.call(Lb), Lb
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const bb = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!bb && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let Lb, Qb, Yb;
          bb ? (Lb = `persistence is set to '${this.config.persistence}'`, Qb = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Yb = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Lb = "persistence is disabled (disable_persistence is true)", Qb = "on every page load", Yb = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Lb} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${Qb}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Yb}`)
        }
        _syncCookielessIdentity() {
          const bb = this.persistence;
          if (!bb || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || bb.load(!0);
          const Lb = this.get_distinct_id();
          if (!Lb || "$posthog_cookieless" === Lb) {
            const Lb = this.config.get_device_id(Qr());
            this.register({
              distinct_id: Lb,
              $device_id: Lb
            }), bb.set_property(aL, qL)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var bb, Lb;
          return null !== (bb = null === (Lb = this.featureFlags) || void 0 === Lb ? void 0 : Lb.hasLoadedFlags) && void 0 !== bb && bb
        }
        get flagsEndpointWasHit() {
          var bb, Lb;
          return null !== (bb = null === (Lb = this.featureFlags) || void 0 === Lb ? void 0 : Lb.hasLoadedFlags) && void 0 !== bb && bb
        }
        constructor() {
          var Lb;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new WF, this._personProcessingSetOncePropertiesSent = !1, this.version = Hb.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new UA, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = uF(), this.SentryIntegration = Jf, this.sentryIntegration = bb => function(bb, Lb) {
            const Qb = gf(bb, Lb);
            return {
              name: Pf,
              processEvent: bb => Qb(bb)
            }
          }(this, bb), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new yA(this), this.pageViewManager = new ef(this), this.rateLimiter = new Bm(this), this.requestRouter = new FF(this), this.consent = new Pr(this), this.externalIntegrations = new aF(this);
          const Qb = null !== (Lb = bb.__defaultExtensionClasses) && void 0 !== Lb ? Lb : {};
          this.featureFlags = Qb.featureFlags && new Qb.featureFlags(this), this.toolbar = Qb.toolbar && new Qb.toolbar(this), this.surveys = Qb.surveys && new Qb.surveys(this), this.conversations = Qb.conversations && new Qb.conversations(this), this.logs = Qb.logs && new Qb.logs(this), this.metrics = Qb.metrics && new Qb.metrics(this), this.experiments = Qb.experiments && new Qb.experiments(this), this.exceptions = Qb.exceptions && new Qb.exceptions(this), this.people = {
            set: (bb, Lb, Qb) => {
              const Yb = PQ(bb) ? {
                [bb]: Lb
              } : bb;
              this.setPersonProperties(Yb), null == Qb || Qb({})
            },
            set_once: (bb, Lb, Qb) => {
              const Yb = PQ(bb) ? {
                [bb]: Lb
              } : bb;
              this.setPersonProperties(void 0, Yb), null == Qb || Qb({})
            }
          }, this.on("eventCaptured", (bb => OS.info(`send "${null==bb?void 0:bb.event}"`, bb)))
        }
        init(Lb, Qb, Yb) {
          if (Yb && Yb !== CF) {
            var Vb;
            const Hb = null !== (Vb = gF[Yb]) && void 0 !== Vb ? Vb : new bb;
            return Hb._init(Lb, Qb, Yb), gF[Yb] = Hb, gF[CF][Yb] = Hb, Hb
          }
          return this._init(Lb, Qb, Yb)
        }
        _init(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          var Yb, Vb, Sb;
          const rb = PQ(bb) ? bb.trim() : "";
          if (!rb) return OS.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var fb;
          if (this.__loaded) return rb !== (null === (fb = this.config) || void 0 === fb ? void 0 : fb.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${rb}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = uF(Lb.defaults), Lb.debug = this._checkLocalStorageForDebug(Lb.debug), this._originalUserConfig = Lb, this._triggered_notifs = [], Lb.person_profiles ? this._initialPersonProfilesConfig = Lb.person_profiles : Lb.process_person && (this._initialPersonProfilesConfig = Lb.process_person);
          const mb = uF(Lb.defaults),
            Ab = yF(Lb),
            Fb = CS({}, mb, Ab, {
              name: Qb,
              token: rb
            });
          sQ(mb.rageclick) && sQ(Ab.rageclick) && (Fb.rageclick = CS({}, mb.rageclick, Ab.rageclick)), sQ(mb.session_recording) && sQ(Ab.session_recording) && (Fb.session_recording = CS({}, mb.session_recording, Ab.session_recording)), this.set_config(Fb), this.config.on_xhr_error && OS.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Lb.disable_compression ? void 0 : im.GZipJS;
          const wb = this._is_persistence_disabled(),
            Xb = !this._inCookielessMode();
          if (this.persistence = new km(this.config, wb, !0, Xb), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new km(aV(aV({}, this.config), {}, {
              persistence: "sessionStorage"
            }), wb, !1, Xb), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !wb && zr._is_supported()) {
            const bb = zr._parse(this._sessionRegisteredPropertiesStorageKey);
            lQ(bb) && bb.forEach((bb => {
              PQ(bb) && this._sessionRegisteredPropKeys.add(bb)
            }))
          } else zr._remove(this._sessionRegisteredPropertiesStorageKey);
          const Gb = aV({}, this.persistence.props),
            Tb = aV({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new qA(((bb, Lb) => this._send_retriable_request(bb, Lb)), this.config.request_queue_config), this._retryQueue = new cA(this), this.__request_queue = [];
          const kb = this._inCookielessMode();
          kb || (this.sessionManager = new vA(this), this.sessionPropsManager = new DA(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((bb, Lb, Qb) => {
            ((null == Qb ? void 0 : Qb.activityTimeout) || (null == Qb ? void 0 : Qb.sessionPastMaximumLength) || (null == Qb ? void 0 : Qb.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (OS.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(kb)
          }), 0)) : (OS.info("Initializing extensions synchronously"), this._initExtensions(kb)), Hb.DEBUG = Hb.DEBUG || this.config.debug, Hb.DEBUG && OS.info("Starting in debug mode", {
            this: this,
            config: Lb,
            thisC: aV({}, this.config),
            p: Gb,
            s: Tb
          }), this.config.identity_distinct_id && !(null === (Yb = Lb.bootstrap) || void 0 === Yb ? void 0 : Yb.distinctID) && (Lb.bootstrap = aV(aV({}, Lb.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const ib = null === (Vb = Lb.bootstrap) || void 0 === Vb ? void 0 : Vb.distinctID;
          if (this._hasStableInitialDistinctId = !!ib && !gQ(ib), null === (Sb = Lb.bootstrap) || void 0 === Sb ? void 0 : Sb.distinctID) {
            const bb = Lb.bootstrap.distinctID,
              Qb = this.get_distinct_id(),
              Yb = this.persistence.get_property(aL);
            if (Lb.bootstrap.isIdentifiedID && null != Qb && Qb !== bb && "anonymous" === Yb) this.identify(bb);
            else if (Lb.bootstrap.isIdentifiedID && null != Qb && Qb !== bb && "identified" === Yb) OS.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const Qb = this.config.get_device_id(Qr()),
                Yb = Lb.bootstrap.isIdentifiedID ? Qb : bb;
              this.persistence.set_property(aL, Lb.bootstrap.isIdentifiedID ? uL : qL), this.register({
                distinct_id: bb,
                $device_id: Yb
              })
            }
          }
          if (kb) this.register_once({
            distinct_id: gL,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const bb = this.config.get_device_id(Qr());
            this.register_once({
              distinct_id: bb,
              $device_id: bb
            }, ""), this.persistence.set_property(aL, qL)
          }
          return US(nL, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), US(nL, "pageshow", (() => {
            var bb;
            this._isPageUnloading = !1, this._isShutdown || null === (bb = this._retryQueue) || void 0 === bb || bb.resume()
          })), Lb.segment ? zf(this, (() => this._loaded())) : this._loaded(), NQ(this.config._onCapture) && this.config._onCapture !== eF && (OS.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (bb => this.config._onCapture(bb.event, bb)))), this.config.ip && OS.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return dA.apply(this, arguments)
          }().then((bb => {
            bb && this.register({
              [gb]: bb
            })
          })).catch(eF), this
        }
        _isSharedExtension(bb) {
          const Lb = bb;
          return PQ(Lb.name) && NQ(Lb.setup)
        }
        _enrollExtension(bb, Lb) {
          var Qb = this;
          this._isSharedExtension(bb) ? Lb.push(cQ((function*() {
            try {
              yield bb.setup(Qb._getBrowserClientAdapter())
            } catch (Qb) {
              OS.error(`Failed to set up extension "${bb.name}"`, Qb);
              try {
                var Lb;
                yield null === (Lb = bb.dispose) || void 0 === Lb ? void 0 : Lb.call(bb)
              } catch (Lb) {
                OS.error(`Failed to dispose extension "${bb.name}"`, Lb)
              }
            }
          }))) : this._extensions.push(bb)
        }
        _enrollFeatureFlags() {
          var Lb, Qb, Yb, Vb = this;
          const Hb = null !== (Lb = null === (Qb = this.config.__extensionClasses) || void 0 === Qb ? void 0 : Qb.featureFlags) && void 0 !== Lb ? Lb : null === (Yb = bb.__defaultExtensionClasses) || void 0 === Yb ? void 0 : Yb.featureFlags;
          var Sb, rb, fb;
          if (Hb)
            if (this.featureFlags && this.featureFlags instanceof Hb || (null === (Sb = this._featureFlagsReloadingUnsubscribe) || void 0 === Sb || Sb.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Hb(this)), NQ(this.featureFlags.onReloading) && NQ(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const bb = this.featureFlags;
                cQ((function*() {
                  try {
                    yield bb.setup(Vb._getBrowserClientAdapter())
                  } catch (Lb) {
                    OS.error("Failed to set up feature flags", Lb);
                    const Yb = Vb._featureFlagsReloadingUnsubscribe;
                    Vb._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Yb || Yb()
                    } catch (bb) {
                      OS.error("Failed to unsubscribe feature flag reloading", bb)
                    }
                    try {
                      yield bb.dispose()
                    } catch (bb) {
                      OS.error("Failed to dispose feature flags", bb)
                    }
                  }
                }))()
              }
            } else null === (rb = (fb = this.featureFlags).initialize) || void 0 === rb || rb.call(fb)
        }
        _initExtensions(Lb) {
          const Qb = performance.now(),
            Yb = aV(aV({}, bb.__defaultExtensionClasses), this.config.__extensionClasses),
            Vb = [];
          var Hb, Sb, rb, fb, mb, Ab, Fb, wb;
          Yb.exceptions && this._extensions.push(this.exceptions = null !== (Hb = this.exceptions) && void 0 !== Hb ? Hb : new Yb.exceptions(this)), Yb.historyAutocapture && this._extensions.push(this.historyAutocapture = new Yb.historyAutocapture(this)), Yb.tracingHeaders && this._extensions.push(this.tracingHeaders = new Yb.tracingHeaders(this)), Yb.siteApps && this._extensions.push(this.siteApps = new Yb.siteApps(this)), Yb.sessionRecording && !Lb && this._extensions.push(this.sessionRecording = new Yb.sessionRecording(this)), this.config.disable_scroll_properties || Vb.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Yb.autocapture && this._enrollExtension(this.autocapture = new Yb.autocapture(this), Vb), Yb.surveys && this._enrollExtension(this.surveys = null !== (Sb = this.surveys) && void 0 !== Sb ? Sb : new Yb.surveys(this), Vb), Yb.logs && this._enrollExtension(this.logs = null !== (rb = this.logs) && void 0 !== rb ? rb : new Yb.logs(this), Vb), Yb.metrics && this._extensions.push(this.metrics = null !== (fb = this.metrics) && void 0 !== fb ? fb : new Yb.metrics(this)), Yb.conversations && this._extensions.push(this.conversations = null !== (mb = this.conversations) && void 0 !== mb ? mb : new Yb.conversations(this)), Yb.productTours && this._extensions.push(this.productTours = new Yb.productTours(this)), Yb.heatmaps && this._extensions.push(this.heatmaps = new Yb.heatmaps(this)), Yb.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Yb.webVitalsAutocapture(this)), Yb.exceptionObserver && this._extensions.push(this.exceptionObserver = new Yb.exceptionObserver(this)), Yb.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Yb.deadClicksAutocapture(this, Nf)), Yb.toolbar && this._extensions.push(this.toolbar = null !== (Ab = this.toolbar) && void 0 !== Ab ? Ab : new Yb.toolbar(this)), Yb.experiments && this._extensions.push(this.experiments = null !== (Fb = this.experiments) && void 0 !== Fb ? Fb : new Yb.experiments(this)), Yb.webMCP && this._extensions.push(this.webMCP = null !== (wb = this.webMCP) && void 0 !== wb ? wb : new Yb.webMCP(this)), this._extensions.forEach((bb => {
            bb.initialize && Vb.push((() => {
              var Lb;
              null === (Lb = bb.initialize) || void 0 === Lb || Lb.call(bb)
            }))
          })), Vb.push((() => {
            if (this._pendingRemoteConfig) {
              const bb = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Lb => {
                var Qb;
                return null === (Qb = Lb.onRemoteConfig) || void 0 === Qb ? void 0 : Qb.call(Lb, bb)
              }))
            }
          })), this._processInitTaskQueue(Vb, Qb)
        }
        _processInitTaskQueue(bb, Lb) {
          for (; bb.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Lb >= 30 && bb.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(bb, Lb)
            }), 0));
            const Qb = bb.shift();
            if (Qb) try {
              Qb()
            } catch (bb) {
              OS.error("Error initializing extension:", bb)
            }
          }
          const Qb = Math.round(performance.now() - Lb);
          this.register_for_session({
            [eL]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [KL]: Qb
          }), this.config.__preview_deferred_init_extensions && OS.info(`PostHog extensions initialized (${Qb}ms)`)
        }
        _onRemoteConfig(bb) {
          if (!dL || !dL.body) return OS.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(bb)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = bb), this._lastRemoteConfig = bb, this.compression = void 0, bb.ok) {
            var Lb;
            const Qb = bb.config;
            Qb.supportedCompression && !this.config.disable_compression && (this.compression = wQ(Qb.supportedCompression, im.GZipJS) ? im.GZipJS : wQ(Qb.supportedCompression, im.Base64) ? im.Base64 : void 0), (null === (Lb = Qb.analytics) || void 0 === Lb ? void 0 : Lb.endpoint) && (this.analyticsDefaultEndpoint = Qb.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : cL
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", bb), this._extensions.forEach((Lb => {
            var Qb;
            return null === (Qb = Lb.onRemoteConfig) || void 0 === Qb ? void 0 : Qb.call(Lb, bb)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (bb) {
            OS.critical("`loaded` function failed", bb)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == bQ ? void 0 : bQ.hostname)) {
            const bb = bQ.hostname,
              Lb = this.config.internal_or_test_user_hostname;
            ("string" == typeof Lb ? bb === Lb : Lb.test(bb)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new tm(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var bb;
          this.is_capturing() && this.config.request_batching && (null === (bb = this._requestQueue) || void 0 === bb || bb.enable())
        }
        _dom_loaded() {
          this.is_capturing() && hS(this.__request_queue, (bb => this._send_retriable_request(bb))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var bb, Lb, Qb, Yb, Vb, Hb;
          this._isPageUnloading = !0, null === (bb = this.surveys) || void 0 === bb || null === (Lb = bb.handlePageUnload) || void 0 === Lb || Lb.call(bb), null === (Qb = this.metrics) || void 0 === Qb || Qb.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(DL), null === (Yb = this.logs) || void 0 === Yb || Yb.flushLogs("sendBeacon"), null === (Vb = this._requestQueue) || void 0 === Vb || Vb.unload(), null === (Hb = this._retryQueue) || void 0 === Hb || Hb.unload()) : this._shouldCapturePageleave() && this.capture(DL, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(bb) {
          CA(this, bb)
        }
        _send_retriable_request(bb, Lb) {
          this._retryQueue ? this._retryQueue.retriableRequest(bb, Lb) : this._send_request(Lb ? aV(aV({}, bb), {}, {
            transport: Lb
          }) : bb)
        }
        _execute_array(bb) {
          JF++;
          try {
            let Lb;
            const Qb = [],
              Yb = [],
              Vb = [];
            hS(bb, (bb => {
              if (bb)
                if (Lb = bb[0], lQ(Lb)) Vb.push(bb);
                else if (NQ(bb)) try {
                bb.call(this)
              } catch (Lb) {
                OS.error("Error executing queued PostHog call", bb, Lb)
              } else lQ(bb) && "alias" === Lb ? Qb.push(bb) : lQ(bb) && -1 !== Lb.indexOf("capture") && NQ(this[Lb]) ? Vb.push(bb) : Yb.push(bb)
            }));
            const Hb = function(bb, Lb) {
              hS(bb, (function(bb) {
                try {
                  if (lQ(bb[0])) {
                    let Qb = Lb;
                    tS(bb, (function(bb) {
                      Qb = Qb[bb[0]].apply(Qb, bb.slice(1))
                    }))
                  } else Lb[bb[0]].apply(Lb, bb.slice(1))
                } catch (Lb) {
                  OS.error("Error executing queued PostHog call", bb, Lb)
                }
              }))
            };
            Hb(Qb, this), Hb(Yb, this), Hb(Vb, this)
          } finally {
            JF--
          }
        }
        push(Lb) {
          if (JF > 0 && lQ(Lb) && PQ(Lb[0])) {
            const Qb = bb.prototype[Lb[0]];
            NQ(Qb) && Qb.apply(this, Lb.slice(1))
          } else this._execute_array([Lb])
        }
        get _facebookClickIdChannel() {
          return {
            property: Kb,
            persistenceKey: pb,
            cookieName: "_fbc",
            pattern: BF,
            register: (bb, Lb) => {
              var Qb;
              return null === (Qb = this.persistence) || void 0 === Qb ? void 0 : Qb.register({
                [pb]: {
                  value: bb,
                  delivered: Lb
                }
              })
            },
            unregister: () => {
              var bb;
              return null === (bb = this.persistence) || void 0 === bb ? void 0 : bb.unregister(pb)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Mb,
            persistenceKey: ob,
            cookieName: "_fbp",
            pattern: hF,
            register: (bb, Lb) => {
              var Qb;
              return null === (Qb = this.persistence) || void 0 === Qb ? void 0 : Qb.register({
                [ob]: {
                  value: bb,
                  delivered: Lb
                }
              })
            },
            unregister: () => {
              var bb;
              return null === (bb = this.persistence) || void 0 === bb ? void 0 : bb.unregister(ob)
            }
          }
        }
        _getPersistedMetaIdentifier(bb) {
          var Lb;
          const Qb = null === (Lb = this.persistence) || void 0 === Lb ? void 0 : Lb.get_property(bb.persistenceKey);
          return PQ(Qb) && bb.pattern.test(Qb) ? {
            value: Qb,
            delivered: !1
          } : sQ(Qb) && PQ(Qb.value) && bb.pattern.test(Qb.value) ? {
            value: Qb.value,
            delivered: !0 === Qb.delivered
          } : void 0
        }
        _storeMetaIdentifier(bb, Lb, Qb) {
          return Lb === (null == Qb ? void 0 : Qb.value) ? {
            value: Lb,
            pending: !Qb.delivered
          } : (bb.register(Lb, !1), {
            value: Lb,
            pending: !0
          })
        }
        _readMetaCookie(bb) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Lb = nS(bb.cookieName);
          return PQ(Lb) && bb.pattern.test(Lb) ? Lb : void 0
        }
        _updateFacebookClickId(bb, Lb, Qb, Yb) {
          if (!this.persistence) return;
          const Vb = this._facebookClickIdChannel;
          this.persistence.refreshKey(Vb.persistenceKey);
          const Hb = this._getPersistedMetaIdentifier(Vb);
          if (Yb) return void Vb.unregister();
          if (Qb) return PQ(Lb) && BF.test(Lb) ? this._storeMetaIdentifier(Vb, Lb, Hb) : void Vb.unregister();
          const Sb = PQ(bb) && OF.test(bb) ? bb : void 0,
            rb = this._readMetaCookie(Vb);
          return rb && ((bb, Lb, Qb) => {
            const Yb = bb.split(".");
            if (Lb) return Yb[3] === Lb;
            if (!Qb) return !0;
            const Vb = Qb.value.split(".");
            return Yb[3] === Vb[3] || Number(Yb[2]) > Number(Vb[2])
          })(rb, Sb, Hb) ? this._storeMetaIdentifier(Vb, rb, Hb) : Sb ? (null == Hb ? void 0 : Hb.value.split(".")[3]) === Sb ? {
            value: Hb.value,
            pending: !Hb.delivered
          } : this._storeMetaIdentifier(Vb, `fb.1.${Date.now()}.${Sb}`, Hb) : Hb ? {
            value: Hb.value,
            pending: !Hb.delivered
          } : void 0
        }
        _updateFacebookBrowserId(bb, Lb, Qb) {
          if (!this.persistence) return;
          const Yb = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Yb.persistenceKey);
          const Vb = this._getPersistedMetaIdentifier(Yb);
          if (Qb) return void Yb.unregister();
          if (Lb) return PQ(bb) && hF.test(bb) ? this._storeMetaIdentifier(Yb, bb, Vb) : void Yb.unregister();
          const Hb = this._readMetaCookie(Yb);
          return Hb ? this._storeMetaIdentifier(Yb, Hb, Vb) : Vb ? {
            value: Vb.value,
            pending: !Vb.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(bb, Lb) {
          if (!this.persistence) return;
          this.persistence.refreshKey(bb.persistenceKey);
          const Qb = this._getPersistedMetaIdentifier(bb);
          (null == Qb ? void 0 : Qb.value) !== Lb || Qb.delivered || bb.register(Lb, !0)
        }
        capture(bb, Lb, Qb) {
          var Yb, Vb;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void OS.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (zQ(bb) || !PQ(bb)) return void OS.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === bb && this._inCookielessMode()) return;
          const Hb = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Hb && !this.config.__preview_capture_bot_pageviews) return;
          const Sb = (null == Qb ? void 0 : Qb.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Sb ? void 0 : Sb.isRateLimited) return void OS.critical("This capture call is ignored due to client rate limiting.");
          let rb;
          (null == Lb ? void 0 : Lb.$current_url) && !PQ(null == Lb ? void 0 : Lb.$current_url) && (OS.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Lb || delete Lb.$current_url), "$exception" !== bb || (null == Qb ? void 0 : Qb._originatedFromCaptureException) || OS.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (rb = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const fb = new Date,
            mb = (null == Qb ? void 0 : Qb.timestamp) || fb,
            Ab = fV(null == Qb ? void 0 : Qb.uuid, Qr);
          let Fb = {
            uuid: Ab,
            event: bb,
            properties: this.calculateEventProperties(bb, Lb || {}, mb, Ab)
          };
          "$pageview" === bb && this.config.__preview_capture_bot_pageviews && Hb && (Fb.event = "$bot_pageview", Fb.properties.$browser_type = "bot"), Sb && (Fb.properties.$lib_rate_limit_remaining_tokens = Sb.remainingTokens);
          const wb = "$feature_flag_called" === bb && !1 === Fb.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == Qb ? void 0 : Qb.$set) && !wb && (Fb.$set = null == Qb ? void 0 : Qb.$set);
          const Xb = sQ(null == Lb ? void 0 : Lb.$set) ? Lb.$set : void 0,
            Gb = lQ(null == Lb ? void 0 : Lb.$unset) ? Lb.$unset : [],
            Tb = (null == Qb ? void 0 : Qb.$unset) || [],
            kb = bb => {
              var Lb;
              const Yb = !!(null == Qb ? void 0 : Qb.$set) && bb in Qb.$set;
              return {
                hasProvided: Yb || !!Xb && bb in Xb,
                provided: Yb ? null == Qb || null === (Lb = Qb.$set) || void 0 === Lb ? void 0 : Lb[bb] : null == Xb ? void 0 : Xb[bb],
                unset: -1 !== Gb.indexOf(bb) || -1 !== Tb.indexOf(bb)
              }
            },
            ib = kb(Kb),
            ab = kb(Mb),
            lb = [{
              channel: this._facebookClickIdChannel,
              hasProvided: ib.hasProvided,
              update: this._updateFacebookClickId(null == rb ? void 0 : rb.fbclid, ib.provided, ib.hasProvided, ib.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: ab.hasProvided,
              update: this._updateFacebookBrowserId(ab.provided, ab.hasProvided, ab.unset)
            }];
          for (const {
              channel: Kb,
              hasProvided: Mb,
              update: ob
            }
            of lb) ob && !0 === Fb.properties.$process_person_profile && ob.pending && !Mb && !wb && (Fb.$set = aV({
            [Kb.property]: ob.value
          }, Fb.$set));
          const Nb = null == Qb ? void 0 : Qb.$unset;
          Nb && (Fb.$unset = Nb);
          const sb = wb ? void 0 : this._calculate_set_once_properties(null == Qb ? void 0 : Qb.$set_once, bb !== ZL, bb === UL);
          if (sb && (Fb.$set_once = sb), (null == Qb ? void 0 : Qb._noTruncate) || (xb = this.config.properties_string_max_length, Fb = function(bb, Lb) {
              const Qb = new Set;
              return function bb(Yb, Vb) {
                if (Yb !== Object(Yb)) return Lb ? Lb(Yb) : Yb;
                if (Qb.has(Yb)) return;
                let Hb;
                if (Qb.add(Yb), lQ(Yb)) Hb = [], hS(Yb, (Lb => {
                  Hb.push(bb(Lb))
                }));
                else {
                  const Lb = {};
                  tS(OQ(Yb) ? yS(Yb) : Yb, ((Yb, Vb) => {
                    Qb.has(Yb) || (Lb[Vb] = bb(Yb, Vb))
                  })), Hb = Lb
                }
                return Hb
              }(bb)
            }(Fb, (bb => PQ(bb) ? bb.slice(0, xb) : bb))), Fb.timestamp = mb, zQ(null == Qb ? void 0 : Qb.timestamp) || (Fb.properties.$event_time_override_provided = !0, Fb.properties.$event_time_override_system_time = fb), wb && (Fb.properties = function(bb) {
              let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const Qb = {},
                Yb = Lb => {
                  void 0 !== bb[Lb] && (Qb[Lb] = bb[Lb])
                };
              return TH.forEach(Yb), Lb.forEach(Yb), Qb
            }(Fb.properties, tF)), bb === Pm || bb === gm) {
            const Qb = null == Lb ? void 0 : Lb[Jm],
              Yb = null == Lb ? void 0 : Lb[em];
            XF({
              id: Qb,
              current_iteration: Yb
            }), Fb.$set = aV(aV({}, Fb.$set), {}, {
              [bF({
                id: Qb,
                current_iteration: Yb
              }, bb === gm ? "responded" : "dismissed")]: !0
            })
          } else bb === zm && (Fb.$set = aV(aV({}, Fb.$set), {}, {
            [Km]: (new Date).toISOString()
          }));
          var xb;
          if (bb === jm) {
            const bb = null == Lb ? void 0 : Lb[Em];
            bb && (Fb.$set = aV(aV({}, Fb.$set), {}, {
              [`${Im}/${bb}`]: (new Date).toISOString()
            }))
          }
          const zb = aV(aV({}, Fb.properties.$set), Fb.$set);
          if (xQ(zb) || this.setPersonPropertiesForFlags(zb), !eQ(this.config.before_send)) {
            const bb = this._runBeforeSend(Fb);
            if (!bb) return;
            Fb = bb, Fb.uuid = fV(Fb.uuid, Qr)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && EF(bb) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Pb = lb.filter((bb => {
            let {
              channel: Lb,
              update: Qb
            } = bb;
            var Yb, Vb, Hb;
            const Sb = null !== (Yb = null === (Vb = Fb.$set) || void 0 === Vb ? void 0 : Vb[Lb.property]) && void 0 !== Yb ? Yb : sQ(null === (Hb = Fb.properties) || void 0 === Hb ? void 0 : Hb.$set) ? Fb.properties.$set[Lb.property] : void 0;
            return (null == Qb ? void 0 : Qb.pending) && Sb === Qb.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Fb);
          const gb = null !== (Yb = null == Qb ? void 0 : Qb._url) && void 0 !== Yb ? Yb : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Jb = "recordings" === (null == Qb ? void 0 : Qb._batchKey) || /\/s\/(?:\?|$)/.test(gb),
            eb = aV(aV(aV({
              method: "POST",
              url: gb,
              data: Fb,
              compression: "best-available",
              preferSyncCompression: null == Qb ? void 0 : Qb.send_instantly,
              timestampMode: Jb ? "body" : "capture-body",
              batchKey: null == Qb ? void 0 : Qb._batchKey
            }, Jb && (null === (Vb = Fb.properties) || void 0 === Vb ? void 0 : Vb.$session_id) ? {
              batchGroup: Fb.properties.$session_id + (Fb.properties.$window_id ? `-${Fb.properties.$window_id}` : "")
            } : {}), (null == Qb ? void 0 : Qb.transport) ? {
              transport: Qb.transport
            } : {}), Pb.length ? {
              fireCallbackOnDrop: !0,
              callback: bb => {
                if (bb.statusCode >= 200 && 300 > bb.statusCode)
                  for (const {
                      channel: Lb,
                      update: Qb
                    }
                    of Pb) this._markMetaIdentifierDelivered(Lb, Qb.value)
              }
            } : {});
          if (!this.config.request_batching || Qb && !(null == Qb ? void 0 : Qb._batchKey) || (null == Qb ? void 0 : Qb.send_instantly)) {
            var pb;
            let bb;
            !eb.transport && !eb.callback && xQ(null !== (pb = this.config.request_headers) && void 0 !== pb ? pb : {}) && this._isPageUnloading && (bb = "sendBeacon"), this._send_retriable_request(eb, bb)
          } else this._requestQueue.enqueue(eb);
          return Fb
        }
        _addCaptureHook(bb) {
          return this.on("eventCaptured", (Lb => bb(Lb.event, Lb)))
        }
        getExtension(bb) {
          var Lb;
          return null === (Lb = this._browserClientAdapter) || void 0 === Lb ? void 0 : Lb.getExtension(bb)
        }
        _getBrowserClientAdapter() {
          var bb;
          return null !== (bb = this._browserClientAdapter) && void 0 !== bb ? bb : this._browserClientAdapter = new PF(this)
        }
        _registerExtensionEventProperties(bb) {
          this._extensionEventPropertyProducers.push(bb);
          let Lb = !0;
          return () => {
            if (!Lb) return;
            Lb = !1;
            const Qb = this._extensionEventPropertyProducers.indexOf(bb); - 1 !== Qb && this._extensionEventPropertyProducers.splice(Qb, 1)
          }
        }
        _processCookieIdentityChange() {
          let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Lb, Qb, Yb;
          return !!(null === (Lb = this.persistence) || void 0 === Lb ? void 0 : Lb.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Yb = this.sessionPersistence) || void 0 === Yb || Yb.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (Qb = this.featureFlags) || void 0 === Qb || Qb.reset(), bb && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(bb, Lb, Qb, Yb, Hb) {
          if (Qb = Qb || new Date, !this.persistence || !this.sessionPersistence) return Lb;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Sb = Hb ? void 0 : this.persistence.remove_event_timer(bb);
          let rb = aV({}, Lb);
          if (rb.token = this.config.token, rb.$config_defaults = this.config.defaults, this._inCookielessMode() && (rb[JL] = !0), "$snapshot" === bb) {
            const bb = aV(aV({}, this.persistence.properties()), this.sessionPersistence.properties());
            return rb.distinct_id = bb.distinct_id, (!PQ(rb.distinct_id) && !KQ(rb.distinct_id) || gQ(rb.distinct_id)) && OS.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), rb
          }
          const fb = function(bb, Lb, Qb) {
            let Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Hb, Sb, rb, fb;
            if (!HQ) return {};
            const mb = bb ? [...uf, ...Lb || []] : [],
              [Ab, Fb] = nY(HQ),
              [wb, Xb] = function(bb) {
                for (let Lb = 0; bV.length > Lb; Lb++) {
                  const [Qb, Yb, Vb] = bV[Lb], Hb = bb.match(Qb);
                  if (Hb) {
                    const Lb = Vb && bb.match(Vb) || Hb;
                    return [Yb, (null == Lb ? void 0 : Lb[1]) || ""]
                  }
                }
                return ["", ""]
              }(HQ),
              Gb = function() {
                const bb = "u" > typeof navigator ? navigator : void 0;
                return (null == bb ? void 0 : bb.brave) ? {
                  brave: !0
                } : {}
              }(),
              Tb = {};
            zQ(Qb) || (Tb.detectGoogleSearchApp = Qb);
            const kb = {},
              ib = null === (Hb = navigator) || void 0 === Hb || null === (Hb = Hb.userAgentData) || void 0 === Hb ? void 0 : Hb.platform,
              ab = null === (Sb = navigator) || void 0 === Sb ? void 0 : Sb.maxTouchPoints,
              lb = null == nL || null === (rb = nL.screen) || void 0 === rb ? void 0 : rb.width,
              Nb = null == nL || null === (fb = nL.screen) || void 0 === fb ? void 0 : fb.height,
              sb = null == nL ? void 0 : nL.devicePixelRatio;
            zQ(ib) || (kb.userAgentDataPlatform = ib), zQ(ab) || (kb.maxTouchPoints = ab), zQ(lb) || (kb.screenWidth = lb), zQ(Nb) || (kb.screenHeight = Nb), zQ(sb) || (kb.devicePixelRatio = sb);
            const xb = CS(cS({
              $os: Ab,
              $os_version: Fb,
              $browser: WY(HQ, navigator.vendor, Gb, Tb),
              $webview_app: wb,
              $webview_app_version: Xb,
              $device: vY(HQ),
              $device_type: RY(HQ, kb),
              $timezone: jf(),
              $timezone_offset: Ym()
            }), {
              $current_url: Cf(Yb ? AV(null == bQ ? void 0 : bQ.href) : null == bQ ? void 0 : bQ.href, mb, Wf),
              $host: null == bQ ? void 0 : bQ.host,
              $pathname: null == bQ ? void 0 : bQ.pathname,
              $raw_user_agent: HQ.length > 1e3 ? HQ.substring(0, 997) + "..." : HQ,
              $browser_version: UY(HQ, navigator.vendor, Gb, Tb),
              $browser_language: vf(),
              $browser_language_prefix: Rf(),
              $screen_height: null == nL ? void 0 : nL.screen.height,
              $screen_width: null == nL ? void 0 : nL.screen.width,
              $viewport_height: null == nL ? void 0 : nL.innerHeight,
              $viewport_width: null == nL ? void 0 : nL.innerWidth,
              $lib: Vb.LIB_NAME,
              $lib_version: Vb.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Vb.SDK_DIST_CHANNEL && (xb.$sdk_dist_channel = Vb.SDK_DIST_CHANNEL), xb
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: bb,
              windowId: Lb
            } = this.sessionManager.checkAndGetSessionAndWindowId(Hb, Qb.getTime(), !0);
            rb.$session_id = bb, rb.$window_id = Lb
          }
          this.sessionPropsManager && CS(rb, this.sessionPropsManager.getSessionProps());
          try {
            var mb;
            if (this.sessionRecording) {
              const Lb = this.sessionRecording.sdkDebugProperties,
                Qb = !this._replayDebugPropertiesPaused && EF(bb);
              for (const bb in Lb)(Qb || wQ(jF, bb)) && (rb[bb] = Lb[bb])
            }
            rb.$sdk_debug_retry_queue_size = null === (mb = this._retryQueue) || void 0 === mb ? void 0 : mb.length
          } catch (bb) {
            rb.$sdk_debug_error_capturing_properties = String(bb)
          }
          let Ab;
          if (this.requestRouter.region === rF && (rb.$lib_custom_api_host = this.config.api_host), Ab = "$pageview" !== bb || Hb ? "$pageleave" !== bb || Hb ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(Qb) : this.pageViewManager.doPageView(Qb, Yb), rb = CS(rb, Ab), "$pageview" === bb && dL && (rb.title = dL.title), !zQ(Sb)) {
            const bb = Qb.getTime() - Sb;
            rb.$duration = parseFloat((bb / 1e3).toFixed(3))
          }
          HQ && this.config.opt_out_useragent_filter && (rb.$browser_type = this._is_bot() ? "bot" : "browser");
          const Fb = this.persistence.properties(),
            wb = this.sessionPersistence.properties(),
            Xb = rb.$groups,
            Gb = Fb.$groups;
          sQ(Xb) && !xQ(Xb) && (rb.$groups = aV(aV({}, sQ(Gb) ? Gb : {}), Xb)), tS(["$referrer", "$referring_domain"], (bb => {
            bb in Fb && delete wb[bb]
          }));
          const Tb = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Vb of this._extensionEventPropertyProducers.slice()) try {
              CS(Tb, Vb())
            } catch (bb) {
              OS.error("Failed to produce browser extension event properties", bb)
            }
          rb = CS({}, fb, Fb, wb, aV(aV({}, Tb), rb)), rb.$is_identified = this._isIdentified(), lQ(this.config.property_denylist) ? tS(this.config.property_denylist, (function(bb) {
            delete rb[bb]
          })) : OS.error(oF + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const kb = this.config.sanitize_properties;
          kb && (OS.error(MF), rb = kb(rb, bb));
          const ib = this._hasPersonProcessing();
          return rb.$process_person_profile = ib, ib && !Hb && this._requirePersonProcessing("_calculate_event_properties"), rb
        }
        _calculate_set_once_properties(bb) {
          let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Yb;
          if (!this.persistence || !this._hasPersonProcessing()) return bb;
          if (this._personProcessingSetOncePropertiesSent && !Qb) return bb;
          const Vb = this.persistence.get_initial_props(),
            Hb = null === (Yb = this.sessionPropsManager) || void 0 === Yb ? void 0 : Yb.getSetOnceProps();
          let Sb = CS({}, Vb, Hb || {}, bb || {});
          const rb = this.config.sanitize_properties;
          return rb && (OS.error(MF), Sb = rb(Sb, "$set_once")), Lb && (this._personProcessingSetOncePropertiesSent = !0), xQ(Sb) ? void 0 : Sb
        }
        register(bb, Lb) {
          var Qb;
          null === (Qb = this.persistence) || void 0 === Qb || Qb.register(bb, Lb)
        }
        register_once(bb, Lb, Qb) {
          var Yb;
          null === (Yb = this.persistence) || void 0 === Yb || Yb.register_once(bb, Lb, Qb)
        }
        register_for_session(bb) {
          var Lb, Qb;
          null === (Lb = this.persistence) || void 0 === Lb || Lb.syncCookieProperties(), this._processCookieIdentityChange(), null === (Qb = this.sessionPersistence) || void 0 === Qb || Qb.register(bb), Object.keys(bb).forEach((bb => this._sessionRegisteredPropKeys.add(bb))), this._persistSessionRegisteredPropKeys()
        }
        unregister(bb) {
          var Lb;
          null === (Lb = this.persistence) || void 0 === Lb || Lb.unregister(bb)
        }
        unregister_for_session(bb) {
          var Lb;
          null === (Lb = this.sessionPersistence) || void 0 === Lb || Lb.unregister(bb), this._sessionRegisteredPropKeys.delete(bb), this._persistSessionRegisteredPropKeys()
        }
        _register_single(bb, Lb) {
          this.register({
            [bb]: Lb
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((bb => {
            var Lb;
            null === (Lb = this.sessionPersistence) || void 0 === Lb || Lb.unregister(bb)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var bb;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (bb = this.sessionPersistence) || void 0 === bb ? void 0 : bb._disabled) || !zr._is_supported()) return void zr._remove(this._sessionRegisteredPropertiesStorageKey);
          const Lb = [];
          this._sessionRegisteredPropKeys.forEach((bb => Lb.push(bb))), Lb.length > 0 ? zr._set(this._sessionRegisteredPropertiesStorageKey, Lb) : zr._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(bb, Lb) {
          var Qb;
          return null === (Qb = this.featureFlags) || void 0 === Qb ? void 0 : Qb.getFeatureFlag(bb, Lb)
        }
        getFeatureFlagPayload(bb) {
          var Lb;
          return null === (Lb = this.featureFlags) || void 0 === Lb ? void 0 : Lb.getFeatureFlagPayload(bb)
        }
        getFeatureFlagResult(bb, Lb) {
          var Qb;
          return null === (Qb = this.featureFlags) || void 0 === Qb ? void 0 : Qb.getFeatureFlagResult(bb, Lb)
        }
        getAllFeatureFlags() {
          var bb, Lb;
          return null !== (bb = null === (Lb = this.featureFlags) || void 0 === Lb ? void 0 : Lb.getAllFeatureFlags()) && void 0 !== bb ? bb : []
        }
        isFeatureEnabled(bb, Lb) {
          var Qb, Yb;
          return null !== (Qb = null === (Yb = this.featureFlags) || void 0 === Yb ? void 0 : Yb.isFeatureEnabled(bb, Lb)) && void 0 !== Qb ? Qb : null == Lb ? void 0 : Lb.defaultValue
        }
        reloadFeatureFlags() {
          var bb;
          null === (bb = this.featureFlags) || void 0 === bb || bb.reloadFeatureFlags()
        }
        updateFlags(bb, Lb, Qb) {
          var Yb;
          null === (Yb = this.featureFlags) || void 0 === Yb || Yb.updateFlags(bb, Lb, Qb)
        }
        updateEarlyAccessFeatureEnrollment(bb, Lb, Qb) {
          var Yb;
          null === (Yb = this.featureFlags) || void 0 === Yb || Yb.updateEarlyAccessFeatureEnrollment(bb, Lb, Qb)
        }
        getEarlyAccessFeatures(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          var Yb;
          return null === (Yb = this.featureFlags) || void 0 === Yb ? void 0 : Yb.getEarlyAccessFeatures(bb, Lb, Qb)
        }
        on(bb, Lb) {
          return this._internalEventEmitter.on(bb, Lb)
        }
        onFeatureFlags(bb) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(bb) : (bb([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(bb) {
          return this.surveys ? this.surveys.onSurveysLoaded(bb) : (bb([], {
            isLoaded: !1,
            error: pF
          }), () => {})
        }
        onSessionId(bb) {
          var Lb, Qb;
          return null !== (Lb = null === (Qb = this.sessionManager) || void 0 === Qb ? void 0 : Qb.onSessionId(bb)) && void 0 !== Lb ? Lb : () => {}
        }
        getSurveys(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(bb, Lb) : bb([], {
            isLoaded: !1,
            error: pF
          })
        }
        getActiveMatchingSurveys(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(bb, Lb) : bb([], {
            isLoaded: !1,
            error: pF
          })
        }
        onActiveMatchingSurveysChanged(bb) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(bb) : (bb([], {
            isLoaded: !1,
            error: pF
          }), () => {})
        }
        renderSurvey(bb, Lb) {
          var Qb;
          null === (Qb = this.surveys) || void 0 === Qb || Qb.renderSurvey(bb, Lb)
        }
        displaySurvey(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TF;
          var Qb;
          null === (Qb = this.surveys) || void 0 === Qb || Qb.displaySurvey(bb, Lb)
        }
        cancelPendingSurvey(bb) {
          var Lb;
          null === (Lb = this.surveys) || void 0 === Lb || Lb.cancelPendingSurvey(bb)
        }
        canRenderSurvey(bb) {
          var Lb, Qb;
          return null !== (Lb = null === (Qb = this.surveys) || void 0 === Qb ? void 0 : Qb.canRenderSurvey(bb)) && void 0 !== Lb ? Lb : {
            visible: !1,
            disabledReason: pF
          }
        }
        canRenderSurveyAsync(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var Qb, Yb;
          return null !== (Qb = null === (Yb = this.surveys) || void 0 === Yb ? void 0 : Yb.canRenderSurveyAsync(bb, Lb)) && void 0 !== Qb ? Qb : Promise.resolve({
            visible: !1,
            disabledReason: pF
          })
        }
        _validateIdentifyId(bb) {
          return !bb || gQ(bb) ? (OS.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === bb ? (OS.critical(`The string "${bb}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(bb.toLowerCase()) && !["undefined", "null"].includes(bb.toLowerCase()) || (OS.critical(`The string "${bb}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(bb, Lb, Qb) {
          if (!this.__loaded || !this.persistence) return OS.uninitializedWarning("posthog.identify");
          if (KQ(bb) && (bb = bb.toString(), OS.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(bb)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Yb = this.get_distinct_id(),
            Vb = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Yb,
            Hb = this._processCookieIdentityChange(!1),
            Sb = this.persistence._beginCookieSyncSuppression();
          let rb = !1;
          try {
            const Yb = this.get_distinct_id();
            this.register({
              $user_id: bb
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Yb
            }, ""), bb !== Yb && bb !== this.get_property("__alias") && (this.unregister(Jb), this.register({
              distinct_id: bb
            }));
            const Sb = (this.persistence.get_property("$user_state") || "anonymous") === qL,
              mb = bb !== Yb,
              Ab = !mb && Sb;
            if (mb && Sb) {
              var fb;
              const Vb = this.config.reuseAnonymousId ? {
                distinct_id: bb
              } : {
                distinct_id: bb,
                $anon_distinct_id: Yb
              };
              this.persistence.set_property(aL, uL), this.setPersonPropertiesForFlags({
                $set: Lb || {},
                $set_once: Qb || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Vb, {
                $set: Lb || {},
                $set_once: Qb || {}
              }) && (this._cachedPersonProperties = SF(bb, Lb, Qb)), null === (fb = this.featureFlags) || void 0 === fb || fb.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Yb)
            } else if (Ab) {
              this.persistence.set_property(aL, uL);
              const Yb = Lb || {},
                Vb = Qb || {};
              this.setPersonPropertiesForFlags({
                $set: Yb,
                $set_once: Vb
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Yb,
                $set_once: Vb
              }) && (this._cachedPersonProperties = SF(bb, Lb, Qb))
            } else(Lb || Qb) && this.setPersonProperties(Lb, Qb);
            mb || Vb || Hb ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(kb)) : Ab && (Lb || Qb) && this.reloadFeatureFlags(), rb = !0
          } finally {
            Sb && this.persistence._endCookieSyncSuppression(rb)
          }
        }
        setPersonProperties(bb, Lb) {
          if (!bb && !Lb) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const Qb = SF(this.get_distinct_id(), bb, Lb);
          this._cachedPersonProperties !== Qb ? (this.setPersonPropertiesForFlags({
            $set: bb || {},
            $set_once: Lb || {}
          }, !0), this.capture("$set", {
            $set: bb || {},
            $set_once: Lb || {}
          }) && (this._cachedPersonProperties = Qb)) : OS.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(bb) {
          var Lb;
          const Qb = (lQ(bb) ? bb : [bb]).filter((bb => PQ(bb) && bb.length > 0));
          0 !== Qb.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Lb = this.featureFlags) || void 0 === Lb || Lb.unsetPersonPropertiesForFlags(Qb, !0), this.capture("$set", {
            $unset: Qb
          }), this._cachedPersonProperties = null)
        }
        group(bb, Lb, Qb) {
          var Yb;
          if (!bb || !Lb) return void OS.error("posthog.group requires a group type and group key");
          null === (Yb = this.persistence) || void 0 === Yb || Yb.syncCookieProperties(), this._processCookieIdentityChange();
          const Vb = this.getGroups(),
            Hb = Vb[bb] !== Lb;
          if (Hb && this.resetGroupPropertiesForFlags(bb), this.register({
              $groups: aV(aV({}, Vb), {}, {
                [bb]: Lb
              })
            }), (Hb || Qb) && this._hasPersonProcessing()) {
            const Yb = {
              $group_type: bb,
              $group_key: Lb
            };
            Qb && (Yb.$group_set = Qb), this.capture(ZL, Yb)
          }
          Qb && this.setGroupPropertiesForFlags({
            [bb]: Qb
          }), Hb && !Qb && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(bb) {
          let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Qb;
          null === (Qb = this.featureFlags) || void 0 === Qb || Qb.setPersonPropertiesForFlags(bb, Lb)
        }
        resetPersonPropertiesForFlags() {
          let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Lb;
          null === (Lb = this.featureFlags) || void 0 === Lb || Lb.resetPersonPropertiesForFlags(bb)
        }
        setGroupPropertiesForFlags(bb) {
          let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var Qb;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (Qb = this.featureFlags) || void 0 === Qb || Qb.setGroupPropertiesForFlags(bb, Lb))
        }
        resetGroupPropertiesForFlags(bb) {
          var Lb;
          null === (Lb = this.featureFlags) || void 0 === Lb || Lb.resetGroupPropertiesForFlags(bb)
        }
        reset(bb) {
          const Lb = MQ(bb) ? bb : null == bb ? void 0 : bb.resetDeviceID,
            Qb = MQ(bb) || null == bb ? void 0 : bb.bootstrap;
          this._reset(Lb, !1, Qb)
        }
        _reset(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          var Yb, Vb, Hb, Sb, rb, fb;
          if (OS.info("reset"), !this.__loaded) return OS.uninitializedWarning("posthog.reset");
          const mb = null == Qb ? void 0 : Qb.sessionID;
          this.config.bootstrap = Qb || (null === (Yb = this._originalUserConfig) || void 0 === Yb ? void 0 : Yb.bootstrap) || {}, null === (Vb = this.featureFlags) || void 0 === Vb || null === (Hb = Vb.updateConfig) || void 0 === Hb || Hb.call(Vb, this.config, this._shouldDisableFlags());
          const Ab = this.get_property(Pb),
            Fb = this.get_property(gb),
            wb = this.get_property(yb);
          null === (Sb = this.sessionRecording) || void 0 === Sb || Sb.flushBeforeIdentityReset();
          const Xb = this.is_capturing();
          Lb || this.consent.reset(), Lb || !Xb || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Gb = null === (rb = this.persistence) || void 0 === rb || null === (fb = rb._beginCookieSyncSuppression) || void 0 === fb ? void 0 : fb.call(rb),
            Tb = this._isConsentTransition;
          this._isConsentTransition = Tb || Lb;
          let kb = !1;
          try {
            var ib, ab, lb, Nb, sb, xb, zb, Jb, eb, Kb, pb, Mb, ob;
            if (null === (ib = this.persistence) || void 0 === ib || ib.clear(), null === (ab = this.sessionPersistence) || void 0 === ab || ab.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), zQ(wb) || null === (Kb = this.persistence) || void 0 === Kb || Kb.register({
                $session_recording_remote_config: wb
              }), null === (lb = this.surveys) || void 0 === lb || lb.reset(), null === (Nb = this.featureFlags) || void 0 === Nb || Nb.reset(), null === (sb = this.conversations) || void 0 === sb || sb.reset(), null === (xb = this.logs) || void 0 === xb || xb.reset(), null === (zb = this.metrics) || void 0 === zb || zb.reset(), null === (Jb = this.persistence) || void 0 === Jb || Jb.set_property("$user_state", "anonymous"), null === (eb = this.sessionManager) || void 0 === eb || eb.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: gL,
              $device_id: null
            }, "");
            else {
              const Lb = this.config.get_device_id(Qr());
              this.register_once({
                distinct_id: Lb,
                $device_id: bb ? Lb : Ab
              }, ""), bb || zQ(Fb) || this.register({
                [gb]: Fb
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), Qb && (Qb.distinctID && !this._inCookielessMode() && (null === (ob = this.persistence) || void 0 === ob || ob.set_property("$user_state", Qb.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: Qb.distinctID
              })), null === (pb = this.featureFlags) || void 0 === pb || pb.initialize(), !eQ(mb) && !(null === (Mb = this.sessionManager) || void 0 === Mb ? void 0 : Mb.setBootstrapSessionId(mb, !0)))) {
              const bb = aV({}, Qb);
              delete bb.sessionID, this.config.bootstrap = bb
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, kb = !0
          } finally {
            var jb, Ib;
            this._isConsentTransition = Tb, Gb && (null === (jb = this.persistence) || void 0 === jb || null === (Ib = jb._endCookieSyncSuppression) || void 0 === Ib || Ib.call(jb, kb))
          }
          this.reloadFeatureFlags()
        }
        shutdown(bb) {
          var Lb = this;
          return cQ((function*() {
            if (!Lb.__loaded) return void OS.uninitializedWarning("posthog.shutdown");
            Lb._isShutdown = !0, clearTimeout(Lb._extensionInitTimeout), Lb._extensionInitTimeout = void 0;
            const bb = Lb._featureFlagsReloadingUnsubscribe;
            Lb._featureFlagsReloadingUnsubscribe = void 0;
            for (const Qb of [() => {
                var bb;
                return null === (bb = Lb.sessionRecording) || void 0 === bb ? void 0 : bb.dispose()
              }, () => {
                var bb;
                return null === (bb = Lb.logs) || void 0 === bb ? void 0 : bb.flushLogs("sendBeacon")
              }, () => {
                var bb;
                return null === (bb = Lb.metrics) || void 0 === bb ? void 0 : bb.flush("sendBeacon")
              }, () => {
                var bb;
                return null === (bb = Lb.metrics) || void 0 === bb ? void 0 : bb.dispose()
              }, () => {
                var bb;
                return null === (bb = Lb.logs) || void 0 === bb ? void 0 : bb.dispose()
              }, () => {
                var bb;
                return null === (bb = Lb.surveys) || void 0 === bb ? void 0 : bb.dispose()
              }, () => {
                var bb;
                return null === (bb = Lb.autocapture) || void 0 === bb ? void 0 : bb.dispose()
              }, () => null == bb ? void 0 : bb(), () => {
                var bb;
                return null === (bb = Lb._requestQueue) || void 0 === bb ? void 0 : bb.unload()
              }, () => {
                var bb;
                return null === (bb = Lb._retryQueue) || void 0 === bb ? void 0 : bb.unload()
              }, () => {
                var bb;
                return null === (bb = Lb.featureFlags) || void 0 === bb ? void 0 : bb.destroy()
              }, () => {
                var bb;
                return null === (bb = Lb.persistence) || void 0 === bb ? void 0 : bb.destroy()
              }, () => {
                var bb;
                return null === (bb = Lb.sessionPersistence) || void 0 === bb ? void 0 : bb.destroy()
              }]) try {
              const bb = Qb();
              bb && NQ(bb.then) && bb.then(void 0, (bb => {
                OS.error("Error during shutdown", bb)
              }))
            } catch (bb) {
              OS.error("Error during shutdown", bb)
            }
          }))()
        }
        setIdentity(bb, Lb) {
          var Qb;
          delete this.config.identity_claims, this.config.identity_distinct_id = bb, this.config.identity_hash = Lb, this.alias(bb), null === (Qb = this.conversations) || void 0 === Qb || Qb._onIdentityChanged()
        }
        clearIdentity() {
          var bb;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (bb = this.conversations) || void 0 === bb || bb._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var bb, Lb;
          return null !== (bb = null === (Lb = this.sessionManager) || void 0 === Lb ? void 0 : Lb.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== bb ? bb : ""
        }
        get_session_replay_url(bb) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Lb,
            sessionStartTimestamp: Qb
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Yb = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Lb}`);
          if ((null == bb ? void 0 : bb.withTimestamp) && Qb) {
            var Vb;
            const Lb = null !== (Vb = bb.timestampLookBack) && void 0 !== Vb ? Vb : 10;
            if (!Qb) return Yb;
            Yb += `?t=${Math.max(Math.floor(((new Date).getTime()-Qb)/1e3)-Lb,0)}`
          }
          return Yb
        }
        alias(bb, Lb) {
          return bb === this.get_property("$people_distinct_id") ? (OS.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (zQ(Lb) && (Lb = this.get_distinct_id()), bb !== Lb ? (this._register_single(Jb, bb), this.capture("$create_alias", {
            alias: bb,
            distinct_id: Lb
          })) : (OS.warn("alias matches current distinct_id - skipping api call."), this.identify(bb), -1)) : void 0
        }
        set_config(bb) {
          const Lb = aV({}, this.config);
          if (sQ(bb)) {
            var Qb, Yb, Vb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb;
            CS(this.config, yF(bb));
            const sb = this._is_persistence_disabled();
            if (this.persistence) {
              const bb = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var ib, ab;
              if (bb && this.sessionPersistence !== this.persistence && (null === (ib = this.sessionPersistence) || void 0 === ib || ib.remove(), null === (ab = this.sessionPersistence) || void 0 === ab || ab.destroy()), this.persistence.update_config(this.config, Lb, sb), bb) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new km(aV(aV({}, this.config), {}, {
                persistence: "sessionStorage"
              }), sb, !1);
              else {
                var lb;
                null === (lb = this.sessionPersistence) || void 0 === lb || lb.update_config(aV(aV({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), aV(aV({}, Lb), {}, {
                  persistence: "sessionStorage"
                }), sb)
              }
            }
            const xb = this._checkLocalStorageForDebug(this.config.debug);
            var Nb;
            MQ(xb) && (this.config.debug = xb), MQ(this.config.debug) && (this.config.debug ? (Hb.DEBUG = !0, mr._is_supported() && mr._set("ph_debug", !0), OS.info("set_config", {
              config: bb,
              oldConfig: Lb,
              newConfig: aV({}, this.config)
            })) : (Hb.DEBUG = !1, mr._is_supported() && mr._remove("ph_debug"))), null === (Qb = this.featureFlags) || void 0 === Qb || null === (Yb = Qb.updateConfig) || void 0 === Yb || Yb.call(Qb, this.config, this._shouldDisableFlags()), null === (Vb = this.exceptionObserver) || void 0 === Vb || Vb.onConfigChange(), null === (Sb = this.exceptions) || void 0 === Sb || Sb.onConfigChange(), null === (rb = this.metrics) || void 0 === rb || rb.onConfigChange(), null === (fb = this.webMCP) || void 0 === fb || fb.startIfEnabled(), null === (mb = this.sessionRecording) || void 0 === mb || mb.startIfEnabledOrStop(), null === (Ab = this.tracingHeaders) || void 0 === Ab || Ab.startIfEnabledOrStop(), null === (Fb = this.autocapture) || void 0 === Fb || Fb.startIfEnabled(), null === (wb = this.heatmaps) || void 0 === wb || wb.startIfEnabled(), ("capture_pageview" in bb || "disable_capture_url_hashes" in bb) && (null === (Nb = this.historyAutocapture) || void 0 === Nb || Nb.startIfEnabledOrStop()), null === (Xb = this.exceptionObserver) || void 0 === Xb || Xb.startIfEnabledOrStop(), null === (Gb = this.deadClicksAutocapture) || void 0 === Gb || Gb.startIfEnabledOrStop(), null === (Tb = this.surveys) || void 0 === Tb || Tb.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (kb = this.externalIntegrations) || void 0 === kb || kb.startIfEnabledOrStop(), !Lb.segment && this.config.segment && this.persistence && zf(this, eF, !1)
          }
        }
        _overrideSDKInfo(bb, Lb) {
          Hb.LIB_NAME = bb, Hb.LIB_VERSION = Lb
        }
        startSessionRecording(bb) {
          const Lb = !0 === bb,
            Qb = {
              sampling: Lb || !!(null == bb ? void 0 : bb.sampling),
              linked_flag: Lb || !!(null == bb ? void 0 : bb.linked_flag),
              url_trigger: Lb || !!(null == bb ? void 0 : bb.url_trigger),
              event_trigger: Lb || !!(null == bb ? void 0 : bb.event_trigger)
            };
          var Yb, Vb, Hb, Sb, rb;
          Object.values(Qb).some(Boolean) && (null === (Yb = this.sessionManager) || void 0 === Yb || Yb.checkAndGetSessionAndWindowId(), Qb.sampling && (null === (Vb = this.sessionRecording) || void 0 === Vb || Vb.overrideSampling()), Qb.linked_flag && (null === (Hb = this.sessionRecording) || void 0 === Hb || Hb.overrideLinkedFlag()), Qb.url_trigger && (null === (Sb = this.sessionRecording) || void 0 === Sb || Sb.overrideTrigger("url")), Qb.event_trigger && (null === (rb = this.sessionRecording) || void 0 === rb || rb.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var bb;
          return !!(null === (bb = this.sessionRecording) || void 0 === bb ? void 0 : bb.started)
        }
        captureException(bb, Lb) {
          try {
            if (!this.exceptions) return;
            const Qb = this.exceptions.buildProperties(bb, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(aV(aV({}, Qb), Lb))
          } catch (bb) {
            return
          }
        }
        addExceptionStep(bb, Lb) {
          var Qb;
          null === (Qb = this.exceptions) || void 0 === Qb || Qb.addExceptionStep(bb, Lb)
        }
        captureLog(bb) {
          var Lb;
          null === (Lb = this.logs) || void 0 === Lb || Lb.captureLog(bb)
        }
        get logger() {
          var Lb, Qb;
          return null !== (Lb = null === (Qb = this.logs) || void 0 === Qb ? void 0 : Qb.logger) && void 0 !== Lb ? Lb : bb._noopLogger
        }
        startExceptionAutocapture(bb) {
          this.set_config({
            capture_exceptions: null == bb || bb
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(bb) {
          var Lb, Qb;
          return null !== (Lb = null === (Qb = this.toolbar) || void 0 === Qb ? void 0 : Qb.loadToolbar(bb)) && void 0 !== Lb && Lb
        }
        get_property(bb) {
          var Lb;
          return null === (Lb = this.persistence) || void 0 === Lb ? void 0 : Lb.props[bb]
        }
        getSessionProperty(bb) {
          var Lb;
          return null === (Lb = this.sessionPersistence) || void 0 === Lb ? void 0 : Lb.props[bb]
        }
        toString() {
          var bb;
          let Lb = null !== (bb = this.config.name) && void 0 !== bb ? bb : CF;
          return Lb !== CF && (Lb = "posthog." + Lb), Lb
        }
        _isIdentified() {
          var bb, Lb;
          return "identified" === (null === (bb = this.persistence) || void 0 === bb ? void 0 : bb.get_property("$user_state")) || "identified" === (null === (Lb = this.sessionPersistence) || void 0 === Lb ? void 0 : Lb.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var bb, Lb;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && xQ(this.getGroups()) && !(null === (bb = this.persistence) || void 0 === bb || null === (bb = bb.props) || void 0 === bb ? void 0 : bb.__alias) && !(null === (Lb = this.persistence) || void 0 === Lb || null === (Lb = Lb.props) || void 0 === Lb ? void 0 : Lb.$epp))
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
        _requirePersonProcessing(bb) {
          return "never" === this.config.person_profiles ? (OS.error(bb + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(PL, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const bb = this.consent.isOptedOut();
          return this.config.disable_persistence || bb && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var bb, Lb;
          const Qb = this._is_persistence_disabled();
          var Yb, Vb, Hb;
          return this.is_capturing() || null === (Yb = this.logs) || void 0 === Yb || Yb._onOptOut(), (null === (bb = this.persistence) || void 0 === bb ? void 0 : bb._disabled) !== Qb && (null === (Vb = this.persistence) || void 0 === Vb || Vb.set_disabled(Qb)), (null === (Lb = this.sessionPersistence) || void 0 === Lb ? void 0 : Lb._disabled) !== Qb && (null === (Hb = this.sessionPersistence) || void 0 === Hb || Hb.set_disabled(Qb)), this._persistSessionRegisteredPropKeys(), Qb
        }
        opt_in_capturing(Lb) {
          var Qb;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Yb, Vb, Hb, Sb, rb, fb;
              null === (Yb = this.sessionRecording) || void 0 === Yb || Yb.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Vb = this.sessionManager) || void 0 === Vb || Vb.destroy(), null === (Hb = this.pageViewManager) || void 0 === Hb || Hb.destroy(), this.sessionManager = new vA(this), this.pageViewManager = new ef(this), this.persistence && (this.sessionPropsManager = new DA(this, this.sessionManager, this.persistence));
              const Lb = null !== (Sb = null === (rb = this.config.__extensionClasses) || void 0 === rb ? void 0 : rb.sessionRecording) && void 0 !== Sb ? Sb : null === (fb = bb.__defaultExtensionClasses) || void 0 === fb ? void 0 : fb.sessionRecording;
              var mb, Ab;
              Lb && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Lb(this)), this._lastRemoteConfig && (null === (mb = this.sessionRecording) || void 0 === mb || null === (Ab = mb.onRemoteConfig) || void 0 === Ab || Ab.call(mb, this._lastRemoteConfig)))
            }
            var Fb, wb;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (Qb = this.sessionRecording) || void 0 === Qb || Qb.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Fb = this.surveys) || void 0 === Fb || Fb.loadIfEnabled()), (zQ(null == Lb ? void 0 : Lb.captureEventName) || (null == Lb ? void 0 : Lb.captureEventName)) && this.capture(null !== (wb = null == Lb ? void 0 : Lb.captureEventName) && void 0 !== wb ? wb : "$opt_in", null == Lb ? void 0 : Lb.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else OS.warn(KF)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : OS.warn(KF)
        }
        _enterCookielessMode() {
          var bb, Lb;
          const Qb = this.sessionRecording;
          null == Qb || Qb.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: gL,
            $device_id: null
          }), this._removeExtension(Qb), this.sessionRecording = void 0, null === (bb = this.sessionManager) || void 0 === bb || bb.destroy(), null === (Lb = this.pageViewManager) || void 0 === Lb || Lb.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const bb = this.consent.consent;
          return 1 === bb ? "granted" : 0 === bb ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return RL ? RA(RL, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          dL && ("visible" === dL.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(WL, {
            title: dL.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (dL.removeEventListener(sb, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), US(dL, sb, this._visibilityStateListener)))
        }
        debug(bb) {
          !1 === bb ? (null == nL || nL.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == nL || nL.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const bb = this._originalUserConfig || {};
          return "advanced_disable_flags" in bb ? !!bb.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (OS.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(bb, Lb, Qb, Yb, Vb) {
            const Hb = Lb in bb && !eQ(bb[Lb]),
              Sb = Qb in bb && !eQ(bb[Qb]);
            return Hb ? bb[Lb] : !!Sb && (Vb && Vb.warn(`Config field '${Qb}' is deprecated. Please use '${Lb}' instead. The old field will be removed in a future major version.`), bb[Qb])
          }(bb, "advanced_disable_flags", "advanced_disable_decide", 0, OS)
        }
        _runBeforeSend(bb) {
          var Lb;
          if (eQ(this.config.before_send)) return bb;
          const Qb = Object.keys(null !== (Lb = bb.properties) && void 0 !== Lb ? Lb : {}).filter(jQ),
            Yb = lQ(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Vb = bb;
          for (const Hb of Yb) try {
            if (Vb = Hb(Vb), eQ(Vb)) {
              const Lb = `Event '${bb.event}' was rejected in beforeSend function`;
              return oQ(bb.event) ? OS.warn(`${Lb}. This can cause unexpected behavior.`) : OS.info(Lb), null
            }
            Vb.properties && !xQ(Vb.properties) || OS.warn(`Event '${bb.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Lb) {
            return OS.error(`Error in beforeSend function for event '${bb.event}':`, Lb), null
          }
          for (const Hb of Qb)
            if (Vb.properties && eQ(Vb.properties[Hb])) return OS.warn(`Event '${bb.event}' had its '${Hb}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Vb
        }
        getPageViewId() {
          var bb;
          return null === (bb = this.pageViewManager._currentPageview) || void 0 === bb ? void 0 : bb.pageViewId
        }
        captureTraceFeedback(bb, Lb) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(bb),
            $ai_feedback_text: Lb
          })
        }
        captureTraceMetric(bb, Lb, Qb) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(bb),
            $ai_metric_name: Lb,
            $ai_metric_value: String(Qb)
          })
        }
        _checkLocalStorageForDebug(bb) {
          const Lb = MQ(bb) && !bb,
            Qb = mr._is_supported() && "true" === mr._get("ph_debug");
          return !Lb && (!!Qb || bb)
        }
      };
    DF.__defaultExtensionClasses = {}, DF._noopLogger = (() => {
        const bb = () => {};
        return {
          trace: bb,
          debug: bb,
          info: bb,
          warn: bb,
          error: bb,
          fatal: bb
        }
      })(),
      function(bb, Lb) {
        for (let Qb = 0; Lb.length > Qb; Qb++) bb.prototype[Lb[Qb]] = uS(bb.prototype[Lb[Qb]])
      }(DF, ["identify"]);
    var UF = class {
      constructor(bb) {
        this.disabled = !1 === bb;
        const Lb = sQ(bb) ? bb : {};
        this.thresholdPx = Lb.threshold_px || 30, this.timeoutMs = Lb.timeout_ms || 1e3, this.clickCount = Lb.click_count || 3, this.clicks = []
      }
      isRageClick(bb, Lb, Qb) {
        if (this.disabled) return !1;
        const Yb = this.clicks[this.clicks.length - 1];
        if (Yb && Math.abs(bb - Yb.x) + Math.abs(Lb - Yb.y) < this.thresholdPx && this.timeoutMs > Qb - Yb.timestamp) {
          if (this.clicks.push({
              x: bb,
              y: Lb,
              timestamp: Qb
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: bb,
          y: Lb,
          timestamp: Qb
        }];
        return !1
      }
    };
    const ZF = "$copy_autocapture",
      nF = BS("[AutoCapture]");

    function vF(bb, Lb) {
      return Lb.length > bb ? Lb.slice(0, bb) + "..." : Lb
    }

    function RF(bb) {
      if (bb.previousElementSibling) return bb.previousElementSibling;
      let Lb = bb;
      do {
        Lb = Lb.previousSibling
      } while (Lb && !er(Lb));
      return Lb
    }
    var dF = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(bb) {
          var Lb;
          if (!Yf(bb)) return !0;
          const Qb = null !== (Lb = this._refreshConfig().css_selector_ignorelist) && void 0 !== Lb ? Lb : ur,
            Yb = new Set;
          let Vb = bb;
          for (; Vb;) {
            if (Yb.size >= 1e3 || Yb.has(Vb)) return !0;
            Yb.add(Vb);
            const bb = Vb,
              Lb = Ir(bb);
            if (wQ(Lb, "ph-no-capture") || wQ(Lb, "ph-sensitive") || Vf(bb) || Qb.some((Lb => tr(bb, Lb)))) return !0;
            const Hb = Vb.parentNode;
            Vb = Mr(Hb) ? Hb.host : Hb && er(Hb) ? Hb : null
          }
          return !1
        }
        _trackPointer(bb) {
          if (!this.isEnabled || "pointercancel" === bb.type) return void this._clearPointer();
          if ("pointerdown" === bb.type) {
            this._clearPointer();
            const Qb = Br(bb);
            var Lb;
            return void(bb.isPrimary && 0 === bb.button && !bb.ctrlKey && Qb && er(Qb) && (this._pointerDown = {
              target: Qb,
              excluded: this._isExcludedPointerTarget(Qb),
              id: bb.pointerId,
              x: bb.clientX,
              y: bb.clientY,
              released: !1,
              distinctId: null === (Lb = this._client) || void 0 === Lb ? void 0 : Lb.distinctId
            }))
          }
          const Qb = this._pointerDown;
          Qb && (bb.pointerId !== Qb.id || Math.abs(bb.clientX - Qb.x) > 5 || Math.abs(bb.clientY - Qb.y) > 5 ? this._clearPointer() : "pointerup" === bb.type && (Qb.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(bb) {
          var Lb;
          const Qb = this._pointerDown;
          this._clearPointer();
          const Yb = Br(bb);
          if ((null == Qb ? void 0 : Qb.released) && Qb.target.isConnected && Qb.distinctId === (null === (Lb = this._client) || void 0 === Lb ? void 0 : Lb.distinctId) && bb.pointerId === Qb.id && (bb.detail > 0 || "touch" === bb.pointerType || "pen" === bb.pointerType) && 0 === bb.button && 5 >= Math.abs(bb.clientX - Qb.x) && 5 >= Math.abs(bb.clientY - Qb.y) && Yb && (Kr(Yb, "html") || Kr(Yb, "body"))) {
            var Vb;
            if (Qb.excluded) return null;
            const bb = null !== (Vb = this._refreshConfig().css_selector_ignorelist) && void 0 !== Vb ? Vb : ur;
            return [Yb, null == dL ? void 0 : dL.documentElement, null == dL ? void 0 : dL.body].some((Lb => {
              if (!Lb) return !1;
              const Qb = Ir(Lb);
              return wQ(Qb, "ph-no-capture") || wQ(Qb, "ph-sensitive") || !Yf(Lb) || Vf(Lb) || bb.some((bb => tr(Lb, bb)))
            })) ? null : Qb.target
          }
        }
        constructor(bb) {
          this._configSource = bb, this.name = lF, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new UF(this._config.rageclick), this._elementSelectors = null
        }
        setup(bb) {
          this._compileUrlPatterns(), this._client = bb;
          const Lb = bb.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Lb.dispose() : (this._remoteConfigSubscription = Lb, this.startIfEnabled())
        }
        dispose() {
          var bb;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (bb = this._remoteConfigSubscription) || void 0 === bb || bb.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var bb, Lb;
          return this._refreshConfig(), this._config.url_allowlist = null === (bb = this._config.url_allowlist) || void 0 === bb ? void 0 : bb.map((bb => new RegExp(bb))), this._config.url_ignorelist = null === (Lb = this._config.url_ignorelist) || void 0 === Lb ? void 0 : Lb.map((bb => new RegExp(bb))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void nF.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!nL || !dL) return;
          const bb = this._domEventHandler = bb => {
            bb = bb || (null == nL ? void 0 : nL.event);
            try {
              if ("blur" === bb.type) return void this._clearPointer();
              if (0 === bb.type.indexOf("pointer")) return void this._trackPointer(bb);
              const Lb = "click" === bb.type ? this._recoverClickTarget(bb) : void 0;
              if (JQ(Lb)) return;
              this._captureEvent(bb, "$autocapture", Lb)
            } catch (bb) {
              nF.error("Failed to capture event", bb)
            }
          };
          if (US(nL, "blur", bb), US(dL, "submit", bb, {
              capture: !0
            }), US(dL, "change", bb, {
              capture: !0
            }), US(dL, "click", bb, {
              capture: !0
            }), tS(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Lb => {
              US(dL, Lb, bb, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const bb = this._copiedTextHandler = bb => {
              bb = bb || (null == nL ? void 0 : nL.event);
              try {
                this._captureEvent(bb, ZF)
              } catch (bb) {
                nF.error("Failed to capture clipboard event", bb)
              }
            };
            US(dL, "copy", bb, {
              capture: !0
            }), US(dL, "cut", bb, {
              capture: !0
            }), US(dL, "paste", bb, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == nL || nL.removeEventListener("blur", this._domEventHandler), tS(["pointerdown", "pointermove", "pointerup", "pointercancel"], (bb => {
            null == dL || dL.removeEventListener(bb, this._domEventHandler, !0)
          })), null == dL || dL.removeEventListener("submit", this._domEventHandler, !0), null == dL || dL.removeEventListener("change", this._domEventHandler, !0), null == dL || dL.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == dL || dL.removeEventListener("copy", this._copiedTextHandler, !0), null == dL || dL.removeEventListener("cut", this._copiedTextHandler, !0), null == dL || dL.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(bb) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !bb.ok) return void this.startIfEnabled();
          const Lb = bb.config;
          Lb.elementsChainAsString && (this._elementsChainAsString = Lb.elementsChainAsString);
          const Qb = Lb.autocapture_opt_out;
          var Yb;
          MQ(Qb) && (null === (Yb = this._client) || void 0 === Yb || Yb.kv.set("$autocapture_disabled_server_side", Qb), this._isDisabledServerSide = Qb), this.startIfEnabled()
        }
        setElementSelectors(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          bb.size ? this._elementSelectorsByOwner.set(Lb, new Set(bb)) : this._elementSelectorsByOwner.delete(Lb);
          const Qb = new Set;
          this._elementSelectorsByOwner.forEach((bb => {
            bb.forEach((bb => Qb.add(bb)))
          })), this._elementSelectors = Qb
        }
        getElementSelectors(bb, Lb) {
          var Qb;
          const Yb = [];
          return null === (Qb = this._elementSelectors) || void 0 === Qb || Qb.forEach((Qb => {
            const Vb = null == dL ? void 0 : dL.querySelectorAll(Qb);
            null == Vb || Vb.forEach((Vb => {
              bb !== Vb && Lb !== Vb || wQ(Yb, Qb) || Yb.push(Qb)
            }))
          })), Yb
        }
        get isEnabled() {
          var bb, Lb;
          if (this._disposed) return !1;
          const Qb = null === (bb = this._client) || void 0 === bb ? void 0 : bb.kv.get(Ib),
            Yb = this._isDisabledServerSide,
            Vb = this._refreshConfig();
          if (!Vb.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Hb = Vb.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (JQ(Yb) && !MQ(Qb) && !Hb) return !1;
          const Sb = null !== (Lb = this._isDisabledServerSide) && void 0 !== Lb ? Lb : !!Qb;
          return !!Vb.enabled && !Sb
        }
        _captureEvent(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            Qb = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Yb = Qb || Br(bb);
          pr(Yb) && (Yb = Yb.parentNode || null);
          const Vb = this._compileUrlPatterns();
          var Hb;
          "$autocapture" === Lb && "click" === bb.type && bb instanceof MouseEvent && Vb.rageclick && (null === (Hb = this.rageclicks) || void 0 === Hb ? void 0 : Hb.isRageClick(bb.clientX, bb.clientY, bb.timeStamp || (new Date).getTime())) && bf(Yb, Vb.rageclick) && this._captureEvent(bb, "$rageclick", Qb);
          const Sb = Lb === ZF,
            rb = Sb ? aV(aV({}, Vb), {}, {
              dom_event_allowlist: void 0
            }) : Vb;
          if (Yb && function(bb, Lb, Qb, Yb, Vb, Hb) {
              var Sb;
              if (!nL || Lf(bb)) return !1;
              if ((null == Qb ? void 0 : Qb.url_allowlist) && !jr(Qb.url_allowlist, Hb)) return !1;
              if ((null == Qb ? void 0 : Qb.url_ignorelist) && jr(Qb.url_ignorelist, Hb)) return !1;
              if (null == Qb ? void 0 : Qb.dom_event_allowlist) {
                const bb = Qb.dom_event_allowlist;
                if (bb && !bb.some((bb => Lb.type === bb))) return !1
              }
              const {
                parentIsUsefulElement: rb,
                targetElementList: fb
              } = Qf(bb, Yb);
              if (! function(bb, Lb) {
                  const Qb = null == Lb ? void 0 : Lb.element_allowlist;
                  if (zQ(Qb)) return !0;
                  for (const Yb of bb)
                    if (Qb.some((bb => Yb.tagName.toLowerCase() === bb))) return !0;
                  return !1
                }(fb, Qb)) return !1;
              if (!Cr(fb, null == Qb ? void 0 : Qb.css_selector_allowlist)) return !1;
              if (Cr(fb, null !== (Sb = null == Qb ? void 0 : Qb.css_selector_ignorelist) && void 0 !== Sb ? Sb : ur)) return !1;
              try {
                const Qb = nL.getComputedStyle(bb);
                if (Qb && "pointer" === Qb.getPropertyValue("cursor") && "click" === Lb.type) return !0
              } catch (bb) {}
              const mb = bb.tagName.toLowerCase();
              switch (mb) {
                case "html":
                  return !1;
                case "form":
                  return (Vb || ["submit"]).indexOf(Lb.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Vb || ["change", "click"]).indexOf(Lb.type) >= 0;
                default:
                  return rb ? (Vb || ["click"]).indexOf(Lb.type) >= 0 : (Vb || ["click"]).indexOf(Lb.type) >= 0 && (hr.indexOf(mb) > -1 || "true" === bb.getAttribute("contenteditable"))
              }
            }(Yb, bb, rb, Sb, Sb ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Vb.getCurrentUrl
              }
            })) {
            var fb;
            const {
              props: Qb,
              explicitNoCapture: Hb,
              target: Sb
            } = function(bb, Lb) {
              let {
                e: Qb,
                maskAllElementAttributes: Yb,
                maskAllText: Vb,
                elementAttributeIgnoreList: Hb,
                elementsChainAsString: Sb,
                disableCaptureUrlHashes: rb
              } = Lb;
              var fb, mb;
              if (!er(bb)) return {
                props: {}
              };
              const Ab = [bb],
                Fb = new Set([bb]);
              let wb = bb;
              for (; wb.parentNode && !Kr(wb, "body") && 1e3 > Ab.length;)
                if (Mr(wb.parentNode)) {
                  const bb = wb.parentNode.host;
                  if (Fb.has(bb)) break;
                  Fb.add(bb), Ab.push(bb), wb = bb
                } else {
                  if (!er(wb.parentNode)) break;
                  if (Fb.has(wb.parentNode)) break;
                  Fb.add(wb.parentNode), Ab.push(wb.parentNode), wb = wb.parentNode
                } const Xb = "click" === Qb.type && "http://www.w3.org/2000/svg" === bb.namespaceURI ? Ab.findIndex((bb => Kr(bb, "button") || Kr(bb, "a"))) : -1;
              Xb > 0 && (Vb = Vb || Ab.slice(0, Xb + 1).some((bb => !Yf(bb) || Vf(bb))));
              const Gb = [],
                Tb = {};
              let kb, ib = !1,
                ab = !1;
              if (tS(Ab, (bb => {
                  const Lb = Yf(bb);
                  if (Kr(bb, "a") && !Yb && !(null == Hb ? void 0 : Hb.includes("href"))) {
                    const Qb = bb.getAttribute("href");
                    ib = !!(Lb && Qb && wf(Qb)) && (rb ? AV(Qb) : Qb)
                  }
                  wQ(Ir(bb), "ph-no-capture") && (ab = !0), Gb.push(function(bb, Lb, Qb, Yb) {
                    let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Hb = bb.tagName.toLowerCase(),
                      Sb = {
                        tag_name: Hb
                      };
                    hr.indexOf(Hb) > -1 && !Qb && (Sb.$el_text = "a" === Hb.toLowerCase() || "button" === Hb.toLowerCase() ? vF(1024, Xf(bb)) : vF(1024, Or(bb)));
                    const rb = Ir(bb);
                    Lb || (null == Yb ? void 0 : Yb.includes("class")) || 0 >= rb.length || (Sb.classes = rb.filter((function(bb) {
                      return "" !== bb
                    }))), tS(bb.attributes, (function(Qb) {
                      var Hb;
                      if ((!Vf(bb) || -1 !== ["name", "id", "class", "aria-label"].indexOf(Qb.name)) && !(null == Yb ? void 0 : Yb.includes(Qb.name)) && !Lb && wf(Qb.value) && (!PQ(Hb = Qb.name) || "_ngcontent" !== Hb.substring(0, 10) && "_nghost" !== Hb.substring(0, 7))) {
                        let bb = Qb.value;
                        "class" === Qb.name && (bb = or(bb).join(" ")), Sb["attr__" + Qb.name] = vF(1024, "href" === Qb.name && Vb ? AV(bb) : bb)
                      }
                    }));
                    let fb = 1,
                      mb = 1,
                      Ab = bb;
                    for (; Ab = RF(Ab);) fb++, Ab.tagName === bb.tagName && mb++;
                    return Sb.nth_child = fb, Sb.nth_of_type = mb, Sb
                  }(bb, Yb, Vb, Hb, rb)), tS(function(bb) {
                    if (!Yf(bb)) return {};
                    const Lb = {};
                    return tS(bb.attributes, (function(bb) {
                      if (bb.name && 0 === bb.name.indexOf("data-ph-capture-attribute")) {
                        const Qb = bb.name.replace("data-ph-capture-attribute-", ""),
                          Yb = bb.value;
                        Qb && Yb && wf(Yb) && (Lb[Qb] = Yb)
                      }
                    })), Lb
                  }(bb), ((bb, Lb) => {
                    ({}).hasOwnProperty.call(Tb, Lb) || (Tb[Lb] = bb)
                  }))
                })), ab) return {
                props: {},
                explicitNoCapture: ab
              };
              if (Xb > 0 && (bb = Ab[Xb], Gb.splice(0, Xb)), Vb || (Gb[0].$el_text = Kr(bb, "a") || Kr(bb, "button") ? Xf(bb) : Or(bb)), ib) {
                var lb, Nb;
                Gb[0].attr__href = ib;
                const bb = null === (lb = hf(ib)) || void 0 === lb ? void 0 : lb.host,
                  Lb = null == nL || null === (Nb = nL.location) || void 0 === Nb ? void 0 : Nb.host;
                bb && Lb && bb !== Lb && (kb = ib)
              }
              return {
                props: CS((xb = Qb.type, {
                  $event_type: xb,
                  $ce_version: 1
                }), Sb ? {} : {
                  $elements: Gb
                }, {
                  $elements_chain: (sb = Gb, lQ(sb) ? function(bb) {
                    return bb.map((bb => {
                      var Lb, Qb;
                      let Yb = "";
                      if (bb.tag_name && (Yb += bb.tag_name), bb.attr_class) {
                        bb.attr_class.sort();
                        for (const Lb of bb.attr_class) Yb += `.${Lb.replace(/"/g,"")}`
                      }
                      const Vb = aV(aV(aV(aV({}, bb.text ? {
                          text: bb.text
                        } : {}), {}, {
                          "nth-child": null !== (Lb = bb.nth_child) && void 0 !== Lb ? Lb : 0,
                          "nth-of-type": null !== (Qb = bb.nth_of_type) && void 0 !== Qb ? Qb : 0
                        }, bb.href ? {
                          href: bb.href
                        } : {}), bb.attr_id ? {
                          attr_id: bb.attr_id
                        } : {}), bb.attributes),
                        Hb = {};
                      return qS(Vb).sort(((bb, Lb) => {
                        let [Qb] = bb, [Yb] = Lb;
                        return function(bb, Lb) {
                          return Lb > bb ? -1 : bb > Lb ? 1 : 0
                        }(Qb, Yb)
                      })).forEach((bb => {
                        let [Lb, Qb] = bb;
                        return Hb[Tf(Lb.toString())] = Tf(Qb.toString())
                      })), Yb += ":", Yb += qS(Hb).map((bb => {
                        let [Lb, Qb] = bb;
                        return `${Lb}="${Qb}"`
                      })).join(""), Yb
                    })).join(";")
                  }(function(bb) {
                    return bb.map((bb => {
                      var Lb, Qb;
                      const Yb = {
                        text: null === (Lb = bb.$el_text) || void 0 === Lb ? void 0 : Lb.slice(0, 400),
                        tag_name: bb.tag_name,
                        href: null === (Qb = bb.attr__href) || void 0 === Qb ? void 0 : Qb.slice(0, 2048),
                        attr_class: kf(bb),
                        attr_id: bb.attr__id,
                        nth_child: bb.nth_child,
                        nth_of_type: bb.nth_of_type,
                        attributes: {}
                      };
                      return qS(bb).filter((bb => {
                        let [Lb] = bb;
                        return 0 === Lb.indexOf("attr__")
                      })).forEach((bb => {
                        let [Lb, Qb] = bb;
                        return Yb.attributes[Lb] = Qb
                      })), Yb
                    }))
                  }(sb)) : "")
                }, (null === (fb = Gb[0]) || void 0 === fb ? void 0 : fb.$el_text) ? {
                  $el_text: null === (mb = Gb[0]) || void 0 === mb ? void 0 : mb.$el_text
                } : {}, kb && "click" === Qb.type ? {
                  $external_click_url: kb
                } : {}, Tb),
                target: bb
              };
              var sb, xb
            }(Yb, {
              e: bb,
              maskAllElementAttributes: Vb.maskAllElementAttributes,
              maskAllText: Vb.maskAllText,
              elementAttributeIgnoreList: Vb.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Vb.disableCaptureUrlHashes
            });
            if (Hb) return !1;
            const rb = this.getElementSelectors(Yb, Sb);
            if (rb && rb.length > 0 && (Qb.$element_selectors = rb), Lb === ZF) {
              const Lb = bb.type || "clipboard";
              if ("paste" !== Lb) {
                var mb, Ab;
                const bb = null == nL || null === (mb = nL.getSelection()) || void 0 === mb ? void 0 : mb.toString(),
                  Lb = Er(bb);
                if (!Lb) return !1;
                Qb.$selected_content = Lb, Qb.$clipboard_text_length = null !== (Ab = null == bb ? void 0 : bb.length) && void 0 !== Ab ? Ab : 0
              }
              Qb.$copy_type = Lb
            }
            return null === (fb = this._client) || void 0 === fb || fb.capture(Lb, Qb), !0
          }
        }
        isBrowserSupported() {
          return NQ(null == dL ? void 0 : dL.querySelectorAll)
        }
      },
      bw = class {
        constructor(bb) {
          this._instance = bb
        }
        refresh(bb) {
          const Lb = this._instance.config,
            Qb = sQ(Lb.autocapture) ? Lb.autocapture : void 0;
          bb.enabled = !!Lb.autocapture, bb.rageclick = Lb.rageclick, bb.maskAllElementAttributes = Lb.mask_all_element_attributes, bb.maskAllText = Lb.mask_all_text, bb.disableCaptureUrlHashes = Lb.disable_capture_url_hashes, bb.getCurrentUrl = Lb.get_current_url, bb.remoteRequestsDisabled = this._instance._shouldDisableFlags(), bb.url_allowlist = null == Qb ? void 0 : Qb.url_allowlist, bb.url_ignorelist = null == Qb ? void 0 : Qb.url_ignorelist, bb.dom_event_allowlist = null == Qb ? void 0 : Qb.dom_event_allowlist, bb.element_allowlist = null == Qb ? void 0 : Qb.element_allowlist, bb.css_selector_allowlist = null == Qb ? void 0 : Qb.css_selector_allowlist, bb.css_selector_ignorelist = null == Qb ? void 0 : Qb.css_selector_ignorelist, bb.element_attribute_ignorelist = null == Qb ? void 0 : Qb.element_attribute_ignorelist, bb.capture_copied_text = null == Qb ? void 0 : Qb.capture_copied_text
        }
      };
    const Lw = BS("[ExceptionAutocapture]"),
      Qw = () => {},
      Yw = bb => {
        var Lb;
        if (NQ(bb)) return null !== (Lb = bb.__posthog_layer__) && void 0 !== Lb ? Lb : bb.__rrweb_layer__
      };

    function Vw(bb, Lb, Qb) {
      try {
        if (!(Lb in bb)) return Qw;
        const Yb = {
            next: bb[Lb]
          },
          Vb = Qb((function() {
            for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
            return Yb.next.apply(this, Lb)
          }));
        return NQ(Vb) && (Vb.prototype = Vb.prototype || {}, Object.defineProperties(Vb, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Yb
          }
        })), bb[Lb] = Vb, () => {
          if (bb[Lb] === Vb) return void(bb[Lb] = Yb.next);
          let Qb = bb[Lb],
            Hb = Yw(Qb);
          for (; Hb;) {
            if (Hb.next === Vb) return void(Hb.next = Yb.next);
            Qb = Hb.next, Hb = Yw(Qb)
          }
        }
      } catch (bb) {
        return Qw
      }
    }
    const Hw = BS("[TracingHeaders]"),
      Sw = BS("[Web Vitals]"),
      rw = 9e5,
      fw = ["CLS", "FCP", "INP", "LCP"],
      mw = ["INP", "LCP"],
      Aw = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      Fw = "disabled",
      ww = "lazy_loading",
      Xw = BS("[SessionRecording]"),
      Gw = [pL, ML, oL, jL, IL, EL, OL, BL, hL],
      Tw = BS("[Heatmaps]");

    function kw(bb) {
      return sQ(bb) && "clientX" in bb && "clientY" in bb && KQ(bb.clientX) && KQ(bb.clientY)
    }
    const iw = BS("[Product Tours]"),
      aw = bb => {
        var Lb;
        return !bb.config.disable_product_tours && !!(null === (Lb = bb.persistence) || void 0 === Lb ? void 0 : Lb.get_property(qb))
      },
      lw = ["$set_once", "$set"],
      Nw = BS("[SiteApps]"),
      sw = "Error while initializing PostHog app with config id ",
      xw = (bb, Lb) => (null == bb ? void 0 : bb.then) ? bb.then(Lb) : Lb(bb),
      zw = "SDK is not enabled or survey functionality is not yet loaded",
      Pw = "Disabled. Not loading surveys.";
    var gw = class {
      constructor(bb, Lb) {
        this._configSource = bb, this._initialClientState = Lb, this.name = xF, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = bb => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!bb.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), wF.warn("Remote config unavailable. Not loading surveys.");
          const Lb = bb.config.surveys;
          if (eQ(Lb)) return wF.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = MQ(Lb) ? Lb : Lb.length > 0, wF.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = bb => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Lb => this._notifyActiveMatchingSurveyCallback(Lb, bb)))
        }
      }
      setup(bb) {
        if (!this._disposed) return this._initializingClient = bb, xw(bb.kv.initialize(), (() => {
          if (this._initializingClient !== bb || this._disposed) return;
          this._initializingClient = void 0, this._client = bb;
          const Lb = bb.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Lb.dispose() : (this._remoteConfigSubscription = Lb, this.loadIfEnabled())
        }))
      }
      dispose() {
        var bb, Lb, Qb, Yb, Vb;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (bb = this._remoteConfigSubscription) || void 0 === bb || bb.dispose(), this._remoteConfigSubscription = void 0, null === (Lb = this._surveyEventReceiver) || void 0 === Lb || Lb.dispose(), this._surveyEventReceiver = null, null === (Qb = this._surveyManager) || void 0 === Qb || null === (Yb = Qb.dispose) || void 0 === Yb || Yb.call(Qb), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((bb => {
          bb.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Vb = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Vb || Vb.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((bb => clearTimeout(bb))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var bb, Lb;
        null === (bb = this._surveyManager) || void 0 === bb || null === (Lb = bb.clearInMemoryInProgressSurveyState) || void 0 === Lb || Lb.call(bb);
        try {
          var Qb;
          null === (Qb = this._surveyEventReceiver) || void 0 === Qb || Qb.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const bb = [];
          for (let Lb = 0; Lb < localStorage.length; Lb++) {
            const Qb = localStorage.key(Lb);
            ((null == Qb ? void 0 : Qb.startsWith("seenSurvey_")) || (null == Qb ? void 0 : Qb.startsWith("inProgressSurvey_"))) && bb.push(Qb)
          }
          bb.forEach((bb => localStorage.removeItem(bb)))
        } catch (bb) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const bb = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void wF.info("Already initializing surveys, skipping...");
        if (bb.disableSurveys) return void wF.info(Pw);
        if (bb.cookielessMode && this._configSource.isOptedOut()) return void wF.info("Not loading surveys in cookieless mode without consent.");
        const Lb = this._configSource.getExtensions();
        if (!Lb) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (zQ(this._isSurveysEnabled) && !bb.advancedEnableSurveys) return;
        const Qb = this._isSurveysEnabled || bb.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const bb = Lb.generateSurveys;
          if (bb) return this._completeSurveyInitialization(bb, Qb), void(this._isInitializingSurveys = !1);
          const Yb = Lb.loadExternalDependency;
          if (!Yb) return this._handleSurveyLoadError(CL), void(this._isInitializingSurveys = !1);
          Yb((bb => {
            try {
              if (this._disposed) return;
              const Lb = this._configSource.getExtensions();
              bb || !(null == Lb ? void 0 : Lb.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", bb) : this._completeSurveyInitialization(Lb.generateSurveys, Qb)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (bb) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", bb), bb
        }
      }
      _completeSurveyInitialization(bb, Lb) {
        var Qb, Yb;
        if (this._disposed) return;
        this._surveyManager = bb(Lb), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Vb = null === (Qb = null !== (Yb = this._client) && void 0 !== Yb ? Yb : this._initialClientState) || void 0 === Qb ? void 0 : Qb.kv.get(SL);
        Vb && this._registerEventOrActionBasedSurveys(Vb), wF.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(bb, Lb) {
        this._surveyInitializationFailed = !0, wF.error(bb, Lb), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: bb
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: bb
        })
      }
      onSurveysLoaded(bb) {
        return this._surveyCallbacks.push(bb), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((Lb => Lb !== bb))
        }
      }
      getSurveys(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var Qb;
        const Yb = null !== (Qb = this._client) && void 0 !== Qb ? Qb : this._initialClientState;
        if (!Yb || this._disposed) return;
        if (this._config.disableSurveys) return wF.info(Pw), bb([]);
        const Vb = Yb.kv.get(SL);
        if (Vb && !Lb) return bb(Vb, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Lb => {
          let {
            surveys: Qb,
            context: Yb
          } = Lb;
          this._disposed || bb(Qb, Yb)
        })).catch((bb => wF.error("Error in survey callback", bb)));
        const Hb = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Yb.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((bb => {
          try {
            return this._handleSurveyResponse(Yb, bb)
          } catch (bb) {
            return wF.error("Error processing surveys response", bb), this._handleSurveyResponse(Yb, {
              statusCode: 0,
              error: bb
            })
          }
        }), (bb => this._handleSurveyResponse(Yb, {
          statusCode: 0,
          error: bb
        })));
        this._getSurveysInFlightPromise = Hb;
        const Sb = () => {
          this._getSurveysInFlightPromise === Hb && (this._getSurveysInFlightPromise = null)
        };
        Hb.then((Lb => {
          Sb(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Lb.context), bb(Lb.surveys, Lb.context))
        }), Sb).catch((bb => wF.error("Error in survey callback", bb)))
      }
      _sendSurveysRequest(bb, Lb) {
        const Qb = this._client;
        return Qb ? Qb.sendRequest(bb, Lb) : new Promise((bb => bb({
          statusCode: 0,
          error: new Error(zw)
        })))
      }
      _handleSurveyResponse(bb, Lb) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: zw
          }
        };
        const Qb = Lb.statusCode;
        if (200 !== Qb || !Lb.json) {
          const bb = `Surveys API could not be loaded, status: ${Qb}`;
          return 0 !== Qb ? wF.error(bb) : Lb.error || wF.warn(bb), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: bb
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Yb = Lb.json.surveys || [];
        return bb.kv.set({
          [SL]: Yb,
          [rL]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Yb), {
          surveys: Yb,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(bb) {
        var Lb;
        const Qb = bb.filter((bb => function(bb) {
          return !(!bb.start_date || bb.end_date)
        }(bb) && (LF(bb) || function(bb) {
          var Lb;
          return !!(null === (Lb = bb.conditions) || void 0 === Lb || null === (Lb = Lb.actions) || void 0 === Lb || null === (Lb = Lb.values) || void 0 === Lb ? void 0 : Lb.length)
        }(bb))));
        null === (Lb = this._surveyEventReceiver) || void 0 === Lb || Lb.replace(Qb)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var bb, Lb;
        const Qb = null === (bb = null !== (Lb = this._client) && void 0 !== Lb ? Lb : this._initialClientState) || void 0 === bb ? void 0 : bb.kv.get(rL);
        return KQ(Qb) && Date.now() - Qb > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return KQ(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(bb, Lb) {
        var Qb;
        const Yb = {
          id: bb,
          current_iteration: null !== (Qb = null == Lb ? void 0 : Lb.iteration) && void 0 !== Qb ? Qb : null
        };
        XF(Yb);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (bb) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(bb) {
        for (const Lb of this._surveyCallbacks) try {
          if (!bb.isLoaded) return Lb([], bb);
          this.getSurveys(Lb)
        } catch (bb) {
          wF.error("Error in survey callback", bb)
        }
      }
      getActiveMatchingSurveys(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!eQ(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(bb, Lb);
        wF.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(bb) {
        var Lb, Qb;
        if (this._disposed) return () => {};
        const Yb = {
          callback: bb,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Yb), this._startActiveMatchingSurveyConditions();
        const Vb = null === (Lb = null !== (Qb = this._client) && void 0 !== Qb ? Qb : this._initialClientState) || void 0 === Lb ? void 0 : Lb.kv.get(SL);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Vb && !eQ(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Yb, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Yb), () => {
          var bb;
          Yb.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((bb => bb !== Yb)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (bb = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === bb || bb.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var bb, Lb, Qb;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (bb = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== bb || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Lb = (Qb = this._configSource).onMatchingConditionsChanged) || void 0 === Lb ? void 0 : Lb.call(Qb, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(bb, Lb) {
        if (this._disposed || !bb.active) return;
        const Qb = ++bb.revision,
          Yb = Yb => {
            if (!this._disposed && bb.active && Qb === bb.revision) try {
              const Qb = null != Lb ? Lb : {
                  isLoaded: !0
                },
                Vb = JSON.stringify([Yb, Qb]);
              if (Vb === bb.lastResult) return;
              bb.lastResult = Vb, bb.callback(Yb, Qb)
            } catch (bb) {
              wF.error("Error in active matching surveys callback", bb)
            }
          };
        try {
          Lb && !Lb.isLoaded ? Yb([]) : this.getActiveMatchingSurveys(Yb)
        } catch (bb) {
          wF.error("Error in active matching surveys callback", bb)
        }
      }
      _getSurveyById(bb) {
        let Lb = null;
        return this.getSurveys((Qb => {
          var Yb;
          Lb = null !== (Yb = Qb.find((Lb => Lb.id === bb))) && void 0 !== Yb ? Yb : null
        })), Lb
      }
      _checkSurveyEligibility(bb) {
        if (eQ(this._surveyManager)) return {
          eligible: !1,
          reason: zw
        };
        const Lb = "string" == typeof bb ? this._getSurveyById(bb) : bb;
        return Lb ? this._surveyManager.checkSurveyEligibility(Lb) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(bb) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (eQ(this._surveyManager)) return {
          eligible: !1,
          reason: zw
        };
        const Lb = "string" == typeof bb ? this._getSurveyById(bb) : bb;
        return Lb ? this._surveyManager.checkSurveyRenderability(Lb) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(bb) {
        if (eQ(this._surveyManager)) return wF.warn("init was not called"), {
          visible: !1,
          disabledReason: zw
        };
        const Lb = this._checkSurveyRenderability(bb);
        return {
          visible: Lb.eligible,
          disabledReason: Lb.reason
        }
      }
      canRenderSurveyAsync(bb, Lb) {
        return eQ(this._surveyManager) ? (wF.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: zw
        })) : new Promise((Qb => {
          this.getSurveys((Lb => {
            var Yb;
            const Vb = null !== (Yb = Lb.find((Lb => Lb.id === bb))) && void 0 !== Yb ? Yb : null;
            if (Vb) {
              const bb = this._checkSurveyRenderability(Vb);
              Qb({
                visible: bb.eligible,
                disabledReason: bb.reason
              })
            } else Qb({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Lb)
        }))
      }
      renderSurvey(bb, Lb, Qb) {
        var Yb;
        if (!this._configSource.isCapturing()) return;
        if (eQ(this._surveyManager)) return void wF.warn("init was not called");
        const Vb = "string" == typeof bb ? this._getSurveyById(bb) : bb;
        if (!(null == Vb ? void 0 : Vb.id)) return void wF.warn("Survey not found");
        if (!GF.includes(Vb.type)) return void wF.warn(`Surveys of type ${Vb.type} cannot be rendered in the app`);
        const Hb = null == dL ? void 0 : dL.querySelector(Lb);
        if (Hb) {
          if (null === (Yb = Vb.appearance) || void 0 === Yb ? void 0 : Yb.surveyPopupDelaySeconds) {
            wF.info(`Rendering survey ${Vb.id} with delay of ${Vb.appearance.surveyPopupDelaySeconds} seconds`);
            const bb = setTimeout((() => {
              var Lb, Yb;
              this._renderTimeouts.delete(bb), !this._disposed && this._configSource.isCapturing() && (wF.info(`Rendering survey ${Vb.id} with delay of ${null===(Lb=Vb.appearance)||void 0===Lb?void 0:Lb.surveyPopupDelaySeconds} seconds`), null === (Yb = this._surveyManager) || void 0 === Yb || Yb.renderSurvey(Vb, Hb, Qb), wF.info(`Survey ${Vb.id} rendered`))
            }), 1e3 * Vb.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(bb)
          }
          this._surveyManager.renderSurvey(Vb, Hb, Qb)
        } else wF.warn("Survey element not found")
      }
      displaySurvey(bb, Lb) {
        var Qb;
        if (!this._configSource.isCapturing()) return;
        if (eQ(this._surveyManager)) return void wF.warn("init was not called");
        const Yb = this._getSurveyById(bb);
        if (!Yb) return void wF.warn("Survey not found");
        let Vb = Yb;
        if ((null === (Qb = Yb.appearance) || void 0 === Qb ? void 0 : Qb.surveyPopupDelaySeconds) && Lb.ignoreDelay && (Vb = aV(aV({}, Yb), {}, {
            appearance: aV(aV({}, Yb.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Lb.displayType !== pm && Lb.initialResponses && wF.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Lb.ignoreConditions) {
          const bb = this._checkSurveyEligibility(Yb);
          if (!bb.eligible) return void wF.warn("Survey is not eligible to be displayed: ", bb.reason)
        }
        Lb.displayType !== Mm ? this._surveyManager.handlePopoverSurvey(Vb, Lb) : this.renderSurvey(Vb, Lb.selector, Lb.properties)
      }
      cancelPendingSurvey(bb) {
        eQ(this._surveyManager) ? wF.warn("init was not called") : this._surveyManager.cancelSurvey(bb)
      }
      handlePageUnload() {
        var bb, Lb;
        null === (bb = this._surveyManager) || void 0 === bb || null === (Lb = bb.handlePageUnload) || void 0 === Lb || Lb.call(bb)
      }
    };

    function Jw(bb, Lb, Qb) {
      if (eQ(bb)) return !1;
      switch (Qb) {
        case "exact":
          return bb === Lb;
        case "contains": {
          const Qb = Lb.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(Qb, "i").test(bb)
        }
        case "regex":
          try {
            return new RegExp(Lb).test(bb)
          } catch (bb) {
            return !1
          }
        default:
          return !1
      }
    }
    var ew = class {
        constructor(bb) {
          this._instance = bb, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new UA, this._checkStep = (bb, Lb) => this._checkStepEvent(bb, Lb) && this._checkStepUrl(bb, Lb) && this._checkStepElement(bb, Lb) && this._checkStepProperties(bb, Lb), this._checkStepEvent = (bb, Lb) => !(null == Lb ? void 0 : Lb.event) || (null == bb ? void 0 : bb.event) === (null == Lb ? void 0 : Lb.event)
        }
        init() {
          var bb, Lb;
          zQ(null === (bb = this._instance) || void 0 === bb ? void 0 : bb._addCaptureHook) || (this._captureHookUnsubscribe = null === (Lb = this._instance) || void 0 === Lb ? void 0 : Lb._addCaptureHook(((bb, Lb) => {
            this.on(bb, Lb)
          })))
        }
        dispose() {
          var bb, Lb;
          null === (bb = this._captureHookUnsubscribe) || void 0 === bb || bb.call(this), this._captureHookUnsubscribe = void 0, null === (Lb = this._instance) || void 0 === Lb || null === (Lb = Lb.autocapture) || void 0 === Lb || Lb.setElementSelectors(new Set, this), this._debugEventEmitter = new UA
        }
        register(bb) {
          var Lb, Qb;
          if (!zQ(null === (Lb = this._instance) || void 0 === Lb ? void 0 : Lb._addCaptureHook) && (bb.forEach((bb => {
              var Lb;
              this._actionRegistry.add(bb), null === (Lb = bb.steps) || void 0 === Lb || Lb.forEach((bb => {
                this._actionEvents.add((null == bb ? void 0 : bb.event) || "")
              }))
            })), null === (Qb = this._instance) || void 0 === Qb ? void 0 : Qb.autocapture)) {
            const bb = new Set;
            this._actionRegistry.forEach((Lb => {
              var Qb;
              null === (Qb = Lb.steps) || void 0 === Qb || Qb.forEach((Lb => {
                (null == Lb ? void 0 : Lb.selector) && bb.add(Lb.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(bb, this)
          }
        }
        replace(bb) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(bb)
        }
        on(bb, Lb) {
          null != Lb && 0 != bb.length && (this._actionEvents.has(bb) || this._actionEvents.has(Lb.event)) && this._actionRegistry.forEach((bb => {
            this._checkAction(Lb, bb) && this._debugEventEmitter.emit("actionCaptured", bb.name)
          }))
        }
        _addActionHook(bb) {
          this.onAction("actionCaptured", (Lb => bb(Lb)))
        }
        _checkAction(bb, Lb) {
          if (null == (null == Lb ? void 0 : Lb.steps)) return !1;
          for (const Qb of Lb.steps)
            if (this._checkStep(bb, Qb)) return !0;
          return !1
        }
        onAction(bb, Lb) {
          return this._debugEventEmitter.on(bb, Lb)
        }
        _checkStepUrl(bb, Lb) {
          if (null == Lb ? void 0 : Lb.url) {
            var Qb;
            const Yb = null == bb || null === (Qb = bb.properties) || void 0 === Qb ? void 0 : Qb.$current_url;
            if (!Yb || "string" != typeof Yb) return !1;
            if (!Jw(Yb, Lb.url, Lb.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(bb, Lb) {
          return !!this._checkStepHref(bb, Lb) && !!this._checkStepText(bb, Lb) && !!this._checkStepSelector(bb, Lb)
        }
        _checkStepHref(bb, Lb) {
          var Qb;
          if (!(null == Lb ? void 0 : Lb.href)) return !0;
          const Yb = this._getElementsList(bb);
          if (Yb.length > 0) return Yb.some((bb => Jw(bb.href, Lb.href, Lb.href_matching || "exact")));
          const Vb = (null == bb || null === (Qb = bb.properties) || void 0 === Qb ? void 0 : Qb.$elements_chain) || "";
          return !!Vb && Jw(function(bb) {
            const Lb = bb.match(/(?::|")href="(.*?)"/);
            return Lb ? Lb[1] : ""
          }(Vb), Lb.href, Lb.href_matching || "exact")
        }
        _checkStepText(bb, Lb) {
          var Qb;
          if (!(null == Lb ? void 0 : Lb.text)) return !0;
          const Yb = this._getElementsList(bb);
          if (Yb.length > 0) return Yb.some((bb => Jw(bb.text, Lb.text, Lb.text_matching || "exact") || Jw(bb.$el_text, Lb.text, Lb.text_matching || "exact")));
          const Vb = (null == bb || null === (Qb = bb.properties) || void 0 === Qb ? void 0 : Qb.$elements_chain) || "";
          return !!Vb && (Hb = function(bb) {
            const Lb = [],
              Qb = /(?::|")text="(.*?)"/g;
            let Yb;
            for (; !eQ(Yb = Qb.exec(bb));) Lb.includes(Yb[1]) || Lb.push(Yb[1]);
            return Lb
          }(Vb), Sb = Lb.text, rb = Lb.text_matching || "exact", Hb.some((bb => Jw(bb, Sb, rb))));
          var Hb, Sb, rb
        }
        _checkStepSelector(bb, Lb) {
          var Qb, Yb;
          if (!(null == Lb ? void 0 : Lb.selector)) return !0;
          const Vb = null == bb || null === (Qb = bb.properties) || void 0 === Qb ? void 0 : Qb.$element_selectors;
          if (null == Vb ? void 0 : Vb.includes(Lb.selector)) return !0;
          const Hb = (null == bb || null === (Yb = bb.properties) || void 0 === Yb ? void 0 : Yb.$elements_chain) || "";
          if (Lb.selector_regex && Hb) try {
            return new RegExp(Lb.selector_regex).test(Hb)
          } catch (bb) {
            return !1
          }
          return !1
        }
        _getElementsList(bb) {
          var Lb;
          return null == (null == bb || null === (Lb = bb.properties) || void 0 === Lb ? void 0 : Lb.$elements) ? [] : null == bb ? void 0 : bb.properties.$elements
        }
        _checkStepProperties(bb, Lb) {
          return !(null == Lb ? void 0 : Lb.properties) || 0 === Lb.properties.length || HF(Lb.properties.reduce(((bb, Lb) => {
            const Qb = lQ(Lb.value) ? Lb.value.map(String) : null != Lb.value ? [String(Lb.value)] : [];
            return bb[Lb.key] = {
              values: Qb,
              operator: Lb.operator || "exact"
            }, bb
          }), {}), null == bb ? void 0 : bb.properties)
        }
      },
      Kw = class {
        constructor(bb, Lb) {
          var Qb, Yb;
          this._pendingActivatedItems = [], this._instance = bb, this._onActivationChanged = Lb, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (Qb = this._instance) || void 0 === Qb || null === (Yb = Qb.onSessionId) || void 0 === Yb ? void 0 : Yb.call(Qb, (bb => this._onSessionIdChanged(bb)))
        }
        _shouldPersistArmedActivation(bb) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(bb) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(bb, Lb) {
          return !!bb && HF(bb.propertyFilters, null == Lb ? void 0 : Lb.properties)
        }
        _buildEventToItemMap(bb, Lb) {
          const Qb = new Map;
          return bb.forEach((bb => {
            var Yb;
            null === (Yb = bb.conditions) || void 0 === Yb || null === (Yb = Yb[Lb]) || void 0 === Yb || null === (Yb = Yb.values) || void 0 === Yb || Yb.forEach((Lb => {
              if (null == Lb ? void 0 : Lb.name) {
                const Yb = Qb.get(Lb.name) || [];
                Yb.push(bb.id), Qb.set(Lb.name, Yb)
              }
            }))
          })), Qb
        }
        _getMatchingItems(bb, Lb, Qb) {
          const Yb = (Qb === am ? this._eventToItems : this._cancelEventToItems).get(bb);
          let Vb = [];
          return this._getItems((bb => {
            Vb = bb.filter((bb => null == Yb ? void 0 : Yb.includes(bb.id)))
          })), Vb.filter((Yb => {
            var Vb;
            const Hb = null === (Vb = Yb.conditions) || void 0 === Vb || null === (Vb = Vb[Qb]) || void 0 === Vb || null === (Vb = Vb.values) || void 0 === Vb ? void 0 : Vb.find((Lb => Lb.name === bb));
            return this._doesEventMatchFilter(Hb, Lb)
          }))
        }
        register(bb) {
          this._register(bb, !1)
        }
        replace(bb) {
          this._register(bb, !0)
        }
        _register(bb, Lb) {
          var Qb;
          zQ(null === (Qb = this._instance) || void 0 === Qb ? void 0 : Qb._addCaptureHook) || (this._setupEventBasedItems(bb, Lb), this._setupActionBasedItems(bb, Lb))
        }
        _setupActionBasedItems(bb, Lb) {
          const Qb = bb.filter((bb => {
            var Lb;
            return null === (Lb = bb.conditions) || void 0 === Lb || null === (Lb = Lb.actions) || void 0 === Lb || null === (Lb = Lb.values) || void 0 === Lb ? void 0 : Lb.length
          }));
          var Yb;
          if (Lb && this._actionToItems.clear(), 0 === Qb.length) return void(Lb && (null === (Yb = this._actionMatcher) || void 0 === Yb || Yb.replace([])));
          this._actionMatcher || (this._actionMatcher = new ew(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((bb => this.onAction(bb))));
          const Vb = [];
          Qb.forEach((bb => {
            var Lb;
            null === (Lb = bb.conditions) || void 0 === Lb || null === (Lb = Lb.actions) || void 0 === Lb || Lb.values.forEach((Lb => {
              if (Vb.push(Lb), Lb.name) {
                var Qb;
                const Yb = null !== (Qb = this._actionToItems.get(Lb.name)) && void 0 !== Qb ? Qb : [];
                Yb.includes(bb.id) || Yb.push(bb.id), this._actionToItems.set(Lb.name, Yb)
              }
            }))
          })), Lb ? this._actionMatcher.replace(Vb) : this._actionMatcher.register(Vb)
        }
        _mergeItemMaps(bb, Lb) {
          Lb.forEach(((Lb, Qb) => {
            var Yb;
            const Vb = null !== (Yb = bb.get(Qb)) && void 0 !== Yb ? Yb : [];
            Lb.forEach((bb => {
              Vb.includes(bb) || Vb.push(bb)
            })), bb.set(Qb, Vb)
          }))
        }
        _setupEventBasedItems(bb, Lb) {
          var Qb, Yb;
          const Vb = bb.filter((bb => {
              var Lb, Qb;
              return (null === (Lb = bb.conditions) || void 0 === Lb ? void 0 : Lb.events) && (null === (Qb = bb.conditions) || void 0 === Qb || null === (Qb = Qb.events) || void 0 === Qb || null === (Qb = Qb.values) || void 0 === Qb ? void 0 : Qb.length) > 0
            })),
            Hb = bb.filter((bb => {
              var Lb, Qb;
              return (null === (Lb = bb.conditions) || void 0 === Lb ? void 0 : Lb.cancelEvents) && (null === (Qb = bb.conditions) || void 0 === Qb || null === (Qb = Qb.cancelEvents) || void 0 === Qb || null === (Qb = Qb.values) || void 0 === Qb ? void 0 : Qb.length) > 0
            })),
            Sb = this._buildEventToItemMap(bb, am),
            rb = this._buildEventToItemMap(bb, lm);
          Lb ? (this._eventToItems = Sb, this._cancelEventToItems = rb) : (this._mergeItemMaps(this._eventToItems, Sb), this._mergeItemMaps(this._cancelEventToItems, rb)), (0 !== Vb.length || 0 !== Hb.length || bb.some((bb => {
            var Lb;
            return null === (Lb = bb.conditions) || void 0 === Lb || null === (Lb = Lb.actions) || void 0 === Lb || null === (Lb = Lb.values) || void 0 === Lb ? void 0 : Lb.length
          }))) && (null !== (Qb = this._captureHookUnsubscribe) && void 0 !== Qb || (this._captureHookUnsubscribe = null === (Yb = this._instance) || void 0 === Yb ? void 0 : Yb._addCaptureHook(((bb, Lb) => {
            this.onEvent(bb, Lb)
          }))))
        }
        onEvent(bb, Lb) {
          var Qb, Yb;
          const Vb = this._getLogger(),
            Hb = (null == Lb || null === (Qb = Lb.properties) || void 0 === Qb ? void 0 : Qb.$survey_id) || (null == Lb || null === (Yb = Lb.properties) || void 0 === Yb ? void 0 : Yb.$product_tour_id);
          if (Hb && this.getActivatedIds().includes(Hb)) {
            const Qb = this._activationOutcome(bb, Hb, Lb);
            if ("consume" === Qb) return Vb.info("event consumed activated item, removing it", {
              event: bb,
              itemId: Hb
            }), void this._deactivateItems([Hb]);
            if ("persist" === Qb) return Vb.info("shown item promoted to persisted activation", {
              event: bb,
              itemId: Hb
            }), this._persistActivation(Hb), void this._clearActivationTimestamps([Hb])
          }
          if (this._cancelEventToItems.has(bb)) {
            const Qb = this._getMatchingItems(bb, Lb, lm);
            Qb.length > 0 && (Vb.info("cancel event matched, cancelling items", {
              event: bb,
              itemsToCancel: Qb.map((bb => bb.id))
            }), this._deactivateItems(Qb.map((bb => bb.id))), Qb.forEach((bb => this._cancelPendingItem(bb.id))))
          }
          if (!this._eventToItems.has(bb)) return;
          Vb.info("event name matched", {
            event: bb,
            eventPayload: Lb,
            items: this._eventToItems.get(bb)
          });
          const Sb = this._getMatchingItems(bb, Lb, am);
          this._activateItems(Sb.map((bb => bb.id)))
        }
        onAction(bb) {
          this._actionToItems.has(bb) && this._activateItems(this._actionToItems.get(bb) || [])
        }
        _activateItems(bb) {
          var Lb, Qb;
          if (0 === bb.length) return;
          const Yb = !!(null === (Lb = this._instance) || void 0 === Lb || null === (Qb = Lb.get_session_id) || void 0 === Qb ? void 0 : Qb.call(Lb)),
            Vb = [];
          for (const Hb of bb) Yb && this._shouldPersistArmedActivation(Hb) ? this._persistActivation(Hb) && this._recordActivationTimestamp(Hb) : Vb.push(Hb);
          Vb.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Vb])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(bb) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Lb => Lb !== bb));
          const Lb = this._getPersistedActivatedIds();
          return !Lb.includes(bb) && (this._setActivatedItems([...Lb, bb]), this._stampActivationSession(), !0)
        }
        _deactivateItems(bb) {
          const Lb = new Set(bb);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((bb => !Lb.has(bb)));
          const Qb = this._getRawPersistedActivatedIds(),
            Yb = Qb.filter((bb => !Lb.has(bb)));
          Yb.length !== Qb.length && (this._setActivatedItems(Yb), 0 === Yb.length && this._clearActivationSession()), this._clearActivationTimestamps(bb), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var bb;
            null === (bb = this._onActivationChanged) || void 0 === bb || bb.call(this)
          } catch (bb) {
            this._getLogger().error("Error while handling activated items change", bb)
          }
        }
        _getRawActivationTimestamps() {
          var bb;
          const Lb = this._getActivationTimestampsKey();
          if (!Lb) return {};
          const Qb = null === (bb = this._instance) || void 0 === bb || null === (bb = bb.persistence) || void 0 === bb ? void 0 : bb.props[Lb];
          return Qb && "object" == typeof Qb ? Qb : {}
        }
        _recordActivationTimestamp(bb) {
          if (!this._getActivationTimestampsKey()) return;
          const Lb = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(aV(aV({}, Lb), {}, {
            [bb]: Date.now()
          }))
        }
        _clearActivationTimestamps(bb) {
          if (!this._getActivationTimestampsKey()) return;
          const Lb = this._getRawActivationTimestamps(),
            Qb = {};
          let Yb = !1;
          for (const [Vb, Hb] of Object.entries(Lb)) bb.includes(Vb) ? Yb = !0 : Qb[Vb] = Hb;
          Yb && (xQ(Qb) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(Qb))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(bb) {
          if (!this._getPersistedActivatedIds().includes(bb)) return;
          const Lb = this._getRawActivationTimestamps()[bb];
          return KQ(Lb) ? Lb : void 0
        }
        _getRawPersistedActivatedIds() {
          var bb;
          const Lb = this._getActivatedKey();
          return (null === (bb = this._instance) || void 0 === bb || null === (bb = bb.persistence) || void 0 === bb ? void 0 : bb.props[Lb]) || []
        }
        _getPersistedActivatedIds() {
          var bb, Lb, Qb;
          const Yb = this._getRawPersistedActivatedIds();
          if (0 === Yb.length) return [];
          const Vb = null === (bb = this._instance) || void 0 === bb || null === (bb = bb.persistence) || void 0 === bb ? void 0 : bb.props[this._getActivatedSessionKey()],
            Hb = null === (Lb = this._instance) || void 0 === Lb || null === (Qb = Lb.get_session_id) || void 0 === Qb ? void 0 : Qb.call(Lb);
          return Hb && Vb === Hb ? Yb : []
        }
        _stampActivationSession() {
          var bb, Lb;
          const Qb = null === (bb = this._instance) || void 0 === bb || null === (Lb = bb.get_session_id) || void 0 === Lb ? void 0 : Lb.call(bb);
          Qb && this._setActivatedSession(Qb)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(bb) {
          var Lb;
          const Qb = null === (Lb = this._instance) || void 0 === Lb || null === (Lb = Lb.persistence) || void 0 === Lb ? void 0 : Lb.props[this._getActivatedSessionKey()];
          if (Qb && Qb !== bb) {
            const bb = this._getRawPersistedActivatedIds(),
              Lb = this._getRawActivationTimestamps();
            bb.length > 0 && (this._setActivatedItems([]), bb.filter((bb => KQ(Lb[bb]))).forEach((bb => this._cancelPendingItem(bb)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), bb.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((bb => !this._isItemPermanentlyIneligible(bb)))
        }
        dispose() {
          var bb, Lb, Qb;
          null === (bb = this._sessionIdUnsubscribe) || void 0 === bb || bb.call(this), this._sessionIdUnsubscribe = void 0, null === (Lb = this._captureHookUnsubscribe) || void 0 === Lb || Lb.call(this), this._captureHookUnsubscribe = void 0, null === (Qb = this._actionMatcher) || void 0 === Qb || Qb.dispose(), this._actionMatcher = void 0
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
      pw = class extends Kw {
        constructor(bb, Lb) {
          super(bb, Lb)
        }
        _getActivatedKey() {
          return fL
        }
        _getActivatedSessionKey() {
          return mL
        }
        _getActivationTimestampsKey() {
          return AL
        }
        _writeActivationTimestamps(bb) {
          var Lb;
          null === (Lb = this._instance) || void 0 === Lb || null === (Lb = Lb.persistence) || void 0 === Lb || Lb.register({
            $surveys_activated_timestamps: bb
          })
        }
        _clearActivationTimestampsStore() {
          var bb;
          null === (bb = this._instance) || void 0 === bb || null === (bb = bb.persistence) || void 0 === bb || bb.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(bb) {
          var Lb;
          let Qb;
          this._getItems((Lb => {
            Qb = Lb.find((Lb => Lb.id === bb))
          }));
          const Yb = null == Qb || null === (Lb = Qb.appearance) || void 0 === Lb ? void 0 : Lb.surveyPopupDelaySeconds;
          return KQ(Yb) && Yb > 0
        }
        _getShownEventName() {
          return zm
        }
        _getItems(bb) {
          var Lb;
          null === (Lb = this._instance) || void 0 === Lb || Lb.getSurveys(bb)
        }
        _cancelPendingItem(bb) {
          var Lb;
          null === (Lb = this._instance) || void 0 === Lb || Lb.cancelPendingSurvey(bb)
        }
        _getLogger() {
          return wF
        }
        _setActivatedItems(bb) {
          var Lb;
          null === (Lb = this._instance) || void 0 === Lb || null === (Lb = Lb.persistence) || void 0 === Lb || Lb.register({
            $surveys_activated: bb
          })
        }
        _setActivatedSession(bb) {
          var Lb;
          null === (Lb = this._instance) || void 0 === Lb || null === (Lb = Lb.persistence) || void 0 === Lb || Lb.register({
            $surveys_activated_session: bb
          })
        }
        _clearActivatedSession() {
          var bb;
          null === (bb = this._instance) || void 0 === bb || null === (bb = bb.persistence) || void 0 === bb || bb.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(bb, Lb, Qb) {
          var Yb;
          if (bb === gm && !1 === (null == Qb || null === (Yb = Qb.properties) || void 0 === Yb ? void 0 : Yb.$survey_completed)) return "ignore";
          let Vb;
          return this._getItems((bb => {
            Vb = bb.find((bb => bb.id === Lb))
          })), !Vb || function(bb) {
            var Lb;
            return LF(bb) && !!(null === (Lb = bb.conditions) || void 0 === Lb || null === (Lb = Lb.events) || void 0 === Lb ? void 0 : Lb.repeatedActivation) || "always" === bb.schedule
          }(Vb) ? bb === zm ? "consume" : "ignore" : bb === zm ? "persist" : bb === Pm || bb === gm ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Mw = class {
        constructor(bb) {
          this._instance = bb
        }
        initialize() {}
        get(bb) {
          if ("string" == typeof bb) return this._instance.get_property(bb);
          const Lb = {};
          for (const Qb of bb) {
            const bb = this._instance.get_property(Qb);
            zQ(bb) || (Lb[Qb] = bb)
          }
          return Lb
        }
        set(bb, Lb) {
          this._instance.register("string" == typeof bb ? {
            [bb]: Lb
          } : bb)
        }
        remove(bb) {
          "string" != typeof bb ? bb.forEach((bb => this._instance.unregister(bb))) : this._instance.unregister(bb)
        }
      },
      ow = class {
        constructor(bb) {
          this._instance = bb
        }
        get() {
          const bb = this._instance.config;
          return {
            disableSurveys: bb.disable_surveys,
            cookielessMode: !!bb.cookieless_mode,
            advancedEnableSurveys: bb.advanced_enable_surveys,
            requestTimeoutMs: bb.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const bb = null == rQ ? void 0 : rQ.__PosthogExtensions__;
          if (!bb) return;
          const {
            generateSurveys: Lb,
            loadExternalDependency: Qb
          } = bb;
          return {
            generateSurveys: Lb ? bb => Lb(this._instance, bb) : void 0,
            loadExternalDependency: Qb ? bb => Qb(this._instance, "surveys", bb) : void 0
          }
        }
        createEventReceiver(bb) {
          return new pw(this._instance, bb)
        }
        onMatchingConditionsChanged(bb) {
          const Lb = this._instance._addCaptureHook((Lb => {
              "$pageview" !== Lb && Lb !== zm && Lb !== Pm && Lb !== gm || bb()
            })),
            Qb = () => bb();
          US(nL, "PHSurveyShown", Qb);
          let Yb = !1;
          const Vb = this._instance.onFeatureFlags((() => {
            Yb && bb()
          }));
          return Yb = !0, () => {
            Yb = !1, Lb(), Vb(), null == nL || nL.removeEventListener("PHSurveyShown", Qb)
          }
        }
      };
    const jw = (null == nL ? void 0 : nL.location) ? qf(nL.location.hash, "__posthog") || qf(location.hash, "state") : null,
      Iw = "_postHogToolbarParams",
      Ew = BS("[Toolbar]"),
      Ow = BS("[FeatureFlags]"),
      Bw = BS("[FeatureFlags]", {
        debugEnabled: !0
      }),
      hw = "\" failed. Feature flags didn't load in time.",
      tw = [502, 504],
      Cw = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      qw = "connection_error",
      uw = bb => {
        const Lb = {};
        for (let Qb = 0; bb.length > Qb; Qb++) Lb[bb[Qb]] = !0;
        return Lb
      },
      yw = bb => {
        const Lb = {};
        for (const [Qb, Yb] of qS(bb || {})) Yb && (Lb[Qb] = Yb);
        return Lb
      };
    var Ww = class {
      constructor(bb) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Ow, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const bb = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, bb && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var bb, Lb;
          const Qb = this._refreshIntervalMs,
            Yb = null !== (bb = this._dueRefreshIntervalMs) && void 0 !== bb ? bb : Qb;
          zQ(Qb) || zQ(Yb) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Lb = this._lastRefreshAt) && void 0 !== Lb ? Lb : 0) < Yb || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? Qb : Math.min(2 * Yb, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var bb;
          "visible" === (null === (bb = this._document) || void 0 === bb ? void 0 : bb.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = bb
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(bb) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (bb) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = bb, this._logger = bb.logger.createLogger("[FeatureFlags]"), xw(bb.kv.initialize(), (() => {
          this._initializingClient === bb && (this._initializingClient = void 0, this._client = bb, this._finishSetup(bb))
        }))
      }
      _finishSetup(bb) {
        var Lb;
        if (this._client === bb) return this._window && US(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = bb.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Lb = this._crossTabPersistence) || void 0 === Lb ? void 0 : Lb.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var bb;
        const Lb = this._config.refreshIntervalMs,
          Qb = !this._config.remoteRequestsDisabled && this._document && !zQ(Lb) && Lb > 0 ? Lb : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = Qb), Qb !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), zQ(Qb) || (this._refreshIntervalMs = Qb, this._dueRefreshIntervalMs = Qb, this._scheduleNextRefresh(), (null === (bb = this._document) || void 0 === bb ? void 0 : bb.addEventListener) && (US(this._document, sb, this._onVisibilityChange), hS(Cw, (bb => {
          US(this._document, bb, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        zQ(this._refreshIntervalMs) || (zQ(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var bb, Lb;
        zQ(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (bb = this._document) || void 0 === bb || null === (Lb = bb.removeEventListener) || void 0 === Lb || Lb.call(bb, "visibilitychange", this._onVisibilityChange), hS(Cw, (bb => {
          var Lb, Qb;
          null === (Lb = this._document) || void 0 === Lb || null === (Qb = Lb.removeEventListener) || void 0 === Qb || Qb.call(Lb, bb, this._onUserInteraction, {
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
        var bb, Lb, Qb;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Hb"), this._settleReloads(this._activeReloads, "Hb"), this._client && (this._clearDebouncer(), null === (bb = this._dynamicProperties) || void 0 === bb || bb.dispose(), this._dynamicProperties = void 0, null === (Lb = this._crossTabPersistenceUnsubscribe) || void 0 === Lb || Lb.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (Qb = this._window) || void 0 === Qb || Qb.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(bb) {
        var Lb;
        return this._bootstrapState && bb in this._bootstrapState ? this._bootstrapState[bb] : null === (Lb = this._client) || void 0 === Lb ? void 0 : Lb.kv.get(bb)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var bb;
        return !zQ(null === (bb = this._client) || void 0 === bb ? void 0 : bb.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(bb) {
        this._persist((() => {
          var Lb;
          return null === (Lb = this._client) || void 0 === Lb ? void 0 : Lb.kv.set(bb)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(bb, Lb, Qb) {
        if (!this._crossTabPersistence || !bb.$enabled_feature_flags) return;
        const Yb = this._prop("$enabled_feature_flags") || {},
          Vb = bb.$enabled_feature_flags || {},
          Hb = Lb.flags || Lb.featureFlags,
          Sb = Lb.flags ? Object.entries(Lb.flags).filter((bb => {
            let [, Lb] = bb;
            return !(null == Lb ? void 0 : Lb.failed)
          })).map((bb => {
            let [Lb] = bb;
            return Lb
          })) : [],
          mb = !!Lb.errorsWhileComputingFlags && !!Lb.flags,
          Gb = mb ? Sb : Qb && !lQ(Hb) ? Object.keys(Hb || {}) : Array.from(new Set([...Object.keys(Yb), ...Object.keys(Vb)])),
          Tb = this._prop("$feature_flag_payloads") || {},
          kb = bb.$feature_flag_payloads || {},
          ib = mb || Qb ? Gb : Array.from(new Set([...Object.keys(Tb), ...Object.keys(kb)])),
          lb = !mb && !Qb,
          Nb = !!lb || Gb,
          sb = !!lb || ib,
          xb = {
            [rb]: Nb,
            [Xb]: Nb,
            [ab]: sb
          };
        bb.$feature_flag_details && (xb[fb] = Nb);
        for (const rb of [Fb, Ab, wb]) zQ(bb[rb]) || (xb[rb] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(xb)
      }
      _remove(bb) {
        this._persist((() => {
          var Lb;
          return null === (Lb = this._client) || void 0 === Lb ? void 0 : Lb.kv.remove(bb)
        }))
      }
      _persist(bb) {
        try {
          bb()
        } catch (bb) {
          this._logger.error("Failed to update feature flag persistence", bb)
        }
      }
      _rebuildEventProperties() {
        const bb = {};
        for (const Yb of [rb, ab, Fb, lb]) {
          const Lb = this._prop(Yb);
          zQ(Lb) || (bb[Yb] = Lb)
        }
        this._baseEventProperties = bb;
        const Lb = aV({}, bb),
          Qb = this._prop(Xb);
        if (Qb)
          for (const [Yb, Vb] of Object.entries(Qb)) Lb[`$feature/${Yb}`] = Vb;
        this._eventPropertiesWithFlagValues = Lb
      }
      _isCacheStale() {
        const bb = this._config.cacheTtlMs;
        if (!bb || 0 >= bb) return !1;
        const Lb = this._prop(Ab);
        return "number" != typeof Lb || Date.now() - Lb > bb
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const bb = this._config.evaluationContexts;
        return (null == bb ? void 0 : bb.length) ? bb.filter((bb => {
          const Lb = bb && "string" == typeof bb && bb.trim().length > 0;
          return Lb || this._logger.error("Invalid evaluation context found:", bb, "Expected non-empty string"), Lb
        })) : []
      }
      _getValidFlagKeys() {
        const bb = this._config.flagKeys;
        if (!zQ(bb)) return bb.filter((bb => {
          const Lb = bb && "string" == typeof bb && bb.trim().length > 0;
          return Lb || this._logger.error("Invalid flag key found:", bb, "Expected non-empty string"), Lb
        }))
      }
      initialize() {
        var bb, Lb;
        const Qb = this._config,
          Yb = null !== (bb = null === (Lb = Qb.bootstrap) || void 0 === Lb ? void 0 : Lb.featureFlags) && void 0 !== bb ? bb : {};
        if (Object.keys(Yb).length) {
          var Vb, Hb;
          const bb = null !== (Vb = null === (Hb = Qb.bootstrap) || void 0 === Hb ? void 0 : Hb.featureFlagPayloads) && void 0 !== Vb ? Vb : {},
            Lb = Object.keys(Yb).filter((bb => !zQ(Yb[bb]))).reduce(((bb, Lb) => (bb[Lb] = Yb[Lb], bb)), {}),
            Sb = Object.keys(bb).filter((bb => Lb[bb])).reduce(((Lb, Qb) => (Lb[Qb] = bb[Qb], Lb)), {});
          return this._receivedFeatureFlags({
            featureFlags: Lb,
            featureFlagPayloads: Sb
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(bb, Lb, Qb) {
        var Yb, Vb;
        const Hb = (null == Qb ? void 0 : Qb.merge) && null !== (Yb = this._prop("$enabled_feature_flags")) && void 0 !== Yb ? Yb : {},
          Sb = (null == Qb ? void 0 : Qb.merge) && null !== (Vb = this._prop("$feature_flag_payloads")) && void 0 !== Vb ? Vb : {},
          rb = aV(aV({}, Hb), bb),
          fb = aV(aV({}, Sb), Lb),
          mb = {};
        for (const [Ab, Fb] of Object.entries(rb)) mb[Ab] = {
          key: Ab,
          enabled: XH(Fb),
          variant: GH(Fb),
          reason: void 0,
          metadata: zQ(null == fb ? void 0 : fb[Ab]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: fb[Ab]
          }
        };
        this._receivedFeatureFlags({
          flags: mb
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const bb = this._prop(fb),
          Lb = this._prop(lb),
          Qb = this._prop(Nb);
        if (!Qb && !Lb) return bb || {};
        const Yb = CS({}, bb || {}),
          Vb = [...new Set([...Object.keys(Qb || {}), ...Object.keys(Lb || {})])];
        for (const rb of Vb) {
          var Hb, Sb;
          const bb = Yb[rb],
            Vb = null == Lb ? void 0 : Lb[rb],
            fb = zQ(Vb) ? null !== (Hb = null == bb ? void 0 : bb.enabled) && void 0 !== Hb && Hb : !!Vb,
            mb = zQ(Vb) ? null == bb ? void 0 : bb.variant : "string" == typeof Vb ? Vb : void 0,
            Ab = null == Qb ? void 0 : Qb[rb],
            Fb = aV(aV({}, bb), {}, {
              enabled: fb,
              variant: fb ? null != mb ? mb : null == bb ? void 0 : bb.variant : void 0
            });
          fb !== (null == bb ? void 0 : bb.enabled) && (Fb.original_enabled = null == bb ? void 0 : bb.enabled), mb !== (null == bb ? void 0 : bb.variant) && (Fb.original_variant = null == bb ? void 0 : bb.variant), Ab && (Fb.metadata = aV(aV({}, null == bb ? void 0 : bb.metadata), {}, {
            payload: Ab,
            original_payload: null == bb || null === (Sb = bb.metadata) || void 0 === Sb ? void 0 : Sb.payload
          })), Yb[rb] = Fb
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: bb,
          overriddenPayloads: Qb,
          finalDetails: Yb
        }), this._override_warning = !0), Yb
      }
      getAllFeatureFlags() {
        const bb = this.getFlagVariants(),
          Lb = this.getFlagPayloads();
        return Object.keys(bb).map((Qb => {
          const Yb = bb[Qb];
          return {
            key: Qb,
            enabled: XH(Yb),
            variant: GH(Yb),
            payload: wH(Lb[Qb])
          }
        }))
      }
      getFlagVariants() {
        const bb = this._prop(Xb),
          Lb = this._prop(lb);
        if (!Lb) return bb || {};
        const Qb = CS({}, bb || {}),
          Yb = Object.keys(Lb);
        for (let Vb = 0; Yb.length > Vb; Vb++) Qb[Yb[Vb]] = Lb[Yb[Vb]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: bb,
          overriddenFlags: Lb,
          finalFlags: Qb
        }), this._override_warning = !0), Qb
      }
      getFlagPayloads() {
        const bb = this._prop(ab),
          Lb = this._prop(Nb);
        if (!Lb) return bb || {};
        const Qb = CS({}, bb || {}),
          Yb = Object.keys(Lb);
        for (let Vb = 0; Yb.length > Vb; Vb++) Qb[Yb[Vb]] = Lb[Yb[Vb]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: bb,
          overriddenPayloads: Lb,
          finalPayloads: Qb
        }), this._override_warning = !0), Qb
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((bb => {
          try {
            bb()
          } catch (bb) {
            this._logger.error("Error while running feature flags reloading callback", bb)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((bb => {
          this._pendingReloads.add(bb), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(bb, Lb) {
        bb.forEach((bb => bb({
          status: Lb
        }))), bb.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(bb) {
        return this._reloadingHandlers.push(bb), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Lb => Lb !== bb))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(bb) {
        this.$anon_distinct_id = bb
      }
      setReloadingPaused(bb) {
        this._reloadingDisabled = bb
      }
      resetFlagCallReported() {
        this._remove(kb)
      }
      _callFlagsEndpoint(bb) {
        var Lb;
        this._clearDebouncer();
        const Qb = this._client;
        if (!Qb || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Yb = {
          token: Qb.projectToken,
          distinct_id: Qb.distinctId,
          groups: Qb.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: aV(aV(aV({}, Qb.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: Qb.library.name,
            $lib_version: Qb.library.version
          }),
          group_properties: this._prop(Gb),
          timezone: jf()
        };
        zQ(Qb.deviceId) || (Yb.$device_id = Qb.deviceId), ((null == bb ? void 0 : bb.disableFlags) || this._config.featureFlagsDisabled) && (Yb.disable_flags = !0);
        const Vb = this._getValidEvaluationEnvironments();
        Vb.length && (Yb.evaluation_contexts = Vb);
        const Hb = this._getValidFlagKeys();
        zQ(Hb) || (Yb.flag_keys = Hb);
        const Sb = this._config.onlyEvaluateSurveyFeatureFlags,
          rb = "/flags/?v=2" + (Sb ? "&only_evaluate_survey_feature_flags=true" : ""),
          fb = this._requestGeneration,
          Ab = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Ab, this._requestInFlight = !0;
        const Fb = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          wb = bb => {
            var Lb, Qb;
            const Vb = null !== (Lb = bb.json) && void 0 !== Lb ? Lb : {},
              Hb = 200 !== bb.statusCode;
            if (this._requestInFlight = !1, fb !== this._requestGeneration) return void Fb();
            if (this._trackStatusZeroReachability(bb.statusCode), Hb || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Yb.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Ab, "skipped");
            this._flagsLoadedFromRemote = !Hb;
            const rb = [];
            bb.error ? rb.push(bb.error instanceof Error && "AbortError" === bb.error.name ? "timeout" : bb.error instanceof Error ? qw : "unknown_error") : 200 !== bb.statusCode && rb.push(`api_error_${bb.statusCode}`), Vb.errorsWhileComputingFlags && rb.push("errors_while_computing_flags");
            const wb = !!(null === (Qb = Vb.quotaLimited) || void 0 === Qb ? void 0 : Qb.includes("feature_flags"));
            wb && rb.push("quota_limited"), this._set({
              [mb]: rb
            }), wb ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Yb.disable_flags || this._receivedFeatureFlags(Vb, Hb, {
              partialResponse: Sb
            }), this._settleReloads(Ab, Yb.disable_flags ? "skipped" : rb.length || !Vb.flags && !Vb.featureFlags ? "error" : "loaded"), Fb()
          },
          Xb = bb => {
            this._requestInFlight = !1, fb === this._requestGeneration ? (this._set({
              [mb]: [qw]
            }), this._logger.error("Feature flag request failed", bb), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Ab, "error"), Fb()) : Fb()
          };
        let Tb = null !== (Lb = this._config.requestMaxRetries) && void 0 !== Lb ? Lb : 1;
        const kb = () => Tb > 0 && fb === this._requestGeneration,
          ib = () => {
            if (fb !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Ab, "skipped"), void Fb();
            try {
              Qb.sendRequest(rb, {
                target: "flags",
                method: "POST",
                body: Yb,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((bb => {
                if ((bb => tw.includes(bb.statusCode) || (bb => 0 === bb.statusCode && bb.error instanceof Error && "AbortError" === bb.error.name)(bb))(bb) && kb()) return Tb--, void setTimeout(ib, 500);
                wb(bb)
              })).catch(Xb)
            } catch (bb) {
              Xb(bb)
            }
          };
        ib()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Ef(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(bb) {
        this._consecutiveStatusZeroFailures = Of(bb, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var Qb;
        if (Lb.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + bb + hw);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Yb = this.getFeatureFlagResult(bb, Lb);
        return null !== (Qb = null == Yb ? void 0 : Yb.variant) && void 0 !== Qb ? Qb : null == Yb ? void 0 : Yb.enabled
      }
      getFeatureFlagDetails(bb) {
        return this.getFlagsWithDetails()[bb]
      }
      getFeatureFlagPayload(bb) {
        const Lb = this.getFeatureFlagResult(bb, {
          send_event: !1
        });
        return null == Lb ? void 0 : Lb.payload
      }
      getFeatureFlagResult(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Lb.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + bb + hw);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Qb = this.getFlagVariants(),
          Yb = bb in Qb,
          Vb = Qb[bb],
          Hb = this.getFlagPayloads()[bb],
          Sb = String(Vb),
          rb = this._prop("$feature_flag_request_id") || void 0,
          fb = this._prop("$feature_flag_evaluated_at") || void 0;
        let mb, Ab = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Fb;
          const bb = null === (Fb = this._client) || void 0 === Fb || null === (Fb = Fb.session) || void 0 === Fb ? void 0 : Fb.sessionId,
            Lb = this._prop(ib);
          bb && bb !== Lb && (Ab = {}, mb = bb)
        }
        if (!Lb.send_event && "send_event" in Lb) mb && this._set({
          [kb]: Ab,
          [ib]: mb
        });
        else if (bb in Ab && Ab[bb].includes(Sb)) mb && this._set({
          [kb]: Ab,
          [ib]: mb
        });
        else {
          var wb, Xb, Gb, Tb, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb;
          lQ(Ab[bb]) ? Ab[bb].push(Sb) : Ab[bb] = [Sb], this._set(aV({
            [kb]: Ab
          }, mb ? {
            [ib]: mb
          } : {}));
          const Lb = this.getFeatureFlagDetails(bb),
            Qb = [...null !== (wb = this._prop("$feature_flag_errors")) && void 0 !== wb ? wb : []];
          zQ(Vb) && Qb.push("flag_missing");
          const Yb = {
            $feature_flag: bb,
            $feature_flag_response: Vb,
            $feature_flag_payload: null != Hb ? Hb : null,
            $feature_flag_request_id: rb,
            $feature_flag_evaluated_at: fb,
            $feature_flag_bootstrapped_response: null !== (Xb = null === (Gb = this._config.bootstrap) || void 0 === Gb || null === (Gb = Gb.featureFlags) || void 0 === Gb ? void 0 : Gb[bb]) && void 0 !== Xb ? Xb : null,
            $feature_flag_bootstrapped_payload: null !== (Tb = null === (ab = this._config.bootstrap) || void 0 === ab || null === (ab = ab.featureFlagPayloads) || void 0 === ab ? void 0 : ab[bb]) && void 0 !== Tb ? Tb : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          zQ(null == Lb || null === (lb = Lb.metadata) || void 0 === lb ? void 0 : lb.has_experiment) || (Yb.$feature_flag_has_experiment = Lb.metadata.has_experiment), zQ(null == Lb || null === (Nb = Lb.metadata) || void 0 === Nb ? void 0 : Nb.version) || (Yb.$feature_flag_version = Lb.metadata.version);
          const Fb = null !== (sb = null == Lb || null === (xb = Lb.reason) || void 0 === xb ? void 0 : xb.description) && void 0 !== sb ? sb : null == Lb || null === (zb = Lb.reason) || void 0 === zb ? void 0 : zb.code;
          Fb && (Yb.$feature_flag_reason = Fb), (null == Lb || null === (Pb = Lb.metadata) || void 0 === Pb ? void 0 : Pb.id) && (Yb.$feature_flag_id = Lb.metadata.id), zQ(null == Lb ? void 0 : Lb.original_variant) && zQ(null == Lb ? void 0 : Lb.original_enabled) || (Yb.$feature_flag_original_response = zQ(Lb.original_variant) ? Lb.original_enabled : Lb.original_variant), (null == Lb || null === (gb = Lb.metadata) || void 0 === gb ? void 0 : gb.original_payload) && (Yb.$feature_flag_original_payload = null == Lb || null === (Jb = Lb.metadata) || void 0 === Jb ? void 0 : Jb.original_payload), Qb.length && (Yb.$feature_flag_error = Qb.join(",")), this._captureFeatureFlagCalled(Yb)
        }
        return Yb ? {
          key: bb,
          enabled: !!Vb,
          variant: "string" == typeof Vb ? Vb : void 0,
          payload: wH(Hb)
        } : void 0
      }
      _captureFeatureFlagCalled(bb) {
        try {
          var Lb;
          null === (Lb = this._client) || void 0 === Lb || Lb.capture("$feature_flag_called", bb)
        } catch (bb) {
          this._logger.error("Failed to capture feature flag call", bb)
        }
      }
      getRemoteConfigPayload(bb, Lb) {
        this._getRemoteConfigPayload(bb, Lb)
      }
      _getRemoteConfigPayload(bb, Lb) {
        var Qb = this;
        return cQ((function*() {
          const Yb = Qb._client;
          if (!Yb) return;
          const Vb = {
              distinct_id: Yb.distinctId,
              token: Yb.projectToken,
              person_properties: {
                $lib: Yb.library.name,
                $lib_version: Yb.library.version
              }
            },
            Hb = Qb._getValidEvaluationEnvironments();
          Hb.length && (Vb.evaluation_contexts = Hb);
          const Sb = Qb._getValidFlagKeys();
          let rb;
          zQ(Sb) || (Vb.flag_keys = Sb);
          try {
            var fb;
            const Lb = null === (fb = (yield Yb.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Vb,
              compression: Qb._config.compression,
              sentAt: "body",
              timeoutMs: Qb._config.requestTimeoutMs
            })).json) || void 0 === fb ? void 0 : fb.featureFlagPayloads;
            rb = (null == Lb ? void 0 : Lb[bb]) || void 0
          } catch (bb) {
            return void Qb._logger.error("Remote config feature flag request failed", bb)
          }
          try {
            Lb(rb)
          } catch (bb) {
            Qb._logger.error("Remote config feature flag callback failed", bb)
          }
        }))()
      }
      isFeatureEnabled(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Lb.fresh && !this._flagsLoadedFromRemote) return Lb.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + bb + hw), Lb.defaultValue;
        const Qb = this.getFeatureFlag(bb, Lb);
        return zQ(Qb) ? Lb.defaultValue : !!Qb
      }
      addFeatureFlagsHandler(bb) {
        this.featureFlagEventHandlers.push(bb)
      }
      removeFeatureFlagsHandler(bb) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Lb => Lb !== bb))
      }
      receivedFeatureFlags(bb, Lb, Qb) {
        this._receivedFeatureFlags(bb, Lb, Qb)
      }
      _receivedFeatureFlags(bb, Lb, Qb) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Yb = function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Vb = arguments.length > 4 ? arguments[4] : void 0,
            Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ow;
          const Sb = ((bb, Lb) => {
              const Qb = bb.flags;
              if (Qb) {
                const Lb = Object.fromEntries(Object.keys(Qb).map((bb => {
                    var Lb;
                    return [bb, null !== (Lb = Qb[bb].variant) && void 0 !== Lb ? Lb : Qb[bb].enabled]
                  }))),
                  Yb = Object.fromEntries(Object.keys(Qb).filter((bb => Qb[bb].enabled)).filter((bb => {
                    var Lb;
                    return !zQ(null === (Lb = Qb[bb].metadata) || void 0 === Lb ? void 0 : Lb.payload)
                  })).map((bb => {
                    var Lb;
                    return [bb, null === (Lb = Qb[bb].metadata) || void 0 === Lb ? void 0 : Lb.payload]
                  })));
                return aV(aV({}, bb), {}, {
                  featureFlags: Lb,
                  featureFlagPayloads: Yb
                })
              }
              return bb.featureFlags && Lb.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), bb
            })(bb, Hb),
            mb = Sb.flags,
            Gb = Sb.featureFlags,
            Tb = Sb.featureFlagPayloads;
          if (!Gb) return;
          const kb = bb.requestId,
            ib = bb.evaluatedAt;
          if (lQ(Gb)) {
            Hb.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const bb = {};
            if (Gb)
              for (let Lb = 0; Gb.length > Lb; Lb++) bb[Gb[Lb]] = !0;
            return {
              [rb]: Gb,
              [Xb]: bb,
              [wb]: !1
            }
          }
          let lb = Gb,
            Nb = Tb,
            sb = mb;
          if (null == Vb ? void 0 : Vb.partialResponse) {
            const bb = Object.keys(lb),
              Vb = Nb || {};
            lb = aV(aV({}, Lb), lb), Nb = aV(aV({}, Qb), Vb), bb.forEach((bb => {
              bb in Vb || null == Nb || delete Nb[bb]
            })), sb = aV(aV({}, Yb), sb)
          } else if (bb.errorsWhileComputingFlags)
            if (mb) {
              const bb = new Set(Object.keys(mb).filter((bb => {
                var Lb;
                return !(null === (Lb = mb[bb]) || void 0 === Lb ? void 0 : Lb.failed)
              })));
              lb = aV(aV({}, Lb), Object.fromEntries(Object.entries(lb).filter((Lb => {
                let [Qb] = Lb;
                return bb.has(Qb)
              }))));
              const Vb = Object.fromEntries(Object.entries(Nb || {}).filter((Lb => {
                let [Qb] = Lb;
                return bb.has(Qb)
              })));
              Nb = aV(aV({}, Qb), Vb), bb.forEach((bb => {
                bb in Vb || null == Nb || delete Nb[bb]
              })), sb = aV(aV({}, Yb), Object.fromEntries(Object.entries(sb || {}).filter((Lb => {
                let [Qb] = Lb;
                return bb.has(Qb)
              }))))
            } else lb = aV(aV({}, Lb), lb), Nb = aV(aV({}, Qb), Nb), sb = aV(aV({}, Yb), sb);
          return aV(aV({
            [rb]: Object.keys(yw(lb)),
            [Xb]: lb || {},
            [ab]: Nb || {},
            [fb]: sb || {},
            [wb]: !0 === bb.minimalFlagCalledEvents
          }, kb ? {
            [Fb]: kb
          } : {}), ib ? {
            [Ab]: ib
          } : {})
        }(bb, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), Qb, this._logger);
        if (Yb)
          if (!1 === (null == Qb ? void 0 : Qb.persist)) {
            const bb = !zQ(this._client.kv.get(Xb));
            this._bootstrapState = Yb, bb || this._set(Yb)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Yb, bb, !!(null == Qb ? void 0 : Qb.partialResponse)), this._set(Yb);
        else Lb && this._fallBackToPersistedFlags();
        Lb || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Lb)
      }
      override(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: bb,
          suppressWarning: Lb
        })
      }
      overrideFeatureFlags(bb) {
        this._overrideFeatureFlags(bb)
      }
      _overrideFeatureFlags(bb) {
        if (this._client) {
          if (!1 === bb) return this._remove([lb, Nb]), this._fireFeatureFlagsCallbacks(), void Bw.info("All overrides cleared");
          if (lQ(bb)) return this._set({
            [lb]: uw(bb)
          }), this._fireFeatureFlagsCallbacks(), void Bw.info("Flag overrides set", {
            flags: bb
          });
          if (bb && "object" == typeof bb && ("flags" in bb || "payloads" in bb)) {
            var Lb;
            const Qb = bb;
            this._override_warning = Boolean(null !== (Lb = Qb.suppressWarning) && void 0 !== Lb && Lb);
            const Yb = {},
              Vb = Qb.flags,
              Hb = Qb.payloads;
            return Vb && (Yb[lb] = lQ(Vb) ? uw(Vb) : Vb), Hb && (Yb[Nb] = Hb), Object.keys(Yb).length && this._set(Yb), !1 === Vb && !1 === Hb ? this._remove([lb, Nb]) : !1 === Vb ? this._remove(lb) : !1 === Hb && this._remove(Nb), this._fireFeatureFlagsCallbacks(), !1 === Vb ? Bw.info("Flag overrides cleared") : Vb && Bw.info("Flag overrides set", {
              flags: Vb
            }), void(!1 === Hb ? Bw.info("Payload overrides cleared") : Hb && Bw.info("Payload overrides set", {
              payloads: Hb
            }))
          }
          if (bb && "object" == typeof bb) return this._set({
            [lb]: bb
          }), this._fireFeatureFlagsCallbacks(), void Bw.info("Flag overrides set", {
            flags: bb
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: bb
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(bb) {
        if (this.addFeatureFlagsHandler(bb), this._hasLoadedFlags) {
          const {
            flags: Lb,
            flagVariants: Qb
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            bb(Lb, Qb)
          } catch (bb) {
            this._logger.error("Error while running feature flags callback", bb)
          }
        }
        return () => this.removeFeatureFlagsHandler(bb)
      }
      updateEarlyAccessFeatureEnrollment(bb, Lb, Qb) {
        var Yb;
        const Vb = (this._prop("$early_access_features") || []).find((Lb => Lb.flagKey === bb)),
          Hb = {
            [`$feature_enrollment/${bb}`]: Lb
          },
          Sb = {
            $feature_flag: bb,
            $feature_enrollment: Lb,
            $set: Hb
          };
        Vb && (Sb.$early_access_feature_name = Vb.name), Qb && (Sb.$feature_enrollment_stage = Qb);
        const fb = aV(aV({}, this.getFlagVariants()), {}, {
          [bb]: Lb
        });
        null === (Yb = this._crossTabPersistence) || void 0 === Yb || Yb.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [bb],
          $enabled_feature_flags: [bb],
          $stored_person_properties: Object.keys(Hb)
        }), this._set({
          [rb]: Object.keys(yw(fb)),
          [Xb]: fb,
          [Tb]: aV(aV({}, this._prop("$stored_person_properties") || {}), Hb)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var mb;
          null === (mb = this._client) || void 0 === mb || mb.capture("$feature_enrollment_update", Sb)
        } catch (bb) {
          this._logger.error("Failed to capture early access feature enrollment", bb)
        }
      }
      getEarlyAccessFeatures(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Yb = this._prop(Sb);
        !Yb || Lb ? this._getEarlyAccessFeatures(bb, Qb) : bb(Yb)
      }
      _getEarlyAccessFeatures(bb, Lb) {
        var Qb = this;
        return cQ((function*() {
          const Yb = Qb._client;
          if (!Yb) return;
          const Vb = Lb ? `&${Lb.map((bb=>`stage=${bb}`)).join("&")}` : "";
          let Hb;
          try {
            const bb = yield Yb.sendRequest(`/api/early_access_features/?token=${Yb.projectToken}${Vb}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!bb.json) return;
            Hb = bb.json.earlyAccessFeatures, Qb._set({
              [Sb]: Hb
            })
          } catch (bb) {
            return void Qb._logger.error("Early access feature request failed", bb)
          }
          try {
            bb(Hb)
          } catch (bb) {
            Qb._logger.error("Early access feature callback failed", bb)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const bb = this.getFlags(),
          Lb = this.getFlagVariants();
        return {
          flags: bb.filter((bb => Lb[bb])),
          flagVariants: Object.keys(Lb).filter((bb => Lb[bb])).reduce(((bb, Qb) => (bb[Qb] = Lb[Qb], bb)), {})
        }
      }
      _fireFeatureFlagsCallbacks(bb) {
        this._rebuildEventProperties();
        const {
          flags: Lb,
          flagVariants: Qb
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Yb => {
          try {
            Yb(Lb, Qb, {
              errorsLoading: bb
            })
          } catch (bb) {
            this._logger.error("Error while running feature flags callback", bb)
          }
        }))
      }
      setPersonPropertiesForFlags(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(bb, Lb)
      }
      _setPersonPropertiesForFlags(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qb = this._prop("$stored_person_properties") || {},
          Yb = (null == bb ? void 0 : bb.$set) || ((null == bb ? void 0 : bb.$set_once) ? {} : bb),
          Vb = null == bb ? void 0 : bb.$set_once,
          Hb = {};
        if (Vb)
          for (const Sb in Vb)({}).hasOwnProperty.call(Vb, Sb) && (Sb in Qb || (Hb[Sb] = Vb[Sb]));
        this._set({
          [Tb]: aV(aV(aV({}, Qb), Hb), Yb)
        }), Lb && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qb = aV({}, this._prop("$stored_person_properties") || {});
        bb.forEach((bb => {
          delete Qb[bb]
        })), this._set({
          [Tb]: Qb
        }), Lb && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Tb), bb && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Qb = this._prop("$stored_group_properties") || {},
          Yb = aV({}, Qb);
        for (const Vb of Object.keys(bb)) Yb[Vb] = aV(aV({}, Qb[Vb]), bb[Vb]);
        this._set({
          [Gb]: Yb
        }), Lb && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(bb) {
        if (bb) {
          const Lb = this._prop("$stored_group_properties") || {};
          this._set({
            [Gb]: aV(aV({}, Lb), {}, {
              [bb]: {}
            })
          })
        } else this._remove(Gb)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Hb"), this._settleReloads(this._activeReloads, "Hb"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Dw = BS("[FeatureFlags]");
    var Uw = class {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(bb, Lb)
      }
      update(bb, Lb) {
        this._snapshot = ((bb, Lb) => {
          var Qb, Yb, Vb, Hb, Sb, rb, fb, mb;
          return {
            bootstrap: {
              featureFlags: null !== (Qb = null === (Yb = bb.bootstrap) || void 0 === Yb ? void 0 : Yb.featureFlags) && void 0 !== Qb ? Qb : void 0,
              featureFlagPayloads: null !== (Vb = null === (Hb = bb.bootstrap) || void 0 === Hb ? void 0 : Hb.featureFlagPayloads) && void 0 !== Vb ? Vb : void 0
            },
            remoteRequestsDisabled: Lb,
            featureFlagsDisabled: !!bb.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!bb.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!bb.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: bb.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Sb = bb.remote_config_refresh_interval_ms) && void 0 !== Sb ? Sb : 3e5,
            idleRefreshBackoff: zQ(bb.remote_config_refresh_interval_ms),
            requestTimeoutMs: bb.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (rb = bb.feature_flag_request_max_retries) && void 0 !== rb ? rb : 1),
            compression: bb.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (fb = null !== (mb = bb.evaluation_contexts) && void 0 !== mb ? mb : bb.evaluation_environments) && void 0 !== fb ? fb : [],
            flagKeys: lQ(bb.flag_keys) ? bb.flag_keys : void 0
          }
        })(bb, Lb), !bb.evaluation_environments || bb.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Dw.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), zQ(bb.flag_keys) || lQ(bb.flag_keys) || Dw.error("Invalid flag_keys found:", bb.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Zw = bb => OQ(bb) && ("RangeError" === bb.name && 0 === bb.message.indexOf("Maximum call stack size exceeded") || "InternalError" === bb.name && "too much recursion" === bb.message),
      nw = BS("[Error tracking]"),
      vw = "webkit-masked-url:",
      Rw = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      dw = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", vw],
      bX = ["__firefox__", "__gCrWeb"],
      LX = "Refusing to render web experiment since the viewer is a likely bot",
      QX = {
        icontains: (bb, Lb) => Lb.toLowerCase().indexOf(bb.toLowerCase()) > -1,
        not_icontains: (bb, Lb) => -1 === Lb.toLowerCase().indexOf(bb.toLowerCase()),
        regex: (bb, Lb) => QF(Lb, bb),
        not_regex: (bb, Lb) => !QF(Lb, bb),
        exact: (bb, Lb) => Lb === bb,
        is_not: (bb, Lb) => Lb !== bb
      },
      YX = BS("[Conversations]"),
      VX = "Conversations not available yet.";

    function HX(bb, Lb) {
      var Qb, Yb, Vb, Hb, Sb, rb, fb;
      const mb = null !== (Qb = null == bb ? void 0 : bb.flushIntervalMs) && void 0 !== Qb ? Qb : 3e3,
        Ab = null !== (Yb = null == bb ? void 0 : bb.maxBufferSize) && void 0 !== Yb ? Yb : 100,
        Fb = (null == Lb ? void 0 : Lb.consoleCapture) ? void 0 : null !== (Vb = null == bb ? void 0 : bb.maxLogsPerInterval) && void 0 !== Vb ? Vb : 1e3,
        wb = zQ(Fb) ? Math.max(Ab, 2048) : Math.max(Ab, Fb),
        Xb = aV(aV({}, function() {
          let bb = "",
            Lb = "";
          try {
            var Qb;
            const Yb = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Vb = null == Yb || null === (Qb = Yb.navigator) || void 0 === Qb ? void 0 : Qb.userAgent;
            Vb && ([bb, Lb] = nY(Vb))
          } catch (bb) {}
          return function(bb, Lb) {
            const Qb = function(bb) {
              if (bb) return {}.hasOwnProperty.call(lS, bb) ? lS[bb] : bb
            }(bb);
            return aV(aV({}, Qb ? {
              "os.name": Qb
            } : {}), Lb ? {
              "os.version": Lb
            } : {})
          }(bb, Lb)
        }()), null == bb ? void 0 : bb.resourceAttributes);
      return {
        serviceName: null !== (Hb = null !== (Sb = null == Xb ? void 0 : Xb["service.name"]) && void 0 !== Sb ? Sb : null == bb ? void 0 : bb.serviceName) && void 0 !== Hb ? Hb : null == Lb ? void 0 : Lb.serviceNameDefault,
        serviceVersion: null !== (rb = null == Xb ? void 0 : Xb["service.version"]) && void 0 !== rb ? rb : null == bb ? void 0 : bb.serviceVersion,
        environment: null !== (fb = null == Xb ? void 0 : Xb["deployment.environment"]) && void 0 !== fb ? fb : null == bb ? void 0 : bb.environment,
        resourceAttributes: Xb,
        beforeSend: null == bb ? void 0 : bb.beforeSend,
        flushIntervalMs: mb,
        maxBufferSize: Ab,
        maxQueueSize: wb,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: mb,
        maxLogsPerInterval: Fb,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const SX = ["debug", "log", "warn", "error", "info"],
      rX = bb => {
        for (; null == bb ? void 0 : bb.__rrweb_original__;) bb = bb.__rrweb_original__;
        return bb
      },
      fX = "console",
      mX = "__posthogHandledLogsRequestError",
      AX = (bb, Lb) => {
        const Qb = bb instanceof Error ? bb : new Error(Lb);
        return Qb[mX] = !0, Qb
      },
      FX = bb => !!bb && "object" == typeof bb && !0 === bb[mX];
    var wX = class {
      get _coreLogger() {
        var bb = this;
        return aV(aV({}, this._logger), {}, {
          error: function() {
            for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
            Qb.some(FX) || bb._logger.error(...Qb)
          }
        })
      }
      constructor(bb, Lb) {
        var Qb;
        this._configSource = bb, this._getSdkContext = Lb, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = BS("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var bb, Lb;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (bb = this._core) || void 0 === bb || bb.onReconnect(), null === (Lb = this._consoleCore) || void 0 === Lb || Lb.onReconnect())
        }, this._isLogsEnabled = !!(null === (Qb = bb.get()) || void 0 === Qb ? void 0 : Qb.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Yb) {
            this._window = void 0
          }
          this._window && (US(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(bb, Lb, Qb, Yb) {
        this._listenForReconnect();
        const Vb = HX(this._configSource.get(), Qb);
        return [new pS(this._createHost(bb, Lb), Vb, this._coreLogger, (() => this._getSdkContext()), (bb => bb()), void 0, Yb), Vb]
      }
      _getCore() {
        const bb = this._configSource.get();
        var Lb;
        return this._core && this._resolvedFrom === bb || (null === (Lb = this._core) || void 0 === Lb || Lb.reset(), this._resolvedFrom = bb, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (bb => {
          this._queue = bb
        }))), this._core
      }
      _getConsoleCore() {
        const bb = this._configSource.get();
        var Lb;
        return this._consoleCore && this._consoleResolvedFrom === bb || (null === (Lb = this._consoleCore) || void 0 === Lb || Lb.reset(), this._consoleResolvedFrom = bb, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (bb => {
          this._consoleQueue = bb
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, fX)), this._consoleCore
      }
      setup(bb) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = bb, this._logger = bb.logger.createLogger("[logs]"), xw(bb.kv.initialize(), (() => {
          this._disposed || this._finishSetup(bb)
        }))
      }
      _finishSetup(bb) {
        var Lb;
        this._listenForReconnect(), (null === (Lb = this._configSource.get()) || void 0 === Lb ? void 0 : Lb.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && bb.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let Qb = !1;
        const Yb = bb.onRemoteConfig((bb => {
          var Lb;
          Qb = bb.ok && !0 === (null === (Lb = bb.config.logs) || void 0 === Lb ? void 0 : Lb.captureConsoleLogs), this.onRemoteConfig(bb)
        }));
        this._disposed ? Yb.dispose() : (this._remoteConfigSubscription = Yb, Qb || this.loadIfEnabled())
      }
      dispose() {
        var bb, Lb, Qb, Yb, Vb, Hb, Sb;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (bb = this._remoteConfigSubscription) || void 0 === bb || bb.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Lb = this._window) || void 0 === Lb || Lb.removeEventListener("online", this._onReconnect), null === (Qb = this._consoleLogsDispose) || void 0 === Qb || Qb.call(this), this._consoleLogsDispose = void 0, null === (Yb = this._core) || void 0 === Yb || Yb.clearQueue(), null === (Vb = this._consoleCore) || void 0 === Vb || Vb.clearQueue(), null === (Hb = this._core) || void 0 === Hb || Hb.reset(), null === (Sb = this._consoleCore) || void 0 === Sb || Sb.reset())
      }
      onRemoteConfig(bb) {
        var Lb, Qb;
        if (this._disposed) return;
        const Yb = bb.ok ? null === (Lb = bb.config.logs) || void 0 === Lb ? void 0 : Lb.captureConsoleLogs : void 0;
        eQ(Yb) ? this._stopRecorderStartedByPersistedHint() : (null === (Qb = this._client) || void 0 === Qb || Qb.kv.set(this._configSource.captureHintKey, !!Yb), Yb ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var bb, Lb, Qb, Yb;
        this._stopConsoleRecorder(), null === (bb = this._core) || void 0 === bb || bb.clearQueue(), this._queue = [], null === (Lb = this._core) || void 0 === Lb || Lb.reset(), null === (Qb = this._consoleCore) || void 0 === Qb || Qb.clearQueue(), this._consoleQueue = [], null === (Yb = this._consoleCore) || void 0 === Yb || Yb.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(bb) {
        !this._disposed && this._client && this._getCore().captureLog(bb)
      }
      captureConsoleLog(bb) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(bb)
      }
      captureBufferedConsoleLog(bb, Lb, Qb) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(bb, {
          context: Lb,
          occurredAtMs: Qb
        })
      }
      _onOptOut() {
        var bb;
        this._stopConsoleRecorder(), null === (bb = this._consoleCore) || void 0 === bb || bb.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var bb, Lb = this;
        if (this._isRecordingConsole || !(null === (bb = this._window) || void 0 === bb ? void 0 : bb.console)) return;
        const Qb = HX(this._configSource.get()).maxBufferSize;
        let Yb = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Yb = !1
        }));
        for (const Vb of SX) {
          let Hb;
          try {
            Hb = rX(this._window.console[Vb])
          } catch (bb) {
            continue
          }
          Hb && this._consoleRecorderUnpatchers.push(Vw(this._window.console, Vb, (bb => {
            const Sb = function() {
              for (var Hb = arguments.length, Sb = new Array(Hb), rb = 0; rb < Hb; rb++) Sb[rb] = arguments[rb];
              try {
                Yb && Lb._recordConsoleEntry(Vb, Sb, Qb)
              } catch (Vb) {}
              return bb.apply(Lb._window.console, Sb)
            };
            return Sb.__rrweb_original__ = Hb, Sb
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(bb, Lb, Qb) {
        var Yb;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Lb.length)
          if (null === (Yb = this._client) || void 0 === Yb ? void 0 : Yb.canCapture) {
            if (Qb > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: bb,
                  args: Lb,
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
          for (const bb of this._consoleRecorderUnpatchers) bb();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const bb = this._consoleBuffer;
        return this._stopConsoleRecorder(), bb
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (bb, Lb) => this.captureLog({
            body: bb,
            level: "trace",
            attributes: Lb
          }),
          debug: (bb, Lb) => this.captureLog({
            body: bb,
            level: "debug",
            attributes: Lb
          }),
          info: (bb, Lb) => this.captureLog({
            body: bb,
            level: "info",
            attributes: Lb
          }),
          warn: (bb, Lb) => this.captureLog({
            body: bb,
            level: "warn",
            attributes: Lb
          }),
          error: (bb, Lb) => this.captureLog({
            body: bb,
            level: "error",
            attributes: Lb
          }),
          fatal: (bb, Lb) => this.captureLog({
            body: bb,
            level: "fatal",
            attributes: Lb
          })
        }), this._capture_logger
      }
      flushLogs(bb) {
        this._client && (bb ? this._flushViaTransport(bb) : (this._core && this._core.flush().catch((bb => this._logFlushError(bb))), this._consoleCore && this._consoleCore.flush().catch((bb => this._logFlushError(bb)))))
      }
      flush() {
        var bb = this;
        return cQ((function*() {
          var Lb, Qb;
          const Yb = null === (Lb = bb._core) || void 0 === Lb ? void 0 : Lb.flush().catch((Lb => bb._logFlushError(Lb))),
            Vb = null === (Qb = bb._consoleCore) || void 0 === Qb ? void 0 : Qb.flush().catch((Lb => bb._logFlushError(Lb)));
          yield Yb, yield Vb
        }))()
      }
      _logFlushError(bb) {
        FX(bb) || this._logger.error("PostHog logs flush failed:", bb)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const bb = this._getConsoleLoader();
        if (bb) {
          this._isLoading = !0;
          try {
            bb(((bb, Lb) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (bb || !Lb) this._logger.error("Could not load logs script", bb), this._stopConsoleRecorder();
                else {
                  const bb = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Lb.initialize(this._client), this._isLoaded = !0, bb.length > 0 && Lb.replay(this._client, bb)
                }
            }))
          } catch (bb) {
            throw this._isLoading = !1, bb
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(bb, Lb) {
        const Qb = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !Qb.canCapture
          },
          getPersistedProperty: Lb => Lb === fQ.LogsQueue ? bb() : void 0,
          setPersistedProperty(bb, Qb) {
            bb === fQ.LogsQueue && Lb(null != Qb ? Qb : [])
          },
          _sendLogsBatch: bb => this._sendLogsBatch(bb),
          getLibraryId: () => Qb.library.name,
          getLibraryVersion: () => Qb.library.version
        }
      }
      _sendLogsBatch(bb) {
        return new Promise((Lb => {
          if (Ef(this._consecutiveStatusZeroFailures, 3)) return void Lb({
            kind: "fatal",
            error: AX(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let Qb = !1;
          const Yb = bb => {
              Qb || (Qb = !0, clearTimeout(Vb), Lb(bb))
            },
            Vb = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Yb({
                kind: "retry-later",
                error: AX(void 0, "logs request timed out")
              })
            }), 9e4),
            Hb = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: bb,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((bb => {
            var Lb;
            const Qb = bb.statusCode;
            this._trackEndpointReachability(Qb, Hb), Qb >= 200 && 300 > Qb ? Yb({
              kind: "ok"
            }) : 413 === Qb ? Yb({
              kind: "too-large"
            }) : 0 !== Qb && 408 !== Qb && 429 !== Qb && 500 > Qb ? Yb({
              kind: "fatal",
              error: new Error(`logs request failed with status ${Qb}`)
            }) : 0 === Qb ? (bb.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Yb({
              kind: "retry-later",
              error: AX(bb.error, "logs request failed before receiving an HTTP response")
            })) : Yb({
              kind: "retry-later",
              error: null !== (Lb = bb.error) && void 0 !== Lb ? Lb : new Error(`logs request failed with status ${Qb}`)
            })
          }), (bb => {
            Yb({
              kind: "retry-later",
              error: bb
            })
          }))
        }))
      }
      _trackEndpointReachability(bb, Lb) {
        (0 !== bb || Lb) && (this._consecutiveStatusZeroFailures = Of(bb, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(bb) {
        this._queue.length > 0 && this._drainQueueViaTransport(bb, this._queue, this._resolvedConfig, this._client.library.name, (bb => {
          this._queue = bb
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(bb, this._consoleQueue, this._consoleResolvedConfig, fX, (bb => {
          this._consoleQueue = bb
        }))
      }
      _drainQueueViaTransport(bb, Lb, Qb, Yb, Vb) {
        if (0 === Lb.length) return;
        const Hb = Lb.map((bb => bb.record));
        Vb([]);
        const Sb = gS(Hb, PS(Qb, this._client.library.name, this._client.library.version), Yb, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Sb,
          compression: "best-available",
          transport: bb,
          timeoutMs: 6e4
        }).catch((bb => this._logFlushError(bb)))
      }
    };
    const XX = BS("[NetworkMetrics]"),
      GX = () => {
        var bb;
        return (null == nL || null === (bb = nL.performance) || void 0 === bb ? void 0 : bb.now) ? nL.performance.now() : Date.now()
      },
      TX = {
        "http:": 80,
        "https:": 443
      },
      kX = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      iX = (bb, Lb) => {
        var Qb;
        const Yb = String(Lb);
        return {
          method: String(bb).toUpperCase(),
          url: (null === (Qb = hf(Yb)) || void 0 === Qb ? void 0 : Qb.href) || Yb
        }
      },
      aX = function(bb, Lb, Qb, Yb, Vb, Hb) {
        let Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var rb, fb;
          const mb = Vb();
          if (!mb) return;
          const Ab = Qb || void 0,
            Fb = GX() - Yb,
            wb = hf(Lb.url);
          if (wb && "http:" !== wb.protocol && "https:" !== wb.protocol) return;
          const Xb = {
              url: (null == wb ? void 0 : wb.href) || Lb.url,
              method: Lb.method
            },
            Gb = NQ(mb.name) ? mb.name(Xb) : PQ(mb.name) ? mb.name : "http.client.request.duration";
          if (!Gb) return;
          const Tb = Sb && !Ab ? void 0 : ((bb, Lb) => bb ? 400 > bb ? void 0 : String(bb) : (null == Lb ? void 0 : Lb.name) || "_OTHER")(Ab, Hb),
            kb = aV(aV(aV(aV(aV({}, (bb => {
              const Lb = kX.has(bb) ? bb : "_OTHER";
              return aV({
                "http.request.method": Lb
              }, "_OTHER" === Lb && bb !== Lb ? {
                "http.request.method_original": bb
              } : {})
            })(Xb.method)), wb ? (bb => {
              return {
                "server.address": bb.hostname.startsWith("[") && bb.hostname.endsWith("]") ? bb.hostname.slice(1, -1) : bb.hostname,
                "server.port": Number(bb.port) || TX[bb.protocol],
                "url.scheme": bb.protocol.slice(0, -1),
                "url.template": (Lb = bb.pathname, Lb.split("/").map((bb => (bb => /^\d+$/.test(bb) || bb.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(bb))(bb) ? ":id" : bb)).join("/"))
              };
              var Lb
            })(wb) : {}), Ab ? {
              "http.response.status_code": Ab
            } : {}), Tb ? {
              "error.type": Tb
            } : {}), null === (rb = mb.attributes) || void 0 === rb ? void 0 : rb.call(mb, Xb, {
              status: Ab,
              durationMs: Fb
            }));
          null === (fb = bb.metrics) || void 0 === fb || fb.histogram(Gb, Fb, {
            unit: "ms",
            attributes: kb
          })
        } catch (bb) {
          XX.error("Failed to record network metric", bb)
        }
      },
      lX = () => {},
      NX = (bb, Lb) => NQ(null == nL ? void 0 : nL.fetch) ? Vw(nL, "fetch", (Qb => function() {
        for (var Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
        const Sb = GX(),
          rb = Qb.apply(this, Vb);
        if (!Lb()) return rb;
        try {
          var fb, mb, Ab;
          const [Qb, Yb] = Vb, Hb = iX(null !== (fb = null !== (mb = null == Yb ? void 0 : Yb.method) && void 0 !== mb ? mb : null == Qb ? void 0 : Qb.method) && void 0 !== fb ? fb : "GET", null !== (Ab = null == Qb ? void 0 : Qb.url) && void 0 !== Ab ? Ab : Qb);
          return rb.then((Qb => (aX(bb, Hb, null == Qb ? void 0 : Qb.status, Sb, Lb, void 0, !0), Qb)), (Qb => {
            throw aX(bb, Hb, void 0, Sb, Lb, Qb), Qb
          }))
        } catch (bb) {
          return XX.error("Failed to observe fetch", bb), rb
        }
      })) : lX,
      sX = (bb, Lb) => {
        var Qb;
        const Yb = null == nL || null === (Qb = nL.XMLHttpRequest) || void 0 === Qb ? void 0 : Qb.prototype;
        if (!Yb) return lX;
        const Vb = new WeakMap,
          Hb = Vw(Yb, "open", (bb => function() {
            for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
            try {
              (() => NA.has(this))() || Vb.set(this, iX(Qb[0], Qb[1]))
            } catch (bb) {
              XX.error("Failed to observe XHR open", bb)
            }
            return bb.apply(this, Qb)
          })),
          Sb = Vw(Yb, "send", (Qb => function() {
            let Yb;
            try {
              const Qb = Vb.get(this);
              if (Qb && Lb()) {
                const Vb = GX();
                Yb = () => {
                  this.removeEventListener("loadend", Yb), aX(bb, Qb, this.status, Vb, Lb)
                }, US(this, "loadend", Yb)
              }
            } catch (bb) {
              XX.error("Failed to observe XHR send", bb)
            }
            try {
              for (var Hb = arguments.length, Sb = new Array(Hb), rb = 0; rb < Hb; rb++) Sb[rb] = arguments[rb];
              return Qb.apply(this, Sb)
            } catch (bb) {
              throw Yb && this.removeEventListener("loadend", Yb), bb
            }
          }));
        return () => {
          Hb(), Sb()
        }
      },
      xX = new WeakMap,
      zX = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      PX = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function gX(bb) {
      if (bb) return !0 === bb ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== bb.intent,
        model: !1 !== bb.model
      }
    }

    function JX(bb, Lb) {
      return {}.hasOwnProperty.call(bb, Lb)
    }

    function eX(bb, Lb) {
      const Qb = Object.create(bb);
      return Lb && Object.defineProperty(Qb, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Lb
      }), Qb
    }

    function KX(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!PQ(bb)) return;
      const Yb = bb.trim();
      return Yb ? (Qb ? function(bb, Lb) {
        return function(bb) {
          return bb.length >= 10240 && (eH.test(bb) || function(bb) {
            const Lb = MH.exec(bb);
            if (!Lb) return !1;
            let Qb;
            try {
              Qb = decodeURIComponent(bb.slice(Lb[0].length))
            } catch (bb) {
              return !1
            }
            return oH.test(Qb.replace(/[\r\n]/g, ""))
          }(bb) || pH.test(bb) && KH.test(bb))
        }(bb) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(bb, Lb, Qb) {
          const Yb = 4 * Qb.maxStringLength;
          if (bb.length > Yb) {
            const Vb = Lb(bb.slice(0, function(bb, Lb) {
              let Qb = Lb;
              for (; Qb > 0 && !OH.test(bb[Qb - 1]);) Qb--;
              return Qb
            }(bb, Yb)));
            if (Vb.length >= 2 * Qb.maxStringLength) return Vb + Qb.truncationSuffix
          }
          return Lb(bb)
        }(bb, (bb => function(bb) {
          return rS(bb, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(bb) {
          let Lb = bb.replace(cH, " ");
          return Lb = Lb.replace(yH, JH), Lb = Lb.replace(WH, JH), Lb = Lb.replace(DH, `$1${JH}`), Lb = Lb.replace(ZH, AS), Lb = Lb.replace(UH, JH), Lb = Lb.replace(vH, `$1${JH}`), Lb = Lb.replace(RH, `$1${JH}`), Lb
        }(fS(bb)))), Lb)
      }(Yb, PX) : Yb).slice(0, Lb) : void 0
    }

    function pX(bb) {
      try {
        return sQ(bb) && !0 === bb.isError
      } catch (bb) {
        return !1
      }
    }
    const MX = {
        featureFlags: class extends Ww {
          constructor(bb) {
            const Lb = new Uw(bb.config, bb._shouldDisableFlags());
            super(Lb), this.name = NF, this._instance = bb, this._mutableConfigSource = Lb
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(bb, Lb) {
            this._mutableConfigSource.update(bb, Lb), this._onConfigUpdated()
          }
        }
      },
      oX = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var bb;
            return !!(null === (bb = this._lazyLoadedSessionRecording) || void 0 === bb ? void 0 : bb.isStarted)
          }
          get status() {
            var bb, Lb;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (bb = null === (Lb = this._lazyLoadedSessionRecording) || void 0 === Lb ? void 0 : Lb.status) && void 0 !== bb ? bb : this._recordingStatus
          }
          constructor(bb) {
            if (this._instance = bb, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = Fw, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var bb, Lb;
                if (!(null == dL ? void 0 : dL.visibilityState) || "visible" === dL.visibilityState) return !0;
                const Qb = null == nL || null === (bb = nL.performance) || void 0 === bb || null === (Lb = bb.getEntriesByType) || void 0 === Lb ? void 0 : Lb.call(bb, "visibility-state");
                return !(null == Qb ? void 0 : Qb.length) || Qb.some((bb => "visible" === bb.name))
              })(), this._onVisibilityChange = () => {
                var bb, Lb;
                "visible" === (null == dL ? void 0 : dL.visibilityState) && (this._documentWasEverVisible = !0, null === (bb = this._lazyLoadedSessionRecording) || void 0 === bb || null === (Lb = bb.setDocumentWasEverVisible) || void 0 === Lb || Lb.call(bb, !0))
              }, !this._instance.sessionManager) throw Xw.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == dL ? void 0 : dL.addEventListener) && US(dL, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: bb = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Lb;
            this._sessionRecordingDisposed = !0, null == dL || null === (Lb = dL.removeEventListener) || void 0 === Lb || Lb.call(dL, "visibilitychange", this._onVisibilityChange), bb ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var bb;
            const Lb = !!(null === (bb = this._instance.get_property("$session_recording_remote_config")) || void 0 === bb ? void 0 : bb.enabled),
              Qb = !this._config.disable_session_recording,
              Yb = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return nL && Lb && Qb && !Yb
          }
          startIfEnabledOrStop(bb) {
            var Lb;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Lb = this._lazyLoadedSessionRecording) || void 0 === Lb ? void 0 : Lb.isStarted)) return;
            const Qb = !zQ(Object.assign) && !zQ(Array.from);
            this._isRecordingEnabled && Qb ? (this._lazyLoadAndStart(bb), Xw.info("starting")) : (this._recordingStatus = Fw, this.stopRecording())
          }
          _lazyLoadAndStart(bb) {
            var Lb, Qb;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = ww), (null == rQ || null === (Lb = rQ.__PosthogExtensions__) || void 0 === Lb || null === (Lb = Lb.rrweb) || void 0 === Lb ? void 0 : Lb.record) && (null === (Qb = rQ.__PosthogExtensions__) || void 0 === Qb ? void 0 : Qb.initSessionRecording)) this._onScriptLoaded(bb);
              else {
                var Yb, Vb;
                const Lb = this._instance.sessionManager;
                null === (Yb = rQ.__PosthogExtensions__) || void 0 === Yb || null === (Vb = Yb.loadExternalDependency) || void 0 === Vb || Vb.call(Yb, this._instance, this._scriptName, (Qb => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Lb) return Qb ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Xw.error("could not load recorder", Qb)) : void this._onScriptLoaded(bb);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var bb, Lb;
            null === (bb = this._persistFlagsOnSessionListener) || void 0 === bb || bb.call(this), this._persistFlagsOnSessionListener = void 0, null === (Lb = this._lazyLoadedSessionRecording) || void 0 === Lb || Lb.stop()
          }
          _discardRecording() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Lb, Qb;
            null === (Lb = this._persistFlagsOnSessionListener) || void 0 === Lb || Lb.call(this), this._persistFlagsOnSessionListener = void 0, null === (Qb = this._lazyLoadedSessionRecording) || void 0 === Qb || Qb.discard({
              discardProducerEvents: bb
            })
          }
          _resetSampling() {
            var bb, Lb;
            null === (bb = this._persistence) || void 0 === bb || bb.unregister("$session_is_sampled"), null === (Lb = this._persistence) || void 0 === Lb || Lb.unregister("$replay_sample_rate")
          }
          _validateSampleRate(bb, Lb) {
            if (eQ(bb)) return null;
            const Qb = KQ(bb) ? bb : parseFloat(bb);
            return "number" != typeof(Yb = Qb) || !Number.isFinite(Yb) || 0 > Yb || Yb > 1 ? (Xw.warn(`${Lb} must be between 0 and 1. Ignoring invalid value:`, bb), null) : Qb;
            var Yb
          }
          _persistRemoteConfig(bb) {
            if (this._persistence) {
              var Lb, Qb;
              const Yb = this._persistence,
                Vb = () => {
                  var Lb;
                  const Qb = !1 === bb.sessionRecording ? void 0 : bb.sessionRecording,
                    Vb = this._validateSampleRate(null === (Lb = this._config.session_recording) || void 0 === Lb ? void 0 : Lb.sampleRate, "session_recording.sampleRate"),
                    Hb = this._validateSampleRate(null == Qb ? void 0 : Qb.sampleRate, "remote config sampleRate"),
                    Sb = null != Vb ? Vb : Hb;
                  eQ(Sb) && this._resetSampling();
                  const rb = null == Qb ? void 0 : Qb.minimumDurationMilliseconds;
                  Yb.register({
                    [yb]: aV(aV({
                      cache_timestamp: Date.now(),
                      enabled: !!Qb
                    }, Qb), {}, {
                      networkPayloadCapture: aV({
                        capturePerformance: bb.capturePerformance
                      }, null == Qb ? void 0 : Qb.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == Qb ? void 0 : Qb.recordCanvas,
                        fps: null == Qb ? void 0 : Qb.canvasFps,
                        quality: null == Qb ? void 0 : Qb.canvasQuality
                      },
                      sampleRate: Sb,
                      minimumDurationMilliseconds: zQ(rb) ? null : rb,
                      endpoint: null == Qb ? void 0 : Qb.endpoint,
                      triggerMatchType: null == Qb ? void 0 : Qb.triggerMatchType,
                      masking: null == Qb ? void 0 : Qb.masking,
                      urlTriggers: null == Qb ? void 0 : Qb.urlTriggers,
                      version: null == Qb ? void 0 : Qb.version,
                      triggerGroups: null == Qb ? void 0 : Qb.triggerGroups
                    })
                  })
                };
              Vb(), null === (Lb = this._persistFlagsOnSessionListener) || void 0 === Lb || Lb.call(this), this._persistFlagsOnSessionListener = null === (Qb = this._instance.sessionManager) || void 0 === Qb ? void 0 : Qb.onSessionId(Vb)
            }
          }
          onRemoteConfig(bb) {
            const Lb = bb.ok ? bb.config : void 0;
            return Lb && "sessionRecording" in Lb ? !1 === Lb.sessionRecording ? (this._persistRemoteConfig(Lb), void this._discardRecording()) : (this._persistRemoteConfig(Lb), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [ML]: !0
            }), Xw.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var Qb;
            (null === (Qb = this._lazyLoadedSessionRecording) || void 0 === Qb ? void 0 : Qb.log) ? this._lazyLoadedSessionRecording.log(bb, Lb): Xw.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var bb, Lb;
            const Qb = null === (bb = this._instance) || void 0 === bb || null === (bb = bb.persistence) || void 0 === bb ? void 0 : bb.get_property(yb);
            return (null == Qb || null === (Lb = Qb.scriptConfig) || void 0 === Lb ? void 0 : Lb.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const bb = this._instance.get_property(yb);
            if (!bb) return !1;
            let Lb;
            try {
              Lb = "object" == typeof bb ? bb : JSON.parse(bb)
            } catch (bb) {
              return Xw.warn("persisted remote config for session recording is invalid and will be ignored", bb), !1
            }
            return !eQ(Lb.cache_timestamp) && 36e5 >= Date.now() - Lb.cache_timestamp
          }
          _onScriptLoaded(bb) {
            var Lb, Qb, Yb;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Lb = rQ.__PosthogExtensions__) || void 0 === Lb ? void 0 : Lb.initSessionRecording)) return Xw.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [pL]: !0
              });
              var Vb;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Vb = rQ.__PosthogExtensions__) || void 0 === Vb ? void 0 : Vb.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Xw.info("persisted remote config is stale, requesting fresh config before starting"), void new tm(this._instance).load()
              }
              this._recordingStatus = ww, null === (Qb = (Yb = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === Qb || Qb.call(Yb, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(bb)
            } else this._recordingStatus = Fw
          }
          onRRwebEmit(bb) {
            var Lb, Qb;
            null === (Lb = this._lazyLoadedSessionRecording) || void 0 === Lb || null === (Qb = Lb.onRRwebEmit) || void 0 === Qb || Qb.call(Lb, bb)
          }
          overrideLinkedFlag() {
            var bb, Lb;
            this._lazyLoadedSessionRecording || null === (Lb = this._persistence) || void 0 === Lb || Lb.register({
              $replay_override_linked_flag: !0
            }), null === (bb = this._lazyLoadedSessionRecording) || void 0 === bb || bb.overrideLinkedFlag()
          }
          overrideSampling() {
            var bb, Lb;
            this._lazyLoadedSessionRecording || null === (Lb = this._persistence) || void 0 === Lb || Lb.register({
              $replay_override_sampling: !0
            }), null === (bb = this._lazyLoadedSessionRecording) || void 0 === bb || bb.overrideSampling()
          }
          overrideTrigger(bb) {
            var Lb, Qb;
            this._lazyLoadedSessionRecording || null === (Qb = this._persistence) || void 0 === Qb || Qb.register({
              ["url" === bb ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Lb = this._lazyLoadedSessionRecording) || void 0 === Lb || Lb.overrideTrigger(bb)
          }
          get sdkDebugProperties() {
            var bb;
            const Lb = {};
            for (const Yb of Gw) {
              var Qb;
              const bb = null === (Qb = this._instance.sessionPersistence) || void 0 === Qb ? void 0 : Qb.get_property(Yb);
              zQ(bb) || (Lb[Yb] = bb)
            }
            return aV(aV({}, Lb), (null === (bb = this._lazyLoadedSessionRecording) || void 0 === bb ? void 0 : bb.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(bb, Lb) {
            var Qb;
            return !!(null === (Qb = this._lazyLoadedSessionRecording) || void 0 === Qb ? void 0 : Qb.tryAddCustomEvent(bb, Lb))
          }
          flushBeforeIdentityReset() {
            var bb, Lb;
            null === (bb = this._lazyLoadedSessionRecording) || void 0 === bb || null === (Lb = bb.flushBeforeIdentityReset) || void 0 === Lb || Lb.call(bb)
          }
        }
      },
      jX = {
        autocapture: class extends dF {
          constructor(bb) {
            super(new bw(bb)), this.instance = bb
          }
        },
        historyAutocapture: class {
          constructor(bb) {
            this._isFlushingPageview = !1, this._instance = bb, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const bb = this._getCaptureOptions();
            return !!(bb.path || bb.search || this._shouldCaptureHashChanges(bb))
          }
          startIfEnabled() {
            this.isEnabled && (OS.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, OS.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            nL && nL.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(bb) {
            var Lb;
            if (!nL || (null === (Lb = nL.history[bb]) || void 0 === Lb ? void 0 : Lb.__posthog_wrapped__)) return;
            const Qb = this;
            Vw(nL.history, bb, (Lb => function(Yb, Vb, Hb) {
              var Sb;
              Qb._isUrlChanging(Hb) && Qb._flushPendingPageview(), Lb.call(this, Yb, Vb, Hb), Qb._capturePageview(bb, !Qb._isFlushingPageview && "popstate" !== (null == nL || null === (Sb = nL.event) || void 0 === Sb ? void 0 : Sb.type))
            }))
          }
          _getCurrentLocation() {
            const bb = null == nL ? void 0 : nL.location;
            if (null == bb ? void 0 : bb.pathname) return {
              pathname: bb.pathname,
              search: bb.search,
              hash: bb.hash
            }
          }
          _getCaptureOptions() {
            const bb = this._instance.config.capture_pageview;
            return "history_change" === bb ? {
              path: !0
            } : sQ(bb) ? bb : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(bb) {
            const Lb = this._getCaptureOptions(),
              Qb = this._lastLocation;
            return !(!Qb || !(Lb.path && bb.pathname !== Qb.pathname || Lb.search && bb.search !== Qb.search || this._shouldCaptureHashChanges(Lb) && bb.hash !== Qb.hash))
          }
          _capturePageview(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Lb || this._flushPendingPageview();
              const Qb = this._getCurrentLocation();
              if (!Qb) return;
              if (this._hasLocationChanged(Qb)) {
                const Qb = () => this._instance.capture(WL, {
                  navigation_type: bb
                });
                Lb ? (this._pendingPageview = Qb, Promise.resolve().then((() => this._flushPendingPageview()))) : Qb()
              }
              this._lastLocation = Qb
            } catch (Lb) {
              OS.error(`Error capturing ${bb} pageview`, Lb)
            }
          }
          _isUrlChanging(bb) {
            var Lb, Qb;
            return !(eQ(bb) || !nL) && (null === (Lb = hf(String(bb))) || void 0 === Lb ? void 0 : Lb.href) !== (null === (Qb = nL.location) || void 0 === Qb ? void 0 : Qb.href)
          }
          _flushPendingPageview() {
            const bb = this._pendingPageview;
            if (bb) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                bb()
              } catch (bb) {
                OS.error("Error capturing deferred pageview", bb)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const bb = () => {
              this._capturePageview("popstate")
            };
            US(nL, "popstate", bb), this._popstateListener = () => {
              nL && nL.removeEventListener("popstate", bb)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const bb = () => {
              this._capturePageview("hashchange")
            };
            US(nL, "hashchange", bb), this._hashchangeListener = () => {
              nL && nL.removeEventListener("hashchange", bb)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(bb) {
            var Lb;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = bb, this._enabledServerSide = !!(null === (Lb = this.instance.persistence) || void 0 === Lb ? void 0 : Lb.props[Eb]), this.rageclicks = new UF(bb.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let bb = 5e3;
            return sQ(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (bb = this._config.capture_heatmaps.flush_interval_milliseconds), bb
          }
          get isEnabled() {
            return eQ(this._config.capture_heatmaps) ? eQ(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Tw.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var bb;
              clearInterval(null !== (bb = this._flushInterval) && void 0 !== bb ? bb : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(bb) {
            if (!bb.ok) return;
            const Lb = bb.config;
            if (!("heatmaps" in Lb)) return;
            const Qb = !!Lb.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Eb]: Qb
            }), this._enabledServerSide = Qb, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const bb = this._buffer;
            return this._buffer = void 0, bb
          }
          _onDeadClick(bb) {
            kw(bb.originalEvent) && this._onClick(bb.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == dL ? void 0 : dL.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            nL && dL && (this._flushHandler = this._flush.bind(this), US(nL, yL, this._flushHandler), this._onClickHandler = bb => this._onClick(bb || (null == nL ? void 0 : nL.event)), US(dL, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = bb => this._onMouseMove(bb || (null == nL ? void 0 : nL.event)), US(dL, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new sf(this.instance, lf, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), US(dL, sb, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var bb;
            nL && dL && (this._flushHandler && nL.removeEventListener(yL, this._flushHandler), this._onClickHandler && dL.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && dL.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && dL.removeEventListener(sb, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (bb = this._deadClicksCapture) || void 0 === bb || bb.stop(), this._initialized = !1)
          }
          _getProperties(bb, Lb) {
            const Qb = this.instance.scrollManager.scrollY(),
              Yb = this.instance.scrollManager.scrollX(),
              Vb = this.instance.scrollManager.scrollElement(),
              Hb = function(bb, Lb, Qb) {
                let Yb = bb;
                for (; Yb && er(Yb) && !Kr(Yb, "body");) {
                  if (Yb === Qb) return !1;
                  let rb;
                  try {
                    var Vb, Hb, Sb;
                    rb = null === (Vb = null !== (Hb = null === (Sb = Yb.ownerDocument) || void 0 === Sb ? void 0 : Sb.defaultView) && void 0 !== Hb ? Hb : nL) || void 0 === Vb ? void 0 : Vb.getComputedStyle(Yb).position
                  } catch (bb) {
                    return !1
                  }
                  if (wQ(Lb, rb)) return !0;
                  Yb = qr(Yb)
                }
                return !1
              }(Br(bb), ["fixed", "sticky"], Vb);
            return {
              x: bb.clientX + (Hb ? 0 : Yb),
              y: bb.clientY + (Hb ? 0 : Qb),
              target_fixed: Hb,
              type: Lb
            }
          }
          _onClick(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var Qb;
            if (Jr(bb.target) || !kw(bb)) return;
            const Yb = this._getProperties(bb, Lb);
            (null === (Qb = this.rageclicks) || void 0 === Qb ? void 0 : Qb.isRageClick(bb.clientX, bb.clientY, (new Date).getTime())) && bf(Br(bb), this.instance.config.rageclick) && this._capture(aV(aV({}, Yb), {}, {
              type: "rageclick"
            })), this._capture(Yb)
          }
          _onMouseMove(bb) {
            !Jr(bb.target) && kw(bb) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(bb, "mousemove"))
            }), 500))
          }
          _capture(bb) {
            if (!nL) return;
            const Lb = this._config.disable_capture_url_hashes ? AV(nL.location.href) : nL.location.href,
              Qb = this._config.custom_personal_data_properties,
              Yb = this._config.mask_personal_data_properties ? [...uf, ...Qb || []] : [],
              Vb = Cf(Lb, Yb, Wf);
            this._buffer = this._buffer || {}, this._buffer[Vb] || (this._buffer[Vb] = []), this._buffer[Vb].push(bb)
          }
          _flush() {
            this._buffer && !xQ(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: sf,
        webVitalsAutocapture: class {
          constructor(bb) {
            var Lb;
            this._instance = bb, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", aV({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((bb, Lb) => aV(aV({}, bb), {}, {
                [`$web_vitals_${Lb.name}_event`]: aV({}, Lb),
                [`$web_vitals_${Lb.name}_value`]: Lb.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = bb => {
              var Lb;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, eQ(null == bb ? void 0 : bb.name) || eQ(null == bb ? void 0 : bb.value)) return void Sw.error("Invalid metric received", bb);
              const Qb = "string" == typeof bb.navigationURL ? bb.navigationURL : void 0,
                Yb = this._maskedURL(Qb);
              if (zQ(Yb)) return;
              const Vb = KQ(bb.navigationId) || "string" == typeof bb.navigationId ? `navigation:${bb.navigationId}` : `url:${Yb}`;
              if (this._maxAllowedValue && bb.value >= this._maxAllowedValue) return void Sw.error("Ignoring metric with value >= " + this._maxAllowedValue, bb);
              this._buffer.navigationKey !== Vb && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), zQ(this._buffer.navigationKey) && (this._buffer.navigationKey = Vb, this._buffer.url = Yb), this._buffer.firstMetricTimestamp = zQ(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Hb = null === (Lb = this._instance.sessionManager) || void 0 === Lb ? void 0 : Lb.checkAndGetSessionAndWindowId(!0),
                Sb = aV(aV(aV({}, bb), Qb ? {
                  navigationURL: Yb
                } : {}), {}, {
                  $current_url: Yb,
                  timestamp: Date.now()
                });
              if (delete Sb.entries, sQ(bb.attribution) && this.attributionMetrics.indexOf(bb.name) > -1) {
                const Lb = {};
                for (const Qb of Aw) {
                  const Yb = "url" === Qb && "string" == typeof bb.attribution[Qb] ? this._maskedURL(bb.attribution[Qb]) : bb.attribution[Qb];
                  zQ(Yb) || (Lb[Qb] = Yb)
                }
                Sb.attribution = Lb
              } else delete Sb.attribution;
              zQ(Hb) || (Sb.$session_id = Hb.sessionId, Sb.$window_id = Hb.windowId), this._buffer.metrics.push(Sb), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let bb, Lb, Qb, Yb, Vb = !1;
              const Hb = rQ.__PosthogExtensions__,
                Sb = null == Hb ? void 0 : Hb.postHogWebVitalsCallbacksByFlavor,
                rb = (null == Sb ? void 0 : Sb[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && zQ(Sb) ? null == Hb ? void 0 : Hb.postHogWebVitalsCallbacks : void 0);
              if (!zQ(rb)) {
                const Hb = rb.withoutAttribution,
                  Sb = this.attributionMetrics;
                Vb = !zQ(Hb), bb = Sb.indexOf("LCP") > -1 ? rb.onLCP : (null == Hb ? void 0 : Hb.onLCP) || rb.onLCP, Lb = Sb.indexOf("CLS") > -1 ? rb.onCLS : (null == Hb ? void 0 : Hb.onCLS) || rb.onCLS, Qb = Sb.indexOf("FCP") > -1 ? rb.onFCP : (null == Hb ? void 0 : Hb.onFCP) || rb.onFCP, Yb = Sb.indexOf("INP") > -1 ? rb.onINP : (null == Hb ? void 0 : Hb.onINP) || rb.onINP
              }
              if (!(bb && Lb && Qb && Yb)) return void Sw.error("web vitals callbacks not loaded - not starting");
              const fb = {
                  reportSoftNavs: this.useSoftNavs
                },
                mb = Vb && this.attributionMetrics.indexOf("INP") > -1 ? aV(aV({}, fb), {}, {
                  includeProcessedEventEntries: !1
                }) : fb;
              this.allowedMetrics.indexOf("LCP") > -1 && bb(this._addToBuffer.bind(this), fb), this.allowedMetrics.indexOf("CLS") > -1 && Lb(this._addToBuffer.bind(this), fb), this.allowedMetrics.indexOf("FCP") > -1 && Qb(this._addToBuffer.bind(this), fb), this.allowedMetrics.indexOf("INP") > -1 && Yb(this._addToBuffer.bind(this), mb), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Lb = this._instance.persistence) || void 0 === Lb ? void 0 : Lb.props[tb]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var bb, Lb;
            const Qb = sQ(this._perfConfig) ? null === (bb = this._perfConfig) || void 0 === bb ? void 0 : bb.web_vitals_allowed_metrics : void 0;
            return eQ(Qb) ? (null === (Lb = this._instance.persistence) || void 0 === Lb ? void 0 : Lb.props.$web_vitals_allowed_metrics) || fw : Qb
          }
          get flushToCaptureTimeoutMs() {
            return (sQ(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const bb = sQ(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return MQ(bb) ? bb ? fw : [] : lQ(bb) ? bb : mw
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const bb = sQ(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != bb && bb
          }
          get _maxAllowedValue() {
            const bb = sQ(this._perfConfig) && KQ(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : rw;
            return bb > 0 && 6e4 >= bb ? rw : bb
          }
          get isEnabled() {
            const bb = null == bQ ? void 0 : bQ.protocol;
            if ("http:" !== bb && "https:" !== bb) return Sw.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Lb = sQ(this._perfConfig) ? this._perfConfig.web_vitals : MQ(this._perfConfig) ? this._perfConfig : void 0;
            return MQ(Lb) ? Lb : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Sw.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(bb) {
            if (!bb.ok) return;
            const Lb = bb.config;
            if (!("capturePerformance" in Lb)) return;
            const Qb = sQ(Lb.capturePerformance) && !!Lb.capturePerformance.web_vitals,
              Yb = sQ(Lb.capturePerformance) ? Lb.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [tb]: Qb
            }), this._instance.persistence.register({
              [cb]: Yb
            })), this._enabledServerSide = Qb, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(bb) {
            var Lb;
            const Qb = rQ.__PosthogExtensions__,
              Yb = this._callbackFlavor,
              Vb = null == Qb ? void 0 : Qb.postHogWebVitalsCallbacksByFlavor;
            (null == Vb ? void 0 : Vb[Yb]) || "web-vitals" === Yb && zQ(Vb) && (null == Qb ? void 0 : Qb.postHogWebVitalsCallbacks) ? bb() : null == Qb || null === (Lb = Qb.loadExternalDependency) || void 0 === Lb || Lb.call(Qb, this._instance, Yb, (Lb => {
              Lb ? Sw.error("failed to load script", Lb) : bb()
            }))
          }
          _maskedURL(bb) {
            const Lb = bb || (null == nL ? void 0 : nL.location.href);
            if (!Lb) return void Sw.error("Could not determine current URL");
            const Qb = this._instance.config.disable_capture_url_hashes ? AV(Lb) : Lb,
              Yb = this._instance.config.custom_personal_data_properties,
              Vb = this._instance.config.mask_personal_data_properties ? [...uf, ...Yb || []] : [];
            return Cf(Qb, Vb, Wf)
          }
        }
      },
      IX = {
        exceptionObserver: class {
          constructor(bb) {
            var Lb;
            this._startCapturing = () => {
              var bb;
              if (!nL || !this.isEnabled || !(null === (bb = rQ.__PosthogExtensions__) || void 0 === bb ? void 0 : bb.errorWrappingFunctions)) return;
              const Lb = rQ.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                Qb = rQ.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Yb = rQ.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Lb(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = Qb(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Yb(this.captureException.bind(this)))
              } catch (bb) {
                Lw.error("failed to start", bb), this._stopCapturing()
              }
            }, this._instance = bb, this._remoteEnabled = !!(null === (Lb = this._instance.persistence) || void 0 === Lb ? void 0 : Lb.props[Ob]), this._rateLimiter = new ZQ(aV(aV({}, function() {
              let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Lb, Qb, Yb, Vb;
              return {
                refillRate: null !== (Lb = null !== (Qb = bb.exceptionRateLimiterRefillRate) && void 0 !== Qb ? Qb : bb.__exceptionRateLimiterRefillRate) && void 0 !== Lb ? Lb : 1,
                bucketSize: null !== (Yb = null !== (Vb = bb.exceptionRateLimiterBucketSize) && void 0 !== Vb ? Vb : bb.__exceptionRateLimiterBucketSize) && void 0 !== Yb ? Yb : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Lw
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const bb = this._instance.config.capture_exceptions;
            let Lb = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return sQ(bb) ? Lb = aV(aV({}, Lb), bb) : (zQ(bb) ? this._remoteEnabled : bb) && (Lb = aV(aV({}, Lb), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Lb
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Lw.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(bb) {
            var Lb, Qb, Yb;
            (null === (Lb = rQ.__PosthogExtensions__) || void 0 === Lb ? void 0 : Lb.errorWrappingFunctions) ? bb(): null === (Qb = rQ.__PosthogExtensions__) || void 0 === Qb || null === (Yb = Qb.loadExternalDependency) || void 0 === Yb || Yb.call(Qb, this._instance, "exception-autocapture", (Lb => {
              if (Lb) return Lw.error("failed to load script", Lb);
              bb()
            }))
          }
          _stopCapturing() {
            var bb, Lb, Qb;
            null === (bb = this._unwrapOnError) || void 0 === bb || bb.call(this), this._unwrapOnError = void 0, null === (Lb = this._unwrapUnhandledRejection) || void 0 === Lb || Lb.call(this), this._unwrapUnhandledRejection = void 0, null === (Qb = this._unwrapConsoleError) || void 0 === Qb || Qb.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(bb) {
            if (!bb.ok) return;
            const Lb = bb.config;
            "autocaptureExceptions" in Lb && (this._remoteEnabled = !!Lb.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Ob]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(bb) {
            try {
              var Lb, Qb, Yb;
              const Vb = null !== (Lb = null == bb || null === (Qb = bb.$exception_list) || void 0 === Qb || null === (Qb = Qb[0]) || void 0 === Qb ? void 0 : Qb.type) && void 0 !== Lb ? Lb : "Exception";
              if (this._rateLimiter.consumeRateLimit(Vb)) return void Lw.info("Skipping exception capture because of client rate limiting.", {
                exception: Vb
              });
              null === (Yb = this._instance.exceptions) || void 0 === Yb || Yb.sendExceptionEvent(bb)
            } catch (bb) {}
          }
        },
        exceptions: class {
          constructor(bb) {
            var Lb, Qb;
            this._suppressionRules = [], this._errorPropertiesBuilder = new gV([new UV, new VH, new nV, new ZV, new QH, new LH, new RV, new YH], function(bb) {
              for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
              return function(Lb) {
                let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Vb = [],
                  Hb = Lb.split("\n"),
                  Sb = Math.min(Hb.length, Yb + 1e3),
                  rb = [];
                for (let Ab = Yb; Sb > Ab; Ab++) {
                  const Lb = Hb[Ab];
                  if (Lb.length > 1024) continue;
                  const Yb = tV.test(Lb) ? Lb.replace(tV, "$1") : Lb;
                  if (!Yb.match(/\S*Error: /)) {
                    for (const Lb of Qb) {
                      const Qb = Lb(Yb, bb);
                      if (Qb) {
                        Vb.push(Qb);
                        const bb = qV(Vb);
                        if (bb) {
                          for (let Lb = rb.length - 1; Lb >= 0; Lb--) {
                            const Qb = rb[Lb];
                            if (bb.start >= Qb.start + Qb.length) break;
                            rb.pop()
                          }
                          rb.push(bb)
                        }
                        break
                      }
                    }
                    if (WV(Vb, rb) >= 50) break
                  }
                }
                const fb = [...rb].sort(((bb, Lb) => Lb.start - bb.start)),
                  mb = fb[fb.length - 1];
                if (mb) {
                  const bb = cV(Vb, mb);
                  Vb.splice(mb.start - bb, bb);
                  for (const Lb of fb) Lb.start -= bb
                }
                for (const bb of fb) uV(Vb, bb);
                return rb.some((bb => 0 === bb.start && Vb.length === bb.length)) && function(bb) {
                    const Lb = bb.map((bb => `${bb.function}|${bb.filename}|${bb.lineno}|${bb.colno}|${bb.module}`));
                    let Qb = 0;
                    for (let Yb = 1; Lb.length > Yb; Yb++) DV(Lb, Yb, Qb) && (Qb = Yb);
                    bb.push(...bb.splice(0, Qb))
                  }(Vb),
                  function(bb) {
                    if (!bb.length) return [];
                    const Lb = Array.from(bb);
                    return Lb.reverse(), Lb.slice(0, 50).map((bb => {
                      return aV(aV({}, bb), {}, {
                        filename: bb.filename || (Qb = Lb, Qb[Qb.length - 1] || {}).filename,
                        function: bb.function || "?"
                      });
                      var Qb
                    }))
                  }(Vb)
              }
            }("web:javascript", EV, hV)), this._instance = bb, this._suppressionRules = null !== (Lb = null === (Qb = this._instance.persistence) || void 0 === Qb ? void 0 : Qb.get_property("$error_tracking_suppression_rules")) && void 0 !== Lb ? Lb : [], this._exceptionStepsConfig = mH(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new AH(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = mH(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(bb) {
            var Lb, Qb, Yb;
            if (!bb.ok) return;
            const Vb = bb.config;
            if (!("errorTracking" in Vb)) return;
            const Hb = null !== (Lb = null === (Qb = Vb.errorTracking) || void 0 === Qb ? void 0 : Qb.suppressionRules) && void 0 !== Lb ? Lb : [],
              Sb = null === (Yb = Vb.errorTracking) || void 0 === Yb ? void 0 : Yb.captureExtensionExceptions;
            this._suppressionRules = Hb, this._instance.persistence && this._instance.persistence.register({
              [Bb]: this._suppressionRules,
              [hb]: Sb
            })
          }
          get _captureExtensionExceptions() {
            var bb;
            const Lb = !!this._instance.get_property(hb),
              Qb = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (bb = null != Qb ? Qb : Lb) && void 0 !== bb && bb
          }
          buildProperties(bb, Lb) {
            return this._errorPropertiesBuilder.buildFromUnknown(bb, {
              syntheticException: null == Lb ? void 0 : Lb.syntheticException,
              mechanism: {
                handled: null == Lb ? void 0 : Lb.handled
              }
            })
          }
          addExceptionStep(bb, Lb) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!PQ(bb) || 0 === bb.trim().length) return void nw.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: Qb,
                droppedKeys: Yb
              } = function(bb) {
                if (!bb) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Lb = [];
                return {
                  sanitizedProperties: Object.keys(bb).reduce(((Qb, Yb) => rH.has(Yb) ? (Lb.push(Yb), Qb) : (Qb[Yb] = bb[Yb], Qb)), {}),
                  droppedKeys: Lb
                }
              }(this._coerceExceptionStepProperties(Lb));
              Yb.length > 0 && nw.warn("Ignoring reserved exception step fields", {
                droppedKeys: Yb
              }), this._exceptionStepsBuffer.add(aV({
                [HH]: bb,
                [SH]: (new Date).toISOString()
              }, Qb))
            } catch (bb) {
              nw.error("Failed to add exception step. Ignoring breadcrumb.", bb)
            }
          }
          sendExceptionEvent(bb) {
            try {
              const Lb = bb.$exception_list;
              if (this._isExceptionList(Lb)) {
                if (this._matchesSuppressionRule(Lb)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void nw.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Lb)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void nw.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Lb)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void nw.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Lb)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void nw.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const Qb = this._exceptionStepsConfig.enabled && eQ(bb.$exception_steps) ? this._addBufferedExceptionSteps(bb) : bb,
                Yb = function() {
                  if ("u" > typeof process) {
                    var bb;
                    const Lb = null === (bb = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === bb ? void 0 : bb.trim();
                    if (Lb) return Lb
                  }
                  const Lb = globalThis._posthogReleaseId;
                  return "string" == typeof Lb && Lb.length > 0 ? Lb : void 0
                }();
              Yb && (Qb.$release_id = Yb);
              try {
                const bb = this._instance.capture("$exception", Qb, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return bb && this._exceptionStepsBuffer.clear(), bb
              } catch (bb) {
                return Zw(bb) || nw.error("Failed to capture exception event. Dropping this exception.", bb), void this._exceptionStepsBuffer.clear()
              }
            } catch (bb) {
              return void(Zw(bb) || nw.error("Failed to process exception event. Ignoring this exception.", bb))
            }
          }
          _addBufferedExceptionSteps(bb) {
            try {
              const Lb = this._exceptionStepsBuffer.getAttachable();
              return 0 === Lb.length ? bb : aV(aV({}, bb), {}, {
                $exception_steps: Lb
              })
            } catch (Vb) {
              return nw.error("Failed to read buffered exception steps. Capturing exception without steps.", Vb), bb
            }
          }
          _addDroppedExceptionStep(bb) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [HH]: bb,
              [SH]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(bb) {
            return sQ(bb) ? aV({}, bb) : {}
          }
          _getExceptionStepsConfig() {
            var bb, Lb;
            return null !== (bb = null === (Lb = this._instance.config.error_tracking) || void 0 === Lb ? void 0 : Lb.exception_steps) && void 0 !== bb ? bb : {}
          }
          _matchesSuppressionRule(bb) {
            if (0 === bb.length) return !1;
            try {
              const Lb = bb.reduce(((bb, Lb) => {
                let {
                  type: Qb,
                  value: Yb
                } = Lb;
                return PQ(Qb) && Qb.length > 0 && bb.$exception_types.push(Qb), PQ(Yb) && Yb.length > 0 && bb.$exception_values.push(Yb), bb
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((bb => {
                const Qb = bb.values.map((bb => {
                  const Qb = VF[bb.operator],
                    Yb = Lb[bb.key];
                  if (!Qb || !Yb) return !1;
                  const Vb = lQ(bb.value) ? bb.value : [bb.value];
                  return Vb.length > 0 && Qb(Vb, Yb)
                }));
                return "OR" === bb.type ? Qb.some(Boolean) : Qb.every(Boolean)
              }))
            } catch (bb) {
              return nw.warn("Failed to evaluate suppression rules. Capturing the exception.", bb), !1
            }
          }
          _isExtensionException(bb) {
            const Lb = bb.flatMap((bb => {
                var Lb, Qb;
                return null !== (Lb = null === (Qb = bb.stacktrace) || void 0 === Qb ? void 0 : Qb.frames) && void 0 !== Lb ? Lb : []
              })),
              Qb = Lb.filter((bb => {
                let {
                  filename: Lb
                } = bb;
                return !!Lb && dw.some((bb => Lb.startsWith(bb)))
              }));
            return 0 !== Qb.length && (!Qb.every((bb => {
              let {
                filename: Lb
              } = bb;
              return !!Lb && Lb.startsWith(vw)
            })) || bb.some((bb => {
              let {
                type: Lb,
                value: Qb
              } = bb;
              return "NoResponse" === Lb || PQ(Qb) && Rw.some((bb => {
                let {
                  value: Lb,
                  exact: Yb
                } = bb;
                return Yb ? Qb === Lb : Qb.includes(Lb)
              }))
            })) && !Lb.some((bb => {
              let {
                in_app: Lb,
                filename: Qb
              } = bb;
              return Lb && !(null == Qb ? void 0 : Qb.startsWith(vw))
            })))
          }
          _isInjectedBrowserScriptException(bb) {
            return bb.some((bb => {
              let {
                value: Lb
              } = bb;
              return PQ(Lb) && bX.some((bb => Lb.includes(bb)))
            }))
          }
          _isPostHogException(bb) {
            if (bb.length > 0) {
              var Lb, Qb, Yb, Vb;
              const Hb = null !== (Lb = null === (Qb = bb[0].stacktrace) || void 0 === Qb ? void 0 : Qb.frames) && void 0 !== Lb ? Lb : [],
                Sb = Hb[Hb.length - 1];
              return null !== (Yb = null == Sb || null === (Vb = Sb.filename) || void 0 === Vb ? void 0 : Vb.includes("posthog.com/static")) && void 0 !== Yb && Yb
            }
            return !1
          }
          _isExceptionList(bb) {
            return !eQ(bb) && lQ(bb)
          }
        }
      },
      EX = aV({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(bb) {
            this._productTourManager = null, this._cachedTours = null, this._instance = bb
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(bb) {
            if (!bb.ok) return;
            const Lb = bb.config;
            if ("productTours" in Lb) {
              var Qb, Yb;
              if (this._persistence && this._persistence.register({
                  [qb]: !!Lb.productTours
                }), !aw(this._instance)) return !this._productTourManager && eQ(null === (Qb = this._persistence) || void 0 === Qb ? void 0 : Qb.props.ph_product_tours) || iw.info("product tours disabled; stopping and clearing cached tours"), null === (Yb = this._productTourManager) || void 0 === Yb || Yb.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && aw(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(bb) {
            var Lb, Qb, Yb;
            (null === (Lb = rQ.__PosthogExtensions__) || void 0 === Lb ? void 0 : Lb.generateProductTours) ? bb(): null === (Qb = rQ.__PosthogExtensions__) || void 0 === Qb || null === (Yb = Qb.loadExternalDependency) || void 0 === Yb || Yb.call(Qb, this._instance, "product-tours", (Lb => {
              Lb ? iw.error("Could not load product tours script", Lb) : bb()
            }))
          }
          _startProductTours() {
            var bb;
            !this._productTourManager && (null === (bb = rQ.__PosthogExtensions__) || void 0 === bb ? void 0 : bb.generateProductTours) && (this._productTourManager = rQ.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (lQ(this._cachedTours) && !Lb) return void bb(this._cachedTours, {
              isLoaded: !0
            });
            const Qb = this._persistence;
            if (Qb) {
              const Yb = Qb.props[FL];
              if (lQ(Yb) && !Lb) return this._cachedTours = Yb, void bb(Yb, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Lb => {
                if (!aw(this._instance)) return void bb([], {
                  isLoaded: !0
                });
                const Yb = Lb.statusCode;
                if (200 !== Yb || !Lb.json) {
                  const Qb = `Product Tours API could not be loaded, status: ${Yb}`;
                  return 0 === Yb ? Lb.error || iw.warn(Qb) : iw.error(Qb), void bb([], {
                    isLoaded: !1,
                    error: Qb
                  })
                }
                const Vb = lQ(Lb.json.product_tours) ? Lb.json.product_tours : [];
                this._cachedTours = Vb, Qb && Qb.register({
                  [FL]: Vb
                }), bb(Vb, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(bb) {
            eQ(this._productTourManager) ? bb([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(bb)
          }
          showProductTour(bb) {
            var Lb;
            null === (Lb = this._productTourManager) || void 0 === Lb || Lb.showTourById(bb)
          }
          previewTour(bb) {
            this._productTourManager ? this._productTourManager.previewTour(bb) : this._loadScript((() => {
              var Lb;
              this._startProductTours(), null === (Lb = this._productTourManager) || void 0 === Lb || Lb.previewTour(bb)
            }))
          }
          dismissProductTour() {
            var bb;
            null === (bb = this._productTourManager) || void 0 === bb || bb.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var bb;
            null === (bb = this._productTourManager) || void 0 === bb || bb.nextStep()
          }
          previousStep() {
            var bb;
            null === (bb = this._productTourManager) || void 0 === bb || bb.previousStep()
          }
          clearCache() {
            var bb;
            this._cachedTours = null, null === (bb = this._persistence) || void 0 === bb || bb.unregister("ph_product_tours")
          }
          resetTour(bb) {
            var Lb;
            null === (Lb = this._productTourManager) || void 0 === Lb || Lb.resetTour(bb)
          }
          resetAllTours() {
            var bb;
            null === (bb = this._productTourManager) || void 0 === bb || bb.resetAllTours()
          }
          cancelPendingTour(bb) {
            var Lb;
            null === (Lb = this._productTourManager) || void 0 === Lb || Lb.cancelPendingTour(bb)
          }
        }
      }, MX),
      OX = {
        siteApps: class {
          constructor(bb) {
            this._instance = bb, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(bb, Lb) {
            if (!Lb) return;
            const Qb = this.globalsForEvent(Lb);
            this._bufferedInvocations.push(Qb), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var bb;
            return null === (bb = rQ._POSTHOG_REMOTE_CONFIG) || void 0 === bb || null === (bb = bb[this._instance.config.token]) || void 0 === bb ? void 0 : bb.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const bb = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                bb(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(bb) {
            var Lb, Qb, Yb, Vb, Hb, Sb, rb;
            if (!bb) throw new Error("Event payload is required");
            const fb = {},
              mb = this._instance.get_property("$groups") || [],
              Ab = this._instance.get_property("$stored_group_properties") || {};
            for (const [Xb, Gb] of Object.entries(Ab)) fb[Xb] = {
              id: mb[Xb],
              type: Xb,
              properties: Gb
            };
            const {
              $set_once: Fb,
              $set: wb
            } = bb;
            return {
              event: aV(aV({}, gH(bb, lw)), {}, {
                properties: aV(aV(aV({}, bb.properties), wb ? {
                  $set: aV(aV({}, null !== (Lb = null === (Qb = bb.properties) || void 0 === Qb ? void 0 : Qb.$set) && void 0 !== Lb ? Lb : {}), wb)
                } : {}), Fb ? {
                  $set_once: aV(aV({}, null !== (Yb = null === (Vb = bb.properties) || void 0 === Vb ? void 0 : Vb.$set_once) && void 0 !== Yb ? Yb : {}), Fb)
                } : {}),
                elements_chain: null !== (Hb = null === (Sb = bb.properties) || void 0 === Sb ? void 0 : Sb.$elements_chain) && void 0 !== Hb ? Hb : "",
                distinct_id: null === (rb = bb.properties) || void 0 === rb ? void 0 : rb.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: fb
            }
          }
          _prepareElementForSiteApp(bb) {
            var Lb;
            const Qb = null === (Lb = bb.tagName) || void 0 === Lb ? void 0 : Lb.toLowerCase();
            return "style" === Qb && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(bb) || (Nw.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === Qb && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(bb) || (Nw.error("prepare_external_dependency_script returned null"), null) : bb
          }
          _patchSiteAppElementInsertionMethods() {
            var bb, Lb, Qb, Yb, Vb, Hb, Sb, rb;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const fb = null == dL ? void 0 : dL.defaultView,
              mb = null == fb || null === (bb = fb.Node) || void 0 === bb ? void 0 : bb.prototype;
            if (!fb || !mb) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Ab = [],
              Fb = this,
              wb = new WeakSet,
              Xb = (bb, Lb, Qb) => {
                if (!(null == bb ? void 0 : bb[Lb])) return;
                const Yb = bb[Lb];
                bb[Lb] = Qb(Yb), Ab.push((() => {
                  bb[Lb] = Yb
                }))
              },
              Gb = bb => {
                if (wb.has(bb)) return bb;
                const Lb = Fb._prepareElementForSiteApp(bb);
                return Lb && wb.add(Lb), Lb
              },
              Tb = bb => bb.map((bb => "string" == typeof bb ? bb : Gb(bb))).filter((bb => !JQ(bb)));
            return Xb(mb, "appendChild", (bb => function(Lb) {
              const Qb = Gb(Lb);
              return Qb ? bb.call(this, Qb) : Lb
            })), Xb(mb, "insertBefore", (bb => function(Lb, Qb) {
              const Yb = Gb(Lb);
              return Yb ? bb.call(this, Yb, Qb) : Lb
            })), Xb(mb, "replaceChild", (bb => function(Lb, Qb) {
              const Yb = Gb(Lb);
              return Yb ? bb.call(this, Yb, Qb) : Qb
            })), [null === (Lb = fb.Element) || void 0 === Lb ? void 0 : Lb.prototype, null === (Qb = fb.Document) || void 0 === Qb ? void 0 : Qb.prototype, null === (Yb = fb.DocumentFragment) || void 0 === Yb ? void 0 : Yb.prototype].forEach((bb => {
              Xb(bb, "append", (bb => function() {
                for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
                return bb.apply(this, Tb(Qb))
              })), Xb(bb, "prepend", (bb => function() {
                for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
                return bb.apply(this, Tb(Qb))
              }))
            })), [null === (Vb = fb.Element) || void 0 === Vb ? void 0 : Vb.prototype, null === (Hb = fb.CharacterData) || void 0 === Hb ? void 0 : Hb.prototype, null === (Sb = fb.DocumentType) || void 0 === Sb ? void 0 : Sb.prototype].forEach((bb => {
              Xb(bb, "before", (bb => function() {
                for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
                return bb.apply(this, Tb(Qb))
              })), Xb(bb, "after", (bb => function() {
                for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
                return bb.apply(this, Tb(Qb))
              })), Xb(bb, "replaceWith", (bb => function() {
                for (var Lb = arguments.length, Qb = new Array(Lb), Yb = 0; Yb < Lb; Yb++) Qb[Yb] = arguments[Yb];
                const Vb = Tb(Qb);
                return Qb.length && !Vb.length ? void 0 : bb.apply(this, Vb)
              }))
            })), Xb(null === (rb = fb.Element) || void 0 === rb ? void 0 : rb.prototype, "insertAdjacentElement", (bb => function(Lb, Qb) {
              const Yb = Gb(Qb);
              return Yb ? bb.call(this, Lb, Yb) : null
            })), this._restoreSiteAppElementPatches = () => {
              Ab.forEach((bb => bb())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let bb = !1;
            return () => {
              var Lb;
              bb || (bb = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Lb = this._restoreSiteAppElementPatches) || void 0 === Lb || Lb.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(bb) {
            let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const Qb = this._patchSiteAppElementInsertionMethods();
            try {
              const Yb = bb(Qb);
              return Lb && Qb(), Yb
            } catch (bb) {
              throw Qb(), bb
            }
          }
          setupSiteApp(bb) {
            const Lb = this.apps[bb.id],
              Qb = () => {
                var Qb;
                !Lb.errored && this._bufferedInvocations.length && (Nw.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${bb.id}`), this._bufferedInvocations.forEach((bb => this._runWithPreparedSiteAppElements((() => {
                  var Qb;
                  return null === (Qb = Lb.processEvent) || void 0 === Qb ? void 0 : Qb.call(Lb, bb)
                })))), Lb.processedBuffer = !0), Object.values(this.apps).every((bb => bb.processedBuffer || bb.errored)) && (null === (Qb = this._stopBuffering) || void 0 === Qb || Qb.call(this))
              };
            let Yb = !1;
            const Vb = Vb => {
              Lb.errored = !Vb, Lb.loaded = !0, Nw.info(`Site app with id ${bb.id} ${Vb?"loaded":"errored"}`), Yb && Qb()
            };
            try {
              const {
                processEvent: Qb
              } = this._runWithPreparedSiteAppElements((Lb => bb.init({
                posthog: this._instance,
                callback(bb) {
                  Lb(), Vb(bb)
                }
              })), !1);
              Qb && (Lb.processEvent = Qb), Yb = !0
            } catch (Lb) {
              Nw.error(sw + bb.id, Lb), Vb(!1)
            }
            if (Yb && Lb.loaded) try {
              Qb()
            } catch (Qb) {
              Nw.error(`Error while processing buffered events PostHog app with config id ${bb.id}`, Qb), Lb.errored = !0
            }
          }
          _setupSiteApps() {
            const bb = this.siteAppLoaders || [];
            for (const Lb of bb) this.apps[Lb.id] = {
              id: Lb.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Lb of bb) this.setupSiteApp(Lb)
          }
          _onCapturedEvent(bb) {
            if (0 === Object.keys(this.apps).length) return;
            const Lb = this.globalsForEvent(bb);
            for (const Qb of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var bb;
                return null === (bb = Qb.processEvent) || void 0 === bb ? void 0 : bb.call(Qb, Lb)
              }))
            } catch (Lb) {
              Nw.error(`Error while processing event ${bb.event} for site app ${Qb.id}`, Lb)
            }
          }
          onRemoteConfig(bb) {
            var Lb, Qb, Yb;
            if (null === (Lb = this.siteAppLoaders) || void 0 === Lb ? void 0 : Lb.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (bb => this._onCapturedEvent(bb)))) : void Nw.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (Qb = this._stopBuffering) || void 0 === Qb || Qb.call(this), !bb.ok) return;
            const Vb = bb.config;
            if (null === (Yb = Vb.siteApps) || void 0 === Yb ? void 0 : Yb.length)
              if (this.isEnabled)
                for (const {
                    id: rb,
                    url: fb
                  }
                  of Vb.siteApps) {
                  var Hb, Sb;
                  rQ[`__$$ph_site_app_${rb}`] = this._instance, null === (Hb = rQ.__PosthogExtensions__) || void 0 === Hb || null === (Sb = Hb.loadSiteApp) || void 0 === Sb || Sb.call(Hb, this._instance, fb, (bb => {
                    if (bb) return Nw.error(sw + rb, bb)
                  }))
                } else Nw.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      BX = {
        tracingHeaders: class {
          constructor(bb) {
            this._instance = bb, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const bb = this._syncHostnamesForPatch();
              var Lb, Qb;
              bb ? (zQ(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Lb = rQ.__PosthogExtensions__) || void 0 === Lb || null === (Lb = Lb.tracingHeadersPatchFns) || void 0 === Lb ? void 0 : Lb._patchXHR(bb, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), zQ(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (Qb = rQ.__PosthogExtensions__) || void 0 === Qb || null === (Qb = Qb.tracingHeadersPatchFns) || void 0 === Qb ? void 0 : Qb._patchFetch(bb, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(bb) {
            var Lb, Qb, Yb;
            (null === (Lb = rQ.__PosthogExtensions__) || void 0 === Lb ? void 0 : Lb.tracingHeadersPatchFns) ? bb(): null === (Qb = rQ.__PosthogExtensions__) || void 0 === Qb || null === (Yb = Qb.loadExternalDependency) || void 0 === Yb || Yb.call(Qb, this._instance, "tracing-headers", (Lb => {
              if (Lb) return Hw.error("failed to load script", Lb);
              bb()
            }))
          }
          _getConfiguredHostnames() {
            var bb, Lb;
            return null !== (bb = null !== (Lb = this._instance.config.tracing_headers) && void 0 !== Lb ? Lb : this._instance.config.addTracingHeaders) && void 0 !== bb ? bb : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const bb = this._getConfiguredHostnames();
            return lQ(bb) ? (lQ(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...bb) : this._hostnamesForPatch = [...bb], bb.length > 0 ? this._hostnamesForPatch : void 0) : (lQ(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = bb || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var bb, Lb;
            null === (bb = this._restoreXHRPatch) || void 0 === bb || bb.call(this), null === (Lb = this._restoreFetchPatch) || void 0 === Lb || Lb.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      hX = aV({
        surveys: class extends gw {
          constructor(bb) {
            var Lb;
            super(new ow(bb), (Lb = bb, {
              get projectToken() {
                return Lb.config.token
              },
              kv: new Mw(Lb)
            })), this._instance = bb
          }
          _sendSurveysRequest(bb, Lb) {
            const Qb = Lb.query ? gA(bb, Lb.query) : bb;
            return new Promise((bb => {
              var Yb;
              this._instance._send_request({
                method: Lb.method,
                url: this._instance.requestRouter.endpointFor(null !== (Yb = Lb.target) && void 0 !== Yb ? Yb : "api", Qb),
                data: Lb.body,
                headers: Lb.headers,
                timeout: Lb.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Lb.transport,
                compression: Lb.compression,
                timestampMode: Lb.sentAt,
                callback: bb
              })
            }))
          }
        }
      }, MX),
      tX = {
        toolbar: class {
          constructor(bb) {
            this.instance = bb
          }
          _setToolbarState(bb) {
            rQ.ph_toolbar_state = bb
          }
          _getToolbarState() {
            var bb;
            return null !== (bb = rQ.ph_toolbar_state) && void 0 !== bb ? bb : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Yb, Vb;
            if (ZS(this.instance.config)) return !1;
            if (!nL || !dL) return !1;
            bb = null !== (Yb = bb) && void 0 !== Yb ? Yb : nL.location, Qb = null !== (Vb = Qb) && void 0 !== Vb ? Vb : nL.history;
            try {
              if (!Lb) {
                try {
                  nL.localStorage.setItem("test", "test"), nL.localStorage.removeItem("test")
                } catch (bb) {
                  return !1
                }
                Lb = null == nL ? void 0 : nL.localStorage
              }
              const Yb = jw || qf(bb.hash, "__posthog") || qf(bb.hash, "state");
              let Vb;
              const Hb = Yb ? FV((() => JSON.parse(atob(decodeURIComponent(Yb))))) || FV((() => JSON.parse(decodeURIComponent(Yb)))) : null;
              return Hb && "ph_authorize" === Hb.action ? (Vb = Hb, Vb.source = "url", Vb && Object.keys(Vb).length > 0 && (Hb.desiredHash ? bb.hash = Hb.desiredHash : Qb ? Qb.replaceState(Qb.state, "", bb.pathname + bb.search) : bb.hash = "")) : (Vb = JSON.parse(Lb.getItem(Iw) || "{}"), Vb.source = "localstorage", delete Vb.userIntent), !(!Vb.token || this.instance.config.token !== Vb.token || (this.loadToolbar(Vb), 0))
            } catch (bb) {
              return !1
            }
          }
          _callLoadToolbar(bb) {
            const Lb = rQ.ph_load_toolbar || rQ.ph_load_editor;
            !eQ(Lb) && NQ(Lb) ? Lb(bb, this.instance) : Ew.warn("No toolbar load function found")
          }
          loadToolbar(bb) {
            const Lb = !!(null == dL ? void 0 : dL.getElementById("__POSTHOG_TOOLBAR__"));
            if (!nL || Lb) return !1;
            const Qb = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Yb = aV(aV({
                token: this.instance.config.token
              }, bb), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, Qb ? {
                instrument: !1
              } : {});
            if (nL.localStorage.setItem(Iw, JSON.stringify(aV(aV({}, Yb), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Yb);
            else if (0 === this._getToolbarState()) {
              var Vb, Hb;
              this._setToolbarState(1), null === (Vb = rQ.__PosthogExtensions__) || void 0 === Vb || null === (Hb = Vb.loadExternalDependency) || void 0 === Hb || Hb.call(Vb, this.instance, "toolbar", (bb => {
                if (bb) return Ew.error("[Toolbar] Failed to load", bb), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Yb)
              })), US(nL, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Yb)
              }))
            }
            return !0
          }
          _loadEditor(bb) {
            return this.loadToolbar(bb)
          }
          maybeLoadEditor() {
            let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(bb, Lb, Qb)
          }
        }
      },
      CX = aV({
        experiments: class bb {
          get _config() {
            return this._instance.config
          }
          constructor(Lb) {
            var Qb = this;
            this._instance = Lb, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Lb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              Qb.getWebExperiments((Lb => {
                bb._logInfo("retrieved web experiments from the server"), Qb._flagToExperiments = new Map, Lb.forEach((Lb => {
                  if (Lb.feature_flag_key) {
                    var Yb;
                    Qb._flagToExperiments && (bb._logInfo("setting flag key ", Lb.feature_flag_key, " to web experiment ", Lb), null === (Yb = Qb._flagToExperiments) || void 0 === Yb || Yb.set(Lb.feature_flag_key, Lb));
                    const Vb = Qb._instance.getFeatureFlag(Lb.feature_flag_key);
                    PQ(Vb) && Lb.variants[Vb] && Qb._applyTransforms(Lb.name, Vb, Lb.variants[Vb].transforms)
                  } else if (Lb.variants)
                    for (const Vb in Lb.variants) {
                      const Yb = Lb.variants[Vb];
                      bb._matchesTestVariant(Yb, Qb._instance) && Qb._applyTransforms(Lb.name, Vb, Yb.transforms)
                    }
                }))
              }), Lb)
            }, this._instance.onFeatureFlags((bb => {
              this.onFeatureFlags(bb)
            }))
          }
          initialize() {}
          onFeatureFlags(Lb) {
            if (this._is_bot()) bb._logInfo(LX);
            else if (!this._config.disable_web_experiments) {
              if (eQ(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              bb._logInfo("applying feature flags", Lb), Lb.forEach((bb => {
                var Lb;
                if (this._flagToExperiments && (null === (Lb = this._flagToExperiments) || void 0 === Lb ? void 0 : Lb.has(bb))) {
                  var Qb;
                  const Lb = this._instance.getFeatureFlag(bb),
                    Yb = null === (Qb = this._flagToExperiments) || void 0 === Qb ? void 0 : Qb.get(bb);
                  Lb && (null == Yb ? void 0 : Yb.variants[Lb]) && this._applyTransforms(Yb.name, Lb, Yb.variants[Lb].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Lb = bb.getWindowLocation();
            if (null == Lb ? void 0 : Lb.search) {
              const Qb = tf(null == Lb ? void 0 : Lb.search, "__experiment_id"),
                Yb = tf(null == Lb ? void 0 : Lb.search, "__experiment_variant");
              Qb && Yb && (bb._logInfo(`previewing web experiments ${Qb} && ${Yb}`), this.getWebExperiments((bb => {
                this._showPreviewWebExperiment(parseInt(Qb), Yb, bb)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(bb, Lb, Qb) {
            if (this._config.disable_web_experiments && !Qb) return bb([]);
            const Yb = this._instance.get_property("$web_experiments");
            if (Yb && !Lb) return bb(Yb);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Lb => bb(200 === Lb.statusCode && Lb.json && Lb.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Lb, Qb, Yb) {
            const Vb = Yb.filter((bb => bb.id === Lb));
            Vb && Vb.length > 0 && (bb._logInfo(`Previewing web experiment [${Vb[0].name}] with variant [${Qb}]`), this._applyTransforms(Vb[0].name, Qb, Vb[0].variants[Qb].transforms))
          }
          static _matchesTestVariant(Lb, Qb) {
            return !eQ(Lb.conditions) && bb._matchUrlConditions(Lb, Qb) && bb._matchUTMConditions(Lb)
          }
          static _matchUrlConditions(Lb, Qb) {
            var Yb;
            if (eQ(Lb.conditions) || eQ(null === (Yb = Lb.conditions) || void 0 === Yb ? void 0 : Yb.url)) return !0;
            const Vb = bb.getWindowLocation();
            if (Vb) {
              var Hb, Sb, rb;
              const bb = gr(Qb, Vb.href);
              return !(null === (Hb = Lb.conditions) || void 0 === Hb ? void 0 : Hb.url) || QX[null !== (Sb = null === (rb = Lb.conditions) || void 0 === rb ? void 0 : rb.urlMatchType) && void 0 !== Sb ? Sb : "icontains"](Lb.conditions.url, bb)
            }
            return !1
          }
          static getWindowLocation() {
            return null == nL ? void 0 : nL.location
          }
          static _matchUTMConditions(bb) {
            var Lb;
            if (eQ(bb.conditions) || eQ(null === (Lb = bb.conditions) || void 0 === Lb ? void 0 : Lb.utm)) return !0;
            const Qb = Uf();
            if (Qb.utm_source) {
              var Yb, Vb, Hb, Sb, rb, fb, mb, Ab;
              const Lb = !(null === (Yb = bb.conditions) || void 0 === Yb || null === (Yb = Yb.utm) || void 0 === Yb ? void 0 : Yb.utm_campaign) || (null === (Vb = bb.conditions) || void 0 === Vb || null === (Vb = Vb.utm) || void 0 === Vb ? void 0 : Vb.utm_campaign) == Qb.utm_campaign,
                Fb = !(null === (Hb = bb.conditions) || void 0 === Hb || null === (Hb = Hb.utm) || void 0 === Hb ? void 0 : Hb.utm_source) || (null === (Sb = bb.conditions) || void 0 === Sb || null === (Sb = Sb.utm) || void 0 === Sb ? void 0 : Sb.utm_source) == Qb.utm_source,
                wb = !(null === (rb = bb.conditions) || void 0 === rb || null === (rb = rb.utm) || void 0 === rb ? void 0 : rb.utm_medium) || (null === (fb = bb.conditions) || void 0 === fb || null === (fb = fb.utm) || void 0 === fb ? void 0 : fb.utm_medium) == Qb.utm_medium,
                Xb = !(null === (mb = bb.conditions) || void 0 === mb || null === (mb = mb.utm) || void 0 === mb ? void 0 : mb.utm_term) || (null === (Ab = bb.conditions) || void 0 === Ab || null === (Ab = Ab.utm) || void 0 === Ab ? void 0 : Ab.utm_term) == Qb.utm_term;
              return Lb && wb && Xb && Fb
            }
            return !1
          }
          static _logInfo(bb) {
            for (var Lb = arguments.length, Qb = new Array(Lb > 1 ? Lb - 1 : 0), Yb = 1; Yb < Lb; Yb++) Qb[Yb - 1] = arguments[Yb];
            OS.info(`[WebExperiments] ${bb}`, Qb)
          }
          _applyTransforms(Lb, Qb, Yb) {
            this._is_bot() ? bb._logInfo(LX) : "control" !== Qb ? Yb.forEach((Yb => {
              if (Yb.selector) {
                var Vb;
                bb._logInfo(`applying transform of variant ${Qb} for experiment ${Lb} `, Yb);
                const Hb = null === (Vb = document) || void 0 === Vb ? void 0 : Vb.querySelectorAll(Yb.selector);
                null == Hb || Hb.forEach((bb => {
                  const Lb = bb;
                  Yb.html && (Lb.innerHTML = Yb.html), Yb.css && Lb.setAttribute("style", Yb.css)
                }))
              }
            })) : bb._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return RL && this._instance ? RA(RL, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, MX),
      qX = {
        conversations: class {
          constructor(bb) {
            this._instance = bb, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(bb) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = bb.ok, !bb.ok) return;
            const Lb = bb.config.conversations;
            eQ(Lb) || (MQ(Lb) ? this._isConversationsEnabled = Lb : (this._isConversationsEnabled = Lb.enabled, this._remoteConfig = Lb), this.loadIfEnabled())
          }
          reset() {
            var bb;
            null === (bb = this._conversationsManager) || void 0 === bb || bb.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (ZS(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const bb = null == rQ ? void 0 : rQ.__PosthogExtensions__;
            if (bb && !zQ(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Lb = bb.initConversations;
                  if (Lb) return this._completeInitialization(Lb), void(this._isInitializing = !1);
                  const Qb = bb.loadExternalDependency;
                  if (!Qb) return void this._handleLoadError(CL);
                  Qb(this._instance, "conversations", (Lb => {
                    Lb || !bb.initConversations ? this._handleLoadError("Could not load conversations script", Lb) : this._completeInitialization(bb.initConversations), this._isInitializing = !1
                  }))
                } catch (bb) {
                  this._handleLoadError("Error initializing conversations", bb), this._isInitializing = !1
                }
              } else YX.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(bb) {
            if (this._remoteConfig) try {
              this._conversationsManager = bb(this._remoteConfig, this._instance), this._loadFailed = !1, YX.info("Conversations loaded successfully")
            } catch (bb) {
              this._handleLoadError("Error completing conversations initialization", bb)
            } else YX.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(bb, Lb) {
            YX.error(bb, Lb), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : YX.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !JQ(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : ZS(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : zQ(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? eQ(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == rQ ? void 0 : rQ.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var bb, Lb;
            return null !== (bb = null === (Lb = this._conversationsManager) || void 0 === Lb ? void 0 : Lb.isVisible()) && void 0 !== bb && bb
          }
          sendMessage(bb, Lb, Qb) {
            var Yb = this;
            return cQ((function*() {
              return Yb._conversationsManager ? Yb._conversationsManager.sendMessage(bb, Lb, Qb) : (YX.warn(VX), null)
            }))()
          }
          getMessages(bb, Lb) {
            var Qb = this;
            return cQ((function*() {
              return Qb._conversationsManager ? Qb._conversationsManager.getMessages(bb, Lb) : (YX.warn(VX), null)
            }))()
          }
          markAsRead(bb) {
            var Lb = this;
            return cQ((function*() {
              return Lb._conversationsManager ? Lb._conversationsManager.markAsRead(bb) : (YX.warn(VX), null)
            }))()
          }
          getTickets(bb) {
            var Lb = this;
            return cQ((function*() {
              return Lb._conversationsManager ? Lb._conversationsManager.getTickets(bb) : (YX.warn(VX), null)
            }))()
          }
          requestRestoreLink(bb) {
            var Lb = this;
            return cQ((function*() {
              return Lb._conversationsManager ? Lb._conversationsManager.requestRestoreLink(bb) : (YX.warn(VX), null)
            }))()
          }
          restoreFromToken(bb) {
            var Lb = this;
            return cQ((function*() {
              return Lb._conversationsManager ? Lb._conversationsManager.restoreFromToken(bb) : (YX.warn(VX), null)
            }))()
          }
          restoreFromUrlToken() {
            var bb = this;
            return cQ((function*() {
              return bb._conversationsManager ? bb._conversationsManager.restoreFromUrlToken() : (YX.warn(VX), null)
            }))()
          }
          getCurrentTicketId() {
            var bb, Lb;
            return null !== (bb = null === (Lb = this._conversationsManager) || void 0 === Lb ? void 0 : Lb.getCurrentTicketId()) && void 0 !== bb ? bb : null
          }
          getWidgetSessionId() {
            var bb, Lb;
            return null !== (bb = null === (Lb = this._conversationsManager) || void 0 === Lb ? void 0 : Lb.getWidgetSessionId()) && void 0 !== bb ? bb : null
          }
          _onIdentityChanged() {
            var bb;
            null === (bb = this._conversationsManager) || void 0 === bb || bb.setIdentity()
          }
          _onIdentityCleared() {
            var bb;
            null === (bb = this._conversationsManager) || void 0 === bb || bb.clearIdentity()
          }
        }
      },
      uX = {
        logs: class extends wX {
          constructor(bb) {
            super({
              get() {
                var Lb;
                return null == bb || null === (Lb = bb.config) || void 0 === Lb ? void 0 : Lb.logs
              },
              captureHintKey: ub,
              get remoteConfigWillArrive() {
                var Lb, Qb;
                return !(null === (Lb = bb._shouldDisableFlags) || void 0 === Lb ? void 0 : Lb.call(bb)) || !!(null === (Qb = rQ._POSTHOG_REMOTE_CONFIG) || void 0 === Qb || null === (Qb = Qb[bb.config.token]) || void 0 === Qb ? void 0 : Qb.config)
              }
            }, (() => function(bb) {
              var Lb;
              const Qb = {};
              if (Qb.distinctId = bb.get_distinct_id(), bb.sessionManager) {
                const {
                  sessionId: Lb,
                  windowId: Yb,
                  sessionStartTimestamp: Vb,
                  lastActivityTimestamp: Hb
                } = bb.sessionManager.checkAndGetSessionAndWindowId(!0);
                Qb.sessionId = Lb, Qb.windowId = Yb, eQ(Vb) || (Qb.sessionStartTimestamp = Vb), eQ(Hb) || (Qb.lastActivityTimestamp = Hb)
              }
              if ((null == rQ || null === (Lb = rQ.location) || void 0 === Lb ? void 0 : Lb.href) && (Qb.currentUrl = bb.config.disable_capture_url_hashes ? AV(rQ.location.href) : rQ.location.href), bb.featureFlags) {
                const Lb = bb.featureFlags.getFlags();
                Lb && Lb.length > 0 && (Qb.activeFeatureFlags = Lb)
              }
              return Qb
            }(bb))), this._instance = bb, this.name = sF, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const bb = BS("[logs]"),
              Lb = null == rQ ? void 0 : rQ.__PosthogExtensions__;
            if (!Lb) return void bb.error("PostHog Extensions not found.");
            const Qb = Lb.loadExternalDependency;
            if (Qb) return bb => {
              Qb(this._instance, "logs", (Qb => {
                const Yb = Lb.logs;
                bb(Qb, (null == Yb ? void 0 : Yb.initializeLogs) ? {
                  initialize: bb => Yb.initializeLogs(bb),
                  replay(bb, Lb) {
                    var Qb;
                    return null === (Qb = Yb.replayConsoleBuffer) || void 0 === Qb ? void 0 : Qb.call(Yb, bb, Lb)
                  }
                } : void 0)
              }))
            };
            bb.error(CL)
          }
        }
      },
      cX = {
        metrics: class {
          constructor(bb) {
            this._instance = bb, this._logger = BS("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var bb;
            if (this._disposed) return;
            const Lb = !!(null === (bb = this._instance.config.metrics) || void 0 === bb ? void 0 : bb.network);
            Lb && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (bb => {
              let Lb = !0;
              const Qb = () => Lb ? (bb => {
                  var Lb;
                  const Qb = null === (Lb = bb.config.metrics) || void 0 === Lb ? void 0 : Lb.network;
                  return !0 === Qb ? {} : Qb || void 0
                })(bb) : void 0,
                Yb = NX(bb, Qb),
                Vb = sX(bb, Qb);
              return () => {
                Lb = !1, Yb(), Vb()
              }
            })(this._instance) : !Lb && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var bb;
            const Lb = null === (bb = this._instance) || void 0 === bb || null === (bb = bb.config) || void 0 === bb ? void 0 : bb.metrics;
            var Qb;
            return this._core && this._resolvedFrom === Lb || (null === (Qb = this._core) || void 0 === Qb || Qb.reset(), this._resolvedFrom = Lb, this._core = new IS(this._createHost(), function(bb) {
              var Lb, Qb, Yb, Vb, Hb;
              const Sb = null == bb ? void 0 : bb.resourceAttributes;
              return {
                serviceName: null !== (Lb = null == Sb ? void 0 : Sb["service.name"]) && void 0 !== Lb ? Lb : null == bb ? void 0 : bb.serviceName,
                serviceVersion: null !== (Qb = null == Sb ? void 0 : Sb["service.version"]) && void 0 !== Qb ? Qb : null == bb ? void 0 : bb.serviceVersion,
                environment: null !== (Yb = null == Sb ? void 0 : Sb["deployment.environment"]) && void 0 !== Yb ? Yb : null == bb ? void 0 : bb.environment,
                resourceAttributes: Sb,
                beforeSend: null == bb ? void 0 : bb.beforeSend,
                flushIntervalMs: null !== (Vb = null == bb ? void 0 : bb.flushIntervalMs) && void 0 !== Vb ? Vb : 1e4,
                maxSeriesPerFlush: null !== (Hb = null == bb ? void 0 : bb.maxSeriesPerFlush) && void 0 !== Hb ? Hb : 1e3
              }
            }(Lb), this._logger)), this._core
          }
          count(bb) {
            let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              Qb = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(bb, Lb, Qb)
          }
          gauge(bb, Lb, Qb) {
            this._getCore().gauge(bb, Lb, Qb)
          }
          histogram(bb, Lb, Qb) {
            this._getCore().histogram(bb, Lb, Qb)
          }
          flush(bb) {
            if (!this._core) return Promise.resolve();
            if (bb) {
              const Lb = this._core.drainWindow();
              return Lb && this._sendMetricsBatch(Lb, bb), Promise.resolve()
            }
            return this._core.flush().catch((bb => this._logger.error("PostHog metrics flush failed:", bb)))
          }
          reset() {
            var bb;
            null === (bb = this._core) || void 0 === bb || bb.reset()
          }
          dispose() {
            var bb, Lb;
            this._disposed = !0, null === (bb = this._stopNetworkMetrics) || void 0 === bb || bb.call(this), this._stopNetworkMetrics = void 0, null === (Lb = this._core) || void 0 === Lb || Lb.reset()
          }
          _createHost() {
            const bb = this._instance,
              Lb = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !bb.is_capturing()
              },
              _sendMetricsBatch: bb => Lb._sendMetricsBatch(bb),
              getLibraryId: () => Hb.LIB_NAME,
              getLibraryVersion: () => Hb.LIB_VERSION
            }
          }
          _sendMetricsBatch(bb, Lb) {
            return new Promise((Qb => {
              let Yb = !1;
              const Vb = bb => {
                  Yb || (Yb = !0, clearTimeout(Hb), Qb(bb))
                },
                Hb = setTimeout((() => Vb({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(aV(aV({
                method: "POST",
                url: this._metricsUrl(),
                data: bb,
                compression: "best-available",
                batchKey: "metrics"
              }, Lb && {
                transport: Lb
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(bb) {
                  const Lb = bb.statusCode;
                  if (Lb >= 200 && 300 > Lb) Vb({
                    kind: "ok"
                  });
                  else if (413 === Lb) Vb({
                    kind: "too-large"
                  });
                  else if (0 !== Lb && 408 !== Lb && 429 !== Lb && 500 > Lb) Vb({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Lb}`)
                  });
                  else {
                    var Qb;
                    Vb({
                      kind: "retry-later",
                      error: null !== (Qb = bb.error) && void 0 !== Qb ? Qb : new Error(`metrics request failed with status ${Lb}`)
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
      yX = {
        webMCP: class {
          constructor(bb) {
            this._instance = bb, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const bb = null == dL ? void 0 : dL.modelContext;
            if (!bb || !NQ(bb.registerTool)) return;
            const Lb = xX.get(bb);
            if (Lb) return Lb.instances.add(this._instance), void(this._isPatched = !0);
            const Qb = {
                instances: new Set([this._instance])
              },
              Yb = bb.registerTool,
              Vb = this;
            Vw(bb, "registerTool", (bb => {
              const Lb = bb;
              return function(bb) {
                let Yb = bb;
                for (var Hb = arguments.length, Sb = new Array(Hb > 1 ? Hb - 1 : 0), rb = 1; rb < Hb; rb++) Sb[rb - 1] = arguments[rb];
                try {
                  Yb = Vb._wrapTool(bb, Qb)
                } catch (Qb) {
                  return Lb.call(this, bb, ...Sb)
                }
                return Lb.call(this, Yb, ...Sb)
              }
            })), bb.registerTool !== Yb && (xX.set(bb, Qb), this._isPatched = !0)
          }
          _wrapTool(bb, Lb) {
            if (!bb || !NQ(bb.execute)) return bb;
            const Qb = bb.execute,
              Yb = this,
              {
                tool: Vb,
                injected: Hb
              } = function(bb, Lb) {
                const Qb = {
                    intent: !1,
                    model: !1
                  },
                  Yb = bb.inputSchema;
                if (! function(bb) {
                    return !!zQ(bb) || sQ(bb) && Object.keys(bb).every((bb => zX.has(bb) || bb.startsWith("x-"))) && !0 !== bb.additionalProperties && !sQ(bb.additionalProperties) && (!bb.type || "object" === bb.type) && (!bb.properties || sQ(bb.properties)) && (!bb.required || lQ(bb.required))
                  }(Yb)) return {
                  tool: eX(bb),
                  injected: Qb
                };
                const Vb = (null == Yb ? void 0 : Yb.properties) || {},
                  Hb = bb => JX(Vb, bb) || lQ(null == Yb ? void 0 : Yb.required) && Yb.required.includes(bb);
                if (Qb.intent = Lb.intent && !Hb("context"), Qb.model = Lb.model && !Hb("llm_model"), !Qb.intent && !Qb.model) return {
                  tool: eX(bb),
                  injected: Qb
                };
                const Sb = aV({}, Vb),
                  rb = lQ(null == Yb ? void 0 : Yb.required) ? [...Yb.required] : [];
                return Qb.intent && (Sb.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, rb.includes("context") || rb.push("context")), Qb.model && (Sb.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, rb.includes("llm_model") || rb.push("llm_model")), {
                  tool: eX(bb, aV(aV({}, Yb), {}, {
                    type: (null == Yb ? void 0 : Yb.type) || "object",
                    properties: Sb,
                    required: rb
                  })),
                  injected: Qb
                }
              }(bb, function(bb) {
                const Lb = {
                  intent: !1,
                  model: !1
                };
                for (const Qb of bb.instances) {
                  const bb = gX(Qb.config.capture_webmcp);
                  Lb.intent || (Lb.intent = !0 === (null == bb ? void 0 : bb.intent)), Lb.model || (Lb.model = !0 === (null == bb ? void 0 : bb.model))
                }
                return Lb
              }(Lb));
            return Object.defineProperty(Vb, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Sb = arguments.length, rb = new Array(Sb), fb = 0; fb < Sb; fb++) rb[fb] = arguments[fb];
                const mb = new Date,
                  Ab = function(bb, Lb) {
                    if (!sQ(bb)) return {};
                    try {
                      const Qb = Lb.intent ? KX(bb.context, 2048, !0) : void 0,
                        Yb = Lb.model ? KX(bb.llm_model, 256) : void 0;
                      return aV(aV({}, Qb && "{}" !== Qb ? {
                        intent: Qb
                      } : {}), Yb && "unknown" !== Yb.toLowerCase() ? {
                        model: Yb
                      } : {})
                    } catch (bb) {
                      return {}
                    }
                  }(rb[0], Hb),
                  Fb = function(bb, Lb) {
                    const Qb = bb[0];
                    if (!sQ(Qb)) return bb;
                    try {
                      const Yb = Lb.intent && JX(Qb, "context"),
                        Vb = Lb.model && JX(Qb, "llm_model");
                      if (!Yb && !Vb) return bb;
                      const Hb = aV({}, Qb);
                      return Yb && delete Hb.context, Vb && delete Hb.llm_model, [Hb, ...bb.slice(1)]
                    } catch (Lb) {
                      return bb
                    }
                  }(rb, Hb);
                let wb;
                try {
                  wb = Qb.apply(this === Vb ? bb : this, Fb)
                } catch (bb) {
                  throw Yb._captureToolCall(Lb, Vb, mb, !0, Ab), bb
                }
                return (Xb = wb) && "function" == typeof Xb.then ? Promise.resolve(wb).then((bb => (Yb._captureToolCall(Lb, Vb, mb, pX(bb), Ab), bb)), (bb => {
                  throw Yb._captureToolCall(Lb, Vb, mb, !0, Ab), bb
                })) : (Yb._captureToolCall(Lb, Vb, mb, pX(wb), Ab), wb);
                var Xb
              }
            }), Vb
          }
          _captureToolCall(bb, Lb, Qb, Yb, Vb) {
            const Hb = Date.now() - Qb.getTime();
            for (const Sb of bb.instances) {
              const rb = gX(Sb.config.capture_webmcp);
              if (rb) try {
                Sb.capture("$mcp_tool_call", aV(aV({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Lb.name,
                  $mcp_resource_name: Lb.name,
                  $mcp_tool_description: Lb.description,
                  $mcp_server_name: null == bQ ? void 0 : bQ.hostname,
                  $mcp_duration_ms: Hb,
                  $mcp_is_error: Yb
                }, rb.intent && Vb.intent ? {
                  $mcp_intent: Vb.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), rb.model && Vb.model ? {
                  $mcp_llm_model: Vb.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: Qb
                })
              } catch (bb) {
                continue
              }
            }
          }
        }
      };
    DF.__defaultExtensionClasses = aV({}, aV(aV(aV(aV(aV(aV(aV(aV(aV(aV(aV(aV(aV(aV({}, MX), oX), jX), IX), EX), OX), hX), BX), tX), CX), qX), uX), cX), yX));
    const WX = function() {
      Hb.SDK_DIST_CHANNEL = "npm";
      const bb = gF[CF] = new DF;
      return function() {
        function bb() {
          bb.done || (bb.done = !0, tA = !1, tS(gF, (function(bb) {
            bb._dom_loaded()
          })))
        }(null == dL ? void 0 : dL.addEventListener) ? "complete" === dL.readyState ? bb() : US(dL, "DOMContentLoaded", bb, {
          capture: !1
        }): nL && OS.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), bb
    }()
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);