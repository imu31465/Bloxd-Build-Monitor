export const id = 296;
export const ids = [296];
export const modules = {
  42349: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => Rz,
      i: () => ci
    });
    const HF = "0.9.4",
      oF = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: HF
      };
    var vF = oF;
    const WF = "$early_access_features",
      tF = "$active_feature_flags",
      KF = "$feature_flag_details",
      zF = "$feature_flag_errors",
      CF = "$feature_flag_evaluated_at",
      qF = "$feature_flag_request_id",
      gF = "$minimal_flag_called_events",
      iF = "$enabled_feature_flags",
      lF = "$stored_group_properties",
      sF = "$stored_person_properties",
      ZF = "$flag_call_reported",
      yF = "$flag_call_reported_session_id",
      JF = "$feature_flag_payloads",
      RF = "$override_feature_flags",
      DF = "$override_feature_flag_payloads",
      hF = "visibilitychange",
      bF = "$people_distinct_id",
      OF = "distinct_id",
      YF = "$device_id",
      XF = "$device_model",
      QF = "__alias",
      mF = "__cmpns",
      IF = "$fbc",
      MF = "$fbc_persistence",
      TF = "$fbp",
      LF = "$fbp_persistence",
      xF = "__timers",
      fF = "$autocapture_disabled_server_side",
      aF = "$heatmaps_enabled_server_side",
      VF = "$exception_capture_enabled_server_side",
      EF = "$error_tracking_suppression_rules",
      dF = "$error_tracking_capture_extension_exceptions",
      nF = "$web_vitals_enabled_server_side",
      BF = "$dead_clicks_enabled_server_side",
      AF = "$product_tours_enabled_server_side",
      UF = "$logs_capture_enabled_server_side",
      eF = "$web_vitals_allowed_metrics",
      GF = "$session_recording_remote_config",
      SF = "$session_recording_enabled_server_side",
      wF = "$replay_sample_rate",
      cF = "$replay_override_sampling",
      uF = "$replay_override_linked_flag",
      rF = "$replay_override_url_trigger",
      kF = "$replay_override_event_trigger",
      PF = "$sesid",
      NF = "$session_is_sampled",
      Fj = "$session_past_minimum_duration",
      jj = "$session_recording_url_trigger_activated_session",
      pj = "$session_recording_event_trigger_activated_session",
      Hj = "$debug_first_full_snapshot_timestamp",
      oj = "$sess_rec_flush_size",
      vj = "$groups",
      Wj = "$surveys",
      tj = "$surveys_loaded_at",
      Kj = "$surveys_activated",
      zj = "$surveys_activated_session",
      Cj = "$surveys_activated_timestamps",
      qj = "ph_product_tours",
      gj = "$product_tours_activated",
      ij = "$product_tours_activated_session",
      lj = "$conversations_widget_session_id",
      sj = "$conversations_ticket_id",
      Zj = "$conversations_widget_state",
      yj = "$conversations_user_traits",
      Jj = "$user_state",
      Rj = "$client_session_props",
      Dj = "$capture_rate_limit",
      hj = "$initial_campaign_params",
      bj = "$initial_referrer_info",
      Oj = "$initial_person_info",
      Yj = "$epp",
      Xj = "$posthog_cookieless",
      Qj = "$cookieless_mode",
      mj = "$sdk_debug_extensions_init_method",
      Ij = "$sdk_debug_extensions_init_time_ms",
      Mj = "$sdk_debug_recording_script_not_loaded",
      Tj = "$sdk_debug_replay_stale_config",
      Lj = "$sdk_debug_replay_event_trigger_status",
      xj = "$sdk_debug_replay_linked_flag_trigger_status",
      fj = "$sdk_debug_replay_matched_recording_trigger_groups",
      aj = "$sdk_debug_replay_pending_trigger_conditions",
      Vj = "$sdk_debug_replay_remote_trigger_matching_config",
      Ej = "$sdk_debug_replay_trigger_groups_count",
      dj = "$sdk_debug_replay_url_trigger_status",
      nj = "$session_recording_start_reason",
      Bj = "PostHog loadExternalDependency extension not found.",
      Aj = "anonymous",
      Uj = "identified",
      ej = "identified_only",
      Gj = "beforeunload",
      Sj = "$pageview",
      wj = "$pageleave",
      cj = "$identify",
      uj = "$groupidentify",
      rj = "u" > typeof window ? window : void 0,
      kj = "u" > typeof globalThis ? globalThis : rj,
      Pj = null == kj ? void 0 : kj.navigator,
      Nj = null == kj ? void 0 : kj.document,
      Fp = null == kj ? void 0 : kj.location,
      jp = null == kj ? void 0 : kj.fetch,
      pp = (null == kj ? void 0 : kj.XMLHttpRequest) && "withCredentials" in new kj.XMLHttpRequest ? kj.XMLHttpRequest : void 0,
      Hp = null == kj ? void 0 : kj.AbortController,
      op = null == kj ? void 0 : kj.CompressionStream,
      vp = null == Pj ? void 0 : Pj.userAgent,
      Wp = "undefined" != typeof globalThis ? globalThis : rj;
    Wp && "undefined" == typeof self && (Wp.self = Wp), Wp && "undefined" == typeof File && (Wp.File = function() {});
    const tp = null != rj ? rj : {};
    var Kp = function(FF) {
        return FF.AnonymousId = "anonymous_id", FF.DistinctId = "distinct_id", FF.Props = "props", FF.EnablePersonProcessing = "enable_person_processing", FF.PersonMode = "person_mode", FF.FeatureFlagDetails = "feature_flag_details", FF.FeatureFlags = "feature_flags", FF.FeatureFlagPayloads = "feature_flag_payloads", FF.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", FF.BootstrapFeatureFlags = "bootstrap_feature_flags", FF.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", FF.OverrideFeatureFlags = "override_feature_flags", FF.Queue = "queue", FF.AiQueue = "ai_queue", FF.AiCaptureQueue = "ai_capture_queue", FF.LogsQueue = "logs_queue", FF.OptedOut = "opted_out", FF.SessionId = "session_id", FF.SessionStartTimestamp = "session_start_timestamp", FF.SessionLastTimestamp = "session_timestamp", FF.PersonProperties = "person_properties", FF.GroupProperties = "group_properties", FF.InstalledAppBuild = "installed_app_build", FF.InstalledAppVersion = "installed_app_version", FF.SessionReplay = "session_replay", FF.PushRegistered = "push_registered", FF.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", FF.SurveyLastSeenDate = "survey_last_seen_date", FF.SurveysInProgress = "surveys_in_progress", FF.SurveysSeen = "surveys_seen", FF.Surveys = "surveys", FF.RemoteConfig = "remote_config", FF.FlagsEndpointWasHit = "flags_endpoint_was_hit", FF.DeviceId = "device_id", FF
      }({}),
      zp = function(FF) {
        return FF.GZipJS = "gzip-js", FF.Base64 = "base64", FF
      }({});
    const Cp = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      qp = ["token"];

    function gp(FF, jF) {
      return -1 !== FF.indexOf(jF)
    }
    const ip = function(FF) {
        return FF.trim()
      },
      lp = function(FF) {
        return FF.replace(/^\$/, "")
      };

    function sp(FF) {
      var jF;
      const pF = [];
      return null !== (jF = JSON.stringify(FF, (function(FF, jF) {
        if ("bigint" == typeof jF) return jF.toString();
        if ("function" != typeof jF && "symbol" != typeof jF) {
          if (jF instanceof Error) return {
            name: jF.name,
            message: jF.message,
            stack: jF.stack
          };
          if (jF && "object" == typeof jF) {
            for (; pF.length > 0 && pF[pF.length - 1] !== this;) pF.pop();
            if (pF.includes(jF)) return "[Circular]";
            pF.push(jF)
          }
          return jF
        }
      }))) && void 0 !== jF ? jF : "null"
    }
    const Zp = Object.prototype,
      yp = Zp.hasOwnProperty,
      Jp = Zp.toString,
      Rp = Array.isArray || function(FF) {
        return "[object Array]" === Jp.call(FF)
      },
      Dp = FF => "function" == typeof FF,
      hp = FF => FF === Object(FF) && !Rp(FF),
      bp = FF => {
        if (hp(FF)) {
          for (const jF in FF)
            if (yp.call(FF, jF)) return !1;
          return !0
        }
        return !1
      },
      Op = FF => void 0 === FF,
      Yp = FF => "[object String]" == Jp.call(FF),
      Xp = FF => Yp(FF) && 0 === FF.trim().length,
      Qp = FF => null === FF,
      mp = FF => Op(FF) || Qp(FF),
      Ip = FF => "[object Number]" == Jp.call(FF) && FF == FF,
      Mp = FF => Ip(FF) && FF > 0,
      Tp = FF => "[object Boolean]" === Jp.call(FF),
      Lp = FF => gp(Cp, FF),
      xp = FF => gp(qp, FF);

    function fp(FF) {
      return null === FF || "object" != typeof FF
    }

    function ap(FF, jF) {
      return {}.toString.call(FF) === `[object ${jF}]`
    }

    function Vp(FF) {
      switch ({}.toString.call(FF)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return dp(FF, Error)
      }
    }

    function Ep(FF) {
      return "u" > typeof Event && dp(FF, Event)
    }

    function dp(FF, jF) {
      try {
        return FF instanceof jF
      } catch (FF) {
        return !1
      }
    }
    const np = [!0, "true", 1, "1", "yes"],
      Bp = FF => gp(np, FF),
      Ap = [!1, "false", 0, "0", "no"];

    function Up(FF, jF, pF, HF, oF, vF, WF) {
      try {
        var tF = FF[vF](WF),
          KF = tF.value
      } catch (FF) {
        return void pF(FF)
      }
      tF.done ? jF(KF) : Promise.resolve(KF).then(HF, oF)
    }

    function ep(FF) {
      return function() {
        var jF = this,
          pF = arguments;
        return new Promise((function(HF, oF) {
          var vF = FF.apply(jF, pF);

          function WF(FF) {
            Up(vF, HF, oF, WF, tF, "next", FF)
          }

          function tF(FF) {
            Up(vF, HF, oF, WF, tF, "throw", FF)
          }
          WF(void 0)
        }))
      }
    }
    const Gp = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      Sp = new Map,
      wp = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!FF) return !1;
        const pF = function(FF, jF) {
            let pF = "";
            for (let HF = 0; jF.length > HF; HF++) {
              const FF = jF[HF];
              pF += FF.length + ":" + FF
            }
            return FF.length + ":" + FF + "|" + jF.length + ":" + pF
          }(FF, jF),
          HF = Sp.get(pF);
        if (void 0 !== HF) return HF;
        const oF = FF.toLowerCase(),
          vF = Gp.concat(jF).some((FF => -1 !== oF.indexOf(FF.toLowerCase())));
        return 256 > Sp.size || Sp.clear(), Sp.set(pF, vF), vF
      };

    function cp(FF, jF, pF, HF, oF) {
      return jF > pF && (HF.warn("min cannot be greater than max."), jF = pF), Ip(FF) ? FF > pF ? (HF.warn(" cannot be  greater than max: " + pF + ". Using max value instead."), pF) : jF > FF ? (HF.warn(" cannot be less than min: " + jF + ". Using min value instead."), jF) : FF : (HF.warn(" must be a number. using max or fallback. max: " + pF + ", fallback: " + oF), cp(null != oF ? oF : pF, jF, pF, HF))
    }
    var rp = class {
      constructor(FF) {
        this._buckets = {}, this._onBucketRateLimited = FF._onBucketRateLimited, this._bucketSize = cp(FF.bucketSize, 0, 100, FF._logger), this._refillRate = cp(FF.refillRate, 0, this._bucketSize, FF._logger), this._refillInterval = cp(FF.refillInterval, 0, 864e5, FF._logger)
      }
      _applyRefill(FF, jF) {
        const pF = Math.floor((jF - FF.lastAccess) / this._refillInterval);
        pF > 0 && (FF.tokens = Math.min(FF.tokens + pF * this._refillRate, this._bucketSize), FF.lastAccess = FF.lastAccess + pF * this._refillInterval)
      }
      consumeRateLimit(FF) {
        var jF;
        const pF = Date.now(),
          HF = String(FF);
        let oF = this._buckets[HF];
        return oF ? this._applyRefill(oF, pF) : (oF = {
          tokens: this._bucketSize,
          lastAccess: pF
        }, this._buckets[HF] = oF), 0 === oF.tokens || (oF.tokens--, 0 === oF.tokens && (null === (jF = this._onBucketRateLimited) || void 0 === jF || jF.call(this, FF)), 0 === oF.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const kp = "Mobile",
      Pp = "Android",
      Np = "Tablet",
      FH = "Android Tablet",
      jH = "iPad",
      pH = "Apple Watch",
      HH = "Safari",
      oH = "BlackBerry",
      vH = "Samsung Internet",
      WH = "Chrome",
      tH = "Chrome iOS",
      KH = "Internet Explorer",
      zH = "Internet Explorer Mobile",
      CH = "Opera",
      qH = "Microsoft Edge",
      gH = "Firefox",
      iH = "Firefox iOS",
      lH = "Nintendo",
      sH = "PlayStation",
      ZH = "Xbox",
      yH = "Android Mobile",
      JH = "Mobile Safari",
      RH = "Windows",
      DH = "Windows Phone",
      hH = "Nokia",
      bH = "Ouya",
      OH = "Generic " + kp.toLowerCase(),
      YH = "Generic " + Np.toLowerCase(),
      XH = "Konqueror",
      QH = "Oculus Browser",
      mH = "Vivaldi",
      IH = "Yandex",
      MH = "Whale",
      TH = "DuckDuckGo",
      LH = "Pale Moon",
      xH = "Waterfox",
      fH = "Brave",
      aH = "Claude",
      VH = "Codex",
      EH = "ChatGPT",
      dH = "Google Search App",
      nH = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      BH = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      AH = new RegExp(ZH, "i"),
      UH = new RegExp("PlayStation \\w+", "i"),
      eH = new RegExp("Nintendo \\w+", "i"),
      GH = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      SH = {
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
      wH = function(FF, jF, pF, HF) {
        jF = jF || "";
        const oF = function(FF) {
          return (null == FF ? void 0 : FF.brave) ? fH : null
        }(pF);
        return oF || ((null == HF ? void 0 : HF.detectGoogleSearchApp) && gp(FF, "GSA/") ? dH : gp(FF, " OPR/") && gp(FF, "Mini") ? "Opera Mini" : gp(FF, " OPR/") ? CH : GH.test(FF) ? oH : gp(FF, "IEMobile") || gp(FF, "WPDesktop") ? zH : gp(FF, "OculusBrowser") ? QH : gp(FF, "SamsungBrowser") ? vH : gp(FF, "Edge") || gp(FF, "Edg/") ? qH : gp(FF, "Vivaldi/") ? mH : gp(FF, "YaBrowser/") ? IH : gp(FF, "Whale/") ? MH : gp(FF, "DuckDuckGo/") || gp(FF, "Ddg/") ? TH : gp(FF, "Claude/") ? aH : gp(FF, "Codex/") ? VH : gp(FF, "ChatGPT/") ? EH : gp(FF, "FBIOS") ? "Facebook Mobile" : gp(FF, "UCWEB") || gp(FF, "UCBrowser") ? "UC Browser" : gp(FF, "CriOS") ? tH : gp(FF, "CrMo") || gp(FF, WH) ? WH : gp(FF, Pp) && gp(FF, HH) ? yH : gp(FF, "FxiOS") ? iH : gp(FF.toLowerCase(), XH.toLowerCase()) ? XH : gp(FF, "Brave/") ? fH : ((FF, jF) => jF && gp(jF, "Apple") || function(FF) {
          return gp(FF, HH) && !gp(FF, WH) && !gp(FF, Pp)
        }(FF))(FF, jF) ? gp(FF, kp) ? JH : HH : gp(FF, "PaleMoon/") ? LH : gp(FF, "Waterfox/") ? xH : gp(FF, gH) ? gH : gp(FF, "MSIE") || gp(FF, "Trident/") ? KH : gp(FF, "Gecko") ? gH : "")
      },
      cH = {
        [zH]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [qH]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [WH]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [tH]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [HH]: [nH],
        [JH]: [nH],
        [CH]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [gH]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [iH]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [XH]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [oH]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), nH],
        [yH]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [vH]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [QH]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [mH]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [IH]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [MH]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [fH]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [aH]: [BH],
        [VH]: [BH],
        [EH]: [BH],
        [TH]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [LH]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [xH]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [dH]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [KH]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      uH = function(FF, jF, pF, HF) {
        const oF = wH(FF, jF, pF, HF),
          vF = cH[oF];
        if (Op(vF)) return null;
        for (let WF = 0; vF.length > WF; WF++) {
          const jF = FF.match(vF[WF]);
          if (jF) return parseFloat(jF[jF.length - 2])
        }
        return null
      },
      rH = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), FF => [ZH, FF && FF[1] || ""]],
        [new RegExp(lH, "i"), [lH, ""]],
        [new RegExp(sH, "i"), [sH, ""]],
        [GH, [oH, ""]],
        [new RegExp(RH, "i"), (FF, jF) => {
          if (/Phone/.test(jF) || /WPDesktop/.test(jF)) return [DH, ""];
          if (new RegExp(kp).test(jF) && !/IEMobile\b/.test(jF)) return ["Windows Mobile", ""];
          const pF = /Windows NT ([0-9.]+)/i.exec(jF);
          if (pF && pF[1]) {
            let FF = SH[pF[1]] || "";
            return /arm/i.test(jF) && (FF = "RT"), [RH, FF]
          }
          return [RH, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, FF => FF && FF[3] ? ["iOS", [FF[3], FF[4], FF[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, FF => {
          let jF = "";
          return FF && FF.length >= 3 && (jF = Op(FF[2]) ? FF[3] : FF[2]), ["watchOS", jF]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), FF => FF && FF[2] ? [Pp, [FF[2], FF[3], FF[4] || "0"].join(".")] : [Pp, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, FF => {
          const jF = ["Mac OS X", ""];
          return FF && FF[1] && (jF[1] = [FF[1], FF[2], FF[3] || "0"].join(".")), jF
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      kH = function(FF) {
        for (let jF = 0; rH.length > jF; jF++) {
          const [pF, HF] = rH[jF], oF = pF.exec(FF), vF = oF && (Dp(HF) ? HF(oF, FF) : HF);
          if (vF) return vF
        }
        return ["", ""]
      },
      PH = function(FF) {
        return eH.test(FF) ? lH : UH.test(FF) ? sH : AH.test(FF) ? ZH : new RegExp(bH, "i").test(FF) ? bH : new RegExp("(Windows Phone|WPDesktop)", "i").test(FF) ? DH : /iPad/.test(FF) ? jH : /iPod/.test(FF) ? "iPod Touch" : /iPhone/.test(FF) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(FF) ? pH : GH.test(FF) ? oH : /(kobo)\s(ereader|touch)/i.test(FF) ? "Kobo" : new RegExp(hH, "i").test(FF) ? hH : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(FF) || /(kf[a-z]+)( bui|\)).+silk\//i.test(FF) ? "Kindle Fire" : /(Android|ZTE)/i.test(FF) ? new RegExp(kp).test(FF) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(FF) || /pixel[\daxl ]{1,6}/i.test(FF) && !/pixel c/i.test(FF) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(FF) || /lmy47v/i.test(FF) && !/QTAQZ3/i.test(FF) ? Pp : FH : new RegExp("(pda|Mobile)", "i").test(FF) ? OH : new RegExp(Np, "i").test(FF) && !new RegExp("Tablet pc", "i").test(FF) ? YH : ""
      },
      NH = function(FF, jF) {
        var pF;
        const HF = PH(FF);
        return HF === jH || HF === FH || "Kobo" === HF || "Kindle Fire" === HF || HF === YH ? Np : HF === lH || HF === ZH || HF === sH || HF === bH ? "Console" : HF === pH ? "Wearable" : HF ? kp : "Android" === (null == jF ? void 0 : jF.userAgentDataPlatform) && (null !== (pF = null == jF ? void 0 : jF.maxTouchPoints) && void 0 !== pF ? pF : 0) > 0 ? 600 > Math.min(null !== (oF = null == jF ? void 0 : jF.screenWidth) && void 0 !== oF ? oF : 0, null !== (vF = null == jF ? void 0 : jF.screenHeight) && void 0 !== vF ? vF : 0) / (null !== (WF = null == jF ? void 0 : jF.devicePixelRatio) && void 0 !== WF ? WF : 1) ? kp : Np : "Desktop";
        var oF, vF, WF
      },
      Fo = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      jo = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Fo],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Fo],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Fo],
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
      po = "[Truncated]",
      Ho = "[Unserializable]";

    function oo(FF) {
      let jF = "";
      for (let pF = 0; FF.length > pF; pF++) {
        const HF = FF.charCodeAt(pF);
        if (55296 > HF || HF > 56319) jF += 56320 > HF || HF > 57343 ? FF[pF] : "\ufffd";
        else {
          const HF = FF.charCodeAt(pF + 1);
          56320 > HF || HF > 57343 ? jF += "\ufffd" : (jF += FF[pF] + FF[pF + 1], pF++)
        }
      }
      return jF
    }

    function vo(FF, jF) {
      if (!jF) return FF;
      let pF = [];
      try {
        pF = Object.keys(jF)
      } catch (FF) {
        pF = []
      }
      for (const HF of pF) {
        let pF;
        try {
          pF = jF[HF]
        } catch (FF) {
          pF = Ho
        }
        Object.defineProperty(FF, HF, {
          value: pF,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return FF
    }
    Date, Date;
    const Wo = 3e5;
    var to = class {
      record(FF) {
        if ("too-large" === FF.kind) return;
        if ("retry-later" !== FF.kind) return void this.reset();
        if (!FF.retryAfterMs) return;
        const jF = this.isOpen(),
          pF = Date.now(),
          HF = Math.min(FF.retryAfterMs, Wo);
        if (!jF) return this._installedAt = pF, void(this._until = pF + HF);
        this._until = Math.max(this._until, Math.min(pF + HF, this._installedAt + Wo))
      }
      remainingMs() {
        const FF = Date.now();
        if (this._installedAt - 5e3 > FF) return this.reset(), 0;
        const jF = Math.min(Wo, Math.max(0, this._until - FF));
        return 0 === jF && this.reset(), jF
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
    const Ko = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function zo(FF, jF) {
      return "string" == typeof(pF = FF) && Ko.test(pF) ? FF : jF();
      var pF
    }

    function Co(FF, jF) {
      const pF = new Error(jF);
      try {
        Object.defineProperty(pF, "name", {
          value: FF,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (FF) {}
      return pF
    }

    function qo(FF) {
      return FF ? FF.split("#")[0] : FF
    }

    function go(FF) {
      try {
        return FF()
      } catch (FF) {
        return
      }
    }

    function io(FF, jF) {
      const pF = setTimeout(FF, jF);
      return null != pF && pF.unref && (null == pF || pF.unref()), pF
    }

    function so(FF, jF, pF) {
      return Zo.apply(this, arguments)
    }

    function Zo() {
      return (Zo = ep((function*(FF, jF, pF) {
        let HF;
        try {
          return yield Promise.race([FF, new Promise(((FF, oF) => {
            HF = io((() => {
              try {
                null == pF || pF(), FF()
              } catch (FF) {
                oF(FF)
              }
            }), jF)
          }))])
        } finally {
          clearTimeout(HF)
        }
      }))).apply(this, arguments)
    }

    function yo(FF) {
      return yo = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(FF) {
        return typeof FF
      } : function(FF) {
        return FF && "function" == typeof Symbol && FF.constructor === Symbol && FF !== Symbol.prototype ? "symbol" : typeof FF
      }, yo(FF)
    }

    function Jo(FF, jF, pF) {
      return (jF = function(FF) {
        var jF = function(FF) {
          if ("object" != yo(FF) || !FF) return FF;
          var jF = FF[Symbol.toPrimitive];
          if (void 0 !== jF) {
            var pF = jF.call(FF, "string");
            if ("object" != yo(pF)) return pF;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(FF)
        }(FF);
        return "symbol" == yo(jF) ? jF : jF + ""
      }(jF)) in FF ? Object.defineProperty(FF, jF, {
        value: pF,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : FF[jF] = pF, FF
    }

    function Ro(FF, jF) {
      var pF = Object.keys(FF);
      if (Object.getOwnPropertySymbols) {
        var HF = Object.getOwnPropertySymbols(FF);
        jF && (HF = HF.filter((function(jF) {
          return Object.getOwnPropertyDescriptor(FF, jF).enumerable
        }))), pF.push.apply(pF, HF)
      }
      return pF
    }

    function Do(FF) {
      for (var jF = 1; arguments.length > jF; jF++) {
        var pF = null != arguments[jF] ? arguments[jF] : {};
        jF % 2 ? Ro(Object(pF), !0).forEach((function(jF) {
          Jo(FF, jF, pF[jF])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(FF, Object.getOwnPropertyDescriptors(pF)) : Ro(Object(pF)).forEach((function(jF) {
          Object.defineProperty(FF, jF, Object.getOwnPropertyDescriptor(pF, jF))
        }))
      }
      return FF
    }
    let ho, bo, Oo, Yo;

    function Xo(FF) {
      var jF;
      const pF = globalThis._posthogChunkIds,
        HF = globalThis._debugIds;
      if (!pF && !HF) return;
      const oF = pF ? Object.keys(pF) : [],
        vF = HF ? Object.keys(HF) : [];
      if (Yo && Qo(pF, oF, bo) && Qo(HF, vF, Oo)) return Yo;
      bo = pF ? Do({}, pF) : void 0, Oo = HF ? Do({}, HF) : void 0, Yo = {}, null !== (jF = ho) && void 0 !== jF || (ho = {});
      const WF = (jF, pF) => {
        for (const oF of jF) {
          const jF = pF[oF];
          if (!jF) continue;
          const vF = null == ho ? void 0 : ho[oF];
          if (vF) {
            Yo[vF] = jF;
            continue
          }
          const WF = FF(oF);
          for (let FF = WF.length - 1; FF >= 0; FF--) {
            var HF;
            const pF = null === (HF = WF[FF]) || void 0 === HF ? void 0 : HF.filename;
            if (pF) {
              Yo[pF] = jF, ho[oF] = pF;
              break
            }
          }
        }
      };
      return HF && WF(vF, HF), pF && WF(oF, pF), Yo
    }

    function Qo(FF, jF, pF) {
      return FF && pF ? jF.length === Object.keys(pF).length && jF.every((jF => FF[jF] === pF[jF])) : FF === pF
    }
    var mo = class {
      constructor(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = FF, this.stackParser = jF, this.modifiers = pF
      }
      buildFromUnknown(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pF = jF && jF.mechanism || {
            handled: !0,
            type: "generic"
          },
          HF = this.buildCoercingContext(pF, jF, 0).apply(FF),
          oF = this.buildParsingContext(jF),
          vF = this.parseStacktrace(HF, oF);
        return {
          $exception_list: this.convertToExceptionList(vF, pF),
          $exception_level: "error"
        }
      }
      modifyFrames(FF) {
        var jF = this;
        return ep((function*() {
          for (const pF of FF) pF.stacktrace && pF.stacktrace.frames && Rp(pF.stacktrace.frames) && (pF.stacktrace.frames = yield jF.applyModifiers(pF.stacktrace.frames));
          return FF
        }))()
      }
      coerceFallback(FF) {
        var jF;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (jF = FF.syntheticException) || void 0 === jF ? void 0 : jF.stack,
          synthetic: !0
        }
      }
      parseStacktrace(FF, jF) {
        var pF;
        let HF, oF;
        if (null != FF.cause && (HF = this.parseStacktrace(FF.cause, jF)), "" != FF.stack && null != FF.stack) try {
          oF = this.applyChunkIds(this.stackParser(FF.stack, FF.synthetic ? jF.skipFirstLines : 0), jF.chunkIdMap)
        } catch (FF) {}
        return Do(Do({}, FF), {}, {
          cause: HF,
          stack: oF,
          errors: null === (pF = FF.errors) || void 0 === pF ? void 0 : pF.map((FF => this.parseStacktrace(FF, jF)))
        })
      }
      applyChunkIds(FF, jF) {
        return FF.map((FF => (FF.filename && jF && (FF.chunk_id = jF[FF.filename]), FF)))
      }
      applyCoercers(FF, jF) {
        for (const pF of this.coercers)
          if (pF.match(FF)) return pF.coerce(FF, jF);
        return this.coerceFallback(jF)
      }
      applyModifiers(FF) {
        var jF = this;
        return ep((function*() {
          let pF = FF;
          for (const FF of jF.modifiers) pF = yield FF(pF);
          return pF
        }))()
      }
      convertToExceptionList(FF, jF) {
        const pF = [],
          HF = (FF, oF, vF) => {
            var WF;
            const tF = pF.length,
              KF = void 0 === oF ? Do(Do({
                type: "string" == typeof jF.type && jF.type.length > 0 ? jF.type : "generic"
              }, "boolean" == typeof jF.handled ? {
                handled: jF.handled
              } : void 0 === jF.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof jF.synthetic ? jF.synthetic : FF.synthetic,
                exception_id: tF
              }) : {
                type: "chained",
                source: vF,
                synthetic: FF.synthetic,
                exception_id: tF,
                parent_id: oF
              },
              zF = {
                type: FF.type,
                value: FF.value,
                mechanism: KF
              };
            FF.stack && (zF.stacktrace = {
              type: "raw",
              frames: FF.stack
            }), pF.push(zF), FF.cause && HF(FF.cause, tF, "cause");
            for (const jF of null !== (WF = FF.errors) && void 0 !== WF ? WF : []) HF(jF, tF, "member")
          };
        return HF(FF), pF
      }
      buildParsingContext(FF) {
        var jF;
        return {
          chunkIdMap: Xo(this.stackParser),
          skipFirstLines: null !== (jF = FF.skipFirstLines) && void 0 !== jF ? jF : 1
        }
      }
      getAggregateErrors(FF) {
        try {
          if (Vp(FF)) {
            let pF = Object.getPrototypeOf(FF);
            for (let HF = 0; pF && 100 > HF; HF++) {
              var jF;
              const HF = null === (jF = Object.getOwnPropertyDescriptor(pF, "constructor")) || void 0 === jF ? void 0 : jF.value;
              if ("function" == typeof HF && "AggregateError" === HF.name) {
                const jF = FF.errors;
                return Rp(jF) ? jF : void 0
              }
              pF = Object.getPrototypeOf(pF)
            }
          }
        } catch (FF) {}
      }
      buildCoercingContext(FF, jF) {
        var pF = this;
        let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oF = 0,
          vF = 0,
          WF = !1;
        const tF = new Set,
          KF = [],
          zF = {},
          CF = function(FF, jF) {
            let HF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const CF = qF(jF, HF),
              gF = CF.apply;
            if (CF.apply = jF => {
                KF.push(FF);
                try {
                  return gF(jF)
                } finally {
                  KF.pop()
                }
              }, HF > 4 || HF > 0 && -1 !== KF.indexOf(FF)) return pF.coerceFallback(CF);
            const iF = "object" == typeof FF && null !== FF || "function" == typeof FF;
            if (0 === HF && oF >= 50 || iF && tF.has(FF)) return;
            iF && tF.add(FF), 0 === HF && oF++;
            const lF = pF.getAggregateErrors(FF);
            let sF, ZF;
            WF || (WF = !!lF);
            try {
              if (sF = pF.applyCoercers(FF, CF), !sF) throw zF
            } catch (FF) {
              if (FF === zF) return void(0 === HF && oF--);
              if (!WF) throw FF;
              sF = pF.coerceFallback(CF)
            }
            if (!lF || oF >= 50) return sF;
            try {
              ZF = lF.length
            } catch (FF) {
              return sF
            }
            if (!Number.isInteger(ZF) || 0 > ZF || ZF > 4294967295) return sF;
            const yF = [];
            for (let WF = 0; 50 > oF && 1e3 > vF && ZF > WF; WF++) {
              let HF;
              vF++;
              try {
                HF = CF.next(lF[WF])
              } catch (FF) {
                oF++, HF = pF.coerceFallback(qF(jF + 1))
              }
              HF && yF.push(HF)
            }
            return Do(Do({}, sF), {}, {
              errors: yF
            })
          },
          qF = function(pF) {
            let HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return Do(Do({}, jF), {}, {
              syntheticException: 0 == pF ? jF.syntheticException : void 0,
              mechanism: 0 == pF ? FF : {},
              apply(FF) {
                const jF = CF(FF, pF, HF + 1);
                if (!jF) throw zF;
                return jF
              },
              next: FF => CF(FF, pF + 1)
            })
          },
          gF = qF(HF);
        return Do(Do({}, gF), {}, {
          apply: FF => {
            var jF;
            return null !== (jF = CF(FF, HF)) && void 0 !== jF ? jF : this.coerceFallback(gF)
          }
        })
      }
    };
    const Io = /^([a-z][a-z0-9.+-]+):/i,
      Mo = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function To(FF) {
      if (!FF || "<anonymous>" === FF) return !1;
      const jF = Io.exec(FF);
      return !jF || Mo.includes(jF[1].toLowerCase())
    }

    function Lo(FF, jF, pF, HF, oF) {
      const vF = {
        platform: FF,
        filename: jF,
        function: "<anonymous>" === pF ? "?" : pF,
        in_app: To(jF)
      };
      return Op(HF) || (vF.lineno = HF), Op(oF) || (vF.colno = oF), vF
    }
    const xo = (FF, jF) => {
        const pF = -1 !== FF.indexOf("safari-extension"),
          HF = -1 !== FF.indexOf("safari-web-extension");
        return pF || HF ? [-1 !== FF.indexOf("@") ? FF.split("@")[0] : "?", pF ? `safari-extension:${jF}` : `safari-web-extension:${jF}`] : [FF, jF]
      },
      fo = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      ao = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Vo = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Eo = (FF, jF) => {
        const pF = fo.exec(FF);
        if (pF) {
          const [, FF, HF, oF] = pF;
          return Lo(jF, FF, "?", +HF, +oF)
        }
        const HF = ao.exec(FF);
        if (HF) {
          if (HF[2] && 0 === HF[2].indexOf("eval")) {
            const FF = Vo.exec(HF[2]);
            FF && (HF[2] = FF[1], HF[3] = FF[2], HF[4] = FF[3])
          }
          const [FF, pF] = xo(HF[1] || "?", HF[2]);
          return Lo(jF, pF, FF, HF[3] ? +HF[3] : void 0, HF[4] ? +HF[4] : void 0)
        }
      },
      no = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      Bo = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Ao = (FF, jF) => {
        const pF = no.exec(FF);
        if (pF) {
          if (pF[3] && pF[3].indexOf(" > eval") > -1) {
            const FF = Bo.exec(pF[3]);
            FF && (pF[1] = pF[1] || "eval", pF[3] = FF[1], pF[4] = FF[2], pF[5] = "")
          }
          let FF = pF[3],
            HF = pF[1] || "?";
          return [HF, FF] = xo(HF, FF), Lo(jF, FF, HF, pF[4] ? +pF[4] : void 0, pF[5] ? +pF[5] : void 0)
        }
      },
      Uo = /\(error: (.*)\)/;

    function eo(FF, jF) {
      return FF.filename === jF.filename && FF.function === jF.function && FF.module === jF.module && FF.lineno === jF.lineno && FF.colno === jF.colno
    }

    function Go(FF) {
      for (let jF = 1; 10 >= jF; jF++) {
        const pF = FF.length - 2 * jF;
        if (0 > pF) break;
        let HF = !0;
        for (let oF = 0; jF > oF; oF++)
          if (!eo(FF[pF + oF], FF[pF + jF + oF])) {
            HF = !1;
            break
          } if (HF) {
          for (let HF = 0; jF > HF; HF++) FF[pF + HF] = FF[pF + jF + HF];
          return FF.length = pF + jF, {
            start: pF,
            length: jF
          }
        }
      }
    }

    function So(FF, jF) {
      const pF = jF.start + jF.length,
        HF = co(FF, jF);
      HF && FF.splice(pF + HF === FF.length ? pF : jF.start, HF)
    }

    function wo(FF, jF) {
      let pF = jF.start;
      for (; pF > 0 && eo(FF[pF - 1], FF[pF - 1 + jF.length]);) pF--;
      return jF.start - pF
    }

    function co(FF, jF) {
      const pF = jF.start + jF.length;
      let HF = pF;
      for (; FF.length > HF && eo(FF[HF], FF[HF - jF.length]);) HF++;
      return HF - pF
    }

    function uo(FF, jF) {
      const pF = jF[0];
      let HF = FF.length - (pF ? wo(FF, pF) : 0);
      for (const oF of jF) HF -= co(FF, oF);
      return HF
    }

    function ro(FF, jF, pF) {
      for (let HF = 0; FF.length > HF; HF++) {
        const oF = FF[(jF + HF) % FF.length],
          vF = FF[(pF + HF) % FF.length];
        if (oF !== vF) return vF > oF
      }
      return !1
    }
    var ko = class {
        match(FF) {
          return this.isDOMException(FF) || this.isDOMError(FF)
        }
        coerce(FF, jF) {
          const pF = Yp(FF.stack);
          return {
            type: this.getType(FF),
            value: this.getValue(FF),
            stack: pF ? FF.stack : void 0,
            cause: FF.cause ? jF.next(FF.cause) : void 0,
            synthetic: !1
          }
        }
        getType(FF) {
          return this.isDOMError(FF) ? "DOMError" : "DOMException"
        }
        getValue(FF) {
          const jF = FF.name || (this.isDOMError(FF) ? "DOMError" : "DOMException");
          return FF.message ? `${jF}: ${FF.message}` : jF
        }
        isDOMException(FF) {
          return ap(FF, "DOMException")
        }
        isDOMError(FF) {
          return ap(FF, "DOMError")
        }
      },
      Po = class {
        match(FF) {
          return Vp(FF)
        }
        coerce(FF, jF) {
          var pF;
          const HF = this.getStack(FF),
            oF = void 0 === HF ? null === (pF = jF.syntheticException) || void 0 === pF ? void 0 : pF.stack : void 0,
            vF = !!oF;
          return {
            type: this.getType(FF),
            value: this.getMessage(FF, jF),
            stack: null != HF ? HF : oF,
            cause: FF.cause ? jF.next(FF.cause) : void 0,
            synthetic: vF
          }
        }
        getType(FF) {
          return FF.name || FF.constructor.name
        }
        getMessage(FF, jF) {
          const pF = FF.message;
          return String(pF.error && "string" == typeof pF.error.message ? pF.error.message : pF)
        }
        getStack(FF) {
          try {
            const jF = FF.stacktrace;
            if ("string" == typeof jF && jF.length > 0) return jF;
            const pF = FF.stack;
            return "string" == typeof pF && pF.length > 0 ? pF : void 0
          } catch (FF) {
            return
          }
        }
      },
      No = class {
        match(FF) {
          return !!ap(FF, "ErrorEvent") && (null != FF.error || this._hasUsableMessage(FF))
        }
        coerce(FF, jF) {
          var pF;
          if (null != FF.error) return jF.apply(FF.error);
          const HF = jF.apply(FF.message);
          return Do(Do({}, HF), {}, {
            stack: null !== (pF = this._buildLocationStack(FF)) && void 0 !== pF ? pF : HF.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(FF) {
          return Yp(FF.message) && FF.message.length > 0
        }
        _buildLocationStack(FF) {
          var jF, pF;
          const HF = FF,
            oF = null !== (jF = HF.lineno) && void 0 !== jF ? jF : 0,
            vF = null !== (pF = HF.colno) && void 0 !== pF ? pF : 0;
          if (Yp(HF.filename) && 0 !== HF.filename.length && 0 !== oF) return `Error\n    at ${HF.filename}:${oF}:${vF}`
        }
      };
    const Fv = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var jv = class {
      match(FF) {
        return "string" == typeof FF
      }
      coerce(FF, jF) {
        var pF;
        const [HF, oF] = this.getInfos(FF);
        return {
          type: null != HF ? HF : "Error",
          value: null != oF ? oF : FF,
          stack: null === (pF = jF.syntheticException) || void 0 === pF ? void 0 : pF.stack,
          synthetic: !0
        }
      }
      getInfos(FF) {
        let jF = "Error",
          pF = FF;
        const HF = FF.match(Fv);
        return HF && (jF = HF[1], pF = HF[2]), [jF, pF]
      }
    };
    const pv = ["fatal", "error", "warning", "log", "info", "debug"];

    function Hv(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const pF = Object.keys(FF);
      if (pF.sort(), !pF.length) return "[object has no keys]";
      for (let HF = pF.length; HF > 0; HF--) {
        const FF = pF.slice(0, HF).join(", ");
        if (jF >= FF.length) return HF === pF.length ? FF : FF.length > jF ? `${FF.slice(0,jF)}...` : FF
      }
      return ""
    }
    var ov = class {
        match(FF) {
          return "object" == typeof FF && null !== FF
        }
        coerce(FF, jF) {
          var pF, HF;
          const oF = this.getErrorPropertyFromObject(FF);
          return oF ? jF.apply(oF) : {
            type: this.getType(FF),
            value: this.getValue(FF),
            stack: null !== (pF = this.getStack(FF)) && void 0 !== pF ? pF : null === (HF = jF.syntheticException) || void 0 === HF ? void 0 : HF.stack,
            level: this.isSeverityLevel(FF.level) ? FF.level : "error",
            synthetic: !0
          }
        }
        getType(FF) {
          if (Ep(FF)) return FF.constructor.name;
          const jF = "name" in FF ? FF.name : void 0;
          return Yp(jF) && !Xp(jF) ? jF : "Error"
        }
        getValue(FF) {
          if ("name" in FF && "string" == typeof FF.name) {
            let jF = `'${FF.name}' captured as exception`;
            return "message" in FF && "string" == typeof FF.message && (jF += ` with message: '${FF.message}'`), jF
          }
          if ("message" in FF && "string" == typeof FF.message) return FF.message;
          const jF = this.getObjectClassName(FF);
          return `${jF&&"Object"!==jF?`'${jF}'`:"Object"} captured as exception with keys: ${Hv(FF)}`
        }
        isSeverityLevel(FF) {
          return Yp(FF) && !Xp(FF) && pv.indexOf(FF) >= 0
        }
        getStack(FF) {
          try {
            return Yp(FF.stacktrace) && FF.stacktrace.length > 0 ? FF.stacktrace : Yp(FF.stack) && FF.stack.length > 0 ? FF.stack : void 0
          } catch (FF) {
            return
          }
        }
        getErrorPropertyFromObject(FF) {
          for (const jF in FF)
            if ({}.hasOwnProperty.call(FF, jF)) {
              const pF = FF[jF];
              if (Vp(pF)) return pF
            }
        }
        getObjectClassName(FF) {
          try {
            const jF = Object.getPrototypeOf(FF);
            return jF ? jF.constructor.name : void 0
          } catch (FF) {
            return
          }
        }
      },
      vv = class {
        match(FF) {
          return Ep(FF)
        }
        coerce(FF, jF) {
          var pF;
          const HF = FF.constructor.name;
          return {
            type: HF,
            value: `${HF} captured as exception with keys: ${Hv(FF)}`,
            stack: null === (pF = jF.syntheticException) || void 0 === pF ? void 0 : pF.stack,
            synthetic: !0
          }
        }
      },
      Wv = class {
        match(FF) {
          return fp(FF)
        }
        coerce(FF, jF) {
          var pF;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(FF)}`,
            stack: null === (pF = jF.syntheticException) || void 0 === pF ? void 0 : pF.stack,
            synthetic: !0
          }
        }
      },
      tv = class {
        match(FF) {
          return ap(FF, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(FF)
        }
        isCustomEventWrappingRejection(FF) {
          if (!Ep(FF)) return !1;
          try {
            const jF = FF.detail;
            return null != jF && "object" == typeof jF && "reason" in jF
          } catch (FF) {
            return !1
          }
        }
        coerce(FF, jF) {
          var pF;
          const HF = this.getUnhandledRejectionReason(FF);
          return fp(HF) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(HF)}`,
            stack: null === (pF = jF.syntheticException) || void 0 === pF ? void 0 : pF.stack,
            synthetic: !0
          } : jF.apply(HF)
        }
        getUnhandledRejectionReason(FF) {
          try {
            if ("reason" in FF) return FF.reason;
            if ("detail" in FF && null != FF.detail && "object" == typeof FF.detail && "reason" in FF.detail) return FF.detail.reason
          } catch (FF) {}
          return FF
        }
      };
    const Kv = "$message",
      zv = "$timestamp",
      Cv = new Set([Kv, zv]),
      qv = {
        enabled: !0,
        max_bytes: 32768
      };

    function gv(FF) {
      var jF;
      return FF ? {
        enabled: null !== (jF = FF.enabled) && void 0 !== jF ? jF : qv.enabled,
        max_bytes: lv(FF.max_bytes, qv.max_bytes)
      } : Do({}, qv)
    }
    var iv = class {
      constructor(FF) {
        this._entries = [], this._totalBytes = 0, this._config = gv(FF)
      }
      setConfig(FF) {
        this._config = gv(FF), this._trimToMaxBytes()
      }
      add(FF) {
        const jF = function(FF) {
          let jF;
          try {
            jF = sp(FF)
          } catch (FF) {
            return
          }
          try {
            const FF = JSON.parse(jF);
            if (!hp(FF)) return;
            const pF = FF,
              HF = pF[Kv],
              oF = pF[zv];
            if (!Yp(HF) || 0 === HF.trim().length) return;
            if (!Yp(oF) && !Ip(oF)) return;
            return {
              step: pF,
              json: jF
            }
          } catch (FF) {
            return
          }
        }(FF);
        if (!jF) return;
        const pF = function(FF) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(FF).length;
          const jF = encodeURIComponent(FF);
          let pF = 0;
          for (let HF = 0; jF.length > HF; HF++) "%" === jF[HF] ? (pF += 1, HF += 2) : pF += 1;
          return pF
        }(jF.json);
        pF > this._config.max_bytes || (this._entries.push({
          step: jF.step,
          bytes: pF
        }), this._totalBytes += pF, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((FF => FF.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const FF = this._entries.shift();
          FF && (this._totalBytes -= FF.bytes)
        }
      }
    };

    function lv(FF, jF) {
      if (!Ip(FF) || 1 / 0 === FF || -1 / 0 === FF) return jF;
      const pF = Math.floor(FF);
      return 0 > pF ? jF : pF
    }
    const sv = FF => {
      if ("string" != typeof FF) return FF;
      try {
        return JSON.parse(FF)
      } catch (oF) {
        return FF
      }
    };

    function Zv(FF) {
      return "string" == typeof FF || FF
    }

    function yv(FF) {
      return "string" == typeof FF ? FF : void 0
    }
    const Jv = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      Rv = "NativeGzipValidationError",
      Dv = FF => FF.length >= 2 && 31 === FF[0] && 139 === FF[1],
      hv = (FF, jF) => FF === zp.GZipJS || jF === zp.GZipJS || "gzip" === jF,
      bv = FF => !(!FF || "object" != typeof FF) && "NotReadableError" === ("name" in FF ? String(FF.name) : "");
    let Ov;
    const Yv = FF => {
        throw Co(Rv, `Native gzip produced invalid output: ${FF}`)
      },
      Xv = (Qv = ep((function*(FF, jF) {
        18 > FF.size && Yv("too-short");
        const pF = new Uint8Array(yield FF.slice(0, 10).arrayBuffer());
        Dv(pF) && 8 === pF[2] || Yv("invalid-header");
        const HF = new DataView(yield FF.slice(FF.size - 8).arrayBuffer());
        HF.getUint32(0, !0) !== (FF => {
          const jF = (() => {
            if (Ov) return Ov;
            Ov = [];
            for (let FF = 0; 256 > FF; FF++) {
              let jF = FF;
              for (let FF = 0; 8 > FF; FF++) jF = 1 & jF ? 3988292384 ^ jF >>> 1 : jF >>> 1;
              Ov[FF] = jF >>> 0
            }
            return Ov
          })();
          let pF = 4294967295;
          for (let HF = 0; FF.length > HF; HF++) pF = jF[255 & (pF ^ FF[HF])] ^ pF >>> 8;
          return (4294967295 ^ pF) >>> 0
        })(jF) && Yv("invalid-crc");
        const oF = jF.length >>> 0;
        HF.getUint32(4, !0) !== oF && Yv("invalid-size")
      })), function(FF, jF) {
        return Qv.apply(this, arguments)
      });
    var Qv;

    function mv() {
      return mv = ep((function*(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          pF = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const jF = (new TextEncoder).encode(FF),
            pF = new globalThis.CompressionStream("gzip"),
            oF = pF.writable.getWriter(),
            vF = oF.write(jF).then((() => oF.close())).catch((HF = ep((function*(FF) {
              try {
                yield oF.abort(FF)
              } catch (FF) {}
              throw FF
            })), function(FF) {
              return HF.apply(this, arguments)
            })),
            WF = new Response(pF.readable).blob(),
            [tF] = yield Promise.all([WF, vF]);
          return yield Xv(tF, jF), tF
        } catch (FF) {
          if (null == pF ? void 0 : pF.rethrow) throw FF;
          return jF && console.error("Failed to gzip compress data", FF), null
        }
        var HF
      })), mv.apply(this, arguments)
    }

    function Iv(FF, jF) {
      if (null == FF) return {};
      var pF, HF, oF = function(FF, jF) {
        if (null == FF) return {};
        var pF = {};
        for (var HF in FF)
          if ({}.hasOwnProperty.call(FF, HF)) {
            if (jF.includes(HF)) continue;
            pF[HF] = FF[HF]
          } return pF
      }(FF, jF);
      if (Object.getOwnPropertySymbols) {
        var vF = Object.getOwnPropertySymbols(FF);
        for (HF = 0; vF.length > HF; HF++) jF.includes(pF = vF[HF]) || {}.propertyIsEnumerable.call(FF, pF) && (oF[pF] = FF[pF])
      }
      return oF
    }
    const Mv = "[redacted]",
      Tv = /^[A-Za-z0-9+/\n\r]+=*$/,
      Lv = /^[A-Za-z0-9_-]+={0,2}$/,
      xv = /[-_]/,
      fv = /^data:[^,\s]*;base64,/i,
      av = /^[A-Za-z0-9+/_-]+={0,2}$/,
      Vv = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      Ev = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      dv = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      nv = /[\s<>"]/,
      Bv = new RegExp(dv.source, "i"),
      Av = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      Uv = new RegExp(`^${Av.source}`, "i"),
      ev = new RegExp(Av.source, "gi"),
      Gv = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      Sv = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      wv = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      cv = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      uv = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      rv = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      kv = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      Pv = /\b\d(?:[ ./-]?\d){12,}\b/g,
      Nv = /\d+/g,
      FW = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      jW = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function pW(FF) {
      return function(FF) {
        return Ev.test(FF)
      }(FF) || Gv.test(FF) || Sv.test(FF)
    }

    function HW(FF) {
      return FF.split("&", 129).length > 128
    }

    function oW(FF, jF, pF) {
      return pW(FF) || jF.includes(";") && function(FF) {
        return FF.split(";").some((FF => pW(FF.split("=", 1)[0])))
      }(jF) ? Mv : Bv.test(jF) ? pF ? CW(jF, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Mv : jF
    }

    function vW(FF, jF) {
      const pF = new URLSearchParams;
      let HF = !1,
        oF = !1;
      for (const [vF, WF] of new URLSearchParams(FF)) {
        const FF = qW(vF),
          tF = qW(WF);
        HF || (HF = FF !== vF || tF !== WF);
        const KF = oW(FF, tF, jF);
        HF || (HF = KF !== tF), oF = pW(FF) || KF !== tF, pF.append(FF, KF)
      }
      return {
        changed: HF,
        lastFieldSensitive: oF,
        serialized: pF.toString()
      }
    }

    function WW(FF, jF) {
      if (!FF.includes("=")) return {
        value: tW(FF, jF),
        lastFieldSensitive: !1
      };
      const pF = vW(FF, jF);
      return {
        value: pF.changed ? pF.serialized : FF,
        lastFieldSensitive: pF.lastFieldSensitive
      }
    }

    function tW(FF, jF) {
      return jF ? CW(FF, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : Bv.test(FF) ? Mv : FF
    }

    function KW(FF, jF, pF) {
      return "#" === FF ? !jF.fragment && (jF.fragment = !0) : "?" === FF && (jF.fragment ? "=" !== pF && !jF.fragmentQuery && (jF.fragmentQuery = !0) : !jF.query && (jF.query = !0))
    }

    function zW(FF, jF) {
      var pF;
      if (FF.length > 8192 && Uv.test(FF)) return Mv;
      const {
        address: HF,
        suffix: oF
      } = jF.stripPunctuation ? function(FF) {
        let jF = FF.length;
        for (; jF > 0 && ".,;:!?)]}'".includes(FF[jF - 1]);) jF--;
        return {
          address: FF.slice(0, jF),
          suffix: FF.slice(jF)
        }
      }(FF) : {
        address: FF,
        suffix: ""
      };
      let vF;
      try {
        vF = new URL(HF)
      } catch (FF) {
        return Mv + oF
      }
      const WF = vF.search.slice(1),
        tF = "" !== vF.hash,
        KF = function(FF) {
          const jF = FF.slice(1),
            pF = jF.indexOf("?");
          return 0 > pF ? {
            head: jF,
            tail: null
          } : {
            head: jF.slice(0, pF),
            tail: jF.slice(pF + 1)
          }
        }(vF.hash);
      if (HW(WF) || HW(KF.head) || HW(null !== (pF = KF.tail) && void 0 !== pF ? pF : "")) return Mv + oF;
      let zF = !1;
      (vF.username || vF.password) && (vF.username = Mv, vF.password = "", zF = !0);
      const CF = vW(WF, jF.allowNestedUrls);
      CF.changed && (vF.search = CF.serialized, zF = !0);
      const qF = WW(KF.head, jF.allowNestedUrls),
        gF = null === KF.tail ? null : (iF = KF.tail, qF.lastFieldSensitive ? {
          value: "" === iF ? "" : Mv,
          lastFieldSensitive: !0
        } : WW(iF, jF.allowNestedUrls));
      var iF;
      const lF = null === gF ? qF.value : `${qF.value}?${gF.value}`;
      lF !== vF.hash.slice(1) && (vF.hash = lF, zF = !0);
      const sF = tF ? null != gF ? gF : qF : CF;
      return (zF ? qW(vF.toString()) : HF) + (sF.lastFieldSensitive ? "" : oF)
    }

    function CW(FF, jF) {
      return FF.replace(dv, (pF => function(FF, jF) {
        const pF = function(FF) {
          if (!FF.includes("://")) return [];
          const jF = [...FF.matchAll(ev)].map((FF => FF.index)),
            pF = [],
            HF = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let oF = 0,
            vF = !1,
            WF = "";
          for (let tF = 0; FF.length > tF && jF.length > oF; tF++) {
            jF[oF] === tF && (tF > 0 && "=" !== WF && pF.push(tF), oF++);
            const KF = FF[tF];
            KW(KF, HF, WF) ? (WF = KF, vF = !0) : vF && "=&".includes(KF) && (WF = KF)
          }
          return pF
        }(FF);
        if (0 === pF.length) return zW(FF, jF);
        let HF = "",
          oF = 0;
        for (const vF of pF) HF += zW(FF.slice(oF, vF), Do(Do({}, jF), {}, {
          stripPunctuation: !1
        })), oF = vF;
        return HF + zW(FF.slice(oF), jF)
      }(pF, Do(Do({}, jF), {}, {
        stripPunctuation: jF.stripPunctuation && pF.length !== FF.length
      }))))
    }

    function qW(FF) {
      return FF.replace(Vv, Mv)
    }

    function gW(FF) {
      let jF = 0,
        pF = !1;
      for (let HF = FF.length - 1; HF >= 0; HF--) {
        let oF = FF.charCodeAt(HF) - 48;
        if (0 > oF || oF > 9) return !1;
        pF && (oF *= 2, oF > 9 && (oF -= 9)), jF += oF, pF = !pF
      }
      return jF % 10 == 0
    }

    function iW(FF) {
      const jF = [];
      for (let vF = Nv.exec(FF); null !== vF; vF = Nv.exec(FF)) jF.push({
        digits: vF[0],
        start: vF.index,
        end: vF.index + vF[0].length
      });
      let pF = "",
        HF = 0,
        oF = 0;
      for (; jF.length > oF;) {
        let vF = "",
          WF = -1;
        for (let FF = oF; jF.length > FF && (vF += jF[FF].digits, 19 >= vF.length); FF++) vF.length >= 13 && gW(vF) && (WF = FF);
        0 > WF ? oF++ : (pF += FF.slice(HF, jF[oF].start) + Mv, HF = jF[WF].end, oF = WF + 1)
      }
      return pF + FF.slice(HF)
    }
    const lW = {}.propertyIsEnumerable;

    function sW(FF, jF) {
      try {
        return JW(FF, jF, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (FF) {
        return []
      }
    }

    function ZW(FF, jF, pF, HF) {
      if (0 >= pF.remainingNodes) return {
        stringValue: po
      };
      if (pF.remainingNodes--, Tp(FF)) return {
        boolValue: FF
      };
      if ("bigint" == typeof FF) return function(FF, jF) {
        const pF = FF.toString(),
          HF = BigInt("9223372036854775808");
        return FF >= HF || -HF > FF ? (null == jF || jF.debug(`Attribute ${pF} is outside the int64 range; encoding it as a string`), {
          stringValue: pF
        }) : {
          intValue: pF
        }
      }(FF, jF);
      if ("number" == typeof FF) {
        if (!Number.isFinite(FF)) return {
          stringValue: String(FF)
        };
        if (Number.isInteger(FF)) {
          if (Number.isSafeInteger(FF)) return {
            intValue: String(FF)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(FF)
          };
          const pF = BigInt(FF).toString();
          return FF >= 0x8000000000000000 || -0x8000000000000000 > FF ? (null == jF || jF.debug(`Attribute ${pF} is outside the int64 range; encoding it as a string`), {
            stringValue: pF
          }) : {
            intValue: pF
          }
        }
        return {
          doubleValue: FF
        }
      }
      if ("string" == typeof FF) return {
        stringValue: oo(FF)
      };
      if ("function" == typeof FF) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof FF) return {
        stringValue: String(FF)
      };
      if ("object" == typeof FF && null !== FF) {
        if (pF.ancestors.has(FF)) return {
          stringValue: "[Circular]"
        };
        if (HF >= 20) return {
          stringValue: po
        };
        if (FF instanceof Date) {
          const jF = FF.getTime(),
            pF = Number.isFinite(jF) ? FF.toISOString() : String(FF);
          return {
            stringValue: "string" == typeof pF ? oo(pF) : String(pF)
          }
        }
        pF.ancestors.add(FF);
        try {
          try {
            const oF = FF.toJSON;
            if ("function" == typeof oF) return ZW(oF.call(FF), jF, pF, HF + 1)
          } catch (FF) {}
          return Rp(FF) ? {
            arrayValue: {
              values: yW(FF, jF, pF, HF + 1)
            }
          } : {
            kvlistValue: {
              values: JW(FF, jF, pF, HF + 1)
            }
          }
        } finally {
          pF.ancestors.delete(FF)
        }
      }
      return {
        stringValue: oo(String(FF))
      }
    }

    function yW(FF, jF, pF, HF) {
      const oF = [],
        vF = Math.min(FF.length, 1e3);
      let WF = 0;
      for (; vF > WF && pF.remainingNodes > 0; WF++) try {
        const vF = WF in FF ? FF[WF] : void 0;
        if (mp(vF)) continue;
        oF.push(ZW(vF, jF, pF, HF))
      } catch (FF) {
        oF.push({
          stringValue: Ho
        })
      }
      return FF.length > WF && oF.push({
        stringValue: po
      }), oF
    }

    function JW(FF, jF, pF, HF) {
      const oF = [];
      for (const vF in FF)
        if (lW.call(FF, vF)) {
          if (!vF) {
            null == jF || jF.debug("Dropping an attribute with an empty key");
            continue
          }
          if (oF.length >= 1e3 || 0 >= pF.remainingNodes) {
            null == jF || jF.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const WF = FF[vF];
            if (Qp(WF) || Op(WF)) continue;
            oF.push({
              key: oo(vF),
              value: ZW(WF, jF, pF, HF)
            })
          } catch (FF) {
            oF.push({
              key: oo(vF),
              value: {
                stringValue: Ho
              }
            })
          }
        } return oF
    }

    function RW(FF, jF, pF) {
      return Do(Do(Do(Do({}, vo({}, FF.resourceAttributes)), {}, {
        "service.name": FF.serviceName || "unknown_service"
      }, FF.environment && {
        "deployment.environment": FF.environment
      }), FF.serviceVersion && {
        "service.version": FF.serviceVersion
      }), {}, {
        "telemetry.sdk.name": jF,
        "telemetry.sdk.version": pF
      })
    }
    const DW = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function hW(FF, jF) {
      const pF = vo({}, FF),
        HF = {};
      for (const oF of DW)({}).hasOwnProperty.call(pF, oF) && (HF[oF] = pF[oF], delete pF[oF]);
      return [...sW(pF, jF), ...sW(HF, jF)]
    }
    const bW = {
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
      OW = {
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
      YW = OW.info;

    function XW(FF) {
      try {
        return oo(String(FF))
      } catch (FF) {
        return Ho
      }
    }

    function QW(FF, jF, pF, HF) {
      const oF = FF.level || "info",
        {
          text: vF,
          number: WF
        } = OW[oF] || YW,
        tF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(FF) + "000000"
        }(Ip(HF) ? HF : void 0),
        KF = {};
      jF.distinctId && (KF.posthogDistinctId = jF.distinctId), jF.sessionId && (KF.sessionId = jF.sessionId), jF.windowId && (KF["window.id"] = jF.windowId), mp(jF.sessionStartTimestamp) || (KF.sessionStartTimestamp = String(jF.sessionStartTimestamp)), mp(jF.lastActivityTimestamp) || (KF.lastActivityTimestamp = String(jF.lastActivityTimestamp)), jF.currentUrl && (KF["url.full"] = jF.currentUrl), jF.screenName && (KF["screen.name"] = jF.screenName), jF.appState && (KF["app.state"] = jF.appState), jF.activeFeatureFlags && jF.activeFeatureFlags.length > 0 && (KF.feature_flags = jF.activeFeatureFlags);
      const zF = Do({}, KF),
        CF = FF.attributes;
      if (CF) {
        let FF = [];
        try {
          FF = Object.keys(CF)
        } catch (jF) {
          FF = []
        }
        for (const pF of FF) {
          let FF;
          try {
            FF = CF[pF]
          } catch (jF) {
            FF = Ho
          }
          Object.defineProperty(zF, pF, {
            value: FF,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const qF = {
        timeUnixNano: tF,
        observedTimeUnixNano: tF,
        severityNumber: WF,
        severityText: vF,
        body: {
          stringValue: XW(FF.body)
        },
        attributes: sW(zF, pF)
      };
      return FF.trace_id && (qF.traceId = FF.trace_id), FF.span_id && (qF.spanId = FF.span_id), Op(FF.trace_flags) || (qF.flags = FF.trace_flags), qF
    }

    function mW(FF, jF, pF) {
      return RW(FF, jF, pF)
    }

    function IW(FF, jF, pF, HF) {
      return {
        resourceLogs: [{
          resource: {
            attributes: hW(jF)
          },
          scopeLogs: [{
            scope: {
              name: pF,
              version: HF
            },
            logRecords: FF
          }]
        }]
      }
    }
    var MW = class {
      constructor(FF) {
        this._onFire = FF, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(FF) {
        this.clear(), this._firesAt = Date.now() + FF, this._timer = io((() => {
          this._timer = void 0, this._onFire()
        }), FF)
      }
      armNoEarlierThan(FF) {
        this._timer && Date.now() + FF <= this._firesAt || this.arm(FF)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function TW() {
      return .75 + .5 * Math.random()
    }

    function LW(FF, jF, pF, HF) {
      const oF = Math.min(Math.max(0, jF - 1), 6),
        vF = FF * Math.pow(2, oF);
      return Math.round((void 0 === HF ? vF : Math.min(vF, Math.max(HF, FF))) * pF)
    }
    var xW = class {
      constructor(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          WF = arguments.length > 6 ? arguments[6] : void 0;
        var tF;
        this._instance = FF, this._config = jF, this._logger = pF, this._getContext = HF, this._onReady = oF, this._waitForStoragePersist = vF, this._scopeName = WF, this._flushTimer = new MW((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new to, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = jF.maxBufferSize, this._maxQueueSize = Math.max(null !== (tF = jF.maxQueueSize) && void 0 !== tF ? tF : jF.maxBufferSize, jF.maxBufferSize), this._flushIntervalMs = jF.flushIntervalMs, this._maxBatchRecordsPerPost = jF.maxBatchRecordsPerPost, this._rateCapWindowMs = jF.rateCapWindowMs, this._maxLogsPerInterval = jF.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(Kp.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(FF, jF) {
        var pF;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == FF ? void 0 : FF.body)) return;
        const HF = this._runBeforeSend(FF);
        if (null === HF) return;
        if (!HF.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const oF = {
          record: QW(HF, null !== (pF = null == jF ? void 0 : jF.context) && void 0 !== pF ? pF : this._getContext(), this._logger, null == jF ? void 0 : jF.occurredAtMs)
        };
        this._onReady((() => this._enqueue(oF)))
      }
      _runBeforeSend(FF) {
        const jF = this._config.beforeSend;
        if (!jF) return FF;
        const pF = Rp(jF) ? jF : [jF];
        let HF = FF;
        for (const oF of pF) try {
          const FF = oF(HF);
          if (!FF) return this._logger.info("Log was rejected in beforeSend function"), null;
          HF = FF
        } catch (FF) {
          return this._logger.error("Error in beforeSend function for log:", FF), null
        }
        return HF
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const FF = Date.now(),
          jF = FF - this._intervalWindowStart;
        return this._rateCapWindowMs > jF && jF >= 0 || (this._intervalWindowStart = FF, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var FF = this;
        return ep((function*() {
          if (!FF._instance.isDisabled) return FF._flushPromise || (FF._flushPromise = FF._flushInner().finally((() => {
            FF._flushPromise = null
          }))), FF._flushPromise
        }))()
      }
      _flushInner() {
        var FF = this;
        return ep((function*() {
          var jF;
          FF._flushTimer.clear();
          let pF = null !== (jF = FF._instance.getPersistedProperty(Kp.LogsQueue)) && void 0 !== jF ? jF : [];
          if (0 === pF.length) return;
          const HF = pF.length;
          let oF = 0;
          for (; pF.length > 0 && HF > oF;) {
            var vF, WF;
            const jF = FF._queueGeneration;
            FF._evictedSinceAdvance = 0;
            const HF = Math.min(pF.length, FF._maxBatchRecordsPerPost),
              tF = pF.slice(0, HF),
              KF = IW(tF.map((FF => FF.record)), FF._buildResourceAttributes(), null !== (vF = FF._scopeName) && void 0 !== vF ? vF : FF._instance.getLibraryId(), FF._instance.getLibraryVersion()),
              zF = yield FF._instance._sendLogsBatch(KF);
            if (FF._queueGeneration !== jF) return;
            if ("too-large" === zF.kind && tF.length > 1) FF._maxBatchRecordsPerPost = Math.max(1, Math.floor(tF.length / 2)), FF._logger.warn(`Logs batch of size ${tF.length} was too large for the ingestion endpoint, reducing batch size to ${FF._maxBatchRecordsPerPost}`);
            else {
              if (FF._retryAfter.record(zF), FF._flushTimer.pending && FF._flushTimer.arm(Math.max(FF._flushIntervalMs, FF._retryAfter.remainingMs())), "retry-later" === zF.kind) throw zF.error;
              if ("too-large" === zF.kind ? FF._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === zF.kind && FF._config.maxBatchRecordsPerPost > FF._maxBatchRecordsPerPost && (FF._maxBatchRecordsPerPost = Math.min(FF._config.maxBatchRecordsPerPost, FF._maxBatchRecordsPerPost + 1)), yield FF._persistQueueAdvance(tF.length), pF = null !== (WF = FF._instance.getPersistedProperty(Kp.LogsQueue)) && void 0 !== WF ? WF : [], oF += tF.length, "fatal" === zF.kind) throw zF.error
            }
          }
        }))()
      }
      _persistQueueAdvance(FF) {
        var jF = this;
        return ep((function*() {
          var pF;
          const HF = Math.max(0, FF - jF._evictedSinceAdvance),
            oF = null !== (pF = jF._instance.getPersistedProperty(Kp.LogsQueue)) && void 0 !== pF ? pF : [];
          jF._instance.setPersistedProperty(Kp.LogsQueue, oF.slice(HF)), yield jF._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return mW(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(FF) {
        var jF;
        if (this._instance.optedOut) return;
        const pF = null !== (jF = this._instance.getPersistedProperty(Kp.LogsQueue)) && void 0 !== jF ? jF : [];
        this._maxQueueSize > pF.length || (pF.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), pF.push(FF), this._instance.setPersistedProperty(Kp.LogsQueue, pF), this._maxBufferSize > pF.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(LW(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const FF = this._instance.getPersistedProperty(Kp.LogsQueue);
        return !!FF && FF.length > 0
      }
      shutdown(FF) {
        var jF = this;
        return ep((function*() {
          jF._flushTimer.clear();
          const pF = jF.flush().catch((() => {}));
          void 0 !== FF ? yield so(pF, FF): yield pF
        }))()
      }
      flushWithTimeout(FF) {
        var jF = this;
        return ep((function*() {
          const pF = jF.flush();
          yield so(pF, FF, (() => {
            pF.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (FF => {
          this._consecutiveFlushFailures++, this._flushJitter = TW(), this._logger.error("PostHog logs flush failed:", FF)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const fW = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function aW(FF) {
      return String(FF) + "000000"
    }

    function VW(FF, jF, pF, HF) {
      let oF = "";
      return HF && (oF = Object.keys(HF).sort().map((FF => `${JSON.stringify(FF)}:${JSON.stringify(HF[FF])}`)).join(",")), `${FF}\0${jF}\0${null!=pF?pF:""}\0${oF}`
    }
    var EW = class {
      constructor(FF, jF, pF) {
        this._instance = FF, this._config = jF, this._logger = pF, this._series = new Map, this._flushTimer = new MW((() => this.flush().catch((FF => {
          this._logger.error("Metrics flush failed:", FF)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new to, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: FF,
          type: "count",
          value: jF,
          unit: null == pF ? void 0 : pF.unit,
          attributes: null == pF ? void 0 : pF.attributes
        })
      }
      gauge(FF, jF, pF) {
        this._capture({
          name: FF,
          type: "gauge",
          value: jF,
          unit: null == pF ? void 0 : pF.unit,
          attributes: null == pF ? void 0 : pF.attributes
        })
      }
      histogram(FF, jF, pF) {
        this._capture({
          name: FF,
          type: "histogram",
          value: jF,
          unit: null == pF ? void 0 : pF.unit,
          attributes: null == pF ? void 0 : pF.attributes
        })
      }
      flush() {
        var FF = this;
        const jF = this._flushPromise,
          pF = function() {
            var pF = ep((function*() {
              jF && (yield jF.catch((() => {}))), yield FF._doFlush()
            }));
            return function() {
              return pF.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === pF && (this._flushPromise = null)
          }));
        return this._flushPromise = pF, pF
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const FF = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(FF)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(FF) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const jF = this._runBeforeSend(FF);
        if (null === jF) return;
        if (!jF.name || "string" != typeof jF.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof jF.value || !Number.isFinite(jF.value)) return void this._logger.warn(`Dropping metric '${jF.name}': value must be a finite number`);
        if ("count" === jF.type && 0 > jF.value) return void this._logger.warn(`Dropping count '${jF.name}': counters are monotonic, value must be >= 0`);
        let pF, HF;
        try {
          pF = jF.attributes ? Do({}, jF.attributes) : void 0, HF = VW(jF.type, jF.name, jF.unit, pF)
        } catch (FF) {
          return void this._logger.warn(`Dropping metric '${jF.name}': attributes could not be serialized`, FF)
        }
        let oF = this._series.get(HF);
        if (!oF) {
          if (!this._admitNewSeries()) return;
          oF = {
            name: jF.name,
            type: jF.type,
            unit: jF.unit,
            attributes: pF,
            windowStartMs: Date.now()
          }, this._series.set(HF, oF)
        }
        const vF = this._typeByName.get(jF.name);
        void 0 === vF ? this._typeByName.set(jF.name, jF.type) : vF === jF.type || this._typeCollisionWarned.has(jF.name) || (this._typeCollisionWarned.add(jF.name), this._logger.warn(`Metric name '${jF.name}' is already used as a ${vF}; recording it as a ${jF.type} too will blend both series in charts. Use a distinct name.`)), this._fold(oF, jF.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(FF, jF) {
        switch (FF.type) {
          case "count":
            var pF;
            FF.total = (null !== (pF = FF.total) && void 0 !== pF ? pF : 0) + jF;
            break;
          case "gauge":
            FF.last = jF;
            break;
          case "histogram": {
            FF.hist || (FF.hist = {
              count: 0,
              sum: 0,
              min: jF,
              max: jF,
              bucketCounts: new Array(fW.length + 1).fill(0)
            });
            const pF = FF.hist;
            pF.count += 1, pF.sum += jF, pF.min = Math.min(pF.min, jF), pF.max = Math.max(pF.max, jF), pF.bucketCounts[function(FF, jF) {
              for (let pF = 0; jF.length > pF; pF++)
                if (jF[pF] >= FF) return pF;
              return jF.length
            }(jF, fW)] += 1;
            break
          }
        }
      }
      _runBeforeSend(FF) {
        const jF = this._config.beforeSend;
        if (!jF) return FF;
        const pF = Rp(jF) ? jF : [jF];
        let HF = FF;
        for (const oF of pF) try {
          const FF = oF(HF);
          if (!FF) return this._logger.info("Metric was rejected in beforeSend function"), null;
          HF = FF
        } catch (FF) {
          return this._logger.error("Error in beforeSend function for metric:", FF), null
        }
        return HF
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(LW(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var FF = this;
        return ep((function*() {
          if (FF._flushTimer.clear(), 0 === FF._series.size) return;
          const jF = FF._series;
          FF._series = new Map, FF._seriesCapWarned = !1, FF._typeByName = new Map, FF._typeCollisionWarned = new Set;
          const pF = FF._generation,
            HF = yield FF._instance._sendMetricsBatch(FF._buildPayload(jF));
          if (pF === FF._generation) switch (FF._retryAfter.record(HF), "retry-later" === HF.kind ? (FF._consecutiveFlushFailures++, FF._flushJitter = TW()) : (FF._consecutiveFlushFailures = 0, FF._flushJitter = 1), FF._flushTimer.pending && FF._flushTimer.arm(FF._nextFlushDelay()), HF.kind) {
            case "ok":
              return;
            case "retry-later":
              return FF._mergeWindowBack(jF), void FF._flushTimer.armNoEarlierThan(FF._nextFlushDelay());
            case "too-large":
              return void FF._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void FF._logger.error("Failed to send metrics batch:", HF.error)
          }
        }))()
      }
      _buildPayload(FF) {
        return jF = this._buildMetrics(FF), pF = function(FF, jF, pF) {
          return RW(FF, jF, pF)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), HF = this._instance.getLibraryId(), oF = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: hW(pF)
            },
            scopeMetrics: [{
              scope: {
                name: HF,
                version: oF
              },
              metrics: jF
            }]
          }]
        };
        var jF, pF, HF, oF
      }
      _buildMetrics(FF) {
        const jF = aW(Date.now()),
          pF = new Map;
        for (const WF of FF.values()) {
          var HF;
          const FF = VW(WF.type, WF.name, WF.unit, void 0);
          let tF = pF.get(FF);
          tF || (tF = Do({
            name: WF.name
          }, WF.unit && {
            unit: WF.unit
          }), "count" === WF.type ? tF.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === WF.type ? tF.gauge = {
            dataPoints: []
          } : tF.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, pF.set(FF, tF));
          const KF = sW(null !== (HF = WF.attributes) && void 0 !== HF ? HF : {}, this._logger),
            zF = aW(WF.windowStartMs);
          if ("count" === WF.type) {
            var oF;
            const FF = {
              attributes: KF,
              startTimeUnixNano: zF,
              timeUnixNano: jF,
              asDouble: null !== (oF = WF.total) && void 0 !== oF ? oF : 0
            };
            tF.sum.dataPoints.push(FF)
          } else if ("gauge" === WF.type) {
            var vF;
            const FF = {
              attributes: KF,
              timeUnixNano: jF,
              asDouble: null !== (vF = WF.last) && void 0 !== vF ? vF : 0
            };
            tF.gauge.dataPoints.push(FF)
          } else WF.hist && tF.histogram.dataPoints.push({
            attributes: KF,
            startTimeUnixNano: zF,
            timeUnixNano: jF,
            count: WF.hist.count,
            sum: WF.hist.sum,
            min: WF.hist.min,
            max: WF.hist.max,
            bucketCounts: WF.hist.bucketCounts,
            explicitBounds: fW
          })
        }
        return Array.from(pF.values())
      }
      _mergeWindowBack(FF) {
        for (const [HF, oF] of FF) {
          const FF = this._series.get(HF);
          if (FF) switch (FF.windowStartMs = Math.min(FF.windowStartMs, oF.windowStartMs), FF.type) {
            case "count":
              var jF, pF;
              FF.total = (null !== (jF = FF.total) && void 0 !== jF ? jF : 0) + (null !== (pF = oF.total) && void 0 !== pF ? pF : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (oF.hist)
                if (FF.hist) {
                  FF.hist.count += oF.hist.count, FF.hist.sum += oF.hist.sum, FF.hist.min = Math.min(FF.hist.min, oF.hist.min), FF.hist.max = Math.max(FF.hist.max, oF.hist.max);
                  for (let jF = 0; FF.hist.bucketCounts.length > jF; jF++) FF.hist.bucketCounts[jF] += oF.hist.bucketCounts[jF]
                } else FF.hist = oF.hist
          } else this._admitNewSeries() && this._series.set(HF, oF)
        }
      }
    };
    const dW = function(FF) {
        let {
          debugEnabled: jF
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const pF = {
          _log(pF) {
            let HF;
            try {
              HF = typeof window > "u" ? void 0 : window
            } catch (FF) {
              return
            }
            for (var vF = arguments.length, WF = new Array(vF > 1 ? vF - 1 : 0), tF = 1; tF < vF; tF++) WF[tF - 1] = arguments[tF];
            HF && (oF.DEBUG || HF.POSTHOG_DEBUG || jF) && !Op(HF.console) && HF.console && ("__rrweb_original__" in HF.console[pF] ? HF.console[pF].__rrweb_original__ : HF.console[pF])(FF, ...WF)
          },
          debug() {
            for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
            pF._log("debug", ...jF)
          },
          info() {
            for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
            pF._log("log", ...jF)
          },
          warn() {
            for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
            pF._log("warn", ...jF)
          },
          error() {
            for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
            pF._log("error", ...jF)
          },
          critical() {
            for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
            console.error(FF, ...pF)
          },
          uninitializedWarning(FF) {
            pF.error(`You must initialize PostHog before calling ${FF}`)
          },
          createLogger: (jF, pF) => dW(`${FF} ${jF}`, pF)
        };
        return pF
      },
      nW = dW("[PostHog.js]"),
      BW = nW.createLogger;

    function AW(FF, jF) {
      Rp(FF) && FF.forEach(jF)
    }

    function UW(FF, jF) {
      if (!mp(FF))
        if (Rp(FF)) FF.forEach(jF);
        else if ((FF => FF instanceof FormData)(FF)) FF.forEach(((FF, pF) => jF(FF, pF)));
      else
        for (const pF in FF) yp.call(FF, pF) && jF(FF[pF], pF)
    }
    const eW = function(FF) {
      for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
      for (const oF of pF)
        for (const jF in oF) void 0 !== oF[jF] && (FF[jF] = oF[jF]);
      return FF
    };

    function GW(FF) {
      const jF = Object.keys(FF);
      let pF = jF.length;
      const HF = new Array(pF);
      for (; pF--;) HF[pF] = [jF[pF], FF[jF[pF]]];
      return HF
    }
    const SW = function(FF) {
        return function() {
          try {
            for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
            return FF.apply(this, pF)
          } catch (FF) {
            nW.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), nW.critical(FF)
          }
        }
      },
      wW = function(FF) {
        const jF = {};
        return UW(FF, (function(FF, pF) {
          (Yp(FF) && FF.length > 0 || Ip(FF)) && (jF[pF] = FF)
        })), jF
      };

    function cW(FF) {
      const jF = Do({}, FF);
      for (const pF of ["name", "message", "stack", "cause", "errors"]) try {
        pF in FF && (jF[pF] = FF[pF])
      } catch (FF) {}
      return jF
    }
    const uW = ["herokuapp.com", "vercel.app", "netlify.app"];

    function rW(FF) {
      const jF = null == FF ? void 0 : FF.hostname;
      if (!Yp(jF)) return !1;
      const pF = jF.split(".").slice(-2).join(".");
      for (const HF of uW)
        if (pF === HF) return !1;
      return !0
    }

    function kW(FF, jF, pF, HF) {
      const {
        capture: oF = !1,
        passive: vF = !0
      } = null != HF ? HF : {};
      null == FF || FF.addEventListener(jF, pF, {
        capture: oF,
        passive: vF
      })
    }

    function PW(FF) {
      return "ph_toolbar_internal" === FF.name
    }
    const NW = FF => {
      if (Nj) {
        try {
          const jF = FF + "=",
            pF = Nj.cookie.split(";").filter((FF => FF.length));
          for (let FF = 0; pF.length > FF; FF++) {
            let HF = pF[FF];
            for (;
              " " == HF.charAt(0);) HF = HF.substring(1, HF.length);
            if (0 === HF.indexOf(jF)) return decodeURIComponent(HF.substring(jF.length, HF.length))
          }
        } catch (FF) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(FF) {
      return 0 > FF ? Math.ceil(FF) : Math.floor(FF)
    }), Number.isInteger || (Number.isInteger = function(FF) {
      return Ip(FF) && isFinite(FF) && Math.floor(FF) === FF
    });
    var Ft = class FF {
        constructor(FF) {
          if (this.bytes = FF, 16 !== FF.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(jF, pF, HF, oF) {
          if (!Number.isInteger(jF) || !Number.isInteger(pF) || !Number.isInteger(HF) || !Number.isInteger(oF) || 0 > jF || 0 > pF || 0 > HF || 0 > oF || jF > 0xffffffffffff || pF > 4095 || HF > 1073741823 || oF > 4294967295) throw new RangeError("invalid field value");
          const vF = new Uint8Array(16);
          return vF[0] = jF / Math.pow(2, 40), vF[1] = jF / Math.pow(2, 32), vF[2] = jF / Math.pow(2, 24), vF[3] = jF / Math.pow(2, 16), vF[4] = jF / 256, vF[5] = jF, vF[6] = 112 | pF >>> 8, vF[7] = pF, vF[8] = 128 | HF >>> 24, vF[9] = HF >>> 16, vF[10] = HF >>> 8, vF[11] = HF, vF[12] = oF >>> 24, vF[13] = oF >>> 16, vF[14] = oF >>> 8, vF[15] = oF, new FF(vF)
        }
        toString() {
          let FF = "";
          for (let jF = 0; this.bytes.length > jF; jF++) FF = FF + (this.bytes[jF] >>> 4).toString(16) + (15 & this.bytes[jF]).toString(16), 3 !== jF && 5 !== jF && 7 !== jF && 9 !== jF || (FF += "-");
          if (36 !== FF.length) throw new Error("Invalid UUIDv7 was generated");
          return FF
        }
        clone() {
          return new FF(this.bytes.slice(0))
        }
        equals(FF) {
          return 0 === this.compareTo(FF)
        }
        compareTo(FF) {
          for (let jF = 0; 16 > jF; jF++) {
            const pF = this.bytes[jF] - FF.bytes[jF];
            if (0 !== pF) return Math.sign(pF)
          }
          return 0
        }
      },
      jt = class {
        generate() {
          const FF = this.generateOrAbort();
          if (!Op(FF)) return FF;
          {
            this._timestamp = 0;
            const FF = this.generateOrAbort();
            if (Op(FF)) throw new Error("Could not generate UUID after timestamp reset");
            return FF
          }
        }
        generateOrAbort() {
          const FF = (() => {
            const FF = Date.now();
            return Ip(FF) && isFinite(FF) ? Math.min(Math.max(Math.floor(FF), 0), 0xffffffffffff) : 0
          })();
          if (FF > this._timestamp) this._timestamp = FF, this._resetCounter();
          else {
            if (this._timestamp >= FF + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Ft.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new Ht
        }
      };
    let pt = FF => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let jF = 0; FF.length > jF; jF++) FF[jF] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return FF
    };
    rj && !Op(rj.crypto) && crypto.getRandomValues && (pt = FF => crypto.getRandomValues(FF));
    var Ht = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (pt(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let ot;
    const vt = () => Wt().toString(),
      Wt = () => (ot || (ot = new jt)).generate();
    let tt = "";
    const Kt = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let zt = null;
    const Ct = {
      _is_supported() {
        if (!Qp(zt)) return zt;
        if (zt = !1, Nj) try {
          const FF = `__ph_cookie_support_${vt()}`;
          Ct._set(FF, "xyz"), zt = '"xyz"' === NW(FF), Ct._remove(FF)
        } catch (HF) {
          zt = !1
        }
        return zt
      },
      _error(FF) {
        nW.error("cookieStore error: " + FF)
      },
      _get: NW,
      _parse(FF) {
        let jF;
        try {
          jF = JSON.parse(Ct._get(FF)) || {}
        } catch (FF) {}
        return jF
      },
      _set(FF, jF, pF, HF, oF) {
        if (!Nj) return !1;
        try {
          let vF = "",
            WF = "";
          const tF = function(FF, jF) {
            if (jF) {
              let jF = function(FF) {
                let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nj;
                if (tt) return tt;
                if (!jF) return "";
                if (["localhost", "127.0.0.1"].includes(FF)) return "";
                const pF = FF.split(".");
                let HF = Math.min(pF.length, 8);
                const oF = "dmn_chk_" + vt();
                for (; !tt && HF--;) {
                  const FF = pF.slice(HF).join("."),
                    vF = oF + "=1;domain=." + FF + ";path=/";
                  jF.cookie = vF + ";max-age=3", jF.cookie.includes(oF) && (jF.cookie = vF + ";max-age=0", tt = FF)
                }
                return tt
              }(FF);
              if (!jF) {
                const pF = (FF => {
                  const jF = FF.match(Kt);
                  return jF ? jF[0] : ""
                })(FF);
                pF !== jF && nW.info("Warning: cookie subdomain discovery mismatch", pF, jF), jF = pF
              }
              return jF ? "; domain=." + jF : ""
            }
            return ""
          }(Nj.location.hostname, HF);
          if (pF) {
            const FF = new Date;
            FF.setTime(FF.getTime() + 864e5 * pF), vF = "; expires=" + FF.toUTCString()
          }
          oF && (WF = "; secure");
          const KF = FF + "=" + encodeURIComponent(JSON.stringify(jF)) + vF + "; SameSite=Lax; path=/" + tF + WF;
          return KF.length > 3686.4 && nW.warn("cookieStore warning: large cookie, len=" + KF.length), Nj.cookie = KF, !0
        } catch (FF) {
          return !1
        }
      },
      _remove(FF, jF) {
        if ((null == Nj ? void 0 : Nj.cookie) && (!jF || !Qp(NW(FF)))) try {
          Ct._set(FF, "", -1, jF)
        } catch (FF) {
          return
        }
      }
    };
    let qt = null;
    const gt = {
        _is_supported() {
          if (!Qp(qt)) return qt;
          let FF = !0;
          if (Op(rj)) FF = !1;
          else try {
            const jF = "__mplssupport__";
            gt._set(jF, "xyz"), '"xyz"' !== gt._get(jF) && (FF = !1), gt._remove(jF)
          } catch (oF) {
            FF = !1
          }
          return FF || nW.error("localStorage unsupported; falling back to cookie store"), qt = FF, FF
        },
        _error(FF) {
          nW.error("localStorage error: " + FF)
        },
        _get(FF) {
          try {
            return null == rj ? void 0 : rj.localStorage.getItem(FF)
          } catch (FF) {
            gt._error(FF)
          }
          return null
        },
        _parse(FF) {
          try {
            return JSON.parse(gt._get(FF)) || {}
          } catch (FF) {}
          return null
        },
        _set(FF, jF) {
          try {
            return null == rj || rj.localStorage.setItem(FF, JSON.stringify(jF)), !0
          } catch (FF) {
            gt._error(FF)
          }
          return !1
        },
        _remove(FF) {
          try {
            null == rj || rj.localStorage.removeItem(FF)
          } catch (FF) {
            gt._error(FF)
          }
        }
      },
      it = [sF, tF, iF, KF, JF, qF, CF, zF, ZF],
      lt = [YF, OF, PF, NF, Yj, Oj, MF, Jj],
      st = FF => FF + "_cpm",
      Zt = ["__proto__", "constructor", "prototype"],
      yt = FF => {
        if (!hp(FF)) return {};
        const jF = {};
        return Object.keys(FF).forEach((pF => {
          -1 === Zt.indexOf(pF) && (jF[pF] = FF[pF])
        })), jF
      },
      Jt = function(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const pF = {};
        return [...lt, ...jF].forEach((jF => {
          const HF = FF[jF];
          Op(HF) || Qp(HF) || "" === HF || (pF[jF] = HF)
        })), pF
      },
      Rt = FF => {
        let jF = 5381,
          pF = 2166136261;
        for (let HF = 0; FF.length > HF; HF++) {
          const oF = FF.charCodeAt(HF);
          jF = 33 * jF ^ oF, pF = Math.imul(pF ^ oF, 16777619)
        }
        return FF.length.toString(36) + "." + (jF >>> 0).toString(36) + "." + (pF >>> 0).toString(36)
      },
      Dt = (FF, jF) => ({
        p: jF,
        f: Rt(JSON.stringify(FF))
      }),
      ht = (FF, jF) => {
        if (!jF) return {
          properties: [],
          isValid: !1
        };
        try {
          const pF = Ct._parse(st(FF)),
            HF = (null == pF ? void 0 : pF.f) === Rt(jF) && Rp(pF.p);
          return {
            properties: HF ? pF.p : [],
            isValid: HF
          }
        } catch (FF) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      bt = (FF, jF) => jF + "|" + (Ct._get(st(FF)) || ""),
      Ot = {},
      Yt = {
        _is_supported: () => !0,
        _error(FF) {
          nW.error("memoryStorage error: " + FF)
        },
        _get: FF => FF in Ot ? Ot[FF] : null,
        _parse: FF => FF in Ot ? Ot[FF] : null,
        _set: (FF, jF) => (Ot[FF] = jF, !0),
        _remove(FF) {
          delete Ot[FF]
        }
      };
    let Xt = null;
    const Qt = {
      _is_supported() {
        if (!Qp(Xt)) return Xt;
        if (Xt = !0, Op(rj)) Xt = !1;
        else try {
          const FF = "__support__";
          Qt._set(FF, "xyz"), '"xyz"' !== Qt._get(FF) && (Xt = !1), Qt._remove(FF)
        } catch (HF) {
          Xt = !1
        }
        return Xt
      },
      _error(FF) {
        nW.error("sessionStorage error: ", FF)
      },
      _get(FF) {
        try {
          return null == rj ? void 0 : rj.sessionStorage.getItem(FF)
        } catch (FF) {
          Qt._error(FF)
        }
        return null
      },
      _parse(FF) {
        try {
          return JSON.parse(Qt._get(FF)) || null
        } catch (FF) {}
        return null
      },
      _set(FF, jF) {
        try {
          return null == rj || rj.sessionStorage.setItem(FF, JSON.stringify(jF)), !0
        } catch (FF) {
          Qt._error(FF)
        }
        return !1
      },
      _remove(FF) {
        try {
          null == rj || rj.sessionStorage.removeItem(FF)
        } catch (FF) {
          Qt._error(FF)
        }
      }
    };
    var mt = class {
      constructor(FF) {
        this._instance = FF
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
      optInOut(FF) {
        this.Es._set(this._storageKey, FF ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.Es._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: FF,
          opt_out_capturing_cookie_prefix: jF,
          consent_persistence_name: pF
        } = this._instance.config;
        return pF || (jF ? jF + FF : "__ph_opt_in_out_" + FF)
      }
      get _storedConsent() {
        const FF = this.Es._get(this._storageKey);
        return Bp(FF) ? 1 : gp(Ap, FF) ? 0 : -1
      }
      get Es() {
        const FF = this._config.opt_out_capturing_persistence_type,
          jF = "localStorage" === FF ? gt : Ct,
          pF = jF._is_supported() ? jF : Yt;
        if (!this._persistentStore || this._persistentStore !== pF) {
          this._persistentStore = pF;
          const jF = "localStorage" === FF ? Ct : gt;
          jF._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Bp(jF._get(this._storageKey))), jF._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == Pj ? void 0 : Pj.doNotTrack, null == Pj ? void 0 : Pj.msDoNotTrack, tp.doNotTrack, null == Pj ? void 0 : Pj.globalPrivacyControl].some((FF => Bp(FF)))
      }
    };

    function It(FF, jF) {
      var pF;
      const HF = null == FF || null === (pF = FF.config) || void 0 === pF ? void 0 : pF.get_current_url;
      if (!Dp(HF)) return jF;
      try {
        const FF = HF(jF);
        return Yp(FF) && FF ? FF : jF
      } catch (FF) {
        return nW.error("Error in get_current_url, falling back to window.location.href", FF), jF
      }
    }

    function Mt(FF) {
      var jF;
      return FF instanceof Element && ("__POSTHOG_TOOLBAR__" === FF.id || !!(null === (jF = FF.closest) || void 0 === jF ? void 0 : jF.call(FF, ".toolbar-global-fade-container")))
    }

    function Tt(FF) {
      return !!FF && 1 === FF.nodeType
    }

    function Lt(FF, jF) {
      return !!FF && !!FF.tagName && FF.tagName.toLowerCase() === jF.toLowerCase()
    }

    function xt(FF) {
      return !!FF && 3 === FF.nodeType
    }

    function ft(FF) {
      return !!FF && 11 === FF.nodeType && Tt(FF.host)
    }

    function Vt(FF) {
      return FF ? ip(FF).split(/\s+/) : []
    }

    function Et(FF, jF) {
      const pF = function(FF) {
        var jF;
        const pF = null == rj || null === (jF = rj.location) || void 0 === jF ? void 0 : jF.href;
        return Op(pF) ? void 0 : It(FF, pF)
      }(jF);
      return !!(pF && FF && FF.some((FF => pF.match(FF))))
    }

    function dt(FF) {
      let jF = "";
      switch (typeof FF.className) {
        case "string":
          jF = FF.className;
          break;
        case "object":
          jF = (FF.className && "baseVal" in FF.className ? FF.className.baseVal : null) || FF.getAttribute("class") || "";
          break;
        default:
          jF = ""
      }
      return Vt(jF)
    }

    function nt(FF) {
      return mp(FF) ? null : ip(FF).split(/(\s+)/).filter((FF => ZK(FF))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Bt(FF) {
      let jF = "";
      return tK(FF) && !KK(FF) && FF.childNodes && FF.childNodes.length && UW(FF.childNodes, (function(FF) {
        var pF;
        xt(FF) && FF.textContent && (jF += null !== (pF = nt(FF.textContent)) && void 0 !== pF ? pF : "")
      })), ip(jF)
    }

    function At(FF) {
      var jF;
      return Op(FF.target) ? FF.srcElement || null : (null === (jF = FF.target) || void 0 === jF ? void 0 : jF.shadowRoot) ? FF.composedPath()[0] || null : FF.target || null
    }
    const Ut = ["a", "button", "form", "input", "select", "textarea", "label"];

    function et(FF, jF) {
      const pF = FF.matches || FF.matchesSelector || FF.msMatchesSelector || FF.mozMatchesSelector || FF.webkitMatchesSelector || FF.oMatchesSelector;
      try {
        return !!pF && pF.call(FF, jF)
      } catch (FF) {
        return !1
      }
    }

    function Gt(FF, jF) {
      if (Op(jF)) return !0;
      for (const pF of FF)
        if (jF.some((FF => et(pF, FF)))) return !0;
      return !1
    }

    function St(FF) {
      const jF = FF.parentNode;
      return !(!jF || !Tt(jF)) && jF
    }
    const wt = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      ct = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      ut = [...ct, "+", "-", "\u2212", "\u2013"],
      rt = ut.length + 10,
      kt = ["button", "a", "input", "select", "textarea", "label"],
      Pt = ["button", "link", "tab", "menuitem", "option"],
      Nt = (FF, jF) => /[a-z0-9]/i.test(jF) ? gp(ut, jF) ? new RegExp(`\\b${jF}\\b`).test(FF) : FF.includes(jF) : FF === jF,
      FK = FF => gp(kt, FF.tagName.toLowerCase()) || gp(Pt, (FF.getAttribute("role") || "").toLowerCase());

    function jK(FF) {
      let jF = "",
        pF = "";
      const HF = FF => {
        Tt(FF) && tK(FF) && !KK(FF) && (jF += ` ${Bt(FF)}`, pF = pF || FF.getAttribute("aria-label") || "", UW(FF.childNodes, HF))
      };
      HF(FF), jF = ip(jF.replace(/\s+/g, " "));
      const oF = (ZK(jF) ? jF : "").toLowerCase(),
        vF = FF.getAttribute("aria-label") || (oF ? "" : pF);
      return {
        safeText: oF,
        ariaLabel: ip(vF).toLowerCase()
      }
    }
    const pK = [".ph-no-rageclick", ".ph-no-capture"],
      HK = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function oK(FF, jF) {
      if (!rj || vK(FF)) return !1;
      let pF, HF, oF;
      var vF, WF;
      if (Tp(jF) ? (pF = !!jF && pK, HF = void 0, oF = !1) : (pF = null !== (vF = null == jF ? void 0 : jF.css_selector_ignorelist) && void 0 !== vF ? vF : pK, HF = null == jF ? void 0 : jF.content_ignorelist, oF = null !== (WF = null == jF ? void 0 : jF.ignore_text_selection) && void 0 !== WF && WF), !1 === pF) return !1;
      if (oF && function(FF) {
          return !(!FF || !Tt(FF)) && (!!Lt(FF, "textarea") || (Lt(FF, "input") ? gp(HK, (FF.getAttribute("type") || "").toLowerCase()) : function(FF) {
            var jF;
            if (FF.isContentEditable) return !0;
            const pF = null === (jF = FF.getAttribute) || void 0 === jF ? void 0 : jF.call(FF, "contenteditable");
            return "true" === pF || "" === pF
          }(FF)))
        }(FF)) return !1;
      const {
        targetElementList: tF
      } = WK(FF, !1);
      return !(HF && function(FF, jF) {
        let pF, {
          safeText: HF,
          ariaLabel: oF
        } = jF;
        if (!0 === FF) pF = ct;
        else {
          if (!Rp(FF)) return !1;
          if (FF.length > rt) return nW.error(`[PostHog] content_ignorelist array cannot exceed ${rt} items. Use css_selector_ignorelist for more complex matching.`), !1;
          pF = FF.map((FF => FF.toLowerCase()))
        }
        return pF.some((FF => Nt(HF, FF) || Nt(oF, FF)))
      }(HF, function(FF, jF) {
        for (const pF of jF)
          if (FK(pF)) return jK(pF);
        for (const pF of jF) {
          try {
            if ("pointer" !== (null == rj ? void 0 : rj.getComputedStyle(pF).getPropertyValue("cursor"))) break
          } catch (FF) {
            break
          }
          const jF = jK(pF);
          if (jF.safeText || jF.ariaLabel) return jF
        }
        return jK(FF)
      }(FF, tF)) || Gt(tF, pF))
    }
    const vK = FF => !FF || Lt(FF, "html") || !Tt(FF),
      WK = (FF, jF) => {
        if (!rj || vK(FF)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let pF = !1;
        const HF = [FF];
        let oF = FF;
        for (; oF.parentNode && !Lt(oF, "body");) {
          if (ft(oF.parentNode)) {
            HF.push(oF.parentNode.host), oF = oF.parentNode.host;
            continue
          }
          const vF = St(oF);
          if (!vF) break;
          if (jF || Ut.indexOf(vF.tagName.toLowerCase()) > -1) pF = !0;
          else try {
            const FF = rj.getComputedStyle(vF);
            FF && "pointer" === FF.getPropertyValue("cursor") && (pF = !0)
          } catch (FF) {}
          HF.push(vF), oF = vF
        }
        return {
          parentIsUsefulElement: pF,
          targetElementList: HF
        }
      };

    function tK(FF) {
      const jF = new Set;
      let pF = 0;
      for (let vF = FF; vF.parentNode && !Lt(vF, "body"); vF = vF.parentNode) {
        if (pF++ >= 1e3 || jF.has(vF)) return !1;
        jF.add(vF);
        const FF = dt(vF);
        if (gp(FF, "ph-sensitive") || gp(FF, "ph-no-capture")) return !1
      }
      if (gp(dt(FF), "ph-include")) return !0;
      const HF = FF.type || "";
      if (Yp(HF)) switch (HF.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const oF = FF.name || FF.id || "";
      return !Yp(oF) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(oF.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function KK(FF) {
      return !!(Lt(FF, "input") && !["button", "checkbox", "submit", "reset"].includes(FF.type) || Lt(FF, "select") || Lt(FF, "textarea") || "true" === FF.getAttribute("contenteditable"))
    }
    const zK = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      CK = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      qK = [16, 15, 14, 13],
      gK = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      iK = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      lK = /[0-9A-Za-z_]/;

    function sK(FF) {
      let jF = 0,
        pF = !1;
      for (let HF = FF.length - 1; HF >= 0; HF--) {
        let oF = FF.charCodeAt(HF) - 48;
        pF && (oF *= 2, oF > 9 && (oF -= 9)), jF += oF, pF = !pF
      }
      return jF % 10 == 0
    }

    function ZK(FF) {
      let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (mp(FF)) return !1;
      if (Yp(FF)) {
        if (FF = ip(FF), jF ? zK.test((FF || "").replace(/[- ]/g, "")) : function(FF) {
            let jF;
            for (CK.lastIndex = 0; jF = CK.exec(FF);) {
              const FF = jF[2];
              if (!FF) continue;
              const pF = FF.replace(/[- ]/g, "");
              for (let jF = 0; pF.length > jF; jF++)
                for (const FF of qK) {
                  const HF = jF + FF;
                  if (pF.length >= HF) {
                    const FF = pF.slice(jF, HF);
                    if (zK.test(FF) && sK(FF)) return !0
                  }
                }
            }
            return !1
          }(FF)) return !1;
        if (jF ? gK.test(FF) : function(FF) {
            let jF;
            for (iK.lastIndex = 0; jF = iK.exec(FF);) {
              const FF = jF[1],
                pF = jF[3];
              if (!(FF && pF && lK.test(FF) && lK.test(pF))) return !0
            }
            return !1
          }(FF)) return !1
      }
      return !0
    }

    function yK(FF) {
      let jF = Bt(FF);
      return jF = `${jF} ${JK(FF)}`.trim(), ZK(jF) ? jF : ""
    }

    function JK(FF) {
      let jF = "";
      return FF && FF.childNodes && FF.childNodes.length && UW(FF.childNodes, (function(FF) {
        var pF;
        if (FF && "span" === (null === (pF = FF.tagName) || void 0 === pF ? void 0 : pF.toLowerCase())) try {
          const pF = Bt(FF);
          jF = `${jF} ${pF}`.trim(), FF.childNodes && FF.childNodes.length && (jF = `${jF} ${JK(FF)}`.trim())
        } catch (FF) {
          nW.error("[AutoCapture]", FF)
        }
      })), jF
    }

    function RK(FF) {
      return FF.replace(/"|\\"/g, '\\"')
    }

    function DK(FF) {
      const jF = FF.attr__class;
      if (jF) return Rp(jF) ? jF : Vt(jF)
    }
    const hK = BW("[Dead Clicks]"),
      bK = () => !0,
      OK = FF => {
        var jF;
        const pF = !!(null === (jF = FF.instance.persistence) || void 0 === jF ? void 0 : jF.get_property(BF)),
          HF = FF.instance.config.capture_dead_clicks;
        return Tp(HF) ? HF : !!hp(HF) || pF
      };
    var YK = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(FF, jF, pF) {
        this.instance = FF, this.isEnabled = jF, this.onCapture = pF, this.startIfEnabledOrStop()
      }
      onRemoteConfig(FF) {
        if (!FF.ok) return;
        const jF = FF.config;
        "captureDeadClicks" in jF && (this.instance.persistence && this.instance.persistence.register({
          [BF]: jF.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(FF) {
        var jF, pF, HF;
        (null === (jF = tp.__PosthogExtensions__) || void 0 === jF ? void 0 : jF.initDeadClicksAutocapture) ? FF(): null === (pF = tp.__PosthogExtensions__) || void 0 === pF || null === (HF = pF.loadExternalDependency) || void 0 === HF || HF.call(pF, this.instance, "dead-clicks-autocapture", (jF => {
          jF ? hK.error("failed to load script", jF) : FF()
        }))
      }
      _start() {
        var FF;
        if (Nj) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (FF = tp.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.initDeadClicksAutocapture)) {
            const FF = hp(this.instance.config.capture_dead_clicks) ? Do({}, this.instance.config.capture_dead_clicks) : {};
            FF.__onCapture = this.onCapture, this.onCapture && (FF.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = tp.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, FF), this._lazyLoadedDeadClicksAutocapture.start(Nj), hK.info("starting...")
          }
        } else hK.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, hK.info("stopping..."))
      }
    };
    const XK = BW("[SegmentIntegration]");

    function QK(FF, jF) {
      let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const HF = FF.config.segment;
      if (!HF) return jF();
      const {
        analytics: oF,
        filterProperties: vF
      } = (FF => Dp(FF.register))(WF = HF) ? {
        analytics: WF
      } : WF;
      var WF;
      ! function(FF, jF, pF, HF) {
        const oF = jF => {
            const oF = () => jF.anonymousId() || vt();
            FF.config.get_device_id = oF, HF && jF.id() && (FF.register({
              distinct_id: jF.id(),
              $device_id: oF()
            }), FF.persistence.set_property(Jj, Uj)), pF(HF ? void 0 : jF.anonymousId() || void 0)
          },
          vF = jF.user();
        "then" in vF && Dp(vF.then) ? vF.then(oF) : oF(vF)
      }(FF, oF, (pF => {
        oF.register(function(FF, jF) {
          let {
            filterProperties: pF
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || XK.warn("This browser does not have Promise support, and can not use the segment integration");
          const HF = (HF, oF) => {
            if (!oF) return HF;
            const vF = !!jF && HF.event.anonymousId === jF && !HF.event.userId;
            vF || HF.event.userId || HF.event.anonymousId === FF.get_distinct_id() || (XK.info("No userId set, resetting PostHog"), FF.reset()), vF || (jF = void 0), HF.event.userId && HF.event.userId !== FF.get_distinct_id() && (XK.info("UserId set, identifying with PostHog"), FF.identify(HF.event.userId));
            let WF = FF.calculateEventProperties(oF, HF.event.properties);
            if (!mp(pF)) {
              const FF = HF.event.properties || {},
                jF = {};
              for (const pF of Object.keys(WF)) yp.call(FF, pF) || (jF[pF] = WF[pF]);
              const oF = ((FF, jF) => {
                const pF = Rp(FF) ? FF : [FF];
                let HF = Do({}, jF);
                for (const oF of pF) try {
                  if (HF = oF(HF), mp(HF)) return null
                } catch (FF) {
                  return XK.error("Error in Segment filterProperties:", FF), null
                }
                return HF
              })(pF, jF);
              if (mp(oF)) return HF;
              WF = oF
            }
            return HF.event.properties = Object.assign({}, WF, HF.event.properties), HF
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: FF => HF(FF, FF.event.event),
            page: FF => HF(FF, Sj),
            identify: FF => HF(FF, cj),
            screen: FF => HF(FF, "$screen")
          }
        }(FF, pF, {
          filterProperties: vF
        })).then((() => {
          jF()
        }), (FF => {
          XK.error("Failed to register the Segment integration", FF), jF()
        }))
      }), pF)
    }
    const mK = "posthog-js";

    function IK(FF) {
      let {
        organization: jF,
        projectId: pF,
        prefix: HF,
        severityAllowList: oF = ["error"],
        sendExceptionsToPostHog: vF = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return WF => {
        var tF, KF, zF, CF, qF;
        if ("*" !== oF && !oF.includes(WF.level) || !FF.__loaded) return WF;
        WF.tags || (WF.tags = {});
        const gF = FF.requestRouter.endpointFor("ui", `/project/${FF.config.token}/person/${FF.get_distinct_id()}`);
        WF.tags["PostHog Person URL"] = gF, FF.sessionRecordingStarted() && (WF.tags["PostHog Recording URL"] = FF.get_session_replay_url({
          withTimestamp: !0
        }));
        const iF = (null === (tF = WF.exception) || void 0 === tF ? void 0 : tF.values) || [],
          lF = iF.map((FF => Do(Do({}, FF), {}, {
            stacktrace: FF.stacktrace ? Do(Do({}, FF.stacktrace), {}, {
              type: "raw",
              frames: (FF.stacktrace.frames || []).map((FF => Do(Do({}, FF), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          sF = {
            $exception_message: (null === (KF = iF[0]) || void 0 === KF ? void 0 : KF.value) || WF.message,
            $exception_type: null === (zF = iF[0]) || void 0 === zF ? void 0 : zF.type,
            $exception_level: WF.level,
            $exception_list: lF,
            $sentry_event_id: WF.event_id,
            $sentry_exception: WF.exception,
            $sentry_exception_message: (null === (CF = iF[0]) || void 0 === CF ? void 0 : CF.value) || WF.message,
            $sentry_exception_type: null === (qF = iF[0]) || void 0 === qF ? void 0 : qF.type,
            $sentry_tags: WF.tags
          };
        var ZF;
        return jF && pF && (sF.$sentry_url = (HF || "https://sentry.io/organizations/") + jF + "/issues/?project=" + pF + "&query=" + WF.event_id), vF && (null === (ZF = FF.exceptions) || void 0 === ZF || ZF.sendExceptionEvent(sF)), WF
      }
    }
    var MK = class {
        constructor(FF, jF, pF, HF, oF, vF) {
          this.name = mK, this.setupOnce = function(WF) {
            WF(IK(FF, {
              organization: jF,
              projectId: pF,
              prefix: HF,
              severityAllowList: oF,
              sendExceptionsToPostHog: null == vF || vF
            }))
          }
        }
      },
      TK = class {
        constructor(FF) {
          this._onSessionIdChange = (FF, jF, pF) => {
            pF && (pF.noSessionId || pF.activityTimeout || pF.sessionPastMaximumLength || pF.crossTabAdoption) && (nW.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: FF,
              changeReason: pF
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = FF, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var FF;
          this._unsubscribeSessionId = null === (FF = this._instance.sessionManager) || void 0 === FF ? void 0 : FF.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var FF;
          null === (FF = this._unsubscribeSessionId) || void 0 === FF || FF.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(FF, jF) {
          var pF;
          const HF = this._previousPageViewProperties(FF, jF);
          return this._currentPageview = {
            pathname: null !== (pF = null == rj ? void 0 : rj.location.pathname) && void 0 !== pF ? pF : "",
            pageViewId: jF,
            timestamp: FF
          }, this._instance.scrollManager.resetContext(), HF
        }
        doPageLeave(FF) {
          var jF;
          return this._previousPageViewProperties(FF, null === (jF = this._currentPageview) || void 0 === jF ? void 0 : jF.pageViewId)
        }
        doEvent() {
          var FF;
          return {
            $pageview_id: null === (FF = this._currentPageview) || void 0 === FF ? void 0 : FF.pageViewId
          }
        }
        _previousPageViewProperties(FF, jF) {
          const pF = this._currentPageview;
          if (!pF) return {
            $pageview_id: jF
          };
          let HF = {
            $pageview_id: jF,
            $prev_pageview_id: pF.pageViewId
          };
          const oF = this._instance.scrollManager.getContext();
          if (oF && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: FF,
              lastScrollY: jF,
              maxScrollY: pF,
              maxContentHeight: vF,
              lastContentY: WF,
              maxContentY: tF
            } = oF;
            if (!(Op(FF) || Op(jF) || Op(pF) || Op(vF) || Op(WF) || Op(tF))) {
              FF = Math.ceil(FF), jF = Math.ceil(jF), pF = Math.ceil(pF), vF = Math.ceil(vF), WF = Math.ceil(WF), tF = Math.ceil(tF);
              const oF = FF > 1 ? cp(jF / FF, 0, 1, nW) : 1,
                KF = FF > 1 ? cp(pF / FF, 0, 1, nW) : 1,
                zF = vF > 1 ? cp(WF / vF, 0, 1, nW) : 1,
                CF = vF > 1 ? cp(tF / vF, 0, 1, nW) : 1;
              HF = eW(HF, {
                $prev_pageview_last_scroll: jF,
                $prev_pageview_last_scroll_percentage: oF,
                $prev_pageview_max_scroll: pF,
                $prev_pageview_max_scroll_percentage: KF,
                $prev_pageview_last_content: WF,
                $prev_pageview_last_content_percentage: zF,
                $prev_pageview_max_content: tF,
                $prev_pageview_max_content_percentage: CF
              })
            }
          }
          return pF.pathname && (HF.$prev_pageview_pathname = pF.pathname), pF.timestamp && (HF.$prev_pageview_duration = (FF.getTime() - pF.timestamp.getTime()) / 1e3), HF
        }
      };
    const LK = ["flags", "surveys"],
      xK = {
        [bF]: {
          exposure: "hidden"
        },
        [QF]: {
          exposure: "hidden"
        },
        [mF]: {
          exposure: "hidden"
        },
        [xF]: {
          exposure: "hidden"
        },
        [MF]: {
          exposure: "hidden"
        },
        [LF]: {
          exposure: "hidden"
        },
        [fF]: {
          exposure: "event"
        },
        [aF]: {
          exposure: "hidden"
        },
        [UF]: {
          exposure: "hidden"
        },
        [VF]: {
          exposure: "event"
        },
        [EF]: {
          exposure: "hidden"
        },
        [dF]: {
          exposure: "event"
        },
        [nF]: {
          exposure: "event"
        },
        [BF]: {
          exposure: "event"
        },
        [AF]: {
          exposure: "hidden"
        },
        [eF]: {
          exposure: "event"
        },
        [GF]: {
          exposure: "hidden"
        },
        [SF]: {
          exposure: "hidden"
        },
        [PF]: {
          exposure: "hidden"
        },
        [NF]: {
          exposure: "event"
        },
        [wF]: {
          exposure: "event",
          shouldSkipFromEventProperties: FF => Qp(FF)
        },
        [Fj]: {
          exposure: "event"
        },
        [jj]: {
          exposure: "event"
        },
        [pj]: {
          exposure: "event"
        },
        [Hj]: {
          exposure: "event"
        },
        [oj]: {
          exposure: "hidden"
        },
        [iF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [tF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [WF]: {
          exposure: "hidden"
        },
        [KF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [JF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [qF]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [gF]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [RF]: {
          exposure: "hidden"
        },
        [DF]: {
          exposure: "hidden"
        },
        [sF]: {
          exposure: "hidden"
        },
        [lF]: {
          exposure: "hidden"
        },
        [Wj]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [tj]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [Kj]: {
          exposure: "event"
        },
        [zj]: {
          exposure: "hidden"
        },
        [Cj]: {
          exposure: "hidden"
        },
        [qj]: {
          exposure: "hidden"
        },
        [gj]: {
          exposure: "hidden"
        },
        [ij]: {
          exposure: "hidden"
        },
        [lj]: {
          exposure: "event"
        },
        [sj]: {
          exposure: "event"
        },
        [Zj]: {
          exposure: "event"
        },
        [yj]: {
          exposure: "event"
        },
        [ZF]: {
          exposure: "hidden"
        },
        [yF]: {
          exposure: "hidden"
        },
        [vj]: {
          exposure: "event"
        },
        [zF]: {
          exposure: "hidden"
        },
        [CF]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Jj]: {
          exposure: "hidden"
        },
        [Rj]: {
          exposure: "hidden"
        },
        [Dj]: {
          exposure: "hidden"
        },
        [hj]: {
          exposure: "hidden"
        },
        [bj]: {
          exposure: "hidden"
        },
        [Oj]: {
          exposure: "hidden"
        },
        [Yj]: {
          exposure: "hidden"
        },
        [cF]: {
          exposure: "event"
        },
        [uF]: {
          exposure: "event"
        },
        [rF]: {
          exposure: "event"
        },
        [kF]: {
          exposure: "event"
        },
        [mj]: {
          exposure: "event"
        },
        [Ij]: {
          exposure: "event"
        },
        [Mj]: {
          exposure: "hidden"
        },
        [Tj]: {
          exposure: "hidden"
        },
        [Lj]: {
          exposure: "hidden"
        },
        [xj]: {
          exposure: "hidden"
        },
        [fj]: {
          exposure: "hidden"
        },
        [aj]: {
          exposure: "hidden"
        },
        [Vj]: {
          exposure: "hidden"
        },
        [Ej]: {
          exposure: "hidden"
        },
        [dj]: {
          exposure: "hidden"
        },
        [nj]: {
          exposure: "event"
        }
      },
      fK = [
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
      aK = FF => {
        const jF = xK[FF];
        if (jF) return jF;
        for (const [pF, HF] of fK)
          if (0 === FF.indexOf(pF)) return HF
      };

    function VK() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (HF) {
        return
      }
    }
    const EK = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (HF) {
          return !1
        }
      },
      dK = (FF, jF) => FF >= jF && EK(),
      nK = (FF, jF, pF, HF) => {
        if (0 === FF) {
          if (EK()) {
            const FF = jF + 1;
            return FF === pF && HF(), FF
          }
          return jF
        }
        return 0
      },
      BK = (FF, jF) => {
        try {
          let pF;
          return JSON.stringify(FF, ((FF, jF) => {
            var HF;
            return Vp(jF) ? (null !== (HF = pF) && void 0 !== HF || (pF = new WeakMap), pF.has(jF) || pF.set(jF, cW(jF)), pF.get(jF)) : "bigint" == typeof jF ? jF.toString() : jF
          }), jF)
        } catch (jF) {
          return sp(FF)
        }
      },
      AK = FF => {
        const jF = null == Nj ? void 0 : Nj.createElement("a");
        return Op(jF) ? null : (jF.href = FF, jF)
      },
      UK = function(FF, jF) {
        const pF = ((FF.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let HF;
        for (let oF = 0; pF.length > oF; oF++) {
          const FF = pF[oF].split("=");
          if (FF[0] === jF) {
            HF = FF;
            break
          }
        }
        if (!Rp(HF) || 2 > HF.length) return "";
        {
          let FF = HF[1];
          try {
            FF = decodeURIComponent(FF)
          } catch (jF) {
            nW.error("Skipping decoding for malformed query param: " + FF)
          }
          return FF.replace(/\+/g, " ")
        }
      },
      eK = function(FF, jF, pF) {
        if (!FF || !jF || !jF.length) return FF;
        const HF = FF.split("#"),
          oF = HF[1],
          vF = (HF[0] || "").split("?"),
          WF = vF[1],
          tF = vF[0],
          KF = (WF || "").split("&"),
          zF = [];
        for (let qF = 0; KF.length > qF; qF++) {
          const FF = KF[qF].split("=");
          Rp(FF) && (jF.includes(FF[0]) ? zF.push(FF[0] + "=" + pF) : zF.push(KF[qF]))
        }
        let CF = tF;
        return null != WF && (CF += "?" + zF.join("&")), null != oF && (CF += "#" + oF), CF
      },
      GK = function(FF, jF) {
        const pF = FF.match(new RegExp(jF + "=([^&]*)"));
        return pF ? pF[1] : null
      },
      SK = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      wK = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...SK],
      cK = "<masked>",
      uK = ["li_fat_id"];

    function rK(FF, jF, pF) {
      if (!Nj) return {};
      const HF = jF ? [...SK, ...pF || []] : [],
        oF = kK(eK(Nj.URL, HF, cK), FF),
        vF = function() {
          const FF = {};
          return UW(uK, (function(jF) {
            const pF = NW(jF);
            FF[jF] = pF || null
          })), FF
        }();
      return eW(vF, oF)
    }

    function kK(FF, jF) {
      const pF = wK.concat(jF || []),
        HF = {};
      return UW(pF, (function(jF) {
        const pF = UK(FF, jF);
        HF[jF] = pF || null
      })), HF
    }

    function PK(FF) {
      const jF = function(FF) {
          return FF ? 0 === FF.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === FF.search("https?://(.*)bing.com") ? "bing" : 0 === FF.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === FF.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(FF),
        pF = "yahoo" != jF ? "q" : "p",
        HF = {};
      if (!Qp(jF)) {
        HF.$search_engine = jF;
        const FF = Nj ? UK(Nj.referrer, pF) : "";
        FF.length && (HF.ph_keyword = FF)
      }
      return HF
    }

    function NK() {
      return navigator.language || navigator.userLanguage
    }

    function Fz() {
      const FF = NK();
      return "string" == typeof FF ? FF.split("-")[0] : void 0
    }
    const jz = "$direct";

    function pz() {
      return (null == Nj ? void 0 : Nj.referrer) || jz
    }

    function Hz(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const HF = FF ? [...SK, ...jF || []] : [],
        oF = pF ? qo(null == Fp ? void 0 : Fp.href) : null == Fp ? void 0 : Fp.href,
        vF = null == oF ? void 0 : oF.substring(0, 1e3);
      return {
        r: pz().substring(0, 1e3),
        u: vF ? eK(vF, HF, cK) : void 0
      }
    }

    function oz(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var pF;
      const {
        r: HF,
        u: oF
      } = FF, vF = jF ? qo(oF) : oF, WF = {
        $referrer: HF,
        $referring_domain: null == HF ? void 0 : HF == jz ? jz : null === (pF = AK(HF)) || void 0 === pF ? void 0 : pF.host
      };
      if (vF) {
        WF.$current_url = vF;
        const FF = AK(vF);
        WF.$host = null == FF ? void 0 : FF.host, WF.$pathname = null == FF ? void 0 : FF.pathname;
        const jF = kK(vF);
        eW(WF, jF)
      }
      if (HF) {
        const FF = PK(HF);
        eW(WF, FF)
      }
      return WF
    }

    function vz() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (HF) {
        return
      }
    }
    const Wz = {
        flags: CF,
        surveys: tj
      },
      tz = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      Kz = FF => `${FF}_cookie_identity_change_pending`,
      zz = FF => {
        let jF = "",
          pF = 0;
        for (const HF of FF) {
          const FF = encodeURIComponent(JSON.stringify(HF).slice(1, -1)).length;
          if (pF + FF > 1e3) break;
          jF += HF, pF += FF
        }
        return jF
      },
      Cz = "main",
      qz = [iF, tF, KF, JF, qF, CF, gF, sF],
      gz = FF => -1 !== qz.indexOf(FF),
      iz = [MF, LF],
      lz = FF => -1 !== iz.indexOf(FF),
      sz = (FF, jF) => {
        try {
          return JSON.stringify(FF) === JSON.stringify(jF)
        } catch (vF) {
          return FF === jF
        }
      },
      Zz = FF => {
        if (!FF) return {};
        const jF = JSON.parse(FF);
        return hp(jF) ? jF : {}
      },
      yz = (FF, jF) => {
        UW(FF, ((pF, HF) => {
          const oF = aK(HF);
          oF && "event" !== oF.exposure || {}.hasOwnProperty.call(jF, HF) || delete FF[HF]
        }))
      };
    var Jz = class {
      constructor(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !FF.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = FF, this._ownsSplitStorage = pF, this.props = {}, this._campaign_params_url = void 0, this._name = (FF => {
            let jF = "";
            return FF.token && (jF = FF.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), FF.persistence_name ? "ph_" + FF.persistence_name : "ph_" + jF + "_posthog"
          })(FF), this._disabled = FF.disable_persistence || !!jF, this.Es = this._buildStorage(FF), this._splitStorage = this._resolveSplitStorage(FF), this.load(HF), this._markLoadedCrossTabFeatureFlagChangesPending(), FF.debug && nW.info("Persistence loaded", FF.persistence, Do({}, this.props)), this.update_config(FF, FF, jF), this.save(), rj) {
          const FF = () => this.flush();
          kW(rj, "beforeunload", FF, {
            capture: !1
          }), kW(rj, "pagehide", FF, {
            capture: !1
          }), this._onStorage = FF => {
            if (this._splitStorageEligible && (!FF.storageArea || FF.storageArea === (null == rj ? void 0 : rj.localStorage)) && FF.key)
              if (FF.key !== this._name) {
                if (this._splitStorage) {
                  const jF = LK.find((jF => FF.key === this._groupEntryName(jF)));
                  jF && this._syncCrossTabFeatureFlagProperties(FF.key, jF)
                }
              } else this._syncCrossTabFeatureFlagProperties(FF.key, Cz)
          }, kW(rj, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(FF) {
        Object.entries(FF).forEach((FF => {
          let [jF, pF] = FF;
          const HF = this._pendingCrossTabFeatureFlagChanges.get(jF);
          if (!gz(jF) || !0 === HF) return;
          if (!0 === pF) return void this._setCrossTabFeatureFlagChangesPending(jF, !0);
          const oF = new Set(HF || []);
          pF.forEach((FF => oF.add(FF))), oF.size && this._setCrossTabFeatureFlagChangesPending(jF, oF)
        }))
      }
      onCrossTabFeatureFlagChange(FF) {
        return this._crossTabFeatureFlagHandlers.add(FF), () => this._crossTabFeatureFlagHandlers.delete(FF)
      }
      destroy() {
        this._onStorage && rj && (rj.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(FF, jF) {
        let pF, HF, oF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (HF = gt._get(FF), Qp(HF)) {
            const FF = this._slotWriteState(jF);
            return FF.storageValue = null, jF !== Cz && (FF.persisted = !1), !1
          }
          pF = Zz(HF)
        } catch (FF) {
          return !1
        }
        const vF = jF === Cz ? pF : gt._parse(this._name);
        if (vF && this._hasCrossTabFeatureFlagIdentityMismatch(vF)) return !1;
        const WF = this._mergeCrossTabFeatureFlagProperties(pF, jF, oF);
        return jF === Cz && this._splitStorage && !sz(this._partitionProps().main, pF) || this._rememberCrossTabStorageFingerprint(pF, jF, !0, HF), WF
      }
      _hasCrossTabFeatureFlagIdentityMismatch(FF) {
        const jF = this.props[OF],
          pF = FF[OF];
        return !Op(jF) && !Op(pF) && jF !== pF
      }
      _rememberCrossTabStorageFingerprint(FF, jF, pF, HF) {
        const oF = this._slotWriteState(jF);
        oF.storageValue = HF, jF !== Cz && (oF.persisted = pF);
        try {
          oF.fingerprint = this._entryFingerprint(FF, jF)
        } catch (FF) {
          oF.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(FF, jF, pF) {
        let HF = !1;
        return qz.forEach((pF => {
          var oF;
          const vF = null === (oF = aK(pF)) || void 0 === oF ? void 0 : oF.storageGroup;
          if (jF === Cz && this._splitStorage && vF || jF !== Cz && vF !== jF) return;
          const WF = pF in FF,
            tF = this._mergePendingCrossTabFeatureFlagChanges(pF, WF ? FF[pF] : void 0),
            KF = this._pendingCrossTabFeatureFlagChanges.has(pF) ? pF in this.props : WF;
          KF === pF in this.props && sz(tF, this.props[pF]) || (KF ? this._setProp(pF, tF, !1) : this._deleteProp(pF, !1), HF = !0)
        })), HF && pF && this._crossTabFeatureFlagHandlers.forEach((FF => FF())), HF
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const FF = gt._get(this._name),
            jF = this._slotWriteState(Cz);
          let pF, HF = !1,
            oF = !1;
          if (FF !== jF.storageValue)
            if (Qp(FF)) jF.storageValue = null;
            else {
              if (pF = Zz(FF), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(pF), this._crossTabFeatureFlagIdentityMismatch) return !1;
              oF = this._mergeCrossTabFeatureFlagProperties(pF, Cz, !1), !this._splitStorage || sz(this._partitionProps().main, pF) ? this._rememberCrossTabStorageFingerprint(pF, Cz, !0, FF) : jF.storageValue = FF, HF = !0
            } return this._splitStorage && LK.forEach((FF => {
            const jF = gt._get(this._groupEntryName(FF)),
              vF = this._slotWriteState(FF),
              WF = pF || {},
              tF = HF && qz.some((jF => {
                var pF;
                return (null === (pF = aK(jF)) || void 0 === pF ? void 0 : pF.storageGroup) === FF && jF in WF
              }));
            if (jF === vF.storageValue && !tF) return;
            if (Qp(jF)) return vF.storageValue = null, vF.persisted = !1, void(tF && (oF = this._mergeCrossTabFeatureFlagProperties(WF, FF, !1) || oF));
            const KF = Zz(jF);
            oF = this._mergeCrossTabFeatureFlagProperties(KF, FF, !1) || oF, this._rememberCrossTabStorageFingerprint(KF, FF, !0, jF)
          })), oF
        } catch (HF) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(FF, jF) {
        this._pendingCrossTabFeatureFlagChanges.set(FF, jF);
        const pF = aK(FF);
        (null == pF ? void 0 : pF.volatile) || (this._slotWriteState((this._splitStorage ? null == pF ? void 0 : pF.storageGroup : void 0) || Cz).fingerprint = void 0, this._markGroupDirty(FF))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        qz.forEach((FF => this._pendingCrossTabFeatureFlagChanges.set(FF, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const FF = gt._get(this._name),
            jF = Zz(FF);
          this._slotWriteState(Cz).storageValue = FF, qz.forEach((FF => {
            var pF;
            const HF = this._splitStorage ? null === (pF = aK(FF)) || void 0 === pF ? void 0 : pF.storageGroup : void 0,
              oF = HF ? gt._get(this._groupEntryName(HF)) : null;
            if (HF) {
              const FF = this._slotWriteState(HF);
              FF.storageValue = oF, FF.persisted = !Qp(oF)
            }
            const vF = HF && !Qp(oF) ? Zz(oF) : jF;
            FF in this.props ? this._markPendingCrossTabFeatureFlagChanges(FF, vF[FF], this.props[FF]) : FF in vF && this._setCrossTabFeatureFlagChangesPending(FF, !0)
          }))
        } catch (HF) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(FF, jF) {
        const pF = this._pendingCrossTabFeatureFlagChanges.get(FF);
        if (!pF) return jF;
        if (!0 === pF) return this.props[FF];
        if ("$active_feature_flags" === FF) {
          const HF = new Set(Rp(jF) ? jF : []),
            oF = new Set(Rp(this.props[FF]) ? this.props[FF] : []);
          return pF.forEach((FF => oF.has(FF) ? HF.add(FF) : HF.delete(FF))), Array.from(HF)
        }
        const HF = hp(jF) ? Do({}, jF) : {},
          oF = hp(this.props[FF]) ? this.props[FF] : {};
        return pF.forEach((FF => {
          FF in oF ? HF[FF] = oF[FF] : delete HF[FF]
        })), HF
      }
      _markPendingCrossTabFeatureFlagChanges(FF, jF, pF) {
        if (!gz(FF)) return;
        const HF = this._pendingCrossTabFeatureFlagChanges.get(FF);
        if (!0 === HF) return;
        let oF = jF;
        if (this._splitStorageEligible) try {
          var vF;
          const jF = this._splitStorage ? null === (vF = aK(FF)) || void 0 === vF ? void 0 : vF.storageGroup : void 0,
            pF = jF ? this._groupEntryName(jF) : this._name;
          oF = Zz(gt._get(pF))[FF]
        } catch (FF) {}
        const WF = new Set(HF || []);
        if ("$active_feature_flags" === FF) {
          if (!Op(jF) && !Rp(jF) || !Op(oF) && !Rp(oF) || !Rp(pF)) return void this._setCrossTabFeatureFlagChangesPending(FF, !0);
          const HF = new Set(jF || []),
            vF = new Set(oF || []),
            tF = new Set(pF);
          new Set([...HF, ...tF]).forEach((FF => {
            HF.has(FF) !== tF.has(FF) && WF.add(FF)
          })), WF.forEach((FF => {
            vF.has(FF) === tF.has(FF) && WF.delete(FF)
          }))
        } else {
          if (!hp(pF)) return void(sz(oF, pF) ? this._pendingCrossTabFeatureFlagChanges.delete(FF) : this._setCrossTabFeatureFlagChangesPending(FF, !0));
          {
            if (!Op(jF) && !hp(jF) || Op(jF) && bp(pF) && Op(oF)) return void this._setCrossTabFeatureFlagChangesPending(FF, !0);
            const HF = hp(jF) ? jF : {},
              vF = hp(oF) ? oF : {};
            new Set([...Object.keys(HF), ...Object.keys(pF)]).forEach((FF => {
              FF in HF == FF in pF && sz(HF[FF], pF[FF]) || WF.add(FF)
            })), WF.forEach((FF => {
              FF in vF == FF in pF && sz(vF[FF], pF[FF]) && WF.delete(FF)
            }))
          }
        }
        WF.size ? this._setCrossTabFeatureFlagChangesPending(FF, WF) : this._pendingCrossTabFeatureFlagChanges.delete(FF)
      }
      _saveDebounceMs() {
        var FF;
        const jF = null === (FF = this._config) || void 0 === FF ? void 0 : FF.persistence_save_debounce_ms;
        return Ip(jF) && jF > 0 ? jF : 0
      }
      _rememberCurrentCookieProperties(FF) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (FF) try {
            const jF = Jt(FF, this._config.cookie_persisted_properties || []),
              pF = Dt(jF, this._config.cookie_persisted_properties || []),
              HF = JSON.stringify(jF) + "|" + JSON.stringify(pF),
              oF = Ct._get(this._name) || void 0;
            oF && bt(this._name, oF) === HF && (this._lastSeenCookiePropertiesFingerprint = HF, this._lastSeenMainCookieValue = oF)
          } catch (FF) {} else try {
            const FF = Ct._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = FF ? bt(this._name, FF) : void 0, this._lastSeenMainCookieValue = FF
          } catch (FF) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(FF) {
        let jF, pF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !pF || this._cookieSyncSuppressed || !FF.cookieWinsOnConflict || "localstorage+cookie" !== FF.persistence.toLowerCase()) return !1;
        try {
          jF = Ct._get(this._name) || void 0
        } catch (FF) {}
        if (!jF || jF === this._lastSeenMainCookieValue) return !1;
        const HF = bt(this._name, jF);
        let oF;
        try {
          oF = yt(JSON.parse(jF))
        } catch (FF) {
          return !1
        }
        if ((Ct._get(this._name) || void 0) !== jF) return !1;
        this._lastSeenCookiePropertiesFingerprint = HF, this._lastSeenMainCookieValue = jF;
        const vF = ht(this._name, jF),
          WF = [...lt, ...vF.properties],
          gF = {};
        if (Object.keys(oF).forEach((FF => {
            const jF = oF[FF];
            (Op(jF) || Qp(jF) || "" === jF || "$user_state" === FF && "anonymous" !== jF && "identified" !== jF) && (gF[FF] = !0, delete oF[FF])
          })), bp(oF)) return !1;
        const yF = "distinct_id" in oF || "anonymous" === oF.$user_state || "identified" === oF.$user_state,
          RF = this.props,
          DF = RF[OF],
          hF = RF[Jj],
          bF = eW({}, RF);
        [...lt, ...FF.cookie_persisted_properties || []].forEach((FF => {
          if (-1 !== WF.indexOf(FF) && !(FF in oF) && !gF[FF] && (yF || "distinct_id" !== FF && "$user_state" !== FF)) {
            const jF = bF[FF];
            (vF.isValid || -1 === lt.indexOf(FF) || !1 !== jF && 0 !== jF) && delete bF[FF]
          }
        })), this.props = eW(bF, oF), qz.forEach((FF => {
          const jF = FF in this.props;
          FF in RF === jF && sz(RF[FF], this.props[FF]) || (jF ? this._markPendingCrossTabFeatureFlagChanges(FF, RF[FF], this.props[FF]) : this._setCrossTabFeatureFlagChangesPending(FF, !0))
        })), !yF || "$user_state" in oF || "$user_state" in this.props || this._setProp(Jj, Aj);
        const YF = this.props[OF],
          XF = this.props[Jj];
        return !yF || YF === DF && XF === hF || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Qt._set(Kz(this._name), !0), this._deleteProp(sF), this._deleteProp(tF), this._deleteProp(iF), this._deleteProp(KF), this._deleteProp(JF), this._deleteProp(qF), this._deleteProp(CF), this._deleteProp(zF), this._deleteProp(ZF), "anonymous" !== XF || "identified" !== hF && "anonymous" !== oF.$user_state && (Op(DF) || YF === DF) || (yz(this.props, oF), this._deleteProp(lF)), "identified" === XF ? this.props.$user_id = YF : delete this.props.$user_id, this._deleteProp(QF)), !0
      }
      consumeCookieIdentityChange() {
        const FF = Kz(this._name),
          jF = this._cookieIdentityChangePending || !!Qt._get(FF);
        return this._cookieIdentityChangePending = !1, jF && Qt._remove(FF), jF
      }
      _beginCookieSyncSuppression() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !FF || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Op(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Cz], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          FF ? this._publishSuppressedCookieSnapshot() : Op(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(FF) {
        -1 === tz.indexOf(FF.persistence.toLowerCase()) && (nW.critical("Unknown persistence type " + FF.persistence + "; falling back to localStorage+cookie"), FF.persistence = "localStorage+cookie");
        const jF = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const HF = [...lt, ...FF];
          return Do(Do({}, gt), {}, {
            _parse(FF) {
              try {
                let vF, WF = {};
                try {
                  vF = Ct._get(FF) || void 0, WF = vF ? yt(JSON.parse(vF)) : {}
                } catch (FF) {}
                const tF = JSON.parse(gt._get(FF) || "{}");
                let KF;
                if (jF) {
                  const jF = ht(FF, vF),
                    pF = [...lt, ...jF.properties],
                    zF = {};
                  Object.keys(WF).forEach((FF => {
                    const jF = WF[FF];
                    Qp(jF) || "" === jF || "$user_state" === FF && "anonymous" !== jF && "identified" !== jF || (zF[FF] = jF)
                  }));
                  const CF = "distinct_id" in zF || "anonymous" === zF.$user_state || "identified" === zF.$user_state;
                  if (Object.keys(zF).length > 0) {
                    var oF;
                    const FF = tF[OF],
                      vF = null !== (oF = tF.$user_state) && void 0 !== oF ? oF : Aj;
                    HF.forEach((FF => {
                      if (-1 !== pF.indexOf(FF) && !(FF in WF) && (CF || "distinct_id" !== FF && "$user_state" !== FF)) {
                        const pF = tF[FF];
                        (jF.isValid || -1 === lt.indexOf(FF) || !1 !== pF && 0 !== pF) && delete tF[FF]
                      }
                    })), !CF || "$user_state" in WF || "$user_state" in tF || (tF[Jj] = Aj), !CF || ("distinct_id" in zF ? zF[OF] : tF[OF]) === FF && ("$user_state" in zF ? zF[Jj] : tF[Jj]) === vF || (it.forEach((FF => delete tF[FF])), "identified" === zF.$user_state && "distinct_id" in zF ? tF.$user_id = zF[OF] : delete tF.$user_id, "identified" !== zF.$user_state && (delete tF[vj], delete tF[lF]), delete tF.__alias)
                  }
                  KF = eW(tF, zF)
                } else KF = eW(WF, tF);
                return pF() || gt._set(FF, KF), KF
              } catch (FF) {}
              return null
            },
            _set(pF, HF, oF, vF, WF, tF) {
              const KF = gt._set(pF, HF, void 0, void 0, tF);
              try {
                const zF = Jt(HF, FF);
                if (Object.keys(zF).length) {
                  if (jF) {
                    const jF = st(pF),
                      CF = Dt(zF, FF);
                    if (Ct._set(jF, CF, oF, vF, WF, tF), Ct._get(jF) !== JSON.stringify(CF)) {
                      Ct._remove(jF, vF);
                      const FF = Jt(HF);
                      return Ct._set(pF, FF, oF, vF, WF, tF), KF
                    }
                  }
                  Ct._set(pF, zF, oF, vF, WF, tF)
                }
              } catch (FF) {
                gt._error(FF)
              }
              return KF
            },
            _remove(FF, jF) {
              try {
                null == rj || rj.localStorage.removeItem(FF), Ct._remove(FF, jF), Ct._remove(st(FF), jF)
              } catch (FF) {
                gt._error(FF)
              }
            }
          })
        }(FF.cookie_persisted_properties || [], FF.cookieWinsOnConflict, (() => !!this._disabled));
        let pF, HF = !1,
          oF = !1;
        const vF = FF.persistence.toLowerCase();
        return "localstorage" === vF && gt._is_supported() ? (pF = gt, oF = !0) : "localstorage+cookie" === vF && jF._is_supported() ? (pF = jF, oF = !0, HF = !0) : "sessionstorage" === vF && Qt._is_supported() ? pF = Qt : "memory" === vF ? pF = Yt : "cookie" === vF && Ct._is_supported() ? (pF = Ct, HF = !0) : jF._is_supported() ? (pF = jF, oF = !0, HF = !0) : Ct._is_supported() ? (pF = Ct, HF = !0) : pF = Yt, this._splitStorageEligible = oF, this._storesIdentityInCookie = HF, pF
      }
      _groupEntryName(FF) {
        return `${this._name}__${FF}`
      }
      _resolveSplitStorage(FF) {
        return this._splitStorageEligible && !!FF.split_storage
      }
      properties() {
        const FF = {};
        return UW(this.props, ((jF, pF) => {
          const HF = aK(pF);
          if (!HF || "event" === HF.exposure) {
            var oF;
            if (null == HF || null === (oF = HF.shouldSkipFromEventProperties) || void 0 === oF ? void 0 : oF.call(HF, jF)) return;
            FF[pF] = jF
          }
        })), FF
      }
      load() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !FF) return;
        const jF = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          pF = jF ? gt._parse(this._name) : null;
        let HF = {};
        if (jF) try {
          HF = yt(Ct._parse(this._name)), UW(HF, ((FF, jF) => {
            (Op(FF) || Qp(FF) || "" === FF) && delete HF[jF]
          }))
        } catch (FF) {}
        const oF = this.Es._parse(this._name);
        if (oF && (this.props = eW({}, oF)), this._splitStorage && this._loadGroupEntries(), jF && oF) {
          var vF, WF;
          const FF = null == pF ? void 0 : pF[OF],
            jF = null !== (vF = null == pF ? void 0 : pF.$user_state) && void 0 !== vF ? vF : Aj,
            tF = oF[OF],
            KF = null !== (WF = oF.$user_state) && void 0 !== WF ? WF : Aj;
          if (tF !== FF || KF !== jF) {
            this._cookieIdentityChangePending = !0, this._disabled || Qt._set(Kz(this._name), !0);
            const pF = eW({}, this.props);
            it.forEach((FF => delete pF[FF])), "anonymous" !== KF || "identified" !== jF && "anonymous" !== HF.$user_state && (Op(FF) || tF === FF) || (yz(pF, HF), delete pF[lF]), this.props = pF;
            const oF = new Set;
            it.forEach((FF => {
              var jF;
              const pF = null === (jF = aK(FF)) || void 0 === jF ? void 0 : jF.storageGroup;
              pF && oF.add(pF)
            })), oF.forEach((FF => {
              if (this._disabled) return;
              const jF = {};
              UW(this.props, ((pF, HF) => {
                var oF;
                (null === (oF = aK(HF)) || void 0 === oF ? void 0 : oF.storageGroup) === FF && (jF[HF] = pF)
              })), bp(jF) ? (gt._remove(this._groupEntryName(FF)), this._slotState[FF] = {}) : gt._set(this._groupEntryName(FF), jF) && (this._slotState[FF] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(jF, FF)
              })
            }))
          }
        }
        Qt._get(Kz(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const FF of LK) {
          const jF = gt._parse(this._groupEntryName(FF));
          if (jF && !bp(jF)) {
            const pF = this._slotWriteState(FF);
            pF.persisted = !0, this._mainCarriesGroupKey(FF) || (pF.fingerprint = this._entryFingerprint(jF, FF)), this._groupEntryIsStale(FF, jF) || eW(this.props, jF)
          }
        }
      }
      _mainCarriesGroupKey(FF) {
        return Object.keys(this.props).some((jF => {
          var pF;
          return (null === (pF = aK(jF)) || void 0 === pF ? void 0 : pF.storageGroup) === FF
        }))
      }
      _groupEntryIsStale(FF, jF) {
        const pF = Wz[FF];
        if (!pF) return !1;
        const HF = jF[pF],
          oF = this.props[pF];
        return Ip(HF) && Ip(oF) && oF > HF
      }
      refreshKey(FF) {
        var jF;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(FF)) return;
        const pF = this._splitStorage ? null === (jF = aK(FF)) || void 0 === jF ? void 0 : jF.storageGroup : void 0,
          HF = pF ? gt._parse(this._groupEntryName(pF)) : this.Es._parse(this._name);
        if (HF && FF in HF) this._setProp(FF, HF[FF], !1);
        else {
          if (pF) {
            const jF = this.Es._parse(this._name);
            if (jF && FF in jF) return void this._setProp(FF, jF[FF], !1)
          }
          this._deleteProp(FF, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const FF = this._saveDebounceMs();
        FF > 0 ? Op(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), FF)) : this._writeNow()
      }
      flush() {
        Op(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !FF) return;
        FF || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || iz.forEach((FF => this.refreshKey(FF))));
        const jF = !FF && !this._storageMigrationInProgress;
        jF || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const pF = !!jF && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && nW.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(pF && this._crossTabFeatureFlagHandlers.forEach((FF => FF())));
        const HF = this._writeEntry(this.Es, this._name, this.props, Cz);
        "written" === HF && this._rememberCurrentCookieProperties(this.props), "failed" !== HF && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), pF && this._crossTabFeatureFlagHandlers.forEach((FF => FF()))
      }
      _writeNowSplit() {
        const {
          main: FF,
          groups: jF
        } = this._partitionProps(), pF = this._writeEntry(this.Es, this._name, FF, Cz);
        "written" === pF && this._rememberCurrentCookieProperties(FF), "failed" !== pF && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), qz.forEach((FF => {
          var jF;
          (null === (jF = aK(FF)) || void 0 === jF ? void 0 : jF.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(FF)
        })));
        for (const oF of LK) {
          var HF;
          const FF = jF[oF];
          if (bp(FF) && !(null === (HF = this._slotState[oF]) || void 0 === HF ? void 0 : HF.persisted)) {
            qz.forEach((FF => {
              var jF;
              (null === (jF = aK(FF)) || void 0 === jF ? void 0 : jF.storageGroup) === oF && this._pendingCrossTabFeatureFlagChanges.delete(FF)
            }));
            continue
          }
          const pF = this._writeEntry(gt, this._groupEntryName(oF), FF, oF);
          "failed" !== pF && qz.forEach((FF => {
            const jF = aK(FF);
            (null == jF ? void 0 : jF.storageGroup) !== oF || "written" !== pF && jF.volatile || this._pendingCrossTabFeatureFlagChanges.delete(FF)
          }))
        }
      }
      _partitionProps() {
        const FF = {},
          jF = {
            flags: {},
            surveys: {}
          };
        return UW(this.props, ((pF, HF) => {
          var oF;
          const vF = null === (oF = aK(HF)) || void 0 === oF ? void 0 : oF.storageGroup;
          vF ? jF[vF][HF] = pF : FF[HF] = pF
        })), {
          main: FF,
          groups: jF
        }
      }
      _entryFingerprint(FF, jF) {
        if (jF === Cz) return JSON.stringify(FF) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const pF = {};
        return UW(FF, ((FF, jF) => {
          var HF;
          pF[jF] = (null === (HF = aK(jF)) || void 0 === HF ? void 0 : HF.volatile) ? "__volatile__" : FF
        })), JSON.stringify(pF)
      }
      _writeEntry(FF, jF, pF, HF) {
        const oF = this._slotWriteState(HF);
        if (HF !== Cz && !oF.Pl && !Op(oF.fingerprint)) return "skipped";
        let vF;
        try {
          if (vF = this._entryFingerprint(pF, HF), vF === oF.fingerprint) return oF.Pl = !1, "skipped"
        } catch (FF) {
          vF = void 0
        }
        return FF._set(jF, pF, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (oF.Pl = !1, HF !== Cz && (oF.persisted = !0), Op(vF) || (oF.fingerprint = vF), this._splitStorageEligible && (oF.storageValue = gt._get(jF)), "written") : (this._config.debug && nW.warn(`failed to persist storage entry "${jF}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: FF = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Op(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Es._remove(this._name, !1), this.Es._remove(this._name, !0), !FF && this._ownsSplitStorage)
          for (const jF of LK) gt._remove(this._groupEntryName(jF));
        FF ? delete this._slotState[Cz] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(FF, jF, pF) {
        if (hp(FF)) {
          this.syncCookieProperties(), Op(jF) && (jF = "None"), this._expire_days = Op(pF) ? this._default_expiry : pF;
          let HF = !1;
          if (UW(FF, ((FF, pF) => {
              this.props.hasOwnProperty(pF) && this.props[pF] !== jF || (this._setProp(pF, FF), HF = !0)
            })), HF) return this.save(), !0
        }
        return !1
      }
      register(FF, jF) {
        if (hp(FF)) {
          this.syncCookieProperties(), this._expire_days = Op(jF) ? this._default_expiry : jF;
          let pF = !1;
          if (UW(FF, ((jF, HF) => {
              FF.hasOwnProperty(HF) && (this.props[HF] !== jF || hp(jF) || Rp(jF)) && (this._setProp(HF, jF), pF = !0)
            })), pF) return this.save(), !0
        }
        return !1
      }
      unregister(FF) {
        this.syncCookieProperties();
        const jF = "string" == typeof FF ? [FF] : FF;
        let pF = !1;
        for (const HF of jF) HF in this.props && (this._deleteProp(HF), pF = !0);
        pF && this.save()
      }
      update_campaign_params() {
        const FF = null == Nj ? void 0 : Nj.URL;
        if (FF === this._campaign_params_url) return;
        const jF = rK(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          pF = !bp(wW(jF));
        return pF && this.register(jF), this._campaign_params_url = FF, pF ? jF : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const FF = null == Nj ? void 0 : Nj.referrer;
          return FF ? PK(FF) : {}
        }())
      }
      update_referrer_info() {
        var FF;
        this.register_once({
          $referrer: pz(),
          $referring_domain: (null == Nj ? void 0 : Nj.referrer) && (null === (FF = AK(Nj.referrer)) || void 0 === FF ? void 0 : FF.host) || jz
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const FF = Hz(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Oj]: this._storesIdentityInCookie ? {
            r: zz(FF.r),
            u: FF.u ? zz(FF.u) : void 0
          } : FF
        }, void 0)
      }
      get_initial_props() {
        const FF = {};
        UW([bj, hj], (jF => {
          const pF = this.props[jF];
          pF && UW(pF, (function(jF, pF) {
            FF["$initial_" + lp(pF)] = jF
          }))
        }));
        const jF = this.props[Oj];
        if (jF) {
          const pF = function(FF) {
            const jF = oz(FF, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              pF = {};
            return UW(jF, (function(FF, jF) {
              pF[`$initial_${lp(jF)}`] = FF
            })), pF
          }(jF, this._config.disable_capture_url_hashes);
          eW(FF, pF)
        }
        return FF
      }
      safe_merge(FF) {
        return UW(this.props, (function(jF, pF) {
          pF in FF || (FF[pF] = jF)
        })), FF
      }
      update_config(FF, jF, pF) {
        const HF = FF.persistence !== jF.persistence,
          oF = !((FF, jF) => {
            if (FF.length !== jF.length) return !1;
            const pF = [...FF].sort(),
              HF = [...jF].sort();
            return pF.every(((FF, jF) => FF === HF[jF]))
          })(FF.cookie_persisted_properties || [], jF.cookie_persisted_properties || []),
          vF = HF || oF,
          WF = FF.cookieWinsOnConflict !== jF.cookieWinsOnConflict,
          tF = FF.disable_persistence || !!pF,
          KF = !!this._disabled && !tF;
        tF || this._syncCookieProperties(jF, KF), this._config = FF, !tF && (HF || oF || WF) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(Do(Do({}, FF), {}, {
          cookie_persisted_properties: jF.cookie_persisted_properties
        }), KF));
        const zF = vF || WF ? this._buildStorage(FF) : this.Es;
        this._truncateExistingPersonInfoForCookie();
        const CF = this._resolveSplitStorage(FF),
          qF = vF || CF !== this._splitStorage,
          gF = !tF && (qF || FF.cross_subdomain_cookie !== this._cross_subdomain || FF.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(KF);
        this._storageMigrationInProgress = qF;
        try {
          if (this._default_expiry = this._expire_days = FF.cookie_expiration, this.set_disabled(tF), this.set_cross_subdomain(FF.cross_subdomain_cookie), this.set_secure(FF.secure_cookie), qF) {
            const FF = this.props;
            this.clear(), this.Es = zF, this._splitStorage = CF, this.props = FF, this.save()
          } else WF && (this.Es = zF, tF || (delete this._slotState[Cz], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, gF && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const FF = this.props[Oj];
        if (!this._storesIdentityInCookie || !hp(FF) || "string" != typeof FF.r) return;
        const jF = zz(FF.r),
          pF = "string" == typeof FF.u ? zz(FF.u) : FF.u;
        jF === FF.r && pF === FF.u || this._setProp(Oj, Do(Do({}, FF), {}, {
          r: jF,
          u: pF
        }))
      }
      set_disabled(FF) {
        this._disabled = FF, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(FF) {
        FF !== this._cross_subdomain && (this._cross_subdomain = FF, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(FF) {
        FF !== this._secure && (this._secure = FF, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(FF, jF) {
        const pF = this.props.__timers || {};
        pF[FF] = jF, this._setProp(xF, pF), this.save()
      }
      remove_event_timer(FF) {
        const jF = this.props.__timers || {},
          pF = jF[FF];
        return Op(pF) || (delete jF[FF], this._setProp(xF, jF), this.save()), pF
      }
      get_property(FF) {
        return this.props[FF]
      }
      set_property(FF, jF) {
        this._setProp(FF, jF), this.save()
      }
      _setProp(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var HF;
        const oF = this.props[FF];
        this.props[FF] = jF, pF && ("distinct_id" !== FF && "$user_state" !== FF || oF === jF || (this._localIdentityChangePending = !0), lz(FF) && !sz(oF, jF) && this._metaIdentifierChangePending.add(FF), this._markPendingCrossTabFeatureFlagChanges(FF, oF, jF), (null === (HF = aK(FF)) || void 0 === HF ? void 0 : HF.volatile) || this._markGroupDirty(FF))
      }
      _deleteProp(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[FF], jF && (gz(FF) && this._setCrossTabFeatureFlagChangesPending(FF, !0), lz(FF) && this._metaIdentifierChangePending.add(FF), this._markGroupDirty(FF))
      }
      _markGroupDirty(FF) {
        var jF;
        const pF = null === (jF = aK(FF)) || void 0 === jF ? void 0 : jF.storageGroup;
        pF && (this._slotWriteState(pF).Pl = !0)
      }
      _slotWriteState(FF) {
        return this._slotState[FF] || (this._slotState[FF] = {})
      }
    };
    const Rz = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      Dz = "events",
      hz = "cancelEvents",
      bz = "popover",
      Oz = "api",
      Yz = "widget",
      Xz = "survey shown",
      Qz = "survey dismissed",
      mz = "survey sent",
      Iz = "$survey_id",
      Mz = "$survey_iteration",
      Tz = "$survey_last_seen_date",
      Lz = "popover",
      xz = "inline";

    function fz(FF) {
      let jF = !0;
      return {
        dispose() {
          if (jF) {
            jF = !1;
            const pF = FF();
            pF && Dp(pF.then) && pF.then(void 0, (() => {}))
          }
        }
      }
    }
    const az = "product tour shown",
      Vz = "$product_tour_last_seen_date",
      Ez = "$product_tour_type",
      dz = BW("[RateLimiter]");
    var nz = class {
      constructor(FF) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = FF => {
          const jF = FF.text;
          if (jF && jF.length) try {
            (JSON.parse(jF).quota_limited || []).forEach((FF => {
              dz.info(`${FF||"events"} is quota limited.`), this.serverLimits[FF] = (new Date).getTime() + 6e4
            }))
          } catch (FF) {
            return void dz.warn(`could not rate limit - continuing. Error: "${null==FF?void 0:FF.message}"`, {
              text: jF
            })
          }
        }, this.instance = FF, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var FF;
        return (null === (FF = this.instance.config.rate_limiting) || void 0 === FF ? void 0 : FF.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var FF;
        return Math.max((null === (FF = this.instance.config.rate_limiting) || void 0 === FF ? void 0 : FF.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var jF, pF, HF;
        const {
          captureEventsBurstLimit: oF,
          captureEventsPerSecond: vF
        } = this, WF = (new Date).getTime(), tF = null !== (jF = null === (pF = this.instance.persistence) || void 0 === pF ? void 0 : pF.get_property("$capture_rate_limit")) && void 0 !== jF ? jF : {
          tokens: oF,
          last: WF
        };
        tF.tokens += (WF - tF.last) / 1e3 * vF, tF.last = WF, tF.tokens > oF && (tF.tokens = oF);
        const KF = 1 > tF.tokens;
        if (KF || FF || (tF.tokens = Math.max(0, tF.tokens - 1)), KF && !FF) {
          const FF = (Ip(tF.dropped) ? tF.dropped : 0) + 1;
          tF.dropped = FF, !this.lastEventRateLimited && this._captureWarning(FF) && (tF.dropped = 0)
        }
        return this.lastEventRateLimited = KF, null === (HF = this.instance.persistence) || void 0 === HF || HF.set_property("$capture_rate_limit", tF), {
          isRateLimited: KF,
          remainingTokens: tF.tokens
        }
      }
      _isPropertyAllowed(FF) {
        const jF = this.instance.config.property_denylist;
        return !Rp(jF) || !jF.includes(FF)
      }
      _triggeringPage() {
        var FF;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Fp ? void 0 : Fp.pathname)) return `${null!==(FF=Fp.origin)&&void 0!==FF?FF:""}${Fp.pathname}`
      }
      _captureWarning(FF) {
        var jF, pF;
        const {
          captureEventsBurstLimit: HF,
          captureEventsPerSecond: oF
        } = this, vF = this._triggeringPage(), WF = this._isPropertyAllowed("$session_id") ? null === (jF = (pF = this.instance).get_session_id) || void 0 === jF ? void 0 : jF.call(pF) : void 0, tF = [`${FF} event(s) dropped since the last warning`, vF ? `triggered on ${vF}` : void 0, WF ? `session ${WF}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${tF}. Config is set to ${oF} events per second and ${HF} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(FF) {
        const jF = this.serverLimits[FF || "events"] || !1;
        return !1 !== jF && (new Date).getTime() < jF
      }
    };
    const Bz = BW("[RemoteConfig]");
    var Az = class {
      constructor(FF) {
        this._instance = FF
      }
      get remoteConfig() {
        var FF;
        return null === (FF = tp._POSTHOG_REMOTE_CONFIG) || void 0 === FF || null === (FF = FF[this._instance.config.token]) || void 0 === FF ? void 0 : FF.config
      }
      _loadRemoteConfigJs(FF) {
        var jF, pF, HF;
        (null === (jF = tp.__PosthogExtensions__) || void 0 === jF ? void 0 : jF.loadExternalDependency) ? null === (pF = tp.__PosthogExtensions__) || void 0 === pF || null === (HF = pF.loadExternalDependency) || void 0 === HF || HF.call(pF, this._instance, "remote-config", (() => FF(this.remoteConfig))): FF()
      }
      _loadRemoteConfigJSON(FF) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: FF
        })
      }
      load() {
        try {
          if (this.remoteConfig) return Bz.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Bz.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((FF => {
            if (!FF) return Bz.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((FF => {
              this._onRemoteConfig(FF.json, FF)
            }));
            this._onRemoteConfig(FF)
          }))
        } catch (HF) {
          Bz.error("Error loading remote config", HF), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(FF, jF) {
        !FF && jF && (0 === jF.statusCode ? jF.error || Bz.warn("Failed to fetch remote config from PostHog.") : Bz.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(FF ? {
            ok: !0,
            config: FF
          } : {
            ok: !1
          })
        } catch (FF) {
          Bz.error("Error applying remote config", FF)
        }
        if (!1 !== (null == FF ? void 0 : FF.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var pF;
          null === (pF = this._instance.featureFlags) || void 0 === pF || pF.ensureFlagsLoaded()
        } catch (FF) {
          Bz.error("Error loading feature flags", FF)
        }
      }
    };
    var Uz = Uint8Array,
      ez = Uint16Array,
      Gz = Uint32Array,
      Sz = new Uz([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      wz = new Uz([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      cz = new Uz([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      uz = function(FF, jF) {
        for (var pF = new ez(31), HF = 0; 31 > HF; ++HF) pF[HF] = jF += 1 << FF[HF - 1];
        var oF = new Gz(pF[30]);
        for (HF = 1; 30 > HF; ++HF)
          for (var vF = pF[HF]; pF[HF + 1] > vF; ++vF) oF[vF] = vF - pF[HF] << 5 | HF;
        return [pF, oF]
      },
      rz = uz(Sz, 2),
      kz = rz[1];
    rz[0][28] = 258, kz[258] = 28;
    for (var Pz = uz(wz, 0)[1], Nz = new ez(32768), FC = 0; 32768 > FC; ++FC) {
      var jC = (43690 & FC) >>> 1 | (21845 & FC) << 1;
      Nz[FC] = ((65280 & (jC = (61680 & (jC = (52428 & jC) >>> 2 | (13107 & jC) << 2)) >>> 4 | (3855 & jC) << 4)) >>> 8 | (255 & jC) << 8) >>> 1
    }
    var pC = function(FF, jF, pF) {
        for (var HF = FF.length, oF = 0, vF = new ez(jF); HF > oF; ++oF) ++vF[FF[oF] - 1];
        var WF, tF = new ez(jF);
        for (oF = 0; jF > oF; ++oF) tF[oF] = tF[oF - 1] + vF[oF - 1] << 1;
        if (pF) {
          WF = new ez(1 << jF);
          var KF = 15 - jF;
          for (oF = 0; HF > oF; ++oF)
            if (FF[oF])
              for (var zF = oF << 4 | FF[oF], CF = jF - FF[oF], qF = tF[FF[oF] - 1]++ << CF, gF = qF | (1 << CF) - 1; gF >= qF; ++qF) WF[Nz[qF] >>> KF] = zF
        } else
          for (WF = new ez(HF), oF = 0; HF > oF; ++oF) WF[oF] = Nz[tF[FF[oF] - 1]++] >>> 15 - FF[oF];
        return WF
      },
      HC = new Uz(288);
    for (FC = 0; 144 > FC; ++FC) HC[FC] = 8;
    for (FC = 144; 256 > FC; ++FC) HC[FC] = 9;
    for (FC = 256; 280 > FC; ++FC) HC[FC] = 7;
    for (FC = 280; 288 > FC; ++FC) HC[FC] = 8;
    var oC = new Uz(32);
    for (FC = 0; 32 > FC; ++FC) oC[FC] = 5;
    var vC = pC(HC, 9, 0),
      WC = pC(oC, 5, 0),
      tC = function(FF) {
        return (FF / 8 | 0) + (7 & FF && 1)
      },
      KC = function(FF, jF, pF) {
        (null == jF || 0 > jF) && (jF = 0), (null == pF || pF > FF.length) && (pF = FF.length);
        var HF = new(FF instanceof ez ? ez : FF instanceof Gz ? Gz : Uz)(pF - jF);
        return HF.set(FF.subarray(jF, pF)), HF
      },
      zC = function(FF, jF, pF) {
        var HF = jF / 8 | 0;
        FF[HF] |= pF <<= 7 & jF, FF[HF + 1] |= pF >>> 8
      },
      CC = function(FF, jF, pF) {
        var HF = jF / 8 | 0;
        FF[HF] |= pF <<= 7 & jF, FF[HF + 1] |= pF >>> 8, FF[HF + 2] |= pF >>> 16
      },
      qC = function(FF, jF) {
        for (var pF = [], HF = 0; FF.length > HF; ++HF) FF[HF] && pF.push({
          s: HF,
          f: FF[HF]
        });
        var oF = pF.length,
          vF = pF.slice();
        if (!oF) return [new Uz(0), 0];
        if (1 == oF) {
          var WF = new Uz(pF[0].s + 1);
          return WF[pF[0].s] = 1, [WF, 1]
        }
        pF.sort((function(FF, jF) {
          return FF.f - jF.f
        })), pF.push({
          s: -1,
          f: 25001
        });
        var tF = pF[0],
          KF = pF[1],
          zF = 0,
          CF = 1,
          qF = 2;
        for (pF[0] = {
            s: -1,
            f: tF.f + KF.f,
            l: tF,
            r: KF
          }; CF != oF - 1;) tF = pF[pF[qF].f > pF[zF].f ? zF++ : qF++], KF = pF[zF != CF && pF[qF].f > pF[zF].f ? zF++ : qF++], pF[CF++] = {
          s: -1,
          f: tF.f + KF.f,
          l: tF,
          r: KF
        };
        var gF = vF[0].s;
        for (HF = 1; oF > HF; ++HF) vF[HF].s > gF && (gF = vF[HF].s);
        var iF = new ez(gF + 1),
          lF = gC(pF[CF - 1], iF, 0);
        if (lF > jF) {
          HF = 0;
          var sF = 0,
            ZF = lF - jF,
            yF = 1 << ZF;
          for (vF.sort((function(FF, jF) {
              return iF[jF.s] - iF[FF.s] || FF.f - jF.f
            })); oF > HF; ++HF) {
            var JF = vF[HF].s;
            if (jF >= iF[JF]) break;
            sF += yF - (1 << lF - iF[JF]), iF[JF] = jF
          }
          for (sF >>>= ZF; sF > 0;) {
            var RF = vF[HF].s;
            jF > iF[RF] ? sF -= 1 << jF - iF[RF]++ - 1 : ++HF
          }
          for (; HF >= 0 && sF; --HF) {
            var DF = vF[HF].s;
            iF[DF] == jF && (--iF[DF], ++sF)
          }
          lF = jF
        }
        return [new Uz(iF), lF]
      },
      gC = function(FF, jF, pF) {
        return -1 == FF.s ? Math.max(gC(FF.l, jF, pF + 1), gC(FF.r, jF, pF + 1)) : jF[FF.s] = pF
      },
      iC = function(FF) {
        for (var jF = FF.length; jF && !FF[--jF];);
        for (var pF = new ez(++jF), HF = 0, oF = FF[0], vF = 1, WF = function(FF) {
            pF[HF++] = FF
          }, tF = 1; jF >= tF; ++tF)
          if (FF[tF] == oF && tF != jF) ++vF;
          else {
            if (!oF && vF > 2) {
              for (; vF > 138; vF -= 138) WF(32754);
              vF > 2 && (WF(vF > 10 ? vF - 11 << 5 | 28690 : vF - 3 << 5 | 12305), vF = 0)
            } else if (vF > 3) {
              for (WF(oF), --vF; vF > 6; vF -= 6) WF(8304);
              vF > 2 && (WF(vF - 3 << 5 | 8208), vF = 0)
            }
            for (; vF--;) WF(oF);
            vF = 1, oF = FF[tF]
          } return [pF.subarray(0, HF), jF]
      },
      lC = function(FF, jF) {
        for (var pF = 0, HF = 0; jF.length > HF; ++HF) pF += FF[HF] * jF[HF];
        return pF
      },
      sC = function(FF, jF, pF) {
        var HF = pF.length,
          oF = tC(jF + 2);
        FF[oF] = 255 & HF, FF[oF + 1] = HF >>> 8, FF[oF + 2] = 255 ^ FF[oF], FF[oF + 3] = 255 ^ FF[oF + 1];
        for (var vF = 0; HF > vF; ++vF) FF[oF + vF + 4] = pF[vF];
        return 8 * (oF + 4 + HF)
      },
      ZC = function(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
        zC(jF, CF++, pF), ++oF[256];
        for (var qF = qC(oF, 15), gF = qF[0], iF = qF[1], lF = qC(vF, 15), sF = lF[0], ZF = lF[1], yF = iC(gF), JF = yF[0], RF = yF[1], DF = iC(sF), hF = DF[0], bF = DF[1], OF = new ez(19), YF = 0; JF.length > YF; ++YF) OF[31 & JF[YF]]++;
        for (YF = 0; hF.length > YF; ++YF) OF[31 & hF[YF]]++;
        for (var XF = qC(OF, 7), QF = XF[0], mF = XF[1], IF = 19; IF > 4 && !QF[cz[IF - 1]]; --IF);
        var MF, TF, LF, xF, fF = zF + 5 << 3,
          aF = lC(oF, HC) + lC(vF, oC) + WF,
          VF = lC(oF, gF) + lC(vF, sF) + WF + 14 + 3 * IF + lC(OF, QF) + (2 * OF[16] + 3 * OF[17] + 7 * OF[18]);
        if (aF >= fF && VF >= fF) return sC(jF, CF, FF.subarray(KF, KF + zF));
        if (zC(jF, CF, 1 + (aF > VF)), CF += 2, aF > VF) {
          MF = pC(gF, iF, 0), TF = gF, LF = pC(sF, ZF, 0), xF = sF;
          var EF = pC(QF, mF, 0);
          for (zC(jF, CF, RF - 257), zC(jF, CF + 5, bF - 1), zC(jF, CF + 10, IF - 4), CF += 14, YF = 0; IF > YF; ++YF) zC(jF, CF + 3 * YF, QF[cz[YF]]);
          CF += 3 * IF;
          for (var dF = [JF, hF], nF = 0; 2 > nF; ++nF) {
            var BF = dF[nF];
            for (YF = 0; BF.length > YF; ++YF) zC(jF, CF, EF[AF = 31 & BF[YF]]), CF += QF[AF], AF > 15 && (zC(jF, CF, BF[YF] >>> 5 & 127), CF += BF[YF] >>> 12)
          }
        } else MF = vC, TF = HC, LF = WC, xF = oC;
        for (YF = 0; tF > YF; ++YF)
          if (HF[YF] > 255) {
            var AF;
            CC(jF, CF, MF[257 + (AF = HF[YF] >>> 18 & 31)]), CF += TF[AF + 257], AF > 7 && (zC(jF, CF, HF[YF] >>> 23 & 31), CF += Sz[AF]);
            var UF = 31 & HF[YF];
            CC(jF, CF, LF[UF]), CF += xF[UF], UF > 3 && (CC(jF, CF, HF[YF] >>> 5 & 8191), CF += wz[UF])
          } else CC(jF, CF, MF[HF[YF]]), CF += TF[HF[YF]];
        return CC(jF, CF, MF[256]), CF + TF[256]
      },
      yC = new Gz([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      JC = (new Uz(0), function() {
        for (var FF = new Gz(256), jF = 0; 256 > jF; ++jF) {
          for (var pF = jF, HF = 9; --HF;) pF = (1 & pF && 3988292384) ^ pF >>> 1;
          FF[jF] = pF
        }
        return FF
      }()),
      RC = function(FF, jF, pF) {
        for (; pF; ++jF) FF[jF] = pF, pF >>>= 8
      };
    const DC = !!pp || !!jp,
      hC = new WeakMap,
      bC = "text/plain";
    let OC = 0,
      YC = !1;
    const XC = (FF, jF) => {
        const [pF, HF] = FF.split("#"), [oF, vF] = pF.split("?");
        if (!vF) return FF;
        const WF = vF.split("&").filter((FF => FF.split("=")[0] !== jF)).join("&");
        return `${oF}${WF?`?${WF}`:""}${HF?`#${HF}`:""}`
      },
      QC = function(FF, jF) {
        let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var HF;
        const [oF, vF] = FF.split("?"), WF = Do({}, jF), tF = null !== (HF = null == vF ? void 0 : vF.split("&").map((FF => {
          var jF;
          const [HF, oF] = FF.split("="), vF = pF && null !== (jF = WF[HF]) && void 0 !== jF ? jF : oF;
          return delete WF[HF], `${HF}=${vF}`
        }))) && void 0 !== HF ? HF : [], KF = function(FF) {
          let jF, pF, HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const oF = [];
          return UW(FF, (function(FF, HF) {
            Op(FF) || Op(HF) || "undefined" === HF || (jF = encodeURIComponent((FF => FF instanceof File)(FF) ? FF.name : FF.toString()), pF = encodeURIComponent(HF), oF[oF.length] = pF + "=" + jF)
          })), oF.join(HF)
        }(WF);
        return KF && tF.push(KF), tF.length > 0 ? `${oF}?${tF.join("&")}` : oF
      },
      mC = FF => {
        if (FF._encodedBody) return FF._encodedBody;
        const {
          data: jF,
          compression: pF
        } = FF;
        if (!jF) return;
        if (pF === Rz.GZipJS) {
          const FF = function(FF, jF) {
            void 0 === jF && (jF = {});
            var pF = function() {
                var FF = 4294967295;
                return {
                  p(jF) {
                    for (var pF = FF, HF = 0; jF.length > HF; ++HF) pF = JC[255 & pF ^ jF[HF]] ^ pF >>> 8;
                    FF = pF
                  },
                  d: () => 4294967295 ^ FF
                }
              }(),
              HF = FF.length;
            pF.p(FF);
            var oF, vF, WF, tF, KF = (tF = 10 + ((oF = jF).filename && oF.filename.length + 1 || 0), function(FF, jF, pF, HF, oF, vF) {
                var WF = FF.length,
                  tF = new Uz(HF + WF + 5 * (1 + Math.floor(WF / 7e3)) + 8),
                  KF = tF.subarray(HF, tF.length - 8),
                  zF = 0;
                if (!jF || 8 > WF)
                  for (var CF = 0; WF >= CF; CF += 65535) {
                    var qF = CF + 65535;
                    WF > qF ? zF = sC(KF, zF, FF.subarray(CF, qF)) : (KF[CF] = vF, zF = sC(KF, zF, FF.subarray(CF, WF)))
                  } else {
                    for (var gF = yC[jF - 1], iF = gF >>> 13, lF = 8191 & gF, sF = (1 << pF) - 1, ZF = new ez(32768), yF = new ez(sF + 1), JF = Math.ceil(pF / 3), RF = 2 * JF, DF = function(jF) {
                        return (FF[jF] ^ FF[jF + 1] << JF ^ FF[jF + 2] << RF) & sF
                      }, hF = new Gz(25e3), bF = new ez(288), OF = new ez(32), YF = 0, XF = 0, QF = (CF = 0, 0), mF = 0, IF = 0; WF > CF; ++CF) {
                      var MF = DF(CF),
                        TF = 32767 & CF,
                        LF = yF[MF];
                      if (ZF[TF] = LF, yF[MF] = TF, CF >= mF) {
                        var xF = WF - CF;
                        if ((YF > 7e3 || QF > 24576) && xF > 423) {
                          zF = ZC(FF, KF, 0, hF, bF, OF, XF, QF, IF, CF - IF, zF), QF = YF = XF = 0, IF = CF;
                          for (var fF = 0; 286 > fF; ++fF) bF[fF] = 0;
                          for (fF = 0; 30 > fF; ++fF) OF[fF] = 0
                        }
                        var aF = 2,
                          VF = 0,
                          EF = lF,
                          dF = TF - LF & 32767;
                        if (xF > 2 && MF == DF(CF - dF))
                          for (var nF = Math.min(iF, xF) - 1, BF = Math.min(32767, CF), AF = Math.min(258, xF); BF >= dF && --EF && TF != LF;) {
                            if (FF[CF + aF] == FF[CF + aF - dF]) {
                              for (var UF = 0; AF > UF && FF[CF + UF] == FF[CF + UF - dF]; ++UF);
                              if (UF > aF) {
                                if (aF = UF, VF = dF, UF > nF) break;
                                var eF = Math.min(dF, UF - 2),
                                  GF = 0;
                                for (fF = 0; eF > fF; ++fF) {
                                  var SF = CF - dF + fF + 32768 & 32767,
                                    wF = SF - ZF[SF] + 32768 & 32767;
                                  wF > GF && (GF = wF, LF = SF)
                                }
                              }
                            }
                            dF += (TF = LF) - (LF = ZF[TF]) + 32768 & 32767
                          }
                        if (VF) {
                          hF[QF++] = 268435456 | kz[aF] << 18 | Pz[VF];
                          var cF = 31 & kz[aF],
                            uF = 31 & Pz[VF];
                          XF += Sz[cF] + wz[uF], ++bF[257 + cF], ++OF[uF], mF = CF + aF, ++YF
                        } else hF[QF++] = FF[CF], ++bF[FF[CF]]
                      }
                    }
                    zF = ZC(FF, KF, vF, hF, bF, OF, XF, QF, IF, CF - IF, zF)
                  }
                return KC(tF, 0, HF + tC(zF) + 8)
              }(vF = FF, null == (WF = jF).level ? 6 : WF.level, null == WF.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(vF.length)))) : 12 + WF.mem, tF, 0, !0)),
              zF = KF.length;
            return function(FF, jF) {
              var pF = jF.filename;
              if (FF[0] = 31, FF[1] = 139, FF[2] = 8, FF[8] = 2 > jF.level ? 4 : 9 == jF.level ? 2 : 0, FF[9] = 3, 0 != jF.mtime && RC(FF, 4, Math.floor(new Date(jF.mtime || Date.now()) / 1e3)), pF) {
                FF[3] = 8;
                for (var HF = 0; pF.length >= HF; ++HF) FF[HF + 10] = pF.charCodeAt(HF)
              }
            }(KF, jF), RC(KF, zF - 8, pF.d()), RC(KF, zF - 4, HF), KF
          }(function(FF) {
            var jF = FF.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(FF);
            for (var pF = new Uz(FF.length + (FF.length >>> 1)), HF = 0, oF = function(FF) {
                pF[HF++] = FF
              }, vF = 0; jF > vF; ++vF) {
              if (HF + 5 > pF.length) {
                var WF = new Uz(HF + 8 + (jF - vF << 1));
                WF.set(pF), pF = WF
              }
              var tF = FF.charCodeAt(vF);
              128 > tF ? oF(tF) : 2048 > tF ? (oF(192 | tF >>> 6), oF(128 | 63 & tF)) : tF > 55295 && 57344 > tF ? (oF(240 | (tF = 65536 + (1047552 & tF) | 1023 & FF.charCodeAt(++vF)) >>> 18), oF(128 | tF >>> 12 & 63), oF(128 | tF >>> 6 & 63), oF(128 | 63 & tF)) : (oF(224 | tF >>> 12), oF(128 | tF >>> 6 & 63), oF(128 | 63 & tF))
            }
            return KC(pF, 0, HF)
          }(BK(jF)), {
            mtime: 0
          });
          return {
            contentType: bC,
            body: FF.buffer.slice(FF.byteOffset, FF.byteOffset + FF.byteLength),
            estimatedSize: FF.byteLength
          }
        }
        if (pF === Rz.Base64) {
          const FF = function(FF) {
              return FF ? btoa(encodeURIComponent(FF).replace(/%([0-9A-F]{2})/g, ((FF, jF) => String.fromCharCode(parseInt(jF, 16))))) : FF
            }(BK(jF)),
            pF = (FF => "data=" + encodeURIComponent("string" == typeof FF ? FF : BK(FF)))(FF);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: pF,
            estimatedSize: new Blob([pF]).size
          }
        }
        const HF = BK(jF);
        return {
          contentType: "application/json",
          body: HF,
          estimatedSize: new Blob([HF]).size
        }
      },
      IC = FF => {
        const jF = () => "sendBeacon" === FF.transport ? {
          url: QC(FF.url, {
            compression: Rz.Base64
          }),
          encodedBody: mC(Do(Do({}, FF), {}, {
            compression: Rz.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: XC(FF.url, "compression"),
          encodedBody: mC(Do(Do({}, FF), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let pF;
        try {
          pF = mC(FF)
        } catch (pF) {
          if (hv(FF.compression, UK(FF.url, "compression"))) return nW.error("Failed to gzip request body, sending uncompressed payload", pF), jF();
          throw pF
        }
        return pF && hv(FF.compression, UK(FF.url, "compression")) && !((HF = pF.body) instanceof ArrayBuffer ? Dv(new Uint8Array(HF)) : ArrayBuffer.isView(HF) && Dv(new Uint8Array(HF.buffer, HF.byteOffset, HF.byteLength))) ? (YC = !0, jF()) : {
          url: FF.url,
          encodedBody: pF
        };
        var HF
      },
      MC = FF => {
        try {
          return IC(FF)
        } catch (vF) {
          var jF;
          return nW.error(vF), void(null === (jF = FF.callback) || void 0 === jF || jF.call(FF, {
            statusCode: 0,
            error: vF
          }))
        }
      },
      TC = function() {
        var FF = ep((function*(FF) {
          const jF = yield function(FF) {
            return mv.apply(this, arguments)
          }(BK(FF.data), vF.DEBUG, {
            rethrow: !0
          });
          if (!jF) return FF;
          const pF = yield jF.arrayBuffer();
          return Do(Do({}, FF), {}, {
            _encodedBody: {
              contentType: bC,
              body: pF,
              estimatedSize: pF.byteLength
            }
          })
        }));
        return function(jF) {
          return FF.apply(this, arguments)
        }
      }(),
      LC = /Failed to fetch|NetworkError|Load failed/i,
      xC = FF => "TypeError" === (null == FF ? void 0 : FF.name) && LC.test((null == FF ? void 0 : FF.message) || ""),
      fC = FF => {
        try {
          const jF = function(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof FF || !FF) return;
            const pF = FF.trim(),
              HF = /^\d+\s*,/.test(pF) ? pF.slice(0, pF.indexOf(",")).trim() : pF;
            if (/^\d+$/.test(HF)) {
              const FF = 1e3 * Math.min(Number(HF), 300);
              return FF > 0 ? FF : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(HF)) return;
            const oF = /^\w{3} \w{3} /.test(HF) ? HF + " GMT" : HF,
              vF = Date.parse(oF) - jF;
            return Number.isFinite(vF) && vF > 0 ? Math.min(vF, Wo) : void 0
          }(FF());
          return Op(jF) ? void 0 : Math.min(jF, 3e4)
        } catch (FF) {
          return
        }
      },
      aC = FF => {
        const jF = MC(FF);
        if (!jF) return;
        const pF = new pp;
        hC.set(pF, !0);
        const {
          url: HF,
          encodedBody: oF
        } = jF;
        pF.open(FF.method || "GET", HF, !0);
        const {
          contentType: vF,
          body: WF
        } = null != oF ? oF : {};
        UW(FF.headers, (function(FF, jF) {
          pF.setRequestHeader(jF, FF)
        })), vF && pF.setRequestHeader("Content-Type", vF), FF.timeout && (pF.timeout = FF.timeout), pF.onreadystatechange = () => {
          if (4 === pF.readyState) {
            var jF;
            const HF = {
              statusCode: pF.status,
              text: pF.responseText
            };
            if (200 === pF.status) try {
              HF.json = JSON.parse(pF.responseText)
            } catch (FF) {}
            null === (jF = FF.callback) || void 0 === jF || jF.call(FF, HF, fC((() => pF.getResponseHeader("Retry-After"))))
          }
        }, pF.send(WF)
      },
      VC = FF => {
        const jF = MC(FF);
        if (!jF) return;
        const {
          url: pF,
          encodedBody: HF
        } = jF, {
          contentType: oF,
          body: vF,
          estimatedSize: WF
        } = null != HF ? HF : {}, tF = new Headers;
        UW(FF.headers, (function(FF, jF) {
          tF.append(jF, FF)
        })), oF && tF.append("Content-Type", oF);
        let KF = null,
          zF = !1;
        if (Hp) {
          const jF = new Hp;
          KF = {
            signal: jF.signal,
            timeout: setTimeout((() => {
              zF = !0;
              try {
                jF.abort(Co("AbortError", "PostHog request timed out" + ((pF = FF.timeout) ? ` after ${pF}ms` : "")))
              } catch (FF) {
                qF(FF)
              }
              var pF
            }), FF.timeout)
          }
        }
        let CF = !1;
        const qF = jF => {
          var pF;
          CF || (CF = !0, zF && "AbortError" === (null == jF ? void 0 : jF.name) || xC(jF) ? nW.warn(jF) : nW.error(jF), null === (pF = FF.callback) || void 0 === pF || pF.call(FF, {
            statusCode: 0,
            error: jF
          }))
        };
        let gF = 0;
        const iF = () => {
          OC -= gF, gF = 0, KF && clearTimeout(KF.timeout)
        };
        try {
          const jF = Do({
              method: (null == FF ? void 0 : FF.method) || "GET",
              headers: tF,
              referrerPolicy: "strict-origin",
              body: vF,
              signal: null == KF ? void 0 : KF.signal
            }, FF.fetchOptions),
            HF = null != WF ? WF : Op(vF) ? 0 : void 0;
          jF.keepalive = "POST" === jF.method && !FF._keepaliveDisabled && !1 !== jF.keepalive && jF.body === vF && !Op(HF) && HF >= 0 && 52428.8 > OC + HF, jF.keepalive && (gF = HF, OC += gF), jp(pF, jF).then((jF => jF.text().then((pF => {
            var HF;
            if (CF) return;
            const oF = {
              statusCode: jF.status,
              text: pF
            };
            if (200 === jF.status) try {
              oF.json = JSON.parse(pF)
            } catch (FF) {
              nW.error(FF)
            }
            CF = !0, iF(), null === (HF = FF.callback) || void 0 === HF || HF.call(FF, oF, fC((() => jF.headers.get("Retry-After"))))
          })))).catch((FF => {
            iF(), qF(FF)
          })).finally(iF)
        } catch (FF) {
          iF(), qF(FF)
        }
      },
      EC = FF => {
        try {
          var jF;
          const {
            url: pF,
            encodedBody: HF
          } = IC(FF), {
            contentType: oF,
            body: vF,
            estimatedSize: WF
          } = null != HF ? HF : {};
          if (!vF) return;
          const tF = vF instanceof Blob ? vF : new Blob([vF], {
            type: oF
          });
          if (Pj.sendBeacon(pF, tF)) return;
          const KF = Rp(FF.data) ? FF.data : null === (jF = FF.data) || void 0 === jF ? void 0 : jF.batch;
          if (Rp(KF) && KF.length > 1 && (null != WF ? WF : 0) > 16384) {
            const jF = Math.ceil(KF.length / 2),
              pF = jF => Rp(FF.data) ? jF : Do(Do({}, FF.data), {}, {
                batch: jF
              });
            return EC(Do(Do({}, FF), {}, {
              data: pF(KF.slice(0, jF))
            })), void EC(Do(Do({}, FF), {}, {
              data: pF(KF.slice(jF))
            }))
          }
          nW.warn(`Beacon of ~${null!=WF?WF:0} bytes was rejected by the browser, falling back to ${jp?"fetch":"XHR"}`), jp ? VC(Do(Do({}, FF), {}, {
            _keepaliveDisabled: !0
          })) : aC(FF)
        } catch (FF) {
          nW.warn("Beacon send failed", FF)
        }
      },
      dC = (FF, jF, pF, HF) => {
        const oF = "query" === HF ? "POST" === jF ? "sent_at" : "_" : void 0;
        return QC(pF === Rz.GZipJS ? XC(FF, "compression") : FF, Do(Do({}, oF ? {
          [oF]: Date.now().toString()
        } : {}), pF === Rz.GZipJS ? {} : {
          compression: pF
        }))
      },
      nC = (() => {
        const FF = [];
        return jp && FF.push({
          transport: "fetch",
          method: VC
        }), pp && FF.push({
          transport: "XHR",
          method: aC
        }), (null == Pj ? void 0 : Pj.sendBeacon) && FF.push({
          transport: "sendBeacon",
          method: EC
        }), FF
      })();
    let BC = !DC && -1 === (null == vp ? void 0 : vp.indexOf("MSIE")) && -1 === (null == vp ? void 0 : vp.indexOf("Mozilla"));

    function AC(FF, jF, pF) {
      var HF, oF, vF;
      pF && (jF = Do(Do({}, jF), {}, {
        callback: FF => pF(FF)
      })), FF.__loaded ? BC ? FF.__request_queue.push(jF) : FF.rateLimiter.isServerRateLimited(jF.batchKey) ? jF.fireCallbackOnDrop && (null === (oF = jF.callback) || void 0 === oF || oF.call(jF, {
        statusCode: 429
      })) : (jF.transport = jF.transport || FF.config.api_transport, jF.headers = Do(Do({}, FF.config.request_headers), jF.headers), jF.compression = "best-available" === jF.compression ? null !== (HF = FF.compression) && void 0 !== HF ? HF : jF.compressionFallback : jF.compression, (Op(FF.config.disable_beacon) ? FF.config.__preview_disable_beacon : FF.config.disable_beacon) && (jF.disableTransport = ["sendBeacon"]), jF.fetchOptions = jF.fetchOptions || FF.config.fetch_options, ((FF, jF) => {
        var pF, HF, oF;
        const vF = Do(Do({}, FF), {}, {
          callback: null != jF ? jF : jF => {
            var pF;
            return null === (pF = FF.callback) || void 0 === pF ? void 0 : pF.call(FF, jF)
          }
        });
        vF.timeout = vF.timeout || 6e4;
        const WF = null !== (pF = vF.transport) && void 0 !== pF ? pF : "fetch";
        "sendBeacon" === WF && Op(vF.compression) && vF.data && (vF.compression = Rz.Base64), "POST" === vF.method && vF.data && ("capture-body" === vF.timestampMode ? vF.data = (FF => {
          var jF, pF;
          const HF = (Rp(FF) ? FF : [FF]).map((FF => Do(Do({}, FF), FF.timestamp instanceof Date && !isNaN(FF.timestamp.getTime()) ? {
              timestamp: FF.timestamp.toISOString()
            } : {}))),
            oF = HF[0];
          return {
            api_key: null !== (jF = null == oF || null === (pF = oF.properties) || void 0 === pF ? void 0 : pF.token) && void 0 !== jF ? jF : null == oF ? void 0 : oF.token,
            batch: HF,
            sent_at: (new Date).toISOString()
          }
        })(vF.data) : "body" === vF.timestampMode && (vF.data = function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Rp(FF) ? FF.map((FF => Do(Do({}, FF), {}, {
            sent_at: jF
          }))) : Do(Do({}, FF), {}, {
            sent_at: jF
          })
        }(vF.data))), vF.url = dC(vF.url, vF.method, vF.compression, vF.timestampMode);
        const tF = nC.filter((FF => !vF.disableTransport || !FF.transport || !vF.disableTransport.includes(FF.transport))),
          KF = null !== (HF = null === (oF = function(FF, jF) {
            for (let pF = 0; FF.length > pF; pF++)
              if (jF(FF[pF])) return FF[pF]
          }(tF, (FF => FF.transport === WF))) || void 0 === oF ? void 0 : oF.method) && void 0 !== HF ? HF : tF[0].method;
        if (!KF) throw new Error("No available transport method");
        const zF = FF => {
          try {
            KF(FF)
          } catch (FF) {
            var jF;
            xC(FF) ? nW.warn(FF) : nW.error(FF), null === (jF = vF.callback) || void 0 === jF || jF.call(vF, {
              statusCode: 0,
              error: FF
            })
          }
        };
        "sendBeacon" !== WF && !vF.preferSyncCompression && vF.data && vF.compression === Rz.GZipJS && op && "undefined" != typeof Promise && !YC ? TC(vF).then((FF => {
          zF(FF)
        })).catch((jF => {
          if (bv(jF)) return YC = !0, void zF(Do(Do({}, vF), {}, {
            compression: void 0,
            url: dC(FF.url, FF.method, void 0, FF.timestampMode)
          }));
          (FF => {
            if (!FF || "object" != typeof FF) return !1;
            const jF = "name" in FF ? String(FF.name) : "";
            return bv(FF) || jF === Rv
          })(jF) && (YC = !0), zF(vF)
        })) : zF(vF)
      })(jF, ((HF, oF) => {
        var vF, WF, tF;
        FF.rateLimiter.checkForLimiting(HF), 400 > HF.statusCode || null === (vF = (WF = FF.config).on_request_error) || void 0 === vF || vF.call(WF, HF), pF ? pF(HF, oF) : null === (tF = jF.callback) || void 0 === tF || tF.call(jF, HF)
      }))) : jF.fireCallbackOnDrop && (null === (vF = jF.callback) || void 0 === vF || vF.call(jF, {
        statusCode: 0
      }))
    }
    var UC = class {
      constructor(FF, jF) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = cp((null == jF ? void 0 : jF.flush_interval_ms) || 3e3, 250, 5e3, nW.createLogger("flush interval"), 3e3), this._sendRequest = FF
      }
      enqueue(FF) {
        this._queue.push(FF), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const FF = this._queue.length > 0 ? this._formatQueue() : {},
          jF = Object.values(FF);
        [...jF.filter((FF => 0 === FF.url.indexOf("/e"))), ...jF.filter((FF => 0 !== FF.url.indexOf("/e")))].map((FF => {
          this._sendRequestSafely(Do(Do({}, FF), {}, {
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
          const FF = this._formatQueue();
          for (const jF in FF) this._sendRequestSafely(FF[jF])
        }
      }
      _sendRequestSafely(FF, jF) {
        try {
          this._sendRequest(FF, jF)
        } catch (FF) {
          nW.error(FF)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const FF = {},
          jF = {};
        UW(this._queue, (pF => {
          var HF;
          const oF = pF,
            vF = ((oF ? oF.batchKey : null) || oF.url) + (oF.batchGroup ? `:${oF.batchGroup}` : "");
          Op(FF[vF]) && (FF[vF] = Do(Do({}, oF), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), jF[vF] = []), null === (HF = FF[vF].data) || void 0 === HF || HF.push(oF.data), oF.callback && jF[vF].push(oF.callback)
        }));
        for (const pF in jF) {
          const HF = jF[pF];
          HF.length && (FF[pF].callback = FF => {
            for (const jF of HF) jF(FF)
          })
        }
        return this._queue = [], FF
      }
    };
    const eC = ["retriesPerformedSoFar"];
    var GC = class {
        constructor(FF) {
          this._instance = FF, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Op(rj) && "onLine" in rj.navigator) {
            if (this._areWeOnline = rj.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, kW(rj, "online", this._onlineListener), kW(rj, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(FF, jF) {
          let {
            retriesPerformedSoFar: pF
          } = FF, HF = Iv(FF, eC);
          Mp(pF) && (HF.url = QC(HF.url, {
            retry_count: pF
          })), AC(this._instance, jF ? Do(Do({}, HF), {}, {
            transport: jF
          }) : HF, ((FF, jF) => {
            var oF;
            if (200 !== FF.statusCode && (400 > FF.statusCode || FF.statusCode >= 500)) {
              if ((0 === FF.statusCode ? 3 : 10) > (null != pF ? pF : 0)) return void this._enqueue(Do({
                retriesPerformedSoFar: pF
              }, HF), jF);
              0 === FF.statusCode && nW.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=pF?pF:0} retries.`)
            }
            null === (oF = HF.callback) || void 0 === oF || oF.call(HF, FF)
          }))
        }
        _enqueue(FF, jF) {
          const pF = FF.retriesPerformedSoFar || 0;
          FF.retriesPerformedSoFar = pF + 1;
          const HF = Math.max(function(FF) {
              const jF = 3e3 * Math.pow(2, FF),
                pF = jF / 2,
                HF = Math.min(18e5, jF),
                oF = (Math.random() - .5) * (HF - pF);
              return Math.ceil(HF + oF)
            }(pF), null != jF ? jF : 0),
            oF = Date.now() + HF;
          this._queue.push({
            retryAt: oF,
            requestOptions: FF
          });
          let vF = `Enqueued failed request for retry in ${HF}`;
          navigator.onLine || (vF += " (Browser is offline)"), nW.warn(vF), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const FF = Date.now(),
            jF = [],
            pF = this._queue.filter((pF => FF > pF.retryAt || (jF.push(pF), !1)));
          if (this._queue = jF, pF.length > 0)
            for (const {
                requestOptions: HF
              }
              of pF) this.retriableRequest(HF)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Op(rj) || (this._onlineListener && (rj.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (rj.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: FF
            }
            of this._queue) try {
            this._instance._send_request(Do(Do({}, FF), {}, {
              callback: Rp(FF.data) ? void 0 : FF.callback,
              transport: "sendBeacon"
            }))
          } catch (HF) {
            nW.error(HF)
          }
          this._queue = []
        }
      },
      SC = class {
        constructor(FF) {
          this._instance = FF, this._updateScrollData = () => {
            var FF, jF, pF, HF;
            this._context || (this._context = {});
            const oF = this.scrollElement(),
              vF = this.scrollY(),
              WF = oF ? Math.max(0, oF.scrollHeight - oF.clientHeight) : 0,
              tF = vF + ((null == oF ? void 0 : oF.clientHeight) || 0),
              KF = (null == oF ? void 0 : oF.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(vF), this._context.maxScrollY = Math.max(vF, null !== (FF = this._context.maxScrollY) && void 0 !== FF ? FF : 0), this._context.maxScrollHeight = Math.max(WF, null !== (jF = this._context.maxScrollHeight) && void 0 !== jF ? jF : 0), this._context.lastContentY = tF, this._context.maxContentY = Math.max(tF, null !== (pF = this._context.maxContentY) && void 0 !== pF ? pF : 0), this._context.maxContentHeight = Math.max(KF, null !== (HF = this._context.maxContentHeight) && void 0 !== HF ? HF : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const FF = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), FF
        }
        startMeasuringScrollPosition() {
          kW(rj, "scroll", this._updateScrollData, {
            capture: !0
          }), kW(rj, "scrollend", this._updateScrollData, {
            capture: !0
          }), kW(rj, "resize", this._updateScrollData)
        }
        scrollElement() {
          var FF;
          if (!this._scrollRoot) return null == rj || null === (FF = rj.document) || void 0 === FF ? void 0 : FF.documentElement;
          {
            const FF = Rp(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const pF of FF) {
              var jF;
              const FF = null == rj || null === (jF = rj.document) || void 0 === jF ? void 0 : jF.querySelector(pF);
              if (FF) return FF
            }
          }
        }
        _scrollPosition(FF) {
          var jF, pF;
          const HF = "y" === FF ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const FF = this.scrollElement();
            return FF && FF[HF] || 0
          }
          return rj ? "y" === FF ? rj.scrollY || rj.pageYOffset || (null === (jF = rj.document) || void 0 === jF || null === (jF = jF.documentElement) || void 0 === jF ? void 0 : jF.scrollTop) || 0 : rj.scrollX || rj.pageXOffset || (null === (pF = rj.document) || void 0 === pF || null === (pF = pF.documentElement) || void 0 === pF ? void 0 : pF.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const wC = FF => Hz(null == FF ? void 0 : FF.config.mask_personal_data_properties, null == FF ? void 0 : FF.config.custom_personal_data_properties, null == FF ? void 0 : FF.config.disable_capture_url_hashes);
    var cC = class {
        constructor(FF, jF, pF, HF) {
          this._onSessionIdCallback = FF => {
            const jF = this._getStored();
            if (jF && jF.sessionId === FF) return;
            const pF = {
              sessionId: FF,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Rj]: pF
            })
          }, this._instance = FF, this._sessionIdManager = jF, this._persistence = pF, this._sessionSourceParamGenerator = HF || wC, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Rj]
        }
        getSetOnceProps() {
          var FF;
          const jF = null === (FF = this._getStored()) || void 0 === FF ? void 0 : FF.props;
          return jF ? "r" in jF ? oz(jF, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: jF.referringDomain,
            $pathname: jF.initialPathName,
            utm_source: jF.utm_source,
            utm_campaign: jF.utm_campaign,
            utm_medium: jF.utm_medium,
            utm_content: jF.utm_content,
            utm_term: jF.utm_term
          } : {}
        }
        getSessionProps() {
          const FF = {};
          return UW(wW(this.getSetOnceProps()), ((jF, pF) => {
            "$current_url" === pF && (pF = "url"), FF[`$session_entry_${lp(pF)}`] = jF
          })), FF
        }
      },
      uC = class {
        on(FF, jF) {
          return this._events[FF] || (this._events[FF] = []), this._events[FF].push(jF), () => {
            this._events[FF] = this._events[FF].filter((FF => FF !== jF))
          }
        }
        emit(FF, jF) {
          for (const pF of this._events[FF] || []) pF(jF);
          for (const pF of this._events["*"] || []) pF(FF, jF)
        }
        constructor() {
          this._events = {}
        }
      };
    const rC = BW("[SessionId]"),
      kC = 864e5;
    var PC = class {
      on(FF, jF) {
        return this._eventEmitter.on(FF, jF)
      }
      constructor(FF, jF, pF) {
        var HF;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new uC, this._sessionHasBeenIdleTooLong = (FF, jF) => !(!Mp(FF) || !Mp(jF)) && Math.abs(FF - jF) > this.sessionTimeoutMs, !FF.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === FF.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = FF.config, this._persistence = FF.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = jF || vt, this._windowIdGenerator = pF || vt;
        const oF = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * cp(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, rC.createLogger("session_idle_timeout_seconds"), 1800), FF.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + oF + "_window_id", this._primary_window_exists_storage_key = "ph_" + oF + "_primary_window_exists", this._canUseSessionStorage()) {
          const FF = Qt._parse(this._window_id_storage_key),
            jF = Qt._parse(this._primary_window_exists_storage_key);
          FF && !jF ? this._windowId = FF : Qt._remove(this._window_id_storage_key), Qt._set(this._primary_window_exists_storage_key, !0)
        }(null === (HF = this._config.bootstrap) || void 0 === HF ? void 0 : HF.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(FF) {
        return Op(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(FF), this._sessionId && FF(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((jF => jF !== FF))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Qt._is_supported()
      }
      _setWindowId(FF) {
        FF !== this._windowId && (this._windowId = FF, this._canUseSessionStorage() && Qt._set(this._window_id_storage_key, FF))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Qt._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(FF) {
        const jF = this._lastPersistedActivityTimestamp;
        return !Qp(jF) && !Qp(FF) && 5e3 > Math.abs(FF - jF)
      }
      _setSessionId(FF, jF, pF) {
        const HF = jF !== this._sessionActivityTimestamp,
          oF = !(FF !== this._sessionId || pF !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = pF, this._sessionActivityTimestamp = jF, this._sessionId = FF, oF && !HF || oF && this._isActivityChangeBelowGranularity(jF) || (this._lastPersistedActivityTimestamp = jF, this._persistence.register({
          [PF]: [jF, FF, pF]
        }))
      }
      _useCrossTabRefreshHardening() {
        var FF;
        const jF = null === (FF = this._config) || void 0 === FF ? void 0 : FF.persistence_save_debounce_ms;
        return Mp(jF) && jF > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(PF) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var FF;
        if (Qp(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, jF, pF] = this._getSessionId();
        jF === this._sessionId && pF === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [PF]: [this._sessionActivityTimestamp, null !== (FF = this._sessionId) && void 0 !== FF ? FF : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [FF] = this._getSessionId(), jF = Mp(FF) ? FF : 0, pF = Mp(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(jF, pF)
      }
      _isSessionIdleAfterCrossTabRefresh(FF) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(FF, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const FF = this._persistence.props[PF];
        return Rp(FF) && 2 === FF.length && FF.push(FF[0]), FF || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const pF = (FF => {
              const jF = FF.replace(/-/g, "");
              if (32 !== jF.length) throw new Error("Not a valid UUID");
              if ("7" !== jF[12]) throw new Error("Not a UUIDv7");
              return parseInt(jF.substring(0, 12), 16)
            })(FF);
            return pF > jF + 6e4 ? void rC.error("Bootstrap sessionID cannot be in the future") : pF
          } catch (FF) {
            return void rC.error("Invalid sessionID in bootstrap", FF)
          }
        }(FF);
        return !Op(pF) && (jF ? this._pendingBootstrapSession = {
          sessionId: FF,
          sessionStartTimestamp: pF
        } : this._setSessionId(FF, (new Date).getTime(), pF), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && rj && (rj.removeEventListener(Gj, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Qt._remove(this._primary_window_exists_storage_key)
        }, kW(rj, Gj, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const HF = jF || (new Date).getTime(),
          oF = this._sessionId;
        if (pF) this._lastCookieSyncTimestamp = HF;
        else if (Qp(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > HF || HF - this._lastCookieSyncTimestamp >= 1e3) {
          var vF, WF;
          null === (vF = (WF = this._persistence).syncCookieProperties) || void 0 === vF || vF.call(WF), this._lastCookieSyncTimestamp = HF
        }
        let [, tF, KF] = this._getSessionId();
        const zF = !Op(oF) && tF !== oF,
          CF = this._freshestActivityTimestamp();
        let qF = this._getWindowId();
        const gF = this._pendingBootstrapSession,
          iF = !!gF && (gF.sessionStartTimestamp > HF + 6e4 || HF - gF.sessionStartTimestamp > kC),
          lF = gF ? iF : Mp(KF) && Math.abs(HF - KF) > kC;
        let sF = !1,
          ZF = zF,
          yF = !tF || !!gF;
        const JF = tF;
        let RF = !yF && !FF && this._sessionHasBeenIdleTooLong(HF, CF);
        if (RF && (RF = this._isSessionIdleAfterCrossTabRefresh(HF), RF || rC.info("cross-tab refresh kept the session alive", {
            sessionId: tF
          }), [, tF, KF] = this._getSessionId(), RF || (yF = !tF || !!gF)), yF || RF || lF) {
          ZF = !1;
          const FF = gF && !iF;
          tF = FF ? gF.sessionId : this._sessionIdGenerator(), qF = this._windowIdGenerator(), rC.info("new session ID assigned", {
            sessionId: tF,
            windowId: qF,
            bootstrapped: !!FF,
            changeReason: {
              noSessionId: yF,
              activityTimeout: RF,
              sessionPastMaximumLength: lF
            }
          }), KF = FF ? gF.sessionStartTimestamp : HF, this._pendingBootstrapSession = void 0, sF = !0
        } else qF || (qF = this._windowIdGenerator(), sF = !0), ZF = ZF || tF !== JF, ZF && (rC.info("adopted cross-tab session id", {
          sessionId: tF,
          windowId: qF
        }), sF = !0);
        const DF = Mp(CF) && FF && !lF ? CF : HF,
          hF = Mp(KF) ? KF : (new Date).getTime();
        this._setWindowId(qF), this._setSessionId(tF, DF, hF), FF || this._resetIdleTimer();
        const bF = {
          noSessionId: yF,
          activityTimeout: RF,
          sessionPastMaximumLength: lF,
          crossTabAdoption: ZF
        };
        return sF && this._sessionIdChangedHandlers.forEach((FF => FF(tF, qF, bF))), {
          sessionId: tF,
          windowId: qF,
          sessionStartTimestamp: hF,
          changeReason: sF ? bF : void 0,
          lastActivityTimestamp: CF
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const FF = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: FF
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const NC = function(FF, jF) {
      if (!FF) return !1;
      const pF = FF.userAgent;
      if (pF && wp(pF, jF)) return !0;
      try {
        const pF = null == FF ? void 0 : FF.userAgentData;
        if ((null == pF ? void 0 : pF.brands) && pF.brands.some((FF => wp(null == FF ? void 0 : FF.brand, jF)))) return !0
      } catch (FF) {}
      return !!FF.webdriver
    };

    function Fq() {
      return (Fq = ep((function*() {
        const FF = null == Pj ? void 0 : Pj.userAgentData;
        if (null == FF ? void 0 : FF.getHighEntropyValues) try {
          const jF = yield FF.getHighEntropyValues(["model"]), pF = null == jF ? void 0 : jF.model;
          return Yp(pF) && pF.length > 0 ? pF : void 0
        } catch (FF) {
          return void nW.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", FF)
        }
      }))).apply(this, arguments)
    }

    function jq(FF, jF) {
      let pF = `$survey_${jF}/${FF.id}`;
      return FF.current_iteration && FF.current_iteration > 0 && (pF = `$survey_${jF}/${FF.id}/${FF.current_iteration}`), pF
    }

    function pq(FF) {
      var jF;
      return !!(null === (jF = FF.conditions) || void 0 === jF || null === (jF = jF.events) || void 0 === jF || null === (jF = jF.values) || void 0 === jF ? void 0 : jF.length)
    }
    const Hq = (FF, jF) => {
        if (!(FF => {
            try {
              new RegExp(FF)
            } catch (FF) {
              return !1
            }
            return !0
          })(jF)) return !1;
        try {
          return new RegExp(jF).test(FF)
        } catch (FF) {
          return !1
        }
      },
      oq = FF => FF.toLowerCase(),
      vq = {
        exact: (FF, jF) => jF.some((jF => FF.some((FF => jF === FF)))),
        is_not: (FF, jF) => jF.every((jF => FF.every((FF => jF !== FF)))),
        regex: (FF, jF) => jF.some((jF => FF.some((FF => Hq(jF, FF))))),
        not_regex: (FF, jF) => jF.every((jF => FF.every((FF => !Hq(jF, FF))))),
        icontains: (FF, jF) => jF.map(oq).some((jF => FF.map(oq).some((FF => jF.includes(FF))))),
        not_icontains: (FF, jF) => jF.map(oq).every((jF => FF.map(oq).every((FF => !jF.includes(FF))))),
        gt: (FF, jF) => jF.some((jF => {
          const pF = parseFloat(jF);
          return !isNaN(pF) && FF.some((FF => pF > parseFloat(FF)))
        })),
        lt: (FF, jF) => jF.some((jF => {
          const pF = parseFloat(jF);
          return !isNaN(pF) && FF.some((FF => pF < parseFloat(FF)))
        }))
      };

    function Wq(FF, jF) {
      return !FF || Object.entries(FF).every((FF => {
        let [pF, HF] = FF;
        const oF = null == jF ? void 0 : jF[pF];
        if (null == oF) return !1;
        const vF = vq[HF.operator];
        return !!vF && vF(HF.values.map(String), [String(oF)])
      }))
    }

    function tq(FF, jF, pF) {
      return BK({
        distinct_id: FF,
        userPropertiesToSet: jF,
        userPropertiesToSetOnce: pF
      })
    }
    const Kq = "custom",
      zq = "i.posthog.com",
      Cq = /^\/static\//,
      qq = ["/s/", "/e/", "/i/"];
    var gq = class {
      constructor(FF) {
        this._regionCache = {}, this.instance = FF
      }
      get apiHost() {
        const FF = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === FF ? "https://us.i.posthog.com" : FF
      }
      get flagsApiHost() {
        const FF = this.instance.config.flags_api_host;
        return FF ? FF.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var FF;
        let jF = null === (FF = this.instance.config.ui_host) || void 0 === FF ? void 0 : FF.replace(/\/$/, "");
        return jF || (jF = this.apiHost.replace(`.${zq}`, ".posthog.com")), "https://app.posthog.com" === jF ? "https://us.posthog.com" : jF
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Kq), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(FF) {
        if (!Cq.test(FF)) return;
        const jF = this.instance.config.asset_host;
        return "string" == typeof jF && jF.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(FF) {
        const jF = AK(FF);
        return jF ? jF.protocol + "//" + jF.host + jF.pathname : void 0
      }
      _prepareEndpoint(FF, jF, pF) {
        if ("ui" === FF) return pF;
        let HF = pF;
        const oF = this.instance.config.rewriteRequestPath;
        if (oF) {
          var vF;
          const FF = (null === (vF = AK(pF)) || void 0 === vF ? void 0 : vF.href) || pF;
          HF = oF(new URL(FF)).toString()
        }
        if (oF && "api" === FF && qq.some((FF => 0 === jF.indexOf(FF)))) {
          const FF = this._urlKey(HF);
          if (FF) {
            const jF = this.apiHost;
            let pF = this._ingestionEndpoints;
            (null == pF ? void 0 : pF.apiHost) === jF && pF.rewriteRequestPath === oF || (pF = {
              apiHost: jF,
              rewriteRequestPath: oF,
              urls: new Set
            }, this._ingestionEndpoints = pF), pF.urls.add(FF)
          }
        }
        return HF
      }
      isIngestionEndpoint(FF) {
        const jF = this._ingestionEndpoints,
          pF = this._urlKey(FF);
        return (null == jF ? void 0 : jF.apiHost) === this.apiHost && jF.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!pF && jF.urls.has(pF)
      }
      endpointFor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (jF && (jF = "/" === jF[0] ? jF : `/${jF}`), "ui" === FF) return this._prepareEndpoint(FF, jF, this.uiHost + jF);
        if ("flags" === FF) return this._prepareEndpoint(FF, jF, this.flagsApiHost + jF);
        if ("assets" === FF) {
          const pF = this._staticAssetHostOverride(jF);
          if (pF) return this._prepareEndpoint(FF, jF, `${pF}${jF}`)
        }
        if (this.region === Kq) return this._prepareEndpoint(FF, jF, this.apiHost + jF);
        const pF = zq + jF;
        switch (FF) {
          case "assets":
            return this._prepareEndpoint(FF, jF, `https://${this.region}-assets.${pF}`);
          case "api":
            return this._prepareEndpoint(FF, jF, `https://${this.region}.${pF}`)
        }
      }
    };
    const iq = BW("[Surveys]"),
      lq = FF => {
        try {
          const jF = (FF => ((FF, jF) => `seenSurvey_${function(FF){return FF.current_iteration&&FF.current_iteration>0?`${FF.id}_${FF.current_iteration}`:FF.id}(jF)}`)(0, FF))(FF);
          if (localStorage.getItem(jF)) return;
          localStorage.setItem(jF, "true")
        } catch (FF) {
          iq.error("Failed to persist survey seen state", FF)
        }
      },
      sq = [bz, Yz, Oz],
      Zq = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Lz
      },
      yq = BW("[PostHog ExternalIntegrations]"),
      Jq = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var Rq = class {
      constructor(FF) {
        this._instance = FF
      }
      _loadScript(FF, jF) {
        var pF, HF;
        null === (pF = tp.__PosthogExtensions__) || void 0 === pF || null === (HF = pF.loadExternalDependency) || void 0 === HF || HF.call(pF, this._instance, FF, (FF => {
          if (FF) return yq.error("failed to load script", FF);
          jF()
        }))
      }
      startIfEnabledOrStop() {
        var FF;
        for (const [oF, vF] of Object.entries(null !== (FF = this._instance.config.integrations) && void 0 !== FF ? FF : {})) {
          var jF, pF, HF;
          vF && !(null === (jF = tp.__PosthogExtensions__) || void 0 === jF || null === (jF = jF.integrations) || void 0 === jF ? void 0 : jF[oF]) && this._loadScript(Jq[oF], (() => {
            var FF;
            null === (FF = tp.__PosthogExtensions__) || void 0 === FF || null === (FF = FF.integrations) || void 0 === FF || null === (FF = FF[oF]) || void 0 === FF || FF.start(this._instance)
          })), !vF && (null === (pF = tp.__PosthogExtensions__) || void 0 === pF || null === (pF = pF.integrations) || void 0 === pF ? void 0 : pF[oF]) && (null === (HF = tp.__PosthogExtensions__) || void 0 === HF || null === (HF = HF.integrations) || void 0 === HF || null === (HF = HF[oF]) || void 0 === HF || HF.stop())
        }
      }
    };
    const Dq = "autocapture",
      hq = "featureFlags",
      bq = "logs",
      Oq = "surveys";
    var Yq = class {
        constructor(FF) {
          this._instance = FF
        }
        initialize() {}
        get(FF) {
          const jF = this._instance.persistence;
          if ("string" == typeof FF) return null == jF ? void 0 : jF.get_property(FF);
          const pF = {};
          for (const HF of FF) {
            const FF = null == jF ? void 0 : jF.get_property(HF);
            Op(FF) || (pF[HF] = FF)
          }
          return pF
        }
        set(FF, jF) {
          var pF;
          null === (pF = this._instance.persistence) || void 0 === pF || pF.register("string" == typeof FF ? {
            [FF]: jF
          } : FF)
        }
        remove(FF) {
          var jF;
          null === (jF = this._instance.persistence) || void 0 === jF || jF.unregister(FF)
        }
      },
      Xq = class {
        constructor(FF) {
          this.instance = FF, this._logger = nW, this.kv = new Yq(FF), this.onEvent = FF => fz(this.instance._addCaptureHook(((jF, pF) => {
            if (pF) try {
              FF({
                event: jF,
                properties: pF.properties
              })
            } catch (FF) {
              this._logger.error("Browser extension event listener failed", FF)
            }
          }))), this.onRemoteConfig = FF => {
            const jF = jF => {
                try {
                  FF(jF)
                } catch (FF) {
                  this._logger.error("Browser extension remote config listener failed", FF)
                }
              },
              pF = this.instance._internalEventEmitter.on("extensionsRemoteConfig", jF);
            return this.instance._lastRemoteConfig && jF(this.instance._lastRemoteConfig), fz(pF)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var FF;
          return null !== (FF = this.instance.get_property("$device_id")) && void 0 !== FF ? FF : this.distinctId
        }
        get deviceId() {
          const FF = this.instance.get_property(YF);
          return "string" == typeof FF ? FF : void 0
        }
        get library() {
          return {
            name: vF.LIB_NAME,
            version: vF.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var FF, jF;
          return null !== (FF = null === (jF = this.instance.persistence) || void 0 === jF ? void 0 : jF.get_initial_props()) && void 0 !== FF ? FF : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var FF, jF, pF, HF, oF;
            const vF = null === (FF = this.instance.sessionManager) || void 0 === FF ? void 0 : FF.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (jF = null == vF ? void 0 : vF.sessionId) && void 0 !== jF ? jF : "",
              windowId: null !== (pF = null == vF ? void 0 : vF.windowId) && void 0 !== pF ? pF : "",
              sessionStartTimestamp: null !== (HF = null == vF ? void 0 : vF.sessionStartTimestamp) && void 0 !== HF ? HF : 0,
              lastActivityTimestamp: null !== (oF = null == vF ? void 0 : vF.lastActivityTimestamp) && void 0 !== oF ? oF : 0
            }
          } catch (FF) {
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
          return Dp(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(FF) {
          let jF;
          switch (FF) {
            case hq:
            case "featureFlagsCommon":
              jF = this.instance.featureFlags;
              break;
            case bq:
              jF = this.instance.logs;
              break;
            case Oq:
              jF = this.instance.surveys;
              break;
            case Dq:
              jF = this.instance.autocapture
          }
          return jF
        }
        capture(FF, jF, pF) {
          pF ? this.instance.capture(FF, jF, {
            timestamp: pF.timestamp,
            uuid: pF.uuid,
            $set: pF.set,
            $set_once: pF.setOnce
          }) : this.instance.capture(FF, jF)
        }
        registerDynamicEventProperties(FF) {
          return fz(this.instance._registerExtensionEventProperties(FF))
        }
        sendRequest(FF) {
          var jF = this;
          return ep((function*(FF) {
            let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var HF;
            const oF = null !== (HF = pF.target) && void 0 !== HF ? HF : "api",
              vF = jF.instance.requestRouter.endpointFor(oF, FF),
              WF = "api" === oF && "/i/v1/logs" === FF,
              tF = {
                method: pF.method,
                url: pF.query ? QC(vF, pF.query) : vF,
                data: pF.body,
                headers: pF.headers,
                timeout: pF.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: pF.transport,
                compression: pF.compression,
                compressionFallback: "flags" === pF.target && "best-available" === pF.compression ? zp.Base64 : void 0,
                timestampMode: pF.sentAt
              };
            return WF && (tF.batchKey = "logs"), "sendBeacon" === pF.transport ? (jF.instance._send_request(tF), {
              statusCode: 202
            }) : new Promise((FF => {
              tF.callback = FF, jF.instance._send_request(tF)
            }))
          })).apply(this, arguments)
        }
      };
    const Qq = {};
    let mq = 0;
    const Iq = () => {},
      Mq = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Tq = "Surveys module not available",
      Lq = "sanitize_properties is deprecated. Use before_send instead",
      xq = "Invalid value for property_denylist config: ",
      fq = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      aq = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Vq = FF => "$" === FF.charAt(0) && !gp(aq, FF),
      Eq = /^[A-Za-z0-9_-]{1,400}$/,
      dq = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      nq = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Bq = ["token", "distinct_id", Qj],
      Aq = "posthog",
      Uq = FF => {
        const jF = {};
        return FF && "unset" !== FF ? ("2025-11-30" > FF || (jF.strictMinimumDuration = !0), "2026-05-30" > FF || (jF.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > FF || (jF.streamNetworkBody = !0), "2026-08-30" > FF || (jF.captureJsonLd = !0), jF) : jF
      },
      eq = FF => {
        var jF;
        return Do({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: rW(null == Nj ? void 0 : Nj.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: Iq,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != FF ? FF : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: Fp && Yp(null == Fp ? void 0 : Fp.search) && -1 !== Fp.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == rj || null === (jF = rj.location) || void 0 === jF ? void 0 : jF.protocol),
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
          on_request_error(FF) {
            nW.error("Bad HTTP status: " + FF.statusCode + " " + FF.text)
          },
          get_device_id: FF => FF,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: ej,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: Iq
        }, (FF => ({
          rageclick: FF && FF >= "2026-05-30" ? {
            content_ignorelist: ut,
            ignore_text_selection: !0
          } : !FF || "2025-11-30" > FF || {
            content_ignorelist: !0
          },
          capture_pageview: !FF || "2025-05-24" > FF || "history_change",
          session_recording: Uq(FF),
          external_scripts_inject_target: FF && FF >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: FF && FF >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: FF && FF >= "2026-05-30" ? 250 : 0,
          split_storage: !(!FF || "2026-05-30" > FF),
          detect_google_search_app: !(!FF || "2026-05-30" > FF),
          disable_capture_url_hashes: !(!FF || "2026-06-25" > FF),
          cookieWinsOnConflict: !(!FF || "unset" === FF || "2026-08-29" > FF)
        }))(FF))
      },
      Gq = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Sq = FF => {
        const jF = {};
        for (const [oF, vF] of Gq) Op(FF[oF]) || (jF[vF] = FF[oF]);
        const pF = eW({}, jF, FF),
          HF = FF.__preview_external_dependency_versioned_paths;
        return Op(HF) || (Op(FF.strict_script_versioning) && (pF.strict_script_versioning = !!HF), Yp(HF) && Op(FF.asset_host) && (pF.asset_host = HF)), Rp(FF.property_blacklist) && (Op(FF.property_denylist) ? pF.property_denylist = FF.property_blacklist : Rp(FF.property_denylist) ? pF.property_denylist = [...FF.property_blacklist, ...FF.property_denylist] : nW.error(xq + FF.property_denylist)), pF
      };
    var wq = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(FF) {
          nW.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = FF
        }
      },
      cq = class FF {
        _removeExtension(FF) {
          if (!FF) return;
          const jF = this._extensions.indexOf(FF); - 1 !== jF && this._extensions.splice(jF, 1)
        }
        _replaceExtension(FF, jF) {
          var pF;
          return this._removeExtension(FF), this._extensions.push(jF), null === (pF = jF.initialize) || void 0 === pF || pF.call(jF), jF
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const FF = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!FF && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let jF, pF, HF;
          FF ? (jF = `persistence is set to '${this.config.persistence}'`, pF = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", HF = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (jF = "persistence is disabled (disable_persistence is true)", pF = "on every page load", HF = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${jF} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${pF}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${HF}`)
        }
        _syncCookielessIdentity() {
          const FF = this.persistence;
          if (!FF || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || FF.load(!0);
          const jF = this.get_distinct_id();
          if (!jF || "$posthog_cookieless" === jF) {
            const jF = this.config.get_device_id(vt());
            this.register({
              distinct_id: jF,
              $device_id: jF
            }), FF.set_property(Jj, Aj)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var FF, jF;
          return null !== (FF = null === (jF = this.featureFlags) || void 0 === jF ? void 0 : jF.hasLoadedFlags) && void 0 !== FF && FF
        }
        get flagsEndpointWasHit() {
          var FF, jF;
          return null !== (FF = null === (jF = this.featureFlags) || void 0 === jF ? void 0 : jF.hasLoadedFlags) && void 0 !== FF && FF
        }
        constructor() {
          var jF;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new wq, this._personProcessingSetOncePropertiesSent = !1, this.version = vF.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new uC, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = eq(), this.SentryIntegration = MK, this.sentryIntegration = FF => function(FF, jF) {
            const pF = IK(FF, jF);
            return {
              name: mK,
              processEvent: FF => pF(FF)
            }
          }(this, FF), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new SC(this), this.pageViewManager = new TK(this), this.rateLimiter = new nz(this), this.requestRouter = new gq(this), this.consent = new mt(this), this.externalIntegrations = new Rq(this);
          const pF = null !== (jF = FF.__defaultExtensionClasses) && void 0 !== jF ? jF : {};
          this.featureFlags = pF.featureFlags && new pF.featureFlags(this), this.toolbar = pF.toolbar && new pF.toolbar(this), this.surveys = pF.surveys && new pF.surveys(this), this.conversations = pF.conversations && new pF.conversations(this), this.logs = pF.logs && new pF.logs(this), this.metrics = pF.metrics && new pF.metrics(this), this.experiments = pF.experiments && new pF.experiments(this), this.exceptions = pF.exceptions && new pF.exceptions(this), this.people = {
            set: (FF, jF, pF) => {
              const HF = Yp(FF) ? {
                [FF]: jF
              } : FF;
              this.setPersonProperties(HF), null == pF || pF({})
            },
            set_once: (FF, jF, pF) => {
              const HF = Yp(FF) ? {
                [FF]: jF
              } : FF;
              this.setPersonProperties(void 0, HF), null == pF || pF({})
            }
          }, this.on("eventCaptured", (FF => nW.info(`send "${null==FF?void 0:FF.event}"`, FF)))
        }
        init(jF, pF, HF) {
          if (HF && HF !== Aq) {
            var oF;
            const vF = null !== (oF = Qq[HF]) && void 0 !== oF ? oF : new FF;
            return vF._init(jF, pF, HF), Qq[HF] = vF, Qq[Aq][HF] = vF, vF
          }
          return this._init(jF, pF, HF)
        }
        _init(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            pF = arguments.length > 2 ? arguments[2] : void 0;
          var HF, oF, WF;
          const tF = Yp(FF) ? FF.trim() : "";
          if (!tF) return nW.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var KF;
          if (this.__loaded) return tF !== (null === (KF = this.config) || void 0 === KF ? void 0 : KF.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${tF}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = eq(jF.defaults), jF.debug = this._checkLocalStorageForDebug(jF.debug), this._originalUserConfig = jF, this._triggered_notifs = [], jF.person_profiles ? this._initialPersonProfilesConfig = jF.person_profiles : jF.process_person && (this._initialPersonProfilesConfig = jF.process_person);
          const zF = eq(jF.defaults),
            CF = Sq(jF),
            qF = eW({}, zF, CF, {
              name: pF,
              token: tF
            });
          hp(zF.rageclick) && hp(CF.rageclick) && (qF.rageclick = eW({}, zF.rageclick, CF.rageclick)), hp(zF.session_recording) && hp(CF.session_recording) && (qF.session_recording = eW({}, zF.session_recording, CF.session_recording)), this.set_config(qF), this.config.on_xhr_error && nW.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = jF.disable_compression ? void 0 : Rz.GZipJS;
          const gF = this._is_persistence_disabled(),
            iF = !this._inCookielessMode();
          if (this.persistence = new Jz(this.config, gF, !0, iF), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Jz(Do(Do({}, this.config), {}, {
              persistence: "sessionStorage"
            }), gF, !1, iF), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !gF && Qt._is_supported()) {
            const FF = Qt._parse(this._sessionRegisteredPropertiesStorageKey);
            Rp(FF) && FF.forEach((FF => {
              Yp(FF) && this._sessionRegisteredPropKeys.add(FF)
            }))
          } else Qt._remove(this._sessionRegisteredPropertiesStorageKey);
          const lF = Do({}, this.persistence.props),
            sF = Do({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new UC(((FF, jF) => this._send_retriable_request(FF, jF)), this.config.request_queue_config), this._retryQueue = new GC(this), this.__request_queue = [];
          const ZF = this._inCookielessMode();
          ZF || (this.sessionManager = new PC(this), this.sessionPropsManager = new cC(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((FF, jF, pF) => {
            ((null == pF ? void 0 : pF.activityTimeout) || (null == pF ? void 0 : pF.sessionPastMaximumLength) || (null == pF ? void 0 : pF.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (nW.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(ZF)
          }), 0)) : (nW.info("Initializing extensions synchronously"), this._initExtensions(ZF)), vF.DEBUG = vF.DEBUG || this.config.debug, vF.DEBUG && nW.info("Starting in debug mode", {
            this: this,
            config: jF,
            thisC: Do({}, this.config),
            p: lF,
            s: sF
          }), this.config.identity_distinct_id && !(null === (HF = jF.bootstrap) || void 0 === HF ? void 0 : HF.distinctID) && (jF.bootstrap = Do(Do({}, jF.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const yF = null === (oF = jF.bootstrap) || void 0 === oF ? void 0 : oF.distinctID;
          if (this._hasStableInitialDistinctId = !!yF && !Xp(yF), null === (WF = jF.bootstrap) || void 0 === WF ? void 0 : WF.distinctID) {
            const FF = jF.bootstrap.distinctID,
              pF = this.get_distinct_id(),
              HF = this.persistence.get_property(Jj);
            if (jF.bootstrap.isIdentifiedID && null != pF && pF !== FF && "anonymous" === HF) this.identify(FF);
            else if (jF.bootstrap.isIdentifiedID && null != pF && pF !== FF && "identified" === HF) nW.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const pF = this.config.get_device_id(vt()),
                HF = jF.bootstrap.isIdentifiedID ? pF : FF;
              this.persistence.set_property(Jj, jF.bootstrap.isIdentifiedID ? Uj : Aj), this.register({
                distinct_id: FF,
                $device_id: HF
              })
            }
          }
          if (ZF) this.register_once({
            distinct_id: Xj,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const FF = this.config.get_device_id(vt());
            this.register_once({
              distinct_id: FF,
              $device_id: FF
            }, ""), this.persistence.set_property(Jj, Aj)
          }
          return kW(rj, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), kW(rj, "pageshow", (() => {
            var FF;
            this._isPageUnloading = !1, this._isShutdown || null === (FF = this._retryQueue) || void 0 === FF || FF.resume()
          })), jF.segment ? QK(this, (() => this._loaded())) : this._loaded(), Dp(this.config._onCapture) && this.config._onCapture !== Iq && (nW.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (FF => this.config._onCapture(FF.event, FF)))), this.config.ip && nW.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Fq.apply(this, arguments)
          }().then((FF => {
            FF && this.register({
              [XF]: FF
            })
          })).catch(Iq), this
        }
        _isSharedExtension(FF) {
          const jF = FF;
          return Yp(jF.name) && Dp(jF.setup)
        }
        _enrollExtension(FF, jF) {
          var pF = this;
          this._isSharedExtension(FF) ? jF.push(ep((function*() {
            try {
              yield FF.setup(pF._getBrowserClientAdapter())
            } catch (pF) {
              nW.error(`Failed to set up extension "${FF.name}"`, pF);
              try {
                var jF;
                yield null === (jF = FF.dispose) || void 0 === jF ? void 0 : jF.call(FF)
              } catch (jF) {
                nW.error(`Failed to dispose extension "${FF.name}"`, jF)
              }
            }
          }))) : this._extensions.push(FF)
        }
        _enrollFeatureFlags() {
          var jF, pF, HF, oF = this;
          const vF = null !== (jF = null === (pF = this.config.__extensionClasses) || void 0 === pF ? void 0 : pF.featureFlags) && void 0 !== jF ? jF : null === (HF = FF.__defaultExtensionClasses) || void 0 === HF ? void 0 : HF.featureFlags;
          var WF, tF, KF;
          if (vF)
            if (this.featureFlags && this.featureFlags instanceof vF || (null === (WF = this._featureFlagsReloadingUnsubscribe) || void 0 === WF || WF.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new vF(this)), Dp(this.featureFlags.onReloading) && Dp(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const FF = this.featureFlags;
                ep((function*() {
                  try {
                    yield FF.setup(oF._getBrowserClientAdapter())
                  } catch (jF) {
                    nW.error("Failed to set up feature flags", jF);
                    const HF = oF._featureFlagsReloadingUnsubscribe;
                    oF._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == HF || HF()
                    } catch (FF) {
                      nW.error("Failed to unsubscribe feature flag reloading", FF)
                    }
                    try {
                      yield FF.dispose()
                    } catch (FF) {
                      nW.error("Failed to dispose feature flags", FF)
                    }
                  }
                }))()
              }
            } else null === (tF = (KF = this.featureFlags).initialize) || void 0 === tF || tF.call(KF)
        }
        _initExtensions(jF) {
          const pF = performance.now(),
            HF = Do(Do({}, FF.__defaultExtensionClasses), this.config.__extensionClasses),
            oF = [];
          var vF, WF, tF, KF, zF, CF, qF, gF;
          HF.exceptions && this._extensions.push(this.exceptions = null !== (vF = this.exceptions) && void 0 !== vF ? vF : new HF.exceptions(this)), HF.historyAutocapture && this._extensions.push(this.historyAutocapture = new HF.historyAutocapture(this)), HF.tracingHeaders && this._extensions.push(this.tracingHeaders = new HF.tracingHeaders(this)), HF.siteApps && this._extensions.push(this.siteApps = new HF.siteApps(this)), HF.sessionRecording && !jF && this._extensions.push(this.sessionRecording = new HF.sessionRecording(this)), this.config.disable_scroll_properties || oF.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), HF.autocapture && this._enrollExtension(this.autocapture = new HF.autocapture(this), oF), HF.surveys && this._enrollExtension(this.surveys = null !== (WF = this.surveys) && void 0 !== WF ? WF : new HF.surveys(this), oF), HF.logs && this._enrollExtension(this.logs = null !== (tF = this.logs) && void 0 !== tF ? tF : new HF.logs(this), oF), HF.metrics && this._extensions.push(this.metrics = null !== (KF = this.metrics) && void 0 !== KF ? KF : new HF.metrics(this)), HF.conversations && this._extensions.push(this.conversations = null !== (zF = this.conversations) && void 0 !== zF ? zF : new HF.conversations(this)), HF.productTours && this._extensions.push(this.productTours = new HF.productTours(this)), HF.heatmaps && this._extensions.push(this.heatmaps = new HF.heatmaps(this)), HF.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new HF.webVitalsAutocapture(this)), HF.exceptionObserver && this._extensions.push(this.exceptionObserver = new HF.exceptionObserver(this)), HF.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new HF.deadClicksAutocapture(this, OK)), HF.toolbar && this._extensions.push(this.toolbar = null !== (CF = this.toolbar) && void 0 !== CF ? CF : new HF.toolbar(this)), HF.experiments && this._extensions.push(this.experiments = null !== (qF = this.experiments) && void 0 !== qF ? qF : new HF.experiments(this)), HF.webMCP && this._extensions.push(this.webMCP = null !== (gF = this.webMCP) && void 0 !== gF ? gF : new HF.webMCP(this)), this._extensions.forEach((FF => {
            FF.initialize && oF.push((() => {
              var jF;
              null === (jF = FF.initialize) || void 0 === jF || jF.call(FF)
            }))
          })), oF.push((() => {
            if (this._pendingRemoteConfig) {
              const FF = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((jF => {
                var pF;
                return null === (pF = jF.onRemoteConfig) || void 0 === pF ? void 0 : pF.call(jF, FF)
              }))
            }
          })), this._processInitTaskQueue(oF, pF)
        }
        _processInitTaskQueue(FF, jF) {
          for (; FF.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - jF >= 30 && FF.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(FF, jF)
            }), 0));
            const pF = FF.shift();
            if (pF) try {
              pF()
            } catch (FF) {
              nW.error("Error initializing extension:", FF)
            }
          }
          const pF = Math.round(performance.now() - jF);
          this.register_for_session({
            [mj]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Ij]: pF
          }), this.config.__preview_deferred_init_extensions && nW.info(`PostHog extensions initialized (${pF}ms)`)
        }
        _onRemoteConfig(FF) {
          if (!Nj || !Nj.body) return nW.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(FF)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = FF), this._lastRemoteConfig = FF, this.compression = void 0, FF.ok) {
            var jF;
            const pF = FF.config;
            pF.supportedCompression && !this.config.disable_compression && (this.compression = gp(pF.supportedCompression, Rz.GZipJS) ? Rz.GZipJS : gp(pF.supportedCompression, Rz.Base64) ? Rz.Base64 : void 0), (null === (jF = pF.analytics) || void 0 === jF ? void 0 : jF.endpoint) && (this.analyticsDefaultEndpoint = pF.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : ej
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", FF), this._extensions.forEach((jF => {
            var pF;
            return null === (pF = jF.onRemoteConfig) || void 0 === pF ? void 0 : pF.call(jF, FF)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (FF) {
            nW.critical("`loaded` function failed", FF)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Fp ? void 0 : Fp.hostname)) {
            const FF = Fp.hostname,
              jF = this.config.internal_or_test_user_hostname;
            ("string" == typeof jF ? FF === jF : jF.test(FF)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new Az(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var FF;
          this.is_capturing() && this.config.request_batching && (null === (FF = this._requestQueue) || void 0 === FF || FF.enable())
        }
        _dom_loaded() {
          this.is_capturing() && AW(this.__request_queue, (FF => this._send_retriable_request(FF))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var FF, jF, pF, HF, oF, vF;
          this._isPageUnloading = !0, null === (FF = this.surveys) || void 0 === FF || null === (jF = FF.handlePageUnload) || void 0 === jF || jF.call(FF), null === (pF = this.metrics) || void 0 === pF || pF.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(wj), null === (HF = this.logs) || void 0 === HF || HF.flushLogs("sendBeacon"), null === (oF = this._requestQueue) || void 0 === oF || oF.unload(), null === (vF = this._retryQueue) || void 0 === vF || vF.unload()) : this._shouldCapturePageleave() && this.capture(wj, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(FF) {
          AC(this, FF)
        }
        _send_retriable_request(FF, jF) {
          this._retryQueue ? this._retryQueue.retriableRequest(FF, jF) : this._send_request(jF ? Do(Do({}, FF), {}, {
            transport: jF
          }) : FF)
        }
        _execute_array(FF) {
          mq++;
          try {
            let jF;
            const pF = [],
              HF = [],
              oF = [];
            AW(FF, (FF => {
              if (FF)
                if (jF = FF[0], Rp(jF)) oF.push(FF);
                else if (Dp(FF)) try {
                FF.call(this)
              } catch (jF) {
                nW.error("Error executing queued PostHog call", FF, jF)
              } else Rp(FF) && "alias" === jF ? pF.push(FF) : Rp(FF) && -1 !== jF.indexOf("capture") && Dp(this[jF]) ? oF.push(FF) : HF.push(FF)
            }));
            const vF = function(FF, jF) {
              AW(FF, (function(FF) {
                try {
                  if (Rp(FF[0])) {
                    let pF = jF;
                    UW(FF, (function(FF) {
                      pF = pF[FF[0]].apply(pF, FF.slice(1))
                    }))
                  } else jF[FF[0]].apply(jF, FF.slice(1))
                } catch (jF) {
                  nW.error("Error executing queued PostHog call", FF, jF)
                }
              }))
            };
            vF(pF, this), vF(HF, this), vF(oF, this)
          } finally {
            mq--
          }
        }
        push(jF) {
          if (mq > 0 && Rp(jF) && Yp(jF[0])) {
            const pF = FF.prototype[jF[0]];
            Dp(pF) && pF.apply(this, jF.slice(1))
          } else this._execute_array([jF])
        }
        get _facebookClickIdChannel() {
          return {
            property: IF,
            persistenceKey: MF,
            cookieName: "_fbc",
            pattern: dq,
            register: (FF, jF) => {
              var pF;
              return null === (pF = this.persistence) || void 0 === pF ? void 0 : pF.register({
                [MF]: {
                  value: FF,
                  delivered: jF
                }
              })
            },
            unregister: () => {
              var FF;
              return null === (FF = this.persistence) || void 0 === FF ? void 0 : FF.unregister(MF)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: TF,
            persistenceKey: LF,
            cookieName: "_fbp",
            pattern: nq,
            register: (FF, jF) => {
              var pF;
              return null === (pF = this.persistence) || void 0 === pF ? void 0 : pF.register({
                [LF]: {
                  value: FF,
                  delivered: jF
                }
              })
            },
            unregister: () => {
              var FF;
              return null === (FF = this.persistence) || void 0 === FF ? void 0 : FF.unregister(LF)
            }
          }
        }
        _getPersistedMetaIdentifier(FF) {
          var jF;
          const pF = null === (jF = this.persistence) || void 0 === jF ? void 0 : jF.get_property(FF.persistenceKey);
          return Yp(pF) && FF.pattern.test(pF) ? {
            value: pF,
            delivered: !1
          } : hp(pF) && Yp(pF.value) && FF.pattern.test(pF.value) ? {
            value: pF.value,
            delivered: !0 === pF.delivered
          } : void 0
        }
        _storeMetaIdentifier(FF, jF, pF) {
          return jF === (null == pF ? void 0 : pF.value) ? {
            value: jF,
            pending: !pF.delivered
          } : (FF.register(jF, !1), {
            value: jF,
            pending: !0
          })
        }
        _readMetaCookie(FF) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const jF = NW(FF.cookieName);
          return Yp(jF) && FF.pattern.test(jF) ? jF : void 0
        }
        _updateFacebookClickId(FF, jF, pF, HF) {
          if (!this.persistence) return;
          const oF = this._facebookClickIdChannel;
          this.persistence.refreshKey(oF.persistenceKey);
          const vF = this._getPersistedMetaIdentifier(oF);
          if (HF) return void oF.unregister();
          if (pF) return Yp(jF) && dq.test(jF) ? this._storeMetaIdentifier(oF, jF, vF) : void oF.unregister();
          const WF = Yp(FF) && Eq.test(FF) ? FF : void 0,
            tF = this._readMetaCookie(oF);
          return tF && ((FF, jF, pF) => {
            const HF = FF.split(".");
            if (jF) return HF[3] === jF;
            if (!pF) return !0;
            const oF = pF.value.split(".");
            return HF[3] === oF[3] || Number(HF[2]) > Number(oF[2])
          })(tF, WF, vF) ? this._storeMetaIdentifier(oF, tF, vF) : WF ? (null == vF ? void 0 : vF.value.split(".")[3]) === WF ? {
            value: vF.value,
            pending: !vF.delivered
          } : this._storeMetaIdentifier(oF, `fb.1.${Date.now()}.${WF}`, vF) : vF ? {
            value: vF.value,
            pending: !vF.delivered
          } : void 0
        }
        _updateFacebookBrowserId(FF, jF, pF) {
          if (!this.persistence) return;
          const HF = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(HF.persistenceKey);
          const oF = this._getPersistedMetaIdentifier(HF);
          if (pF) return void HF.unregister();
          if (jF) return Yp(FF) && nq.test(FF) ? this._storeMetaIdentifier(HF, FF, oF) : void HF.unregister();
          const vF = this._readMetaCookie(HF);
          return vF ? this._storeMetaIdentifier(HF, vF, oF) : oF ? {
            value: oF.value,
            pending: !oF.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(FF, jF) {
          if (!this.persistence) return;
          this.persistence.refreshKey(FF.persistenceKey);
          const pF = this._getPersistedMetaIdentifier(FF);
          (null == pF ? void 0 : pF.value) !== jF || pF.delivered || FF.register(jF, !0)
        }
        capture(FF, jF, pF) {
          var HF, oF;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void nW.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Op(FF) || !Yp(FF)) return void nW.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === FF && this._inCookielessMode()) return;
          const vF = !this.config.opt_out_useragent_filter && this._is_bot();
          if (vF && !this.config.__preview_capture_bot_pageviews) return;
          const WF = (null == pF ? void 0 : pF.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == WF ? void 0 : WF.isRateLimited) return void nW.critical("This capture call is ignored due to client rate limiting.");
          let tF;
          (null == jF ? void 0 : jF.$current_url) && !Yp(null == jF ? void 0 : jF.$current_url) && (nW.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == jF || delete jF.$current_url), "$exception" !== FF || (null == pF ? void 0 : pF._originatedFromCaptureException) || nW.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (tF = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const KF = new Date,
            zF = (null == pF ? void 0 : pF.timestamp) || KF,
            CF = zo(null == pF ? void 0 : pF.uuid, vt);
          let qF = {
            uuid: CF,
            event: FF,
            properties: this.calculateEventProperties(FF, jF || {}, zF, CF)
          };
          "$pageview" === FF && this.config.__preview_capture_bot_pageviews && vF && (qF.event = "$bot_pageview", qF.properties.$browser_type = "bot"), WF && (qF.properties.$lib_rate_limit_remaining_tokens = WF.remainingTokens);
          const gF = "$feature_flag_called" === FF && !1 === qF.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == pF ? void 0 : pF.$set) && !gF && (qF.$set = null == pF ? void 0 : pF.$set);
          const iF = hp(null == jF ? void 0 : jF.$set) ? jF.$set : void 0,
            lF = Rp(null == jF ? void 0 : jF.$unset) ? jF.$unset : [],
            sF = (null == pF ? void 0 : pF.$unset) || [],
            ZF = FF => {
              var jF;
              const HF = !!(null == pF ? void 0 : pF.$set) && FF in pF.$set;
              return {
                hasProvided: HF || !!iF && FF in iF,
                provided: HF ? null == pF || null === (jF = pF.$set) || void 0 === jF ? void 0 : jF[FF] : null == iF ? void 0 : iF[FF],
                unset: -1 !== lF.indexOf(FF) || -1 !== sF.indexOf(FF)
              }
            },
            yF = ZF(IF),
            JF = ZF(TF),
            RF = [{
              channel: this._facebookClickIdChannel,
              hasProvided: yF.hasProvided,
              update: this._updateFacebookClickId(null == tF ? void 0 : tF.fbclid, yF.provided, yF.hasProvided, yF.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: JF.hasProvided,
              update: this._updateFacebookBrowserId(JF.provided, JF.hasProvided, JF.unset)
            }];
          for (const {
              channel: IF,
              hasProvided: TF,
              update: LF
            }
            of RF) LF && !0 === qF.properties.$process_person_profile && LF.pending && !TF && !gF && (qF.$set = Do({
            [IF.property]: LF.value
          }, qF.$set));
          const DF = null == pF ? void 0 : pF.$unset;
          DF && (qF.$unset = DF);
          const hF = gF ? void 0 : this._calculate_set_once_properties(null == pF ? void 0 : pF.$set_once, FF !== uj, FF === cj);
          if (hF && (qF.$set_once = hF), (null == pF ? void 0 : pF._noTruncate) || (bF = this.config.properties_string_max_length, qF = function(FF, jF) {
              const pF = new Set;
              return function FF(HF, oF) {
                if (HF !== Object(HF)) return jF ? jF(HF) : HF;
                if (pF.has(HF)) return;
                let vF;
                if (pF.add(HF), Rp(HF)) vF = [], AW(HF, (jF => {
                  vF.push(FF(jF))
                }));
                else {
                  const jF = {};
                  UW(Vp(HF) ? cW(HF) : HF, ((HF, oF) => {
                    pF.has(HF) || (jF[oF] = FF(HF, oF))
                  })), vF = jF
                }
                return vF
              }(FF)
            }(qF, (FF => Yp(FF) ? FF.slice(0, bF) : FF))), qF.timestamp = zF, Op(null == pF ? void 0 : pF.timestamp) || (qF.properties.$event_time_override_provided = !0, qF.properties.$event_time_override_system_time = KF), gF && (qF.properties = function(FF) {
              let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const pF = {},
                HF = jF => {
                  void 0 !== FF[jF] && (pF[jF] = FF[jF])
                };
              return Jv.forEach(HF), jF.forEach(HF), pF
            }(qF.properties, Bq)), FF === Qz || FF === mz) {
            const pF = null == jF ? void 0 : jF[Iz],
              HF = null == jF ? void 0 : jF[Mz];
            lq({
              id: pF,
              current_iteration: HF
            }), qF.$set = Do(Do({}, qF.$set), {}, {
              [jq({
                id: pF,
                current_iteration: HF
              }, FF === mz ? "responded" : "dismissed")]: !0
            })
          } else FF === Xz && (qF.$set = Do(Do({}, qF.$set), {}, {
            [Tz]: (new Date).toISOString()
          }));
          var bF;
          if (FF === az) {
            const FF = null == jF ? void 0 : jF[Ez];
            FF && (qF.$set = Do(Do({}, qF.$set), {}, {
              [`${Vz}/${FF}`]: (new Date).toISOString()
            }))
          }
          const OF = Do(Do({}, qF.properties.$set), qF.$set);
          if (bp(OF) || this.setPersonPropertiesForFlags(OF), !mp(this.config.before_send)) {
            const FF = this._runBeforeSend(qF);
            if (!FF) return;
            qF = FF, qF.uuid = zo(qF.uuid, vt)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Vq(FF) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const YF = RF.filter((FF => {
            let {
              channel: jF,
              update: pF
            } = FF;
            var HF, oF, vF;
            const WF = null !== (HF = null === (oF = qF.$set) || void 0 === oF ? void 0 : oF[jF.property]) && void 0 !== HF ? HF : hp(null === (vF = qF.properties) || void 0 === vF ? void 0 : vF.$set) ? qF.properties.$set[jF.property] : void 0;
            return (null == pF ? void 0 : pF.pending) && WF === pF.value
          }));
          this._internalEventEmitter.emit("eventCaptured", qF);
          const XF = null !== (HF = null == pF ? void 0 : pF._url) && void 0 !== HF ? HF : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            QF = "recordings" === (null == pF ? void 0 : pF._batchKey) || /\/s\/(?:\?|$)/.test(XF),
            mF = Do(Do(Do({
              method: "POST",
              url: XF,
              data: qF,
              compression: "best-available",
              preferSyncCompression: null == pF ? void 0 : pF.send_instantly,
              timestampMode: QF ? "body" : "capture-body",
              batchKey: null == pF ? void 0 : pF._batchKey
            }, QF && (null === (oF = qF.properties) || void 0 === oF ? void 0 : oF.$session_id) ? {
              batchGroup: qF.properties.$session_id + (qF.properties.$window_id ? `-${qF.properties.$window_id}` : "")
            } : {}), (null == pF ? void 0 : pF.transport) ? {
              transport: pF.transport
            } : {}), YF.length ? {
              fireCallbackOnDrop: !0,
              callback: FF => {
                if (FF.statusCode >= 200 && 300 > FF.statusCode)
                  for (const {
                      channel: jF,
                      update: pF
                    }
                    of YF) this._markMetaIdentifierDelivered(jF, pF.value)
              }
            } : {});
          if (!this.config.request_batching || pF && !(null == pF ? void 0 : pF._batchKey) || (null == pF ? void 0 : pF.send_instantly)) {
            var MF;
            let FF;
            !mF.transport && !mF.callback && bp(null !== (MF = this.config.request_headers) && void 0 !== MF ? MF : {}) && this._isPageUnloading && (FF = "sendBeacon"), this._send_retriable_request(mF, FF)
          } else this._requestQueue.enqueue(mF);
          return qF
        }
        _addCaptureHook(FF) {
          return this.on("eventCaptured", (jF => FF(jF.event, jF)))
        }
        getExtension(FF) {
          var jF;
          return null === (jF = this._browserClientAdapter) || void 0 === jF ? void 0 : jF.getExtension(FF)
        }
        _getBrowserClientAdapter() {
          var FF;
          return null !== (FF = this._browserClientAdapter) && void 0 !== FF ? FF : this._browserClientAdapter = new Xq(this)
        }
        _registerExtensionEventProperties(FF) {
          this._extensionEventPropertyProducers.push(FF);
          let jF = !0;
          return () => {
            if (!jF) return;
            jF = !1;
            const pF = this._extensionEventPropertyProducers.indexOf(FF); - 1 !== pF && this._extensionEventPropertyProducers.splice(pF, 1)
          }
        }
        _processCookieIdentityChange() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var jF, pF, HF;
          return !!(null === (jF = this.persistence) || void 0 === jF ? void 0 : jF.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (HF = this.sessionPersistence) || void 0 === HF || HF.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (pF = this.featureFlags) || void 0 === pF || pF.reset(), FF && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(FF, jF, pF, HF, vF) {
          if (pF = pF || new Date, !this.persistence || !this.sessionPersistence) return jF;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const WF = vF ? void 0 : this.persistence.remove_event_timer(FF);
          let tF = Do({}, jF);
          if (tF.token = this.config.token, tF.$config_defaults = this.config.defaults, this._inCookielessMode() && (tF[Qj] = !0), "$snapshot" === FF) {
            const FF = Do(Do({}, this.persistence.properties()), this.sessionPersistence.properties());
            return tF.distinct_id = FF.distinct_id, (!Yp(tF.distinct_id) && !Ip(tF.distinct_id) || Xp(tF.distinct_id)) && nW.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), tF
          }
          const KF = function(FF, jF, pF) {
            let HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var vF, WF, tF, KF;
            if (!vp) return {};
            const zF = FF ? [...SK, ...jF || []] : [],
              [CF, qF] = kH(vp),
              [gF, iF] = function(FF) {
                for (let jF = 0; jo.length > jF; jF++) {
                  const [pF, HF, oF] = jo[jF], vF = FF.match(pF);
                  if (vF) {
                    const jF = oF && FF.match(oF) || vF;
                    return [HF, (null == jF ? void 0 : jF[1]) || ""]
                  }
                }
                return ["", ""]
              }(vp),
              lF = function() {
                const FF = "u" > typeof navigator ? navigator : void 0;
                return (null == FF ? void 0 : FF.brave) ? {
                  brave: !0
                } : {}
              }(),
              sF = {};
            Op(pF) || (sF.detectGoogleSearchApp = pF);
            const ZF = {},
              yF = null === (vF = navigator) || void 0 === vF || null === (vF = vF.userAgentData) || void 0 === vF ? void 0 : vF.platform,
              JF = null === (WF = navigator) || void 0 === WF ? void 0 : WF.maxTouchPoints,
              RF = null == rj || null === (tF = rj.screen) || void 0 === tF ? void 0 : tF.width,
              DF = null == rj || null === (KF = rj.screen) || void 0 === KF ? void 0 : KF.height,
              hF = null == rj ? void 0 : rj.devicePixelRatio;
            Op(yF) || (ZF.userAgentDataPlatform = yF), Op(JF) || (ZF.maxTouchPoints = JF), Op(RF) || (ZF.screenWidth = RF), Op(DF) || (ZF.screenHeight = DF), Op(hF) || (ZF.devicePixelRatio = hF);
            const bF = eW(wW({
              $os: CF,
              $os_version: qF,
              $browser: wH(vp, navigator.vendor, lF, sF),
              $webview_app: gF,
              $webview_app_version: iF,
              $device: PH(vp),
              $device_type: NH(vp, ZF),
              $timezone: VK(),
              $timezone_offset: vz()
            }), {
              $current_url: eK(HF ? qo(null == Fp ? void 0 : Fp.href) : null == Fp ? void 0 : Fp.href, zF, cK),
              $host: null == Fp ? void 0 : Fp.host,
              $pathname: null == Fp ? void 0 : Fp.pathname,
              $raw_user_agent: vp.length > 1e3 ? vp.substring(0, 997) + "..." : vp,
              $browser_version: uH(vp, navigator.vendor, lF, sF),
              $browser_language: NK(),
              $browser_language_prefix: Fz(),
              $screen_height: null == rj ? void 0 : rj.screen.height,
              $screen_width: null == rj ? void 0 : rj.screen.width,
              $viewport_height: null == rj ? void 0 : rj.innerHeight,
              $viewport_width: null == rj ? void 0 : rj.innerWidth,
              $lib: oF.LIB_NAME,
              $lib_version: oF.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return oF.SDK_DIST_CHANNEL && (bF.$sdk_dist_channel = oF.SDK_DIST_CHANNEL), bF
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: FF,
              windowId: jF
            } = this.sessionManager.checkAndGetSessionAndWindowId(vF, pF.getTime(), !0);
            tF.$session_id = FF, tF.$window_id = jF
          }
          this.sessionPropsManager && eW(tF, this.sessionPropsManager.getSessionProps());
          try {
            var zF;
            if (this.sessionRecording) {
              const jF = this.sessionRecording.sdkDebugProperties,
                pF = !this._replayDebugPropertiesPaused && Vq(FF);
              for (const FF in jF)(pF || gp(fq, FF)) && (tF[FF] = jF[FF])
            }
            tF.$sdk_debug_retry_queue_size = null === (zF = this._retryQueue) || void 0 === zF ? void 0 : zF.length
          } catch (FF) {
            tF.$sdk_debug_error_capturing_properties = String(FF)
          }
          let CF;
          if (this.requestRouter.region === Kq && (tF.$lib_custom_api_host = this.config.api_host), CF = "$pageview" !== FF || vF ? "$pageleave" !== FF || vF ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(pF) : this.pageViewManager.doPageView(pF, HF), tF = eW(tF, CF), "$pageview" === FF && Nj && (tF.title = Nj.title), !Op(WF)) {
            const FF = pF.getTime() - WF;
            tF.$duration = parseFloat((FF / 1e3).toFixed(3))
          }
          vp && this.config.opt_out_useragent_filter && (tF.$browser_type = this._is_bot() ? "bot" : "browser");
          const qF = this.persistence.properties(),
            gF = this.sessionPersistence.properties(),
            iF = tF.$groups,
            lF = qF.$groups;
          hp(iF) && !bp(iF) && (tF.$groups = Do(Do({}, hp(lF) ? lF : {}), iF)), UW(["$referrer", "$referring_domain"], (FF => {
            FF in qF && delete gF[FF]
          }));
          const sF = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const oF of this._extensionEventPropertyProducers.slice()) try {
              eW(sF, oF())
            } catch (FF) {
              nW.error("Failed to produce browser extension event properties", FF)
            }
          tF = eW({}, KF, qF, gF, Do(Do({}, sF), tF)), tF.$is_identified = this._isIdentified(), Rp(this.config.property_denylist) ? UW(this.config.property_denylist, (function(FF) {
            delete tF[FF]
          })) : nW.error(xq + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const ZF = this.config.sanitize_properties;
          ZF && (nW.error(Lq), tF = ZF(tF, FF));
          const yF = this._hasPersonProcessing();
          return tF.$process_person_profile = yF, yF && !vF && this._requirePersonProcessing("_calculate_event_properties"), tF
        }
        _calculate_set_once_properties(FF) {
          let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var HF;
          if (!this.persistence || !this._hasPersonProcessing()) return FF;
          if (this._personProcessingSetOncePropertiesSent && !pF) return FF;
          const oF = this.persistence.get_initial_props(),
            vF = null === (HF = this.sessionPropsManager) || void 0 === HF ? void 0 : HF.getSetOnceProps();
          let WF = eW({}, oF, vF || {}, FF || {});
          const tF = this.config.sanitize_properties;
          return tF && (nW.error(Lq), WF = tF(WF, "$set_once")), jF && (this._personProcessingSetOncePropertiesSent = !0), bp(WF) ? void 0 : WF
        }
        register(FF, jF) {
          var pF;
          null === (pF = this.persistence) || void 0 === pF || pF.register(FF, jF)
        }
        register_once(FF, jF, pF) {
          var HF;
          null === (HF = this.persistence) || void 0 === HF || HF.register_once(FF, jF, pF)
        }
        register_for_session(FF) {
          var jF, pF;
          null === (jF = this.persistence) || void 0 === jF || jF.syncCookieProperties(), this._processCookieIdentityChange(), null === (pF = this.sessionPersistence) || void 0 === pF || pF.register(FF), Object.keys(FF).forEach((FF => this._sessionRegisteredPropKeys.add(FF))), this._persistSessionRegisteredPropKeys()
        }
        unregister(FF) {
          var jF;
          null === (jF = this.persistence) || void 0 === jF || jF.unregister(FF)
        }
        unregister_for_session(FF) {
          var jF;
          null === (jF = this.sessionPersistence) || void 0 === jF || jF.unregister(FF), this._sessionRegisteredPropKeys.delete(FF), this._persistSessionRegisteredPropKeys()
        }
        _register_single(FF, jF) {
          this.register({
            [FF]: jF
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((FF => {
            var jF;
            null === (jF = this.sessionPersistence) || void 0 === jF || jF.unregister(FF)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var FF;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (FF = this.sessionPersistence) || void 0 === FF ? void 0 : FF._disabled) || !Qt._is_supported()) return void Qt._remove(this._sessionRegisteredPropertiesStorageKey);
          const jF = [];
          this._sessionRegisteredPropKeys.forEach((FF => jF.push(FF))), jF.length > 0 ? Qt._set(this._sessionRegisteredPropertiesStorageKey, jF) : Qt._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(FF, jF) {
          var pF;
          return null === (pF = this.featureFlags) || void 0 === pF ? void 0 : pF.getFeatureFlag(FF, jF)
        }
        getFeatureFlagPayload(FF) {
          var jF;
          return null === (jF = this.featureFlags) || void 0 === jF ? void 0 : jF.getFeatureFlagPayload(FF)
        }
        getFeatureFlagResult(FF, jF) {
          var pF;
          return null === (pF = this.featureFlags) || void 0 === pF ? void 0 : pF.getFeatureFlagResult(FF, jF)
        }
        getAllFeatureFlags() {
          var FF, jF;
          return null !== (FF = null === (jF = this.featureFlags) || void 0 === jF ? void 0 : jF.getAllFeatureFlags()) && void 0 !== FF ? FF : []
        }
        isFeatureEnabled(FF, jF) {
          var pF, HF;
          return null !== (pF = null === (HF = this.featureFlags) || void 0 === HF ? void 0 : HF.isFeatureEnabled(FF, jF)) && void 0 !== pF ? pF : null == jF ? void 0 : jF.defaultValue
        }
        reloadFeatureFlags() {
          var FF;
          null === (FF = this.featureFlags) || void 0 === FF || FF.reloadFeatureFlags()
        }
        updateFlags(FF, jF, pF) {
          var HF;
          null === (HF = this.featureFlags) || void 0 === HF || HF.updateFlags(FF, jF, pF)
        }
        updateEarlyAccessFeatureEnrollment(FF, jF, pF) {
          var HF;
          null === (HF = this.featureFlags) || void 0 === HF || HF.updateEarlyAccessFeatureEnrollment(FF, jF, pF)
        }
        getEarlyAccessFeatures(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            pF = arguments.length > 2 ? arguments[2] : void 0;
          var HF;
          return null === (HF = this.featureFlags) || void 0 === HF ? void 0 : HF.getEarlyAccessFeatures(FF, jF, pF)
        }
        on(FF, jF) {
          return this._internalEventEmitter.on(FF, jF)
        }
        onFeatureFlags(FF) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(FF) : (FF([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(FF) {
          return this.surveys ? this.surveys.onSurveysLoaded(FF) : (FF([], {
            isLoaded: !1,
            error: Tq
          }), () => {})
        }
        onSessionId(FF) {
          var jF, pF;
          return null !== (jF = null === (pF = this.sessionManager) || void 0 === pF ? void 0 : pF.onSessionId(FF)) && void 0 !== jF ? jF : () => {}
        }
        getSurveys(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(FF, jF) : FF([], {
            isLoaded: !1,
            error: Tq
          })
        }
        getActiveMatchingSurveys(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(FF, jF) : FF([], {
            isLoaded: !1,
            error: Tq
          })
        }
        onActiveMatchingSurveysChanged(FF) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(FF) : (FF([], {
            isLoaded: !1,
            error: Tq
          }), () => {})
        }
        renderSurvey(FF, jF) {
          var pF;
          null === (pF = this.surveys) || void 0 === pF || pF.renderSurvey(FF, jF)
        }
        displaySurvey(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zq;
          var pF;
          null === (pF = this.surveys) || void 0 === pF || pF.displaySurvey(FF, jF)
        }
        cancelPendingSurvey(FF) {
          var jF;
          null === (jF = this.surveys) || void 0 === jF || jF.cancelPendingSurvey(FF)
        }
        canRenderSurvey(FF) {
          var jF, pF;
          return null !== (jF = null === (pF = this.surveys) || void 0 === pF ? void 0 : pF.canRenderSurvey(FF)) && void 0 !== jF ? jF : {
            visible: !1,
            disabledReason: Tq
          }
        }
        canRenderSurveyAsync(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var pF, HF;
          return null !== (pF = null === (HF = this.surveys) || void 0 === HF ? void 0 : HF.canRenderSurveyAsync(FF, jF)) && void 0 !== pF ? pF : Promise.resolve({
            visible: !1,
            disabledReason: Tq
          })
        }
        _validateIdentifyId(FF) {
          return !FF || Xp(FF) ? (nW.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === FF ? (nW.critical(`The string "${FF}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(FF.toLowerCase()) && !["undefined", "null"].includes(FF.toLowerCase()) || (nW.critical(`The string "${FF}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(FF, jF, pF) {
          if (!this.__loaded || !this.persistence) return nW.uninitializedWarning("posthog.identify");
          if (Ip(FF) && (FF = FF.toString(), nW.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(FF)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const HF = this.get_distinct_id(),
            oF = this.persistence.syncCookieProperties() && this.get_distinct_id() !== HF,
            vF = this._processCookieIdentityChange(!1),
            WF = this.persistence._beginCookieSyncSuppression();
          let tF = !1;
          try {
            const HF = this.get_distinct_id();
            this.register({
              $user_id: FF
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: HF
            }, ""), FF !== HF && FF !== this.get_property("__alias") && (this.unregister(QF), this.register({
              distinct_id: FF
            }));
            const WF = (this.persistence.get_property("$user_state") || "anonymous") === Aj,
              zF = FF !== HF,
              CF = !zF && WF;
            if (zF && WF) {
              var KF;
              const oF = this.config.reuseAnonymousId ? {
                distinct_id: FF
              } : {
                distinct_id: FF,
                $anon_distinct_id: HF
              };
              this.persistence.set_property(Jj, Uj), this.setPersonPropertiesForFlags({
                $set: jF || {},
                $set_once: pF || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", oF, {
                $set: jF || {},
                $set_once: pF || {}
              }) && (this._cachedPersonProperties = tq(FF, jF, pF)), null === (KF = this.featureFlags) || void 0 === KF || KF.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : HF)
            } else if (CF) {
              this.persistence.set_property(Jj, Uj);
              const HF = jF || {},
                oF = pF || {};
              this.setPersonPropertiesForFlags({
                $set: HF,
                $set_once: oF
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: HF,
                $set_once: oF
              }) && (this._cachedPersonProperties = tq(FF, jF, pF))
            } else(jF || pF) && this.setPersonProperties(jF, pF);
            zF || oF || vF ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(ZF)) : CF && (jF || pF) && this.reloadFeatureFlags(), tF = !0
          } finally {
            WF && this.persistence._endCookieSyncSuppression(tF)
          }
        }
        setPersonProperties(FF, jF) {
          if (!FF && !jF) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const pF = tq(this.get_distinct_id(), FF, jF);
          this._cachedPersonProperties !== pF ? (this.setPersonPropertiesForFlags({
            $set: FF || {},
            $set_once: jF || {}
          }, !0), this.capture("$set", {
            $set: FF || {},
            $set_once: jF || {}
          }) && (this._cachedPersonProperties = pF)) : nW.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(FF) {
          var jF;
          const pF = (Rp(FF) ? FF : [FF]).filter((FF => Yp(FF) && FF.length > 0));
          0 !== pF.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (jF = this.featureFlags) || void 0 === jF || jF.unsetPersonPropertiesForFlags(pF, !0), this.capture("$set", {
            $unset: pF
          }), this._cachedPersonProperties = null)
        }
        group(FF, jF, pF) {
          var HF;
          if (!FF || !jF) return void nW.error("posthog.group requires a group type and group key");
          null === (HF = this.persistence) || void 0 === HF || HF.syncCookieProperties(), this._processCookieIdentityChange();
          const oF = this.getGroups(),
            vF = oF[FF] !== jF;
          if (vF && this.resetGroupPropertiesForFlags(FF), this.register({
              $groups: Do(Do({}, oF), {}, {
                [FF]: jF
              })
            }), (vF || pF) && this._hasPersonProcessing()) {
            const HF = {
              $group_type: FF,
              $group_key: jF
            };
            pF && (HF.$group_set = pF), this.capture(uj, HF)
          }
          pF && this.setGroupPropertiesForFlags({
            [FF]: pF
          }), vF && !pF && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(FF) {
          let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var pF;
          null === (pF = this.featureFlags) || void 0 === pF || pF.setPersonPropertiesForFlags(FF, jF)
        }
        resetPersonPropertiesForFlags() {
          let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var jF;
          null === (jF = this.featureFlags) || void 0 === jF || jF.resetPersonPropertiesForFlags(FF)
        }
        setGroupPropertiesForFlags(FF) {
          let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var pF;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (pF = this.featureFlags) || void 0 === pF || pF.setGroupPropertiesForFlags(FF, jF))
        }
        resetGroupPropertiesForFlags(FF) {
          var jF;
          null === (jF = this.featureFlags) || void 0 === jF || jF.resetGroupPropertiesForFlags(FF)
        }
        reset(FF) {
          const jF = Tp(FF) ? FF : null == FF ? void 0 : FF.resetDeviceID,
            pF = Tp(FF) || null == FF ? void 0 : FF.bootstrap;
          this._reset(jF, !1, pF)
        }
        _reset(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            pF = arguments.length > 2 ? arguments[2] : void 0;
          var HF, oF, vF, WF, tF, KF;
          if (nW.info("reset"), !this.__loaded) return nW.uninitializedWarning("posthog.reset");
          const zF = null == pF ? void 0 : pF.sessionID;
          this.config.bootstrap = pF || (null === (HF = this._originalUserConfig) || void 0 === HF ? void 0 : HF.bootstrap) || {}, null === (oF = this.featureFlags) || void 0 === oF || null === (vF = oF.updateConfig) || void 0 === vF || vF.call(oF, this.config, this._shouldDisableFlags());
          const CF = this.get_property(YF),
            qF = this.get_property(XF),
            gF = this.get_property(GF);
          null === (WF = this.sessionRecording) || void 0 === WF || WF.flushBeforeIdentityReset();
          const iF = this.is_capturing();
          jF || this.consent.reset(), jF || !iF || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const lF = null === (tF = this.persistence) || void 0 === tF || null === (KF = tF._beginCookieSyncSuppression) || void 0 === KF ? void 0 : KF.call(tF),
            sF = this._isConsentTransition;
          this._isConsentTransition = sF || jF;
          let ZF = !1;
          try {
            var yF, JF, RF, DF, hF, bF, OF, QF, mF, IF, MF, TF, LF;
            if (null === (yF = this.persistence) || void 0 === yF || yF.clear(), null === (JF = this.sessionPersistence) || void 0 === JF || JF.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Op(gF) || null === (IF = this.persistence) || void 0 === IF || IF.register({
                $session_recording_remote_config: gF
              }), null === (RF = this.surveys) || void 0 === RF || RF.reset(), null === (DF = this.featureFlags) || void 0 === DF || DF.reset(), null === (hF = this.conversations) || void 0 === hF || hF.reset(), null === (bF = this.logs) || void 0 === bF || bF.reset(), null === (OF = this.metrics) || void 0 === OF || OF.reset(), null === (QF = this.persistence) || void 0 === QF || QF.set_property("$user_state", "anonymous"), null === (mF = this.sessionManager) || void 0 === mF || mF.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Xj,
              $device_id: null
            }, "");
            else {
              const jF = this.config.get_device_id(vt());
              this.register_once({
                distinct_id: jF,
                $device_id: FF ? jF : CF
              }, ""), FF || Op(qF) || this.register({
                [XF]: qF
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), pF && (pF.distinctID && !this._inCookielessMode() && (null === (LF = this.persistence) || void 0 === LF || LF.set_property("$user_state", pF.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: pF.distinctID
              })), null === (MF = this.featureFlags) || void 0 === MF || MF.initialize(), !mp(zF) && !(null === (TF = this.sessionManager) || void 0 === TF ? void 0 : TF.setBootstrapSessionId(zF, !0)))) {
              const FF = Do({}, pF);
              delete FF.sessionID, this.config.bootstrap = FF
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, ZF = !0
          } finally {
            var xF, fF;
            this._isConsentTransition = sF, lF && (null === (xF = this.persistence) || void 0 === xF || null === (fF = xF._endCookieSyncSuppression) || void 0 === fF || fF.call(xF, ZF))
          }
          this.reloadFeatureFlags()
        }
        shutdown(FF) {
          var jF = this;
          return ep((function*() {
            if (!jF.__loaded) return void nW.uninitializedWarning("posthog.shutdown");
            jF._isShutdown = !0, clearTimeout(jF._extensionInitTimeout), jF._extensionInitTimeout = void 0;
            const FF = jF._featureFlagsReloadingUnsubscribe;
            jF._featureFlagsReloadingUnsubscribe = void 0;
            for (const pF of [() => {
                var FF;
                return null === (FF = jF.sessionRecording) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = jF.logs) || void 0 === FF ? void 0 : FF.flushLogs("sendBeacon")
              }, () => {
                var FF;
                return null === (FF = jF.metrics) || void 0 === FF ? void 0 : FF.flush("sendBeacon")
              }, () => {
                var FF;
                return null === (FF = jF.metrics) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = jF.logs) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = jF.surveys) || void 0 === FF ? void 0 : FF.dispose()
              }, () => {
                var FF;
                return null === (FF = jF.autocapture) || void 0 === FF ? void 0 : FF.dispose()
              }, () => null == FF ? void 0 : FF(), () => {
                var FF;
                return null === (FF = jF._requestQueue) || void 0 === FF ? void 0 : FF.unload()
              }, () => {
                var FF;
                return null === (FF = jF._retryQueue) || void 0 === FF ? void 0 : FF.unload()
              }, () => {
                var FF;
                return null === (FF = jF.featureFlags) || void 0 === FF ? void 0 : FF.destroy()
              }, () => {
                var FF;
                return null === (FF = jF.persistence) || void 0 === FF ? void 0 : FF.destroy()
              }, () => {
                var FF;
                return null === (FF = jF.sessionPersistence) || void 0 === FF ? void 0 : FF.destroy()
              }]) try {
              const FF = pF();
              FF && Dp(FF.then) && FF.then(void 0, (FF => {
                nW.error("Error during shutdown", FF)
              }))
            } catch (FF) {
              nW.error("Error during shutdown", FF)
            }
          }))()
        }
        setIdentity(FF, jF) {
          var pF;
          delete this.config.identity_claims, this.config.identity_distinct_id = FF, this.config.identity_hash = jF, this.alias(FF), null === (pF = this.conversations) || void 0 === pF || pF._onIdentityChanged()
        }
        clearIdentity() {
          var FF;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (FF = this.conversations) || void 0 === FF || FF._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var FF, jF;
          return null !== (FF = null === (jF = this.sessionManager) || void 0 === jF ? void 0 : jF.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== FF ? FF : ""
        }
        get_session_replay_url(FF) {
          if (!this.sessionManager) return "";
          const {
            sessionId: jF,
            sessionStartTimestamp: pF
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let HF = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${jF}`);
          if ((null == FF ? void 0 : FF.withTimestamp) && pF) {
            var oF;
            const jF = null !== (oF = FF.timestampLookBack) && void 0 !== oF ? oF : 10;
            if (!pF) return HF;
            HF += `?t=${Math.max(Math.floor(((new Date).getTime()-pF)/1e3)-jF,0)}`
          }
          return HF
        }
        alias(FF, jF) {
          return FF === this.get_property("$people_distinct_id") ? (nW.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Op(jF) && (jF = this.get_distinct_id()), FF !== jF ? (this._register_single(QF, FF), this.capture("$create_alias", {
            alias: FF,
            distinct_id: jF
          })) : (nW.warn("alias matches current distinct_id - skipping api call."), this.identify(FF), -1)) : void 0
        }
        set_config(FF) {
          const jF = Do({}, this.config);
          if (hp(FF)) {
            var pF, HF, oF, WF, tF, KF, zF, CF, qF, gF, iF, lF, sF, ZF;
            eW(this.config, Sq(FF));
            const hF = this._is_persistence_disabled();
            if (this.persistence) {
              const FF = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var yF, JF;
              if (FF && this.sessionPersistence !== this.persistence && (null === (yF = this.sessionPersistence) || void 0 === yF || yF.remove(), null === (JF = this.sessionPersistence) || void 0 === JF || JF.destroy()), this.persistence.update_config(this.config, jF, hF), FF) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Jz(Do(Do({}, this.config), {}, {
                persistence: "sessionStorage"
              }), hF, !1);
              else {
                var RF;
                null === (RF = this.sessionPersistence) || void 0 === RF || RF.update_config(Do(Do({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), Do(Do({}, jF), {}, {
                  persistence: "sessionStorage"
                }), hF)
              }
            }
            const bF = this._checkLocalStorageForDebug(this.config.debug);
            var DF;
            Tp(bF) && (this.config.debug = bF), Tp(this.config.debug) && (this.config.debug ? (vF.DEBUG = !0, gt._is_supported() && gt._set("ph_debug", !0), nW.info("set_config", {
              config: FF,
              oldConfig: jF,
              newConfig: Do({}, this.config)
            })) : (vF.DEBUG = !1, gt._is_supported() && gt._remove("ph_debug"))), null === (pF = this.featureFlags) || void 0 === pF || null === (HF = pF.updateConfig) || void 0 === HF || HF.call(pF, this.config, this._shouldDisableFlags()), null === (oF = this.exceptionObserver) || void 0 === oF || oF.onConfigChange(), null === (WF = this.exceptions) || void 0 === WF || WF.onConfigChange(), null === (tF = this.metrics) || void 0 === tF || tF.onConfigChange(), null === (KF = this.webMCP) || void 0 === KF || KF.startIfEnabled(), null === (zF = this.sessionRecording) || void 0 === zF || zF.startIfEnabledOrStop(), null === (CF = this.tracingHeaders) || void 0 === CF || CF.startIfEnabledOrStop(), null === (qF = this.autocapture) || void 0 === qF || qF.startIfEnabled(), null === (gF = this.heatmaps) || void 0 === gF || gF.startIfEnabled(), ("capture_pageview" in FF || "disable_capture_url_hashes" in FF) && (null === (DF = this.historyAutocapture) || void 0 === DF || DF.startIfEnabledOrStop()), null === (iF = this.exceptionObserver) || void 0 === iF || iF.startIfEnabledOrStop(), null === (lF = this.deadClicksAutocapture) || void 0 === lF || lF.startIfEnabledOrStop(), null === (sF = this.surveys) || void 0 === sF || sF.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (ZF = this.externalIntegrations) || void 0 === ZF || ZF.startIfEnabledOrStop(), !jF.segment && this.config.segment && this.persistence && QK(this, Iq, !1)
          }
        }
        _overrideSDKInfo(FF, jF) {
          vF.LIB_NAME = FF, vF.LIB_VERSION = jF
        }
        startSessionRecording(FF) {
          const jF = !0 === FF,
            pF = {
              sampling: jF || !!(null == FF ? void 0 : FF.sampling),
              linked_flag: jF || !!(null == FF ? void 0 : FF.linked_flag),
              url_trigger: jF || !!(null == FF ? void 0 : FF.url_trigger),
              event_trigger: jF || !!(null == FF ? void 0 : FF.event_trigger)
            };
          var HF, oF, vF, WF, tF;
          Object.values(pF).some(Boolean) && (null === (HF = this.sessionManager) || void 0 === HF || HF.checkAndGetSessionAndWindowId(), pF.sampling && (null === (oF = this.sessionRecording) || void 0 === oF || oF.overrideSampling()), pF.linked_flag && (null === (vF = this.sessionRecording) || void 0 === vF || vF.overrideLinkedFlag()), pF.url_trigger && (null === (WF = this.sessionRecording) || void 0 === WF || WF.overrideTrigger("url")), pF.event_trigger && (null === (tF = this.sessionRecording) || void 0 === tF || tF.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var FF;
          return !!(null === (FF = this.sessionRecording) || void 0 === FF ? void 0 : FF.started)
        }
        captureException(FF, jF) {
          try {
            if (!this.exceptions) return;
            const pF = this.exceptions.buildProperties(FF, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(Do(Do({}, pF), jF))
          } catch (FF) {
            return
          }
        }
        addExceptionStep(FF, jF) {
          var pF;
          null === (pF = this.exceptions) || void 0 === pF || pF.addExceptionStep(FF, jF)
        }
        captureLog(FF) {
          var jF;
          null === (jF = this.logs) || void 0 === jF || jF.captureLog(FF)
        }
        get logger() {
          var jF, pF;
          return null !== (jF = null === (pF = this.logs) || void 0 === pF ? void 0 : pF.logger) && void 0 !== jF ? jF : FF._noopLogger
        }
        startExceptionAutocapture(FF) {
          this.set_config({
            capture_exceptions: null == FF || FF
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(FF) {
          var jF, pF;
          return null !== (jF = null === (pF = this.toolbar) || void 0 === pF ? void 0 : pF.loadToolbar(FF)) && void 0 !== jF && jF
        }
        get_property(FF) {
          var jF;
          return null === (jF = this.persistence) || void 0 === jF ? void 0 : jF.props[FF]
        }
        getSessionProperty(FF) {
          var jF;
          return null === (jF = this.sessionPersistence) || void 0 === jF ? void 0 : jF.props[FF]
        }
        toString() {
          var FF;
          let jF = null !== (FF = this.config.name) && void 0 !== FF ? FF : Aq;
          return jF !== Aq && (jF = "posthog." + jF), jF
        }
        _isIdentified() {
          var FF, jF;
          return "identified" === (null === (FF = this.persistence) || void 0 === FF ? void 0 : FF.get_property("$user_state")) || "identified" === (null === (jF = this.sessionPersistence) || void 0 === jF ? void 0 : jF.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var FF, jF;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && bp(this.getGroups()) && !(null === (FF = this.persistence) || void 0 === FF || null === (FF = FF.props) || void 0 === FF ? void 0 : FF.__alias) && !(null === (jF = this.persistence) || void 0 === jF || null === (jF = jF.props) || void 0 === jF ? void 0 : jF.$epp))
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
        _requirePersonProcessing(FF) {
          return "never" === this.config.person_profiles ? (nW.error(FF + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Yj, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const FF = this.consent.isOptedOut();
          return this.config.disable_persistence || FF && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var FF, jF;
          const pF = this._is_persistence_disabled();
          var HF, oF, vF;
          return this.is_capturing() || null === (HF = this.logs) || void 0 === HF || HF._onOptOut(), (null === (FF = this.persistence) || void 0 === FF ? void 0 : FF._disabled) !== pF && (null === (oF = this.persistence) || void 0 === oF || oF.set_disabled(pF)), (null === (jF = this.sessionPersistence) || void 0 === jF ? void 0 : jF._disabled) !== pF && (null === (vF = this.sessionPersistence) || void 0 === vF || vF.set_disabled(pF)), this._persistSessionRegisteredPropKeys(), pF
        }
        opt_in_capturing(jF) {
          var pF;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var HF, oF, vF, WF, tF, KF;
              null === (HF = this.sessionRecording) || void 0 === HF || HF.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (oF = this.sessionManager) || void 0 === oF || oF.destroy(), null === (vF = this.pageViewManager) || void 0 === vF || vF.destroy(), this.sessionManager = new PC(this), this.pageViewManager = new TK(this), this.persistence && (this.sessionPropsManager = new cC(this, this.sessionManager, this.persistence));
              const jF = null !== (WF = null === (tF = this.config.__extensionClasses) || void 0 === tF ? void 0 : tF.sessionRecording) && void 0 !== WF ? WF : null === (KF = FF.__defaultExtensionClasses) || void 0 === KF ? void 0 : KF.sessionRecording;
              var zF, CF;
              jF && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new jF(this)), this._lastRemoteConfig && (null === (zF = this.sessionRecording) || void 0 === zF || null === (CF = zF.onRemoteConfig) || void 0 === CF || CF.call(zF, this._lastRemoteConfig)))
            }
            var qF, gF;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (pF = this.sessionRecording) || void 0 === pF || pF.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (qF = this.surveys) || void 0 === qF || qF.loadIfEnabled()), (Op(null == jF ? void 0 : jF.captureEventName) || (null == jF ? void 0 : jF.captureEventName)) && this.capture(null !== (gF = null == jF ? void 0 : jF.captureEventName) && void 0 !== gF ? gF : "$opt_in", null == jF ? void 0 : jF.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else nW.warn(Mq)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : nW.warn(Mq)
        }
        _enterCookielessMode() {
          var FF, jF;
          const pF = this.sessionRecording;
          null == pF || pF.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Xj,
            $device_id: null
          }), this._removeExtension(pF), this.sessionRecording = void 0, null === (FF = this.sessionManager) || void 0 === FF || FF.destroy(), null === (jF = this.pageViewManager) || void 0 === jF || jF.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const FF = this.consent.consent;
          return 1 === FF ? "granted" : 0 === FF ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return Pj ? NC(Pj, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          Nj && ("visible" === Nj.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(Sj, {
            title: Nj.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (Nj.removeEventListener(hF, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), kW(Nj, hF, this._visibilityStateListener)))
        }
        debug(FF) {
          !1 === FF ? (null == rj || rj.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == rj || rj.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const FF = this._originalUserConfig || {};
          return "advanced_disable_flags" in FF ? !!FF.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (nW.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(FF, jF, pF, HF, oF) {
            const vF = jF in FF && !mp(FF[jF]),
              WF = pF in FF && !mp(FF[pF]);
            return vF ? FF[jF] : !!WF && (oF && oF.warn(`Config field '${pF}' is deprecated. Please use '${jF}' instead. The old field will be removed in a future major version.`), FF[pF])
          }(FF, "advanced_disable_flags", "advanced_disable_decide", 0, nW)
        }
        _runBeforeSend(FF) {
          var jF;
          if (mp(this.config.before_send)) return FF;
          const pF = Object.keys(null !== (jF = FF.properties) && void 0 !== jF ? jF : {}).filter(xp),
            HF = Rp(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let oF = FF;
          for (const vF of HF) try {
            if (oF = vF(oF), mp(oF)) {
              const jF = `Event '${FF.event}' was rejected in beforeSend function`;
              return Lp(FF.event) ? nW.warn(`${jF}. This can cause unexpected behavior.`) : nW.info(jF), null
            }
            oF.properties && !bp(oF.properties) || nW.warn(`Event '${FF.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (jF) {
            return nW.error(`Error in beforeSend function for event '${FF.event}':`, jF), null
          }
          for (const vF of pF)
            if (oF.properties && mp(oF.properties[vF])) return nW.warn(`Event '${FF.event}' had its '${vF}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return oF
        }
        getPageViewId() {
          var FF;
          return null === (FF = this.pageViewManager._currentPageview) || void 0 === FF ? void 0 : FF.pageViewId
        }
        captureTraceFeedback(FF, jF) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(FF),
            $ai_feedback_text: jF
          })
        }
        captureTraceMetric(FF, jF, pF) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(FF),
            $ai_metric_name: jF,
            $ai_metric_value: String(pF)
          })
        }
        _checkLocalStorageForDebug(FF) {
          const jF = Tp(FF) && !FF,
            pF = gt._is_supported() && "true" === gt._get("ph_debug");
          return !jF && (!!pF || FF)
        }
      };
    cq.__defaultExtensionClasses = {}, cq._noopLogger = (() => {
        const FF = () => {};
        return {
          trace: FF,
          debug: FF,
          info: FF,
          warn: FF,
          error: FF,
          fatal: FF
        }
      })(),
      function(FF, jF) {
        for (let pF = 0; jF.length > pF; pF++) FF.prototype[jF[pF]] = SW(FF.prototype[jF[pF]])
      }(cq, ["identify"]);
    var uq = class {
      constructor(FF) {
        this.disabled = !1 === FF;
        const jF = hp(FF) ? FF : {};
        this.thresholdPx = jF.threshold_px || 30, this.timeoutMs = jF.timeout_ms || 1e3, this.clickCount = jF.click_count || 3, this.clicks = []
      }
      isRageClick(FF, jF, pF) {
        if (this.disabled) return !1;
        const HF = this.clicks[this.clicks.length - 1];
        if (HF && Math.abs(FF - HF.x) + Math.abs(jF - HF.y) < this.thresholdPx && this.timeoutMs > pF - HF.timestamp) {
          if (this.clicks.push({
              x: FF,
              y: jF,
              timestamp: pF
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: FF,
          y: jF,
          timestamp: pF
        }];
        return !1
      }
    };
    const rq = "$copy_autocapture",
      kq = BW("[AutoCapture]");

    function Pq(FF, jF) {
      return jF.length > FF ? jF.slice(0, FF) + "..." : jF
    }

    function Nq(FF) {
      if (FF.previousElementSibling) return FF.previousElementSibling;
      let jF = FF;
      do {
        jF = jF.previousSibling
      } while (jF && !Tt(jF));
      return jF
    }
    var Fg = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(FF) {
          var jF;
          if (!tK(FF)) return !0;
          const pF = null !== (jF = this._refreshConfig().css_selector_ignorelist) && void 0 !== jF ? jF : wt,
            HF = new Set;
          let oF = FF;
          for (; oF;) {
            if (HF.size >= 1e3 || HF.has(oF)) return !0;
            HF.add(oF);
            const FF = oF,
              jF = dt(FF);
            if (gp(jF, "ph-no-capture") || gp(jF, "ph-sensitive") || KK(FF) || pF.some((jF => et(FF, jF)))) return !0;
            const vF = oF.parentNode;
            oF = ft(vF) ? vF.host : vF && Tt(vF) ? vF : null
          }
          return !1
        }
        _trackPointer(FF) {
          if (!this.isEnabled || "pointercancel" === FF.type) return void this._clearPointer();
          if ("pointerdown" === FF.type) {
            this._clearPointer();
            const pF = At(FF);
            var jF;
            return void(FF.isPrimary && 0 === FF.button && !FF.ctrlKey && pF && Tt(pF) && (this._pointerDown = {
              target: pF,
              excluded: this._isExcludedPointerTarget(pF),
              id: FF.pointerId,
              x: FF.clientX,
              y: FF.clientY,
              released: !1,
              distinctId: null === (jF = this._client) || void 0 === jF ? void 0 : jF.distinctId
            }))
          }
          const pF = this._pointerDown;
          pF && (FF.pointerId !== pF.id || Math.abs(FF.clientX - pF.x) > 5 || Math.abs(FF.clientY - pF.y) > 5 ? this._clearPointer() : "pointerup" === FF.type && (pF.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(FF) {
          var jF;
          const pF = this._pointerDown;
          this._clearPointer();
          const HF = At(FF);
          if ((null == pF ? void 0 : pF.released) && pF.target.isConnected && pF.distinctId === (null === (jF = this._client) || void 0 === jF ? void 0 : jF.distinctId) && FF.pointerId === pF.id && (FF.detail > 0 || "touch" === FF.pointerType || "pen" === FF.pointerType) && 0 === FF.button && 5 >= Math.abs(FF.clientX - pF.x) && 5 >= Math.abs(FF.clientY - pF.y) && HF && (Lt(HF, "html") || Lt(HF, "body"))) {
            var oF;
            if (pF.excluded) return null;
            const FF = null !== (oF = this._refreshConfig().css_selector_ignorelist) && void 0 !== oF ? oF : wt;
            return [HF, null == Nj ? void 0 : Nj.documentElement, null == Nj ? void 0 : Nj.body].some((jF => {
              if (!jF) return !1;
              const pF = dt(jF);
              return gp(pF, "ph-no-capture") || gp(pF, "ph-sensitive") || !tK(jF) || KK(jF) || FF.some((FF => et(jF, FF)))
            })) ? null : pF.target
          }
        }
        constructor(FF) {
          this._configSource = FF, this.name = Dq, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new uq(this._config.rageclick), this._elementSelectors = null
        }
        setup(FF) {
          this._compileUrlPatterns(), this._client = FF;
          const jF = FF.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? jF.dispose() : (this._remoteConfigSubscription = jF, this.startIfEnabled())
        }
        dispose() {
          var FF;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (FF = this._remoteConfigSubscription) || void 0 === FF || FF.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var FF, jF;
          return this._refreshConfig(), this._config.url_allowlist = null === (FF = this._config.url_allowlist) || void 0 === FF ? void 0 : FF.map((FF => new RegExp(FF))), this._config.url_ignorelist = null === (jF = this._config.url_ignorelist) || void 0 === jF ? void 0 : jF.map((FF => new RegExp(FF))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void kq.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!rj || !Nj) return;
          const FF = this._domEventHandler = FF => {
            FF = FF || (null == rj ? void 0 : rj.event);
            try {
              if ("blur" === FF.type) return void this._clearPointer();
              if (0 === FF.type.indexOf("pointer")) return void this._trackPointer(FF);
              const jF = "click" === FF.type ? this._recoverClickTarget(FF) : void 0;
              if (Qp(jF)) return;
              this._captureEvent(FF, "$autocapture", jF)
            } catch (FF) {
              kq.error("Failed to capture event", FF)
            }
          };
          if (kW(rj, "blur", FF), kW(Nj, "submit", FF, {
              capture: !0
            }), kW(Nj, "change", FF, {
              capture: !0
            }), kW(Nj, "click", FF, {
              capture: !0
            }), UW(["pointerdown", "pointermove", "pointerup", "pointercancel"], (jF => {
              kW(Nj, jF, FF, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const FF = this._copiedTextHandler = FF => {
              FF = FF || (null == rj ? void 0 : rj.event);
              try {
                this._captureEvent(FF, rq)
              } catch (FF) {
                kq.error("Failed to capture clipboard event", FF)
              }
            };
            kW(Nj, "copy", FF, {
              capture: !0
            }), kW(Nj, "cut", FF, {
              capture: !0
            }), kW(Nj, "paste", FF, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == rj || rj.removeEventListener("blur", this._domEventHandler), UW(["pointerdown", "pointermove", "pointerup", "pointercancel"], (FF => {
            null == Nj || Nj.removeEventListener(FF, this._domEventHandler, !0)
          })), null == Nj || Nj.removeEventListener("submit", this._domEventHandler, !0), null == Nj || Nj.removeEventListener("change", this._domEventHandler, !0), null == Nj || Nj.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == Nj || Nj.removeEventListener("copy", this._copiedTextHandler, !0), null == Nj || Nj.removeEventListener("cut", this._copiedTextHandler, !0), null == Nj || Nj.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(FF) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !FF.ok) return void this.startIfEnabled();
          const jF = FF.config;
          jF.elementsChainAsString && (this._elementsChainAsString = jF.elementsChainAsString);
          const pF = jF.autocapture_opt_out;
          var HF;
          Tp(pF) && (null === (HF = this._client) || void 0 === HF || HF.kv.set("$autocapture_disabled_server_side", pF), this._isDisabledServerSide = pF), this.startIfEnabled()
        }
        setElementSelectors(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          FF.size ? this._elementSelectorsByOwner.set(jF, new Set(FF)) : this._elementSelectorsByOwner.delete(jF);
          const pF = new Set;
          this._elementSelectorsByOwner.forEach((FF => {
            FF.forEach((FF => pF.add(FF)))
          })), this._elementSelectors = pF
        }
        getElementSelectors(FF, jF) {
          var pF;
          const HF = [];
          return null === (pF = this._elementSelectors) || void 0 === pF || pF.forEach((pF => {
            const oF = null == Nj ? void 0 : Nj.querySelectorAll(pF);
            null == oF || oF.forEach((oF => {
              FF !== oF && jF !== oF || gp(HF, pF) || HF.push(pF)
            }))
          })), HF
        }
        get isEnabled() {
          var FF, jF;
          if (this._disposed) return !1;
          const pF = null === (FF = this._client) || void 0 === FF ? void 0 : FF.kv.get(fF),
            HF = this._isDisabledServerSide,
            oF = this._refreshConfig();
          if (!oF.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const vF = oF.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Qp(HF) && !Tp(pF) && !vF) return !1;
          const WF = null !== (jF = this._isDisabledServerSide) && void 0 !== jF ? jF : !!pF;
          return !!oF.enabled && !WF
        }
        _captureEvent(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            pF = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let HF = pF || At(FF);
          xt(HF) && (HF = HF.parentNode || null);
          const oF = this._compileUrlPatterns();
          var vF;
          "$autocapture" === jF && "click" === FF.type && FF instanceof MouseEvent && oF.rageclick && (null === (vF = this.rageclicks) || void 0 === vF ? void 0 : vF.isRageClick(FF.clientX, FF.clientY, FF.timeStamp || (new Date).getTime())) && oK(HF, oF.rageclick) && this._captureEvent(FF, "$rageclick", pF);
          const WF = jF === rq,
            tF = WF ? Do(Do({}, oF), {}, {
              dom_event_allowlist: void 0
            }) : oF;
          if (HF && function(FF, jF, pF, HF, oF, vF) {
              var WF;
              if (!rj || vK(FF)) return !1;
              if ((null == pF ? void 0 : pF.url_allowlist) && !Et(pF.url_allowlist, vF)) return !1;
              if ((null == pF ? void 0 : pF.url_ignorelist) && Et(pF.url_ignorelist, vF)) return !1;
              if (null == pF ? void 0 : pF.dom_event_allowlist) {
                const FF = pF.dom_event_allowlist;
                if (FF && !FF.some((FF => jF.type === FF))) return !1
              }
              const {
                parentIsUsefulElement: tF,
                targetElementList: KF
              } = WK(FF, HF);
              if (! function(FF, jF) {
                  const pF = null == jF ? void 0 : jF.element_allowlist;
                  if (Op(pF)) return !0;
                  for (const HF of FF)
                    if (pF.some((FF => HF.tagName.toLowerCase() === FF))) return !0;
                  return !1
                }(KF, pF)) return !1;
              if (!Gt(KF, null == pF ? void 0 : pF.css_selector_allowlist)) return !1;
              if (Gt(KF, null !== (WF = null == pF ? void 0 : pF.css_selector_ignorelist) && void 0 !== WF ? WF : wt)) return !1;
              try {
                const pF = rj.getComputedStyle(FF);
                if (pF && "pointer" === pF.getPropertyValue("cursor") && "click" === jF.type) return !0
              } catch (FF) {}
              const zF = FF.tagName.toLowerCase();
              switch (zF) {
                case "html":
                  return !1;
                case "form":
                  return (oF || ["submit"]).indexOf(jF.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (oF || ["change", "click"]).indexOf(jF.type) >= 0;
                default:
                  return tF ? (oF || ["click"]).indexOf(jF.type) >= 0 : (oF || ["click"]).indexOf(jF.type) >= 0 && (Ut.indexOf(zF) > -1 || "true" === FF.getAttribute("contenteditable"))
              }
            }(HF, FF, tF, WF, WF ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: oF.getCurrentUrl
              }
            })) {
            var KF;
            const {
              props: pF,
              explicitNoCapture: vF,
              target: WF
            } = function(FF, jF) {
              let {
                e: pF,
                maskAllElementAttributes: HF,
                maskAllText: oF,
                elementAttributeIgnoreList: vF,
                elementsChainAsString: WF,
                disableCaptureUrlHashes: tF
              } = jF;
              var KF, zF;
              if (!Tt(FF)) return {
                props: {}
              };
              const CF = [FF],
                qF = new Set([FF]);
              let gF = FF;
              for (; gF.parentNode && !Lt(gF, "body") && 1e3 > CF.length;)
                if (ft(gF.parentNode)) {
                  const FF = gF.parentNode.host;
                  if (qF.has(FF)) break;
                  qF.add(FF), CF.push(FF), gF = FF
                } else {
                  if (!Tt(gF.parentNode)) break;
                  if (qF.has(gF.parentNode)) break;
                  qF.add(gF.parentNode), CF.push(gF.parentNode), gF = gF.parentNode
                } const iF = "click" === pF.type && "http://www.w3.org/2000/svg" === FF.namespaceURI ? CF.findIndex((FF => Lt(FF, "button") || Lt(FF, "a"))) : -1;
              iF > 0 && (oF = oF || CF.slice(0, iF + 1).some((FF => !tK(FF) || KK(FF))));
              const lF = [],
                sF = {};
              let ZF, yF = !1,
                JF = !1;
              if (UW(CF, (FF => {
                  const jF = tK(FF);
                  if (Lt(FF, "a") && !HF && !(null == vF ? void 0 : vF.includes("href"))) {
                    const pF = FF.getAttribute("href");
                    yF = !!(jF && pF && ZK(pF)) && (tF ? qo(pF) : pF)
                  }
                  gp(dt(FF), "ph-no-capture") && (JF = !0), lF.push(function(FF, jF, pF, HF) {
                    let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const vF = FF.tagName.toLowerCase(),
                      WF = {
                        tag_name: vF
                      };
                    Ut.indexOf(vF) > -1 && !pF && (WF.$el_text = "a" === vF.toLowerCase() || "button" === vF.toLowerCase() ? Pq(1024, yK(FF)) : Pq(1024, Bt(FF)));
                    const tF = dt(FF);
                    jF || (null == HF ? void 0 : HF.includes("class")) || 0 >= tF.length || (WF.classes = tF.filter((function(FF) {
                      return "" !== FF
                    }))), UW(FF.attributes, (function(pF) {
                      var vF;
                      if ((!KK(FF) || -1 !== ["name", "id", "class", "aria-label"].indexOf(pF.name)) && !(null == HF ? void 0 : HF.includes(pF.name)) && !jF && ZK(pF.value) && (!Yp(vF = pF.name) || "_ngcontent" !== vF.substring(0, 10) && "_nghost" !== vF.substring(0, 7))) {
                        let FF = pF.value;
                        "class" === pF.name && (FF = Vt(FF).join(" ")), WF["attr__" + pF.name] = Pq(1024, "href" === pF.name && oF ? qo(FF) : FF)
                      }
                    }));
                    let KF = 1,
                      zF = 1,
                      CF = FF;
                    for (; CF = Nq(CF);) KF++, CF.tagName === FF.tagName && zF++;
                    return WF.nth_child = KF, WF.nth_of_type = zF, WF
                  }(FF, HF, oF, vF, tF)), UW(function(FF) {
                    if (!tK(FF)) return {};
                    const jF = {};
                    return UW(FF.attributes, (function(FF) {
                      if (FF.name && 0 === FF.name.indexOf("data-ph-capture-attribute")) {
                        const pF = FF.name.replace("data-ph-capture-attribute-", ""),
                          HF = FF.value;
                        pF && HF && ZK(HF) && (jF[pF] = HF)
                      }
                    })), jF
                  }(FF), ((FF, jF) => {
                    ({}).hasOwnProperty.call(sF, jF) || (sF[jF] = FF)
                  }))
                })), JF) return {
                props: {},
                explicitNoCapture: JF
              };
              if (iF > 0 && (FF = CF[iF], lF.splice(0, iF)), oF || (lF[0].$el_text = Lt(FF, "a") || Lt(FF, "button") ? yK(FF) : Bt(FF)), yF) {
                var RF, DF;
                lF[0].attr__href = yF;
                const FF = null === (RF = AK(yF)) || void 0 === RF ? void 0 : RF.host,
                  jF = null == rj || null === (DF = rj.location) || void 0 === DF ? void 0 : DF.host;
                FF && jF && FF !== jF && (ZF = yF)
              }
              return {
                props: eW((bF = pF.type, {
                  $event_type: bF,
                  $ce_version: 1
                }), WF ? {} : {
                  $elements: lF
                }, {
                  $elements_chain: (hF = lF, Rp(hF) ? function(FF) {
                    return FF.map((FF => {
                      var jF, pF;
                      let HF = "";
                      if (FF.tag_name && (HF += FF.tag_name), FF.attr_class) {
                        FF.attr_class.sort();
                        for (const jF of FF.attr_class) HF += `.${jF.replace(/"/g,"")}`
                      }
                      const oF = Do(Do(Do(Do({}, FF.text ? {
                          text: FF.text
                        } : {}), {}, {
                          "nth-child": null !== (jF = FF.nth_child) && void 0 !== jF ? jF : 0,
                          "nth-of-type": null !== (pF = FF.nth_of_type) && void 0 !== pF ? pF : 0
                        }, FF.href ? {
                          href: FF.href
                        } : {}), FF.attr_id ? {
                          attr_id: FF.attr_id
                        } : {}), FF.attributes),
                        vF = {};
                      return GW(oF).sort(((FF, jF) => {
                        let [pF] = FF, [HF] = jF;
                        return function(FF, jF) {
                          return jF > FF ? -1 : FF > jF ? 1 : 0
                        }(pF, HF)
                      })).forEach((FF => {
                        let [jF, pF] = FF;
                        return vF[RK(jF.toString())] = RK(pF.toString())
                      })), HF += ":", HF += GW(vF).map((FF => {
                        let [jF, pF] = FF;
                        return `${jF}="${pF}"`
                      })).join(""), HF
                    })).join(";")
                  }(function(FF) {
                    return FF.map((FF => {
                      var jF, pF;
                      const HF = {
                        text: null === (jF = FF.$el_text) || void 0 === jF ? void 0 : jF.slice(0, 400),
                        tag_name: FF.tag_name,
                        href: null === (pF = FF.attr__href) || void 0 === pF ? void 0 : pF.slice(0, 2048),
                        attr_class: DK(FF),
                        attr_id: FF.attr__id,
                        nth_child: FF.nth_child,
                        nth_of_type: FF.nth_of_type,
                        attributes: {}
                      };
                      return GW(FF).filter((FF => {
                        let [jF] = FF;
                        return 0 === jF.indexOf("attr__")
                      })).forEach((FF => {
                        let [jF, pF] = FF;
                        return HF.attributes[jF] = pF
                      })), HF
                    }))
                  }(hF)) : "")
                }, (null === (KF = lF[0]) || void 0 === KF ? void 0 : KF.$el_text) ? {
                  $el_text: null === (zF = lF[0]) || void 0 === zF ? void 0 : zF.$el_text
                } : {}, ZF && "click" === pF.type ? {
                  $external_click_url: ZF
                } : {}, sF),
                target: FF
              };
              var hF, bF
            }(HF, {
              e: FF,
              maskAllElementAttributes: oF.maskAllElementAttributes,
              maskAllText: oF.maskAllText,
              elementAttributeIgnoreList: oF.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: oF.disableCaptureUrlHashes
            });
            if (vF) return !1;
            const tF = this.getElementSelectors(HF, WF);
            if (tF && tF.length > 0 && (pF.$element_selectors = tF), jF === rq) {
              const jF = FF.type || "clipboard";
              if ("paste" !== jF) {
                var zF, CF;
                const FF = null == rj || null === (zF = rj.getSelection()) || void 0 === zF ? void 0 : zF.toString(),
                  jF = nt(FF);
                if (!jF) return !1;
                pF.$selected_content = jF, pF.$clipboard_text_length = null !== (CF = null == FF ? void 0 : FF.length) && void 0 !== CF ? CF : 0
              }
              pF.$copy_type = jF
            }
            return null === (KF = this._client) || void 0 === KF || KF.capture(jF, pF), !0
          }
        }
        isBrowserSupported() {
          return Dp(null == Nj ? void 0 : Nj.querySelectorAll)
        }
      },
      jg = class {
        constructor(FF) {
          this._instance = FF
        }
        refresh(FF) {
          const jF = this._instance.config,
            pF = hp(jF.autocapture) ? jF.autocapture : void 0;
          FF.enabled = !!jF.autocapture, FF.rageclick = jF.rageclick, FF.maskAllElementAttributes = jF.mask_all_element_attributes, FF.maskAllText = jF.mask_all_text, FF.disableCaptureUrlHashes = jF.disable_capture_url_hashes, FF.getCurrentUrl = jF.get_current_url, FF.remoteRequestsDisabled = this._instance._shouldDisableFlags(), FF.url_allowlist = null == pF ? void 0 : pF.url_allowlist, FF.url_ignorelist = null == pF ? void 0 : pF.url_ignorelist, FF.dom_event_allowlist = null == pF ? void 0 : pF.dom_event_allowlist, FF.element_allowlist = null == pF ? void 0 : pF.element_allowlist, FF.css_selector_allowlist = null == pF ? void 0 : pF.css_selector_allowlist, FF.css_selector_ignorelist = null == pF ? void 0 : pF.css_selector_ignorelist, FF.element_attribute_ignorelist = null == pF ? void 0 : pF.element_attribute_ignorelist, FF.capture_copied_text = null == pF ? void 0 : pF.capture_copied_text
        }
      };
    const pg = BW("[ExceptionAutocapture]"),
      Hg = () => {},
      og = FF => {
        var jF;
        if (Dp(FF)) return null !== (jF = FF.__posthog_layer__) && void 0 !== jF ? jF : FF.__rrweb_layer__
      };

    function vg(FF, jF, pF) {
      try {
        if (!(jF in FF)) return Hg;
        const HF = {
            next: FF[jF]
          },
          oF = pF((function() {
            for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
            return HF.next.apply(this, jF)
          }));
        return Dp(oF) && (oF.prototype = oF.prototype || {}, Object.defineProperties(oF, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: HF
          }
        })), FF[jF] = oF, () => {
          if (FF[jF] === oF) return void(FF[jF] = HF.next);
          let pF = FF[jF],
            vF = og(pF);
          for (; vF;) {
            if (vF.next === oF) return void(vF.next = HF.next);
            pF = vF.next, vF = og(pF)
          }
        }
      } catch (FF) {
        return Hg
      }
    }
    const Wg = BW("[TracingHeaders]"),
      tg = BW("[Web Vitals]"),
      Kg = 9e5,
      zg = ["CLS", "FCP", "INP", "LCP"],
      Cg = ["INP", "LCP"],
      qg = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      gg = "disabled",
      ig = "lazy_loading",
      lg = BW("[SessionRecording]"),
      sg = [Mj, Tj, Lj, xj, fj, aj, Vj, Ej, dj],
      Zg = BW("[Heatmaps]");

    function yg(FF) {
      return hp(FF) && "clientX" in FF && "clientY" in FF && Ip(FF.clientX) && Ip(FF.clientY)
    }
    const Jg = BW("[Product Tours]"),
      Rg = FF => {
        var jF;
        return !FF.config.disable_product_tours && !!(null === (jF = FF.persistence) || void 0 === jF ? void 0 : jF.get_property(AF))
      },
      Dg = ["$set_once", "$set"],
      hg = BW("[SiteApps]"),
      bg = "Error while initializing PostHog app with config id ",
      Og = (FF, jF) => (null == FF ? void 0 : FF.then) ? FF.then(jF) : jF(FF),
      Yg = "SDK is not enabled or survey functionality is not yet loaded",
      Xg = "Disabled. Not loading surveys.";
    var Qg = class {
      constructor(FF, jF) {
        this._configSource = FF, this._initialClientState = jF, this.name = Oq, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = FF => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!FF.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), iq.warn("Remote config unavailable. Not loading surveys.");
          const jF = FF.config.surveys;
          if (mp(jF)) return iq.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Tp(jF) ? jF : jF.length > 0, iq.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = FF => {
          this._activeMatchingSurveyCallbacks.slice().forEach((jF => this._notifyActiveMatchingSurveyCallback(jF, FF)))
        }
      }
      setup(FF) {
        if (!this._disposed) return this._initializingClient = FF, Og(FF.kv.initialize(), (() => {
          if (this._initializingClient !== FF || this._disposed) return;
          this._initializingClient = void 0, this._client = FF;
          const jF = FF.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? jF.dispose() : (this._remoteConfigSubscription = jF, this.loadIfEnabled())
        }))
      }
      dispose() {
        var FF, jF, pF, HF, oF;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (FF = this._remoteConfigSubscription) || void 0 === FF || FF.dispose(), this._remoteConfigSubscription = void 0, null === (jF = this._surveyEventReceiver) || void 0 === jF || jF.dispose(), this._surveyEventReceiver = null, null === (pF = this._surveyManager) || void 0 === pF || null === (HF = pF.dispose) || void 0 === HF || HF.call(pF), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((FF => {
          FF.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (oF = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === oF || oF.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((FF => clearTimeout(FF))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var FF, jF;
        null === (FF = this._surveyManager) || void 0 === FF || null === (jF = FF.clearInMemoryInProgressSurveyState) || void 0 === jF || jF.call(FF);
        try {
          var pF;
          null === (pF = this._surveyEventReceiver) || void 0 === pF || pF.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const FF = [];
          for (let jF = 0; jF < localStorage.length; jF++) {
            const pF = localStorage.key(jF);
            ((null == pF ? void 0 : pF.startsWith("seenSurvey_")) || (null == pF ? void 0 : pF.startsWith("inProgressSurvey_"))) && FF.push(pF)
          }
          FF.forEach((FF => localStorage.removeItem(FF)))
        } catch (FF) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const FF = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void iq.info("Already initializing surveys, skipping...");
        if (FF.disableSurveys) return void iq.info(Xg);
        if (FF.cookielessMode && this._configSource.isOptedOut()) return void iq.info("Not loading surveys in cookieless mode without consent.");
        const jF = this._configSource.getExtensions();
        if (!jF) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Op(this._isSurveysEnabled) && !FF.advancedEnableSurveys) return;
        const pF = this._isSurveysEnabled || FF.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const FF = jF.generateSurveys;
          if (FF) return this._completeSurveyInitialization(FF, pF), void(this._isInitializingSurveys = !1);
          const HF = jF.loadExternalDependency;
          if (!HF) return this._handleSurveyLoadError(Bj), void(this._isInitializingSurveys = !1);
          HF((FF => {
            try {
              if (this._disposed) return;
              const jF = this._configSource.getExtensions();
              FF || !(null == jF ? void 0 : jF.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", FF) : this._completeSurveyInitialization(jF.generateSurveys, pF)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (FF) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", FF), FF
        }
      }
      _completeSurveyInitialization(FF, jF) {
        var pF, HF;
        if (this._disposed) return;
        this._surveyManager = FF(jF), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const oF = null === (pF = null !== (HF = this._client) && void 0 !== HF ? HF : this._initialClientState) || void 0 === pF ? void 0 : pF.kv.get(Wj);
        oF && this._registerEventOrActionBasedSurveys(oF), iq.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(FF, jF) {
        this._surveyInitializationFailed = !0, iq.error(FF, jF), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: FF
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: FF
        })
      }
      onSurveysLoaded(FF) {
        return this._surveyCallbacks.push(FF), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((jF => jF !== FF))
        }
      }
      getSurveys(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var pF;
        const HF = null !== (pF = this._client) && void 0 !== pF ? pF : this._initialClientState;
        if (!HF || this._disposed) return;
        if (this._config.disableSurveys) return iq.info(Xg), FF([]);
        const oF = HF.kv.get(Wj);
        if (oF && !jF) return FF(oF, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((jF => {
          let {
            surveys: pF,
            context: HF
          } = jF;
          this._disposed || FF(pF, HF)
        })).catch((FF => iq.error("Error in survey callback", FF)));
        const vF = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: HF.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((FF => {
          try {
            return this._handleSurveyResponse(HF, FF)
          } catch (FF) {
            return iq.error("Error processing surveys response", FF), this._handleSurveyResponse(HF, {
              statusCode: 0,
              error: FF
            })
          }
        }), (FF => this._handleSurveyResponse(HF, {
          statusCode: 0,
          error: FF
        })));
        this._getSurveysInFlightPromise = vF;
        const WF = () => {
          this._getSurveysInFlightPromise === vF && (this._getSurveysInFlightPromise = null)
        };
        vF.then((jF => {
          WF(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(jF.context), FF(jF.surveys, jF.context))
        }), WF).catch((FF => iq.error("Error in survey callback", FF)))
      }
      _sendSurveysRequest(FF, jF) {
        const pF = this._client;
        return pF ? pF.sendRequest(FF, jF) : new Promise((FF => FF({
          statusCode: 0,
          error: new Error(Yg)
        })))
      }
      _handleSurveyResponse(FF, jF) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: Yg
          }
        };
        const pF = jF.statusCode;
        if (200 !== pF || !jF.json) {
          const FF = `Surveys API could not be loaded, status: ${pF}`;
          return 0 !== pF ? iq.error(FF) : jF.error || iq.warn(FF), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: FF
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const HF = jF.json.surveys || [];
        return FF.kv.set({
          [Wj]: HF,
          [tj]: Date.now()
        }), this._registerEventOrActionBasedSurveys(HF), {
          surveys: HF,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(FF) {
        var jF;
        const pF = FF.filter((FF => function(FF) {
          return !(!FF.start_date || FF.end_date)
        }(FF) && (pq(FF) || function(FF) {
          var jF;
          return !!(null === (jF = FF.conditions) || void 0 === jF || null === (jF = jF.actions) || void 0 === jF || null === (jF = jF.values) || void 0 === jF ? void 0 : jF.length)
        }(FF))));
        null === (jF = this._surveyEventReceiver) || void 0 === jF || jF.replace(pF)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var FF, jF;
        const pF = null === (FF = null !== (jF = this._client) && void 0 !== jF ? jF : this._initialClientState) || void 0 === FF ? void 0 : FF.kv.get(tj);
        return Ip(pF) && Date.now() - pF > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Ip(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(FF, jF) {
        var pF;
        const HF = {
          id: FF,
          current_iteration: null !== (pF = null == jF ? void 0 : jF.iteration) && void 0 !== pF ? pF : null
        };
        lq(HF);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (FF) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(FF) {
        for (const jF of this._surveyCallbacks) try {
          if (!FF.isLoaded) return jF([], FF);
          this.getSurveys(jF)
        } catch (FF) {
          iq.error("Error in survey callback", FF)
        }
      }
      getActiveMatchingSurveys(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!mp(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(FF, jF);
        iq.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(FF) {
        var jF, pF;
        if (this._disposed) return () => {};
        const HF = {
          callback: FF,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(HF), this._startActiveMatchingSurveyConditions();
        const oF = null === (jF = null !== (pF = this._client) && void 0 !== pF ? pF : this._initialClientState) || void 0 === jF ? void 0 : jF.kv.get(Wj);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !oF && !mp(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(HF, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(HF), () => {
          var FF;
          HF.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((FF => FF !== HF)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (FF = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === FF || FF.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var FF, jF, pF;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (FF = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== FF || (this._activeMatchingSurveyConditionsUnsubscribe = null === (jF = (pF = this._configSource).onMatchingConditionsChanged) || void 0 === jF ? void 0 : jF.call(pF, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(FF, jF) {
        if (this._disposed || !FF.active) return;
        const pF = ++FF.revision,
          HF = HF => {
            if (!this._disposed && FF.active && pF === FF.revision) try {
              const pF = null != jF ? jF : {
                  isLoaded: !0
                },
                oF = JSON.stringify([HF, pF]);
              if (oF === FF.lastResult) return;
              FF.lastResult = oF, FF.callback(HF, pF)
            } catch (FF) {
              iq.error("Error in active matching surveys callback", FF)
            }
          };
        try {
          jF && !jF.isLoaded ? HF([]) : this.getActiveMatchingSurveys(HF)
        } catch (FF) {
          iq.error("Error in active matching surveys callback", FF)
        }
      }
      _getSurveyById(FF) {
        let jF = null;
        return this.getSurveys((pF => {
          var HF;
          jF = null !== (HF = pF.find((jF => jF.id === FF))) && void 0 !== HF ? HF : null
        })), jF
      }
      _checkSurveyEligibility(FF) {
        if (mp(this._surveyManager)) return {
          eligible: !1,
          reason: Yg
        };
        const jF = "string" == typeof FF ? this._getSurveyById(FF) : FF;
        return jF ? this._surveyManager.checkSurveyEligibility(jF) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(FF) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (mp(this._surveyManager)) return {
          eligible: !1,
          reason: Yg
        };
        const jF = "string" == typeof FF ? this._getSurveyById(FF) : FF;
        return jF ? this._surveyManager.checkSurveyRenderability(jF) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(FF) {
        if (mp(this._surveyManager)) return iq.warn("init was not called"), {
          visible: !1,
          disabledReason: Yg
        };
        const jF = this._checkSurveyRenderability(FF);
        return {
          visible: jF.eligible,
          disabledReason: jF.reason
        }
      }
      canRenderSurveyAsync(FF, jF) {
        return mp(this._surveyManager) ? (iq.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: Yg
        })) : new Promise((pF => {
          this.getSurveys((jF => {
            var HF;
            const oF = null !== (HF = jF.find((jF => jF.id === FF))) && void 0 !== HF ? HF : null;
            if (oF) {
              const FF = this._checkSurveyRenderability(oF);
              pF({
                visible: FF.eligible,
                disabledReason: FF.reason
              })
            } else pF({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), jF)
        }))
      }
      renderSurvey(FF, jF, pF) {
        var HF;
        if (!this._configSource.isCapturing()) return;
        if (mp(this._surveyManager)) return void iq.warn("init was not called");
        const oF = "string" == typeof FF ? this._getSurveyById(FF) : FF;
        if (!(null == oF ? void 0 : oF.id)) return void iq.warn("Survey not found");
        if (!sq.includes(oF.type)) return void iq.warn(`Surveys of type ${oF.type} cannot be rendered in the app`);
        const vF = null == Nj ? void 0 : Nj.querySelector(jF);
        if (vF) {
          if (null === (HF = oF.appearance) || void 0 === HF ? void 0 : HF.surveyPopupDelaySeconds) {
            iq.info(`Rendering survey ${oF.id} with delay of ${oF.appearance.surveyPopupDelaySeconds} seconds`);
            const FF = setTimeout((() => {
              var jF, HF;
              this._renderTimeouts.delete(FF), !this._disposed && this._configSource.isCapturing() && (iq.info(`Rendering survey ${oF.id} with delay of ${null===(jF=oF.appearance)||void 0===jF?void 0:jF.surveyPopupDelaySeconds} seconds`), null === (HF = this._surveyManager) || void 0 === HF || HF.renderSurvey(oF, vF, pF), iq.info(`Survey ${oF.id} rendered`))
            }), 1e3 * oF.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(FF)
          }
          this._surveyManager.renderSurvey(oF, vF, pF)
        } else iq.warn("Survey element not found")
      }
      displaySurvey(FF, jF) {
        var pF;
        if (!this._configSource.isCapturing()) return;
        if (mp(this._surveyManager)) return void iq.warn("init was not called");
        const HF = this._getSurveyById(FF);
        if (!HF) return void iq.warn("Survey not found");
        let oF = HF;
        if ((null === (pF = HF.appearance) || void 0 === pF ? void 0 : pF.surveyPopupDelaySeconds) && jF.ignoreDelay && (oF = Do(Do({}, HF), {}, {
            appearance: Do(Do({}, HF.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), jF.displayType !== Lz && jF.initialResponses && iq.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === jF.ignoreConditions) {
          const FF = this._checkSurveyEligibility(HF);
          if (!FF.eligible) return void iq.warn("Survey is not eligible to be displayed: ", FF.reason)
        }
        jF.displayType !== xz ? this._surveyManager.handlePopoverSurvey(oF, jF) : this.renderSurvey(oF, jF.selector, jF.properties)
      }
      cancelPendingSurvey(FF) {
        mp(this._surveyManager) ? iq.warn("init was not called") : this._surveyManager.cancelSurvey(FF)
      }
      handlePageUnload() {
        var FF, jF;
        null === (FF = this._surveyManager) || void 0 === FF || null === (jF = FF.handlePageUnload) || void 0 === jF || jF.call(FF)
      }
    };

    function mg(FF, jF, pF) {
      if (mp(FF)) return !1;
      switch (pF) {
        case "exact":
          return FF === jF;
        case "contains": {
          const pF = jF.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(pF, "i").test(FF)
        }
        case "regex":
          try {
            return new RegExp(jF).test(FF)
          } catch (FF) {
            return !1
          }
        default:
          return !1
      }
    }
    var Ig = class {
        constructor(FF) {
          this._instance = FF, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new uC, this._checkStep = (FF, jF) => this._checkStepEvent(FF, jF) && this._checkStepUrl(FF, jF) && this._checkStepElement(FF, jF) && this._checkStepProperties(FF, jF), this._checkStepEvent = (FF, jF) => !(null == jF ? void 0 : jF.event) || (null == FF ? void 0 : FF.event) === (null == jF ? void 0 : jF.event)
        }
        init() {
          var FF, jF;
          Op(null === (FF = this._instance) || void 0 === FF ? void 0 : FF._addCaptureHook) || (this._captureHookUnsubscribe = null === (jF = this._instance) || void 0 === jF ? void 0 : jF._addCaptureHook(((FF, jF) => {
            this.on(FF, jF)
          })))
        }
        dispose() {
          var FF, jF;
          null === (FF = this._captureHookUnsubscribe) || void 0 === FF || FF.call(this), this._captureHookUnsubscribe = void 0, null === (jF = this._instance) || void 0 === jF || null === (jF = jF.autocapture) || void 0 === jF || jF.setElementSelectors(new Set, this), this._debugEventEmitter = new uC
        }
        register(FF) {
          var jF, pF;
          if (!Op(null === (jF = this._instance) || void 0 === jF ? void 0 : jF._addCaptureHook) && (FF.forEach((FF => {
              var jF;
              this._actionRegistry.add(FF), null === (jF = FF.steps) || void 0 === jF || jF.forEach((FF => {
                this._actionEvents.add((null == FF ? void 0 : FF.event) || "")
              }))
            })), null === (pF = this._instance) || void 0 === pF ? void 0 : pF.autocapture)) {
            const FF = new Set;
            this._actionRegistry.forEach((jF => {
              var pF;
              null === (pF = jF.steps) || void 0 === pF || pF.forEach((jF => {
                (null == jF ? void 0 : jF.selector) && FF.add(jF.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(FF, this)
          }
        }
        replace(FF) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(FF)
        }
        on(FF, jF) {
          null != jF && 0 != FF.length && (this._actionEvents.has(FF) || this._actionEvents.has(jF.event)) && this._actionRegistry.forEach((FF => {
            this._checkAction(jF, FF) && this._debugEventEmitter.emit("actionCaptured", FF.name)
          }))
        }
        _addActionHook(FF) {
          this.onAction("actionCaptured", (jF => FF(jF)))
        }
        _checkAction(FF, jF) {
          if (null == (null == jF ? void 0 : jF.steps)) return !1;
          for (const pF of jF.steps)
            if (this._checkStep(FF, pF)) return !0;
          return !1
        }
        onAction(FF, jF) {
          return this._debugEventEmitter.on(FF, jF)
        }
        _checkStepUrl(FF, jF) {
          if (null == jF ? void 0 : jF.url) {
            var pF;
            const HF = null == FF || null === (pF = FF.properties) || void 0 === pF ? void 0 : pF.$current_url;
            if (!HF || "string" != typeof HF) return !1;
            if (!mg(HF, jF.url, jF.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(FF, jF) {
          return !!this._checkStepHref(FF, jF) && !!this._checkStepText(FF, jF) && !!this._checkStepSelector(FF, jF)
        }
        _checkStepHref(FF, jF) {
          var pF;
          if (!(null == jF ? void 0 : jF.href)) return !0;
          const HF = this._getElementsList(FF);
          if (HF.length > 0) return HF.some((FF => mg(FF.href, jF.href, jF.href_matching || "exact")));
          const oF = (null == FF || null === (pF = FF.properties) || void 0 === pF ? void 0 : pF.$elements_chain) || "";
          return !!oF && mg(function(FF) {
            const jF = FF.match(/(?::|")href="(.*?)"/);
            return jF ? jF[1] : ""
          }(oF), jF.href, jF.href_matching || "exact")
        }
        _checkStepText(FF, jF) {
          var pF;
          if (!(null == jF ? void 0 : jF.text)) return !0;
          const HF = this._getElementsList(FF);
          if (HF.length > 0) return HF.some((FF => mg(FF.text, jF.text, jF.text_matching || "exact") || mg(FF.$el_text, jF.text, jF.text_matching || "exact")));
          const oF = (null == FF || null === (pF = FF.properties) || void 0 === pF ? void 0 : pF.$elements_chain) || "";
          return !!oF && (vF = function(FF) {
            const jF = [],
              pF = /(?::|")text="(.*?)"/g;
            let HF;
            for (; !mp(HF = pF.exec(FF));) jF.includes(HF[1]) || jF.push(HF[1]);
            return jF
          }(oF), WF = jF.text, tF = jF.text_matching || "exact", vF.some((FF => mg(FF, WF, tF))));
          var vF, WF, tF
        }
        _checkStepSelector(FF, jF) {
          var pF, HF;
          if (!(null == jF ? void 0 : jF.selector)) return !0;
          const oF = null == FF || null === (pF = FF.properties) || void 0 === pF ? void 0 : pF.$element_selectors;
          if (null == oF ? void 0 : oF.includes(jF.selector)) return !0;
          const vF = (null == FF || null === (HF = FF.properties) || void 0 === HF ? void 0 : HF.$elements_chain) || "";
          if (jF.selector_regex && vF) try {
            return new RegExp(jF.selector_regex).test(vF)
          } catch (FF) {
            return !1
          }
          return !1
        }
        _getElementsList(FF) {
          var jF;
          return null == (null == FF || null === (jF = FF.properties) || void 0 === jF ? void 0 : jF.$elements) ? [] : null == FF ? void 0 : FF.properties.$elements
        }
        _checkStepProperties(FF, jF) {
          return !(null == jF ? void 0 : jF.properties) || 0 === jF.properties.length || Wq(jF.properties.reduce(((FF, jF) => {
            const pF = Rp(jF.value) ? jF.value.map(String) : null != jF.value ? [String(jF.value)] : [];
            return FF[jF.key] = {
              values: pF,
              operator: jF.operator || "exact"
            }, FF
          }), {}), null == FF ? void 0 : FF.properties)
        }
      },
      Mg = class {
        constructor(FF, jF) {
          var pF, HF;
          this._pendingActivatedItems = [], this._instance = FF, this._onActivationChanged = jF, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (pF = this._instance) || void 0 === pF || null === (HF = pF.onSessionId) || void 0 === HF ? void 0 : HF.call(pF, (FF => this._onSessionIdChanged(FF)))
        }
        _shouldPersistArmedActivation(FF) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(FF) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(FF, jF) {
          return !!FF && Wq(FF.propertyFilters, null == jF ? void 0 : jF.properties)
        }
        _buildEventToItemMap(FF, jF) {
          const pF = new Map;
          return FF.forEach((FF => {
            var HF;
            null === (HF = FF.conditions) || void 0 === HF || null === (HF = HF[jF]) || void 0 === HF || null === (HF = HF.values) || void 0 === HF || HF.forEach((jF => {
              if (null == jF ? void 0 : jF.name) {
                const HF = pF.get(jF.name) || [];
                HF.push(FF.id), pF.set(jF.name, HF)
              }
            }))
          })), pF
        }
        _getMatchingItems(FF, jF, pF) {
          const HF = (pF === Dz ? this._eventToItems : this._cancelEventToItems).get(FF);
          let oF = [];
          return this._getItems((FF => {
            oF = FF.filter((FF => null == HF ? void 0 : HF.includes(FF.id)))
          })), oF.filter((HF => {
            var oF;
            const vF = null === (oF = HF.conditions) || void 0 === oF || null === (oF = oF[pF]) || void 0 === oF || null === (oF = oF.values) || void 0 === oF ? void 0 : oF.find((jF => jF.name === FF));
            return this._doesEventMatchFilter(vF, jF)
          }))
        }
        register(FF) {
          this._register(FF, !1)
        }
        replace(FF) {
          this._register(FF, !0)
        }
        _register(FF, jF) {
          var pF;
          Op(null === (pF = this._instance) || void 0 === pF ? void 0 : pF._addCaptureHook) || (this._setupEventBasedItems(FF, jF), this._setupActionBasedItems(FF, jF))
        }
        _setupActionBasedItems(FF, jF) {
          const pF = FF.filter((FF => {
            var jF;
            return null === (jF = FF.conditions) || void 0 === jF || null === (jF = jF.actions) || void 0 === jF || null === (jF = jF.values) || void 0 === jF ? void 0 : jF.length
          }));
          var HF;
          if (jF && this._actionToItems.clear(), 0 === pF.length) return void(jF && (null === (HF = this._actionMatcher) || void 0 === HF || HF.replace([])));
          this._actionMatcher || (this._actionMatcher = new Ig(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((FF => this.onAction(FF))));
          const oF = [];
          pF.forEach((FF => {
            var jF;
            null === (jF = FF.conditions) || void 0 === jF || null === (jF = jF.actions) || void 0 === jF || jF.values.forEach((jF => {
              if (oF.push(jF), jF.name) {
                var pF;
                const HF = null !== (pF = this._actionToItems.get(jF.name)) && void 0 !== pF ? pF : [];
                HF.includes(FF.id) || HF.push(FF.id), this._actionToItems.set(jF.name, HF)
              }
            }))
          })), jF ? this._actionMatcher.replace(oF) : this._actionMatcher.register(oF)
        }
        _mergeItemMaps(FF, jF) {
          jF.forEach(((jF, pF) => {
            var HF;
            const oF = null !== (HF = FF.get(pF)) && void 0 !== HF ? HF : [];
            jF.forEach((FF => {
              oF.includes(FF) || oF.push(FF)
            })), FF.set(pF, oF)
          }))
        }
        _setupEventBasedItems(FF, jF) {
          var pF, HF;
          const oF = FF.filter((FF => {
              var jF, pF;
              return (null === (jF = FF.conditions) || void 0 === jF ? void 0 : jF.events) && (null === (pF = FF.conditions) || void 0 === pF || null === (pF = pF.events) || void 0 === pF || null === (pF = pF.values) || void 0 === pF ? void 0 : pF.length) > 0
            })),
            vF = FF.filter((FF => {
              var jF, pF;
              return (null === (jF = FF.conditions) || void 0 === jF ? void 0 : jF.cancelEvents) && (null === (pF = FF.conditions) || void 0 === pF || null === (pF = pF.cancelEvents) || void 0 === pF || null === (pF = pF.values) || void 0 === pF ? void 0 : pF.length) > 0
            })),
            WF = this._buildEventToItemMap(FF, Dz),
            tF = this._buildEventToItemMap(FF, hz);
          jF ? (this._eventToItems = WF, this._cancelEventToItems = tF) : (this._mergeItemMaps(this._eventToItems, WF), this._mergeItemMaps(this._cancelEventToItems, tF)), (0 !== oF.length || 0 !== vF.length || FF.some((FF => {
            var jF;
            return null === (jF = FF.conditions) || void 0 === jF || null === (jF = jF.actions) || void 0 === jF || null === (jF = jF.values) || void 0 === jF ? void 0 : jF.length
          }))) && (null !== (pF = this._captureHookUnsubscribe) && void 0 !== pF || (this._captureHookUnsubscribe = null === (HF = this._instance) || void 0 === HF ? void 0 : HF._addCaptureHook(((FF, jF) => {
            this.onEvent(FF, jF)
          }))))
        }
        onEvent(FF, jF) {
          var pF, HF;
          const oF = this._getLogger(),
            vF = (null == jF || null === (pF = jF.properties) || void 0 === pF ? void 0 : pF.$survey_id) || (null == jF || null === (HF = jF.properties) || void 0 === HF ? void 0 : HF.$product_tour_id);
          if (vF && this.getActivatedIds().includes(vF)) {
            const pF = this._activationOutcome(FF, vF, jF);
            if ("consume" === pF) return oF.info("event consumed activated item, removing it", {
              event: FF,
              itemId: vF
            }), void this._deactivateItems([vF]);
            if ("persist" === pF) return oF.info("shown item promoted to persisted activation", {
              event: FF,
              itemId: vF
            }), this._persistActivation(vF), void this._clearActivationTimestamps([vF])
          }
          if (this._cancelEventToItems.has(FF)) {
            const pF = this._getMatchingItems(FF, jF, hz);
            pF.length > 0 && (oF.info("cancel event matched, cancelling items", {
              event: FF,
              itemsToCancel: pF.map((FF => FF.id))
            }), this._deactivateItems(pF.map((FF => FF.id))), pF.forEach((FF => this._cancelPendingItem(FF.id))))
          }
          if (!this._eventToItems.has(FF)) return;
          oF.info("event name matched", {
            event: FF,
            eventPayload: jF,
            items: this._eventToItems.get(FF)
          });
          const WF = this._getMatchingItems(FF, jF, Dz);
          this._activateItems(WF.map((FF => FF.id)))
        }
        onAction(FF) {
          this._actionToItems.has(FF) && this._activateItems(this._actionToItems.get(FF) || [])
        }
        _activateItems(FF) {
          var jF, pF;
          if (0 === FF.length) return;
          const HF = !!(null === (jF = this._instance) || void 0 === jF || null === (pF = jF.get_session_id) || void 0 === pF ? void 0 : pF.call(jF)),
            oF = [];
          for (const vF of FF) HF && this._shouldPersistArmedActivation(vF) ? this._persistActivation(vF) && this._recordActivationTimestamp(vF) : oF.push(vF);
          oF.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...oF])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(FF) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((jF => jF !== FF));
          const jF = this._getPersistedActivatedIds();
          return !jF.includes(FF) && (this._setActivatedItems([...jF, FF]), this._stampActivationSession(), !0)
        }
        _deactivateItems(FF) {
          const jF = new Set(FF);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((FF => !jF.has(FF)));
          const pF = this._getRawPersistedActivatedIds(),
            HF = pF.filter((FF => !jF.has(FF)));
          HF.length !== pF.length && (this._setActivatedItems(HF), 0 === HF.length && this._clearActivationSession()), this._clearActivationTimestamps(FF), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var FF;
            null === (FF = this._onActivationChanged) || void 0 === FF || FF.call(this)
          } catch (FF) {
            this._getLogger().error("Error while handling activated items change", FF)
          }
        }
        _getRawActivationTimestamps() {
          var FF;
          const jF = this._getActivationTimestampsKey();
          if (!jF) return {};
          const pF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.props[jF];
          return pF && "object" == typeof pF ? pF : {}
        }
        _recordActivationTimestamp(FF) {
          if (!this._getActivationTimestampsKey()) return;
          const jF = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(Do(Do({}, jF), {}, {
            [FF]: Date.now()
          }))
        }
        _clearActivationTimestamps(FF) {
          if (!this._getActivationTimestampsKey()) return;
          const jF = this._getRawActivationTimestamps(),
            pF = {};
          let HF = !1;
          for (const [oF, vF] of Object.entries(jF)) FF.includes(oF) ? HF = !0 : pF[oF] = vF;
          HF && (bp(pF) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(pF))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(FF) {
          if (!this._getPersistedActivatedIds().includes(FF)) return;
          const jF = this._getRawActivationTimestamps()[FF];
          return Ip(jF) ? jF : void 0
        }
        _getRawPersistedActivatedIds() {
          var FF;
          const jF = this._getActivatedKey();
          return (null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.props[jF]) || []
        }
        _getPersistedActivatedIds() {
          var FF, jF, pF;
          const HF = this._getRawPersistedActivatedIds();
          if (0 === HF.length) return [];
          const oF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.props[this._getActivatedSessionKey()],
            vF = null === (jF = this._instance) || void 0 === jF || null === (pF = jF.get_session_id) || void 0 === pF ? void 0 : pF.call(jF);
          return vF && oF === vF ? HF : []
        }
        _stampActivationSession() {
          var FF, jF;
          const pF = null === (FF = this._instance) || void 0 === FF || null === (jF = FF.get_session_id) || void 0 === jF ? void 0 : jF.call(FF);
          pF && this._setActivatedSession(pF)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(FF) {
          var jF;
          const pF = null === (jF = this._instance) || void 0 === jF || null === (jF = jF.persistence) || void 0 === jF ? void 0 : jF.props[this._getActivatedSessionKey()];
          if (pF && pF !== FF) {
            const FF = this._getRawPersistedActivatedIds(),
              jF = this._getRawActivationTimestamps();
            FF.length > 0 && (this._setActivatedItems([]), FF.filter((FF => Ip(jF[FF]))).forEach((FF => this._cancelPendingItem(FF)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), FF.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((FF => !this._isItemPermanentlyIneligible(FF)))
        }
        dispose() {
          var FF, jF, pF;
          null === (FF = this._sessionIdUnsubscribe) || void 0 === FF || FF.call(this), this._sessionIdUnsubscribe = void 0, null === (jF = this._captureHookUnsubscribe) || void 0 === jF || jF.call(this), this._captureHookUnsubscribe = void 0, null === (pF = this._actionMatcher) || void 0 === pF || pF.dispose(), this._actionMatcher = void 0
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
      Tg = class extends Mg {
        constructor(FF, jF) {
          super(FF, jF)
        }
        _getActivatedKey() {
          return Kj
        }
        _getActivatedSessionKey() {
          return zj
        }
        _getActivationTimestampsKey() {
          return Cj
        }
        _writeActivationTimestamps(FF) {
          var jF;
          null === (jF = this._instance) || void 0 === jF || null === (jF = jF.persistence) || void 0 === jF || jF.register({
            $surveys_activated_timestamps: FF
          })
        }
        _clearActivationTimestampsStore() {
          var FF;
          null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF || FF.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(FF) {
          var jF;
          let pF;
          this._getItems((jF => {
            pF = jF.find((jF => jF.id === FF))
          }));
          const HF = null == pF || null === (jF = pF.appearance) || void 0 === jF ? void 0 : jF.surveyPopupDelaySeconds;
          return Ip(HF) && HF > 0
        }
        _getShownEventName() {
          return Xz
        }
        _getItems(FF) {
          var jF;
          null === (jF = this._instance) || void 0 === jF || jF.getSurveys(FF)
        }
        _cancelPendingItem(FF) {
          var jF;
          null === (jF = this._instance) || void 0 === jF || jF.cancelPendingSurvey(FF)
        }
        _getLogger() {
          return iq
        }
        _setActivatedItems(FF) {
          var jF;
          null === (jF = this._instance) || void 0 === jF || null === (jF = jF.persistence) || void 0 === jF || jF.register({
            $surveys_activated: FF
          })
        }
        _setActivatedSession(FF) {
          var jF;
          null === (jF = this._instance) || void 0 === jF || null === (jF = jF.persistence) || void 0 === jF || jF.register({
            $surveys_activated_session: FF
          })
        }
        _clearActivatedSession() {
          var FF;
          null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF || FF.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(FF, jF, pF) {
          var HF;
          if (FF === mz && !1 === (null == pF || null === (HF = pF.properties) || void 0 === HF ? void 0 : HF.$survey_completed)) return "ignore";
          let oF;
          return this._getItems((FF => {
            oF = FF.find((FF => FF.id === jF))
          })), !oF || function(FF) {
            var jF;
            return pq(FF) && !!(null === (jF = FF.conditions) || void 0 === jF || null === (jF = jF.events) || void 0 === jF ? void 0 : jF.repeatedActivation) || "always" === FF.schedule
          }(oF) ? FF === Xz ? "consume" : "ignore" : FF === Xz ? "persist" : FF === Qz || FF === mz ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      Lg = class {
        constructor(FF) {
          this._instance = FF
        }
        initialize() {}
        get(FF) {
          if ("string" == typeof FF) return this._instance.get_property(FF);
          const jF = {};
          for (const pF of FF) {
            const FF = this._instance.get_property(pF);
            Op(FF) || (jF[pF] = FF)
          }
          return jF
        }
        set(FF, jF) {
          this._instance.register("string" == typeof FF ? {
            [FF]: jF
          } : FF)
        }
        remove(FF) {
          "string" != typeof FF ? FF.forEach((FF => this._instance.unregister(FF))) : this._instance.unregister(FF)
        }
      },
      xg = class {
        constructor(FF) {
          this._instance = FF
        }
        get() {
          const FF = this._instance.config;
          return {
            disableSurveys: FF.disable_surveys,
            cookielessMode: !!FF.cookieless_mode,
            advancedEnableSurveys: FF.advanced_enable_surveys,
            requestTimeoutMs: FF.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const FF = null == tp ? void 0 : tp.__PosthogExtensions__;
          if (!FF) return;
          const {
            generateSurveys: jF,
            loadExternalDependency: pF
          } = FF;
          return {
            generateSurveys: jF ? FF => jF(this._instance, FF) : void 0,
            loadExternalDependency: pF ? FF => pF(this._instance, "surveys", FF) : void 0
          }
        }
        createEventReceiver(FF) {
          return new Tg(this._instance, FF)
        }
        onMatchingConditionsChanged(FF) {
          const jF = this._instance._addCaptureHook((jF => {
              "$pageview" !== jF && jF !== Xz && jF !== Qz && jF !== mz || FF()
            })),
            pF = () => FF();
          kW(rj, "PHSurveyShown", pF);
          let HF = !1;
          const oF = this._instance.onFeatureFlags((() => {
            HF && FF()
          }));
          return HF = !0, () => {
            HF = !1, jF(), oF(), null == rj || rj.removeEventListener("PHSurveyShown", pF)
          }
        }
      };
    const fg = (null == rj ? void 0 : rj.location) ? GK(rj.location.hash, "__posthog") || GK(location.hash, "state") : null,
      ag = "_postHogToolbarParams",
      Vg = BW("[Toolbar]"),
      Eg = BW("[FeatureFlags]"),
      dg = BW("[FeatureFlags]", {
        debugEnabled: !0
      }),
      ng = "\" failed. Feature flags didn't load in time.",
      Bg = [502, 504],
      Ag = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Ug = "connection_error",
      eg = FF => {
        const jF = {};
        for (let pF = 0; FF.length > pF; pF++) jF[FF[pF]] = !0;
        return jF
      },
      Gg = FF => {
        const jF = {};
        for (const [pF, HF] of GW(FF || {})) HF && (jF[pF] = HF);
        return jF
      };
    var Sg = class {
      constructor(FF) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Eg, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const FF = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, FF && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var FF, jF;
          const pF = this._refreshIntervalMs,
            HF = null !== (FF = this._dueRefreshIntervalMs) && void 0 !== FF ? FF : pF;
          Op(pF) || Op(HF) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (jF = this._lastRefreshAt) && void 0 !== jF ? jF : 0) < HF || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? pF : Math.min(2 * HF, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var FF;
          "visible" === (null === (FF = this._document) || void 0 === FF ? void 0 : FF.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = FF
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(FF) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (FF) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = FF, this._logger = FF.logger.createLogger("[FeatureFlags]"), Og(FF.kv.initialize(), (() => {
          this._initializingClient === FF && (this._initializingClient = void 0, this._client = FF, this._finishSetup(FF))
        }))
      }
      _finishSetup(FF) {
        var jF;
        if (this._client === FF) return this._window && kW(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = FF.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (jF = this._crossTabPersistence) || void 0 === jF ? void 0 : jF.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var FF;
        const jF = this._config.refreshIntervalMs,
          pF = !this._config.remoteRequestsDisabled && this._document && !Op(jF) && jF > 0 ? jF : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = pF), pF !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Op(pF) || (this._refreshIntervalMs = pF, this._dueRefreshIntervalMs = pF, this._scheduleNextRefresh(), (null === (FF = this._document) || void 0 === FF ? void 0 : FF.addEventListener) && (kW(this._document, hF, this._onVisibilityChange), AW(Ag, (FF => {
          kW(this._document, FF, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Op(this._refreshIntervalMs) || (Op(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var FF, jF;
        Op(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (FF = this._document) || void 0 === FF || null === (jF = FF.removeEventListener) || void 0 === jF || jF.call(FF, "visibilitychange", this._onVisibilityChange), AW(Ag, (FF => {
          var jF, pF;
          null === (jF = this._document) || void 0 === jF || null === (pF = jF.removeEventListener) || void 0 === pF || pF.call(jF, FF, this._onUserInteraction, {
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
        var FF, jF, pF;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "xF"), this._settleReloads(this._activeReloads, "xF"), this._client && (this._clearDebouncer(), null === (FF = this._dynamicProperties) || void 0 === FF || FF.dispose(), this._dynamicProperties = void 0, null === (jF = this._crossTabPersistenceUnsubscribe) || void 0 === jF || jF.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (pF = this._window) || void 0 === pF || pF.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(FF) {
        var jF;
        return this._bootstrapState && FF in this._bootstrapState ? this._bootstrapState[FF] : null === (jF = this._client) || void 0 === jF ? void 0 : jF.kv.get(FF)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var FF;
        return !Op(null === (FF = this._client) || void 0 === FF ? void 0 : FF.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(FF) {
        this._persist((() => {
          var jF;
          return null === (jF = this._client) || void 0 === jF ? void 0 : jF.kv.set(FF)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(FF, jF, pF) {
        if (!this._crossTabPersistence || !FF.$enabled_feature_flags) return;
        const HF = this._prop("$enabled_feature_flags") || {},
          oF = FF.$enabled_feature_flags || {},
          vF = jF.flags || jF.featureFlags,
          WF = jF.flags ? Object.entries(jF.flags).filter((FF => {
            let [, jF] = FF;
            return !(null == jF ? void 0 : jF.failed)
          })).map((FF => {
            let [jF] = FF;
            return jF
          })) : [],
          zF = !!jF.errorsWhileComputingFlags && !!jF.flags,
          lF = zF ? WF : pF && !Rp(vF) ? Object.keys(vF || {}) : Array.from(new Set([...Object.keys(HF), ...Object.keys(oF)])),
          sF = this._prop("$feature_flag_payloads") || {},
          ZF = FF.$feature_flag_payloads || {},
          yF = zF || pF ? lF : Array.from(new Set([...Object.keys(sF), ...Object.keys(ZF)])),
          RF = !zF && !pF,
          DF = !!RF || lF,
          hF = !!RF || yF,
          bF = {
            [tF]: DF,
            [iF]: DF,
            [JF]: hF
          };
        FF.$feature_flag_details && (bF[KF] = DF);
        for (const tF of [qF, CF, gF]) Op(FF[tF]) || (bF[tF] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(bF)
      }
      _remove(FF) {
        this._persist((() => {
          var jF;
          return null === (jF = this._client) || void 0 === jF ? void 0 : jF.kv.remove(FF)
        }))
      }
      _persist(FF) {
        try {
          FF()
        } catch (FF) {
          this._logger.error("Failed to update feature flag persistence", FF)
        }
      }
      _rebuildEventProperties() {
        const FF = {};
        for (const HF of [tF, JF, qF, RF]) {
          const jF = this._prop(HF);
          Op(jF) || (FF[HF] = jF)
        }
        this._baseEventProperties = FF;
        const jF = Do({}, FF),
          pF = this._prop(iF);
        if (pF)
          for (const [HF, oF] of Object.entries(pF)) jF[`$feature/${HF}`] = oF;
        this._eventPropertiesWithFlagValues = jF
      }
      _isCacheStale() {
        const FF = this._config.cacheTtlMs;
        if (!FF || 0 >= FF) return !1;
        const jF = this._prop(CF);
        return "number" != typeof jF || Date.now() - jF > FF
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const FF = this._config.evaluationContexts;
        return (null == FF ? void 0 : FF.length) ? FF.filter((FF => {
          const jF = FF && "string" == typeof FF && FF.trim().length > 0;
          return jF || this._logger.error("Invalid evaluation context found:", FF, "Expected non-empty string"), jF
        })) : []
      }
      _getValidFlagKeys() {
        const FF = this._config.flagKeys;
        if (!Op(FF)) return FF.filter((FF => {
          const jF = FF && "string" == typeof FF && FF.trim().length > 0;
          return jF || this._logger.error("Invalid flag key found:", FF, "Expected non-empty string"), jF
        }))
      }
      initialize() {
        var FF, jF;
        const pF = this._config,
          HF = null !== (FF = null === (jF = pF.bootstrap) || void 0 === jF ? void 0 : jF.featureFlags) && void 0 !== FF ? FF : {};
        if (Object.keys(HF).length) {
          var oF, vF;
          const FF = null !== (oF = null === (vF = pF.bootstrap) || void 0 === vF ? void 0 : vF.featureFlagPayloads) && void 0 !== oF ? oF : {},
            jF = Object.keys(HF).filter((FF => !Op(HF[FF]))).reduce(((FF, jF) => (FF[jF] = HF[jF], FF)), {}),
            WF = Object.keys(FF).filter((FF => jF[FF])).reduce(((jF, pF) => (jF[pF] = FF[pF], jF)), {});
          return this._receivedFeatureFlags({
            featureFlags: jF,
            featureFlagPayloads: WF
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(FF, jF, pF) {
        var HF, oF;
        const vF = (null == pF ? void 0 : pF.merge) && null !== (HF = this._prop("$enabled_feature_flags")) && void 0 !== HF ? HF : {},
          WF = (null == pF ? void 0 : pF.merge) && null !== (oF = this._prop("$feature_flag_payloads")) && void 0 !== oF ? oF : {},
          tF = Do(Do({}, vF), FF),
          KF = Do(Do({}, WF), jF),
          zF = {};
        for (const [CF, qF] of Object.entries(tF)) zF[CF] = {
          key: CF,
          enabled: Zv(qF),
          variant: yv(qF),
          reason: void 0,
          metadata: Op(null == KF ? void 0 : KF[CF]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: KF[CF]
          }
        };
        this._receivedFeatureFlags({
          flags: zF
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const FF = this._prop(KF),
          jF = this._prop(RF),
          pF = this._prop(DF);
        if (!pF && !jF) return FF || {};
        const HF = eW({}, FF || {}),
          oF = [...new Set([...Object.keys(pF || {}), ...Object.keys(jF || {})])];
        for (const tF of oF) {
          var vF, WF;
          const FF = HF[tF],
            oF = null == jF ? void 0 : jF[tF],
            KF = Op(oF) ? null !== (vF = null == FF ? void 0 : FF.enabled) && void 0 !== vF && vF : !!oF,
            zF = Op(oF) ? null == FF ? void 0 : FF.variant : "string" == typeof oF ? oF : void 0,
            CF = null == pF ? void 0 : pF[tF],
            qF = Do(Do({}, FF), {}, {
              enabled: KF,
              variant: KF ? null != zF ? zF : null == FF ? void 0 : FF.variant : void 0
            });
          KF !== (null == FF ? void 0 : FF.enabled) && (qF.original_enabled = null == FF ? void 0 : FF.enabled), zF !== (null == FF ? void 0 : FF.variant) && (qF.original_variant = null == FF ? void 0 : FF.variant), CF && (qF.metadata = Do(Do({}, null == FF ? void 0 : FF.metadata), {}, {
            payload: CF,
            original_payload: null == FF || null === (WF = FF.metadata) || void 0 === WF ? void 0 : WF.payload
          })), HF[tF] = qF
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: FF,
          overriddenPayloads: pF,
          finalDetails: HF
        }), this._override_warning = !0), HF
      }
      getAllFeatureFlags() {
        const FF = this.getFlagVariants(),
          jF = this.getFlagPayloads();
        return Object.keys(FF).map((pF => {
          const HF = FF[pF];
          return {
            key: pF,
            enabled: Zv(HF),
            variant: yv(HF),
            payload: sv(jF[pF])
          }
        }))
      }
      getFlagVariants() {
        const FF = this._prop(iF),
          jF = this._prop(RF);
        if (!jF) return FF || {};
        const pF = eW({}, FF || {}),
          HF = Object.keys(jF);
        for (let oF = 0; HF.length > oF; oF++) pF[HF[oF]] = jF[HF[oF]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: FF,
          overriddenFlags: jF,
          finalFlags: pF
        }), this._override_warning = !0), pF
      }
      getFlagPayloads() {
        const FF = this._prop(JF),
          jF = this._prop(DF);
        if (!jF) return FF || {};
        const pF = eW({}, FF || {}),
          HF = Object.keys(jF);
        for (let oF = 0; HF.length > oF; oF++) pF[HF[oF]] = jF[HF[oF]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: FF,
          overriddenPayloads: jF,
          finalPayloads: pF
        }), this._override_warning = !0), pF
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((FF => {
          try {
            FF()
          } catch (FF) {
            this._logger.error("Error while running feature flags reloading callback", FF)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((FF => {
          this._pendingReloads.add(FF), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(FF, jF) {
        FF.forEach((FF => FF({
          status: jF
        }))), FF.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(FF) {
        return this._reloadingHandlers.push(FF), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((jF => jF !== FF))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(FF) {
        this.$anon_distinct_id = FF
      }
      setReloadingPaused(FF) {
        this._reloadingDisabled = FF
      }
      resetFlagCallReported() {
        this._remove(ZF)
      }
      _callFlagsEndpoint(FF) {
        var jF;
        this._clearDebouncer();
        const pF = this._client;
        if (!pF || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const HF = {
          token: pF.projectToken,
          distinct_id: pF.distinctId,
          groups: pF.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: Do(Do(Do({}, pF.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: pF.library.name,
            $lib_version: pF.library.version
          }),
          group_properties: this._prop(lF),
          timezone: VK()
        };
        Op(pF.deviceId) || (HF.$device_id = pF.deviceId), ((null == FF ? void 0 : FF.disableFlags) || this._config.featureFlagsDisabled) && (HF.disable_flags = !0);
        const oF = this._getValidEvaluationEnvironments();
        oF.length && (HF.evaluation_contexts = oF);
        const vF = this._getValidFlagKeys();
        Op(vF) || (HF.flag_keys = vF);
        const WF = this._config.onlyEvaluateSurveyFeatureFlags,
          tF = "/flags/?v=2" + (WF ? "&only_evaluate_survey_feature_flags=true" : ""),
          KF = this._requestGeneration,
          CF = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = CF, this._requestInFlight = !0;
        const qF = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          gF = FF => {
            var jF, pF;
            const oF = null !== (jF = FF.json) && void 0 !== jF ? jF : {},
              vF = 200 !== FF.statusCode;
            if (this._requestInFlight = !1, KF !== this._requestGeneration) return void qF();
            if (this._trackStatusZeroReachability(FF.statusCode), vF || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), HF.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(CF, "skipped");
            this._flagsLoadedFromRemote = !vF;
            const tF = [];
            FF.error ? tF.push(FF.error instanceof Error && "AbortError" === FF.error.name ? "timeout" : FF.error instanceof Error ? Ug : "unknown_error") : 200 !== FF.statusCode && tF.push(`api_error_${FF.statusCode}`), oF.errorsWhileComputingFlags && tF.push("errors_while_computing_flags");
            const gF = !!(null === (pF = oF.quotaLimited) || void 0 === pF ? void 0 : pF.includes("feature_flags"));
            gF && tF.push("quota_limited"), this._set({
              [zF]: tF
            }), gF ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : HF.disable_flags || this._receivedFeatureFlags(oF, vF, {
              partialResponse: WF
            }), this._settleReloads(CF, HF.disable_flags ? "skipped" : tF.length || !oF.flags && !oF.featureFlags ? "error" : "loaded"), qF()
          },
          iF = FF => {
            this._requestInFlight = !1, KF === this._requestGeneration ? (this._set({
              [zF]: [Ug]
            }), this._logger.error("Feature flag request failed", FF), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(CF, "error"), qF()) : qF()
          };
        let sF = null !== (jF = this._config.requestMaxRetries) && void 0 !== jF ? jF : 1;
        const ZF = () => sF > 0 && KF === this._requestGeneration,
          yF = () => {
            if (KF !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(CF, "skipped"), void qF();
            try {
              pF.sendRequest(tF, {
                target: "flags",
                method: "POST",
                body: HF,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((FF => {
                if ((FF => Bg.includes(FF.statusCode) || (FF => 0 === FF.statusCode && FF.error instanceof Error && "AbortError" === FF.error.name)(FF))(FF) && ZF()) return sF--, void setTimeout(yF, 500);
                gF(FF)
              })).catch(iF)
            } catch (FF) {
              iF(FF)
            }
          };
        yF()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return dK(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(FF) {
        this._consecutiveStatusZeroFailures = nK(FF, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var pF;
        if (jF.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + FF + ng);
        if (this._checkAndTriggerStaleRefresh()) return;
        const HF = this.getFeatureFlagResult(FF, jF);
        return null !== (pF = null == HF ? void 0 : HF.variant) && void 0 !== pF ? pF : null == HF ? void 0 : HF.enabled
      }
      getFeatureFlagDetails(FF) {
        return this.getFlagsWithDetails()[FF]
      }
      getFeatureFlagPayload(FF) {
        const jF = this.getFeatureFlagResult(FF, {
          send_event: !1
        });
        return null == jF ? void 0 : jF.payload
      }
      getFeatureFlagResult(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (jF.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + FF + ng);
        if (this._checkAndTriggerStaleRefresh()) return;
        const pF = this.getFlagVariants(),
          HF = FF in pF,
          oF = pF[FF],
          vF = this.getFlagPayloads()[FF],
          WF = String(oF),
          tF = this._prop("$feature_flag_request_id") || void 0,
          KF = this._prop("$feature_flag_evaluated_at") || void 0;
        let zF, CF = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var qF;
          const FF = null === (qF = this._client) || void 0 === qF || null === (qF = qF.session) || void 0 === qF ? void 0 : qF.sessionId,
            jF = this._prop(yF);
          FF && FF !== jF && (CF = {}, zF = FF)
        }
        if (!jF.send_event && "send_event" in jF) zF && this._set({
          [ZF]: CF,
          [yF]: zF
        });
        else if (FF in CF && CF[FF].includes(WF)) zF && this._set({
          [ZF]: CF,
          [yF]: zF
        });
        else {
          var gF, iF, lF, sF, JF, RF, DF, hF, bF, OF, YF, XF, QF;
          Rp(CF[FF]) ? CF[FF].push(WF) : CF[FF] = [WF], this._set(Do({
            [ZF]: CF
          }, zF ? {
            [yF]: zF
          } : {}));
          const jF = this.getFeatureFlagDetails(FF),
            pF = [...null !== (gF = this._prop("$feature_flag_errors")) && void 0 !== gF ? gF : []];
          Op(oF) && pF.push("flag_missing");
          const HF = {
            $feature_flag: FF,
            $feature_flag_response: oF,
            $feature_flag_payload: null != vF ? vF : null,
            $feature_flag_request_id: tF,
            $feature_flag_evaluated_at: KF,
            $feature_flag_bootstrapped_response: null !== (iF = null === (lF = this._config.bootstrap) || void 0 === lF || null === (lF = lF.featureFlags) || void 0 === lF ? void 0 : lF[FF]) && void 0 !== iF ? iF : null,
            $feature_flag_bootstrapped_payload: null !== (sF = null === (JF = this._config.bootstrap) || void 0 === JF || null === (JF = JF.featureFlagPayloads) || void 0 === JF ? void 0 : JF[FF]) && void 0 !== sF ? sF : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Op(null == jF || null === (RF = jF.metadata) || void 0 === RF ? void 0 : RF.has_experiment) || (HF.$feature_flag_has_experiment = jF.metadata.has_experiment), Op(null == jF || null === (DF = jF.metadata) || void 0 === DF ? void 0 : DF.version) || (HF.$feature_flag_version = jF.metadata.version);
          const qF = null !== (hF = null == jF || null === (bF = jF.reason) || void 0 === bF ? void 0 : bF.description) && void 0 !== hF ? hF : null == jF || null === (OF = jF.reason) || void 0 === OF ? void 0 : OF.code;
          qF && (HF.$feature_flag_reason = qF), (null == jF || null === (YF = jF.metadata) || void 0 === YF ? void 0 : YF.id) && (HF.$feature_flag_id = jF.metadata.id), Op(null == jF ? void 0 : jF.original_variant) && Op(null == jF ? void 0 : jF.original_enabled) || (HF.$feature_flag_original_response = Op(jF.original_variant) ? jF.original_enabled : jF.original_variant), (null == jF || null === (XF = jF.metadata) || void 0 === XF ? void 0 : XF.original_payload) && (HF.$feature_flag_original_payload = null == jF || null === (QF = jF.metadata) || void 0 === QF ? void 0 : QF.original_payload), pF.length && (HF.$feature_flag_error = pF.join(",")), this._captureFeatureFlagCalled(HF)
        }
        return HF ? {
          key: FF,
          enabled: !!oF,
          variant: "string" == typeof oF ? oF : void 0,
          payload: sv(vF)
        } : void 0
      }
      _captureFeatureFlagCalled(FF) {
        try {
          var jF;
          null === (jF = this._client) || void 0 === jF || jF.capture("$feature_flag_called", FF)
        } catch (FF) {
          this._logger.error("Failed to capture feature flag call", FF)
        }
      }
      getRemoteConfigPayload(FF, jF) {
        this._getRemoteConfigPayload(FF, jF)
      }
      _getRemoteConfigPayload(FF, jF) {
        var pF = this;
        return ep((function*() {
          const HF = pF._client;
          if (!HF) return;
          const oF = {
              distinct_id: HF.distinctId,
              token: HF.projectToken,
              person_properties: {
                $lib: HF.library.name,
                $lib_version: HF.library.version
              }
            },
            vF = pF._getValidEvaluationEnvironments();
          vF.length && (oF.evaluation_contexts = vF);
          const WF = pF._getValidFlagKeys();
          let tF;
          Op(WF) || (oF.flag_keys = WF);
          try {
            var KF;
            const jF = null === (KF = (yield HF.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: oF,
              compression: pF._config.compression,
              sentAt: "body",
              timeoutMs: pF._config.requestTimeoutMs
            })).json) || void 0 === KF ? void 0 : KF.featureFlagPayloads;
            tF = (null == jF ? void 0 : jF[FF]) || void 0
          } catch (FF) {
            return void pF._logger.error("Remote config feature flag request failed", FF)
          }
          try {
            jF(tF)
          } catch (FF) {
            pF._logger.error("Remote config feature flag callback failed", FF)
          }
        }))()
      }
      isFeatureEnabled(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (jF.fresh && !this._flagsLoadedFromRemote) return jF.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + FF + ng), jF.defaultValue;
        const pF = this.getFeatureFlag(FF, jF);
        return Op(pF) ? jF.defaultValue : !!pF
      }
      addFeatureFlagsHandler(FF) {
        this.featureFlagEventHandlers.push(FF)
      }
      removeFeatureFlagsHandler(FF) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((jF => jF !== FF))
      }
      receivedFeatureFlags(FF, jF, pF) {
        this._receivedFeatureFlags(FF, jF, pF)
      }
      _receivedFeatureFlags(FF, jF, pF) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const HF = function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            oF = arguments.length > 4 ? arguments[4] : void 0,
            vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Eg;
          const WF = ((FF, jF) => {
              const pF = FF.flags;
              if (pF) {
                const jF = Object.fromEntries(Object.keys(pF).map((FF => {
                    var jF;
                    return [FF, null !== (jF = pF[FF].variant) && void 0 !== jF ? jF : pF[FF].enabled]
                  }))),
                  HF = Object.fromEntries(Object.keys(pF).filter((FF => pF[FF].enabled)).filter((FF => {
                    var jF;
                    return !Op(null === (jF = pF[FF].metadata) || void 0 === jF ? void 0 : jF.payload)
                  })).map((FF => {
                    var jF;
                    return [FF, null === (jF = pF[FF].metadata) || void 0 === jF ? void 0 : jF.payload]
                  })));
                return Do(Do({}, FF), {}, {
                  featureFlags: jF,
                  featureFlagPayloads: HF
                })
              }
              return FF.featureFlags && jF.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), FF
            })(FF, vF),
            zF = WF.flags,
            lF = WF.featureFlags,
            sF = WF.featureFlagPayloads;
          if (!lF) return;
          const ZF = FF.requestId,
            yF = FF.evaluatedAt;
          if (Rp(lF)) {
            vF.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const FF = {};
            if (lF)
              for (let jF = 0; lF.length > jF; jF++) FF[lF[jF]] = !0;
            return {
              [tF]: lF,
              [iF]: FF,
              [gF]: !1
            }
          }
          let RF = lF,
            DF = sF,
            hF = zF;
          if (null == oF ? void 0 : oF.partialResponse) {
            const FF = Object.keys(RF),
              oF = DF || {};
            RF = Do(Do({}, jF), RF), DF = Do(Do({}, pF), oF), FF.forEach((FF => {
              FF in oF || null == DF || delete DF[FF]
            })), hF = Do(Do({}, HF), hF)
          } else if (FF.errorsWhileComputingFlags)
            if (zF) {
              const FF = new Set(Object.keys(zF).filter((FF => {
                var jF;
                return !(null === (jF = zF[FF]) || void 0 === jF ? void 0 : jF.failed)
              })));
              RF = Do(Do({}, jF), Object.fromEntries(Object.entries(RF).filter((jF => {
                let [pF] = jF;
                return FF.has(pF)
              }))));
              const oF = Object.fromEntries(Object.entries(DF || {}).filter((jF => {
                let [pF] = jF;
                return FF.has(pF)
              })));
              DF = Do(Do({}, pF), oF), FF.forEach((FF => {
                FF in oF || null == DF || delete DF[FF]
              })), hF = Do(Do({}, HF), Object.fromEntries(Object.entries(hF || {}).filter((jF => {
                let [pF] = jF;
                return FF.has(pF)
              }))))
            } else RF = Do(Do({}, jF), RF), DF = Do(Do({}, pF), DF), hF = Do(Do({}, HF), hF);
          return Do(Do({
            [tF]: Object.keys(Gg(RF)),
            [iF]: RF || {},
            [JF]: DF || {},
            [KF]: hF || {},
            [gF]: !0 === FF.minimalFlagCalledEvents
          }, ZF ? {
            [qF]: ZF
          } : {}), yF ? {
            [CF]: yF
          } : {})
        }(FF, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), pF, this._logger);
        if (HF)
          if (!1 === (null == pF ? void 0 : pF.persist)) {
            const FF = !Op(this._client.kv.get(iF));
            this._bootstrapState = HF, FF || this._set(HF)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(HF, FF, !!(null == pF ? void 0 : pF.partialResponse)), this._set(HF);
        else jF && this._fallBackToPersistedFlags();
        jF || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(jF)
      }
      override(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: FF,
          suppressWarning: jF
        })
      }
      overrideFeatureFlags(FF) {
        this._overrideFeatureFlags(FF)
      }
      _overrideFeatureFlags(FF) {
        if (this._client) {
          if (!1 === FF) return this._remove([RF, DF]), this._fireFeatureFlagsCallbacks(), void dg.info("All overrides cleared");
          if (Rp(FF)) return this._set({
            [RF]: eg(FF)
          }), this._fireFeatureFlagsCallbacks(), void dg.info("Flag overrides set", {
            flags: FF
          });
          if (FF && "object" == typeof FF && ("flags" in FF || "payloads" in FF)) {
            var jF;
            const pF = FF;
            this._override_warning = Boolean(null !== (jF = pF.suppressWarning) && void 0 !== jF && jF);
            const HF = {},
              oF = pF.flags,
              vF = pF.payloads;
            return oF && (HF[RF] = Rp(oF) ? eg(oF) : oF), vF && (HF[DF] = vF), Object.keys(HF).length && this._set(HF), !1 === oF && !1 === vF ? this._remove([RF, DF]) : !1 === oF ? this._remove(RF) : !1 === vF && this._remove(DF), this._fireFeatureFlagsCallbacks(), !1 === oF ? dg.info("Flag overrides cleared") : oF && dg.info("Flag overrides set", {
              flags: oF
            }), void(!1 === vF ? dg.info("Payload overrides cleared") : vF && dg.info("Payload overrides set", {
              payloads: vF
            }))
          }
          if (FF && "object" == typeof FF) return this._set({
            [RF]: FF
          }), this._fireFeatureFlagsCallbacks(), void dg.info("Flag overrides set", {
            flags: FF
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: FF
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(FF) {
        if (this.addFeatureFlagsHandler(FF), this._hasLoadedFlags) {
          const {
            flags: jF,
            flagVariants: pF
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            FF(jF, pF)
          } catch (FF) {
            this._logger.error("Error while running feature flags callback", FF)
          }
        }
        return () => this.removeFeatureFlagsHandler(FF)
      }
      updateEarlyAccessFeatureEnrollment(FF, jF, pF) {
        var HF;
        const oF = (this._prop("$early_access_features") || []).find((jF => jF.flagKey === FF)),
          vF = {
            [`$feature_enrollment/${FF}`]: jF
          },
          WF = {
            $feature_flag: FF,
            $feature_enrollment: jF,
            $set: vF
          };
        oF && (WF.$early_access_feature_name = oF.name), pF && (WF.$feature_enrollment_stage = pF);
        const KF = Do(Do({}, this.getFlagVariants()), {}, {
          [FF]: jF
        });
        null === (HF = this._crossTabPersistence) || void 0 === HF || HF.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [FF],
          $enabled_feature_flags: [FF],
          $stored_person_properties: Object.keys(vF)
        }), this._set({
          [tF]: Object.keys(Gg(KF)),
          [iF]: KF,
          [sF]: Do(Do({}, this._prop("$stored_person_properties") || {}), vF)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var zF;
          null === (zF = this._client) || void 0 === zF || zF.capture("$feature_enrollment_update", WF)
        } catch (FF) {
          this._logger.error("Failed to capture early access feature enrollment", FF)
        }
      }
      getEarlyAccessFeatures(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const HF = this._prop(WF);
        !HF || jF ? this._getEarlyAccessFeatures(FF, pF) : FF(HF)
      }
      _getEarlyAccessFeatures(FF, jF) {
        var pF = this;
        return ep((function*() {
          const HF = pF._client;
          if (!HF) return;
          const oF = jF ? `&${jF.map((FF=>`stage=${FF}`)).join("&")}` : "";
          let vF;
          try {
            const FF = yield HF.sendRequest(`/api/early_access_features/?token=${HF.projectToken}${oF}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!FF.json) return;
            vF = FF.json.earlyAccessFeatures, pF._set({
              [WF]: vF
            })
          } catch (FF) {
            return void pF._logger.error("Early access feature request failed", FF)
          }
          try {
            FF(vF)
          } catch (FF) {
            pF._logger.error("Early access feature callback failed", FF)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const FF = this.getFlags(),
          jF = this.getFlagVariants();
        return {
          flags: FF.filter((FF => jF[FF])),
          flagVariants: Object.keys(jF).filter((FF => jF[FF])).reduce(((FF, pF) => (FF[pF] = jF[pF], FF)), {})
        }
      }
      _fireFeatureFlagsCallbacks(FF) {
        this._rebuildEventProperties();
        const {
          flags: jF,
          flagVariants: pF
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((HF => {
          try {
            HF(jF, pF, {
              errorsLoading: FF
            })
          } catch (FF) {
            this._logger.error("Error while running feature flags callback", FF)
          }
        }))
      }
      setPersonPropertiesForFlags(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(FF, jF)
      }
      _setPersonPropertiesForFlags(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const pF = this._prop("$stored_person_properties") || {},
          HF = (null == FF ? void 0 : FF.$set) || ((null == FF ? void 0 : FF.$set_once) ? {} : FF),
          oF = null == FF ? void 0 : FF.$set_once,
          vF = {};
        if (oF)
          for (const WF in oF)({}).hasOwnProperty.call(oF, WF) && (WF in pF || (vF[WF] = oF[WF]));
        this._set({
          [sF]: Do(Do(Do({}, pF), vF), HF)
        }), jF && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const pF = Do({}, this._prop("$stored_person_properties") || {});
        FF.forEach((FF => {
          delete pF[FF]
        })), this._set({
          [sF]: pF
        }), jF && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(sF), FF && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const pF = this._prop("$stored_group_properties") || {},
          HF = Do({}, pF);
        for (const oF of Object.keys(FF)) HF[oF] = Do(Do({}, pF[oF]), FF[oF]);
        this._set({
          [lF]: HF
        }), jF && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(FF) {
        if (FF) {
          const jF = this._prop("$stored_group_properties") || {};
          this._set({
            [lF]: Do(Do({}, jF), {}, {
              [FF]: {}
            })
          })
        } else this._remove(lF)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "xF"), this._settleReloads(this._activeReloads, "xF"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const wg = BW("[FeatureFlags]");
    var cg = class {
      constructor(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(FF, jF)
      }
      update(FF, jF) {
        this._snapshot = ((FF, jF) => {
          var pF, HF, oF, vF, WF, tF, KF, zF;
          return {
            bootstrap: {
              featureFlags: null !== (pF = null === (HF = FF.bootstrap) || void 0 === HF ? void 0 : HF.featureFlags) && void 0 !== pF ? pF : void 0,
              featureFlagPayloads: null !== (oF = null === (vF = FF.bootstrap) || void 0 === vF ? void 0 : vF.featureFlagPayloads) && void 0 !== oF ? oF : void 0
            },
            remoteRequestsDisabled: jF,
            featureFlagsDisabled: !!FF.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!FF.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!FF.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: FF.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (WF = FF.remote_config_refresh_interval_ms) && void 0 !== WF ? WF : 3e5,
            idleRefreshBackoff: Op(FF.remote_config_refresh_interval_ms),
            requestTimeoutMs: FF.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (tF = FF.feature_flag_request_max_retries) && void 0 !== tF ? tF : 1),
            compression: FF.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (KF = null !== (zF = FF.evaluation_contexts) && void 0 !== zF ? zF : FF.evaluation_environments) && void 0 !== KF ? KF : [],
            flagKeys: Rp(FF.flag_keys) ? FF.flag_keys : void 0
          }
        })(FF, jF), !FF.evaluation_environments || FF.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (wg.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Op(FF.flag_keys) || Rp(FF.flag_keys) || wg.error("Invalid flag_keys found:", FF.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const ug = FF => Vp(FF) && ("RangeError" === FF.name && 0 === FF.message.indexOf("Maximum call stack size exceeded") || "InternalError" === FF.name && "too much recursion" === FF.message),
      rg = BW("[Error tracking]"),
      kg = "webkit-masked-url:",
      Pg = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      Ng = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", kg],
      Fi = ["__firefox__", "__gCrWeb"],
      ji = "Refusing to render web experiment since the viewer is a likely bot",
      Hi = {
        icontains: (FF, jF) => jF.toLowerCase().indexOf(FF.toLowerCase()) > -1,
        not_icontains: (FF, jF) => -1 === jF.toLowerCase().indexOf(FF.toLowerCase()),
        regex: (FF, jF) => Hq(jF, FF),
        not_regex: (FF, jF) => !Hq(jF, FF),
        exact: (FF, jF) => jF === FF,
        is_not: (FF, jF) => jF !== FF
      },
      oi = BW("[Conversations]"),
      vi = "Conversations not available yet.";

    function Wi(FF, jF) {
      var pF, HF, oF, vF, WF, tF, KF;
      const zF = null !== (pF = null == FF ? void 0 : FF.flushIntervalMs) && void 0 !== pF ? pF : 3e3,
        CF = null !== (HF = null == FF ? void 0 : FF.maxBufferSize) && void 0 !== HF ? HF : 100,
        qF = (null == jF ? void 0 : jF.consoleCapture) ? void 0 : null !== (oF = null == FF ? void 0 : FF.maxLogsPerInterval) && void 0 !== oF ? oF : 1e3,
        gF = Op(qF) ? Math.max(CF, 2048) : Math.max(CF, qF),
        iF = Do(Do({}, function() {
          let FF = "",
            jF = "";
          try {
            var pF;
            const HF = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              oF = null == HF || null === (pF = HF.navigator) || void 0 === pF ? void 0 : pF.userAgent;
            oF && ([FF, jF] = kH(oF))
          } catch (FF) {}
          return function(FF, jF) {
            const pF = function(FF) {
              if (FF) return {}.hasOwnProperty.call(bW, FF) ? bW[FF] : FF
            }(FF);
            return Do(Do({}, pF ? {
              "os.name": pF
            } : {}), jF ? {
              "os.version": jF
            } : {})
          }(FF, jF)
        }()), null == FF ? void 0 : FF.resourceAttributes);
      return {
        serviceName: null !== (vF = null !== (WF = null == iF ? void 0 : iF["service.name"]) && void 0 !== WF ? WF : null == FF ? void 0 : FF.serviceName) && void 0 !== vF ? vF : null == jF ? void 0 : jF.serviceNameDefault,
        serviceVersion: null !== (tF = null == iF ? void 0 : iF["service.version"]) && void 0 !== tF ? tF : null == FF ? void 0 : FF.serviceVersion,
        environment: null !== (KF = null == iF ? void 0 : iF["deployment.environment"]) && void 0 !== KF ? KF : null == FF ? void 0 : FF.environment,
        resourceAttributes: iF,
        beforeSend: null == FF ? void 0 : FF.beforeSend,
        flushIntervalMs: zF,
        maxBufferSize: CF,
        maxQueueSize: gF,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: zF,
        maxLogsPerInterval: qF,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const ti = ["debug", "log", "warn", "error", "info"],
      Ki = FF => {
        for (; null == FF ? void 0 : FF.__rrweb_original__;) FF = FF.__rrweb_original__;
        return FF
      },
      zi = "console",
      Ci = "__posthogHandledLogsRequestError",
      qi = (FF, jF) => {
        const pF = FF instanceof Error ? FF : new Error(jF);
        return pF[Ci] = !0, pF
      },
      gi = FF => !!FF && "object" == typeof FF && !0 === FF[Ci];
    var ii = class {
      get _coreLogger() {
        var FF = this;
        return Do(Do({}, this._logger), {}, {
          error: function() {
            for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
            pF.some(gi) || FF._logger.error(...pF)
          }
        })
      }
      constructor(FF, jF) {
        var pF;
        this._configSource = FF, this._getSdkContext = jF, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = BW("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var FF, jF;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (FF = this._core) || void 0 === FF || FF.onReconnect(), null === (jF = this._consoleCore) || void 0 === jF || jF.onReconnect())
        }, this._isLogsEnabled = !!(null === (pF = FF.get()) || void 0 === pF ? void 0 : pF.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (HF) {
            this._window = void 0
          }
          this._window && (kW(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(FF, jF, pF, HF) {
        this._listenForReconnect();
        const oF = Wi(this._configSource.get(), pF);
        return [new xW(this._createHost(FF, jF), oF, this._coreLogger, (() => this._getSdkContext()), (FF => FF()), void 0, HF), oF]
      }
      _getCore() {
        const FF = this._configSource.get();
        var jF;
        return this._core && this._resolvedFrom === FF || (null === (jF = this._core) || void 0 === jF || jF.reset(), this._resolvedFrom = FF, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (FF => {
          this._queue = FF
        }))), this._core
      }
      _getConsoleCore() {
        const FF = this._configSource.get();
        var jF;
        return this._consoleCore && this._consoleResolvedFrom === FF || (null === (jF = this._consoleCore) || void 0 === jF || jF.reset(), this._consoleResolvedFrom = FF, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (FF => {
          this._consoleQueue = FF
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, zi)), this._consoleCore
      }
      setup(FF) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = FF, this._logger = FF.logger.createLogger("[logs]"), Og(FF.kv.initialize(), (() => {
          this._disposed || this._finishSetup(FF)
        }))
      }
      _finishSetup(FF) {
        var jF;
        this._listenForReconnect(), (null === (jF = this._configSource.get()) || void 0 === jF ? void 0 : jF.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && FF.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let pF = !1;
        const HF = FF.onRemoteConfig((FF => {
          var jF;
          pF = FF.ok && !0 === (null === (jF = FF.config.logs) || void 0 === jF ? void 0 : jF.captureConsoleLogs), this.onRemoteConfig(FF)
        }));
        this._disposed ? HF.dispose() : (this._remoteConfigSubscription = HF, pF || this.loadIfEnabled())
      }
      dispose() {
        var FF, jF, pF, HF, oF, vF, WF;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (FF = this._remoteConfigSubscription) || void 0 === FF || FF.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (jF = this._window) || void 0 === jF || jF.removeEventListener("online", this._onReconnect), null === (pF = this._consoleLogsDispose) || void 0 === pF || pF.call(this), this._consoleLogsDispose = void 0, null === (HF = this._core) || void 0 === HF || HF.clearQueue(), null === (oF = this._consoleCore) || void 0 === oF || oF.clearQueue(), null === (vF = this._core) || void 0 === vF || vF.reset(), null === (WF = this._consoleCore) || void 0 === WF || WF.reset())
      }
      onRemoteConfig(FF) {
        var jF, pF;
        if (this._disposed) return;
        const HF = FF.ok ? null === (jF = FF.config.logs) || void 0 === jF ? void 0 : jF.captureConsoleLogs : void 0;
        mp(HF) ? this._stopRecorderStartedByPersistedHint() : (null === (pF = this._client) || void 0 === pF || pF.kv.set(this._configSource.captureHintKey, !!HF), HF ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var FF, jF, pF, HF;
        this._stopConsoleRecorder(), null === (FF = this._core) || void 0 === FF || FF.clearQueue(), this._queue = [], null === (jF = this._core) || void 0 === jF || jF.reset(), null === (pF = this._consoleCore) || void 0 === pF || pF.clearQueue(), this._consoleQueue = [], null === (HF = this._consoleCore) || void 0 === HF || HF.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(FF) {
        !this._disposed && this._client && this._getCore().captureLog(FF)
      }
      captureConsoleLog(FF) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(FF)
      }
      captureBufferedConsoleLog(FF, jF, pF) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(FF, {
          context: jF,
          occurredAtMs: pF
        })
      }
      _onOptOut() {
        var FF;
        this._stopConsoleRecorder(), null === (FF = this._consoleCore) || void 0 === FF || FF.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var FF, jF = this;
        if (this._isRecordingConsole || !(null === (FF = this._window) || void 0 === FF ? void 0 : FF.console)) return;
        const pF = Wi(this._configSource.get()).maxBufferSize;
        let HF = !0;
        this._consoleRecorderUnpatchers.push((() => {
          HF = !1
        }));
        for (const oF of ti) {
          let vF;
          try {
            vF = Ki(this._window.console[oF])
          } catch (FF) {
            continue
          }
          vF && this._consoleRecorderUnpatchers.push(vg(this._window.console, oF, (FF => {
            const WF = function() {
              for (var vF = arguments.length, WF = new Array(vF), tF = 0; tF < vF; tF++) WF[tF] = arguments[tF];
              try {
                HF && jF._recordConsoleEntry(oF, WF, pF)
              } catch (oF) {}
              return FF.apply(jF._window.console, WF)
            };
            return WF.__rrweb_original__ = vF, WF
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(FF, jF, pF) {
        var HF;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== jF.length)
          if (null === (HF = this._client) || void 0 === HF ? void 0 : HF.canCapture) {
            if (pF > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: FF,
                  args: jF,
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
          for (const FF of this._consoleRecorderUnpatchers) FF();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const FF = this._consoleBuffer;
        return this._stopConsoleRecorder(), FF
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (FF, jF) => this.captureLog({
            body: FF,
            level: "trace",
            attributes: jF
          }),
          debug: (FF, jF) => this.captureLog({
            body: FF,
            level: "debug",
            attributes: jF
          }),
          info: (FF, jF) => this.captureLog({
            body: FF,
            level: "info",
            attributes: jF
          }),
          warn: (FF, jF) => this.captureLog({
            body: FF,
            level: "warn",
            attributes: jF
          }),
          error: (FF, jF) => this.captureLog({
            body: FF,
            level: "error",
            attributes: jF
          }),
          fatal: (FF, jF) => this.captureLog({
            body: FF,
            level: "fatal",
            attributes: jF
          })
        }), this._capture_logger
      }
      flushLogs(FF) {
        this._client && (FF ? this._flushViaTransport(FF) : (this._core && this._core.flush().catch((FF => this._logFlushError(FF))), this._consoleCore && this._consoleCore.flush().catch((FF => this._logFlushError(FF)))))
      }
      flush() {
        var FF = this;
        return ep((function*() {
          var jF, pF;
          const HF = null === (jF = FF._core) || void 0 === jF ? void 0 : jF.flush().catch((jF => FF._logFlushError(jF))),
            oF = null === (pF = FF._consoleCore) || void 0 === pF ? void 0 : pF.flush().catch((jF => FF._logFlushError(jF)));
          yield HF, yield oF
        }))()
      }
      _logFlushError(FF) {
        gi(FF) || this._logger.error("PostHog logs flush failed:", FF)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const FF = this._getConsoleLoader();
        if (FF) {
          this._isLoading = !0;
          try {
            FF(((FF, jF) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (FF || !jF) this._logger.error("Could not load logs script", FF), this._stopConsoleRecorder();
                else {
                  const FF = this._takeConsoleBuffer();
                  this._consoleLogsDispose = jF.initialize(this._client), this._isLoaded = !0, FF.length > 0 && jF.replay(this._client, FF)
                }
            }))
          } catch (FF) {
            throw this._isLoading = !1, FF
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(FF, jF) {
        const pF = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !pF.canCapture
          },
          getPersistedProperty: jF => jF === Kp.LogsQueue ? FF() : void 0,
          setPersistedProperty(FF, pF) {
            FF === Kp.LogsQueue && jF(null != pF ? pF : [])
          },
          _sendLogsBatch: FF => this._sendLogsBatch(FF),
          getLibraryId: () => pF.library.name,
          getLibraryVersion: () => pF.library.version
        }
      }
      _sendLogsBatch(FF) {
        return new Promise((jF => {
          if (dK(this._consecutiveStatusZeroFailures, 3)) return void jF({
            kind: "fatal",
            error: qi(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let pF = !1;
          const HF = FF => {
              pF || (pF = !0, clearTimeout(oF), jF(FF))
            },
            oF = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), HF({
                kind: "retry-later",
                error: qi(void 0, "logs request timed out")
              })
            }), 9e4),
            vF = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: FF,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((FF => {
            var jF;
            const pF = FF.statusCode;
            this._trackEndpointReachability(pF, vF), pF >= 200 && 300 > pF ? HF({
              kind: "ok"
            }) : 413 === pF ? HF({
              kind: "too-large"
            }) : 0 !== pF && 408 !== pF && 429 !== pF && 500 > pF ? HF({
              kind: "fatal",
              error: new Error(`logs request failed with status ${pF}`)
            }) : 0 === pF ? (FF.error || this._logger.warn("Logs request failed before receiving an HTTP response"), HF({
              kind: "retry-later",
              error: qi(FF.error, "logs request failed before receiving an HTTP response")
            })) : HF({
              kind: "retry-later",
              error: null !== (jF = FF.error) && void 0 !== jF ? jF : new Error(`logs request failed with status ${pF}`)
            })
          }), (FF => {
            HF({
              kind: "retry-later",
              error: FF
            })
          }))
        }))
      }
      _trackEndpointReachability(FF, jF) {
        (0 !== FF || jF) && (this._consecutiveStatusZeroFailures = nK(FF, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(FF) {
        this._queue.length > 0 && this._drainQueueViaTransport(FF, this._queue, this._resolvedConfig, this._client.library.name, (FF => {
          this._queue = FF
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(FF, this._consoleQueue, this._consoleResolvedConfig, zi, (FF => {
          this._consoleQueue = FF
        }))
      }
      _drainQueueViaTransport(FF, jF, pF, HF, oF) {
        if (0 === jF.length) return;
        const vF = jF.map((FF => FF.record));
        oF([]);
        const WF = IW(vF, mW(pF, this._client.library.name, this._client.library.version), HF, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: WF,
          compression: "best-available",
          transport: FF,
          timeoutMs: 6e4
        }).catch((FF => this._logFlushError(FF)))
      }
    };
    const li = BW("[NetworkMetrics]"),
      si = () => {
        var FF;
        return (null == rj || null === (FF = rj.performance) || void 0 === FF ? void 0 : FF.now) ? rj.performance.now() : Date.now()
      },
      Zi = {
        "http:": 80,
        "https:": 443
      },
      yi = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      Ji = (FF, jF) => {
        var pF;
        const HF = String(jF);
        return {
          method: String(FF).toUpperCase(),
          url: (null === (pF = AK(HF)) || void 0 === pF ? void 0 : pF.href) || HF
        }
      },
      Ri = function(FF, jF, pF, HF, oF, vF) {
        let WF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var tF, KF;
          const zF = oF();
          if (!zF) return;
          const CF = pF || void 0,
            qF = si() - HF,
            gF = AK(jF.url);
          if (gF && "http:" !== gF.protocol && "https:" !== gF.protocol) return;
          const iF = {
              url: (null == gF ? void 0 : gF.href) || jF.url,
              method: jF.method
            },
            lF = Dp(zF.name) ? zF.name(iF) : Yp(zF.name) ? zF.name : "http.client.request.duration";
          if (!lF) return;
          const sF = WF && !CF ? void 0 : ((FF, jF) => FF ? 400 > FF ? void 0 : String(FF) : (null == jF ? void 0 : jF.name) || "_OTHER")(CF, vF),
            ZF = Do(Do(Do(Do(Do({}, (FF => {
              const jF = yi.has(FF) ? FF : "_OTHER";
              return Do({
                "http.request.method": jF
              }, "_OTHER" === jF && FF !== jF ? {
                "http.request.method_original": FF
              } : {})
            })(iF.method)), gF ? (FF => {
              return {
                "server.address": FF.hostname.startsWith("[") && FF.hostname.endsWith("]") ? FF.hostname.slice(1, -1) : FF.hostname,
                "server.port": Number(FF.port) || Zi[FF.protocol],
                "url.scheme": FF.protocol.slice(0, -1),
                "url.template": (jF = FF.pathname, jF.split("/").map((FF => (FF => /^\d+$/.test(FF) || FF.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(FF))(FF) ? ":id" : FF)).join("/"))
              };
              var jF
            })(gF) : {}), CF ? {
              "http.response.status_code": CF
            } : {}), sF ? {
              "error.type": sF
            } : {}), null === (tF = zF.attributes) || void 0 === tF ? void 0 : tF.call(zF, iF, {
              status: CF,
              durationMs: qF
            }));
          null === (KF = FF.metrics) || void 0 === KF || KF.histogram(lF, qF, {
            unit: "ms",
            attributes: ZF
          })
        } catch (FF) {
          li.error("Failed to record network metric", FF)
        }
      },
      Di = () => {},
      bi = (FF, jF) => Dp(null == rj ? void 0 : rj.fetch) ? vg(rj, "fetch", (pF => function() {
        for (var HF = arguments.length, oF = new Array(HF), vF = 0; vF < HF; vF++) oF[vF] = arguments[vF];
        const WF = si(),
          tF = pF.apply(this, oF);
        if (!jF()) return tF;
        try {
          var KF, zF, CF;
          const [pF, HF] = oF, vF = Ji(null !== (KF = null !== (zF = null == HF ? void 0 : HF.method) && void 0 !== zF ? zF : null == pF ? void 0 : pF.method) && void 0 !== KF ? KF : "GET", null !== (CF = null == pF ? void 0 : pF.url) && void 0 !== CF ? CF : pF);
          return tF.then((pF => (Ri(FF, vF, null == pF ? void 0 : pF.status, WF, jF, void 0, !0), pF)), (pF => {
            throw Ri(FF, vF, void 0, WF, jF, pF), pF
          }))
        } catch (FF) {
          return li.error("Failed to observe fetch", FF), tF
        }
      })) : Di,
      Oi = (FF, jF) => {
        var pF;
        const HF = null == rj || null === (pF = rj.XMLHttpRequest) || void 0 === pF ? void 0 : pF.prototype;
        if (!HF) return Di;
        const oF = new WeakMap,
          vF = vg(HF, "open", (FF => function() {
            for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
            try {
              (() => hC.has(this))() || oF.set(this, Ji(pF[0], pF[1]))
            } catch (FF) {
              li.error("Failed to observe XHR open", FF)
            }
            return FF.apply(this, pF)
          })),
          WF = vg(HF, "send", (pF => function() {
            let HF;
            try {
              const pF = oF.get(this);
              if (pF && jF()) {
                const oF = si();
                HF = () => {
                  this.removeEventListener("loadend", HF), Ri(FF, pF, this.status, oF, jF)
                }, kW(this, "loadend", HF)
              }
            } catch (FF) {
              li.error("Failed to observe XHR send", FF)
            }
            try {
              for (var vF = arguments.length, WF = new Array(vF), tF = 0; tF < vF; tF++) WF[tF] = arguments[tF];
              return pF.apply(this, WF)
            } catch (FF) {
              throw HF && this.removeEventListener("loadend", HF), FF
            }
          }));
        return () => {
          vF(), WF()
        }
      },
      Yi = new WeakMap,
      Xi = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      Qi = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function mi(FF) {
      if (FF) return !0 === FF ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== FF.intent,
        model: !1 !== FF.model
      }
    }

    function Ii(FF, jF) {
      return {}.hasOwnProperty.call(FF, jF)
    }

    function Mi(FF, jF) {
      const pF = Object.create(FF);
      return jF && Object.defineProperty(pF, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: jF
      }), pF
    }

    function Ti(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Yp(FF)) return;
      const HF = FF.trim();
      return HF ? (pF ? function(FF, jF) {
        return function(FF) {
          return FF.length >= 10240 && (Tv.test(FF) || function(FF) {
            const jF = fv.exec(FF);
            if (!jF) return !1;
            let pF;
            try {
              pF = decodeURIComponent(FF.slice(jF[0].length))
            } catch (FF) {
              return !1
            }
            return av.test(pF.replace(/[\r\n]/g, ""))
          }(FF) || xv.test(FF) && Lv.test(FF))
        }(FF) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(FF, jF, pF) {
          const HF = 4 * pF.maxStringLength;
          if (FF.length > HF) {
            const oF = jF(FF.slice(0, function(FF, jF) {
              let pF = jF;
              for (; pF > 0 && !nv.test(FF[pF - 1]);) pF--;
              return pF
            }(FF, HF)));
            if (oF.length >= 2 * pF.maxStringLength) return oF + pF.truncationSuffix
          }
          return jF(FF)
        }(FF, (FF => function(FF) {
          return CW(FF, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(FF) {
          let jF = FF.replace(wv, " ");
          return jF = jF.replace(cv, Mv), jF = jF.replace(uv, Mv), jF = jF.replace(rv, `$1${Mv}`), jF = jF.replace(Pv, iW), jF = jF.replace(kv, Mv), jF = jF.replace(FW, `$1${Mv}`), jF = jF.replace(jW, `$1${Mv}`), jF
        }(qW(FF)))), jF)
      }(HF, Qi) : HF).slice(0, jF) : void 0
    }

    function Li(FF) {
      try {
        return hp(FF) && !0 === FF.isError
      } catch (FF) {
        return !1
      }
    }
    const xi = {
        featureFlags: class extends Sg {
          constructor(FF) {
            const jF = new cg(FF.config, FF._shouldDisableFlags());
            super(jF), this.name = hq, this._instance = FF, this._mutableConfigSource = jF
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(FF, jF) {
            this._mutableConfigSource.update(FF, jF), this._onConfigUpdated()
          }
        }
      },
      fi = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var FF;
            return !!(null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF ? void 0 : FF.isStarted)
          }
          get status() {
            var FF, jF;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (FF = null === (jF = this._lazyLoadedSessionRecording) || void 0 === jF ? void 0 : jF.status) && void 0 !== FF ? FF : this._recordingStatus
          }
          constructor(FF) {
            if (this._instance = FF, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = gg, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var FF, jF;
                if (!(null == Nj ? void 0 : Nj.visibilityState) || "visible" === Nj.visibilityState) return !0;
                const pF = null == rj || null === (FF = rj.performance) || void 0 === FF || null === (jF = FF.getEntriesByType) || void 0 === jF ? void 0 : jF.call(FF, "visibility-state");
                return !(null == pF ? void 0 : pF.length) || pF.some((FF => "visible" === FF.name))
              })(), this._onVisibilityChange = () => {
                var FF, jF;
                "visible" === (null == Nj ? void 0 : Nj.visibilityState) && (this._documentWasEverVisible = !0, null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || null === (jF = FF.setDocumentWasEverVisible) || void 0 === jF || jF.call(FF, !0))
              }, !this._instance.sessionManager) throw lg.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == Nj ? void 0 : Nj.addEventListener) && kW(Nj, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: FF = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var jF;
            this._sessionRecordingDisposed = !0, null == Nj || null === (jF = Nj.removeEventListener) || void 0 === jF || jF.call(Nj, "visibilitychange", this._onVisibilityChange), FF ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var FF;
            const jF = !!(null === (FF = this._instance.get_property("$session_recording_remote_config")) || void 0 === FF ? void 0 : FF.enabled),
              pF = !this._config.disable_session_recording,
              HF = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return rj && jF && pF && !HF
          }
          startIfEnabledOrStop(FF) {
            var jF;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (jF = this._lazyLoadedSessionRecording) || void 0 === jF ? void 0 : jF.isStarted)) return;
            const pF = !Op(Object.assign) && !Op(Array.from);
            this._isRecordingEnabled && pF ? (this._lazyLoadAndStart(FF), lg.info("starting")) : (this._recordingStatus = gg, this.stopRecording())
          }
          _lazyLoadAndStart(FF) {
            var jF, pF;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = ig), (null == tp || null === (jF = tp.__PosthogExtensions__) || void 0 === jF || null === (jF = jF.rrweb) || void 0 === jF ? void 0 : jF.record) && (null === (pF = tp.__PosthogExtensions__) || void 0 === pF ? void 0 : pF.initSessionRecording)) this._onScriptLoaded(FF);
              else {
                var HF, oF;
                const jF = this._instance.sessionManager;
                null === (HF = tp.__PosthogExtensions__) || void 0 === HF || null === (oF = HF.loadExternalDependency) || void 0 === oF || oF.call(HF, this._instance, this._scriptName, (pF => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === jF) return pF ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), lg.error("could not load recorder", pF)) : void this._onScriptLoaded(FF);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var FF, jF;
            null === (FF = this._persistFlagsOnSessionListener) || void 0 === FF || FF.call(this), this._persistFlagsOnSessionListener = void 0, null === (jF = this._lazyLoadedSessionRecording) || void 0 === jF || jF.stop()
          }
          _discardRecording() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var jF, pF;
            null === (jF = this._persistFlagsOnSessionListener) || void 0 === jF || jF.call(this), this._persistFlagsOnSessionListener = void 0, null === (pF = this._lazyLoadedSessionRecording) || void 0 === pF || pF.discard({
              discardProducerEvents: FF
            })
          }
          _resetSampling() {
            var FF, jF;
            null === (FF = this._persistence) || void 0 === FF || FF.unregister("$session_is_sampled"), null === (jF = this._persistence) || void 0 === jF || jF.unregister("$replay_sample_rate")
          }
          _validateSampleRate(FF, jF) {
            if (mp(FF)) return null;
            const pF = Ip(FF) ? FF : parseFloat(FF);
            return "number" != typeof(HF = pF) || !Number.isFinite(HF) || 0 > HF || HF > 1 ? (lg.warn(`${jF} must be between 0 and 1. Ignoring invalid value:`, FF), null) : pF;
            var HF
          }
          _persistRemoteConfig(FF) {
            if (this._persistence) {
              var jF, pF;
              const HF = this._persistence,
                oF = () => {
                  var jF;
                  const pF = !1 === FF.sessionRecording ? void 0 : FF.sessionRecording,
                    oF = this._validateSampleRate(null === (jF = this._config.session_recording) || void 0 === jF ? void 0 : jF.sampleRate, "session_recording.sampleRate"),
                    vF = this._validateSampleRate(null == pF ? void 0 : pF.sampleRate, "remote config sampleRate"),
                    WF = null != oF ? oF : vF;
                  mp(WF) && this._resetSampling();
                  const tF = null == pF ? void 0 : pF.minimumDurationMilliseconds;
                  HF.register({
                    [GF]: Do(Do({
                      cache_timestamp: Date.now(),
                      enabled: !!pF
                    }, pF), {}, {
                      networkPayloadCapture: Do({
                        capturePerformance: FF.capturePerformance
                      }, null == pF ? void 0 : pF.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == pF ? void 0 : pF.recordCanvas,
                        fps: null == pF ? void 0 : pF.canvasFps,
                        quality: null == pF ? void 0 : pF.canvasQuality
                      },
                      sampleRate: WF,
                      minimumDurationMilliseconds: Op(tF) ? null : tF,
                      endpoint: null == pF ? void 0 : pF.endpoint,
                      triggerMatchType: null == pF ? void 0 : pF.triggerMatchType,
                      masking: null == pF ? void 0 : pF.masking,
                      urlTriggers: null == pF ? void 0 : pF.urlTriggers,
                      version: null == pF ? void 0 : pF.version,
                      triggerGroups: null == pF ? void 0 : pF.triggerGroups
                    })
                  })
                };
              oF(), null === (jF = this._persistFlagsOnSessionListener) || void 0 === jF || jF.call(this), this._persistFlagsOnSessionListener = null === (pF = this._instance.sessionManager) || void 0 === pF ? void 0 : pF.onSessionId(oF)
            }
          }
          onRemoteConfig(FF) {
            const jF = FF.ok ? FF.config : void 0;
            return jF && "sessionRecording" in jF ? !1 === jF.sessionRecording ? (this._persistRemoteConfig(jF), void this._discardRecording()) : (this._persistRemoteConfig(jF), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [Tj]: !0
            }), lg.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var pF;
            (null === (pF = this._lazyLoadedSessionRecording) || void 0 === pF ? void 0 : pF.log) ? this._lazyLoadedSessionRecording.log(FF, jF): lg.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var FF, jF;
            const pF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.persistence) || void 0 === FF ? void 0 : FF.get_property(GF);
            return (null == pF || null === (jF = pF.scriptConfig) || void 0 === jF ? void 0 : jF.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const FF = this._instance.get_property(GF);
            if (!FF) return !1;
            let jF;
            try {
              jF = "object" == typeof FF ? FF : JSON.parse(FF)
            } catch (FF) {
              return lg.warn("persisted remote config for session recording is invalid and will be ignored", FF), !1
            }
            return !mp(jF.cache_timestamp) && 36e5 >= Date.now() - jF.cache_timestamp
          }
          _onScriptLoaded(FF) {
            var jF, pF, HF;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (jF = tp.__PosthogExtensions__) || void 0 === jF ? void 0 : jF.initSessionRecording)) return lg.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [Mj]: !0
              });
              var oF;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (oF = tp.__PosthogExtensions__) || void 0 === oF ? void 0 : oF.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", lg.info("persisted remote config is stale, requesting fresh config before starting"), void new Az(this._instance).load()
              }
              this._recordingStatus = ig, null === (pF = (HF = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === pF || pF.call(HF, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(FF)
            } else this._recordingStatus = gg
          }
          onRRwebEmit(FF) {
            var jF, pF;
            null === (jF = this._lazyLoadedSessionRecording) || void 0 === jF || null === (pF = jF.onRRwebEmit) || void 0 === pF || pF.call(jF, FF)
          }
          overrideLinkedFlag() {
            var FF, jF;
            this._lazyLoadedSessionRecording || null === (jF = this._persistence) || void 0 === jF || jF.register({
              $replay_override_linked_flag: !0
            }), null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || FF.overrideLinkedFlag()
          }
          overrideSampling() {
            var FF, jF;
            this._lazyLoadedSessionRecording || null === (jF = this._persistence) || void 0 === jF || jF.register({
              $replay_override_sampling: !0
            }), null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || FF.overrideSampling()
          }
          overrideTrigger(FF) {
            var jF, pF;
            this._lazyLoadedSessionRecording || null === (pF = this._persistence) || void 0 === pF || pF.register({
              ["url" === FF ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (jF = this._lazyLoadedSessionRecording) || void 0 === jF || jF.overrideTrigger(FF)
          }
          get sdkDebugProperties() {
            var FF;
            const jF = {};
            for (const HF of sg) {
              var pF;
              const FF = null === (pF = this._instance.sessionPersistence) || void 0 === pF ? void 0 : pF.get_property(HF);
              Op(FF) || (jF[HF] = FF)
            }
            return Do(Do({}, jF), (null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF ? void 0 : FF.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(FF, jF) {
            var pF;
            return !!(null === (pF = this._lazyLoadedSessionRecording) || void 0 === pF ? void 0 : pF.tryAddCustomEvent(FF, jF))
          }
          flushBeforeIdentityReset() {
            var FF, jF;
            null === (FF = this._lazyLoadedSessionRecording) || void 0 === FF || null === (jF = FF.flushBeforeIdentityReset) || void 0 === jF || jF.call(FF)
          }
        }
      },
      ai = {
        autocapture: class extends Fg {
          constructor(FF) {
            super(new jg(FF)), this.instance = FF
          }
        },
        historyAutocapture: class {
          constructor(FF) {
            this._isFlushingPageview = !1, this._instance = FF, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const FF = this._getCaptureOptions();
            return !!(FF.path || FF.search || this._shouldCaptureHashChanges(FF))
          }
          startIfEnabled() {
            this.isEnabled && (nW.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, nW.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            rj && rj.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(FF) {
            var jF;
            if (!rj || (null === (jF = rj.history[FF]) || void 0 === jF ? void 0 : jF.__posthog_wrapped__)) return;
            const pF = this;
            vg(rj.history, FF, (jF => function(HF, oF, vF) {
              var WF;
              pF._isUrlChanging(vF) && pF._flushPendingPageview(), jF.call(this, HF, oF, vF), pF._capturePageview(FF, !pF._isFlushingPageview && "popstate" !== (null == rj || null === (WF = rj.event) || void 0 === WF ? void 0 : WF.type))
            }))
          }
          _getCurrentLocation() {
            const FF = null == rj ? void 0 : rj.location;
            if (null == FF ? void 0 : FF.pathname) return {
              pathname: FF.pathname,
              search: FF.search,
              hash: FF.hash
            }
          }
          _getCaptureOptions() {
            const FF = this._instance.config.capture_pageview;
            return "history_change" === FF ? {
              path: !0
            } : hp(FF) ? FF : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(FF) {
            const jF = this._getCaptureOptions(),
              pF = this._lastLocation;
            return !(!pF || !(jF.path && FF.pathname !== pF.pathname || jF.search && FF.search !== pF.search || this._shouldCaptureHashChanges(jF) && FF.hash !== pF.hash))
          }
          _capturePageview(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              jF || this._flushPendingPageview();
              const pF = this._getCurrentLocation();
              if (!pF) return;
              if (this._hasLocationChanged(pF)) {
                const pF = () => this._instance.capture(Sj, {
                  navigation_type: FF
                });
                jF ? (this._pendingPageview = pF, Promise.resolve().then((() => this._flushPendingPageview()))) : pF()
              }
              this._lastLocation = pF
            } catch (jF) {
              nW.error(`Error capturing ${FF} pageview`, jF)
            }
          }
          _isUrlChanging(FF) {
            var jF, pF;
            return !(mp(FF) || !rj) && (null === (jF = AK(String(FF))) || void 0 === jF ? void 0 : jF.href) !== (null === (pF = rj.location) || void 0 === pF ? void 0 : pF.href)
          }
          _flushPendingPageview() {
            const FF = this._pendingPageview;
            if (FF) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                FF()
              } catch (FF) {
                nW.error("Error capturing deferred pageview", FF)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const FF = () => {
              this._capturePageview("popstate")
            };
            kW(rj, "popstate", FF), this._popstateListener = () => {
              rj && rj.removeEventListener("popstate", FF)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const FF = () => {
              this._capturePageview("hashchange")
            };
            kW(rj, "hashchange", FF), this._hashchangeListener = () => {
              rj && rj.removeEventListener("hashchange", FF)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(FF) {
            var jF;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = FF, this._enabledServerSide = !!(null === (jF = this.instance.persistence) || void 0 === jF ? void 0 : jF.props[aF]), this.rageclicks = new uq(FF.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let FF = 5e3;
            return hp(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (FF = this._config.capture_heatmaps.flush_interval_milliseconds), FF
          }
          get isEnabled() {
            return mp(this._config.capture_heatmaps) ? mp(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Zg.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var FF;
              clearInterval(null !== (FF = this._flushInterval) && void 0 !== FF ? FF : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const jF = FF.config;
            if (!("heatmaps" in jF)) return;
            const pF = !!jF.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [aF]: pF
            }), this._enabledServerSide = pF, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const FF = this._buffer;
            return this._buffer = void 0, FF
          }
          _onDeadClick(FF) {
            yg(FF.originalEvent) && this._onClick(FF.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == Nj ? void 0 : Nj.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            rj && Nj && (this._flushHandler = this._flush.bind(this), kW(rj, Gj, this._flushHandler), this._onClickHandler = FF => this._onClick(FF || (null == rj ? void 0 : rj.event)), kW(Nj, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = FF => this._onMouseMove(FF || (null == rj ? void 0 : rj.event)), kW(Nj, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new YK(this.instance, bK, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), kW(Nj, hF, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var FF;
            rj && Nj && (this._flushHandler && rj.removeEventListener(Gj, this._flushHandler), this._onClickHandler && Nj.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && Nj.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && Nj.removeEventListener(hF, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (FF = this._deadClicksCapture) || void 0 === FF || FF.stop(), this._initialized = !1)
          }
          _getProperties(FF, jF) {
            const pF = this.instance.scrollManager.scrollY(),
              HF = this.instance.scrollManager.scrollX(),
              oF = this.instance.scrollManager.scrollElement(),
              vF = function(FF, jF, pF) {
                let HF = FF;
                for (; HF && Tt(HF) && !Lt(HF, "body");) {
                  if (HF === pF) return !1;
                  let tF;
                  try {
                    var oF, vF, WF;
                    tF = null === (oF = null !== (vF = null === (WF = HF.ownerDocument) || void 0 === WF ? void 0 : WF.defaultView) && void 0 !== vF ? vF : rj) || void 0 === oF ? void 0 : oF.getComputedStyle(HF).position
                  } catch (FF) {
                    return !1
                  }
                  if (gp(jF, tF)) return !0;
                  HF = St(HF)
                }
                return !1
              }(At(FF), ["fixed", "sticky"], oF);
            return {
              x: FF.clientX + (vF ? 0 : HF),
              y: FF.clientY + (vF ? 0 : pF),
              target_fixed: vF,
              type: jF
            }
          }
          _onClick(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var pF;
            if (Mt(FF.target) || !yg(FF)) return;
            const HF = this._getProperties(FF, jF);
            (null === (pF = this.rageclicks) || void 0 === pF ? void 0 : pF.isRageClick(FF.clientX, FF.clientY, (new Date).getTime())) && oK(At(FF), this.instance.config.rageclick) && this._capture(Do(Do({}, HF), {}, {
              type: "rageclick"
            })), this._capture(HF)
          }
          _onMouseMove(FF) {
            !Mt(FF.target) && yg(FF) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(FF, "mousemove"))
            }), 500))
          }
          _capture(FF) {
            if (!rj) return;
            const jF = this._config.disable_capture_url_hashes ? qo(rj.location.href) : rj.location.href,
              pF = this._config.custom_personal_data_properties,
              HF = this._config.mask_personal_data_properties ? [...SK, ...pF || []] : [],
              oF = eK(jF, HF, cK);
            this._buffer = this._buffer || {}, this._buffer[oF] || (this._buffer[oF] = []), this._buffer[oF].push(FF)
          }
          _flush() {
            this._buffer && !bp(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: YK,
        webVitalsAutocapture: class {
          constructor(FF) {
            var jF;
            this._instance = FF, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", Do({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((FF, jF) => Do(Do({}, FF), {}, {
                [`$web_vitals_${jF.name}_event`]: Do({}, jF),
                [`$web_vitals_${jF.name}_value`]: jF.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = FF => {
              var jF;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, mp(null == FF ? void 0 : FF.name) || mp(null == FF ? void 0 : FF.value)) return void tg.error("Invalid metric received", FF);
              const pF = "string" == typeof FF.navigationURL ? FF.navigationURL : void 0,
                HF = this._maskedURL(pF);
              if (Op(HF)) return;
              const oF = Ip(FF.navigationId) || "string" == typeof FF.navigationId ? `navigation:${FF.navigationId}` : `url:${HF}`;
              if (this._maxAllowedValue && FF.value >= this._maxAllowedValue) return void tg.error("Ignoring metric with value >= " + this._maxAllowedValue, FF);
              this._buffer.navigationKey !== oF && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Op(this._buffer.navigationKey) && (this._buffer.navigationKey = oF, this._buffer.url = HF), this._buffer.firstMetricTimestamp = Op(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const vF = null === (jF = this._instance.sessionManager) || void 0 === jF ? void 0 : jF.checkAndGetSessionAndWindowId(!0),
                WF = Do(Do(Do({}, FF), pF ? {
                  navigationURL: HF
                } : {}), {}, {
                  $current_url: HF,
                  timestamp: Date.now()
                });
              if (delete WF.entries, hp(FF.attribution) && this.attributionMetrics.indexOf(FF.name) > -1) {
                const jF = {};
                for (const pF of qg) {
                  const HF = "url" === pF && "string" == typeof FF.attribution[pF] ? this._maskedURL(FF.attribution[pF]) : FF.attribution[pF];
                  Op(HF) || (jF[pF] = HF)
                }
                WF.attribution = jF
              } else delete WF.attribution;
              Op(vF) || (WF.$session_id = vF.sessionId, WF.$window_id = vF.windowId), this._buffer.metrics.push(WF), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let FF, jF, pF, HF, oF = !1;
              const vF = tp.__PosthogExtensions__,
                WF = null == vF ? void 0 : vF.postHogWebVitalsCallbacksByFlavor,
                tF = (null == WF ? void 0 : WF[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Op(WF) ? null == vF ? void 0 : vF.postHogWebVitalsCallbacks : void 0);
              if (!Op(tF)) {
                const vF = tF.withoutAttribution,
                  WF = this.attributionMetrics;
                oF = !Op(vF), FF = WF.indexOf("LCP") > -1 ? tF.onLCP : (null == vF ? void 0 : vF.onLCP) || tF.onLCP, jF = WF.indexOf("CLS") > -1 ? tF.onCLS : (null == vF ? void 0 : vF.onCLS) || tF.onCLS, pF = WF.indexOf("FCP") > -1 ? tF.onFCP : (null == vF ? void 0 : vF.onFCP) || tF.onFCP, HF = WF.indexOf("INP") > -1 ? tF.onINP : (null == vF ? void 0 : vF.onINP) || tF.onINP
              }
              if (!(FF && jF && pF && HF)) return void tg.error("web vitals callbacks not loaded - not starting");
              const KF = {
                  reportSoftNavs: this.useSoftNavs
                },
                zF = oF && this.attributionMetrics.indexOf("INP") > -1 ? Do(Do({}, KF), {}, {
                  includeProcessedEventEntries: !1
                }) : KF;
              this.allowedMetrics.indexOf("LCP") > -1 && FF(this._addToBuffer.bind(this), KF), this.allowedMetrics.indexOf("CLS") > -1 && jF(this._addToBuffer.bind(this), KF), this.allowedMetrics.indexOf("FCP") > -1 && pF(this._addToBuffer.bind(this), KF), this.allowedMetrics.indexOf("INP") > -1 && HF(this._addToBuffer.bind(this), zF), this._initialized = !0
            }, this._enabledServerSide = !!(null === (jF = this._instance.persistence) || void 0 === jF ? void 0 : jF.props[nF]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var FF, jF;
            const pF = hp(this._perfConfig) ? null === (FF = this._perfConfig) || void 0 === FF ? void 0 : FF.web_vitals_allowed_metrics : void 0;
            return mp(pF) ? (null === (jF = this._instance.persistence) || void 0 === jF ? void 0 : jF.props.$web_vitals_allowed_metrics) || zg : pF
          }
          get flushToCaptureTimeoutMs() {
            return (hp(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const FF = hp(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Tp(FF) ? FF ? zg : [] : Rp(FF) ? FF : Cg
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const FF = hp(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != FF && FF
          }
          get _maxAllowedValue() {
            const FF = hp(this._perfConfig) && Ip(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Kg;
            return FF > 0 && 6e4 >= FF ? Kg : FF
          }
          get isEnabled() {
            const FF = null == Fp ? void 0 : Fp.protocol;
            if ("http:" !== FF && "https:" !== FF) return tg.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const jF = hp(this._perfConfig) ? this._perfConfig.web_vitals : Tp(this._perfConfig) ? this._perfConfig : void 0;
            return Tp(jF) ? jF : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (tg.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const jF = FF.config;
            if (!("capturePerformance" in jF)) return;
            const pF = hp(jF.capturePerformance) && !!jF.capturePerformance.web_vitals,
              HF = hp(jF.capturePerformance) ? jF.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [nF]: pF
            }), this._instance.persistence.register({
              [eF]: HF
            })), this._enabledServerSide = pF, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(FF) {
            var jF;
            const pF = tp.__PosthogExtensions__,
              HF = this._callbackFlavor,
              oF = null == pF ? void 0 : pF.postHogWebVitalsCallbacksByFlavor;
            (null == oF ? void 0 : oF[HF]) || "web-vitals" === HF && Op(oF) && (null == pF ? void 0 : pF.postHogWebVitalsCallbacks) ? FF() : null == pF || null === (jF = pF.loadExternalDependency) || void 0 === jF || jF.call(pF, this._instance, HF, (jF => {
              jF ? tg.error("failed to load script", jF) : FF()
            }))
          }
          _maskedURL(FF) {
            const jF = FF || (null == rj ? void 0 : rj.location.href);
            if (!jF) return void tg.error("Could not determine current URL");
            const pF = this._instance.config.disable_capture_url_hashes ? qo(jF) : jF,
              HF = this._instance.config.custom_personal_data_properties,
              oF = this._instance.config.mask_personal_data_properties ? [...SK, ...HF || []] : [];
            return eK(pF, oF, cK)
          }
        }
      },
      Vi = {
        exceptionObserver: class {
          constructor(FF) {
            var jF;
            this._startCapturing = () => {
              var FF;
              if (!rj || !this.isEnabled || !(null === (FF = tp.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.errorWrappingFunctions)) return;
              const jF = tp.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                pF = tp.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                HF = tp.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = jF(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = pF(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = HF(this.captureException.bind(this)))
              } catch (FF) {
                pg.error("failed to start", FF), this._stopCapturing()
              }
            }, this._instance = FF, this._remoteEnabled = !!(null === (jF = this._instance.persistence) || void 0 === jF ? void 0 : jF.props[VF]), this._rateLimiter = new rp(Do(Do({}, function() {
              let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var jF, pF, HF, oF;
              return {
                refillRate: null !== (jF = null !== (pF = FF.exceptionRateLimiterRefillRate) && void 0 !== pF ? pF : FF.__exceptionRateLimiterRefillRate) && void 0 !== jF ? jF : 1,
                bucketSize: null !== (HF = null !== (oF = FF.exceptionRateLimiterBucketSize) && void 0 !== oF ? oF : FF.__exceptionRateLimiterBucketSize) && void 0 !== HF ? HF : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: pg
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const FF = this._instance.config.capture_exceptions;
            let jF = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return hp(FF) ? jF = Do(Do({}, jF), FF) : (Op(FF) ? this._remoteEnabled : FF) && (jF = Do(Do({}, jF), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), jF
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (pg.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(FF) {
            var jF, pF, HF;
            (null === (jF = tp.__PosthogExtensions__) || void 0 === jF ? void 0 : jF.errorWrappingFunctions) ? FF(): null === (pF = tp.__PosthogExtensions__) || void 0 === pF || null === (HF = pF.loadExternalDependency) || void 0 === HF || HF.call(pF, this._instance, "exception-autocapture", (jF => {
              if (jF) return pg.error("failed to load script", jF);
              FF()
            }))
          }
          _stopCapturing() {
            var FF, jF, pF;
            null === (FF = this._unwrapOnError) || void 0 === FF || FF.call(this), this._unwrapOnError = void 0, null === (jF = this._unwrapUnhandledRejection) || void 0 === jF || jF.call(this), this._unwrapUnhandledRejection = void 0, null === (pF = this._unwrapConsoleError) || void 0 === pF || pF.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const jF = FF.config;
            "autocaptureExceptions" in jF && (this._remoteEnabled = !!jF.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [VF]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(FF) {
            try {
              var jF, pF, HF;
              const oF = null !== (jF = null == FF || null === (pF = FF.$exception_list) || void 0 === pF || null === (pF = pF[0]) || void 0 === pF ? void 0 : pF.type) && void 0 !== jF ? jF : "Exception";
              if (this._rateLimiter.consumeRateLimit(oF)) return void pg.info("Skipping exception capture because of client rate limiting.", {
                exception: oF
              });
              null === (HF = this._instance.exceptions) || void 0 === HF || HF.sendExceptionEvent(FF)
            } catch (FF) {}
          }
        },
        exceptions: class {
          constructor(FF) {
            var jF, pF;
            this._suppressionRules = [], this._errorPropertiesBuilder = new mo([new ko, new tv, new No, new Po, new vv, new ov, new jv, new Wv], function(FF) {
              for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
              return function(jF) {
                let HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const oF = [],
                  vF = jF.split("\n"),
                  WF = Math.min(vF.length, HF + 1e3),
                  tF = [];
                for (let CF = HF; WF > CF; CF++) {
                  const jF = vF[CF];
                  if (jF.length > 1024) continue;
                  const HF = Uo.test(jF) ? jF.replace(Uo, "$1") : jF;
                  if (!HF.match(/\S*Error: /)) {
                    for (const jF of pF) {
                      const pF = jF(HF, FF);
                      if (pF) {
                        oF.push(pF);
                        const FF = Go(oF);
                        if (FF) {
                          for (let jF = tF.length - 1; jF >= 0; jF--) {
                            const pF = tF[jF];
                            if (FF.start >= pF.start + pF.length) break;
                            tF.pop()
                          }
                          tF.push(FF)
                        }
                        break
                      }
                    }
                    if (uo(oF, tF) >= 50) break
                  }
                }
                const KF = [...tF].sort(((FF, jF) => jF.start - FF.start)),
                  zF = KF[KF.length - 1];
                if (zF) {
                  const FF = wo(oF, zF);
                  oF.splice(zF.start - FF, FF);
                  for (const jF of KF) jF.start -= FF
                }
                for (const FF of KF) So(oF, FF);
                return tF.some((FF => 0 === FF.start && oF.length === FF.length)) && function(FF) {
                    const jF = FF.map((FF => `${FF.function}|${FF.filename}|${FF.lineno}|${FF.colno}|${FF.module}`));
                    let pF = 0;
                    for (let HF = 1; jF.length > HF; HF++) ro(jF, HF, pF) && (pF = HF);
                    FF.push(...FF.splice(0, pF))
                  }(oF),
                  function(FF) {
                    if (!FF.length) return [];
                    const jF = Array.from(FF);
                    return jF.reverse(), jF.slice(0, 50).map((FF => {
                      return Do(Do({}, FF), {}, {
                        filename: FF.filename || (pF = jF, pF[pF.length - 1] || {}).filename,
                        function: FF.function || "?"
                      });
                      var pF
                    }))
                  }(oF)
              }
            }("web:javascript", Eo, Ao)), this._instance = FF, this._suppressionRules = null !== (jF = null === (pF = this._instance.persistence) || void 0 === pF ? void 0 : pF.get_property("$error_tracking_suppression_rules")) && void 0 !== jF ? jF : [], this._exceptionStepsConfig = gv(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new iv(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = gv(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(FF) {
            var jF, pF, HF;
            if (!FF.ok) return;
            const oF = FF.config;
            if (!("errorTracking" in oF)) return;
            const vF = null !== (jF = null === (pF = oF.errorTracking) || void 0 === pF ? void 0 : pF.suppressionRules) && void 0 !== jF ? jF : [],
              WF = null === (HF = oF.errorTracking) || void 0 === HF ? void 0 : HF.captureExtensionExceptions;
            this._suppressionRules = vF, this._instance.persistence && this._instance.persistence.register({
              [EF]: this._suppressionRules,
              [dF]: WF
            })
          }
          get _captureExtensionExceptions() {
            var FF;
            const jF = !!this._instance.get_property(dF),
              pF = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (FF = null != pF ? pF : jF) && void 0 !== FF && FF
          }
          buildProperties(FF, jF) {
            return this._errorPropertiesBuilder.buildFromUnknown(FF, {
              syntheticException: null == jF ? void 0 : jF.syntheticException,
              mechanism: {
                handled: null == jF ? void 0 : jF.handled
              }
            })
          }
          addExceptionStep(FF, jF) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Yp(FF) || 0 === FF.trim().length) return void rg.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: pF,
                droppedKeys: HF
              } = function(FF) {
                if (!FF) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const jF = [];
                return {
                  sanitizedProperties: Object.keys(FF).reduce(((pF, HF) => Cv.has(HF) ? (jF.push(HF), pF) : (pF[HF] = FF[HF], pF)), {}),
                  droppedKeys: jF
                }
              }(this._coerceExceptionStepProperties(jF));
              HF.length > 0 && rg.warn("Ignoring reserved exception step fields", {
                droppedKeys: HF
              }), this._exceptionStepsBuffer.add(Do({
                [Kv]: FF,
                [zv]: (new Date).toISOString()
              }, pF))
            } catch (FF) {
              rg.error("Failed to add exception step. Ignoring breadcrumb.", FF)
            }
          }
          sendExceptionEvent(FF) {
            try {
              const jF = FF.$exception_list;
              if (this._isExceptionList(jF)) {
                if (this._matchesSuppressionRule(jF)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void rg.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(jF)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void rg.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(jF)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void rg.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(jF)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void rg.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const pF = this._exceptionStepsConfig.enabled && mp(FF.$exception_steps) ? this._addBufferedExceptionSteps(FF) : FF,
                HF = function() {
                  if ("u" > typeof process) {
                    var FF;
                    const jF = null === (FF = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === FF ? void 0 : FF.trim();
                    if (jF) return jF
                  }
                  const jF = globalThis._posthogReleaseId;
                  return "string" == typeof jF && jF.length > 0 ? jF : void 0
                }();
              HF && (pF.$release_id = HF);
              try {
                const FF = this._instance.capture("$exception", pF, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return FF && this._exceptionStepsBuffer.clear(), FF
              } catch (FF) {
                return ug(FF) || rg.error("Failed to capture exception event. Dropping this exception.", FF), void this._exceptionStepsBuffer.clear()
              }
            } catch (FF) {
              return void(ug(FF) || rg.error("Failed to process exception event. Ignoring this exception.", FF))
            }
          }
          _addBufferedExceptionSteps(FF) {
            try {
              const jF = this._exceptionStepsBuffer.getAttachable();
              return 0 === jF.length ? FF : Do(Do({}, FF), {}, {
                $exception_steps: jF
              })
            } catch (oF) {
              return rg.error("Failed to read buffered exception steps. Capturing exception without steps.", oF), FF
            }
          }
          _addDroppedExceptionStep(FF) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [Kv]: FF,
              [zv]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(FF) {
            return hp(FF) ? Do({}, FF) : {}
          }
          _getExceptionStepsConfig() {
            var FF, jF;
            return null !== (FF = null === (jF = this._instance.config.error_tracking) || void 0 === jF ? void 0 : jF.exception_steps) && void 0 !== FF ? FF : {}
          }
          _matchesSuppressionRule(FF) {
            if (0 === FF.length) return !1;
            try {
              const jF = FF.reduce(((FF, jF) => {
                let {
                  type: pF,
                  value: HF
                } = jF;
                return Yp(pF) && pF.length > 0 && FF.$exception_types.push(pF), Yp(HF) && HF.length > 0 && FF.$exception_values.push(HF), FF
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((FF => {
                const pF = FF.values.map((FF => {
                  const pF = vq[FF.operator],
                    HF = jF[FF.key];
                  if (!pF || !HF) return !1;
                  const oF = Rp(FF.value) ? FF.value : [FF.value];
                  return oF.length > 0 && pF(oF, HF)
                }));
                return "OR" === FF.type ? pF.some(Boolean) : pF.every(Boolean)
              }))
            } catch (FF) {
              return rg.warn("Failed to evaluate suppression rules. Capturing the exception.", FF), !1
            }
          }
          _isExtensionException(FF) {
            const jF = FF.flatMap((FF => {
                var jF, pF;
                return null !== (jF = null === (pF = FF.stacktrace) || void 0 === pF ? void 0 : pF.frames) && void 0 !== jF ? jF : []
              })),
              pF = jF.filter((FF => {
                let {
                  filename: jF
                } = FF;
                return !!jF && Ng.some((FF => jF.startsWith(FF)))
              }));
            return 0 !== pF.length && (!pF.every((FF => {
              let {
                filename: jF
              } = FF;
              return !!jF && jF.startsWith(kg)
            })) || FF.some((FF => {
              let {
                type: jF,
                value: pF
              } = FF;
              return "NoResponse" === jF || Yp(pF) && Pg.some((FF => {
                let {
                  value: jF,
                  exact: HF
                } = FF;
                return HF ? pF === jF : pF.includes(jF)
              }))
            })) && !jF.some((FF => {
              let {
                in_app: jF,
                filename: pF
              } = FF;
              return jF && !(null == pF ? void 0 : pF.startsWith(kg))
            })))
          }
          _isInjectedBrowserScriptException(FF) {
            return FF.some((FF => {
              let {
                value: jF
              } = FF;
              return Yp(jF) && Fi.some((FF => jF.includes(FF)))
            }))
          }
          _isPostHogException(FF) {
            if (FF.length > 0) {
              var jF, pF, HF, oF;
              const vF = null !== (jF = null === (pF = FF[0].stacktrace) || void 0 === pF ? void 0 : pF.frames) && void 0 !== jF ? jF : [],
                WF = vF[vF.length - 1];
              return null !== (HF = null == WF || null === (oF = WF.filename) || void 0 === oF ? void 0 : oF.includes("posthog.com/static")) && void 0 !== HF && HF
            }
            return !1
          }
          _isExceptionList(FF) {
            return !mp(FF) && Rp(FF)
          }
        }
      },
      Ei = Do({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(FF) {
            this._productTourManager = null, this._cachedTours = null, this._instance = FF
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(FF) {
            if (!FF.ok) return;
            const jF = FF.config;
            if ("productTours" in jF) {
              var pF, HF;
              if (this._persistence && this._persistence.register({
                  [AF]: !!jF.productTours
                }), !Rg(this._instance)) return !this._productTourManager && mp(null === (pF = this._persistence) || void 0 === pF ? void 0 : pF.props.ph_product_tours) || Jg.info("product tours disabled; stopping and clearing cached tours"), null === (HF = this._productTourManager) || void 0 === HF || HF.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && Rg(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(FF) {
            var jF, pF, HF;
            (null === (jF = tp.__PosthogExtensions__) || void 0 === jF ? void 0 : jF.generateProductTours) ? FF(): null === (pF = tp.__PosthogExtensions__) || void 0 === pF || null === (HF = pF.loadExternalDependency) || void 0 === HF || HF.call(pF, this._instance, "product-tours", (jF => {
              jF ? Jg.error("Could not load product tours script", jF) : FF()
            }))
          }
          _startProductTours() {
            var FF;
            !this._productTourManager && (null === (FF = tp.__PosthogExtensions__) || void 0 === FF ? void 0 : FF.generateProductTours) && (this._productTourManager = tp.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Rp(this._cachedTours) && !jF) return void FF(this._cachedTours, {
              isLoaded: !0
            });
            const pF = this._persistence;
            if (pF) {
              const HF = pF.props[qj];
              if (Rp(HF) && !jF) return this._cachedTours = HF, void FF(HF, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: jF => {
                if (!Rg(this._instance)) return void FF([], {
                  isLoaded: !0
                });
                const HF = jF.statusCode;
                if (200 !== HF || !jF.json) {
                  const pF = `Product Tours API could not be loaded, status: ${HF}`;
                  return 0 === HF ? jF.error || Jg.warn(pF) : Jg.error(pF), void FF([], {
                    isLoaded: !1,
                    error: pF
                  })
                }
                const oF = Rp(jF.json.product_tours) ? jF.json.product_tours : [];
                this._cachedTours = oF, pF && pF.register({
                  [qj]: oF
                }), FF(oF, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(FF) {
            mp(this._productTourManager) ? FF([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(FF)
          }
          showProductTour(FF) {
            var jF;
            null === (jF = this._productTourManager) || void 0 === jF || jF.showTourById(FF)
          }
          previewTour(FF) {
            this._productTourManager ? this._productTourManager.previewTour(FF) : this._loadScript((() => {
              var jF;
              this._startProductTours(), null === (jF = this._productTourManager) || void 0 === jF || jF.previewTour(FF)
            }))
          }
          dismissProductTour() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.nextStep()
          }
          previousStep() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.previousStep()
          }
          clearCache() {
            var FF;
            this._cachedTours = null, null === (FF = this._persistence) || void 0 === FF || FF.unregister("ph_product_tours")
          }
          resetTour(FF) {
            var jF;
            null === (jF = this._productTourManager) || void 0 === jF || jF.resetTour(FF)
          }
          resetAllTours() {
            var FF;
            null === (FF = this._productTourManager) || void 0 === FF || FF.resetAllTours()
          }
          cancelPendingTour(FF) {
            var jF;
            null === (jF = this._productTourManager) || void 0 === jF || jF.cancelPendingTour(FF)
          }
        }
      }, xi),
      di = {
        siteApps: class {
          constructor(FF) {
            this._instance = FF, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(FF, jF) {
            if (!jF) return;
            const pF = this.globalsForEvent(jF);
            this._bufferedInvocations.push(pF), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var FF;
            return null === (FF = tp._POSTHOG_REMOTE_CONFIG) || void 0 === FF || null === (FF = FF[this._instance.config.token]) || void 0 === FF ? void 0 : FF.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const FF = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                FF(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(FF) {
            var jF, pF, HF, oF, vF, WF, tF;
            if (!FF) throw new Error("Event payload is required");
            const KF = {},
              zF = this._instance.get_property("$groups") || [],
              CF = this._instance.get_property("$stored_group_properties") || {};
            for (const [iF, lF] of Object.entries(CF)) KF[iF] = {
              id: zF[iF],
              type: iF,
              properties: lF
            };
            const {
              $set_once: qF,
              $set: gF
            } = FF;
            return {
              event: Do(Do({}, Iv(FF, Dg)), {}, {
                properties: Do(Do(Do({}, FF.properties), gF ? {
                  $set: Do(Do({}, null !== (jF = null === (pF = FF.properties) || void 0 === pF ? void 0 : pF.$set) && void 0 !== jF ? jF : {}), gF)
                } : {}), qF ? {
                  $set_once: Do(Do({}, null !== (HF = null === (oF = FF.properties) || void 0 === oF ? void 0 : oF.$set_once) && void 0 !== HF ? HF : {}), qF)
                } : {}),
                elements_chain: null !== (vF = null === (WF = FF.properties) || void 0 === WF ? void 0 : WF.$elements_chain) && void 0 !== vF ? vF : "",
                distinct_id: null === (tF = FF.properties) || void 0 === tF ? void 0 : tF.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: KF
            }
          }
          _prepareElementForSiteApp(FF) {
            var jF;
            const pF = null === (jF = FF.tagName) || void 0 === jF ? void 0 : jF.toLowerCase();
            return "style" === pF && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(FF) || (hg.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === pF && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(FF) || (hg.error("prepare_external_dependency_script returned null"), null) : FF
          }
          _patchSiteAppElementInsertionMethods() {
            var FF, jF, pF, HF, oF, vF, WF, tF;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const KF = null == Nj ? void 0 : Nj.defaultView,
              zF = null == KF || null === (FF = KF.Node) || void 0 === FF ? void 0 : FF.prototype;
            if (!KF || !zF) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const CF = [],
              qF = this,
              gF = new WeakSet,
              iF = (FF, jF, pF) => {
                if (!(null == FF ? void 0 : FF[jF])) return;
                const HF = FF[jF];
                FF[jF] = pF(HF), CF.push((() => {
                  FF[jF] = HF
                }))
              },
              lF = FF => {
                if (gF.has(FF)) return FF;
                const jF = qF._prepareElementForSiteApp(FF);
                return jF && gF.add(jF), jF
              },
              sF = FF => FF.map((FF => "string" == typeof FF ? FF : lF(FF))).filter((FF => !Qp(FF)));
            return iF(zF, "appendChild", (FF => function(jF) {
              const pF = lF(jF);
              return pF ? FF.call(this, pF) : jF
            })), iF(zF, "insertBefore", (FF => function(jF, pF) {
              const HF = lF(jF);
              return HF ? FF.call(this, HF, pF) : jF
            })), iF(zF, "replaceChild", (FF => function(jF, pF) {
              const HF = lF(jF);
              return HF ? FF.call(this, HF, pF) : pF
            })), [null === (jF = KF.Element) || void 0 === jF ? void 0 : jF.prototype, null === (pF = KF.Document) || void 0 === pF ? void 0 : pF.prototype, null === (HF = KF.DocumentFragment) || void 0 === HF ? void 0 : HF.prototype].forEach((FF => {
              iF(FF, "append", (FF => function() {
                for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
                return FF.apply(this, sF(pF))
              })), iF(FF, "prepend", (FF => function() {
                for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
                return FF.apply(this, sF(pF))
              }))
            })), [null === (oF = KF.Element) || void 0 === oF ? void 0 : oF.prototype, null === (vF = KF.CharacterData) || void 0 === vF ? void 0 : vF.prototype, null === (WF = KF.DocumentType) || void 0 === WF ? void 0 : WF.prototype].forEach((FF => {
              iF(FF, "before", (FF => function() {
                for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
                return FF.apply(this, sF(pF))
              })), iF(FF, "after", (FF => function() {
                for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
                return FF.apply(this, sF(pF))
              })), iF(FF, "replaceWith", (FF => function() {
                for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
                const oF = sF(pF);
                return pF.length && !oF.length ? void 0 : FF.apply(this, oF)
              }))
            })), iF(null === (tF = KF.Element) || void 0 === tF ? void 0 : tF.prototype, "insertAdjacentElement", (FF => function(jF, pF) {
              const HF = lF(pF);
              return HF ? FF.call(this, jF, HF) : null
            })), this._restoreSiteAppElementPatches = () => {
              CF.forEach((FF => FF())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let FF = !1;
            return () => {
              var jF;
              FF || (FF = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (jF = this._restoreSiteAppElementPatches) || void 0 === jF || jF.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(FF) {
            let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const pF = this._patchSiteAppElementInsertionMethods();
            try {
              const HF = FF(pF);
              return jF && pF(), HF
            } catch (FF) {
              throw pF(), FF
            }
          }
          setupSiteApp(FF) {
            const jF = this.apps[FF.id],
              pF = () => {
                var pF;
                !jF.errored && this._bufferedInvocations.length && (hg.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${FF.id}`), this._bufferedInvocations.forEach((FF => this._runWithPreparedSiteAppElements((() => {
                  var pF;
                  return null === (pF = jF.processEvent) || void 0 === pF ? void 0 : pF.call(jF, FF)
                })))), jF.processedBuffer = !0), Object.values(this.apps).every((FF => FF.processedBuffer || FF.errored)) && (null === (pF = this._stopBuffering) || void 0 === pF || pF.call(this))
              };
            let HF = !1;
            const oF = oF => {
              jF.errored = !oF, jF.loaded = !0, hg.info(`Site app with id ${FF.id} ${oF?"loaded":"errored"}`), HF && pF()
            };
            try {
              const {
                processEvent: pF
              } = this._runWithPreparedSiteAppElements((jF => FF.init({
                posthog: this._instance,
                callback(FF) {
                  jF(), oF(FF)
                }
              })), !1);
              pF && (jF.processEvent = pF), HF = !0
            } catch (jF) {
              hg.error(bg + FF.id, jF), oF(!1)
            }
            if (HF && jF.loaded) try {
              pF()
            } catch (pF) {
              hg.error(`Error while processing buffered events PostHog app with config id ${FF.id}`, pF), jF.errored = !0
            }
          }
          _setupSiteApps() {
            const FF = this.siteAppLoaders || [];
            for (const jF of FF) this.apps[jF.id] = {
              id: jF.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const jF of FF) this.setupSiteApp(jF)
          }
          _onCapturedEvent(FF) {
            if (0 === Object.keys(this.apps).length) return;
            const jF = this.globalsForEvent(FF);
            for (const pF of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var FF;
                return null === (FF = pF.processEvent) || void 0 === FF ? void 0 : FF.call(pF, jF)
              }))
            } catch (jF) {
              hg.error(`Error while processing event ${FF.event} for site app ${pF.id}`, jF)
            }
          }
          onRemoteConfig(FF) {
            var jF, pF, HF;
            if (null === (jF = this.siteAppLoaders) || void 0 === jF ? void 0 : jF.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (FF => this._onCapturedEvent(FF)))) : void hg.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (pF = this._stopBuffering) || void 0 === pF || pF.call(this), !FF.ok) return;
            const oF = FF.config;
            if (null === (HF = oF.siteApps) || void 0 === HF ? void 0 : HF.length)
              if (this.isEnabled)
                for (const {
                    id: tF,
                    url: KF
                  }
                  of oF.siteApps) {
                  var vF, WF;
                  tp[`__$$ph_site_app_${tF}`] = this._instance, null === (vF = tp.__PosthogExtensions__) || void 0 === vF || null === (WF = vF.loadSiteApp) || void 0 === WF || WF.call(vF, this._instance, KF, (FF => {
                    if (FF) return hg.error(bg + tF, FF)
                  }))
                } else hg.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      ni = {
        tracingHeaders: class {
          constructor(FF) {
            this._instance = FF, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const FF = this._syncHostnamesForPatch();
              var jF, pF;
              FF ? (Op(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (jF = tp.__PosthogExtensions__) || void 0 === jF || null === (jF = jF.tracingHeadersPatchFns) || void 0 === jF ? void 0 : jF._patchXHR(FF, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Op(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (pF = tp.__PosthogExtensions__) || void 0 === pF || null === (pF = pF.tracingHeadersPatchFns) || void 0 === pF ? void 0 : pF._patchFetch(FF, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(FF) {
            var jF, pF, HF;
            (null === (jF = tp.__PosthogExtensions__) || void 0 === jF ? void 0 : jF.tracingHeadersPatchFns) ? FF(): null === (pF = tp.__PosthogExtensions__) || void 0 === pF || null === (HF = pF.loadExternalDependency) || void 0 === HF || HF.call(pF, this._instance, "tracing-headers", (jF => {
              if (jF) return Wg.error("failed to load script", jF);
              FF()
            }))
          }
          _getConfiguredHostnames() {
            var FF, jF;
            return null !== (FF = null !== (jF = this._instance.config.tracing_headers) && void 0 !== jF ? jF : this._instance.config.addTracingHeaders) && void 0 !== FF ? FF : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const FF = this._getConfiguredHostnames();
            return Rp(FF) ? (Rp(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...FF) : this._hostnamesForPatch = [...FF], FF.length > 0 ? this._hostnamesForPatch : void 0) : (Rp(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = FF || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var FF, jF;
            null === (FF = this._restoreXHRPatch) || void 0 === FF || FF.call(this), null === (jF = this._restoreFetchPatch) || void 0 === jF || jF.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      Bi = Do({
        surveys: class extends Qg {
          constructor(FF) {
            var jF;
            super(new xg(FF), (jF = FF, {
              get projectToken() {
                return jF.config.token
              },
              kv: new Lg(jF)
            })), this._instance = FF
          }
          _sendSurveysRequest(FF, jF) {
            const pF = jF.query ? QC(FF, jF.query) : FF;
            return new Promise((FF => {
              var HF;
              this._instance._send_request({
                method: jF.method,
                url: this._instance.requestRouter.endpointFor(null !== (HF = jF.target) && void 0 !== HF ? HF : "api", pF),
                data: jF.body,
                headers: jF.headers,
                timeout: jF.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: jF.transport,
                compression: jF.compression,
                timestampMode: jF.sentAt,
                callback: FF
              })
            }))
          }
        }
      }, xi),
      Ai = {
        toolbar: class {
          constructor(FF) {
            this.instance = FF
          }
          _setToolbarState(FF) {
            tp.ph_toolbar_state = FF
          }
          _getToolbarState() {
            var FF;
            return null !== (FF = tp.ph_toolbar_state) && void 0 !== FF ? FF : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var HF, oF;
            if (PW(this.instance.config)) return !1;
            if (!rj || !Nj) return !1;
            FF = null !== (HF = FF) && void 0 !== HF ? HF : rj.location, pF = null !== (oF = pF) && void 0 !== oF ? oF : rj.history;
            try {
              if (!jF) {
                try {
                  rj.localStorage.setItem("test", "test"), rj.localStorage.removeItem("test")
                } catch (FF) {
                  return !1
                }
                jF = null == rj ? void 0 : rj.localStorage
              }
              const HF = fg || GK(FF.hash, "__posthog") || GK(FF.hash, "state");
              let oF;
              const vF = HF ? go((() => JSON.parse(atob(decodeURIComponent(HF))))) || go((() => JSON.parse(decodeURIComponent(HF)))) : null;
              return vF && "ph_authorize" === vF.action ? (oF = vF, oF.source = "url", oF && Object.keys(oF).length > 0 && (vF.desiredHash ? FF.hash = vF.desiredHash : pF ? pF.replaceState(pF.state, "", FF.pathname + FF.search) : FF.hash = "")) : (oF = JSON.parse(jF.getItem(ag) || "{}"), oF.source = "localstorage", delete oF.userIntent), !(!oF.token || this.instance.config.token !== oF.token || (this.loadToolbar(oF), 0))
            } catch (FF) {
              return !1
            }
          }
          _callLoadToolbar(FF) {
            const jF = tp.ph_load_toolbar || tp.ph_load_editor;
            !mp(jF) && Dp(jF) ? jF(FF, this.instance) : Vg.warn("No toolbar load function found")
          }
          loadToolbar(FF) {
            const jF = !!(null == Nj ? void 0 : Nj.getElementById("__POSTHOG_TOOLBAR__"));
            if (!rj || jF) return !1;
            const pF = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              HF = Do(Do({
                token: this.instance.config.token
              }, FF), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, pF ? {
                instrument: !1
              } : {});
            if (rj.localStorage.setItem(ag, JSON.stringify(Do(Do({}, HF), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(HF);
            else if (0 === this._getToolbarState()) {
              var oF, vF;
              this._setToolbarState(1), null === (oF = tp.__PosthogExtensions__) || void 0 === oF || null === (vF = oF.loadExternalDependency) || void 0 === vF || vF.call(oF, this.instance, "toolbar", (FF => {
                if (FF) return Vg.error("[Toolbar] Failed to load", FF), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(HF)
              })), kW(rj, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(HF)
              }))
            }
            return !0
          }
          _loadEditor(FF) {
            return this.loadToolbar(FF)
          }
          maybeLoadEditor() {
            let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(FF, jF, pF)
          }
        }
      },
      Ui = Do({
        experiments: class FF {
          get _config() {
            return this._instance.config
          }
          constructor(jF) {
            var pF = this;
            this._instance = jF, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let jF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              pF.getWebExperiments((jF => {
                FF._logInfo("retrieved web experiments from the server"), pF._flagToExperiments = new Map, jF.forEach((jF => {
                  if (jF.feature_flag_key) {
                    var HF;
                    pF._flagToExperiments && (FF._logInfo("setting flag key ", jF.feature_flag_key, " to web experiment ", jF), null === (HF = pF._flagToExperiments) || void 0 === HF || HF.set(jF.feature_flag_key, jF));
                    const oF = pF._instance.getFeatureFlag(jF.feature_flag_key);
                    Yp(oF) && jF.variants[oF] && pF._applyTransforms(jF.name, oF, jF.variants[oF].transforms)
                  } else if (jF.variants)
                    for (const oF in jF.variants) {
                      const HF = jF.variants[oF];
                      FF._matchesTestVariant(HF, pF._instance) && pF._applyTransforms(jF.name, oF, HF.transforms)
                    }
                }))
              }), jF)
            }, this._instance.onFeatureFlags((FF => {
              this.onFeatureFlags(FF)
            }))
          }
          initialize() {}
          onFeatureFlags(jF) {
            if (this._is_bot()) FF._logInfo(ji);
            else if (!this._config.disable_web_experiments) {
              if (mp(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              FF._logInfo("applying feature flags", jF), jF.forEach((FF => {
                var jF;
                if (this._flagToExperiments && (null === (jF = this._flagToExperiments) || void 0 === jF ? void 0 : jF.has(FF))) {
                  var pF;
                  const jF = this._instance.getFeatureFlag(FF),
                    HF = null === (pF = this._flagToExperiments) || void 0 === pF ? void 0 : pF.get(FF);
                  jF && (null == HF ? void 0 : HF.variants[jF]) && this._applyTransforms(HF.name, jF, HF.variants[jF].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const jF = FF.getWindowLocation();
            if (null == jF ? void 0 : jF.search) {
              const pF = UK(null == jF ? void 0 : jF.search, "__experiment_id"),
                HF = UK(null == jF ? void 0 : jF.search, "__experiment_variant");
              pF && HF && (FF._logInfo(`previewing web experiments ${pF} && ${HF}`), this.getWebExperiments((FF => {
                this._showPreviewWebExperiment(parseInt(pF), HF, FF)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(FF, jF, pF) {
            if (this._config.disable_web_experiments && !pF) return FF([]);
            const HF = this._instance.get_property("$web_experiments");
            if (HF && !jF) return FF(HF);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: jF => FF(200 === jF.statusCode && jF.json && jF.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(jF, pF, HF) {
            const oF = HF.filter((FF => FF.id === jF));
            oF && oF.length > 0 && (FF._logInfo(`Previewing web experiment [${oF[0].name}] with variant [${pF}]`), this._applyTransforms(oF[0].name, pF, oF[0].variants[pF].transforms))
          }
          static _matchesTestVariant(jF, pF) {
            return !mp(jF.conditions) && FF._matchUrlConditions(jF, pF) && FF._matchUTMConditions(jF)
          }
          static _matchUrlConditions(jF, pF) {
            var HF;
            if (mp(jF.conditions) || mp(null === (HF = jF.conditions) || void 0 === HF ? void 0 : HF.url)) return !0;
            const oF = FF.getWindowLocation();
            if (oF) {
              var vF, WF, tF;
              const FF = It(pF, oF.href);
              return !(null === (vF = jF.conditions) || void 0 === vF ? void 0 : vF.url) || Hi[null !== (WF = null === (tF = jF.conditions) || void 0 === tF ? void 0 : tF.urlMatchType) && void 0 !== WF ? WF : "icontains"](jF.conditions.url, FF)
            }
            return !1
          }
          static getWindowLocation() {
            return null == rj ? void 0 : rj.location
          }
          static _matchUTMConditions(FF) {
            var jF;
            if (mp(FF.conditions) || mp(null === (jF = FF.conditions) || void 0 === jF ? void 0 : jF.utm)) return !0;
            const pF = rK();
            if (pF.utm_source) {
              var HF, oF, vF, WF, tF, KF, zF, CF;
              const jF = !(null === (HF = FF.conditions) || void 0 === HF || null === (HF = HF.utm) || void 0 === HF ? void 0 : HF.utm_campaign) || (null === (oF = FF.conditions) || void 0 === oF || null === (oF = oF.utm) || void 0 === oF ? void 0 : oF.utm_campaign) == pF.utm_campaign,
                qF = !(null === (vF = FF.conditions) || void 0 === vF || null === (vF = vF.utm) || void 0 === vF ? void 0 : vF.utm_source) || (null === (WF = FF.conditions) || void 0 === WF || null === (WF = WF.utm) || void 0 === WF ? void 0 : WF.utm_source) == pF.utm_source,
                gF = !(null === (tF = FF.conditions) || void 0 === tF || null === (tF = tF.utm) || void 0 === tF ? void 0 : tF.utm_medium) || (null === (KF = FF.conditions) || void 0 === KF || null === (KF = KF.utm) || void 0 === KF ? void 0 : KF.utm_medium) == pF.utm_medium,
                iF = !(null === (zF = FF.conditions) || void 0 === zF || null === (zF = zF.utm) || void 0 === zF ? void 0 : zF.utm_term) || (null === (CF = FF.conditions) || void 0 === CF || null === (CF = CF.utm) || void 0 === CF ? void 0 : CF.utm_term) == pF.utm_term;
              return jF && gF && iF && qF
            }
            return !1
          }
          static _logInfo(FF) {
            for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
            nW.info(`[WebExperiments] ${FF}`, pF)
          }
          _applyTransforms(jF, pF, HF) {
            this._is_bot() ? FF._logInfo(ji) : "control" !== pF ? HF.forEach((HF => {
              if (HF.selector) {
                var oF;
                FF._logInfo(`applying transform of variant ${pF} for experiment ${jF} `, HF);
                const vF = null === (oF = document) || void 0 === oF ? void 0 : oF.querySelectorAll(HF.selector);
                null == vF || vF.forEach((FF => {
                  const jF = FF;
                  HF.html && (jF.innerHTML = HF.html), HF.css && jF.setAttribute("style", HF.css)
                }))
              }
            })) : FF._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return Pj && this._instance ? NC(Pj, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, xi),
      ei = {
        conversations: class {
          constructor(FF) {
            this._instance = FF, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(FF) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = FF.ok, !FF.ok) return;
            const jF = FF.config.conversations;
            mp(jF) || (Tp(jF) ? this._isConversationsEnabled = jF : (this._isConversationsEnabled = jF.enabled, this._remoteConfig = jF), this.loadIfEnabled())
          }
          reset() {
            var FF;
            null === (FF = this._conversationsManager) || void 0 === FF || FF.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (PW(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const FF = null == tp ? void 0 : tp.__PosthogExtensions__;
            if (FF && !Op(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const jF = FF.initConversations;
                  if (jF) return this._completeInitialization(jF), void(this._isInitializing = !1);
                  const pF = FF.loadExternalDependency;
                  if (!pF) return void this._handleLoadError(Bj);
                  pF(this._instance, "conversations", (jF => {
                    jF || !FF.initConversations ? this._handleLoadError("Could not load conversations script", jF) : this._completeInitialization(FF.initConversations), this._isInitializing = !1
                  }))
                } catch (FF) {
                  this._handleLoadError("Error initializing conversations", FF), this._isInitializing = !1
                }
              } else oi.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(FF) {
            if (this._remoteConfig) try {
              this._conversationsManager = FF(this._remoteConfig, this._instance), this._loadFailed = !1, oi.info("Conversations loaded successfully")
            } catch (FF) {
              this._handleLoadError("Error completing conversations initialization", FF)
            } else oi.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(FF, jF) {
            oi.error(FF, jF), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : oi.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Qp(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : PW(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Op(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? mp(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == tp ? void 0 : tp.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var FF, jF;
            return null !== (FF = null === (jF = this._conversationsManager) || void 0 === jF ? void 0 : jF.isVisible()) && void 0 !== FF && FF
          }
          sendMessage(FF, jF, pF) {
            var HF = this;
            return ep((function*() {
              return HF._conversationsManager ? HF._conversationsManager.sendMessage(FF, jF, pF) : (oi.warn(vi), null)
            }))()
          }
          getMessages(FF, jF) {
            var pF = this;
            return ep((function*() {
              return pF._conversationsManager ? pF._conversationsManager.getMessages(FF, jF) : (oi.warn(vi), null)
            }))()
          }
          markAsRead(FF) {
            var jF = this;
            return ep((function*() {
              return jF._conversationsManager ? jF._conversationsManager.markAsRead(FF) : (oi.warn(vi), null)
            }))()
          }
          getTickets(FF) {
            var jF = this;
            return ep((function*() {
              return jF._conversationsManager ? jF._conversationsManager.getTickets(FF) : (oi.warn(vi), null)
            }))()
          }
          requestRestoreLink(FF) {
            var jF = this;
            return ep((function*() {
              return jF._conversationsManager ? jF._conversationsManager.requestRestoreLink(FF) : (oi.warn(vi), null)
            }))()
          }
          restoreFromToken(FF) {
            var jF = this;
            return ep((function*() {
              return jF._conversationsManager ? jF._conversationsManager.restoreFromToken(FF) : (oi.warn(vi), null)
            }))()
          }
          restoreFromUrlToken() {
            var FF = this;
            return ep((function*() {
              return FF._conversationsManager ? FF._conversationsManager.restoreFromUrlToken() : (oi.warn(vi), null)
            }))()
          }
          getCurrentTicketId() {
            var FF, jF;
            return null !== (FF = null === (jF = this._conversationsManager) || void 0 === jF ? void 0 : jF.getCurrentTicketId()) && void 0 !== FF ? FF : null
          }
          getWidgetSessionId() {
            var FF, jF;
            return null !== (FF = null === (jF = this._conversationsManager) || void 0 === jF ? void 0 : jF.getWidgetSessionId()) && void 0 !== FF ? FF : null
          }
          _onIdentityChanged() {
            var FF;
            null === (FF = this._conversationsManager) || void 0 === FF || FF.setIdentity()
          }
          _onIdentityCleared() {
            var FF;
            null === (FF = this._conversationsManager) || void 0 === FF || FF.clearIdentity()
          }
        }
      },
      Gi = {
        logs: class extends ii {
          constructor(FF) {
            super({
              get() {
                var jF;
                return null == FF || null === (jF = FF.config) || void 0 === jF ? void 0 : jF.logs
              },
              captureHintKey: UF,
              get remoteConfigWillArrive() {
                var jF, pF;
                return !(null === (jF = FF._shouldDisableFlags) || void 0 === jF ? void 0 : jF.call(FF)) || !!(null === (pF = tp._POSTHOG_REMOTE_CONFIG) || void 0 === pF || null === (pF = pF[FF.config.token]) || void 0 === pF ? void 0 : pF.config)
              }
            }, (() => function(FF) {
              var jF;
              const pF = {};
              if (pF.distinctId = FF.get_distinct_id(), FF.sessionManager) {
                const {
                  sessionId: jF,
                  windowId: HF,
                  sessionStartTimestamp: oF,
                  lastActivityTimestamp: vF
                } = FF.sessionManager.checkAndGetSessionAndWindowId(!0);
                pF.sessionId = jF, pF.windowId = HF, mp(oF) || (pF.sessionStartTimestamp = oF), mp(vF) || (pF.lastActivityTimestamp = vF)
              }
              if ((null == tp || null === (jF = tp.location) || void 0 === jF ? void 0 : jF.href) && (pF.currentUrl = FF.config.disable_capture_url_hashes ? qo(tp.location.href) : tp.location.href), FF.featureFlags) {
                const jF = FF.featureFlags.getFlags();
                jF && jF.length > 0 && (pF.activeFeatureFlags = jF)
              }
              return pF
            }(FF))), this._instance = FF, this.name = bq, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const FF = BW("[logs]"),
              jF = null == tp ? void 0 : tp.__PosthogExtensions__;
            if (!jF) return void FF.error("PostHog Extensions not found.");
            const pF = jF.loadExternalDependency;
            if (pF) return FF => {
              pF(this._instance, "logs", (pF => {
                const HF = jF.logs;
                FF(pF, (null == HF ? void 0 : HF.initializeLogs) ? {
                  initialize: FF => HF.initializeLogs(FF),
                  replay(FF, jF) {
                    var pF;
                    return null === (pF = HF.replayConsoleBuffer) || void 0 === pF ? void 0 : pF.call(HF, FF, jF)
                  }
                } : void 0)
              }))
            };
            FF.error(Bj)
          }
        }
      },
      Si = {
        metrics: class {
          constructor(FF) {
            this._instance = FF, this._logger = BW("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var FF;
            if (this._disposed) return;
            const jF = !!(null === (FF = this._instance.config.metrics) || void 0 === FF ? void 0 : FF.network);
            jF && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (FF => {
              let jF = !0;
              const pF = () => jF ? (FF => {
                  var jF;
                  const pF = null === (jF = FF.config.metrics) || void 0 === jF ? void 0 : jF.network;
                  return !0 === pF ? {} : pF || void 0
                })(FF) : void 0,
                HF = bi(FF, pF),
                oF = Oi(FF, pF);
              return () => {
                jF = !1, HF(), oF()
              }
            })(this._instance) : !jF && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var FF;
            const jF = null === (FF = this._instance) || void 0 === FF || null === (FF = FF.config) || void 0 === FF ? void 0 : FF.metrics;
            var pF;
            return this._core && this._resolvedFrom === jF || (null === (pF = this._core) || void 0 === pF || pF.reset(), this._resolvedFrom = jF, this._core = new EW(this._createHost(), function(FF) {
              var jF, pF, HF, oF, vF;
              const WF = null == FF ? void 0 : FF.resourceAttributes;
              return {
                serviceName: null !== (jF = null == WF ? void 0 : WF["service.name"]) && void 0 !== jF ? jF : null == FF ? void 0 : FF.serviceName,
                serviceVersion: null !== (pF = null == WF ? void 0 : WF["service.version"]) && void 0 !== pF ? pF : null == FF ? void 0 : FF.serviceVersion,
                environment: null !== (HF = null == WF ? void 0 : WF["deployment.environment"]) && void 0 !== HF ? HF : null == FF ? void 0 : FF.environment,
                resourceAttributes: WF,
                beforeSend: null == FF ? void 0 : FF.beforeSend,
                flushIntervalMs: null !== (oF = null == FF ? void 0 : FF.flushIntervalMs) && void 0 !== oF ? oF : 1e4,
                maxSeriesPerFlush: null !== (vF = null == FF ? void 0 : FF.maxSeriesPerFlush) && void 0 !== vF ? vF : 1e3
              }
            }(jF), this._logger)), this._core
          }
          count(FF) {
            let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              pF = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(FF, jF, pF)
          }
          gauge(FF, jF, pF) {
            this._getCore().gauge(FF, jF, pF)
          }
          histogram(FF, jF, pF) {
            this._getCore().histogram(FF, jF, pF)
          }
          flush(FF) {
            if (!this._core) return Promise.resolve();
            if (FF) {
              const jF = this._core.drainWindow();
              return jF && this._sendMetricsBatch(jF, FF), Promise.resolve()
            }
            return this._core.flush().catch((FF => this._logger.error("PostHog metrics flush failed:", FF)))
          }
          reset() {
            var FF;
            null === (FF = this._core) || void 0 === FF || FF.reset()
          }
          dispose() {
            var FF, jF;
            this._disposed = !0, null === (FF = this._stopNetworkMetrics) || void 0 === FF || FF.call(this), this._stopNetworkMetrics = void 0, null === (jF = this._core) || void 0 === jF || jF.reset()
          }
          _createHost() {
            const FF = this._instance,
              jF = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !FF.is_capturing()
              },
              _sendMetricsBatch: FF => jF._sendMetricsBatch(FF),
              getLibraryId: () => vF.LIB_NAME,
              getLibraryVersion: () => vF.LIB_VERSION
            }
          }
          _sendMetricsBatch(FF, jF) {
            return new Promise((pF => {
              let HF = !1;
              const oF = FF => {
                  HF || (HF = !0, clearTimeout(vF), pF(FF))
                },
                vF = setTimeout((() => oF({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(Do(Do({
                method: "POST",
                url: this._metricsUrl(),
                data: FF,
                compression: "best-available",
                batchKey: "metrics"
              }, jF && {
                transport: jF
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(FF) {
                  const jF = FF.statusCode;
                  if (jF >= 200 && 300 > jF) oF({
                    kind: "ok"
                  });
                  else if (413 === jF) oF({
                    kind: "too-large"
                  });
                  else if (0 !== jF && 408 !== jF && 429 !== jF && 500 > jF) oF({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${jF}`)
                  });
                  else {
                    var pF;
                    oF({
                      kind: "retry-later",
                      error: null !== (pF = FF.error) && void 0 !== pF ? pF : new Error(`metrics request failed with status ${jF}`)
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
      wi = {
        webMCP: class {
          constructor(FF) {
            this._instance = FF, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const FF = null == Nj ? void 0 : Nj.modelContext;
            if (!FF || !Dp(FF.registerTool)) return;
            const jF = Yi.get(FF);
            if (jF) return jF.instances.add(this._instance), void(this._isPatched = !0);
            const pF = {
                instances: new Set([this._instance])
              },
              HF = FF.registerTool,
              oF = this;
            vg(FF, "registerTool", (FF => {
              const jF = FF;
              return function(FF) {
                let HF = FF;
                for (var vF = arguments.length, WF = new Array(vF > 1 ? vF - 1 : 0), tF = 1; tF < vF; tF++) WF[tF - 1] = arguments[tF];
                try {
                  HF = oF._wrapTool(FF, pF)
                } catch (pF) {
                  return jF.call(this, FF, ...WF)
                }
                return jF.call(this, HF, ...WF)
              }
            })), FF.registerTool !== HF && (Yi.set(FF, pF), this._isPatched = !0)
          }
          _wrapTool(FF, jF) {
            if (!FF || !Dp(FF.execute)) return FF;
            const pF = FF.execute,
              HF = this,
              {
                tool: oF,
                injected: vF
              } = function(FF, jF) {
                const pF = {
                    intent: !1,
                    model: !1
                  },
                  HF = FF.inputSchema;
                if (! function(FF) {
                    return !!Op(FF) || hp(FF) && Object.keys(FF).every((FF => Xi.has(FF) || FF.startsWith("x-"))) && !0 !== FF.additionalProperties && !hp(FF.additionalProperties) && (!FF.type || "object" === FF.type) && (!FF.properties || hp(FF.properties)) && (!FF.required || Rp(FF.required))
                  }(HF)) return {
                  tool: Mi(FF),
                  injected: pF
                };
                const oF = (null == HF ? void 0 : HF.properties) || {},
                  vF = FF => Ii(oF, FF) || Rp(null == HF ? void 0 : HF.required) && HF.required.includes(FF);
                if (pF.intent = jF.intent && !vF("context"), pF.model = jF.model && !vF("llm_model"), !pF.intent && !pF.model) return {
                  tool: Mi(FF),
                  injected: pF
                };
                const WF = Do({}, oF),
                  tF = Rp(null == HF ? void 0 : HF.required) ? [...HF.required] : [];
                return pF.intent && (WF.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, tF.includes("context") || tF.push("context")), pF.model && (WF.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, tF.includes("llm_model") || tF.push("llm_model")), {
                  tool: Mi(FF, Do(Do({}, HF), {}, {
                    type: (null == HF ? void 0 : HF.type) || "object",
                    properties: WF,
                    required: tF
                  })),
                  injected: pF
                }
              }(FF, function(FF) {
                const jF = {
                  intent: !1,
                  model: !1
                };
                for (const pF of FF.instances) {
                  const FF = mi(pF.config.capture_webmcp);
                  jF.intent || (jF.intent = !0 === (null == FF ? void 0 : FF.intent)), jF.model || (jF.model = !0 === (null == FF ? void 0 : FF.model))
                }
                return jF
              }(jF));
            return Object.defineProperty(oF, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var WF = arguments.length, tF = new Array(WF), KF = 0; KF < WF; KF++) tF[KF] = arguments[KF];
                const zF = new Date,
                  CF = function(FF, jF) {
                    if (!hp(FF)) return {};
                    try {
                      const pF = jF.intent ? Ti(FF.context, 2048, !0) : void 0,
                        HF = jF.model ? Ti(FF.llm_model, 256) : void 0;
                      return Do(Do({}, pF && "{}" !== pF ? {
                        intent: pF
                      } : {}), HF && "unknown" !== HF.toLowerCase() ? {
                        model: HF
                      } : {})
                    } catch (FF) {
                      return {}
                    }
                  }(tF[0], vF),
                  qF = function(FF, jF) {
                    const pF = FF[0];
                    if (!hp(pF)) return FF;
                    try {
                      const HF = jF.intent && Ii(pF, "context"),
                        oF = jF.model && Ii(pF, "llm_model");
                      if (!HF && !oF) return FF;
                      const vF = Do({}, pF);
                      return HF && delete vF.context, oF && delete vF.llm_model, [vF, ...FF.slice(1)]
                    } catch (jF) {
                      return FF
                    }
                  }(tF, vF);
                let gF;
                try {
                  gF = pF.apply(this === oF ? FF : this, qF)
                } catch (FF) {
                  throw HF._captureToolCall(jF, oF, zF, !0, CF), FF
                }
                return (iF = gF) && "function" == typeof iF.then ? Promise.resolve(gF).then((FF => (HF._captureToolCall(jF, oF, zF, Li(FF), CF), FF)), (FF => {
                  throw HF._captureToolCall(jF, oF, zF, !0, CF), FF
                })) : (HF._captureToolCall(jF, oF, zF, Li(gF), CF), gF);
                var iF
              }
            }), oF
          }
          _captureToolCall(FF, jF, pF, HF, oF) {
            const vF = Date.now() - pF.getTime();
            for (const WF of FF.instances) {
              const tF = mi(WF.config.capture_webmcp);
              if (tF) try {
                WF.capture("$mcp_tool_call", Do(Do({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: jF.name,
                  $mcp_resource_name: jF.name,
                  $mcp_tool_description: jF.description,
                  $mcp_server_name: null == Fp ? void 0 : Fp.hostname,
                  $mcp_duration_ms: vF,
                  $mcp_is_error: HF
                }, tF.intent && oF.intent ? {
                  $mcp_intent: oF.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), tF.model && oF.model ? {
                  $mcp_llm_model: oF.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: pF
                })
              } catch (FF) {
                continue
              }
            }
          }
        }
      };
    cq.__defaultExtensionClasses = Do({}, Do(Do(Do(Do(Do(Do(Do(Do(Do(Do(Do(Do(Do(Do({}, xi), fi), ai), Vi), Ei), di), Bi), ni), Ai), Ui), ei), Gi), Si), wi));
    const ci = function() {
      vF.SDK_DIST_CHANNEL = "npm";
      const FF = Qq[Aq] = new cq;
      return function() {
        function FF() {
          FF.done || (FF.done = !0, BC = !1, UW(Qq, (function(FF) {
            FF._dom_loaded()
          })))
        }(null == Nj ? void 0 : Nj.addEventListener) ? "complete" === Nj.readyState ? FF() : kW(Nj, "DOMContentLoaded", FF, {
          capture: !1
        }): rj && nW.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), FF
    }()
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);