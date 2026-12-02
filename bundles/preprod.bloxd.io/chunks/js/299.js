export const id = 299;
export const ids = [299];
export const modules = {
  42875: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => sj,
      i: () => Rk
    });
    const tV = "0.9.4",
      pV = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: tV
      };
    var fV = pV;
    const IV = "$early_access_features",
      SV = "$active_feature_flags",
      gV = "$feature_flag_details",
      jV = "$feature_flag_errors",
      ZV = "$feature_flag_evaluated_at",
      cV = "$feature_flag_request_id",
      bV = "$minimal_flag_called_events",
      kV = "$enabled_feature_flags",
      LV = "$stored_group_properties",
      TV = "$stored_person_properties",
      wV = "$flag_call_reported",
      nV = "$flag_call_reported_session_id",
      eV = "$feature_flag_payloads",
      sV = "$override_feature_flags",
      YV = "$override_feature_flag_payloads",
      UV = "visibilitychange",
      CV = "$people_distinct_id",
      lV = "distinct_id",
      EV = "$device_id",
      OV = "$device_model",
      FV = "__alias",
      KV = "__cmpns",
      rV = "$fbc",
      WV = "$fbc_persistence",
      dV = "$fbp",
      aV = "$fbp_persistence",
      iV = "__timers",
      zV = "$autocapture_disabled_server_side",
      uV = "$heatmaps_enabled_server_side",
      vV = "$exception_capture_enabled_server_side",
      DV = "$error_tracking_suppression_rules",
      BV = "$error_tracking_capture_extension_exceptions",
      QV = "$web_vitals_enabled_server_side",
      oV = "$dead_clicks_enabled_server_side",
      hV = "$product_tours_enabled_server_side",
      qV = "$logs_capture_enabled_server_side",
      GV = "$web_vitals_allowed_metrics",
      JV = "$session_recording_remote_config",
      NV = "$session_recording_enabled_server_side",
      RV = "$replay_sample_rate",
      MV = "$replay_override_sampling",
      AV = "$replay_override_linked_flag",
      yV = "$replay_override_url_trigger",
      xV = "$replay_override_event_trigger",
      HV = "$sesid",
      mV = "$session_is_sampled",
      VX = "$session_past_minimum_duration",
      XX = "$session_recording_url_trigger_activated_session",
      PX = "$session_recording_event_trigger_activated_session",
      tX = "$debug_first_full_snapshot_timestamp",
      pX = "$sess_rec_flush_size",
      fX = "$groups",
      IX = "$surveys",
      SX = "$surveys_loaded_at",
      gX = "$surveys_activated",
      jX = "$surveys_activated_session",
      ZX = "$surveys_activated_timestamps",
      cX = "ph_product_tours",
      bX = "$product_tours_activated",
      kX = "$product_tours_activated_session",
      LX = "$conversations_widget_session_id",
      TX = "$conversations_ticket_id",
      wX = "$conversations_widget_state",
      nX = "$conversations_user_traits",
      eX = "$user_state",
      sX = "$client_session_props",
      YX = "$capture_rate_limit",
      UX = "$initial_campaign_params",
      CX = "$initial_referrer_info",
      lX = "$initial_person_info",
      EX = "$epp",
      OX = "$posthog_cookieless",
      FX = "$cookieless_mode",
      KX = "$sdk_debug_extensions_init_method",
      rX = "$sdk_debug_extensions_init_time_ms",
      WX = "$sdk_debug_recording_script_not_loaded",
      dX = "$sdk_debug_replay_stale_config",
      aX = "$sdk_debug_replay_event_trigger_status",
      iX = "$sdk_debug_replay_linked_flag_trigger_status",
      zX = "$sdk_debug_replay_matched_recording_trigger_groups",
      uX = "$sdk_debug_replay_pending_trigger_conditions",
      vX = "$sdk_debug_replay_remote_trigger_matching_config",
      DX = "$sdk_debug_replay_trigger_groups_count",
      BX = "$sdk_debug_replay_url_trigger_status",
      QX = "$session_recording_start_reason",
      oX = "PostHog loadExternalDependency extension not found.",
      hX = "anonymous",
      qX = "identified",
      GX = "identified_only",
      JX = "beforeunload",
      NX = "$pageview",
      RX = "$pageleave",
      MX = "$identify",
      AX = "$groupidentify",
      yX = "u" > typeof window ? window : void 0,
      xX = "u" > typeof globalThis ? globalThis : yX,
      HX = null == xX ? void 0 : xX.navigator,
      mX = null == xX ? void 0 : xX.document,
      VP = null == xX ? void 0 : xX.location,
      XP = null == xX ? void 0 : xX.fetch,
      PP = (null == xX ? void 0 : xX.XMLHttpRequest) && "withCredentials" in new xX.XMLHttpRequest ? xX.XMLHttpRequest : void 0,
      tP = null == xX ? void 0 : xX.AbortController,
      pP = null == xX ? void 0 : xX.CompressionStream,
      fP = null == HX ? void 0 : HX.userAgent,
      IP = "undefined" != typeof globalThis ? globalThis : yX;
    IP && "undefined" == typeof self && (IP.self = IP), IP && "undefined" == typeof File && (IP.File = function() {});
    const SP = null != yX ? yX : {};
    var gP = function(VV) {
        return VV.AnonymousId = "anonymous_id", VV.DistinctId = "distinct_id", VV.Props = "props", VV.EnablePersonProcessing = "enable_person_processing", VV.PersonMode = "person_mode", VV.FeatureFlagDetails = "feature_flag_details", VV.FeatureFlags = "feature_flags", VV.FeatureFlagPayloads = "feature_flag_payloads", VV.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", VV.BootstrapFeatureFlags = "bootstrap_feature_flags", VV.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", VV.OverrideFeatureFlags = "override_feature_flags", VV.Queue = "queue", VV.AiQueue = "ai_queue", VV.AiCaptureQueue = "ai_capture_queue", VV.LogsQueue = "logs_queue", VV.OptedOut = "opted_out", VV.SessionId = "session_id", VV.SessionStartTimestamp = "session_start_timestamp", VV.SessionLastTimestamp = "session_timestamp", VV.PersonProperties = "person_properties", VV.GroupProperties = "group_properties", VV.InstalledAppBuild = "installed_app_build", VV.InstalledAppVersion = "installed_app_version", VV.SessionReplay = "session_replay", VV.PushRegistered = "push_registered", VV.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", VV.SurveyLastSeenDate = "survey_last_seen_date", VV.SurveysInProgress = "surveys_in_progress", VV.SurveysSeen = "surveys_seen", VV.Surveys = "surveys", VV.RemoteConfig = "remote_config", VV.FlagsEndpointWasHit = "flags_endpoint_was_hit", VV.DeviceId = "device_id", VV
      }({}),
      jP = function(VV) {
        return VV.GZipJS = "gzip-js", VV.Base64 = "base64", VV
      }({});
    const ZP = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      cP = ["token"];

    function bP(VV, XV) {
      return -1 !== VV.indexOf(XV)
    }
    const kP = function(VV) {
        return VV.trim()
      },
      LP = function(VV) {
        return VV.replace(/^\$/, "")
      };

    function TP(VV) {
      var XV;
      const PV = [];
      return null !== (XV = JSON.stringify(VV, (function(VV, XV) {
        if ("bigint" == typeof XV) return XV.toString();
        if ("function" != typeof XV && "symbol" != typeof XV) {
          if (XV instanceof Error) return {
            name: XV.name,
            message: XV.message,
            stack: XV.stack
          };
          if (XV && "object" == typeof XV) {
            for (; PV.length > 0 && PV[PV.length - 1] !== this;) PV.pop();
            if (PV.includes(XV)) return "[Circular]";
            PV.push(XV)
          }
          return XV
        }
      }))) && void 0 !== XV ? XV : "null"
    }
    const wP = Object.prototype,
      nP = wP.hasOwnProperty,
      eP = wP.toString,
      sP = Array.isArray || function(VV) {
        return "[object Array]" === eP.call(VV)
      },
      YP = VV => "function" == typeof VV,
      UP = VV => VV === Object(VV) && !sP(VV),
      CP = VV => {
        if (UP(VV)) {
          for (const XV in VV)
            if (nP.call(VV, XV)) return !1;
          return !0
        }
        return !1
      },
      lP = VV => void 0 === VV,
      EP = VV => "[object String]" == eP.call(VV),
      OP = VV => EP(VV) && 0 === VV.trim().length,
      FP = VV => null === VV,
      KP = VV => lP(VV) || FP(VV),
      rP = VV => "[object Number]" == eP.call(VV) && VV == VV,
      WP = VV => rP(VV) && VV > 0,
      dP = VV => "[object Boolean]" === eP.call(VV),
      aP = VV => bP(ZP, VV),
      iP = VV => bP(cP, VV);

    function zP(VV) {
      return null === VV || "object" != typeof VV
    }

    function uP(VV, XV) {
      return {}.toString.call(VV) === `[object ${XV}]`
    }

    function vP(VV) {
      switch ({}.toString.call(VV)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return BP(VV, Error)
      }
    }

    function DP(VV) {
      return "u" > typeof Event && BP(VV, Event)
    }

    function BP(VV, XV) {
      try {
        return VV instanceof XV
      } catch (VV) {
        return !1
      }
    }
    const QP = [!0, "true", 1, "1", "yes"],
      oP = VV => bP(QP, VV),
      hP = [!1, "false", 0, "0", "no"];

    function qP(VV, XV, PV, tV, pV, fV, IV) {
      try {
        var SV = VV[fV](IV),
          gV = SV.value
      } catch (VV) {
        return void PV(VV)
      }
      SV.done ? XV(gV) : Promise.resolve(gV).then(tV, pV)
    }

    function GP(VV) {
      return function() {
        var XV = this,
          PV = arguments;
        return new Promise((function(tV, pV) {
          var fV = VV.apply(XV, PV);

          function IV(VV) {
            qP(fV, tV, pV, IV, SV, "next", VV)
          }

          function SV(VV) {
            qP(fV, tV, pV, IV, SV, "throw", VV)
          }
          IV(void 0)
        }))
      }
    }
    const JP = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      NP = new Map,
      RP = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!VV) return !1;
        const PV = function(VV, XV) {
            let PV = "";
            for (let tV = 0; XV.length > tV; tV++) {
              const VV = XV[tV];
              PV += VV.length + ":" + VV
            }
            return VV.length + ":" + VV + "|" + XV.length + ":" + PV
          }(VV, XV),
          tV = NP.get(PV);
        if (void 0 !== tV) return tV;
        const pV = VV.toLowerCase(),
          fV = JP.concat(XV).some((VV => -1 !== pV.indexOf(VV.toLowerCase())));
        return 256 > NP.size || NP.clear(), NP.set(PV, fV), fV
      };

    function MP(VV, XV, PV, tV, pV) {
      return XV > PV && (tV.warn("min cannot be greater than max."), XV = PV), rP(VV) ? VV > PV ? (tV.warn(" cannot be  greater than max: " + PV + ". Using max value instead."), PV) : XV > VV ? (tV.warn(" cannot be less than min: " + XV + ". Using min value instead."), XV) : VV : (tV.warn(" must be a number. using max or fallback. max: " + PV + ", fallback: " + pV), MP(null != pV ? pV : PV, XV, PV, tV))
    }
    var AP = class {
      constructor(VV) {
        this._buckets = {}, this._onBucketRateLimited = VV._onBucketRateLimited, this._bucketSize = MP(VV.bucketSize, 0, 100, VV._logger), this._refillRate = MP(VV.refillRate, 0, this._bucketSize, VV._logger), this._refillInterval = MP(VV.refillInterval, 0, 864e5, VV._logger)
      }
      _applyRefill(VV, XV) {
        const PV = Math.floor((XV - VV.lastAccess) / this._refillInterval);
        PV > 0 && (VV.tokens = Math.min(VV.tokens + PV * this._refillRate, this._bucketSize), VV.lastAccess = VV.lastAccess + PV * this._refillInterval)
      }
      consumeRateLimit(VV) {
        var XV;
        const PV = Date.now(),
          tV = String(VV);
        let pV = this._buckets[tV];
        return pV ? this._applyRefill(pV, PV) : (pV = {
          tokens: this._bucketSize,
          lastAccess: PV
        }, this._buckets[tV] = pV), 0 === pV.tokens || (pV.tokens--, 0 === pV.tokens && (null === (XV = this._onBucketRateLimited) || void 0 === XV || XV.call(this, VV)), 0 === pV.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const yP = "Mobile",
      xP = "Android",
      HP = "Tablet",
      mP = "Android Tablet",
      Vt = "iPad",
      Xt = "Apple Watch",
      Pt = "Safari",
      tt = "BlackBerry",
      pt = "Samsung Internet",
      ft = "Chrome",
      It = "Chrome iOS",
      St = "Internet Explorer",
      gt = "Internet Explorer Mobile",
      jt = "Opera",
      Zt = "Microsoft Edge",
      ct = "Firefox",
      bt = "Firefox iOS",
      kt = "Nintendo",
      Lt = "PlayStation",
      Tt = "Xbox",
      wt = "Android Mobile",
      nt = "Mobile Safari",
      et = "Windows",
      st = "Windows Phone",
      Yt = "Nokia",
      Ut = "Ouya",
      Ct = "Generic " + yP.toLowerCase(),
      lt = "Generic " + HP.toLowerCase(),
      Et = "Konqueror",
      Ot = "Oculus Browser",
      Ft = "Vivaldi",
      Kt = "Yandex",
      rt = "Whale",
      Wt = "DuckDuckGo",
      dt = "Pale Moon",
      it = "Waterfox",
      zt = "Brave",
      ut = "Claude",
      vt = "Codex",
      Dt = "ChatGPT",
      Bt = "Google Search App",
      Qt = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      ot = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      ht = new RegExp(Tt, "i"),
      qt = new RegExp("PlayStation \\w+", "i"),
      Gt = new RegExp("Nintendo \\w+", "i"),
      Jt = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Nt = {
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
      Rt = function(VV, XV, PV, tV) {
        XV = XV || "";
        const pV = function(VV) {
          return (null == VV ? void 0 : VV.brave) ? zt : null
        }(PV);
        return pV || ((null == tV ? void 0 : tV.detectGoogleSearchApp) && bP(VV, "GSA/") ? Bt : bP(VV, " OPR/") && bP(VV, "Mini") ? "Opera Mini" : bP(VV, " OPR/") ? jt : Jt.test(VV) ? tt : bP(VV, "IEMobile") || bP(VV, "WPDesktop") ? gt : bP(VV, "OculusBrowser") ? Ot : bP(VV, "SamsungBrowser") ? pt : bP(VV, "Edge") || bP(VV, "Edg/") ? Zt : bP(VV, "Vivaldi/") ? Ft : bP(VV, "YaBrowser/") ? Kt : bP(VV, "Whale/") ? rt : bP(VV, "DuckDuckGo/") || bP(VV, "Ddg/") ? Wt : bP(VV, "Claude/") ? ut : bP(VV, "Codex/") ? vt : bP(VV, "ChatGPT/") ? Dt : bP(VV, "FBIOS") ? "Facebook Mobile" : bP(VV, "UCWEB") || bP(VV, "UCBrowser") ? "UC Browser" : bP(VV, "CriOS") ? It : bP(VV, "CrMo") || bP(VV, ft) ? ft : bP(VV, xP) && bP(VV, Pt) ? wt : bP(VV, "FxiOS") ? bt : bP(VV.toLowerCase(), Et.toLowerCase()) ? Et : bP(VV, "Brave/") ? zt : ((VV, XV) => XV && bP(XV, "Apple") || function(VV) {
          return bP(VV, Pt) && !bP(VV, ft) && !bP(VV, xP)
        }(VV))(VV, XV) ? bP(VV, yP) ? nt : Pt : bP(VV, "PaleMoon/") ? dt : bP(VV, "Waterfox/") ? it : bP(VV, ct) ? ct : bP(VV, "MSIE") || bP(VV, "Trident/") ? St : bP(VV, "Gecko") ? ct : "")
      },
      Mt = {
        [gt]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Zt]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [ft]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [It]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [Pt]: [Qt],
        [nt]: [Qt],
        [jt]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [ct]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [bt]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Et]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [tt]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Qt],
        [wt]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [pt]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Ot]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Ft]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Kt]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [rt]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [zt]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [ut]: [ot],
        [vt]: [ot],
        [Dt]: [ot],
        [Wt]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [dt]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [it]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Bt]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [St]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      At = function(VV, XV, PV, tV) {
        const pV = Rt(VV, XV, PV, tV),
          fV = Mt[pV];
        if (lP(fV)) return null;
        for (let IV = 0; fV.length > IV; IV++) {
          const XV = VV.match(fV[IV]);
          if (XV) return parseFloat(XV[XV.length - 2])
        }
        return null
      },
      yt = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), VV => [Tt, VV && VV[1] || ""]],
        [new RegExp(kt, "i"), [kt, ""]],
        [new RegExp(Lt, "i"), [Lt, ""]],
        [Jt, [tt, ""]],
        [new RegExp(et, "i"), (VV, XV) => {
          if (/Phone/.test(XV) || /WPDesktop/.test(XV)) return [st, ""];
          if (new RegExp(yP).test(XV) && !/IEMobile\b/.test(XV)) return ["Windows Mobile", ""];
          const PV = /Windows NT ([0-9.]+)/i.exec(XV);
          if (PV && PV[1]) {
            let VV = Nt[PV[1]] || "";
            return /arm/i.test(XV) && (VV = "RT"), [et, VV]
          }
          return [et, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, VV => VV && VV[3] ? ["iOS", [VV[3], VV[4], VV[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, VV => {
          let XV = "";
          return VV && VV.length >= 3 && (XV = lP(VV[2]) ? VV[3] : VV[2]), ["watchOS", XV]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), VV => VV && VV[2] ? [xP, [VV[2], VV[3], VV[4] || "0"].join(".")] : [xP, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, VV => {
          const XV = ["Mac OS X", ""];
          return VV && VV[1] && (XV[1] = [VV[1], VV[2], VV[3] || "0"].join(".")), XV
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      xt = function(VV) {
        for (let XV = 0; yt.length > XV; XV++) {
          const [PV, tV] = yt[XV], pV = PV.exec(VV), fV = pV && (YP(tV) ? tV(pV, VV) : tV);
          if (fV) return fV
        }
        return ["", ""]
      },
      Ht = function(VV) {
        return Gt.test(VV) ? kt : qt.test(VV) ? Lt : ht.test(VV) ? Tt : new RegExp(Ut, "i").test(VV) ? Ut : new RegExp("(Windows Phone|WPDesktop)", "i").test(VV) ? st : /iPad/.test(VV) ? Vt : /iPod/.test(VV) ? "iPod Touch" : /iPhone/.test(VV) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(VV) ? Xt : Jt.test(VV) ? tt : /(kobo)\s(ereader|touch)/i.test(VV) ? "Kobo" : new RegExp(Yt, "i").test(VV) ? Yt : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(VV) || /(kf[a-z]+)( bui|\)).+silk\//i.test(VV) ? "Kindle Fire" : /(Android|ZTE)/i.test(VV) ? new RegExp(yP).test(VV) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(VV) || /pixel[\daxl ]{1,6}/i.test(VV) && !/pixel c/i.test(VV) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(VV) || /lmy47v/i.test(VV) && !/QTAQZ3/i.test(VV) ? xP : mP : new RegExp("(pda|Mobile)", "i").test(VV) ? Ct : new RegExp(HP, "i").test(VV) && !new RegExp("Tablet pc", "i").test(VV) ? lt : ""
      },
      mt = function(VV, XV) {
        var PV;
        const tV = Ht(VV);
        return tV === Vt || tV === mP || "Kobo" === tV || "Kindle Fire" === tV || tV === lt ? HP : tV === kt || tV === Tt || tV === Lt || tV === Ut ? "Console" : tV === Xt ? "Wearable" : tV ? yP : "Android" === (null == XV ? void 0 : XV.userAgentDataPlatform) && (null !== (PV = null == XV ? void 0 : XV.maxTouchPoints) && void 0 !== PV ? PV : 0) > 0 ? 600 > Math.min(null !== (pV = null == XV ? void 0 : XV.screenWidth) && void 0 !== pV ? pV : 0, null !== (fV = null == XV ? void 0 : XV.screenHeight) && void 0 !== fV ? fV : 0) / (null !== (IV = null == XV ? void 0 : XV.devicePixelRatio) && void 0 !== IV ? IV : 1) ? yP : HP : "Desktop";
        var pV, fV, IV
      },
      Vp = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      Xp = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Vp],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Vp],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Vp],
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
      Pp = "[Truncated]",
      tp = "[Unserializable]";

    function pp(VV) {
      let XV = "";
      for (let PV = 0; VV.length > PV; PV++) {
        const tV = VV.charCodeAt(PV);
        if (55296 > tV || tV > 56319) XV += 56320 > tV || tV > 57343 ? VV[PV] : "\ufffd";
        else {
          const tV = VV.charCodeAt(PV + 1);
          56320 > tV || tV > 57343 ? XV += "\ufffd" : (XV += VV[PV] + VV[PV + 1], PV++)
        }
      }
      return XV
    }

    function fp(VV, XV) {
      if (!XV) return VV;
      let PV = [];
      try {
        PV = Object.keys(XV)
      } catch (VV) {
        PV = []
      }
      for (const tV of PV) {
        let PV;
        try {
          PV = XV[tV]
        } catch (VV) {
          PV = tp
        }
        Object.defineProperty(VV, tV, {
          value: PV,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return VV
    }
    Date, Date;
    const Ip = 3e5;
    var Sp = class {
      record(VV) {
        if ("too-large" === VV.kind) return;
        if ("retry-later" !== VV.kind) return void this.reset();
        if (!VV.retryAfterMs) return;
        const XV = this.isOpen(),
          PV = Date.now(),
          tV = Math.min(VV.retryAfterMs, Ip);
        if (!XV) return this._installedAt = PV, void(this._until = PV + tV);
        this._until = Math.max(this._until, Math.min(PV + tV, this._installedAt + Ip))
      }
      remainingMs() {
        const VV = Date.now();
        if (this._installedAt - 5e3 > VV) return this.reset(), 0;
        const XV = Math.min(Ip, Math.max(0, this._until - VV));
        return 0 === XV && this.reset(), XV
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
    const gp = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function jp(VV, XV) {
      return "string" == typeof(PV = VV) && gp.test(PV) ? VV : XV();
      var PV
    }

    function Zp(VV, XV) {
      const PV = new Error(XV);
      try {
        Object.defineProperty(PV, "name", {
          value: VV,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (VV) {}
      return PV
    }

    function cp(VV) {
      return VV ? VV.split("#")[0] : VV
    }

    function bp(VV) {
      try {
        return VV()
      } catch (VV) {
        return
      }
    }

    function kp(VV, XV) {
      const PV = setTimeout(VV, XV);
      return null != PV && PV.unref && (null == PV || PV.unref()), PV
    }

    function Lp(VV, XV, PV) {
      return Tp.apply(this, arguments)
    }

    function Tp() {
      return (Tp = GP((function*(VV, XV, PV) {
        let tV;
        try {
          return yield Promise.race([VV, new Promise(((VV, pV) => {
            tV = kp((() => {
              try {
                null == PV || PV(), VV()
              } catch (VV) {
                pV(VV)
              }
            }), XV)
          }))])
        } finally {
          clearTimeout(tV)
        }
      }))).apply(this, arguments)
    }

    function wp(VV) {
      return wp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(VV) {
        return typeof VV
      } : function(VV) {
        return VV && "function" == typeof Symbol && VV.constructor === Symbol && VV !== Symbol.prototype ? "symbol" : typeof VV
      }, wp(VV)
    }

    function np(VV, XV, PV) {
      return (XV = function(VV) {
        var XV = function(VV) {
          if ("object" != wp(VV) || !VV) return VV;
          var XV = VV[Symbol.toPrimitive];
          if (void 0 !== XV) {
            var PV = XV.call(VV, "string");
            if ("object" != wp(PV)) return PV;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(VV)
        }(VV);
        return "symbol" == wp(XV) ? XV : XV + ""
      }(XV)) in VV ? Object.defineProperty(VV, XV, {
        value: PV,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : VV[XV] = PV, VV
    }

    function ep(VV, XV) {
      var PV = Object.keys(VV);
      if (Object.getOwnPropertySymbols) {
        var tV = Object.getOwnPropertySymbols(VV);
        XV && (tV = tV.filter((function(XV) {
          return Object.getOwnPropertyDescriptor(VV, XV).enumerable
        }))), PV.push.apply(PV, tV)
      }
      return PV
    }

    function sp(VV) {
      for (var XV = 1; arguments.length > XV; XV++) {
        var PV = null != arguments[XV] ? arguments[XV] : {};
        XV % 2 ? ep(Object(PV), !0).forEach((function(XV) {
          np(VV, XV, PV[XV])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(VV, Object.getOwnPropertyDescriptors(PV)) : ep(Object(PV)).forEach((function(XV) {
          Object.defineProperty(VV, XV, Object.getOwnPropertyDescriptor(PV, XV))
        }))
      }
      return VV
    }
    let Yp, Up, Cp, lp;

    function Ep(VV) {
      var XV;
      const PV = globalThis._posthogChunkIds,
        tV = globalThis._debugIds;
      if (!PV && !tV) return;
      const pV = PV ? Object.keys(PV) : [],
        fV = tV ? Object.keys(tV) : [];
      if (lp && Op(PV, pV, Up) && Op(tV, fV, Cp)) return lp;
      Up = PV ? sp({}, PV) : void 0, Cp = tV ? sp({}, tV) : void 0, lp = {}, null !== (XV = Yp) && void 0 !== XV || (Yp = {});
      const IV = (XV, PV) => {
        for (const pV of XV) {
          const XV = PV[pV];
          if (!XV) continue;
          const fV = null == Yp ? void 0 : Yp[pV];
          if (fV) {
            lp[fV] = XV;
            continue
          }
          const IV = VV(pV);
          for (let VV = IV.length - 1; VV >= 0; VV--) {
            var tV;
            const PV = null === (tV = IV[VV]) || void 0 === tV ? void 0 : tV.filename;
            if (PV) {
              lp[PV] = XV, Yp[pV] = PV;
              break
            }
          }
        }
      };
      return tV && IV(fV, tV), PV && IV(pV, PV), lp
    }

    function Op(VV, XV, PV) {
      return VV && PV ? XV.length === Object.keys(PV).length && XV.every((XV => VV[XV] === PV[XV])) : VV === PV
    }
    var Fp = class {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = VV, this.stackParser = XV, this.modifiers = PV
      }
      buildFromUnknown(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const PV = XV && XV.mechanism || {
            handled: !0,
            type: "generic"
          },
          tV = this.buildCoercingContext(PV, XV, 0).apply(VV),
          pV = this.buildParsingContext(XV),
          fV = this.parseStacktrace(tV, pV);
        return {
          $exception_list: this.convertToExceptionList(fV, PV),
          $exception_level: "error"
        }
      }
      modifyFrames(VV) {
        var XV = this;
        return GP((function*() {
          for (const PV of VV) PV.stacktrace && PV.stacktrace.frames && sP(PV.stacktrace.frames) && (PV.stacktrace.frames = yield XV.applyModifiers(PV.stacktrace.frames));
          return VV
        }))()
      }
      coerceFallback(VV) {
        var XV;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (XV = VV.syntheticException) || void 0 === XV ? void 0 : XV.stack,
          synthetic: !0
        }
      }
      parseStacktrace(VV, XV) {
        var PV;
        let tV, pV;
        if (null != VV.cause && (tV = this.parseStacktrace(VV.cause, XV)), "" != VV.stack && null != VV.stack) try {
          pV = this.applyChunkIds(this.stackParser(VV.stack, VV.synthetic ? XV.skipFirstLines : 0), XV.chunkIdMap)
        } catch (VV) {}
        return sp(sp({}, VV), {}, {
          cause: tV,
          stack: pV,
          errors: null === (PV = VV.errors) || void 0 === PV ? void 0 : PV.map((VV => this.parseStacktrace(VV, XV)))
        })
      }
      applyChunkIds(VV, XV) {
        return VV.map((VV => (VV.filename && XV && (VV.chunk_id = XV[VV.filename]), VV)))
      }
      applyCoercers(VV, XV) {
        for (const PV of this.coercers)
          if (PV.match(VV)) return PV.coerce(VV, XV);
        return this.coerceFallback(XV)
      }
      applyModifiers(VV) {
        var XV = this;
        return GP((function*() {
          let PV = VV;
          for (const VV of XV.modifiers) PV = yield VV(PV);
          return PV
        }))()
      }
      convertToExceptionList(VV, XV) {
        const PV = [],
          tV = (VV, pV, fV) => {
            var IV;
            const SV = PV.length,
              gV = void 0 === pV ? sp(sp({
                type: "string" == typeof XV.type && XV.type.length > 0 ? XV.type : "generic"
              }, "boolean" == typeof XV.handled ? {
                handled: XV.handled
              } : void 0 === XV.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof XV.synthetic ? XV.synthetic : VV.synthetic,
                exception_id: SV
              }) : {
                type: "chained",
                source: fV,
                synthetic: VV.synthetic,
                exception_id: SV,
                parent_id: pV
              },
              jV = {
                type: VV.type,
                value: VV.value,
                mechanism: gV
              };
            VV.stack && (jV.stacktrace = {
              type: "raw",
              frames: VV.stack
            }), PV.push(jV), VV.cause && tV(VV.cause, SV, "cause");
            for (const XV of null !== (IV = VV.errors) && void 0 !== IV ? IV : []) tV(XV, SV, "member")
          };
        return tV(VV), PV
      }
      buildParsingContext(VV) {
        var XV;
        return {
          chunkIdMap: Ep(this.stackParser),
          skipFirstLines: null !== (XV = VV.skipFirstLines) && void 0 !== XV ? XV : 1
        }
      }
      getAggregateErrors(VV) {
        try {
          if (vP(VV)) {
            let PV = Object.getPrototypeOf(VV);
            for (let tV = 0; PV && 100 > tV; tV++) {
              var XV;
              const tV = null === (XV = Object.getOwnPropertyDescriptor(PV, "constructor")) || void 0 === XV ? void 0 : XV.value;
              if ("function" == typeof tV && "AggregateError" === tV.name) {
                const XV = VV.errors;
                return sP(XV) ? XV : void 0
              }
              PV = Object.getPrototypeOf(PV)
            }
          }
        } catch (VV) {}
      }
      buildCoercingContext(VV, XV) {
        var PV = this;
        let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pV = 0,
          fV = 0,
          IV = !1;
        const SV = new Set,
          gV = [],
          jV = {},
          ZV = function(VV, XV) {
            let tV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const ZV = cV(XV, tV),
              bV = ZV.apply;
            if (ZV.apply = XV => {
                gV.push(VV);
                try {
                  return bV(XV)
                } finally {
                  gV.pop()
                }
              }, tV > 4 || tV > 0 && -1 !== gV.indexOf(VV)) return PV.coerceFallback(ZV);
            const kV = "object" == typeof VV && null !== VV || "function" == typeof VV;
            if (0 === tV && pV >= 50 || kV && SV.has(VV)) return;
            kV && SV.add(VV), 0 === tV && pV++;
            const LV = PV.getAggregateErrors(VV);
            let TV, wV;
            IV || (IV = !!LV);
            try {
              if (TV = PV.applyCoercers(VV, ZV), !TV) throw jV
            } catch (VV) {
              if (VV === jV) return void(0 === tV && pV--);
              if (!IV) throw VV;
              TV = PV.coerceFallback(ZV)
            }
            if (!LV || pV >= 50) return TV;
            try {
              wV = LV.length
            } catch (VV) {
              return TV
            }
            if (!Number.isInteger(wV) || 0 > wV || wV > 4294967295) return TV;
            const nV = [];
            for (let IV = 0; 50 > pV && 1e3 > fV && wV > IV; IV++) {
              let tV;
              fV++;
              try {
                tV = ZV.next(LV[IV])
              } catch (VV) {
                pV++, tV = PV.coerceFallback(cV(XV + 1))
              }
              tV && nV.push(tV)
            }
            return sp(sp({}, TV), {}, {
              errors: nV
            })
          },
          cV = function(PV) {
            let tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return sp(sp({}, XV), {}, {
              syntheticException: 0 == PV ? XV.syntheticException : void 0,
              mechanism: 0 == PV ? VV : {},
              apply(VV) {
                const XV = ZV(VV, PV, tV + 1);
                if (!XV) throw jV;
                return XV
              },
              next: VV => ZV(VV, PV + 1)
            })
          },
          bV = cV(tV);
        return sp(sp({}, bV), {}, {
          apply: VV => {
            var XV;
            return null !== (XV = ZV(VV, tV)) && void 0 !== XV ? XV : this.coerceFallback(bV)
          }
        })
      }
    };
    const Kp = /^([a-z][a-z0-9.+-]+):/i,
      rp = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function Wp(VV) {
      if (!VV || "<anonymous>" === VV) return !1;
      const XV = Kp.exec(VV);
      return !XV || rp.includes(XV[1].toLowerCase())
    }

    function dp(VV, XV, PV, tV, pV) {
      const fV = {
        platform: VV,
        filename: XV,
        function: "<anonymous>" === PV ? "?" : PV,
        in_app: Wp(XV)
      };
      return lP(tV) || (fV.lineno = tV), lP(pV) || (fV.colno = pV), fV
    }
    const ap = (VV, XV) => {
        const PV = -1 !== VV.indexOf("safari-extension"),
          tV = -1 !== VV.indexOf("safari-web-extension");
        return PV || tV ? [-1 !== VV.indexOf("@") ? VV.split("@")[0] : "?", PV ? `safari-extension:${XV}` : `safari-web-extension:${XV}`] : [VV, XV]
      },
      ip = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      zp = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      vp = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Dp = (VV, XV) => {
        const PV = ip.exec(VV);
        if (PV) {
          const [, VV, tV, pV] = PV;
          return dp(XV, VV, "?", +tV, +pV)
        }
        const tV = zp.exec(VV);
        if (tV) {
          if (tV[2] && 0 === tV[2].indexOf("eval")) {
            const VV = vp.exec(tV[2]);
            VV && (tV[2] = VV[1], tV[3] = VV[2], tV[4] = VV[3])
          }
          const [VV, PV] = ap(tV[1] || "?", tV[2]);
          return dp(XV, PV, VV, tV[3] ? +tV[3] : void 0, tV[4] ? +tV[4] : void 0)
        }
      },
      Bp = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Qp = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      op = (VV, XV) => {
        const PV = Bp.exec(VV);
        if (PV) {
          if (PV[3] && PV[3].indexOf(" > eval") > -1) {
            const VV = Qp.exec(PV[3]);
            VV && (PV[1] = PV[1] || "eval", PV[3] = VV[1], PV[4] = VV[2], PV[5] = "")
          }
          let VV = PV[3],
            tV = PV[1] || "?";
          return [tV, VV] = ap(tV, VV), dp(XV, VV, tV, PV[4] ? +PV[4] : void 0, PV[5] ? +PV[5] : void 0)
        }
      },
      hp = /\(error: (.*)\)/;

    function qp(VV, XV) {
      return VV.filename === XV.filename && VV.function === XV.function && VV.module === XV.module && VV.lineno === XV.lineno && VV.colno === XV.colno
    }

    function Gp(VV) {
      for (let XV = 1; 10 >= XV; XV++) {
        const PV = VV.length - 2 * XV;
        if (0 > PV) break;
        let tV = !0;
        for (let pV = 0; XV > pV; pV++)
          if (!qp(VV[PV + pV], VV[PV + XV + pV])) {
            tV = !1;
            break
          } if (tV) {
          for (let tV = 0; XV > tV; tV++) VV[PV + tV] = VV[PV + XV + tV];
          return VV.length = PV + XV, {
            start: PV,
            length: XV
          }
        }
      }
    }

    function Jp(VV, XV) {
      const PV = XV.start + XV.length,
        tV = Rp(VV, XV);
      tV && VV.splice(PV + tV === VV.length ? PV : XV.start, tV)
    }

    function Np(VV, XV) {
      let PV = XV.start;
      for (; PV > 0 && qp(VV[PV - 1], VV[PV - 1 + XV.length]);) PV--;
      return XV.start - PV
    }

    function Rp(VV, XV) {
      const PV = XV.start + XV.length;
      let tV = PV;
      for (; VV.length > tV && qp(VV[tV], VV[tV - XV.length]);) tV++;
      return tV - PV
    }

    function Mp(VV, XV) {
      const PV = XV[0];
      let tV = VV.length - (PV ? Np(VV, PV) : 0);
      for (const pV of XV) tV -= Rp(VV, pV);
      return tV
    }

    function Ap(VV, XV, PV) {
      for (let tV = 0; VV.length > tV; tV++) {
        const pV = VV[(XV + tV) % VV.length],
          fV = VV[(PV + tV) % VV.length];
        if (pV !== fV) return fV > pV
      }
      return !1
    }
    var yp = class {
        match(VV) {
          return this.isDOMException(VV) || this.isDOMError(VV)
        }
        coerce(VV, XV) {
          const PV = EP(VV.stack);
          return {
            type: this.getType(VV),
            value: this.getValue(VV),
            stack: PV ? VV.stack : void 0,
            cause: VV.cause ? XV.next(VV.cause) : void 0,
            synthetic: !1
          }
        }
        getType(VV) {
          return this.isDOMError(VV) ? "DOMError" : "DOMException"
        }
        getValue(VV) {
          const XV = VV.name || (this.isDOMError(VV) ? "DOMError" : "DOMException");
          return VV.message ? `${XV}: ${VV.message}` : XV
        }
        isDOMException(VV) {
          return uP(VV, "DOMException")
        }
        isDOMError(VV) {
          return uP(VV, "DOMError")
        }
      },
      xp = class {
        match(VV) {
          return vP(VV)
        }
        coerce(VV, XV) {
          var PV;
          const tV = this.getStack(VV),
            pV = void 0 === tV ? null === (PV = XV.syntheticException) || void 0 === PV ? void 0 : PV.stack : void 0,
            fV = !!pV;
          return {
            type: this.getType(VV),
            value: this.getMessage(VV, XV),
            stack: null != tV ? tV : pV,
            cause: VV.cause ? XV.next(VV.cause) : void 0,
            synthetic: fV
          }
        }
        getType(VV) {
          return VV.name || VV.constructor.name
        }
        getMessage(VV, XV) {
          const PV = VV.message;
          return String(PV.error && "string" == typeof PV.error.message ? PV.error.message : PV)
        }
        getStack(VV) {
          try {
            const XV = VV.stacktrace;
            if ("string" == typeof XV && XV.length > 0) return XV;
            const PV = VV.stack;
            return "string" == typeof PV && PV.length > 0 ? PV : void 0
          } catch (VV) {
            return
          }
        }
      },
      Hp = class {
        match(VV) {
          return !!uP(VV, "ErrorEvent") && (null != VV.error || this._hasUsableMessage(VV))
        }
        coerce(VV, XV) {
          var PV;
          if (null != VV.error) return XV.apply(VV.error);
          const tV = XV.apply(VV.message);
          return sp(sp({}, tV), {}, {
            stack: null !== (PV = this._buildLocationStack(VV)) && void 0 !== PV ? PV : tV.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(VV) {
          return EP(VV.message) && VV.message.length > 0
        }
        _buildLocationStack(VV) {
          var XV, PV;
          const tV = VV,
            pV = null !== (XV = tV.lineno) && void 0 !== XV ? XV : 0,
            fV = null !== (PV = tV.colno) && void 0 !== PV ? PV : 0;
          if (EP(tV.filename) && 0 !== tV.filename.length && 0 !== pV) return `Error\n    at ${tV.filename}:${pV}:${fV}`
        }
      };
    const mp = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var Vf = class {
      match(VV) {
        return "string" == typeof VV
      }
      coerce(VV, XV) {
        var PV;
        const [tV, pV] = this.getInfos(VV);
        return {
          type: null != tV ? tV : "Error",
          value: null != pV ? pV : VV,
          stack: null === (PV = XV.syntheticException) || void 0 === PV ? void 0 : PV.stack,
          synthetic: !0
        }
      }
      getInfos(VV) {
        let XV = "Error",
          PV = VV;
        const tV = VV.match(mp);
        return tV && (XV = tV[1], PV = tV[2]), [XV, PV]
      }
    };
    const Xf = ["fatal", "error", "warning", "log", "info", "debug"];

    function Pf(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const PV = Object.keys(VV);
      if (PV.sort(), !PV.length) return "[object has no keys]";
      for (let tV = PV.length; tV > 0; tV--) {
        const VV = PV.slice(0, tV).join(", ");
        if (XV >= VV.length) return tV === PV.length ? VV : VV.length > XV ? `${VV.slice(0,XV)}...` : VV
      }
      return ""
    }
    var tf = class {
        match(VV) {
          return "object" == typeof VV && null !== VV
        }
        coerce(VV, XV) {
          var PV, tV;
          const pV = this.getErrorPropertyFromObject(VV);
          return pV ? XV.apply(pV) : {
            type: this.getType(VV),
            value: this.getValue(VV),
            stack: null !== (PV = this.getStack(VV)) && void 0 !== PV ? PV : null === (tV = XV.syntheticException) || void 0 === tV ? void 0 : tV.stack,
            level: this.isSeverityLevel(VV.level) ? VV.level : "error",
            synthetic: !0
          }
        }
        getType(VV) {
          if (DP(VV)) return VV.constructor.name;
          const XV = "name" in VV ? VV.name : void 0;
          return EP(XV) && !OP(XV) ? XV : "Error"
        }
        getValue(VV) {
          if ("name" in VV && "string" == typeof VV.name) {
            let XV = `'${VV.name}' captured as exception`;
            return "message" in VV && "string" == typeof VV.message && (XV += ` with message: '${VV.message}'`), XV
          }
          if ("message" in VV && "string" == typeof VV.message) return VV.message;
          const XV = this.getObjectClassName(VV);
          return `${XV&&"Object"!==XV?`'${XV}'`:"Object"} captured as exception with keys: ${Pf(VV)}`
        }
        isSeverityLevel(VV) {
          return EP(VV) && !OP(VV) && Xf.indexOf(VV) >= 0
        }
        getStack(VV) {
          try {
            return EP(VV.stacktrace) && VV.stacktrace.length > 0 ? VV.stacktrace : EP(VV.stack) && VV.stack.length > 0 ? VV.stack : void 0
          } catch (VV) {
            return
          }
        }
        getErrorPropertyFromObject(VV) {
          for (const XV in VV)
            if ({}.hasOwnProperty.call(VV, XV)) {
              const PV = VV[XV];
              if (vP(PV)) return PV
            }
        }
        getObjectClassName(VV) {
          try {
            const XV = Object.getPrototypeOf(VV);
            return XV ? XV.constructor.name : void 0
          } catch (VV) {
            return
          }
        }
      },
      pf = class {
        match(VV) {
          return DP(VV)
        }
        coerce(VV, XV) {
          var PV;
          const tV = VV.constructor.name;
          return {
            type: tV,
            value: `${tV} captured as exception with keys: ${Pf(VV)}`,
            stack: null === (PV = XV.syntheticException) || void 0 === PV ? void 0 : PV.stack,
            synthetic: !0
          }
        }
      },
      ff = class {
        match(VV) {
          return zP(VV)
        }
        coerce(VV, XV) {
          var PV;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(VV)}`,
            stack: null === (PV = XV.syntheticException) || void 0 === PV ? void 0 : PV.stack,
            synthetic: !0
          }
        }
      },
      If = class {
        match(VV) {
          return uP(VV, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(VV)
        }
        isCustomEventWrappingRejection(VV) {
          if (!DP(VV)) return !1;
          try {
            const XV = VV.detail;
            return null != XV && "object" == typeof XV && "reason" in XV
          } catch (VV) {
            return !1
          }
        }
        coerce(VV, XV) {
          var PV;
          const tV = this.getUnhandledRejectionReason(VV);
          return zP(tV) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(tV)}`,
            stack: null === (PV = XV.syntheticException) || void 0 === PV ? void 0 : PV.stack,
            synthetic: !0
          } : XV.apply(tV)
        }
        getUnhandledRejectionReason(VV) {
          try {
            if ("reason" in VV) return VV.reason;
            if ("detail" in VV && null != VV.detail && "object" == typeof VV.detail && "reason" in VV.detail) return VV.detail.reason
          } catch (VV) {}
          return VV
        }
      };
    const Sf = "$message",
      gf = "$timestamp",
      jf = new Set([Sf, gf]),
      Zf = {
        enabled: !0,
        max_bytes: 32768
      };

    function bf(VV) {
      var XV;
      return VV ? {
        enabled: null !== (XV = VV.enabled) && void 0 !== XV ? XV : Zf.enabled,
        max_bytes: Lf(VV.max_bytes, Zf.max_bytes)
      } : sp({}, Zf)
    }
    var kf = class {
      constructor(VV) {
        this._entries = [], this._totalBytes = 0, this._config = bf(VV)
      }
      setConfig(VV) {
        this._config = bf(VV), this._trimToMaxBytes()
      }
      add(VV) {
        const XV = function(VV) {
          let XV;
          try {
            XV = TP(VV)
          } catch (VV) {
            return
          }
          try {
            const VV = JSON.parse(XV);
            if (!UP(VV)) return;
            const PV = VV,
              tV = PV[Sf],
              pV = PV[gf];
            if (!EP(tV) || 0 === tV.trim().length) return;
            if (!EP(pV) && !rP(pV)) return;
            return {
              step: PV,
              json: XV
            }
          } catch (VV) {
            return
          }
        }(VV);
        if (!XV) return;
        const PV = function(VV) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(VV).length;
          const XV = encodeURIComponent(VV);
          let PV = 0;
          for (let tV = 0; XV.length > tV; tV++) "%" === XV[tV] ? (PV += 1, tV += 2) : PV += 1;
          return PV
        }(XV.json);
        PV > this._config.max_bytes || (this._entries.push({
          step: XV.step,
          bytes: PV
        }), this._totalBytes += PV, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((VV => VV.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const VV = this._entries.shift();
          VV && (this._totalBytes -= VV.bytes)
        }
      }
    };

    function Lf(VV, XV) {
      if (!rP(VV) || 1 / 0 === VV || -1 / 0 === VV) return XV;
      const PV = Math.floor(VV);
      return 0 > PV ? XV : PV
    }
    const Tf = VV => {
      if ("string" != typeof VV) return VV;
      try {
        return JSON.parse(VV)
      } catch (pV) {
        return VV
      }
    };

    function wf(VV) {
      return "string" == typeof VV || VV
    }

    function nf(VV) {
      return "string" == typeof VV ? VV : void 0
    }
    const ef = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      sf = "NativeGzipValidationError",
      Yf = VV => VV.length >= 2 && 31 === VV[0] && 139 === VV[1],
      Uf = (VV, XV) => VV === jP.GZipJS || XV === jP.GZipJS || "gzip" === XV,
      Cf = VV => !(!VV || "object" != typeof VV) && "NotReadableError" === ("name" in VV ? String(VV.name) : "");
    let lf;
    const Ef = VV => {
        throw Zp(sf, `Native gzip produced invalid output: ${VV}`)
      },
      Of = (Ff = GP((function*(VV, XV) {
        18 > VV.size && Ef("too-short");
        const PV = new Uint8Array(yield VV.slice(0, 10).arrayBuffer());
        Yf(PV) && 8 === PV[2] || Ef("invalid-header");
        const tV = new DataView(yield VV.slice(VV.size - 8).arrayBuffer());
        tV.getUint32(0, !0) !== (VV => {
          const XV = (() => {
            if (lf) return lf;
            lf = [];
            for (let VV = 0; 256 > VV; VV++) {
              let XV = VV;
              for (let VV = 0; 8 > VV; VV++) XV = 1 & XV ? 3988292384 ^ XV >>> 1 : XV >>> 1;
              lf[VV] = XV >>> 0
            }
            return lf
          })();
          let PV = 4294967295;
          for (let tV = 0; VV.length > tV; tV++) PV = XV[255 & (PV ^ VV[tV])] ^ PV >>> 8;
          return (4294967295 ^ PV) >>> 0
        })(XV) && Ef("invalid-crc");
        const pV = XV.length >>> 0;
        tV.getUint32(4, !0) !== pV && Ef("invalid-size")
      })), function(VV, XV) {
        return Ff.apply(this, arguments)
      });
    var Ff;

    function Kf() {
      return Kf = GP((function*(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          PV = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const XV = (new TextEncoder).encode(VV),
            PV = new globalThis.CompressionStream("gzip"),
            pV = PV.writable.getWriter(),
            fV = pV.write(XV).then((() => pV.close())).catch((tV = GP((function*(VV) {
              try {
                yield pV.abort(VV)
              } catch (VV) {}
              throw VV
            })), function(VV) {
              return tV.apply(this, arguments)
            })),
            IV = new Response(PV.readable).blob(),
            [SV] = yield Promise.all([IV, fV]);
          return yield Of(SV, XV), SV
        } catch (VV) {
          if (null == PV ? void 0 : PV.rethrow) throw VV;
          return XV && console.error("Failed to gzip compress data", VV), null
        }
        var tV
      })), Kf.apply(this, arguments)
    }

    function rf(VV, XV) {
      if (null == VV) return {};
      var PV, tV, pV = function(VV, XV) {
        if (null == VV) return {};
        var PV = {};
        for (var tV in VV)
          if ({}.hasOwnProperty.call(VV, tV)) {
            if (XV.includes(tV)) continue;
            PV[tV] = VV[tV]
          } return PV
      }(VV, XV);
      if (Object.getOwnPropertySymbols) {
        var fV = Object.getOwnPropertySymbols(VV);
        for (tV = 0; fV.length > tV; tV++) XV.includes(PV = fV[tV]) || {}.propertyIsEnumerable.call(VV, PV) && (pV[PV] = VV[PV])
      }
      return pV
    }
    const Wf = "[redacted]",
      df = /^[A-Za-z0-9+/\n\r]+=*$/,
      af = /^[A-Za-z0-9_-]+={0,2}$/,
      zf = /[-_]/,
      uf = /^data:[^,\s]*;base64,/i,
      vf = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Df = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Bf = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      Qf = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      of = /[\s<>"]/,
      hf = new RegExp(Qf.source, "i"),
      qf = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Gf = new RegExp(`^${qf.source}`, "i"),
      Jf = new RegExp(qf.source, "gi"),
      Nf = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Rf = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      Mf = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      Af = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      yf = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      xf = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      Hf = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      mf = /\b\d(?:[ ./-]?\d){12,}\b/g,
      VI = /\d+/g,
      XI = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      PI = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function tI(VV) {
      return function(VV) {
        return Bf.test(VV)
      }(VV) || Nf.test(VV) || Rf.test(VV)
    }

    function pI(VV) {
      return VV.split("&", 129).length > 128
    }

    function fI(VV, XV, PV) {
      return tI(VV) || XV.includes(";") && function(VV) {
        return VV.split(";").some((VV => tI(VV.split("=", 1)[0])))
      }(XV) ? Wf : hf.test(XV) ? PV ? cI(XV, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Wf : XV
    }

    function II(VV, XV) {
      const PV = new URLSearchParams;
      let tV = !1,
        pV = !1;
      for (const [fV, IV] of new URLSearchParams(VV)) {
        const VV = bI(fV),
          SV = bI(IV);
        tV || (tV = VV !== fV || SV !== IV);
        const gV = fI(VV, SV, XV);
        tV || (tV = gV !== SV), pV = tI(VV) || gV !== SV, PV.append(VV, gV)
      }
      return {
        changed: tV,
        lastFieldSensitive: pV,
        serialized: PV.toString()
      }
    }

    function SI(VV, XV) {
      if (!VV.includes("=")) return {
        value: gI(VV, XV),
        lastFieldSensitive: !1
      };
      const PV = II(VV, XV);
      return {
        value: PV.changed ? PV.serialized : VV,
        lastFieldSensitive: PV.lastFieldSensitive
      }
    }

    function gI(VV, XV) {
      return XV ? cI(VV, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : hf.test(VV) ? Wf : VV
    }

    function jI(VV, XV, PV) {
      return "#" === VV ? !XV.fragment && (XV.fragment = !0) : "?" === VV && (XV.fragment ? "=" !== PV && !XV.fragmentQuery && (XV.fragmentQuery = !0) : !XV.query && (XV.query = !0))
    }

    function ZI(VV, XV) {
      var PV;
      if (VV.length > 8192 && Gf.test(VV)) return Wf;
      const {
        address: tV,
        suffix: pV
      } = XV.stripPunctuation ? function(VV) {
        let XV = VV.length;
        for (; XV > 0 && ".,;:!?)]}'".includes(VV[XV - 1]);) XV--;
        return {
          address: VV.slice(0, XV),
          suffix: VV.slice(XV)
        }
      }(VV) : {
        address: VV,
        suffix: ""
      };
      let fV;
      try {
        fV = new URL(tV)
      } catch (VV) {
        return Wf + pV
      }
      const IV = fV.search.slice(1),
        SV = "" !== fV.hash,
        gV = function(VV) {
          const XV = VV.slice(1),
            PV = XV.indexOf("?");
          return 0 > PV ? {
            head: XV,
            tail: null
          } : {
            head: XV.slice(0, PV),
            tail: XV.slice(PV + 1)
          }
        }(fV.hash);
      if (pI(IV) || pI(gV.head) || pI(null !== (PV = gV.tail) && void 0 !== PV ? PV : "")) return Wf + pV;
      let jV = !1;
      (fV.username || fV.password) && (fV.username = Wf, fV.password = "", jV = !0);
      const ZV = II(IV, XV.allowNestedUrls);
      ZV.changed && (fV.search = ZV.serialized, jV = !0);
      const cV = SI(gV.head, XV.allowNestedUrls),
        bV = null === gV.tail ? null : (kV = gV.tail, cV.lastFieldSensitive ? {
          value: "" === kV ? "" : Wf,
          lastFieldSensitive: !0
        } : SI(kV, XV.allowNestedUrls));
      var kV;
      const LV = null === bV ? cV.value : `${cV.value}?${bV.value}`;
      LV !== fV.hash.slice(1) && (fV.hash = LV, jV = !0);
      const TV = SV ? null != bV ? bV : cV : ZV;
      return (jV ? bI(fV.toString()) : tV) + (TV.lastFieldSensitive ? "" : pV)
    }

    function cI(VV, XV) {
      return VV.replace(Qf, (PV => function(VV, XV) {
        const PV = function(VV) {
          if (!VV.includes("://")) return [];
          const XV = [...VV.matchAll(Jf)].map((VV => VV.index)),
            PV = [],
            tV = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let pV = 0,
            fV = !1,
            IV = "";
          for (let SV = 0; VV.length > SV && XV.length > pV; SV++) {
            XV[pV] === SV && (SV > 0 && "=" !== IV && PV.push(SV), pV++);
            const gV = VV[SV];
            jI(gV, tV, IV) ? (IV = gV, fV = !0) : fV && "=&".includes(gV) && (IV = gV)
          }
          return PV
        }(VV);
        if (0 === PV.length) return ZI(VV, XV);
        let tV = "",
          pV = 0;
        for (const fV of PV) tV += ZI(VV.slice(pV, fV), sp(sp({}, XV), {}, {
          stripPunctuation: !1
        })), pV = fV;
        return tV + ZI(VV.slice(pV), XV)
      }(PV, sp(sp({}, XV), {}, {
        stripPunctuation: XV.stripPunctuation && PV.length !== VV.length
      }))))
    }

    function bI(VV) {
      return VV.replace(Df, Wf)
    }

    function kI(VV) {
      let XV = 0,
        PV = !1;
      for (let tV = VV.length - 1; tV >= 0; tV--) {
        let pV = VV.charCodeAt(tV) - 48;
        if (0 > pV || pV > 9) return !1;
        PV && (pV *= 2, pV > 9 && (pV -= 9)), XV += pV, PV = !PV
      }
      return XV % 10 == 0
    }

    function LI(VV) {
      const XV = [];
      for (let fV = VI.exec(VV); null !== fV; fV = VI.exec(VV)) XV.push({
        digits: fV[0],
        start: fV.index,
        end: fV.index + fV[0].length
      });
      let PV = "",
        tV = 0,
        pV = 0;
      for (; XV.length > pV;) {
        let fV = "",
          IV = -1;
        for (let VV = pV; XV.length > VV && (fV += XV[VV].digits, 19 >= fV.length); VV++) fV.length >= 13 && kI(fV) && (IV = VV);
        0 > IV ? pV++ : (PV += VV.slice(tV, XV[pV].start) + Wf, tV = XV[IV].end, pV = IV + 1)
      }
      return PV + VV.slice(tV)
    }
    const TI = {}.propertyIsEnumerable;

    function wI(VV, XV) {
      try {
        return sI(VV, XV, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (VV) {
        return []
      }
    }

    function nI(VV, XV, PV, tV) {
      if (0 >= PV.remainingNodes) return {
        stringValue: Pp
      };
      if (PV.remainingNodes--, dP(VV)) return {
        boolValue: VV
      };
      if ("bigint" == typeof VV) return function(VV, XV) {
        const PV = VV.toString(),
          tV = BigInt("9223372036854775808");
        return VV >= tV || -tV > VV ? (null == XV || XV.debug(`Attribute ${PV} is outside the int64 range; encoding it as a string`), {
          stringValue: PV
        }) : {
          intValue: PV
        }
      }(VV, XV);
      if ("number" == typeof VV) {
        if (!Number.isFinite(VV)) return {
          stringValue: String(VV)
        };
        if (Number.isInteger(VV)) {
          if (Number.isSafeInteger(VV)) return {
            intValue: String(VV)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(VV)
          };
          const PV = BigInt(VV).toString();
          return VV >= 0x8000000000000000 || -0x8000000000000000 > VV ? (null == XV || XV.debug(`Attribute ${PV} is outside the int64 range; encoding it as a string`), {
            stringValue: PV
          }) : {
            intValue: PV
          }
        }
        return {
          doubleValue: VV
        }
      }
      if ("string" == typeof VV) return {
        stringValue: pp(VV)
      };
      if ("function" == typeof VV) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof VV) return {
        stringValue: String(VV)
      };
      if ("object" == typeof VV && null !== VV) {
        if (PV.ancestors.has(VV)) return {
          stringValue: "[Circular]"
        };
        if (tV >= 20) return {
          stringValue: Pp
        };
        if (VV instanceof Date) {
          const XV = VV.getTime(),
            PV = Number.isFinite(XV) ? VV.toISOString() : String(VV);
          return {
            stringValue: "string" == typeof PV ? pp(PV) : String(PV)
          }
        }
        PV.ancestors.add(VV);
        try {
          try {
            const pV = VV.toJSON;
            if ("function" == typeof pV) return nI(pV.call(VV), XV, PV, tV + 1)
          } catch (VV) {}
          return sP(VV) ? {
            arrayValue: {
              values: eI(VV, XV, PV, tV + 1)
            }
          } : {
            kvlistValue: {
              values: sI(VV, XV, PV, tV + 1)
            }
          }
        } finally {
          PV.ancestors.delete(VV)
        }
      }
      return {
        stringValue: pp(String(VV))
      }
    }

    function eI(VV, XV, PV, tV) {
      const pV = [],
        fV = Math.min(VV.length, 1e3);
      let IV = 0;
      for (; fV > IV && PV.remainingNodes > 0; IV++) try {
        const fV = IV in VV ? VV[IV] : void 0;
        if (KP(fV)) continue;
        pV.push(nI(fV, XV, PV, tV))
      } catch (VV) {
        pV.push({
          stringValue: tp
        })
      }
      return VV.length > IV && pV.push({
        stringValue: Pp
      }), pV
    }

    function sI(VV, XV, PV, tV) {
      const pV = [];
      for (const fV in VV)
        if (TI.call(VV, fV)) {
          if (!fV) {
            null == XV || XV.debug("Dropping an attribute with an empty key");
            continue
          }
          if (pV.length >= 1e3 || 0 >= PV.remainingNodes) {
            null == XV || XV.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const IV = VV[fV];
            if (FP(IV) || lP(IV)) continue;
            pV.push({
              key: pp(fV),
              value: nI(IV, XV, PV, tV)
            })
          } catch (VV) {
            pV.push({
              key: pp(fV),
              value: {
                stringValue: tp
              }
            })
          }
        } return pV
    }

    function YI(VV, XV, PV) {
      return sp(sp(sp(sp({}, fp({}, VV.resourceAttributes)), {}, {
        "service.name": VV.serviceName || "unknown_service"
      }, VV.environment && {
        "deployment.environment": VV.environment
      }), VV.serviceVersion && {
        "service.version": VV.serviceVersion
      }), {}, {
        "telemetry.sdk.name": XV,
        "telemetry.sdk.version": PV
      })
    }
    const UI = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function CI(VV, XV) {
      const PV = fp({}, VV),
        tV = {};
      for (const pV of UI)({}).hasOwnProperty.call(PV, pV) && (tV[pV] = PV[pV], delete PV[pV]);
      return [...wI(PV, XV), ...wI(tV, XV)]
    }
    const lI = {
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
      EI = {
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
      OI = EI.info;

    function FI(VV) {
      try {
        return pp(String(VV))
      } catch (VV) {
        return tp
      }
    }

    function KI(VV, XV, PV, tV) {
      const pV = VV.level || "info",
        {
          text: fV,
          number: IV
        } = EI[pV] || OI,
        SV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(VV) + "000000"
        }(rP(tV) ? tV : void 0),
        gV = {};
      XV.distinctId && (gV.posthogDistinctId = XV.distinctId), XV.sessionId && (gV.sessionId = XV.sessionId), XV.windowId && (gV["window.id"] = XV.windowId), KP(XV.sessionStartTimestamp) || (gV.sessionStartTimestamp = String(XV.sessionStartTimestamp)), KP(XV.lastActivityTimestamp) || (gV.lastActivityTimestamp = String(XV.lastActivityTimestamp)), XV.currentUrl && (gV["url.full"] = XV.currentUrl), XV.screenName && (gV["screen.name"] = XV.screenName), XV.appState && (gV["app.state"] = XV.appState), XV.activeFeatureFlags && XV.activeFeatureFlags.length > 0 && (gV.feature_flags = XV.activeFeatureFlags);
      const jV = sp({}, gV),
        ZV = VV.attributes;
      if (ZV) {
        let VV = [];
        try {
          VV = Object.keys(ZV)
        } catch (XV) {
          VV = []
        }
        for (const PV of VV) {
          let VV;
          try {
            VV = ZV[PV]
          } catch (XV) {
            VV = tp
          }
          Object.defineProperty(jV, PV, {
            value: VV,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const cV = {
        timeUnixNano: SV,
        observedTimeUnixNano: SV,
        severityNumber: IV,
        severityText: fV,
        body: {
          stringValue: FI(VV.body)
        },
        attributes: wI(jV, PV)
      };
      return VV.trace_id && (cV.traceId = VV.trace_id), VV.span_id && (cV.spanId = VV.span_id), lP(VV.trace_flags) || (cV.flags = VV.trace_flags), cV
    }

    function rI(VV, XV, PV) {
      return YI(VV, XV, PV)
    }

    function WI(VV, XV, PV, tV) {
      return {
        resourceLogs: [{
          resource: {
            attributes: CI(XV)
          },
          scopeLogs: [{
            scope: {
              name: PV,
              version: tV
            },
            logRecords: VV
          }]
        }]
      }
    }
    var dI = class {
      constructor(VV) {
        this._onFire = VV, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(VV) {
        this.clear(), this._firesAt = Date.now() + VV, this._timer = kp((() => {
          this._timer = void 0, this._onFire()
        }), VV)
      }
      armNoEarlierThan(VV) {
        this._timer && Date.now() + VV <= this._firesAt || this.arm(VV)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function aI() {
      return .75 + .5 * Math.random()
    }

    function iI(VV, XV, PV, tV) {
      const pV = Math.min(Math.max(0, XV - 1), 6),
        fV = VV * Math.pow(2, pV);
      return Math.round((void 0 === tV ? fV : Math.min(fV, Math.max(tV, VV))) * PV)
    }
    var zI = class {
      constructor(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          IV = arguments.length > 6 ? arguments[6] : void 0;
        var SV;
        this._instance = VV, this._config = XV, this._logger = PV, this._getContext = tV, this._onReady = pV, this._waitForStoragePersist = fV, this._scopeName = IV, this._flushTimer = new dI((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new Sp, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = XV.maxBufferSize, this._maxQueueSize = Math.max(null !== (SV = XV.maxQueueSize) && void 0 !== SV ? SV : XV.maxBufferSize, XV.maxBufferSize), this._flushIntervalMs = XV.flushIntervalMs, this._maxBatchRecordsPerPost = XV.maxBatchRecordsPerPost, this._rateCapWindowMs = XV.rateCapWindowMs, this._maxLogsPerInterval = XV.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(gP.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(VV, XV) {
        var PV;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == VV ? void 0 : VV.body)) return;
        const tV = this._runBeforeSend(VV);
        if (null === tV) return;
        if (!tV.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const pV = {
          record: KI(tV, null !== (PV = null == XV ? void 0 : XV.context) && void 0 !== PV ? PV : this._getContext(), this._logger, null == XV ? void 0 : XV.occurredAtMs)
        };
        this._onReady((() => this._enqueue(pV)))
      }
      _runBeforeSend(VV) {
        const XV = this._config.beforeSend;
        if (!XV) return VV;
        const PV = sP(XV) ? XV : [XV];
        let tV = VV;
        for (const pV of PV) try {
          const VV = pV(tV);
          if (!VV) return this._logger.info("Log was rejected in beforeSend function"), null;
          tV = VV
        } catch (VV) {
          return this._logger.error("Error in beforeSend function for log:", VV), null
        }
        return tV
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const VV = Date.now(),
          XV = VV - this._intervalWindowStart;
        return this._rateCapWindowMs > XV && XV >= 0 || (this._intervalWindowStart = VV, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var VV = this;
        return GP((function*() {
          if (!VV._instance.isDisabled) return VV._flushPromise || (VV._flushPromise = VV._flushInner().finally((() => {
            VV._flushPromise = null
          }))), VV._flushPromise
        }))()
      }
      _flushInner() {
        var VV = this;
        return GP((function*() {
          var XV;
          VV._flushTimer.clear();
          let PV = null !== (XV = VV._instance.getPersistedProperty(gP.LogsQueue)) && void 0 !== XV ? XV : [];
          if (0 === PV.length) return;
          const tV = PV.length;
          let pV = 0;
          for (; PV.length > 0 && tV > pV;) {
            var fV, IV;
            const XV = VV._queueGeneration;
            VV._evictedSinceAdvance = 0;
            const tV = Math.min(PV.length, VV._maxBatchRecordsPerPost),
              SV = PV.slice(0, tV),
              gV = WI(SV.map((VV => VV.record)), VV._buildResourceAttributes(), null !== (fV = VV._scopeName) && void 0 !== fV ? fV : VV._instance.getLibraryId(), VV._instance.getLibraryVersion()),
              jV = yield VV._instance._sendLogsBatch(gV);
            if (VV._queueGeneration !== XV) return;
            if ("too-large" === jV.kind && SV.length > 1) VV._maxBatchRecordsPerPost = Math.max(1, Math.floor(SV.length / 2)), VV._logger.warn(`Logs batch of size ${SV.length} was too large for the ingestion endpoint, reducing batch size to ${VV._maxBatchRecordsPerPost}`);
            else {
              if (VV._retryAfter.record(jV), VV._flushTimer.pending && VV._flushTimer.arm(Math.max(VV._flushIntervalMs, VV._retryAfter.remainingMs())), "retry-later" === jV.kind) throw jV.error;
              if ("too-large" === jV.kind ? VV._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === jV.kind && VV._config.maxBatchRecordsPerPost > VV._maxBatchRecordsPerPost && (VV._maxBatchRecordsPerPost = Math.min(VV._config.maxBatchRecordsPerPost, VV._maxBatchRecordsPerPost + 1)), yield VV._persistQueueAdvance(SV.length), PV = null !== (IV = VV._instance.getPersistedProperty(gP.LogsQueue)) && void 0 !== IV ? IV : [], pV += SV.length, "fatal" === jV.kind) throw jV.error
            }
          }
        }))()
      }
      _persistQueueAdvance(VV) {
        var XV = this;
        return GP((function*() {
          var PV;
          const tV = Math.max(0, VV - XV._evictedSinceAdvance),
            pV = null !== (PV = XV._instance.getPersistedProperty(gP.LogsQueue)) && void 0 !== PV ? PV : [];
          XV._instance.setPersistedProperty(gP.LogsQueue, pV.slice(tV)), yield XV._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return rI(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(VV) {
        var XV;
        if (this._instance.optedOut) return;
        const PV = null !== (XV = this._instance.getPersistedProperty(gP.LogsQueue)) && void 0 !== XV ? XV : [];
        this._maxQueueSize > PV.length || (PV.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), PV.push(VV), this._instance.setPersistedProperty(gP.LogsQueue, PV), this._maxBufferSize > PV.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(iI(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const VV = this._instance.getPersistedProperty(gP.LogsQueue);
        return !!VV && VV.length > 0
      }
      shutdown(VV) {
        var XV = this;
        return GP((function*() {
          XV._flushTimer.clear();
          const PV = XV.flush().catch((() => {}));
          void 0 !== VV ? yield Lp(PV, VV): yield PV
        }))()
      }
      flushWithTimeout(VV) {
        var XV = this;
        return GP((function*() {
          const PV = XV.flush();
          yield Lp(PV, VV, (() => {
            PV.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (VV => {
          this._consecutiveFlushFailures++, this._flushJitter = aI(), this._logger.error("PostHog logs flush failed:", VV)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const uI = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function vI(VV) {
      return String(VV) + "000000"
    }

    function DI(VV, XV, PV, tV) {
      let pV = "";
      return tV && (pV = Object.keys(tV).sort().map((VV => `${JSON.stringify(VV)}:${JSON.stringify(tV[VV])}`)).join(",")), `${VV}\0${XV}\0${null!=PV?PV:""}\0${pV}`
    }
    var BI = class {
      constructor(VV, XV, PV) {
        this._instance = VV, this._config = XV, this._logger = PV, this._series = new Map, this._flushTimer = new dI((() => this.flush().catch((VV => {
          this._logger.error("Metrics flush failed:", VV)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new Sp, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: VV,
          type: "count",
          value: XV,
          unit: null == PV ? void 0 : PV.unit,
          attributes: null == PV ? void 0 : PV.attributes
        })
      }
      gauge(VV, XV, PV) {
        this._capture({
          name: VV,
          type: "gauge",
          value: XV,
          unit: null == PV ? void 0 : PV.unit,
          attributes: null == PV ? void 0 : PV.attributes
        })
      }
      histogram(VV, XV, PV) {
        this._capture({
          name: VV,
          type: "histogram",
          value: XV,
          unit: null == PV ? void 0 : PV.unit,
          attributes: null == PV ? void 0 : PV.attributes
        })
      }
      flush() {
        var VV = this;
        const XV = this._flushPromise,
          PV = function() {
            var PV = GP((function*() {
              XV && (yield XV.catch((() => {}))), yield VV._doFlush()
            }));
            return function() {
              return PV.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === PV && (this._flushPromise = null)
          }));
        return this._flushPromise = PV, PV
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const VV = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(VV)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(VV) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const XV = this._runBeforeSend(VV);
        if (null === XV) return;
        if (!XV.name || "string" != typeof XV.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof XV.value || !Number.isFinite(XV.value)) return void this._logger.warn(`Dropping metric '${XV.name}': value must be a finite number`);
        if ("count" === XV.type && 0 > XV.value) return void this._logger.warn(`Dropping count '${XV.name}': counters are monotonic, value must be >= 0`);
        let PV, tV;
        try {
          PV = XV.attributes ? sp({}, XV.attributes) : void 0, tV = DI(XV.type, XV.name, XV.unit, PV)
        } catch (VV) {
          return void this._logger.warn(`Dropping metric '${XV.name}': attributes could not be serialized`, VV)
        }
        let pV = this._series.get(tV);
        if (!pV) {
          if (!this._admitNewSeries()) return;
          pV = {
            name: XV.name,
            type: XV.type,
            unit: XV.unit,
            attributes: PV,
            windowStartMs: Date.now()
          }, this._series.set(tV, pV)
        }
        const fV = this._typeByName.get(XV.name);
        void 0 === fV ? this._typeByName.set(XV.name, XV.type) : fV === XV.type || this._typeCollisionWarned.has(XV.name) || (this._typeCollisionWarned.add(XV.name), this._logger.warn(`Metric name '${XV.name}' is already used as a ${fV}; recording it as a ${XV.type} too will blend both series in charts. Use a distinct name.`)), this._fold(pV, XV.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(VV, XV) {
        switch (VV.type) {
          case "count":
            var PV;
            VV.total = (null !== (PV = VV.total) && void 0 !== PV ? PV : 0) + XV;
            break;
          case "gauge":
            VV.last = XV;
            break;
          case "histogram": {
            VV.hist || (VV.hist = {
              count: 0,
              sum: 0,
              min: XV,
              max: XV,
              bucketCounts: new Array(uI.length + 1).fill(0)
            });
            const PV = VV.hist;
            PV.count += 1, PV.sum += XV, PV.min = Math.min(PV.min, XV), PV.max = Math.max(PV.max, XV), PV.bucketCounts[function(VV, XV) {
              for (let PV = 0; XV.length > PV; PV++)
                if (XV[PV] >= VV) return PV;
              return XV.length
            }(XV, uI)] += 1;
            break
          }
        }
      }
      _runBeforeSend(VV) {
        const XV = this._config.beforeSend;
        if (!XV) return VV;
        const PV = sP(XV) ? XV : [XV];
        let tV = VV;
        for (const pV of PV) try {
          const VV = pV(tV);
          if (!VV) return this._logger.info("Metric was rejected in beforeSend function"), null;
          tV = VV
        } catch (VV) {
          return this._logger.error("Error in beforeSend function for metric:", VV), null
        }
        return tV
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(iI(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var VV = this;
        return GP((function*() {
          if (VV._flushTimer.clear(), 0 === VV._series.size) return;
          const XV = VV._series;
          VV._series = new Map, VV._seriesCapWarned = !1, VV._typeByName = new Map, VV._typeCollisionWarned = new Set;
          const PV = VV._generation,
            tV = yield VV._instance._sendMetricsBatch(VV._buildPayload(XV));
          if (PV === VV._generation) switch (VV._retryAfter.record(tV), "retry-later" === tV.kind ? (VV._consecutiveFlushFailures++, VV._flushJitter = aI()) : (VV._consecutiveFlushFailures = 0, VV._flushJitter = 1), VV._flushTimer.pending && VV._flushTimer.arm(VV._nextFlushDelay()), tV.kind) {
            case "ok":
              return;
            case "retry-later":
              return VV._mergeWindowBack(XV), void VV._flushTimer.armNoEarlierThan(VV._nextFlushDelay());
            case "too-large":
              return void VV._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void VV._logger.error("Failed to send metrics batch:", tV.error)
          }
        }))()
      }
      _buildPayload(VV) {
        return XV = this._buildMetrics(VV), PV = function(VV, XV, PV) {
          return YI(VV, XV, PV)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), tV = this._instance.getLibraryId(), pV = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: CI(PV)
            },
            scopeMetrics: [{
              scope: {
                name: tV,
                version: pV
              },
              metrics: XV
            }]
          }]
        };
        var XV, PV, tV, pV
      }
      _buildMetrics(VV) {
        const XV = vI(Date.now()),
          PV = new Map;
        for (const IV of VV.values()) {
          var tV;
          const VV = DI(IV.type, IV.name, IV.unit, void 0);
          let SV = PV.get(VV);
          SV || (SV = sp({
            name: IV.name
          }, IV.unit && {
            unit: IV.unit
          }), "count" === IV.type ? SV.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === IV.type ? SV.gauge = {
            dataPoints: []
          } : SV.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, PV.set(VV, SV));
          const gV = wI(null !== (tV = IV.attributes) && void 0 !== tV ? tV : {}, this._logger),
            jV = vI(IV.windowStartMs);
          if ("count" === IV.type) {
            var pV;
            const VV = {
              attributes: gV,
              startTimeUnixNano: jV,
              timeUnixNano: XV,
              asDouble: null !== (pV = IV.total) && void 0 !== pV ? pV : 0
            };
            SV.sum.dataPoints.push(VV)
          } else if ("gauge" === IV.type) {
            var fV;
            const VV = {
              attributes: gV,
              timeUnixNano: XV,
              asDouble: null !== (fV = IV.last) && void 0 !== fV ? fV : 0
            };
            SV.gauge.dataPoints.push(VV)
          } else IV.hist && SV.histogram.dataPoints.push({
            attributes: gV,
            startTimeUnixNano: jV,
            timeUnixNano: XV,
            count: IV.hist.count,
            sum: IV.hist.sum,
            min: IV.hist.min,
            max: IV.hist.max,
            bucketCounts: IV.hist.bucketCounts,
            explicitBounds: uI
          })
        }
        return Array.from(PV.values())
      }
      _mergeWindowBack(VV) {
        for (const [tV, pV] of VV) {
          const VV = this._series.get(tV);
          if (VV) switch (VV.windowStartMs = Math.min(VV.windowStartMs, pV.windowStartMs), VV.type) {
            case "count":
              var XV, PV;
              VV.total = (null !== (XV = VV.total) && void 0 !== XV ? XV : 0) + (null !== (PV = pV.total) && void 0 !== PV ? PV : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (pV.hist)
                if (VV.hist) {
                  VV.hist.count += pV.hist.count, VV.hist.sum += pV.hist.sum, VV.hist.min = Math.min(VV.hist.min, pV.hist.min), VV.hist.max = Math.max(VV.hist.max, pV.hist.max);
                  for (let XV = 0; VV.hist.bucketCounts.length > XV; XV++) VV.hist.bucketCounts[XV] += pV.hist.bucketCounts[XV]
                } else VV.hist = pV.hist
          } else this._admitNewSeries() && this._series.set(tV, pV)
        }
      }
    };
    const QI = function(VV) {
        let {
          debugEnabled: XV
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const PV = {
          _log(PV) {
            let tV;
            try {
              tV = typeof window > "u" ? void 0 : window
            } catch (VV) {
              return
            }
            for (var fV = arguments.length, IV = new Array(fV > 1 ? fV - 1 : 0), SV = 1; SV < fV; SV++) IV[SV - 1] = arguments[SV];
            tV && (pV.DEBUG || tV.POSTHOG_DEBUG || XV) && !lP(tV.console) && tV.console && ("__rrweb_original__" in tV.console[PV] ? tV.console[PV].__rrweb_original__ : tV.console[PV])(VV, ...IV)
          },
          debug() {
            for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
            PV._log("debug", ...XV)
          },
          info() {
            for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
            PV._log("log", ...XV)
          },
          warn() {
            for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
            PV._log("warn", ...XV)
          },
          error() {
            for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
            PV._log("error", ...XV)
          },
          critical() {
            for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
            console.error(VV, ...PV)
          },
          uninitializedWarning(VV) {
            PV.error(`You must initialize PostHog before calling ${VV}`)
          },
          createLogger: (XV, PV) => QI(`${VV} ${XV}`, PV)
        };
        return PV
      },
      oI = QI("[PostHog.js]"),
      hI = oI.createLogger;

    function qI(VV, XV) {
      sP(VV) && VV.forEach(XV)
    }

    function GI(VV, XV) {
      if (!KP(VV))
        if (sP(VV)) VV.forEach(XV);
        else if ((VV => VV instanceof FormData)(VV)) VV.forEach(((VV, PV) => XV(VV, PV)));
      else
        for (const PV in VV) nP.call(VV, PV) && XV(VV[PV], PV)
    }
    const JI = function(VV) {
      for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
      for (const pV of PV)
        for (const XV in pV) void 0 !== pV[XV] && (VV[XV] = pV[XV]);
      return VV
    };

    function NI(VV) {
      const XV = Object.keys(VV);
      let PV = XV.length;
      const tV = new Array(PV);
      for (; PV--;) tV[PV] = [XV[PV], VV[XV[PV]]];
      return tV
    }
    const RI = function(VV) {
        return function() {
          try {
            for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
            return VV.apply(this, PV)
          } catch (VV) {
            oI.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), oI.critical(VV)
          }
        }
      },
      MI = function(VV) {
        const XV = {};
        return GI(VV, (function(VV, PV) {
          (EP(VV) && VV.length > 0 || rP(VV)) && (XV[PV] = VV)
        })), XV
      };

    function AI(VV) {
      const XV = sp({}, VV);
      for (const PV of ["name", "message", "stack", "cause", "errors"]) try {
        PV in VV && (XV[PV] = VV[PV])
      } catch (VV) {}
      return XV
    }
    const yI = ["herokuapp.com", "vercel.app", "netlify.app"];

    function xI(VV) {
      const XV = null == VV ? void 0 : VV.hostname;
      if (!EP(XV)) return !1;
      const PV = XV.split(".").slice(-2).join(".");
      for (const tV of yI)
        if (PV === tV) return !1;
      return !0
    }

    function HI(VV, XV, PV, tV) {
      const {
        capture: pV = !1,
        passive: fV = !0
      } = null != tV ? tV : {};
      null == VV || VV.addEventListener(XV, PV, {
        capture: pV,
        passive: fV
      })
    }

    function mI(VV) {
      return "ph_toolbar_internal" === VV.name
    }
    const VS = VV => {
      if (mX) {
        try {
          const XV = VV + "=",
            PV = mX.cookie.split(";").filter((VV => VV.length));
          for (let VV = 0; PV.length > VV; VV++) {
            let tV = PV[VV];
            for (;
              " " == tV.charAt(0);) tV = tV.substring(1, tV.length);
            if (0 === tV.indexOf(XV)) return decodeURIComponent(tV.substring(XV.length, tV.length))
          }
        } catch (VV) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(VV) {
      return 0 > VV ? Math.ceil(VV) : Math.floor(VV)
    }), Number.isInteger || (Number.isInteger = function(VV) {
      return rP(VV) && isFinite(VV) && Math.floor(VV) === VV
    });
    var XS = class VV {
        constructor(VV) {
          if (this.bytes = VV, 16 !== VV.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(XV, PV, tV, pV) {
          if (!Number.isInteger(XV) || !Number.isInteger(PV) || !Number.isInteger(tV) || !Number.isInteger(pV) || 0 > XV || 0 > PV || 0 > tV || 0 > pV || XV > 0xffffffffffff || PV > 4095 || tV > 1073741823 || pV > 4294967295) throw new RangeError("invalid field value");
          const fV = new Uint8Array(16);
          return fV[0] = XV / Math.pow(2, 40), fV[1] = XV / Math.pow(2, 32), fV[2] = XV / Math.pow(2, 24), fV[3] = XV / Math.pow(2, 16), fV[4] = XV / 256, fV[5] = XV, fV[6] = 112 | PV >>> 8, fV[7] = PV, fV[8] = 128 | tV >>> 24, fV[9] = tV >>> 16, fV[10] = tV >>> 8, fV[11] = tV, fV[12] = pV >>> 24, fV[13] = pV >>> 16, fV[14] = pV >>> 8, fV[15] = pV, new VV(fV)
        }
        toString() {
          let VV = "";
          for (let XV = 0; this.bytes.length > XV; XV++) VV = VV + (this.bytes[XV] >>> 4).toString(16) + (15 & this.bytes[XV]).toString(16), 3 !== XV && 5 !== XV && 7 !== XV && 9 !== XV || (VV += "-");
          if (36 !== VV.length) throw new Error("Invalid UUIDv7 was generated");
          return VV
        }
        clone() {
          return new VV(this.bytes.slice(0))
        }
        equals(VV) {
          return 0 === this.compareTo(VV)
        }
        compareTo(VV) {
          for (let XV = 0; 16 > XV; XV++) {
            const PV = this.bytes[XV] - VV.bytes[XV];
            if (0 !== PV) return Math.sign(PV)
          }
          return 0
        }
      },
      PS = class {
        generate() {
          const VV = this.generateOrAbort();
          if (!lP(VV)) return VV;
          {
            this._timestamp = 0;
            const VV = this.generateOrAbort();
            if (lP(VV)) throw new Error("Could not generate UUID after timestamp reset");
            return VV
          }
        }
        generateOrAbort() {
          const VV = (() => {
            const VV = Date.now();
            return rP(VV) && isFinite(VV) ? Math.min(Math.max(Math.floor(VV), 0), 0xffffffffffff) : 0
          })();
          if (VV > this._timestamp) this._timestamp = VV, this._resetCounter();
          else {
            if (this._timestamp >= VV + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return XS.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new pS
        }
      };
    let tS = VV => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let XV = 0; VV.length > XV; XV++) VV[XV] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return VV
    };
    yX && !lP(yX.crypto) && crypto.getRandomValues && (tS = VV => crypto.getRandomValues(VV));
    var pS = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (tS(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let fS;
    const IS = () => SS().toString(),
      SS = () => (fS || (fS = new PS)).generate();
    let gS = "";
    const jS = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let ZS = null;
    const cS = {
      _is_supported() {
        if (!FP(ZS)) return ZS;
        if (ZS = !1, mX) try {
          const VV = `__ph_cookie_support_${IS()}`;
          cS._set(VV, "xyz"), ZS = '"xyz"' === VS(VV), cS._remove(VV)
        } catch (tV) {
          ZS = !1
        }
        return ZS
      },
      _error(VV) {
        oI.error("cookieStore error: " + VV)
      },
      _get: VS,
      _parse(VV) {
        let XV;
        try {
          XV = JSON.parse(cS._get(VV)) || {}
        } catch (VV) {}
        return XV
      },
      _set(VV, XV, PV, tV, pV) {
        if (!mX) return !1;
        try {
          let fV = "",
            IV = "";
          const SV = function(VV, XV) {
            if (XV) {
              let XV = function(VV) {
                let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mX;
                if (gS) return gS;
                if (!XV) return "";
                if (["localhost", "127.0.0.1"].includes(VV)) return "";
                const PV = VV.split(".");
                let tV = Math.min(PV.length, 8);
                const pV = "dmn_chk_" + IS();
                for (; !gS && tV--;) {
                  const VV = PV.slice(tV).join("."),
                    fV = pV + "=1;domain=." + VV + ";path=/";
                  XV.cookie = fV + ";max-age=3", XV.cookie.includes(pV) && (XV.cookie = fV + ";max-age=0", gS = VV)
                }
                return gS
              }(VV);
              if (!XV) {
                const PV = (VV => {
                  const XV = VV.match(jS);
                  return XV ? XV[0] : ""
                })(VV);
                PV !== XV && oI.info("Warning: cookie subdomain discovery mismatch", PV, XV), XV = PV
              }
              return XV ? "; domain=." + XV : ""
            }
            return ""
          }(mX.location.hostname, tV);
          if (PV) {
            const VV = new Date;
            VV.setTime(VV.getTime() + 864e5 * PV), fV = "; expires=" + VV.toUTCString()
          }
          pV && (IV = "; secure");
          const gV = VV + "=" + encodeURIComponent(JSON.stringify(XV)) + fV + "; SameSite=Lax; path=/" + SV + IV;
          return gV.length > 3686.4 && oI.warn("cookieStore warning: large cookie, len=" + gV.length), mX.cookie = gV, !0
        } catch (VV) {
          return !1
        }
      },
      _remove(VV, XV) {
        if ((null == mX ? void 0 : mX.cookie) && (!XV || !FP(VS(VV)))) try {
          cS._set(VV, "", -1, XV)
        } catch (VV) {
          return
        }
      }
    };
    let bS = null;
    const kS = {
        _is_supported() {
          if (!FP(bS)) return bS;
          let VV = !0;
          if (lP(yX)) VV = !1;
          else try {
            const XV = "__mplssupport__";
            kS._set(XV, "xyz"), '"xyz"' !== kS._get(XV) && (VV = !1), kS._remove(XV)
          } catch (pV) {
            VV = !1
          }
          return VV || oI.error("localStorage unsupported; falling back to cookie store"), bS = VV, VV
        },
        _error(VV) {
          oI.error("localStorage error: " + VV)
        },
        _get(VV) {
          try {
            return null == yX ? void 0 : yX.localStorage.getItem(VV)
          } catch (VV) {
            kS._error(VV)
          }
          return null
        },
        _parse(VV) {
          try {
            return JSON.parse(kS._get(VV)) || {}
          } catch (VV) {}
          return null
        },
        _set(VV, XV) {
          try {
            return null == yX || yX.localStorage.setItem(VV, JSON.stringify(XV)), !0
          } catch (VV) {
            kS._error(VV)
          }
          return !1
        },
        _remove(VV) {
          try {
            null == yX || yX.localStorage.removeItem(VV)
          } catch (VV) {
            kS._error(VV)
          }
        }
      },
      LS = [TV, SV, kV, gV, eV, cV, ZV, jV, wV],
      TS = [EV, lV, HV, mV, EX, lX, WV, eX],
      wS = VV => VV + "_cpm",
      nS = ["__proto__", "constructor", "prototype"],
      eS = VV => {
        if (!UP(VV)) return {};
        const XV = {};
        return Object.keys(VV).forEach((PV => {
          -1 === nS.indexOf(PV) && (XV[PV] = VV[PV])
        })), XV
      },
      sS = function(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const PV = {};
        return [...TS, ...XV].forEach((XV => {
          const tV = VV[XV];
          lP(tV) || FP(tV) || "" === tV || (PV[XV] = tV)
        })), PV
      },
      YS = VV => {
        let XV = 5381,
          PV = 2166136261;
        for (let tV = 0; VV.length > tV; tV++) {
          const pV = VV.charCodeAt(tV);
          XV = 33 * XV ^ pV, PV = Math.imul(PV ^ pV, 16777619)
        }
        return VV.length.toString(36) + "." + (XV >>> 0).toString(36) + "." + (PV >>> 0).toString(36)
      },
      US = (VV, XV) => ({
        p: XV,
        f: YS(JSON.stringify(VV))
      }),
      CS = (VV, XV) => {
        if (!XV) return {
          properties: [],
          isValid: !1
        };
        try {
          const PV = cS._parse(wS(VV)),
            tV = (null == PV ? void 0 : PV.f) === YS(XV) && sP(PV.p);
          return {
            properties: tV ? PV.p : [],
            isValid: tV
          }
        } catch (VV) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      lS = (VV, XV) => XV + "|" + (cS._get(wS(VV)) || ""),
      ES = {},
      OS = {
        _is_supported: () => !0,
        _error(VV) {
          oI.error("memoryStorage error: " + VV)
        },
        _get: VV => VV in ES ? ES[VV] : null,
        _parse: VV => VV in ES ? ES[VV] : null,
        _set: (VV, XV) => (ES[VV] = XV, !0),
        _remove(VV) {
          delete ES[VV]
        }
      };
    let FS = null;
    const KS = {
      _is_supported() {
        if (!FP(FS)) return FS;
        if (FS = !0, lP(yX)) FS = !1;
        else try {
          const VV = "__support__";
          KS._set(VV, "xyz"), '"xyz"' !== KS._get(VV) && (FS = !1), KS._remove(VV)
        } catch (tV) {
          FS = !1
        }
        return FS
      },
      _error(VV) {
        oI.error("sessionStorage error: ", VV)
      },
      _get(VV) {
        try {
          return null == yX ? void 0 : yX.sessionStorage.getItem(VV)
        } catch (VV) {
          KS._error(VV)
        }
        return null
      },
      _parse(VV) {
        try {
          return JSON.parse(KS._get(VV)) || null
        } catch (VV) {}
        return null
      },
      _set(VV, XV) {
        try {
          return null == yX || yX.sessionStorage.setItem(VV, JSON.stringify(XV)), !0
        } catch (VV) {
          KS._error(VV)
        }
        return !1
      },
      _remove(VV) {
        try {
          null == yX || yX.sessionStorage.removeItem(VV)
        } catch (VV) {
          KS._error(VV)
        }
      }
    };
    var rS = class {
      constructor(VV) {
        this._instance = VV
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
      optInOut(VV) {
        this.ET._set(this._storageKey, VV ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.ET._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: VV,
          opt_out_capturing_cookie_prefix: XV,
          consent_persistence_name: PV
        } = this._instance.config;
        return PV || (XV ? XV + VV : "__ph_opt_in_out_" + VV)
      }
      get _storedConsent() {
        const VV = this.ET._get(this._storageKey);
        return oP(VV) ? 1 : bP(hP, VV) ? 0 : -1
      }
      get ET() {
        const VV = this._config.opt_out_capturing_persistence_type,
          XV = "localStorage" === VV ? kS : cS,
          PV = XV._is_supported() ? XV : OS;
        if (!this._persistentStore || this._persistentStore !== PV) {
          this._persistentStore = PV;
          const XV = "localStorage" === VV ? cS : kS;
          XV._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(oP(XV._get(this._storageKey))), XV._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == HX ? void 0 : HX.doNotTrack, null == HX ? void 0 : HX.msDoNotTrack, SP.doNotTrack, null == HX ? void 0 : HX.globalPrivacyControl].some((VV => oP(VV)))
      }
    };

    function WS(VV, XV) {
      var PV;
      const tV = null == VV || null === (PV = VV.config) || void 0 === PV ? void 0 : PV.get_current_url;
      if (!YP(tV)) return XV;
      try {
        const VV = tV(XV);
        return EP(VV) && VV ? VV : XV
      } catch (VV) {
        return oI.error("Error in get_current_url, falling back to window.location.href", VV), XV
      }
    }

    function dS(VV) {
      var XV;
      return VV instanceof Element && ("__POSTHOG_TOOLBAR__" === VV.id || !!(null === (XV = VV.closest) || void 0 === XV ? void 0 : XV.call(VV, ".toolbar-global-fade-container")))
    }

    function aS(VV) {
      return !!VV && 1 === VV.nodeType
    }

    function iS(VV, XV) {
      return !!VV && !!VV.tagName && VV.tagName.toLowerCase() === XV.toLowerCase()
    }

    function zS(VV) {
      return !!VV && 3 === VV.nodeType
    }

    function uS(VV) {
      return !!VV && 11 === VV.nodeType && aS(VV.host)
    }

    function vS(VV) {
      return VV ? kP(VV).split(/\s+/) : []
    }

    function DS(VV, XV) {
      const PV = function(VV) {
        var XV;
        const PV = null == yX || null === (XV = yX.location) || void 0 === XV ? void 0 : XV.href;
        return lP(PV) ? void 0 : WS(VV, PV)
      }(XV);
      return !!(PV && VV && VV.some((VV => PV.match(VV))))
    }

    function BS(VV) {
      let XV = "";
      switch (typeof VV.className) {
        case "string":
          XV = VV.className;
          break;
        case "object":
          XV = (VV.className && "baseVal" in VV.className ? VV.className.baseVal : null) || VV.getAttribute("class") || "";
          break;
        default:
          XV = ""
      }
      return vS(XV)
    }

    function QS(VV) {
      return KP(VV) ? null : kP(VV).split(/(\s+)/).filter((VV => wg(VV))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function oS(VV) {
      let XV = "";
      return Sg(VV) && !gg(VV) && VV.childNodes && VV.childNodes.length && GI(VV.childNodes, (function(VV) {
        var PV;
        zS(VV) && VV.textContent && (XV += null !== (PV = QS(VV.textContent)) && void 0 !== PV ? PV : "")
      })), kP(XV)
    }

    function hS(VV) {
      var XV;
      return lP(VV.target) ? VV.srcElement || null : (null === (XV = VV.target) || void 0 === XV ? void 0 : XV.shadowRoot) ? VV.composedPath()[0] || null : VV.target || null
    }
    const qS = ["a", "button", "form", "input", "select", "textarea", "label"];

    function GS(VV, XV) {
      const PV = VV.matches || VV.matchesSelector || VV.msMatchesSelector || VV.mozMatchesSelector || VV.webkitMatchesSelector || VV.oMatchesSelector;
      try {
        return !!PV && PV.call(VV, XV)
      } catch (VV) {
        return !1
      }
    }

    function JS(VV, XV) {
      if (lP(XV)) return !0;
      for (const PV of VV)
        if (XV.some((VV => GS(PV, VV)))) return !0;
      return !1
    }

    function NS(VV) {
      const XV = VV.parentNode;
      return !(!XV || !aS(XV)) && XV
    }
    const RS = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      MS = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      AS = [...MS, "+", "-", "\u2212", "\u2013"],
      yS = AS.length + 10,
      xS = ["button", "a", "input", "select", "textarea", "label"],
      HS = ["button", "link", "tab", "menuitem", "option"],
      mS = (VV, XV) => /[a-z0-9]/i.test(XV) ? bP(AS, XV) ? new RegExp(`\\b${XV}\\b`).test(VV) : VV.includes(XV) : VV === XV,
      Vg = VV => bP(xS, VV.tagName.toLowerCase()) || bP(HS, (VV.getAttribute("role") || "").toLowerCase());

    function Xg(VV) {
      let XV = "",
        PV = "";
      const tV = VV => {
        aS(VV) && Sg(VV) && !gg(VV) && (XV += ` ${oS(VV)}`, PV = PV || VV.getAttribute("aria-label") || "", GI(VV.childNodes, tV))
      };
      tV(VV), XV = kP(XV.replace(/\s+/g, " "));
      const pV = (wg(XV) ? XV : "").toLowerCase(),
        fV = VV.getAttribute("aria-label") || (pV ? "" : PV);
      return {
        safeText: pV,
        ariaLabel: kP(fV).toLowerCase()
      }
    }
    const Pg = [".ph-no-rageclick", ".ph-no-capture"],
      tg = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function pg(VV, XV) {
      if (!yX || fg(VV)) return !1;
      let PV, tV, pV;
      var fV, IV;
      if (dP(XV) ? (PV = !!XV && Pg, tV = void 0, pV = !1) : (PV = null !== (fV = null == XV ? void 0 : XV.css_selector_ignorelist) && void 0 !== fV ? fV : Pg, tV = null == XV ? void 0 : XV.content_ignorelist, pV = null !== (IV = null == XV ? void 0 : XV.ignore_text_selection) && void 0 !== IV && IV), !1 === PV) return !1;
      if (pV && function(VV) {
          return !(!VV || !aS(VV)) && (!!iS(VV, "textarea") || (iS(VV, "input") ? bP(tg, (VV.getAttribute("type") || "").toLowerCase()) : function(VV) {
            var XV;
            if (VV.isContentEditable) return !0;
            const PV = null === (XV = VV.getAttribute) || void 0 === XV ? void 0 : XV.call(VV, "contenteditable");
            return "true" === PV || "" === PV
          }(VV)))
        }(VV)) return !1;
      const {
        targetElementList: SV
      } = Ig(VV, !1);
      return !(tV && function(VV, XV) {
        let PV, {
          safeText: tV,
          ariaLabel: pV
        } = XV;
        if (!0 === VV) PV = MS;
        else {
          if (!sP(VV)) return !1;
          if (VV.length > yS) return oI.error(`[PostHog] content_ignorelist array cannot exceed ${yS} items. Use css_selector_ignorelist for more complex matching.`), !1;
          PV = VV.map((VV => VV.toLowerCase()))
        }
        return PV.some((VV => mS(tV, VV) || mS(pV, VV)))
      }(tV, function(VV, XV) {
        for (const PV of XV)
          if (Vg(PV)) return Xg(PV);
        for (const PV of XV) {
          try {
            if ("pointer" !== (null == yX ? void 0 : yX.getComputedStyle(PV).getPropertyValue("cursor"))) break
          } catch (VV) {
            break
          }
          const XV = Xg(PV);
          if (XV.safeText || XV.ariaLabel) return XV
        }
        return Xg(VV)
      }(VV, SV)) || JS(SV, PV))
    }
    const fg = VV => !VV || iS(VV, "html") || !aS(VV),
      Ig = (VV, XV) => {
        if (!yX || fg(VV)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let PV = !1;
        const tV = [VV];
        let pV = VV;
        for (; pV.parentNode && !iS(pV, "body");) {
          if (uS(pV.parentNode)) {
            tV.push(pV.parentNode.host), pV = pV.parentNode.host;
            continue
          }
          const fV = NS(pV);
          if (!fV) break;
          if (XV || qS.indexOf(fV.tagName.toLowerCase()) > -1) PV = !0;
          else try {
            const VV = yX.getComputedStyle(fV);
            VV && "pointer" === VV.getPropertyValue("cursor") && (PV = !0)
          } catch (VV) {}
          tV.push(fV), pV = fV
        }
        return {
          parentIsUsefulElement: PV,
          targetElementList: tV
        }
      };

    function Sg(VV) {
      const XV = new Set;
      let PV = 0;
      for (let fV = VV; fV.parentNode && !iS(fV, "body"); fV = fV.parentNode) {
        if (PV++ >= 1e3 || XV.has(fV)) return !1;
        XV.add(fV);
        const VV = BS(fV);
        if (bP(VV, "ph-sensitive") || bP(VV, "ph-no-capture")) return !1
      }
      if (bP(BS(VV), "ph-include")) return !0;
      const tV = VV.type || "";
      if (EP(tV)) switch (tV.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const pV = VV.name || VV.id || "";
      return !EP(pV) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(pV.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function gg(VV) {
      return !!(iS(VV, "input") && !["button", "checkbox", "submit", "reset"].includes(VV.type) || iS(VV, "select") || iS(VV, "textarea") || "true" === VV.getAttribute("contenteditable"))
    }
    const jg = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Zg = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      cg = [16, 15, 14, 13],
      bg = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      kg = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Lg = /[0-9A-Za-z_]/;

    function Tg(VV) {
      let XV = 0,
        PV = !1;
      for (let tV = VV.length - 1; tV >= 0; tV--) {
        let pV = VV.charCodeAt(tV) - 48;
        PV && (pV *= 2, pV > 9 && (pV -= 9)), XV += pV, PV = !PV
      }
      return XV % 10 == 0
    }

    function wg(VV) {
      let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (KP(VV)) return !1;
      if (EP(VV)) {
        if (VV = kP(VV), XV ? jg.test((VV || "").replace(/[- ]/g, "")) : function(VV) {
            let XV;
            for (Zg.lastIndex = 0; XV = Zg.exec(VV);) {
              const VV = XV[2];
              if (!VV) continue;
              const PV = VV.replace(/[- ]/g, "");
              for (let XV = 0; PV.length > XV; XV++)
                for (const VV of cg) {
                  const tV = XV + VV;
                  if (PV.length >= tV) {
                    const VV = PV.slice(XV, tV);
                    if (jg.test(VV) && Tg(VV)) return !0
                  }
                }
            }
            return !1
          }(VV)) return !1;
        if (XV ? bg.test(VV) : function(VV) {
            let XV;
            for (kg.lastIndex = 0; XV = kg.exec(VV);) {
              const VV = XV[1],
                PV = XV[3];
              if (!(VV && PV && Lg.test(VV) && Lg.test(PV))) return !0
            }
            return !1
          }(VV)) return !1
      }
      return !0
    }

    function ng(VV) {
      let XV = oS(VV);
      return XV = `${XV} ${eg(VV)}`.trim(), wg(XV) ? XV : ""
    }

    function eg(VV) {
      let XV = "";
      return VV && VV.childNodes && VV.childNodes.length && GI(VV.childNodes, (function(VV) {
        var PV;
        if (VV && "span" === (null === (PV = VV.tagName) || void 0 === PV ? void 0 : PV.toLowerCase())) try {
          const PV = oS(VV);
          XV = `${XV} ${PV}`.trim(), VV.childNodes && VV.childNodes.length && (XV = `${XV} ${eg(VV)}`.trim())
        } catch (VV) {
          oI.error("[AutoCapture]", VV)
        }
      })), XV
    }

    function sg(VV) {
      return VV.replace(/"|\\"/g, '\\"')
    }

    function Yg(VV) {
      const XV = VV.attr__class;
      if (XV) return sP(XV) ? XV : vS(XV)
    }
    const Ug = hI("[Dead Clicks]"),
      Cg = () => !0,
      lg = VV => {
        var XV;
        const PV = !!(null === (XV = VV.instance.persistence) || void 0 === XV ? void 0 : XV.get_property(oV)),
          tV = VV.instance.config.capture_dead_clicks;
        return dP(tV) ? tV : !!UP(tV) || PV
      };
    var Eg = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(VV, XV, PV) {
        this.instance = VV, this.isEnabled = XV, this.onCapture = PV, this.startIfEnabledOrStop()
      }
      onRemoteConfig(VV) {
        if (!VV.ok) return;
        const XV = VV.config;
        "captureDeadClicks" in XV && (this.instance.persistence && this.instance.persistence.register({
          [oV]: XV.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(VV) {
        var XV, PV, tV;
        (null === (XV = SP.__PosthogExtensions__) || void 0 === XV ? void 0 : XV.initDeadClicksAutocapture) ? VV(): null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (tV = PV.loadExternalDependency) || void 0 === tV || tV.call(PV, this.instance, "dead-clicks-autocapture", (XV => {
          XV ? Ug.error("failed to load script", XV) : VV()
        }))
      }
      _start() {
        var VV;
        if (mX) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (VV = SP.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.initDeadClicksAutocapture)) {
            const VV = UP(this.instance.config.capture_dead_clicks) ? sp({}, this.instance.config.capture_dead_clicks) : {};
            VV.__onCapture = this.onCapture, this.onCapture && (VV.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = SP.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, VV), this._lazyLoadedDeadClicksAutocapture.start(mX), Ug.info("starting...")
          }
        } else Ug.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Ug.info("stopping..."))
      }
    };
    const Og = hI("[SegmentIntegration]");

    function Fg(VV, XV) {
      let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const tV = VV.config.segment;
      if (!tV) return XV();
      const {
        analytics: pV,
        filterProperties: fV
      } = (VV => YP(VV.register))(IV = tV) ? {
        analytics: IV
      } : IV;
      var IV;
      ! function(VV, XV, PV, tV) {
        const pV = XV => {
            const pV = () => XV.anonymousId() || IS();
            VV.config.get_device_id = pV, tV && XV.id() && (VV.register({
              distinct_id: XV.id(),
              $device_id: pV()
            }), VV.persistence.set_property(eX, qX)), PV(tV ? void 0 : XV.anonymousId() || void 0)
          },
          fV = XV.user();
        "then" in fV && YP(fV.then) ? fV.then(pV) : pV(fV)
      }(VV, pV, (PV => {
        pV.register(function(VV, XV) {
          let {
            filterProperties: PV
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || Og.warn("This browser does not have Promise support, and can not use the segment integration");
          const tV = (tV, pV) => {
            if (!pV) return tV;
            const fV = !!XV && tV.event.anonymousId === XV && !tV.event.userId;
            fV || tV.event.userId || tV.event.anonymousId === VV.get_distinct_id() || (Og.info("No userId set, resetting PostHog"), VV.reset()), fV || (XV = void 0), tV.event.userId && tV.event.userId !== VV.get_distinct_id() && (Og.info("UserId set, identifying with PostHog"), VV.identify(tV.event.userId));
            let IV = VV.calculateEventProperties(pV, tV.event.properties);
            if (!KP(PV)) {
              const VV = tV.event.properties || {},
                XV = {};
              for (const PV of Object.keys(IV)) nP.call(VV, PV) || (XV[PV] = IV[PV]);
              const pV = ((VV, XV) => {
                const PV = sP(VV) ? VV : [VV];
                let tV = sp({}, XV);
                for (const pV of PV) try {
                  if (tV = pV(tV), KP(tV)) return null
                } catch (VV) {
                  return Og.error("Error in Segment filterProperties:", VV), null
                }
                return tV
              })(PV, XV);
              if (KP(pV)) return tV;
              IV = pV
            }
            return tV.event.properties = Object.assign({}, IV, tV.event.properties), tV
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: VV => tV(VV, VV.event.event),
            page: VV => tV(VV, NX),
            identify: VV => tV(VV, MX),
            screen: VV => tV(VV, "$screen")
          }
        }(VV, PV, {
          filterProperties: fV
        })).then((() => {
          XV()
        }), (VV => {
          Og.error("Failed to register the Segment integration", VV), XV()
        }))
      }), PV)
    }
    const Kg = "posthog-js";

    function rg(VV) {
      let {
        organization: XV,
        projectId: PV,
        prefix: tV,
        severityAllowList: pV = ["error"],
        sendExceptionsToPostHog: fV = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return IV => {
        var SV, gV, jV, ZV, cV;
        if ("*" !== pV && !pV.includes(IV.level) || !VV.__loaded) return IV;
        IV.tags || (IV.tags = {});
        const bV = VV.requestRouter.endpointFor("ui", `/project/${VV.config.token}/person/${VV.get_distinct_id()}`);
        IV.tags["PostHog Person URL"] = bV, VV.sessionRecordingStarted() && (IV.tags["PostHog Recording URL"] = VV.get_session_replay_url({
          withTimestamp: !0
        }));
        const kV = (null === (SV = IV.exception) || void 0 === SV ? void 0 : SV.values) || [],
          LV = kV.map((VV => sp(sp({}, VV), {}, {
            stacktrace: VV.stacktrace ? sp(sp({}, VV.stacktrace), {}, {
              type: "raw",
              frames: (VV.stacktrace.frames || []).map((VV => sp(sp({}, VV), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          TV = {
            $exception_message: (null === (gV = kV[0]) || void 0 === gV ? void 0 : gV.value) || IV.message,
            $exception_type: null === (jV = kV[0]) || void 0 === jV ? void 0 : jV.type,
            $exception_level: IV.level,
            $exception_list: LV,
            $sentry_event_id: IV.event_id,
            $sentry_exception: IV.exception,
            $sentry_exception_message: (null === (ZV = kV[0]) || void 0 === ZV ? void 0 : ZV.value) || IV.message,
            $sentry_exception_type: null === (cV = kV[0]) || void 0 === cV ? void 0 : cV.type,
            $sentry_tags: IV.tags
          };
        var wV;
        return XV && PV && (TV.$sentry_url = (tV || "https://sentry.io/organizations/") + XV + "/issues/?project=" + PV + "&query=" + IV.event_id), fV && (null === (wV = VV.exceptions) || void 0 === wV || wV.sendExceptionEvent(TV)), IV
      }
    }
    var Wg = class {
        constructor(VV, XV, PV, tV, pV, fV) {
          this.name = Kg, this.setupOnce = function(IV) {
            IV(rg(VV, {
              organization: XV,
              projectId: PV,
              prefix: tV,
              severityAllowList: pV,
              sendExceptionsToPostHog: null == fV || fV
            }))
          }
        }
      },
      dg = class {
        constructor(VV) {
          this._onSessionIdChange = (VV, XV, PV) => {
            PV && (PV.noSessionId || PV.activityTimeout || PV.sessionPastMaximumLength || PV.crossTabAdoption) && (oI.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: VV,
              changeReason: PV
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = VV, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var VV;
          this._unsubscribeSessionId = null === (VV = this._instance.sessionManager) || void 0 === VV ? void 0 : VV.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var VV;
          null === (VV = this._unsubscribeSessionId) || void 0 === VV || VV.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(VV, XV) {
          var PV;
          const tV = this._previousPageViewProperties(VV, XV);
          return this._currentPageview = {
            pathname: null !== (PV = null == yX ? void 0 : yX.location.pathname) && void 0 !== PV ? PV : "",
            pageViewId: XV,
            timestamp: VV
          }, this._instance.scrollManager.resetContext(), tV
        }
        doPageLeave(VV) {
          var XV;
          return this._previousPageViewProperties(VV, null === (XV = this._currentPageview) || void 0 === XV ? void 0 : XV.pageViewId)
        }
        doEvent() {
          var VV;
          return {
            $pageview_id: null === (VV = this._currentPageview) || void 0 === VV ? void 0 : VV.pageViewId
          }
        }
        _previousPageViewProperties(VV, XV) {
          const PV = this._currentPageview;
          if (!PV) return {
            $pageview_id: XV
          };
          let tV = {
            $pageview_id: XV,
            $prev_pageview_id: PV.pageViewId
          };
          const pV = this._instance.scrollManager.getContext();
          if (pV && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: VV,
              lastScrollY: XV,
              maxScrollY: PV,
              maxContentHeight: fV,
              lastContentY: IV,
              maxContentY: SV
            } = pV;
            if (!(lP(VV) || lP(XV) || lP(PV) || lP(fV) || lP(IV) || lP(SV))) {
              VV = Math.ceil(VV), XV = Math.ceil(XV), PV = Math.ceil(PV), fV = Math.ceil(fV), IV = Math.ceil(IV), SV = Math.ceil(SV);
              const pV = VV > 1 ? MP(XV / VV, 0, 1, oI) : 1,
                gV = VV > 1 ? MP(PV / VV, 0, 1, oI) : 1,
                jV = fV > 1 ? MP(IV / fV, 0, 1, oI) : 1,
                ZV = fV > 1 ? MP(SV / fV, 0, 1, oI) : 1;
              tV = JI(tV, {
                $prev_pageview_last_scroll: XV,
                $prev_pageview_last_scroll_percentage: pV,
                $prev_pageview_max_scroll: PV,
                $prev_pageview_max_scroll_percentage: gV,
                $prev_pageview_last_content: IV,
                $prev_pageview_last_content_percentage: jV,
                $prev_pageview_max_content: SV,
                $prev_pageview_max_content_percentage: ZV
              })
            }
          }
          return PV.pathname && (tV.$prev_pageview_pathname = PV.pathname), PV.timestamp && (tV.$prev_pageview_duration = (VV.getTime() - PV.timestamp.getTime()) / 1e3), tV
        }
      };
    const ag = ["flags", "surveys"],
      ig = {
        [CV]: {
          exposure: "hidden"
        },
        [FV]: {
          exposure: "hidden"
        },
        [KV]: {
          exposure: "hidden"
        },
        [iV]: {
          exposure: "hidden"
        },
        [WV]: {
          exposure: "hidden"
        },
        [aV]: {
          exposure: "hidden"
        },
        [zV]: {
          exposure: "event"
        },
        [uV]: {
          exposure: "hidden"
        },
        [qV]: {
          exposure: "hidden"
        },
        [vV]: {
          exposure: "event"
        },
        [DV]: {
          exposure: "hidden"
        },
        [BV]: {
          exposure: "event"
        },
        [QV]: {
          exposure: "event"
        },
        [oV]: {
          exposure: "event"
        },
        [hV]: {
          exposure: "hidden"
        },
        [GV]: {
          exposure: "event"
        },
        [JV]: {
          exposure: "hidden"
        },
        [NV]: {
          exposure: "hidden"
        },
        [HV]: {
          exposure: "hidden"
        },
        [mV]: {
          exposure: "event"
        },
        [RV]: {
          exposure: "event",
          shouldSkipFromEventProperties: VV => FP(VV)
        },
        [VX]: {
          exposure: "event"
        },
        [XX]: {
          exposure: "event"
        },
        [PX]: {
          exposure: "event"
        },
        [tX]: {
          exposure: "event"
        },
        [pX]: {
          exposure: "hidden"
        },
        [kV]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [SV]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [IV]: {
          exposure: "hidden"
        },
        [gV]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [eV]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [cV]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [bV]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [sV]: {
          exposure: "hidden"
        },
        [YV]: {
          exposure: "hidden"
        },
        [TV]: {
          exposure: "hidden"
        },
        [LV]: {
          exposure: "hidden"
        },
        [IX]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [SX]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [gX]: {
          exposure: "event"
        },
        [jX]: {
          exposure: "hidden"
        },
        [ZX]: {
          exposure: "hidden"
        },
        [cX]: {
          exposure: "hidden"
        },
        [bX]: {
          exposure: "hidden"
        },
        [kX]: {
          exposure: "hidden"
        },
        [LX]: {
          exposure: "event"
        },
        [TX]: {
          exposure: "event"
        },
        [wX]: {
          exposure: "event"
        },
        [nX]: {
          exposure: "event"
        },
        [wV]: {
          exposure: "hidden"
        },
        [nV]: {
          exposure: "hidden"
        },
        [fX]: {
          exposure: "event"
        },
        [jV]: {
          exposure: "hidden"
        },
        [ZV]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [eX]: {
          exposure: "hidden"
        },
        [sX]: {
          exposure: "hidden"
        },
        [YX]: {
          exposure: "hidden"
        },
        [UX]: {
          exposure: "hidden"
        },
        [CX]: {
          exposure: "hidden"
        },
        [lX]: {
          exposure: "hidden"
        },
        [EX]: {
          exposure: "hidden"
        },
        [MV]: {
          exposure: "event"
        },
        [AV]: {
          exposure: "event"
        },
        [yV]: {
          exposure: "event"
        },
        [xV]: {
          exposure: "event"
        },
        [KX]: {
          exposure: "event"
        },
        [rX]: {
          exposure: "event"
        },
        [WX]: {
          exposure: "hidden"
        },
        [dX]: {
          exposure: "hidden"
        },
        [aX]: {
          exposure: "hidden"
        },
        [iX]: {
          exposure: "hidden"
        },
        [zX]: {
          exposure: "hidden"
        },
        [uX]: {
          exposure: "hidden"
        },
        [vX]: {
          exposure: "hidden"
        },
        [DX]: {
          exposure: "hidden"
        },
        [BX]: {
          exposure: "hidden"
        },
        [QX]: {
          exposure: "event"
        }
      },
      zg = [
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
      ug = VV => {
        const XV = ig[VV];
        if (XV) return XV;
        for (const [PV, tV] of zg)
          if (0 === VV.indexOf(PV)) return tV
      };

    function vg() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (tV) {
        return
      }
    }
    const Dg = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (tV) {
          return !1
        }
      },
      Bg = (VV, XV) => VV >= XV && Dg(),
      Qg = (VV, XV, PV, tV) => {
        if (0 === VV) {
          if (Dg()) {
            const VV = XV + 1;
            return VV === PV && tV(), VV
          }
          return XV
        }
        return 0
      },
      og = (VV, XV) => {
        try {
          let PV;
          return JSON.stringify(VV, ((VV, XV) => {
            var tV;
            return vP(XV) ? (null !== (tV = PV) && void 0 !== tV || (PV = new WeakMap), PV.has(XV) || PV.set(XV, AI(XV)), PV.get(XV)) : "bigint" == typeof XV ? XV.toString() : XV
          }), XV)
        } catch (XV) {
          return TP(VV)
        }
      },
      hg = VV => {
        const XV = null == mX ? void 0 : mX.createElement("a");
        return lP(XV) ? null : (XV.href = VV, XV)
      },
      qg = function(VV, XV) {
        const PV = ((VV.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let tV;
        for (let pV = 0; PV.length > pV; pV++) {
          const VV = PV[pV].split("=");
          if (VV[0] === XV) {
            tV = VV;
            break
          }
        }
        if (!sP(tV) || 2 > tV.length) return "";
        {
          let VV = tV[1];
          try {
            VV = decodeURIComponent(VV)
          } catch (XV) {
            oI.error("Skipping decoding for malformed query param: " + VV)
          }
          return VV.replace(/\+/g, " ")
        }
      },
      Gg = function(VV, XV, PV) {
        if (!VV || !XV || !XV.length) return VV;
        const tV = VV.split("#"),
          pV = tV[1],
          fV = (tV[0] || "").split("?"),
          IV = fV[1],
          SV = fV[0],
          gV = (IV || "").split("&"),
          jV = [];
        for (let cV = 0; gV.length > cV; cV++) {
          const VV = gV[cV].split("=");
          sP(VV) && (XV.includes(VV[0]) ? jV.push(VV[0] + "=" + PV) : jV.push(gV[cV]))
        }
        let ZV = SV;
        return null != IV && (ZV += "?" + jV.join("&")), null != pV && (ZV += "#" + pV), ZV
      },
      Jg = function(VV, XV) {
        const PV = VV.match(new RegExp(XV + "=([^&]*)"));
        return PV ? PV[1] : null
      },
      Ng = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      Rg = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...Ng],
      Mg = "<masked>",
      Ag = ["li_fat_id"];

    function yg(VV, XV, PV) {
      if (!mX) return {};
      const tV = XV ? [...Ng, ...PV || []] : [],
        pV = xg(Gg(mX.URL, tV, Mg), VV),
        fV = function() {
          const VV = {};
          return GI(Ag, (function(XV) {
            const PV = VS(XV);
            VV[XV] = PV || null
          })), VV
        }();
      return JI(fV, pV)
    }

    function xg(VV, XV) {
      const PV = Rg.concat(XV || []),
        tV = {};
      return GI(PV, (function(XV) {
        const PV = qg(VV, XV);
        tV[XV] = PV || null
      })), tV
    }

    function Hg(VV) {
      const XV = function(VV) {
          return VV ? 0 === VV.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === VV.search("https?://(.*)bing.com") ? "bing" : 0 === VV.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === VV.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(VV),
        PV = "yahoo" != XV ? "q" : "p",
        tV = {};
      if (!FP(XV)) {
        tV.$search_engine = XV;
        const VV = mX ? qg(mX.referrer, PV) : "";
        VV.length && (tV.ph_keyword = VV)
      }
      return tV
    }

    function mg() {
      return navigator.language || navigator.userLanguage
    }

    function Vj() {
      const VV = mg();
      return "string" == typeof VV ? VV.split("-")[0] : void 0
    }
    const Xj = "$direct";

    function Pj() {
      return (null == mX ? void 0 : mX.referrer) || Xj
    }

    function tj(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const tV = VV ? [...Ng, ...XV || []] : [],
        pV = PV ? cp(null == VP ? void 0 : VP.href) : null == VP ? void 0 : VP.href,
        fV = null == pV ? void 0 : pV.substring(0, 1e3);
      return {
        r: Pj().substring(0, 1e3),
        u: fV ? Gg(fV, tV, Mg) : void 0
      }
    }

    function pj(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var PV;
      const {
        r: tV,
        u: pV
      } = VV, fV = XV ? cp(pV) : pV, IV = {
        $referrer: tV,
        $referring_domain: null == tV ? void 0 : tV == Xj ? Xj : null === (PV = hg(tV)) || void 0 === PV ? void 0 : PV.host
      };
      if (fV) {
        IV.$current_url = fV;
        const VV = hg(fV);
        IV.$host = null == VV ? void 0 : VV.host, IV.$pathname = null == VV ? void 0 : VV.pathname;
        const XV = xg(fV);
        JI(IV, XV)
      }
      if (tV) {
        const VV = Hg(tV);
        JI(IV, VV)
      }
      return IV
    }

    function fj() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (tV) {
        return
      }
    }
    const Ij = {
        flags: ZV,
        surveys: SX
      },
      Sj = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      gj = VV => `${VV}_cookie_identity_change_pending`,
      jj = VV => {
        let XV = "",
          PV = 0;
        for (const tV of VV) {
          const VV = encodeURIComponent(JSON.stringify(tV).slice(1, -1)).length;
          if (PV + VV > 1e3) break;
          XV += tV, PV += VV
        }
        return XV
      },
      Zj = "main",
      cj = [kV, SV, gV, eV, cV, ZV, bV, TV],
      bj = VV => -1 !== cj.indexOf(VV),
      kj = [WV, aV],
      Lj = VV => -1 !== kj.indexOf(VV),
      Tj = (VV, XV) => {
        try {
          return JSON.stringify(VV) === JSON.stringify(XV)
        } catch (fV) {
          return VV === XV
        }
      },
      wj = VV => {
        if (!VV) return {};
        const XV = JSON.parse(VV);
        return UP(XV) ? XV : {}
      },
      nj = (VV, XV) => {
        GI(VV, ((PV, tV) => {
          const pV = ug(tV);
          pV && "event" !== pV.exposure || {}.hasOwnProperty.call(XV, tV) || delete VV[tV]
        }))
      };
    var ej = class {
      constructor(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !VV.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = VV, this._ownsSplitStorage = PV, this.props = {}, this._campaign_params_url = void 0, this._name = (VV => {
            let XV = "";
            return VV.token && (XV = VV.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), VV.persistence_name ? "ph_" + VV.persistence_name : "ph_" + XV + "_posthog"
          })(VV), this._disabled = VV.disable_persistence || !!XV, this.ET = this._buildStorage(VV), this._splitStorage = this._resolveSplitStorage(VV), this.load(tV), this._markLoadedCrossTabFeatureFlagChangesPending(), VV.debug && oI.info("Persistence loaded", VV.persistence, sp({}, this.props)), this.update_config(VV, VV, XV), this.save(), yX) {
          const VV = () => this.flush();
          HI(yX, "beforeunload", VV, {
            capture: !1
          }), HI(yX, "pagehide", VV, {
            capture: !1
          }), this._onStorage = VV => {
            if (this._splitStorageEligible && (!VV.storageArea || VV.storageArea === (null == yX ? void 0 : yX.localStorage)) && VV.key)
              if (VV.key !== this._name) {
                if (this._splitStorage) {
                  const XV = ag.find((XV => VV.key === this._groupEntryName(XV)));
                  XV && this._syncCrossTabFeatureFlagProperties(VV.key, XV)
                }
              } else this._syncCrossTabFeatureFlagProperties(VV.key, Zj)
          }, HI(yX, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(VV) {
        Object.entries(VV).forEach((VV => {
          let [XV, PV] = VV;
          const tV = this._pendingCrossTabFeatureFlagChanges.get(XV);
          if (!bj(XV) || !0 === tV) return;
          if (!0 === PV) return void this._setCrossTabFeatureFlagChangesPending(XV, !0);
          const pV = new Set(tV || []);
          PV.forEach((VV => pV.add(VV))), pV.size && this._setCrossTabFeatureFlagChangesPending(XV, pV)
        }))
      }
      onCrossTabFeatureFlagChange(VV) {
        return this._crossTabFeatureFlagHandlers.add(VV), () => this._crossTabFeatureFlagHandlers.delete(VV)
      }
      destroy() {
        this._onStorage && yX && (yX.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(VV, XV) {
        let PV, tV, pV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (tV = kS._get(VV), FP(tV)) {
            const VV = this._slotWriteState(XV);
            return VV.storageValue = null, XV !== Zj && (VV.persisted = !1), !1
          }
          PV = wj(tV)
        } catch (VV) {
          return !1
        }
        const fV = XV === Zj ? PV : kS._parse(this._name);
        if (fV && this._hasCrossTabFeatureFlagIdentityMismatch(fV)) return !1;
        const IV = this._mergeCrossTabFeatureFlagProperties(PV, XV, pV);
        return XV === Zj && this._splitStorage && !Tj(this._partitionProps().main, PV) || this._rememberCrossTabStorageFingerprint(PV, XV, !0, tV), IV
      }
      _hasCrossTabFeatureFlagIdentityMismatch(VV) {
        const XV = this.props[lV],
          PV = VV[lV];
        return !lP(XV) && !lP(PV) && XV !== PV
      }
      _rememberCrossTabStorageFingerprint(VV, XV, PV, tV) {
        const pV = this._slotWriteState(XV);
        pV.storageValue = tV, XV !== Zj && (pV.persisted = PV);
        try {
          pV.fingerprint = this._entryFingerprint(VV, XV)
        } catch (VV) {
          pV.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(VV, XV, PV) {
        let tV = !1;
        return cj.forEach((PV => {
          var pV;
          const fV = null === (pV = ug(PV)) || void 0 === pV ? void 0 : pV.storageGroup;
          if (XV === Zj && this._splitStorage && fV || XV !== Zj && fV !== XV) return;
          const IV = PV in VV,
            SV = this._mergePendingCrossTabFeatureFlagChanges(PV, IV ? VV[PV] : void 0),
            gV = this._pendingCrossTabFeatureFlagChanges.has(PV) ? PV in this.props : IV;
          gV === PV in this.props && Tj(SV, this.props[PV]) || (gV ? this._setProp(PV, SV, !1) : this._deleteProp(PV, !1), tV = !0)
        })), tV && PV && this._crossTabFeatureFlagHandlers.forEach((VV => VV())), tV
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const VV = kS._get(this._name),
            XV = this._slotWriteState(Zj);
          let PV, tV = !1,
            pV = !1;
          if (VV !== XV.storageValue)
            if (FP(VV)) XV.storageValue = null;
            else {
              if (PV = wj(VV), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(PV), this._crossTabFeatureFlagIdentityMismatch) return !1;
              pV = this._mergeCrossTabFeatureFlagProperties(PV, Zj, !1), !this._splitStorage || Tj(this._partitionProps().main, PV) ? this._rememberCrossTabStorageFingerprint(PV, Zj, !0, VV) : XV.storageValue = VV, tV = !0
            } return this._splitStorage && ag.forEach((VV => {
            const XV = kS._get(this._groupEntryName(VV)),
              fV = this._slotWriteState(VV),
              IV = PV || {},
              SV = tV && cj.some((XV => {
                var PV;
                return (null === (PV = ug(XV)) || void 0 === PV ? void 0 : PV.storageGroup) === VV && XV in IV
              }));
            if (XV === fV.storageValue && !SV) return;
            if (FP(XV)) return fV.storageValue = null, fV.persisted = !1, void(SV && (pV = this._mergeCrossTabFeatureFlagProperties(IV, VV, !1) || pV));
            const gV = wj(XV);
            pV = this._mergeCrossTabFeatureFlagProperties(gV, VV, !1) || pV, this._rememberCrossTabStorageFingerprint(gV, VV, !0, XV)
          })), pV
        } catch (tV) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(VV, XV) {
        this._pendingCrossTabFeatureFlagChanges.set(VV, XV);
        const PV = ug(VV);
        (null == PV ? void 0 : PV.volatile) || (this._slotWriteState((this._splitStorage ? null == PV ? void 0 : PV.storageGroup : void 0) || Zj).fingerprint = void 0, this._markGroupDirty(VV))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        cj.forEach((VV => this._pendingCrossTabFeatureFlagChanges.set(VV, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const VV = kS._get(this._name),
            XV = wj(VV);
          this._slotWriteState(Zj).storageValue = VV, cj.forEach((VV => {
            var PV;
            const tV = this._splitStorage ? null === (PV = ug(VV)) || void 0 === PV ? void 0 : PV.storageGroup : void 0,
              pV = tV ? kS._get(this._groupEntryName(tV)) : null;
            if (tV) {
              const VV = this._slotWriteState(tV);
              VV.storageValue = pV, VV.persisted = !FP(pV)
            }
            const fV = tV && !FP(pV) ? wj(pV) : XV;
            VV in this.props ? this._markPendingCrossTabFeatureFlagChanges(VV, fV[VV], this.props[VV]) : VV in fV && this._setCrossTabFeatureFlagChangesPending(VV, !0)
          }))
        } catch (tV) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(VV, XV) {
        const PV = this._pendingCrossTabFeatureFlagChanges.get(VV);
        if (!PV) return XV;
        if (!0 === PV) return this.props[VV];
        if ("$active_feature_flags" === VV) {
          const tV = new Set(sP(XV) ? XV : []),
            pV = new Set(sP(this.props[VV]) ? this.props[VV] : []);
          return PV.forEach((VV => pV.has(VV) ? tV.add(VV) : tV.delete(VV))), Array.from(tV)
        }
        const tV = UP(XV) ? sp({}, XV) : {},
          pV = UP(this.props[VV]) ? this.props[VV] : {};
        return PV.forEach((VV => {
          VV in pV ? tV[VV] = pV[VV] : delete tV[VV]
        })), tV
      }
      _markPendingCrossTabFeatureFlagChanges(VV, XV, PV) {
        if (!bj(VV)) return;
        const tV = this._pendingCrossTabFeatureFlagChanges.get(VV);
        if (!0 === tV) return;
        let pV = XV;
        if (this._splitStorageEligible) try {
          var fV;
          const XV = this._splitStorage ? null === (fV = ug(VV)) || void 0 === fV ? void 0 : fV.storageGroup : void 0,
            PV = XV ? this._groupEntryName(XV) : this._name;
          pV = wj(kS._get(PV))[VV]
        } catch (VV) {}
        const IV = new Set(tV || []);
        if ("$active_feature_flags" === VV) {
          if (!lP(XV) && !sP(XV) || !lP(pV) && !sP(pV) || !sP(PV)) return void this._setCrossTabFeatureFlagChangesPending(VV, !0);
          const tV = new Set(XV || []),
            fV = new Set(pV || []),
            SV = new Set(PV);
          new Set([...tV, ...SV]).forEach((VV => {
            tV.has(VV) !== SV.has(VV) && IV.add(VV)
          })), IV.forEach((VV => {
            fV.has(VV) === SV.has(VV) && IV.delete(VV)
          }))
        } else {
          if (!UP(PV)) return void(Tj(pV, PV) ? this._pendingCrossTabFeatureFlagChanges.delete(VV) : this._setCrossTabFeatureFlagChangesPending(VV, !0));
          {
            if (!lP(XV) && !UP(XV) || lP(XV) && CP(PV) && lP(pV)) return void this._setCrossTabFeatureFlagChangesPending(VV, !0);
            const tV = UP(XV) ? XV : {},
              fV = UP(pV) ? pV : {};
            new Set([...Object.keys(tV), ...Object.keys(PV)]).forEach((VV => {
              VV in tV == VV in PV && Tj(tV[VV], PV[VV]) || IV.add(VV)
            })), IV.forEach((VV => {
              VV in fV == VV in PV && Tj(fV[VV], PV[VV]) && IV.delete(VV)
            }))
          }
        }
        IV.size ? this._setCrossTabFeatureFlagChangesPending(VV, IV) : this._pendingCrossTabFeatureFlagChanges.delete(VV)
      }
      _saveDebounceMs() {
        var VV;
        const XV = null === (VV = this._config) || void 0 === VV ? void 0 : VV.persistence_save_debounce_ms;
        return rP(XV) && XV > 0 ? XV : 0
      }
      _rememberCurrentCookieProperties(VV) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (VV) try {
            const XV = sS(VV, this._config.cookie_persisted_properties || []),
              PV = US(XV, this._config.cookie_persisted_properties || []),
              tV = JSON.stringify(XV) + "|" + JSON.stringify(PV),
              pV = cS._get(this._name) || void 0;
            pV && lS(this._name, pV) === tV && (this._lastSeenCookiePropertiesFingerprint = tV, this._lastSeenMainCookieValue = pV)
          } catch (VV) {} else try {
            const VV = cS._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = VV ? lS(this._name, VV) : void 0, this._lastSeenMainCookieValue = VV
          } catch (VV) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(VV) {
        let XV, PV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !PV || this._cookieSyncSuppressed || !VV.cookieWinsOnConflict || "localstorage+cookie" !== VV.persistence.toLowerCase()) return !1;
        try {
          XV = cS._get(this._name) || void 0
        } catch (VV) {}
        if (!XV || XV === this._lastSeenMainCookieValue) return !1;
        const tV = lS(this._name, XV);
        let pV;
        try {
          pV = eS(JSON.parse(XV))
        } catch (VV) {
          return !1
        }
        if ((cS._get(this._name) || void 0) !== XV) return !1;
        this._lastSeenCookiePropertiesFingerprint = tV, this._lastSeenMainCookieValue = XV;
        const fV = CS(this._name, XV),
          IV = [...TS, ...fV.properties],
          bV = {};
        if (Object.keys(pV).forEach((VV => {
            const XV = pV[VV];
            (lP(XV) || FP(XV) || "" === XV || "$user_state" === VV && "anonymous" !== XV && "identified" !== XV) && (bV[VV] = !0, delete pV[VV])
          })), CP(pV)) return !1;
        const nV = "distinct_id" in pV || "anonymous" === pV.$user_state || "identified" === pV.$user_state,
          sV = this.props,
          YV = sV[lV],
          UV = sV[eX],
          CV = JI({}, sV);
        [...TS, ...VV.cookie_persisted_properties || []].forEach((VV => {
          if (-1 !== IV.indexOf(VV) && !(VV in pV) && !bV[VV] && (nV || "distinct_id" !== VV && "$user_state" !== VV)) {
            const XV = CV[VV];
            (fV.isValid || -1 === TS.indexOf(VV) || !1 !== XV && 0 !== XV) && delete CV[VV]
          }
        })), this.props = JI(CV, pV), cj.forEach((VV => {
          const XV = VV in this.props;
          VV in sV === XV && Tj(sV[VV], this.props[VV]) || (XV ? this._markPendingCrossTabFeatureFlagChanges(VV, sV[VV], this.props[VV]) : this._setCrossTabFeatureFlagChangesPending(VV, !0))
        })), !nV || "$user_state" in pV || "$user_state" in this.props || this._setProp(eX, hX);
        const EV = this.props[lV],
          OV = this.props[eX];
        return !nV || EV === YV && OV === UV || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, KS._set(gj(this._name), !0), this._deleteProp(TV), this._deleteProp(SV), this._deleteProp(kV), this._deleteProp(gV), this._deleteProp(eV), this._deleteProp(cV), this._deleteProp(ZV), this._deleteProp(jV), this._deleteProp(wV), "anonymous" !== OV || "identified" !== UV && "anonymous" !== pV.$user_state && (lP(YV) || EV === YV) || (nj(this.props, pV), this._deleteProp(LV)), "identified" === OV ? this.props.$user_id = EV : delete this.props.$user_id, this._deleteProp(FV)), !0
      }
      consumeCookieIdentityChange() {
        const VV = gj(this._name),
          XV = this._cookieIdentityChangePending || !!KS._get(VV);
        return this._cookieIdentityChangePending = !1, XV && KS._remove(VV), XV
      }
      _beginCookieSyncSuppression() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !VV || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (lP(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Zj], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          VV ? this._publishSuppressedCookieSnapshot() : lP(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(VV) {
        -1 === Sj.indexOf(VV.persistence.toLowerCase()) && (oI.critical("Unknown persistence type " + VV.persistence + "; falling back to localStorage+cookie"), VV.persistence = "localStorage+cookie");
        const XV = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const tV = [...TS, ...VV];
          return sp(sp({}, kS), {}, {
            _parse(VV) {
              try {
                let fV, IV = {};
                try {
                  fV = cS._get(VV) || void 0, IV = fV ? eS(JSON.parse(fV)) : {}
                } catch (VV) {}
                const SV = JSON.parse(kS._get(VV) || "{}");
                let gV;
                if (XV) {
                  const XV = CS(VV, fV),
                    PV = [...TS, ...XV.properties],
                    jV = {};
                  Object.keys(IV).forEach((VV => {
                    const XV = IV[VV];
                    FP(XV) || "" === XV || "$user_state" === VV && "anonymous" !== XV && "identified" !== XV || (jV[VV] = XV)
                  }));
                  const ZV = "distinct_id" in jV || "anonymous" === jV.$user_state || "identified" === jV.$user_state;
                  if (Object.keys(jV).length > 0) {
                    var pV;
                    const VV = SV[lV],
                      fV = null !== (pV = SV.$user_state) && void 0 !== pV ? pV : hX;
                    tV.forEach((VV => {
                      if (-1 !== PV.indexOf(VV) && !(VV in IV) && (ZV || "distinct_id" !== VV && "$user_state" !== VV)) {
                        const PV = SV[VV];
                        (XV.isValid || -1 === TS.indexOf(VV) || !1 !== PV && 0 !== PV) && delete SV[VV]
                      }
                    })), !ZV || "$user_state" in IV || "$user_state" in SV || (SV[eX] = hX), !ZV || ("distinct_id" in jV ? jV[lV] : SV[lV]) === VV && ("$user_state" in jV ? jV[eX] : SV[eX]) === fV || (LS.forEach((VV => delete SV[VV])), "identified" === jV.$user_state && "distinct_id" in jV ? SV.$user_id = jV[lV] : delete SV.$user_id, "identified" !== jV.$user_state && (delete SV[fX], delete SV[LV]), delete SV.__alias)
                  }
                  gV = JI(SV, jV)
                } else gV = JI(IV, SV);
                return PV() || kS._set(VV, gV), gV
              } catch (VV) {}
              return null
            },
            _set(PV, tV, pV, fV, IV, SV) {
              const gV = kS._set(PV, tV, void 0, void 0, SV);
              try {
                const jV = sS(tV, VV);
                if (Object.keys(jV).length) {
                  if (XV) {
                    const XV = wS(PV),
                      ZV = US(jV, VV);
                    if (cS._set(XV, ZV, pV, fV, IV, SV), cS._get(XV) !== JSON.stringify(ZV)) {
                      cS._remove(XV, fV);
                      const VV = sS(tV);
                      return cS._set(PV, VV, pV, fV, IV, SV), gV
                    }
                  }
                  cS._set(PV, jV, pV, fV, IV, SV)
                }
              } catch (VV) {
                kS._error(VV)
              }
              return gV
            },
            _remove(VV, XV) {
              try {
                null == yX || yX.localStorage.removeItem(VV), cS._remove(VV, XV), cS._remove(wS(VV), XV)
              } catch (VV) {
                kS._error(VV)
              }
            }
          })
        }(VV.cookie_persisted_properties || [], VV.cookieWinsOnConflict, (() => !!this._disabled));
        let PV, tV = !1,
          pV = !1;
        const fV = VV.persistence.toLowerCase();
        return "localstorage" === fV && kS._is_supported() ? (PV = kS, pV = !0) : "localstorage+cookie" === fV && XV._is_supported() ? (PV = XV, pV = !0, tV = !0) : "sessionstorage" === fV && KS._is_supported() ? PV = KS : "memory" === fV ? PV = OS : "cookie" === fV && cS._is_supported() ? (PV = cS, tV = !0) : XV._is_supported() ? (PV = XV, pV = !0, tV = !0) : cS._is_supported() ? (PV = cS, tV = !0) : PV = OS, this._splitStorageEligible = pV, this._storesIdentityInCookie = tV, PV
      }
      _groupEntryName(VV) {
        return `${this._name}__${VV}`
      }
      _resolveSplitStorage(VV) {
        return this._splitStorageEligible && !!VV.split_storage
      }
      properties() {
        const VV = {};
        return GI(this.props, ((XV, PV) => {
          const tV = ug(PV);
          if (!tV || "event" === tV.exposure) {
            var pV;
            if (null == tV || null === (pV = tV.shouldSkipFromEventProperties) || void 0 === pV ? void 0 : pV.call(tV, XV)) return;
            VV[PV] = XV
          }
        })), VV
      }
      load() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !VV) return;
        const XV = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          PV = XV ? kS._parse(this._name) : null;
        let tV = {};
        if (XV) try {
          tV = eS(cS._parse(this._name)), GI(tV, ((VV, XV) => {
            (lP(VV) || FP(VV) || "" === VV) && delete tV[XV]
          }))
        } catch (VV) {}
        const pV = this.ET._parse(this._name);
        if (pV && (this.props = JI({}, pV)), this._splitStorage && this._loadGroupEntries(), XV && pV) {
          var fV, IV;
          const VV = null == PV ? void 0 : PV[lV],
            XV = null !== (fV = null == PV ? void 0 : PV.$user_state) && void 0 !== fV ? fV : hX,
            SV = pV[lV],
            gV = null !== (IV = pV.$user_state) && void 0 !== IV ? IV : hX;
          if (SV !== VV || gV !== XV) {
            this._cookieIdentityChangePending = !0, this._disabled || KS._set(gj(this._name), !0);
            const PV = JI({}, this.props);
            LS.forEach((VV => delete PV[VV])), "anonymous" !== gV || "identified" !== XV && "anonymous" !== tV.$user_state && (lP(VV) || SV === VV) || (nj(PV, tV), delete PV[LV]), this.props = PV;
            const pV = new Set;
            LS.forEach((VV => {
              var XV;
              const PV = null === (XV = ug(VV)) || void 0 === XV ? void 0 : XV.storageGroup;
              PV && pV.add(PV)
            })), pV.forEach((VV => {
              if (this._disabled) return;
              const XV = {};
              GI(this.props, ((PV, tV) => {
                var pV;
                (null === (pV = ug(tV)) || void 0 === pV ? void 0 : pV.storageGroup) === VV && (XV[tV] = PV)
              })), CP(XV) ? (kS._remove(this._groupEntryName(VV)), this._slotState[VV] = {}) : kS._set(this._groupEntryName(VV), XV) && (this._slotState[VV] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(XV, VV)
              })
            }))
          }
        }
        KS._get(gj(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const VV of ag) {
          const XV = kS._parse(this._groupEntryName(VV));
          if (XV && !CP(XV)) {
            const PV = this._slotWriteState(VV);
            PV.persisted = !0, this._mainCarriesGroupKey(VV) || (PV.fingerprint = this._entryFingerprint(XV, VV)), this._groupEntryIsStale(VV, XV) || JI(this.props, XV)
          }
        }
      }
      _mainCarriesGroupKey(VV) {
        return Object.keys(this.props).some((XV => {
          var PV;
          return (null === (PV = ug(XV)) || void 0 === PV ? void 0 : PV.storageGroup) === VV
        }))
      }
      _groupEntryIsStale(VV, XV) {
        const PV = Ij[VV];
        if (!PV) return !1;
        const tV = XV[PV],
          pV = this.props[PV];
        return rP(tV) && rP(pV) && pV > tV
      }
      refreshKey(VV) {
        var XV;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(VV)) return;
        const PV = this._splitStorage ? null === (XV = ug(VV)) || void 0 === XV ? void 0 : XV.storageGroup : void 0,
          tV = PV ? kS._parse(this._groupEntryName(PV)) : this.ET._parse(this._name);
        if (tV && VV in tV) this._setProp(VV, tV[VV], !1);
        else {
          if (PV) {
            const XV = this.ET._parse(this._name);
            if (XV && VV in XV) return void this._setProp(VV, XV[VV], !1)
          }
          this._deleteProp(VV, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const VV = this._saveDebounceMs();
        VV > 0 ? lP(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), VV)) : this._writeNow()
      }
      flush() {
        lP(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !VV) return;
        VV || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || kj.forEach((VV => this.refreshKey(VV))));
        const XV = !VV && !this._storageMigrationInProgress;
        XV || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const PV = !!XV && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && oI.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(PV && this._crossTabFeatureFlagHandlers.forEach((VV => VV())));
        const tV = this._writeEntry(this.ET, this._name, this.props, Zj);
        "written" === tV && this._rememberCurrentCookieProperties(this.props), "failed" !== tV && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), PV && this._crossTabFeatureFlagHandlers.forEach((VV => VV()))
      }
      _writeNowSplit() {
        const {
          main: VV,
          groups: XV
        } = this._partitionProps(), PV = this._writeEntry(this.ET, this._name, VV, Zj);
        "written" === PV && this._rememberCurrentCookieProperties(VV), "failed" !== PV && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), cj.forEach((VV => {
          var XV;
          (null === (XV = ug(VV)) || void 0 === XV ? void 0 : XV.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(VV)
        })));
        for (const pV of ag) {
          var tV;
          const VV = XV[pV];
          if (CP(VV) && !(null === (tV = this._slotState[pV]) || void 0 === tV ? void 0 : tV.persisted)) {
            cj.forEach((VV => {
              var XV;
              (null === (XV = ug(VV)) || void 0 === XV ? void 0 : XV.storageGroup) === pV && this._pendingCrossTabFeatureFlagChanges.delete(VV)
            }));
            continue
          }
          const PV = this._writeEntry(kS, this._groupEntryName(pV), VV, pV);
          "failed" !== PV && cj.forEach((VV => {
            const XV = ug(VV);
            (null == XV ? void 0 : XV.storageGroup) !== pV || "written" !== PV && XV.volatile || this._pendingCrossTabFeatureFlagChanges.delete(VV)
          }))
        }
      }
      _partitionProps() {
        const VV = {},
          XV = {
            flags: {},
            surveys: {}
          };
        return GI(this.props, ((PV, tV) => {
          var pV;
          const fV = null === (pV = ug(tV)) || void 0 === pV ? void 0 : pV.storageGroup;
          fV ? XV[fV][tV] = PV : VV[tV] = PV
        })), {
          main: VV,
          groups: XV
        }
      }
      _entryFingerprint(VV, XV) {
        if (XV === Zj) return JSON.stringify(VV) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const PV = {};
        return GI(VV, ((VV, XV) => {
          var tV;
          PV[XV] = (null === (tV = ug(XV)) || void 0 === tV ? void 0 : tV.volatile) ? "__volatile__" : VV
        })), JSON.stringify(PV)
      }
      _writeEntry(VV, XV, PV, tV) {
        const pV = this._slotWriteState(tV);
        if (tV !== Zj && !pV.ML && !lP(pV.fingerprint)) return "skipped";
        let fV;
        try {
          if (fV = this._entryFingerprint(PV, tV), fV === pV.fingerprint) return pV.ML = !1, "skipped"
        } catch (VV) {
          fV = void 0
        }
        return VV._set(XV, PV, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (pV.ML = !1, tV !== Zj && (pV.persisted = !0), lP(fV) || (pV.fingerprint = fV), this._splitStorageEligible && (pV.storageValue = kS._get(XV)), "written") : (this._config.debug && oI.warn(`failed to persist storage entry "${XV}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: VV = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), lP(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.ET._remove(this._name, !1), this.ET._remove(this._name, !0), !VV && this._ownsSplitStorage)
          for (const XV of ag) kS._remove(this._groupEntryName(XV));
        VV ? delete this._slotState[Zj] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(VV, XV, PV) {
        if (UP(VV)) {
          this.syncCookieProperties(), lP(XV) && (XV = "None"), this._expire_days = lP(PV) ? this._default_expiry : PV;
          let tV = !1;
          if (GI(VV, ((VV, PV) => {
              this.props.hasOwnProperty(PV) && this.props[PV] !== XV || (this._setProp(PV, VV), tV = !0)
            })), tV) return this.save(), !0
        }
        return !1
      }
      register(VV, XV) {
        if (UP(VV)) {
          this.syncCookieProperties(), this._expire_days = lP(XV) ? this._default_expiry : XV;
          let PV = !1;
          if (GI(VV, ((XV, tV) => {
              VV.hasOwnProperty(tV) && (this.props[tV] !== XV || UP(XV) || sP(XV)) && (this._setProp(tV, XV), PV = !0)
            })), PV) return this.save(), !0
        }
        return !1
      }
      unregister(VV) {
        this.syncCookieProperties();
        const XV = "string" == typeof VV ? [VV] : VV;
        let PV = !1;
        for (const tV of XV) tV in this.props && (this._deleteProp(tV), PV = !0);
        PV && this.save()
      }
      update_campaign_params() {
        const VV = null == mX ? void 0 : mX.URL;
        if (VV === this._campaign_params_url) return;
        const XV = yg(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          PV = !CP(MI(XV));
        return PV && this.register(XV), this._campaign_params_url = VV, PV ? XV : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const VV = null == mX ? void 0 : mX.referrer;
          return VV ? Hg(VV) : {}
        }())
      }
      update_referrer_info() {
        var VV;
        this.register_once({
          $referrer: Pj(),
          $referring_domain: (null == mX ? void 0 : mX.referrer) && (null === (VV = hg(mX.referrer)) || void 0 === VV ? void 0 : VV.host) || Xj
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const VV = tj(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [lX]: this._storesIdentityInCookie ? {
            r: jj(VV.r),
            u: VV.u ? jj(VV.u) : void 0
          } : VV
        }, void 0)
      }
      get_initial_props() {
        const VV = {};
        GI([CX, UX], (XV => {
          const PV = this.props[XV];
          PV && GI(PV, (function(XV, PV) {
            VV["$initial_" + LP(PV)] = XV
          }))
        }));
        const XV = this.props[lX];
        if (XV) {
          const PV = function(VV) {
            const XV = pj(VV, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              PV = {};
            return GI(XV, (function(VV, XV) {
              PV[`$initial_${LP(XV)}`] = VV
            })), PV
          }(XV, this._config.disable_capture_url_hashes);
          JI(VV, PV)
        }
        return VV
      }
      safe_merge(VV) {
        return GI(this.props, (function(XV, PV) {
          PV in VV || (VV[PV] = XV)
        })), VV
      }
      update_config(VV, XV, PV) {
        const tV = VV.persistence !== XV.persistence,
          pV = !((VV, XV) => {
            if (VV.length !== XV.length) return !1;
            const PV = [...VV].sort(),
              tV = [...XV].sort();
            return PV.every(((VV, XV) => VV === tV[XV]))
          })(VV.cookie_persisted_properties || [], XV.cookie_persisted_properties || []),
          fV = tV || pV,
          IV = VV.cookieWinsOnConflict !== XV.cookieWinsOnConflict,
          SV = VV.disable_persistence || !!PV,
          gV = !!this._disabled && !SV;
        SV || this._syncCookieProperties(XV, gV), this._config = VV, !SV && (tV || pV || IV) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(sp(sp({}, VV), {}, {
          cookie_persisted_properties: XV.cookie_persisted_properties
        }), gV));
        const jV = fV || IV ? this._buildStorage(VV) : this.ET;
        this._truncateExistingPersonInfoForCookie();
        const ZV = this._resolveSplitStorage(VV),
          cV = fV || ZV !== this._splitStorage,
          bV = !SV && (cV || VV.cross_subdomain_cookie !== this._cross_subdomain || VV.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(gV);
        this._storageMigrationInProgress = cV;
        try {
          if (this._default_expiry = this._expire_days = VV.cookie_expiration, this.set_disabled(SV), this.set_cross_subdomain(VV.cross_subdomain_cookie), this.set_secure(VV.secure_cookie), cV) {
            const VV = this.props;
            this.clear(), this.ET = jV, this._splitStorage = ZV, this.props = VV, this.save()
          } else IV && (this.ET = jV, SV || (delete this._slotState[Zj], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, bV && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const VV = this.props[lX];
        if (!this._storesIdentityInCookie || !UP(VV) || "string" != typeof VV.r) return;
        const XV = jj(VV.r),
          PV = "string" == typeof VV.u ? jj(VV.u) : VV.u;
        XV === VV.r && PV === VV.u || this._setProp(lX, sp(sp({}, VV), {}, {
          r: XV,
          u: PV
        }))
      }
      set_disabled(VV) {
        this._disabled = VV, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(VV) {
        VV !== this._cross_subdomain && (this._cross_subdomain = VV, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(VV) {
        VV !== this._secure && (this._secure = VV, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(VV, XV) {
        const PV = this.props.__timers || {};
        PV[VV] = XV, this._setProp(iV, PV), this.save()
      }
      remove_event_timer(VV) {
        const XV = this.props.__timers || {},
          PV = XV[VV];
        return lP(PV) || (delete XV[VV], this._setProp(iV, XV), this.save()), PV
      }
      get_property(VV) {
        return this.props[VV]
      }
      set_property(VV, XV) {
        this._setProp(VV, XV), this.save()
      }
      _setProp(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var tV;
        const pV = this.props[VV];
        this.props[VV] = XV, PV && ("distinct_id" !== VV && "$user_state" !== VV || pV === XV || (this._localIdentityChangePending = !0), Lj(VV) && !Tj(pV, XV) && this._metaIdentifierChangePending.add(VV), this._markPendingCrossTabFeatureFlagChanges(VV, pV, XV), (null === (tV = ug(VV)) || void 0 === tV ? void 0 : tV.volatile) || this._markGroupDirty(VV))
      }
      _deleteProp(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[VV], XV && (bj(VV) && this._setCrossTabFeatureFlagChangesPending(VV, !0), Lj(VV) && this._metaIdentifierChangePending.add(VV), this._markGroupDirty(VV))
      }
      _markGroupDirty(VV) {
        var XV;
        const PV = null === (XV = ug(VV)) || void 0 === XV ? void 0 : XV.storageGroup;
        PV && (this._slotWriteState(PV).ML = !0)
      }
      _slotWriteState(VV) {
        return this._slotState[VV] || (this._slotState[VV] = {})
      }
    };
    const sj = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Yj = "events",
      Uj = "cancelEvents",
      Cj = "popover",
      lj = "api",
      Ej = "widget",
      Oj = "survey shown",
      Fj = "survey dismissed",
      Kj = "survey sent",
      rj = "$survey_id",
      Wj = "$survey_iteration",
      dj = "$survey_last_seen_date",
      aj = "popover",
      ij = "inline";

    function zj(VV) {
      let XV = !0;
      return {
        dispose() {
          if (XV) {
            XV = !1;
            const PV = VV();
            PV && YP(PV.then) && PV.then(void 0, (() => {}))
          }
        }
      }
    }
    const uj = "product tour shown",
      vj = "$product_tour_last_seen_date",
      Dj = "$product_tour_type",
      Bj = hI("[RateLimiter]");
    var Qj = class {
      constructor(VV) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = VV => {
          const XV = VV.text;
          if (XV && XV.length) try {
            (JSON.parse(XV).quota_limited || []).forEach((VV => {
              Bj.info(`${VV||"events"} is quota limited.`), this.serverLimits[VV] = (new Date).getTime() + 6e4
            }))
          } catch (VV) {
            return void Bj.warn(`could not rate limit - continuing. Error: "${null==VV?void 0:VV.message}"`, {
              text: XV
            })
          }
        }, this.instance = VV, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var VV;
        return (null === (VV = this.instance.config.rate_limiting) || void 0 === VV ? void 0 : VV.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var VV;
        return Math.max((null === (VV = this.instance.config.rate_limiting) || void 0 === VV ? void 0 : VV.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var XV, PV, tV;
        const {
          captureEventsBurstLimit: pV,
          captureEventsPerSecond: fV
        } = this, IV = (new Date).getTime(), SV = null !== (XV = null === (PV = this.instance.persistence) || void 0 === PV ? void 0 : PV.get_property("$capture_rate_limit")) && void 0 !== XV ? XV : {
          tokens: pV,
          last: IV
        };
        SV.tokens += (IV - SV.last) / 1e3 * fV, SV.last = IV, SV.tokens > pV && (SV.tokens = pV);
        const gV = 1 > SV.tokens;
        if (gV || VV || (SV.tokens = Math.max(0, SV.tokens - 1)), gV && !VV) {
          const VV = (rP(SV.dropped) ? SV.dropped : 0) + 1;
          SV.dropped = VV, !this.lastEventRateLimited && this._captureWarning(VV) && (SV.dropped = 0)
        }
        return this.lastEventRateLimited = gV, null === (tV = this.instance.persistence) || void 0 === tV || tV.set_property("$capture_rate_limit", SV), {
          isRateLimited: gV,
          remainingTokens: SV.tokens
        }
      }
      _isPropertyAllowed(VV) {
        const XV = this.instance.config.property_denylist;
        return !sP(XV) || !XV.includes(VV)
      }
      _triggeringPage() {
        var VV;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == VP ? void 0 : VP.pathname)) return `${null!==(VV=VP.origin)&&void 0!==VV?VV:""}${VP.pathname}`
      }
      _captureWarning(VV) {
        var XV, PV;
        const {
          captureEventsBurstLimit: tV,
          captureEventsPerSecond: pV
        } = this, fV = this._triggeringPage(), IV = this._isPropertyAllowed("$session_id") ? null === (XV = (PV = this.instance).get_session_id) || void 0 === XV ? void 0 : XV.call(PV) : void 0, SV = [`${VV} event(s) dropped since the last warning`, fV ? `triggered on ${fV}` : void 0, IV ? `session ${IV}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${SV}. Config is set to ${pV} events per second and ${tV} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(VV) {
        const XV = this.serverLimits[VV || "events"] || !1;
        return !1 !== XV && (new Date).getTime() < XV
      }
    };
    const oj = hI("[RemoteConfig]");
    var hj = class {
      constructor(VV) {
        this._instance = VV
      }
      get remoteConfig() {
        var VV;
        return null === (VV = SP._POSTHOG_REMOTE_CONFIG) || void 0 === VV || null === (VV = VV[this._instance.config.token]) || void 0 === VV ? void 0 : VV.config
      }
      _loadRemoteConfigJs(VV) {
        var XV, PV, tV;
        (null === (XV = SP.__PosthogExtensions__) || void 0 === XV ? void 0 : XV.loadExternalDependency) ? null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (tV = PV.loadExternalDependency) || void 0 === tV || tV.call(PV, this._instance, "remote-config", (() => VV(this.remoteConfig))): VV()
      }
      _loadRemoteConfigJSON(VV) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: VV
        })
      }
      load() {
        try {
          if (this.remoteConfig) return oj.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void oj.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((VV => {
            if (!VV) return oj.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((VV => {
              this._onRemoteConfig(VV.json, VV)
            }));
            this._onRemoteConfig(VV)
          }))
        } catch (tV) {
          oj.error("Error loading remote config", tV), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(VV, XV) {
        !VV && XV && (0 === XV.statusCode ? XV.error || oj.warn("Failed to fetch remote config from PostHog.") : oj.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(VV ? {
            ok: !0,
            config: VV
          } : {
            ok: !1
          })
        } catch (VV) {
          oj.error("Error applying remote config", VV)
        }
        if (!1 !== (null == VV ? void 0 : VV.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var PV;
          null === (PV = this._instance.featureFlags) || void 0 === PV || PV.ensureFlagsLoaded()
        } catch (VV) {
          oj.error("Error loading feature flags", VV)
        }
      }
    };
    var qj = Uint8Array,
      Gj = Uint16Array,
      Jj = Uint32Array,
      Nj = new qj([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      Rj = new qj([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Mj = new qj([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Aj = function(VV, XV) {
        for (var PV = new Gj(31), tV = 0; 31 > tV; ++tV) PV[tV] = XV += 1 << VV[tV - 1];
        var pV = new Jj(PV[30]);
        for (tV = 1; 30 > tV; ++tV)
          for (var fV = PV[tV]; PV[tV + 1] > fV; ++fV) pV[fV] = fV - PV[tV] << 5 | tV;
        return [PV, pV]
      },
      yj = Aj(Nj, 2),
      xj = yj[1];
    yj[0][28] = 258, xj[258] = 28;
    for (var Hj = Aj(Rj, 0)[1], mj = new Gj(32768), VZ = 0; 32768 > VZ; ++VZ) {
      var XZ = (43690 & VZ) >>> 1 | (21845 & VZ) << 1;
      mj[VZ] = ((65280 & (XZ = (61680 & (XZ = (52428 & XZ) >>> 2 | (13107 & XZ) << 2)) >>> 4 | (3855 & XZ) << 4)) >>> 8 | (255 & XZ) << 8) >>> 1
    }
    var PZ = function(VV, XV, PV) {
        for (var tV = VV.length, pV = 0, fV = new Gj(XV); tV > pV; ++pV) ++fV[VV[pV] - 1];
        var IV, SV = new Gj(XV);
        for (pV = 0; XV > pV; ++pV) SV[pV] = SV[pV - 1] + fV[pV - 1] << 1;
        if (PV) {
          IV = new Gj(1 << XV);
          var gV = 15 - XV;
          for (pV = 0; tV > pV; ++pV)
            if (VV[pV])
              for (var jV = pV << 4 | VV[pV], ZV = XV - VV[pV], cV = SV[VV[pV] - 1]++ << ZV, bV = cV | (1 << ZV) - 1; bV >= cV; ++cV) IV[mj[cV] >>> gV] = jV
        } else
          for (IV = new Gj(tV), pV = 0; tV > pV; ++pV) IV[pV] = mj[SV[VV[pV] - 1]++] >>> 15 - VV[pV];
        return IV
      },
      tZ = new qj(288);
    for (VZ = 0; 144 > VZ; ++VZ) tZ[VZ] = 8;
    for (VZ = 144; 256 > VZ; ++VZ) tZ[VZ] = 9;
    for (VZ = 256; 280 > VZ; ++VZ) tZ[VZ] = 7;
    for (VZ = 280; 288 > VZ; ++VZ) tZ[VZ] = 8;
    var pZ = new qj(32);
    for (VZ = 0; 32 > VZ; ++VZ) pZ[VZ] = 5;
    var fZ = PZ(tZ, 9, 0),
      IZ = PZ(pZ, 5, 0),
      SZ = function(VV) {
        return (VV / 8 | 0) + (7 & VV && 1)
      },
      gZ = function(VV, XV, PV) {
        (null == XV || 0 > XV) && (XV = 0), (null == PV || PV > VV.length) && (PV = VV.length);
        var tV = new(VV instanceof Gj ? Gj : VV instanceof Jj ? Jj : qj)(PV - XV);
        return tV.set(VV.subarray(XV, PV)), tV
      },
      jZ = function(VV, XV, PV) {
        var tV = XV / 8 | 0;
        VV[tV] |= PV <<= 7 & XV, VV[tV + 1] |= PV >>> 8
      },
      ZZ = function(VV, XV, PV) {
        var tV = XV / 8 | 0;
        VV[tV] |= PV <<= 7 & XV, VV[tV + 1] |= PV >>> 8, VV[tV + 2] |= PV >>> 16
      },
      cZ = function(VV, XV) {
        for (var PV = [], tV = 0; VV.length > tV; ++tV) VV[tV] && PV.push({
          s: tV,
          f: VV[tV]
        });
        var pV = PV.length,
          fV = PV.slice();
        if (!pV) return [new qj(0), 0];
        if (1 == pV) {
          var IV = new qj(PV[0].s + 1);
          return IV[PV[0].s] = 1, [IV, 1]
        }
        PV.sort((function(VV, XV) {
          return VV.f - XV.f
        })), PV.push({
          s: -1,
          f: 25001
        });
        var SV = PV[0],
          gV = PV[1],
          jV = 0,
          ZV = 1,
          cV = 2;
        for (PV[0] = {
            s: -1,
            f: SV.f + gV.f,
            l: SV,
            r: gV
          }; ZV != pV - 1;) SV = PV[PV[cV].f > PV[jV].f ? jV++ : cV++], gV = PV[jV != ZV && PV[cV].f > PV[jV].f ? jV++ : cV++], PV[ZV++] = {
          s: -1,
          f: SV.f + gV.f,
          l: SV,
          r: gV
        };
        var bV = fV[0].s;
        for (tV = 1; pV > tV; ++tV) fV[tV].s > bV && (bV = fV[tV].s);
        var kV = new Gj(bV + 1),
          LV = bZ(PV[ZV - 1], kV, 0);
        if (LV > XV) {
          tV = 0;
          var TV = 0,
            wV = LV - XV,
            nV = 1 << wV;
          for (fV.sort((function(VV, XV) {
              return kV[XV.s] - kV[VV.s] || VV.f - XV.f
            })); pV > tV; ++tV) {
            var eV = fV[tV].s;
            if (XV >= kV[eV]) break;
            TV += nV - (1 << LV - kV[eV]), kV[eV] = XV
          }
          for (TV >>>= wV; TV > 0;) {
            var sV = fV[tV].s;
            XV > kV[sV] ? TV -= 1 << XV - kV[sV]++ - 1 : ++tV
          }
          for (; tV >= 0 && TV; --tV) {
            var YV = fV[tV].s;
            kV[YV] == XV && (--kV[YV], ++TV)
          }
          LV = XV
        }
        return [new qj(kV), LV]
      },
      bZ = function(VV, XV, PV) {
        return -1 == VV.s ? Math.max(bZ(VV.l, XV, PV + 1), bZ(VV.r, XV, PV + 1)) : XV[VV.s] = PV
      },
      kZ = function(VV) {
        for (var XV = VV.length; XV && !VV[--XV];);
        for (var PV = new Gj(++XV), tV = 0, pV = VV[0], fV = 1, IV = function(VV) {
            PV[tV++] = VV
          }, SV = 1; XV >= SV; ++SV)
          if (VV[SV] == pV && SV != XV) ++fV;
          else {
            if (!pV && fV > 2) {
              for (; fV > 138; fV -= 138) IV(32754);
              fV > 2 && (IV(fV > 10 ? fV - 11 << 5 | 28690 : fV - 3 << 5 | 12305), fV = 0)
            } else if (fV > 3) {
              for (IV(pV), --fV; fV > 6; fV -= 6) IV(8304);
              fV > 2 && (IV(fV - 3 << 5 | 8208), fV = 0)
            }
            for (; fV--;) IV(pV);
            fV = 1, pV = VV[SV]
          } return [PV.subarray(0, tV), XV]
      },
      LZ = function(VV, XV) {
        for (var PV = 0, tV = 0; XV.length > tV; ++tV) PV += VV[tV] * XV[tV];
        return PV
      },
      TZ = function(VV, XV, PV) {
        var tV = PV.length,
          pV = SZ(XV + 2);
        VV[pV] = 255 & tV, VV[pV + 1] = tV >>> 8, VV[pV + 2] = 255 ^ VV[pV], VV[pV + 3] = 255 ^ VV[pV + 1];
        for (var fV = 0; tV > fV; ++fV) VV[pV + fV + 4] = PV[fV];
        return 8 * (pV + 4 + tV)
      },
      wZ = function(VV, XV, PV, tV, pV, fV, IV, SV, gV, jV, ZV) {
        jZ(XV, ZV++, PV), ++pV[256];
        for (var cV = cZ(pV, 15), bV = cV[0], kV = cV[1], LV = cZ(fV, 15), TV = LV[0], wV = LV[1], nV = kZ(bV), eV = nV[0], sV = nV[1], YV = kZ(TV), UV = YV[0], CV = YV[1], lV = new Gj(19), EV = 0; eV.length > EV; ++EV) lV[31 & eV[EV]]++;
        for (EV = 0; UV.length > EV; ++EV) lV[31 & UV[EV]]++;
        for (var OV = cZ(lV, 7), FV = OV[0], KV = OV[1], rV = 19; rV > 4 && !FV[Mj[rV - 1]]; --rV);
        var WV, dV, aV, iV, zV = jV + 5 << 3,
          uV = LZ(pV, tZ) + LZ(fV, pZ) + IV,
          vV = LZ(pV, bV) + LZ(fV, TV) + IV + 14 + 3 * rV + LZ(lV, FV) + (2 * lV[16] + 3 * lV[17] + 7 * lV[18]);
        if (uV >= zV && vV >= zV) return TZ(XV, ZV, VV.subarray(gV, gV + jV));
        if (jZ(XV, ZV, 1 + (uV > vV)), ZV += 2, uV > vV) {
          WV = PZ(bV, kV, 0), dV = bV, aV = PZ(TV, wV, 0), iV = TV;
          var DV = PZ(FV, KV, 0);
          for (jZ(XV, ZV, sV - 257), jZ(XV, ZV + 5, CV - 1), jZ(XV, ZV + 10, rV - 4), ZV += 14, EV = 0; rV > EV; ++EV) jZ(XV, ZV + 3 * EV, FV[Mj[EV]]);
          ZV += 3 * rV;
          for (var BV = [eV, UV], QV = 0; 2 > QV; ++QV) {
            var oV = BV[QV];
            for (EV = 0; oV.length > EV; ++EV) jZ(XV, ZV, DV[hV = 31 & oV[EV]]), ZV += FV[hV], hV > 15 && (jZ(XV, ZV, oV[EV] >>> 5 & 127), ZV += oV[EV] >>> 12)
          }
        } else WV = fZ, dV = tZ, aV = IZ, iV = pZ;
        for (EV = 0; SV > EV; ++EV)
          if (tV[EV] > 255) {
            var hV;
            ZZ(XV, ZV, WV[257 + (hV = tV[EV] >>> 18 & 31)]), ZV += dV[hV + 257], hV > 7 && (jZ(XV, ZV, tV[EV] >>> 23 & 31), ZV += Nj[hV]);
            var qV = 31 & tV[EV];
            ZZ(XV, ZV, aV[qV]), ZV += iV[qV], qV > 3 && (ZZ(XV, ZV, tV[EV] >>> 5 & 8191), ZV += Rj[qV])
          } else ZZ(XV, ZV, WV[tV[EV]]), ZV += dV[tV[EV]];
        return ZZ(XV, ZV, WV[256]), ZV + dV[256]
      },
      nZ = new Jj([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      eZ = (new qj(0), function() {
        for (var VV = new Jj(256), XV = 0; 256 > XV; ++XV) {
          for (var PV = XV, tV = 9; --tV;) PV = (1 & PV && 3988292384) ^ PV >>> 1;
          VV[XV] = PV
        }
        return VV
      }()),
      sZ = function(VV, XV, PV) {
        for (; PV; ++XV) VV[XV] = PV, PV >>>= 8
      };
    const YZ = !!PP || !!XP,
      UZ = new WeakMap,
      CZ = "text/plain";
    let lZ = 0,
      EZ = !1;
    const OZ = (VV, XV) => {
        const [PV, tV] = VV.split("#"), [pV, fV] = PV.split("?");
        if (!fV) return VV;
        const IV = fV.split("&").filter((VV => VV.split("=")[0] !== XV)).join("&");
        return `${pV}${IV?`?${IV}`:""}${tV?`#${tV}`:""}`
      },
      FZ = function(VV, XV) {
        let PV = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var tV;
        const [pV, fV] = VV.split("?"), IV = sp({}, XV), SV = null !== (tV = null == fV ? void 0 : fV.split("&").map((VV => {
          var XV;
          const [tV, pV] = VV.split("="), fV = PV && null !== (XV = IV[tV]) && void 0 !== XV ? XV : pV;
          return delete IV[tV], `${tV}=${fV}`
        }))) && void 0 !== tV ? tV : [], gV = function(VV) {
          let XV, PV, tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const pV = [];
          return GI(VV, (function(VV, tV) {
            lP(VV) || lP(tV) || "undefined" === tV || (XV = encodeURIComponent((VV => VV instanceof File)(VV) ? VV.name : VV.toString()), PV = encodeURIComponent(tV), pV[pV.length] = PV + "=" + XV)
          })), pV.join(tV)
        }(IV);
        return gV && SV.push(gV), SV.length > 0 ? `${pV}?${SV.join("&")}` : pV
      },
      KZ = VV => {
        if (VV._encodedBody) return VV._encodedBody;
        const {
          data: XV,
          compression: PV
        } = VV;
        if (!XV) return;
        if (PV === sj.GZipJS) {
          const VV = function(VV, XV) {
            void 0 === XV && (XV = {});
            var PV = function() {
                var VV = 4294967295;
                return {
                  p(XV) {
                    for (var PV = VV, tV = 0; XV.length > tV; ++tV) PV = eZ[255 & PV ^ XV[tV]] ^ PV >>> 8;
                    VV = PV
                  },
                  d: () => 4294967295 ^ VV
                }
              }(),
              tV = VV.length;
            PV.p(VV);
            var pV, fV, IV, SV, gV = (SV = 10 + ((pV = XV).filename && pV.filename.length + 1 || 0), function(VV, XV, PV, tV, pV, fV) {
                var IV = VV.length,
                  SV = new qj(tV + IV + 5 * (1 + Math.floor(IV / 7e3)) + 8),
                  gV = SV.subarray(tV, SV.length - 8),
                  jV = 0;
                if (!XV || 8 > IV)
                  for (var ZV = 0; IV >= ZV; ZV += 65535) {
                    var cV = ZV + 65535;
                    IV > cV ? jV = TZ(gV, jV, VV.subarray(ZV, cV)) : (gV[ZV] = fV, jV = TZ(gV, jV, VV.subarray(ZV, IV)))
                  } else {
                    for (var bV = nZ[XV - 1], kV = bV >>> 13, LV = 8191 & bV, TV = (1 << PV) - 1, wV = new Gj(32768), nV = new Gj(TV + 1), eV = Math.ceil(PV / 3), sV = 2 * eV, YV = function(XV) {
                        return (VV[XV] ^ VV[XV + 1] << eV ^ VV[XV + 2] << sV) & TV
                      }, UV = new Jj(25e3), CV = new Gj(288), lV = new Gj(32), EV = 0, OV = 0, FV = (ZV = 0, 0), KV = 0, rV = 0; IV > ZV; ++ZV) {
                      var WV = YV(ZV),
                        dV = 32767 & ZV,
                        aV = nV[WV];
                      if (wV[dV] = aV, nV[WV] = dV, ZV >= KV) {
                        var iV = IV - ZV;
                        if ((EV > 7e3 || FV > 24576) && iV > 423) {
                          jV = wZ(VV, gV, 0, UV, CV, lV, OV, FV, rV, ZV - rV, jV), FV = EV = OV = 0, rV = ZV;
                          for (var zV = 0; 286 > zV; ++zV) CV[zV] = 0;
                          for (zV = 0; 30 > zV; ++zV) lV[zV] = 0
                        }
                        var uV = 2,
                          vV = 0,
                          DV = LV,
                          BV = dV - aV & 32767;
                        if (iV > 2 && WV == YV(ZV - BV))
                          for (var QV = Math.min(kV, iV) - 1, oV = Math.min(32767, ZV), hV = Math.min(258, iV); oV >= BV && --DV && dV != aV;) {
                            if (VV[ZV + uV] == VV[ZV + uV - BV]) {
                              for (var qV = 0; hV > qV && VV[ZV + qV] == VV[ZV + qV - BV]; ++qV);
                              if (qV > uV) {
                                if (uV = qV, vV = BV, qV > QV) break;
                                var GV = Math.min(BV, qV - 2),
                                  JV = 0;
                                for (zV = 0; GV > zV; ++zV) {
                                  var NV = ZV - BV + zV + 32768 & 32767,
                                    RV = NV - wV[NV] + 32768 & 32767;
                                  RV > JV && (JV = RV, aV = NV)
                                }
                              }
                            }
                            BV += (dV = aV) - (aV = wV[dV]) + 32768 & 32767
                          }
                        if (vV) {
                          UV[FV++] = 268435456 | xj[uV] << 18 | Hj[vV];
                          var MV = 31 & xj[uV],
                            AV = 31 & Hj[vV];
                          OV += Nj[MV] + Rj[AV], ++CV[257 + MV], ++lV[AV], KV = ZV + uV, ++EV
                        } else UV[FV++] = VV[ZV], ++CV[VV[ZV]]
                      }
                    }
                    jV = wZ(VV, gV, fV, UV, CV, lV, OV, FV, rV, ZV - rV, jV)
                  }
                return gZ(SV, 0, tV + SZ(jV) + 8)
              }(fV = VV, null == (IV = XV).level ? 6 : IV.level, null == IV.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(fV.length)))) : 12 + IV.mem, SV, 0, !0)),
              jV = gV.length;
            return function(VV, XV) {
              var PV = XV.filename;
              if (VV[0] = 31, VV[1] = 139, VV[2] = 8, VV[8] = 2 > XV.level ? 4 : 9 == XV.level ? 2 : 0, VV[9] = 3, 0 != XV.mtime && sZ(VV, 4, Math.floor(new Date(XV.mtime || Date.now()) / 1e3)), PV) {
                VV[3] = 8;
                for (var tV = 0; PV.length >= tV; ++tV) VV[tV + 10] = PV.charCodeAt(tV)
              }
            }(gV, XV), sZ(gV, jV - 8, PV.d()), sZ(gV, jV - 4, tV), gV
          }(function(VV) {
            var XV = VV.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(VV);
            for (var PV = new qj(VV.length + (VV.length >>> 1)), tV = 0, pV = function(VV) {
                PV[tV++] = VV
              }, fV = 0; XV > fV; ++fV) {
              if (tV + 5 > PV.length) {
                var IV = new qj(tV + 8 + (XV - fV << 1));
                IV.set(PV), PV = IV
              }
              var SV = VV.charCodeAt(fV);
              128 > SV ? pV(SV) : 2048 > SV ? (pV(192 | SV >>> 6), pV(128 | 63 & SV)) : SV > 55295 && 57344 > SV ? (pV(240 | (SV = 65536 + (1047552 & SV) | 1023 & VV.charCodeAt(++fV)) >>> 18), pV(128 | SV >>> 12 & 63), pV(128 | SV >>> 6 & 63), pV(128 | 63 & SV)) : (pV(224 | SV >>> 12), pV(128 | SV >>> 6 & 63), pV(128 | 63 & SV))
            }
            return gZ(PV, 0, tV)
          }(og(XV)), {
            mtime: 0
          });
          return {
            contentType: CZ,
            body: VV.buffer.slice(VV.byteOffset, VV.byteOffset + VV.byteLength),
            estimatedSize: VV.byteLength
          }
        }
        if (PV === sj.Base64) {
          const VV = function(VV) {
              return VV ? btoa(encodeURIComponent(VV).replace(/%([0-9A-F]{2})/g, ((VV, XV) => String.fromCharCode(parseInt(XV, 16))))) : VV
            }(og(XV)),
            PV = (VV => "data=" + encodeURIComponent("string" == typeof VV ? VV : og(VV)))(VV);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: PV,
            estimatedSize: new Blob([PV]).size
          }
        }
        const tV = og(XV);
        return {
          contentType: "application/json",
          body: tV,
          estimatedSize: new Blob([tV]).size
        }
      },
      rZ = VV => {
        const XV = () => "sendBeacon" === VV.transport ? {
          url: FZ(VV.url, {
            compression: sj.Base64
          }),
          encodedBody: KZ(sp(sp({}, VV), {}, {
            compression: sj.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: OZ(VV.url, "compression"),
          encodedBody: KZ(sp(sp({}, VV), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let PV;
        try {
          PV = KZ(VV)
        } catch (PV) {
          if (Uf(VV.compression, qg(VV.url, "compression"))) return oI.error("Failed to gzip request body, sending uncompressed payload", PV), XV();
          throw PV
        }
        return PV && Uf(VV.compression, qg(VV.url, "compression")) && !((tV = PV.body) instanceof ArrayBuffer ? Yf(new Uint8Array(tV)) : ArrayBuffer.isView(tV) && Yf(new Uint8Array(tV.buffer, tV.byteOffset, tV.byteLength))) ? (EZ = !0, XV()) : {
          url: VV.url,
          encodedBody: PV
        };
        var tV
      },
      WZ = VV => {
        try {
          return rZ(VV)
        } catch (fV) {
          var XV;
          return oI.error(fV), void(null === (XV = VV.callback) || void 0 === XV || XV.call(VV, {
            statusCode: 0,
            error: fV
          }))
        }
      },
      dZ = function() {
        var VV = GP((function*(VV) {
          const XV = yield function(VV) {
            return Kf.apply(this, arguments)
          }(og(VV.data), fV.DEBUG, {
            rethrow: !0
          });
          if (!XV) return VV;
          const PV = yield XV.arrayBuffer();
          return sp(sp({}, VV), {}, {
            _encodedBody: {
              contentType: CZ,
              body: PV,
              estimatedSize: PV.byteLength
            }
          })
        }));
        return function(XV) {
          return VV.apply(this, arguments)
        }
      }(),
      aZ = /Failed to fetch|NetworkError|Load failed/i,
      iZ = VV => "TypeError" === (null == VV ? void 0 : VV.name) && aZ.test((null == VV ? void 0 : VV.message) || ""),
      zZ = VV => {
        try {
          const XV = function(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof VV || !VV) return;
            const PV = VV.trim(),
              tV = /^\d+\s*,/.test(PV) ? PV.slice(0, PV.indexOf(",")).trim() : PV;
            if (/^\d+$/.test(tV)) {
              const VV = 1e3 * Math.min(Number(tV), 300);
              return VV > 0 ? VV : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(tV)) return;
            const pV = /^\w{3} \w{3} /.test(tV) ? tV + " GMT" : tV,
              fV = Date.parse(pV) - XV;
            return Number.isFinite(fV) && fV > 0 ? Math.min(fV, Ip) : void 0
          }(VV());
          return lP(XV) ? void 0 : Math.min(XV, 3e4)
        } catch (VV) {
          return
        }
      },
      uZ = VV => {
        const XV = WZ(VV);
        if (!XV) return;
        const PV = new PP;
        UZ.set(PV, !0);
        const {
          url: tV,
          encodedBody: pV
        } = XV;
        PV.open(VV.method || "GET", tV, !0);
        const {
          contentType: fV,
          body: IV
        } = null != pV ? pV : {};
        GI(VV.headers, (function(VV, XV) {
          PV.setRequestHeader(XV, VV)
        })), fV && PV.setRequestHeader("Content-Type", fV), VV.timeout && (PV.timeout = VV.timeout), PV.onreadystatechange = () => {
          if (4 === PV.readyState) {
            var XV;
            const tV = {
              statusCode: PV.status,
              text: PV.responseText
            };
            if (200 === PV.status) try {
              tV.json = JSON.parse(PV.responseText)
            } catch (VV) {}
            null === (XV = VV.callback) || void 0 === XV || XV.call(VV, tV, zZ((() => PV.getResponseHeader("Retry-After"))))
          }
        }, PV.send(IV)
      },
      vZ = VV => {
        const XV = WZ(VV);
        if (!XV) return;
        const {
          url: PV,
          encodedBody: tV
        } = XV, {
          contentType: pV,
          body: fV,
          estimatedSize: IV
        } = null != tV ? tV : {}, SV = new Headers;
        GI(VV.headers, (function(VV, XV) {
          SV.append(XV, VV)
        })), pV && SV.append("Content-Type", pV);
        let gV = null,
          jV = !1;
        if (tP) {
          const XV = new tP;
          gV = {
            signal: XV.signal,
            timeout: setTimeout((() => {
              jV = !0;
              try {
                XV.abort(Zp("AbortError", "PostHog request timed out" + ((PV = VV.timeout) ? ` after ${PV}ms` : "")))
              } catch (VV) {
                cV(VV)
              }
              var PV
            }), VV.timeout)
          }
        }
        let ZV = !1;
        const cV = XV => {
          var PV;
          ZV || (ZV = !0, jV && "AbortError" === (null == XV ? void 0 : XV.name) || iZ(XV) ? oI.warn(XV) : oI.error(XV), null === (PV = VV.callback) || void 0 === PV || PV.call(VV, {
            statusCode: 0,
            error: XV
          }))
        };
        let bV = 0;
        const kV = () => {
          lZ -= bV, bV = 0, gV && clearTimeout(gV.timeout)
        };
        try {
          const XV = sp({
              method: (null == VV ? void 0 : VV.method) || "GET",
              headers: SV,
              referrerPolicy: "strict-origin",
              body: fV,
              signal: null == gV ? void 0 : gV.signal
            }, VV.fetchOptions),
            tV = null != IV ? IV : lP(fV) ? 0 : void 0;
          XV.keepalive = "POST" === XV.method && !VV._keepaliveDisabled && !1 !== XV.keepalive && XV.body === fV && !lP(tV) && tV >= 0 && 52428.8 > lZ + tV, XV.keepalive && (bV = tV, lZ += bV), XP(PV, XV).then((XV => XV.text().then((PV => {
            var tV;
            if (ZV) return;
            const pV = {
              statusCode: XV.status,
              text: PV
            };
            if (200 === XV.status) try {
              pV.json = JSON.parse(PV)
            } catch (VV) {
              oI.error(VV)
            }
            ZV = !0, kV(), null === (tV = VV.callback) || void 0 === tV || tV.call(VV, pV, zZ((() => XV.headers.get("Retry-After"))))
          })))).catch((VV => {
            kV(), cV(VV)
          })).finally(kV)
        } catch (VV) {
          kV(), cV(VV)
        }
      },
      DZ = VV => {
        try {
          var XV;
          const {
            url: PV,
            encodedBody: tV
          } = rZ(VV), {
            contentType: pV,
            body: fV,
            estimatedSize: IV
          } = null != tV ? tV : {};
          if (!fV) return;
          const SV = fV instanceof Blob ? fV : new Blob([fV], {
            type: pV
          });
          if (HX.sendBeacon(PV, SV)) return;
          const gV = sP(VV.data) ? VV.data : null === (XV = VV.data) || void 0 === XV ? void 0 : XV.batch;
          if (sP(gV) && gV.length > 1 && (null != IV ? IV : 0) > 16384) {
            const XV = Math.ceil(gV.length / 2),
              PV = XV => sP(VV.data) ? XV : sp(sp({}, VV.data), {}, {
                batch: XV
              });
            return DZ(sp(sp({}, VV), {}, {
              data: PV(gV.slice(0, XV))
            })), void DZ(sp(sp({}, VV), {}, {
              data: PV(gV.slice(XV))
            }))
          }
          oI.warn(`Beacon of ~${null!=IV?IV:0} bytes was rejected by the browser, falling back to ${XP?"fetch":"XHR"}`), XP ? vZ(sp(sp({}, VV), {}, {
            _keepaliveDisabled: !0
          })) : uZ(VV)
        } catch (VV) {
          oI.warn("Beacon send failed", VV)
        }
      },
      BZ = (VV, XV, PV, tV) => {
        const pV = "query" === tV ? "POST" === XV ? "sent_at" : "_" : void 0;
        return FZ(PV === sj.GZipJS ? OZ(VV, "compression") : VV, sp(sp({}, pV ? {
          [pV]: Date.now().toString()
        } : {}), PV === sj.GZipJS ? {} : {
          compression: PV
        }))
      },
      QZ = (() => {
        const VV = [];
        return XP && VV.push({
          transport: "fetch",
          method: vZ
        }), PP && VV.push({
          transport: "XHR",
          method: uZ
        }), (null == HX ? void 0 : HX.sendBeacon) && VV.push({
          transport: "sendBeacon",
          method: DZ
        }), VV
      })();
    let oZ = !YZ && -1 === (null == fP ? void 0 : fP.indexOf("MSIE")) && -1 === (null == fP ? void 0 : fP.indexOf("Mozilla"));

    function hZ(VV, XV, PV) {
      var tV, pV, fV;
      PV && (XV = sp(sp({}, XV), {}, {
        callback: VV => PV(VV)
      })), VV.__loaded ? oZ ? VV.__request_queue.push(XV) : VV.rateLimiter.isServerRateLimited(XV.batchKey) ? XV.fireCallbackOnDrop && (null === (pV = XV.callback) || void 0 === pV || pV.call(XV, {
        statusCode: 429
      })) : (XV.transport = XV.transport || VV.config.api_transport, XV.headers = sp(sp({}, VV.config.request_headers), XV.headers), XV.compression = "best-available" === XV.compression ? null !== (tV = VV.compression) && void 0 !== tV ? tV : XV.compressionFallback : XV.compression, (lP(VV.config.disable_beacon) ? VV.config.__preview_disable_beacon : VV.config.disable_beacon) && (XV.disableTransport = ["sendBeacon"]), XV.fetchOptions = XV.fetchOptions || VV.config.fetch_options, ((VV, XV) => {
        var PV, tV, pV;
        const fV = sp(sp({}, VV), {}, {
          callback: null != XV ? XV : XV => {
            var PV;
            return null === (PV = VV.callback) || void 0 === PV ? void 0 : PV.call(VV, XV)
          }
        });
        fV.timeout = fV.timeout || 6e4;
        const IV = null !== (PV = fV.transport) && void 0 !== PV ? PV : "fetch";
        "sendBeacon" === IV && lP(fV.compression) && fV.data && (fV.compression = sj.Base64), "POST" === fV.method && fV.data && ("capture-body" === fV.timestampMode ? fV.data = (VV => {
          var XV, PV;
          const tV = (sP(VV) ? VV : [VV]).map((VV => sp(sp({}, VV), VV.timestamp instanceof Date && !isNaN(VV.timestamp.getTime()) ? {
              timestamp: VV.timestamp.toISOString()
            } : {}))),
            pV = tV[0];
          return {
            api_key: null !== (XV = null == pV || null === (PV = pV.properties) || void 0 === PV ? void 0 : PV.token) && void 0 !== XV ? XV : null == pV ? void 0 : pV.token,
            batch: tV,
            sent_at: (new Date).toISOString()
          }
        })(fV.data) : "body" === fV.timestampMode && (fV.data = function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return sP(VV) ? VV.map((VV => sp(sp({}, VV), {}, {
            sent_at: XV
          }))) : sp(sp({}, VV), {}, {
            sent_at: XV
          })
        }(fV.data))), fV.url = BZ(fV.url, fV.method, fV.compression, fV.timestampMode);
        const SV = QZ.filter((VV => !fV.disableTransport || !VV.transport || !fV.disableTransport.includes(VV.transport))),
          gV = null !== (tV = null === (pV = function(VV, XV) {
            for (let PV = 0; VV.length > PV; PV++)
              if (XV(VV[PV])) return VV[PV]
          }(SV, (VV => VV.transport === IV))) || void 0 === pV ? void 0 : pV.method) && void 0 !== tV ? tV : SV[0].method;
        if (!gV) throw new Error("No available transport method");
        const jV = VV => {
          try {
            gV(VV)
          } catch (VV) {
            var XV;
            iZ(VV) ? oI.warn(VV) : oI.error(VV), null === (XV = fV.callback) || void 0 === XV || XV.call(fV, {
              statusCode: 0,
              error: VV
            })
          }
        };
        "sendBeacon" !== IV && !fV.preferSyncCompression && fV.data && fV.compression === sj.GZipJS && pP && "undefined" != typeof Promise && !EZ ? dZ(fV).then((VV => {
          jV(VV)
        })).catch((XV => {
          if (Cf(XV)) return EZ = !0, void jV(sp(sp({}, fV), {}, {
            compression: void 0,
            url: BZ(VV.url, VV.method, void 0, VV.timestampMode)
          }));
          (VV => {
            if (!VV || "object" != typeof VV) return !1;
            const XV = "name" in VV ? String(VV.name) : "";
            return Cf(VV) || XV === sf
          })(XV) && (EZ = !0), jV(fV)
        })) : jV(fV)
      })(XV, ((tV, pV) => {
        var fV, IV, SV;
        VV.rateLimiter.checkForLimiting(tV), 400 > tV.statusCode || null === (fV = (IV = VV.config).on_request_error) || void 0 === fV || fV.call(IV, tV), PV ? PV(tV, pV) : null === (SV = XV.callback) || void 0 === SV || SV.call(XV, tV)
      }))) : XV.fireCallbackOnDrop && (null === (fV = XV.callback) || void 0 === fV || fV.call(XV, {
        statusCode: 0
      }))
    }
    var qZ = class {
      constructor(VV, XV) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = MP((null == XV ? void 0 : XV.flush_interval_ms) || 3e3, 250, 5e3, oI.createLogger("flush interval"), 3e3), this._sendRequest = VV
      }
      enqueue(VV) {
        this._queue.push(VV), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const VV = this._queue.length > 0 ? this._formatQueue() : {},
          XV = Object.values(VV);
        [...XV.filter((VV => 0 === VV.url.indexOf("/e"))), ...XV.filter((VV => 0 !== VV.url.indexOf("/e")))].map((VV => {
          this._sendRequestSafely(sp(sp({}, VV), {}, {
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
          const VV = this._formatQueue();
          for (const XV in VV) this._sendRequestSafely(VV[XV])
        }
      }
      _sendRequestSafely(VV, XV) {
        try {
          this._sendRequest(VV, XV)
        } catch (VV) {
          oI.error(VV)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const VV = {},
          XV = {};
        GI(this._queue, (PV => {
          var tV;
          const pV = PV,
            fV = ((pV ? pV.batchKey : null) || pV.url) + (pV.batchGroup ? `:${pV.batchGroup}` : "");
          lP(VV[fV]) && (VV[fV] = sp(sp({}, pV), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), XV[fV] = []), null === (tV = VV[fV].data) || void 0 === tV || tV.push(pV.data), pV.callback && XV[fV].push(pV.callback)
        }));
        for (const PV in XV) {
          const tV = XV[PV];
          tV.length && (VV[PV].callback = VV => {
            for (const XV of tV) XV(VV)
          })
        }
        return this._queue = [], VV
      }
    };
    const GZ = ["retriesPerformedSoFar"];
    var JZ = class {
        constructor(VV) {
          this._instance = VV, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!lP(yX) && "onLine" in yX.navigator) {
            if (this._areWeOnline = yX.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, HI(yX, "online", this._onlineListener), HI(yX, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(VV, XV) {
          let {
            retriesPerformedSoFar: PV
          } = VV, tV = rf(VV, GZ);
          WP(PV) && (tV.url = FZ(tV.url, {
            retry_count: PV
          })), hZ(this._instance, XV ? sp(sp({}, tV), {}, {
            transport: XV
          }) : tV, ((VV, XV) => {
            var pV;
            if (200 !== VV.statusCode && (400 > VV.statusCode || VV.statusCode >= 500)) {
              if ((0 === VV.statusCode ? 3 : 10) > (null != PV ? PV : 0)) return void this._enqueue(sp({
                retriesPerformedSoFar: PV
              }, tV), XV);
              0 === VV.statusCode && oI.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=PV?PV:0} retries.`)
            }
            null === (pV = tV.callback) || void 0 === pV || pV.call(tV, VV)
          }))
        }
        _enqueue(VV, XV) {
          const PV = VV.retriesPerformedSoFar || 0;
          VV.retriesPerformedSoFar = PV + 1;
          const tV = Math.max(function(VV) {
              const XV = 3e3 * Math.pow(2, VV),
                PV = XV / 2,
                tV = Math.min(18e5, XV),
                pV = (Math.random() - .5) * (tV - PV);
              return Math.ceil(tV + pV)
            }(PV), null != XV ? XV : 0),
            pV = Date.now() + tV;
          this._queue.push({
            retryAt: pV,
            requestOptions: VV
          });
          let fV = `Enqueued failed request for retry in ${tV}`;
          navigator.onLine || (fV += " (Browser is offline)"), oI.warn(fV), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const VV = Date.now(),
            XV = [],
            PV = this._queue.filter((PV => VV > PV.retryAt || (XV.push(PV), !1)));
          if (this._queue = XV, PV.length > 0)
            for (const {
                requestOptions: tV
              }
              of PV) this.retriableRequest(tV)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, lP(yX) || (this._onlineListener && (yX.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (yX.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: VV
            }
            of this._queue) try {
            this._instance._send_request(sp(sp({}, VV), {}, {
              callback: sP(VV.data) ? void 0 : VV.callback,
              transport: "sendBeacon"
            }))
          } catch (tV) {
            oI.error(tV)
          }
          this._queue = []
        }
      },
      NZ = class {
        constructor(VV) {
          this._instance = VV, this._updateScrollData = () => {
            var VV, XV, PV, tV;
            this._context || (this._context = {});
            const pV = this.scrollElement(),
              fV = this.scrollY(),
              IV = pV ? Math.max(0, pV.scrollHeight - pV.clientHeight) : 0,
              SV = fV + ((null == pV ? void 0 : pV.clientHeight) || 0),
              gV = (null == pV ? void 0 : pV.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(fV), this._context.maxScrollY = Math.max(fV, null !== (VV = this._context.maxScrollY) && void 0 !== VV ? VV : 0), this._context.maxScrollHeight = Math.max(IV, null !== (XV = this._context.maxScrollHeight) && void 0 !== XV ? XV : 0), this._context.lastContentY = SV, this._context.maxContentY = Math.max(SV, null !== (PV = this._context.maxContentY) && void 0 !== PV ? PV : 0), this._context.maxContentHeight = Math.max(gV, null !== (tV = this._context.maxContentHeight) && void 0 !== tV ? tV : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const VV = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), VV
        }
        startMeasuringScrollPosition() {
          HI(yX, "scroll", this._updateScrollData, {
            capture: !0
          }), HI(yX, "scrollend", this._updateScrollData, {
            capture: !0
          }), HI(yX, "resize", this._updateScrollData)
        }
        scrollElement() {
          var VV;
          if (!this._scrollRoot) return null == yX || null === (VV = yX.document) || void 0 === VV ? void 0 : VV.documentElement;
          {
            const VV = sP(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const PV of VV) {
              var XV;
              const VV = null == yX || null === (XV = yX.document) || void 0 === XV ? void 0 : XV.querySelector(PV);
              if (VV) return VV
            }
          }
        }
        _scrollPosition(VV) {
          var XV, PV;
          const tV = "y" === VV ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const VV = this.scrollElement();
            return VV && VV[tV] || 0
          }
          return yX ? "y" === VV ? yX.scrollY || yX.pageYOffset || (null === (XV = yX.document) || void 0 === XV || null === (XV = XV.documentElement) || void 0 === XV ? void 0 : XV.scrollTop) || 0 : yX.scrollX || yX.pageXOffset || (null === (PV = yX.document) || void 0 === PV || null === (PV = PV.documentElement) || void 0 === PV ? void 0 : PV.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const RZ = VV => tj(null == VV ? void 0 : VV.config.mask_personal_data_properties, null == VV ? void 0 : VV.config.custom_personal_data_properties, null == VV ? void 0 : VV.config.disable_capture_url_hashes);
    var MZ = class {
        constructor(VV, XV, PV, tV) {
          this._onSessionIdCallback = VV => {
            const XV = this._getStored();
            if (XV && XV.sessionId === VV) return;
            const PV = {
              sessionId: VV,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [sX]: PV
            })
          }, this._instance = VV, this._sessionIdManager = XV, this._persistence = PV, this._sessionSourceParamGenerator = tV || RZ, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[sX]
        }
        getSetOnceProps() {
          var VV;
          const XV = null === (VV = this._getStored()) || void 0 === VV ? void 0 : VV.props;
          return XV ? "r" in XV ? pj(XV, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: XV.referringDomain,
            $pathname: XV.initialPathName,
            utm_source: XV.utm_source,
            utm_campaign: XV.utm_campaign,
            utm_medium: XV.utm_medium,
            utm_content: XV.utm_content,
            utm_term: XV.utm_term
          } : {}
        }
        getSessionProps() {
          const VV = {};
          return GI(MI(this.getSetOnceProps()), ((XV, PV) => {
            "$current_url" === PV && (PV = "url"), VV[`$session_entry_${LP(PV)}`] = XV
          })), VV
        }
      },
      AZ = class {
        on(VV, XV) {
          return this._events[VV] || (this._events[VV] = []), this._events[VV].push(XV), () => {
            this._events[VV] = this._events[VV].filter((VV => VV !== XV))
          }
        }
        emit(VV, XV) {
          for (const PV of this._events[VV] || []) PV(XV);
          for (const PV of this._events["*"] || []) PV(VV, XV)
        }
        constructor() {
          this._events = {}
        }
      };
    const yZ = hI("[SessionId]"),
      xZ = 864e5;
    var HZ = class {
      on(VV, XV) {
        return this._eventEmitter.on(VV, XV)
      }
      constructor(VV, XV, PV) {
        var tV;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new AZ, this._sessionHasBeenIdleTooLong = (VV, XV) => !(!WP(VV) || !WP(XV)) && Math.abs(VV - XV) > this.sessionTimeoutMs, !VV.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === VV.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = VV.config, this._persistence = VV.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = XV || IS, this._windowIdGenerator = PV || IS;
        const pV = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * MP(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, yZ.createLogger("session_idle_timeout_seconds"), 1800), VV.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + pV + "_window_id", this._primary_window_exists_storage_key = "ph_" + pV + "_primary_window_exists", this._canUseSessionStorage()) {
          const VV = KS._parse(this._window_id_storage_key),
            XV = KS._parse(this._primary_window_exists_storage_key);
          VV && !XV ? this._windowId = VV : KS._remove(this._window_id_storage_key), KS._set(this._primary_window_exists_storage_key, !0)
        }(null === (tV = this._config.bootstrap) || void 0 === tV ? void 0 : tV.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(VV) {
        return lP(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(VV), this._sessionId && VV(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((XV => XV !== VV))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && KS._is_supported()
      }
      _setWindowId(VV) {
        VV !== this._windowId && (this._windowId = VV, this._canUseSessionStorage() && KS._set(this._window_id_storage_key, VV))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? KS._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(VV) {
        const XV = this._lastPersistedActivityTimestamp;
        return !FP(XV) && !FP(VV) && 5e3 > Math.abs(VV - XV)
      }
      _setSessionId(VV, XV, PV) {
        const tV = XV !== this._sessionActivityTimestamp,
          pV = !(VV !== this._sessionId || PV !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = PV, this._sessionActivityTimestamp = XV, this._sessionId = VV, pV && !tV || pV && this._isActivityChangeBelowGranularity(XV) || (this._lastPersistedActivityTimestamp = XV, this._persistence.register({
          [HV]: [XV, VV, PV]
        }))
      }
      _useCrossTabRefreshHardening() {
        var VV;
        const XV = null === (VV = this._config) || void 0 === VV ? void 0 : VV.persistence_save_debounce_ms;
        return WP(XV) && XV > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(HV) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var VV;
        if (FP(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, XV, PV] = this._getSessionId();
        XV === this._sessionId && PV === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [HV]: [this._sessionActivityTimestamp, null !== (VV = this._sessionId) && void 0 !== VV ? VV : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [VV] = this._getSessionId(), XV = WP(VV) ? VV : 0, PV = WP(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(XV, PV)
      }
      _isSessionIdleAfterCrossTabRefresh(VV) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(VV, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const VV = this._persistence.props[HV];
        return sP(VV) && 2 === VV.length && VV.push(VV[0]), VV || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const PV = (VV => {
              const XV = VV.replace(/-/g, "");
              if (32 !== XV.length) throw new Error("Not a valid UUID");
              if ("7" !== XV[12]) throw new Error("Not a UUIDv7");
              return parseInt(XV.substring(0, 12), 16)
            })(VV);
            return PV > XV + 6e4 ? void yZ.error("Bootstrap sessionID cannot be in the future") : PV
          } catch (VV) {
            return void yZ.error("Invalid sessionID in bootstrap", VV)
          }
        }(VV);
        return !lP(PV) && (XV ? this._pendingBootstrapSession = {
          sessionId: VV,
          sessionStartTimestamp: PV
        } : this._setSessionId(VV, (new Date).getTime(), PV), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && yX && (yX.removeEventListener(JX, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && KS._remove(this._primary_window_exists_storage_key)
        }, HI(yX, JX, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const tV = XV || (new Date).getTime(),
          pV = this._sessionId;
        if (PV) this._lastCookieSyncTimestamp = tV;
        else if (FP(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > tV || tV - this._lastCookieSyncTimestamp >= 1e3) {
          var fV, IV;
          null === (fV = (IV = this._persistence).syncCookieProperties) || void 0 === fV || fV.call(IV), this._lastCookieSyncTimestamp = tV
        }
        let [, SV, gV] = this._getSessionId();
        const jV = !lP(pV) && SV !== pV,
          ZV = this._freshestActivityTimestamp();
        let cV = this._getWindowId();
        const bV = this._pendingBootstrapSession,
          kV = !!bV && (bV.sessionStartTimestamp > tV + 6e4 || tV - bV.sessionStartTimestamp > xZ),
          LV = bV ? kV : WP(gV) && Math.abs(tV - gV) > xZ;
        let TV = !1,
          wV = jV,
          nV = !SV || !!bV;
        const eV = SV;
        let sV = !nV && !VV && this._sessionHasBeenIdleTooLong(tV, ZV);
        if (sV && (sV = this._isSessionIdleAfterCrossTabRefresh(tV), sV || yZ.info("cross-tab refresh kept the session alive", {
            sessionId: SV
          }), [, SV, gV] = this._getSessionId(), sV || (nV = !SV || !!bV)), nV || sV || LV) {
          wV = !1;
          const VV = bV && !kV;
          SV = VV ? bV.sessionId : this._sessionIdGenerator(), cV = this._windowIdGenerator(), yZ.info("new session ID assigned", {
            sessionId: SV,
            windowId: cV,
            bootstrapped: !!VV,
            changeReason: {
              noSessionId: nV,
              activityTimeout: sV,
              sessionPastMaximumLength: LV
            }
          }), gV = VV ? bV.sessionStartTimestamp : tV, this._pendingBootstrapSession = void 0, TV = !0
        } else cV || (cV = this._windowIdGenerator(), TV = !0), wV = wV || SV !== eV, wV && (yZ.info("adopted cross-tab session id", {
          sessionId: SV,
          windowId: cV
        }), TV = !0);
        const YV = WP(ZV) && VV && !LV ? ZV : tV,
          UV = WP(gV) ? gV : (new Date).getTime();
        this._setWindowId(cV), this._setSessionId(SV, YV, UV), VV || this._resetIdleTimer();
        const CV = {
          noSessionId: nV,
          activityTimeout: sV,
          sessionPastMaximumLength: LV,
          crossTabAdoption: wV
        };
        return TV && this._sessionIdChangedHandlers.forEach((VV => VV(SV, cV, CV))), {
          sessionId: SV,
          windowId: cV,
          sessionStartTimestamp: UV,
          changeReason: TV ? CV : void 0,
          lastActivityTimestamp: ZV
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const VV = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: VV
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const mZ = function(VV, XV) {
      if (!VV) return !1;
      const PV = VV.userAgent;
      if (PV && RP(PV, XV)) return !0;
      try {
        const PV = null == VV ? void 0 : VV.userAgentData;
        if ((null == PV ? void 0 : PV.brands) && PV.brands.some((VV => RP(null == VV ? void 0 : VV.brand, XV)))) return !0
      } catch (VV) {}
      return !!VV.webdriver
    };

    function Vc() {
      return (Vc = GP((function*() {
        const VV = null == HX ? void 0 : HX.userAgentData;
        if (null == VV ? void 0 : VV.getHighEntropyValues) try {
          const XV = yield VV.getHighEntropyValues(["model"]), PV = null == XV ? void 0 : XV.model;
          return EP(PV) && PV.length > 0 ? PV : void 0
        } catch (VV) {
          return void oI.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", VV)
        }
      }))).apply(this, arguments)
    }

    function Xc(VV, XV) {
      let PV = `$survey_${XV}/${VV.id}`;
      return VV.current_iteration && VV.current_iteration > 0 && (PV = `$survey_${XV}/${VV.id}/${VV.current_iteration}`), PV
    }

    function Pc(VV) {
      var XV;
      return !!(null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.events) || void 0 === XV || null === (XV = XV.values) || void 0 === XV ? void 0 : XV.length)
    }
    const tc = (VV, XV) => {
        if (!(VV => {
            try {
              new RegExp(VV)
            } catch (VV) {
              return !1
            }
            return !0
          })(XV)) return !1;
        try {
          return new RegExp(XV).test(VV)
        } catch (VV) {
          return !1
        }
      },
      pc = VV => VV.toLowerCase(),
      fc = {
        exact: (VV, XV) => XV.some((XV => VV.some((VV => XV === VV)))),
        is_not: (VV, XV) => XV.every((XV => VV.every((VV => XV !== VV)))),
        regex: (VV, XV) => XV.some((XV => VV.some((VV => tc(XV, VV))))),
        not_regex: (VV, XV) => XV.every((XV => VV.every((VV => !tc(XV, VV))))),
        icontains: (VV, XV) => XV.map(pc).some((XV => VV.map(pc).some((VV => XV.includes(VV))))),
        not_icontains: (VV, XV) => XV.map(pc).every((XV => VV.map(pc).every((VV => !XV.includes(VV))))),
        gt: (VV, XV) => XV.some((XV => {
          const PV = parseFloat(XV);
          return !isNaN(PV) && VV.some((VV => PV > parseFloat(VV)))
        })),
        lt: (VV, XV) => XV.some((XV => {
          const PV = parseFloat(XV);
          return !isNaN(PV) && VV.some((VV => PV < parseFloat(VV)))
        }))
      };

    function Ic(VV, XV) {
      return !VV || Object.entries(VV).every((VV => {
        let [PV, tV] = VV;
        const pV = null == XV ? void 0 : XV[PV];
        if (null == pV) return !1;
        const fV = fc[tV.operator];
        return !!fV && fV(tV.values.map(String), [String(pV)])
      }))
    }

    function Sc(VV, XV, PV) {
      return og({
        distinct_id: VV,
        userPropertiesToSet: XV,
        userPropertiesToSetOnce: PV
      })
    }
    const gc = "custom",
      jc = "i.posthog.com",
      Zc = /^\/static\//,
      cc = ["/s/", "/e/", "/i/"];
    var bc = class {
      constructor(VV) {
        this._regionCache = {}, this.instance = VV
      }
      get apiHost() {
        const VV = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === VV ? "https://us.i.posthog.com" : VV
      }
      get flagsApiHost() {
        const VV = this.instance.config.flags_api_host;
        return VV ? VV.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var VV;
        let XV = null === (VV = this.instance.config.ui_host) || void 0 === VV ? void 0 : VV.replace(/\/$/, "");
        return XV || (XV = this.apiHost.replace(`.${jc}`, ".posthog.com")), "https://app.posthog.com" === XV ? "https://us.posthog.com" : XV
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : gc), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(VV) {
        if (!Zc.test(VV)) return;
        const XV = this.instance.config.asset_host;
        return "string" == typeof XV && XV.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(VV) {
        const XV = hg(VV);
        return XV ? XV.protocol + "//" + XV.host + XV.pathname : void 0
      }
      _prepareEndpoint(VV, XV, PV) {
        if ("ui" === VV) return PV;
        let tV = PV;
        const pV = this.instance.config.rewriteRequestPath;
        if (pV) {
          var fV;
          const VV = (null === (fV = hg(PV)) || void 0 === fV ? void 0 : fV.href) || PV;
          tV = pV(new URL(VV)).toString()
        }
        if (pV && "api" === VV && cc.some((VV => 0 === XV.indexOf(VV)))) {
          const VV = this._urlKey(tV);
          if (VV) {
            const XV = this.apiHost;
            let PV = this._ingestionEndpoints;
            (null == PV ? void 0 : PV.apiHost) === XV && PV.rewriteRequestPath === pV || (PV = {
              apiHost: XV,
              rewriteRequestPath: pV,
              urls: new Set
            }, this._ingestionEndpoints = PV), PV.urls.add(VV)
          }
        }
        return tV
      }
      isIngestionEndpoint(VV) {
        const XV = this._ingestionEndpoints,
          PV = this._urlKey(VV);
        return (null == XV ? void 0 : XV.apiHost) === this.apiHost && XV.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!PV && XV.urls.has(PV)
      }
      endpointFor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (XV && (XV = "/" === XV[0] ? XV : `/${XV}`), "ui" === VV) return this._prepareEndpoint(VV, XV, this.uiHost + XV);
        if ("flags" === VV) return this._prepareEndpoint(VV, XV, this.flagsApiHost + XV);
        if ("assets" === VV) {
          const PV = this._staticAssetHostOverride(XV);
          if (PV) return this._prepareEndpoint(VV, XV, `${PV}${XV}`)
        }
        if (this.region === gc) return this._prepareEndpoint(VV, XV, this.apiHost + XV);
        const PV = jc + XV;
        switch (VV) {
          case "assets":
            return this._prepareEndpoint(VV, XV, `https://${this.region}-assets.${PV}`);
          case "api":
            return this._prepareEndpoint(VV, XV, `https://${this.region}.${PV}`)
        }
      }
    };
    const kc = hI("[Surveys]"),
      Lc = VV => {
        try {
          const XV = (VV => ((VV, XV) => `seenSurvey_${function(VV){return VV.current_iteration&&VV.current_iteration>0?`${VV.id}_${VV.current_iteration}`:VV.id}(XV)}`)(0, VV))(VV);
          if (localStorage.getItem(XV)) return;
          localStorage.setItem(XV, "true")
        } catch (VV) {
          kc.error("Failed to persist survey seen state", VV)
        }
      },
      Tc = [Cj, Ej, lj],
      wc = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: aj
      },
      nc = hI("[PostHog ExternalIntegrations]"),
      ec = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var sc = class {
      constructor(VV) {
        this._instance = VV
      }
      _loadScript(VV, XV) {
        var PV, tV;
        null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (tV = PV.loadExternalDependency) || void 0 === tV || tV.call(PV, this._instance, VV, (VV => {
          if (VV) return nc.error("failed to load script", VV);
          XV()
        }))
      }
      startIfEnabledOrStop() {
        var VV;
        for (const [pV, fV] of Object.entries(null !== (VV = this._instance.config.integrations) && void 0 !== VV ? VV : {})) {
          var XV, PV, tV;
          fV && !(null === (XV = SP.__PosthogExtensions__) || void 0 === XV || null === (XV = XV.integrations) || void 0 === XV ? void 0 : XV[pV]) && this._loadScript(ec[pV], (() => {
            var VV;
            null === (VV = SP.__PosthogExtensions__) || void 0 === VV || null === (VV = VV.integrations) || void 0 === VV || null === (VV = VV[pV]) || void 0 === VV || VV.start(this._instance)
          })), !fV && (null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (PV = PV.integrations) || void 0 === PV ? void 0 : PV[pV]) && (null === (tV = SP.__PosthogExtensions__) || void 0 === tV || null === (tV = tV.integrations) || void 0 === tV || null === (tV = tV[pV]) || void 0 === tV || tV.stop())
        }
      }
    };
    const Yc = "autocapture",
      Uc = "featureFlags",
      Cc = "logs",
      lc = "surveys";
    var Ec = class {
        constructor(VV) {
          this._instance = VV
        }
        initialize() {}
        get(VV) {
          const XV = this._instance.persistence;
          if ("string" == typeof VV) return null == XV ? void 0 : XV.get_property(VV);
          const PV = {};
          for (const tV of VV) {
            const VV = null == XV ? void 0 : XV.get_property(tV);
            lP(VV) || (PV[tV] = VV)
          }
          return PV
        }
        set(VV, XV) {
          var PV;
          null === (PV = this._instance.persistence) || void 0 === PV || PV.register("string" == typeof VV ? {
            [VV]: XV
          } : VV)
        }
        remove(VV) {
          var XV;
          null === (XV = this._instance.persistence) || void 0 === XV || XV.unregister(VV)
        }
      },
      Oc = class {
        constructor(VV) {
          this.instance = VV, this._logger = oI, this.kv = new Ec(VV), this.onEvent = VV => zj(this.instance._addCaptureHook(((XV, PV) => {
            if (PV) try {
              VV({
                event: XV,
                properties: PV.properties
              })
            } catch (VV) {
              this._logger.error("Browser extension event listener failed", VV)
            }
          }))), this.onRemoteConfig = VV => {
            const XV = XV => {
                try {
                  VV(XV)
                } catch (VV) {
                  this._logger.error("Browser extension remote config listener failed", VV)
                }
              },
              PV = this.instance._internalEventEmitter.on("extensionsRemoteConfig", XV);
            return this.instance._lastRemoteConfig && XV(this.instance._lastRemoteConfig), zj(PV)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var VV;
          return null !== (VV = this.instance.get_property("$device_id")) && void 0 !== VV ? VV : this.distinctId
        }
        get deviceId() {
          const VV = this.instance.get_property(EV);
          return "string" == typeof VV ? VV : void 0
        }
        get library() {
          return {
            name: fV.LIB_NAME,
            version: fV.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var VV, XV;
          return null !== (VV = null === (XV = this.instance.persistence) || void 0 === XV ? void 0 : XV.get_initial_props()) && void 0 !== VV ? VV : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var VV, XV, PV, tV, pV;
            const fV = null === (VV = this.instance.sessionManager) || void 0 === VV ? void 0 : VV.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (XV = null == fV ? void 0 : fV.sessionId) && void 0 !== XV ? XV : "",
              windowId: null !== (PV = null == fV ? void 0 : fV.windowId) && void 0 !== PV ? PV : "",
              sessionStartTimestamp: null !== (tV = null == fV ? void 0 : fV.sessionStartTimestamp) && void 0 !== tV ? tV : 0,
              lastActivityTimestamp: null !== (pV = null == fV ? void 0 : fV.lastActivityTimestamp) && void 0 !== pV ? pV : 0
            }
          } catch (VV) {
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
          return YP(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(VV) {
          let XV;
          switch (VV) {
            case Uc:
            case "featureFlagsCommon":
              XV = this.instance.featureFlags;
              break;
            case Cc:
              XV = this.instance.logs;
              break;
            case lc:
              XV = this.instance.surveys;
              break;
            case Yc:
              XV = this.instance.autocapture
          }
          return XV
        }
        capture(VV, XV, PV) {
          PV ? this.instance.capture(VV, XV, {
            timestamp: PV.timestamp,
            uuid: PV.uuid,
            $set: PV.set,
            $set_once: PV.setOnce
          }) : this.instance.capture(VV, XV)
        }
        registerDynamicEventProperties(VV) {
          return zj(this.instance._registerExtensionEventProperties(VV))
        }
        sendRequest(VV) {
          var XV = this;
          return GP((function*(VV) {
            let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var tV;
            const pV = null !== (tV = PV.target) && void 0 !== tV ? tV : "api",
              fV = XV.instance.requestRouter.endpointFor(pV, VV),
              IV = "api" === pV && "/i/v1/logs" === VV,
              SV = {
                method: PV.method,
                url: PV.query ? FZ(fV, PV.query) : fV,
                data: PV.body,
                headers: PV.headers,
                timeout: PV.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: PV.transport,
                compression: PV.compression,
                compressionFallback: "flags" === PV.target && "best-available" === PV.compression ? jP.Base64 : void 0,
                timestampMode: PV.sentAt
              };
            return IV && (SV.batchKey = "logs"), "sendBeacon" === PV.transport ? (XV.instance._send_request(SV), {
              statusCode: 202
            }) : new Promise((VV => {
              SV.callback = VV, XV.instance._send_request(SV)
            }))
          })).apply(this, arguments)
        }
      };
    const Fc = {};
    let Kc = 0;
    const rc = () => {},
      Wc = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      dc = "Surveys module not available",
      ac = "sanitize_properties is deprecated. Use before_send instead",
      ic = "Invalid value for property_denylist config: ",
      zc = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      uc = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      vc = VV => "$" === VV.charAt(0) && !bP(uc, VV),
      Dc = /^[A-Za-z0-9_-]{1,400}$/,
      Bc = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      Qc = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      oc = ["token", "distinct_id", FX],
      hc = "posthog",
      qc = VV => {
        const XV = {};
        return VV && "unset" !== VV ? ("2025-11-30" > VV || (XV.strictMinimumDuration = !0), "2026-05-30" > VV || (XV.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > VV || (XV.streamNetworkBody = !0), "2026-08-30" > VV || (XV.captureJsonLd = !0), XV) : XV
      },
      Gc = VV => {
        var XV;
        return sp({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: xI(null == mX ? void 0 : mX.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: rc,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != VV ? VV : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: VP && EP(null == VP ? void 0 : VP.search) && -1 !== VP.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == yX || null === (XV = yX.location) || void 0 === XV ? void 0 : XV.protocol),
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
          on_request_error(VV) {
            oI.error("Bad HTTP status: " + VV.statusCode + " " + VV.text)
          },
          get_device_id: VV => VV,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: GX,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: rc
        }, (VV => ({
          rageclick: VV && VV >= "2026-05-30" ? {
            content_ignorelist: AS,
            ignore_text_selection: !0
          } : !VV || "2025-11-30" > VV || {
            content_ignorelist: !0
          },
          capture_pageview: !VV || "2025-05-24" > VV || "history_change",
          session_recording: qc(VV),
          external_scripts_inject_target: VV && VV >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: VV && VV >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: VV && VV >= "2026-05-30" ? 250 : 0,
          split_storage: !(!VV || "2026-05-30" > VV),
          detect_google_search_app: !(!VV || "2026-05-30" > VV),
          disable_capture_url_hashes: !(!VV || "2026-06-25" > VV),
          cookieWinsOnConflict: !(!VV || "unset" === VV || "2026-08-29" > VV)
        }))(VV))
      },
      Jc = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Nc = VV => {
        const XV = {};
        for (const [pV, fV] of Jc) lP(VV[pV]) || (XV[fV] = VV[pV]);
        const PV = JI({}, XV, VV),
          tV = VV.__preview_external_dependency_versioned_paths;
        return lP(tV) || (lP(VV.strict_script_versioning) && (PV.strict_script_versioning = !!tV), EP(tV) && lP(VV.asset_host) && (PV.asset_host = tV)), sP(VV.property_blacklist) && (lP(VV.property_denylist) ? PV.property_denylist = VV.property_blacklist : sP(VV.property_denylist) ? PV.property_denylist = [...VV.property_blacklist, ...VV.property_denylist] : oI.error(ic + VV.property_denylist)), PV
      };
    var Rc = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(VV) {
          oI.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = VV
        }
      },
      Mc = class VV {
        _removeExtension(VV) {
          if (!VV) return;
          const XV = this._extensions.indexOf(VV); - 1 !== XV && this._extensions.splice(XV, 1)
        }
        _replaceExtension(VV, XV) {
          var PV;
          return this._removeExtension(VV), this._extensions.push(XV), null === (PV = XV.initialize) || void 0 === PV || PV.call(XV), XV
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const VV = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!VV && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let XV, PV, tV;
          VV ? (XV = `persistence is set to '${this.config.persistence}'`, PV = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", tV = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (XV = "persistence is disabled (disable_persistence is true)", PV = "on every page load", tV = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${XV} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${PV}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${tV}`)
        }
        _syncCookielessIdentity() {
          const VV = this.persistence;
          if (!VV || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || VV.load(!0);
          const XV = this.get_distinct_id();
          if (!XV || "$posthog_cookieless" === XV) {
            const XV = this.config.get_device_id(IS());
            this.register({
              distinct_id: XV,
              $device_id: XV
            }), VV.set_property(eX, hX)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var VV, XV;
          return null !== (VV = null === (XV = this.featureFlags) || void 0 === XV ? void 0 : XV.hasLoadedFlags) && void 0 !== VV && VV
        }
        get flagsEndpointWasHit() {
          var VV, XV;
          return null !== (VV = null === (XV = this.featureFlags) || void 0 === XV ? void 0 : XV.hasLoadedFlags) && void 0 !== VV && VV
        }
        constructor() {
          var XV;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Rc, this._personProcessingSetOncePropertiesSent = !1, this.version = fV.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new AZ, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = Gc(), this.SentryIntegration = Wg, this.sentryIntegration = VV => function(VV, XV) {
            const PV = rg(VV, XV);
            return {
              name: Kg,
              processEvent: VV => PV(VV)
            }
          }(this, VV), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new NZ(this), this.pageViewManager = new dg(this), this.rateLimiter = new Qj(this), this.requestRouter = new bc(this), this.consent = new rS(this), this.externalIntegrations = new sc(this);
          const PV = null !== (XV = VV.__defaultExtensionClasses) && void 0 !== XV ? XV : {};
          this.featureFlags = PV.featureFlags && new PV.featureFlags(this), this.toolbar = PV.toolbar && new PV.toolbar(this), this.surveys = PV.surveys && new PV.surveys(this), this.conversations = PV.conversations && new PV.conversations(this), this.logs = PV.logs && new PV.logs(this), this.metrics = PV.metrics && new PV.metrics(this), this.experiments = PV.experiments && new PV.experiments(this), this.exceptions = PV.exceptions && new PV.exceptions(this), this.people = {
            set: (VV, XV, PV) => {
              const tV = EP(VV) ? {
                [VV]: XV
              } : VV;
              this.setPersonProperties(tV), null == PV || PV({})
            },
            set_once: (VV, XV, PV) => {
              const tV = EP(VV) ? {
                [VV]: XV
              } : VV;
              this.setPersonProperties(void 0, tV), null == PV || PV({})
            }
          }, this.on("eventCaptured", (VV => oI.info(`send "${null==VV?void 0:VV.event}"`, VV)))
        }
        init(XV, PV, tV) {
          if (tV && tV !== hc) {
            var pV;
            const fV = null !== (pV = Fc[tV]) && void 0 !== pV ? pV : new VV;
            return fV._init(XV, PV, tV), Fc[tV] = fV, Fc[hc][tV] = fV, fV
          }
          return this._init(XV, PV, tV)
        }
        _init(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            PV = arguments.length > 2 ? arguments[2] : void 0;
          var tV, pV, IV;
          const SV = EP(VV) ? VV.trim() : "";
          if (!SV) return oI.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var gV;
          if (this.__loaded) return SV !== (null === (gV = this.config) || void 0 === gV ? void 0 : gV.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${SV}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = Gc(XV.defaults), XV.debug = this._checkLocalStorageForDebug(XV.debug), this._originalUserConfig = XV, this._triggered_notifs = [], XV.person_profiles ? this._initialPersonProfilesConfig = XV.person_profiles : XV.process_person && (this._initialPersonProfilesConfig = XV.process_person);
          const jV = Gc(XV.defaults),
            ZV = Nc(XV),
            cV = JI({}, jV, ZV, {
              name: PV,
              token: SV
            });
          UP(jV.rageclick) && UP(ZV.rageclick) && (cV.rageclick = JI({}, jV.rageclick, ZV.rageclick)), UP(jV.session_recording) && UP(ZV.session_recording) && (cV.session_recording = JI({}, jV.session_recording, ZV.session_recording)), this.set_config(cV), this.config.on_xhr_error && oI.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = XV.disable_compression ? void 0 : sj.GZipJS;
          const bV = this._is_persistence_disabled(),
            kV = !this._inCookielessMode();
          if (this.persistence = new ej(this.config, bV, !0, kV), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new ej(sp(sp({}, this.config), {}, {
              persistence: "sessionStorage"
            }), bV, !1, kV), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !bV && KS._is_supported()) {
            const VV = KS._parse(this._sessionRegisteredPropertiesStorageKey);
            sP(VV) && VV.forEach((VV => {
              EP(VV) && this._sessionRegisteredPropKeys.add(VV)
            }))
          } else KS._remove(this._sessionRegisteredPropertiesStorageKey);
          const LV = sp({}, this.persistence.props),
            TV = sp({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new qZ(((VV, XV) => this._send_retriable_request(VV, XV)), this.config.request_queue_config), this._retryQueue = new JZ(this), this.__request_queue = [];
          const wV = this._inCookielessMode();
          wV || (this.sessionManager = new HZ(this), this.sessionPropsManager = new MZ(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((VV, XV, PV) => {
            ((null == PV ? void 0 : PV.activityTimeout) || (null == PV ? void 0 : PV.sessionPastMaximumLength) || (null == PV ? void 0 : PV.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (oI.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(wV)
          }), 0)) : (oI.info("Initializing extensions synchronously"), this._initExtensions(wV)), fV.DEBUG = fV.DEBUG || this.config.debug, fV.DEBUG && oI.info("Starting in debug mode", {
            this: this,
            config: XV,
            thisC: sp({}, this.config),
            p: LV,
            s: TV
          }), this.config.identity_distinct_id && !(null === (tV = XV.bootstrap) || void 0 === tV ? void 0 : tV.distinctID) && (XV.bootstrap = sp(sp({}, XV.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const nV = null === (pV = XV.bootstrap) || void 0 === pV ? void 0 : pV.distinctID;
          if (this._hasStableInitialDistinctId = !!nV && !OP(nV), null === (IV = XV.bootstrap) || void 0 === IV ? void 0 : IV.distinctID) {
            const VV = XV.bootstrap.distinctID,
              PV = this.get_distinct_id(),
              tV = this.persistence.get_property(eX);
            if (XV.bootstrap.isIdentifiedID && null != PV && PV !== VV && "anonymous" === tV) this.identify(VV);
            else if (XV.bootstrap.isIdentifiedID && null != PV && PV !== VV && "identified" === tV) oI.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const PV = this.config.get_device_id(IS()),
                tV = XV.bootstrap.isIdentifiedID ? PV : VV;
              this.persistence.set_property(eX, XV.bootstrap.isIdentifiedID ? qX : hX), this.register({
                distinct_id: VV,
                $device_id: tV
              })
            }
          }
          if (wV) this.register_once({
            distinct_id: OX,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const VV = this.config.get_device_id(IS());
            this.register_once({
              distinct_id: VV,
              $device_id: VV
            }, ""), this.persistence.set_property(eX, hX)
          }
          return HI(yX, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), HI(yX, "pageshow", (() => {
            var VV;
            this._isPageUnloading = !1, this._isShutdown || null === (VV = this._retryQueue) || void 0 === VV || VV.resume()
          })), XV.segment ? Fg(this, (() => this._loaded())) : this._loaded(), YP(this.config._onCapture) && this.config._onCapture !== rc && (oI.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (VV => this.config._onCapture(VV.event, VV)))), this.config.ip && oI.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Vc.apply(this, arguments)
          }().then((VV => {
            VV && this.register({
              [OV]: VV
            })
          })).catch(rc), this
        }
        _isSharedExtension(VV) {
          const XV = VV;
          return EP(XV.name) && YP(XV.setup)
        }
        _enrollExtension(VV, XV) {
          var PV = this;
          this._isSharedExtension(VV) ? XV.push(GP((function*() {
            try {
              yield VV.setup(PV._getBrowserClientAdapter())
            } catch (PV) {
              oI.error(`Failed to set up extension "${VV.name}"`, PV);
              try {
                var XV;
                yield null === (XV = VV.dispose) || void 0 === XV ? void 0 : XV.call(VV)
              } catch (XV) {
                oI.error(`Failed to dispose extension "${VV.name}"`, XV)
              }
            }
          }))) : this._extensions.push(VV)
        }
        _enrollFeatureFlags() {
          var XV, PV, tV, pV = this;
          const fV = null !== (XV = null === (PV = this.config.__extensionClasses) || void 0 === PV ? void 0 : PV.featureFlags) && void 0 !== XV ? XV : null === (tV = VV.__defaultExtensionClasses) || void 0 === tV ? void 0 : tV.featureFlags;
          var IV, SV, gV;
          if (fV)
            if (this.featureFlags && this.featureFlags instanceof fV || (null === (IV = this._featureFlagsReloadingUnsubscribe) || void 0 === IV || IV.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new fV(this)), YP(this.featureFlags.onReloading) && YP(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const VV = this.featureFlags;
                GP((function*() {
                  try {
                    yield VV.setup(pV._getBrowserClientAdapter())
                  } catch (XV) {
                    oI.error("Failed to set up feature flags", XV);
                    const tV = pV._featureFlagsReloadingUnsubscribe;
                    pV._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == tV || tV()
                    } catch (VV) {
                      oI.error("Failed to unsubscribe feature flag reloading", VV)
                    }
                    try {
                      yield VV.dispose()
                    } catch (VV) {
                      oI.error("Failed to dispose feature flags", VV)
                    }
                  }
                }))()
              }
            } else null === (SV = (gV = this.featureFlags).initialize) || void 0 === SV || SV.call(gV)
        }
        _initExtensions(XV) {
          const PV = performance.now(),
            tV = sp(sp({}, VV.__defaultExtensionClasses), this.config.__extensionClasses),
            pV = [];
          var fV, IV, SV, gV, jV, ZV, cV, bV;
          tV.exceptions && this._extensions.push(this.exceptions = null !== (fV = this.exceptions) && void 0 !== fV ? fV : new tV.exceptions(this)), tV.historyAutocapture && this._extensions.push(this.historyAutocapture = new tV.historyAutocapture(this)), tV.tracingHeaders && this._extensions.push(this.tracingHeaders = new tV.tracingHeaders(this)), tV.siteApps && this._extensions.push(this.siteApps = new tV.siteApps(this)), tV.sessionRecording && !XV && this._extensions.push(this.sessionRecording = new tV.sessionRecording(this)), this.config.disable_scroll_properties || pV.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), tV.autocapture && this._enrollExtension(this.autocapture = new tV.autocapture(this), pV), tV.surveys && this._enrollExtension(this.surveys = null !== (IV = this.surveys) && void 0 !== IV ? IV : new tV.surveys(this), pV), tV.logs && this._enrollExtension(this.logs = null !== (SV = this.logs) && void 0 !== SV ? SV : new tV.logs(this), pV), tV.metrics && this._extensions.push(this.metrics = null !== (gV = this.metrics) && void 0 !== gV ? gV : new tV.metrics(this)), tV.conversations && this._extensions.push(this.conversations = null !== (jV = this.conversations) && void 0 !== jV ? jV : new tV.conversations(this)), tV.productTours && this._extensions.push(this.productTours = new tV.productTours(this)), tV.heatmaps && this._extensions.push(this.heatmaps = new tV.heatmaps(this)), tV.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new tV.webVitalsAutocapture(this)), tV.exceptionObserver && this._extensions.push(this.exceptionObserver = new tV.exceptionObserver(this)), tV.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new tV.deadClicksAutocapture(this, lg)), tV.toolbar && this._extensions.push(this.toolbar = null !== (ZV = this.toolbar) && void 0 !== ZV ? ZV : new tV.toolbar(this)), tV.experiments && this._extensions.push(this.experiments = null !== (cV = this.experiments) && void 0 !== cV ? cV : new tV.experiments(this)), tV.webMCP && this._extensions.push(this.webMCP = null !== (bV = this.webMCP) && void 0 !== bV ? bV : new tV.webMCP(this)), this._extensions.forEach((VV => {
            VV.initialize && pV.push((() => {
              var XV;
              null === (XV = VV.initialize) || void 0 === XV || XV.call(VV)
            }))
          })), pV.push((() => {
            if (this._pendingRemoteConfig) {
              const VV = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((XV => {
                var PV;
                return null === (PV = XV.onRemoteConfig) || void 0 === PV ? void 0 : PV.call(XV, VV)
              }))
            }
          })), this._processInitTaskQueue(pV, PV)
        }
        _processInitTaskQueue(VV, XV) {
          for (; VV.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - XV >= 30 && VV.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(VV, XV)
            }), 0));
            const PV = VV.shift();
            if (PV) try {
              PV()
            } catch (VV) {
              oI.error("Error initializing extension:", VV)
            }
          }
          const PV = Math.round(performance.now() - XV);
          this.register_for_session({
            [KX]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [rX]: PV
          }), this.config.__preview_deferred_init_extensions && oI.info(`PostHog extensions initialized (${PV}ms)`)
        }
        _onRemoteConfig(VV) {
          if (!mX || !mX.body) return oI.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(VV)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = VV), this._lastRemoteConfig = VV, this.compression = void 0, VV.ok) {
            var XV;
            const PV = VV.config;
            PV.supportedCompression && !this.config.disable_compression && (this.compression = bP(PV.supportedCompression, sj.GZipJS) ? sj.GZipJS : bP(PV.supportedCompression, sj.Base64) ? sj.Base64 : void 0), (null === (XV = PV.analytics) || void 0 === XV ? void 0 : XV.endpoint) && (this.analyticsDefaultEndpoint = PV.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : GX
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", VV), this._extensions.forEach((XV => {
            var PV;
            return null === (PV = XV.onRemoteConfig) || void 0 === PV ? void 0 : PV.call(XV, VV)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (VV) {
            oI.critical("`loaded` function failed", VV)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == VP ? void 0 : VP.hostname)) {
            const VV = VP.hostname,
              XV = this.config.internal_or_test_user_hostname;
            ("string" == typeof XV ? VV === XV : XV.test(VV)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new hj(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var VV;
          this.is_capturing() && this.config.request_batching && (null === (VV = this._requestQueue) || void 0 === VV || VV.enable())
        }
        _dom_loaded() {
          this.is_capturing() && qI(this.__request_queue, (VV => this._send_retriable_request(VV))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var VV, XV, PV, tV, pV, fV;
          this._isPageUnloading = !0, null === (VV = this.surveys) || void 0 === VV || null === (XV = VV.handlePageUnload) || void 0 === XV || XV.call(VV), null === (PV = this.metrics) || void 0 === PV || PV.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(RX), null === (tV = this.logs) || void 0 === tV || tV.flushLogs("sendBeacon"), null === (pV = this._requestQueue) || void 0 === pV || pV.unload(), null === (fV = this._retryQueue) || void 0 === fV || fV.unload()) : this._shouldCapturePageleave() && this.capture(RX, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(VV) {
          hZ(this, VV)
        }
        _send_retriable_request(VV, XV) {
          this._retryQueue ? this._retryQueue.retriableRequest(VV, XV) : this._send_request(XV ? sp(sp({}, VV), {}, {
            transport: XV
          }) : VV)
        }
        _execute_array(VV) {
          Kc++;
          try {
            let XV;
            const PV = [],
              tV = [],
              pV = [];
            qI(VV, (VV => {
              if (VV)
                if (XV = VV[0], sP(XV)) pV.push(VV);
                else if (YP(VV)) try {
                VV.call(this)
              } catch (XV) {
                oI.error("Error executing queued PostHog call", VV, XV)
              } else sP(VV) && "alias" === XV ? PV.push(VV) : sP(VV) && -1 !== XV.indexOf("capture") && YP(this[XV]) ? pV.push(VV) : tV.push(VV)
            }));
            const fV = function(VV, XV) {
              qI(VV, (function(VV) {
                try {
                  if (sP(VV[0])) {
                    let PV = XV;
                    GI(VV, (function(VV) {
                      PV = PV[VV[0]].apply(PV, VV.slice(1))
                    }))
                  } else XV[VV[0]].apply(XV, VV.slice(1))
                } catch (XV) {
                  oI.error("Error executing queued PostHog call", VV, XV)
                }
              }))
            };
            fV(PV, this), fV(tV, this), fV(pV, this)
          } finally {
            Kc--
          }
        }
        push(XV) {
          if (Kc > 0 && sP(XV) && EP(XV[0])) {
            const PV = VV.prototype[XV[0]];
            YP(PV) && PV.apply(this, XV.slice(1))
          } else this._execute_array([XV])
        }
        get _facebookClickIdChannel() {
          return {
            property: rV,
            persistenceKey: WV,
            cookieName: "_fbc",
            pattern: Bc,
            register: (VV, XV) => {
              var PV;
              return null === (PV = this.persistence) || void 0 === PV ? void 0 : PV.register({
                [WV]: {
                  value: VV,
                  delivered: XV
                }
              })
            },
            unregister: () => {
              var VV;
              return null === (VV = this.persistence) || void 0 === VV ? void 0 : VV.unregister(WV)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: dV,
            persistenceKey: aV,
            cookieName: "_fbp",
            pattern: Qc,
            register: (VV, XV) => {
              var PV;
              return null === (PV = this.persistence) || void 0 === PV ? void 0 : PV.register({
                [aV]: {
                  value: VV,
                  delivered: XV
                }
              })
            },
            unregister: () => {
              var VV;
              return null === (VV = this.persistence) || void 0 === VV ? void 0 : VV.unregister(aV)
            }
          }
        }
        _getPersistedMetaIdentifier(VV) {
          var XV;
          const PV = null === (XV = this.persistence) || void 0 === XV ? void 0 : XV.get_property(VV.persistenceKey);
          return EP(PV) && VV.pattern.test(PV) ? {
            value: PV,
            delivered: !1
          } : UP(PV) && EP(PV.value) && VV.pattern.test(PV.value) ? {
            value: PV.value,
            delivered: !0 === PV.delivered
          } : void 0
        }
        _storeMetaIdentifier(VV, XV, PV) {
          return XV === (null == PV ? void 0 : PV.value) ? {
            value: XV,
            pending: !PV.delivered
          } : (VV.register(XV, !1), {
            value: XV,
            pending: !0
          })
        }
        _readMetaCookie(VV) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const XV = VS(VV.cookieName);
          return EP(XV) && VV.pattern.test(XV) ? XV : void 0
        }
        _updateFacebookClickId(VV, XV, PV, tV) {
          if (!this.persistence) return;
          const pV = this._facebookClickIdChannel;
          this.persistence.refreshKey(pV.persistenceKey);
          const fV = this._getPersistedMetaIdentifier(pV);
          if (tV) return void pV.unregister();
          if (PV) return EP(XV) && Bc.test(XV) ? this._storeMetaIdentifier(pV, XV, fV) : void pV.unregister();
          const IV = EP(VV) && Dc.test(VV) ? VV : void 0,
            SV = this._readMetaCookie(pV);
          return SV && ((VV, XV, PV) => {
            const tV = VV.split(".");
            if (XV) return tV[3] === XV;
            if (!PV) return !0;
            const pV = PV.value.split(".");
            return tV[3] === pV[3] || Number(tV[2]) > Number(pV[2])
          })(SV, IV, fV) ? this._storeMetaIdentifier(pV, SV, fV) : IV ? (null == fV ? void 0 : fV.value.split(".")[3]) === IV ? {
            value: fV.value,
            pending: !fV.delivered
          } : this._storeMetaIdentifier(pV, `fb.1.${Date.now()}.${IV}`, fV) : fV ? {
            value: fV.value,
            pending: !fV.delivered
          } : void 0
        }
        _updateFacebookBrowserId(VV, XV, PV) {
          if (!this.persistence) return;
          const tV = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(tV.persistenceKey);
          const pV = this._getPersistedMetaIdentifier(tV);
          if (PV) return void tV.unregister();
          if (XV) return EP(VV) && Qc.test(VV) ? this._storeMetaIdentifier(tV, VV, pV) : void tV.unregister();
          const fV = this._readMetaCookie(tV);
          return fV ? this._storeMetaIdentifier(tV, fV, pV) : pV ? {
            value: pV.value,
            pending: !pV.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(VV, XV) {
          if (!this.persistence) return;
          this.persistence.refreshKey(VV.persistenceKey);
          const PV = this._getPersistedMetaIdentifier(VV);
          (null == PV ? void 0 : PV.value) !== XV || PV.delivered || VV.register(XV, !0)
        }
        capture(VV, XV, PV) {
          var tV, pV;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void oI.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (lP(VV) || !EP(VV)) return void oI.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === VV && this._inCookielessMode()) return;
          const fV = !this.config.opt_out_useragent_filter && this._is_bot();
          if (fV && !this.config.__preview_capture_bot_pageviews) return;
          const IV = (null == PV ? void 0 : PV.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == IV ? void 0 : IV.isRateLimited) return void oI.critical("This capture call is ignored due to client rate limiting.");
          let SV;
          (null == XV ? void 0 : XV.$current_url) && !EP(null == XV ? void 0 : XV.$current_url) && (oI.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == XV || delete XV.$current_url), "$exception" !== VV || (null == PV ? void 0 : PV._originatedFromCaptureException) || oI.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (SV = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const gV = new Date,
            jV = (null == PV ? void 0 : PV.timestamp) || gV,
            ZV = jp(null == PV ? void 0 : PV.uuid, IS);
          let cV = {
            uuid: ZV,
            event: VV,
            properties: this.calculateEventProperties(VV, XV || {}, jV, ZV)
          };
          "$pageview" === VV && this.config.__preview_capture_bot_pageviews && fV && (cV.event = "$bot_pageview", cV.properties.$browser_type = "bot"), IV && (cV.properties.$lib_rate_limit_remaining_tokens = IV.remainingTokens);
          const bV = "$feature_flag_called" === VV && !1 === cV.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == PV ? void 0 : PV.$set) && !bV && (cV.$set = null == PV ? void 0 : PV.$set);
          const kV = UP(null == XV ? void 0 : XV.$set) ? XV.$set : void 0,
            LV = sP(null == XV ? void 0 : XV.$unset) ? XV.$unset : [],
            TV = (null == PV ? void 0 : PV.$unset) || [],
            wV = VV => {
              var XV;
              const tV = !!(null == PV ? void 0 : PV.$set) && VV in PV.$set;
              return {
                hasProvided: tV || !!kV && VV in kV,
                provided: tV ? null == PV || null === (XV = PV.$set) || void 0 === XV ? void 0 : XV[VV] : null == kV ? void 0 : kV[VV],
                unset: -1 !== LV.indexOf(VV) || -1 !== TV.indexOf(VV)
              }
            },
            nV = wV(rV),
            eV = wV(dV),
            sV = [{
              channel: this._facebookClickIdChannel,
              hasProvided: nV.hasProvided,
              update: this._updateFacebookClickId(null == SV ? void 0 : SV.fbclid, nV.provided, nV.hasProvided, nV.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: eV.hasProvided,
              update: this._updateFacebookBrowserId(eV.provided, eV.hasProvided, eV.unset)
            }];
          for (const {
              channel: rV,
              hasProvided: dV,
              update: aV
            }
            of sV) aV && !0 === cV.properties.$process_person_profile && aV.pending && !dV && !bV && (cV.$set = sp({
            [rV.property]: aV.value
          }, cV.$set));
          const YV = null == PV ? void 0 : PV.$unset;
          YV && (cV.$unset = YV);
          const UV = bV ? void 0 : this._calculate_set_once_properties(null == PV ? void 0 : PV.$set_once, VV !== AX, VV === MX);
          if (UV && (cV.$set_once = UV), (null == PV ? void 0 : PV._noTruncate) || (CV = this.config.properties_string_max_length, cV = function(VV, XV) {
              const PV = new Set;
              return function VV(tV, pV) {
                if (tV !== Object(tV)) return XV ? XV(tV) : tV;
                if (PV.has(tV)) return;
                let fV;
                if (PV.add(tV), sP(tV)) fV = [], qI(tV, (XV => {
                  fV.push(VV(XV))
                }));
                else {
                  const XV = {};
                  GI(vP(tV) ? AI(tV) : tV, ((tV, pV) => {
                    PV.has(tV) || (XV[pV] = VV(tV, pV))
                  })), fV = XV
                }
                return fV
              }(VV)
            }(cV, (VV => EP(VV) ? VV.slice(0, CV) : VV))), cV.timestamp = jV, lP(null == PV ? void 0 : PV.timestamp) || (cV.properties.$event_time_override_provided = !0, cV.properties.$event_time_override_system_time = gV), bV && (cV.properties = function(VV) {
              let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const PV = {},
                tV = XV => {
                  void 0 !== VV[XV] && (PV[XV] = VV[XV])
                };
              return ef.forEach(tV), XV.forEach(tV), PV
            }(cV.properties, oc)), VV === Fj || VV === Kj) {
            const PV = null == XV ? void 0 : XV[rj],
              tV = null == XV ? void 0 : XV[Wj];
            Lc({
              id: PV,
              current_iteration: tV
            }), cV.$set = sp(sp({}, cV.$set), {}, {
              [Xc({
                id: PV,
                current_iteration: tV
              }, VV === Kj ? "responded" : "dismissed")]: !0
            })
          } else VV === Oj && (cV.$set = sp(sp({}, cV.$set), {}, {
            [dj]: (new Date).toISOString()
          }));
          var CV;
          if (VV === uj) {
            const VV = null == XV ? void 0 : XV[Dj];
            VV && (cV.$set = sp(sp({}, cV.$set), {}, {
              [`${vj}/${VV}`]: (new Date).toISOString()
            }))
          }
          const lV = sp(sp({}, cV.properties.$set), cV.$set);
          if (CP(lV) || this.setPersonPropertiesForFlags(lV), !KP(this.config.before_send)) {
            const VV = this._runBeforeSend(cV);
            if (!VV) return;
            cV = VV, cV.uuid = jp(cV.uuid, IS)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && vc(VV) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const EV = sV.filter((VV => {
            let {
              channel: XV,
              update: PV
            } = VV;
            var tV, pV, fV;
            const IV = null !== (tV = null === (pV = cV.$set) || void 0 === pV ? void 0 : pV[XV.property]) && void 0 !== tV ? tV : UP(null === (fV = cV.properties) || void 0 === fV ? void 0 : fV.$set) ? cV.properties.$set[XV.property] : void 0;
            return (null == PV ? void 0 : PV.pending) && IV === PV.value
          }));
          this._internalEventEmitter.emit("eventCaptured", cV);
          const OV = null !== (tV = null == PV ? void 0 : PV._url) && void 0 !== tV ? tV : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            FV = "recordings" === (null == PV ? void 0 : PV._batchKey) || /\/s\/(?:\?|$)/.test(OV),
            KV = sp(sp(sp({
              method: "POST",
              url: OV,
              data: cV,
              compression: "best-available",
              preferSyncCompression: null == PV ? void 0 : PV.send_instantly,
              timestampMode: FV ? "body" : "capture-body",
              batchKey: null == PV ? void 0 : PV._batchKey
            }, FV && (null === (pV = cV.properties) || void 0 === pV ? void 0 : pV.$session_id) ? {
              batchGroup: cV.properties.$session_id + (cV.properties.$window_id ? `-${cV.properties.$window_id}` : "")
            } : {}), (null == PV ? void 0 : PV.transport) ? {
              transport: PV.transport
            } : {}), EV.length ? {
              fireCallbackOnDrop: !0,
              callback: VV => {
                if (VV.statusCode >= 200 && 300 > VV.statusCode)
                  for (const {
                      channel: XV,
                      update: PV
                    }
                    of EV) this._markMetaIdentifierDelivered(XV, PV.value)
              }
            } : {});
          if (!this.config.request_batching || PV && !(null == PV ? void 0 : PV._batchKey) || (null == PV ? void 0 : PV.send_instantly)) {
            var WV;
            let VV;
            !KV.transport && !KV.callback && CP(null !== (WV = this.config.request_headers) && void 0 !== WV ? WV : {}) && this._isPageUnloading && (VV = "sendBeacon"), this._send_retriable_request(KV, VV)
          } else this._requestQueue.enqueue(KV);
          return cV
        }
        _addCaptureHook(VV) {
          return this.on("eventCaptured", (XV => VV(XV.event, XV)))
        }
        getExtension(VV) {
          var XV;
          return null === (XV = this._browserClientAdapter) || void 0 === XV ? void 0 : XV.getExtension(VV)
        }
        _getBrowserClientAdapter() {
          var VV;
          return null !== (VV = this._browserClientAdapter) && void 0 !== VV ? VV : this._browserClientAdapter = new Oc(this)
        }
        _registerExtensionEventProperties(VV) {
          this._extensionEventPropertyProducers.push(VV);
          let XV = !0;
          return () => {
            if (!XV) return;
            XV = !1;
            const PV = this._extensionEventPropertyProducers.indexOf(VV); - 1 !== PV && this._extensionEventPropertyProducers.splice(PV, 1)
          }
        }
        _processCookieIdentityChange() {
          let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var XV, PV, tV;
          return !!(null === (XV = this.persistence) || void 0 === XV ? void 0 : XV.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (tV = this.sessionPersistence) || void 0 === tV || tV.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (PV = this.featureFlags) || void 0 === PV || PV.reset(), VV && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(VV, XV, PV, tV, fV) {
          if (PV = PV || new Date, !this.persistence || !this.sessionPersistence) return XV;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const IV = fV ? void 0 : this.persistence.remove_event_timer(VV);
          let SV = sp({}, XV);
          if (SV.token = this.config.token, SV.$config_defaults = this.config.defaults, this._inCookielessMode() && (SV[FX] = !0), "$snapshot" === VV) {
            const VV = sp(sp({}, this.persistence.properties()), this.sessionPersistence.properties());
            return SV.distinct_id = VV.distinct_id, (!EP(SV.distinct_id) && !rP(SV.distinct_id) || OP(SV.distinct_id)) && oI.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), SV
          }
          const gV = function(VV, XV, PV) {
            let tV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var fV, IV, SV, gV;
            if (!fP) return {};
            const jV = VV ? [...Ng, ...XV || []] : [],
              [ZV, cV] = xt(fP),
              [bV, kV] = function(VV) {
                for (let XV = 0; Xp.length > XV; XV++) {
                  const [PV, tV, pV] = Xp[XV], fV = VV.match(PV);
                  if (fV) {
                    const XV = pV && VV.match(pV) || fV;
                    return [tV, (null == XV ? void 0 : XV[1]) || ""]
                  }
                }
                return ["", ""]
              }(fP),
              LV = function() {
                const VV = "u" > typeof navigator ? navigator : void 0;
                return (null == VV ? void 0 : VV.brave) ? {
                  brave: !0
                } : {}
              }(),
              TV = {};
            lP(PV) || (TV.detectGoogleSearchApp = PV);
            const wV = {},
              nV = null === (fV = navigator) || void 0 === fV || null === (fV = fV.userAgentData) || void 0 === fV ? void 0 : fV.platform,
              eV = null === (IV = navigator) || void 0 === IV ? void 0 : IV.maxTouchPoints,
              sV = null == yX || null === (SV = yX.screen) || void 0 === SV ? void 0 : SV.width,
              YV = null == yX || null === (gV = yX.screen) || void 0 === gV ? void 0 : gV.height,
              UV = null == yX ? void 0 : yX.devicePixelRatio;
            lP(nV) || (wV.userAgentDataPlatform = nV), lP(eV) || (wV.maxTouchPoints = eV), lP(sV) || (wV.screenWidth = sV), lP(YV) || (wV.screenHeight = YV), lP(UV) || (wV.devicePixelRatio = UV);
            const CV = JI(MI({
              $os: ZV,
              $os_version: cV,
              $browser: Rt(fP, navigator.vendor, LV, TV),
              $webview_app: bV,
              $webview_app_version: kV,
              $device: Ht(fP),
              $device_type: mt(fP, wV),
              $timezone: vg(),
              $timezone_offset: fj()
            }), {
              $current_url: Gg(tV ? cp(null == VP ? void 0 : VP.href) : null == VP ? void 0 : VP.href, jV, Mg),
              $host: null == VP ? void 0 : VP.host,
              $pathname: null == VP ? void 0 : VP.pathname,
              $raw_user_agent: fP.length > 1e3 ? fP.substring(0, 997) + "..." : fP,
              $browser_version: At(fP, navigator.vendor, LV, TV),
              $browser_language: mg(),
              $browser_language_prefix: Vj(),
              $screen_height: null == yX ? void 0 : yX.screen.height,
              $screen_width: null == yX ? void 0 : yX.screen.width,
              $viewport_height: null == yX ? void 0 : yX.innerHeight,
              $viewport_width: null == yX ? void 0 : yX.innerWidth,
              $lib: pV.LIB_NAME,
              $lib_version: pV.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return pV.SDK_DIST_CHANNEL && (CV.$sdk_dist_channel = pV.SDK_DIST_CHANNEL), CV
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: VV,
              windowId: XV
            } = this.sessionManager.checkAndGetSessionAndWindowId(fV, PV.getTime(), !0);
            SV.$session_id = VV, SV.$window_id = XV
          }
          this.sessionPropsManager && JI(SV, this.sessionPropsManager.getSessionProps());
          try {
            var jV;
            if (this.sessionRecording) {
              const XV = this.sessionRecording.sdkDebugProperties,
                PV = !this._replayDebugPropertiesPaused && vc(VV);
              for (const VV in XV)(PV || bP(zc, VV)) && (SV[VV] = XV[VV])
            }
            SV.$sdk_debug_retry_queue_size = null === (jV = this._retryQueue) || void 0 === jV ? void 0 : jV.length
          } catch (VV) {
            SV.$sdk_debug_error_capturing_properties = String(VV)
          }
          let ZV;
          if (this.requestRouter.region === gc && (SV.$lib_custom_api_host = this.config.api_host), ZV = "$pageview" !== VV || fV ? "$pageleave" !== VV || fV ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(PV) : this.pageViewManager.doPageView(PV, tV), SV = JI(SV, ZV), "$pageview" === VV && mX && (SV.title = mX.title), !lP(IV)) {
            const VV = PV.getTime() - IV;
            SV.$duration = parseFloat((VV / 1e3).toFixed(3))
          }
          fP && this.config.opt_out_useragent_filter && (SV.$browser_type = this._is_bot() ? "bot" : "browser");
          const cV = this.persistence.properties(),
            bV = this.sessionPersistence.properties(),
            kV = SV.$groups,
            LV = cV.$groups;
          UP(kV) && !CP(kV) && (SV.$groups = sp(sp({}, UP(LV) ? LV : {}), kV)), GI(["$referrer", "$referring_domain"], (VV => {
            VV in cV && delete bV[VV]
          }));
          const TV = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const pV of this._extensionEventPropertyProducers.slice()) try {
              JI(TV, pV())
            } catch (VV) {
              oI.error("Failed to produce browser extension event properties", VV)
            }
          SV = JI({}, gV, cV, bV, sp(sp({}, TV), SV)), SV.$is_identified = this._isIdentified(), sP(this.config.property_denylist) ? GI(this.config.property_denylist, (function(VV) {
            delete SV[VV]
          })) : oI.error(ic + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const wV = this.config.sanitize_properties;
          wV && (oI.error(ac), SV = wV(SV, VV));
          const nV = this._hasPersonProcessing();
          return SV.$process_person_profile = nV, nV && !fV && this._requirePersonProcessing("_calculate_event_properties"), SV
        }
        _calculate_set_once_properties(VV) {
          let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var tV;
          if (!this.persistence || !this._hasPersonProcessing()) return VV;
          if (this._personProcessingSetOncePropertiesSent && !PV) return VV;
          const pV = this.persistence.get_initial_props(),
            fV = null === (tV = this.sessionPropsManager) || void 0 === tV ? void 0 : tV.getSetOnceProps();
          let IV = JI({}, pV, fV || {}, VV || {});
          const SV = this.config.sanitize_properties;
          return SV && (oI.error(ac), IV = SV(IV, "$set_once")), XV && (this._personProcessingSetOncePropertiesSent = !0), CP(IV) ? void 0 : IV
        }
        register(VV, XV) {
          var PV;
          null === (PV = this.persistence) || void 0 === PV || PV.register(VV, XV)
        }
        register_once(VV, XV, PV) {
          var tV;
          null === (tV = this.persistence) || void 0 === tV || tV.register_once(VV, XV, PV)
        }
        register_for_session(VV) {
          var XV, PV;
          null === (XV = this.persistence) || void 0 === XV || XV.syncCookieProperties(), this._processCookieIdentityChange(), null === (PV = this.sessionPersistence) || void 0 === PV || PV.register(VV), Object.keys(VV).forEach((VV => this._sessionRegisteredPropKeys.add(VV))), this._persistSessionRegisteredPropKeys()
        }
        unregister(VV) {
          var XV;
          null === (XV = this.persistence) || void 0 === XV || XV.unregister(VV)
        }
        unregister_for_session(VV) {
          var XV;
          null === (XV = this.sessionPersistence) || void 0 === XV || XV.unregister(VV), this._sessionRegisteredPropKeys.delete(VV), this._persistSessionRegisteredPropKeys()
        }
        _register_single(VV, XV) {
          this.register({
            [VV]: XV
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((VV => {
            var XV;
            null === (XV = this.sessionPersistence) || void 0 === XV || XV.unregister(VV)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var VV;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (VV = this.sessionPersistence) || void 0 === VV ? void 0 : VV._disabled) || !KS._is_supported()) return void KS._remove(this._sessionRegisteredPropertiesStorageKey);
          const XV = [];
          this._sessionRegisteredPropKeys.forEach((VV => XV.push(VV))), XV.length > 0 ? KS._set(this._sessionRegisteredPropertiesStorageKey, XV) : KS._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(VV, XV) {
          var PV;
          return null === (PV = this.featureFlags) || void 0 === PV ? void 0 : PV.getFeatureFlag(VV, XV)
        }
        getFeatureFlagPayload(VV) {
          var XV;
          return null === (XV = this.featureFlags) || void 0 === XV ? void 0 : XV.getFeatureFlagPayload(VV)
        }
        getFeatureFlagResult(VV, XV) {
          var PV;
          return null === (PV = this.featureFlags) || void 0 === PV ? void 0 : PV.getFeatureFlagResult(VV, XV)
        }
        getAllFeatureFlags() {
          var VV, XV;
          return null !== (VV = null === (XV = this.featureFlags) || void 0 === XV ? void 0 : XV.getAllFeatureFlags()) && void 0 !== VV ? VV : []
        }
        isFeatureEnabled(VV, XV) {
          var PV, tV;
          return null !== (PV = null === (tV = this.featureFlags) || void 0 === tV ? void 0 : tV.isFeatureEnabled(VV, XV)) && void 0 !== PV ? PV : null == XV ? void 0 : XV.defaultValue
        }
        reloadFeatureFlags() {
          var VV;
          null === (VV = this.featureFlags) || void 0 === VV || VV.reloadFeatureFlags()
        }
        updateFlags(VV, XV, PV) {
          var tV;
          null === (tV = this.featureFlags) || void 0 === tV || tV.updateFlags(VV, XV, PV)
        }
        updateEarlyAccessFeatureEnrollment(VV, XV, PV) {
          var tV;
          null === (tV = this.featureFlags) || void 0 === tV || tV.updateEarlyAccessFeatureEnrollment(VV, XV, PV)
        }
        getEarlyAccessFeatures(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            PV = arguments.length > 2 ? arguments[2] : void 0;
          var tV;
          return null === (tV = this.featureFlags) || void 0 === tV ? void 0 : tV.getEarlyAccessFeatures(VV, XV, PV)
        }
        on(VV, XV) {
          return this._internalEventEmitter.on(VV, XV)
        }
        onFeatureFlags(VV) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(VV) : (VV([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(VV) {
          return this.surveys ? this.surveys.onSurveysLoaded(VV) : (VV([], {
            isLoaded: !1,
            error: dc
          }), () => {})
        }
        onSessionId(VV) {
          var XV, PV;
          return null !== (XV = null === (PV = this.sessionManager) || void 0 === PV ? void 0 : PV.onSessionId(VV)) && void 0 !== XV ? XV : () => {}
        }
        getSurveys(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(VV, XV) : VV([], {
            isLoaded: !1,
            error: dc
          })
        }
        getActiveMatchingSurveys(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(VV, XV) : VV([], {
            isLoaded: !1,
            error: dc
          })
        }
        onActiveMatchingSurveysChanged(VV) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(VV) : (VV([], {
            isLoaded: !1,
            error: dc
          }), () => {})
        }
        renderSurvey(VV, XV) {
          var PV;
          null === (PV = this.surveys) || void 0 === PV || PV.renderSurvey(VV, XV)
        }
        displaySurvey(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wc;
          var PV;
          null === (PV = this.surveys) || void 0 === PV || PV.displaySurvey(VV, XV)
        }
        cancelPendingSurvey(VV) {
          var XV;
          null === (XV = this.surveys) || void 0 === XV || XV.cancelPendingSurvey(VV)
        }
        canRenderSurvey(VV) {
          var XV, PV;
          return null !== (XV = null === (PV = this.surveys) || void 0 === PV ? void 0 : PV.canRenderSurvey(VV)) && void 0 !== XV ? XV : {
            visible: !1,
            disabledReason: dc
          }
        }
        canRenderSurveyAsync(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var PV, tV;
          return null !== (PV = null === (tV = this.surveys) || void 0 === tV ? void 0 : tV.canRenderSurveyAsync(VV, XV)) && void 0 !== PV ? PV : Promise.resolve({
            visible: !1,
            disabledReason: dc
          })
        }
        _validateIdentifyId(VV) {
          return !VV || OP(VV) ? (oI.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === VV ? (oI.critical(`The string "${VV}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(VV.toLowerCase()) && !["undefined", "null"].includes(VV.toLowerCase()) || (oI.critical(`The string "${VV}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(VV, XV, PV) {
          if (!this.__loaded || !this.persistence) return oI.uninitializedWarning("posthog.identify");
          if (rP(VV) && (VV = VV.toString(), oI.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(VV)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const tV = this.get_distinct_id(),
            pV = this.persistence.syncCookieProperties() && this.get_distinct_id() !== tV,
            fV = this._processCookieIdentityChange(!1),
            IV = this.persistence._beginCookieSyncSuppression();
          let SV = !1;
          try {
            const tV = this.get_distinct_id();
            this.register({
              $user_id: VV
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: tV
            }, ""), VV !== tV && VV !== this.get_property("__alias") && (this.unregister(FV), this.register({
              distinct_id: VV
            }));
            const IV = (this.persistence.get_property("$user_state") || "anonymous") === hX,
              jV = VV !== tV,
              ZV = !jV && IV;
            if (jV && IV) {
              var gV;
              const pV = this.config.reuseAnonymousId ? {
                distinct_id: VV
              } : {
                distinct_id: VV,
                $anon_distinct_id: tV
              };
              this.persistence.set_property(eX, qX), this.setPersonPropertiesForFlags({
                $set: XV || {},
                $set_once: PV || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", pV, {
                $set: XV || {},
                $set_once: PV || {}
              }) && (this._cachedPersonProperties = Sc(VV, XV, PV)), null === (gV = this.featureFlags) || void 0 === gV || gV.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : tV)
            } else if (ZV) {
              this.persistence.set_property(eX, qX);
              const tV = XV || {},
                pV = PV || {};
              this.setPersonPropertiesForFlags({
                $set: tV,
                $set_once: pV
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: tV,
                $set_once: pV
              }) && (this._cachedPersonProperties = Sc(VV, XV, PV))
            } else(XV || PV) && this.setPersonProperties(XV, PV);
            jV || pV || fV ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(wV)) : ZV && (XV || PV) && this.reloadFeatureFlags(), SV = !0
          } finally {
            IV && this.persistence._endCookieSyncSuppression(SV)
          }
        }
        setPersonProperties(VV, XV) {
          if (!VV && !XV) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const PV = Sc(this.get_distinct_id(), VV, XV);
          this._cachedPersonProperties !== PV ? (this.setPersonPropertiesForFlags({
            $set: VV || {},
            $set_once: XV || {}
          }, !0), this.capture("$set", {
            $set: VV || {},
            $set_once: XV || {}
          }) && (this._cachedPersonProperties = PV)) : oI.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(VV) {
          var XV;
          const PV = (sP(VV) ? VV : [VV]).filter((VV => EP(VV) && VV.length > 0));
          0 !== PV.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (XV = this.featureFlags) || void 0 === XV || XV.unsetPersonPropertiesForFlags(PV, !0), this.capture("$set", {
            $unset: PV
          }), this._cachedPersonProperties = null)
        }
        group(VV, XV, PV) {
          var tV;
          if (!VV || !XV) return void oI.error("posthog.group requires a group type and group key");
          null === (tV = this.persistence) || void 0 === tV || tV.syncCookieProperties(), this._processCookieIdentityChange();
          const pV = this.getGroups(),
            fV = pV[VV] !== XV;
          if (fV && this.resetGroupPropertiesForFlags(VV), this.register({
              $groups: sp(sp({}, pV), {}, {
                [VV]: XV
              })
            }), (fV || PV) && this._hasPersonProcessing()) {
            const tV = {
              $group_type: VV,
              $group_key: XV
            };
            PV && (tV.$group_set = PV), this.capture(AX, tV)
          }
          PV && this.setGroupPropertiesForFlags({
            [VV]: PV
          }), fV && !PV && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(VV) {
          let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var PV;
          null === (PV = this.featureFlags) || void 0 === PV || PV.setPersonPropertiesForFlags(VV, XV)
        }
        resetPersonPropertiesForFlags() {
          let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var XV;
          null === (XV = this.featureFlags) || void 0 === XV || XV.resetPersonPropertiesForFlags(VV)
        }
        setGroupPropertiesForFlags(VV) {
          let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var PV;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (PV = this.featureFlags) || void 0 === PV || PV.setGroupPropertiesForFlags(VV, XV))
        }
        resetGroupPropertiesForFlags(VV) {
          var XV;
          null === (XV = this.featureFlags) || void 0 === XV || XV.resetGroupPropertiesForFlags(VV)
        }
        reset(VV) {
          const XV = dP(VV) ? VV : null == VV ? void 0 : VV.resetDeviceID,
            PV = dP(VV) || null == VV ? void 0 : VV.bootstrap;
          this._reset(XV, !1, PV)
        }
        _reset(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            PV = arguments.length > 2 ? arguments[2] : void 0;
          var tV, pV, fV, IV, SV, gV;
          if (oI.info("reset"), !this.__loaded) return oI.uninitializedWarning("posthog.reset");
          const jV = null == PV ? void 0 : PV.sessionID;
          this.config.bootstrap = PV || (null === (tV = this._originalUserConfig) || void 0 === tV ? void 0 : tV.bootstrap) || {}, null === (pV = this.featureFlags) || void 0 === pV || null === (fV = pV.updateConfig) || void 0 === fV || fV.call(pV, this.config, this._shouldDisableFlags());
          const ZV = this.get_property(EV),
            cV = this.get_property(OV),
            bV = this.get_property(JV);
          null === (IV = this.sessionRecording) || void 0 === IV || IV.flushBeforeIdentityReset();
          const kV = this.is_capturing();
          XV || this.consent.reset(), XV || !kV || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const LV = null === (SV = this.persistence) || void 0 === SV || null === (gV = SV._beginCookieSyncSuppression) || void 0 === gV ? void 0 : gV.call(SV),
            TV = this._isConsentTransition;
          this._isConsentTransition = TV || XV;
          let wV = !1;
          try {
            var nV, eV, sV, YV, UV, CV, lV, FV, KV, rV, WV, dV, aV;
            if (null === (nV = this.persistence) || void 0 === nV || nV.clear(), null === (eV = this.sessionPersistence) || void 0 === eV || eV.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), lP(bV) || null === (rV = this.persistence) || void 0 === rV || rV.register({
                $session_recording_remote_config: bV
              }), null === (sV = this.surveys) || void 0 === sV || sV.reset(), null === (YV = this.featureFlags) || void 0 === YV || YV.reset(), null === (UV = this.conversations) || void 0 === UV || UV.reset(), null === (CV = this.logs) || void 0 === CV || CV.reset(), null === (lV = this.metrics) || void 0 === lV || lV.reset(), null === (FV = this.persistence) || void 0 === FV || FV.set_property("$user_state", "anonymous"), null === (KV = this.sessionManager) || void 0 === KV || KV.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: OX,
              $device_id: null
            }, "");
            else {
              const XV = this.config.get_device_id(IS());
              this.register_once({
                distinct_id: XV,
                $device_id: VV ? XV : ZV
              }, ""), VV || lP(cV) || this.register({
                [OV]: cV
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), PV && (PV.distinctID && !this._inCookielessMode() && (null === (aV = this.persistence) || void 0 === aV || aV.set_property("$user_state", PV.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: PV.distinctID
              })), null === (WV = this.featureFlags) || void 0 === WV || WV.initialize(), !KP(jV) && !(null === (dV = this.sessionManager) || void 0 === dV ? void 0 : dV.setBootstrapSessionId(jV, !0)))) {
              const VV = sp({}, PV);
              delete VV.sessionID, this.config.bootstrap = VV
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, wV = !0
          } finally {
            var iV, zV;
            this._isConsentTransition = TV, LV && (null === (iV = this.persistence) || void 0 === iV || null === (zV = iV._endCookieSyncSuppression) || void 0 === zV || zV.call(iV, wV))
          }
          this.reloadFeatureFlags()
        }
        shutdown(VV) {
          var XV = this;
          return GP((function*() {
            if (!XV.__loaded) return void oI.uninitializedWarning("posthog.shutdown");
            XV._isShutdown = !0, clearTimeout(XV._extensionInitTimeout), XV._extensionInitTimeout = void 0;
            const VV = XV._featureFlagsReloadingUnsubscribe;
            XV._featureFlagsReloadingUnsubscribe = void 0;
            for (const PV of [() => {
                var VV;
                return null === (VV = XV.sessionRecording) || void 0 === VV ? void 0 : VV.dispose()
              }, () => {
                var VV;
                return null === (VV = XV.logs) || void 0 === VV ? void 0 : VV.flushLogs("sendBeacon")
              }, () => {
                var VV;
                return null === (VV = XV.metrics) || void 0 === VV ? void 0 : VV.flush("sendBeacon")
              }, () => {
                var VV;
                return null === (VV = XV.metrics) || void 0 === VV ? void 0 : VV.dispose()
              }, () => {
                var VV;
                return null === (VV = XV.logs) || void 0 === VV ? void 0 : VV.dispose()
              }, () => {
                var VV;
                return null === (VV = XV.surveys) || void 0 === VV ? void 0 : VV.dispose()
              }, () => {
                var VV;
                return null === (VV = XV.autocapture) || void 0 === VV ? void 0 : VV.dispose()
              }, () => null == VV ? void 0 : VV(), () => {
                var VV;
                return null === (VV = XV._requestQueue) || void 0 === VV ? void 0 : VV.unload()
              }, () => {
                var VV;
                return null === (VV = XV._retryQueue) || void 0 === VV ? void 0 : VV.unload()
              }, () => {
                var VV;
                return null === (VV = XV.featureFlags) || void 0 === VV ? void 0 : VV.destroy()
              }, () => {
                var VV;
                return null === (VV = XV.persistence) || void 0 === VV ? void 0 : VV.destroy()
              }, () => {
                var VV;
                return null === (VV = XV.sessionPersistence) || void 0 === VV ? void 0 : VV.destroy()
              }]) try {
              const VV = PV();
              VV && YP(VV.then) && VV.then(void 0, (VV => {
                oI.error("Error during shutdown", VV)
              }))
            } catch (VV) {
              oI.error("Error during shutdown", VV)
            }
          }))()
        }
        setIdentity(VV, XV) {
          var PV;
          delete this.config.identity_claims, this.config.identity_distinct_id = VV, this.config.identity_hash = XV, this.alias(VV), null === (PV = this.conversations) || void 0 === PV || PV._onIdentityChanged()
        }
        clearIdentity() {
          var VV;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (VV = this.conversations) || void 0 === VV || VV._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var VV, XV;
          return null !== (VV = null === (XV = this.sessionManager) || void 0 === XV ? void 0 : XV.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== VV ? VV : ""
        }
        get_session_replay_url(VV) {
          if (!this.sessionManager) return "";
          const {
            sessionId: XV,
            sessionStartTimestamp: PV
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let tV = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${XV}`);
          if ((null == VV ? void 0 : VV.withTimestamp) && PV) {
            var pV;
            const XV = null !== (pV = VV.timestampLookBack) && void 0 !== pV ? pV : 10;
            if (!PV) return tV;
            tV += `?t=${Math.max(Math.floor(((new Date).getTime()-PV)/1e3)-XV,0)}`
          }
          return tV
        }
        alias(VV, XV) {
          return VV === this.get_property("$people_distinct_id") ? (oI.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (lP(XV) && (XV = this.get_distinct_id()), VV !== XV ? (this._register_single(FV, VV), this.capture("$create_alias", {
            alias: VV,
            distinct_id: XV
          })) : (oI.warn("alias matches current distinct_id - skipping api call."), this.identify(VV), -1)) : void 0
        }
        set_config(VV) {
          const XV = sp({}, this.config);
          if (UP(VV)) {
            var PV, tV, pV, IV, SV, gV, jV, ZV, cV, bV, kV, LV, TV, wV;
            JI(this.config, Nc(VV));
            const UV = this._is_persistence_disabled();
            if (this.persistence) {
              const VV = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var nV, eV;
              if (VV && this.sessionPersistence !== this.persistence && (null === (nV = this.sessionPersistence) || void 0 === nV || nV.remove(), null === (eV = this.sessionPersistence) || void 0 === eV || eV.destroy()), this.persistence.update_config(this.config, XV, UV), VV) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new ej(sp(sp({}, this.config), {}, {
                persistence: "sessionStorage"
              }), UV, !1);
              else {
                var sV;
                null === (sV = this.sessionPersistence) || void 0 === sV || sV.update_config(sp(sp({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), sp(sp({}, XV), {}, {
                  persistence: "sessionStorage"
                }), UV)
              }
            }
            const CV = this._checkLocalStorageForDebug(this.config.debug);
            var YV;
            dP(CV) && (this.config.debug = CV), dP(this.config.debug) && (this.config.debug ? (fV.DEBUG = !0, kS._is_supported() && kS._set("ph_debug", !0), oI.info("set_config", {
              config: VV,
              oldConfig: XV,
              newConfig: sp({}, this.config)
            })) : (fV.DEBUG = !1, kS._is_supported() && kS._remove("ph_debug"))), null === (PV = this.featureFlags) || void 0 === PV || null === (tV = PV.updateConfig) || void 0 === tV || tV.call(PV, this.config, this._shouldDisableFlags()), null === (pV = this.exceptionObserver) || void 0 === pV || pV.onConfigChange(), null === (IV = this.exceptions) || void 0 === IV || IV.onConfigChange(), null === (SV = this.metrics) || void 0 === SV || SV.onConfigChange(), null === (gV = this.webMCP) || void 0 === gV || gV.startIfEnabled(), null === (jV = this.sessionRecording) || void 0 === jV || jV.startIfEnabledOrStop(), null === (ZV = this.tracingHeaders) || void 0 === ZV || ZV.startIfEnabledOrStop(), null === (cV = this.autocapture) || void 0 === cV || cV.startIfEnabled(), null === (bV = this.heatmaps) || void 0 === bV || bV.startIfEnabled(), ("capture_pageview" in VV || "disable_capture_url_hashes" in VV) && (null === (YV = this.historyAutocapture) || void 0 === YV || YV.startIfEnabledOrStop()), null === (kV = this.exceptionObserver) || void 0 === kV || kV.startIfEnabledOrStop(), null === (LV = this.deadClicksAutocapture) || void 0 === LV || LV.startIfEnabledOrStop(), null === (TV = this.surveys) || void 0 === TV || TV.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (wV = this.externalIntegrations) || void 0 === wV || wV.startIfEnabledOrStop(), !XV.segment && this.config.segment && this.persistence && Fg(this, rc, !1)
          }
        }
        _overrideSDKInfo(VV, XV) {
          fV.LIB_NAME = VV, fV.LIB_VERSION = XV
        }
        startSessionRecording(VV) {
          const XV = !0 === VV,
            PV = {
              sampling: XV || !!(null == VV ? void 0 : VV.sampling),
              linked_flag: XV || !!(null == VV ? void 0 : VV.linked_flag),
              url_trigger: XV || !!(null == VV ? void 0 : VV.url_trigger),
              event_trigger: XV || !!(null == VV ? void 0 : VV.event_trigger)
            };
          var tV, pV, fV, IV, SV;
          Object.values(PV).some(Boolean) && (null === (tV = this.sessionManager) || void 0 === tV || tV.checkAndGetSessionAndWindowId(), PV.sampling && (null === (pV = this.sessionRecording) || void 0 === pV || pV.overrideSampling()), PV.linked_flag && (null === (fV = this.sessionRecording) || void 0 === fV || fV.overrideLinkedFlag()), PV.url_trigger && (null === (IV = this.sessionRecording) || void 0 === IV || IV.overrideTrigger("url")), PV.event_trigger && (null === (SV = this.sessionRecording) || void 0 === SV || SV.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var VV;
          return !!(null === (VV = this.sessionRecording) || void 0 === VV ? void 0 : VV.started)
        }
        captureException(VV, XV) {
          try {
            if (!this.exceptions) return;
            const PV = this.exceptions.buildProperties(VV, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(sp(sp({}, PV), XV))
          } catch (VV) {
            return
          }
        }
        addExceptionStep(VV, XV) {
          var PV;
          null === (PV = this.exceptions) || void 0 === PV || PV.addExceptionStep(VV, XV)
        }
        captureLog(VV) {
          var XV;
          null === (XV = this.logs) || void 0 === XV || XV.captureLog(VV)
        }
        get logger() {
          var XV, PV;
          return null !== (XV = null === (PV = this.logs) || void 0 === PV ? void 0 : PV.logger) && void 0 !== XV ? XV : VV._noopLogger
        }
        startExceptionAutocapture(VV) {
          this.set_config({
            capture_exceptions: null == VV || VV
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(VV) {
          var XV, PV;
          return null !== (XV = null === (PV = this.toolbar) || void 0 === PV ? void 0 : PV.loadToolbar(VV)) && void 0 !== XV && XV
        }
        get_property(VV) {
          var XV;
          return null === (XV = this.persistence) || void 0 === XV ? void 0 : XV.props[VV]
        }
        getSessionProperty(VV) {
          var XV;
          return null === (XV = this.sessionPersistence) || void 0 === XV ? void 0 : XV.props[VV]
        }
        toString() {
          var VV;
          let XV = null !== (VV = this.config.name) && void 0 !== VV ? VV : hc;
          return XV !== hc && (XV = "posthog." + XV), XV
        }
        _isIdentified() {
          var VV, XV;
          return "identified" === (null === (VV = this.persistence) || void 0 === VV ? void 0 : VV.get_property("$user_state")) || "identified" === (null === (XV = this.sessionPersistence) || void 0 === XV ? void 0 : XV.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var VV, XV;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && CP(this.getGroups()) && !(null === (VV = this.persistence) || void 0 === VV || null === (VV = VV.props) || void 0 === VV ? void 0 : VV.__alias) && !(null === (XV = this.persistence) || void 0 === XV || null === (XV = XV.props) || void 0 === XV ? void 0 : XV.$epp))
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
        _requirePersonProcessing(VV) {
          return "never" === this.config.person_profiles ? (oI.error(VV + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(EX, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const VV = this.consent.isOptedOut();
          return this.config.disable_persistence || VV && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var VV, XV;
          const PV = this._is_persistence_disabled();
          var tV, pV, fV;
          return this.is_capturing() || null === (tV = this.logs) || void 0 === tV || tV._onOptOut(), (null === (VV = this.persistence) || void 0 === VV ? void 0 : VV._disabled) !== PV && (null === (pV = this.persistence) || void 0 === pV || pV.set_disabled(PV)), (null === (XV = this.sessionPersistence) || void 0 === XV ? void 0 : XV._disabled) !== PV && (null === (fV = this.sessionPersistence) || void 0 === fV || fV.set_disabled(PV)), this._persistSessionRegisteredPropKeys(), PV
        }
        opt_in_capturing(XV) {
          var PV;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var tV, pV, fV, IV, SV, gV;
              null === (tV = this.sessionRecording) || void 0 === tV || tV.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (pV = this.sessionManager) || void 0 === pV || pV.destroy(), null === (fV = this.pageViewManager) || void 0 === fV || fV.destroy(), this.sessionManager = new HZ(this), this.pageViewManager = new dg(this), this.persistence && (this.sessionPropsManager = new MZ(this, this.sessionManager, this.persistence));
              const XV = null !== (IV = null === (SV = this.config.__extensionClasses) || void 0 === SV ? void 0 : SV.sessionRecording) && void 0 !== IV ? IV : null === (gV = VV.__defaultExtensionClasses) || void 0 === gV ? void 0 : gV.sessionRecording;
              var jV, ZV;
              XV && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new XV(this)), this._lastRemoteConfig && (null === (jV = this.sessionRecording) || void 0 === jV || null === (ZV = jV.onRemoteConfig) || void 0 === ZV || ZV.call(jV, this._lastRemoteConfig)))
            }
            var cV, bV;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (PV = this.sessionRecording) || void 0 === PV || PV.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (cV = this.surveys) || void 0 === cV || cV.loadIfEnabled()), (lP(null == XV ? void 0 : XV.captureEventName) || (null == XV ? void 0 : XV.captureEventName)) && this.capture(null !== (bV = null == XV ? void 0 : XV.captureEventName) && void 0 !== bV ? bV : "$opt_in", null == XV ? void 0 : XV.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else oI.warn(Wc)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : oI.warn(Wc)
        }
        _enterCookielessMode() {
          var VV, XV;
          const PV = this.sessionRecording;
          null == PV || PV.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: OX,
            $device_id: null
          }), this._removeExtension(PV), this.sessionRecording = void 0, null === (VV = this.sessionManager) || void 0 === VV || VV.destroy(), null === (XV = this.pageViewManager) || void 0 === XV || XV.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const VV = this.consent.consent;
          return 1 === VV ? "granted" : 0 === VV ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return HX ? mZ(HX, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          mX && ("visible" === mX.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(NX, {
            title: mX.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (mX.removeEventListener(UV, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), HI(mX, UV, this._visibilityStateListener)))
        }
        debug(VV) {
          !1 === VV ? (null == yX || yX.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == yX || yX.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const VV = this._originalUserConfig || {};
          return "advanced_disable_flags" in VV ? !!VV.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (oI.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(VV, XV, PV, tV, pV) {
            const fV = XV in VV && !KP(VV[XV]),
              IV = PV in VV && !KP(VV[PV]);
            return fV ? VV[XV] : !!IV && (pV && pV.warn(`Config field '${PV}' is deprecated. Please use '${XV}' instead. The old field will be removed in a future major version.`), VV[PV])
          }(VV, "advanced_disable_flags", "advanced_disable_decide", 0, oI)
        }
        _runBeforeSend(VV) {
          var XV;
          if (KP(this.config.before_send)) return VV;
          const PV = Object.keys(null !== (XV = VV.properties) && void 0 !== XV ? XV : {}).filter(iP),
            tV = sP(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let pV = VV;
          for (const fV of tV) try {
            if (pV = fV(pV), KP(pV)) {
              const XV = `Event '${VV.event}' was rejected in beforeSend function`;
              return aP(VV.event) ? oI.warn(`${XV}. This can cause unexpected behavior.`) : oI.info(XV), null
            }
            pV.properties && !CP(pV.properties) || oI.warn(`Event '${VV.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (XV) {
            return oI.error(`Error in beforeSend function for event '${VV.event}':`, XV), null
          }
          for (const fV of PV)
            if (pV.properties && KP(pV.properties[fV])) return oI.warn(`Event '${VV.event}' had its '${fV}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return pV
        }
        getPageViewId() {
          var VV;
          return null === (VV = this.pageViewManager._currentPageview) || void 0 === VV ? void 0 : VV.pageViewId
        }
        captureTraceFeedback(VV, XV) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(VV),
            $ai_feedback_text: XV
          })
        }
        captureTraceMetric(VV, XV, PV) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(VV),
            $ai_metric_name: XV,
            $ai_metric_value: String(PV)
          })
        }
        _checkLocalStorageForDebug(VV) {
          const XV = dP(VV) && !VV,
            PV = kS._is_supported() && "true" === kS._get("ph_debug");
          return !XV && (!!PV || VV)
        }
      };
    Mc.__defaultExtensionClasses = {}, Mc._noopLogger = (() => {
        const VV = () => {};
        return {
          trace: VV,
          debug: VV,
          info: VV,
          warn: VV,
          error: VV,
          fatal: VV
        }
      })(),
      function(VV, XV) {
        for (let PV = 0; XV.length > PV; PV++) VV.prototype[XV[PV]] = RI(VV.prototype[XV[PV]])
      }(Mc, ["identify"]);
    var Ac = class {
      constructor(VV) {
        this.disabled = !1 === VV;
        const XV = UP(VV) ? VV : {};
        this.thresholdPx = XV.threshold_px || 30, this.timeoutMs = XV.timeout_ms || 1e3, this.clickCount = XV.click_count || 3, this.clicks = []
      }
      isRageClick(VV, XV, PV) {
        if (this.disabled) return !1;
        const tV = this.clicks[this.clicks.length - 1];
        if (tV && Math.abs(VV - tV.x) + Math.abs(XV - tV.y) < this.thresholdPx && this.timeoutMs > PV - tV.timestamp) {
          if (this.clicks.push({
              x: VV,
              y: XV,
              timestamp: PV
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: VV,
          y: XV,
          timestamp: PV
        }];
        return !1
      }
    };
    const yc = "$copy_autocapture",
      xc = hI("[AutoCapture]");

    function Hc(VV, XV) {
      return XV.length > VV ? XV.slice(0, VV) + "..." : XV
    }

    function mc(VV) {
      if (VV.previousElementSibling) return VV.previousElementSibling;
      let XV = VV;
      do {
        XV = XV.previousSibling
      } while (XV && !aS(XV));
      return XV
    }
    var Vb = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(VV) {
          var XV;
          if (!Sg(VV)) return !0;
          const PV = null !== (XV = this._refreshConfig().css_selector_ignorelist) && void 0 !== XV ? XV : RS,
            tV = new Set;
          let pV = VV;
          for (; pV;) {
            if (tV.size >= 1e3 || tV.has(pV)) return !0;
            tV.add(pV);
            const VV = pV,
              XV = BS(VV);
            if (bP(XV, "ph-no-capture") || bP(XV, "ph-sensitive") || gg(VV) || PV.some((XV => GS(VV, XV)))) return !0;
            const fV = pV.parentNode;
            pV = uS(fV) ? fV.host : fV && aS(fV) ? fV : null
          }
          return !1
        }
        _trackPointer(VV) {
          if (!this.isEnabled || "pointercancel" === VV.type) return void this._clearPointer();
          if ("pointerdown" === VV.type) {
            this._clearPointer();
            const PV = hS(VV);
            var XV;
            return void(VV.isPrimary && 0 === VV.button && !VV.ctrlKey && PV && aS(PV) && (this._pointerDown = {
              target: PV,
              excluded: this._isExcludedPointerTarget(PV),
              id: VV.pointerId,
              x: VV.clientX,
              y: VV.clientY,
              released: !1,
              distinctId: null === (XV = this._client) || void 0 === XV ? void 0 : XV.distinctId
            }))
          }
          const PV = this._pointerDown;
          PV && (VV.pointerId !== PV.id || Math.abs(VV.clientX - PV.x) > 5 || Math.abs(VV.clientY - PV.y) > 5 ? this._clearPointer() : "pointerup" === VV.type && (PV.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(VV) {
          var XV;
          const PV = this._pointerDown;
          this._clearPointer();
          const tV = hS(VV);
          if ((null == PV ? void 0 : PV.released) && PV.target.isConnected && PV.distinctId === (null === (XV = this._client) || void 0 === XV ? void 0 : XV.distinctId) && VV.pointerId === PV.id && (VV.detail > 0 || "touch" === VV.pointerType || "pen" === VV.pointerType) && 0 === VV.button && 5 >= Math.abs(VV.clientX - PV.x) && 5 >= Math.abs(VV.clientY - PV.y) && tV && (iS(tV, "html") || iS(tV, "body"))) {
            var pV;
            if (PV.excluded) return null;
            const VV = null !== (pV = this._refreshConfig().css_selector_ignorelist) && void 0 !== pV ? pV : RS;
            return [tV, null == mX ? void 0 : mX.documentElement, null == mX ? void 0 : mX.body].some((XV => {
              if (!XV) return !1;
              const PV = BS(XV);
              return bP(PV, "ph-no-capture") || bP(PV, "ph-sensitive") || !Sg(XV) || gg(XV) || VV.some((VV => GS(XV, VV)))
            })) ? null : PV.target
          }
        }
        constructor(VV) {
          this._configSource = VV, this.name = Yc, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new Ac(this._config.rageclick), this._elementSelectors = null
        }
        setup(VV) {
          this._compileUrlPatterns(), this._client = VV;
          const XV = VV.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? XV.dispose() : (this._remoteConfigSubscription = XV, this.startIfEnabled())
        }
        dispose() {
          var VV;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (VV = this._remoteConfigSubscription) || void 0 === VV || VV.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var VV, XV;
          return this._refreshConfig(), this._config.url_allowlist = null === (VV = this._config.url_allowlist) || void 0 === VV ? void 0 : VV.map((VV => new RegExp(VV))), this._config.url_ignorelist = null === (XV = this._config.url_ignorelist) || void 0 === XV ? void 0 : XV.map((VV => new RegExp(VV))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void xc.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!yX || !mX) return;
          const VV = this._domEventHandler = VV => {
            VV = VV || (null == yX ? void 0 : yX.event);
            try {
              if ("blur" === VV.type) return void this._clearPointer();
              if (0 === VV.type.indexOf("pointer")) return void this._trackPointer(VV);
              const XV = "click" === VV.type ? this._recoverClickTarget(VV) : void 0;
              if (FP(XV)) return;
              this._captureEvent(VV, "$autocapture", XV)
            } catch (VV) {
              xc.error("Failed to capture event", VV)
            }
          };
          if (HI(yX, "blur", VV), HI(mX, "submit", VV, {
              capture: !0
            }), HI(mX, "change", VV, {
              capture: !0
            }), HI(mX, "click", VV, {
              capture: !0
            }), GI(["pointerdown", "pointermove", "pointerup", "pointercancel"], (XV => {
              HI(mX, XV, VV, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const VV = this._copiedTextHandler = VV => {
              VV = VV || (null == yX ? void 0 : yX.event);
              try {
                this._captureEvent(VV, yc)
              } catch (VV) {
                xc.error("Failed to capture clipboard event", VV)
              }
            };
            HI(mX, "copy", VV, {
              capture: !0
            }), HI(mX, "cut", VV, {
              capture: !0
            }), HI(mX, "paste", VV, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == yX || yX.removeEventListener("blur", this._domEventHandler), GI(["pointerdown", "pointermove", "pointerup", "pointercancel"], (VV => {
            null == mX || mX.removeEventListener(VV, this._domEventHandler, !0)
          })), null == mX || mX.removeEventListener("submit", this._domEventHandler, !0), null == mX || mX.removeEventListener("change", this._domEventHandler, !0), null == mX || mX.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == mX || mX.removeEventListener("copy", this._copiedTextHandler, !0), null == mX || mX.removeEventListener("cut", this._copiedTextHandler, !0), null == mX || mX.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(VV) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !VV.ok) return void this.startIfEnabled();
          const XV = VV.config;
          XV.elementsChainAsString && (this._elementsChainAsString = XV.elementsChainAsString);
          const PV = XV.autocapture_opt_out;
          var tV;
          dP(PV) && (null === (tV = this._client) || void 0 === tV || tV.kv.set("$autocapture_disabled_server_side", PV), this._isDisabledServerSide = PV), this.startIfEnabled()
        }
        setElementSelectors(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          VV.size ? this._elementSelectorsByOwner.set(XV, new Set(VV)) : this._elementSelectorsByOwner.delete(XV);
          const PV = new Set;
          this._elementSelectorsByOwner.forEach((VV => {
            VV.forEach((VV => PV.add(VV)))
          })), this._elementSelectors = PV
        }
        getElementSelectors(VV, XV) {
          var PV;
          const tV = [];
          return null === (PV = this._elementSelectors) || void 0 === PV || PV.forEach((PV => {
            const pV = null == mX ? void 0 : mX.querySelectorAll(PV);
            null == pV || pV.forEach((pV => {
              VV !== pV && XV !== pV || bP(tV, PV) || tV.push(PV)
            }))
          })), tV
        }
        get isEnabled() {
          var VV, XV;
          if (this._disposed) return !1;
          const PV = null === (VV = this._client) || void 0 === VV ? void 0 : VV.kv.get(zV),
            tV = this._isDisabledServerSide,
            pV = this._refreshConfig();
          if (!pV.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const fV = pV.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (FP(tV) && !dP(PV) && !fV) return !1;
          const IV = null !== (XV = this._isDisabledServerSide) && void 0 !== XV ? XV : !!PV;
          return !!pV.enabled && !IV
        }
        _captureEvent(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            PV = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let tV = PV || hS(VV);
          zS(tV) && (tV = tV.parentNode || null);
          const pV = this._compileUrlPatterns();
          var fV;
          "$autocapture" === XV && "click" === VV.type && VV instanceof MouseEvent && pV.rageclick && (null === (fV = this.rageclicks) || void 0 === fV ? void 0 : fV.isRageClick(VV.clientX, VV.clientY, VV.timeStamp || (new Date).getTime())) && pg(tV, pV.rageclick) && this._captureEvent(VV, "$rageclick", PV);
          const IV = XV === yc,
            SV = IV ? sp(sp({}, pV), {}, {
              dom_event_allowlist: void 0
            }) : pV;
          if (tV && function(VV, XV, PV, tV, pV, fV) {
              var IV;
              if (!yX || fg(VV)) return !1;
              if ((null == PV ? void 0 : PV.url_allowlist) && !DS(PV.url_allowlist, fV)) return !1;
              if ((null == PV ? void 0 : PV.url_ignorelist) && DS(PV.url_ignorelist, fV)) return !1;
              if (null == PV ? void 0 : PV.dom_event_allowlist) {
                const VV = PV.dom_event_allowlist;
                if (VV && !VV.some((VV => XV.type === VV))) return !1
              }
              const {
                parentIsUsefulElement: SV,
                targetElementList: gV
              } = Ig(VV, tV);
              if (! function(VV, XV) {
                  const PV = null == XV ? void 0 : XV.element_allowlist;
                  if (lP(PV)) return !0;
                  for (const tV of VV)
                    if (PV.some((VV => tV.tagName.toLowerCase() === VV))) return !0;
                  return !1
                }(gV, PV)) return !1;
              if (!JS(gV, null == PV ? void 0 : PV.css_selector_allowlist)) return !1;
              if (JS(gV, null !== (IV = null == PV ? void 0 : PV.css_selector_ignorelist) && void 0 !== IV ? IV : RS)) return !1;
              try {
                const PV = yX.getComputedStyle(VV);
                if (PV && "pointer" === PV.getPropertyValue("cursor") && "click" === XV.type) return !0
              } catch (VV) {}
              const jV = VV.tagName.toLowerCase();
              switch (jV) {
                case "html":
                  return !1;
                case "form":
                  return (pV || ["submit"]).indexOf(XV.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (pV || ["change", "click"]).indexOf(XV.type) >= 0;
                default:
                  return SV ? (pV || ["click"]).indexOf(XV.type) >= 0 : (pV || ["click"]).indexOf(XV.type) >= 0 && (qS.indexOf(jV) > -1 || "true" === VV.getAttribute("contenteditable"))
              }
            }(tV, VV, SV, IV, IV ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: pV.getCurrentUrl
              }
            })) {
            var gV;
            const {
              props: PV,
              explicitNoCapture: fV,
              target: IV
            } = function(VV, XV) {
              let {
                e: PV,
                maskAllElementAttributes: tV,
                maskAllText: pV,
                elementAttributeIgnoreList: fV,
                elementsChainAsString: IV,
                disableCaptureUrlHashes: SV
              } = XV;
              var gV, jV;
              if (!aS(VV)) return {
                props: {}
              };
              const ZV = [VV],
                cV = new Set([VV]);
              let bV = VV;
              for (; bV.parentNode && !iS(bV, "body") && 1e3 > ZV.length;)
                if (uS(bV.parentNode)) {
                  const VV = bV.parentNode.host;
                  if (cV.has(VV)) break;
                  cV.add(VV), ZV.push(VV), bV = VV
                } else {
                  if (!aS(bV.parentNode)) break;
                  if (cV.has(bV.parentNode)) break;
                  cV.add(bV.parentNode), ZV.push(bV.parentNode), bV = bV.parentNode
                } const kV = "click" === PV.type && "http://www.w3.org/2000/svg" === VV.namespaceURI ? ZV.findIndex((VV => iS(VV, "button") || iS(VV, "a"))) : -1;
              kV > 0 && (pV = pV || ZV.slice(0, kV + 1).some((VV => !Sg(VV) || gg(VV))));
              const LV = [],
                TV = {};
              let wV, nV = !1,
                eV = !1;
              if (GI(ZV, (VV => {
                  const XV = Sg(VV);
                  if (iS(VV, "a") && !tV && !(null == fV ? void 0 : fV.includes("href"))) {
                    const PV = VV.getAttribute("href");
                    nV = !!(XV && PV && wg(PV)) && (SV ? cp(PV) : PV)
                  }
                  bP(BS(VV), "ph-no-capture") && (eV = !0), LV.push(function(VV, XV, PV, tV) {
                    let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const fV = VV.tagName.toLowerCase(),
                      IV = {
                        tag_name: fV
                      };
                    qS.indexOf(fV) > -1 && !PV && (IV.$el_text = "a" === fV.toLowerCase() || "button" === fV.toLowerCase() ? Hc(1024, ng(VV)) : Hc(1024, oS(VV)));
                    const SV = BS(VV);
                    XV || (null == tV ? void 0 : tV.includes("class")) || 0 >= SV.length || (IV.classes = SV.filter((function(VV) {
                      return "" !== VV
                    }))), GI(VV.attributes, (function(PV) {
                      var fV;
                      if ((!gg(VV) || -1 !== ["name", "id", "class", "aria-label"].indexOf(PV.name)) && !(null == tV ? void 0 : tV.includes(PV.name)) && !XV && wg(PV.value) && (!EP(fV = PV.name) || "_ngcontent" !== fV.substring(0, 10) && "_nghost" !== fV.substring(0, 7))) {
                        let VV = PV.value;
                        "class" === PV.name && (VV = vS(VV).join(" ")), IV["attr__" + PV.name] = Hc(1024, "href" === PV.name && pV ? cp(VV) : VV)
                      }
                    }));
                    let gV = 1,
                      jV = 1,
                      ZV = VV;
                    for (; ZV = mc(ZV);) gV++, ZV.tagName === VV.tagName && jV++;
                    return IV.nth_child = gV, IV.nth_of_type = jV, IV
                  }(VV, tV, pV, fV, SV)), GI(function(VV) {
                    if (!Sg(VV)) return {};
                    const XV = {};
                    return GI(VV.attributes, (function(VV) {
                      if (VV.name && 0 === VV.name.indexOf("data-ph-capture-attribute")) {
                        const PV = VV.name.replace("data-ph-capture-attribute-", ""),
                          tV = VV.value;
                        PV && tV && wg(tV) && (XV[PV] = tV)
                      }
                    })), XV
                  }(VV), ((VV, XV) => {
                    ({}).hasOwnProperty.call(TV, XV) || (TV[XV] = VV)
                  }))
                })), eV) return {
                props: {},
                explicitNoCapture: eV
              };
              if (kV > 0 && (VV = ZV[kV], LV.splice(0, kV)), pV || (LV[0].$el_text = iS(VV, "a") || iS(VV, "button") ? ng(VV) : oS(VV)), nV) {
                var sV, YV;
                LV[0].attr__href = nV;
                const VV = null === (sV = hg(nV)) || void 0 === sV ? void 0 : sV.host,
                  XV = null == yX || null === (YV = yX.location) || void 0 === YV ? void 0 : YV.host;
                VV && XV && VV !== XV && (wV = nV)
              }
              return {
                props: JI((CV = PV.type, {
                  $event_type: CV,
                  $ce_version: 1
                }), IV ? {} : {
                  $elements: LV
                }, {
                  $elements_chain: (UV = LV, sP(UV) ? function(VV) {
                    return VV.map((VV => {
                      var XV, PV;
                      let tV = "";
                      if (VV.tag_name && (tV += VV.tag_name), VV.attr_class) {
                        VV.attr_class.sort();
                        for (const XV of VV.attr_class) tV += `.${XV.replace(/"/g,"")}`
                      }
                      const pV = sp(sp(sp(sp({}, VV.text ? {
                          text: VV.text
                        } : {}), {}, {
                          "nth-child": null !== (XV = VV.nth_child) && void 0 !== XV ? XV : 0,
                          "nth-of-type": null !== (PV = VV.nth_of_type) && void 0 !== PV ? PV : 0
                        }, VV.href ? {
                          href: VV.href
                        } : {}), VV.attr_id ? {
                          attr_id: VV.attr_id
                        } : {}), VV.attributes),
                        fV = {};
                      return NI(pV).sort(((VV, XV) => {
                        let [PV] = VV, [tV] = XV;
                        return function(VV, XV) {
                          return XV > VV ? -1 : VV > XV ? 1 : 0
                        }(PV, tV)
                      })).forEach((VV => {
                        let [XV, PV] = VV;
                        return fV[sg(XV.toString())] = sg(PV.toString())
                      })), tV += ":", tV += NI(fV).map((VV => {
                        let [XV, PV] = VV;
                        return `${XV}="${PV}"`
                      })).join(""), tV
                    })).join(";")
                  }(function(VV) {
                    return VV.map((VV => {
                      var XV, PV;
                      const tV = {
                        text: null === (XV = VV.$el_text) || void 0 === XV ? void 0 : XV.slice(0, 400),
                        tag_name: VV.tag_name,
                        href: null === (PV = VV.attr__href) || void 0 === PV ? void 0 : PV.slice(0, 2048),
                        attr_class: Yg(VV),
                        attr_id: VV.attr__id,
                        nth_child: VV.nth_child,
                        nth_of_type: VV.nth_of_type,
                        attributes: {}
                      };
                      return NI(VV).filter((VV => {
                        let [XV] = VV;
                        return 0 === XV.indexOf("attr__")
                      })).forEach((VV => {
                        let [XV, PV] = VV;
                        return tV.attributes[XV] = PV
                      })), tV
                    }))
                  }(UV)) : "")
                }, (null === (gV = LV[0]) || void 0 === gV ? void 0 : gV.$el_text) ? {
                  $el_text: null === (jV = LV[0]) || void 0 === jV ? void 0 : jV.$el_text
                } : {}, wV && "click" === PV.type ? {
                  $external_click_url: wV
                } : {}, TV),
                target: VV
              };
              var UV, CV
            }(tV, {
              e: VV,
              maskAllElementAttributes: pV.maskAllElementAttributes,
              maskAllText: pV.maskAllText,
              elementAttributeIgnoreList: pV.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: pV.disableCaptureUrlHashes
            });
            if (fV) return !1;
            const SV = this.getElementSelectors(tV, IV);
            if (SV && SV.length > 0 && (PV.$element_selectors = SV), XV === yc) {
              const XV = VV.type || "clipboard";
              if ("paste" !== XV) {
                var jV, ZV;
                const VV = null == yX || null === (jV = yX.getSelection()) || void 0 === jV ? void 0 : jV.toString(),
                  XV = QS(VV);
                if (!XV) return !1;
                PV.$selected_content = XV, PV.$clipboard_text_length = null !== (ZV = null == VV ? void 0 : VV.length) && void 0 !== ZV ? ZV : 0
              }
              PV.$copy_type = XV
            }
            return null === (gV = this._client) || void 0 === gV || gV.capture(XV, PV), !0
          }
        }
        isBrowserSupported() {
          return YP(null == mX ? void 0 : mX.querySelectorAll)
        }
      },
      Xb = class {
        constructor(VV) {
          this._instance = VV
        }
        refresh(VV) {
          const XV = this._instance.config,
            PV = UP(XV.autocapture) ? XV.autocapture : void 0;
          VV.enabled = !!XV.autocapture, VV.rageclick = XV.rageclick, VV.maskAllElementAttributes = XV.mask_all_element_attributes, VV.maskAllText = XV.mask_all_text, VV.disableCaptureUrlHashes = XV.disable_capture_url_hashes, VV.getCurrentUrl = XV.get_current_url, VV.remoteRequestsDisabled = this._instance._shouldDisableFlags(), VV.url_allowlist = null == PV ? void 0 : PV.url_allowlist, VV.url_ignorelist = null == PV ? void 0 : PV.url_ignorelist, VV.dom_event_allowlist = null == PV ? void 0 : PV.dom_event_allowlist, VV.element_allowlist = null == PV ? void 0 : PV.element_allowlist, VV.css_selector_allowlist = null == PV ? void 0 : PV.css_selector_allowlist, VV.css_selector_ignorelist = null == PV ? void 0 : PV.css_selector_ignorelist, VV.element_attribute_ignorelist = null == PV ? void 0 : PV.element_attribute_ignorelist, VV.capture_copied_text = null == PV ? void 0 : PV.capture_copied_text
        }
      };
    const Pb = hI("[ExceptionAutocapture]"),
      tb = () => {},
      pb = VV => {
        var XV;
        if (YP(VV)) return null !== (XV = VV.__posthog_layer__) && void 0 !== XV ? XV : VV.__rrweb_layer__
      };

    function fb(VV, XV, PV) {
      try {
        if (!(XV in VV)) return tb;
        const tV = {
            next: VV[XV]
          },
          pV = PV((function() {
            for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
            return tV.next.apply(this, XV)
          }));
        return YP(pV) && (pV.prototype = pV.prototype || {}, Object.defineProperties(pV, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: tV
          }
        })), VV[XV] = pV, () => {
          if (VV[XV] === pV) return void(VV[XV] = tV.next);
          let PV = VV[XV],
            fV = pb(PV);
          for (; fV;) {
            if (fV.next === pV) return void(fV.next = tV.next);
            PV = fV.next, fV = pb(PV)
          }
        }
      } catch (VV) {
        return tb
      }
    }
    const Ib = hI("[TracingHeaders]"),
      Sb = hI("[Web Vitals]"),
      gb = 9e5,
      jb = ["CLS", "FCP", "INP", "LCP"],
      Zb = ["INP", "LCP"],
      cb = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      bb = "disabled",
      kb = "lazy_loading",
      Lb = hI("[SessionRecording]"),
      Tb = [WX, dX, aX, iX, zX, uX, vX, DX, BX],
      wb = hI("[Heatmaps]");

    function nb(VV) {
      return UP(VV) && "clientX" in VV && "clientY" in VV && rP(VV.clientX) && rP(VV.clientY)
    }
    const eb = hI("[Product Tours]"),
      sb = VV => {
        var XV;
        return !VV.config.disable_product_tours && !!(null === (XV = VV.persistence) || void 0 === XV ? void 0 : XV.get_property(hV))
      },
      Yb = ["$set_once", "$set"],
      Ub = hI("[SiteApps]"),
      Cb = "Error while initializing PostHog app with config id ",
      lb = (VV, XV) => (null == VV ? void 0 : VV.then) ? VV.then(XV) : XV(VV),
      Eb = "SDK is not enabled or survey functionality is not yet loaded",
      Ob = "Disabled. Not loading surveys.";
    var Fb = class {
      constructor(VV, XV) {
        this._configSource = VV, this._initialClientState = XV, this.name = lc, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = VV => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!VV.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), kc.warn("Remote config unavailable. Not loading surveys.");
          const XV = VV.config.surveys;
          if (KP(XV)) return kc.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = dP(XV) ? XV : XV.length > 0, kc.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = VV => {
          this._activeMatchingSurveyCallbacks.slice().forEach((XV => this._notifyActiveMatchingSurveyCallback(XV, VV)))
        }
      }
      setup(VV) {
        if (!this._disposed) return this._initializingClient = VV, lb(VV.kv.initialize(), (() => {
          if (this._initializingClient !== VV || this._disposed) return;
          this._initializingClient = void 0, this._client = VV;
          const XV = VV.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? XV.dispose() : (this._remoteConfigSubscription = XV, this.loadIfEnabled())
        }))
      }
      dispose() {
        var VV, XV, PV, tV, pV;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (VV = this._remoteConfigSubscription) || void 0 === VV || VV.dispose(), this._remoteConfigSubscription = void 0, null === (XV = this._surveyEventReceiver) || void 0 === XV || XV.dispose(), this._surveyEventReceiver = null, null === (PV = this._surveyManager) || void 0 === PV || null === (tV = PV.dispose) || void 0 === tV || tV.call(PV), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((VV => {
          VV.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (pV = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === pV || pV.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((VV => clearTimeout(VV))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var VV, XV;
        null === (VV = this._surveyManager) || void 0 === VV || null === (XV = VV.clearInMemoryInProgressSurveyState) || void 0 === XV || XV.call(VV);
        try {
          var PV;
          null === (PV = this._surveyEventReceiver) || void 0 === PV || PV.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const VV = [];
          for (let XV = 0; XV < localStorage.length; XV++) {
            const PV = localStorage.key(XV);
            ((null == PV ? void 0 : PV.startsWith("seenSurvey_")) || (null == PV ? void 0 : PV.startsWith("inProgressSurvey_"))) && VV.push(PV)
          }
          VV.forEach((VV => localStorage.removeItem(VV)))
        } catch (VV) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const VV = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void kc.info("Already initializing surveys, skipping...");
        if (VV.disableSurveys) return void kc.info(Ob);
        if (VV.cookielessMode && this._configSource.isOptedOut()) return void kc.info("Not loading surveys in cookieless mode without consent.");
        const XV = this._configSource.getExtensions();
        if (!XV) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (lP(this._isSurveysEnabled) && !VV.advancedEnableSurveys) return;
        const PV = this._isSurveysEnabled || VV.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const VV = XV.generateSurveys;
          if (VV) return this._completeSurveyInitialization(VV, PV), void(this._isInitializingSurveys = !1);
          const tV = XV.loadExternalDependency;
          if (!tV) return this._handleSurveyLoadError(oX), void(this._isInitializingSurveys = !1);
          tV((VV => {
            try {
              if (this._disposed) return;
              const XV = this._configSource.getExtensions();
              VV || !(null == XV ? void 0 : XV.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", VV) : this._completeSurveyInitialization(XV.generateSurveys, PV)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (VV) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", VV), VV
        }
      }
      _completeSurveyInitialization(VV, XV) {
        var PV, tV;
        if (this._disposed) return;
        this._surveyManager = VV(XV), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const pV = null === (PV = null !== (tV = this._client) && void 0 !== tV ? tV : this._initialClientState) || void 0 === PV ? void 0 : PV.kv.get(IX);
        pV && this._registerEventOrActionBasedSurveys(pV), kc.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(VV, XV) {
        this._surveyInitializationFailed = !0, kc.error(VV, XV), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: VV
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: VV
        })
      }
      onSurveysLoaded(VV) {
        return this._surveyCallbacks.push(VV), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((XV => XV !== VV))
        }
      }
      getSurveys(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var PV;
        const tV = null !== (PV = this._client) && void 0 !== PV ? PV : this._initialClientState;
        if (!tV || this._disposed) return;
        if (this._config.disableSurveys) return kc.info(Ob), VV([]);
        const pV = tV.kv.get(IX);
        if (pV && !XV) return VV(pV, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((XV => {
          let {
            surveys: PV,
            context: tV
          } = XV;
          this._disposed || VV(PV, tV)
        })).catch((VV => kc.error("Error in survey callback", VV)));
        const fV = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: tV.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((VV => {
          try {
            return this._handleSurveyResponse(tV, VV)
          } catch (VV) {
            return kc.error("Error processing surveys response", VV), this._handleSurveyResponse(tV, {
              statusCode: 0,
              error: VV
            })
          }
        }), (VV => this._handleSurveyResponse(tV, {
          statusCode: 0,
          error: VV
        })));
        this._getSurveysInFlightPromise = fV;
        const IV = () => {
          this._getSurveysInFlightPromise === fV && (this._getSurveysInFlightPromise = null)
        };
        fV.then((XV => {
          IV(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(XV.context), VV(XV.surveys, XV.context))
        }), IV).catch((VV => kc.error("Error in survey callback", VV)))
      }
      _sendSurveysRequest(VV, XV) {
        const PV = this._client;
        return PV ? PV.sendRequest(VV, XV) : new Promise((VV => VV({
          statusCode: 0,
          error: new Error(Eb)
        })))
      }
      _handleSurveyResponse(VV, XV) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Eb
          }
        };
        const PV = XV.statusCode;
        if (200 !== PV || !XV.json) {
          const VV = `Surveys API could not be loaded, status: ${PV}`;
          return 0 !== PV ? kc.error(VV) : XV.error || kc.warn(VV), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: VV
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const tV = XV.json.surveys || [];
        return VV.kv.set({
          [IX]: tV,
          [SX]: Date.now()
        }), this._registerEventOrActionBasedSurveys(tV), {
          surveys: tV,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(VV) {
        var XV;
        const PV = VV.filter((VV => function(VV) {
          return !(!VV.start_date || VV.end_date)
        }(VV) && (Pc(VV) || function(VV) {
          var XV;
          return !!(null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.actions) || void 0 === XV || null === (XV = XV.values) || void 0 === XV ? void 0 : XV.length)
        }(VV))));
        null === (XV = this._surveyEventReceiver) || void 0 === XV || XV.replace(PV)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var VV, XV;
        const PV = null === (VV = null !== (XV = this._client) && void 0 !== XV ? XV : this._initialClientState) || void 0 === VV ? void 0 : VV.kv.get(SX);
        return rP(PV) && Date.now() - PV > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return rP(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(VV, XV) {
        var PV;
        const tV = {
          id: VV,
          current_iteration: null !== (PV = null == XV ? void 0 : XV.iteration) && void 0 !== PV ? PV : null
        };
        Lc(tV);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (VV) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(VV) {
        for (const XV of this._surveyCallbacks) try {
          if (!VV.isLoaded) return XV([], VV);
          this.getSurveys(XV)
        } catch (VV) {
          kc.error("Error in survey callback", VV)
        }
      }
      getActiveMatchingSurveys(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!KP(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(VV, XV);
        kc.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(VV) {
        var XV, PV;
        if (this._disposed) return () => {};
        const tV = {
          callback: VV,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(tV), this._startActiveMatchingSurveyConditions();
        const pV = null === (XV = null !== (PV = this._client) && void 0 !== PV ? PV : this._initialClientState) || void 0 === XV ? void 0 : XV.kv.get(IX);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !pV && !KP(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(tV, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(tV), () => {
          var VV;
          tV.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((VV => VV !== tV)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (VV = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === VV || VV.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var VV, XV, PV;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (VV = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== VV || (this._activeMatchingSurveyConditionsUnsubscribe = null === (XV = (PV = this._configSource).onMatchingConditionsChanged) || void 0 === XV ? void 0 : XV.call(PV, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(VV, XV) {
        if (this._disposed || !VV.active) return;
        const PV = ++VV.revision,
          tV = tV => {
            if (!this._disposed && VV.active && PV === VV.revision) try {
              const PV = null != XV ? XV : {
                  isLoaded: !0
                },
                pV = JSON.stringify([tV, PV]);
              if (pV === VV.lastResult) return;
              VV.lastResult = pV, VV.callback(tV, PV)
            } catch (VV) {
              kc.error("Error in active matching surveys callback", VV)
            }
          };
        try {
          XV && !XV.isLoaded ? tV([]) : this.getActiveMatchingSurveys(tV)
        } catch (VV) {
          kc.error("Error in active matching surveys callback", VV)
        }
      }
      _getSurveyById(VV) {
        let XV = null;
        return this.getSurveys((PV => {
          var tV;
          XV = null !== (tV = PV.find((XV => XV.id === VV))) && void 0 !== tV ? tV : null
        })), XV
      }
      _checkSurveyEligibility(VV) {
        if (KP(this._surveyManager)) return {
          eligible: !1,
          reason: Eb
        };
        const XV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
        return XV ? this._surveyManager.checkSurveyEligibility(XV) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(VV) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (KP(this._surveyManager)) return {
          eligible: !1,
          reason: Eb
        };
        const XV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
        return XV ? this._surveyManager.checkSurveyRenderability(XV) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(VV) {
        if (KP(this._surveyManager)) return kc.warn("init was not called"), {
          visible: !1,
          disabledReason: Eb
        };
        const XV = this._checkSurveyRenderability(VV);
        return {
          visible: XV.eligible,
          disabledReason: XV.reason
        }
      }
      canRenderSurveyAsync(VV, XV) {
        return KP(this._surveyManager) ? (kc.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Eb
        })) : new Promise((PV => {
          this.getSurveys((XV => {
            var tV;
            const pV = null !== (tV = XV.find((XV => XV.id === VV))) && void 0 !== tV ? tV : null;
            if (pV) {
              const VV = this._checkSurveyRenderability(pV);
              PV({
                visible: VV.eligible,
                disabledReason: VV.reason
              })
            } else PV({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), XV)
        }))
      }
      renderSurvey(VV, XV, PV) {
        var tV;
        if (!this._configSource.isCapturing()) return;
        if (KP(this._surveyManager)) return void kc.warn("init was not called");
        const pV = "string" == typeof VV ? this._getSurveyById(VV) : VV;
        if (!(null == pV ? void 0 : pV.id)) return void kc.warn("Survey not found");
        if (!Tc.includes(pV.type)) return void kc.warn(`Surveys of type ${pV.type} cannot be rendered in the app`);
        const fV = null == mX ? void 0 : mX.querySelector(XV);
        if (fV) {
          if (null === (tV = pV.appearance) || void 0 === tV ? void 0 : tV.surveyPopupDelaySeconds) {
            kc.info(`Rendering survey ${pV.id} with delay of ${pV.appearance.surveyPopupDelaySeconds} seconds`);
            const VV = setTimeout((() => {
              var XV, tV;
              this._renderTimeouts.delete(VV), !this._disposed && this._configSource.isCapturing() && (kc.info(`Rendering survey ${pV.id} with delay of ${null===(XV=pV.appearance)||void 0===XV?void 0:XV.surveyPopupDelaySeconds} seconds`), null === (tV = this._surveyManager) || void 0 === tV || tV.renderSurvey(pV, fV, PV), kc.info(`Survey ${pV.id} rendered`))
            }), 1e3 * pV.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(VV)
          }
          this._surveyManager.renderSurvey(pV, fV, PV)
        } else kc.warn("Survey element not found")
      }
      displaySurvey(VV, XV) {
        var PV;
        if (!this._configSource.isCapturing()) return;
        if (KP(this._surveyManager)) return void kc.warn("init was not called");
        const tV = this._getSurveyById(VV);
        if (!tV) return void kc.warn("Survey not found");
        let pV = tV;
        if ((null === (PV = tV.appearance) || void 0 === PV ? void 0 : PV.surveyPopupDelaySeconds) && XV.ignoreDelay && (pV = sp(sp({}, tV), {}, {
            appearance: sp(sp({}, tV.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), XV.displayType !== aj && XV.initialResponses && kc.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === XV.ignoreConditions) {
          const VV = this._checkSurveyEligibility(tV);
          if (!VV.eligible) return void kc.warn("Survey is not eligible to be displayed: ", VV.reason)
        }
        XV.displayType !== ij ? this._surveyManager.handlePopoverSurvey(pV, XV) : this.renderSurvey(pV, XV.selector, XV.properties)
      }
      cancelPendingSurvey(VV) {
        KP(this._surveyManager) ? kc.warn("init was not called") : this._surveyManager.cancelSurvey(VV)
      }
      handlePageUnload() {
        var VV, XV;
        null === (VV = this._surveyManager) || void 0 === VV || null === (XV = VV.handlePageUnload) || void 0 === XV || XV.call(VV)
      }
    };

    function Kb(VV, XV, PV) {
      if (KP(VV)) return !1;
      switch (PV) {
        case "exact":
          return VV === XV;
        case "contains": {
          const PV = XV.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(PV, "i").test(VV)
        }
        case "regex":
          try {
            return new RegExp(XV).test(VV)
          } catch (VV) {
            return !1
          }
        default:
          return !1
      }
    }
    var rb = class {
        constructor(VV) {
          this._instance = VV, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new AZ, this._checkStep = (VV, XV) => this._checkStepEvent(VV, XV) && this._checkStepUrl(VV, XV) && this._checkStepElement(VV, XV) && this._checkStepProperties(VV, XV), this._checkStepEvent = (VV, XV) => !(null == XV ? void 0 : XV.event) || (null == VV ? void 0 : VV.event) === (null == XV ? void 0 : XV.event)
        }
        init() {
          var VV, XV;
          lP(null === (VV = this._instance) || void 0 === VV ? void 0 : VV._addCaptureHook) || (this._captureHookUnsubscribe = null === (XV = this._instance) || void 0 === XV ? void 0 : XV._addCaptureHook(((VV, XV) => {
            this.on(VV, XV)
          })))
        }
        dispose() {
          var VV, XV;
          null === (VV = this._captureHookUnsubscribe) || void 0 === VV || VV.call(this), this._captureHookUnsubscribe = void 0, null === (XV = this._instance) || void 0 === XV || null === (XV = XV.autocapture) || void 0 === XV || XV.setElementSelectors(new Set, this), this._debugEventEmitter = new AZ
        }
        register(VV) {
          var XV, PV;
          if (!lP(null === (XV = this._instance) || void 0 === XV ? void 0 : XV._addCaptureHook) && (VV.forEach((VV => {
              var XV;
              this._actionRegistry.add(VV), null === (XV = VV.steps) || void 0 === XV || XV.forEach((VV => {
                this._actionEvents.add((null == VV ? void 0 : VV.event) || "")
              }))
            })), null === (PV = this._instance) || void 0 === PV ? void 0 : PV.autocapture)) {
            const VV = new Set;
            this._actionRegistry.forEach((XV => {
              var PV;
              null === (PV = XV.steps) || void 0 === PV || PV.forEach((XV => {
                (null == XV ? void 0 : XV.selector) && VV.add(XV.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(VV, this)
          }
        }
        replace(VV) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(VV)
        }
        on(VV, XV) {
          null != XV && 0 != VV.length && (this._actionEvents.has(VV) || this._actionEvents.has(XV.event)) && this._actionRegistry.forEach((VV => {
            this._checkAction(XV, VV) && this._debugEventEmitter.emit("actionCaptured", VV.name)
          }))
        }
        _addActionHook(VV) {
          this.onAction("actionCaptured", (XV => VV(XV)))
        }
        _checkAction(VV, XV) {
          if (null == (null == XV ? void 0 : XV.steps)) return !1;
          for (const PV of XV.steps)
            if (this._checkStep(VV, PV)) return !0;
          return !1
        }
        onAction(VV, XV) {
          return this._debugEventEmitter.on(VV, XV)
        }
        _checkStepUrl(VV, XV) {
          if (null == XV ? void 0 : XV.url) {
            var PV;
            const tV = null == VV || null === (PV = VV.properties) || void 0 === PV ? void 0 : PV.$current_url;
            if (!tV || "string" != typeof tV) return !1;
            if (!Kb(tV, XV.url, XV.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(VV, XV) {
          return !!this._checkStepHref(VV, XV) && !!this._checkStepText(VV, XV) && !!this._checkStepSelector(VV, XV)
        }
        _checkStepHref(VV, XV) {
          var PV;
          if (!(null == XV ? void 0 : XV.href)) return !0;
          const tV = this._getElementsList(VV);
          if (tV.length > 0) return tV.some((VV => Kb(VV.href, XV.href, XV.href_matching || "exact")));
          const pV = (null == VV || null === (PV = VV.properties) || void 0 === PV ? void 0 : PV.$elements_chain) || "";
          return !!pV && Kb(function(VV) {
            const XV = VV.match(/(?::|")href="(.*?)"/);
            return XV ? XV[1] : ""
          }(pV), XV.href, XV.href_matching || "exact")
        }
        _checkStepText(VV, XV) {
          var PV;
          if (!(null == XV ? void 0 : XV.text)) return !0;
          const tV = this._getElementsList(VV);
          if (tV.length > 0) return tV.some((VV => Kb(VV.text, XV.text, XV.text_matching || "exact") || Kb(VV.$el_text, XV.text, XV.text_matching || "exact")));
          const pV = (null == VV || null === (PV = VV.properties) || void 0 === PV ? void 0 : PV.$elements_chain) || "";
          return !!pV && (fV = function(VV) {
            const XV = [],
              PV = /(?::|")text="(.*?)"/g;
            let tV;
            for (; !KP(tV = PV.exec(VV));) XV.includes(tV[1]) || XV.push(tV[1]);
            return XV
          }(pV), IV = XV.text, SV = XV.text_matching || "exact", fV.some((VV => Kb(VV, IV, SV))));
          var fV, IV, SV
        }
        _checkStepSelector(VV, XV) {
          var PV, tV;
          if (!(null == XV ? void 0 : XV.selector)) return !0;
          const pV = null == VV || null === (PV = VV.properties) || void 0 === PV ? void 0 : PV.$element_selectors;
          if (null == pV ? void 0 : pV.includes(XV.selector)) return !0;
          const fV = (null == VV || null === (tV = VV.properties) || void 0 === tV ? void 0 : tV.$elements_chain) || "";
          if (XV.selector_regex && fV) try {
            return new RegExp(XV.selector_regex).test(fV)
          } catch (VV) {
            return !1
          }
          return !1
        }
        _getElementsList(VV) {
          var XV;
          return null == (null == VV || null === (XV = VV.properties) || void 0 === XV ? void 0 : XV.$elements) ? [] : null == VV ? void 0 : VV.properties.$elements
        }
        _checkStepProperties(VV, XV) {
          return !(null == XV ? void 0 : XV.properties) || 0 === XV.properties.length || Ic(XV.properties.reduce(((VV, XV) => {
            const PV = sP(XV.value) ? XV.value.map(String) : null != XV.value ? [String(XV.value)] : [];
            return VV[XV.key] = {
              values: PV,
              operator: XV.operator || "exact"
            }, VV
          }), {}), null == VV ? void 0 : VV.properties)
        }
      },
      Wb = class {
        constructor(VV, XV) {
          var PV, tV;
          this._pendingActivatedItems = [], this._instance = VV, this._onActivationChanged = XV, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (PV = this._instance) || void 0 === PV || null === (tV = PV.onSessionId) || void 0 === tV ? void 0 : tV.call(PV, (VV => this._onSessionIdChanged(VV)))
        }
        _shouldPersistArmedActivation(VV) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(VV) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(VV, XV) {
          return !!VV && Ic(VV.propertyFilters, null == XV ? void 0 : XV.properties)
        }
        _buildEventToItemMap(VV, XV) {
          const PV = new Map;
          return VV.forEach((VV => {
            var tV;
            null === (tV = VV.conditions) || void 0 === tV || null === (tV = tV[XV]) || void 0 === tV || null === (tV = tV.values) || void 0 === tV || tV.forEach((XV => {
              if (null == XV ? void 0 : XV.name) {
                const tV = PV.get(XV.name) || [];
                tV.push(VV.id), PV.set(XV.name, tV)
              }
            }))
          })), PV
        }
        _getMatchingItems(VV, XV, PV) {
          const tV = (PV === Yj ? this._eventToItems : this._cancelEventToItems).get(VV);
          let pV = [];
          return this._getItems((VV => {
            pV = VV.filter((VV => null == tV ? void 0 : tV.includes(VV.id)))
          })), pV.filter((tV => {
            var pV;
            const fV = null === (pV = tV.conditions) || void 0 === pV || null === (pV = pV[PV]) || void 0 === pV || null === (pV = pV.values) || void 0 === pV ? void 0 : pV.find((XV => XV.name === VV));
            return this._doesEventMatchFilter(fV, XV)
          }))
        }
        register(VV) {
          this._register(VV, !1)
        }
        replace(VV) {
          this._register(VV, !0)
        }
        _register(VV, XV) {
          var PV;
          lP(null === (PV = this._instance) || void 0 === PV ? void 0 : PV._addCaptureHook) || (this._setupEventBasedItems(VV, XV), this._setupActionBasedItems(VV, XV))
        }
        _setupActionBasedItems(VV, XV) {
          const PV = VV.filter((VV => {
            var XV;
            return null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.actions) || void 0 === XV || null === (XV = XV.values) || void 0 === XV ? void 0 : XV.length
          }));
          var tV;
          if (XV && this._actionToItems.clear(), 0 === PV.length) return void(XV && (null === (tV = this._actionMatcher) || void 0 === tV || tV.replace([])));
          this._actionMatcher || (this._actionMatcher = new rb(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((VV => this.onAction(VV))));
          const pV = [];
          PV.forEach((VV => {
            var XV;
            null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.actions) || void 0 === XV || XV.values.forEach((XV => {
              if (pV.push(XV), XV.name) {
                var PV;
                const tV = null !== (PV = this._actionToItems.get(XV.name)) && void 0 !== PV ? PV : [];
                tV.includes(VV.id) || tV.push(VV.id), this._actionToItems.set(XV.name, tV)
              }
            }))
          })), XV ? this._actionMatcher.replace(pV) : this._actionMatcher.register(pV)
        }
        _mergeItemMaps(VV, XV) {
          XV.forEach(((XV, PV) => {
            var tV;
            const pV = null !== (tV = VV.get(PV)) && void 0 !== tV ? tV : [];
            XV.forEach((VV => {
              pV.includes(VV) || pV.push(VV)
            })), VV.set(PV, pV)
          }))
        }
        _setupEventBasedItems(VV, XV) {
          var PV, tV;
          const pV = VV.filter((VV => {
              var XV, PV;
              return (null === (XV = VV.conditions) || void 0 === XV ? void 0 : XV.events) && (null === (PV = VV.conditions) || void 0 === PV || null === (PV = PV.events) || void 0 === PV || null === (PV = PV.values) || void 0 === PV ? void 0 : PV.length) > 0
            })),
            fV = VV.filter((VV => {
              var XV, PV;
              return (null === (XV = VV.conditions) || void 0 === XV ? void 0 : XV.cancelEvents) && (null === (PV = VV.conditions) || void 0 === PV || null === (PV = PV.cancelEvents) || void 0 === PV || null === (PV = PV.values) || void 0 === PV ? void 0 : PV.length) > 0
            })),
            IV = this._buildEventToItemMap(VV, Yj),
            SV = this._buildEventToItemMap(VV, Uj);
          XV ? (this._eventToItems = IV, this._cancelEventToItems = SV) : (this._mergeItemMaps(this._eventToItems, IV), this._mergeItemMaps(this._cancelEventToItems, SV)), (0 !== pV.length || 0 !== fV.length || VV.some((VV => {
            var XV;
            return null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.actions) || void 0 === XV || null === (XV = XV.values) || void 0 === XV ? void 0 : XV.length
          }))) && (null !== (PV = this._captureHookUnsubscribe) && void 0 !== PV || (this._captureHookUnsubscribe = null === (tV = this._instance) || void 0 === tV ? void 0 : tV._addCaptureHook(((VV, XV) => {
            this.onEvent(VV, XV)
          }))))
        }
        onEvent(VV, XV) {
          var PV, tV;
          const pV = this._getLogger(),
            fV = (null == XV || null === (PV = XV.properties) || void 0 === PV ? void 0 : PV.$survey_id) || (null == XV || null === (tV = XV.properties) || void 0 === tV ? void 0 : tV.$product_tour_id);
          if (fV && this.getActivatedIds().includes(fV)) {
            const PV = this._activationOutcome(VV, fV, XV);
            if ("consume" === PV) return pV.info("event consumed activated item, removing it", {
              event: VV,
              itemId: fV
            }), void this._deactivateItems([fV]);
            if ("persist" === PV) return pV.info("shown item promoted to persisted activation", {
              event: VV,
              itemId: fV
            }), this._persistActivation(fV), void this._clearActivationTimestamps([fV])
          }
          if (this._cancelEventToItems.has(VV)) {
            const PV = this._getMatchingItems(VV, XV, Uj);
            PV.length > 0 && (pV.info("cancel event matched, cancelling items", {
              event: VV,
              itemsToCancel: PV.map((VV => VV.id))
            }), this._deactivateItems(PV.map((VV => VV.id))), PV.forEach((VV => this._cancelPendingItem(VV.id))))
          }
          if (!this._eventToItems.has(VV)) return;
          pV.info("event name matched", {
            event: VV,
            eventPayload: XV,
            items: this._eventToItems.get(VV)
          });
          const IV = this._getMatchingItems(VV, XV, Yj);
          this._activateItems(IV.map((VV => VV.id)))
        }
        onAction(VV) {
          this._actionToItems.has(VV) && this._activateItems(this._actionToItems.get(VV) || [])
        }
        _activateItems(VV) {
          var XV, PV;
          if (0 === VV.length) return;
          const tV = !!(null === (XV = this._instance) || void 0 === XV || null === (PV = XV.get_session_id) || void 0 === PV ? void 0 : PV.call(XV)),
            pV = [];
          for (const fV of VV) tV && this._shouldPersistArmedActivation(fV) ? this._persistActivation(fV) && this._recordActivationTimestamp(fV) : pV.push(fV);
          pV.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...pV])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(VV) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((XV => XV !== VV));
          const XV = this._getPersistedActivatedIds();
          return !XV.includes(VV) && (this._setActivatedItems([...XV, VV]), this._stampActivationSession(), !0)
        }
        _deactivateItems(VV) {
          const XV = new Set(VV);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((VV => !XV.has(VV)));
          const PV = this._getRawPersistedActivatedIds(),
            tV = PV.filter((VV => !XV.has(VV)));
          tV.length !== PV.length && (this._setActivatedItems(tV), 0 === tV.length && this._clearActivationSession()), this._clearActivationTimestamps(VV), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var VV;
            null === (VV = this._onActivationChanged) || void 0 === VV || VV.call(this)
          } catch (VV) {
            this._getLogger().error("Error while handling activated items change", VV)
          }
        }
        _getRawActivationTimestamps() {
          var VV;
          const XV = this._getActivationTimestampsKey();
          if (!XV) return {};
          const PV = null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV ? void 0 : VV.props[XV];
          return PV && "object" == typeof PV ? PV : {}
        }
        _recordActivationTimestamp(VV) {
          if (!this._getActivationTimestampsKey()) return;
          const XV = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(sp(sp({}, XV), {}, {
            [VV]: Date.now()
          }))
        }
        _clearActivationTimestamps(VV) {
          if (!this._getActivationTimestampsKey()) return;
          const XV = this._getRawActivationTimestamps(),
            PV = {};
          let tV = !1;
          for (const [pV, fV] of Object.entries(XV)) VV.includes(pV) ? tV = !0 : PV[pV] = fV;
          tV && (CP(PV) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(PV))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(VV) {
          if (!this._getPersistedActivatedIds().includes(VV)) return;
          const XV = this._getRawActivationTimestamps()[VV];
          return rP(XV) ? XV : void 0
        }
        _getRawPersistedActivatedIds() {
          var VV;
          const XV = this._getActivatedKey();
          return (null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV ? void 0 : VV.props[XV]) || []
        }
        _getPersistedActivatedIds() {
          var VV, XV, PV;
          const tV = this._getRawPersistedActivatedIds();
          if (0 === tV.length) return [];
          const pV = null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV ? void 0 : VV.props[this._getActivatedSessionKey()],
            fV = null === (XV = this._instance) || void 0 === XV || null === (PV = XV.get_session_id) || void 0 === PV ? void 0 : PV.call(XV);
          return fV && pV === fV ? tV : []
        }
        _stampActivationSession() {
          var VV, XV;
          const PV = null === (VV = this._instance) || void 0 === VV || null === (XV = VV.get_session_id) || void 0 === XV ? void 0 : XV.call(VV);
          PV && this._setActivatedSession(PV)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(VV) {
          var XV;
          const PV = null === (XV = this._instance) || void 0 === XV || null === (XV = XV.persistence) || void 0 === XV ? void 0 : XV.props[this._getActivatedSessionKey()];
          if (PV && PV !== VV) {
            const VV = this._getRawPersistedActivatedIds(),
              XV = this._getRawActivationTimestamps();
            VV.length > 0 && (this._setActivatedItems([]), VV.filter((VV => rP(XV[VV]))).forEach((VV => this._cancelPendingItem(VV)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), VV.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((VV => !this._isItemPermanentlyIneligible(VV)))
        }
        dispose() {
          var VV, XV, PV;
          null === (VV = this._sessionIdUnsubscribe) || void 0 === VV || VV.call(this), this._sessionIdUnsubscribe = void 0, null === (XV = this._captureHookUnsubscribe) || void 0 === XV || XV.call(this), this._captureHookUnsubscribe = void 0, null === (PV = this._actionMatcher) || void 0 === PV || PV.dispose(), this._actionMatcher = void 0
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
      db = class extends Wb {
        constructor(VV, XV) {
          super(VV, XV)
        }
        _getActivatedKey() {
          return gX
        }
        _getActivatedSessionKey() {
          return jX
        }
        _getActivationTimestampsKey() {
          return ZX
        }
        _writeActivationTimestamps(VV) {
          var XV;
          null === (XV = this._instance) || void 0 === XV || null === (XV = XV.persistence) || void 0 === XV || XV.register({
            $surveys_activated_timestamps: VV
          })
        }
        _clearActivationTimestampsStore() {
          var VV;
          null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV || VV.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(VV) {
          var XV;
          let PV;
          this._getItems((XV => {
            PV = XV.find((XV => XV.id === VV))
          }));
          const tV = null == PV || null === (XV = PV.appearance) || void 0 === XV ? void 0 : XV.surveyPopupDelaySeconds;
          return rP(tV) && tV > 0
        }
        _getShownEventName() {
          return Oj
        }
        _getItems(VV) {
          var XV;
          null === (XV = this._instance) || void 0 === XV || XV.getSurveys(VV)
        }
        _cancelPendingItem(VV) {
          var XV;
          null === (XV = this._instance) || void 0 === XV || XV.cancelPendingSurvey(VV)
        }
        _getLogger() {
          return kc
        }
        _setActivatedItems(VV) {
          var XV;
          null === (XV = this._instance) || void 0 === XV || null === (XV = XV.persistence) || void 0 === XV || XV.register({
            $surveys_activated: VV
          })
        }
        _setActivatedSession(VV) {
          var XV;
          null === (XV = this._instance) || void 0 === XV || null === (XV = XV.persistence) || void 0 === XV || XV.register({
            $surveys_activated_session: VV
          })
        }
        _clearActivatedSession() {
          var VV;
          null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV || VV.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(VV, XV, PV) {
          var tV;
          if (VV === Kj && !1 === (null == PV || null === (tV = PV.properties) || void 0 === tV ? void 0 : tV.$survey_completed)) return "ignore";
          let pV;
          return this._getItems((VV => {
            pV = VV.find((VV => VV.id === XV))
          })), !pV || function(VV) {
            var XV;
            return Pc(VV) && !!(null === (XV = VV.conditions) || void 0 === XV || null === (XV = XV.events) || void 0 === XV ? void 0 : XV.repeatedActivation) || "always" === VV.schedule
          }(pV) ? VV === Oj ? "consume" : "ignore" : VV === Oj ? "persist" : VV === Fj || VV === Kj ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      ab = class {
        constructor(VV) {
          this._instance = VV
        }
        initialize() {}
        get(VV) {
          if ("string" == typeof VV) return this._instance.get_property(VV);
          const XV = {};
          for (const PV of VV) {
            const VV = this._instance.get_property(PV);
            lP(VV) || (XV[PV] = VV)
          }
          return XV
        }
        set(VV, XV) {
          this._instance.register("string" == typeof VV ? {
            [VV]: XV
          } : VV)
        }
        remove(VV) {
          "string" != typeof VV ? VV.forEach((VV => this._instance.unregister(VV))) : this._instance.unregister(VV)
        }
      },
      ib = class {
        constructor(VV) {
          this._instance = VV
        }
        get() {
          const VV = this._instance.config;
          return {
            disableSurveys: VV.disable_surveys,
            cookielessMode: !!VV.cookieless_mode,
            advancedEnableSurveys: VV.advanced_enable_surveys,
            requestTimeoutMs: VV.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const VV = null == SP ? void 0 : SP.__PosthogExtensions__;
          if (!VV) return;
          const {
            generateSurveys: XV,
            loadExternalDependency: PV
          } = VV;
          return {
            generateSurveys: XV ? VV => XV(this._instance, VV) : void 0,
            loadExternalDependency: PV ? VV => PV(this._instance, "surveys", VV) : void 0
          }
        }
        createEventReceiver(VV) {
          return new db(this._instance, VV)
        }
        onMatchingConditionsChanged(VV) {
          const XV = this._instance._addCaptureHook((XV => {
              "$pageview" !== XV && XV !== Oj && XV !== Fj && XV !== Kj || VV()
            })),
            PV = () => VV();
          HI(yX, "PHSurveyShown", PV);
          let tV = !1;
          const pV = this._instance.onFeatureFlags((() => {
            tV && VV()
          }));
          return tV = !0, () => {
            tV = !1, XV(), pV(), null == yX || yX.removeEventListener("PHSurveyShown", PV)
          }
        }
      };
    const zb = (null == yX ? void 0 : yX.location) ? Jg(yX.location.hash, "__posthog") || Jg(location.hash, "state") : null,
      ub = "_postHogToolbarParams",
      vb = hI("[Toolbar]"),
      Db = hI("[FeatureFlags]"),
      Bb = hI("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Qb = "\" failed. Feature flags didn't load in time.",
      ob = [502, 504],
      hb = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      qb = "connection_error",
      Gb = VV => {
        const XV = {};
        for (let PV = 0; VV.length > PV; PV++) XV[VV[PV]] = !0;
        return XV
      },
      Jb = VV => {
        const XV = {};
        for (const [PV, tV] of NI(VV || {})) tV && (XV[PV] = tV);
        return XV
      };
    var Nb = class {
      constructor(VV) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Db, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const VV = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, VV && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var VV, XV;
          const PV = this._refreshIntervalMs,
            tV = null !== (VV = this._dueRefreshIntervalMs) && void 0 !== VV ? VV : PV;
          lP(PV) || lP(tV) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (XV = this._lastRefreshAt) && void 0 !== XV ? XV : 0) < tV || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? PV : Math.min(2 * tV, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var VV;
          "visible" === (null === (VV = this._document) || void 0 === VV ? void 0 : VV.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = VV
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(VV) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (VV) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = VV, this._logger = VV.logger.createLogger("[FeatureFlags]"), lb(VV.kv.initialize(), (() => {
          this._initializingClient === VV && (this._initializingClient = void 0, this._client = VV, this._finishSetup(VV))
        }))
      }
      _finishSetup(VV) {
        var XV;
        if (this._client === VV) return this._window && HI(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = VV.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (XV = this._crossTabPersistence) || void 0 === XV ? void 0 : XV.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var VV;
        const XV = this._config.refreshIntervalMs,
          PV = !this._config.remoteRequestsDisabled && this._document && !lP(XV) && XV > 0 ? XV : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = PV), PV !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), lP(PV) || (this._refreshIntervalMs = PV, this._dueRefreshIntervalMs = PV, this._scheduleNextRefresh(), (null === (VV = this._document) || void 0 === VV ? void 0 : VV.addEventListener) && (HI(this._document, UV, this._onVisibilityChange), qI(hb, (VV => {
          HI(this._document, VV, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        lP(this._refreshIntervalMs) || (lP(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var VV, XV;
        lP(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (VV = this._document) || void 0 === VV || null === (XV = VV.removeEventListener) || void 0 === XV || XV.call(VV, "visibilitychange", this._onVisibilityChange), qI(hb, (VV => {
          var XV, PV;
          null === (XV = this._document) || void 0 === XV || null === (PV = XV.removeEventListener) || void 0 === PV || PV.call(XV, VV, this._onUserInteraction, {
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
        var VV, XV, PV;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "iV"), this._settleReloads(this._activeReloads, "iV"), this._client && (this._clearDebouncer(), null === (VV = this._dynamicProperties) || void 0 === VV || VV.dispose(), this._dynamicProperties = void 0, null === (XV = this._crossTabPersistenceUnsubscribe) || void 0 === XV || XV.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (PV = this._window) || void 0 === PV || PV.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(VV) {
        var XV;
        return this._bootstrapState && VV in this._bootstrapState ? this._bootstrapState[VV] : null === (XV = this._client) || void 0 === XV ? void 0 : XV.kv.get(VV)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var VV;
        return !lP(null === (VV = this._client) || void 0 === VV ? void 0 : VV.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(VV) {
        this._persist((() => {
          var XV;
          return null === (XV = this._client) || void 0 === XV ? void 0 : XV.kv.set(VV)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(VV, XV, PV) {
        if (!this._crossTabPersistence || !VV.$enabled_feature_flags) return;
        const tV = this._prop("$enabled_feature_flags") || {},
          pV = VV.$enabled_feature_flags || {},
          fV = XV.flags || XV.featureFlags,
          IV = XV.flags ? Object.entries(XV.flags).filter((VV => {
            let [, XV] = VV;
            return !(null == XV ? void 0 : XV.failed)
          })).map((VV => {
            let [XV] = VV;
            return XV
          })) : [],
          jV = !!XV.errorsWhileComputingFlags && !!XV.flags,
          LV = jV ? IV : PV && !sP(fV) ? Object.keys(fV || {}) : Array.from(new Set([...Object.keys(tV), ...Object.keys(pV)])),
          TV = this._prop("$feature_flag_payloads") || {},
          wV = VV.$feature_flag_payloads || {},
          nV = jV || PV ? LV : Array.from(new Set([...Object.keys(TV), ...Object.keys(wV)])),
          sV = !jV && !PV,
          YV = !!sV || LV,
          UV = !!sV || nV,
          CV = {
            [SV]: YV,
            [kV]: YV,
            [eV]: UV
          };
        VV.$feature_flag_details && (CV[gV] = YV);
        for (const SV of [cV, ZV, bV]) lP(VV[SV]) || (CV[SV] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(CV)
      }
      _remove(VV) {
        this._persist((() => {
          var XV;
          return null === (XV = this._client) || void 0 === XV ? void 0 : XV.kv.remove(VV)
        }))
      }
      _persist(VV) {
        try {
          VV()
        } catch (VV) {
          this._logger.error("Failed to update feature flag persistence", VV)
        }
      }
      _rebuildEventProperties() {
        const VV = {};
        for (const tV of [SV, eV, cV, sV]) {
          const XV = this._prop(tV);
          lP(XV) || (VV[tV] = XV)
        }
        this._baseEventProperties = VV;
        const XV = sp({}, VV),
          PV = this._prop(kV);
        if (PV)
          for (const [tV, pV] of Object.entries(PV)) XV[`$feature/${tV}`] = pV;
        this._eventPropertiesWithFlagValues = XV
      }
      _isCacheStale() {
        const VV = this._config.cacheTtlMs;
        if (!VV || 0 >= VV) return !1;
        const XV = this._prop(ZV);
        return "number" != typeof XV || Date.now() - XV > VV
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const VV = this._config.evaluationContexts;
        return (null == VV ? void 0 : VV.length) ? VV.filter((VV => {
          const XV = VV && "string" == typeof VV && VV.trim().length > 0;
          return XV || this._logger.error("Invalid evaluation context found:", VV, "Expected non-empty string"), XV
        })) : []
      }
      _getValidFlagKeys() {
        const VV = this._config.flagKeys;
        if (!lP(VV)) return VV.filter((VV => {
          const XV = VV && "string" == typeof VV && VV.trim().length > 0;
          return XV || this._logger.error("Invalid flag key found:", VV, "Expected non-empty string"), XV
        }))
      }
      initialize() {
        var VV, XV;
        const PV = this._config,
          tV = null !== (VV = null === (XV = PV.bootstrap) || void 0 === XV ? void 0 : XV.featureFlags) && void 0 !== VV ? VV : {};
        if (Object.keys(tV).length) {
          var pV, fV;
          const VV = null !== (pV = null === (fV = PV.bootstrap) || void 0 === fV ? void 0 : fV.featureFlagPayloads) && void 0 !== pV ? pV : {},
            XV = Object.keys(tV).filter((VV => !lP(tV[VV]))).reduce(((VV, XV) => (VV[XV] = tV[XV], VV)), {}),
            IV = Object.keys(VV).filter((VV => XV[VV])).reduce(((XV, PV) => (XV[PV] = VV[PV], XV)), {});
          return this._receivedFeatureFlags({
            featureFlags: XV,
            featureFlagPayloads: IV
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(VV, XV, PV) {
        var tV, pV;
        const fV = (null == PV ? void 0 : PV.merge) && null !== (tV = this._prop("$enabled_feature_flags")) && void 0 !== tV ? tV : {},
          IV = (null == PV ? void 0 : PV.merge) && null !== (pV = this._prop("$feature_flag_payloads")) && void 0 !== pV ? pV : {},
          SV = sp(sp({}, fV), VV),
          gV = sp(sp({}, IV), XV),
          jV = {};
        for (const [ZV, cV] of Object.entries(SV)) jV[ZV] = {
          key: ZV,
          enabled: wf(cV),
          variant: nf(cV),
          reason: void 0,
          metadata: lP(null == gV ? void 0 : gV[ZV]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: gV[ZV]
          }
        };
        this._receivedFeatureFlags({
          flags: jV
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const VV = this._prop(gV),
          XV = this._prop(sV),
          PV = this._prop(YV);
        if (!PV && !XV) return VV || {};
        const tV = JI({}, VV || {}),
          pV = [...new Set([...Object.keys(PV || {}), ...Object.keys(XV || {})])];
        for (const SV of pV) {
          var fV, IV;
          const VV = tV[SV],
            pV = null == XV ? void 0 : XV[SV],
            gV = lP(pV) ? null !== (fV = null == VV ? void 0 : VV.enabled) && void 0 !== fV && fV : !!pV,
            jV = lP(pV) ? null == VV ? void 0 : VV.variant : "string" == typeof pV ? pV : void 0,
            ZV = null == PV ? void 0 : PV[SV],
            cV = sp(sp({}, VV), {}, {
              enabled: gV,
              variant: gV ? null != jV ? jV : null == VV ? void 0 : VV.variant : void 0
            });
          gV !== (null == VV ? void 0 : VV.enabled) && (cV.original_enabled = null == VV ? void 0 : VV.enabled), jV !== (null == VV ? void 0 : VV.variant) && (cV.original_variant = null == VV ? void 0 : VV.variant), ZV && (cV.metadata = sp(sp({}, null == VV ? void 0 : VV.metadata), {}, {
            payload: ZV,
            original_payload: null == VV || null === (IV = VV.metadata) || void 0 === IV ? void 0 : IV.payload
          })), tV[SV] = cV
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: VV,
          overriddenPayloads: PV,
          finalDetails: tV
        }), this._override_warning = !0), tV
      }
      getAllFeatureFlags() {
        const VV = this.getFlagVariants(),
          XV = this.getFlagPayloads();
        return Object.keys(VV).map((PV => {
          const tV = VV[PV];
          return {
            key: PV,
            enabled: wf(tV),
            variant: nf(tV),
            payload: Tf(XV[PV])
          }
        }))
      }
      getFlagVariants() {
        const VV = this._prop(kV),
          XV = this._prop(sV);
        if (!XV) return VV || {};
        const PV = JI({}, VV || {}),
          tV = Object.keys(XV);
        for (let pV = 0; tV.length > pV; pV++) PV[tV[pV]] = XV[tV[pV]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: VV,
          overriddenFlags: XV,
          finalFlags: PV
        }), this._override_warning = !0), PV
      }
      getFlagPayloads() {
        const VV = this._prop(eV),
          XV = this._prop(YV);
        if (!XV) return VV || {};
        const PV = JI({}, VV || {}),
          tV = Object.keys(XV);
        for (let pV = 0; tV.length > pV; pV++) PV[tV[pV]] = XV[tV[pV]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: VV,
          overriddenPayloads: XV,
          finalPayloads: PV
        }), this._override_warning = !0), PV
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((VV => {
          try {
            VV()
          } catch (VV) {
            this._logger.error("Error while running feature flags reloading callback", VV)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((VV => {
          this._pendingReloads.add(VV), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(VV, XV) {
        VV.forEach((VV => VV({
          status: XV
        }))), VV.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(VV) {
        return this._reloadingHandlers.push(VV), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((XV => XV !== VV))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(VV) {
        this.$anon_distinct_id = VV
      }
      setReloadingPaused(VV) {
        this._reloadingDisabled = VV
      }
      resetFlagCallReported() {
        this._remove(wV)
      }
      _callFlagsEndpoint(VV) {
        var XV;
        this._clearDebouncer();
        const PV = this._client;
        if (!PV || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const tV = {
          token: PV.projectToken,
          distinct_id: PV.distinctId,
          groups: PV.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: sp(sp(sp({}, PV.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: PV.library.name,
            $lib_version: PV.library.version
          }),
          group_properties: this._prop(LV),
          timezone: vg()
        };
        lP(PV.deviceId) || (tV.$device_id = PV.deviceId), ((null == VV ? void 0 : VV.disableFlags) || this._config.featureFlagsDisabled) && (tV.disable_flags = !0);
        const pV = this._getValidEvaluationEnvironments();
        pV.length && (tV.evaluation_contexts = pV);
        const fV = this._getValidFlagKeys();
        lP(fV) || (tV.flag_keys = fV);
        const IV = this._config.onlyEvaluateSurveyFeatureFlags,
          SV = "/flags/?v=2" + (IV ? "&only_evaluate_survey_feature_flags=true" : ""),
          gV = this._requestGeneration,
          ZV = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = ZV, this._requestInFlight = !0;
        const cV = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          bV = VV => {
            var XV, PV;
            const pV = null !== (XV = VV.json) && void 0 !== XV ? XV : {},
              fV = 200 !== VV.statusCode;
            if (this._requestInFlight = !1, gV !== this._requestGeneration) return void cV();
            if (this._trackStatusZeroReachability(VV.statusCode), fV || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), tV.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(ZV, "skipped");
            this._flagsLoadedFromRemote = !fV;
            const SV = [];
            VV.error ? SV.push(VV.error instanceof Error && "AbortError" === VV.error.name ? "timeout" : VV.error instanceof Error ? qb : "unknown_error") : 200 !== VV.statusCode && SV.push(`api_error_${VV.statusCode}`), pV.errorsWhileComputingFlags && SV.push("errors_while_computing_flags");
            const bV = !!(null === (PV = pV.quotaLimited) || void 0 === PV ? void 0 : PV.includes("feature_flags"));
            bV && SV.push("quota_limited"), this._set({
              [jV]: SV
            }), bV ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : tV.disable_flags || this._receivedFeatureFlags(pV, fV, {
              partialResponse: IV
            }), this._settleReloads(ZV, tV.disable_flags ? "skipped" : SV.length || !pV.flags && !pV.featureFlags ? "error" : "loaded"), cV()
          },
          kV = VV => {
            this._requestInFlight = !1, gV === this._requestGeneration ? (this._set({
              [jV]: [qb]
            }), this._logger.error("Feature flag request failed", VV), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(ZV, "error"), cV()) : cV()
          };
        let TV = null !== (XV = this._config.requestMaxRetries) && void 0 !== XV ? XV : 1;
        const wV = () => TV > 0 && gV === this._requestGeneration,
          nV = () => {
            if (gV !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(ZV, "skipped"), void cV();
            try {
              PV.sendRequest(SV, {
                target: "flags",
                method: "POST",
                body: tV,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((VV => {
                if ((VV => ob.includes(VV.statusCode) || (VV => 0 === VV.statusCode && VV.error instanceof Error && "AbortError" === VV.error.name)(VV))(VV) && wV()) return TV--, void setTimeout(nV, 500);
                bV(VV)
              })).catch(kV)
            } catch (VV) {
              kV(VV)
            }
          };
        nV()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Bg(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(VV) {
        this._consecutiveStatusZeroFailures = Qg(VV, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var PV;
        if (XV.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + VV + Qb);
        if (this._checkAndTriggerStaleRefresh()) return;
        const tV = this.getFeatureFlagResult(VV, XV);
        return null !== (PV = null == tV ? void 0 : tV.variant) && void 0 !== PV ? PV : null == tV ? void 0 : tV.enabled
      }
      getFeatureFlagDetails(VV) {
        return this.getFlagsWithDetails()[VV]
      }
      getFeatureFlagPayload(VV) {
        const XV = this.getFeatureFlagResult(VV, {
          send_event: !1
        });
        return null == XV ? void 0 : XV.payload
      }
      getFeatureFlagResult(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (XV.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + VV + Qb);
        if (this._checkAndTriggerStaleRefresh()) return;
        const PV = this.getFlagVariants(),
          tV = VV in PV,
          pV = PV[VV],
          fV = this.getFlagPayloads()[VV],
          IV = String(pV),
          SV = this._prop("$feature_flag_request_id") || void 0,
          gV = this._prop("$feature_flag_evaluated_at") || void 0;
        let jV, ZV = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var cV;
          const VV = null === (cV = this._client) || void 0 === cV || null === (cV = cV.session) || void 0 === cV ? void 0 : cV.sessionId,
            XV = this._prop(nV);
          VV && VV !== XV && (ZV = {}, jV = VV)
        }
        if (!XV.send_event && "send_event" in XV) jV && this._set({
          [wV]: ZV,
          [nV]: jV
        });
        else if (VV in ZV && ZV[VV].includes(IV)) jV && this._set({
          [wV]: ZV,
          [nV]: jV
        });
        else {
          var bV, kV, LV, TV, eV, sV, YV, UV, CV, lV, EV, OV, FV;
          sP(ZV[VV]) ? ZV[VV].push(IV) : ZV[VV] = [IV], this._set(sp({
            [wV]: ZV
          }, jV ? {
            [nV]: jV
          } : {}));
          const XV = this.getFeatureFlagDetails(VV),
            PV = [...null !== (bV = this._prop("$feature_flag_errors")) && void 0 !== bV ? bV : []];
          lP(pV) && PV.push("flag_missing");
          const tV = {
            $feature_flag: VV,
            $feature_flag_response: pV,
            $feature_flag_payload: null != fV ? fV : null,
            $feature_flag_request_id: SV,
            $feature_flag_evaluated_at: gV,
            $feature_flag_bootstrapped_response: null !== (kV = null === (LV = this._config.bootstrap) || void 0 === LV || null === (LV = LV.featureFlags) || void 0 === LV ? void 0 : LV[VV]) && void 0 !== kV ? kV : null,
            $feature_flag_bootstrapped_payload: null !== (TV = null === (eV = this._config.bootstrap) || void 0 === eV || null === (eV = eV.featureFlagPayloads) || void 0 === eV ? void 0 : eV[VV]) && void 0 !== TV ? TV : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          lP(null == XV || null === (sV = XV.metadata) || void 0 === sV ? void 0 : sV.has_experiment) || (tV.$feature_flag_has_experiment = XV.metadata.has_experiment), lP(null == XV || null === (YV = XV.metadata) || void 0 === YV ? void 0 : YV.version) || (tV.$feature_flag_version = XV.metadata.version);
          const cV = null !== (UV = null == XV || null === (CV = XV.reason) || void 0 === CV ? void 0 : CV.description) && void 0 !== UV ? UV : null == XV || null === (lV = XV.reason) || void 0 === lV ? void 0 : lV.code;
          cV && (tV.$feature_flag_reason = cV), (null == XV || null === (EV = XV.metadata) || void 0 === EV ? void 0 : EV.id) && (tV.$feature_flag_id = XV.metadata.id), lP(null == XV ? void 0 : XV.original_variant) && lP(null == XV ? void 0 : XV.original_enabled) || (tV.$feature_flag_original_response = lP(XV.original_variant) ? XV.original_enabled : XV.original_variant), (null == XV || null === (OV = XV.metadata) || void 0 === OV ? void 0 : OV.original_payload) && (tV.$feature_flag_original_payload = null == XV || null === (FV = XV.metadata) || void 0 === FV ? void 0 : FV.original_payload), PV.length && (tV.$feature_flag_error = PV.join(",")), this._captureFeatureFlagCalled(tV)
        }
        return tV ? {
          key: VV,
          enabled: !!pV,
          variant: "string" == typeof pV ? pV : void 0,
          payload: Tf(fV)
        } : void 0
      }
      _captureFeatureFlagCalled(VV) {
        try {
          var XV;
          null === (XV = this._client) || void 0 === XV || XV.capture("$feature_flag_called", VV)
        } catch (VV) {
          this._logger.error("Failed to capture feature flag call", VV)
        }
      }
      getRemoteConfigPayload(VV, XV) {
        this._getRemoteConfigPayload(VV, XV)
      }
      _getRemoteConfigPayload(VV, XV) {
        var PV = this;
        return GP((function*() {
          const tV = PV._client;
          if (!tV) return;
          const pV = {
              distinct_id: tV.distinctId,
              token: tV.projectToken,
              person_properties: {
                $lib: tV.library.name,
                $lib_version: tV.library.version
              }
            },
            fV = PV._getValidEvaluationEnvironments();
          fV.length && (pV.evaluation_contexts = fV);
          const IV = PV._getValidFlagKeys();
          let SV;
          lP(IV) || (pV.flag_keys = IV);
          try {
            var gV;
            const XV = null === (gV = (yield tV.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: pV,
              compression: PV._config.compression,
              sentAt: "body",
              timeoutMs: PV._config.requestTimeoutMs
            })).json) || void 0 === gV ? void 0 : gV.featureFlagPayloads;
            SV = (null == XV ? void 0 : XV[VV]) || void 0
          } catch (VV) {
            return void PV._logger.error("Remote config feature flag request failed", VV)
          }
          try {
            XV(SV)
          } catch (VV) {
            PV._logger.error("Remote config feature flag callback failed", VV)
          }
        }))()
      }
      isFeatureEnabled(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (XV.fresh && !this._flagsLoadedFromRemote) return XV.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + VV + Qb), XV.defaultValue;
        const PV = this.getFeatureFlag(VV, XV);
        return lP(PV) ? XV.defaultValue : !!PV
      }
      addFeatureFlagsHandler(VV) {
        this.featureFlagEventHandlers.push(VV)
      }
      removeFeatureFlagsHandler(VV) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((XV => XV !== VV))
      }
      receivedFeatureFlags(VV, XV, PV) {
        this._receivedFeatureFlags(VV, XV, PV)
      }
      _receivedFeatureFlags(VV, XV, PV) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const tV = function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            pV = arguments.length > 4 ? arguments[4] : void 0,
            fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Db;
          const IV = ((VV, XV) => {
              const PV = VV.flags;
              if (PV) {
                const XV = Object.fromEntries(Object.keys(PV).map((VV => {
                    var XV;
                    return [VV, null !== (XV = PV[VV].variant) && void 0 !== XV ? XV : PV[VV].enabled]
                  }))),
                  tV = Object.fromEntries(Object.keys(PV).filter((VV => PV[VV].enabled)).filter((VV => {
                    var XV;
                    return !lP(null === (XV = PV[VV].metadata) || void 0 === XV ? void 0 : XV.payload)
                  })).map((VV => {
                    var XV;
                    return [VV, null === (XV = PV[VV].metadata) || void 0 === XV ? void 0 : XV.payload]
                  })));
                return sp(sp({}, VV), {}, {
                  featureFlags: XV,
                  featureFlagPayloads: tV
                })
              }
              return VV.featureFlags && XV.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), VV
            })(VV, fV),
            jV = IV.flags,
            LV = IV.featureFlags,
            TV = IV.featureFlagPayloads;
          if (!LV) return;
          const wV = VV.requestId,
            nV = VV.evaluatedAt;
          if (sP(LV)) {
            fV.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const VV = {};
            if (LV)
              for (let XV = 0; LV.length > XV; XV++) VV[LV[XV]] = !0;
            return {
              [SV]: LV,
              [kV]: VV,
              [bV]: !1
            }
          }
          let sV = LV,
            YV = TV,
            UV = jV;
          if (null == pV ? void 0 : pV.partialResponse) {
            const VV = Object.keys(sV),
              pV = YV || {};
            sV = sp(sp({}, XV), sV), YV = sp(sp({}, PV), pV), VV.forEach((VV => {
              VV in pV || null == YV || delete YV[VV]
            })), UV = sp(sp({}, tV), UV)
          } else if (VV.errorsWhileComputingFlags)
            if (jV) {
              const VV = new Set(Object.keys(jV).filter((VV => {
                var XV;
                return !(null === (XV = jV[VV]) || void 0 === XV ? void 0 : XV.failed)
              })));
              sV = sp(sp({}, XV), Object.fromEntries(Object.entries(sV).filter((XV => {
                let [PV] = XV;
                return VV.has(PV)
              }))));
              const pV = Object.fromEntries(Object.entries(YV || {}).filter((XV => {
                let [PV] = XV;
                return VV.has(PV)
              })));
              YV = sp(sp({}, PV), pV), VV.forEach((VV => {
                VV in pV || null == YV || delete YV[VV]
              })), UV = sp(sp({}, tV), Object.fromEntries(Object.entries(UV || {}).filter((XV => {
                let [PV] = XV;
                return VV.has(PV)
              }))))
            } else sV = sp(sp({}, XV), sV), YV = sp(sp({}, PV), YV), UV = sp(sp({}, tV), UV);
          return sp(sp({
            [SV]: Object.keys(Jb(sV)),
            [kV]: sV || {},
            [eV]: YV || {},
            [gV]: UV || {},
            [bV]: !0 === VV.minimalFlagCalledEvents
          }, wV ? {
            [cV]: wV
          } : {}), nV ? {
            [ZV]: nV
          } : {})
        }(VV, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), PV, this._logger);
        if (tV)
          if (!1 === (null == PV ? void 0 : PV.persist)) {
            const VV = !lP(this._client.kv.get(kV));
            this._bootstrapState = tV, VV || this._set(tV)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(tV, VV, !!(null == PV ? void 0 : PV.partialResponse)), this._set(tV);
        else XV && this._fallBackToPersistedFlags();
        XV || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(XV)
      }
      override(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: VV,
          suppressWarning: XV
        })
      }
      overrideFeatureFlags(VV) {
        this._overrideFeatureFlags(VV)
      }
      _overrideFeatureFlags(VV) {
        if (this._client) {
          if (!1 === VV) return this._remove([sV, YV]), this._fireFeatureFlagsCallbacks(), void Bb.info("All overrides cleared");
          if (sP(VV)) return this._set({
            [sV]: Gb(VV)
          }), this._fireFeatureFlagsCallbacks(), void Bb.info("Flag overrides set", {
            flags: VV
          });
          if (VV && "object" == typeof VV && ("flags" in VV || "payloads" in VV)) {
            var XV;
            const PV = VV;
            this._override_warning = Boolean(null !== (XV = PV.suppressWarning) && void 0 !== XV && XV);
            const tV = {},
              pV = PV.flags,
              fV = PV.payloads;
            return pV && (tV[sV] = sP(pV) ? Gb(pV) : pV), fV && (tV[YV] = fV), Object.keys(tV).length && this._set(tV), !1 === pV && !1 === fV ? this._remove([sV, YV]) : !1 === pV ? this._remove(sV) : !1 === fV && this._remove(YV), this._fireFeatureFlagsCallbacks(), !1 === pV ? Bb.info("Flag overrides cleared") : pV && Bb.info("Flag overrides set", {
              flags: pV
            }), void(!1 === fV ? Bb.info("Payload overrides cleared") : fV && Bb.info("Payload overrides set", {
              payloads: fV
            }))
          }
          if (VV && "object" == typeof VV) return this._set({
            [sV]: VV
          }), this._fireFeatureFlagsCallbacks(), void Bb.info("Flag overrides set", {
            flags: VV
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: VV
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(VV) {
        if (this.addFeatureFlagsHandler(VV), this._hasLoadedFlags) {
          const {
            flags: XV,
            flagVariants: PV
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            VV(XV, PV)
          } catch (VV) {
            this._logger.error("Error while running feature flags callback", VV)
          }
        }
        return () => this.removeFeatureFlagsHandler(VV)
      }
      updateEarlyAccessFeatureEnrollment(VV, XV, PV) {
        var tV;
        const pV = (this._prop("$early_access_features") || []).find((XV => XV.flagKey === VV)),
          fV = {
            [`$feature_enrollment/${VV}`]: XV
          },
          IV = {
            $feature_flag: VV,
            $feature_enrollment: XV,
            $set: fV
          };
        pV && (IV.$early_access_feature_name = pV.name), PV && (IV.$feature_enrollment_stage = PV);
        const gV = sp(sp({}, this.getFlagVariants()), {}, {
          [VV]: XV
        });
        null === (tV = this._crossTabPersistence) || void 0 === tV || tV.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [VV],
          $enabled_feature_flags: [VV],
          $stored_person_properties: Object.keys(fV)
        }), this._set({
          [SV]: Object.keys(Jb(gV)),
          [kV]: gV,
          [TV]: sp(sp({}, this._prop("$stored_person_properties") || {}), fV)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var jV;
          null === (jV = this._client) || void 0 === jV || jV.capture("$feature_enrollment_update", IV)
        } catch (VV) {
          this._logger.error("Failed to capture early access feature enrollment", VV)
        }
      }
      getEarlyAccessFeatures(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const tV = this._prop(IV);
        !tV || XV ? this._getEarlyAccessFeatures(VV, PV) : VV(tV)
      }
      _getEarlyAccessFeatures(VV, XV) {
        var PV = this;
        return GP((function*() {
          const tV = PV._client;
          if (!tV) return;
          const pV = XV ? `&${XV.map((VV=>`stage=${VV}`)).join("&")}` : "";
          let fV;
          try {
            const VV = yield tV.sendRequest(`/api/early_access_features/?token=${tV.projectToken}${pV}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!VV.json) return;
            fV = VV.json.earlyAccessFeatures, PV._set({
              [IV]: fV
            })
          } catch (VV) {
            return void PV._logger.error("Early access feature request failed", VV)
          }
          try {
            VV(fV)
          } catch (VV) {
            PV._logger.error("Early access feature callback failed", VV)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const VV = this.getFlags(),
          XV = this.getFlagVariants();
        return {
          flags: VV.filter((VV => XV[VV])),
          flagVariants: Object.keys(XV).filter((VV => XV[VV])).reduce(((VV, PV) => (VV[PV] = XV[PV], VV)), {})
        }
      }
      _fireFeatureFlagsCallbacks(VV) {
        this._rebuildEventProperties();
        const {
          flags: XV,
          flagVariants: PV
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((tV => {
          try {
            tV(XV, PV, {
              errorsLoading: VV
            })
          } catch (VV) {
            this._logger.error("Error while running feature flags callback", VV)
          }
        }))
      }
      setPersonPropertiesForFlags(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(VV, XV)
      }
      _setPersonPropertiesForFlags(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const PV = this._prop("$stored_person_properties") || {},
          tV = (null == VV ? void 0 : VV.$set) || ((null == VV ? void 0 : VV.$set_once) ? {} : VV),
          pV = null == VV ? void 0 : VV.$set_once,
          fV = {};
        if (pV)
          for (const IV in pV)({}).hasOwnProperty.call(pV, IV) && (IV in PV || (fV[IV] = pV[IV]));
        this._set({
          [TV]: sp(sp(sp({}, PV), fV), tV)
        }), XV && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const PV = sp({}, this._prop("$stored_person_properties") || {});
        VV.forEach((VV => {
          delete PV[VV]
        })), this._set({
          [TV]: PV
        }), XV && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(TV), VV && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const PV = this._prop("$stored_group_properties") || {},
          tV = sp({}, PV);
        for (const pV of Object.keys(VV)) tV[pV] = sp(sp({}, PV[pV]), VV[pV]);
        this._set({
          [LV]: tV
        }), XV && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(VV) {
        if (VV) {
          const XV = this._prop("$stored_group_properties") || {};
          this._set({
            [LV]: sp(sp({}, XV), {}, {
              [VV]: {}
            })
          })
        } else this._remove(LV)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "iV"), this._settleReloads(this._activeReloads, "iV"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const Rb = hI("[FeatureFlags]");
    var Mb = class {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(VV, XV)
      }
      update(VV, XV) {
        this._snapshot = ((VV, XV) => {
          var PV, tV, pV, fV, IV, SV, gV, jV;
          return {
            bootstrap: {
              featureFlags: null !== (PV = null === (tV = VV.bootstrap) || void 0 === tV ? void 0 : tV.featureFlags) && void 0 !== PV ? PV : void 0,
              featureFlagPayloads: null !== (pV = null === (fV = VV.bootstrap) || void 0 === fV ? void 0 : fV.featureFlagPayloads) && void 0 !== pV ? pV : void 0
            },
            remoteRequestsDisabled: XV,
            featureFlagsDisabled: !!VV.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!VV.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!VV.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: VV.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (IV = VV.remote_config_refresh_interval_ms) && void 0 !== IV ? IV : 3e5,
            idleRefreshBackoff: lP(VV.remote_config_refresh_interval_ms),
            requestTimeoutMs: VV.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (SV = VV.feature_flag_request_max_retries) && void 0 !== SV ? SV : 1),
            compression: VV.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (gV = null !== (jV = VV.evaluation_contexts) && void 0 !== jV ? jV : VV.evaluation_environments) && void 0 !== gV ? gV : [],
            flagKeys: sP(VV.flag_keys) ? VV.flag_keys : void 0
          }
        })(VV, XV), !VV.evaluation_environments || VV.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (Rb.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), lP(VV.flag_keys) || sP(VV.flag_keys) || Rb.error("Invalid flag_keys found:", VV.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Ab = VV => vP(VV) && ("RangeError" === VV.name && 0 === VV.message.indexOf("Maximum call stack size exceeded") || "InternalError" === VV.name && "too much recursion" === VV.message),
      yb = hI("[Error tracking]"),
      xb = "webkit-masked-url:",
      Hb = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      mb = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", xb],
      Vk = ["__firefox__", "__gCrWeb"],
      Xk = "Refusing to render web experiment since the viewer is a likely bot",
      Pk = {
        icontains: (VV, XV) => XV.toLowerCase().indexOf(VV.toLowerCase()) > -1,
        not_icontains: (VV, XV) => -1 === XV.toLowerCase().indexOf(VV.toLowerCase()),
        regex: (VV, XV) => tc(XV, VV),
        not_regex: (VV, XV) => !tc(XV, VV),
        exact: (VV, XV) => XV === VV,
        is_not: (VV, XV) => XV !== VV
      },
      tk = hI("[Conversations]"),
      pk = "Conversations not available yet.";

    function fk(VV, XV) {
      var PV, tV, pV, fV, IV, SV, gV;
      const jV = null !== (PV = null == VV ? void 0 : VV.flushIntervalMs) && void 0 !== PV ? PV : 3e3,
        ZV = null !== (tV = null == VV ? void 0 : VV.maxBufferSize) && void 0 !== tV ? tV : 100,
        cV = (null == XV ? void 0 : XV.consoleCapture) ? void 0 : null !== (pV = null == VV ? void 0 : VV.maxLogsPerInterval) && void 0 !== pV ? pV : 1e3,
        bV = lP(cV) ? Math.max(ZV, 2048) : Math.max(ZV, cV),
        kV = sp(sp({}, function() {
          let VV = "",
            XV = "";
          try {
            var PV;
            const tV = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              pV = null == tV || null === (PV = tV.navigator) || void 0 === PV ? void 0 : PV.userAgent;
            pV && ([VV, XV] = xt(pV))
          } catch (VV) {}
          return function(VV, XV) {
            const PV = function(VV) {
              if (VV) return {}.hasOwnProperty.call(lI, VV) ? lI[VV] : VV
            }(VV);
            return sp(sp({}, PV ? {
              "os.name": PV
            } : {}), XV ? {
              "os.version": XV
            } : {})
          }(VV, XV)
        }()), null == VV ? void 0 : VV.resourceAttributes);
      return {
        serviceName: null !== (fV = null !== (IV = null == kV ? void 0 : kV["service.name"]) && void 0 !== IV ? IV : null == VV ? void 0 : VV.serviceName) && void 0 !== fV ? fV : null == XV ? void 0 : XV.serviceNameDefault,
        serviceVersion: null !== (SV = null == kV ? void 0 : kV["service.version"]) && void 0 !== SV ? SV : null == VV ? void 0 : VV.serviceVersion,
        environment: null !== (gV = null == kV ? void 0 : kV["deployment.environment"]) && void 0 !== gV ? gV : null == VV ? void 0 : VV.environment,
        resourceAttributes: kV,
        beforeSend: null == VV ? void 0 : VV.beforeSend,
        flushIntervalMs: jV,
        maxBufferSize: ZV,
        maxQueueSize: bV,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: jV,
        maxLogsPerInterval: cV,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const Ik = ["debug", "log", "warn", "error", "info"],
      Sk = VV => {
        for (; null == VV ? void 0 : VV.__rrweb_original__;) VV = VV.__rrweb_original__;
        return VV
      },
      gk = "console",
      jk = "__posthogHandledLogsRequestError",
      Zk = (VV, XV) => {
        const PV = VV instanceof Error ? VV : new Error(XV);
        return PV[jk] = !0, PV
      },
      ck = VV => !!VV && "object" == typeof VV && !0 === VV[jk];
    var bk = class {
      get _coreLogger() {
        var VV = this;
        return sp(sp({}, this._logger), {}, {
          error: function() {
            for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
            PV.some(ck) || VV._logger.error(...PV)
          }
        })
      }
      constructor(VV, XV) {
        var PV;
        this._configSource = VV, this._getSdkContext = XV, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = hI("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var VV, XV;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (VV = this._core) || void 0 === VV || VV.onReconnect(), null === (XV = this._consoleCore) || void 0 === XV || XV.onReconnect())
        }, this._isLogsEnabled = !!(null === (PV = VV.get()) || void 0 === PV ? void 0 : PV.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (tV) {
            this._window = void 0
          }
          this._window && (HI(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(VV, XV, PV, tV) {
        this._listenForReconnect();
        const pV = fk(this._configSource.get(), PV);
        return [new zI(this._createHost(VV, XV), pV, this._coreLogger, (() => this._getSdkContext()), (VV => VV()), void 0, tV), pV]
      }
      _getCore() {
        const VV = this._configSource.get();
        var XV;
        return this._core && this._resolvedFrom === VV || (null === (XV = this._core) || void 0 === XV || XV.reset(), this._resolvedFrom = VV, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (VV => {
          this._queue = VV
        }))), this._core
      }
      _getConsoleCore() {
        const VV = this._configSource.get();
        var XV;
        return this._consoleCore && this._consoleResolvedFrom === VV || (null === (XV = this._consoleCore) || void 0 === XV || XV.reset(), this._consoleResolvedFrom = VV, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (VV => {
          this._consoleQueue = VV
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, gk)), this._consoleCore
      }
      setup(VV) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = VV, this._logger = VV.logger.createLogger("[logs]"), lb(VV.kv.initialize(), (() => {
          this._disposed || this._finishSetup(VV)
        }))
      }
      _finishSetup(VV) {
        var XV;
        this._listenForReconnect(), (null === (XV = this._configSource.get()) || void 0 === XV ? void 0 : XV.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && VV.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let PV = !1;
        const tV = VV.onRemoteConfig((VV => {
          var XV;
          PV = VV.ok && !0 === (null === (XV = VV.config.logs) || void 0 === XV ? void 0 : XV.captureConsoleLogs), this.onRemoteConfig(VV)
        }));
        this._disposed ? tV.dispose() : (this._remoteConfigSubscription = tV, PV || this.loadIfEnabled())
      }
      dispose() {
        var VV, XV, PV, tV, pV, fV, IV;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (VV = this._remoteConfigSubscription) || void 0 === VV || VV.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (XV = this._window) || void 0 === XV || XV.removeEventListener("online", this._onReconnect), null === (PV = this._consoleLogsDispose) || void 0 === PV || PV.call(this), this._consoleLogsDispose = void 0, null === (tV = this._core) || void 0 === tV || tV.clearQueue(), null === (pV = this._consoleCore) || void 0 === pV || pV.clearQueue(), null === (fV = this._core) || void 0 === fV || fV.reset(), null === (IV = this._consoleCore) || void 0 === IV || IV.reset())
      }
      onRemoteConfig(VV) {
        var XV, PV;
        if (this._disposed) return;
        const tV = VV.ok ? null === (XV = VV.config.logs) || void 0 === XV ? void 0 : XV.captureConsoleLogs : void 0;
        KP(tV) ? this._stopRecorderStartedByPersistedHint() : (null === (PV = this._client) || void 0 === PV || PV.kv.set(this._configSource.captureHintKey, !!tV), tV ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var VV, XV, PV, tV;
        this._stopConsoleRecorder(), null === (VV = this._core) || void 0 === VV || VV.clearQueue(), this._queue = [], null === (XV = this._core) || void 0 === XV || XV.reset(), null === (PV = this._consoleCore) || void 0 === PV || PV.clearQueue(), this._consoleQueue = [], null === (tV = this._consoleCore) || void 0 === tV || tV.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(VV) {
        !this._disposed && this._client && this._getCore().captureLog(VV)
      }
      captureConsoleLog(VV) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(VV)
      }
      captureBufferedConsoleLog(VV, XV, PV) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(VV, {
          context: XV,
          occurredAtMs: PV
        })
      }
      _onOptOut() {
        var VV;
        this._stopConsoleRecorder(), null === (VV = this._consoleCore) || void 0 === VV || VV.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var VV, XV = this;
        if (this._isRecordingConsole || !(null === (VV = this._window) || void 0 === VV ? void 0 : VV.console)) return;
        const PV = fk(this._configSource.get()).maxBufferSize;
        let tV = !0;
        this._consoleRecorderUnpatchers.push((() => {
          tV = !1
        }));
        for (const pV of Ik) {
          let fV;
          try {
            fV = Sk(this._window.console[pV])
          } catch (VV) {
            continue
          }
          fV && this._consoleRecorderUnpatchers.push(fb(this._window.console, pV, (VV => {
            const IV = function() {
              for (var fV = arguments.length, IV = new Array(fV), SV = 0; SV < fV; SV++) IV[SV] = arguments[SV];
              try {
                tV && XV._recordConsoleEntry(pV, IV, PV)
              } catch (pV) {}
              return VV.apply(XV._window.console, IV)
            };
            return IV.__rrweb_original__ = fV, IV
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(VV, XV, PV) {
        var tV;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== XV.length)
          if (null === (tV = this._client) || void 0 === tV ? void 0 : tV.canCapture) {
            if (PV > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: VV,
                  args: XV,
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
          for (const VV of this._consoleRecorderUnpatchers) VV();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const VV = this._consoleBuffer;
        return this._stopConsoleRecorder(), VV
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (VV, XV) => this.captureLog({
            body: VV,
            level: "trace",
            attributes: XV
          }),
          debug: (VV, XV) => this.captureLog({
            body: VV,
            level: "debug",
            attributes: XV
          }),
          info: (VV, XV) => this.captureLog({
            body: VV,
            level: "info",
            attributes: XV
          }),
          warn: (VV, XV) => this.captureLog({
            body: VV,
            level: "warn",
            attributes: XV
          }),
          error: (VV, XV) => this.captureLog({
            body: VV,
            level: "error",
            attributes: XV
          }),
          fatal: (VV, XV) => this.captureLog({
            body: VV,
            level: "fatal",
            attributes: XV
          })
        }), this._capture_logger
      }
      flushLogs(VV) {
        this._client && (VV ? this._flushViaTransport(VV) : (this._core && this._core.flush().catch((VV => this._logFlushError(VV))), this._consoleCore && this._consoleCore.flush().catch((VV => this._logFlushError(VV)))))
      }
      flush() {
        var VV = this;
        return GP((function*() {
          var XV, PV;
          const tV = null === (XV = VV._core) || void 0 === XV ? void 0 : XV.flush().catch((XV => VV._logFlushError(XV))),
            pV = null === (PV = VV._consoleCore) || void 0 === PV ? void 0 : PV.flush().catch((XV => VV._logFlushError(XV)));
          yield tV, yield pV
        }))()
      }
      _logFlushError(VV) {
        ck(VV) || this._logger.error("PostHog logs flush failed:", VV)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const VV = this._getConsoleLoader();
        if (VV) {
          this._isLoading = !0;
          try {
            VV(((VV, XV) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (VV || !XV) this._logger.error("Could not load logs script", VV), this._stopConsoleRecorder();
                else {
                  const VV = this._takeConsoleBuffer();
                  this._consoleLogsDispose = XV.initialize(this._client), this._isLoaded = !0, VV.length > 0 && XV.replay(this._client, VV)
                }
            }))
          } catch (VV) {
            throw this._isLoading = !1, VV
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(VV, XV) {
        const PV = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !PV.canCapture
          },
          getPersistedProperty: XV => XV === gP.LogsQueue ? VV() : void 0,
          setPersistedProperty(VV, PV) {
            VV === gP.LogsQueue && XV(null != PV ? PV : [])
          },
          _sendLogsBatch: VV => this._sendLogsBatch(VV),
          getLibraryId: () => PV.library.name,
          getLibraryVersion: () => PV.library.version
        }
      }
      _sendLogsBatch(VV) {
        return new Promise((XV => {
          if (Bg(this._consecutiveStatusZeroFailures, 3)) return void XV({
            kind: "fatal",
            error: Zk(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let PV = !1;
          const tV = VV => {
              PV || (PV = !0, clearTimeout(pV), XV(VV))
            },
            pV = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), tV({
                kind: "retry-later",
                error: Zk(void 0, "logs request timed out")
              })
            }), 9e4),
            fV = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: VV,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((VV => {
            var XV;
            const PV = VV.statusCode;
            this._trackEndpointReachability(PV, fV), PV >= 200 && 300 > PV ? tV({
              kind: "ok"
            }) : 413 === PV ? tV({
              kind: "too-large"
            }) : 0 !== PV && 408 !== PV && 429 !== PV && 500 > PV ? tV({
              kind: "fatal",
              error: new Error(`logs request failed with status ${PV}`)
            }) : 0 === PV ? (VV.error || this._logger.warn("Logs request failed before receiving an HTTP response"), tV({
              kind: "retry-later",
              error: Zk(VV.error, "logs request failed before receiving an HTTP response")
            })) : tV({
              kind: "retry-later",
              error: null !== (XV = VV.error) && void 0 !== XV ? XV : new Error(`logs request failed with status ${PV}`)
            })
          }), (VV => {
            tV({
              kind: "retry-later",
              error: VV
            })
          }))
        }))
      }
      _trackEndpointReachability(VV, XV) {
        (0 !== VV || XV) && (this._consecutiveStatusZeroFailures = Qg(VV, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(VV) {
        this._queue.length > 0 && this._drainQueueViaTransport(VV, this._queue, this._resolvedConfig, this._client.library.name, (VV => {
          this._queue = VV
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(VV, this._consoleQueue, this._consoleResolvedConfig, gk, (VV => {
          this._consoleQueue = VV
        }))
      }
      _drainQueueViaTransport(VV, XV, PV, tV, pV) {
        if (0 === XV.length) return;
        const fV = XV.map((VV => VV.record));
        pV([]);
        const IV = WI(fV, rI(PV, this._client.library.name, this._client.library.version), tV, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: IV,
          compression: "best-available",
          transport: VV,
          timeoutMs: 6e4
        }).catch((VV => this._logFlushError(VV)))
      }
    };
    const kk = hI("[NetworkMetrics]"),
      Lk = () => {
        var VV;
        return (null == yX || null === (VV = yX.performance) || void 0 === VV ? void 0 : VV.now) ? yX.performance.now() : Date.now()
      },
      Tk = {
        "http:": 80,
        "https:": 443
      },
      wk = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      nk = (VV, XV) => {
        var PV;
        const tV = String(XV);
        return {
          method: String(VV).toUpperCase(),
          url: (null === (PV = hg(tV)) || void 0 === PV ? void 0 : PV.href) || tV
        }
      },
      ek = function(VV, XV, PV, tV, pV, fV) {
        let IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var SV, gV;
          const jV = pV();
          if (!jV) return;
          const ZV = PV || void 0,
            cV = Lk() - tV,
            bV = hg(XV.url);
          if (bV && "http:" !== bV.protocol && "https:" !== bV.protocol) return;
          const kV = {
              url: (null == bV ? void 0 : bV.href) || XV.url,
              method: XV.method
            },
            LV = YP(jV.name) ? jV.name(kV) : EP(jV.name) ? jV.name : "http.client.request.duration";
          if (!LV) return;
          const TV = IV && !ZV ? void 0 : ((VV, XV) => VV ? 400 > VV ? void 0 : String(VV) : (null == XV ? void 0 : XV.name) || "_OTHER")(ZV, fV),
            wV = sp(sp(sp(sp(sp({}, (VV => {
              const XV = wk.has(VV) ? VV : "_OTHER";
              return sp({
                "http.request.method": XV
              }, "_OTHER" === XV && VV !== XV ? {
                "http.request.method_original": VV
              } : {})
            })(kV.method)), bV ? (VV => {
              return {
                "server.address": VV.hostname.startsWith("[") && VV.hostname.endsWith("]") ? VV.hostname.slice(1, -1) : VV.hostname,
                "server.port": Number(VV.port) || Tk[VV.protocol],
                "url.scheme": VV.protocol.slice(0, -1),
                "url.template": (XV = VV.pathname, XV.split("/").map((VV => (VV => /^\d+$/.test(VV) || VV.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(VV))(VV) ? ":id" : VV)).join("/"))
              };
              var XV
            })(bV) : {}), ZV ? {
              "http.response.status_code": ZV
            } : {}), TV ? {
              "error.type": TV
            } : {}), null === (SV = jV.attributes) || void 0 === SV ? void 0 : SV.call(jV, kV, {
              status: ZV,
              durationMs: cV
            }));
          null === (gV = VV.metrics) || void 0 === gV || gV.histogram(LV, cV, {
            unit: "ms",
            attributes: wV
          })
        } catch (VV) {
          kk.error("Failed to record network metric", VV)
        }
      },
      sk = () => {},
      Yk = (VV, XV) => YP(null == yX ? void 0 : yX.fetch) ? fb(yX, "fetch", (PV => function() {
        for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
        const IV = Lk(),
          SV = PV.apply(this, pV);
        if (!XV()) return SV;
        try {
          var gV, jV, ZV;
          const [PV, tV] = pV, fV = nk(null !== (gV = null !== (jV = null == tV ? void 0 : tV.method) && void 0 !== jV ? jV : null == PV ? void 0 : PV.method) && void 0 !== gV ? gV : "GET", null !== (ZV = null == PV ? void 0 : PV.url) && void 0 !== ZV ? ZV : PV);
          return SV.then((PV => (ek(VV, fV, null == PV ? void 0 : PV.status, IV, XV, void 0, !0), PV)), (PV => {
            throw ek(VV, fV, void 0, IV, XV, PV), PV
          }))
        } catch (VV) {
          return kk.error("Failed to observe fetch", VV), SV
        }
      })) : sk,
      Uk = (VV, XV) => {
        var PV;
        const tV = null == yX || null === (PV = yX.XMLHttpRequest) || void 0 === PV ? void 0 : PV.prototype;
        if (!tV) return sk;
        const pV = new WeakMap,
          fV = fb(tV, "open", (VV => function() {
            for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
            try {
              (() => UZ.has(this))() || pV.set(this, nk(PV[0], PV[1]))
            } catch (VV) {
              kk.error("Failed to observe XHR open", VV)
            }
            return VV.apply(this, PV)
          })),
          IV = fb(tV, "send", (PV => function() {
            let tV;
            try {
              const PV = pV.get(this);
              if (PV && XV()) {
                const pV = Lk();
                tV = () => {
                  this.removeEventListener("loadend", tV), ek(VV, PV, this.status, pV, XV)
                }, HI(this, "loadend", tV)
              }
            } catch (VV) {
              kk.error("Failed to observe XHR send", VV)
            }
            try {
              for (var fV = arguments.length, IV = new Array(fV), SV = 0; SV < fV; SV++) IV[SV] = arguments[SV];
              return PV.apply(this, IV)
            } catch (VV) {
              throw tV && this.removeEventListener("loadend", tV), VV
            }
          }));
        return () => {
          fV(), IV()
        }
      },
      Ck = new WeakMap,
      lk = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Ek = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function Ok(VV) {
      if (VV) return !0 === VV ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== VV.intent,
        model: !1 !== VV.model
      }
    }

    function Fk(VV, XV) {
      return {}.hasOwnProperty.call(VV, XV)
    }

    function Kk(VV, XV) {
      const PV = Object.create(VV);
      return XV && Object.defineProperty(PV, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: XV
      }), PV
    }

    function rk(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!EP(VV)) return;
      const tV = VV.trim();
      return tV ? (PV ? function(VV, XV) {
        return function(VV) {
          return VV.length >= 10240 && (df.test(VV) || function(VV) {
            const XV = uf.exec(VV);
            if (!XV) return !1;
            let PV;
            try {
              PV = decodeURIComponent(VV.slice(XV[0].length))
            } catch (VV) {
              return !1
            }
            return vf.test(PV.replace(/[\r\n]/g, ""))
          }(VV) || zf.test(VV) && af.test(VV))
        }(VV) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(VV, XV, PV) {
          const tV = 4 * PV.maxStringLength;
          if (VV.length > tV) {
            const pV = XV(VV.slice(0, function(VV, XV) {
              let PV = XV;
              for (; PV > 0 && !of.test(VV[PV - 1]);) PV--;
              return PV
            }(VV, tV)));
            if (pV.length >= 2 * PV.maxStringLength) return pV + PV.truncationSuffix
          }
          return XV(VV)
        }(VV, (VV => function(VV) {
          return cI(VV, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(VV) {
          let XV = VV.replace(Mf, " ");
          return XV = XV.replace(Af, Wf), XV = XV.replace(yf, Wf), XV = XV.replace(xf, `$1${Wf}`), XV = XV.replace(mf, LI), XV = XV.replace(Hf, Wf), XV = XV.replace(XI, `$1${Wf}`), XV = XV.replace(PI, `$1${Wf}`), XV
        }(bI(VV)))), XV)
      }(tV, Ek) : tV).slice(0, XV) : void 0
    }

    function Wk(VV) {
      try {
        return UP(VV) && !0 === VV.isError
      } catch (VV) {
        return !1
      }
    }
    const dk = {
        featureFlags: class extends Nb {
          constructor(VV) {
            const XV = new Mb(VV.config, VV._shouldDisableFlags());
            super(XV), this.name = Uc, this._instance = VV, this._mutableConfigSource = XV
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(VV, XV) {
            this._mutableConfigSource.update(VV, XV), this._onConfigUpdated()
          }
        }
      },
      ak = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var VV;
            return !!(null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV ? void 0 : VV.isStarted)
          }
          get status() {
            var VV, XV;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (VV = null === (XV = this._lazyLoadedSessionRecording) || void 0 === XV ? void 0 : XV.status) && void 0 !== VV ? VV : this._recordingStatus
          }
          constructor(VV) {
            if (this._instance = VV, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = bb, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var VV, XV;
                if (!(null == mX ? void 0 : mX.visibilityState) || "visible" === mX.visibilityState) return !0;
                const PV = null == yX || null === (VV = yX.performance) || void 0 === VV || null === (XV = VV.getEntriesByType) || void 0 === XV ? void 0 : XV.call(VV, "visibility-state");
                return !(null == PV ? void 0 : PV.length) || PV.some((VV => "visible" === VV.name))
              })(), this._onVisibilityChange = () => {
                var VV, XV;
                "visible" === (null == mX ? void 0 : mX.visibilityState) && (this._documentWasEverVisible = !0, null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV || null === (XV = VV.setDocumentWasEverVisible) || void 0 === XV || XV.call(VV, !0))
              }, !this._instance.sessionManager) throw Lb.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == mX ? void 0 : mX.addEventListener) && HI(mX, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: VV = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var XV;
            this._sessionRecordingDisposed = !0, null == mX || null === (XV = mX.removeEventListener) || void 0 === XV || XV.call(mX, "visibilitychange", this._onVisibilityChange), VV ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var VV;
            const XV = !!(null === (VV = this._instance.get_property("$session_recording_remote_config")) || void 0 === VV ? void 0 : VV.enabled),
              PV = !this._config.disable_session_recording,
              tV = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return yX && XV && PV && !tV
          }
          startIfEnabledOrStop(VV) {
            var XV;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (XV = this._lazyLoadedSessionRecording) || void 0 === XV ? void 0 : XV.isStarted)) return;
            const PV = !lP(Object.assign) && !lP(Array.from);
            this._isRecordingEnabled && PV ? (this._lazyLoadAndStart(VV), Lb.info("starting")) : (this._recordingStatus = bb, this.stopRecording())
          }
          _lazyLoadAndStart(VV) {
            var XV, PV;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = kb), (null == SP || null === (XV = SP.__PosthogExtensions__) || void 0 === XV || null === (XV = XV.rrweb) || void 0 === XV ? void 0 : XV.record) && (null === (PV = SP.__PosthogExtensions__) || void 0 === PV ? void 0 : PV.initSessionRecording)) this._onScriptLoaded(VV);
              else {
                var tV, pV;
                const XV = this._instance.sessionManager;
                null === (tV = SP.__PosthogExtensions__) || void 0 === tV || null === (pV = tV.loadExternalDependency) || void 0 === pV || pV.call(tV, this._instance, this._scriptName, (PV => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === XV) return PV ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), Lb.error("could not load recorder", PV)) : void this._onScriptLoaded(VV);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var VV, XV;
            null === (VV = this._persistFlagsOnSessionListener) || void 0 === VV || VV.call(this), this._persistFlagsOnSessionListener = void 0, null === (XV = this._lazyLoadedSessionRecording) || void 0 === XV || XV.stop()
          }
          _discardRecording() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var XV, PV;
            null === (XV = this._persistFlagsOnSessionListener) || void 0 === XV || XV.call(this), this._persistFlagsOnSessionListener = void 0, null === (PV = this._lazyLoadedSessionRecording) || void 0 === PV || PV.discard({
              discardProducerEvents: VV
            })
          }
          _resetSampling() {
            var VV, XV;
            null === (VV = this._persistence) || void 0 === VV || VV.unregister("$session_is_sampled"), null === (XV = this._persistence) || void 0 === XV || XV.unregister("$replay_sample_rate")
          }
          _validateSampleRate(VV, XV) {
            if (KP(VV)) return null;
            const PV = rP(VV) ? VV : parseFloat(VV);
            return "number" != typeof(tV = PV) || !Number.isFinite(tV) || 0 > tV || tV > 1 ? (Lb.warn(`${XV} must be between 0 and 1. Ignoring invalid value:`, VV), null) : PV;
            var tV
          }
          _persistRemoteConfig(VV) {
            if (this._persistence) {
              var XV, PV;
              const tV = this._persistence,
                pV = () => {
                  var XV;
                  const PV = !1 === VV.sessionRecording ? void 0 : VV.sessionRecording,
                    pV = this._validateSampleRate(null === (XV = this._config.session_recording) || void 0 === XV ? void 0 : XV.sampleRate, "session_recording.sampleRate"),
                    fV = this._validateSampleRate(null == PV ? void 0 : PV.sampleRate, "remote config sampleRate"),
                    IV = null != pV ? pV : fV;
                  KP(IV) && this._resetSampling();
                  const SV = null == PV ? void 0 : PV.minimumDurationMilliseconds;
                  tV.register({
                    [JV]: sp(sp({
                      cache_timestamp: Date.now(),
                      enabled: !!PV
                    }, PV), {}, {
                      networkPayloadCapture: sp({
                        capturePerformance: VV.capturePerformance
                      }, null == PV ? void 0 : PV.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == PV ? void 0 : PV.recordCanvas,
                        fps: null == PV ? void 0 : PV.canvasFps,
                        quality: null == PV ? void 0 : PV.canvasQuality
                      },
                      sampleRate: IV,
                      minimumDurationMilliseconds: lP(SV) ? null : SV,
                      endpoint: null == PV ? void 0 : PV.endpoint,
                      triggerMatchType: null == PV ? void 0 : PV.triggerMatchType,
                      masking: null == PV ? void 0 : PV.masking,
                      urlTriggers: null == PV ? void 0 : PV.urlTriggers,
                      version: null == PV ? void 0 : PV.version,
                      triggerGroups: null == PV ? void 0 : PV.triggerGroups
                    })
                  })
                };
              pV(), null === (XV = this._persistFlagsOnSessionListener) || void 0 === XV || XV.call(this), this._persistFlagsOnSessionListener = null === (PV = this._instance.sessionManager) || void 0 === PV ? void 0 : PV.onSessionId(pV)
            }
          }
          onRemoteConfig(VV) {
            const XV = VV.ok ? VV.config : void 0;
            return XV && "sessionRecording" in XV ? !1 === XV.sessionRecording ? (this._persistRemoteConfig(XV), void this._discardRecording()) : (this._persistRemoteConfig(XV), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [dX]: !0
            }), Lb.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var PV;
            (null === (PV = this._lazyLoadedSessionRecording) || void 0 === PV ? void 0 : PV.log) ? this._lazyLoadedSessionRecording.log(VV, XV): Lb.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var VV, XV;
            const PV = null === (VV = this._instance) || void 0 === VV || null === (VV = VV.persistence) || void 0 === VV ? void 0 : VV.get_property(JV);
            return (null == PV || null === (XV = PV.scriptConfig) || void 0 === XV ? void 0 : XV.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const VV = this._instance.get_property(JV);
            if (!VV) return !1;
            let XV;
            try {
              XV = "object" == typeof VV ? VV : JSON.parse(VV)
            } catch (VV) {
              return Lb.warn("persisted remote config for session recording is invalid and will be ignored", VV), !1
            }
            return !KP(XV.cache_timestamp) && 36e5 >= Date.now() - XV.cache_timestamp
          }
          _onScriptLoaded(VV) {
            var XV, PV, tV;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (XV = SP.__PosthogExtensions__) || void 0 === XV ? void 0 : XV.initSessionRecording)) return Lb.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [WX]: !0
              });
              var pV;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (pV = SP.__PosthogExtensions__) || void 0 === pV ? void 0 : pV.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", Lb.info("persisted remote config is stale, requesting fresh config before starting"), void new hj(this._instance).load()
              }
              this._recordingStatus = kb, null === (PV = (tV = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === PV || PV.call(tV, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(VV)
            } else this._recordingStatus = bb
          }
          onRRwebEmit(VV) {
            var XV, PV;
            null === (XV = this._lazyLoadedSessionRecording) || void 0 === XV || null === (PV = XV.onRRwebEmit) || void 0 === PV || PV.call(XV, VV)
          }
          overrideLinkedFlag() {
            var VV, XV;
            this._lazyLoadedSessionRecording || null === (XV = this._persistence) || void 0 === XV || XV.register({
              $replay_override_linked_flag: !0
            }), null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV || VV.overrideLinkedFlag()
          }
          overrideSampling() {
            var VV, XV;
            this._lazyLoadedSessionRecording || null === (XV = this._persistence) || void 0 === XV || XV.register({
              $replay_override_sampling: !0
            }), null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV || VV.overrideSampling()
          }
          overrideTrigger(VV) {
            var XV, PV;
            this._lazyLoadedSessionRecording || null === (PV = this._persistence) || void 0 === PV || PV.register({
              ["url" === VV ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (XV = this._lazyLoadedSessionRecording) || void 0 === XV || XV.overrideTrigger(VV)
          }
          get sdkDebugProperties() {
            var VV;
            const XV = {};
            for (const tV of Tb) {
              var PV;
              const VV = null === (PV = this._instance.sessionPersistence) || void 0 === PV ? void 0 : PV.get_property(tV);
              lP(VV) || (XV[tV] = VV)
            }
            return sp(sp({}, XV), (null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV ? void 0 : VV.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(VV, XV) {
            var PV;
            return !!(null === (PV = this._lazyLoadedSessionRecording) || void 0 === PV ? void 0 : PV.tryAddCustomEvent(VV, XV))
          }
          flushBeforeIdentityReset() {
            var VV, XV;
            null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV || null === (XV = VV.flushBeforeIdentityReset) || void 0 === XV || XV.call(VV)
          }
        }
      },
      ik = {
        autocapture: class extends Vb {
          constructor(VV) {
            super(new Xb(VV)), this.instance = VV
          }
        },
        historyAutocapture: class {
          constructor(VV) {
            this._isFlushingPageview = !1, this._instance = VV, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const VV = this._getCaptureOptions();
            return !!(VV.path || VV.search || this._shouldCaptureHashChanges(VV))
          }
          startIfEnabled() {
            this.isEnabled && (oI.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, oI.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            yX && yX.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(VV) {
            var XV;
            if (!yX || (null === (XV = yX.history[VV]) || void 0 === XV ? void 0 : XV.__posthog_wrapped__)) return;
            const PV = this;
            fb(yX.history, VV, (XV => function(tV, pV, fV) {
              var IV;
              PV._isUrlChanging(fV) && PV._flushPendingPageview(), XV.call(this, tV, pV, fV), PV._capturePageview(VV, !PV._isFlushingPageview && "popstate" !== (null == yX || null === (IV = yX.event) || void 0 === IV ? void 0 : IV.type))
            }))
          }
          _getCurrentLocation() {
            const VV = null == yX ? void 0 : yX.location;
            if (null == VV ? void 0 : VV.pathname) return {
              pathname: VV.pathname,
              search: VV.search,
              hash: VV.hash
            }
          }
          _getCaptureOptions() {
            const VV = this._instance.config.capture_pageview;
            return "history_change" === VV ? {
              path: !0
            } : UP(VV) ? VV : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(VV) {
            const XV = this._getCaptureOptions(),
              PV = this._lastLocation;
            return !(!PV || !(XV.path && VV.pathname !== PV.pathname || XV.search && VV.search !== PV.search || this._shouldCaptureHashChanges(XV) && VV.hash !== PV.hash))
          }
          _capturePageview(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              XV || this._flushPendingPageview();
              const PV = this._getCurrentLocation();
              if (!PV) return;
              if (this._hasLocationChanged(PV)) {
                const PV = () => this._instance.capture(NX, {
                  navigation_type: VV
                });
                XV ? (this._pendingPageview = PV, Promise.resolve().then((() => this._flushPendingPageview()))) : PV()
              }
              this._lastLocation = PV
            } catch (XV) {
              oI.error(`Error capturing ${VV} pageview`, XV)
            }
          }
          _isUrlChanging(VV) {
            var XV, PV;
            return !(KP(VV) || !yX) && (null === (XV = hg(String(VV))) || void 0 === XV ? void 0 : XV.href) !== (null === (PV = yX.location) || void 0 === PV ? void 0 : PV.href)
          }
          _flushPendingPageview() {
            const VV = this._pendingPageview;
            if (VV) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                VV()
              } catch (VV) {
                oI.error("Error capturing deferred pageview", VV)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const VV = () => {
              this._capturePageview("popstate")
            };
            HI(yX, "popstate", VV), this._popstateListener = () => {
              yX && yX.removeEventListener("popstate", VV)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const VV = () => {
              this._capturePageview("hashchange")
            };
            HI(yX, "hashchange", VV), this._hashchangeListener = () => {
              yX && yX.removeEventListener("hashchange", VV)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(VV) {
            var XV;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = VV, this._enabledServerSide = !!(null === (XV = this.instance.persistence) || void 0 === XV ? void 0 : XV.props[uV]), this.rageclicks = new Ac(VV.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let VV = 5e3;
            return UP(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (VV = this._config.capture_heatmaps.flush_interval_milliseconds), VV
          }
          get isEnabled() {
            return KP(this._config.capture_heatmaps) ? KP(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              wb.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var VV;
              clearInterval(null !== (VV = this._flushInterval) && void 0 !== VV ? VV : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(VV) {
            if (!VV.ok) return;
            const XV = VV.config;
            if (!("heatmaps" in XV)) return;
            const PV = !!XV.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [uV]: PV
            }), this._enabledServerSide = PV, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const VV = this._buffer;
            return this._buffer = void 0, VV
          }
          _onDeadClick(VV) {
            nb(VV.originalEvent) && this._onClick(VV.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == mX ? void 0 : mX.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            yX && mX && (this._flushHandler = this._flush.bind(this), HI(yX, JX, this._flushHandler), this._onClickHandler = VV => this._onClick(VV || (null == yX ? void 0 : yX.event)), HI(mX, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = VV => this._onMouseMove(VV || (null == yX ? void 0 : yX.event)), HI(mX, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Eg(this.instance, Cg, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), HI(mX, UV, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var VV;
            yX && mX && (this._flushHandler && yX.removeEventListener(JX, this._flushHandler), this._onClickHandler && mX.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && mX.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && mX.removeEventListener(UV, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (VV = this._deadClicksCapture) || void 0 === VV || VV.stop(), this._initialized = !1)
          }
          _getProperties(VV, XV) {
            const PV = this.instance.scrollManager.scrollY(),
              tV = this.instance.scrollManager.scrollX(),
              pV = this.instance.scrollManager.scrollElement(),
              fV = function(VV, XV, PV) {
                let tV = VV;
                for (; tV && aS(tV) && !iS(tV, "body");) {
                  if (tV === PV) return !1;
                  let SV;
                  try {
                    var pV, fV, IV;
                    SV = null === (pV = null !== (fV = null === (IV = tV.ownerDocument) || void 0 === IV ? void 0 : IV.defaultView) && void 0 !== fV ? fV : yX) || void 0 === pV ? void 0 : pV.getComputedStyle(tV).position
                  } catch (VV) {
                    return !1
                  }
                  if (bP(XV, SV)) return !0;
                  tV = NS(tV)
                }
                return !1
              }(hS(VV), ["fixed", "sticky"], pV);
            return {
              x: VV.clientX + (fV ? 0 : tV),
              y: VV.clientY + (fV ? 0 : PV),
              target_fixed: fV,
              type: XV
            }
          }
          _onClick(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var PV;
            if (dS(VV.target) || !nb(VV)) return;
            const tV = this._getProperties(VV, XV);
            (null === (PV = this.rageclicks) || void 0 === PV ? void 0 : PV.isRageClick(VV.clientX, VV.clientY, (new Date).getTime())) && pg(hS(VV), this.instance.config.rageclick) && this._capture(sp(sp({}, tV), {}, {
              type: "rageclick"
            })), this._capture(tV)
          }
          _onMouseMove(VV) {
            !dS(VV.target) && nb(VV) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(VV, "mousemove"))
            }), 500))
          }
          _capture(VV) {
            if (!yX) return;
            const XV = this._config.disable_capture_url_hashes ? cp(yX.location.href) : yX.location.href,
              PV = this._config.custom_personal_data_properties,
              tV = this._config.mask_personal_data_properties ? [...Ng, ...PV || []] : [],
              pV = Gg(XV, tV, Mg);
            this._buffer = this._buffer || {}, this._buffer[pV] || (this._buffer[pV] = []), this._buffer[pV].push(VV)
          }
          _flush() {
            this._buffer && !CP(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Eg,
        webVitalsAutocapture: class {
          constructor(VV) {
            var XV;
            this._instance = VV, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", sp({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((VV, XV) => sp(sp({}, VV), {}, {
                [`$web_vitals_${XV.name}_event`]: sp({}, XV),
                [`$web_vitals_${XV.name}_value`]: XV.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = VV => {
              var XV;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, KP(null == VV ? void 0 : VV.name) || KP(null == VV ? void 0 : VV.value)) return void Sb.error("Invalid metric received", VV);
              const PV = "string" == typeof VV.navigationURL ? VV.navigationURL : void 0,
                tV = this._maskedURL(PV);
              if (lP(tV)) return;
              const pV = rP(VV.navigationId) || "string" == typeof VV.navigationId ? `navigation:${VV.navigationId}` : `url:${tV}`;
              if (this._maxAllowedValue && VV.value >= this._maxAllowedValue) return void Sb.error("Ignoring metric with value >= " + this._maxAllowedValue, VV);
              this._buffer.navigationKey !== pV && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), lP(this._buffer.navigationKey) && (this._buffer.navigationKey = pV, this._buffer.url = tV), this._buffer.firstMetricTimestamp = lP(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const fV = null === (XV = this._instance.sessionManager) || void 0 === XV ? void 0 : XV.checkAndGetSessionAndWindowId(!0),
                IV = sp(sp(sp({}, VV), PV ? {
                  navigationURL: tV
                } : {}), {}, {
                  $current_url: tV,
                  timestamp: Date.now()
                });
              if (delete IV.entries, UP(VV.attribution) && this.attributionMetrics.indexOf(VV.name) > -1) {
                const XV = {};
                for (const PV of cb) {
                  const tV = "url" === PV && "string" == typeof VV.attribution[PV] ? this._maskedURL(VV.attribution[PV]) : VV.attribution[PV];
                  lP(tV) || (XV[PV] = tV)
                }
                IV.attribution = XV
              } else delete IV.attribution;
              lP(fV) || (IV.$session_id = fV.sessionId, IV.$window_id = fV.windowId), this._buffer.metrics.push(IV), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let VV, XV, PV, tV, pV = !1;
              const fV = SP.__PosthogExtensions__,
                IV = null == fV ? void 0 : fV.postHogWebVitalsCallbacksByFlavor,
                SV = (null == IV ? void 0 : IV[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && lP(IV) ? null == fV ? void 0 : fV.postHogWebVitalsCallbacks : void 0);
              if (!lP(SV)) {
                const fV = SV.withoutAttribution,
                  IV = this.attributionMetrics;
                pV = !lP(fV), VV = IV.indexOf("LCP") > -1 ? SV.onLCP : (null == fV ? void 0 : fV.onLCP) || SV.onLCP, XV = IV.indexOf("CLS") > -1 ? SV.onCLS : (null == fV ? void 0 : fV.onCLS) || SV.onCLS, PV = IV.indexOf("FCP") > -1 ? SV.onFCP : (null == fV ? void 0 : fV.onFCP) || SV.onFCP, tV = IV.indexOf("INP") > -1 ? SV.onINP : (null == fV ? void 0 : fV.onINP) || SV.onINP
              }
              if (!(VV && XV && PV && tV)) return void Sb.error("web vitals callbacks not loaded - not starting");
              const gV = {
                  reportSoftNavs: this.useSoftNavs
                },
                jV = pV && this.attributionMetrics.indexOf("INP") > -1 ? sp(sp({}, gV), {}, {
                  includeProcessedEventEntries: !1
                }) : gV;
              this.allowedMetrics.indexOf("LCP") > -1 && VV(this._addToBuffer.bind(this), gV), this.allowedMetrics.indexOf("CLS") > -1 && XV(this._addToBuffer.bind(this), gV), this.allowedMetrics.indexOf("FCP") > -1 && PV(this._addToBuffer.bind(this), gV), this.allowedMetrics.indexOf("INP") > -1 && tV(this._addToBuffer.bind(this), jV), this._initialized = !0
            }, this._enabledServerSide = !!(null === (XV = this._instance.persistence) || void 0 === XV ? void 0 : XV.props[QV]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var VV, XV;
            const PV = UP(this._perfConfig) ? null === (VV = this._perfConfig) || void 0 === VV ? void 0 : VV.web_vitals_allowed_metrics : void 0;
            return KP(PV) ? (null === (XV = this._instance.persistence) || void 0 === XV ? void 0 : XV.props.$web_vitals_allowed_metrics) || jb : PV
          }
          get flushToCaptureTimeoutMs() {
            return (UP(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const VV = UP(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return dP(VV) ? VV ? jb : [] : sP(VV) ? VV : Zb
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const VV = UP(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != VV && VV
          }
          get _maxAllowedValue() {
            const VV = UP(this._perfConfig) && rP(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : gb;
            return VV > 0 && 6e4 >= VV ? gb : VV
          }
          get isEnabled() {
            const VV = null == VP ? void 0 : VP.protocol;
            if ("http:" !== VV && "https:" !== VV) return Sb.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const XV = UP(this._perfConfig) ? this._perfConfig.web_vitals : dP(this._perfConfig) ? this._perfConfig : void 0;
            return dP(XV) ? XV : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (Sb.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(VV) {
            if (!VV.ok) return;
            const XV = VV.config;
            if (!("capturePerformance" in XV)) return;
            const PV = UP(XV.capturePerformance) && !!XV.capturePerformance.web_vitals,
              tV = UP(XV.capturePerformance) ? XV.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [QV]: PV
            }), this._instance.persistence.register({
              [GV]: tV
            })), this._enabledServerSide = PV, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(VV) {
            var XV;
            const PV = SP.__PosthogExtensions__,
              tV = this._callbackFlavor,
              pV = null == PV ? void 0 : PV.postHogWebVitalsCallbacksByFlavor;
            (null == pV ? void 0 : pV[tV]) || "web-vitals" === tV && lP(pV) && (null == PV ? void 0 : PV.postHogWebVitalsCallbacks) ? VV() : null == PV || null === (XV = PV.loadExternalDependency) || void 0 === XV || XV.call(PV, this._instance, tV, (XV => {
              XV ? Sb.error("failed to load script", XV) : VV()
            }))
          }
          _maskedURL(VV) {
            const XV = VV || (null == yX ? void 0 : yX.location.href);
            if (!XV) return void Sb.error("Could not determine current URL");
            const PV = this._instance.config.disable_capture_url_hashes ? cp(XV) : XV,
              tV = this._instance.config.custom_personal_data_properties,
              pV = this._instance.config.mask_personal_data_properties ? [...Ng, ...tV || []] : [];
            return Gg(PV, pV, Mg)
          }
        }
      },
      zk = {
        exceptionObserver: class {
          constructor(VV) {
            var XV;
            this._startCapturing = () => {
              var VV;
              if (!yX || !this.isEnabled || !(null === (VV = SP.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.errorWrappingFunctions)) return;
              const XV = SP.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                PV = SP.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                tV = SP.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = XV(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = PV(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = tV(this.captureException.bind(this)))
              } catch (VV) {
                Pb.error("failed to start", VV), this._stopCapturing()
              }
            }, this._instance = VV, this._remoteEnabled = !!(null === (XV = this._instance.persistence) || void 0 === XV ? void 0 : XV.props[vV]), this._rateLimiter = new AP(sp(sp({}, function() {
              let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var XV, PV, tV, pV;
              return {
                refillRate: null !== (XV = null !== (PV = VV.exceptionRateLimiterRefillRate) && void 0 !== PV ? PV : VV.__exceptionRateLimiterRefillRate) && void 0 !== XV ? XV : 1,
                bucketSize: null !== (tV = null !== (pV = VV.exceptionRateLimiterBucketSize) && void 0 !== pV ? pV : VV.__exceptionRateLimiterBucketSize) && void 0 !== tV ? tV : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: Pb
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const VV = this._instance.config.capture_exceptions;
            let XV = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return UP(VV) ? XV = sp(sp({}, XV), VV) : (lP(VV) ? this._remoteEnabled : VV) && (XV = sp(sp({}, XV), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), XV
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (Pb.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(VV) {
            var XV, PV, tV;
            (null === (XV = SP.__PosthogExtensions__) || void 0 === XV ? void 0 : XV.errorWrappingFunctions) ? VV(): null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (tV = PV.loadExternalDependency) || void 0 === tV || tV.call(PV, this._instance, "exception-autocapture", (XV => {
              if (XV) return Pb.error("failed to load script", XV);
              VV()
            }))
          }
          _stopCapturing() {
            var VV, XV, PV;
            null === (VV = this._unwrapOnError) || void 0 === VV || VV.call(this), this._unwrapOnError = void 0, null === (XV = this._unwrapUnhandledRejection) || void 0 === XV || XV.call(this), this._unwrapUnhandledRejection = void 0, null === (PV = this._unwrapConsoleError) || void 0 === PV || PV.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(VV) {
            if (!VV.ok) return;
            const XV = VV.config;
            "autocaptureExceptions" in XV && (this._remoteEnabled = !!XV.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [vV]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(VV) {
            try {
              var XV, PV, tV;
              const pV = null !== (XV = null == VV || null === (PV = VV.$exception_list) || void 0 === PV || null === (PV = PV[0]) || void 0 === PV ? void 0 : PV.type) && void 0 !== XV ? XV : "Exception";
              if (this._rateLimiter.consumeRateLimit(pV)) return void Pb.info("Skipping exception capture because of client rate limiting.", {
                exception: pV
              });
              null === (tV = this._instance.exceptions) || void 0 === tV || tV.sendExceptionEvent(VV)
            } catch (VV) {}
          }
        },
        exceptions: class {
          constructor(VV) {
            var XV, PV;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Fp([new yp, new If, new Hp, new xp, new pf, new tf, new Vf, new ff], function(VV) {
              for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
              return function(XV) {
                let tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const pV = [],
                  fV = XV.split("\n"),
                  IV = Math.min(fV.length, tV + 1e3),
                  SV = [];
                for (let ZV = tV; IV > ZV; ZV++) {
                  const XV = fV[ZV];
                  if (XV.length > 1024) continue;
                  const tV = hp.test(XV) ? XV.replace(hp, "$1") : XV;
                  if (!tV.match(/\S*Error: /)) {
                    for (const XV of PV) {
                      const PV = XV(tV, VV);
                      if (PV) {
                        pV.push(PV);
                        const VV = Gp(pV);
                        if (VV) {
                          for (let XV = SV.length - 1; XV >= 0; XV--) {
                            const PV = SV[XV];
                            if (VV.start >= PV.start + PV.length) break;
                            SV.pop()
                          }
                          SV.push(VV)
                        }
                        break
                      }
                    }
                    if (Mp(pV, SV) >= 50) break
                  }
                }
                const gV = [...SV].sort(((VV, XV) => XV.start - VV.start)),
                  jV = gV[gV.length - 1];
                if (jV) {
                  const VV = Np(pV, jV);
                  pV.splice(jV.start - VV, VV);
                  for (const XV of gV) XV.start -= VV
                }
                for (const VV of gV) Jp(pV, VV);
                return SV.some((VV => 0 === VV.start && pV.length === VV.length)) && function(VV) {
                    const XV = VV.map((VV => `${VV.function}|${VV.filename}|${VV.lineno}|${VV.colno}|${VV.module}`));
                    let PV = 0;
                    for (let tV = 1; XV.length > tV; tV++) Ap(XV, tV, PV) && (PV = tV);
                    VV.push(...VV.splice(0, PV))
                  }(pV),
                  function(VV) {
                    if (!VV.length) return [];
                    const XV = Array.from(VV);
                    return XV.reverse(), XV.slice(0, 50).map((VV => {
                      return sp(sp({}, VV), {}, {
                        filename: VV.filename || (PV = XV, PV[PV.length - 1] || {}).filename,
                        function: VV.function || "?"
                      });
                      var PV
                    }))
                  }(pV)
              }
            }("web:javascript", Dp, op)), this._instance = VV, this._suppressionRules = null !== (XV = null === (PV = this._instance.persistence) || void 0 === PV ? void 0 : PV.get_property("$error_tracking_suppression_rules")) && void 0 !== XV ? XV : [], this._exceptionStepsConfig = bf(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new kf(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = bf(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(VV) {
            var XV, PV, tV;
            if (!VV.ok) return;
            const pV = VV.config;
            if (!("errorTracking" in pV)) return;
            const fV = null !== (XV = null === (PV = pV.errorTracking) || void 0 === PV ? void 0 : PV.suppressionRules) && void 0 !== XV ? XV : [],
              IV = null === (tV = pV.errorTracking) || void 0 === tV ? void 0 : tV.captureExtensionExceptions;
            this._suppressionRules = fV, this._instance.persistence && this._instance.persistence.register({
              [DV]: this._suppressionRules,
              [BV]: IV
            })
          }
          get _captureExtensionExceptions() {
            var VV;
            const XV = !!this._instance.get_property(BV),
              PV = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (VV = null != PV ? PV : XV) && void 0 !== VV && VV
          }
          buildProperties(VV, XV) {
            return this._errorPropertiesBuilder.buildFromUnknown(VV, {
              syntheticException: null == XV ? void 0 : XV.syntheticException,
              mechanism: {
                handled: null == XV ? void 0 : XV.handled
              }
            })
          }
          addExceptionStep(VV, XV) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!EP(VV) || 0 === VV.trim().length) return void yb.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: PV,
                droppedKeys: tV
              } = function(VV) {
                if (!VV) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const XV = [];
                return {
                  sanitizedProperties: Object.keys(VV).reduce(((PV, tV) => jf.has(tV) ? (XV.push(tV), PV) : (PV[tV] = VV[tV], PV)), {}),
                  droppedKeys: XV
                }
              }(this._coerceExceptionStepProperties(XV));
              tV.length > 0 && yb.warn("Ignoring reserved exception step fields", {
                droppedKeys: tV
              }), this._exceptionStepsBuffer.add(sp({
                [Sf]: VV,
                [gf]: (new Date).toISOString()
              }, PV))
            } catch (VV) {
              yb.error("Failed to add exception step. Ignoring breadcrumb.", VV)
            }
          }
          sendExceptionEvent(VV) {
            try {
              const XV = VV.$exception_list;
              if (this._isExceptionList(XV)) {
                if (this._matchesSuppressionRule(XV)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void yb.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(XV)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void yb.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(XV)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void yb.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(XV)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void yb.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const PV = this._exceptionStepsConfig.enabled && KP(VV.$exception_steps) ? this._addBufferedExceptionSteps(VV) : VV,
                tV = function() {
                  if ("u" > typeof process) {
                    var VV;
                    const XV = null === (VV = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === VV ? void 0 : VV.trim();
                    if (XV) return XV
                  }
                  const XV = globalThis._posthogReleaseId;
                  return "string" == typeof XV && XV.length > 0 ? XV : void 0
                }();
              tV && (PV.$release_id = tV);
              try {
                const VV = this._instance.capture("$exception", PV, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return VV && this._exceptionStepsBuffer.clear(), VV
              } catch (VV) {
                return Ab(VV) || yb.error("Failed to capture exception event. Dropping this exception.", VV), void this._exceptionStepsBuffer.clear()
              }
            } catch (VV) {
              return void(Ab(VV) || yb.error("Failed to process exception event. Ignoring this exception.", VV))
            }
          }
          _addBufferedExceptionSteps(VV) {
            try {
              const XV = this._exceptionStepsBuffer.getAttachable();
              return 0 === XV.length ? VV : sp(sp({}, VV), {}, {
                $exception_steps: XV
              })
            } catch (pV) {
              return yb.error("Failed to read buffered exception steps. Capturing exception without steps.", pV), VV
            }
          }
          _addDroppedExceptionStep(VV) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [Sf]: VV,
              [gf]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(VV) {
            return UP(VV) ? sp({}, VV) : {}
          }
          _getExceptionStepsConfig() {
            var VV, XV;
            return null !== (VV = null === (XV = this._instance.config.error_tracking) || void 0 === XV ? void 0 : XV.exception_steps) && void 0 !== VV ? VV : {}
          }
          _matchesSuppressionRule(VV) {
            if (0 === VV.length) return !1;
            try {
              const XV = VV.reduce(((VV, XV) => {
                let {
                  type: PV,
                  value: tV
                } = XV;
                return EP(PV) && PV.length > 0 && VV.$exception_types.push(PV), EP(tV) && tV.length > 0 && VV.$exception_values.push(tV), VV
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((VV => {
                const PV = VV.values.map((VV => {
                  const PV = fc[VV.operator],
                    tV = XV[VV.key];
                  if (!PV || !tV) return !1;
                  const pV = sP(VV.value) ? VV.value : [VV.value];
                  return pV.length > 0 && PV(pV, tV)
                }));
                return "OR" === VV.type ? PV.some(Boolean) : PV.every(Boolean)
              }))
            } catch (VV) {
              return yb.warn("Failed to evaluate suppression rules. Capturing the exception.", VV), !1
            }
          }
          _isExtensionException(VV) {
            const XV = VV.flatMap((VV => {
                var XV, PV;
                return null !== (XV = null === (PV = VV.stacktrace) || void 0 === PV ? void 0 : PV.frames) && void 0 !== XV ? XV : []
              })),
              PV = XV.filter((VV => {
                let {
                  filename: XV
                } = VV;
                return !!XV && mb.some((VV => XV.startsWith(VV)))
              }));
            return 0 !== PV.length && (!PV.every((VV => {
              let {
                filename: XV
              } = VV;
              return !!XV && XV.startsWith(xb)
            })) || VV.some((VV => {
              let {
                type: XV,
                value: PV
              } = VV;
              return "NoResponse" === XV || EP(PV) && Hb.some((VV => {
                let {
                  value: XV,
                  exact: tV
                } = VV;
                return tV ? PV === XV : PV.includes(XV)
              }))
            })) && !XV.some((VV => {
              let {
                in_app: XV,
                filename: PV
              } = VV;
              return XV && !(null == PV ? void 0 : PV.startsWith(xb))
            })))
          }
          _isInjectedBrowserScriptException(VV) {
            return VV.some((VV => {
              let {
                value: XV
              } = VV;
              return EP(XV) && Vk.some((VV => XV.includes(VV)))
            }))
          }
          _isPostHogException(VV) {
            if (VV.length > 0) {
              var XV, PV, tV, pV;
              const fV = null !== (XV = null === (PV = VV[0].stacktrace) || void 0 === PV ? void 0 : PV.frames) && void 0 !== XV ? XV : [],
                IV = fV[fV.length - 1];
              return null !== (tV = null == IV || null === (pV = IV.filename) || void 0 === pV ? void 0 : pV.includes("posthog.com/static")) && void 0 !== tV && tV
            }
            return !1
          }
          _isExceptionList(VV) {
            return !KP(VV) && sP(VV)
          }
        }
      },
      uk = sp({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(VV) {
            this._productTourManager = null, this._cachedTours = null, this._instance = VV
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(VV) {
            if (!VV.ok) return;
            const XV = VV.config;
            if ("productTours" in XV) {
              var PV, tV;
              if (this._persistence && this._persistence.register({
                  [hV]: !!XV.productTours
                }), !sb(this._instance)) return !this._productTourManager && KP(null === (PV = this._persistence) || void 0 === PV ? void 0 : PV.props.ph_product_tours) || eb.info("product tours disabled; stopping and clearing cached tours"), null === (tV = this._productTourManager) || void 0 === tV || tV.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && sb(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(VV) {
            var XV, PV, tV;
            (null === (XV = SP.__PosthogExtensions__) || void 0 === XV ? void 0 : XV.generateProductTours) ? VV(): null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (tV = PV.loadExternalDependency) || void 0 === tV || tV.call(PV, this._instance, "product-tours", (XV => {
              XV ? eb.error("Could not load product tours script", XV) : VV()
            }))
          }
          _startProductTours() {
            var VV;
            !this._productTourManager && (null === (VV = SP.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.generateProductTours) && (this._productTourManager = SP.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (sP(this._cachedTours) && !XV) return void VV(this._cachedTours, {
              isLoaded: !0
            });
            const PV = this._persistence;
            if (PV) {
              const tV = PV.props[cX];
              if (sP(tV) && !XV) return this._cachedTours = tV, void VV(tV, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: XV => {
                if (!sb(this._instance)) return void VV([], {
                  isLoaded: !0
                });
                const tV = XV.statusCode;
                if (200 !== tV || !XV.json) {
                  const PV = `Product Tours API could not be loaded, status: ${tV}`;
                  return 0 === tV ? XV.error || eb.warn(PV) : eb.error(PV), void VV([], {
                    isLoaded: !1,
                    error: PV
                  })
                }
                const pV = sP(XV.json.product_tours) ? XV.json.product_tours : [];
                this._cachedTours = pV, PV && PV.register({
                  [cX]: pV
                }), VV(pV, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(VV) {
            KP(this._productTourManager) ? VV([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(VV)
          }
          showProductTour(VV) {
            var XV;
            null === (XV = this._productTourManager) || void 0 === XV || XV.showTourById(VV)
          }
          previewTour(VV) {
            this._productTourManager ? this._productTourManager.previewTour(VV) : this._loadScript((() => {
              var XV;
              this._startProductTours(), null === (XV = this._productTourManager) || void 0 === XV || XV.previewTour(VV)
            }))
          }
          dismissProductTour() {
            var VV;
            null === (VV = this._productTourManager) || void 0 === VV || VV.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var VV;
            null === (VV = this._productTourManager) || void 0 === VV || VV.nextStep()
          }
          previousStep() {
            var VV;
            null === (VV = this._productTourManager) || void 0 === VV || VV.previousStep()
          }
          clearCache() {
            var VV;
            this._cachedTours = null, null === (VV = this._persistence) || void 0 === VV || VV.unregister("ph_product_tours")
          }
          resetTour(VV) {
            var XV;
            null === (XV = this._productTourManager) || void 0 === XV || XV.resetTour(VV)
          }
          resetAllTours() {
            var VV;
            null === (VV = this._productTourManager) || void 0 === VV || VV.resetAllTours()
          }
          cancelPendingTour(VV) {
            var XV;
            null === (XV = this._productTourManager) || void 0 === XV || XV.cancelPendingTour(VV)
          }
        }
      }, dk),
      vk = {
        siteApps: class {
          constructor(VV) {
            this._instance = VV, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(VV, XV) {
            if (!XV) return;
            const PV = this.globalsForEvent(XV);
            this._bufferedInvocations.push(PV), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var VV;
            return null === (VV = SP._POSTHOG_REMOTE_CONFIG) || void 0 === VV || null === (VV = VV[this._instance.config.token]) || void 0 === VV ? void 0 : VV.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const VV = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                VV(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(VV) {
            var XV, PV, tV, pV, fV, IV, SV;
            if (!VV) throw new Error("Event payload is required");
            const gV = {},
              jV = this._instance.get_property("$groups") || [],
              ZV = this._instance.get_property("$stored_group_properties") || {};
            for (const [kV, LV] of Object.entries(ZV)) gV[kV] = {
              id: jV[kV],
              type: kV,
              properties: LV
            };
            const {
              $set_once: cV,
              $set: bV
            } = VV;
            return {
              event: sp(sp({}, rf(VV, Yb)), {}, {
                properties: sp(sp(sp({}, VV.properties), bV ? {
                  $set: sp(sp({}, null !== (XV = null === (PV = VV.properties) || void 0 === PV ? void 0 : PV.$set) && void 0 !== XV ? XV : {}), bV)
                } : {}), cV ? {
                  $set_once: sp(sp({}, null !== (tV = null === (pV = VV.properties) || void 0 === pV ? void 0 : pV.$set_once) && void 0 !== tV ? tV : {}), cV)
                } : {}),
                elements_chain: null !== (fV = null === (IV = VV.properties) || void 0 === IV ? void 0 : IV.$elements_chain) && void 0 !== fV ? fV : "",
                distinct_id: null === (SV = VV.properties) || void 0 === SV ? void 0 : SV.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: gV
            }
          }
          _prepareElementForSiteApp(VV) {
            var XV;
            const PV = null === (XV = VV.tagName) || void 0 === XV ? void 0 : XV.toLowerCase();
            return "style" === PV && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(VV) || (Ub.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === PV && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(VV) || (Ub.error("prepare_external_dependency_script returned null"), null) : VV
          }
          _patchSiteAppElementInsertionMethods() {
            var VV, XV, PV, tV, pV, fV, IV, SV;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const gV = null == mX ? void 0 : mX.defaultView,
              jV = null == gV || null === (VV = gV.Node) || void 0 === VV ? void 0 : VV.prototype;
            if (!gV || !jV) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const ZV = [],
              cV = this,
              bV = new WeakSet,
              kV = (VV, XV, PV) => {
                if (!(null == VV ? void 0 : VV[XV])) return;
                const tV = VV[XV];
                VV[XV] = PV(tV), ZV.push((() => {
                  VV[XV] = tV
                }))
              },
              LV = VV => {
                if (bV.has(VV)) return VV;
                const XV = cV._prepareElementForSiteApp(VV);
                return XV && bV.add(XV), XV
              },
              TV = VV => VV.map((VV => "string" == typeof VV ? VV : LV(VV))).filter((VV => !FP(VV)));
            return kV(jV, "appendChild", (VV => function(XV) {
              const PV = LV(XV);
              return PV ? VV.call(this, PV) : XV
            })), kV(jV, "insertBefore", (VV => function(XV, PV) {
              const tV = LV(XV);
              return tV ? VV.call(this, tV, PV) : XV
            })), kV(jV, "replaceChild", (VV => function(XV, PV) {
              const tV = LV(XV);
              return tV ? VV.call(this, tV, PV) : PV
            })), [null === (XV = gV.Element) || void 0 === XV ? void 0 : XV.prototype, null === (PV = gV.Document) || void 0 === PV ? void 0 : PV.prototype, null === (tV = gV.DocumentFragment) || void 0 === tV ? void 0 : tV.prototype].forEach((VV => {
              kV(VV, "append", (VV => function() {
                for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
                return VV.apply(this, TV(PV))
              })), kV(VV, "prepend", (VV => function() {
                for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
                return VV.apply(this, TV(PV))
              }))
            })), [null === (pV = gV.Element) || void 0 === pV ? void 0 : pV.prototype, null === (fV = gV.CharacterData) || void 0 === fV ? void 0 : fV.prototype, null === (IV = gV.DocumentType) || void 0 === IV ? void 0 : IV.prototype].forEach((VV => {
              kV(VV, "before", (VV => function() {
                for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
                return VV.apply(this, TV(PV))
              })), kV(VV, "after", (VV => function() {
                for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
                return VV.apply(this, TV(PV))
              })), kV(VV, "replaceWith", (VV => function() {
                for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
                const pV = TV(PV);
                return PV.length && !pV.length ? void 0 : VV.apply(this, pV)
              }))
            })), kV(null === (SV = gV.Element) || void 0 === SV ? void 0 : SV.prototype, "insertAdjacentElement", (VV => function(XV, PV) {
              const tV = LV(PV);
              return tV ? VV.call(this, XV, tV) : null
            })), this._restoreSiteAppElementPatches = () => {
              ZV.forEach((VV => VV())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let VV = !1;
            return () => {
              var XV;
              VV || (VV = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (XV = this._restoreSiteAppElementPatches) || void 0 === XV || XV.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(VV) {
            let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const PV = this._patchSiteAppElementInsertionMethods();
            try {
              const tV = VV(PV);
              return XV && PV(), tV
            } catch (VV) {
              throw PV(), VV
            }
          }
          setupSiteApp(VV) {
            const XV = this.apps[VV.id],
              PV = () => {
                var PV;
                !XV.errored && this._bufferedInvocations.length && (Ub.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${VV.id}`), this._bufferedInvocations.forEach((VV => this._runWithPreparedSiteAppElements((() => {
                  var PV;
                  return null === (PV = XV.processEvent) || void 0 === PV ? void 0 : PV.call(XV, VV)
                })))), XV.processedBuffer = !0), Object.values(this.apps).every((VV => VV.processedBuffer || VV.errored)) && (null === (PV = this._stopBuffering) || void 0 === PV || PV.call(this))
              };
            let tV = !1;
            const pV = pV => {
              XV.errored = !pV, XV.loaded = !0, Ub.info(`Site app with id ${VV.id} ${pV?"loaded":"errored"}`), tV && PV()
            };
            try {
              const {
                processEvent: PV
              } = this._runWithPreparedSiteAppElements((XV => VV.init({
                posthog: this._instance,
                callback(VV) {
                  XV(), pV(VV)
                }
              })), !1);
              PV && (XV.processEvent = PV), tV = !0
            } catch (XV) {
              Ub.error(Cb + VV.id, XV), pV(!1)
            }
            if (tV && XV.loaded) try {
              PV()
            } catch (PV) {
              Ub.error(`Error while processing buffered events PostHog app with config id ${VV.id}`, PV), XV.errored = !0
            }
          }
          _setupSiteApps() {
            const VV = this.siteAppLoaders || [];
            for (const XV of VV) this.apps[XV.id] = {
              id: XV.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const XV of VV) this.setupSiteApp(XV)
          }
          _onCapturedEvent(VV) {
            if (0 === Object.keys(this.apps).length) return;
            const XV = this.globalsForEvent(VV);
            for (const PV of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var VV;
                return null === (VV = PV.processEvent) || void 0 === VV ? void 0 : VV.call(PV, XV)
              }))
            } catch (XV) {
              Ub.error(`Error while processing event ${VV.event} for site app ${PV.id}`, XV)
            }
          }
          onRemoteConfig(VV) {
            var XV, PV, tV;
            if (null === (XV = this.siteAppLoaders) || void 0 === XV ? void 0 : XV.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (VV => this._onCapturedEvent(VV)))) : void Ub.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (PV = this._stopBuffering) || void 0 === PV || PV.call(this), !VV.ok) return;
            const pV = VV.config;
            if (null === (tV = pV.siteApps) || void 0 === tV ? void 0 : tV.length)
              if (this.isEnabled)
                for (const {
                    id: SV,
                    url: gV
                  }
                  of pV.siteApps) {
                  var fV, IV;
                  SP[`__$$ph_site_app_${SV}`] = this._instance, null === (fV = SP.__PosthogExtensions__) || void 0 === fV || null === (IV = fV.loadSiteApp) || void 0 === IV || IV.call(fV, this._instance, gV, (VV => {
                    if (VV) return Ub.error(Cb + SV, VV)
                  }))
                } else Ub.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Dk = {
        tracingHeaders: class {
          constructor(VV) {
            this._instance = VV, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const VV = this._syncHostnamesForPatch();
              var XV, PV;
              VV ? (lP(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (XV = SP.__PosthogExtensions__) || void 0 === XV || null === (XV = XV.tracingHeadersPatchFns) || void 0 === XV ? void 0 : XV._patchXHR(VV, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), lP(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (PV = PV.tracingHeadersPatchFns) || void 0 === PV ? void 0 : PV._patchFetch(VV, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(VV) {
            var XV, PV, tV;
            (null === (XV = SP.__PosthogExtensions__) || void 0 === XV ? void 0 : XV.tracingHeadersPatchFns) ? VV(): null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (tV = PV.loadExternalDependency) || void 0 === tV || tV.call(PV, this._instance, "tracing-headers", (XV => {
              if (XV) return Ib.error("failed to load script", XV);
              VV()
            }))
          }
          _getConfiguredHostnames() {
            var VV, XV;
            return null !== (VV = null !== (XV = this._instance.config.tracing_headers) && void 0 !== XV ? XV : this._instance.config.addTracingHeaders) && void 0 !== VV ? VV : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const VV = this._getConfiguredHostnames();
            return sP(VV) ? (sP(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...VV) : this._hostnamesForPatch = [...VV], VV.length > 0 ? this._hostnamesForPatch : void 0) : (sP(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = VV || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var VV, XV;
            null === (VV = this._restoreXHRPatch) || void 0 === VV || VV.call(this), null === (XV = this._restoreFetchPatch) || void 0 === XV || XV.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Bk = sp({
        surveys: class extends Fb {
          constructor(VV) {
            var XV;
            super(new ib(VV), (XV = VV, {
              get projectToken() {
                return XV.config.token
              },
              kv: new ab(XV)
            })), this._instance = VV
          }
          _sendSurveysRequest(VV, XV) {
            const PV = XV.query ? FZ(VV, XV.query) : VV;
            return new Promise((VV => {
              var tV;
              this._instance._send_request({
                method: XV.method,
                url: this._instance.requestRouter.endpointFor(null !== (tV = XV.target) && void 0 !== tV ? tV : "api", PV),
                data: XV.body,
                headers: XV.headers,
                timeout: XV.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: XV.transport,
                compression: XV.compression,
                timestampMode: XV.sentAt,
                callback: VV
              })
            }))
          }
        }
      }, dk),
      Qk = {
        toolbar: class {
          constructor(VV) {
            this.instance = VV
          }
          _setToolbarState(VV) {
            SP.ph_toolbar_state = VV
          }
          _getToolbarState() {
            var VV;
            return null !== (VV = SP.ph_toolbar_state) && void 0 !== VV ? VV : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var tV, pV;
            if (mI(this.instance.config)) return !1;
            if (!yX || !mX) return !1;
            VV = null !== (tV = VV) && void 0 !== tV ? tV : yX.location, PV = null !== (pV = PV) && void 0 !== pV ? pV : yX.history;
            try {
              if (!XV) {
                try {
                  yX.localStorage.setItem("test", "test"), yX.localStorage.removeItem("test")
                } catch (VV) {
                  return !1
                }
                XV = null == yX ? void 0 : yX.localStorage
              }
              const tV = zb || Jg(VV.hash, "__posthog") || Jg(VV.hash, "state");
              let pV;
              const fV = tV ? bp((() => JSON.parse(atob(decodeURIComponent(tV))))) || bp((() => JSON.parse(decodeURIComponent(tV)))) : null;
              return fV && "ph_authorize" === fV.action ? (pV = fV, pV.source = "url", pV && Object.keys(pV).length > 0 && (fV.desiredHash ? VV.hash = fV.desiredHash : PV ? PV.replaceState(PV.state, "", VV.pathname + VV.search) : VV.hash = "")) : (pV = JSON.parse(XV.getItem(ub) || "{}"), pV.source = "localstorage", delete pV.userIntent), !(!pV.token || this.instance.config.token !== pV.token || (this.loadToolbar(pV), 0))
            } catch (VV) {
              return !1
            }
          }
          _callLoadToolbar(VV) {
            const XV = SP.ph_load_toolbar || SP.ph_load_editor;
            !KP(XV) && YP(XV) ? XV(VV, this.instance) : vb.warn("No toolbar load function found")
          }
          loadToolbar(VV) {
            const XV = !!(null == mX ? void 0 : mX.getElementById("__POSTHOG_TOOLBAR__"));
            if (!yX || XV) return !1;
            const PV = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              tV = sp(sp({
                token: this.instance.config.token
              }, VV), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, PV ? {
                instrument: !1
              } : {});
            if (yX.localStorage.setItem(ub, JSON.stringify(sp(sp({}, tV), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(tV);
            else if (0 === this._getToolbarState()) {
              var pV, fV;
              this._setToolbarState(1), null === (pV = SP.__PosthogExtensions__) || void 0 === pV || null === (fV = pV.loadExternalDependency) || void 0 === fV || fV.call(pV, this.instance, "toolbar", (VV => {
                if (VV) return vb.error("[Toolbar] Failed to load", VV), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(tV)
              })), HI(yX, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(tV)
              }))
            }
            return !0
          }
          _loadEditor(VV) {
            return this.loadToolbar(VV)
          }
          maybeLoadEditor() {
            let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(VV, XV, PV)
          }
        }
      },
      hk = sp({
        experiments: class VV {
          get _config() {
            return this._instance.config
          }
          constructor(XV) {
            var PV = this;
            this._instance = XV, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let XV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              PV.getWebExperiments((XV => {
                VV._logInfo("retrieved web experiments from the server"), PV._flagToExperiments = new Map, XV.forEach((XV => {
                  if (XV.feature_flag_key) {
                    var tV;
                    PV._flagToExperiments && (VV._logInfo("setting flag key ", XV.feature_flag_key, " to web experiment ", XV), null === (tV = PV._flagToExperiments) || void 0 === tV || tV.set(XV.feature_flag_key, XV));
                    const pV = PV._instance.getFeatureFlag(XV.feature_flag_key);
                    EP(pV) && XV.variants[pV] && PV._applyTransforms(XV.name, pV, XV.variants[pV].transforms)
                  } else if (XV.variants)
                    for (const pV in XV.variants) {
                      const tV = XV.variants[pV];
                      VV._matchesTestVariant(tV, PV._instance) && PV._applyTransforms(XV.name, pV, tV.transforms)
                    }
                }))
              }), XV)
            }, this._instance.onFeatureFlags((VV => {
              this.onFeatureFlags(VV)
            }))
          }
          initialize() {}
          onFeatureFlags(XV) {
            if (this._is_bot()) VV._logInfo(Xk);
            else if (!this._config.disable_web_experiments) {
              if (KP(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              VV._logInfo("applying feature flags", XV), XV.forEach((VV => {
                var XV;
                if (this._flagToExperiments && (null === (XV = this._flagToExperiments) || void 0 === XV ? void 0 : XV.has(VV))) {
                  var PV;
                  const XV = this._instance.getFeatureFlag(VV),
                    tV = null === (PV = this._flagToExperiments) || void 0 === PV ? void 0 : PV.get(VV);
                  XV && (null == tV ? void 0 : tV.variants[XV]) && this._applyTransforms(tV.name, XV, tV.variants[XV].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const XV = VV.getWindowLocation();
            if (null == XV ? void 0 : XV.search) {
              const PV = qg(null == XV ? void 0 : XV.search, "__experiment_id"),
                tV = qg(null == XV ? void 0 : XV.search, "__experiment_variant");
              PV && tV && (VV._logInfo(`previewing web experiments ${PV} && ${tV}`), this.getWebExperiments((VV => {
                this._showPreviewWebExperiment(parseInt(PV), tV, VV)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(VV, XV, PV) {
            if (this._config.disable_web_experiments && !PV) return VV([]);
            const tV = this._instance.get_property("$web_experiments");
            if (tV && !XV) return VV(tV);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: XV => VV(200 === XV.statusCode && XV.json && XV.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(XV, PV, tV) {
            const pV = tV.filter((VV => VV.id === XV));
            pV && pV.length > 0 && (VV._logInfo(`Previewing web experiment [${pV[0].name}] with variant [${PV}]`), this._applyTransforms(pV[0].name, PV, pV[0].variants[PV].transforms))
          }
          static _matchesTestVariant(XV, PV) {
            return !KP(XV.conditions) && VV._matchUrlConditions(XV, PV) && VV._matchUTMConditions(XV)
          }
          static _matchUrlConditions(XV, PV) {
            var tV;
            if (KP(XV.conditions) || KP(null === (tV = XV.conditions) || void 0 === tV ? void 0 : tV.url)) return !0;
            const pV = VV.getWindowLocation();
            if (pV) {
              var fV, IV, SV;
              const VV = WS(PV, pV.href);
              return !(null === (fV = XV.conditions) || void 0 === fV ? void 0 : fV.url) || Pk[null !== (IV = null === (SV = XV.conditions) || void 0 === SV ? void 0 : SV.urlMatchType) && void 0 !== IV ? IV : "icontains"](XV.conditions.url, VV)
            }
            return !1
          }
          static getWindowLocation() {
            return null == yX ? void 0 : yX.location
          }
          static _matchUTMConditions(VV) {
            var XV;
            if (KP(VV.conditions) || KP(null === (XV = VV.conditions) || void 0 === XV ? void 0 : XV.utm)) return !0;
            const PV = yg();
            if (PV.utm_source) {
              var tV, pV, fV, IV, SV, gV, jV, ZV;
              const XV = !(null === (tV = VV.conditions) || void 0 === tV || null === (tV = tV.utm) || void 0 === tV ? void 0 : tV.utm_campaign) || (null === (pV = VV.conditions) || void 0 === pV || null === (pV = pV.utm) || void 0 === pV ? void 0 : pV.utm_campaign) == PV.utm_campaign,
                cV = !(null === (fV = VV.conditions) || void 0 === fV || null === (fV = fV.utm) || void 0 === fV ? void 0 : fV.utm_source) || (null === (IV = VV.conditions) || void 0 === IV || null === (IV = IV.utm) || void 0 === IV ? void 0 : IV.utm_source) == PV.utm_source,
                bV = !(null === (SV = VV.conditions) || void 0 === SV || null === (SV = SV.utm) || void 0 === SV ? void 0 : SV.utm_medium) || (null === (gV = VV.conditions) || void 0 === gV || null === (gV = gV.utm) || void 0 === gV ? void 0 : gV.utm_medium) == PV.utm_medium,
                kV = !(null === (jV = VV.conditions) || void 0 === jV || null === (jV = jV.utm) || void 0 === jV ? void 0 : jV.utm_term) || (null === (ZV = VV.conditions) || void 0 === ZV || null === (ZV = ZV.utm) || void 0 === ZV ? void 0 : ZV.utm_term) == PV.utm_term;
              return XV && bV && kV && cV
            }
            return !1
          }
          static _logInfo(VV) {
            for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
            oI.info(`[WebExperiments] ${VV}`, PV)
          }
          _applyTransforms(XV, PV, tV) {
            this._is_bot() ? VV._logInfo(Xk) : "control" !== PV ? tV.forEach((tV => {
              if (tV.selector) {
                var pV;
                VV._logInfo(`applying transform of variant ${PV} for experiment ${XV} `, tV);
                const fV = null === (pV = document) || void 0 === pV ? void 0 : pV.querySelectorAll(tV.selector);
                null == fV || fV.forEach((VV => {
                  const XV = VV;
                  tV.html && (XV.innerHTML = tV.html), tV.css && XV.setAttribute("style", tV.css)
                }))
              }
            })) : VV._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return HX && this._instance ? mZ(HX, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, dk),
      qk = {
        conversations: class {
          constructor(VV) {
            this._instance = VV, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(VV) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = VV.ok, !VV.ok) return;
            const XV = VV.config.conversations;
            KP(XV) || (dP(XV) ? this._isConversationsEnabled = XV : (this._isConversationsEnabled = XV.enabled, this._remoteConfig = XV), this.loadIfEnabled())
          }
          reset() {
            var VV;
            null === (VV = this._conversationsManager) || void 0 === VV || VV.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (mI(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const VV = null == SP ? void 0 : SP.__PosthogExtensions__;
            if (VV && !lP(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const XV = VV.initConversations;
                  if (XV) return this._completeInitialization(XV), void(this._isInitializing = !1);
                  const PV = VV.loadExternalDependency;
                  if (!PV) return void this._handleLoadError(oX);
                  PV(this._instance, "conversations", (XV => {
                    XV || !VV.initConversations ? this._handleLoadError("Could not load conversations script", XV) : this._completeInitialization(VV.initConversations), this._isInitializing = !1
                  }))
                } catch (VV) {
                  this._handleLoadError("Error initializing conversations", VV), this._isInitializing = !1
                }
              } else tk.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(VV) {
            if (this._remoteConfig) try {
              this._conversationsManager = VV(this._remoteConfig, this._instance), this._loadFailed = !1, tk.info("Conversations loaded successfully")
            } catch (VV) {
              this._handleLoadError("Error completing conversations initialization", VV)
            } else tk.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(VV, XV) {
            tk.error(VV, XV), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : tk.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !FP(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : mI(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : lP(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? KP(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == SP ? void 0 : SP.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var VV, XV;
            return null !== (VV = null === (XV = this._conversationsManager) || void 0 === XV ? void 0 : XV.isVisible()) && void 0 !== VV && VV
          }
          sendMessage(VV, XV, PV) {
            var tV = this;
            return GP((function*() {
              return tV._conversationsManager ? tV._conversationsManager.sendMessage(VV, XV, PV) : (tk.warn(pk), null)
            }))()
          }
          getMessages(VV, XV) {
            var PV = this;
            return GP((function*() {
              return PV._conversationsManager ? PV._conversationsManager.getMessages(VV, XV) : (tk.warn(pk), null)
            }))()
          }
          markAsRead(VV) {
            var XV = this;
            return GP((function*() {
              return XV._conversationsManager ? XV._conversationsManager.markAsRead(VV) : (tk.warn(pk), null)
            }))()
          }
          getTickets(VV) {
            var XV = this;
            return GP((function*() {
              return XV._conversationsManager ? XV._conversationsManager.getTickets(VV) : (tk.warn(pk), null)
            }))()
          }
          requestRestoreLink(VV) {
            var XV = this;
            return GP((function*() {
              return XV._conversationsManager ? XV._conversationsManager.requestRestoreLink(VV) : (tk.warn(pk), null)
            }))()
          }
          restoreFromToken(VV) {
            var XV = this;
            return GP((function*() {
              return XV._conversationsManager ? XV._conversationsManager.restoreFromToken(VV) : (tk.warn(pk), null)
            }))()
          }
          restoreFromUrlToken() {
            var VV = this;
            return GP((function*() {
              return VV._conversationsManager ? VV._conversationsManager.restoreFromUrlToken() : (tk.warn(pk), null)
            }))()
          }
          getCurrentTicketId() {
            var VV, XV;
            return null !== (VV = null === (XV = this._conversationsManager) || void 0 === XV ? void 0 : XV.getCurrentTicketId()) && void 0 !== VV ? VV : null
          }
          getWidgetSessionId() {
            var VV, XV;
            return null !== (VV = null === (XV = this._conversationsManager) || void 0 === XV ? void 0 : XV.getWidgetSessionId()) && void 0 !== VV ? VV : null
          }
          _onIdentityChanged() {
            var VV;
            null === (VV = this._conversationsManager) || void 0 === VV || VV.setIdentity()
          }
          _onIdentityCleared() {
            var VV;
            null === (VV = this._conversationsManager) || void 0 === VV || VV.clearIdentity()
          }
        }
      },
      Gk = {
        logs: class extends bk {
          constructor(VV) {
            super({
              get() {
                var XV;
                return null == VV || null === (XV = VV.config) || void 0 === XV ? void 0 : XV.logs
              },
              captureHintKey: qV,
              get remoteConfigWillArrive() {
                var XV, PV;
                return !(null === (XV = VV._shouldDisableFlags) || void 0 === XV ? void 0 : XV.call(VV)) || !!(null === (PV = SP._POSTHOG_REMOTE_CONFIG) || void 0 === PV || null === (PV = PV[VV.config.token]) || void 0 === PV ? void 0 : PV.config)
              }
            }, (() => function(VV) {
              var XV;
              const PV = {};
              if (PV.distinctId = VV.get_distinct_id(), VV.sessionManager) {
                const {
                  sessionId: XV,
                  windowId: tV,
                  sessionStartTimestamp: pV,
                  lastActivityTimestamp: fV
                } = VV.sessionManager.checkAndGetSessionAndWindowId(!0);
                PV.sessionId = XV, PV.windowId = tV, KP(pV) || (PV.sessionStartTimestamp = pV), KP(fV) || (PV.lastActivityTimestamp = fV)
              }
              if ((null == SP || null === (XV = SP.location) || void 0 === XV ? void 0 : XV.href) && (PV.currentUrl = VV.config.disable_capture_url_hashes ? cp(SP.location.href) : SP.location.href), VV.featureFlags) {
                const XV = VV.featureFlags.getFlags();
                XV && XV.length > 0 && (PV.activeFeatureFlags = XV)
              }
              return PV
            }(VV))), this._instance = VV, this.name = Cc, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const VV = hI("[logs]"),
              XV = null == SP ? void 0 : SP.__PosthogExtensions__;
            if (!XV) return void VV.error("PostHog Extensions not found.");
            const PV = XV.loadExternalDependency;
            if (PV) return VV => {
              PV(this._instance, "logs", (PV => {
                const tV = XV.logs;
                VV(PV, (null == tV ? void 0 : tV.initializeLogs) ? {
                  initialize: VV => tV.initializeLogs(VV),
                  replay(VV, XV) {
                    var PV;
                    return null === (PV = tV.replayConsoleBuffer) || void 0 === PV ? void 0 : PV.call(tV, VV, XV)
                  }
                } : void 0)
              }))
            };
            VV.error(oX)
          }
        }
      },
      Jk = {
        metrics: class {
          constructor(VV) {
            this._instance = VV, this._logger = hI("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var VV;
            if (this._disposed) return;
            const XV = !!(null === (VV = this._instance.config.metrics) || void 0 === VV ? void 0 : VV.network);
            XV && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (VV => {
              let XV = !0;
              const PV = () => XV ? (VV => {
                  var XV;
                  const PV = null === (XV = VV.config.metrics) || void 0 === XV ? void 0 : XV.network;
                  return !0 === PV ? {} : PV || void 0
                })(VV) : void 0,
                tV = Yk(VV, PV),
                pV = Uk(VV, PV);
              return () => {
                XV = !1, tV(), pV()
              }
            })(this._instance) : !XV && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var VV;
            const XV = null === (VV = this._instance) || void 0 === VV || null === (VV = VV.config) || void 0 === VV ? void 0 : VV.metrics;
            var PV;
            return this._core && this._resolvedFrom === XV || (null === (PV = this._core) || void 0 === PV || PV.reset(), this._resolvedFrom = XV, this._core = new BI(this._createHost(), function(VV) {
              var XV, PV, tV, pV, fV;
              const IV = null == VV ? void 0 : VV.resourceAttributes;
              return {
                serviceName: null !== (XV = null == IV ? void 0 : IV["service.name"]) && void 0 !== XV ? XV : null == VV ? void 0 : VV.serviceName,
                serviceVersion: null !== (PV = null == IV ? void 0 : IV["service.version"]) && void 0 !== PV ? PV : null == VV ? void 0 : VV.serviceVersion,
                environment: null !== (tV = null == IV ? void 0 : IV["deployment.environment"]) && void 0 !== tV ? tV : null == VV ? void 0 : VV.environment,
                resourceAttributes: IV,
                beforeSend: null == VV ? void 0 : VV.beforeSend,
                flushIntervalMs: null !== (pV = null == VV ? void 0 : VV.flushIntervalMs) && void 0 !== pV ? pV : 1e4,
                maxSeriesPerFlush: null !== (fV = null == VV ? void 0 : VV.maxSeriesPerFlush) && void 0 !== fV ? fV : 1e3
              }
            }(XV), this._logger)), this._core
          }
          count(VV) {
            let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              PV = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(VV, XV, PV)
          }
          gauge(VV, XV, PV) {
            this._getCore().gauge(VV, XV, PV)
          }
          histogram(VV, XV, PV) {
            this._getCore().histogram(VV, XV, PV)
          }
          flush(VV) {
            if (!this._core) return Promise.resolve();
            if (VV) {
              const XV = this._core.drainWindow();
              return XV && this._sendMetricsBatch(XV, VV), Promise.resolve()
            }
            return this._core.flush().catch((VV => this._logger.error("PostHog metrics flush failed:", VV)))
          }
          reset() {
            var VV;
            null === (VV = this._core) || void 0 === VV || VV.reset()
          }
          dispose() {
            var VV, XV;
            this._disposed = !0, null === (VV = this._stopNetworkMetrics) || void 0 === VV || VV.call(this), this._stopNetworkMetrics = void 0, null === (XV = this._core) || void 0 === XV || XV.reset()
          }
          _createHost() {
            const VV = this._instance,
              XV = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !VV.is_capturing()
              },
              _sendMetricsBatch: VV => XV._sendMetricsBatch(VV),
              getLibraryId: () => fV.LIB_NAME,
              getLibraryVersion: () => fV.LIB_VERSION
            }
          }
          _sendMetricsBatch(VV, XV) {
            return new Promise((PV => {
              let tV = !1;
              const pV = VV => {
                  tV || (tV = !0, clearTimeout(fV), PV(VV))
                },
                fV = setTimeout((() => pV({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(sp(sp({
                method: "POST",
                url: this._metricsUrl(),
                data: VV,
                compression: "best-available",
                batchKey: "metrics"
              }, XV && {
                transport: XV
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(VV) {
                  const XV = VV.statusCode;
                  if (XV >= 200 && 300 > XV) pV({
                    kind: "ok"
                  });
                  else if (413 === XV) pV({
                    kind: "too-large"
                  });
                  else if (0 !== XV && 408 !== XV && 429 !== XV && 500 > XV) pV({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${XV}`)
                  });
                  else {
                    var PV;
                    pV({
                      kind: "retry-later",
                      error: null !== (PV = VV.error) && void 0 !== PV ? PV : new Error(`metrics request failed with status ${XV}`)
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
      Nk = {
        webMCP: class {
          constructor(VV) {
            this._instance = VV, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const VV = null == mX ? void 0 : mX.modelContext;
            if (!VV || !YP(VV.registerTool)) return;
            const XV = Ck.get(VV);
            if (XV) return XV.instances.add(this._instance), void(this._isPatched = !0);
            const PV = {
                instances: new Set([this._instance])
              },
              tV = VV.registerTool,
              pV = this;
            fb(VV, "registerTool", (VV => {
              const XV = VV;
              return function(VV) {
                let tV = VV;
                for (var fV = arguments.length, IV = new Array(fV > 1 ? fV - 1 : 0), SV = 1; SV < fV; SV++) IV[SV - 1] = arguments[SV];
                try {
                  tV = pV._wrapTool(VV, PV)
                } catch (PV) {
                  return XV.call(this, VV, ...IV)
                }
                return XV.call(this, tV, ...IV)
              }
            })), VV.registerTool !== tV && (Ck.set(VV, PV), this._isPatched = !0)
          }
          _wrapTool(VV, XV) {
            if (!VV || !YP(VV.execute)) return VV;
            const PV = VV.execute,
              tV = this,
              {
                tool: pV,
                injected: fV
              } = function(VV, XV) {
                const PV = {
                    intent: !1,
                    model: !1
                  },
                  tV = VV.inputSchema;
                if (! function(VV) {
                    return !!lP(VV) || UP(VV) && Object.keys(VV).every((VV => lk.has(VV) || VV.startsWith("x-"))) && !0 !== VV.additionalProperties && !UP(VV.additionalProperties) && (!VV.type || "object" === VV.type) && (!VV.properties || UP(VV.properties)) && (!VV.required || sP(VV.required))
                  }(tV)) return {
                  tool: Kk(VV),
                  injected: PV
                };
                const pV = (null == tV ? void 0 : tV.properties) || {},
                  fV = VV => Fk(pV, VV) || sP(null == tV ? void 0 : tV.required) && tV.required.includes(VV);
                if (PV.intent = XV.intent && !fV("context"), PV.model = XV.model && !fV("llm_model"), !PV.intent && !PV.model) return {
                  tool: Kk(VV),
                  injected: PV
                };
                const IV = sp({}, pV),
                  SV = sP(null == tV ? void 0 : tV.required) ? [...tV.required] : [];
                return PV.intent && (IV.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, SV.includes("context") || SV.push("context")), PV.model && (IV.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, SV.includes("llm_model") || SV.push("llm_model")), {
                  tool: Kk(VV, sp(sp({}, tV), {}, {
                    type: (null == tV ? void 0 : tV.type) || "object",
                    properties: IV,
                    required: SV
                  })),
                  injected: PV
                }
              }(VV, function(VV) {
                const XV = {
                  intent: !1,
                  model: !1
                };
                for (const PV of VV.instances) {
                  const VV = Ok(PV.config.capture_webmcp);
                  XV.intent || (XV.intent = !0 === (null == VV ? void 0 : VV.intent)), XV.model || (XV.model = !0 === (null == VV ? void 0 : VV.model))
                }
                return XV
              }(XV));
            return Object.defineProperty(pV, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var IV = arguments.length, SV = new Array(IV), gV = 0; gV < IV; gV++) SV[gV] = arguments[gV];
                const jV = new Date,
                  ZV = function(VV, XV) {
                    if (!UP(VV)) return {};
                    try {
                      const PV = XV.intent ? rk(VV.context, 2048, !0) : void 0,
                        tV = XV.model ? rk(VV.llm_model, 256) : void 0;
                      return sp(sp({}, PV && "{}" !== PV ? {
                        intent: PV
                      } : {}), tV && "unknown" !== tV.toLowerCase() ? {
                        model: tV
                      } : {})
                    } catch (VV) {
                      return {}
                    }
                  }(SV[0], fV),
                  cV = function(VV, XV) {
                    const PV = VV[0];
                    if (!UP(PV)) return VV;
                    try {
                      const tV = XV.intent && Fk(PV, "context"),
                        pV = XV.model && Fk(PV, "llm_model");
                      if (!tV && !pV) return VV;
                      const fV = sp({}, PV);
                      return tV && delete fV.context, pV && delete fV.llm_model, [fV, ...VV.slice(1)]
                    } catch (XV) {
                      return VV
                    }
                  }(SV, fV);
                let bV;
                try {
                  bV = PV.apply(this === pV ? VV : this, cV)
                } catch (VV) {
                  throw tV._captureToolCall(XV, pV, jV, !0, ZV), VV
                }
                return (kV = bV) && "function" == typeof kV.then ? Promise.resolve(bV).then((VV => (tV._captureToolCall(XV, pV, jV, Wk(VV), ZV), VV)), (VV => {
                  throw tV._captureToolCall(XV, pV, jV, !0, ZV), VV
                })) : (tV._captureToolCall(XV, pV, jV, Wk(bV), ZV), bV);
                var kV
              }
            }), pV
          }
          _captureToolCall(VV, XV, PV, tV, pV) {
            const fV = Date.now() - PV.getTime();
            for (const IV of VV.instances) {
              const SV = Ok(IV.config.capture_webmcp);
              if (SV) try {
                IV.capture("$mcp_tool_call", sp(sp({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: XV.name,
                  $mcp_resource_name: XV.name,
                  $mcp_tool_description: XV.description,
                  $mcp_server_name: null == VP ? void 0 : VP.hostname,
                  $mcp_duration_ms: fV,
                  $mcp_is_error: tV
                }, SV.intent && pV.intent ? {
                  $mcp_intent: pV.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), SV.model && pV.model ? {
                  $mcp_llm_model: pV.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: PV
                })
              } catch (VV) {
                continue
              }
            }
          }
        }
      };
    Mc.__defaultExtensionClasses = sp({}, sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp({}, dk), ak), ik), zk), uk), vk), Bk), Dk), Qk), hk), qk), Gk), Jk), Nk));
    const Rk = function() {
      fV.SDK_DIST_CHANNEL = "npm";
      const VV = Fc[hc] = new Mc;
      return function() {
        function VV() {
          VV.done || (VV.done = !0, oZ = !1, GI(Fc, (function(VV) {
            VV._dom_loaded()
          })))
        }(null == mX ? void 0 : mX.addEventListener) ? "complete" === mX.readyState ? VV() : HI(mX, "DOMContentLoaded", VV, {
          capture: !1
        }): yX && oI.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), VV
    }()
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);