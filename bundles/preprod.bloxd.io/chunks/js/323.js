export const id = 323;
export const ids = [323];
export const modules = {
  44371: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => ie,
      f: () => HO
    });
    const Lt = "0.9.4",
      Rt = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: Lt
      };
    var At = Rt;
    const bt = "$early_access_features",
      Ut = "$active_feature_flags",
      Gt = "$feature_flag_details",
      et = "$feature_flag_errors",
      kt = "$feature_flag_evaluated_at",
      mt = "$feature_flag_request_id",
      Tt = "$minimal_flag_called_events",
      Ot = "$enabled_feature_flags",
      rt = "$stored_group_properties",
      ft = "$stored_person_properties",
      Kt = "$flag_call_reported",
      it = "$flag_call_reported_session_id",
      qt = "$feature_flag_payloads",
      ot = "$override_feature_flags",
      It = "$override_feature_flag_payloads",
      Qt = "visibilitychange",
      Yt = "$people_distinct_id",
      Bt = "distinct_id",
      Dt = "$device_id",
      Mt = "$device_model",
      Ct = "__alias",
      jt = "__cmpns",
      lt = "$fbc",
      Xt = "$fbc_persistence",
      st = "$fbp",
      dt = "$fbp_persistence",
      Wt = "__timers",
      ut = "$autocapture_disabled_server_side",
      Pt = "$heatmaps_enabled_server_side",
      gt = "$exception_capture_enabled_server_side",
      Ft = "$error_tracking_suppression_rules",
      nt = "$error_tracking_capture_extension_exceptions",
      vt = "$web_vitals_enabled_server_side",
      Zt = "$dead_clicks_enabled_server_side",
      yt = "$product_tours_enabled_server_side",
      Nt = "$logs_capture_enabled_server_side",
      wt = "$web_vitals_allowed_metrics",
      xt = "$session_recording_remote_config",
      Ht = "$session_recording_enabled_server_side",
      Vt = "$replay_sample_rate",
      ct = "$replay_override_sampling",
      zt = "$replay_override_linked_flag",
      Et = "$replay_override_url_trigger",
      St = "$replay_override_event_trigger",
      Jt = "$sesid",
      tp = "$session_is_sampled",
      pp = "$session_past_minimum_duration",
      hp = "$session_recording_url_trigger_activated_session",
      Lp = "$session_recording_event_trigger_activated_session",
      Rp = "$debug_first_full_snapshot_timestamp",
      Ap = "$sess_rec_flush_size",
      bp = "$groups",
      Up = "$surveys",
      Gp = "$surveys_loaded_at",
      ep = "$surveys_activated",
      kp = "$surveys_activated_session",
      mp = "$surveys_activated_timestamps",
      Tp = "ph_product_tours",
      Op = "$product_tours_activated",
      rp = "$product_tours_activated_session",
      fp = "$conversations_widget_session_id",
      Kp = "$conversations_ticket_id",
      ip = "$conversations_widget_state",
      qp = "$conversations_user_traits",
      op = "$user_state",
      Ip = "$client_session_props",
      Qp = "$capture_rate_limit",
      Yp = "$initial_campaign_params",
      Bp = "$initial_referrer_info",
      Dp = "$initial_person_info",
      Mp = "$epp",
      Cp = "$posthog_cookieless",
      jp = "$cookieless_mode",
      lp = "$sdk_debug_extensions_init_method",
      Xp = "$sdk_debug_extensions_init_time_ms",
      sp = "$sdk_debug_recording_script_not_loaded",
      dp = "$sdk_debug_replay_stale_config",
      Wp = "$sdk_debug_replay_event_trigger_status",
      Pp = "$sdk_debug_replay_linked_flag_trigger_status",
      gp = "$sdk_debug_replay_matched_recording_trigger_groups",
      Fp = "$sdk_debug_replay_pending_trigger_conditions",
      np = "$sdk_debug_replay_remote_trigger_matching_config",
      vp = "$sdk_debug_replay_trigger_groups_count",
      Zp = "$sdk_debug_replay_url_trigger_status",
      yp = "$session_recording_start_reason",
      Np = "PostHog loadExternalDependency extension not found.",
      wp = "anonymous",
      xp = "identified",
      Hp = "identified_only",
      Vp = "beforeunload",
      cp = "$pageview",
      zp = "$pageleave",
      ap = "$identify",
      Ep = "$groupidentify",
      Sp = "u" > typeof window ? window : void 0,
      Jp = "u" > typeof globalThis ? globalThis : Sp,
      th = null == Jp ? void 0 : Jp.navigator,
      ph = null == Jp ? void 0 : Jp.document,
      hh = null == Jp ? void 0 : Jp.location,
      Lh = null == Jp ? void 0 : Jp.fetch,
      Rh = (null == Jp ? void 0 : Jp.XMLHttpRequest) && "withCredentials" in new Jp.XMLHttpRequest ? Jp.XMLHttpRequest : void 0,
      Ah = null == Jp ? void 0 : Jp.AbortController,
      bh = null == Jp ? void 0 : Jp.CompressionStream,
      Uh = null == th ? void 0 : th.userAgent,
      Gh = "undefined" != typeof globalThis ? globalThis : Sp;
    Gh && "undefined" == typeof self && (Gh.self = Gh), Gh && "undefined" == typeof File && (Gh.File = function() {});
    const eh = null != Sp ? Sp : {};
    var kh = function(tt) {
        return tt.AnonymousId = "anonymous_id", tt.DistinctId = "distinct_id", tt.Props = "props", tt.EnablePersonProcessing = "enable_person_processing", tt.PersonMode = "person_mode", tt.FeatureFlagDetails = "feature_flag_details", tt.FeatureFlags = "feature_flags", tt.FeatureFlagPayloads = "feature_flag_payloads", tt.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", tt.BootstrapFeatureFlags = "bootstrap_feature_flags", tt.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", tt.OverrideFeatureFlags = "override_feature_flags", tt.Queue = "queue", tt.AiQueue = "ai_queue", tt.AiCaptureQueue = "ai_capture_queue", tt.LogsQueue = "logs_queue", tt.OptedOut = "opted_out", tt.SessionId = "session_id", tt.SessionStartTimestamp = "session_start_timestamp", tt.SessionLastTimestamp = "session_timestamp", tt.PersonProperties = "person_properties", tt.GroupProperties = "group_properties", tt.InstalledAppBuild = "installed_app_build", tt.InstalledAppVersion = "installed_app_version", tt.SessionReplay = "session_replay", tt.PushRegistered = "push_registered", tt.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", tt.SurveyLastSeenDate = "survey_last_seen_date", tt.SurveysInProgress = "surveys_in_progress", tt.SurveysSeen = "surveys_seen", tt.Surveys = "surveys", tt.RemoteConfig = "remote_config", tt.FlagsEndpointWasHit = "flags_endpoint_was_hit", tt.DeviceId = "device_id", tt
      }({}),
      mh = function(tt) {
        return tt.GZipJS = "gzip-js", tt.Base64 = "base64", tt
      }({});
    const Th = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Oh = ["token"];

    function rh(tt, pt) {
      return -1 !== tt.indexOf(pt)
    }
    const fh = function(tt) {
        return tt.trim()
      },
      Kh = function(tt) {
        return tt.replace(/^\$/, "")
      };

    function ih(tt) {
      var pt;
      const ht = [];
      return null !== (pt = JSON.stringify(tt, (function(tt, pt) {
        if ("bigint" == typeof pt) return pt.toString();
        if ("function" != typeof pt && "symbol" != typeof pt) {
          if (pt instanceof Error) return {
            name: pt.name,
            message: pt.message,
            stack: pt.stack
          };
          if (pt && "object" == typeof pt) {
            for (; ht.length > 0 && ht[ht.length - 1] !== this;) ht.pop();
            if (ht.includes(pt)) return "[Circular]";
            ht.push(pt)
          }
          return pt
        }
      }))) && void 0 !== pt ? pt : "null"
    }
    const qh = Object.prototype,
      oh = qh.hasOwnProperty,
      Ih = qh.toString,
      Qh = Array.isArray || function(tt) {
        return "[object Array]" === Ih.call(tt)
      },
      Yh = tt => "function" == typeof tt,
      Bh = tt => tt === Object(tt) && !Qh(tt),
      Dh = tt => {
        if (Bh(tt)) {
          for (const pt in tt)
            if (oh.call(tt, pt)) return !1;
          return !0
        }
        return !1
      },
      Mh = tt => void 0 === tt,
      Ch = tt => "[object String]" == Ih.call(tt),
      jh = tt => Ch(tt) && 0 === tt.trim().length,
      lh = tt => null === tt,
      Xh = tt => Mh(tt) || lh(tt),
      sh = tt => "[object Number]" == Ih.call(tt) && tt == tt,
      dh = tt => sh(tt) && tt > 0,
      Wh = tt => "[object Boolean]" === Ih.call(tt),
      uh = tt => rh(Th, tt),
      Ph = tt => rh(Oh, tt);

    function gh(tt) {
      return null === tt || "object" != typeof tt
    }

    function Fh(tt, pt) {
      return {}.toString.call(tt) === `[object ${pt}]`
    }

    function nh(tt) {
      switch ({}.toString.call(tt)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return Zh(tt, Error)
      }
    }

    function vh(tt) {
      return "u" > typeof Event && Zh(tt, Event)
    }

    function Zh(tt, pt) {
      try {
        return tt instanceof pt
      } catch (tt) {
        return !1
      }
    }
    const yh = [!0, "true", 1, "1", "yes"],
      Nh = tt => rh(yh, tt),
      wh = [!1, "false", 0, "0", "no"];

    function xh(tt, pt, ht, Lt, Rt, At, bt) {
      try {
        var Ut = tt[At](bt),
          Gt = Ut.value
      } catch (tt) {
        return void ht(tt)
      }
      Ut.done ? pt(Gt) : Promise.resolve(Gt).then(Lt, Rt)
    }

    function Hh(tt) {
      return function() {
        var pt = this,
          ht = arguments;
        return new Promise((function(Lt, Rt) {
          var At = tt.apply(pt, ht);

          function bt(tt) {
            xh(At, Lt, Rt, bt, Ut, "next", tt)
          }

          function Ut(tt) {
            xh(At, Lt, Rt, bt, Ut, "throw", tt)
          }
          bt(void 0)
        }))
      }
    }
    const Vh = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ch = new Map,
      zh = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!tt) return !1;
        const ht = function(tt, pt) {
            let ht = "";
            for (let Lt = 0; pt.length > Lt; Lt++) {
              const tt = pt[Lt];
              ht += tt.length + ":" + tt
            }
            return tt.length + ":" + tt + "|" + pt.length + ":" + ht
          }(tt, pt),
          Lt = ch.get(ht);
        if (void 0 !== Lt) return Lt;
        const Rt = tt.toLowerCase(),
          At = Vh.concat(pt).some((tt => -1 !== Rt.indexOf(tt.toLowerCase())));
        return 256 > ch.size || ch.clear(), ch.set(ht, At), At
      };

    function ah(tt, pt, ht, Lt, Rt) {
      return pt > ht && (Lt.warn("min cannot be greater than max."), pt = ht), sh(tt) ? tt > ht ? (Lt.warn(" cannot be  greater than max: " + ht + ". Using max value instead."), ht) : pt > tt ? (Lt.warn(" cannot be less than min: " + pt + ". Using min value instead."), pt) : tt : (Lt.warn(" must be a number. using max or fallback. max: " + ht + ", fallback: " + Rt), ah(null != Rt ? Rt : ht, pt, ht, Lt))
    }
    var Eh = class {
      constructor(tt) {
        this._buckets = {}, this._onBucketRateLimited = tt._onBucketRateLimited, this._bucketSize = ah(tt.bucketSize, 0, 100, tt._logger), this._refillRate = ah(tt.refillRate, 0, this._bucketSize, tt._logger), this._refillInterval = ah(tt.refillInterval, 0, 864e5, tt._logger)
      }
      _applyRefill(tt, pt) {
        const ht = Math.floor((pt - tt.lastAccess) / this._refillInterval);
        ht > 0 && (tt.tokens = Math.min(tt.tokens + ht * this._refillRate, this._bucketSize), tt.lastAccess = tt.lastAccess + ht * this._refillInterval)
      }
      consumeRateLimit(tt) {
        var pt;
        const ht = Date.now(),
          Lt = String(tt);
        let Rt = this._buckets[Lt];
        return Rt ? this._applyRefill(Rt, ht) : (Rt = {
          tokens: this._bucketSize,
          lastAccess: ht
        }, this._buckets[Lt] = Rt), 0 === Rt.tokens || (Rt.tokens--, 0 === Rt.tokens && (null === (pt = this._onBucketRateLimited) || void 0 === pt || pt.call(this, tt)), 0 === Rt.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Sh = "Mobile",
      Jh = "Android",
      tL = "Tablet",
      pL = "Android Tablet",
      hL = "iPad",
      LL = "Apple Watch",
      RL = "Safari",
      AL = "BlackBerry",
      bL = "Samsung Internet",
      UL = "Chrome",
      GL = "Chrome iOS",
      eL = "Internet Explorer",
      kL = "Internet Explorer Mobile",
      mL = "Opera",
      TL = "Microsoft Edge",
      OL = "Firefox",
      rL = "Firefox iOS",
      fL = "Nintendo",
      KL = "PlayStation",
      iL = "Xbox",
      qL = "Android Mobile",
      oL = "Mobile Safari",
      IL = "Windows",
      QL = "Windows Phone",
      YL = "Nokia",
      BL = "Ouya",
      DL = "Generic " + Sh.toLowerCase(),
      ML = "Generic " + tL.toLowerCase(),
      CL = "Konqueror",
      jL = "Oculus Browser",
      lL = "Vivaldi",
      XL = "Yandex",
      sL = "Whale",
      dL = "DuckDuckGo",
      WL = "Pale Moon",
      uL = "Waterfox",
      PL = "Brave",
      gL = "Claude",
      FL = "Codex",
      nL = "ChatGPT",
      vL = "Google Search App",
      ZL = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      yL = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      NL = new RegExp(iL, "i"),
      wL = new RegExp("PlayStation \\w+", "i"),
      xL = new RegExp("Nintendo \\w+", "i"),
      HL = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      VL = {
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
      cL = function(tt, pt, ht, Lt) {
        pt = pt || "";
        const Rt = function(tt) {
          return (null == tt ? void 0 : tt.brave) ? PL : null
        }(ht);
        return Rt || ((null == Lt ? void 0 : Lt.detectGoogleSearchApp) && rh(tt, "GSA/") ? vL : rh(tt, " OPR/") && rh(tt, "Mini") ? "Opera Mini" : rh(tt, " OPR/") ? mL : HL.test(tt) ? AL : rh(tt, "IEMobile") || rh(tt, "WPDesktop") ? kL : rh(tt, "OculusBrowser") ? jL : rh(tt, "SamsungBrowser") ? bL : rh(tt, "Edge") || rh(tt, "Edg/") ? TL : rh(tt, "Vivaldi/") ? lL : rh(tt, "YaBrowser/") ? XL : rh(tt, "Whale/") ? sL : rh(tt, "DuckDuckGo/") || rh(tt, "Ddg/") ? dL : rh(tt, "Claude/") ? gL : rh(tt, "Codex/") ? FL : rh(tt, "ChatGPT/") ? nL : rh(tt, "FBIOS") ? "Facebook Mobile" : rh(tt, "UCWEB") || rh(tt, "UCBrowser") ? "UC Browser" : rh(tt, "CriOS") ? GL : rh(tt, "CrMo") || rh(tt, UL) ? UL : rh(tt, Jh) && rh(tt, RL) ? qL : rh(tt, "FxiOS") ? rL : rh(tt.toLowerCase(), CL.toLowerCase()) ? CL : rh(tt, "Brave/") ? PL : ((tt, pt) => pt && rh(pt, "Apple") || function(tt) {
          return rh(tt, RL) && !rh(tt, UL) && !rh(tt, Jh)
        }(tt))(tt, pt) ? rh(tt, Sh) ? oL : RL : rh(tt, "PaleMoon/") ? WL : rh(tt, "Waterfox/") ? uL : rh(tt, OL) ? OL : rh(tt, "MSIE") || rh(tt, "Trident/") ? eL : rh(tt, "Gecko") ? OL : "")
      },
      zL = {
        [kL]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [TL]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [UL]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [GL]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [RL]: [ZL],
        [oL]: [ZL],
        [mL]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [OL]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [rL]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [CL]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [AL]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), ZL],
        [qL]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [bL]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [jL]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [lL]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [XL]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [sL]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [PL]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [gL]: [yL],
        [FL]: [yL],
        [nL]: [yL],
        [dL]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [WL]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [uL]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [vL]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [eL]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      aL = function(tt, pt, ht, Lt) {
        const Rt = cL(tt, pt, ht, Lt),
          At = zL[Rt];
        if (Mh(At)) return null;
        for (let bt = 0; At.length > bt; bt++) {
          const pt = tt.match(At[bt]);
          if (pt) return parseFloat(pt[pt.length - 2])
        }
        return null
      },
      EL = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), tt => [iL, tt && tt[1] || ""]],
        [new RegExp(fL, "i"), [fL, ""]],
        [new RegExp(KL, "i"), [KL, ""]],
        [HL, [AL, ""]],
        [new RegExp(IL, "i"), (tt, pt) => {
          if (/Phone/.test(pt) || /WPDesktop/.test(pt)) return [QL, ""];
          if (new RegExp(Sh).test(pt) && !/IEMobile\b/.test(pt)) return ["Windows Mobile", ""];
          const ht = /Windows NT ([0-9.]+)/i.exec(pt);
          if (ht && ht[1]) {
            let tt = VL[ht[1]] || "";
            return /arm/i.test(pt) && (tt = "RT"), [IL, tt]
          }
          return [IL, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, tt => tt && tt[3] ? ["iOS", [tt[3], tt[4], tt[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, tt => {
          let pt = "";
          return tt && tt.length >= 3 && (pt = Mh(tt[2]) ? tt[3] : tt[2]), ["watchOS", pt]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), tt => tt && tt[2] ? [Jh, [tt[2], tt[3], tt[4] || "0"].join(".")] : [Jh, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, tt => {
          const pt = ["Mac OS X", ""];
          return tt && tt[1] && (pt[1] = [tt[1], tt[2], tt[3] || "0"].join(".")), pt
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      SL = function(tt) {
        for (let pt = 0; EL.length > pt; pt++) {
          const [ht, Lt] = EL[pt], Rt = ht.exec(tt), At = Rt && (Yh(Lt) ? Lt(Rt, tt) : Lt);
          if (At) return At
        }
        return ["", ""]
      },
      JL = function(tt) {
        return xL.test(tt) ? fL : wL.test(tt) ? KL : NL.test(tt) ? iL : new RegExp(BL, "i").test(tt) ? BL : new RegExp("(Windows Phone|WPDesktop)", "i").test(tt) ? QL : /iPad/.test(tt) ? hL : /iPod/.test(tt) ? "iPod Touch" : /iPhone/.test(tt) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(tt) ? LL : HL.test(tt) ? AL : /(kobo)\s(ereader|touch)/i.test(tt) ? "Kobo" : new RegExp(YL, "i").test(tt) ? YL : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(tt) || /(kf[a-z]+)( bui|\)).+silk\//i.test(tt) ? "Kindle Fire" : /(Android|ZTE)/i.test(tt) ? new RegExp(Sh).test(tt) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(tt) || /pixel[\daxl ]{1,6}/i.test(tt) && !/pixel c/i.test(tt) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(tt) || /lmy47v/i.test(tt) && !/QTAQZ3/i.test(tt) ? Jh : pL : new RegExp("(pda|Mobile)", "i").test(tt) ? DL : new RegExp(tL, "i").test(tt) && !new RegExp("Tablet pc", "i").test(tt) ? ML : ""
      },
      tR = function(tt, pt) {
        var ht;
        const Lt = JL(tt);
        return Lt === hL || Lt === pL || "Kobo" === Lt || "Kindle Fire" === Lt || Lt === ML ? tL : Lt === fL || Lt === iL || Lt === KL || Lt === BL ? "Console" : Lt === LL ? "Wearable" : Lt ? Sh : "Android" === (null == pt ? void 0 : pt.userAgentDataPlatform) && (null !== (ht = null == pt ? void 0 : pt.maxTouchPoints) && void 0 !== ht ? ht : 0) > 0 ? 600 > Math.min(null !== (Rt = null == pt ? void 0 : pt.screenWidth) && void 0 !== Rt ? Rt : 0, null !== (At = null == pt ? void 0 : pt.screenHeight) && void 0 !== At ? At : 0) / (null !== (bt = null == pt ? void 0 : pt.devicePixelRatio) && void 0 !== bt ? bt : 1) ? Sh : tL : "Desktop";
        var Rt, At, bt
      },
      pR = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      hR = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", pR],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", pR],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", pR],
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
      LR = "[Truncated]",
      RR = "[Unserializable]";

    function AR(tt) {
      let pt = "";
      for (let ht = 0; tt.length > ht; ht++) {
        const Lt = tt.charCodeAt(ht);
        if (55296 > Lt || Lt > 56319) pt += 56320 > Lt || Lt > 57343 ? tt[ht] : "\ufffd";
        else {
          const Lt = tt.charCodeAt(ht + 1);
          56320 > Lt || Lt > 57343 ? pt += "\ufffd" : (pt += tt[ht] + tt[ht + 1], ht++)
        }
      }
      return pt
    }

    function bR(tt, pt) {
      if (!pt) return tt;
      let ht = [];
      try {
        ht = Object.keys(pt)
      } catch (tt) {
        ht = []
      }
      for (const Lt of ht) {
        let ht;
        try {
          ht = pt[Lt]
        } catch (tt) {
          ht = RR
        }
        Object.defineProperty(tt, Lt, {
          value: ht,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return tt
    }
    Date, Date;
    const UR = 3e5;
    var GR = class {
      record(tt) {
        if ("too-large" === tt.kind) return;
        if ("retry-later" !== tt.kind) return void this.reset();
        if (!tt.retryAfterMs) return;
        const pt = this.isOpen(),
          ht = Date.now(),
          Lt = Math.min(tt.retryAfterMs, UR);
        if (!pt) return this._installedAt = ht, void(this._until = ht + Lt);
        this._until = Math.max(this._until, Math.min(ht + Lt, this._installedAt + UR))
      }
      remainingMs() {
        const tt = Date.now();
        if (this._installedAt - 5e3 > tt) return this.reset(), 0;
        const pt = Math.min(UR, Math.max(0, this._until - tt));
        return 0 === pt && this.reset(), pt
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
    const eR = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function kR(tt, pt) {
      return "string" == typeof(ht = tt) && eR.test(ht) ? tt : pt();
      var ht
    }

    function mR(tt, pt) {
      const ht = new Error(pt);
      try {
        Object.defineProperty(ht, "name", {
          value: tt,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (tt) {}
      return ht
    }

    function TR(tt) {
      return tt ? tt.split("#")[0] : tt
    }

    function OR(tt) {
      try {
        return tt()
      } catch (tt) {
        return
      }
    }

    function rR(tt, pt) {
      const ht = setTimeout(tt, pt);
      return null != ht && ht.unref && (null == ht || ht.unref()), ht
    }

    function fR(tt, pt, ht) {
      return KR.apply(this, arguments)
    }

    function KR() {
      return (KR = Hh((function*(tt, pt, ht) {
        let Lt;
        try {
          return yield Promise.race([tt, new Promise(((tt, Rt) => {
            Lt = rR((() => {
              try {
                null == ht || ht(), tt()
              } catch (tt) {
                Rt(tt)
              }
            }), pt)
          }))])
        } finally {
          clearTimeout(Lt)
        }
      }))).apply(this, arguments)
    }

    function iR(tt) {
      return iR = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(tt) {
        return typeof tt
      } : function(tt) {
        return tt && "function" == typeof Symbol && tt.constructor === Symbol && tt !== Symbol.prototype ? "symbol" : typeof tt
      }, iR(tt)
    }

    function qR(tt, pt, ht) {
      return (pt = function(tt) {
        var pt = function(tt) {
          if ("object" != iR(tt) || !tt) return tt;
          var pt = tt[Symbol.toPrimitive];
          if (void 0 !== pt) {
            var ht = pt.call(tt, "string");
            if ("object" != iR(ht)) return ht;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(tt)
        }(tt);
        return "symbol" == iR(pt) ? pt : pt + ""
      }(pt)) in tt ? Object.defineProperty(tt, pt, {
        value: ht,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : tt[pt] = ht, tt
    }

    function oR(tt, pt) {
      var ht = Object.keys(tt);
      if (Object.getOwnPropertySymbols) {
        var Lt = Object.getOwnPropertySymbols(tt);
        pt && (Lt = Lt.filter((function(pt) {
          return Object.getOwnPropertyDescriptor(tt, pt).enumerable
        }))), ht.push.apply(ht, Lt)
      }
      return ht
    }

    function IR(tt) {
      for (var pt = 1; arguments.length > pt; pt++) {
        var ht = null != arguments[pt] ? arguments[pt] : {};
        pt % 2 ? oR(Object(ht), !0).forEach((function(pt) {
          qR(tt, pt, ht[pt])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(tt, Object.getOwnPropertyDescriptors(ht)) : oR(Object(ht)).forEach((function(pt) {
          Object.defineProperty(tt, pt, Object.getOwnPropertyDescriptor(ht, pt))
        }))
      }
      return tt
    }
    let QR, YR, BR, DR;

    function MR(tt) {
      var pt;
      const ht = globalThis._posthogChunkIds,
        Lt = globalThis._debugIds;
      if (!ht && !Lt) return;
      const Rt = ht ? Object.keys(ht) : [],
        At = Lt ? Object.keys(Lt) : [];
      if (DR && CR(ht, Rt, YR) && CR(Lt, At, BR)) return DR;
      YR = ht ? IR({}, ht) : void 0, BR = Lt ? IR({}, Lt) : void 0, DR = {}, null !== (pt = QR) && void 0 !== pt || (QR = {});
      const bt = (pt, ht) => {
        for (const Rt of pt) {
          const pt = ht[Rt];
          if (!pt) continue;
          const At = null == QR ? void 0 : QR[Rt];
          if (At) {
            DR[At] = pt;
            continue
          }
          const bt = tt(Rt);
          for (let tt = bt.length - 1; tt >= 0; tt--) {
            var Lt;
            const ht = null === (Lt = bt[tt]) || void 0 === Lt ? void 0 : Lt.filename;
            if (ht) {
              DR[ht] = pt, QR[Rt] = ht;
              break
            }
          }
        }
      };
      return Lt && bt(At, Lt), ht && bt(Rt, ht), DR
    }

    function CR(tt, pt, ht) {
      return tt && ht ? pt.length === Object.keys(ht).length && pt.every((pt => tt[pt] === ht[pt])) : tt === ht
    }
    var jR = class {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = tt, this.stackParser = pt, this.modifiers = ht
      }
      buildFromUnknown(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ht = pt && pt.mechanism || {
            handled: !0,
            type: "generic"
          },
          Lt = this.buildCoercingContext(ht, pt, 0).apply(tt),
          Rt = this.buildParsingContext(pt),
          At = this.parseStacktrace(Lt, Rt);
        return {
          $exception_list: this.convertToExceptionList(At, ht),
          $exception_level: "error"
        }
      }
      modifyFrames(tt) {
        var pt = this;
        return Hh((function*() {
          for (const ht of tt) ht.stacktrace && ht.stacktrace.frames && Qh(ht.stacktrace.frames) && (ht.stacktrace.frames = yield pt.applyModifiers(ht.stacktrace.frames));
          return tt
        }))()
      }
      coerceFallback(tt) {
        var pt;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (pt = tt.syntheticException) || void 0 === pt ? void 0 : pt.stack,
          synthetic: !0
        }
      }
      parseStacktrace(tt, pt) {
        var ht;
        let Lt, Rt;
        if (null != tt.cause && (Lt = this.parseStacktrace(tt.cause, pt)), "" != tt.stack && null != tt.stack) try {
          Rt = this.applyChunkIds(this.stackParser(tt.stack, tt.synthetic ? pt.skipFirstLines : 0), pt.chunkIdMap)
        } catch (tt) {}
        return IR(IR({}, tt), {}, {
          cause: Lt,
          stack: Rt,
          errors: null === (ht = tt.errors) || void 0 === ht ? void 0 : ht.map((tt => this.parseStacktrace(tt, pt)))
        })
      }
      applyChunkIds(tt, pt) {
        return tt.map((tt => (tt.filename && pt && (tt.chunk_id = pt[tt.filename]), tt)))
      }
      applyCoercers(tt, pt) {
        for (const ht of this.coercers)
          if (ht.match(tt)) return ht.coerce(tt, pt);
        return this.coerceFallback(pt)
      }
      applyModifiers(tt) {
        var pt = this;
        return Hh((function*() {
          let ht = tt;
          for (const tt of pt.modifiers) ht = yield tt(ht);
          return ht
        }))()
      }
      convertToExceptionList(tt, pt) {
        const ht = [],
          Lt = (tt, Rt, At) => {
            var bt;
            const Ut = ht.length,
              Gt = void 0 === Rt ? IR(IR({
                type: "string" == typeof pt.type && pt.type.length > 0 ? pt.type : "generic"
              }, "boolean" == typeof pt.handled ? {
                handled: pt.handled
              } : void 0 === pt.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof pt.synthetic ? pt.synthetic : tt.synthetic,
                exception_id: Ut
              }) : {
                type: "chained",
                source: At,
                synthetic: tt.synthetic,
                exception_id: Ut,
                parent_id: Rt
              },
              et = {
                type: tt.type,
                value: tt.value,
                mechanism: Gt
              };
            tt.stack && (et.stacktrace = {
              type: "raw",
              frames: tt.stack
            }), ht.push(et), tt.cause && Lt(tt.cause, Ut, "cause");
            for (const pt of null !== (bt = tt.errors) && void 0 !== bt ? bt : []) Lt(pt, Ut, "member")
          };
        return Lt(tt), ht
      }
      buildParsingContext(tt) {
        var pt;
        return {
          chunkIdMap: MR(this.stackParser),
          skipFirstLines: null !== (pt = tt.skipFirstLines) && void 0 !== pt ? pt : 1
        }
      }
      getAggregateErrors(tt) {
        try {
          if (nh(tt)) {
            let ht = Object.getPrototypeOf(tt);
            for (let Lt = 0; ht && 100 > Lt; Lt++) {
              var pt;
              const Lt = null === (pt = Object.getOwnPropertyDescriptor(ht, "constructor")) || void 0 === pt ? void 0 : pt.value;
              if ("function" == typeof Lt && "AggregateError" === Lt.name) {
                const pt = tt.errors;
                return Qh(pt) ? pt : void 0
              }
              ht = Object.getPrototypeOf(ht)
            }
          }
        } catch (tt) {}
      }
      buildCoercingContext(tt, pt) {
        var ht = this;
        let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Rt = 0,
          At = 0,
          bt = !1;
        const Ut = new Set,
          Gt = [],
          et = {},
          kt = function(tt, pt) {
            let Lt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const kt = mt(pt, Lt),
              Tt = kt.apply;
            if (kt.apply = pt => {
                Gt.push(tt);
                try {
                  return Tt(pt)
                } finally {
                  Gt.pop()
                }
              }, Lt > 4 || Lt > 0 && -1 !== Gt.indexOf(tt)) return ht.coerceFallback(kt);
            const Ot = "object" == typeof tt && null !== tt || "function" == typeof tt;
            if (0 === Lt && Rt >= 50 || Ot && Ut.has(tt)) return;
            Ot && Ut.add(tt), 0 === Lt && Rt++;
            const rt = ht.getAggregateErrors(tt);
            let ft, Kt;
            bt || (bt = !!rt);
            try {
              if (ft = ht.applyCoercers(tt, kt), !ft) throw et
            } catch (tt) {
              if (tt === et) return void(0 === Lt && Rt--);
              if (!bt) throw tt;
              ft = ht.coerceFallback(kt)
            }
            if (!rt || Rt >= 50) return ft;
            try {
              Kt = rt.length
            } catch (tt) {
              return ft
            }
            if (!Number.isInteger(Kt) || 0 > Kt || Kt > 4294967295) return ft;
            const it = [];
            for (let bt = 0; 50 > Rt && 1e3 > At && Kt > bt; bt++) {
              let Lt;
              At++;
              try {
                Lt = kt.next(rt[bt])
              } catch (tt) {
                Rt++, Lt = ht.coerceFallback(mt(pt + 1))
              }
              Lt && it.push(Lt)
            }
            return IR(IR({}, ft), {}, {
              errors: it
            })
          },
          mt = function(ht) {
            let Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return IR(IR({}, pt), {}, {
              syntheticException: 0 == ht ? pt.syntheticException : void 0,
              mechanism: 0 == ht ? tt : {},
              apply(tt) {
                const pt = kt(tt, ht, Lt + 1);
                if (!pt) throw et;
                return pt
              },
              next: tt => kt(tt, ht + 1)
            })
          },
          Tt = mt(Lt);
        return IR(IR({}, Tt), {}, {
          apply: tt => {
            var pt;
            return null !== (pt = kt(tt, Lt)) && void 0 !== pt ? pt : this.coerceFallback(Tt)
          }
        })
      }
    };
    const lR = /^([a-z][a-z0-9.+-]+):/i,
      XR = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function sR(tt) {
      if (!tt || "<anonymous>" === tt) return !1;
      const pt = lR.exec(tt);
      return !pt || XR.includes(pt[1].toLowerCase())
    }

    function dR(tt, pt, ht, Lt, Rt) {
      const At = {
        platform: tt,
        filename: pt,
        function: "<anonymous>" === ht ? "?" : ht,
        in_app: sR(pt)
      };
      return Mh(Lt) || (At.lineno = Lt), Mh(Rt) || (At.colno = Rt), At
    }
    const WR = (tt, pt) => {
        const ht = -1 !== tt.indexOf("safari-extension"),
          Lt = -1 !== tt.indexOf("safari-web-extension");
        return ht || Lt ? [-1 !== tt.indexOf("@") ? tt.split("@")[0] : "?", ht ? `safari-extension:${pt}` : `safari-web-extension:${pt}`] : [tt, pt]
      },
      uR = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      PR = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      gR = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      FR = (tt, pt) => {
        const ht = uR.exec(tt);
        if (ht) {
          const [, tt, Lt, Rt] = ht;
          return dR(pt, tt, "?", +Lt, +Rt)
        }
        const Lt = PR.exec(tt);
        if (Lt) {
          if (Lt[2] && 0 === Lt[2].indexOf("eval")) {
            const tt = gR.exec(Lt[2]);
            tt && (Lt[2] = tt[1], Lt[3] = tt[2], Lt[4] = tt[3])
          }
          const [tt, ht] = WR(Lt[1] || "?", Lt[2]);
          return dR(pt, ht, tt, Lt[3] ? +Lt[3] : void 0, Lt[4] ? +Lt[4] : void 0)
        }
      },
      nR = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      vR = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      ZR = (tt, pt) => {
        const ht = nR.exec(tt);
        if (ht) {
          if (ht[3] && ht[3].indexOf(" > eval") > -1) {
            const tt = vR.exec(ht[3]);
            tt && (ht[1] = ht[1] || "eval", ht[3] = tt[1], ht[4] = tt[2], ht[5] = "")
          }
          let tt = ht[3],
            Lt = ht[1] || "?";
          return [Lt, tt] = WR(Lt, tt), dR(pt, tt, Lt, ht[4] ? +ht[4] : void 0, ht[5] ? +ht[5] : void 0)
        }
      },
      yR = /\(error: (.*)\)/;

    function NR(tt, pt) {
      return tt.filename === pt.filename && tt.function === pt.function && tt.module === pt.module && tt.lineno === pt.lineno && tt.colno === pt.colno
    }

    function wR(tt) {
      for (let pt = 1; 10 >= pt; pt++) {
        const ht = tt.length - 2 * pt;
        if (0 > ht) break;
        let Lt = !0;
        for (let Rt = 0; pt > Rt; Rt++)
          if (!NR(tt[ht + Rt], tt[ht + pt + Rt])) {
            Lt = !1;
            break
          } if (Lt) {
          for (let Lt = 0; pt > Lt; Lt++) tt[ht + Lt] = tt[ht + pt + Lt];
          return tt.length = ht + pt, {
            start: ht,
            length: pt
          }
        }
      }
    }

    function xR(tt, pt) {
      const ht = pt.start + pt.length,
        Lt = VR(tt, pt);
      Lt && tt.splice(ht + Lt === tt.length ? ht : pt.start, Lt)
    }

    function HR(tt, pt) {
      let ht = pt.start;
      for (; ht > 0 && NR(tt[ht - 1], tt[ht - 1 + pt.length]);) ht--;
      return pt.start - ht
    }

    function VR(tt, pt) {
      const ht = pt.start + pt.length;
      let Lt = ht;
      for (; tt.length > Lt && NR(tt[Lt], tt[Lt - pt.length]);) Lt++;
      return Lt - ht
    }

    function cR(tt, pt) {
      const ht = pt[0];
      let Lt = tt.length - (ht ? HR(tt, ht) : 0);
      for (const Rt of pt) Lt -= VR(tt, Rt);
      return Lt
    }

    function zR(tt, pt, ht) {
      for (let Lt = 0; tt.length > Lt; Lt++) {
        const Rt = tt[(pt + Lt) % tt.length],
          At = tt[(ht + Lt) % tt.length];
        if (Rt !== At) return At > Rt
      }
      return !1
    }
    var aR = class {
        match(tt) {
          return this.isDOMException(tt) || this.isDOMError(tt)
        }
        coerce(tt, pt) {
          const ht = Ch(tt.stack);
          return {
            type: this.getType(tt),
            value: this.getValue(tt),
            stack: ht ? tt.stack : void 0,
            cause: tt.cause ? pt.next(tt.cause) : void 0,
            synthetic: !1
          }
        }
        getType(tt) {
          return this.isDOMError(tt) ? "DOMError" : "DOMException"
        }
        getValue(tt) {
          const pt = tt.name || (this.isDOMError(tt) ? "DOMError" : "DOMException");
          return tt.message ? `${pt}: ${tt.message}` : pt
        }
        isDOMException(tt) {
          return Fh(tt, "DOMException")
        }
        isDOMError(tt) {
          return Fh(tt, "DOMError")
        }
      },
      ER = class {
        match(tt) {
          return nh(tt)
        }
        coerce(tt, pt) {
          var ht;
          const Lt = this.getStack(tt),
            Rt = void 0 === Lt ? null === (ht = pt.syntheticException) || void 0 === ht ? void 0 : ht.stack : void 0,
            At = !!Rt;
          return {
            type: this.getType(tt),
            value: this.getMessage(tt, pt),
            stack: null != Lt ? Lt : Rt,
            cause: tt.cause ? pt.next(tt.cause) : void 0,
            synthetic: At
          }
        }
        getType(tt) {
          return tt.name || tt.constructor.name
        }
        getMessage(tt, pt) {
          const ht = tt.message;
          return String(ht.error && "string" == typeof ht.error.message ? ht.error.message : ht)
        }
        getStack(tt) {
          try {
            const pt = tt.stacktrace;
            if ("string" == typeof pt && pt.length > 0) return pt;
            const ht = tt.stack;
            return "string" == typeof ht && ht.length > 0 ? ht : void 0
          } catch (tt) {
            return
          }
        }
      },
      SR = class {
        match(tt) {
          return !!Fh(tt, "ErrorEvent") && (null != tt.error || this._hasUsableMessage(tt))
        }
        coerce(tt, pt) {
          var ht;
          if (null != tt.error) return pt.apply(tt.error);
          const Lt = pt.apply(tt.message);
          return IR(IR({}, Lt), {}, {
            stack: null !== (ht = this._buildLocationStack(tt)) && void 0 !== ht ? ht : Lt.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(tt) {
          return Ch(tt.message) && tt.message.length > 0
        }
        _buildLocationStack(tt) {
          var pt, ht;
          const Lt = tt,
            Rt = null !== (pt = Lt.lineno) && void 0 !== pt ? pt : 0,
            At = null !== (ht = Lt.colno) && void 0 !== ht ? ht : 0;
          if (Ch(Lt.filename) && 0 !== Lt.filename.length && 0 !== Rt) return `Error\n    at ${Lt.filename}:${Rt}:${At}`
        }
      };
    const JR = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var tA = class {
      match(tt) {
        return "string" == typeof tt
      }
      coerce(tt, pt) {
        var ht;
        const [Lt, Rt] = this.getInfos(tt);
        return {
          type: null != Lt ? Lt : "Error",
          value: null != Rt ? Rt : tt,
          stack: null === (ht = pt.syntheticException) || void 0 === ht ? void 0 : ht.stack,
          synthetic: !0
        }
      }
      getInfos(tt) {
        let pt = "Error",
          ht = tt;
        const Lt = tt.match(JR);
        return Lt && (pt = Lt[1], ht = Lt[2]), [pt, ht]
      }
    };
    const pA = ["fatal", "error", "warning", "log", "info", "debug"];

    function hA(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const ht = Object.keys(tt);
      if (ht.sort(), !ht.length) return "[object has no keys]";
      for (let Lt = ht.length; Lt > 0; Lt--) {
        const tt = ht.slice(0, Lt).join(", ");
        if (pt >= tt.length) return Lt === ht.length ? tt : tt.length > pt ? `${tt.slice(0,pt)}...` : tt
      }
      return ""
    }
    var LA = class {
        match(tt) {
          return "object" == typeof tt && null !== tt
        }
        coerce(tt, pt) {
          var ht, Lt;
          const Rt = this.getErrorPropertyFromObject(tt);
          return Rt ? pt.apply(Rt) : {
            type: this.getType(tt),
            value: this.getValue(tt),
            stack: null !== (ht = this.getStack(tt)) && void 0 !== ht ? ht : null === (Lt = pt.syntheticException) || void 0 === Lt ? void 0 : Lt.stack,
            level: this.isSeverityLevel(tt.level) ? tt.level : "error",
            synthetic: !0
          }
        }
        getType(tt) {
          if (vh(tt)) return tt.constructor.name;
          const pt = "name" in tt ? tt.name : void 0;
          return Ch(pt) && !jh(pt) ? pt : "Error"
        }
        getValue(tt) {
          if ("name" in tt && "string" == typeof tt.name) {
            let pt = `'${tt.name}' captured as exception`;
            return "message" in tt && "string" == typeof tt.message && (pt += ` with message: '${tt.message}'`), pt
          }
          if ("message" in tt && "string" == typeof tt.message) return tt.message;
          const pt = this.getObjectClassName(tt);
          return `${pt&&"Object"!==pt?`'${pt}'`:"Object"} captured as exception with keys: ${hA(tt)}`
        }
        isSeverityLevel(tt) {
          return Ch(tt) && !jh(tt) && pA.indexOf(tt) >= 0
        }
        getStack(tt) {
          try {
            return Ch(tt.stacktrace) && tt.stacktrace.length > 0 ? tt.stacktrace : Ch(tt.stack) && tt.stack.length > 0 ? tt.stack : void 0
          } catch (tt) {
            return
          }
        }
        getErrorPropertyFromObject(tt) {
          for (const pt in tt)
            if ({}.hasOwnProperty.call(tt, pt)) {
              const ht = tt[pt];
              if (nh(ht)) return ht
            }
        }
        getObjectClassName(tt) {
          try {
            const pt = Object.getPrototypeOf(tt);
            return pt ? pt.constructor.name : void 0
          } catch (tt) {
            return
          }
        }
      },
      RA = class {
        match(tt) {
          return vh(tt)
        }
        coerce(tt, pt) {
          var ht;
          const Lt = tt.constructor.name;
          return {
            type: Lt,
            value: `${Lt} captured as exception with keys: ${hA(tt)}`,
            stack: null === (ht = pt.syntheticException) || void 0 === ht ? void 0 : ht.stack,
            synthetic: !0
          }
        }
      },
      AA = class {
        match(tt) {
          return gh(tt)
        }
        coerce(tt, pt) {
          var ht;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(tt)}`,
            stack: null === (ht = pt.syntheticException) || void 0 === ht ? void 0 : ht.stack,
            synthetic: !0
          }
        }
      },
      bA = class {
        match(tt) {
          return Fh(tt, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(tt)
        }
        isCustomEventWrappingRejection(tt) {
          if (!vh(tt)) return !1;
          try {
            const pt = tt.detail;
            return null != pt && "object" == typeof pt && "reason" in pt
          } catch (tt) {
            return !1
          }
        }
        coerce(tt, pt) {
          var ht;
          const Lt = this.getUnhandledRejectionReason(tt);
          return gh(Lt) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(Lt)}`,
            stack: null === (ht = pt.syntheticException) || void 0 === ht ? void 0 : ht.stack,
            synthetic: !0
          } : pt.apply(Lt)
        }
        getUnhandledRejectionReason(tt) {
          try {
            if ("reason" in tt) return tt.reason;
            if ("detail" in tt && null != tt.detail && "object" == typeof tt.detail && "reason" in tt.detail) return tt.detail.reason
          } catch (tt) {}
          return tt
        }
      };
    const UA = "$message",
      GA = "$timestamp",
      eA = new Set([UA, GA]),
      kA = {
        enabled: !0,
        max_bytes: 32768
      };

    function mA(tt) {
      var pt;
      return tt ? {
        enabled: null !== (pt = tt.enabled) && void 0 !== pt ? pt : kA.enabled,
        max_bytes: OA(tt.max_bytes, kA.max_bytes)
      } : IR({}, kA)
    }
    var TA = class {
      constructor(tt) {
        this._entries = [], this._totalBytes = 0, this._config = mA(tt)
      }
      setConfig(tt) {
        this._config = mA(tt), this._trimToMaxBytes()
      }
      add(tt) {
        const pt = function(tt) {
          let pt;
          try {
            pt = ih(tt)
          } catch (tt) {
            return
          }
          try {
            const tt = JSON.parse(pt);
            if (!Bh(tt)) return;
            const ht = tt,
              Lt = ht[UA],
              Rt = ht[GA];
            if (!Ch(Lt) || 0 === Lt.trim().length) return;
            if (!Ch(Rt) && !sh(Rt)) return;
            return {
              step: ht,
              json: pt
            }
          } catch (tt) {
            return
          }
        }(tt);
        if (!pt) return;
        const ht = function(tt) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(tt).length;
          const pt = encodeURIComponent(tt);
          let ht = 0;
          for (let Lt = 0; pt.length > Lt; Lt++) "%" === pt[Lt] ? (ht += 1, Lt += 2) : ht += 1;
          return ht
        }(pt.json);
        ht > this._config.max_bytes || (this._entries.push({
          step: pt.step,
          bytes: ht
        }), this._totalBytes += ht, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((tt => tt.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const tt = this._entries.shift();
          tt && (this._totalBytes -= tt.bytes)
        }
      }
    };

    function OA(tt, pt) {
      if (!sh(tt) || 1 / 0 === tt || -1 / 0 === tt) return pt;
      const ht = Math.floor(tt);
      return 0 > ht ? pt : ht
    }
    const rA = tt => {
      if ("string" != typeof tt) return tt;
      try {
        return JSON.parse(tt)
      } catch (Rt) {
        return tt
      }
    };

    function fA(tt) {
      return "string" == typeof tt || tt
    }

    function KA(tt) {
      return "string" == typeof tt ? tt : void 0
    }
    const iA = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      qA = "NativeGzipValidationError",
      oA = tt => tt.length >= 2 && 31 === tt[0] && 139 === tt[1],
      IA = (tt, pt) => tt === mh.GZipJS || pt === mh.GZipJS || "gzip" === pt,
      QA = tt => !(!tt || "object" != typeof tt) && "NotReadableError" === ("name" in tt ? String(tt.name) : "");
    let YA;
    const BA = tt => {
        throw mR(qA, `Native gzip produced invalid output: ${tt}`)
      },
      DA = (MA = Hh((function*(tt, pt) {
        18 > tt.size && BA("too-short");
        const ht = new Uint8Array(yield tt.slice(0, 10).arrayBuffer());
        oA(ht) && 8 === ht[2] || BA("invalid-header");
        const Lt = new DataView(yield tt.slice(tt.size - 8).arrayBuffer());
        Lt.getUint32(0, !0) !== (tt => {
          const pt = (() => {
            if (YA) return YA;
            YA = [];
            for (let tt = 0; 256 > tt; tt++) {
              let pt = tt;
              for (let tt = 0; 8 > tt; tt++) pt = 1 & pt ? 3988292384 ^ pt >>> 1 : pt >>> 1;
              YA[tt] = pt >>> 0
            }
            return YA
          })();
          let ht = 4294967295;
          for (let Lt = 0; tt.length > Lt; Lt++) ht = pt[255 & (ht ^ tt[Lt])] ^ ht >>> 8;
          return (4294967295 ^ ht) >>> 0
        })(pt) && BA("invalid-crc");
        const Rt = pt.length >>> 0;
        Lt.getUint32(4, !0) !== Rt && BA("invalid-size")
      })), function(tt, pt) {
        return MA.apply(this, arguments)
      });
    var MA;

    function CA() {
      return CA = Hh((function*(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          ht = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const pt = (new TextEncoder).encode(tt),
            ht = new globalThis.CompressionStream("gzip"),
            Rt = ht.writable.getWriter(),
            At = Rt.write(pt).then((() => Rt.close())).catch((Lt = Hh((function*(tt) {
              try {
                yield Rt.abort(tt)
              } catch (tt) {}
              throw tt
            })), function(tt) {
              return Lt.apply(this, arguments)
            })),
            bt = new Response(ht.readable).blob(),
            [Ut] = yield Promise.all([bt, At]);
          return yield DA(Ut, pt), Ut
        } catch (tt) {
          if (null == ht ? void 0 : ht.rethrow) throw tt;
          return pt && console.error("Failed to gzip compress data", tt), null
        }
        var Lt
      })), CA.apply(this, arguments)
    }

    function jA(tt, pt) {
      if (null == tt) return {};
      var ht, Lt, Rt = function(tt, pt) {
        if (null == tt) return {};
        var ht = {};
        for (var Lt in tt)
          if ({}.hasOwnProperty.call(tt, Lt)) {
            if (pt.includes(Lt)) continue;
            ht[Lt] = tt[Lt]
          } return ht
      }(tt, pt);
      if (Object.getOwnPropertySymbols) {
        var At = Object.getOwnPropertySymbols(tt);
        for (Lt = 0; At.length > Lt; Lt++) pt.includes(ht = At[Lt]) || {}.propertyIsEnumerable.call(tt, ht) && (Rt[ht] = tt[ht])
      }
      return Rt
    }
    const lA = "[redacted]",
      XA = /^[A-Za-z0-9+/\n\r]+=*$/,
      sA = /^[A-Za-z0-9_-]+={0,2}$/,
      dA = /[-_]/,
      WA = /^data:[^,\s]*;base64,/i,
      uA = /^[A-Za-z0-9+/_-]+={0,2}$/,
      PA = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      gA = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      FA = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      nA = /[\s<>"]/,
      vA = new RegExp(FA.source, "i"),
      ZA = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      yA = new RegExp(`^${ZA.source}`, "i"),
      NA = new RegExp(ZA.source, "gi"),
      wA = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      xA = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      HA = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      VA = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      cA = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      zA = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      aA = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      EA = /\b\d(?:[ ./-]?\d){12,}\b/g,
      SA = /\d+/g,
      JA = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      tb = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function pb(tt) {
      return function(tt) {
        return gA.test(tt)
      }(tt) || wA.test(tt) || xA.test(tt)
    }

    function hb(tt) {
      return tt.split("&", 129).length > 128
    }

    function Lb(tt, pt, ht) {
      return pb(tt) || pt.includes(";") && function(tt) {
        return tt.split(";").some((tt => pb(tt.split("=", 1)[0])))
      }(pt) ? lA : vA.test(pt) ? ht ? eb(pt, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : lA : pt
    }

    function Rb(tt, pt) {
      const ht = new URLSearchParams;
      let Lt = !1,
        Rt = !1;
      for (const [At, bt] of new URLSearchParams(tt)) {
        const tt = kb(At),
          Ut = kb(bt);
        Lt || (Lt = tt !== At || Ut !== bt);
        const Gt = Lb(tt, Ut, pt);
        Lt || (Lt = Gt !== Ut), Rt = pb(tt) || Gt !== Ut, ht.append(tt, Gt)
      }
      return {
        changed: Lt,
        lastFieldSensitive: Rt,
        serialized: ht.toString()
      }
    }

    function Ab(tt, pt) {
      if (!tt.includes("=")) return {
        value: bb(tt, pt),
        lastFieldSensitive: !1
      };
      const ht = Rb(tt, pt);
      return {
        value: ht.changed ? ht.serialized : tt,
        lastFieldSensitive: ht.lastFieldSensitive
      }
    }

    function bb(tt, pt) {
      return pt ? eb(tt, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : vA.test(tt) ? lA : tt
    }

    function Ub(tt, pt, ht) {
      return "#" === tt ? !pt.fragment && (pt.fragment = !0) : "?" === tt && (pt.fragment ? "=" !== ht && !pt.fragmentQuery && (pt.fragmentQuery = !0) : !pt.query && (pt.query = !0))
    }

    function Gb(tt, pt) {
      var ht;
      if (tt.length > 8192 && yA.test(tt)) return lA;
      const {
        address: Lt,
        suffix: Rt
      } = pt.stripPunctuation ? function(tt) {
        let pt = tt.length;
        for (; pt > 0 && ".,;:!?)]}'".includes(tt[pt - 1]);) pt--;
        return {
          address: tt.slice(0, pt),
          suffix: tt.slice(pt)
        }
      }(tt) : {
        address: tt,
        suffix: ""
      };
      let At;
      try {
        At = new URL(Lt)
      } catch (tt) {
        return lA + Rt
      }
      const bt = At.search.slice(1),
        Ut = "" !== At.hash,
        Gt = function(tt) {
          const pt = tt.slice(1),
            ht = pt.indexOf("?");
          return 0 > ht ? {
            head: pt,
            tail: null
          } : {
            head: pt.slice(0, ht),
            tail: pt.slice(ht + 1)
          }
        }(At.hash);
      if (hb(bt) || hb(Gt.head) || hb(null !== (ht = Gt.tail) && void 0 !== ht ? ht : "")) return lA + Rt;
      let et = !1;
      (At.username || At.password) && (At.username = lA, At.password = "", et = !0);
      const kt = Rb(bt, pt.allowNestedUrls);
      kt.changed && (At.search = kt.serialized, et = !0);
      const mt = Ab(Gt.head, pt.allowNestedUrls),
        Tt = null === Gt.tail ? null : (Ot = Gt.tail, mt.lastFieldSensitive ? {
          value: "" === Ot ? "" : lA,
          lastFieldSensitive: !0
        } : Ab(Ot, pt.allowNestedUrls));
      var Ot;
      const rt = null === Tt ? mt.value : `${mt.value}?${Tt.value}`;
      rt !== At.hash.slice(1) && (At.hash = rt, et = !0);
      const ft = Ut ? null != Tt ? Tt : mt : kt;
      return (et ? kb(At.toString()) : Lt) + (ft.lastFieldSensitive ? "" : Rt)
    }

    function eb(tt, pt) {
      return tt.replace(FA, (ht => function(tt, pt) {
        const ht = function(tt) {
          if (!tt.includes("://")) return [];
          const pt = [...tt.matchAll(NA)].map((tt => tt.index)),
            ht = [],
            Lt = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Rt = 0,
            At = !1,
            bt = "";
          for (let Ut = 0; tt.length > Ut && pt.length > Rt; Ut++) {
            pt[Rt] === Ut && (Ut > 0 && "=" !== bt && ht.push(Ut), Rt++);
            const Gt = tt[Ut];
            Ub(Gt, Lt, bt) ? (bt = Gt, At = !0) : At && "=&".includes(Gt) && (bt = Gt)
          }
          return ht
        }(tt);
        if (0 === ht.length) return Gb(tt, pt);
        let Lt = "",
          Rt = 0;
        for (const At of ht) Lt += Gb(tt.slice(Rt, At), IR(IR({}, pt), {}, {
          stripPunctuation: !1
        })), Rt = At;
        return Lt + Gb(tt.slice(Rt), pt)
      }(ht, IR(IR({}, pt), {}, {
        stripPunctuation: pt.stripPunctuation && ht.length !== tt.length
      }))))
    }

    function kb(tt) {
      return tt.replace(PA, lA)
    }

    function mb(tt) {
      let pt = 0,
        ht = !1;
      for (let Lt = tt.length - 1; Lt >= 0; Lt--) {
        let Rt = tt.charCodeAt(Lt) - 48;
        if (0 > Rt || Rt > 9) return !1;
        ht && (Rt *= 2, Rt > 9 && (Rt -= 9)), pt += Rt, ht = !ht
      }
      return pt % 10 == 0
    }

    function Tb(tt) {
      const pt = [];
      for (let At = SA.exec(tt); null !== At; At = SA.exec(tt)) pt.push({
        digits: At[0],
        start: At.index,
        end: At.index + At[0].length
      });
      let ht = "",
        Lt = 0,
        Rt = 0;
      for (; pt.length > Rt;) {
        let At = "",
          bt = -1;
        for (let tt = Rt; pt.length > tt && (At += pt[tt].digits, 19 >= At.length); tt++) At.length >= 13 && mb(At) && (bt = tt);
        0 > bt ? Rt++ : (ht += tt.slice(Lt, pt[Rt].start) + lA, Lt = pt[bt].end, Rt = bt + 1)
      }
      return ht + tt.slice(Lt)
    }
    const Ob = {}.propertyIsEnumerable;

    function rb(tt, pt) {
      try {
        return ib(tt, pt, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (tt) {
        return []
      }
    }

    function fb(tt, pt, ht, Lt) {
      if (0 >= ht.remainingNodes) return {
        stringValue: LR
      };
      if (ht.remainingNodes--, Wh(tt)) return {
        boolValue: tt
      };
      if ("bigint" == typeof tt) return function(tt, pt) {
        const ht = tt.toString(),
          Lt = BigInt("9223372036854775808");
        return tt >= Lt || -Lt > tt ? (null == pt || pt.debug(`Attribute ${ht} is outside the int64 range; encoding it as a string`), {
          stringValue: ht
        }) : {
          intValue: ht
        }
      }(tt, pt);
      if ("number" == typeof tt) {
        if (!Number.isFinite(tt)) return {
          stringValue: String(tt)
        };
        if (Number.isInteger(tt)) {
          if (Number.isSafeInteger(tt)) return {
            intValue: String(tt)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(tt)
          };
          const ht = BigInt(tt).toString();
          return tt >= 0x8000000000000000 || -0x8000000000000000 > tt ? (null == pt || pt.debug(`Attribute ${ht} is outside the int64 range; encoding it as a string`), {
            stringValue: ht
          }) : {
            intValue: ht
          }
        }
        return {
          doubleValue: tt
        }
      }
      if ("string" == typeof tt) return {
        stringValue: AR(tt)
      };
      if ("function" == typeof tt) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof tt) return {
        stringValue: String(tt)
      };
      if ("object" == typeof tt && null !== tt) {
        if (ht.ancestors.has(tt)) return {
          stringValue: "[Circular]"
        };
        if (Lt >= 20) return {
          stringValue: LR
        };
        if (tt instanceof Date) {
          const pt = tt.getTime(),
            ht = Number.isFinite(pt) ? tt.toISOString() : String(tt);
          return {
            stringValue: "string" == typeof ht ? AR(ht) : String(ht)
          }
        }
        ht.ancestors.add(tt);
        try {
          try {
            const Rt = tt.toJSON;
            if ("function" == typeof Rt) return fb(Rt.call(tt), pt, ht, Lt + 1)
          } catch (tt) {}
          return Qh(tt) ? {
            arrayValue: {
              values: Kb(tt, pt, ht, Lt + 1)
            }
          } : {
            kvlistValue: {
              values: ib(tt, pt, ht, Lt + 1)
            }
          }
        } finally {
          ht.ancestors.delete(tt)
        }
      }
      return {
        stringValue: AR(String(tt))
      }
    }

    function Kb(tt, pt, ht, Lt) {
      const Rt = [],
        At = Math.min(tt.length, 1e3);
      let bt = 0;
      for (; At > bt && ht.remainingNodes > 0; bt++) try {
        const At = bt in tt ? tt[bt] : void 0;
        if (Xh(At)) continue;
        Rt.push(fb(At, pt, ht, Lt))
      } catch (tt) {
        Rt.push({
          stringValue: RR
        })
      }
      return tt.length > bt && Rt.push({
        stringValue: LR
      }), Rt
    }

    function ib(tt, pt, ht, Lt) {
      const Rt = [];
      for (const At in tt)
        if (Ob.call(tt, At)) {
          if (!At) {
            null == pt || pt.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Rt.length >= 1e3 || 0 >= ht.remainingNodes) {
            null == pt || pt.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const bt = tt[At];
            if (lh(bt) || Mh(bt)) continue;
            Rt.push({
              key: AR(At),
              value: fb(bt, pt, ht, Lt)
            })
          } catch (tt) {
            Rt.push({
              key: AR(At),
              value: {
                stringValue: RR
              }
            })
          }
        } return Rt
    }

    function qb(tt, pt, ht) {
      return IR(IR(IR(IR({}, bR({}, tt.resourceAttributes)), {}, {
        "service.name": tt.serviceName || "unknown_service"
      }, tt.environment && {
        "deployment.environment": tt.environment
      }), tt.serviceVersion && {
        "service.version": tt.serviceVersion
      }), {}, {
        "telemetry.sdk.name": pt,
        "telemetry.sdk.version": ht
      })
    }
    const ob = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function Ib(tt, pt) {
      const ht = bR({}, tt),
        Lt = {};
      for (const Rt of ob)({}).hasOwnProperty.call(ht, Rt) && (Lt[Rt] = ht[Rt], delete ht[Rt]);
      return [...rb(ht, pt), ...rb(Lt, pt)]
    }
    const Qb = {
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
      Yb = {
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
      Bb = Yb.info;

    function Db(tt) {
      try {
        return AR(String(tt))
      } catch (tt) {
        return RR
      }
    }

    function Mb(tt, pt, ht, Lt) {
      const Rt = tt.level || "info",
        {
          text: At,
          number: bt
        } = Yb[Rt] || Bb,
        Ut = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(tt) + "000000"
        }(sh(Lt) ? Lt : void 0),
        Gt = {};
      pt.distinctId && (Gt.posthogDistinctId = pt.distinctId), pt.sessionId && (Gt.sessionId = pt.sessionId), pt.windowId && (Gt["window.id"] = pt.windowId), Xh(pt.sessionStartTimestamp) || (Gt.sessionStartTimestamp = String(pt.sessionStartTimestamp)), Xh(pt.lastActivityTimestamp) || (Gt.lastActivityTimestamp = String(pt.lastActivityTimestamp)), pt.currentUrl && (Gt["url.full"] = pt.currentUrl), pt.screenName && (Gt["screen.name"] = pt.screenName), pt.appState && (Gt["app.state"] = pt.appState), pt.activeFeatureFlags && pt.activeFeatureFlags.length > 0 && (Gt.feature_flags = pt.activeFeatureFlags);
      const et = IR({}, Gt),
        kt = tt.attributes;
      if (kt) {
        let tt = [];
        try {
          tt = Object.keys(kt)
        } catch (pt) {
          tt = []
        }
        for (const ht of tt) {
          let tt;
          try {
            tt = kt[ht]
          } catch (pt) {
            tt = RR
          }
          Object.defineProperty(et, ht, {
            value: tt,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const mt = {
        timeUnixNano: Ut,
        observedTimeUnixNano: Ut,
        severityNumber: bt,
        severityText: At,
        body: {
          stringValue: Db(tt.body)
        },
        attributes: rb(et, ht)
      };
      return tt.trace_id && (mt.traceId = tt.trace_id), tt.span_id && (mt.spanId = tt.span_id), Mh(tt.trace_flags) || (mt.flags = tt.trace_flags), mt
    }

    function Cb(tt, pt, ht) {
      return qb(tt, pt, ht)
    }

    function jb(tt, pt, ht, Lt) {
      return {
        resourceLogs: [{
          resource: {
            attributes: Ib(pt)
          },
          scopeLogs: [{
            scope: {
              name: ht,
              version: Lt
            },
            logRecords: tt
          }]
        }]
      }
    }
    var lb = class {
      constructor(tt) {
        this._onFire = tt, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(tt) {
        this.clear(), this._firesAt = Date.now() + tt, this._timer = rR((() => {
          this._timer = void 0, this._onFire()
        }), tt)
      }
      armNoEarlierThan(tt) {
        this._timer && Date.now() + tt <= this._firesAt || this.arm(tt)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function Xb() {
      return .75 + .5 * Math.random()
    }

    function sb(tt, pt, ht, Lt) {
      const Rt = Math.min(Math.max(0, pt - 1), 6),
        At = tt * Math.pow(2, Rt);
      return Math.round((void 0 === Lt ? At : Math.min(At, Math.max(Lt, tt))) * ht)
    }
    var db = class {
      constructor(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          bt = arguments.length > 6 ? arguments[6] : void 0;
        var Ut;
        this._instance = tt, this._config = pt, this._logger = ht, this._getContext = Lt, this._onReady = Rt, this._waitForStoragePersist = At, this._scopeName = bt, this._flushTimer = new lb((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new GR, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = pt.maxBufferSize, this._maxQueueSize = Math.max(null !== (Ut = pt.maxQueueSize) && void 0 !== Ut ? Ut : pt.maxBufferSize, pt.maxBufferSize), this._flushIntervalMs = pt.flushIntervalMs, this._maxBatchRecordsPerPost = pt.maxBatchRecordsPerPost, this._rateCapWindowMs = pt.rateCapWindowMs, this._maxLogsPerInterval = pt.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(kh.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(tt, pt) {
        var ht;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == tt ? void 0 : tt.body)) return;
        const Lt = this._runBeforeSend(tt);
        if (null === Lt) return;
        if (!Lt.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Rt = {
          record: Mb(Lt, null !== (ht = null == pt ? void 0 : pt.context) && void 0 !== ht ? ht : this._getContext(), this._logger, null == pt ? void 0 : pt.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Rt)))
      }
      _runBeforeSend(tt) {
        const pt = this._config.beforeSend;
        if (!pt) return tt;
        const ht = Qh(pt) ? pt : [pt];
        let Lt = tt;
        for (const Rt of ht) try {
          const tt = Rt(Lt);
          if (!tt) return this._logger.info("Log was rejected in beforeSend function"), null;
          Lt = tt
        } catch (tt) {
          return this._logger.error("Error in beforeSend function for log:", tt), null
        }
        return Lt
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const tt = Date.now(),
          pt = tt - this._intervalWindowStart;
        return this._rateCapWindowMs > pt && pt >= 0 || (this._intervalWindowStart = tt, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var tt = this;
        return Hh((function*() {
          if (!tt._instance.isDisabled) return tt._flushPromise || (tt._flushPromise = tt._flushInner().finally((() => {
            tt._flushPromise = null
          }))), tt._flushPromise
        }))()
      }
      _flushInner() {
        var tt = this;
        return Hh((function*() {
          var pt;
          tt._flushTimer.clear();
          let ht = null !== (pt = tt._instance.getPersistedProperty(kh.LogsQueue)) && void 0 !== pt ? pt : [];
          if (0 === ht.length) return;
          const Lt = ht.length;
          let Rt = 0;
          for (; ht.length > 0 && Lt > Rt;) {
            var At, bt;
            const pt = tt._queueGeneration;
            tt._evictedSinceAdvance = 0;
            const Lt = Math.min(ht.length, tt._maxBatchRecordsPerPost),
              Ut = ht.slice(0, Lt),
              Gt = jb(Ut.map((tt => tt.record)), tt._buildResourceAttributes(), null !== (At = tt._scopeName) && void 0 !== At ? At : tt._instance.getLibraryId(), tt._instance.getLibraryVersion()),
              et = yield tt._instance._sendLogsBatch(Gt);
            if (tt._queueGeneration !== pt) return;
            if ("too-large" === et.kind && Ut.length > 1) tt._maxBatchRecordsPerPost = Math.max(1, Math.floor(Ut.length / 2)), tt._logger.warn(`Logs batch of size ${Ut.length} was too large for the ingestion endpoint, reducing batch size to ${tt._maxBatchRecordsPerPost}`);
            else {
              if (tt._retryAfter.record(et), tt._flushTimer.pending && tt._flushTimer.arm(Math.max(tt._flushIntervalMs, tt._retryAfter.remainingMs())), "retry-later" === et.kind) throw et.error;
              if ("too-large" === et.kind ? tt._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === et.kind && tt._config.maxBatchRecordsPerPost > tt._maxBatchRecordsPerPost && (tt._maxBatchRecordsPerPost = Math.min(tt._config.maxBatchRecordsPerPost, tt._maxBatchRecordsPerPost + 1)), yield tt._persistQueueAdvance(Ut.length), ht = null !== (bt = tt._instance.getPersistedProperty(kh.LogsQueue)) && void 0 !== bt ? bt : [], Rt += Ut.length, "fatal" === et.kind) throw et.error
            }
          }
        }))()
      }
      _persistQueueAdvance(tt) {
        var pt = this;
        return Hh((function*() {
          var ht;
          const Lt = Math.max(0, tt - pt._evictedSinceAdvance),
            Rt = null !== (ht = pt._instance.getPersistedProperty(kh.LogsQueue)) && void 0 !== ht ? ht : [];
          pt._instance.setPersistedProperty(kh.LogsQueue, Rt.slice(Lt)), yield pt._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return Cb(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(tt) {
        var pt;
        if (this._instance.optedOut) return;
        const ht = null !== (pt = this._instance.getPersistedProperty(kh.LogsQueue)) && void 0 !== pt ? pt : [];
        this._maxQueueSize > ht.length || (ht.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), ht.push(tt), this._instance.setPersistedProperty(kh.LogsQueue, ht), this._maxBufferSize > ht.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(sb(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const tt = this._instance.getPersistedProperty(kh.LogsQueue);
        return !!tt && tt.length > 0
      }
      shutdown(tt) {
        var pt = this;
        return Hh((function*() {
          pt._flushTimer.clear();
          const ht = pt.flush().catch((() => {}));
          void 0 !== tt ? yield fR(ht, tt): yield ht
        }))()
      }
      flushWithTimeout(tt) {
        var pt = this;
        return Hh((function*() {
          const ht = pt.flush();
          yield fR(ht, tt, (() => {
            ht.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (tt => {
          this._consecutiveFlushFailures++, this._flushJitter = Xb(), this._logger.error("PostHog logs flush failed:", tt)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const Wb = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function ub(tt) {
      return String(tt) + "000000"
    }

    function Pb(tt, pt, ht, Lt) {
      let Rt = "";
      return Lt && (Rt = Object.keys(Lt).sort().map((tt => `${JSON.stringify(tt)}:${JSON.stringify(Lt[tt])}`)).join(",")), `${tt}\0${pt}\0${null!=ht?ht:""}\0${Rt}`
    }
    var gb = class {
      constructor(tt, pt, ht) {
        this._instance = tt, this._config = pt, this._logger = ht, this._series = new Map, this._flushTimer = new lb((() => this.flush().catch((tt => {
          this._logger.error("Metrics flush failed:", tt)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new GR, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: tt,
          type: "count",
          value: pt,
          unit: null == ht ? void 0 : ht.unit,
          attributes: null == ht ? void 0 : ht.attributes
        })
      }
      gauge(tt, pt, ht) {
        this._capture({
          name: tt,
          type: "gauge",
          value: pt,
          unit: null == ht ? void 0 : ht.unit,
          attributes: null == ht ? void 0 : ht.attributes
        })
      }
      histogram(tt, pt, ht) {
        this._capture({
          name: tt,
          type: "histogram",
          value: pt,
          unit: null == ht ? void 0 : ht.unit,
          attributes: null == ht ? void 0 : ht.attributes
        })
      }
      flush() {
        var tt = this;
        const pt = this._flushPromise,
          ht = function() {
            var ht = Hh((function*() {
              pt && (yield pt.catch((() => {}))), yield tt._doFlush()
            }));
            return function() {
              return ht.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === ht && (this._flushPromise = null)
          }));
        return this._flushPromise = ht, ht
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const tt = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(tt)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(tt) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const pt = this._runBeforeSend(tt);
        if (null === pt) return;
        if (!pt.name || "string" != typeof pt.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof pt.value || !Number.isFinite(pt.value)) return void this._logger.warn(`Dropping metric '${pt.name}': value must be a finite number`);
        if ("count" === pt.type && 0 > pt.value) return void this._logger.warn(`Dropping count '${pt.name}': counters are monotonic, value must be >= 0`);
        let ht, Lt;
        try {
          ht = pt.attributes ? IR({}, pt.attributes) : void 0, Lt = Pb(pt.type, pt.name, pt.unit, ht)
        } catch (tt) {
          return void this._logger.warn(`Dropping metric '${pt.name}': attributes could not be serialized`, tt)
        }
        let Rt = this._series.get(Lt);
        if (!Rt) {
          if (!this._admitNewSeries()) return;
          Rt = {
            name: pt.name,
            type: pt.type,
            unit: pt.unit,
            attributes: ht,
            windowStartMs: Date.now()
          }, this._series.set(Lt, Rt)
        }
        const At = this._typeByName.get(pt.name);
        void 0 === At ? this._typeByName.set(pt.name, pt.type) : At === pt.type || this._typeCollisionWarned.has(pt.name) || (this._typeCollisionWarned.add(pt.name), this._logger.warn(`Metric name '${pt.name}' is already used as a ${At}; recording it as a ${pt.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Rt, pt.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(tt, pt) {
        switch (tt.type) {
          case "count":
            var ht;
            tt.total = (null !== (ht = tt.total) && void 0 !== ht ? ht : 0) + pt;
            break;
          case "gauge":
            tt.last = pt;
            break;
          case "histogram": {
            tt.hist || (tt.hist = {
              count: 0,
              sum: 0,
              min: pt,
              max: pt,
              bucketCounts: new Array(Wb.length + 1).fill(0)
            });
            const ht = tt.hist;
            ht.count += 1, ht.sum += pt, ht.min = Math.min(ht.min, pt), ht.max = Math.max(ht.max, pt), ht.bucketCounts[function(tt, pt) {
              for (let ht = 0; pt.length > ht; ht++)
                if (pt[ht] >= tt) return ht;
              return pt.length
            }(pt, Wb)] += 1;
            break
          }
        }
      }
      _runBeforeSend(tt) {
        const pt = this._config.beforeSend;
        if (!pt) return tt;
        const ht = Qh(pt) ? pt : [pt];
        let Lt = tt;
        for (const Rt of ht) try {
          const tt = Rt(Lt);
          if (!tt) return this._logger.info("Metric was rejected in beforeSend function"), null;
          Lt = tt
        } catch (tt) {
          return this._logger.error("Error in beforeSend function for metric:", tt), null
        }
        return Lt
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(sb(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var tt = this;
        return Hh((function*() {
          if (tt._flushTimer.clear(), 0 === tt._series.size) return;
          const pt = tt._series;
          tt._series = new Map, tt._seriesCapWarned = !1, tt._typeByName = new Map, tt._typeCollisionWarned = new Set;
          const ht = tt._generation,
            Lt = yield tt._instance._sendMetricsBatch(tt._buildPayload(pt));
          if (ht === tt._generation) switch (tt._retryAfter.record(Lt), "retry-later" === Lt.kind ? (tt._consecutiveFlushFailures++, tt._flushJitter = Xb()) : (tt._consecutiveFlushFailures = 0, tt._flushJitter = 1), tt._flushTimer.pending && tt._flushTimer.arm(tt._nextFlushDelay()), Lt.kind) {
            case "ok":
              return;
            case "retry-later":
              return tt._mergeWindowBack(pt), void tt._flushTimer.armNoEarlierThan(tt._nextFlushDelay());
            case "too-large":
              return void tt._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void tt._logger.error("Failed to send metrics batch:", Lt.error)
          }
        }))()
      }
      _buildPayload(tt) {
        return pt = this._buildMetrics(tt), ht = function(tt, pt, ht) {
          return qb(tt, pt, ht)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), Lt = this._instance.getLibraryId(), Rt = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: Ib(ht)
            },
            scopeMetrics: [{
              scope: {
                name: Lt,
                version: Rt
              },
              metrics: pt
            }]
          }]
        };
        var pt, ht, Lt, Rt
      }
      _buildMetrics(tt) {
        const pt = ub(Date.now()),
          ht = new Map;
        for (const bt of tt.values()) {
          var Lt;
          const tt = Pb(bt.type, bt.name, bt.unit, void 0);
          let Ut = ht.get(tt);
          Ut || (Ut = IR({
            name: bt.name
          }, bt.unit && {
            unit: bt.unit
          }), "count" === bt.type ? Ut.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === bt.type ? Ut.gauge = {
            dataPoints: []
          } : Ut.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, ht.set(tt, Ut));
          const Gt = rb(null !== (Lt = bt.attributes) && void 0 !== Lt ? Lt : {}, this._logger),
            et = ub(bt.windowStartMs);
          if ("count" === bt.type) {
            var Rt;
            const tt = {
              attributes: Gt,
              startTimeUnixNano: et,
              timeUnixNano: pt,
              asDouble: null !== (Rt = bt.total) && void 0 !== Rt ? Rt : 0
            };
            Ut.sum.dataPoints.push(tt)
          } else if ("gauge" === bt.type) {
            var At;
            const tt = {
              attributes: Gt,
              timeUnixNano: pt,
              asDouble: null !== (At = bt.last) && void 0 !== At ? At : 0
            };
            Ut.gauge.dataPoints.push(tt)
          } else bt.hist && Ut.histogram.dataPoints.push({
            attributes: Gt,
            startTimeUnixNano: et,
            timeUnixNano: pt,
            count: bt.hist.count,
            sum: bt.hist.sum,
            min: bt.hist.min,
            max: bt.hist.max,
            bucketCounts: bt.hist.bucketCounts,
            explicitBounds: Wb
          })
        }
        return Array.from(ht.values())
      }
      _mergeWindowBack(tt) {
        for (const [Lt, Rt] of tt) {
          const tt = this._series.get(Lt);
          if (tt) switch (tt.windowStartMs = Math.min(tt.windowStartMs, Rt.windowStartMs), tt.type) {
            case "count":
              var pt, ht;
              tt.total = (null !== (pt = tt.total) && void 0 !== pt ? pt : 0) + (null !== (ht = Rt.total) && void 0 !== ht ? ht : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Rt.hist)
                if (tt.hist) {
                  tt.hist.count += Rt.hist.count, tt.hist.sum += Rt.hist.sum, tt.hist.min = Math.min(tt.hist.min, Rt.hist.min), tt.hist.max = Math.max(tt.hist.max, Rt.hist.max);
                  for (let pt = 0; tt.hist.bucketCounts.length > pt; pt++) tt.hist.bucketCounts[pt] += Rt.hist.bucketCounts[pt]
                } else tt.hist = Rt.hist
          } else this._admitNewSeries() && this._series.set(Lt, Rt)
        }
      }
    };
    const Fb = function(tt) {
        let {
          debugEnabled: pt
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ht = {
          _log(ht) {
            let Lt;
            try {
              Lt = typeof window > "u" ? void 0 : window
            } catch (tt) {
              return
            }
            for (var At = arguments.length, bt = new Array(At > 1 ? At - 1 : 0), Ut = 1; Ut < At; Ut++) bt[Ut - 1] = arguments[Ut];
            Lt && (Rt.DEBUG || Lt.POSTHOG_DEBUG || pt) && !Mh(Lt.console) && Lt.console && ("__rrweb_original__" in Lt.console[ht] ? Lt.console[ht].__rrweb_original__ : Lt.console[ht])(tt, ...bt)
          },
          debug() {
            for (var tt = arguments.length, pt = new Array(tt), Lt = 0; Lt < tt; Lt++) pt[Lt] = arguments[Lt];
            ht._log("debug", ...pt)
          },
          info() {
            for (var tt = arguments.length, pt = new Array(tt), Lt = 0; Lt < tt; Lt++) pt[Lt] = arguments[Lt];
            ht._log("log", ...pt)
          },
          warn() {
            for (var tt = arguments.length, pt = new Array(tt), Lt = 0; Lt < tt; Lt++) pt[Lt] = arguments[Lt];
            ht._log("warn", ...pt)
          },
          error() {
            for (var tt = arguments.length, pt = new Array(tt), Lt = 0; Lt < tt; Lt++) pt[Lt] = arguments[Lt];
            ht._log("error", ...pt)
          },
          critical() {
            for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
            console.error(tt, ...ht)
          },
          uninitializedWarning(tt) {
            ht.error(`You must initialize PostHog before calling ${tt}`)
          },
          createLogger: (pt, ht) => Fb(`${tt} ${pt}`, ht)
        };
        return ht
      },
      nb = Fb("[PostHog.js]"),
      vb = nb.createLogger;

    function Zb(tt, pt) {
      Qh(tt) && tt.forEach(pt)
    }

    function yb(tt, pt) {
      if (!Xh(tt))
        if (Qh(tt)) tt.forEach(pt);
        else if ((tt => tt instanceof FormData)(tt)) tt.forEach(((tt, ht) => pt(tt, ht)));
      else
        for (const ht in tt) oh.call(tt, ht) && pt(tt[ht], ht)
    }
    const Nb = function(tt) {
      for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
      for (const Rt of ht)
        for (const pt in Rt) void 0 !== Rt[pt] && (tt[pt] = Rt[pt]);
      return tt
    };

    function wb(tt) {
      const pt = Object.keys(tt);
      let ht = pt.length;
      const Lt = new Array(ht);
      for (; ht--;) Lt[ht] = [pt[ht], tt[pt[ht]]];
      return Lt
    }
    const xb = function(tt) {
        return function() {
          try {
            for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
            return tt.apply(this, ht)
          } catch (tt) {
            nb.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), nb.critical(tt)
          }
        }
      },
      Hb = function(tt) {
        const pt = {};
        return yb(tt, (function(tt, ht) {
          (Ch(tt) && tt.length > 0 || sh(tt)) && (pt[ht] = tt)
        })), pt
      };

    function Vb(tt) {
      const pt = IR({}, tt);
      for (const ht of ["name", "message", "stack", "cause", "errors"]) try {
        ht in tt && (pt[ht] = tt[ht])
      } catch (tt) {}
      return pt
    }
    const cb = ["herokuapp.com", "vercel.app", "netlify.app"];

    function zb(tt) {
      const pt = null == tt ? void 0 : tt.hostname;
      if (!Ch(pt)) return !1;
      const ht = pt.split(".").slice(-2).join(".");
      for (const Lt of cb)
        if (ht === Lt) return !1;
      return !0
    }

    function ab(tt, pt, ht, Lt) {
      const {
        capture: Rt = !1,
        passive: At = !0
      } = null != Lt ? Lt : {};
      null == tt || tt.addEventListener(pt, ht, {
        capture: Rt,
        passive: At
      })
    }

    function Eb(tt) {
      return "ph_toolbar_internal" === tt.name
    }
    const Sb = tt => {
      if (ph) {
        try {
          const pt = tt + "=",
            ht = ph.cookie.split(";").filter((tt => tt.length));
          for (let tt = 0; ht.length > tt; tt++) {
            let Lt = ht[tt];
            for (;
              " " == Lt.charAt(0);) Lt = Lt.substring(1, Lt.length);
            if (0 === Lt.indexOf(pt)) return decodeURIComponent(Lt.substring(pt.length, Lt.length))
          }
        } catch (tt) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(tt) {
      return 0 > tt ? Math.ceil(tt) : Math.floor(tt)
    }), Number.isInteger || (Number.isInteger = function(tt) {
      return sh(tt) && isFinite(tt) && Math.floor(tt) === tt
    });
    var Jb = class tt {
        constructor(tt) {
          if (this.bytes = tt, 16 !== tt.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(pt, ht, Lt, Rt) {
          if (!Number.isInteger(pt) || !Number.isInteger(ht) || !Number.isInteger(Lt) || !Number.isInteger(Rt) || 0 > pt || 0 > ht || 0 > Lt || 0 > Rt || pt > 0xffffffffffff || ht > 4095 || Lt > 1073741823 || Rt > 4294967295) throw new RangeError("invalid field value");
          const At = new Uint8Array(16);
          return At[0] = pt / Math.pow(2, 40), At[1] = pt / Math.pow(2, 32), At[2] = pt / Math.pow(2, 24), At[3] = pt / Math.pow(2, 16), At[4] = pt / 256, At[5] = pt, At[6] = 112 | ht >>> 8, At[7] = ht, At[8] = 128 | Lt >>> 24, At[9] = Lt >>> 16, At[10] = Lt >>> 8, At[11] = Lt, At[12] = Rt >>> 24, At[13] = Rt >>> 16, At[14] = Rt >>> 8, At[15] = Rt, new tt(At)
        }
        toString() {
          let tt = "";
          for (let pt = 0; this.bytes.length > pt; pt++) tt = tt + (this.bytes[pt] >>> 4).toString(16) + (15 & this.bytes[pt]).toString(16), 3 !== pt && 5 !== pt && 7 !== pt && 9 !== pt || (tt += "-");
          if (36 !== tt.length) throw new Error("Invalid UUIDv7 was generated");
          return tt
        }
        clone() {
          return new tt(this.bytes.slice(0))
        }
        equals(tt) {
          return 0 === this.compareTo(tt)
        }
        compareTo(tt) {
          for (let pt = 0; 16 > pt; pt++) {
            const ht = this.bytes[pt] - tt.bytes[pt];
            if (0 !== ht) return Math.sign(ht)
          }
          return 0
        }
      },
      tU = class {
        generate() {
          const tt = this.generateOrAbort();
          if (!Mh(tt)) return tt;
          {
            this._timestamp = 0;
            const tt = this.generateOrAbort();
            if (Mh(tt)) throw new Error("Could not generate UUID after timestamp reset");
            return tt
          }
        }
        generateOrAbort() {
          const tt = (() => {
            const tt = Date.now();
            return sh(tt) && isFinite(tt) ? Math.min(Math.max(Math.floor(tt), 0), 0xffffffffffff) : 0
          })();
          if (tt > this._timestamp) this._timestamp = tt, this._resetCounter();
          else {
            if (this._timestamp >= tt + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Jb.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new hU
        }
      };
    let pU = tt => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let pt = 0; tt.length > pt; pt++) tt[pt] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return tt
    };
    Sp && !Mh(Sp.crypto) && crypto.getRandomValues && (pU = tt => crypto.getRandomValues(tt));
    var hU = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (pU(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let LU;
    const RU = () => AU().toString(),
      AU = () => (LU || (LU = new tU)).generate();
    let bU = "";
    const UU = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let GU = null;
    const eU = {
      _is_supported() {
        if (!lh(GU)) return GU;
        if (GU = !1, ph) try {
          const tt = `__ph_cookie_support_${RU()}`;
          eU._set(tt, "xyz"), GU = '"xyz"' === Sb(tt), eU._remove(tt)
        } catch (Lt) {
          GU = !1
        }
        return GU
      },
      _error(tt) {
        nb.error("cookieStore error: " + tt)
      },
      _get: Sb,
      _parse(tt) {
        let pt;
        try {
          pt = JSON.parse(eU._get(tt)) || {}
        } catch (tt) {}
        return pt
      },
      _set(tt, pt, ht, Lt, Rt) {
        if (!ph) return !1;
        try {
          let At = "",
            bt = "";
          const Ut = function(tt, pt) {
            if (pt) {
              let pt = function(tt) {
                let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ph;
                if (bU) return bU;
                if (!pt) return "";
                if (["localhost", "127.0.0.1"].includes(tt)) return "";
                const ht = tt.split(".");
                let Lt = Math.min(ht.length, 8);
                const Rt = "dmn_chk_" + RU();
                for (; !bU && Lt--;) {
                  const tt = ht.slice(Lt).join("."),
                    At = Rt + "=1;domain=." + tt + ";path=/";
                  pt.cookie = At + ";max-age=3", pt.cookie.includes(Rt) && (pt.cookie = At + ";max-age=0", bU = tt)
                }
                return bU
              }(tt);
              if (!pt) {
                const ht = (tt => {
                  const pt = tt.match(UU);
                  return pt ? pt[0] : ""
                })(tt);
                ht !== pt && nb.info("Warning: cookie subdomain discovery mismatch", ht, pt), pt = ht
              }
              return pt ? "; domain=." + pt : ""
            }
            return ""
          }(ph.location.hostname, Lt);
          if (ht) {
            const tt = new Date;
            tt.setTime(tt.getTime() + 864e5 * ht), At = "; expires=" + tt.toUTCString()
          }
          Rt && (bt = "; secure");
          const Gt = tt + "=" + encodeURIComponent(JSON.stringify(pt)) + At + "; SameSite=Lax; path=/" + Ut + bt;
          return Gt.length > 3686.4 && nb.warn("cookieStore warning: large cookie, len=" + Gt.length), ph.cookie = Gt, !0
        } catch (tt) {
          return !1
        }
      },
      _remove(tt, pt) {
        if ((null == ph ? void 0 : ph.cookie) && (!pt || !lh(Sb(tt)))) try {
          eU._set(tt, "", -1, pt)
        } catch (tt) {
          return
        }
      }
    };
    let kU = null;
    const mU = {
        _is_supported() {
          if (!lh(kU)) return kU;
          let tt = !0;
          if (Mh(Sp)) tt = !1;
          else try {
            const pt = "__mplssupport__";
            mU._set(pt, "xyz"), '"xyz"' !== mU._get(pt) && (tt = !1), mU._remove(pt)
          } catch (Rt) {
            tt = !1
          }
          return tt || nb.error("localStorage unsupported; falling back to cookie store"), kU = tt, tt
        },
        _error(tt) {
          nb.error("localStorage error: " + tt)
        },
        _get(tt) {
          try {
            return null == Sp ? void 0 : Sp.localStorage.getItem(tt)
          } catch (tt) {
            mU._error(tt)
          }
          return null
        },
        _parse(tt) {
          try {
            return JSON.parse(mU._get(tt)) || {}
          } catch (tt) {}
          return null
        },
        _set(tt, pt) {
          try {
            return null == Sp || Sp.localStorage.setItem(tt, JSON.stringify(pt)), !0
          } catch (tt) {
            mU._error(tt)
          }
          return !1
        },
        _remove(tt) {
          try {
            null == Sp || Sp.localStorage.removeItem(tt)
          } catch (tt) {
            mU._error(tt)
          }
        }
      },
      TU = [ft, Ut, Ot, Gt, qt, mt, kt, et, Kt],
      OU = [Dt, Bt, Jt, tp, Mp, Dp, Xt, op],
      rU = tt => tt + "_cpm",
      fU = ["__proto__", "constructor", "prototype"],
      KU = tt => {
        if (!Bh(tt)) return {};
        const pt = {};
        return Object.keys(tt).forEach((ht => {
          -1 === fU.indexOf(ht) && (pt[ht] = tt[ht])
        })), pt
      },
      iU = function(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const ht = {};
        return [...OU, ...pt].forEach((pt => {
          const Lt = tt[pt];
          Mh(Lt) || lh(Lt) || "" === Lt || (ht[pt] = Lt)
        })), ht
      },
      qU = tt => {
        let pt = 5381,
          ht = 2166136261;
        for (let Lt = 0; tt.length > Lt; Lt++) {
          const Rt = tt.charCodeAt(Lt);
          pt = 33 * pt ^ Rt, ht = Math.imul(ht ^ Rt, 16777619)
        }
        return tt.length.toString(36) + "." + (pt >>> 0).toString(36) + "." + (ht >>> 0).toString(36)
      },
      oU = (tt, pt) => ({
        p: pt,
        f: qU(JSON.stringify(tt))
      }),
      IU = (tt, pt) => {
        if (!pt) return {
          properties: [],
          isValid: !1
        };
        try {
          const ht = eU._parse(rU(tt)),
            Lt = (null == ht ? void 0 : ht.f) === qU(pt) && Qh(ht.p);
          return {
            properties: Lt ? ht.p : [],
            isValid: Lt
          }
        } catch (tt) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      QU = (tt, pt) => pt + "|" + (eU._get(rU(tt)) || ""),
      YU = {},
      BU = {
        _is_supported: () => !0,
        _error(tt) {
          nb.error("memoryStorage error: " + tt)
        },
        _get: tt => tt in YU ? YU[tt] : null,
        _parse: tt => tt in YU ? YU[tt] : null,
        _set: (tt, pt) => (YU[tt] = pt, !0),
        _remove(tt) {
          delete YU[tt]
        }
      };
    let DU = null;
    const MU = {
      _is_supported() {
        if (!lh(DU)) return DU;
        if (DU = !0, Mh(Sp)) DU = !1;
        else try {
          const tt = "__support__";
          MU._set(tt, "xyz"), '"xyz"' !== MU._get(tt) && (DU = !1), MU._remove(tt)
        } catch (Lt) {
          DU = !1
        }
        return DU
      },
      _error(tt) {
        nb.error("sessionStorage error: ", tt)
      },
      _get(tt) {
        try {
          return null == Sp ? void 0 : Sp.sessionStorage.getItem(tt)
        } catch (tt) {
          MU._error(tt)
        }
        return null
      },
      _parse(tt) {
        try {
          return JSON.parse(MU._get(tt)) || null
        } catch (tt) {}
        return null
      },
      _set(tt, pt) {
        try {
          return null == Sp || Sp.sessionStorage.setItem(tt, JSON.stringify(pt)), !0
        } catch (tt) {
          MU._error(tt)
        }
        return !1
      },
      _remove(tt) {
        try {
          null == Sp || Sp.sessionStorage.removeItem(tt)
        } catch (tt) {
          MU._error(tt)
        }
      }
    };
    var CU = class {
      constructor(tt) {
        this._instance = tt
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
      optInOut(tt) {
        this.gf._set(this._storageKey, tt ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.gf._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: tt,
          opt_out_capturing_cookie_prefix: pt,
          consent_persistence_name: ht
        } = this._instance.config;
        return ht || (pt ? pt + tt : "__ph_opt_in_out_" + tt)
      }
      get _storedConsent() {
        const tt = this.gf._get(this._storageKey);
        return Nh(tt) ? 1 : rh(wh, tt) ? 0 : -1
      }
      get gf() {
        const tt = this._config.opt_out_capturing_persistence_type,
          pt = "localStorage" === tt ? mU : eU,
          ht = pt._is_supported() ? pt : BU;
        if (!this._persistentStore || this._persistentStore !== ht) {
          this._persistentStore = ht;
          const pt = "localStorage" === tt ? eU : mU;
          pt._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(Nh(pt._get(this._storageKey))), pt._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == th ? void 0 : th.doNotTrack, null == th ? void 0 : th.msDoNotTrack, eh.doNotTrack, null == th ? void 0 : th.globalPrivacyControl].some((tt => Nh(tt)))
      }
    };

    function jU(tt, pt) {
      var ht;
      const Lt = null == tt || null === (ht = tt.config) || void 0 === ht ? void 0 : ht.get_current_url;
      if (!Yh(Lt)) return pt;
      try {
        const tt = Lt(pt);
        return Ch(tt) && tt ? tt : pt
      } catch (tt) {
        return nb.error("Error in get_current_url, falling back to window.location.href", tt), pt
      }
    }

    function lU(tt) {
      var pt;
      return tt instanceof Element && ("__POSTHOG_TOOLBAR__" === tt.id || !!(null === (pt = tt.closest) || void 0 === pt ? void 0 : pt.call(tt, ".toolbar-global-fade-container")))
    }

    function XU(tt) {
      return !!tt && 1 === tt.nodeType
    }

    function sU(tt, pt) {
      return !!tt && !!tt.tagName && tt.tagName.toLowerCase() === pt.toLowerCase()
    }

    function dU(tt) {
      return !!tt && 3 === tt.nodeType
    }

    function WU(tt) {
      return !!tt && 11 === tt.nodeType && XU(tt.host)
    }

    function uU(tt) {
      return tt ? fh(tt).split(/\s+/) : []
    }

    function PU(tt, pt) {
      const ht = function(tt) {
        var pt;
        const ht = null == Sp || null === (pt = Sp.location) || void 0 === pt ? void 0 : pt.href;
        return Mh(ht) ? void 0 : jU(tt, ht)
      }(pt);
      return !!(ht && tt && tt.some((tt => ht.match(tt))))
    }

    function gU(tt) {
      let pt = "";
      switch (typeof tt.className) {
        case "string":
          pt = tt.className;
          break;
        case "object":
          pt = (tt.className && "baseVal" in tt.className ? tt.className.baseVal : null) || tt.getAttribute("class") || "";
          break;
        default:
          pt = ""
      }
      return uU(pt)
    }

    function FU(tt) {
      return Xh(tt) ? null : fh(tt).split(/(\s+)/).filter((tt => rG(tt))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function nU(tt) {
      let pt = "";
      return AG(tt) && !bG(tt) && tt.childNodes && tt.childNodes.length && yb(tt.childNodes, (function(tt) {
        var ht;
        dU(tt) && tt.textContent && (pt += null !== (ht = FU(tt.textContent)) && void 0 !== ht ? ht : "")
      })), fh(pt)
    }

    function vU(tt) {
      var pt;
      return Mh(tt.target) ? tt.srcElement || null : (null === (pt = tt.target) || void 0 === pt ? void 0 : pt.shadowRoot) ? tt.composedPath()[0] || null : tt.target || null
    }
    const ZU = ["a", "button", "form", "input", "select", "textarea", "label"];

    function yU(tt, pt) {
      const ht = tt.matches || tt.matchesSelector || tt.msMatchesSelector || tt.mozMatchesSelector || tt.webkitMatchesSelector || tt.oMatchesSelector;
      try {
        return !!ht && ht.call(tt, pt)
      } catch (tt) {
        return !1
      }
    }

    function NU(tt, pt) {
      if (Mh(pt)) return !0;
      for (const ht of tt)
        if (pt.some((tt => yU(ht, tt)))) return !0;
      return !1
    }

    function wU(tt) {
      const pt = tt.parentNode;
      return !(!pt || !XU(pt)) && pt
    }
    const xU = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      HU = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      VU = [...HU, "+", "-", "\u2212", "\u2013"],
      cU = VU.length + 10,
      zU = ["button", "a", "input", "select", "textarea", "label"],
      aU = ["button", "link", "tab", "menuitem", "option"],
      EU = (tt, pt) => /[a-z0-9]/i.test(pt) ? rh(VU, pt) ? new RegExp(`\\b${pt}\\b`).test(tt) : tt.includes(pt) : tt === pt,
      SU = tt => rh(zU, tt.tagName.toLowerCase()) || rh(aU, (tt.getAttribute("role") || "").toLowerCase());

    function JU(tt) {
      let pt = "",
        ht = "";
      const Lt = tt => {
        XU(tt) && AG(tt) && !bG(tt) && (pt += ` ${nU(tt)}`, ht = ht || tt.getAttribute("aria-label") || "", yb(tt.childNodes, Lt))
      };
      Lt(tt), pt = fh(pt.replace(/\s+/g, " "));
      const Rt = (rG(pt) ? pt : "").toLowerCase(),
        At = tt.getAttribute("aria-label") || (Rt ? "" : ht);
      return {
        safeText: Rt,
        ariaLabel: fh(At).toLowerCase()
      }
    }
    const tG = [".ph-no-rageclick", ".ph-no-capture"],
      pG = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function hG(tt, pt) {
      if (!Sp || LG(tt)) return !1;
      let ht, Lt, Rt;
      var At, bt;
      if (Wh(pt) ? (ht = !!pt && tG, Lt = void 0, Rt = !1) : (ht = null !== (At = null == pt ? void 0 : pt.css_selector_ignorelist) && void 0 !== At ? At : tG, Lt = null == pt ? void 0 : pt.content_ignorelist, Rt = null !== (bt = null == pt ? void 0 : pt.ignore_text_selection) && void 0 !== bt && bt), !1 === ht) return !1;
      if (Rt && function(tt) {
          return !(!tt || !XU(tt)) && (!!sU(tt, "textarea") || (sU(tt, "input") ? rh(pG, (tt.getAttribute("type") || "").toLowerCase()) : function(tt) {
            var pt;
            if (tt.isContentEditable) return !0;
            const ht = null === (pt = tt.getAttribute) || void 0 === pt ? void 0 : pt.call(tt, "contenteditable");
            return "true" === ht || "" === ht
          }(tt)))
        }(tt)) return !1;
      const {
        targetElementList: Ut
      } = RG(tt, !1);
      return !(Lt && function(tt, pt) {
        let ht, {
          safeText: Lt,
          ariaLabel: Rt
        } = pt;
        if (!0 === tt) ht = HU;
        else {
          if (!Qh(tt)) return !1;
          if (tt.length > cU) return nb.error(`[PostHog] content_ignorelist array cannot exceed ${cU} items. Use css_selector_ignorelist for more complex matching.`), !1;
          ht = tt.map((tt => tt.toLowerCase()))
        }
        return ht.some((tt => EU(Lt, tt) || EU(Rt, tt)))
      }(Lt, function(tt, pt) {
        for (const ht of pt)
          if (SU(ht)) return JU(ht);
        for (const ht of pt) {
          try {
            if ("pointer" !== (null == Sp ? void 0 : Sp.getComputedStyle(ht).getPropertyValue("cursor"))) break
          } catch (tt) {
            break
          }
          const pt = JU(ht);
          if (pt.safeText || pt.ariaLabel) return pt
        }
        return JU(tt)
      }(tt, Ut)) || NU(Ut, ht))
    }
    const LG = tt => !tt || sU(tt, "html") || !XU(tt),
      RG = (tt, pt) => {
        if (!Sp || LG(tt)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let ht = !1;
        const Lt = [tt];
        let Rt = tt;
        for (; Rt.parentNode && !sU(Rt, "body");) {
          if (WU(Rt.parentNode)) {
            Lt.push(Rt.parentNode.host), Rt = Rt.parentNode.host;
            continue
          }
          const At = wU(Rt);
          if (!At) break;
          if (pt || ZU.indexOf(At.tagName.toLowerCase()) > -1) ht = !0;
          else try {
            const tt = Sp.getComputedStyle(At);
            tt && "pointer" === tt.getPropertyValue("cursor") && (ht = !0)
          } catch (tt) {}
          Lt.push(At), Rt = At
        }
        return {
          parentIsUsefulElement: ht,
          targetElementList: Lt
        }
      };

    function AG(tt) {
      const pt = new Set;
      let ht = 0;
      for (let At = tt; At.parentNode && !sU(At, "body"); At = At.parentNode) {
        if (ht++ >= 1e3 || pt.has(At)) return !1;
        pt.add(At);
        const tt = gU(At);
        if (rh(tt, "ph-sensitive") || rh(tt, "ph-no-capture")) return !1
      }
      if (rh(gU(tt), "ph-include")) return !0;
      const Lt = tt.type || "";
      if (Ch(Lt)) switch (Lt.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Rt = tt.name || tt.id || "";
      return !Ch(Rt) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Rt.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function bG(tt) {
      return !!(sU(tt, "input") && !["button", "checkbox", "submit", "reset"].includes(tt.type) || sU(tt, "select") || sU(tt, "textarea") || "true" === tt.getAttribute("contenteditable"))
    }
    const UG = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      GG = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      eG = [16, 15, 14, 13],
      kG = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      mG = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      TG = /[0-9A-Za-z_]/;

    function OG(tt) {
      let pt = 0,
        ht = !1;
      for (let Lt = tt.length - 1; Lt >= 0; Lt--) {
        let Rt = tt.charCodeAt(Lt) - 48;
        ht && (Rt *= 2, Rt > 9 && (Rt -= 9)), pt += Rt, ht = !ht
      }
      return pt % 10 == 0
    }

    function rG(tt) {
      let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Xh(tt)) return !1;
      if (Ch(tt)) {
        if (tt = fh(tt), pt ? UG.test((tt || "").replace(/[- ]/g, "")) : function(tt) {
            let pt;
            for (GG.lastIndex = 0; pt = GG.exec(tt);) {
              const tt = pt[2];
              if (!tt) continue;
              const ht = tt.replace(/[- ]/g, "");
              for (let pt = 0; ht.length > pt; pt++)
                for (const tt of eG) {
                  const Lt = pt + tt;
                  if (ht.length >= Lt) {
                    const tt = ht.slice(pt, Lt);
                    if (UG.test(tt) && OG(tt)) return !0
                  }
                }
            }
            return !1
          }(tt)) return !1;
        if (pt ? kG.test(tt) : function(tt) {
            let pt;
            for (mG.lastIndex = 0; pt = mG.exec(tt);) {
              const tt = pt[1],
                ht = pt[3];
              if (!(tt && ht && TG.test(tt) && TG.test(ht))) return !0
            }
            return !1
          }(tt)) return !1
      }
      return !0
    }

    function fG(tt) {
      let pt = nU(tt);
      return pt = `${pt} ${KG(tt)}`.trim(), rG(pt) ? pt : ""
    }

    function KG(tt) {
      let pt = "";
      return tt && tt.childNodes && tt.childNodes.length && yb(tt.childNodes, (function(tt) {
        var ht;
        if (tt && "span" === (null === (ht = tt.tagName) || void 0 === ht ? void 0 : ht.toLowerCase())) try {
          const ht = nU(tt);
          pt = `${pt} ${ht}`.trim(), tt.childNodes && tt.childNodes.length && (pt = `${pt} ${KG(tt)}`.trim())
        } catch (tt) {
          nb.error("[AutoCapture]", tt)
        }
      })), pt
    }

    function iG(tt) {
      return tt.replace(/"|\\"/g, '\\"')
    }

    function qG(tt) {
      const pt = tt.attr__class;
      if (pt) return Qh(pt) ? pt : uU(pt)
    }
    const oG = vb("[Dead Clicks]"),
      IG = () => !0,
      QG = tt => {
        var pt;
        const ht = !!(null === (pt = tt.instance.persistence) || void 0 === pt ? void 0 : pt.get_property(Zt)),
          Lt = tt.instance.config.capture_dead_clicks;
        return Wh(Lt) ? Lt : !!Bh(Lt) || ht
      };
    var YG = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(tt, pt, ht) {
        this.instance = tt, this.isEnabled = pt, this.onCapture = ht, this.startIfEnabledOrStop()
      }
      onRemoteConfig(tt) {
        if (!tt.ok) return;
        const pt = tt.config;
        "captureDeadClicks" in pt && (this.instance.persistence && this.instance.persistence.register({
          [Zt]: pt.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(tt) {
        var pt, ht, Lt;
        (null === (pt = eh.__PosthogExtensions__) || void 0 === pt ? void 0 : pt.initDeadClicksAutocapture) ? tt(): null === (ht = eh.__PosthogExtensions__) || void 0 === ht || null === (Lt = ht.loadExternalDependency) || void 0 === Lt || Lt.call(ht, this.instance, "dead-clicks-autocapture", (pt => {
          pt ? oG.error("failed to load script", pt) : tt()
        }))
      }
      _start() {
        var tt;
        if (ph) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (tt = eh.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.initDeadClicksAutocapture)) {
            const tt = Bh(this.instance.config.capture_dead_clicks) ? IR({}, this.instance.config.capture_dead_clicks) : {};
            tt.__onCapture = this.onCapture, this.onCapture && (tt.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = eh.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, tt), this._lazyLoadedDeadClicksAutocapture.start(ph), oG.info("starting...")
          }
        } else oG.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, oG.info("stopping..."))
      }
    };
    const BG = vb("[SegmentIntegration]");

    function DG(tt, pt) {
      let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const Lt = tt.config.segment;
      if (!Lt) return pt();
      const {
        analytics: Rt,
        filterProperties: At
      } = (tt => Yh(tt.register))(bt = Lt) ? {
        analytics: bt
      } : bt;
      var bt;
      ! function(tt, pt, ht, Lt) {
        const Rt = pt => {
            const Rt = () => pt.anonymousId() || RU();
            tt.config.get_device_id = Rt, Lt && pt.id() && (tt.register({
              distinct_id: pt.id(),
              $device_id: Rt()
            }), tt.persistence.set_property(op, xp)), ht(Lt ? void 0 : pt.anonymousId() || void 0)
          },
          At = pt.user();
        "then" in At && Yh(At.then) ? At.then(Rt) : Rt(At)
      }(tt, Rt, (ht => {
        Rt.register(function(tt, pt) {
          let {
            filterProperties: ht
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || BG.warn("This browser does not have Promise support, and can not use the segment integration");
          const Lt = (Lt, Rt) => {
            if (!Rt) return Lt;
            const At = !!pt && Lt.event.anonymousId === pt && !Lt.event.userId;
            At || Lt.event.userId || Lt.event.anonymousId === tt.get_distinct_id() || (BG.info("No userId set, resetting PostHog"), tt.reset()), At || (pt = void 0), Lt.event.userId && Lt.event.userId !== tt.get_distinct_id() && (BG.info("UserId set, identifying with PostHog"), tt.identify(Lt.event.userId));
            let bt = tt.calculateEventProperties(Rt, Lt.event.properties);
            if (!Xh(ht)) {
              const tt = Lt.event.properties || {},
                pt = {};
              for (const ht of Object.keys(bt)) oh.call(tt, ht) || (pt[ht] = bt[ht]);
              const Rt = ((tt, pt) => {
                const ht = Qh(tt) ? tt : [tt];
                let Lt = IR({}, pt);
                for (const Rt of ht) try {
                  if (Lt = Rt(Lt), Xh(Lt)) return null
                } catch (tt) {
                  return BG.error("Error in Segment filterProperties:", tt), null
                }
                return Lt
              })(ht, pt);
              if (Xh(Rt)) return Lt;
              bt = Rt
            }
            return Lt.event.properties = Object.assign({}, bt, Lt.event.properties), Lt
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: tt => Lt(tt, tt.event.event),
            page: tt => Lt(tt, cp),
            identify: tt => Lt(tt, ap),
            screen: tt => Lt(tt, "$screen")
          }
        }(tt, ht, {
          filterProperties: At
        })).then((() => {
          pt()
        }), (tt => {
          BG.error("Failed to register the Segment integration", tt), pt()
        }))
      }), ht)
    }
    const MG = "posthog-js";

    function CG(tt) {
      let {
        organization: pt,
        projectId: ht,
        prefix: Lt,
        severityAllowList: Rt = ["error"],
        sendExceptionsToPostHog: At = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return bt => {
        var Ut, Gt, et, kt, mt;
        if ("*" !== Rt && !Rt.includes(bt.level) || !tt.__loaded) return bt;
        bt.tags || (bt.tags = {});
        const Tt = tt.requestRouter.endpointFor("ui", `/project/${tt.config.token}/person/${tt.get_distinct_id()}`);
        bt.tags["PostHog Person URL"] = Tt, tt.sessionRecordingStarted() && (bt.tags["PostHog Recording URL"] = tt.get_session_replay_url({
          withTimestamp: !0
        }));
        const Ot = (null === (Ut = bt.exception) || void 0 === Ut ? void 0 : Ut.values) || [],
          rt = Ot.map((tt => IR(IR({}, tt), {}, {
            stacktrace: tt.stacktrace ? IR(IR({}, tt.stacktrace), {}, {
              type: "raw",
              frames: (tt.stacktrace.frames || []).map((tt => IR(IR({}, tt), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          ft = {
            $exception_message: (null === (Gt = Ot[0]) || void 0 === Gt ? void 0 : Gt.value) || bt.message,
            $exception_type: null === (et = Ot[0]) || void 0 === et ? void 0 : et.type,
            $exception_level: bt.level,
            $exception_list: rt,
            $sentry_event_id: bt.event_id,
            $sentry_exception: bt.exception,
            $sentry_exception_message: (null === (kt = Ot[0]) || void 0 === kt ? void 0 : kt.value) || bt.message,
            $sentry_exception_type: null === (mt = Ot[0]) || void 0 === mt ? void 0 : mt.type,
            $sentry_tags: bt.tags
          };
        var Kt;
        return pt && ht && (ft.$sentry_url = (Lt || "https://sentry.io/organizations/") + pt + "/issues/?project=" + ht + "&query=" + bt.event_id), At && (null === (Kt = tt.exceptions) || void 0 === Kt || Kt.sendExceptionEvent(ft)), bt
      }
    }
    var jG = class {
        constructor(tt, pt, ht, Lt, Rt, At) {
          this.name = MG, this.setupOnce = function(bt) {
            bt(CG(tt, {
              organization: pt,
              projectId: ht,
              prefix: Lt,
              severityAllowList: Rt,
              sendExceptionsToPostHog: null == At || At
            }))
          }
        }
      },
      lG = class {
        constructor(tt) {
          this._onSessionIdChange = (tt, pt, ht) => {
            ht && (ht.noSessionId || ht.activityTimeout || ht.sessionPastMaximumLength || ht.crossTabAdoption) && (nb.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: tt,
              changeReason: ht
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = tt, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var tt;
          this._unsubscribeSessionId = null === (tt = this._instance.sessionManager) || void 0 === tt ? void 0 : tt.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var tt;
          null === (tt = this._unsubscribeSessionId) || void 0 === tt || tt.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(tt, pt) {
          var ht;
          const Lt = this._previousPageViewProperties(tt, pt);
          return this._currentPageview = {
            pathname: null !== (ht = null == Sp ? void 0 : Sp.location.pathname) && void 0 !== ht ? ht : "",
            pageViewId: pt,
            timestamp: tt
          }, this._instance.scrollManager.resetContext(), Lt
        }
        doPageLeave(tt) {
          var pt;
          return this._previousPageViewProperties(tt, null === (pt = this._currentPageview) || void 0 === pt ? void 0 : pt.pageViewId)
        }
        doEvent() {
          var tt;
          return {
            $pageview_id: null === (tt = this._currentPageview) || void 0 === tt ? void 0 : tt.pageViewId
          }
        }
        _previousPageViewProperties(tt, pt) {
          const ht = this._currentPageview;
          if (!ht) return {
            $pageview_id: pt
          };
          let Lt = {
            $pageview_id: pt,
            $prev_pageview_id: ht.pageViewId
          };
          const Rt = this._instance.scrollManager.getContext();
          if (Rt && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: tt,
              lastScrollY: pt,
              maxScrollY: ht,
              maxContentHeight: At,
              lastContentY: bt,
              maxContentY: Ut
            } = Rt;
            if (!(Mh(tt) || Mh(pt) || Mh(ht) || Mh(At) || Mh(bt) || Mh(Ut))) {
              tt = Math.ceil(tt), pt = Math.ceil(pt), ht = Math.ceil(ht), At = Math.ceil(At), bt = Math.ceil(bt), Ut = Math.ceil(Ut);
              const Rt = tt > 1 ? ah(pt / tt, 0, 1, nb) : 1,
                Gt = tt > 1 ? ah(ht / tt, 0, 1, nb) : 1,
                et = At > 1 ? ah(bt / At, 0, 1, nb) : 1,
                kt = At > 1 ? ah(Ut / At, 0, 1, nb) : 1;
              Lt = Nb(Lt, {
                $prev_pageview_last_scroll: pt,
                $prev_pageview_last_scroll_percentage: Rt,
                $prev_pageview_max_scroll: ht,
                $prev_pageview_max_scroll_percentage: Gt,
                $prev_pageview_last_content: bt,
                $prev_pageview_last_content_percentage: et,
                $prev_pageview_max_content: Ut,
                $prev_pageview_max_content_percentage: kt
              })
            }
          }
          return ht.pathname && (Lt.$prev_pageview_pathname = ht.pathname), ht.timestamp && (Lt.$prev_pageview_duration = (tt.getTime() - ht.timestamp.getTime()) / 1e3), Lt
        }
      };
    const XG = ["flags", "surveys"],
      sG = {
        [Yt]: {
          exposure: "hidden"
        },
        [Ct]: {
          exposure: "hidden"
        },
        [jt]: {
          exposure: "hidden"
        },
        [Wt]: {
          exposure: "hidden"
        },
        [Xt]: {
          exposure: "hidden"
        },
        [dt]: {
          exposure: "hidden"
        },
        [ut]: {
          exposure: "event"
        },
        [Pt]: {
          exposure: "hidden"
        },
        [Nt]: {
          exposure: "hidden"
        },
        [gt]: {
          exposure: "event"
        },
        [Ft]: {
          exposure: "hidden"
        },
        [nt]: {
          exposure: "event"
        },
        [vt]: {
          exposure: "event"
        },
        [Zt]: {
          exposure: "event"
        },
        [yt]: {
          exposure: "hidden"
        },
        [wt]: {
          exposure: "event"
        },
        [xt]: {
          exposure: "hidden"
        },
        [Ht]: {
          exposure: "hidden"
        },
        [Jt]: {
          exposure: "hidden"
        },
        [tp]: {
          exposure: "event"
        },
        [Vt]: {
          exposure: "event",
          shouldSkipFromEventProperties: tt => lh(tt)
        },
        [pp]: {
          exposure: "event"
        },
        [hp]: {
          exposure: "event"
        },
        [Lp]: {
          exposure: "event"
        },
        [Rp]: {
          exposure: "event"
        },
        [Ap]: {
          exposure: "hidden"
        },
        [Ot]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ut]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [bt]: {
          exposure: "hidden"
        },
        [Gt]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [qt]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [mt]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Tt]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [ot]: {
          exposure: "hidden"
        },
        [It]: {
          exposure: "hidden"
        },
        [ft]: {
          exposure: "hidden"
        },
        [rt]: {
          exposure: "hidden"
        },
        [Up]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [Gp]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [ep]: {
          exposure: "event"
        },
        [kp]: {
          exposure: "hidden"
        },
        [mp]: {
          exposure: "hidden"
        },
        [Tp]: {
          exposure: "hidden"
        },
        [Op]: {
          exposure: "hidden"
        },
        [rp]: {
          exposure: "hidden"
        },
        [fp]: {
          exposure: "event"
        },
        [Kp]: {
          exposure: "event"
        },
        [ip]: {
          exposure: "event"
        },
        [qp]: {
          exposure: "event"
        },
        [Kt]: {
          exposure: "hidden"
        },
        [it]: {
          exposure: "hidden"
        },
        [bp]: {
          exposure: "event"
        },
        [et]: {
          exposure: "hidden"
        },
        [kt]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [op]: {
          exposure: "hidden"
        },
        [Ip]: {
          exposure: "hidden"
        },
        [Qp]: {
          exposure: "hidden"
        },
        [Yp]: {
          exposure: "hidden"
        },
        [Bp]: {
          exposure: "hidden"
        },
        [Dp]: {
          exposure: "hidden"
        },
        [Mp]: {
          exposure: "hidden"
        },
        [ct]: {
          exposure: "event"
        },
        [zt]: {
          exposure: "event"
        },
        [Et]: {
          exposure: "event"
        },
        [St]: {
          exposure: "event"
        },
        [lp]: {
          exposure: "event"
        },
        [Xp]: {
          exposure: "event"
        },
        [sp]: {
          exposure: "hidden"
        },
        [dp]: {
          exposure: "hidden"
        },
        [Wp]: {
          exposure: "hidden"
        },
        [Pp]: {
          exposure: "hidden"
        },
        [gp]: {
          exposure: "hidden"
        },
        [Fp]: {
          exposure: "hidden"
        },
        [np]: {
          exposure: "hidden"
        },
        [vp]: {
          exposure: "hidden"
        },
        [Zp]: {
          exposure: "hidden"
        },
        [yp]: {
          exposure: "event"
        }
      },
      dG = [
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
      WG = tt => {
        const pt = sG[tt];
        if (pt) return pt;
        for (const [ht, Lt] of dG)
          if (0 === tt.indexOf(ht)) return Lt
      };

    function uG() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (Lt) {
        return
      }
    }
    const PG = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (Lt) {
          return !1
        }
      },
      gG = (tt, pt) => tt >= pt && PG(),
      FG = (tt, pt, ht, Lt) => {
        if (0 === tt) {
          if (PG()) {
            const tt = pt + 1;
            return tt === ht && Lt(), tt
          }
          return pt
        }
        return 0
      },
      nG = (tt, pt) => {
        try {
          let ht;
          return JSON.stringify(tt, ((tt, pt) => {
            var Lt;
            return nh(pt) ? (null !== (Lt = ht) && void 0 !== Lt || (ht = new WeakMap), ht.has(pt) || ht.set(pt, Vb(pt)), ht.get(pt)) : "bigint" == typeof pt ? pt.toString() : pt
          }), pt)
        } catch (pt) {
          return ih(tt)
        }
      },
      vG = tt => {
        const pt = null == ph ? void 0 : ph.createElement("a");
        return Mh(pt) ? null : (pt.href = tt, pt)
      },
      ZG = function(tt, pt) {
        const ht = ((tt.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let Lt;
        for (let Rt = 0; ht.length > Rt; Rt++) {
          const tt = ht[Rt].split("=");
          if (tt[0] === pt) {
            Lt = tt;
            break
          }
        }
        if (!Qh(Lt) || 2 > Lt.length) return "";
        {
          let tt = Lt[1];
          try {
            tt = decodeURIComponent(tt)
          } catch (pt) {
            nb.error("Skipping decoding for malformed query param: " + tt)
          }
          return tt.replace(/\+/g, " ")
        }
      },
      yG = function(tt, pt, ht) {
        if (!tt || !pt || !pt.length) return tt;
        const Lt = tt.split("#"),
          Rt = Lt[1],
          At = (Lt[0] || "").split("?"),
          bt = At[1],
          Ut = At[0],
          Gt = (bt || "").split("&"),
          et = [];
        for (let mt = 0; Gt.length > mt; mt++) {
          const tt = Gt[mt].split("=");
          Qh(tt) && (pt.includes(tt[0]) ? et.push(tt[0] + "=" + ht) : et.push(Gt[mt]))
        }
        let kt = Ut;
        return null != bt && (kt += "?" + et.join("&")), null != Rt && (kt += "#" + Rt), kt
      },
      NG = function(tt, pt) {
        const ht = tt.match(new RegExp(pt + "=([^&]*)"));
        return ht ? ht[1] : null
      },
      wG = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      xG = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...wG],
      HG = "<masked>",
      VG = ["li_fat_id"];

    function cG(tt, pt, ht) {
      if (!ph) return {};
      const Lt = pt ? [...wG, ...ht || []] : [],
        Rt = zG(yG(ph.URL, Lt, HG), tt),
        At = function() {
          const tt = {};
          return yb(VG, (function(pt) {
            const ht = Sb(pt);
            tt[pt] = ht || null
          })), tt
        }();
      return Nb(At, Rt)
    }

    function zG(tt, pt) {
      const ht = xG.concat(pt || []),
        Lt = {};
      return yb(ht, (function(pt) {
        const ht = ZG(tt, pt);
        Lt[pt] = ht || null
      })), Lt
    }

    function aG(tt) {
      const pt = function(tt) {
          return tt ? 0 === tt.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === tt.search("https?://(.*)bing.com") ? "bing" : 0 === tt.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === tt.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(tt),
        ht = "yahoo" != pt ? "q" : "p",
        Lt = {};
      if (!lh(pt)) {
        Lt.$search_engine = pt;
        const tt = ph ? ZG(ph.referrer, ht) : "";
        tt.length && (Lt.ph_keyword = tt)
      }
      return Lt
    }

    function EG() {
      return navigator.language || navigator.userLanguage
    }

    function SG() {
      const tt = EG();
      return "string" == typeof tt ? tt.split("-")[0] : void 0
    }
    const JG = "$direct";

    function te() {
      return (null == ph ? void 0 : ph.referrer) || JG
    }

    function pe(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Lt = tt ? [...wG, ...pt || []] : [],
        Rt = ht ? TR(null == hh ? void 0 : hh.href) : null == hh ? void 0 : hh.href,
        At = null == Rt ? void 0 : Rt.substring(0, 1e3);
      return {
        r: te().substring(0, 1e3),
        u: At ? yG(At, Lt, HG) : void 0
      }
    }

    function he(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var ht;
      const {
        r: Lt,
        u: Rt
      } = tt, At = pt ? TR(Rt) : Rt, bt = {
        $referrer: Lt,
        $referring_domain: null == Lt ? void 0 : Lt == JG ? JG : null === (ht = vG(Lt)) || void 0 === ht ? void 0 : ht.host
      };
      if (At) {
        bt.$current_url = At;
        const tt = vG(At);
        bt.$host = null == tt ? void 0 : tt.host, bt.$pathname = null == tt ? void 0 : tt.pathname;
        const pt = zG(At);
        Nb(bt, pt)
      }
      if (Lt) {
        const tt = aG(Lt);
        Nb(bt, tt)
      }
      return bt
    }

    function Le() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (Lt) {
        return
      }
    }
    const Re = {
        flags: kt,
        surveys: Gp
      },
      Ae = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      be = tt => `${tt}_cookie_identity_change_pending`,
      Ue = tt => {
        let pt = "",
          ht = 0;
        for (const Lt of tt) {
          const tt = encodeURIComponent(JSON.stringify(Lt).slice(1, -1)).length;
          if (ht + tt > 1e3) break;
          pt += Lt, ht += tt
        }
        return pt
      },
      Ge = "main",
      ee = [Ot, Ut, Gt, qt, mt, kt, Tt, ft],
      ke = tt => -1 !== ee.indexOf(tt),
      me = [Xt, dt],
      Te = tt => -1 !== me.indexOf(tt),
      Oe = (tt, pt) => {
        try {
          return JSON.stringify(tt) === JSON.stringify(pt)
        } catch (At) {
          return tt === pt
        }
      },
      re = tt => {
        if (!tt) return {};
        const pt = JSON.parse(tt);
        return Bh(pt) ? pt : {}
      },
      fe = (tt, pt) => {
        yb(tt, ((ht, Lt) => {
          const Rt = WG(Lt);
          Rt && "event" !== Rt.exposure || {}.hasOwnProperty.call(pt, Lt) || delete tt[Lt]
        }))
      };
    var Ke = class {
      constructor(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !tt.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = tt, this._ownsSplitStorage = ht, this.props = {}, this._campaign_params_url = void 0, this._name = (tt => {
            let pt = "";
            return tt.token && (pt = tt.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), tt.persistence_name ? "ph_" + tt.persistence_name : "ph_" + pt + "_posthog"
          })(tt), this._disabled = tt.disable_persistence || !!pt, this.gf = this._buildStorage(tt), this._splitStorage = this._resolveSplitStorage(tt), this.load(Lt), this._markLoadedCrossTabFeatureFlagChangesPending(), tt.debug && nb.info("Persistence loaded", tt.persistence, IR({}, this.props)), this.update_config(tt, tt, pt), this.save(), Sp) {
          const tt = () => this.flush();
          ab(Sp, "beforeunload", tt, {
            capture: !1
          }), ab(Sp, "pagehide", tt, {
            capture: !1
          }), this._onStorage = tt => {
            if (this._splitStorageEligible && (!tt.storageArea || tt.storageArea === (null == Sp ? void 0 : Sp.localStorage)) && tt.key)
              if (tt.key !== this._name) {
                if (this._splitStorage) {
                  const pt = XG.find((pt => tt.key === this._groupEntryName(pt)));
                  pt && this._syncCrossTabFeatureFlagProperties(tt.key, pt)
                }
              } else this._syncCrossTabFeatureFlagProperties(tt.key, Ge)
          }, ab(Sp, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(tt) {
        Object.entries(tt).forEach((tt => {
          let [pt, ht] = tt;
          const Lt = this._pendingCrossTabFeatureFlagChanges.get(pt);
          if (!ke(pt) || !0 === Lt) return;
          if (!0 === ht) return void this._setCrossTabFeatureFlagChangesPending(pt, !0);
          const Rt = new Set(Lt || []);
          ht.forEach((tt => Rt.add(tt))), Rt.size && this._setCrossTabFeatureFlagChangesPending(pt, Rt)
        }))
      }
      onCrossTabFeatureFlagChange(tt) {
        return this._crossTabFeatureFlagHandlers.add(tt), () => this._crossTabFeatureFlagHandlers.delete(tt)
      }
      destroy() {
        this._onStorage && Sp && (Sp.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(tt, pt) {
        let ht, Lt, Rt = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (Lt = mU._get(tt), lh(Lt)) {
            const tt = this._slotWriteState(pt);
            return tt.storageValue = null, pt !== Ge && (tt.persisted = !1), !1
          }
          ht = re(Lt)
        } catch (tt) {
          return !1
        }
        const At = pt === Ge ? ht : mU._parse(this._name);
        if (At && this._hasCrossTabFeatureFlagIdentityMismatch(At)) return !1;
        const bt = this._mergeCrossTabFeatureFlagProperties(ht, pt, Rt);
        return pt === Ge && this._splitStorage && !Oe(this._partitionProps().main, ht) || this._rememberCrossTabStorageFingerprint(ht, pt, !0, Lt), bt
      }
      _hasCrossTabFeatureFlagIdentityMismatch(tt) {
        const pt = this.props[Bt],
          ht = tt[Bt];
        return !Mh(pt) && !Mh(ht) && pt !== ht
      }
      _rememberCrossTabStorageFingerprint(tt, pt, ht, Lt) {
        const Rt = this._slotWriteState(pt);
        Rt.storageValue = Lt, pt !== Ge && (Rt.persisted = ht);
        try {
          Rt.fingerprint = this._entryFingerprint(tt, pt)
        } catch (tt) {
          Rt.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(tt, pt, ht) {
        let Lt = !1;
        return ee.forEach((ht => {
          var Rt;
          const At = null === (Rt = WG(ht)) || void 0 === Rt ? void 0 : Rt.storageGroup;
          if (pt === Ge && this._splitStorage && At || pt !== Ge && At !== pt) return;
          const bt = ht in tt,
            Ut = this._mergePendingCrossTabFeatureFlagChanges(ht, bt ? tt[ht] : void 0),
            Gt = this._pendingCrossTabFeatureFlagChanges.has(ht) ? ht in this.props : bt;
          Gt === ht in this.props && Oe(Ut, this.props[ht]) || (Gt ? this._setProp(ht, Ut, !1) : this._deleteProp(ht, !1), Lt = !0)
        })), Lt && ht && this._crossTabFeatureFlagHandlers.forEach((tt => tt())), Lt
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const tt = mU._get(this._name),
            pt = this._slotWriteState(Ge);
          let ht, Lt = !1,
            Rt = !1;
          if (tt !== pt.storageValue)
            if (lh(tt)) pt.storageValue = null;
            else {
              if (ht = re(tt), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(ht), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Rt = this._mergeCrossTabFeatureFlagProperties(ht, Ge, !1), !this._splitStorage || Oe(this._partitionProps().main, ht) ? this._rememberCrossTabStorageFingerprint(ht, Ge, !0, tt) : pt.storageValue = tt, Lt = !0
            } return this._splitStorage && XG.forEach((tt => {
            const pt = mU._get(this._groupEntryName(tt)),
              At = this._slotWriteState(tt),
              bt = ht || {},
              Ut = Lt && ee.some((pt => {
                var ht;
                return (null === (ht = WG(pt)) || void 0 === ht ? void 0 : ht.storageGroup) === tt && pt in bt
              }));
            if (pt === At.storageValue && !Ut) return;
            if (lh(pt)) return At.storageValue = null, At.persisted = !1, void(Ut && (Rt = this._mergeCrossTabFeatureFlagProperties(bt, tt, !1) || Rt));
            const Gt = re(pt);
            Rt = this._mergeCrossTabFeatureFlagProperties(Gt, tt, !1) || Rt, this._rememberCrossTabStorageFingerprint(Gt, tt, !0, pt)
          })), Rt
        } catch (Lt) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(tt, pt) {
        this._pendingCrossTabFeatureFlagChanges.set(tt, pt);
        const ht = WG(tt);
        (null == ht ? void 0 : ht.volatile) || (this._slotWriteState((this._splitStorage ? null == ht ? void 0 : ht.storageGroup : void 0) || Ge).fingerprint = void 0, this._markGroupDirty(tt))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        ee.forEach((tt => this._pendingCrossTabFeatureFlagChanges.set(tt, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const tt = mU._get(this._name),
            pt = re(tt);
          this._slotWriteState(Ge).storageValue = tt, ee.forEach((tt => {
            var ht;
            const Lt = this._splitStorage ? null === (ht = WG(tt)) || void 0 === ht ? void 0 : ht.storageGroup : void 0,
              Rt = Lt ? mU._get(this._groupEntryName(Lt)) : null;
            if (Lt) {
              const tt = this._slotWriteState(Lt);
              tt.storageValue = Rt, tt.persisted = !lh(Rt)
            }
            const At = Lt && !lh(Rt) ? re(Rt) : pt;
            tt in this.props ? this._markPendingCrossTabFeatureFlagChanges(tt, At[tt], this.props[tt]) : tt in At && this._setCrossTabFeatureFlagChangesPending(tt, !0)
          }))
        } catch (Lt) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(tt, pt) {
        const ht = this._pendingCrossTabFeatureFlagChanges.get(tt);
        if (!ht) return pt;
        if (!0 === ht) return this.props[tt];
        if ("$active_feature_flags" === tt) {
          const Lt = new Set(Qh(pt) ? pt : []),
            Rt = new Set(Qh(this.props[tt]) ? this.props[tt] : []);
          return ht.forEach((tt => Rt.has(tt) ? Lt.add(tt) : Lt.delete(tt))), Array.from(Lt)
        }
        const Lt = Bh(pt) ? IR({}, pt) : {},
          Rt = Bh(this.props[tt]) ? this.props[tt] : {};
        return ht.forEach((tt => {
          tt in Rt ? Lt[tt] = Rt[tt] : delete Lt[tt]
        })), Lt
      }
      _markPendingCrossTabFeatureFlagChanges(tt, pt, ht) {
        if (!ke(tt)) return;
        const Lt = this._pendingCrossTabFeatureFlagChanges.get(tt);
        if (!0 === Lt) return;
        let Rt = pt;
        if (this._splitStorageEligible) try {
          var At;
          const pt = this._splitStorage ? null === (At = WG(tt)) || void 0 === At ? void 0 : At.storageGroup : void 0,
            ht = pt ? this._groupEntryName(pt) : this._name;
          Rt = re(mU._get(ht))[tt]
        } catch (tt) {}
        const bt = new Set(Lt || []);
        if ("$active_feature_flags" === tt) {
          if (!Mh(pt) && !Qh(pt) || !Mh(Rt) && !Qh(Rt) || !Qh(ht)) return void this._setCrossTabFeatureFlagChangesPending(tt, !0);
          const Lt = new Set(pt || []),
            At = new Set(Rt || []),
            Ut = new Set(ht);
          new Set([...Lt, ...Ut]).forEach((tt => {
            Lt.has(tt) !== Ut.has(tt) && bt.add(tt)
          })), bt.forEach((tt => {
            At.has(tt) === Ut.has(tt) && bt.delete(tt)
          }))
        } else {
          if (!Bh(ht)) return void(Oe(Rt, ht) ? this._pendingCrossTabFeatureFlagChanges.delete(tt) : this._setCrossTabFeatureFlagChangesPending(tt, !0));
          {
            if (!Mh(pt) && !Bh(pt) || Mh(pt) && Dh(ht) && Mh(Rt)) return void this._setCrossTabFeatureFlagChangesPending(tt, !0);
            const Lt = Bh(pt) ? pt : {},
              At = Bh(Rt) ? Rt : {};
            new Set([...Object.keys(Lt), ...Object.keys(ht)]).forEach((tt => {
              tt in Lt == tt in ht && Oe(Lt[tt], ht[tt]) || bt.add(tt)
            })), bt.forEach((tt => {
              tt in At == tt in ht && Oe(At[tt], ht[tt]) && bt.delete(tt)
            }))
          }
        }
        bt.size ? this._setCrossTabFeatureFlagChangesPending(tt, bt) : this._pendingCrossTabFeatureFlagChanges.delete(tt)
      }
      _saveDebounceMs() {
        var tt;
        const pt = null === (tt = this._config) || void 0 === tt ? void 0 : tt.persistence_save_debounce_ms;
        return sh(pt) && pt > 0 ? pt : 0
      }
      _rememberCurrentCookieProperties(tt) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (tt) try {
            const pt = iU(tt, this._config.cookie_persisted_properties || []),
              ht = oU(pt, this._config.cookie_persisted_properties || []),
              Lt = JSON.stringify(pt) + "|" + JSON.stringify(ht),
              Rt = eU._get(this._name) || void 0;
            Rt && QU(this._name, Rt) === Lt && (this._lastSeenCookiePropertiesFingerprint = Lt, this._lastSeenMainCookieValue = Rt)
          } catch (tt) {} else try {
            const tt = eU._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = tt ? QU(this._name, tt) : void 0, this._lastSeenMainCookieValue = tt
          } catch (tt) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(tt) {
        let pt, ht = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !ht || this._cookieSyncSuppressed || !tt.cookieWinsOnConflict || "localstorage+cookie" !== tt.persistence.toLowerCase()) return !1;
        try {
          pt = eU._get(this._name) || void 0
        } catch (tt) {}
        if (!pt || pt === this._lastSeenMainCookieValue) return !1;
        const Lt = QU(this._name, pt);
        let Rt;
        try {
          Rt = KU(JSON.parse(pt))
        } catch (tt) {
          return !1
        }
        if ((eU._get(this._name) || void 0) !== pt) return !1;
        this._lastSeenCookiePropertiesFingerprint = Lt, this._lastSeenMainCookieValue = pt;
        const At = IU(this._name, pt),
          bt = [...OU, ...At.properties],
          Tt = {};
        if (Object.keys(Rt).forEach((tt => {
            const pt = Rt[tt];
            (Mh(pt) || lh(pt) || "" === pt || "$user_state" === tt && "anonymous" !== pt && "identified" !== pt) && (Tt[tt] = !0, delete Rt[tt])
          })), Dh(Rt)) return !1;
        const it = "distinct_id" in Rt || "anonymous" === Rt.$user_state || "identified" === Rt.$user_state,
          ot = this.props,
          It = ot[Bt],
          Qt = ot[op],
          Yt = Nb({}, ot);
        [...OU, ...tt.cookie_persisted_properties || []].forEach((tt => {
          if (-1 !== bt.indexOf(tt) && !(tt in Rt) && !Tt[tt] && (it || "distinct_id" !== tt && "$user_state" !== tt)) {
            const pt = Yt[tt];
            (At.isValid || -1 === OU.indexOf(tt) || !1 !== pt && 0 !== pt) && delete Yt[tt]
          }
        })), this.props = Nb(Yt, Rt), ee.forEach((tt => {
          const pt = tt in this.props;
          tt in ot === pt && Oe(ot[tt], this.props[tt]) || (pt ? this._markPendingCrossTabFeatureFlagChanges(tt, ot[tt], this.props[tt]) : this._setCrossTabFeatureFlagChangesPending(tt, !0))
        })), !it || "$user_state" in Rt || "$user_state" in this.props || this._setProp(op, wp);
        const Dt = this.props[Bt],
          Mt = this.props[op];
        return !it || Dt === It && Mt === Qt || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, MU._set(be(this._name), !0), this._deleteProp(ft), this._deleteProp(Ut), this._deleteProp(Ot), this._deleteProp(Gt), this._deleteProp(qt), this._deleteProp(mt), this._deleteProp(kt), this._deleteProp(et), this._deleteProp(Kt), "anonymous" !== Mt || "identified" !== Qt && "anonymous" !== Rt.$user_state && (Mh(It) || Dt === It) || (fe(this.props, Rt), this._deleteProp(rt)), "identified" === Mt ? this.props.$user_id = Dt : delete this.props.$user_id, this._deleteProp(Ct)), !0
      }
      consumeCookieIdentityChange() {
        const tt = be(this._name),
          pt = this._cookieIdentityChangePending || !!MU._get(tt);
        return this._cookieIdentityChangePending = !1, pt && MU._remove(tt), pt
      }
      _beginCookieSyncSuppression() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !tt || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (Mh(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[Ge], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          tt ? this._publishSuppressedCookieSnapshot() : Mh(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(tt) {
        -1 === Ae.indexOf(tt.persistence.toLowerCase()) && (nb.critical("Unknown persistence type " + tt.persistence + "; falling back to localStorage+cookie"), tt.persistence = "localStorage+cookie");
        const pt = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const Lt = [...OU, ...tt];
          return IR(IR({}, mU), {}, {
            _parse(tt) {
              try {
                let At, bt = {};
                try {
                  At = eU._get(tt) || void 0, bt = At ? KU(JSON.parse(At)) : {}
                } catch (tt) {}
                const Ut = JSON.parse(mU._get(tt) || "{}");
                let Gt;
                if (pt) {
                  const pt = IU(tt, At),
                    ht = [...OU, ...pt.properties],
                    et = {};
                  Object.keys(bt).forEach((tt => {
                    const pt = bt[tt];
                    lh(pt) || "" === pt || "$user_state" === tt && "anonymous" !== pt && "identified" !== pt || (et[tt] = pt)
                  }));
                  const kt = "distinct_id" in et || "anonymous" === et.$user_state || "identified" === et.$user_state;
                  if (Object.keys(et).length > 0) {
                    var Rt;
                    const tt = Ut[Bt],
                      At = null !== (Rt = Ut.$user_state) && void 0 !== Rt ? Rt : wp;
                    Lt.forEach((tt => {
                      if (-1 !== ht.indexOf(tt) && !(tt in bt) && (kt || "distinct_id" !== tt && "$user_state" !== tt)) {
                        const ht = Ut[tt];
                        (pt.isValid || -1 === OU.indexOf(tt) || !1 !== ht && 0 !== ht) && delete Ut[tt]
                      }
                    })), !kt || "$user_state" in bt || "$user_state" in Ut || (Ut[op] = wp), !kt || ("distinct_id" in et ? et[Bt] : Ut[Bt]) === tt && ("$user_state" in et ? et[op] : Ut[op]) === At || (TU.forEach((tt => delete Ut[tt])), "identified" === et.$user_state && "distinct_id" in et ? Ut.$user_id = et[Bt] : delete Ut.$user_id, "identified" !== et.$user_state && (delete Ut[bp], delete Ut[rt]), delete Ut.__alias)
                  }
                  Gt = Nb(Ut, et)
                } else Gt = Nb(bt, Ut);
                return ht() || mU._set(tt, Gt), Gt
              } catch (tt) {}
              return null
            },
            _set(ht, Lt, Rt, At, bt, Ut) {
              const Gt = mU._set(ht, Lt, void 0, void 0, Ut);
              try {
                const et = iU(Lt, tt);
                if (Object.keys(et).length) {
                  if (pt) {
                    const pt = rU(ht),
                      kt = oU(et, tt);
                    if (eU._set(pt, kt, Rt, At, bt, Ut), eU._get(pt) !== JSON.stringify(kt)) {
                      eU._remove(pt, At);
                      const tt = iU(Lt);
                      return eU._set(ht, tt, Rt, At, bt, Ut), Gt
                    }
                  }
                  eU._set(ht, et, Rt, At, bt, Ut)
                }
              } catch (tt) {
                mU._error(tt)
              }
              return Gt
            },
            _remove(tt, pt) {
              try {
                null == Sp || Sp.localStorage.removeItem(tt), eU._remove(tt, pt), eU._remove(rU(tt), pt)
              } catch (tt) {
                mU._error(tt)
              }
            }
          })
        }(tt.cookie_persisted_properties || [], tt.cookieWinsOnConflict, (() => !!this._disabled));
        let ht, Lt = !1,
          Rt = !1;
        const At = tt.persistence.toLowerCase();
        return "localstorage" === At && mU._is_supported() ? (ht = mU, Rt = !0) : "localstorage+cookie" === At && pt._is_supported() ? (ht = pt, Rt = !0, Lt = !0) : "sessionstorage" === At && MU._is_supported() ? ht = MU : "memory" === At ? ht = BU : "cookie" === At && eU._is_supported() ? (ht = eU, Lt = !0) : pt._is_supported() ? (ht = pt, Rt = !0, Lt = !0) : eU._is_supported() ? (ht = eU, Lt = !0) : ht = BU, this._splitStorageEligible = Rt, this._storesIdentityInCookie = Lt, ht
      }
      _groupEntryName(tt) {
        return `${this._name}__${tt}`
      }
      _resolveSplitStorage(tt) {
        return this._splitStorageEligible && !!tt.split_storage
      }
      properties() {
        const tt = {};
        return yb(this.props, ((pt, ht) => {
          const Lt = WG(ht);
          if (!Lt || "event" === Lt.exposure) {
            var Rt;
            if (null == Lt || null === (Rt = Lt.shouldSkipFromEventProperties) || void 0 === Rt ? void 0 : Rt.call(Lt, pt)) return;
            tt[ht] = pt
          }
        })), tt
      }
      load() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !tt) return;
        const pt = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          ht = pt ? mU._parse(this._name) : null;
        let Lt = {};
        if (pt) try {
          Lt = KU(eU._parse(this._name)), yb(Lt, ((tt, pt) => {
            (Mh(tt) || lh(tt) || "" === tt) && delete Lt[pt]
          }))
        } catch (tt) {}
        const Rt = this.gf._parse(this._name);
        if (Rt && (this.props = Nb({}, Rt)), this._splitStorage && this._loadGroupEntries(), pt && Rt) {
          var At, bt;
          const tt = null == ht ? void 0 : ht[Bt],
            pt = null !== (At = null == ht ? void 0 : ht.$user_state) && void 0 !== At ? At : wp,
            Ut = Rt[Bt],
            Gt = null !== (bt = Rt.$user_state) && void 0 !== bt ? bt : wp;
          if (Ut !== tt || Gt !== pt) {
            this._cookieIdentityChangePending = !0, this._disabled || MU._set(be(this._name), !0);
            const ht = Nb({}, this.props);
            TU.forEach((tt => delete ht[tt])), "anonymous" !== Gt || "identified" !== pt && "anonymous" !== Lt.$user_state && (Mh(tt) || Ut === tt) || (fe(ht, Lt), delete ht[rt]), this.props = ht;
            const Rt = new Set;
            TU.forEach((tt => {
              var pt;
              const ht = null === (pt = WG(tt)) || void 0 === pt ? void 0 : pt.storageGroup;
              ht && Rt.add(ht)
            })), Rt.forEach((tt => {
              if (this._disabled) return;
              const pt = {};
              yb(this.props, ((ht, Lt) => {
                var Rt;
                (null === (Rt = WG(Lt)) || void 0 === Rt ? void 0 : Rt.storageGroup) === tt && (pt[Lt] = ht)
              })), Dh(pt) ? (mU._remove(this._groupEntryName(tt)), this._slotState[tt] = {}) : mU._set(this._groupEntryName(tt), pt) && (this._slotState[tt] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(pt, tt)
              })
            }))
          }
        }
        MU._get(be(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const tt of XG) {
          const pt = mU._parse(this._groupEntryName(tt));
          if (pt && !Dh(pt)) {
            const ht = this._slotWriteState(tt);
            ht.persisted = !0, this._mainCarriesGroupKey(tt) || (ht.fingerprint = this._entryFingerprint(pt, tt)), this._groupEntryIsStale(tt, pt) || Nb(this.props, pt)
          }
        }
      }
      _mainCarriesGroupKey(tt) {
        return Object.keys(this.props).some((pt => {
          var ht;
          return (null === (ht = WG(pt)) || void 0 === ht ? void 0 : ht.storageGroup) === tt
        }))
      }
      _groupEntryIsStale(tt, pt) {
        const ht = Re[tt];
        if (!ht) return !1;
        const Lt = pt[ht],
          Rt = this.props[ht];
        return sh(Lt) && sh(Rt) && Rt > Lt
      }
      refreshKey(tt) {
        var pt;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(tt)) return;
        const ht = this._splitStorage ? null === (pt = WG(tt)) || void 0 === pt ? void 0 : pt.storageGroup : void 0,
          Lt = ht ? mU._parse(this._groupEntryName(ht)) : this.gf._parse(this._name);
        if (Lt && tt in Lt) this._setProp(tt, Lt[tt], !1);
        else {
          if (ht) {
            const pt = this.gf._parse(this._name);
            if (pt && tt in pt) return void this._setProp(tt, pt[tt], !1)
          }
          this._deleteProp(tt, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const tt = this._saveDebounceMs();
        tt > 0 ? Mh(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), tt)) : this._writeNow()
      }
      flush() {
        Mh(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !tt) return;
        tt || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || me.forEach((tt => this.refreshKey(tt))));
        const pt = !tt && !this._storageMigrationInProgress;
        pt || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const ht = !!pt && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && nb.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(ht && this._crossTabFeatureFlagHandlers.forEach((tt => tt())));
        const Lt = this._writeEntry(this.gf, this._name, this.props, Ge);
        "written" === Lt && this._rememberCurrentCookieProperties(this.props), "failed" !== Lt && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), ht && this._crossTabFeatureFlagHandlers.forEach((tt => tt()))
      }
      _writeNowSplit() {
        const {
          main: tt,
          groups: pt
        } = this._partitionProps(), ht = this._writeEntry(this.gf, this._name, tt, Ge);
        "written" === ht && this._rememberCurrentCookieProperties(tt), "failed" !== ht && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), ee.forEach((tt => {
          var pt;
          (null === (pt = WG(tt)) || void 0 === pt ? void 0 : pt.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(tt)
        })));
        for (const Rt of XG) {
          var Lt;
          const tt = pt[Rt];
          if (Dh(tt) && !(null === (Lt = this._slotState[Rt]) || void 0 === Lt ? void 0 : Lt.persisted)) {
            ee.forEach((tt => {
              var pt;
              (null === (pt = WG(tt)) || void 0 === pt ? void 0 : pt.storageGroup) === Rt && this._pendingCrossTabFeatureFlagChanges.delete(tt)
            }));
            continue
          }
          const ht = this._writeEntry(mU, this._groupEntryName(Rt), tt, Rt);
          "failed" !== ht && ee.forEach((tt => {
            const pt = WG(tt);
            (null == pt ? void 0 : pt.storageGroup) !== Rt || "written" !== ht && pt.volatile || this._pendingCrossTabFeatureFlagChanges.delete(tt)
          }))
        }
      }
      _partitionProps() {
        const tt = {},
          pt = {
            flags: {},
            surveys: {}
          };
        return yb(this.props, ((ht, Lt) => {
          var Rt;
          const At = null === (Rt = WG(Lt)) || void 0 === Rt ? void 0 : Rt.storageGroup;
          At ? pt[At][Lt] = ht : tt[Lt] = ht
        })), {
          main: tt,
          groups: pt
        }
      }
      _entryFingerprint(tt, pt) {
        if (pt === Ge) return JSON.stringify(tt) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const ht = {};
        return yb(tt, ((tt, pt) => {
          var Lt;
          ht[pt] = (null === (Lt = WG(pt)) || void 0 === Lt ? void 0 : Lt.volatile) ? "__volatile__" : tt
        })), JSON.stringify(ht)
      }
      _writeEntry(tt, pt, ht, Lt) {
        const Rt = this._slotWriteState(Lt);
        if (Lt !== Ge && !Rt.pf && !Mh(Rt.fingerprint)) return "skipped";
        let At;
        try {
          if (At = this._entryFingerprint(ht, Lt), At === Rt.fingerprint) return Rt.pf = !1, "skipped"
        } catch (tt) {
          At = void 0
        }
        return tt._set(pt, ht, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Rt.pf = !1, Lt !== Ge && (Rt.persisted = !0), Mh(At) || (Rt.fingerprint = At), this._splitStorageEligible && (Rt.storageValue = mU._get(pt)), "written") : (this._config.debug && nb.warn(`failed to persist storage entry "${pt}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: tt = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), Mh(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.gf._remove(this._name, !1), this.gf._remove(this._name, !0), !tt && this._ownsSplitStorage)
          for (const pt of XG) mU._remove(this._groupEntryName(pt));
        tt ? delete this._slotState[Ge] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(tt, pt, ht) {
        if (Bh(tt)) {
          this.syncCookieProperties(), Mh(pt) && (pt = "None"), this._expire_days = Mh(ht) ? this._default_expiry : ht;
          let Lt = !1;
          if (yb(tt, ((tt, ht) => {
              this.props.hasOwnProperty(ht) && this.props[ht] !== pt || (this._setProp(ht, tt), Lt = !0)
            })), Lt) return this.save(), !0
        }
        return !1
      }
      register(tt, pt) {
        if (Bh(tt)) {
          this.syncCookieProperties(), this._expire_days = Mh(pt) ? this._default_expiry : pt;
          let ht = !1;
          if (yb(tt, ((pt, Lt) => {
              tt.hasOwnProperty(Lt) && (this.props[Lt] !== pt || Bh(pt) || Qh(pt)) && (this._setProp(Lt, pt), ht = !0)
            })), ht) return this.save(), !0
        }
        return !1
      }
      unregister(tt) {
        this.syncCookieProperties();
        const pt = "string" == typeof tt ? [tt] : tt;
        let ht = !1;
        for (const Lt of pt) Lt in this.props && (this._deleteProp(Lt), ht = !0);
        ht && this.save()
      }
      update_campaign_params() {
        const tt = null == ph ? void 0 : ph.URL;
        if (tt === this._campaign_params_url) return;
        const pt = cG(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          ht = !Dh(Hb(pt));
        return ht && this.register(pt), this._campaign_params_url = tt, ht ? pt : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const tt = null == ph ? void 0 : ph.referrer;
          return tt ? aG(tt) : {}
        }())
      }
      update_referrer_info() {
        var tt;
        this.register_once({
          $referrer: te(),
          $referring_domain: (null == ph ? void 0 : ph.referrer) && (null === (tt = vG(ph.referrer)) || void 0 === tt ? void 0 : tt.host) || JG
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const tt = pe(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [Dp]: this._storesIdentityInCookie ? {
            r: Ue(tt.r),
            u: tt.u ? Ue(tt.u) : void 0
          } : tt
        }, void 0)
      }
      get_initial_props() {
        const tt = {};
        yb([Bp, Yp], (pt => {
          const ht = this.props[pt];
          ht && yb(ht, (function(pt, ht) {
            tt["$initial_" + Kh(ht)] = pt
          }))
        }));
        const pt = this.props[Dp];
        if (pt) {
          const ht = function(tt) {
            const pt = he(tt, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              ht = {};
            return yb(pt, (function(tt, pt) {
              ht[`$initial_${Kh(pt)}`] = tt
            })), ht
          }(pt, this._config.disable_capture_url_hashes);
          Nb(tt, ht)
        }
        return tt
      }
      safe_merge(tt) {
        return yb(this.props, (function(pt, ht) {
          ht in tt || (tt[ht] = pt)
        })), tt
      }
      update_config(tt, pt, ht) {
        const Lt = tt.persistence !== pt.persistence,
          Rt = !((tt, pt) => {
            if (tt.length !== pt.length) return !1;
            const ht = [...tt].sort(),
              Lt = [...pt].sort();
            return ht.every(((tt, pt) => tt === Lt[pt]))
          })(tt.cookie_persisted_properties || [], pt.cookie_persisted_properties || []),
          At = Lt || Rt,
          bt = tt.cookieWinsOnConflict !== pt.cookieWinsOnConflict,
          Ut = tt.disable_persistence || !!ht,
          Gt = !!this._disabled && !Ut;
        Ut || this._syncCookieProperties(pt, Gt), this._config = tt, !Ut && (Lt || Rt || bt) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(IR(IR({}, tt), {}, {
          cookie_persisted_properties: pt.cookie_persisted_properties
        }), Gt));
        const et = At || bt ? this._buildStorage(tt) : this.gf;
        this._truncateExistingPersonInfoForCookie();
        const kt = this._resolveSplitStorage(tt),
          mt = At || kt !== this._splitStorage,
          Tt = !Ut && (mt || tt.cross_subdomain_cookie !== this._cross_subdomain || tt.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(Gt);
        this._storageMigrationInProgress = mt;
        try {
          if (this._default_expiry = this._expire_days = tt.cookie_expiration, this.set_disabled(Ut), this.set_cross_subdomain(tt.cross_subdomain_cookie), this.set_secure(tt.secure_cookie), mt) {
            const tt = this.props;
            this.clear(), this.gf = et, this._splitStorage = kt, this.props = tt, this.save()
          } else bt && (this.gf = et, Ut || (delete this._slotState[Ge], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, Tt && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const tt = this.props[Dp];
        if (!this._storesIdentityInCookie || !Bh(tt) || "string" != typeof tt.r) return;
        const pt = Ue(tt.r),
          ht = "string" == typeof tt.u ? Ue(tt.u) : tt.u;
        pt === tt.r && ht === tt.u || this._setProp(Dp, IR(IR({}, tt), {}, {
          r: pt,
          u: ht
        }))
      }
      set_disabled(tt) {
        this._disabled = tt, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(tt) {
        tt !== this._cross_subdomain && (this._cross_subdomain = tt, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(tt) {
        tt !== this._secure && (this._secure = tt, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(tt, pt) {
        const ht = this.props.__timers || {};
        ht[tt] = pt, this._setProp(Wt, ht), this.save()
      }
      remove_event_timer(tt) {
        const pt = this.props.__timers || {},
          ht = pt[tt];
        return Mh(ht) || (delete pt[tt], this._setProp(Wt, pt), this.save()), ht
      }
      get_property(tt) {
        return this.props[tt]
      }
      set_property(tt, pt) {
        this._setProp(tt, pt), this.save()
      }
      _setProp(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Lt;
        const Rt = this.props[tt];
        this.props[tt] = pt, ht && ("distinct_id" !== tt && "$user_state" !== tt || Rt === pt || (this._localIdentityChangePending = !0), Te(tt) && !Oe(Rt, pt) && this._metaIdentifierChangePending.add(tt), this._markPendingCrossTabFeatureFlagChanges(tt, Rt, pt), (null === (Lt = WG(tt)) || void 0 === Lt ? void 0 : Lt.volatile) || this._markGroupDirty(tt))
      }
      _deleteProp(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[tt], pt && (ke(tt) && this._setCrossTabFeatureFlagChangesPending(tt, !0), Te(tt) && this._metaIdentifierChangePending.add(tt), this._markGroupDirty(tt))
      }
      _markGroupDirty(tt) {
        var pt;
        const ht = null === (pt = WG(tt)) || void 0 === pt ? void 0 : pt.storageGroup;
        ht && (this._slotWriteState(ht).pf = !0)
      }
      _slotWriteState(tt) {
        return this._slotState[tt] || (this._slotState[tt] = {})
      }
    };
    const ie = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      qe = "events",
      oe = "cancelEvents",
      Ie = "popover",
      Qe = "api",
      Ye = "widget",
      Be = "survey shown",
      De = "survey dismissed",
      Me = "survey sent",
      Ce = "$survey_id",
      je = "$survey_iteration",
      le = "$survey_last_seen_date",
      Xe = "popover",
      se = "inline";

    function de(tt) {
      let pt = !0;
      return {
        dispose() {
          if (pt) {
            pt = !1;
            const ht = tt();
            ht && Yh(ht.then) && ht.then(void 0, (() => {}))
          }
        }
      }
    }
    const We = "product tour shown",
      ue = "$product_tour_last_seen_date",
      Pe = "$product_tour_type",
      ge = vb("[RateLimiter]");
    var Fe = class {
      constructor(tt) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = tt => {
          const pt = tt.text;
          if (pt && pt.length) try {
            (JSON.parse(pt).quota_limited || []).forEach((tt => {
              ge.info(`${tt||"events"} is quota limited.`), this.serverLimits[tt] = (new Date).getTime() + 6e4
            }))
          } catch (tt) {
            return void ge.warn(`could not rate limit - continuing. Error: "${null==tt?void 0:tt.message}"`, {
              text: pt
            })
          }
        }, this.instance = tt, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var tt;
        return (null === (tt = this.instance.config.rate_limiting) || void 0 === tt ? void 0 : tt.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var tt;
        return Math.max((null === (tt = this.instance.config.rate_limiting) || void 0 === tt ? void 0 : tt.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var pt, ht, Lt;
        const {
          captureEventsBurstLimit: Rt,
          captureEventsPerSecond: At
        } = this, bt = (new Date).getTime(), Ut = null !== (pt = null === (ht = this.instance.persistence) || void 0 === ht ? void 0 : ht.get_property("$capture_rate_limit")) && void 0 !== pt ? pt : {
          tokens: Rt,
          last: bt
        };
        Ut.tokens += (bt - Ut.last) / 1e3 * At, Ut.last = bt, Ut.tokens > Rt && (Ut.tokens = Rt);
        const Gt = 1 > Ut.tokens;
        if (Gt || tt || (Ut.tokens = Math.max(0, Ut.tokens - 1)), Gt && !tt) {
          const tt = (sh(Ut.dropped) ? Ut.dropped : 0) + 1;
          Ut.dropped = tt, !this.lastEventRateLimited && this._captureWarning(tt) && (Ut.dropped = 0)
        }
        return this.lastEventRateLimited = Gt, null === (Lt = this.instance.persistence) || void 0 === Lt || Lt.set_property("$capture_rate_limit", Ut), {
          isRateLimited: Gt,
          remainingTokens: Ut.tokens
        }
      }
      _isPropertyAllowed(tt) {
        const pt = this.instance.config.property_denylist;
        return !Qh(pt) || !pt.includes(tt)
      }
      _triggeringPage() {
        var tt;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == hh ? void 0 : hh.pathname)) return `${null!==(tt=hh.origin)&&void 0!==tt?tt:""}${hh.pathname}`
      }
      _captureWarning(tt) {
        var pt, ht;
        const {
          captureEventsBurstLimit: Lt,
          captureEventsPerSecond: Rt
        } = this, At = this._triggeringPage(), bt = this._isPropertyAllowed("$session_id") ? null === (pt = (ht = this.instance).get_session_id) || void 0 === pt ? void 0 : pt.call(ht) : void 0, Ut = [`${tt} event(s) dropped since the last warning`, At ? `triggered on ${At}` : void 0, bt ? `session ${bt}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Ut}. Config is set to ${Rt} events per second and ${Lt} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(tt) {
        const pt = this.serverLimits[tt || "events"] || !1;
        return !1 !== pt && (new Date).getTime() < pt
      }
    };
    const ne = vb("[RemoteConfig]");
    var ve = class {
      constructor(tt) {
        this._instance = tt
      }
      get remoteConfig() {
        var tt;
        return null === (tt = eh._POSTHOG_REMOTE_CONFIG) || void 0 === tt || null === (tt = tt[this._instance.config.token]) || void 0 === tt ? void 0 : tt.config
      }
      _loadRemoteConfigJs(tt) {
        var pt, ht, Lt;
        (null === (pt = eh.__PosthogExtensions__) || void 0 === pt ? void 0 : pt.loadExternalDependency) ? null === (ht = eh.__PosthogExtensions__) || void 0 === ht || null === (Lt = ht.loadExternalDependency) || void 0 === Lt || Lt.call(ht, this._instance, "remote-config", (() => tt(this.remoteConfig))): tt()
      }
      _loadRemoteConfigJSON(tt) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: tt
        })
      }
      load() {
        try {
          if (this.remoteConfig) return ne.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void ne.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((tt => {
            if (!tt) return ne.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((tt => {
              this._onRemoteConfig(tt.json, tt)
            }));
            this._onRemoteConfig(tt)
          }))
        } catch (Lt) {
          ne.error("Error loading remote config", Lt), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(tt, pt) {
        !tt && pt && (0 === pt.statusCode ? pt.error || ne.warn("Failed to fetch remote config from PostHog.") : ne.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(tt ? {
            ok: !0,
            config: tt
          } : {
            ok: !1
          })
        } catch (tt) {
          ne.error("Error applying remote config", tt)
        }
        if (!1 !== (null == tt ? void 0 : tt.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var ht;
          null === (ht = this._instance.featureFlags) || void 0 === ht || ht.ensureFlagsLoaded()
        } catch (tt) {
          ne.error("Error loading feature flags", tt)
        }
      }
    };
    var Ze = Uint8Array,
      ye = Uint16Array,
      Ne = Uint32Array,
      we = new Ze([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      xe = new Ze([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      He = new Ze([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      Ve = function(tt, pt) {
        for (var ht = new ye(31), Lt = 0; 31 > Lt; ++Lt) ht[Lt] = pt += 1 << tt[Lt - 1];
        var Rt = new Ne(ht[30]);
        for (Lt = 1; 30 > Lt; ++Lt)
          for (var At = ht[Lt]; ht[Lt + 1] > At; ++At) Rt[At] = At - ht[Lt] << 5 | Lt;
        return [ht, Rt]
      },
      ce = Ve(we, 2),
      ze = ce[1];
    ce[0][28] = 258, ze[258] = 28;
    for (var ae = Ve(xe, 0)[1], Ee = new ye(32768), Se = 0; 32768 > Se; ++Se) {
      var Je = (43690 & Se) >>> 1 | (21845 & Se) << 1;
      Ee[Se] = ((65280 & (Je = (61680 & (Je = (52428 & Je) >>> 2 | (13107 & Je) << 2)) >>> 4 | (3855 & Je) << 4)) >>> 8 | (255 & Je) << 8) >>> 1
    }
    var tk = function(tt, pt, ht) {
        for (var Lt = tt.length, Rt = 0, At = new ye(pt); Lt > Rt; ++Rt) ++At[tt[Rt] - 1];
        var bt, Ut = new ye(pt);
        for (Rt = 0; pt > Rt; ++Rt) Ut[Rt] = Ut[Rt - 1] + At[Rt - 1] << 1;
        if (ht) {
          bt = new ye(1 << pt);
          var Gt = 15 - pt;
          for (Rt = 0; Lt > Rt; ++Rt)
            if (tt[Rt])
              for (var et = Rt << 4 | tt[Rt], kt = pt - tt[Rt], mt = Ut[tt[Rt] - 1]++ << kt, Tt = mt | (1 << kt) - 1; Tt >= mt; ++mt) bt[Ee[mt] >>> Gt] = et
        } else
          for (bt = new ye(Lt), Rt = 0; Lt > Rt; ++Rt) bt[Rt] = Ee[Ut[tt[Rt] - 1]++] >>> 15 - tt[Rt];
        return bt
      },
      pk = new Ze(288);
    for (Se = 0; 144 > Se; ++Se) pk[Se] = 8;
    for (Se = 144; 256 > Se; ++Se) pk[Se] = 9;
    for (Se = 256; 280 > Se; ++Se) pk[Se] = 7;
    for (Se = 280; 288 > Se; ++Se) pk[Se] = 8;
    var hk = new Ze(32);
    for (Se = 0; 32 > Se; ++Se) hk[Se] = 5;
    var Lk = tk(pk, 9, 0),
      Rk = tk(hk, 5, 0),
      Ak = function(tt) {
        return (tt / 8 | 0) + (7 & tt && 1)
      },
      bk = function(tt, pt, ht) {
        (null == pt || 0 > pt) && (pt = 0), (null == ht || ht > tt.length) && (ht = tt.length);
        var Lt = new(tt instanceof ye ? ye : tt instanceof Ne ? Ne : Ze)(ht - pt);
        return Lt.set(tt.subarray(pt, ht)), Lt
      },
      Uk = function(tt, pt, ht) {
        var Lt = pt / 8 | 0;
        tt[Lt] |= ht <<= 7 & pt, tt[Lt + 1] |= ht >>> 8
      },
      Gk = function(tt, pt, ht) {
        var Lt = pt / 8 | 0;
        tt[Lt] |= ht <<= 7 & pt, tt[Lt + 1] |= ht >>> 8, tt[Lt + 2] |= ht >>> 16
      },
      ek = function(tt, pt) {
        for (var ht = [], Lt = 0; tt.length > Lt; ++Lt) tt[Lt] && ht.push({
          s: Lt,
          f: tt[Lt]
        });
        var Rt = ht.length,
          At = ht.slice();
        if (!Rt) return [new Ze(0), 0];
        if (1 == Rt) {
          var bt = new Ze(ht[0].s + 1);
          return bt[ht[0].s] = 1, [bt, 1]
        }
        ht.sort((function(tt, pt) {
          return tt.f - pt.f
        })), ht.push({
          s: -1,
          f: 25001
        });
        var Ut = ht[0],
          Gt = ht[1],
          et = 0,
          kt = 1,
          mt = 2;
        for (ht[0] = {
            s: -1,
            f: Ut.f + Gt.f,
            l: Ut,
            r: Gt
          }; kt != Rt - 1;) Ut = ht[ht[mt].f > ht[et].f ? et++ : mt++], Gt = ht[et != kt && ht[mt].f > ht[et].f ? et++ : mt++], ht[kt++] = {
          s: -1,
          f: Ut.f + Gt.f,
          l: Ut,
          r: Gt
        };
        var Tt = At[0].s;
        for (Lt = 1; Rt > Lt; ++Lt) At[Lt].s > Tt && (Tt = At[Lt].s);
        var Ot = new ye(Tt + 1),
          rt = kk(ht[kt - 1], Ot, 0);
        if (rt > pt) {
          Lt = 0;
          var ft = 0,
            Kt = rt - pt,
            it = 1 << Kt;
          for (At.sort((function(tt, pt) {
              return Ot[pt.s] - Ot[tt.s] || tt.f - pt.f
            })); Rt > Lt; ++Lt) {
            var qt = At[Lt].s;
            if (pt >= Ot[qt]) break;
            ft += it - (1 << rt - Ot[qt]), Ot[qt] = pt
          }
          for (ft >>>= Kt; ft > 0;) {
            var ot = At[Lt].s;
            pt > Ot[ot] ? ft -= 1 << pt - Ot[ot]++ - 1 : ++Lt
          }
          for (; Lt >= 0 && ft; --Lt) {
            var It = At[Lt].s;
            Ot[It] == pt && (--Ot[It], ++ft)
          }
          rt = pt
        }
        return [new Ze(Ot), rt]
      },
      kk = function(tt, pt, ht) {
        return -1 == tt.s ? Math.max(kk(tt.l, pt, ht + 1), kk(tt.r, pt, ht + 1)) : pt[tt.s] = ht
      },
      mk = function(tt) {
        for (var pt = tt.length; pt && !tt[--pt];);
        for (var ht = new ye(++pt), Lt = 0, Rt = tt[0], At = 1, bt = function(tt) {
            ht[Lt++] = tt
          }, Ut = 1; pt >= Ut; ++Ut)
          if (tt[Ut] == Rt && Ut != pt) ++At;
          else {
            if (!Rt && At > 2) {
              for (; At > 138; At -= 138) bt(32754);
              At > 2 && (bt(At > 10 ? At - 11 << 5 | 28690 : At - 3 << 5 | 12305), At = 0)
            } else if (At > 3) {
              for (bt(Rt), --At; At > 6; At -= 6) bt(8304);
              At > 2 && (bt(At - 3 << 5 | 8208), At = 0)
            }
            for (; At--;) bt(Rt);
            At = 1, Rt = tt[Ut]
          } return [ht.subarray(0, Lt), pt]
      },
      Tk = function(tt, pt) {
        for (var ht = 0, Lt = 0; pt.length > Lt; ++Lt) ht += tt[Lt] * pt[Lt];
        return ht
      },
      Ok = function(tt, pt, ht) {
        var Lt = ht.length,
          Rt = Ak(pt + 2);
        tt[Rt] = 255 & Lt, tt[Rt + 1] = Lt >>> 8, tt[Rt + 2] = 255 ^ tt[Rt], tt[Rt + 3] = 255 ^ tt[Rt + 1];
        for (var At = 0; Lt > At; ++At) tt[Rt + At + 4] = ht[At];
        return 8 * (Rt + 4 + Lt)
      },
      rk = function(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et, kt) {
        Uk(pt, kt++, ht), ++Rt[256];
        for (var mt = ek(Rt, 15), Tt = mt[0], Ot = mt[1], rt = ek(At, 15), ft = rt[0], Kt = rt[1], it = mk(Tt), qt = it[0], ot = it[1], It = mk(ft), Qt = It[0], Yt = It[1], Bt = new ye(19), Dt = 0; qt.length > Dt; ++Dt) Bt[31 & qt[Dt]]++;
        for (Dt = 0; Qt.length > Dt; ++Dt) Bt[31 & Qt[Dt]]++;
        for (var Mt = ek(Bt, 7), Ct = Mt[0], jt = Mt[1], lt = 19; lt > 4 && !Ct[He[lt - 1]]; --lt);
        var Xt, st, dt, Wt, ut = et + 5 << 3,
          Pt = Tk(Rt, pk) + Tk(At, hk) + bt,
          gt = Tk(Rt, Tt) + Tk(At, ft) + bt + 14 + 3 * lt + Tk(Bt, Ct) + (2 * Bt[16] + 3 * Bt[17] + 7 * Bt[18]);
        if (Pt >= ut && gt >= ut) return Ok(pt, kt, tt.subarray(Gt, Gt + et));
        if (Uk(pt, kt, 1 + (Pt > gt)), kt += 2, Pt > gt) {
          Xt = tk(Tt, Ot, 0), st = Tt, dt = tk(ft, Kt, 0), Wt = ft;
          var Ft = tk(Ct, jt, 0);
          for (Uk(pt, kt, ot - 257), Uk(pt, kt + 5, Yt - 1), Uk(pt, kt + 10, lt - 4), kt += 14, Dt = 0; lt > Dt; ++Dt) Uk(pt, kt + 3 * Dt, Ct[He[Dt]]);
          kt += 3 * lt;
          for (var nt = [qt, Qt], vt = 0; 2 > vt; ++vt) {
            var Zt = nt[vt];
            for (Dt = 0; Zt.length > Dt; ++Dt) Uk(pt, kt, Ft[yt = 31 & Zt[Dt]]), kt += Ct[yt], yt > 15 && (Uk(pt, kt, Zt[Dt] >>> 5 & 127), kt += Zt[Dt] >>> 12)
          }
        } else Xt = Lk, st = pk, dt = Rk, Wt = hk;
        for (Dt = 0; Ut > Dt; ++Dt)
          if (Lt[Dt] > 255) {
            var yt;
            Gk(pt, kt, Xt[257 + (yt = Lt[Dt] >>> 18 & 31)]), kt += st[yt + 257], yt > 7 && (Uk(pt, kt, Lt[Dt] >>> 23 & 31), kt += we[yt]);
            var Nt = 31 & Lt[Dt];
            Gk(pt, kt, dt[Nt]), kt += Wt[Nt], Nt > 3 && (Gk(pt, kt, Lt[Dt] >>> 5 & 8191), kt += xe[Nt])
          } else Gk(pt, kt, Xt[Lt[Dt]]), kt += st[Lt[Dt]];
        return Gk(pt, kt, Xt[256]), kt + st[256]
      },
      fk = new Ne([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      Kk = (new Ze(0), function() {
        for (var tt = new Ne(256), pt = 0; 256 > pt; ++pt) {
          for (var ht = pt, Lt = 9; --Lt;) ht = (1 & ht && 3988292384) ^ ht >>> 1;
          tt[pt] = ht
        }
        return tt
      }()),
      ik = function(tt, pt, ht) {
        for (; ht; ++pt) tt[pt] = ht, ht >>>= 8
      };
    const qk = !!Rh || !!Lh,
      Ik = new WeakMap,
      Qk = "text/plain";
    let Yk = 0,
      Bk = !1;
    const Dk = (tt, pt) => {
        const [ht, Lt] = tt.split("#"), [Rt, At] = ht.split("?");
        if (!At) return tt;
        const bt = At.split("&").filter((tt => tt.split("=")[0] !== pt)).join("&");
        return `${Rt}${bt?`?${bt}`:""}${Lt?`#${Lt}`:""}`
      },
      Mk = function(tt, pt) {
        let ht = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var Lt;
        const [Rt, At] = tt.split("?"), bt = IR({}, pt), Ut = null !== (Lt = null == At ? void 0 : At.split("&").map((tt => {
          var pt;
          const [Lt, Rt] = tt.split("="), At = ht && null !== (pt = bt[Lt]) && void 0 !== pt ? pt : Rt;
          return delete bt[Lt], `${Lt}=${At}`
        }))) && void 0 !== Lt ? Lt : [], Gt = function(tt) {
          let pt, ht, Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Rt = [];
          return yb(tt, (function(tt, Lt) {
            Mh(tt) || Mh(Lt) || "undefined" === Lt || (pt = encodeURIComponent((tt => tt instanceof File)(tt) ? tt.name : tt.toString()), ht = encodeURIComponent(Lt), Rt[Rt.length] = ht + "=" + pt)
          })), Rt.join(Lt)
        }(bt);
        return Gt && Ut.push(Gt), Ut.length > 0 ? `${Rt}?${Ut.join("&")}` : Rt
      },
      Ck = tt => {
        if (tt._encodedBody) return tt._encodedBody;
        const {
          data: pt,
          compression: ht
        } = tt;
        if (!pt) return;
        if (ht === ie.GZipJS) {
          const tt = function(tt, pt) {
            void 0 === pt && (pt = {});
            var ht = function() {
                var tt = 4294967295;
                return {
                  p(pt) {
                    for (var ht = tt, Lt = 0; pt.length > Lt; ++Lt) ht = Kk[255 & ht ^ pt[Lt]] ^ ht >>> 8;
                    tt = ht
                  },
                  d: () => 4294967295 ^ tt
                }
              }(),
              Lt = tt.length;
            ht.p(tt);
            var Rt, At, bt, Ut, Gt = (Ut = 10 + ((Rt = pt).filename && Rt.filename.length + 1 || 0), function(tt, pt, ht, Lt, Rt, At) {
                var bt = tt.length,
                  Ut = new Ze(Lt + bt + 5 * (1 + Math.floor(bt / 7e3)) + 8),
                  Gt = Ut.subarray(Lt, Ut.length - 8),
                  et = 0;
                if (!pt || 8 > bt)
                  for (var kt = 0; bt >= kt; kt += 65535) {
                    var mt = kt + 65535;
                    bt > mt ? et = Ok(Gt, et, tt.subarray(kt, mt)) : (Gt[kt] = At, et = Ok(Gt, et, tt.subarray(kt, bt)))
                  } else {
                    for (var Tt = fk[pt - 1], Ot = Tt >>> 13, rt = 8191 & Tt, ft = (1 << ht) - 1, Kt = new ye(32768), it = new ye(ft + 1), qt = Math.ceil(ht / 3), ot = 2 * qt, It = function(pt) {
                        return (tt[pt] ^ tt[pt + 1] << qt ^ tt[pt + 2] << ot) & ft
                      }, Qt = new Ne(25e3), Yt = new ye(288), Bt = new ye(32), Dt = 0, Mt = 0, Ct = (kt = 0, 0), jt = 0, lt = 0; bt > kt; ++kt) {
                      var Xt = It(kt),
                        st = 32767 & kt,
                        dt = it[Xt];
                      if (Kt[st] = dt, it[Xt] = st, kt >= jt) {
                        var Wt = bt - kt;
                        if ((Dt > 7e3 || Ct > 24576) && Wt > 423) {
                          et = rk(tt, Gt, 0, Qt, Yt, Bt, Mt, Ct, lt, kt - lt, et), Ct = Dt = Mt = 0, lt = kt;
                          for (var ut = 0; 286 > ut; ++ut) Yt[ut] = 0;
                          for (ut = 0; 30 > ut; ++ut) Bt[ut] = 0
                        }
                        var Pt = 2,
                          gt = 0,
                          Ft = rt,
                          nt = st - dt & 32767;
                        if (Wt > 2 && Xt == It(kt - nt))
                          for (var vt = Math.min(Ot, Wt) - 1, Zt = Math.min(32767, kt), yt = Math.min(258, Wt); Zt >= nt && --Ft && st != dt;) {
                            if (tt[kt + Pt] == tt[kt + Pt - nt]) {
                              for (var Nt = 0; yt > Nt && tt[kt + Nt] == tt[kt + Nt - nt]; ++Nt);
                              if (Nt > Pt) {
                                if (Pt = Nt, gt = nt, Nt > vt) break;
                                var wt = Math.min(nt, Nt - 2),
                                  xt = 0;
                                for (ut = 0; wt > ut; ++ut) {
                                  var Ht = kt - nt + ut + 32768 & 32767,
                                    Vt = Ht - Kt[Ht] + 32768 & 32767;
                                  Vt > xt && (xt = Vt, dt = Ht)
                                }
                              }
                            }
                            nt += (st = dt) - (dt = Kt[st]) + 32768 & 32767
                          }
                        if (gt) {
                          Qt[Ct++] = 268435456 | ze[Pt] << 18 | ae[gt];
                          var ct = 31 & ze[Pt],
                            zt = 31 & ae[gt];
                          Mt += we[ct] + xe[zt], ++Yt[257 + ct], ++Bt[zt], jt = kt + Pt, ++Dt
                        } else Qt[Ct++] = tt[kt], ++Yt[tt[kt]]
                      }
                    }
                    et = rk(tt, Gt, At, Qt, Yt, Bt, Mt, Ct, lt, kt - lt, et)
                  }
                return bk(Ut, 0, Lt + Ak(et) + 8)
              }(At = tt, null == (bt = pt).level ? 6 : bt.level, null == bt.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(At.length)))) : 12 + bt.mem, Ut, 0, !0)),
              et = Gt.length;
            return function(tt, pt) {
              var ht = pt.filename;
              if (tt[0] = 31, tt[1] = 139, tt[2] = 8, tt[8] = 2 > pt.level ? 4 : 9 == pt.level ? 2 : 0, tt[9] = 3, 0 != pt.mtime && ik(tt, 4, Math.floor(new Date(pt.mtime || Date.now()) / 1e3)), ht) {
                tt[3] = 8;
                for (var Lt = 0; ht.length >= Lt; ++Lt) tt[Lt + 10] = ht.charCodeAt(Lt)
              }
            }(Gt, pt), ik(Gt, et - 8, ht.d()), ik(Gt, et - 4, Lt), Gt
          }(function(tt) {
            var pt = tt.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(tt);
            for (var ht = new Ze(tt.length + (tt.length >>> 1)), Lt = 0, Rt = function(tt) {
                ht[Lt++] = tt
              }, At = 0; pt > At; ++At) {
              if (Lt + 5 > ht.length) {
                var bt = new Ze(Lt + 8 + (pt - At << 1));
                bt.set(ht), ht = bt
              }
              var Ut = tt.charCodeAt(At);
              128 > Ut ? Rt(Ut) : 2048 > Ut ? (Rt(192 | Ut >>> 6), Rt(128 | 63 & Ut)) : Ut > 55295 && 57344 > Ut ? (Rt(240 | (Ut = 65536 + (1047552 & Ut) | 1023 & tt.charCodeAt(++At)) >>> 18), Rt(128 | Ut >>> 12 & 63), Rt(128 | Ut >>> 6 & 63), Rt(128 | 63 & Ut)) : (Rt(224 | Ut >>> 12), Rt(128 | Ut >>> 6 & 63), Rt(128 | 63 & Ut))
            }
            return bk(ht, 0, Lt)
          }(nG(pt)), {
            mtime: 0
          });
          return {
            contentType: Qk,
            body: tt.buffer.slice(tt.byteOffset, tt.byteOffset + tt.byteLength),
            estimatedSize: tt.byteLength
          }
        }
        if (ht === ie.Base64) {
          const tt = function(tt) {
              return tt ? btoa(encodeURIComponent(tt).replace(/%([0-9A-F]{2})/g, ((tt, pt) => String.fromCharCode(parseInt(pt, 16))))) : tt
            }(nG(pt)),
            ht = (tt => "data=" + encodeURIComponent("string" == typeof tt ? tt : nG(tt)))(tt);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: ht,
            estimatedSize: new Blob([ht]).size
          }
        }
        const Lt = nG(pt);
        return {
          contentType: "application/json",
          body: Lt,
          estimatedSize: new Blob([Lt]).size
        }
      },
      jk = tt => {
        const pt = () => "sendBeacon" === tt.transport ? {
          url: Mk(tt.url, {
            compression: ie.Base64
          }),
          encodedBody: Ck(IR(IR({}, tt), {}, {
            compression: ie.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: Dk(tt.url, "compression"),
          encodedBody: Ck(IR(IR({}, tt), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let ht;
        try {
          ht = Ck(tt)
        } catch (ht) {
          if (IA(tt.compression, ZG(tt.url, "compression"))) return nb.error("Failed to gzip request body, sending uncompressed payload", ht), pt();
          throw ht
        }
        return ht && IA(tt.compression, ZG(tt.url, "compression")) && !((Lt = ht.body) instanceof ArrayBuffer ? oA(new Uint8Array(Lt)) : ArrayBuffer.isView(Lt) && oA(new Uint8Array(Lt.buffer, Lt.byteOffset, Lt.byteLength))) ? (Bk = !0, pt()) : {
          url: tt.url,
          encodedBody: ht
        };
        var Lt
      },
      lk = tt => {
        try {
          return jk(tt)
        } catch (At) {
          var pt;
          return nb.error(At), void(null === (pt = tt.callback) || void 0 === pt || pt.call(tt, {
            statusCode: 0,
            error: At
          }))
        }
      },
      Xk = function() {
        var tt = Hh((function*(tt) {
          const pt = yield function(tt) {
            return CA.apply(this, arguments)
          }(nG(tt.data), At.DEBUG, {
            rethrow: !0
          });
          if (!pt) return tt;
          const ht = yield pt.arrayBuffer();
          return IR(IR({}, tt), {}, {
            _encodedBody: {
              contentType: Qk,
              body: ht,
              estimatedSize: ht.byteLength
            }
          })
        }));
        return function(pt) {
          return tt.apply(this, arguments)
        }
      }(),
      sk = /Failed to fetch|NetworkError|Load failed/i,
      dk = tt => "TypeError" === (null == tt ? void 0 : tt.name) && sk.test((null == tt ? void 0 : tt.message) || ""),
      Wk = tt => {
        try {
          const pt = function(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof tt || !tt) return;
            const ht = tt.trim(),
              Lt = /^\d+\s*,/.test(ht) ? ht.slice(0, ht.indexOf(",")).trim() : ht;
            if (/^\d+$/.test(Lt)) {
              const tt = 1e3 * Math.min(Number(Lt), 300);
              return tt > 0 ? tt : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(Lt)) return;
            const Rt = /^\w{3} \w{3} /.test(Lt) ? Lt + " GMT" : Lt,
              At = Date.parse(Rt) - pt;
            return Number.isFinite(At) && At > 0 ? Math.min(At, UR) : void 0
          }(tt());
          return Mh(pt) ? void 0 : Math.min(pt, 3e4)
        } catch (tt) {
          return
        }
      },
      uk = tt => {
        const pt = lk(tt);
        if (!pt) return;
        const ht = new Rh;
        Ik.set(ht, !0);
        const {
          url: Lt,
          encodedBody: Rt
        } = pt;
        ht.open(tt.method || "GET", Lt, !0);
        const {
          contentType: At,
          body: bt
        } = null != Rt ? Rt : {};
        yb(tt.headers, (function(tt, pt) {
          ht.setRequestHeader(pt, tt)
        })), At && ht.setRequestHeader("Content-Type", At), tt.timeout && (ht.timeout = tt.timeout), ht.onreadystatechange = () => {
          if (4 === ht.readyState) {
            var pt;
            const Lt = {
              statusCode: ht.status,
              text: ht.responseText
            };
            if (200 === ht.status) try {
              Lt.json = JSON.parse(ht.responseText)
            } catch (tt) {}
            null === (pt = tt.callback) || void 0 === pt || pt.call(tt, Lt, Wk((() => ht.getResponseHeader("Retry-After"))))
          }
        }, ht.send(bt)
      },
      Pk = tt => {
        const pt = lk(tt);
        if (!pt) return;
        const {
          url: ht,
          encodedBody: Lt
        } = pt, {
          contentType: Rt,
          body: At,
          estimatedSize: bt
        } = null != Lt ? Lt : {}, Ut = new Headers;
        yb(tt.headers, (function(tt, pt) {
          Ut.append(pt, tt)
        })), Rt && Ut.append("Content-Type", Rt);
        let Gt = null,
          et = !1;
        if (Ah) {
          const pt = new Ah;
          Gt = {
            signal: pt.signal,
            timeout: setTimeout((() => {
              et = !0;
              try {
                pt.abort(mR("AbortError", "PostHog request timed out" + ((ht = tt.timeout) ? ` after ${ht}ms` : "")))
              } catch (tt) {
                mt(tt)
              }
              var ht
            }), tt.timeout)
          }
        }
        let kt = !1;
        const mt = pt => {
          var ht;
          kt || (kt = !0, et && "AbortError" === (null == pt ? void 0 : pt.name) || dk(pt) ? nb.warn(pt) : nb.error(pt), null === (ht = tt.callback) || void 0 === ht || ht.call(tt, {
            statusCode: 0,
            error: pt
          }))
        };
        let Tt = 0;
        const Ot = () => {
          Yk -= Tt, Tt = 0, Gt && clearTimeout(Gt.timeout)
        };
        try {
          const pt = IR({
              method: (null == tt ? void 0 : tt.method) || "GET",
              headers: Ut,
              referrerPolicy: "strict-origin",
              body: At,
              signal: null == Gt ? void 0 : Gt.signal
            }, tt.fetchOptions),
            Lt = null != bt ? bt : Mh(At) ? 0 : void 0;
          pt.keepalive = "POST" === pt.method && !tt._keepaliveDisabled && !1 !== pt.keepalive && pt.body === At && !Mh(Lt) && Lt >= 0 && 52428.8 > Yk + Lt, pt.keepalive && (Tt = Lt, Yk += Tt), Lh(ht, pt).then((pt => pt.text().then((ht => {
            var Lt;
            if (kt) return;
            const Rt = {
              statusCode: pt.status,
              text: ht
            };
            if (200 === pt.status) try {
              Rt.json = JSON.parse(ht)
            } catch (tt) {
              nb.error(tt)
            }
            kt = !0, Ot(), null === (Lt = tt.callback) || void 0 === Lt || Lt.call(tt, Rt, Wk((() => pt.headers.get("Retry-After"))))
          })))).catch((tt => {
            Ot(), mt(tt)
          })).finally(Ot)
        } catch (tt) {
          Ot(), mt(tt)
        }
      },
      gk = tt => {
        try {
          var pt;
          const {
            url: ht,
            encodedBody: Lt
          } = jk(tt), {
            contentType: Rt,
            body: At,
            estimatedSize: bt
          } = null != Lt ? Lt : {};
          if (!At) return;
          const Ut = At instanceof Blob ? At : new Blob([At], {
            type: Rt
          });
          if (th.sendBeacon(ht, Ut)) return;
          const Gt = Qh(tt.data) ? tt.data : null === (pt = tt.data) || void 0 === pt ? void 0 : pt.batch;
          if (Qh(Gt) && Gt.length > 1 && (null != bt ? bt : 0) > 16384) {
            const pt = Math.ceil(Gt.length / 2),
              ht = pt => Qh(tt.data) ? pt : IR(IR({}, tt.data), {}, {
                batch: pt
              });
            return gk(IR(IR({}, tt), {}, {
              data: ht(Gt.slice(0, pt))
            })), void gk(IR(IR({}, tt), {}, {
              data: ht(Gt.slice(pt))
            }))
          }
          nb.warn(`Beacon of ~${null!=bt?bt:0} bytes was rejected by the browser, falling back to ${Lh?"fetch":"XHR"}`), Lh ? Pk(IR(IR({}, tt), {}, {
            _keepaliveDisabled: !0
          })) : uk(tt)
        } catch (tt) {
          nb.warn("Beacon send failed", tt)
        }
      },
      Fk = (tt, pt, ht, Lt) => {
        const Rt = "query" === Lt ? "POST" === pt ? "sent_at" : "_" : void 0;
        return Mk(ht === ie.GZipJS ? Dk(tt, "compression") : tt, IR(IR({}, Rt ? {
          [Rt]: Date.now().toString()
        } : {}), ht === ie.GZipJS ? {} : {
          compression: ht
        }))
      },
      nk = (() => {
        const tt = [];
        return Lh && tt.push({
          transport: "fetch",
          method: Pk
        }), Rh && tt.push({
          transport: "XHR",
          method: uk
        }), (null == th ? void 0 : th.sendBeacon) && tt.push({
          transport: "sendBeacon",
          method: gk
        }), tt
      })();
    let vk = !qk && -1 === (null == Uh ? void 0 : Uh.indexOf("MSIE")) && -1 === (null == Uh ? void 0 : Uh.indexOf("Mozilla"));

    function Zk(tt, pt, ht) {
      var Lt, Rt, At;
      ht && (pt = IR(IR({}, pt), {}, {
        callback: tt => ht(tt)
      })), tt.__loaded ? vk ? tt.__request_queue.push(pt) : tt.rateLimiter.isServerRateLimited(pt.batchKey) ? pt.fireCallbackOnDrop && (null === (Rt = pt.callback) || void 0 === Rt || Rt.call(pt, {
        statusCode: 429
      })) : (pt.transport = pt.transport || tt.config.api_transport, pt.headers = IR(IR({}, tt.config.request_headers), pt.headers), pt.compression = "best-available" === pt.compression ? null !== (Lt = tt.compression) && void 0 !== Lt ? Lt : pt.compressionFallback : pt.compression, (Mh(tt.config.disable_beacon) ? tt.config.__preview_disable_beacon : tt.config.disable_beacon) && (pt.disableTransport = ["sendBeacon"]), pt.fetchOptions = pt.fetchOptions || tt.config.fetch_options, ((tt, pt) => {
        var ht, Lt, Rt;
        const At = IR(IR({}, tt), {}, {
          callback: null != pt ? pt : pt => {
            var ht;
            return null === (ht = tt.callback) || void 0 === ht ? void 0 : ht.call(tt, pt)
          }
        });
        At.timeout = At.timeout || 6e4;
        const bt = null !== (ht = At.transport) && void 0 !== ht ? ht : "fetch";
        "sendBeacon" === bt && Mh(At.compression) && At.data && (At.compression = ie.Base64), "POST" === At.method && At.data && ("capture-body" === At.timestampMode ? At.data = (tt => {
          var pt, ht;
          const Lt = (Qh(tt) ? tt : [tt]).map((tt => IR(IR({}, tt), tt.timestamp instanceof Date && !isNaN(tt.timestamp.getTime()) ? {
              timestamp: tt.timestamp.toISOString()
            } : {}))),
            Rt = Lt[0];
          return {
            api_key: null !== (pt = null == Rt || null === (ht = Rt.properties) || void 0 === ht ? void 0 : ht.token) && void 0 !== pt ? pt : null == Rt ? void 0 : Rt.token,
            batch: Lt,
            sent_at: (new Date).toISOString()
          }
        })(At.data) : "body" === At.timestampMode && (At.data = function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return Qh(tt) ? tt.map((tt => IR(IR({}, tt), {}, {
            sent_at: pt
          }))) : IR(IR({}, tt), {}, {
            sent_at: pt
          })
        }(At.data))), At.url = Fk(At.url, At.method, At.compression, At.timestampMode);
        const Ut = nk.filter((tt => !At.disableTransport || !tt.transport || !At.disableTransport.includes(tt.transport))),
          Gt = null !== (Lt = null === (Rt = function(tt, pt) {
            for (let ht = 0; tt.length > ht; ht++)
              if (pt(tt[ht])) return tt[ht]
          }(Ut, (tt => tt.transport === bt))) || void 0 === Rt ? void 0 : Rt.method) && void 0 !== Lt ? Lt : Ut[0].method;
        if (!Gt) throw new Error("No available transport method");
        const et = tt => {
          try {
            Gt(tt)
          } catch (tt) {
            var pt;
            dk(tt) ? nb.warn(tt) : nb.error(tt), null === (pt = At.callback) || void 0 === pt || pt.call(At, {
              statusCode: 0,
              error: tt
            })
          }
        };
        "sendBeacon" !== bt && !At.preferSyncCompression && At.data && At.compression === ie.GZipJS && bh && "undefined" != typeof Promise && !Bk ? Xk(At).then((tt => {
          et(tt)
        })).catch((pt => {
          if (QA(pt)) return Bk = !0, void et(IR(IR({}, At), {}, {
            compression: void 0,
            url: Fk(tt.url, tt.method, void 0, tt.timestampMode)
          }));
          (tt => {
            if (!tt || "object" != typeof tt) return !1;
            const pt = "name" in tt ? String(tt.name) : "";
            return QA(tt) || pt === qA
          })(pt) && (Bk = !0), et(At)
        })) : et(At)
      })(pt, ((Lt, Rt) => {
        var At, bt, Ut;
        tt.rateLimiter.checkForLimiting(Lt), 400 > Lt.statusCode || null === (At = (bt = tt.config).on_request_error) || void 0 === At || At.call(bt, Lt), ht ? ht(Lt, Rt) : null === (Ut = pt.callback) || void 0 === Ut || Ut.call(pt, Lt)
      }))) : pt.fireCallbackOnDrop && (null === (At = pt.callback) || void 0 === At || At.call(pt, {
        statusCode: 0
      }))
    }
    var yk = class {
      constructor(tt, pt) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = ah((null == pt ? void 0 : pt.flush_interval_ms) || 3e3, 250, 5e3, nb.createLogger("flush interval"), 3e3), this._sendRequest = tt
      }
      enqueue(tt) {
        this._queue.push(tt), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const tt = this._queue.length > 0 ? this._formatQueue() : {},
          pt = Object.values(tt);
        [...pt.filter((tt => 0 === tt.url.indexOf("/e"))), ...pt.filter((tt => 0 !== tt.url.indexOf("/e")))].map((tt => {
          this._sendRequestSafely(IR(IR({}, tt), {}, {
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
          const tt = this._formatQueue();
          for (const pt in tt) this._sendRequestSafely(tt[pt])
        }
      }
      _sendRequestSafely(tt, pt) {
        try {
          this._sendRequest(tt, pt)
        } catch (tt) {
          nb.error(tt)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const tt = {},
          pt = {};
        yb(this._queue, (ht => {
          var Lt;
          const Rt = ht,
            At = ((Rt ? Rt.batchKey : null) || Rt.url) + (Rt.batchGroup ? `:${Rt.batchGroup}` : "");
          Mh(tt[At]) && (tt[At] = IR(IR({}, Rt), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), pt[At] = []), null === (Lt = tt[At].data) || void 0 === Lt || Lt.push(Rt.data), Rt.callback && pt[At].push(Rt.callback)
        }));
        for (const ht in pt) {
          const Lt = pt[ht];
          Lt.length && (tt[ht].callback = tt => {
            for (const pt of Lt) pt(tt)
          })
        }
        return this._queue = [], tt
      }
    };
    const Nk = ["retriesPerformedSoFar"];
    var wk = class {
        constructor(tt) {
          this._instance = tt, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!Mh(Sp) && "onLine" in Sp.navigator) {
            if (this._areWeOnline = Sp.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, ab(Sp, "online", this._onlineListener), ab(Sp, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(tt, pt) {
          let {
            retriesPerformedSoFar: ht
          } = tt, Lt = jA(tt, Nk);
          dh(ht) && (Lt.url = Mk(Lt.url, {
            retry_count: ht
          })), Zk(this._instance, pt ? IR(IR({}, Lt), {}, {
            transport: pt
          }) : Lt, ((tt, pt) => {
            var Rt;
            if (200 !== tt.statusCode && (400 > tt.statusCode || tt.statusCode >= 500)) {
              if ((0 === tt.statusCode ? 3 : 10) > (null != ht ? ht : 0)) return void this._enqueue(IR({
                retriesPerformedSoFar: ht
              }, Lt), pt);
              0 === tt.statusCode && nb.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=ht?ht:0} retries.`)
            }
            null === (Rt = Lt.callback) || void 0 === Rt || Rt.call(Lt, tt)
          }))
        }
        _enqueue(tt, pt) {
          const ht = tt.retriesPerformedSoFar || 0;
          tt.retriesPerformedSoFar = ht + 1;
          const Lt = Math.max(function(tt) {
              const pt = 3e3 * Math.pow(2, tt),
                ht = pt / 2,
                Lt = Math.min(18e5, pt),
                Rt = (Math.random() - .5) * (Lt - ht);
              return Math.ceil(Lt + Rt)
            }(ht), null != pt ? pt : 0),
            Rt = Date.now() + Lt;
          this._queue.push({
            retryAt: Rt,
            requestOptions: tt
          });
          let At = `Enqueued failed request for retry in ${Lt}`;
          navigator.onLine || (At += " (Browser is offline)"), nb.warn(At), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const tt = Date.now(),
            pt = [],
            ht = this._queue.filter((ht => tt > ht.retryAt || (pt.push(ht), !1)));
          if (this._queue = pt, ht.length > 0)
            for (const {
                requestOptions: Lt
              }
              of ht) this.retriableRequest(Lt)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, Mh(Sp) || (this._onlineListener && (Sp.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (Sp.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: tt
            }
            of this._queue) try {
            this._instance._send_request(IR(IR({}, tt), {}, {
              callback: Qh(tt.data) ? void 0 : tt.callback,
              transport: "sendBeacon"
            }))
          } catch (Lt) {
            nb.error(Lt)
          }
          this._queue = []
        }
      },
      xk = class {
        constructor(tt) {
          this._instance = tt, this._updateScrollData = () => {
            var tt, pt, ht, Lt;
            this._context || (this._context = {});
            const Rt = this.scrollElement(),
              At = this.scrollY(),
              bt = Rt ? Math.max(0, Rt.scrollHeight - Rt.clientHeight) : 0,
              Ut = At + ((null == Rt ? void 0 : Rt.clientHeight) || 0),
              Gt = (null == Rt ? void 0 : Rt.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(At), this._context.maxScrollY = Math.max(At, null !== (tt = this._context.maxScrollY) && void 0 !== tt ? tt : 0), this._context.maxScrollHeight = Math.max(bt, null !== (pt = this._context.maxScrollHeight) && void 0 !== pt ? pt : 0), this._context.lastContentY = Ut, this._context.maxContentY = Math.max(Ut, null !== (ht = this._context.maxContentY) && void 0 !== ht ? ht : 0), this._context.maxContentHeight = Math.max(Gt, null !== (Lt = this._context.maxContentHeight) && void 0 !== Lt ? Lt : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const tt = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), tt
        }
        startMeasuringScrollPosition() {
          ab(Sp, "scroll", this._updateScrollData, {
            capture: !0
          }), ab(Sp, "scrollend", this._updateScrollData, {
            capture: !0
          }), ab(Sp, "resize", this._updateScrollData)
        }
        scrollElement() {
          var tt;
          if (!this._scrollRoot) return null == Sp || null === (tt = Sp.document) || void 0 === tt ? void 0 : tt.documentElement;
          {
            const tt = Qh(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const ht of tt) {
              var pt;
              const tt = null == Sp || null === (pt = Sp.document) || void 0 === pt ? void 0 : pt.querySelector(ht);
              if (tt) return tt
            }
          }
        }
        _scrollPosition(tt) {
          var pt, ht;
          const Lt = "y" === tt ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const tt = this.scrollElement();
            return tt && tt[Lt] || 0
          }
          return Sp ? "y" === tt ? Sp.scrollY || Sp.pageYOffset || (null === (pt = Sp.document) || void 0 === pt || null === (pt = pt.documentElement) || void 0 === pt ? void 0 : pt.scrollTop) || 0 : Sp.scrollX || Sp.pageXOffset || (null === (ht = Sp.document) || void 0 === ht || null === (ht = ht.documentElement) || void 0 === ht ? void 0 : ht.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const Hk = tt => pe(null == tt ? void 0 : tt.config.mask_personal_data_properties, null == tt ? void 0 : tt.config.custom_personal_data_properties, null == tt ? void 0 : tt.config.disable_capture_url_hashes);
    var Vk = class {
        constructor(tt, pt, ht, Lt) {
          this._onSessionIdCallback = tt => {
            const pt = this._getStored();
            if (pt && pt.sessionId === tt) return;
            const ht = {
              sessionId: tt,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [Ip]: ht
            })
          }, this._instance = tt, this._sessionIdManager = pt, this._persistence = ht, this._sessionSourceParamGenerator = Lt || Hk, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[Ip]
        }
        getSetOnceProps() {
          var tt;
          const pt = null === (tt = this._getStored()) || void 0 === tt ? void 0 : tt.props;
          return pt ? "r" in pt ? he(pt, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: pt.referringDomain,
            $pathname: pt.initialPathName,
            utm_source: pt.utm_source,
            utm_campaign: pt.utm_campaign,
            utm_medium: pt.utm_medium,
            utm_content: pt.utm_content,
            utm_term: pt.utm_term
          } : {}
        }
        getSessionProps() {
          const tt = {};
          return yb(Hb(this.getSetOnceProps()), ((pt, ht) => {
            "$current_url" === ht && (ht = "url"), tt[`$session_entry_${Kh(ht)}`] = pt
          })), tt
        }
      },
      ck = class {
        on(tt, pt) {
          return this._events[tt] || (this._events[tt] = []), this._events[tt].push(pt), () => {
            this._events[tt] = this._events[tt].filter((tt => tt !== pt))
          }
        }
        emit(tt, pt) {
          for (const ht of this._events[tt] || []) ht(pt);
          for (const ht of this._events["*"] || []) ht(tt, pt)
        }
        constructor() {
          this._events = {}
        }
      };
    const zk = vb("[SessionId]"),
      ak = 864e5;
    var Ek = class {
      on(tt, pt) {
        return this._eventEmitter.on(tt, pt)
      }
      constructor(tt, pt, ht) {
        var Lt;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new ck, this._sessionHasBeenIdleTooLong = (tt, pt) => !(!dh(tt) || !dh(pt)) && Math.abs(tt - pt) > this.sessionTimeoutMs, !tt.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === tt.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = tt.config, this._persistence = tt.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = pt || RU, this._windowIdGenerator = ht || RU;
        const Rt = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * ah(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, zk.createLogger("session_idle_timeout_seconds"), 1800), tt.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Rt + "_window_id", this._primary_window_exists_storage_key = "ph_" + Rt + "_primary_window_exists", this._canUseSessionStorage()) {
          const tt = MU._parse(this._window_id_storage_key),
            pt = MU._parse(this._primary_window_exists_storage_key);
          tt && !pt ? this._windowId = tt : MU._remove(this._window_id_storage_key), MU._set(this._primary_window_exists_storage_key, !0)
        }(null === (Lt = this._config.bootstrap) || void 0 === Lt ? void 0 : Lt.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(tt) {
        return Mh(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(tt), this._sessionId && tt(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((pt => pt !== tt))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && MU._is_supported()
      }
      _setWindowId(tt) {
        tt !== this._windowId && (this._windowId = tt, this._canUseSessionStorage() && MU._set(this._window_id_storage_key, tt))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? MU._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(tt) {
        const pt = this._lastPersistedActivityTimestamp;
        return !lh(pt) && !lh(tt) && 5e3 > Math.abs(tt - pt)
      }
      _setSessionId(tt, pt, ht) {
        const Lt = pt !== this._sessionActivityTimestamp,
          Rt = !(tt !== this._sessionId || ht !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = ht, this._sessionActivityTimestamp = pt, this._sessionId = tt, Rt && !Lt || Rt && this._isActivityChangeBelowGranularity(pt) || (this._lastPersistedActivityTimestamp = pt, this._persistence.register({
          [Jt]: [pt, tt, ht]
        }))
      }
      _useCrossTabRefreshHardening() {
        var tt;
        const pt = null === (tt = this._config) || void 0 === tt ? void 0 : tt.persistence_save_debounce_ms;
        return dh(pt) && pt > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Jt) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var tt;
        if (lh(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, pt, ht] = this._getSessionId();
        pt === this._sessionId && ht === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Jt]: [this._sessionActivityTimestamp, null !== (tt = this._sessionId) && void 0 !== tt ? tt : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [tt] = this._getSessionId(), pt = dh(tt) ? tt : 0, ht = dh(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(pt, ht)
      }
      _isSessionIdleAfterCrossTabRefresh(tt) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(tt, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const tt = this._persistence.props[Jt];
        return Qh(tt) && 2 === tt.length && tt.push(tt[0]), tt || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const ht = (tt => {
              const pt = tt.replace(/-/g, "");
              if (32 !== pt.length) throw new Error("Not a valid UUID");
              if ("7" !== pt[12]) throw new Error("Not a UUIDv7");
              return parseInt(pt.substring(0, 12), 16)
            })(tt);
            return ht > pt + 6e4 ? void zk.error("Bootstrap sessionID cannot be in the future") : ht
          } catch (tt) {
            return void zk.error("Invalid sessionID in bootstrap", tt)
          }
        }(tt);
        return !Mh(ht) && (pt ? this._pendingBootstrapSession = {
          sessionId: tt,
          sessionStartTimestamp: ht
        } : this._setSessionId(tt, (new Date).getTime(), ht), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && Sp && (Sp.removeEventListener(Vp, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && MU._remove(this._primary_window_exists_storage_key)
        }, ab(Sp, Vp, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const Lt = pt || (new Date).getTime(),
          Rt = this._sessionId;
        if (ht) this._lastCookieSyncTimestamp = Lt;
        else if (lh(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > Lt || Lt - this._lastCookieSyncTimestamp >= 1e3) {
          var At, bt;
          null === (At = (bt = this._persistence).syncCookieProperties) || void 0 === At || At.call(bt), this._lastCookieSyncTimestamp = Lt
        }
        let [, Ut, Gt] = this._getSessionId();
        const et = !Mh(Rt) && Ut !== Rt,
          kt = this._freshestActivityTimestamp();
        let mt = this._getWindowId();
        const Tt = this._pendingBootstrapSession,
          Ot = !!Tt && (Tt.sessionStartTimestamp > Lt + 6e4 || Lt - Tt.sessionStartTimestamp > ak),
          rt = Tt ? Ot : dh(Gt) && Math.abs(Lt - Gt) > ak;
        let ft = !1,
          Kt = et,
          it = !Ut || !!Tt;
        const qt = Ut;
        let ot = !it && !tt && this._sessionHasBeenIdleTooLong(Lt, kt);
        if (ot && (ot = this._isSessionIdleAfterCrossTabRefresh(Lt), ot || zk.info("cross-tab refresh kept the session alive", {
            sessionId: Ut
          }), [, Ut, Gt] = this._getSessionId(), ot || (it = !Ut || !!Tt)), it || ot || rt) {
          Kt = !1;
          const tt = Tt && !Ot;
          Ut = tt ? Tt.sessionId : this._sessionIdGenerator(), mt = this._windowIdGenerator(), zk.info("new session ID assigned", {
            sessionId: Ut,
            windowId: mt,
            bootstrapped: !!tt,
            changeReason: {
              noSessionId: it,
              activityTimeout: ot,
              sessionPastMaximumLength: rt
            }
          }), Gt = tt ? Tt.sessionStartTimestamp : Lt, this._pendingBootstrapSession = void 0, ft = !0
        } else mt || (mt = this._windowIdGenerator(), ft = !0), Kt = Kt || Ut !== qt, Kt && (zk.info("adopted cross-tab session id", {
          sessionId: Ut,
          windowId: mt
        }), ft = !0);
        const It = dh(kt) && tt && !rt ? kt : Lt,
          Qt = dh(Gt) ? Gt : (new Date).getTime();
        this._setWindowId(mt), this._setSessionId(Ut, It, Qt), tt || this._resetIdleTimer();
        const Yt = {
          noSessionId: it,
          activityTimeout: ot,
          sessionPastMaximumLength: rt,
          crossTabAdoption: Kt
        };
        return ft && this._sessionIdChangedHandlers.forEach((tt => tt(Ut, mt, Yt))), {
          sessionId: Ut,
          windowId: mt,
          sessionStartTimestamp: Qt,
          changeReason: ft ? Yt : void 0,
          lastActivityTimestamp: kt
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const tt = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: tt
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const Sk = function(tt, pt) {
      if (!tt) return !1;
      const ht = tt.userAgent;
      if (ht && zh(ht, pt)) return !0;
      try {
        const ht = null == tt ? void 0 : tt.userAgentData;
        if ((null == ht ? void 0 : ht.brands) && ht.brands.some((tt => zh(null == tt ? void 0 : tt.brand, pt)))) return !0
      } catch (tt) {}
      return !!tt.webdriver
    };

    function Jk() {
      return (Jk = Hh((function*() {
        const tt = null == th ? void 0 : th.userAgentData;
        if (null == tt ? void 0 : tt.getHighEntropyValues) try {
          const pt = yield tt.getHighEntropyValues(["model"]), ht = null == pt ? void 0 : pt.model;
          return Ch(ht) && ht.length > 0 ? ht : void 0
        } catch (tt) {
          return void nb.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", tt)
        }
      }))).apply(this, arguments)
    }

    function tm(tt, pt) {
      let ht = `$survey_${pt}/${tt.id}`;
      return tt.current_iteration && tt.current_iteration > 0 && (ht = `$survey_${pt}/${tt.id}/${tt.current_iteration}`), ht
    }

    function pm(tt) {
      var pt;
      return !!(null === (pt = tt.conditions) || void 0 === pt || null === (pt = pt.events) || void 0 === pt || null === (pt = pt.values) || void 0 === pt ? void 0 : pt.length)
    }
    const hm = (tt, pt) => {
        if (!(tt => {
            try {
              new RegExp(tt)
            } catch (tt) {
              return !1
            }
            return !0
          })(pt)) return !1;
        try {
          return new RegExp(pt).test(tt)
        } catch (tt) {
          return !1
        }
      },
      Lm = tt => tt.toLowerCase(),
      Rm = {
        exact: (tt, pt) => pt.some((pt => tt.some((tt => pt === tt)))),
        is_not: (tt, pt) => pt.every((pt => tt.every((tt => pt !== tt)))),
        regex: (tt, pt) => pt.some((pt => tt.some((tt => hm(pt, tt))))),
        not_regex: (tt, pt) => pt.every((pt => tt.every((tt => !hm(pt, tt))))),
        icontains: (tt, pt) => pt.map(Lm).some((pt => tt.map(Lm).some((tt => pt.includes(tt))))),
        not_icontains: (tt, pt) => pt.map(Lm).every((pt => tt.map(Lm).every((tt => !pt.includes(tt))))),
        gt: (tt, pt) => pt.some((pt => {
          const ht = parseFloat(pt);
          return !isNaN(ht) && tt.some((tt => ht > parseFloat(tt)))
        })),
        lt: (tt, pt) => pt.some((pt => {
          const ht = parseFloat(pt);
          return !isNaN(ht) && tt.some((tt => ht < parseFloat(tt)))
        }))
      };

    function Am(tt, pt) {
      return !tt || Object.entries(tt).every((tt => {
        let [ht, Lt] = tt;
        const Rt = null == pt ? void 0 : pt[ht];
        if (null == Rt) return !1;
        const At = Rm[Lt.operator];
        return !!At && At(Lt.values.map(String), [String(Rt)])
      }))
    }

    function bm(tt, pt, ht) {
      return nG({
        distinct_id: tt,
        userPropertiesToSet: pt,
        userPropertiesToSetOnce: ht
      })
    }
    const Um = "custom",
      Gm = "i.posthog.com",
      em = /^\/static\//,
      km = ["/s/", "/e/", "/i/"];
    var mm = class {
      constructor(tt) {
        this._regionCache = {}, this.instance = tt
      }
      get apiHost() {
        const tt = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === tt ? "https://us.i.posthog.com" : tt
      }
      get flagsApiHost() {
        const tt = this.instance.config.flags_api_host;
        return tt ? tt.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var tt;
        let pt = null === (tt = this.instance.config.ui_host) || void 0 === tt ? void 0 : tt.replace(/\/$/, "");
        return pt || (pt = this.apiHost.replace(`.${Gm}`, ".posthog.com")), "https://app.posthog.com" === pt ? "https://us.posthog.com" : pt
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : Um), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(tt) {
        if (!em.test(tt)) return;
        const pt = this.instance.config.asset_host;
        return "string" == typeof pt && pt.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(tt) {
        const pt = vG(tt);
        return pt ? pt.protocol + "//" + pt.host + pt.pathname : void 0
      }
      _prepareEndpoint(tt, pt, ht) {
        if ("ui" === tt) return ht;
        let Lt = ht;
        const Rt = this.instance.config.rewriteRequestPath;
        if (Rt) {
          var At;
          const tt = (null === (At = vG(ht)) || void 0 === At ? void 0 : At.href) || ht;
          Lt = Rt(new URL(tt)).toString()
        }
        if (Rt && "api" === tt && km.some((tt => 0 === pt.indexOf(tt)))) {
          const tt = this._urlKey(Lt);
          if (tt) {
            const pt = this.apiHost;
            let ht = this._ingestionEndpoints;
            (null == ht ? void 0 : ht.apiHost) === pt && ht.rewriteRequestPath === Rt || (ht = {
              apiHost: pt,
              rewriteRequestPath: Rt,
              urls: new Set
            }, this._ingestionEndpoints = ht), ht.urls.add(tt)
          }
        }
        return Lt
      }
      isIngestionEndpoint(tt) {
        const pt = this._ingestionEndpoints,
          ht = this._urlKey(tt);
        return (null == pt ? void 0 : pt.apiHost) === this.apiHost && pt.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!ht && pt.urls.has(ht)
      }
      endpointFor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (pt && (pt = "/" === pt[0] ? pt : `/${pt}`), "ui" === tt) return this._prepareEndpoint(tt, pt, this.uiHost + pt);
        if ("flags" === tt) return this._prepareEndpoint(tt, pt, this.flagsApiHost + pt);
        if ("assets" === tt) {
          const ht = this._staticAssetHostOverride(pt);
          if (ht) return this._prepareEndpoint(tt, pt, `${ht}${pt}`)
        }
        if (this.region === Um) return this._prepareEndpoint(tt, pt, this.apiHost + pt);
        const ht = Gm + pt;
        switch (tt) {
          case "assets":
            return this._prepareEndpoint(tt, pt, `https://${this.region}-assets.${ht}`);
          case "api":
            return this._prepareEndpoint(tt, pt, `https://${this.region}.${ht}`)
        }
      }
    };
    const Tm = vb("[Surveys]"),
      Om = tt => {
        try {
          const pt = (tt => ((tt, pt) => `seenSurvey_${function(tt){return tt.current_iteration&&tt.current_iteration>0?`${tt.id}_${tt.current_iteration}`:tt.id}(pt)}`)(0, tt))(tt);
          if (localStorage.getItem(pt)) return;
          localStorage.setItem(pt, "true")
        } catch (tt) {
          Tm.error("Failed to persist survey seen state", tt)
        }
      },
      rm = [Ie, Ye, Qe],
      fm = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Xe
      },
      Km = vb("[PostHog ExternalIntegrations]"),
      im = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var qm = class {
      constructor(tt) {
        this._instance = tt
      }
      _loadScript(tt, pt) {
        var ht, Lt;
        null === (ht = eh.__PosthogExtensions__) || void 0 === ht || null === (Lt = ht.loadExternalDependency) || void 0 === Lt || Lt.call(ht, this._instance, tt, (tt => {
          if (tt) return Km.error("failed to load script", tt);
          pt()
        }))
      }
      startIfEnabledOrStop() {
        var tt;
        for (const [Rt, At] of Object.entries(null !== (tt = this._instance.config.integrations) && void 0 !== tt ? tt : {})) {
          var pt, ht, Lt;
          At && !(null === (pt = eh.__PosthogExtensions__) || void 0 === pt || null === (pt = pt.integrations) || void 0 === pt ? void 0 : pt[Rt]) && this._loadScript(im[Rt], (() => {
            var tt;
            null === (tt = eh.__PosthogExtensions__) || void 0 === tt || null === (tt = tt.integrations) || void 0 === tt || null === (tt = tt[Rt]) || void 0 === tt || tt.start(this._instance)
          })), !At && (null === (ht = eh.__PosthogExtensions__) || void 0 === ht || null === (ht = ht.integrations) || void 0 === ht ? void 0 : ht[Rt]) && (null === (Lt = eh.__PosthogExtensions__) || void 0 === Lt || null === (Lt = Lt.integrations) || void 0 === Lt || null === (Lt = Lt[Rt]) || void 0 === Lt || Lt.stop())
        }
      }
    };
    const om = "autocapture",
      Im = "featureFlags",
      Qm = "logs",
      Ym = "surveys";
    var Bm = class {
        constructor(tt) {
          this._instance = tt
        }
        initialize() {}
        get(tt) {
          const pt = this._instance.persistence;
          if ("string" == typeof tt) return null == pt ? void 0 : pt.get_property(tt);
          const ht = {};
          for (const Lt of tt) {
            const tt = null == pt ? void 0 : pt.get_property(Lt);
            Mh(tt) || (ht[Lt] = tt)
          }
          return ht
        }
        set(tt, pt) {
          var ht;
          null === (ht = this._instance.persistence) || void 0 === ht || ht.register("string" == typeof tt ? {
            [tt]: pt
          } : tt)
        }
        remove(tt) {
          var pt;
          null === (pt = this._instance.persistence) || void 0 === pt || pt.unregister(tt)
        }
      },
      Dm = class {
        constructor(tt) {
          this.instance = tt, this._logger = nb, this.kv = new Bm(tt), this.onEvent = tt => de(this.instance._addCaptureHook(((pt, ht) => {
            if (ht) try {
              tt({
                event: pt,
                properties: ht.properties
              })
            } catch (tt) {
              this._logger.error("Browser extension event listener failed", tt)
            }
          }))), this.onRemoteConfig = tt => {
            const pt = pt => {
                try {
                  tt(pt)
                } catch (tt) {
                  this._logger.error("Browser extension remote config listener failed", tt)
                }
              },
              ht = this.instance._internalEventEmitter.on("extensionsRemoteConfig", pt);
            return this.instance._lastRemoteConfig && pt(this.instance._lastRemoteConfig), de(ht)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var tt;
          return null !== (tt = this.instance.get_property("$device_id")) && void 0 !== tt ? tt : this.distinctId
        }
        get deviceId() {
          const tt = this.instance.get_property(Dt);
          return "string" == typeof tt ? tt : void 0
        }
        get library() {
          return {
            name: At.LIB_NAME,
            version: At.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var tt, pt;
          return null !== (tt = null === (pt = this.instance.persistence) || void 0 === pt ? void 0 : pt.get_initial_props()) && void 0 !== tt ? tt : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var tt, pt, ht, Lt, Rt;
            const At = null === (tt = this.instance.sessionManager) || void 0 === tt ? void 0 : tt.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (pt = null == At ? void 0 : At.sessionId) && void 0 !== pt ? pt : "",
              windowId: null !== (ht = null == At ? void 0 : At.windowId) && void 0 !== ht ? ht : "",
              sessionStartTimestamp: null !== (Lt = null == At ? void 0 : At.sessionStartTimestamp) && void 0 !== Lt ? Lt : 0,
              lastActivityTimestamp: null !== (Rt = null == At ? void 0 : At.lastActivityTimestamp) && void 0 !== Rt ? Rt : 0
            }
          } catch (tt) {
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
          return Yh(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(tt) {
          let pt;
          switch (tt) {
            case Im:
            case "featureFlagsCommon":
              pt = this.instance.featureFlags;
              break;
            case Qm:
              pt = this.instance.logs;
              break;
            case Ym:
              pt = this.instance.surveys;
              break;
            case om:
              pt = this.instance.autocapture
          }
          return pt
        }
        capture(tt, pt, ht) {
          ht ? this.instance.capture(tt, pt, {
            timestamp: ht.timestamp,
            uuid: ht.uuid,
            $set: ht.set,
            $set_once: ht.setOnce
          }) : this.instance.capture(tt, pt)
        }
        registerDynamicEventProperties(tt) {
          return de(this.instance._registerExtensionEventProperties(tt))
        }
        sendRequest(tt) {
          var pt = this;
          return Hh((function*(tt) {
            let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var Lt;
            const Rt = null !== (Lt = ht.target) && void 0 !== Lt ? Lt : "api",
              At = pt.instance.requestRouter.endpointFor(Rt, tt),
              bt = "api" === Rt && "/i/v1/logs" === tt,
              Ut = {
                method: ht.method,
                url: ht.query ? Mk(At, ht.query) : At,
                data: ht.body,
                headers: ht.headers,
                timeout: ht.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: ht.transport,
                compression: ht.compression,
                compressionFallback: "flags" === ht.target && "best-available" === ht.compression ? mh.Base64 : void 0,
                timestampMode: ht.sentAt
              };
            return bt && (Ut.batchKey = "logs"), "sendBeacon" === ht.transport ? (pt.instance._send_request(Ut), {
              statusCode: 202
            }) : new Promise((tt => {
              Ut.callback = tt, pt.instance._send_request(Ut)
            }))
          })).apply(this, arguments)
        }
      };
    const Mm = {};
    let Cm = 0;
    const jm = () => {},
      lm = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      Xm = "Surveys module not available",
      sm = "sanitize_properties is deprecated. Use before_send instead",
      dm = "Invalid value for property_denylist config: ",
      Wm = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      um = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      Pm = tt => "$" === tt.charAt(0) && !rh(um, tt),
      gm = /^[A-Za-z0-9_-]{1,400}$/,
      Fm = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      nm = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      Zm = ["token", "distinct_id", jp],
      ym = "posthog",
      Nm = tt => {
        const pt = {};
        return tt && "unset" !== tt ? ("2025-11-30" > tt || (pt.strictMinimumDuration = !0), "2026-05-30" > tt || (pt.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > tt || (pt.streamNetworkBody = !0), "2026-08-30" > tt || (pt.captureJsonLd = !0), pt) : pt
      },
      wm = tt => {
        var pt;
        return IR({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: zb(null == ph ? void 0 : ph.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: jm,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != tt ? tt : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: hh && Ch(null == hh ? void 0 : hh.search) && -1 !== hh.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == Sp || null === (pt = Sp.location) || void 0 === pt ? void 0 : pt.protocol),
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
          on_request_error(tt) {
            nb.error("Bad HTTP status: " + tt.statusCode + " " + tt.text)
          },
          get_device_id: tt => tt,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: Hp,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: jm
        }, (tt => ({
          rageclick: tt && tt >= "2026-05-30" ? {
            content_ignorelist: VU,
            ignore_text_selection: !0
          } : !tt || "2025-11-30" > tt || {
            content_ignorelist: !0
          },
          capture_pageview: !tt || "2025-05-24" > tt || "history_change",
          session_recording: Nm(tt),
          external_scripts_inject_target: tt && tt >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: tt && tt >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: tt && tt >= "2026-05-30" ? 250 : 0,
          split_storage: !(!tt || "2026-05-30" > tt),
          detect_google_search_app: !(!tt || "2026-05-30" > tt),
          disable_capture_url_hashes: !(!tt || "2026-06-25" > tt),
          cookieWinsOnConflict: !(!tt || "unset" === tt || "2026-08-29" > tt)
        }))(tt))
      },
      xm = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      Hm = tt => {
        const pt = {};
        for (const [Rt, At] of xm) Mh(tt[Rt]) || (pt[At] = tt[Rt]);
        const ht = Nb({}, pt, tt),
          Lt = tt.__preview_external_dependency_versioned_paths;
        return Mh(Lt) || (Mh(tt.strict_script_versioning) && (ht.strict_script_versioning = !!Lt), Ch(Lt) && Mh(tt.asset_host) && (ht.asset_host = Lt)), Qh(tt.property_blacklist) && (Mh(tt.property_denylist) ? ht.property_denylist = tt.property_blacklist : Qh(tt.property_denylist) ? ht.property_denylist = [...tt.property_blacklist, ...tt.property_denylist] : nb.error(dm + tt.property_denylist)), ht
      };
    var Vm = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(tt) {
          nb.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = tt
        }
      },
      cm = class tt {
        _removeExtension(tt) {
          if (!tt) return;
          const pt = this._extensions.indexOf(tt); - 1 !== pt && this._extensions.splice(pt, 1)
        }
        _replaceExtension(tt, pt) {
          var ht;
          return this._removeExtension(tt), this._extensions.push(pt), null === (ht = pt.initialize) || void 0 === ht || ht.call(pt), pt
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const tt = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!tt && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let pt, ht, Lt;
          tt ? (pt = `persistence is set to '${this.config.persistence}'`, ht = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", Lt = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (pt = "persistence is disabled (disable_persistence is true)", ht = "on every page load", Lt = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${pt} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${ht}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${Lt}`)
        }
        _syncCookielessIdentity() {
          const tt = this.persistence;
          if (!tt || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || tt.load(!0);
          const pt = this.get_distinct_id();
          if (!pt || "$posthog_cookieless" === pt) {
            const pt = this.config.get_device_id(RU());
            this.register({
              distinct_id: pt,
              $device_id: pt
            }), tt.set_property(op, wp)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var tt, pt;
          return null !== (tt = null === (pt = this.featureFlags) || void 0 === pt ? void 0 : pt.hasLoadedFlags) && void 0 !== tt && tt
        }
        get flagsEndpointWasHit() {
          var tt, pt;
          return null !== (tt = null === (pt = this.featureFlags) || void 0 === pt ? void 0 : pt.hasLoadedFlags) && void 0 !== tt && tt
        }
        constructor() {
          var pt;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new Vm, this._personProcessingSetOncePropertiesSent = !1, this.version = At.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new ck, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = wm(), this.SentryIntegration = jG, this.sentryIntegration = tt => function(tt, pt) {
            const ht = CG(tt, pt);
            return {
              name: MG,
              processEvent: tt => ht(tt)
            }
          }(this, tt), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new xk(this), this.pageViewManager = new lG(this), this.rateLimiter = new Fe(this), this.requestRouter = new mm(this), this.consent = new CU(this), this.externalIntegrations = new qm(this);
          const ht = null !== (pt = tt.__defaultExtensionClasses) && void 0 !== pt ? pt : {};
          this.featureFlags = ht.featureFlags && new ht.featureFlags(this), this.toolbar = ht.toolbar && new ht.toolbar(this), this.surveys = ht.surveys && new ht.surveys(this), this.conversations = ht.conversations && new ht.conversations(this), this.logs = ht.logs && new ht.logs(this), this.metrics = ht.metrics && new ht.metrics(this), this.experiments = ht.experiments && new ht.experiments(this), this.exceptions = ht.exceptions && new ht.exceptions(this), this.people = {
            set: (tt, pt, ht) => {
              const Lt = Ch(tt) ? {
                [tt]: pt
              } : tt;
              this.setPersonProperties(Lt), null == ht || ht({})
            },
            set_once: (tt, pt, ht) => {
              const Lt = Ch(tt) ? {
                [tt]: pt
              } : tt;
              this.setPersonProperties(void 0, Lt), null == ht || ht({})
            }
          }, this.on("eventCaptured", (tt => nb.info(`send "${null==tt?void 0:tt.event}"`, tt)))
        }
        init(pt, ht, Lt) {
          if (Lt && Lt !== ym) {
            var Rt;
            const At = null !== (Rt = Mm[Lt]) && void 0 !== Rt ? Rt : new tt;
            return At._init(pt, ht, Lt), Mm[Lt] = At, Mm[ym][Lt] = At, At
          }
          return this._init(pt, ht, Lt)
        }
        _init(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ht = arguments.length > 2 ? arguments[2] : void 0;
          var Lt, Rt, bt;
          const Ut = Ch(tt) ? tt.trim() : "";
          if (!Ut) return nb.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var Gt;
          if (this.__loaded) return Ut !== (null === (Gt = this.config) || void 0 === Gt ? void 0 : Gt.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Ut}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = wm(pt.defaults), pt.debug = this._checkLocalStorageForDebug(pt.debug), this._originalUserConfig = pt, this._triggered_notifs = [], pt.person_profiles ? this._initialPersonProfilesConfig = pt.person_profiles : pt.process_person && (this._initialPersonProfilesConfig = pt.process_person);
          const et = wm(pt.defaults),
            kt = Hm(pt),
            mt = Nb({}, et, kt, {
              name: ht,
              token: Ut
            });
          Bh(et.rageclick) && Bh(kt.rageclick) && (mt.rageclick = Nb({}, et.rageclick, kt.rageclick)), Bh(et.session_recording) && Bh(kt.session_recording) && (mt.session_recording = Nb({}, et.session_recording, kt.session_recording)), this.set_config(mt), this.config.on_xhr_error && nb.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = pt.disable_compression ? void 0 : ie.GZipJS;
          const Tt = this._is_persistence_disabled(),
            Ot = !this._inCookielessMode();
          if (this.persistence = new Ke(this.config, Tt, !0, Ot), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Ke(IR(IR({}, this.config), {}, {
              persistence: "sessionStorage"
            }), Tt, !1, Ot), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !Tt && MU._is_supported()) {
            const tt = MU._parse(this._sessionRegisteredPropertiesStorageKey);
            Qh(tt) && tt.forEach((tt => {
              Ch(tt) && this._sessionRegisteredPropKeys.add(tt)
            }))
          } else MU._remove(this._sessionRegisteredPropertiesStorageKey);
          const rt = IR({}, this.persistence.props),
            ft = IR({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new yk(((tt, pt) => this._send_retriable_request(tt, pt)), this.config.request_queue_config), this._retryQueue = new wk(this), this.__request_queue = [];
          const Kt = this._inCookielessMode();
          Kt || (this.sessionManager = new Ek(this), this.sessionPropsManager = new Vk(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((tt, pt, ht) => {
            ((null == ht ? void 0 : ht.activityTimeout) || (null == ht ? void 0 : ht.sessionPastMaximumLength) || (null == ht ? void 0 : ht.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (nb.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Kt)
          }), 0)) : (nb.info("Initializing extensions synchronously"), this._initExtensions(Kt)), At.DEBUG = At.DEBUG || this.config.debug, At.DEBUG && nb.info("Starting in debug mode", {
            this: this,
            config: pt,
            thisC: IR({}, this.config),
            p: rt,
            s: ft
          }), this.config.identity_distinct_id && !(null === (Lt = pt.bootstrap) || void 0 === Lt ? void 0 : Lt.distinctID) && (pt.bootstrap = IR(IR({}, pt.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const it = null === (Rt = pt.bootstrap) || void 0 === Rt ? void 0 : Rt.distinctID;
          if (this._hasStableInitialDistinctId = !!it && !jh(it), null === (bt = pt.bootstrap) || void 0 === bt ? void 0 : bt.distinctID) {
            const tt = pt.bootstrap.distinctID,
              ht = this.get_distinct_id(),
              Lt = this.persistence.get_property(op);
            if (pt.bootstrap.isIdentifiedID && null != ht && ht !== tt && "anonymous" === Lt) this.identify(tt);
            else if (pt.bootstrap.isIdentifiedID && null != ht && ht !== tt && "identified" === Lt) nb.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const ht = this.config.get_device_id(RU()),
                Lt = pt.bootstrap.isIdentifiedID ? ht : tt;
              this.persistence.set_property(op, pt.bootstrap.isIdentifiedID ? xp : wp), this.register({
                distinct_id: tt,
                $device_id: Lt
              })
            }
          }
          if (Kt) this.register_once({
            distinct_id: Cp,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const tt = this.config.get_device_id(RU());
            this.register_once({
              distinct_id: tt,
              $device_id: tt
            }, ""), this.persistence.set_property(op, wp)
          }
          return ab(Sp, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), ab(Sp, "pageshow", (() => {
            var tt;
            this._isPageUnloading = !1, this._isShutdown || null === (tt = this._retryQueue) || void 0 === tt || tt.resume()
          })), pt.segment ? DG(this, (() => this._loaded())) : this._loaded(), Yh(this.config._onCapture) && this.config._onCapture !== jm && (nb.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (tt => this.config._onCapture(tt.event, tt)))), this.config.ip && nb.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return Jk.apply(this, arguments)
          }().then((tt => {
            tt && this.register({
              [Mt]: tt
            })
          })).catch(jm), this
        }
        _isSharedExtension(tt) {
          const pt = tt;
          return Ch(pt.name) && Yh(pt.setup)
        }
        _enrollExtension(tt, pt) {
          var ht = this;
          this._isSharedExtension(tt) ? pt.push(Hh((function*() {
            try {
              yield tt.setup(ht._getBrowserClientAdapter())
            } catch (ht) {
              nb.error(`Failed to set up extension "${tt.name}"`, ht);
              try {
                var pt;
                yield null === (pt = tt.dispose) || void 0 === pt ? void 0 : pt.call(tt)
              } catch (pt) {
                nb.error(`Failed to dispose extension "${tt.name}"`, pt)
              }
            }
          }))) : this._extensions.push(tt)
        }
        _enrollFeatureFlags() {
          var pt, ht, Lt, Rt = this;
          const At = null !== (pt = null === (ht = this.config.__extensionClasses) || void 0 === ht ? void 0 : ht.featureFlags) && void 0 !== pt ? pt : null === (Lt = tt.__defaultExtensionClasses) || void 0 === Lt ? void 0 : Lt.featureFlags;
          var bt, Ut, Gt;
          if (At)
            if (this.featureFlags && this.featureFlags instanceof At || (null === (bt = this._featureFlagsReloadingUnsubscribe) || void 0 === bt || bt.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new At(this)), Yh(this.featureFlags.onReloading) && Yh(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const tt = this.featureFlags;
                Hh((function*() {
                  try {
                    yield tt.setup(Rt._getBrowserClientAdapter())
                  } catch (pt) {
                    nb.error("Failed to set up feature flags", pt);
                    const Lt = Rt._featureFlagsReloadingUnsubscribe;
                    Rt._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == Lt || Lt()
                    } catch (tt) {
                      nb.error("Failed to unsubscribe feature flag reloading", tt)
                    }
                    try {
                      yield tt.dispose()
                    } catch (tt) {
                      nb.error("Failed to dispose feature flags", tt)
                    }
                  }
                }))()
              }
            } else null === (Ut = (Gt = this.featureFlags).initialize) || void 0 === Ut || Ut.call(Gt)
        }
        _initExtensions(pt) {
          const ht = performance.now(),
            Lt = IR(IR({}, tt.__defaultExtensionClasses), this.config.__extensionClasses),
            Rt = [];
          var At, bt, Ut, Gt, et, kt, mt, Tt;
          Lt.exceptions && this._extensions.push(this.exceptions = null !== (At = this.exceptions) && void 0 !== At ? At : new Lt.exceptions(this)), Lt.historyAutocapture && this._extensions.push(this.historyAutocapture = new Lt.historyAutocapture(this)), Lt.tracingHeaders && this._extensions.push(this.tracingHeaders = new Lt.tracingHeaders(this)), Lt.siteApps && this._extensions.push(this.siteApps = new Lt.siteApps(this)), Lt.sessionRecording && !pt && this._extensions.push(this.sessionRecording = new Lt.sessionRecording(this)), this.config.disable_scroll_properties || Rt.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), Lt.autocapture && this._enrollExtension(this.autocapture = new Lt.autocapture(this), Rt), Lt.surveys && this._enrollExtension(this.surveys = null !== (bt = this.surveys) && void 0 !== bt ? bt : new Lt.surveys(this), Rt), Lt.logs && this._enrollExtension(this.logs = null !== (Ut = this.logs) && void 0 !== Ut ? Ut : new Lt.logs(this), Rt), Lt.metrics && this._extensions.push(this.metrics = null !== (Gt = this.metrics) && void 0 !== Gt ? Gt : new Lt.metrics(this)), Lt.conversations && this._extensions.push(this.conversations = null !== (et = this.conversations) && void 0 !== et ? et : new Lt.conversations(this)), Lt.productTours && this._extensions.push(this.productTours = new Lt.productTours(this)), Lt.heatmaps && this._extensions.push(this.heatmaps = new Lt.heatmaps(this)), Lt.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new Lt.webVitalsAutocapture(this)), Lt.exceptionObserver && this._extensions.push(this.exceptionObserver = new Lt.exceptionObserver(this)), Lt.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new Lt.deadClicksAutocapture(this, QG)), Lt.toolbar && this._extensions.push(this.toolbar = null !== (kt = this.toolbar) && void 0 !== kt ? kt : new Lt.toolbar(this)), Lt.experiments && this._extensions.push(this.experiments = null !== (mt = this.experiments) && void 0 !== mt ? mt : new Lt.experiments(this)), Lt.webMCP && this._extensions.push(this.webMCP = null !== (Tt = this.webMCP) && void 0 !== Tt ? Tt : new Lt.webMCP(this)), this._extensions.forEach((tt => {
            tt.initialize && Rt.push((() => {
              var pt;
              null === (pt = tt.initialize) || void 0 === pt || pt.call(tt)
            }))
          })), Rt.push((() => {
            if (this._pendingRemoteConfig) {
              const tt = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((pt => {
                var ht;
                return null === (ht = pt.onRemoteConfig) || void 0 === ht ? void 0 : ht.call(pt, tt)
              }))
            }
          })), this._processInitTaskQueue(Rt, ht)
        }
        _processInitTaskQueue(tt, pt) {
          for (; tt.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - pt >= 30 && tt.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(tt, pt)
            }), 0));
            const ht = tt.shift();
            if (ht) try {
              ht()
            } catch (tt) {
              nb.error("Error initializing extension:", tt)
            }
          }
          const ht = Math.round(performance.now() - pt);
          this.register_for_session({
            [lp]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [Xp]: ht
          }), this.config.__preview_deferred_init_extensions && nb.info(`PostHog extensions initialized (${ht}ms)`)
        }
        _onRemoteConfig(tt) {
          if (!ph || !ph.body) return nb.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(tt)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = tt), this._lastRemoteConfig = tt, this.compression = void 0, tt.ok) {
            var pt;
            const ht = tt.config;
            ht.supportedCompression && !this.config.disable_compression && (this.compression = rh(ht.supportedCompression, ie.GZipJS) ? ie.GZipJS : rh(ht.supportedCompression, ie.Base64) ? ie.Base64 : void 0), (null === (pt = ht.analytics) || void 0 === pt ? void 0 : pt.endpoint) && (this.analyticsDefaultEndpoint = ht.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : Hp
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", tt), this._extensions.forEach((pt => {
            var ht;
            return null === (ht = pt.onRemoteConfig) || void 0 === ht ? void 0 : ht.call(pt, tt)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (tt) {
            nb.critical("`loaded` function failed", tt)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == hh ? void 0 : hh.hostname)) {
            const tt = hh.hostname,
              pt = this.config.internal_or_test_user_hostname;
            ("string" == typeof pt ? tt === pt : pt.test(tt)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new ve(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var tt;
          this.is_capturing() && this.config.request_batching && (null === (tt = this._requestQueue) || void 0 === tt || tt.enable())
        }
        _dom_loaded() {
          this.is_capturing() && Zb(this.__request_queue, (tt => this._send_retriable_request(tt))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var tt, pt, ht, Lt, Rt, At;
          this._isPageUnloading = !0, null === (tt = this.surveys) || void 0 === tt || null === (pt = tt.handlePageUnload) || void 0 === pt || pt.call(tt), null === (ht = this.metrics) || void 0 === ht || ht.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(zp), null === (Lt = this.logs) || void 0 === Lt || Lt.flushLogs("sendBeacon"), null === (Rt = this._requestQueue) || void 0 === Rt || Rt.unload(), null === (At = this._retryQueue) || void 0 === At || At.unload()) : this._shouldCapturePageleave() && this.capture(zp, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(tt) {
          Zk(this, tt)
        }
        _send_retriable_request(tt, pt) {
          this._retryQueue ? this._retryQueue.retriableRequest(tt, pt) : this._send_request(pt ? IR(IR({}, tt), {}, {
            transport: pt
          }) : tt)
        }
        _execute_array(tt) {
          Cm++;
          try {
            let pt;
            const ht = [],
              Lt = [],
              Rt = [];
            Zb(tt, (tt => {
              if (tt)
                if (pt = tt[0], Qh(pt)) Rt.push(tt);
                else if (Yh(tt)) try {
                tt.call(this)
              } catch (pt) {
                nb.error("Error executing queued PostHog call", tt, pt)
              } else Qh(tt) && "alias" === pt ? ht.push(tt) : Qh(tt) && -1 !== pt.indexOf("capture") && Yh(this[pt]) ? Rt.push(tt) : Lt.push(tt)
            }));
            const At = function(tt, pt) {
              Zb(tt, (function(tt) {
                try {
                  if (Qh(tt[0])) {
                    let ht = pt;
                    yb(tt, (function(tt) {
                      ht = ht[tt[0]].apply(ht, tt.slice(1))
                    }))
                  } else pt[tt[0]].apply(pt, tt.slice(1))
                } catch (pt) {
                  nb.error("Error executing queued PostHog call", tt, pt)
                }
              }))
            };
            At(ht, this), At(Lt, this), At(Rt, this)
          } finally {
            Cm--
          }
        }
        push(pt) {
          if (Cm > 0 && Qh(pt) && Ch(pt[0])) {
            const ht = tt.prototype[pt[0]];
            Yh(ht) && ht.apply(this, pt.slice(1))
          } else this._execute_array([pt])
        }
        get _facebookClickIdChannel() {
          return {
            property: lt,
            persistenceKey: Xt,
            cookieName: "_fbc",
            pattern: Fm,
            register: (tt, pt) => {
              var ht;
              return null === (ht = this.persistence) || void 0 === ht ? void 0 : ht.register({
                [Xt]: {
                  value: tt,
                  delivered: pt
                }
              })
            },
            unregister: () => {
              var tt;
              return null === (tt = this.persistence) || void 0 === tt ? void 0 : tt.unregister(Xt)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: st,
            persistenceKey: dt,
            cookieName: "_fbp",
            pattern: nm,
            register: (tt, pt) => {
              var ht;
              return null === (ht = this.persistence) || void 0 === ht ? void 0 : ht.register({
                [dt]: {
                  value: tt,
                  delivered: pt
                }
              })
            },
            unregister: () => {
              var tt;
              return null === (tt = this.persistence) || void 0 === tt ? void 0 : tt.unregister(dt)
            }
          }
        }
        _getPersistedMetaIdentifier(tt) {
          var pt;
          const ht = null === (pt = this.persistence) || void 0 === pt ? void 0 : pt.get_property(tt.persistenceKey);
          return Ch(ht) && tt.pattern.test(ht) ? {
            value: ht,
            delivered: !1
          } : Bh(ht) && Ch(ht.value) && tt.pattern.test(ht.value) ? {
            value: ht.value,
            delivered: !0 === ht.delivered
          } : void 0
        }
        _storeMetaIdentifier(tt, pt, ht) {
          return pt === (null == ht ? void 0 : ht.value) ? {
            value: pt,
            pending: !ht.delivered
          } : (tt.register(pt, !1), {
            value: pt,
            pending: !0
          })
        }
        _readMetaCookie(tt) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const pt = Sb(tt.cookieName);
          return Ch(pt) && tt.pattern.test(pt) ? pt : void 0
        }
        _updateFacebookClickId(tt, pt, ht, Lt) {
          if (!this.persistence) return;
          const Rt = this._facebookClickIdChannel;
          this.persistence.refreshKey(Rt.persistenceKey);
          const At = this._getPersistedMetaIdentifier(Rt);
          if (Lt) return void Rt.unregister();
          if (ht) return Ch(pt) && Fm.test(pt) ? this._storeMetaIdentifier(Rt, pt, At) : void Rt.unregister();
          const bt = Ch(tt) && gm.test(tt) ? tt : void 0,
            Ut = this._readMetaCookie(Rt);
          return Ut && ((tt, pt, ht) => {
            const Lt = tt.split(".");
            if (pt) return Lt[3] === pt;
            if (!ht) return !0;
            const Rt = ht.value.split(".");
            return Lt[3] === Rt[3] || Number(Lt[2]) > Number(Rt[2])
          })(Ut, bt, At) ? this._storeMetaIdentifier(Rt, Ut, At) : bt ? (null == At ? void 0 : At.value.split(".")[3]) === bt ? {
            value: At.value,
            pending: !At.delivered
          } : this._storeMetaIdentifier(Rt, `fb.1.${Date.now()}.${bt}`, At) : At ? {
            value: At.value,
            pending: !At.delivered
          } : void 0
        }
        _updateFacebookBrowserId(tt, pt, ht) {
          if (!this.persistence) return;
          const Lt = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(Lt.persistenceKey);
          const Rt = this._getPersistedMetaIdentifier(Lt);
          if (ht) return void Lt.unregister();
          if (pt) return Ch(tt) && nm.test(tt) ? this._storeMetaIdentifier(Lt, tt, Rt) : void Lt.unregister();
          const At = this._readMetaCookie(Lt);
          return At ? this._storeMetaIdentifier(Lt, At, Rt) : Rt ? {
            value: Rt.value,
            pending: !Rt.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(tt, pt) {
          if (!this.persistence) return;
          this.persistence.refreshKey(tt.persistenceKey);
          const ht = this._getPersistedMetaIdentifier(tt);
          (null == ht ? void 0 : ht.value) !== pt || ht.delivered || tt.register(pt, !0)
        }
        capture(tt, pt, ht) {
          var Lt, Rt;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void nb.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (Mh(tt) || !Ch(tt)) return void nb.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === tt && this._inCookielessMode()) return;
          const At = !this.config.opt_out_useragent_filter && this._is_bot();
          if (At && !this.config.__preview_capture_bot_pageviews) return;
          const bt = (null == ht ? void 0 : ht.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == bt ? void 0 : bt.isRateLimited) return void nb.critical("This capture call is ignored due to client rate limiting.");
          let Ut;
          (null == pt ? void 0 : pt.$current_url) && !Ch(null == pt ? void 0 : pt.$current_url) && (nb.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == pt || delete pt.$current_url), "$exception" !== tt || (null == ht ? void 0 : ht._originatedFromCaptureException) || nb.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Ut = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const Gt = new Date,
            et = (null == ht ? void 0 : ht.timestamp) || Gt,
            kt = kR(null == ht ? void 0 : ht.uuid, RU);
          let mt = {
            uuid: kt,
            event: tt,
            properties: this.calculateEventProperties(tt, pt || {}, et, kt)
          };
          "$pageview" === tt && this.config.__preview_capture_bot_pageviews && At && (mt.event = "$bot_pageview", mt.properties.$browser_type = "bot"), bt && (mt.properties.$lib_rate_limit_remaining_tokens = bt.remainingTokens);
          const Tt = "$feature_flag_called" === tt && !1 === mt.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == ht ? void 0 : ht.$set) && !Tt && (mt.$set = null == ht ? void 0 : ht.$set);
          const Ot = Bh(null == pt ? void 0 : pt.$set) ? pt.$set : void 0,
            rt = Qh(null == pt ? void 0 : pt.$unset) ? pt.$unset : [],
            ft = (null == ht ? void 0 : ht.$unset) || [],
            Kt = tt => {
              var pt;
              const Lt = !!(null == ht ? void 0 : ht.$set) && tt in ht.$set;
              return {
                hasProvided: Lt || !!Ot && tt in Ot,
                provided: Lt ? null == ht || null === (pt = ht.$set) || void 0 === pt ? void 0 : pt[tt] : null == Ot ? void 0 : Ot[tt],
                unset: -1 !== rt.indexOf(tt) || -1 !== ft.indexOf(tt)
              }
            },
            it = Kt(lt),
            qt = Kt(st),
            ot = [{
              channel: this._facebookClickIdChannel,
              hasProvided: it.hasProvided,
              update: this._updateFacebookClickId(null == Ut ? void 0 : Ut.fbclid, it.provided, it.hasProvided, it.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: qt.hasProvided,
              update: this._updateFacebookBrowserId(qt.provided, qt.hasProvided, qt.unset)
            }];
          for (const {
              channel: lt,
              hasProvided: st,
              update: dt
            }
            of ot) dt && !0 === mt.properties.$process_person_profile && dt.pending && !st && !Tt && (mt.$set = IR({
            [lt.property]: dt.value
          }, mt.$set));
          const It = null == ht ? void 0 : ht.$unset;
          It && (mt.$unset = It);
          const Qt = Tt ? void 0 : this._calculate_set_once_properties(null == ht ? void 0 : ht.$set_once, tt !== Ep, tt === ap);
          if (Qt && (mt.$set_once = Qt), (null == ht ? void 0 : ht._noTruncate) || (Yt = this.config.properties_string_max_length, mt = function(tt, pt) {
              const ht = new Set;
              return function tt(Lt, Rt) {
                if (Lt !== Object(Lt)) return pt ? pt(Lt) : Lt;
                if (ht.has(Lt)) return;
                let At;
                if (ht.add(Lt), Qh(Lt)) At = [], Zb(Lt, (pt => {
                  At.push(tt(pt))
                }));
                else {
                  const pt = {};
                  yb(nh(Lt) ? Vb(Lt) : Lt, ((Lt, Rt) => {
                    ht.has(Lt) || (pt[Rt] = tt(Lt, Rt))
                  })), At = pt
                }
                return At
              }(tt)
            }(mt, (tt => Ch(tt) ? tt.slice(0, Yt) : tt))), mt.timestamp = et, Mh(null == ht ? void 0 : ht.timestamp) || (mt.properties.$event_time_override_provided = !0, mt.properties.$event_time_override_system_time = Gt), Tt && (mt.properties = function(tt) {
              let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const ht = {},
                Lt = pt => {
                  void 0 !== tt[pt] && (ht[pt] = tt[pt])
                };
              return iA.forEach(Lt), pt.forEach(Lt), ht
            }(mt.properties, Zm)), tt === De || tt === Me) {
            const ht = null == pt ? void 0 : pt[Ce],
              Lt = null == pt ? void 0 : pt[je];
            Om({
              id: ht,
              current_iteration: Lt
            }), mt.$set = IR(IR({}, mt.$set), {}, {
              [tm({
                id: ht,
                current_iteration: Lt
              }, tt === Me ? "responded" : "dismissed")]: !0
            })
          } else tt === Be && (mt.$set = IR(IR({}, mt.$set), {}, {
            [le]: (new Date).toISOString()
          }));
          var Yt;
          if (tt === We) {
            const tt = null == pt ? void 0 : pt[Pe];
            tt && (mt.$set = IR(IR({}, mt.$set), {}, {
              [`${ue}/${tt}`]: (new Date).toISOString()
            }))
          }
          const Bt = IR(IR({}, mt.properties.$set), mt.$set);
          if (Dh(Bt) || this.setPersonPropertiesForFlags(Bt), !Xh(this.config.before_send)) {
            const tt = this._runBeforeSend(mt);
            if (!tt) return;
            mt = tt, mt.uuid = kR(mt.uuid, RU)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && Pm(tt) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const Dt = ot.filter((tt => {
            let {
              channel: pt,
              update: ht
            } = tt;
            var Lt, Rt, At;
            const bt = null !== (Lt = null === (Rt = mt.$set) || void 0 === Rt ? void 0 : Rt[pt.property]) && void 0 !== Lt ? Lt : Bh(null === (At = mt.properties) || void 0 === At ? void 0 : At.$set) ? mt.properties.$set[pt.property] : void 0;
            return (null == ht ? void 0 : ht.pending) && bt === ht.value
          }));
          this._internalEventEmitter.emit("eventCaptured", mt);
          const Mt = null !== (Lt = null == ht ? void 0 : ht._url) && void 0 !== Lt ? Lt : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            Ct = "recordings" === (null == ht ? void 0 : ht._batchKey) || /\/s\/(?:\?|$)/.test(Mt),
            jt = IR(IR(IR({
              method: "POST",
              url: Mt,
              data: mt,
              compression: "best-available",
              preferSyncCompression: null == ht ? void 0 : ht.send_instantly,
              timestampMode: Ct ? "body" : "capture-body",
              batchKey: null == ht ? void 0 : ht._batchKey
            }, Ct && (null === (Rt = mt.properties) || void 0 === Rt ? void 0 : Rt.$session_id) ? {
              batchGroup: mt.properties.$session_id + (mt.properties.$window_id ? `-${mt.properties.$window_id}` : "")
            } : {}), (null == ht ? void 0 : ht.transport) ? {
              transport: ht.transport
            } : {}), Dt.length ? {
              fireCallbackOnDrop: !0,
              callback: tt => {
                if (tt.statusCode >= 200 && 300 > tt.statusCode)
                  for (const {
                      channel: pt,
                      update: ht
                    }
                    of Dt) this._markMetaIdentifierDelivered(pt, ht.value)
              }
            } : {});
          if (!this.config.request_batching || ht && !(null == ht ? void 0 : ht._batchKey) || (null == ht ? void 0 : ht.send_instantly)) {
            var Xt;
            let tt;
            !jt.transport && !jt.callback && Dh(null !== (Xt = this.config.request_headers) && void 0 !== Xt ? Xt : {}) && this._isPageUnloading && (tt = "sendBeacon"), this._send_retriable_request(jt, tt)
          } else this._requestQueue.enqueue(jt);
          return mt
        }
        _addCaptureHook(tt) {
          return this.on("eventCaptured", (pt => tt(pt.event, pt)))
        }
        getExtension(tt) {
          var pt;
          return null === (pt = this._browserClientAdapter) || void 0 === pt ? void 0 : pt.getExtension(tt)
        }
        _getBrowserClientAdapter() {
          var tt;
          return null !== (tt = this._browserClientAdapter) && void 0 !== tt ? tt : this._browserClientAdapter = new Dm(this)
        }
        _registerExtensionEventProperties(tt) {
          this._extensionEventPropertyProducers.push(tt);
          let pt = !0;
          return () => {
            if (!pt) return;
            pt = !1;
            const ht = this._extensionEventPropertyProducers.indexOf(tt); - 1 !== ht && this._extensionEventPropertyProducers.splice(ht, 1)
          }
        }
        _processCookieIdentityChange() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var pt, ht, Lt;
          return !!(null === (pt = this.persistence) || void 0 === pt ? void 0 : pt.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (Lt = this.sessionPersistence) || void 0 === Lt || Lt.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (ht = this.featureFlags) || void 0 === ht || ht.reset(), tt && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(tt, pt, ht, Lt, At) {
          if (ht = ht || new Date, !this.persistence || !this.sessionPersistence) return pt;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const bt = At ? void 0 : this.persistence.remove_event_timer(tt);
          let Ut = IR({}, pt);
          if (Ut.token = this.config.token, Ut.$config_defaults = this.config.defaults, this._inCookielessMode() && (Ut[jp] = !0), "$snapshot" === tt) {
            const tt = IR(IR({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Ut.distinct_id = tt.distinct_id, (!Ch(Ut.distinct_id) && !sh(Ut.distinct_id) || jh(Ut.distinct_id)) && nb.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Ut
          }
          const Gt = function(tt, pt, ht) {
            let Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var At, bt, Ut, Gt;
            if (!Uh) return {};
            const et = tt ? [...wG, ...pt || []] : [],
              [kt, mt] = SL(Uh),
              [Tt, Ot] = function(tt) {
                for (let pt = 0; hR.length > pt; pt++) {
                  const [ht, Lt, Rt] = hR[pt], At = tt.match(ht);
                  if (At) {
                    const pt = Rt && tt.match(Rt) || At;
                    return [Lt, (null == pt ? void 0 : pt[1]) || ""]
                  }
                }
                return ["", ""]
              }(Uh),
              rt = function() {
                const tt = "u" > typeof navigator ? navigator : void 0;
                return (null == tt ? void 0 : tt.brave) ? {
                  brave: !0
                } : {}
              }(),
              ft = {};
            Mh(ht) || (ft.detectGoogleSearchApp = ht);
            const Kt = {},
              it = null === (At = navigator) || void 0 === At || null === (At = At.userAgentData) || void 0 === At ? void 0 : At.platform,
              qt = null === (bt = navigator) || void 0 === bt ? void 0 : bt.maxTouchPoints,
              ot = null == Sp || null === (Ut = Sp.screen) || void 0 === Ut ? void 0 : Ut.width,
              It = null == Sp || null === (Gt = Sp.screen) || void 0 === Gt ? void 0 : Gt.height,
              Qt = null == Sp ? void 0 : Sp.devicePixelRatio;
            Mh(it) || (Kt.userAgentDataPlatform = it), Mh(qt) || (Kt.maxTouchPoints = qt), Mh(ot) || (Kt.screenWidth = ot), Mh(It) || (Kt.screenHeight = It), Mh(Qt) || (Kt.devicePixelRatio = Qt);
            const Yt = Nb(Hb({
              $os: kt,
              $os_version: mt,
              $browser: cL(Uh, navigator.vendor, rt, ft),
              $webview_app: Tt,
              $webview_app_version: Ot,
              $device: JL(Uh),
              $device_type: tR(Uh, Kt),
              $timezone: uG(),
              $timezone_offset: Le()
            }), {
              $current_url: yG(Lt ? TR(null == hh ? void 0 : hh.href) : null == hh ? void 0 : hh.href, et, HG),
              $host: null == hh ? void 0 : hh.host,
              $pathname: null == hh ? void 0 : hh.pathname,
              $raw_user_agent: Uh.length > 1e3 ? Uh.substring(0, 997) + "..." : Uh,
              $browser_version: aL(Uh, navigator.vendor, rt, ft),
              $browser_language: EG(),
              $browser_language_prefix: SG(),
              $screen_height: null == Sp ? void 0 : Sp.screen.height,
              $screen_width: null == Sp ? void 0 : Sp.screen.width,
              $viewport_height: null == Sp ? void 0 : Sp.innerHeight,
              $viewport_width: null == Sp ? void 0 : Sp.innerWidth,
              $lib: Rt.LIB_NAME,
              $lib_version: Rt.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Rt.SDK_DIST_CHANNEL && (Yt.$sdk_dist_channel = Rt.SDK_DIST_CHANNEL), Yt
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: tt,
              windowId: pt
            } = this.sessionManager.checkAndGetSessionAndWindowId(At, ht.getTime(), !0);
            Ut.$session_id = tt, Ut.$window_id = pt
          }
          this.sessionPropsManager && Nb(Ut, this.sessionPropsManager.getSessionProps());
          try {
            var et;
            if (this.sessionRecording) {
              const pt = this.sessionRecording.sdkDebugProperties,
                ht = !this._replayDebugPropertiesPaused && Pm(tt);
              for (const tt in pt)(ht || rh(Wm, tt)) && (Ut[tt] = pt[tt])
            }
            Ut.$sdk_debug_retry_queue_size = null === (et = this._retryQueue) || void 0 === et ? void 0 : et.length
          } catch (tt) {
            Ut.$sdk_debug_error_capturing_properties = String(tt)
          }
          let kt;
          if (this.requestRouter.region === Um && (Ut.$lib_custom_api_host = this.config.api_host), kt = "$pageview" !== tt || At ? "$pageleave" !== tt || At ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(ht) : this.pageViewManager.doPageView(ht, Lt), Ut = Nb(Ut, kt), "$pageview" === tt && ph && (Ut.title = ph.title), !Mh(bt)) {
            const tt = ht.getTime() - bt;
            Ut.$duration = parseFloat((tt / 1e3).toFixed(3))
          }
          Uh && this.config.opt_out_useragent_filter && (Ut.$browser_type = this._is_bot() ? "bot" : "browser");
          const mt = this.persistence.properties(),
            Tt = this.sessionPersistence.properties(),
            Ot = Ut.$groups,
            rt = mt.$groups;
          Bh(Ot) && !Dh(Ot) && (Ut.$groups = IR(IR({}, Bh(rt) ? rt : {}), Ot)), yb(["$referrer", "$referring_domain"], (tt => {
            tt in mt && delete Tt[tt]
          }));
          const ft = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Rt of this._extensionEventPropertyProducers.slice()) try {
              Nb(ft, Rt())
            } catch (tt) {
              nb.error("Failed to produce browser extension event properties", tt)
            }
          Ut = Nb({}, Gt, mt, Tt, IR(IR({}, ft), Ut)), Ut.$is_identified = this._isIdentified(), Qh(this.config.property_denylist) ? yb(this.config.property_denylist, (function(tt) {
            delete Ut[tt]
          })) : nb.error(dm + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Kt = this.config.sanitize_properties;
          Kt && (nb.error(sm), Ut = Kt(Ut, tt));
          const it = this._hasPersonProcessing();
          return Ut.$process_person_profile = it, it && !At && this._requirePersonProcessing("_calculate_event_properties"), Ut
        }
        _calculate_set_once_properties(tt) {
          let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var Lt;
          if (!this.persistence || !this._hasPersonProcessing()) return tt;
          if (this._personProcessingSetOncePropertiesSent && !ht) return tt;
          const Rt = this.persistence.get_initial_props(),
            At = null === (Lt = this.sessionPropsManager) || void 0 === Lt ? void 0 : Lt.getSetOnceProps();
          let bt = Nb({}, Rt, At || {}, tt || {});
          const Ut = this.config.sanitize_properties;
          return Ut && (nb.error(sm), bt = Ut(bt, "$set_once")), pt && (this._personProcessingSetOncePropertiesSent = !0), Dh(bt) ? void 0 : bt
        }
        register(tt, pt) {
          var ht;
          null === (ht = this.persistence) || void 0 === ht || ht.register(tt, pt)
        }
        register_once(tt, pt, ht) {
          var Lt;
          null === (Lt = this.persistence) || void 0 === Lt || Lt.register_once(tt, pt, ht)
        }
        register_for_session(tt) {
          var pt, ht;
          null === (pt = this.persistence) || void 0 === pt || pt.syncCookieProperties(), this._processCookieIdentityChange(), null === (ht = this.sessionPersistence) || void 0 === ht || ht.register(tt), Object.keys(tt).forEach((tt => this._sessionRegisteredPropKeys.add(tt))), this._persistSessionRegisteredPropKeys()
        }
        unregister(tt) {
          var pt;
          null === (pt = this.persistence) || void 0 === pt || pt.unregister(tt)
        }
        unregister_for_session(tt) {
          var pt;
          null === (pt = this.sessionPersistence) || void 0 === pt || pt.unregister(tt), this._sessionRegisteredPropKeys.delete(tt), this._persistSessionRegisteredPropKeys()
        }
        _register_single(tt, pt) {
          this.register({
            [tt]: pt
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((tt => {
            var pt;
            null === (pt = this.sessionPersistence) || void 0 === pt || pt.unregister(tt)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var tt;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (tt = this.sessionPersistence) || void 0 === tt ? void 0 : tt._disabled) || !MU._is_supported()) return void MU._remove(this._sessionRegisteredPropertiesStorageKey);
          const pt = [];
          this._sessionRegisteredPropKeys.forEach((tt => pt.push(tt))), pt.length > 0 ? MU._set(this._sessionRegisteredPropertiesStorageKey, pt) : MU._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(tt, pt) {
          var ht;
          return null === (ht = this.featureFlags) || void 0 === ht ? void 0 : ht.getFeatureFlag(tt, pt)
        }
        getFeatureFlagPayload(tt) {
          var pt;
          return null === (pt = this.featureFlags) || void 0 === pt ? void 0 : pt.getFeatureFlagPayload(tt)
        }
        getFeatureFlagResult(tt, pt) {
          var ht;
          return null === (ht = this.featureFlags) || void 0 === ht ? void 0 : ht.getFeatureFlagResult(tt, pt)
        }
        getAllFeatureFlags() {
          var tt, pt;
          return null !== (tt = null === (pt = this.featureFlags) || void 0 === pt ? void 0 : pt.getAllFeatureFlags()) && void 0 !== tt ? tt : []
        }
        isFeatureEnabled(tt, pt) {
          var ht, Lt;
          return null !== (ht = null === (Lt = this.featureFlags) || void 0 === Lt ? void 0 : Lt.isFeatureEnabled(tt, pt)) && void 0 !== ht ? ht : null == pt ? void 0 : pt.defaultValue
        }
        reloadFeatureFlags() {
          var tt;
          null === (tt = this.featureFlags) || void 0 === tt || tt.reloadFeatureFlags()
        }
        updateFlags(tt, pt, ht) {
          var Lt;
          null === (Lt = this.featureFlags) || void 0 === Lt || Lt.updateFlags(tt, pt, ht)
        }
        updateEarlyAccessFeatureEnrollment(tt, pt, ht) {
          var Lt;
          null === (Lt = this.featureFlags) || void 0 === Lt || Lt.updateEarlyAccessFeatureEnrollment(tt, pt, ht)
        }
        getEarlyAccessFeatures(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ht = arguments.length > 2 ? arguments[2] : void 0;
          var Lt;
          return null === (Lt = this.featureFlags) || void 0 === Lt ? void 0 : Lt.getEarlyAccessFeatures(tt, pt, ht)
        }
        on(tt, pt) {
          return this._internalEventEmitter.on(tt, pt)
        }
        onFeatureFlags(tt) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(tt) : (tt([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(tt) {
          return this.surveys ? this.surveys.onSurveysLoaded(tt) : (tt([], {
            isLoaded: !1,
            error: Xm
          }), () => {})
        }
        onSessionId(tt) {
          var pt, ht;
          return null !== (pt = null === (ht = this.sessionManager) || void 0 === ht ? void 0 : ht.onSessionId(tt)) && void 0 !== pt ? pt : () => {}
        }
        getSurveys(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(tt, pt) : tt([], {
            isLoaded: !1,
            error: Xm
          })
        }
        getActiveMatchingSurveys(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(tt, pt) : tt([], {
            isLoaded: !1,
            error: Xm
          })
        }
        onActiveMatchingSurveysChanged(tt) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(tt) : (tt([], {
            isLoaded: !1,
            error: Xm
          }), () => {})
        }
        renderSurvey(tt, pt) {
          var ht;
          null === (ht = this.surveys) || void 0 === ht || ht.renderSurvey(tt, pt)
        }
        displaySurvey(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fm;
          var ht;
          null === (ht = this.surveys) || void 0 === ht || ht.displaySurvey(tt, pt)
        }
        cancelPendingSurvey(tt) {
          var pt;
          null === (pt = this.surveys) || void 0 === pt || pt.cancelPendingSurvey(tt)
        }
        canRenderSurvey(tt) {
          var pt, ht;
          return null !== (pt = null === (ht = this.surveys) || void 0 === ht ? void 0 : ht.canRenderSurvey(tt)) && void 0 !== pt ? pt : {
            visible: !1,
            disabledReason: Xm
          }
        }
        canRenderSurveyAsync(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var ht, Lt;
          return null !== (ht = null === (Lt = this.surveys) || void 0 === Lt ? void 0 : Lt.canRenderSurveyAsync(tt, pt)) && void 0 !== ht ? ht : Promise.resolve({
            visible: !1,
            disabledReason: Xm
          })
        }
        _validateIdentifyId(tt) {
          return !tt || jh(tt) ? (nb.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === tt ? (nb.critical(`The string "${tt}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(tt.toLowerCase()) && !["undefined", "null"].includes(tt.toLowerCase()) || (nb.critical(`The string "${tt}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(tt, pt, ht) {
          if (!this.__loaded || !this.persistence) return nb.uninitializedWarning("posthog.identify");
          if (sh(tt) && (tt = tt.toString(), nb.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(tt)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const Lt = this.get_distinct_id(),
            Rt = this.persistence.syncCookieProperties() && this.get_distinct_id() !== Lt,
            At = this._processCookieIdentityChange(!1),
            bt = this.persistence._beginCookieSyncSuppression();
          let Ut = !1;
          try {
            const Lt = this.get_distinct_id();
            this.register({
              $user_id: tt
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: Lt
            }, ""), tt !== Lt && tt !== this.get_property("__alias") && (this.unregister(Ct), this.register({
              distinct_id: tt
            }));
            const bt = (this.persistence.get_property("$user_state") || "anonymous") === wp,
              et = tt !== Lt,
              kt = !et && bt;
            if (et && bt) {
              var Gt;
              const Rt = this.config.reuseAnonymousId ? {
                distinct_id: tt
              } : {
                distinct_id: tt,
                $anon_distinct_id: Lt
              };
              this.persistence.set_property(op, xp), this.setPersonPropertiesForFlags({
                $set: pt || {},
                $set_once: ht || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Rt, {
                $set: pt || {},
                $set_once: ht || {}
              }) && (this._cachedPersonProperties = bm(tt, pt, ht)), null === (Gt = this.featureFlags) || void 0 === Gt || Gt.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : Lt)
            } else if (kt) {
              this.persistence.set_property(op, xp);
              const Lt = pt || {},
                Rt = ht || {};
              this.setPersonPropertiesForFlags({
                $set: Lt,
                $set_once: Rt
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: Lt,
                $set_once: Rt
              }) && (this._cachedPersonProperties = bm(tt, pt, ht))
            } else(pt || ht) && this.setPersonProperties(pt, ht);
            et || Rt || At ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Kt)) : kt && (pt || ht) && this.reloadFeatureFlags(), Ut = !0
          } finally {
            bt && this.persistence._endCookieSyncSuppression(Ut)
          }
        }
        setPersonProperties(tt, pt) {
          if (!tt && !pt) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const ht = bm(this.get_distinct_id(), tt, pt);
          this._cachedPersonProperties !== ht ? (this.setPersonPropertiesForFlags({
            $set: tt || {},
            $set_once: pt || {}
          }, !0), this.capture("$set", {
            $set: tt || {},
            $set_once: pt || {}
          }) && (this._cachedPersonProperties = ht)) : nb.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(tt) {
          var pt;
          const ht = (Qh(tt) ? tt : [tt]).filter((tt => Ch(tt) && tt.length > 0));
          0 !== ht.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (pt = this.featureFlags) || void 0 === pt || pt.unsetPersonPropertiesForFlags(ht, !0), this.capture("$set", {
            $unset: ht
          }), this._cachedPersonProperties = null)
        }
        group(tt, pt, ht) {
          var Lt;
          if (!tt || !pt) return void nb.error("posthog.group requires a group type and group key");
          null === (Lt = this.persistence) || void 0 === Lt || Lt.syncCookieProperties(), this._processCookieIdentityChange();
          const Rt = this.getGroups(),
            At = Rt[tt] !== pt;
          if (At && this.resetGroupPropertiesForFlags(tt), this.register({
              $groups: IR(IR({}, Rt), {}, {
                [tt]: pt
              })
            }), (At || ht) && this._hasPersonProcessing()) {
            const Lt = {
              $group_type: tt,
              $group_key: pt
            };
            ht && (Lt.$group_set = ht), this.capture(Ep, Lt)
          }
          ht && this.setGroupPropertiesForFlags({
            [tt]: ht
          }), At && !ht && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(tt) {
          let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var ht;
          null === (ht = this.featureFlags) || void 0 === ht || ht.setPersonPropertiesForFlags(tt, pt)
        }
        resetPersonPropertiesForFlags() {
          let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var pt;
          null === (pt = this.featureFlags) || void 0 === pt || pt.resetPersonPropertiesForFlags(tt)
        }
        setGroupPropertiesForFlags(tt) {
          let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var ht;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (ht = this.featureFlags) || void 0 === ht || ht.setGroupPropertiesForFlags(tt, pt))
        }
        resetGroupPropertiesForFlags(tt) {
          var pt;
          null === (pt = this.featureFlags) || void 0 === pt || pt.resetGroupPropertiesForFlags(tt)
        }
        reset(tt) {
          const pt = Wh(tt) ? tt : null == tt ? void 0 : tt.resetDeviceID,
            ht = Wh(tt) || null == tt ? void 0 : tt.bootstrap;
          this._reset(pt, !1, ht)
        }
        _reset(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            ht = arguments.length > 2 ? arguments[2] : void 0;
          var Lt, Rt, At, bt, Ut, Gt;
          if (nb.info("reset"), !this.__loaded) return nb.uninitializedWarning("posthog.reset");
          const et = null == ht ? void 0 : ht.sessionID;
          this.config.bootstrap = ht || (null === (Lt = this._originalUserConfig) || void 0 === Lt ? void 0 : Lt.bootstrap) || {}, null === (Rt = this.featureFlags) || void 0 === Rt || null === (At = Rt.updateConfig) || void 0 === At || At.call(Rt, this.config, this._shouldDisableFlags());
          const kt = this.get_property(Dt),
            mt = this.get_property(Mt),
            Tt = this.get_property(xt);
          null === (bt = this.sessionRecording) || void 0 === bt || bt.flushBeforeIdentityReset();
          const Ot = this.is_capturing();
          pt || this.consent.reset(), pt || !Ot || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const rt = null === (Ut = this.persistence) || void 0 === Ut || null === (Gt = Ut._beginCookieSyncSuppression) || void 0 === Gt ? void 0 : Gt.call(Ut),
            ft = this._isConsentTransition;
          this._isConsentTransition = ft || pt;
          let Kt = !1;
          try {
            var it, qt, ot, It, Qt, Yt, Bt, Ct, jt, lt, Xt, st, dt;
            if (null === (it = this.persistence) || void 0 === it || it.clear(), null === (qt = this.sessionPersistence) || void 0 === qt || qt.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), Mh(Tt) || null === (lt = this.persistence) || void 0 === lt || lt.register({
                $session_recording_remote_config: Tt
              }), null === (ot = this.surveys) || void 0 === ot || ot.reset(), null === (It = this.featureFlags) || void 0 === It || It.reset(), null === (Qt = this.conversations) || void 0 === Qt || Qt.reset(), null === (Yt = this.logs) || void 0 === Yt || Yt.reset(), null === (Bt = this.metrics) || void 0 === Bt || Bt.reset(), null === (Ct = this.persistence) || void 0 === Ct || Ct.set_property("$user_state", "anonymous"), null === (jt = this.sessionManager) || void 0 === jt || jt.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: Cp,
              $device_id: null
            }, "");
            else {
              const pt = this.config.get_device_id(RU());
              this.register_once({
                distinct_id: pt,
                $device_id: tt ? pt : kt
              }, ""), tt || Mh(mt) || this.register({
                [Mt]: mt
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), ht && (ht.distinctID && !this._inCookielessMode() && (null === (dt = this.persistence) || void 0 === dt || dt.set_property("$user_state", ht.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: ht.distinctID
              })), null === (Xt = this.featureFlags) || void 0 === Xt || Xt.initialize(), !Xh(et) && !(null === (st = this.sessionManager) || void 0 === st ? void 0 : st.setBootstrapSessionId(et, !0)))) {
              const tt = IR({}, ht);
              delete tt.sessionID, this.config.bootstrap = tt
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Kt = !0
          } finally {
            var Wt, ut;
            this._isConsentTransition = ft, rt && (null === (Wt = this.persistence) || void 0 === Wt || null === (ut = Wt._endCookieSyncSuppression) || void 0 === ut || ut.call(Wt, Kt))
          }
          this.reloadFeatureFlags()
        }
        shutdown(tt) {
          var pt = this;
          return Hh((function*() {
            if (!pt.__loaded) return void nb.uninitializedWarning("posthog.shutdown");
            pt._isShutdown = !0, clearTimeout(pt._extensionInitTimeout), pt._extensionInitTimeout = void 0;
            const tt = pt._featureFlagsReloadingUnsubscribe;
            pt._featureFlagsReloadingUnsubscribe = void 0;
            for (const ht of [() => {
                var tt;
                return null === (tt = pt.sessionRecording) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = pt.logs) || void 0 === tt ? void 0 : tt.flushLogs("sendBeacon")
              }, () => {
                var tt;
                return null === (tt = pt.metrics) || void 0 === tt ? void 0 : tt.flush("sendBeacon")
              }, () => {
                var tt;
                return null === (tt = pt.metrics) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = pt.logs) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = pt.surveys) || void 0 === tt ? void 0 : tt.dispose()
              }, () => {
                var tt;
                return null === (tt = pt.autocapture) || void 0 === tt ? void 0 : tt.dispose()
              }, () => null == tt ? void 0 : tt(), () => {
                var tt;
                return null === (tt = pt._requestQueue) || void 0 === tt ? void 0 : tt.unload()
              }, () => {
                var tt;
                return null === (tt = pt._retryQueue) || void 0 === tt ? void 0 : tt.unload()
              }, () => {
                var tt;
                return null === (tt = pt.featureFlags) || void 0 === tt ? void 0 : tt.destroy()
              }, () => {
                var tt;
                return null === (tt = pt.persistence) || void 0 === tt ? void 0 : tt.destroy()
              }, () => {
                var tt;
                return null === (tt = pt.sessionPersistence) || void 0 === tt ? void 0 : tt.destroy()
              }]) try {
              const tt = ht();
              tt && Yh(tt.then) && tt.then(void 0, (tt => {
                nb.error("Error during shutdown", tt)
              }))
            } catch (tt) {
              nb.error("Error during shutdown", tt)
            }
          }))()
        }
        setIdentity(tt, pt) {
          var ht;
          delete this.config.identity_claims, this.config.identity_distinct_id = tt, this.config.identity_hash = pt, this.alias(tt), null === (ht = this.conversations) || void 0 === ht || ht._onIdentityChanged()
        }
        clearIdentity() {
          var tt;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (tt = this.conversations) || void 0 === tt || tt._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var tt, pt;
          return null !== (tt = null === (pt = this.sessionManager) || void 0 === pt ? void 0 : pt.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== tt ? tt : ""
        }
        get_session_replay_url(tt) {
          if (!this.sessionManager) return "";
          const {
            sessionId: pt,
            sessionStartTimestamp: ht
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let Lt = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${pt}`);
          if ((null == tt ? void 0 : tt.withTimestamp) && ht) {
            var Rt;
            const pt = null !== (Rt = tt.timestampLookBack) && void 0 !== Rt ? Rt : 10;
            if (!ht) return Lt;
            Lt += `?t=${Math.max(Math.floor(((new Date).getTime()-ht)/1e3)-pt,0)}`
          }
          return Lt
        }
        alias(tt, pt) {
          return tt === this.get_property("$people_distinct_id") ? (nb.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (Mh(pt) && (pt = this.get_distinct_id()), tt !== pt ? (this._register_single(Ct, tt), this.capture("$create_alias", {
            alias: tt,
            distinct_id: pt
          })) : (nb.warn("alias matches current distinct_id - skipping api call."), this.identify(tt), -1)) : void 0
        }
        set_config(tt) {
          const pt = IR({}, this.config);
          if (Bh(tt)) {
            var ht, Lt, Rt, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt;
            Nb(this.config, Hm(tt));
            const Qt = this._is_persistence_disabled();
            if (this.persistence) {
              const tt = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var it, qt;
              if (tt && this.sessionPersistence !== this.persistence && (null === (it = this.sessionPersistence) || void 0 === it || it.remove(), null === (qt = this.sessionPersistence) || void 0 === qt || qt.destroy()), this.persistence.update_config(this.config, pt, Qt), tt) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Ke(IR(IR({}, this.config), {}, {
                persistence: "sessionStorage"
              }), Qt, !1);
              else {
                var ot;
                null === (ot = this.sessionPersistence) || void 0 === ot || ot.update_config(IR(IR({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), IR(IR({}, pt), {}, {
                  persistence: "sessionStorage"
                }), Qt)
              }
            }
            const Yt = this._checkLocalStorageForDebug(this.config.debug);
            var It;
            Wh(Yt) && (this.config.debug = Yt), Wh(this.config.debug) && (this.config.debug ? (At.DEBUG = !0, mU._is_supported() && mU._set("ph_debug", !0), nb.info("set_config", {
              config: tt,
              oldConfig: pt,
              newConfig: IR({}, this.config)
            })) : (At.DEBUG = !1, mU._is_supported() && mU._remove("ph_debug"))), null === (ht = this.featureFlags) || void 0 === ht || null === (Lt = ht.updateConfig) || void 0 === Lt || Lt.call(ht, this.config, this._shouldDisableFlags()), null === (Rt = this.exceptionObserver) || void 0 === Rt || Rt.onConfigChange(), null === (bt = this.exceptions) || void 0 === bt || bt.onConfigChange(), null === (Ut = this.metrics) || void 0 === Ut || Ut.onConfigChange(), null === (Gt = this.webMCP) || void 0 === Gt || Gt.startIfEnabled(), null === (et = this.sessionRecording) || void 0 === et || et.startIfEnabledOrStop(), null === (kt = this.tracingHeaders) || void 0 === kt || kt.startIfEnabledOrStop(), null === (mt = this.autocapture) || void 0 === mt || mt.startIfEnabled(), null === (Tt = this.heatmaps) || void 0 === Tt || Tt.startIfEnabled(), ("capture_pageview" in tt || "disable_capture_url_hashes" in tt) && (null === (It = this.historyAutocapture) || void 0 === It || It.startIfEnabledOrStop()), null === (Ot = this.exceptionObserver) || void 0 === Ot || Ot.startIfEnabledOrStop(), null === (rt = this.deadClicksAutocapture) || void 0 === rt || rt.startIfEnabledOrStop(), null === (ft = this.surveys) || void 0 === ft || ft.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Kt = this.externalIntegrations) || void 0 === Kt || Kt.startIfEnabledOrStop(), !pt.segment && this.config.segment && this.persistence && DG(this, jm, !1)
          }
        }
        _overrideSDKInfo(tt, pt) {
          At.LIB_NAME = tt, At.LIB_VERSION = pt
        }
        startSessionRecording(tt) {
          const pt = !0 === tt,
            ht = {
              sampling: pt || !!(null == tt ? void 0 : tt.sampling),
              linked_flag: pt || !!(null == tt ? void 0 : tt.linked_flag),
              url_trigger: pt || !!(null == tt ? void 0 : tt.url_trigger),
              event_trigger: pt || !!(null == tt ? void 0 : tt.event_trigger)
            };
          var Lt, Rt, At, bt, Ut;
          Object.values(ht).some(Boolean) && (null === (Lt = this.sessionManager) || void 0 === Lt || Lt.checkAndGetSessionAndWindowId(), ht.sampling && (null === (Rt = this.sessionRecording) || void 0 === Rt || Rt.overrideSampling()), ht.linked_flag && (null === (At = this.sessionRecording) || void 0 === At || At.overrideLinkedFlag()), ht.url_trigger && (null === (bt = this.sessionRecording) || void 0 === bt || bt.overrideTrigger("url")), ht.event_trigger && (null === (Ut = this.sessionRecording) || void 0 === Ut || Ut.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var tt;
          return !!(null === (tt = this.sessionRecording) || void 0 === tt ? void 0 : tt.started)
        }
        captureException(tt, pt) {
          try {
            if (!this.exceptions) return;
            const ht = this.exceptions.buildProperties(tt, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(IR(IR({}, ht), pt))
          } catch (tt) {
            return
          }
        }
        addExceptionStep(tt, pt) {
          var ht;
          null === (ht = this.exceptions) || void 0 === ht || ht.addExceptionStep(tt, pt)
        }
        captureLog(tt) {
          var pt;
          null === (pt = this.logs) || void 0 === pt || pt.captureLog(tt)
        }
        get logger() {
          var pt, ht;
          return null !== (pt = null === (ht = this.logs) || void 0 === ht ? void 0 : ht.logger) && void 0 !== pt ? pt : tt._noopLogger
        }
        startExceptionAutocapture(tt) {
          this.set_config({
            capture_exceptions: null == tt || tt
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(tt) {
          var pt, ht;
          return null !== (pt = null === (ht = this.toolbar) || void 0 === ht ? void 0 : ht.loadToolbar(tt)) && void 0 !== pt && pt
        }
        get_property(tt) {
          var pt;
          return null === (pt = this.persistence) || void 0 === pt ? void 0 : pt.props[tt]
        }
        getSessionProperty(tt) {
          var pt;
          return null === (pt = this.sessionPersistence) || void 0 === pt ? void 0 : pt.props[tt]
        }
        toString() {
          var tt;
          let pt = null !== (tt = this.config.name) && void 0 !== tt ? tt : ym;
          return pt !== ym && (pt = "posthog." + pt), pt
        }
        _isIdentified() {
          var tt, pt;
          return "identified" === (null === (tt = this.persistence) || void 0 === tt ? void 0 : tt.get_property("$user_state")) || "identified" === (null === (pt = this.sessionPersistence) || void 0 === pt ? void 0 : pt.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var tt, pt;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && Dh(this.getGroups()) && !(null === (tt = this.persistence) || void 0 === tt || null === (tt = tt.props) || void 0 === tt ? void 0 : tt.__alias) && !(null === (pt = this.persistence) || void 0 === pt || null === (pt = pt.props) || void 0 === pt ? void 0 : pt.$epp))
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
        _requirePersonProcessing(tt) {
          return "never" === this.config.person_profiles ? (nb.error(tt + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(Mp, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const tt = this.consent.isOptedOut();
          return this.config.disable_persistence || tt && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var tt, pt;
          const ht = this._is_persistence_disabled();
          var Lt, Rt, At;
          return this.is_capturing() || null === (Lt = this.logs) || void 0 === Lt || Lt._onOptOut(), (null === (tt = this.persistence) || void 0 === tt ? void 0 : tt._disabled) !== ht && (null === (Rt = this.persistence) || void 0 === Rt || Rt.set_disabled(ht)), (null === (pt = this.sessionPersistence) || void 0 === pt ? void 0 : pt._disabled) !== ht && (null === (At = this.sessionPersistence) || void 0 === At || At.set_disabled(ht)), this._persistSessionRegisteredPropKeys(), ht
        }
        opt_in_capturing(pt) {
          var ht;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var Lt, Rt, At, bt, Ut, Gt;
              null === (Lt = this.sessionRecording) || void 0 === Lt || Lt.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Rt = this.sessionManager) || void 0 === Rt || Rt.destroy(), null === (At = this.pageViewManager) || void 0 === At || At.destroy(), this.sessionManager = new Ek(this), this.pageViewManager = new lG(this), this.persistence && (this.sessionPropsManager = new Vk(this, this.sessionManager, this.persistence));
              const pt = null !== (bt = null === (Ut = this.config.__extensionClasses) || void 0 === Ut ? void 0 : Ut.sessionRecording) && void 0 !== bt ? bt : null === (Gt = tt.__defaultExtensionClasses) || void 0 === Gt ? void 0 : Gt.sessionRecording;
              var et, kt;
              pt && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new pt(this)), this._lastRemoteConfig && (null === (et = this.sessionRecording) || void 0 === et || null === (kt = et.onRemoteConfig) || void 0 === kt || kt.call(et, this._lastRemoteConfig)))
            }
            var mt, Tt;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (ht = this.sessionRecording) || void 0 === ht || ht.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (mt = this.surveys) || void 0 === mt || mt.loadIfEnabled()), (Mh(null == pt ? void 0 : pt.captureEventName) || (null == pt ? void 0 : pt.captureEventName)) && this.capture(null !== (Tt = null == pt ? void 0 : pt.captureEventName) && void 0 !== Tt ? Tt : "$opt_in", null == pt ? void 0 : pt.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else nb.warn(lm)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : nb.warn(lm)
        }
        _enterCookielessMode() {
          var tt, pt;
          const ht = this.sessionRecording;
          null == ht || ht.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: Cp,
            $device_id: null
          }), this._removeExtension(ht), this.sessionRecording = void 0, null === (tt = this.sessionManager) || void 0 === tt || tt.destroy(), null === (pt = this.pageViewManager) || void 0 === pt || pt.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const tt = this.consent.consent;
          return 1 === tt ? "granted" : 0 === tt ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return th ? Sk(th, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          ph && ("visible" === ph.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(cp, {
            title: ph.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (ph.removeEventListener(Qt, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), ab(ph, Qt, this._visibilityStateListener)))
        }
        debug(tt) {
          !1 === tt ? (null == Sp || Sp.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == Sp || Sp.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const tt = this._originalUserConfig || {};
          return "advanced_disable_flags" in tt ? !!tt.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (nb.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(tt, pt, ht, Lt, Rt) {
            const At = pt in tt && !Xh(tt[pt]),
              bt = ht in tt && !Xh(tt[ht]);
            return At ? tt[pt] : !!bt && (Rt && Rt.warn(`Config field '${ht}' is deprecated. Please use '${pt}' instead. The old field will be removed in a future major version.`), tt[ht])
          }(tt, "advanced_disable_flags", "advanced_disable_decide", 0, nb)
        }
        _runBeforeSend(tt) {
          var pt;
          if (Xh(this.config.before_send)) return tt;
          const ht = Object.keys(null !== (pt = tt.properties) && void 0 !== pt ? pt : {}).filter(Ph),
            Lt = Qh(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Rt = tt;
          for (const At of Lt) try {
            if (Rt = At(Rt), Xh(Rt)) {
              const pt = `Event '${tt.event}' was rejected in beforeSend function`;
              return uh(tt.event) ? nb.warn(`${pt}. This can cause unexpected behavior.`) : nb.info(pt), null
            }
            Rt.properties && !Dh(Rt.properties) || nb.warn(`Event '${tt.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (pt) {
            return nb.error(`Error in beforeSend function for event '${tt.event}':`, pt), null
          }
          for (const At of ht)
            if (Rt.properties && Xh(Rt.properties[At])) return nb.warn(`Event '${tt.event}' had its '${At}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Rt
        }
        getPageViewId() {
          var tt;
          return null === (tt = this.pageViewManager._currentPageview) || void 0 === tt ? void 0 : tt.pageViewId
        }
        captureTraceFeedback(tt, pt) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(tt),
            $ai_feedback_text: pt
          })
        }
        captureTraceMetric(tt, pt, ht) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(tt),
            $ai_metric_name: pt,
            $ai_metric_value: String(ht)
          })
        }
        _checkLocalStorageForDebug(tt) {
          const pt = Wh(tt) && !tt,
            ht = mU._is_supported() && "true" === mU._get("ph_debug");
          return !pt && (!!ht || tt)
        }
      };
    cm.__defaultExtensionClasses = {}, cm._noopLogger = (() => {
        const tt = () => {};
        return {
          trace: tt,
          debug: tt,
          info: tt,
          warn: tt,
          error: tt,
          fatal: tt
        }
      })(),
      function(tt, pt) {
        for (let ht = 0; pt.length > ht; ht++) tt.prototype[pt[ht]] = xb(tt.prototype[pt[ht]])
      }(cm, ["identify"]);
    var zm = class {
      constructor(tt) {
        this.disabled = !1 === tt;
        const pt = Bh(tt) ? tt : {};
        this.thresholdPx = pt.threshold_px || 30, this.timeoutMs = pt.timeout_ms || 1e3, this.clickCount = pt.click_count || 3, this.clicks = []
      }
      isRageClick(tt, pt, ht) {
        if (this.disabled) return !1;
        const Lt = this.clicks[this.clicks.length - 1];
        if (Lt && Math.abs(tt - Lt.x) + Math.abs(pt - Lt.y) < this.thresholdPx && this.timeoutMs > ht - Lt.timestamp) {
          if (this.clicks.push({
              x: tt,
              y: pt,
              timestamp: ht
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: tt,
          y: pt,
          timestamp: ht
        }];
        return !1
      }
    };
    const am = "$copy_autocapture",
      Em = vb("[AutoCapture]");

    function Sm(tt, pt) {
      return pt.length > tt ? pt.slice(0, tt) + "..." : pt
    }

    function Jm(tt) {
      if (tt.previousElementSibling) return tt.previousElementSibling;
      let pt = tt;
      do {
        pt = pt.previousSibling
      } while (pt && !XU(pt));
      return pt
    }
    var tT = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(tt) {
          var pt;
          if (!AG(tt)) return !0;
          const ht = null !== (pt = this._refreshConfig().css_selector_ignorelist) && void 0 !== pt ? pt : xU,
            Lt = new Set;
          let Rt = tt;
          for (; Rt;) {
            if (Lt.size >= 1e3 || Lt.has(Rt)) return !0;
            Lt.add(Rt);
            const tt = Rt,
              pt = gU(tt);
            if (rh(pt, "ph-no-capture") || rh(pt, "ph-sensitive") || bG(tt) || ht.some((pt => yU(tt, pt)))) return !0;
            const At = Rt.parentNode;
            Rt = WU(At) ? At.host : At && XU(At) ? At : null
          }
          return !1
        }
        _trackPointer(tt) {
          if (!this.isEnabled || "pointercancel" === tt.type) return void this._clearPointer();
          if ("pointerdown" === tt.type) {
            this._clearPointer();
            const ht = vU(tt);
            var pt;
            return void(tt.isPrimary && 0 === tt.button && !tt.ctrlKey && ht && XU(ht) && (this._pointerDown = {
              target: ht,
              excluded: this._isExcludedPointerTarget(ht),
              id: tt.pointerId,
              x: tt.clientX,
              y: tt.clientY,
              released: !1,
              distinctId: null === (pt = this._client) || void 0 === pt ? void 0 : pt.distinctId
            }))
          }
          const ht = this._pointerDown;
          ht && (tt.pointerId !== ht.id || Math.abs(tt.clientX - ht.x) > 5 || Math.abs(tt.clientY - ht.y) > 5 ? this._clearPointer() : "pointerup" === tt.type && (ht.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(tt) {
          var pt;
          const ht = this._pointerDown;
          this._clearPointer();
          const Lt = vU(tt);
          if ((null == ht ? void 0 : ht.released) && ht.target.isConnected && ht.distinctId === (null === (pt = this._client) || void 0 === pt ? void 0 : pt.distinctId) && tt.pointerId === ht.id && (tt.detail > 0 || "touch" === tt.pointerType || "pen" === tt.pointerType) && 0 === tt.button && 5 >= Math.abs(tt.clientX - ht.x) && 5 >= Math.abs(tt.clientY - ht.y) && Lt && (sU(Lt, "html") || sU(Lt, "body"))) {
            var Rt;
            if (ht.excluded) return null;
            const tt = null !== (Rt = this._refreshConfig().css_selector_ignorelist) && void 0 !== Rt ? Rt : xU;
            return [Lt, null == ph ? void 0 : ph.documentElement, null == ph ? void 0 : ph.body].some((pt => {
              if (!pt) return !1;
              const ht = gU(pt);
              return rh(ht, "ph-no-capture") || rh(ht, "ph-sensitive") || !AG(pt) || bG(pt) || tt.some((tt => yU(pt, tt)))
            })) ? null : ht.target
          }
        }
        constructor(tt) {
          this._configSource = tt, this.name = om, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new zm(this._config.rageclick), this._elementSelectors = null
        }
        setup(tt) {
          this._compileUrlPatterns(), this._client = tt;
          const pt = tt.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? pt.dispose() : (this._remoteConfigSubscription = pt, this.startIfEnabled())
        }
        dispose() {
          var tt;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (tt = this._remoteConfigSubscription) || void 0 === tt || tt.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var tt, pt;
          return this._refreshConfig(), this._config.url_allowlist = null === (tt = this._config.url_allowlist) || void 0 === tt ? void 0 : tt.map((tt => new RegExp(tt))), this._config.url_ignorelist = null === (pt = this._config.url_ignorelist) || void 0 === pt ? void 0 : pt.map((tt => new RegExp(tt))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void Em.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!Sp || !ph) return;
          const tt = this._domEventHandler = tt => {
            tt = tt || (null == Sp ? void 0 : Sp.event);
            try {
              if ("blur" === tt.type) return void this._clearPointer();
              if (0 === tt.type.indexOf("pointer")) return void this._trackPointer(tt);
              const pt = "click" === tt.type ? this._recoverClickTarget(tt) : void 0;
              if (lh(pt)) return;
              this._captureEvent(tt, "$autocapture", pt)
            } catch (tt) {
              Em.error("Failed to capture event", tt)
            }
          };
          if (ab(Sp, "blur", tt), ab(ph, "submit", tt, {
              capture: !0
            }), ab(ph, "change", tt, {
              capture: !0
            }), ab(ph, "click", tt, {
              capture: !0
            }), yb(["pointerdown", "pointermove", "pointerup", "pointercancel"], (pt => {
              ab(ph, pt, tt, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const tt = this._copiedTextHandler = tt => {
              tt = tt || (null == Sp ? void 0 : Sp.event);
              try {
                this._captureEvent(tt, am)
              } catch (tt) {
                Em.error("Failed to capture clipboard event", tt)
              }
            };
            ab(ph, "copy", tt, {
              capture: !0
            }), ab(ph, "cut", tt, {
              capture: !0
            }), ab(ph, "paste", tt, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == Sp || Sp.removeEventListener("blur", this._domEventHandler), yb(["pointerdown", "pointermove", "pointerup", "pointercancel"], (tt => {
            null == ph || ph.removeEventListener(tt, this._domEventHandler, !0)
          })), null == ph || ph.removeEventListener("submit", this._domEventHandler, !0), null == ph || ph.removeEventListener("change", this._domEventHandler, !0), null == ph || ph.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == ph || ph.removeEventListener("copy", this._copiedTextHandler, !0), null == ph || ph.removeEventListener("cut", this._copiedTextHandler, !0), null == ph || ph.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(tt) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !tt.ok) return void this.startIfEnabled();
          const pt = tt.config;
          pt.elementsChainAsString && (this._elementsChainAsString = pt.elementsChainAsString);
          const ht = pt.autocapture_opt_out;
          var Lt;
          Wh(ht) && (null === (Lt = this._client) || void 0 === Lt || Lt.kv.set("$autocapture_disabled_server_side", ht), this._isDisabledServerSide = ht), this.startIfEnabled()
        }
        setElementSelectors(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          tt.size ? this._elementSelectorsByOwner.set(pt, new Set(tt)) : this._elementSelectorsByOwner.delete(pt);
          const ht = new Set;
          this._elementSelectorsByOwner.forEach((tt => {
            tt.forEach((tt => ht.add(tt)))
          })), this._elementSelectors = ht
        }
        getElementSelectors(tt, pt) {
          var ht;
          const Lt = [];
          return null === (ht = this._elementSelectors) || void 0 === ht || ht.forEach((ht => {
            const Rt = null == ph ? void 0 : ph.querySelectorAll(ht);
            null == Rt || Rt.forEach((Rt => {
              tt !== Rt && pt !== Rt || rh(Lt, ht) || Lt.push(ht)
            }))
          })), Lt
        }
        get isEnabled() {
          var tt, pt;
          if (this._disposed) return !1;
          const ht = null === (tt = this._client) || void 0 === tt ? void 0 : tt.kv.get(ut),
            Lt = this._isDisabledServerSide,
            Rt = this._refreshConfig();
          if (!Rt.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const At = Rt.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (lh(Lt) && !Wh(ht) && !At) return !1;
          const bt = null !== (pt = this._isDisabledServerSide) && void 0 !== pt ? pt : !!ht;
          return !!Rt.enabled && !bt
        }
        _captureEvent(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            ht = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let Lt = ht || vU(tt);
          dU(Lt) && (Lt = Lt.parentNode || null);
          const Rt = this._compileUrlPatterns();
          var At;
          "$autocapture" === pt && "click" === tt.type && tt instanceof MouseEvent && Rt.rageclick && (null === (At = this.rageclicks) || void 0 === At ? void 0 : At.isRageClick(tt.clientX, tt.clientY, tt.timeStamp || (new Date).getTime())) && hG(Lt, Rt.rageclick) && this._captureEvent(tt, "$rageclick", ht);
          const bt = pt === am,
            Ut = bt ? IR(IR({}, Rt), {}, {
              dom_event_allowlist: void 0
            }) : Rt;
          if (Lt && function(tt, pt, ht, Lt, Rt, At) {
              var bt;
              if (!Sp || LG(tt)) return !1;
              if ((null == ht ? void 0 : ht.url_allowlist) && !PU(ht.url_allowlist, At)) return !1;
              if ((null == ht ? void 0 : ht.url_ignorelist) && PU(ht.url_ignorelist, At)) return !1;
              if (null == ht ? void 0 : ht.dom_event_allowlist) {
                const tt = ht.dom_event_allowlist;
                if (tt && !tt.some((tt => pt.type === tt))) return !1
              }
              const {
                parentIsUsefulElement: Ut,
                targetElementList: Gt
              } = RG(tt, Lt);
              if (! function(tt, pt) {
                  const ht = null == pt ? void 0 : pt.element_allowlist;
                  if (Mh(ht)) return !0;
                  for (const Lt of tt)
                    if (ht.some((tt => Lt.tagName.toLowerCase() === tt))) return !0;
                  return !1
                }(Gt, ht)) return !1;
              if (!NU(Gt, null == ht ? void 0 : ht.css_selector_allowlist)) return !1;
              if (NU(Gt, null !== (bt = null == ht ? void 0 : ht.css_selector_ignorelist) && void 0 !== bt ? bt : xU)) return !1;
              try {
                const ht = Sp.getComputedStyle(tt);
                if (ht && "pointer" === ht.getPropertyValue("cursor") && "click" === pt.type) return !0
              } catch (tt) {}
              const et = tt.tagName.toLowerCase();
              switch (et) {
                case "html":
                  return !1;
                case "form":
                  return (Rt || ["submit"]).indexOf(pt.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Rt || ["change", "click"]).indexOf(pt.type) >= 0;
                default:
                  return Ut ? (Rt || ["click"]).indexOf(pt.type) >= 0 : (Rt || ["click"]).indexOf(pt.type) >= 0 && (ZU.indexOf(et) > -1 || "true" === tt.getAttribute("contenteditable"))
              }
            }(Lt, tt, Ut, bt, bt ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Rt.getCurrentUrl
              }
            })) {
            var Gt;
            const {
              props: ht,
              explicitNoCapture: At,
              target: bt
            } = function(tt, pt) {
              let {
                e: ht,
                maskAllElementAttributes: Lt,
                maskAllText: Rt,
                elementAttributeIgnoreList: At,
                elementsChainAsString: bt,
                disableCaptureUrlHashes: Ut
              } = pt;
              var Gt, et;
              if (!XU(tt)) return {
                props: {}
              };
              const kt = [tt],
                mt = new Set([tt]);
              let Tt = tt;
              for (; Tt.parentNode && !sU(Tt, "body") && 1e3 > kt.length;)
                if (WU(Tt.parentNode)) {
                  const tt = Tt.parentNode.host;
                  if (mt.has(tt)) break;
                  mt.add(tt), kt.push(tt), Tt = tt
                } else {
                  if (!XU(Tt.parentNode)) break;
                  if (mt.has(Tt.parentNode)) break;
                  mt.add(Tt.parentNode), kt.push(Tt.parentNode), Tt = Tt.parentNode
                } const Ot = "click" === ht.type && "http://www.w3.org/2000/svg" === tt.namespaceURI ? kt.findIndex((tt => sU(tt, "button") || sU(tt, "a"))) : -1;
              Ot > 0 && (Rt = Rt || kt.slice(0, Ot + 1).some((tt => !AG(tt) || bG(tt))));
              const rt = [],
                ft = {};
              let Kt, it = !1,
                qt = !1;
              if (yb(kt, (tt => {
                  const pt = AG(tt);
                  if (sU(tt, "a") && !Lt && !(null == At ? void 0 : At.includes("href"))) {
                    const ht = tt.getAttribute("href");
                    it = !!(pt && ht && rG(ht)) && (Ut ? TR(ht) : ht)
                  }
                  rh(gU(tt), "ph-no-capture") && (qt = !0), rt.push(function(tt, pt, ht, Lt) {
                    let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const At = tt.tagName.toLowerCase(),
                      bt = {
                        tag_name: At
                      };
                    ZU.indexOf(At) > -1 && !ht && (bt.$el_text = "a" === At.toLowerCase() || "button" === At.toLowerCase() ? Sm(1024, fG(tt)) : Sm(1024, nU(tt)));
                    const Ut = gU(tt);
                    pt || (null == Lt ? void 0 : Lt.includes("class")) || 0 >= Ut.length || (bt.classes = Ut.filter((function(tt) {
                      return "" !== tt
                    }))), yb(tt.attributes, (function(ht) {
                      var At;
                      if ((!bG(tt) || -1 !== ["name", "id", "class", "aria-label"].indexOf(ht.name)) && !(null == Lt ? void 0 : Lt.includes(ht.name)) && !pt && rG(ht.value) && (!Ch(At = ht.name) || "_ngcontent" !== At.substring(0, 10) && "_nghost" !== At.substring(0, 7))) {
                        let tt = ht.value;
                        "class" === ht.name && (tt = uU(tt).join(" ")), bt["attr__" + ht.name] = Sm(1024, "href" === ht.name && Rt ? TR(tt) : tt)
                      }
                    }));
                    let Gt = 1,
                      et = 1,
                      kt = tt;
                    for (; kt = Jm(kt);) Gt++, kt.tagName === tt.tagName && et++;
                    return bt.nth_child = Gt, bt.nth_of_type = et, bt
                  }(tt, Lt, Rt, At, Ut)), yb(function(tt) {
                    if (!AG(tt)) return {};
                    const pt = {};
                    return yb(tt.attributes, (function(tt) {
                      if (tt.name && 0 === tt.name.indexOf("data-ph-capture-attribute")) {
                        const ht = tt.name.replace("data-ph-capture-attribute-", ""),
                          Lt = tt.value;
                        ht && Lt && rG(Lt) && (pt[ht] = Lt)
                      }
                    })), pt
                  }(tt), ((tt, pt) => {
                    ({}).hasOwnProperty.call(ft, pt) || (ft[pt] = tt)
                  }))
                })), qt) return {
                props: {},
                explicitNoCapture: qt
              };
              if (Ot > 0 && (tt = kt[Ot], rt.splice(0, Ot)), Rt || (rt[0].$el_text = sU(tt, "a") || sU(tt, "button") ? fG(tt) : nU(tt)), it) {
                var ot, It;
                rt[0].attr__href = it;
                const tt = null === (ot = vG(it)) || void 0 === ot ? void 0 : ot.host,
                  pt = null == Sp || null === (It = Sp.location) || void 0 === It ? void 0 : It.host;
                tt && pt && tt !== pt && (Kt = it)
              }
              return {
                props: Nb((Yt = ht.type, {
                  $event_type: Yt,
                  $ce_version: 1
                }), bt ? {} : {
                  $elements: rt
                }, {
                  $elements_chain: (Qt = rt, Qh(Qt) ? function(tt) {
                    return tt.map((tt => {
                      var pt, ht;
                      let Lt = "";
                      if (tt.tag_name && (Lt += tt.tag_name), tt.attr_class) {
                        tt.attr_class.sort();
                        for (const pt of tt.attr_class) Lt += `.${pt.replace(/"/g,"")}`
                      }
                      const Rt = IR(IR(IR(IR({}, tt.text ? {
                          text: tt.text
                        } : {}), {}, {
                          "nth-child": null !== (pt = tt.nth_child) && void 0 !== pt ? pt : 0,
                          "nth-of-type": null !== (ht = tt.nth_of_type) && void 0 !== ht ? ht : 0
                        }, tt.href ? {
                          href: tt.href
                        } : {}), tt.attr_id ? {
                          attr_id: tt.attr_id
                        } : {}), tt.attributes),
                        At = {};
                      return wb(Rt).sort(((tt, pt) => {
                        let [ht] = tt, [Lt] = pt;
                        return function(tt, pt) {
                          return pt > tt ? -1 : tt > pt ? 1 : 0
                        }(ht, Lt)
                      })).forEach((tt => {
                        let [pt, ht] = tt;
                        return At[iG(pt.toString())] = iG(ht.toString())
                      })), Lt += ":", Lt += wb(At).map((tt => {
                        let [pt, ht] = tt;
                        return `${pt}="${ht}"`
                      })).join(""), Lt
                    })).join(";")
                  }(function(tt) {
                    return tt.map((tt => {
                      var pt, ht;
                      const Lt = {
                        text: null === (pt = tt.$el_text) || void 0 === pt ? void 0 : pt.slice(0, 400),
                        tag_name: tt.tag_name,
                        href: null === (ht = tt.attr__href) || void 0 === ht ? void 0 : ht.slice(0, 2048),
                        attr_class: qG(tt),
                        attr_id: tt.attr__id,
                        nth_child: tt.nth_child,
                        nth_of_type: tt.nth_of_type,
                        attributes: {}
                      };
                      return wb(tt).filter((tt => {
                        let [pt] = tt;
                        return 0 === pt.indexOf("attr__")
                      })).forEach((tt => {
                        let [pt, ht] = tt;
                        return Lt.attributes[pt] = ht
                      })), Lt
                    }))
                  }(Qt)) : "")
                }, (null === (Gt = rt[0]) || void 0 === Gt ? void 0 : Gt.$el_text) ? {
                  $el_text: null === (et = rt[0]) || void 0 === et ? void 0 : et.$el_text
                } : {}, Kt && "click" === ht.type ? {
                  $external_click_url: Kt
                } : {}, ft),
                target: tt
              };
              var Qt, Yt
            }(Lt, {
              e: tt,
              maskAllElementAttributes: Rt.maskAllElementAttributes,
              maskAllText: Rt.maskAllText,
              elementAttributeIgnoreList: Rt.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Rt.disableCaptureUrlHashes
            });
            if (At) return !1;
            const Ut = this.getElementSelectors(Lt, bt);
            if (Ut && Ut.length > 0 && (ht.$element_selectors = Ut), pt === am) {
              const pt = tt.type || "clipboard";
              if ("paste" !== pt) {
                var et, kt;
                const tt = null == Sp || null === (et = Sp.getSelection()) || void 0 === et ? void 0 : et.toString(),
                  pt = FU(tt);
                if (!pt) return !1;
                ht.$selected_content = pt, ht.$clipboard_text_length = null !== (kt = null == tt ? void 0 : tt.length) && void 0 !== kt ? kt : 0
              }
              ht.$copy_type = pt
            }
            return null === (Gt = this._client) || void 0 === Gt || Gt.capture(pt, ht), !0
          }
        }
        isBrowserSupported() {
          return Yh(null == ph ? void 0 : ph.querySelectorAll)
        }
      },
      pT = class {
        constructor(tt) {
          this._instance = tt
        }
        refresh(tt) {
          const pt = this._instance.config,
            ht = Bh(pt.autocapture) ? pt.autocapture : void 0;
          tt.enabled = !!pt.autocapture, tt.rageclick = pt.rageclick, tt.maskAllElementAttributes = pt.mask_all_element_attributes, tt.maskAllText = pt.mask_all_text, tt.disableCaptureUrlHashes = pt.disable_capture_url_hashes, tt.getCurrentUrl = pt.get_current_url, tt.remoteRequestsDisabled = this._instance._shouldDisableFlags(), tt.url_allowlist = null == ht ? void 0 : ht.url_allowlist, tt.url_ignorelist = null == ht ? void 0 : ht.url_ignorelist, tt.dom_event_allowlist = null == ht ? void 0 : ht.dom_event_allowlist, tt.element_allowlist = null == ht ? void 0 : ht.element_allowlist, tt.css_selector_allowlist = null == ht ? void 0 : ht.css_selector_allowlist, tt.css_selector_ignorelist = null == ht ? void 0 : ht.css_selector_ignorelist, tt.element_attribute_ignorelist = null == ht ? void 0 : ht.element_attribute_ignorelist, tt.capture_copied_text = null == ht ? void 0 : ht.capture_copied_text
        }
      };
    const hT = vb("[ExceptionAutocapture]"),
      LT = () => {},
      RT = tt => {
        var pt;
        if (Yh(tt)) return null !== (pt = tt.__posthog_layer__) && void 0 !== pt ? pt : tt.__rrweb_layer__
      };

    function AT(tt, pt, ht) {
      try {
        if (!(pt in tt)) return LT;
        const Lt = {
            next: tt[pt]
          },
          Rt = ht((function() {
            for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
            return Lt.next.apply(this, pt)
          }));
        return Yh(Rt) && (Rt.prototype = Rt.prototype || {}, Object.defineProperties(Rt, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: Lt
          }
        })), tt[pt] = Rt, () => {
          if (tt[pt] === Rt) return void(tt[pt] = Lt.next);
          let ht = tt[pt],
            At = RT(ht);
          for (; At;) {
            if (At.next === Rt) return void(At.next = Lt.next);
            ht = At.next, At = RT(ht)
          }
        }
      } catch (tt) {
        return LT
      }
    }
    const bT = vb("[TracingHeaders]"),
      UT = vb("[Web Vitals]"),
      GT = 9e5,
      eT = ["CLS", "FCP", "INP", "LCP"],
      kT = ["INP", "LCP"],
      mT = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      TT = "disabled",
      OT = "lazy_loading",
      rT = vb("[SessionRecording]"),
      fT = [sp, dp, Wp, Pp, gp, Fp, np, vp, Zp],
      KT = vb("[Heatmaps]");

    function iT(tt) {
      return Bh(tt) && "clientX" in tt && "clientY" in tt && sh(tt.clientX) && sh(tt.clientY)
    }
    const qT = vb("[Product Tours]"),
      oT = tt => {
        var pt;
        return !tt.config.disable_product_tours && !!(null === (pt = tt.persistence) || void 0 === pt ? void 0 : pt.get_property(yt))
      },
      IT = ["$set_once", "$set"],
      QT = vb("[SiteApps]"),
      YT = "Error while initializing PostHog app with config id ",
      BT = (tt, pt) => (null == tt ? void 0 : tt.then) ? tt.then(pt) : pt(tt),
      DT = "SDK is not enabled or survey functionality is not yet loaded",
      MT = "Disabled. Not loading surveys.";
    var CT = class {
      constructor(tt, pt) {
        this._configSource = tt, this._initialClientState = pt, this.name = Ym, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = tt => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!tt.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), Tm.warn("Remote config unavailable. Not loading surveys.");
          const pt = tt.config.surveys;
          if (Xh(pt)) return Tm.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Wh(pt) ? pt : pt.length > 0, Tm.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = tt => {
          this._activeMatchingSurveyCallbacks.slice().forEach((pt => this._notifyActiveMatchingSurveyCallback(pt, tt)))
        }
      }
      setup(tt) {
        if (!this._disposed) return this._initializingClient = tt, BT(tt.kv.initialize(), (() => {
          if (this._initializingClient !== tt || this._disposed) return;
          this._initializingClient = void 0, this._client = tt;
          const pt = tt.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? pt.dispose() : (this._remoteConfigSubscription = pt, this.loadIfEnabled())
        }))
      }
      dispose() {
        var tt, pt, ht, Lt, Rt;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (tt = this._remoteConfigSubscription) || void 0 === tt || tt.dispose(), this._remoteConfigSubscription = void 0, null === (pt = this._surveyEventReceiver) || void 0 === pt || pt.dispose(), this._surveyEventReceiver = null, null === (ht = this._surveyManager) || void 0 === ht || null === (Lt = ht.dispose) || void 0 === Lt || Lt.call(ht), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((tt => {
          tt.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Rt = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Rt || Rt.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((tt => clearTimeout(tt))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var tt, pt;
        null === (tt = this._surveyManager) || void 0 === tt || null === (pt = tt.clearInMemoryInProgressSurveyState) || void 0 === pt || pt.call(tt);
        try {
          var ht;
          null === (ht = this._surveyEventReceiver) || void 0 === ht || ht.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const tt = [];
          for (let pt = 0; pt < localStorage.length; pt++) {
            const ht = localStorage.key(pt);
            ((null == ht ? void 0 : ht.startsWith("seenSurvey_")) || (null == ht ? void 0 : ht.startsWith("inProgressSurvey_"))) && tt.push(ht)
          }
          tt.forEach((tt => localStorage.removeItem(tt)))
        } catch (tt) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const tt = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void Tm.info("Already initializing surveys, skipping...");
        if (tt.disableSurveys) return void Tm.info(MT);
        if (tt.cookielessMode && this._configSource.isOptedOut()) return void Tm.info("Not loading surveys in cookieless mode without consent.");
        const pt = this._configSource.getExtensions();
        if (!pt) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (Mh(this._isSurveysEnabled) && !tt.advancedEnableSurveys) return;
        const ht = this._isSurveysEnabled || tt.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const tt = pt.generateSurveys;
          if (tt) return this._completeSurveyInitialization(tt, ht), void(this._isInitializingSurveys = !1);
          const Lt = pt.loadExternalDependency;
          if (!Lt) return this._handleSurveyLoadError(Np), void(this._isInitializingSurveys = !1);
          Lt((tt => {
            try {
              if (this._disposed) return;
              const pt = this._configSource.getExtensions();
              tt || !(null == pt ? void 0 : pt.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", tt) : this._completeSurveyInitialization(pt.generateSurveys, ht)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (tt) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", tt), tt
        }
      }
      _completeSurveyInitialization(tt, pt) {
        var ht, Lt;
        if (this._disposed) return;
        this._surveyManager = tt(pt), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Rt = null === (ht = null !== (Lt = this._client) && void 0 !== Lt ? Lt : this._initialClientState) || void 0 === ht ? void 0 : ht.kv.get(Up);
        Rt && this._registerEventOrActionBasedSurveys(Rt), Tm.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(tt, pt) {
        this._surveyInitializationFailed = !0, Tm.error(tt, pt), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: tt
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: tt
        })
      }
      onSurveysLoaded(tt) {
        return this._surveyCallbacks.push(tt), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((pt => pt !== tt))
        }
      }
      getSurveys(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var ht;
        const Lt = null !== (ht = this._client) && void 0 !== ht ? ht : this._initialClientState;
        if (!Lt || this._disposed) return;
        if (this._config.disableSurveys) return Tm.info(MT), tt([]);
        const Rt = Lt.kv.get(Up);
        if (Rt && !pt) return tt(Rt, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((pt => {
          let {
            surveys: ht,
            context: Lt
          } = pt;
          this._disposed || tt(ht, Lt)
        })).catch((tt => Tm.error("Error in survey callback", tt)));
        const At = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: Lt.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((tt => {
          try {
            return this._handleSurveyResponse(Lt, tt)
          } catch (tt) {
            return Tm.error("Error processing surveys response", tt), this._handleSurveyResponse(Lt, {
              statusCode: 0,
              error: tt
            })
          }
        }), (tt => this._handleSurveyResponse(Lt, {
          statusCode: 0,
          error: tt
        })));
        this._getSurveysInFlightPromise = At;
        const bt = () => {
          this._getSurveysInFlightPromise === At && (this._getSurveysInFlightPromise = null)
        };
        At.then((pt => {
          bt(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(pt.context), tt(pt.surveys, pt.context))
        }), bt).catch((tt => Tm.error("Error in survey callback", tt)))
      }
      _sendSurveysRequest(tt, pt) {
        const ht = this._client;
        return ht ? ht.sendRequest(tt, pt) : new Promise((tt => tt({
          statusCode: 0,
          error: new Error(DT)
        })))
      }
      _handleSurveyResponse(tt, pt) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: DT
          }
        };
        const ht = pt.statusCode;
        if (200 !== ht || !pt.json) {
          const tt = `Surveys API could not be loaded, status: ${ht}`;
          return 0 !== ht ? Tm.error(tt) : pt.error || Tm.warn(tt), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: tt
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const Lt = pt.json.surveys || [];
        return tt.kv.set({
          [Up]: Lt,
          [Gp]: Date.now()
        }), this._registerEventOrActionBasedSurveys(Lt), {
          surveys: Lt,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(tt) {
        var pt;
        const ht = tt.filter((tt => function(tt) {
          return !(!tt.start_date || tt.end_date)
        }(tt) && (pm(tt) || function(tt) {
          var pt;
          return !!(null === (pt = tt.conditions) || void 0 === pt || null === (pt = pt.actions) || void 0 === pt || null === (pt = pt.values) || void 0 === pt ? void 0 : pt.length)
        }(tt))));
        null === (pt = this._surveyEventReceiver) || void 0 === pt || pt.replace(ht)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var tt, pt;
        const ht = null === (tt = null !== (pt = this._client) && void 0 !== pt ? pt : this._initialClientState) || void 0 === tt ? void 0 : tt.kv.get(Gp);
        return sh(ht) && Date.now() - ht > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return sh(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(tt, pt) {
        var ht;
        const Lt = {
          id: tt,
          current_iteration: null !== (ht = null == pt ? void 0 : pt.iteration) && void 0 !== ht ? ht : null
        };
        Om(Lt);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (tt) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(tt) {
        for (const pt of this._surveyCallbacks) try {
          if (!tt.isLoaded) return pt([], tt);
          this.getSurveys(pt)
        } catch (tt) {
          Tm.error("Error in survey callback", tt)
        }
      }
      getActiveMatchingSurveys(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Xh(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(tt, pt);
        Tm.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(tt) {
        var pt, ht;
        if (this._disposed) return () => {};
        const Lt = {
          callback: tt,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(Lt), this._startActiveMatchingSurveyConditions();
        const Rt = null === (pt = null !== (ht = this._client) && void 0 !== ht ? ht : this._initialClientState) || void 0 === pt ? void 0 : pt.kv.get(Up);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Rt && !Xh(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(Lt, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(Lt), () => {
          var tt;
          Lt.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((tt => tt !== Lt)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (tt = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === tt || tt.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var tt, pt, ht;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (tt = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== tt || (this._activeMatchingSurveyConditionsUnsubscribe = null === (pt = (ht = this._configSource).onMatchingConditionsChanged) || void 0 === pt ? void 0 : pt.call(ht, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(tt, pt) {
        if (this._disposed || !tt.active) return;
        const ht = ++tt.revision,
          Lt = Lt => {
            if (!this._disposed && tt.active && ht === tt.revision) try {
              const ht = null != pt ? pt : {
                  isLoaded: !0
                },
                Rt = JSON.stringify([Lt, ht]);
              if (Rt === tt.lastResult) return;
              tt.lastResult = Rt, tt.callback(Lt, ht)
            } catch (tt) {
              Tm.error("Error in active matching surveys callback", tt)
            }
          };
        try {
          pt && !pt.isLoaded ? Lt([]) : this.getActiveMatchingSurveys(Lt)
        } catch (tt) {
          Tm.error("Error in active matching surveys callback", tt)
        }
      }
      _getSurveyById(tt) {
        let pt = null;
        return this.getSurveys((ht => {
          var Lt;
          pt = null !== (Lt = ht.find((pt => pt.id === tt))) && void 0 !== Lt ? Lt : null
        })), pt
      }
      _checkSurveyEligibility(tt) {
        if (Xh(this._surveyManager)) return {
          eligible: !1,
          reason: DT
        };
        const pt = "string" == typeof tt ? this._getSurveyById(tt) : tt;
        return pt ? this._surveyManager.checkSurveyEligibility(pt) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(tt) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Xh(this._surveyManager)) return {
          eligible: !1,
          reason: DT
        };
        const pt = "string" == typeof tt ? this._getSurveyById(tt) : tt;
        return pt ? this._surveyManager.checkSurveyRenderability(pt) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(tt) {
        if (Xh(this._surveyManager)) return Tm.warn("init was not called"), {
          visible: !1,
          disabledReason: DT
        };
        const pt = this._checkSurveyRenderability(tt);
        return {
          visible: pt.eligible,
          disabledReason: pt.reason
        }
      }
      canRenderSurveyAsync(tt, pt) {
        return Xh(this._surveyManager) ? (Tm.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: DT
        })) : new Promise((ht => {
          this.getSurveys((pt => {
            var Lt;
            const Rt = null !== (Lt = pt.find((pt => pt.id === tt))) && void 0 !== Lt ? Lt : null;
            if (Rt) {
              const tt = this._checkSurveyRenderability(Rt);
              ht({
                visible: tt.eligible,
                disabledReason: tt.reason
              })
            } else ht({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), pt)
        }))
      }
      renderSurvey(tt, pt, ht) {
        var Lt;
        if (!this._configSource.isCapturing()) return;
        if (Xh(this._surveyManager)) return void Tm.warn("init was not called");
        const Rt = "string" == typeof tt ? this._getSurveyById(tt) : tt;
        if (!(null == Rt ? void 0 : Rt.id)) return void Tm.warn("Survey not found");
        if (!rm.includes(Rt.type)) return void Tm.warn(`Surveys of type ${Rt.type} cannot be rendered in the app`);
        const At = null == ph ? void 0 : ph.querySelector(pt);
        if (At) {
          if (null === (Lt = Rt.appearance) || void 0 === Lt ? void 0 : Lt.surveyPopupDelaySeconds) {
            Tm.info(`Rendering survey ${Rt.id} with delay of ${Rt.appearance.surveyPopupDelaySeconds} seconds`);
            const tt = setTimeout((() => {
              var pt, Lt;
              this._renderTimeouts.delete(tt), !this._disposed && this._configSource.isCapturing() && (Tm.info(`Rendering survey ${Rt.id} with delay of ${null===(pt=Rt.appearance)||void 0===pt?void 0:pt.surveyPopupDelaySeconds} seconds`), null === (Lt = this._surveyManager) || void 0 === Lt || Lt.renderSurvey(Rt, At, ht), Tm.info(`Survey ${Rt.id} rendered`))
            }), 1e3 * Rt.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(tt)
          }
          this._surveyManager.renderSurvey(Rt, At, ht)
        } else Tm.warn("Survey element not found")
      }
      displaySurvey(tt, pt) {
        var ht;
        if (!this._configSource.isCapturing()) return;
        if (Xh(this._surveyManager)) return void Tm.warn("init was not called");
        const Lt = this._getSurveyById(tt);
        if (!Lt) return void Tm.warn("Survey not found");
        let Rt = Lt;
        if ((null === (ht = Lt.appearance) || void 0 === ht ? void 0 : ht.surveyPopupDelaySeconds) && pt.ignoreDelay && (Rt = IR(IR({}, Lt), {}, {
            appearance: IR(IR({}, Lt.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), pt.displayType !== Xe && pt.initialResponses && Tm.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === pt.ignoreConditions) {
          const tt = this._checkSurveyEligibility(Lt);
          if (!tt.eligible) return void Tm.warn("Survey is not eligible to be displayed: ", tt.reason)
        }
        pt.displayType !== se ? this._surveyManager.handlePopoverSurvey(Rt, pt) : this.renderSurvey(Rt, pt.selector, pt.properties)
      }
      cancelPendingSurvey(tt) {
        Xh(this._surveyManager) ? Tm.warn("init was not called") : this._surveyManager.cancelSurvey(tt)
      }
      handlePageUnload() {
        var tt, pt;
        null === (tt = this._surveyManager) || void 0 === tt || null === (pt = tt.handlePageUnload) || void 0 === pt || pt.call(tt)
      }
    };

    function jT(tt, pt, ht) {
      if (Xh(tt)) return !1;
      switch (ht) {
        case "exact":
          return tt === pt;
        case "contains": {
          const ht = pt.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(ht, "i").test(tt)
        }
        case "regex":
          try {
            return new RegExp(pt).test(tt)
          } catch (tt) {
            return !1
          }
        default:
          return !1
      }
    }
    var lT = class {
        constructor(tt) {
          this._instance = tt, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new ck, this._checkStep = (tt, pt) => this._checkStepEvent(tt, pt) && this._checkStepUrl(tt, pt) && this._checkStepElement(tt, pt) && this._checkStepProperties(tt, pt), this._checkStepEvent = (tt, pt) => !(null == pt ? void 0 : pt.event) || (null == tt ? void 0 : tt.event) === (null == pt ? void 0 : pt.event)
        }
        init() {
          var tt, pt;
          Mh(null === (tt = this._instance) || void 0 === tt ? void 0 : tt._addCaptureHook) || (this._captureHookUnsubscribe = null === (pt = this._instance) || void 0 === pt ? void 0 : pt._addCaptureHook(((tt, pt) => {
            this.on(tt, pt)
          })))
        }
        dispose() {
          var tt, pt;
          null === (tt = this._captureHookUnsubscribe) || void 0 === tt || tt.call(this), this._captureHookUnsubscribe = void 0, null === (pt = this._instance) || void 0 === pt || null === (pt = pt.autocapture) || void 0 === pt || pt.setElementSelectors(new Set, this), this._debugEventEmitter = new ck
        }
        register(tt) {
          var pt, ht;
          if (!Mh(null === (pt = this._instance) || void 0 === pt ? void 0 : pt._addCaptureHook) && (tt.forEach((tt => {
              var pt;
              this._actionRegistry.add(tt), null === (pt = tt.steps) || void 0 === pt || pt.forEach((tt => {
                this._actionEvents.add((null == tt ? void 0 : tt.event) || "")
              }))
            })), null === (ht = this._instance) || void 0 === ht ? void 0 : ht.autocapture)) {
            const tt = new Set;
            this._actionRegistry.forEach((pt => {
              var ht;
              null === (ht = pt.steps) || void 0 === ht || ht.forEach((pt => {
                (null == pt ? void 0 : pt.selector) && tt.add(pt.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(tt, this)
          }
        }
        replace(tt) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(tt)
        }
        on(tt, pt) {
          null != pt && 0 != tt.length && (this._actionEvents.has(tt) || this._actionEvents.has(pt.event)) && this._actionRegistry.forEach((tt => {
            this._checkAction(pt, tt) && this._debugEventEmitter.emit("actionCaptured", tt.name)
          }))
        }
        _addActionHook(tt) {
          this.onAction("actionCaptured", (pt => tt(pt)))
        }
        _checkAction(tt, pt) {
          if (null == (null == pt ? void 0 : pt.steps)) return !1;
          for (const ht of pt.steps)
            if (this._checkStep(tt, ht)) return !0;
          return !1
        }
        onAction(tt, pt) {
          return this._debugEventEmitter.on(tt, pt)
        }
        _checkStepUrl(tt, pt) {
          if (null == pt ? void 0 : pt.url) {
            var ht;
            const Lt = null == tt || null === (ht = tt.properties) || void 0 === ht ? void 0 : ht.$current_url;
            if (!Lt || "string" != typeof Lt) return !1;
            if (!jT(Lt, pt.url, pt.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(tt, pt) {
          return !!this._checkStepHref(tt, pt) && !!this._checkStepText(tt, pt) && !!this._checkStepSelector(tt, pt)
        }
        _checkStepHref(tt, pt) {
          var ht;
          if (!(null == pt ? void 0 : pt.href)) return !0;
          const Lt = this._getElementsList(tt);
          if (Lt.length > 0) return Lt.some((tt => jT(tt.href, pt.href, pt.href_matching || "exact")));
          const Rt = (null == tt || null === (ht = tt.properties) || void 0 === ht ? void 0 : ht.$elements_chain) || "";
          return !!Rt && jT(function(tt) {
            const pt = tt.match(/(?::|")href="(.*?)"/);
            return pt ? pt[1] : ""
          }(Rt), pt.href, pt.href_matching || "exact")
        }
        _checkStepText(tt, pt) {
          var ht;
          if (!(null == pt ? void 0 : pt.text)) return !0;
          const Lt = this._getElementsList(tt);
          if (Lt.length > 0) return Lt.some((tt => jT(tt.text, pt.text, pt.text_matching || "exact") || jT(tt.$el_text, pt.text, pt.text_matching || "exact")));
          const Rt = (null == tt || null === (ht = tt.properties) || void 0 === ht ? void 0 : ht.$elements_chain) || "";
          return !!Rt && (At = function(tt) {
            const pt = [],
              ht = /(?::|")text="(.*?)"/g;
            let Lt;
            for (; !Xh(Lt = ht.exec(tt));) pt.includes(Lt[1]) || pt.push(Lt[1]);
            return pt
          }(Rt), bt = pt.text, Ut = pt.text_matching || "exact", At.some((tt => jT(tt, bt, Ut))));
          var At, bt, Ut
        }
        _checkStepSelector(tt, pt) {
          var ht, Lt;
          if (!(null == pt ? void 0 : pt.selector)) return !0;
          const Rt = null == tt || null === (ht = tt.properties) || void 0 === ht ? void 0 : ht.$element_selectors;
          if (null == Rt ? void 0 : Rt.includes(pt.selector)) return !0;
          const At = (null == tt || null === (Lt = tt.properties) || void 0 === Lt ? void 0 : Lt.$elements_chain) || "";
          if (pt.selector_regex && At) try {
            return new RegExp(pt.selector_regex).test(At)
          } catch (tt) {
            return !1
          }
          return !1
        }
        _getElementsList(tt) {
          var pt;
          return null == (null == tt || null === (pt = tt.properties) || void 0 === pt ? void 0 : pt.$elements) ? [] : null == tt ? void 0 : tt.properties.$elements
        }
        _checkStepProperties(tt, pt) {
          return !(null == pt ? void 0 : pt.properties) || 0 === pt.properties.length || Am(pt.properties.reduce(((tt, pt) => {
            const ht = Qh(pt.value) ? pt.value.map(String) : null != pt.value ? [String(pt.value)] : [];
            return tt[pt.key] = {
              values: ht,
              operator: pt.operator || "exact"
            }, tt
          }), {}), null == tt ? void 0 : tt.properties)
        }
      },
      XT = class {
        constructor(tt, pt) {
          var ht, Lt;
          this._pendingActivatedItems = [], this._instance = tt, this._onActivationChanged = pt, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (ht = this._instance) || void 0 === ht || null === (Lt = ht.onSessionId) || void 0 === Lt ? void 0 : Lt.call(ht, (tt => this._onSessionIdChanged(tt)))
        }
        _shouldPersistArmedActivation(tt) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(tt) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(tt, pt) {
          return !!tt && Am(tt.propertyFilters, null == pt ? void 0 : pt.properties)
        }
        _buildEventToItemMap(tt, pt) {
          const ht = new Map;
          return tt.forEach((tt => {
            var Lt;
            null === (Lt = tt.conditions) || void 0 === Lt || null === (Lt = Lt[pt]) || void 0 === Lt || null === (Lt = Lt.values) || void 0 === Lt || Lt.forEach((pt => {
              if (null == pt ? void 0 : pt.name) {
                const Lt = ht.get(pt.name) || [];
                Lt.push(tt.id), ht.set(pt.name, Lt)
              }
            }))
          })), ht
        }
        _getMatchingItems(tt, pt, ht) {
          const Lt = (ht === qe ? this._eventToItems : this._cancelEventToItems).get(tt);
          let Rt = [];
          return this._getItems((tt => {
            Rt = tt.filter((tt => null == Lt ? void 0 : Lt.includes(tt.id)))
          })), Rt.filter((Lt => {
            var Rt;
            const At = null === (Rt = Lt.conditions) || void 0 === Rt || null === (Rt = Rt[ht]) || void 0 === Rt || null === (Rt = Rt.values) || void 0 === Rt ? void 0 : Rt.find((pt => pt.name === tt));
            return this._doesEventMatchFilter(At, pt)
          }))
        }
        register(tt) {
          this._register(tt, !1)
        }
        replace(tt) {
          this._register(tt, !0)
        }
        _register(tt, pt) {
          var ht;
          Mh(null === (ht = this._instance) || void 0 === ht ? void 0 : ht._addCaptureHook) || (this._setupEventBasedItems(tt, pt), this._setupActionBasedItems(tt, pt))
        }
        _setupActionBasedItems(tt, pt) {
          const ht = tt.filter((tt => {
            var pt;
            return null === (pt = tt.conditions) || void 0 === pt || null === (pt = pt.actions) || void 0 === pt || null === (pt = pt.values) || void 0 === pt ? void 0 : pt.length
          }));
          var Lt;
          if (pt && this._actionToItems.clear(), 0 === ht.length) return void(pt && (null === (Lt = this._actionMatcher) || void 0 === Lt || Lt.replace([])));
          this._actionMatcher || (this._actionMatcher = new lT(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((tt => this.onAction(tt))));
          const Rt = [];
          ht.forEach((tt => {
            var pt;
            null === (pt = tt.conditions) || void 0 === pt || null === (pt = pt.actions) || void 0 === pt || pt.values.forEach((pt => {
              if (Rt.push(pt), pt.name) {
                var ht;
                const Lt = null !== (ht = this._actionToItems.get(pt.name)) && void 0 !== ht ? ht : [];
                Lt.includes(tt.id) || Lt.push(tt.id), this._actionToItems.set(pt.name, Lt)
              }
            }))
          })), pt ? this._actionMatcher.replace(Rt) : this._actionMatcher.register(Rt)
        }
        _mergeItemMaps(tt, pt) {
          pt.forEach(((pt, ht) => {
            var Lt;
            const Rt = null !== (Lt = tt.get(ht)) && void 0 !== Lt ? Lt : [];
            pt.forEach((tt => {
              Rt.includes(tt) || Rt.push(tt)
            })), tt.set(ht, Rt)
          }))
        }
        _setupEventBasedItems(tt, pt) {
          var ht, Lt;
          const Rt = tt.filter((tt => {
              var pt, ht;
              return (null === (pt = tt.conditions) || void 0 === pt ? void 0 : pt.events) && (null === (ht = tt.conditions) || void 0 === ht || null === (ht = ht.events) || void 0 === ht || null === (ht = ht.values) || void 0 === ht ? void 0 : ht.length) > 0
            })),
            At = tt.filter((tt => {
              var pt, ht;
              return (null === (pt = tt.conditions) || void 0 === pt ? void 0 : pt.cancelEvents) && (null === (ht = tt.conditions) || void 0 === ht || null === (ht = ht.cancelEvents) || void 0 === ht || null === (ht = ht.values) || void 0 === ht ? void 0 : ht.length) > 0
            })),
            bt = this._buildEventToItemMap(tt, qe),
            Ut = this._buildEventToItemMap(tt, oe);
          pt ? (this._eventToItems = bt, this._cancelEventToItems = Ut) : (this._mergeItemMaps(this._eventToItems, bt), this._mergeItemMaps(this._cancelEventToItems, Ut)), (0 !== Rt.length || 0 !== At.length || tt.some((tt => {
            var pt;
            return null === (pt = tt.conditions) || void 0 === pt || null === (pt = pt.actions) || void 0 === pt || null === (pt = pt.values) || void 0 === pt ? void 0 : pt.length
          }))) && (null !== (ht = this._captureHookUnsubscribe) && void 0 !== ht || (this._captureHookUnsubscribe = null === (Lt = this._instance) || void 0 === Lt ? void 0 : Lt._addCaptureHook(((tt, pt) => {
            this.onEvent(tt, pt)
          }))))
        }
        onEvent(tt, pt) {
          var ht, Lt;
          const Rt = this._getLogger(),
            At = (null == pt || null === (ht = pt.properties) || void 0 === ht ? void 0 : ht.$survey_id) || (null == pt || null === (Lt = pt.properties) || void 0 === Lt ? void 0 : Lt.$product_tour_id);
          if (At && this.getActivatedIds().includes(At)) {
            const ht = this._activationOutcome(tt, At, pt);
            if ("consume" === ht) return Rt.info("event consumed activated item, removing it", {
              event: tt,
              itemId: At
            }), void this._deactivateItems([At]);
            if ("persist" === ht) return Rt.info("shown item promoted to persisted activation", {
              event: tt,
              itemId: At
            }), this._persistActivation(At), void this._clearActivationTimestamps([At])
          }
          if (this._cancelEventToItems.has(tt)) {
            const ht = this._getMatchingItems(tt, pt, oe);
            ht.length > 0 && (Rt.info("cancel event matched, cancelling items", {
              event: tt,
              itemsToCancel: ht.map((tt => tt.id))
            }), this._deactivateItems(ht.map((tt => tt.id))), ht.forEach((tt => this._cancelPendingItem(tt.id))))
          }
          if (!this._eventToItems.has(tt)) return;
          Rt.info("event name matched", {
            event: tt,
            eventPayload: pt,
            items: this._eventToItems.get(tt)
          });
          const bt = this._getMatchingItems(tt, pt, qe);
          this._activateItems(bt.map((tt => tt.id)))
        }
        onAction(tt) {
          this._actionToItems.has(tt) && this._activateItems(this._actionToItems.get(tt) || [])
        }
        _activateItems(tt) {
          var pt, ht;
          if (0 === tt.length) return;
          const Lt = !!(null === (pt = this._instance) || void 0 === pt || null === (ht = pt.get_session_id) || void 0 === ht ? void 0 : ht.call(pt)),
            Rt = [];
          for (const At of tt) Lt && this._shouldPersistArmedActivation(At) ? this._persistActivation(At) && this._recordActivationTimestamp(At) : Rt.push(At);
          Rt.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Rt])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(tt) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((pt => pt !== tt));
          const pt = this._getPersistedActivatedIds();
          return !pt.includes(tt) && (this._setActivatedItems([...pt, tt]), this._stampActivationSession(), !0)
        }
        _deactivateItems(tt) {
          const pt = new Set(tt);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((tt => !pt.has(tt)));
          const ht = this._getRawPersistedActivatedIds(),
            Lt = ht.filter((tt => !pt.has(tt)));
          Lt.length !== ht.length && (this._setActivatedItems(Lt), 0 === Lt.length && this._clearActivationSession()), this._clearActivationTimestamps(tt), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var tt;
            null === (tt = this._onActivationChanged) || void 0 === tt || tt.call(this)
          } catch (tt) {
            this._getLogger().error("Error while handling activated items change", tt)
          }
        }
        _getRawActivationTimestamps() {
          var tt;
          const pt = this._getActivationTimestampsKey();
          if (!pt) return {};
          const ht = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.props[pt];
          return ht && "object" == typeof ht ? ht : {}
        }
        _recordActivationTimestamp(tt) {
          if (!this._getActivationTimestampsKey()) return;
          const pt = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(IR(IR({}, pt), {}, {
            [tt]: Date.now()
          }))
        }
        _clearActivationTimestamps(tt) {
          if (!this._getActivationTimestampsKey()) return;
          const pt = this._getRawActivationTimestamps(),
            ht = {};
          let Lt = !1;
          for (const [Rt, At] of Object.entries(pt)) tt.includes(Rt) ? Lt = !0 : ht[Rt] = At;
          Lt && (Dh(ht) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(ht))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(tt) {
          if (!this._getPersistedActivatedIds().includes(tt)) return;
          const pt = this._getRawActivationTimestamps()[tt];
          return sh(pt) ? pt : void 0
        }
        _getRawPersistedActivatedIds() {
          var tt;
          const pt = this._getActivatedKey();
          return (null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.props[pt]) || []
        }
        _getPersistedActivatedIds() {
          var tt, pt, ht;
          const Lt = this._getRawPersistedActivatedIds();
          if (0 === Lt.length) return [];
          const Rt = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.props[this._getActivatedSessionKey()],
            At = null === (pt = this._instance) || void 0 === pt || null === (ht = pt.get_session_id) || void 0 === ht ? void 0 : ht.call(pt);
          return At && Rt === At ? Lt : []
        }
        _stampActivationSession() {
          var tt, pt;
          const ht = null === (tt = this._instance) || void 0 === tt || null === (pt = tt.get_session_id) || void 0 === pt ? void 0 : pt.call(tt);
          ht && this._setActivatedSession(ht)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(tt) {
          var pt;
          const ht = null === (pt = this._instance) || void 0 === pt || null === (pt = pt.persistence) || void 0 === pt ? void 0 : pt.props[this._getActivatedSessionKey()];
          if (ht && ht !== tt) {
            const tt = this._getRawPersistedActivatedIds(),
              pt = this._getRawActivationTimestamps();
            tt.length > 0 && (this._setActivatedItems([]), tt.filter((tt => sh(pt[tt]))).forEach((tt => this._cancelPendingItem(tt)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), tt.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((tt => !this._isItemPermanentlyIneligible(tt)))
        }
        dispose() {
          var tt, pt, ht;
          null === (tt = this._sessionIdUnsubscribe) || void 0 === tt || tt.call(this), this._sessionIdUnsubscribe = void 0, null === (pt = this._captureHookUnsubscribe) || void 0 === pt || pt.call(this), this._captureHookUnsubscribe = void 0, null === (ht = this._actionMatcher) || void 0 === ht || ht.dispose(), this._actionMatcher = void 0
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
      sT = class extends XT {
        constructor(tt, pt) {
          super(tt, pt)
        }
        _getActivatedKey() {
          return ep
        }
        _getActivatedSessionKey() {
          return kp
        }
        _getActivationTimestampsKey() {
          return mp
        }
        _writeActivationTimestamps(tt) {
          var pt;
          null === (pt = this._instance) || void 0 === pt || null === (pt = pt.persistence) || void 0 === pt || pt.register({
            $surveys_activated_timestamps: tt
          })
        }
        _clearActivationTimestampsStore() {
          var tt;
          null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt || tt.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(tt) {
          var pt;
          let ht;
          this._getItems((pt => {
            ht = pt.find((pt => pt.id === tt))
          }));
          const Lt = null == ht || null === (pt = ht.appearance) || void 0 === pt ? void 0 : pt.surveyPopupDelaySeconds;
          return sh(Lt) && Lt > 0
        }
        _getShownEventName() {
          return Be
        }
        _getItems(tt) {
          var pt;
          null === (pt = this._instance) || void 0 === pt || pt.getSurveys(tt)
        }
        _cancelPendingItem(tt) {
          var pt;
          null === (pt = this._instance) || void 0 === pt || pt.cancelPendingSurvey(tt)
        }
        _getLogger() {
          return Tm
        }
        _setActivatedItems(tt) {
          var pt;
          null === (pt = this._instance) || void 0 === pt || null === (pt = pt.persistence) || void 0 === pt || pt.register({
            $surveys_activated: tt
          })
        }
        _setActivatedSession(tt) {
          var pt;
          null === (pt = this._instance) || void 0 === pt || null === (pt = pt.persistence) || void 0 === pt || pt.register({
            $surveys_activated_session: tt
          })
        }
        _clearActivatedSession() {
          var tt;
          null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt || tt.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(tt, pt, ht) {
          var Lt;
          if (tt === Me && !1 === (null == ht || null === (Lt = ht.properties) || void 0 === Lt ? void 0 : Lt.$survey_completed)) return "ignore";
          let Rt;
          return this._getItems((tt => {
            Rt = tt.find((tt => tt.id === pt))
          })), !Rt || function(tt) {
            var pt;
            return pm(tt) && !!(null === (pt = tt.conditions) || void 0 === pt || null === (pt = pt.events) || void 0 === pt ? void 0 : pt.repeatedActivation) || "always" === tt.schedule
          }(Rt) ? tt === Be ? "consume" : "ignore" : tt === Be ? "persist" : tt === De || tt === Me ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      dT = class {
        constructor(tt) {
          this._instance = tt
        }
        initialize() {}
        get(tt) {
          if ("string" == typeof tt) return this._instance.get_property(tt);
          const pt = {};
          for (const ht of tt) {
            const tt = this._instance.get_property(ht);
            Mh(tt) || (pt[ht] = tt)
          }
          return pt
        }
        set(tt, pt) {
          this._instance.register("string" == typeof tt ? {
            [tt]: pt
          } : tt)
        }
        remove(tt) {
          "string" != typeof tt ? tt.forEach((tt => this._instance.unregister(tt))) : this._instance.unregister(tt)
        }
      },
      WT = class {
        constructor(tt) {
          this._instance = tt
        }
        get() {
          const tt = this._instance.config;
          return {
            disableSurveys: tt.disable_surveys,
            cookielessMode: !!tt.cookieless_mode,
            advancedEnableSurveys: tt.advanced_enable_surveys,
            requestTimeoutMs: tt.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const tt = null == eh ? void 0 : eh.__PosthogExtensions__;
          if (!tt) return;
          const {
            generateSurveys: pt,
            loadExternalDependency: ht
          } = tt;
          return {
            generateSurveys: pt ? tt => pt(this._instance, tt) : void 0,
            loadExternalDependency: ht ? tt => ht(this._instance, "surveys", tt) : void 0
          }
        }
        createEventReceiver(tt) {
          return new sT(this._instance, tt)
        }
        onMatchingConditionsChanged(tt) {
          const pt = this._instance._addCaptureHook((pt => {
              "$pageview" !== pt && pt !== Be && pt !== De && pt !== Me || tt()
            })),
            ht = () => tt();
          ab(Sp, "PHSurveyShown", ht);
          let Lt = !1;
          const Rt = this._instance.onFeatureFlags((() => {
            Lt && tt()
          }));
          return Lt = !0, () => {
            Lt = !1, pt(), Rt(), null == Sp || Sp.removeEventListener("PHSurveyShown", ht)
          }
        }
      };
    const uT = (null == Sp ? void 0 : Sp.location) ? NG(Sp.location.hash, "__posthog") || NG(location.hash, "state") : null,
      PT = "_postHogToolbarParams",
      gT = vb("[Toolbar]"),
      FT = vb("[FeatureFlags]"),
      nT = vb("[FeatureFlags]", {
        debugEnabled: !0
      }),
      vT = "\" failed. Feature flags didn't load in time.",
      ZT = [502, 504],
      yT = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      NT = "connection_error",
      wT = tt => {
        const pt = {};
        for (let ht = 0; tt.length > ht; ht++) pt[tt[ht]] = !0;
        return pt
      },
      xT = tt => {
        const pt = {};
        for (const [ht, Lt] of wb(tt || {})) Lt && (pt[ht] = Lt);
        return pt
      };
    var HT = class {
      constructor(tt) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = FT, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const tt = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, tt && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var tt, pt;
          const ht = this._refreshIntervalMs,
            Lt = null !== (tt = this._dueRefreshIntervalMs) && void 0 !== tt ? tt : ht;
          Mh(ht) || Mh(Lt) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (pt = this._lastRefreshAt) && void 0 !== pt ? pt : 0) < Lt || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? ht : Math.min(2 * Lt, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var tt;
          "visible" === (null === (tt = this._document) || void 0 === tt ? void 0 : tt.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = tt
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(tt) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (tt) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = tt, this._logger = tt.logger.createLogger("[FeatureFlags]"), BT(tt.kv.initialize(), (() => {
          this._initializingClient === tt && (this._initializingClient = void 0, this._client = tt, this._finishSetup(tt))
        }))
      }
      _finishSetup(tt) {
        var pt;
        if (this._client === tt) return this._window && ab(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = tt.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (pt = this._crossTabPersistence) || void 0 === pt ? void 0 : pt.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var tt;
        const pt = this._config.refreshIntervalMs,
          ht = !this._config.remoteRequestsDisabled && this._document && !Mh(pt) && pt > 0 ? pt : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = ht), ht !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), Mh(ht) || (this._refreshIntervalMs = ht, this._dueRefreshIntervalMs = ht, this._scheduleNextRefresh(), (null === (tt = this._document) || void 0 === tt ? void 0 : tt.addEventListener) && (ab(this._document, Qt, this._onVisibilityChange), Zb(yT, (tt => {
          ab(this._document, tt, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        Mh(this._refreshIntervalMs) || (Mh(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var tt, pt;
        Mh(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (tt = this._document) || void 0 === tt || null === (pt = tt.removeEventListener) || void 0 === pt || pt.call(tt, "visibilitychange", this._onVisibilityChange), Zb(yT, (tt => {
          var pt, ht;
          null === (pt = this._document) || void 0 === pt || null === (ht = pt.removeEventListener) || void 0 === ht || ht.call(pt, tt, this._onUserInteraction, {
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
        var tt, pt, ht;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "pA"), this._settleReloads(this._activeReloads, "pA"), this._client && (this._clearDebouncer(), null === (tt = this._dynamicProperties) || void 0 === tt || tt.dispose(), this._dynamicProperties = void 0, null === (pt = this._crossTabPersistenceUnsubscribe) || void 0 === pt || pt.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (ht = this._window) || void 0 === ht || ht.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(tt) {
        var pt;
        return this._bootstrapState && tt in this._bootstrapState ? this._bootstrapState[tt] : null === (pt = this._client) || void 0 === pt ? void 0 : pt.kv.get(tt)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var tt;
        return !Mh(null === (tt = this._client) || void 0 === tt ? void 0 : tt.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(tt) {
        this._persist((() => {
          var pt;
          return null === (pt = this._client) || void 0 === pt ? void 0 : pt.kv.set(tt)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(tt, pt, ht) {
        if (!this._crossTabPersistence || !tt.$enabled_feature_flags) return;
        const Lt = this._prop("$enabled_feature_flags") || {},
          Rt = tt.$enabled_feature_flags || {},
          At = pt.flags || pt.featureFlags,
          bt = pt.flags ? Object.entries(pt.flags).filter((tt => {
            let [, pt] = tt;
            return !(null == pt ? void 0 : pt.failed)
          })).map((tt => {
            let [pt] = tt;
            return pt
          })) : [],
          et = !!pt.errorsWhileComputingFlags && !!pt.flags,
          rt = et ? bt : ht && !Qh(At) ? Object.keys(At || {}) : Array.from(new Set([...Object.keys(Lt), ...Object.keys(Rt)])),
          ft = this._prop("$feature_flag_payloads") || {},
          Kt = tt.$feature_flag_payloads || {},
          it = et || ht ? rt : Array.from(new Set([...Object.keys(ft), ...Object.keys(Kt)])),
          ot = !et && !ht,
          It = !!ot || rt,
          Qt = !!ot || it,
          Yt = {
            [Ut]: It,
            [Ot]: It,
            [qt]: Qt
          };
        tt.$feature_flag_details && (Yt[Gt] = It);
        for (const Ut of [mt, kt, Tt]) Mh(tt[Ut]) || (Yt[Ut] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Yt)
      }
      _remove(tt) {
        this._persist((() => {
          var pt;
          return null === (pt = this._client) || void 0 === pt ? void 0 : pt.kv.remove(tt)
        }))
      }
      _persist(tt) {
        try {
          tt()
        } catch (tt) {
          this._logger.error("Failed to update feature flag persistence", tt)
        }
      }
      _rebuildEventProperties() {
        const tt = {};
        for (const Lt of [Ut, qt, mt, ot]) {
          const pt = this._prop(Lt);
          Mh(pt) || (tt[Lt] = pt)
        }
        this._baseEventProperties = tt;
        const pt = IR({}, tt),
          ht = this._prop(Ot);
        if (ht)
          for (const [Lt, Rt] of Object.entries(ht)) pt[`$feature/${Lt}`] = Rt;
        this._eventPropertiesWithFlagValues = pt
      }
      _isCacheStale() {
        const tt = this._config.cacheTtlMs;
        if (!tt || 0 >= tt) return !1;
        const pt = this._prop(kt);
        return "number" != typeof pt || Date.now() - pt > tt
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const tt = this._config.evaluationContexts;
        return (null == tt ? void 0 : tt.length) ? tt.filter((tt => {
          const pt = tt && "string" == typeof tt && tt.trim().length > 0;
          return pt || this._logger.error("Invalid evaluation context found:", tt, "Expected non-empty string"), pt
        })) : []
      }
      _getValidFlagKeys() {
        const tt = this._config.flagKeys;
        if (!Mh(tt)) return tt.filter((tt => {
          const pt = tt && "string" == typeof tt && tt.trim().length > 0;
          return pt || this._logger.error("Invalid flag key found:", tt, "Expected non-empty string"), pt
        }))
      }
      initialize() {
        var tt, pt;
        const ht = this._config,
          Lt = null !== (tt = null === (pt = ht.bootstrap) || void 0 === pt ? void 0 : pt.featureFlags) && void 0 !== tt ? tt : {};
        if (Object.keys(Lt).length) {
          var Rt, At;
          const tt = null !== (Rt = null === (At = ht.bootstrap) || void 0 === At ? void 0 : At.featureFlagPayloads) && void 0 !== Rt ? Rt : {},
            pt = Object.keys(Lt).filter((tt => !Mh(Lt[tt]))).reduce(((tt, pt) => (tt[pt] = Lt[pt], tt)), {}),
            bt = Object.keys(tt).filter((tt => pt[tt])).reduce(((pt, ht) => (pt[ht] = tt[ht], pt)), {});
          return this._receivedFeatureFlags({
            featureFlags: pt,
            featureFlagPayloads: bt
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(tt, pt, ht) {
        var Lt, Rt;
        const At = (null == ht ? void 0 : ht.merge) && null !== (Lt = this._prop("$enabled_feature_flags")) && void 0 !== Lt ? Lt : {},
          bt = (null == ht ? void 0 : ht.merge) && null !== (Rt = this._prop("$feature_flag_payloads")) && void 0 !== Rt ? Rt : {},
          Ut = IR(IR({}, At), tt),
          Gt = IR(IR({}, bt), pt),
          et = {};
        for (const [kt, mt] of Object.entries(Ut)) et[kt] = {
          key: kt,
          enabled: fA(mt),
          variant: KA(mt),
          reason: void 0,
          metadata: Mh(null == Gt ? void 0 : Gt[kt]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: Gt[kt]
          }
        };
        this._receivedFeatureFlags({
          flags: et
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const tt = this._prop(Gt),
          pt = this._prop(ot),
          ht = this._prop(It);
        if (!ht && !pt) return tt || {};
        const Lt = Nb({}, tt || {}),
          Rt = [...new Set([...Object.keys(ht || {}), ...Object.keys(pt || {})])];
        for (const Ut of Rt) {
          var At, bt;
          const tt = Lt[Ut],
            Rt = null == pt ? void 0 : pt[Ut],
            Gt = Mh(Rt) ? null !== (At = null == tt ? void 0 : tt.enabled) && void 0 !== At && At : !!Rt,
            et = Mh(Rt) ? null == tt ? void 0 : tt.variant : "string" == typeof Rt ? Rt : void 0,
            kt = null == ht ? void 0 : ht[Ut],
            mt = IR(IR({}, tt), {}, {
              enabled: Gt,
              variant: Gt ? null != et ? et : null == tt ? void 0 : tt.variant : void 0
            });
          Gt !== (null == tt ? void 0 : tt.enabled) && (mt.original_enabled = null == tt ? void 0 : tt.enabled), et !== (null == tt ? void 0 : tt.variant) && (mt.original_variant = null == tt ? void 0 : tt.variant), kt && (mt.metadata = IR(IR({}, null == tt ? void 0 : tt.metadata), {}, {
            payload: kt,
            original_payload: null == tt || null === (bt = tt.metadata) || void 0 === bt ? void 0 : bt.payload
          })), Lt[Ut] = mt
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: tt,
          overriddenPayloads: ht,
          finalDetails: Lt
        }), this._override_warning = !0), Lt
      }
      getAllFeatureFlags() {
        const tt = this.getFlagVariants(),
          pt = this.getFlagPayloads();
        return Object.keys(tt).map((ht => {
          const Lt = tt[ht];
          return {
            key: ht,
            enabled: fA(Lt),
            variant: KA(Lt),
            payload: rA(pt[ht])
          }
        }))
      }
      getFlagVariants() {
        const tt = this._prop(Ot),
          pt = this._prop(ot);
        if (!pt) return tt || {};
        const ht = Nb({}, tt || {}),
          Lt = Object.keys(pt);
        for (let Rt = 0; Lt.length > Rt; Rt++) ht[Lt[Rt]] = pt[Lt[Rt]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: tt,
          overriddenFlags: pt,
          finalFlags: ht
        }), this._override_warning = !0), ht
      }
      getFlagPayloads() {
        const tt = this._prop(qt),
          pt = this._prop(It);
        if (!pt) return tt || {};
        const ht = Nb({}, tt || {}),
          Lt = Object.keys(pt);
        for (let Rt = 0; Lt.length > Rt; Rt++) ht[Lt[Rt]] = pt[Lt[Rt]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: tt,
          overriddenPayloads: pt,
          finalPayloads: ht
        }), this._override_warning = !0), ht
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((tt => {
          try {
            tt()
          } catch (tt) {
            this._logger.error("Error while running feature flags reloading callback", tt)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((tt => {
          this._pendingReloads.add(tt), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(tt, pt) {
        tt.forEach((tt => tt({
          status: pt
        }))), tt.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(tt) {
        return this._reloadingHandlers.push(tt), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((pt => pt !== tt))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(tt) {
        this.$anon_distinct_id = tt
      }
      setReloadingPaused(tt) {
        this._reloadingDisabled = tt
      }
      resetFlagCallReported() {
        this._remove(Kt)
      }
      _callFlagsEndpoint(tt) {
        var pt;
        this._clearDebouncer();
        const ht = this._client;
        if (!ht || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const Lt = {
          token: ht.projectToken,
          distinct_id: ht.distinctId,
          groups: ht.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: IR(IR(IR({}, ht.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: ht.library.name,
            $lib_version: ht.library.version
          }),
          group_properties: this._prop(rt),
          timezone: uG()
        };
        Mh(ht.deviceId) || (Lt.$device_id = ht.deviceId), ((null == tt ? void 0 : tt.disableFlags) || this._config.featureFlagsDisabled) && (Lt.disable_flags = !0);
        const Rt = this._getValidEvaluationEnvironments();
        Rt.length && (Lt.evaluation_contexts = Rt);
        const At = this._getValidFlagKeys();
        Mh(At) || (Lt.flag_keys = At);
        const bt = this._config.onlyEvaluateSurveyFeatureFlags,
          Ut = "/flags/?v=2" + (bt ? "&only_evaluate_survey_feature_flags=true" : ""),
          Gt = this._requestGeneration,
          kt = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = kt, this._requestInFlight = !0;
        const mt = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          Tt = tt => {
            var pt, ht;
            const Rt = null !== (pt = tt.json) && void 0 !== pt ? pt : {},
              At = 200 !== tt.statusCode;
            if (this._requestInFlight = !1, Gt !== this._requestGeneration) return void mt();
            if (this._trackStatusZeroReachability(tt.statusCode), At || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), Lt.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(kt, "skipped");
            this._flagsLoadedFromRemote = !At;
            const Ut = [];
            tt.error ? Ut.push(tt.error instanceof Error && "AbortError" === tt.error.name ? "timeout" : tt.error instanceof Error ? NT : "unknown_error") : 200 !== tt.statusCode && Ut.push(`api_error_${tt.statusCode}`), Rt.errorsWhileComputingFlags && Ut.push("errors_while_computing_flags");
            const Tt = !!(null === (ht = Rt.quotaLimited) || void 0 === ht ? void 0 : ht.includes("feature_flags"));
            Tt && Ut.push("quota_limited"), this._set({
              [et]: Ut
            }), Tt ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : Lt.disable_flags || this._receivedFeatureFlags(Rt, At, {
              partialResponse: bt
            }), this._settleReloads(kt, Lt.disable_flags ? "skipped" : Ut.length || !Rt.flags && !Rt.featureFlags ? "error" : "loaded"), mt()
          },
          Ot = tt => {
            this._requestInFlight = !1, Gt === this._requestGeneration ? (this._set({
              [et]: [NT]
            }), this._logger.error("Feature flag request failed", tt), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(kt, "error"), mt()) : mt()
          };
        let ft = null !== (pt = this._config.requestMaxRetries) && void 0 !== pt ? pt : 1;
        const Kt = () => ft > 0 && Gt === this._requestGeneration,
          it = () => {
            if (Gt !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(kt, "skipped"), void mt();
            try {
              ht.sendRequest(Ut, {
                target: "flags",
                method: "POST",
                body: Lt,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((tt => {
                if ((tt => ZT.includes(tt.statusCode) || (tt => 0 === tt.statusCode && tt.error instanceof Error && "AbortError" === tt.error.name)(tt))(tt) && Kt()) return ft--, void setTimeout(it, 500);
                Tt(tt)
              })).catch(Ot)
            } catch (tt) {
              Ot(tt)
            }
          };
        it()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return gG(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(tt) {
        this._consecutiveStatusZeroFailures = FG(tt, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var ht;
        if (pt.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + tt + vT);
        if (this._checkAndTriggerStaleRefresh()) return;
        const Lt = this.getFeatureFlagResult(tt, pt);
        return null !== (ht = null == Lt ? void 0 : Lt.variant) && void 0 !== ht ? ht : null == Lt ? void 0 : Lt.enabled
      }
      getFeatureFlagDetails(tt) {
        return this.getFlagsWithDetails()[tt]
      }
      getFeatureFlagPayload(tt) {
        const pt = this.getFeatureFlagResult(tt, {
          send_event: !1
        });
        return null == pt ? void 0 : pt.payload
      }
      getFeatureFlagResult(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (pt.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + tt + vT);
        if (this._checkAndTriggerStaleRefresh()) return;
        const ht = this.getFlagVariants(),
          Lt = tt in ht,
          Rt = ht[tt],
          At = this.getFlagPayloads()[tt],
          bt = String(Rt),
          Ut = this._prop("$feature_flag_request_id") || void 0,
          Gt = this._prop("$feature_flag_evaluated_at") || void 0;
        let et, kt = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var mt;
          const tt = null === (mt = this._client) || void 0 === mt || null === (mt = mt.session) || void 0 === mt ? void 0 : mt.sessionId,
            pt = this._prop(it);
          tt && tt !== pt && (kt = {}, et = tt)
        }
        if (!pt.send_event && "send_event" in pt) et && this._set({
          [Kt]: kt,
          [it]: et
        });
        else if (tt in kt && kt[tt].includes(bt)) et && this._set({
          [Kt]: kt,
          [it]: et
        });
        else {
          var Tt, Ot, rt, ft, qt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct;
          Qh(kt[tt]) ? kt[tt].push(bt) : kt[tt] = [bt], this._set(IR({
            [Kt]: kt
          }, et ? {
            [it]: et
          } : {}));
          const pt = this.getFeatureFlagDetails(tt),
            ht = [...null !== (Tt = this._prop("$feature_flag_errors")) && void 0 !== Tt ? Tt : []];
          Mh(Rt) && ht.push("flag_missing");
          const Lt = {
            $feature_flag: tt,
            $feature_flag_response: Rt,
            $feature_flag_payload: null != At ? At : null,
            $feature_flag_request_id: Ut,
            $feature_flag_evaluated_at: Gt,
            $feature_flag_bootstrapped_response: null !== (Ot = null === (rt = this._config.bootstrap) || void 0 === rt || null === (rt = rt.featureFlags) || void 0 === rt ? void 0 : rt[tt]) && void 0 !== Ot ? Ot : null,
            $feature_flag_bootstrapped_payload: null !== (ft = null === (qt = this._config.bootstrap) || void 0 === qt || null === (qt = qt.featureFlagPayloads) || void 0 === qt ? void 0 : qt[tt]) && void 0 !== ft ? ft : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          Mh(null == pt || null === (ot = pt.metadata) || void 0 === ot ? void 0 : ot.has_experiment) || (Lt.$feature_flag_has_experiment = pt.metadata.has_experiment), Mh(null == pt || null === (It = pt.metadata) || void 0 === It ? void 0 : It.version) || (Lt.$feature_flag_version = pt.metadata.version);
          const mt = null !== (Qt = null == pt || null === (Yt = pt.reason) || void 0 === Yt ? void 0 : Yt.description) && void 0 !== Qt ? Qt : null == pt || null === (Bt = pt.reason) || void 0 === Bt ? void 0 : Bt.code;
          mt && (Lt.$feature_flag_reason = mt), (null == pt || null === (Dt = pt.metadata) || void 0 === Dt ? void 0 : Dt.id) && (Lt.$feature_flag_id = pt.metadata.id), Mh(null == pt ? void 0 : pt.original_variant) && Mh(null == pt ? void 0 : pt.original_enabled) || (Lt.$feature_flag_original_response = Mh(pt.original_variant) ? pt.original_enabled : pt.original_variant), (null == pt || null === (Mt = pt.metadata) || void 0 === Mt ? void 0 : Mt.original_payload) && (Lt.$feature_flag_original_payload = null == pt || null === (Ct = pt.metadata) || void 0 === Ct ? void 0 : Ct.original_payload), ht.length && (Lt.$feature_flag_error = ht.join(",")), this._captureFeatureFlagCalled(Lt)
        }
        return Lt ? {
          key: tt,
          enabled: !!Rt,
          variant: "string" == typeof Rt ? Rt : void 0,
          payload: rA(At)
        } : void 0
      }
      _captureFeatureFlagCalled(tt) {
        try {
          var pt;
          null === (pt = this._client) || void 0 === pt || pt.capture("$feature_flag_called", tt)
        } catch (tt) {
          this._logger.error("Failed to capture feature flag call", tt)
        }
      }
      getRemoteConfigPayload(tt, pt) {
        this._getRemoteConfigPayload(tt, pt)
      }
      _getRemoteConfigPayload(tt, pt) {
        var ht = this;
        return Hh((function*() {
          const Lt = ht._client;
          if (!Lt) return;
          const Rt = {
              distinct_id: Lt.distinctId,
              token: Lt.projectToken,
              person_properties: {
                $lib: Lt.library.name,
                $lib_version: Lt.library.version
              }
            },
            At = ht._getValidEvaluationEnvironments();
          At.length && (Rt.evaluation_contexts = At);
          const bt = ht._getValidFlagKeys();
          let Ut;
          Mh(bt) || (Rt.flag_keys = bt);
          try {
            var Gt;
            const pt = null === (Gt = (yield Lt.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Rt,
              compression: ht._config.compression,
              sentAt: "body",
              timeoutMs: ht._config.requestTimeoutMs
            })).json) || void 0 === Gt ? void 0 : Gt.featureFlagPayloads;
            Ut = (null == pt ? void 0 : pt[tt]) || void 0
          } catch (tt) {
            return void ht._logger.error("Remote config feature flag request failed", tt)
          }
          try {
            pt(Ut)
          } catch (tt) {
            ht._logger.error("Remote config feature flag callback failed", tt)
          }
        }))()
      }
      isFeatureEnabled(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (pt.fresh && !this._flagsLoadedFromRemote) return pt.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + tt + vT), pt.defaultValue;
        const ht = this.getFeatureFlag(tt, pt);
        return Mh(ht) ? pt.defaultValue : !!ht
      }
      addFeatureFlagsHandler(tt) {
        this.featureFlagEventHandlers.push(tt)
      }
      removeFeatureFlagsHandler(tt) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((pt => pt !== tt))
      }
      receivedFeatureFlags(tt, pt, ht) {
        this._receivedFeatureFlags(tt, pt, ht)
      }
      _receivedFeatureFlags(tt, pt, ht) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const Lt = function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Rt = arguments.length > 4 ? arguments[4] : void 0,
            At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FT;
          const bt = ((tt, pt) => {
              const ht = tt.flags;
              if (ht) {
                const pt = Object.fromEntries(Object.keys(ht).map((tt => {
                    var pt;
                    return [tt, null !== (pt = ht[tt].variant) && void 0 !== pt ? pt : ht[tt].enabled]
                  }))),
                  Lt = Object.fromEntries(Object.keys(ht).filter((tt => ht[tt].enabled)).filter((tt => {
                    var pt;
                    return !Mh(null === (pt = ht[tt].metadata) || void 0 === pt ? void 0 : pt.payload)
                  })).map((tt => {
                    var pt;
                    return [tt, null === (pt = ht[tt].metadata) || void 0 === pt ? void 0 : pt.payload]
                  })));
                return IR(IR({}, tt), {}, {
                  featureFlags: pt,
                  featureFlagPayloads: Lt
                })
              }
              return tt.featureFlags && pt.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), tt
            })(tt, At),
            et = bt.flags,
            rt = bt.featureFlags,
            ft = bt.featureFlagPayloads;
          if (!rt) return;
          const Kt = tt.requestId,
            it = tt.evaluatedAt;
          if (Qh(rt)) {
            At.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const tt = {};
            if (rt)
              for (let pt = 0; rt.length > pt; pt++) tt[rt[pt]] = !0;
            return {
              [Ut]: rt,
              [Ot]: tt,
              [Tt]: !1
            }
          }
          let ot = rt,
            It = ft,
            Qt = et;
          if (null == Rt ? void 0 : Rt.partialResponse) {
            const tt = Object.keys(ot),
              Rt = It || {};
            ot = IR(IR({}, pt), ot), It = IR(IR({}, ht), Rt), tt.forEach((tt => {
              tt in Rt || null == It || delete It[tt]
            })), Qt = IR(IR({}, Lt), Qt)
          } else if (tt.errorsWhileComputingFlags)
            if (et) {
              const tt = new Set(Object.keys(et).filter((tt => {
                var pt;
                return !(null === (pt = et[tt]) || void 0 === pt ? void 0 : pt.failed)
              })));
              ot = IR(IR({}, pt), Object.fromEntries(Object.entries(ot).filter((pt => {
                let [ht] = pt;
                return tt.has(ht)
              }))));
              const Rt = Object.fromEntries(Object.entries(It || {}).filter((pt => {
                let [ht] = pt;
                return tt.has(ht)
              })));
              It = IR(IR({}, ht), Rt), tt.forEach((tt => {
                tt in Rt || null == It || delete It[tt]
              })), Qt = IR(IR({}, Lt), Object.fromEntries(Object.entries(Qt || {}).filter((pt => {
                let [ht] = pt;
                return tt.has(ht)
              }))))
            } else ot = IR(IR({}, pt), ot), It = IR(IR({}, ht), It), Qt = IR(IR({}, Lt), Qt);
          return IR(IR({
            [Ut]: Object.keys(xT(ot)),
            [Ot]: ot || {},
            [qt]: It || {},
            [Gt]: Qt || {},
            [Tt]: !0 === tt.minimalFlagCalledEvents
          }, Kt ? {
            [mt]: Kt
          } : {}), it ? {
            [kt]: it
          } : {})
        }(tt, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), ht, this._logger);
        if (Lt)
          if (!1 === (null == ht ? void 0 : ht.persist)) {
            const tt = !Mh(this._client.kv.get(Ot));
            this._bootstrapState = Lt, tt || this._set(Lt)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(Lt, tt, !!(null == ht ? void 0 : ht.partialResponse)), this._set(Lt);
        else pt && this._fallBackToPersistedFlags();
        pt || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(pt)
      }
      override(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: tt,
          suppressWarning: pt
        })
      }
      overrideFeatureFlags(tt) {
        this._overrideFeatureFlags(tt)
      }
      _overrideFeatureFlags(tt) {
        if (this._client) {
          if (!1 === tt) return this._remove([ot, It]), this._fireFeatureFlagsCallbacks(), void nT.info("All overrides cleared");
          if (Qh(tt)) return this._set({
            [ot]: wT(tt)
          }), this._fireFeatureFlagsCallbacks(), void nT.info("Flag overrides set", {
            flags: tt
          });
          if (tt && "object" == typeof tt && ("flags" in tt || "payloads" in tt)) {
            var pt;
            const ht = tt;
            this._override_warning = Boolean(null !== (pt = ht.suppressWarning) && void 0 !== pt && pt);
            const Lt = {},
              Rt = ht.flags,
              At = ht.payloads;
            return Rt && (Lt[ot] = Qh(Rt) ? wT(Rt) : Rt), At && (Lt[It] = At), Object.keys(Lt).length && this._set(Lt), !1 === Rt && !1 === At ? this._remove([ot, It]) : !1 === Rt ? this._remove(ot) : !1 === At && this._remove(It), this._fireFeatureFlagsCallbacks(), !1 === Rt ? nT.info("Flag overrides cleared") : Rt && nT.info("Flag overrides set", {
              flags: Rt
            }), void(!1 === At ? nT.info("Payload overrides cleared") : At && nT.info("Payload overrides set", {
              payloads: At
            }))
          }
          if (tt && "object" == typeof tt) return this._set({
            [ot]: tt
          }), this._fireFeatureFlagsCallbacks(), void nT.info("Flag overrides set", {
            flags: tt
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: tt
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(tt) {
        if (this.addFeatureFlagsHandler(tt), this._hasLoadedFlags) {
          const {
            flags: pt,
            flagVariants: ht
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            tt(pt, ht)
          } catch (tt) {
            this._logger.error("Error while running feature flags callback", tt)
          }
        }
        return () => this.removeFeatureFlagsHandler(tt)
      }
      updateEarlyAccessFeatureEnrollment(tt, pt, ht) {
        var Lt;
        const Rt = (this._prop("$early_access_features") || []).find((pt => pt.flagKey === tt)),
          At = {
            [`$feature_enrollment/${tt}`]: pt
          },
          bt = {
            $feature_flag: tt,
            $feature_enrollment: pt,
            $set: At
          };
        Rt && (bt.$early_access_feature_name = Rt.name), ht && (bt.$feature_enrollment_stage = ht);
        const Gt = IR(IR({}, this.getFlagVariants()), {}, {
          [tt]: pt
        });
        null === (Lt = this._crossTabPersistence) || void 0 === Lt || Lt.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [tt],
          $enabled_feature_flags: [tt],
          $stored_person_properties: Object.keys(At)
        }), this._set({
          [Ut]: Object.keys(xT(Gt)),
          [Ot]: Gt,
          [ft]: IR(IR({}, this._prop("$stored_person_properties") || {}), At)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var et;
          null === (et = this._client) || void 0 === et || et.capture("$feature_enrollment_update", bt)
        } catch (tt) {
          this._logger.error("Failed to capture early access feature enrollment", tt)
        }
      }
      getEarlyAccessFeatures(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Lt = this._prop(bt);
        !Lt || pt ? this._getEarlyAccessFeatures(tt, ht) : tt(Lt)
      }
      _getEarlyAccessFeatures(tt, pt) {
        var ht = this;
        return Hh((function*() {
          const Lt = ht._client;
          if (!Lt) return;
          const Rt = pt ? `&${pt.map((tt=>`stage=${tt}`)).join("&")}` : "";
          let At;
          try {
            const tt = yield Lt.sendRequest(`/api/early_access_features/?token=${Lt.projectToken}${Rt}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!tt.json) return;
            At = tt.json.earlyAccessFeatures, ht._set({
              [bt]: At
            })
          } catch (tt) {
            return void ht._logger.error("Early access feature request failed", tt)
          }
          try {
            tt(At)
          } catch (tt) {
            ht._logger.error("Early access feature callback failed", tt)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const tt = this.getFlags(),
          pt = this.getFlagVariants();
        return {
          flags: tt.filter((tt => pt[tt])),
          flagVariants: Object.keys(pt).filter((tt => pt[tt])).reduce(((tt, ht) => (tt[ht] = pt[ht], tt)), {})
        }
      }
      _fireFeatureFlagsCallbacks(tt) {
        this._rebuildEventProperties();
        const {
          flags: pt,
          flagVariants: ht
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((Lt => {
          try {
            Lt(pt, ht, {
              errorsLoading: tt
            })
          } catch (tt) {
            this._logger.error("Error while running feature flags callback", tt)
          }
        }))
      }
      setPersonPropertiesForFlags(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(tt, pt)
      }
      _setPersonPropertiesForFlags(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ht = this._prop("$stored_person_properties") || {},
          Lt = (null == tt ? void 0 : tt.$set) || ((null == tt ? void 0 : tt.$set_once) ? {} : tt),
          Rt = null == tt ? void 0 : tt.$set_once,
          At = {};
        if (Rt)
          for (const bt in Rt)({}).hasOwnProperty.call(Rt, bt) && (bt in ht || (At[bt] = Rt[bt]));
        this._set({
          [ft]: IR(IR(IR({}, ht), At), Lt)
        }), pt && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ht = IR({}, this._prop("$stored_person_properties") || {});
        tt.forEach((tt => {
          delete ht[tt]
        })), this._set({
          [ft]: ht
        }), pt && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(ft), tt && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const ht = this._prop("$stored_group_properties") || {},
          Lt = IR({}, ht);
        for (const Rt of Object.keys(tt)) Lt[Rt] = IR(IR({}, ht[Rt]), tt[Rt]);
        this._set({
          [rt]: Lt
        }), pt && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(tt) {
        if (tt) {
          const pt = this._prop("$stored_group_properties") || {};
          this._set({
            [rt]: IR(IR({}, pt), {}, {
              [tt]: {}
            })
          })
        } else this._remove(rt)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "pA"), this._settleReloads(this._activeReloads, "pA"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const VT = vb("[FeatureFlags]");
    var cT = class {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(tt, pt)
      }
      update(tt, pt) {
        this._snapshot = ((tt, pt) => {
          var ht, Lt, Rt, At, bt, Ut, Gt, et;
          return {
            bootstrap: {
              featureFlags: null !== (ht = null === (Lt = tt.bootstrap) || void 0 === Lt ? void 0 : Lt.featureFlags) && void 0 !== ht ? ht : void 0,
              featureFlagPayloads: null !== (Rt = null === (At = tt.bootstrap) || void 0 === At ? void 0 : At.featureFlagPayloads) && void 0 !== Rt ? Rt : void 0
            },
            remoteRequestsDisabled: pt,
            featureFlagsDisabled: !!tt.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!tt.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!tt.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: tt.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (bt = tt.remote_config_refresh_interval_ms) && void 0 !== bt ? bt : 3e5,
            idleRefreshBackoff: Mh(tt.remote_config_refresh_interval_ms),
            requestTimeoutMs: tt.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Ut = tt.feature_flag_request_max_retries) && void 0 !== Ut ? Ut : 1),
            compression: tt.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (Gt = null !== (et = tt.evaluation_contexts) && void 0 !== et ? et : tt.evaluation_environments) && void 0 !== Gt ? Gt : [],
            flagKeys: Qh(tt.flag_keys) ? tt.flag_keys : void 0
          }
        })(tt, pt), !tt.evaluation_environments || tt.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (VT.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), Mh(tt.flag_keys) || Qh(tt.flag_keys) || VT.error("Invalid flag_keys found:", tt.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const zT = tt => nh(tt) && ("RangeError" === tt.name && 0 === tt.message.indexOf("Maximum call stack size exceeded") || "InternalError" === tt.name && "too much recursion" === tt.message),
      aT = vb("[Error tracking]"),
      ET = "webkit-masked-url:",
      ST = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      JT = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", ET],
      tO = ["__firefox__", "__gCrWeb"],
      pO = "Refusing to render web experiment since the viewer is a likely bot",
      hO = {
        icontains: (tt, pt) => pt.toLowerCase().indexOf(tt.toLowerCase()) > -1,
        not_icontains: (tt, pt) => -1 === pt.toLowerCase().indexOf(tt.toLowerCase()),
        regex: (tt, pt) => hm(pt, tt),
        not_regex: (tt, pt) => !hm(pt, tt),
        exact: (tt, pt) => pt === tt,
        is_not: (tt, pt) => pt !== tt
      },
      LO = vb("[Conversations]"),
      RO = "Conversations not available yet.";

    function AO(tt, pt) {
      var ht, Lt, Rt, At, bt, Ut, Gt;
      const et = null !== (ht = null == tt ? void 0 : tt.flushIntervalMs) && void 0 !== ht ? ht : 3e3,
        kt = null !== (Lt = null == tt ? void 0 : tt.maxBufferSize) && void 0 !== Lt ? Lt : 100,
        mt = (null == pt ? void 0 : pt.consoleCapture) ? void 0 : null !== (Rt = null == tt ? void 0 : tt.maxLogsPerInterval) && void 0 !== Rt ? Rt : 1e3,
        Tt = Mh(mt) ? Math.max(kt, 2048) : Math.max(kt, mt),
        Ot = IR(IR({}, function() {
          let tt = "",
            pt = "";
          try {
            var ht;
            const Lt = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Rt = null == Lt || null === (ht = Lt.navigator) || void 0 === ht ? void 0 : ht.userAgent;
            Rt && ([tt, pt] = SL(Rt))
          } catch (tt) {}
          return function(tt, pt) {
            const ht = function(tt) {
              if (tt) return {}.hasOwnProperty.call(Qb, tt) ? Qb[tt] : tt
            }(tt);
            return IR(IR({}, ht ? {
              "os.name": ht
            } : {}), pt ? {
              "os.version": pt
            } : {})
          }(tt, pt)
        }()), null == tt ? void 0 : tt.resourceAttributes);
      return {
        serviceName: null !== (At = null !== (bt = null == Ot ? void 0 : Ot["service.name"]) && void 0 !== bt ? bt : null == tt ? void 0 : tt.serviceName) && void 0 !== At ? At : null == pt ? void 0 : pt.serviceNameDefault,
        serviceVersion: null !== (Ut = null == Ot ? void 0 : Ot["service.version"]) && void 0 !== Ut ? Ut : null == tt ? void 0 : tt.serviceVersion,
        environment: null !== (Gt = null == Ot ? void 0 : Ot["deployment.environment"]) && void 0 !== Gt ? Gt : null == tt ? void 0 : tt.environment,
        resourceAttributes: Ot,
        beforeSend: null == tt ? void 0 : tt.beforeSend,
        flushIntervalMs: et,
        maxBufferSize: kt,
        maxQueueSize: Tt,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: et,
        maxLogsPerInterval: mt,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const bO = ["debug", "log", "warn", "error", "info"],
      UO = tt => {
        for (; null == tt ? void 0 : tt.__rrweb_original__;) tt = tt.__rrweb_original__;
        return tt
      },
      GO = "console",
      eO = "__posthogHandledLogsRequestError",
      kO = (tt, pt) => {
        const ht = tt instanceof Error ? tt : new Error(pt);
        return ht[eO] = !0, ht
      },
      mO = tt => !!tt && "object" == typeof tt && !0 === tt[eO];
    var TO = class {
      get _coreLogger() {
        var tt = this;
        return IR(IR({}, this._logger), {}, {
          error: function() {
            for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
            ht.some(mO) || tt._logger.error(...ht)
          }
        })
      }
      constructor(tt, pt) {
        var ht;
        this._configSource = tt, this._getSdkContext = pt, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = vb("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var tt, pt;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (tt = this._core) || void 0 === tt || tt.onReconnect(), null === (pt = this._consoleCore) || void 0 === pt || pt.onReconnect())
        }, this._isLogsEnabled = !!(null === (ht = tt.get()) || void 0 === ht ? void 0 : ht.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (Lt) {
            this._window = void 0
          }
          this._window && (ab(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(tt, pt, ht, Lt) {
        this._listenForReconnect();
        const Rt = AO(this._configSource.get(), ht);
        return [new db(this._createHost(tt, pt), Rt, this._coreLogger, (() => this._getSdkContext()), (tt => tt()), void 0, Lt), Rt]
      }
      _getCore() {
        const tt = this._configSource.get();
        var pt;
        return this._core && this._resolvedFrom === tt || (null === (pt = this._core) || void 0 === pt || pt.reset(), this._resolvedFrom = tt, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (tt => {
          this._queue = tt
        }))), this._core
      }
      _getConsoleCore() {
        const tt = this._configSource.get();
        var pt;
        return this._consoleCore && this._consoleResolvedFrom === tt || (null === (pt = this._consoleCore) || void 0 === pt || pt.reset(), this._consoleResolvedFrom = tt, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (tt => {
          this._consoleQueue = tt
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, GO)), this._consoleCore
      }
      setup(tt) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = tt, this._logger = tt.logger.createLogger("[logs]"), BT(tt.kv.initialize(), (() => {
          this._disposed || this._finishSetup(tt)
        }))
      }
      _finishSetup(tt) {
        var pt;
        this._listenForReconnect(), (null === (pt = this._configSource.get()) || void 0 === pt ? void 0 : pt.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && tt.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let ht = !1;
        const Lt = tt.onRemoteConfig((tt => {
          var pt;
          ht = tt.ok && !0 === (null === (pt = tt.config.logs) || void 0 === pt ? void 0 : pt.captureConsoleLogs), this.onRemoteConfig(tt)
        }));
        this._disposed ? Lt.dispose() : (this._remoteConfigSubscription = Lt, ht || this.loadIfEnabled())
      }
      dispose() {
        var tt, pt, ht, Lt, Rt, At, bt;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (tt = this._remoteConfigSubscription) || void 0 === tt || tt.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (pt = this._window) || void 0 === pt || pt.removeEventListener("online", this._onReconnect), null === (ht = this._consoleLogsDispose) || void 0 === ht || ht.call(this), this._consoleLogsDispose = void 0, null === (Lt = this._core) || void 0 === Lt || Lt.clearQueue(), null === (Rt = this._consoleCore) || void 0 === Rt || Rt.clearQueue(), null === (At = this._core) || void 0 === At || At.reset(), null === (bt = this._consoleCore) || void 0 === bt || bt.reset())
      }
      onRemoteConfig(tt) {
        var pt, ht;
        if (this._disposed) return;
        const Lt = tt.ok ? null === (pt = tt.config.logs) || void 0 === pt ? void 0 : pt.captureConsoleLogs : void 0;
        Xh(Lt) ? this._stopRecorderStartedByPersistedHint() : (null === (ht = this._client) || void 0 === ht || ht.kv.set(this._configSource.captureHintKey, !!Lt), Lt ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var tt, pt, ht, Lt;
        this._stopConsoleRecorder(), null === (tt = this._core) || void 0 === tt || tt.clearQueue(), this._queue = [], null === (pt = this._core) || void 0 === pt || pt.reset(), null === (ht = this._consoleCore) || void 0 === ht || ht.clearQueue(), this._consoleQueue = [], null === (Lt = this._consoleCore) || void 0 === Lt || Lt.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(tt) {
        !this._disposed && this._client && this._getCore().captureLog(tt)
      }
      captureConsoleLog(tt) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(tt)
      }
      captureBufferedConsoleLog(tt, pt, ht) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(tt, {
          context: pt,
          occurredAtMs: ht
        })
      }
      _onOptOut() {
        var tt;
        this._stopConsoleRecorder(), null === (tt = this._consoleCore) || void 0 === tt || tt.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var tt, pt = this;
        if (this._isRecordingConsole || !(null === (tt = this._window) || void 0 === tt ? void 0 : tt.console)) return;
        const ht = AO(this._configSource.get()).maxBufferSize;
        let Lt = !0;
        this._consoleRecorderUnpatchers.push((() => {
          Lt = !1
        }));
        for (const Rt of bO) {
          let At;
          try {
            At = UO(this._window.console[Rt])
          } catch (tt) {
            continue
          }
          At && this._consoleRecorderUnpatchers.push(AT(this._window.console, Rt, (tt => {
            const bt = function() {
              for (var At = arguments.length, bt = new Array(At), Ut = 0; Ut < At; Ut++) bt[Ut] = arguments[Ut];
              try {
                Lt && pt._recordConsoleEntry(Rt, bt, ht)
              } catch (Rt) {}
              return tt.apply(pt._window.console, bt)
            };
            return bt.__rrweb_original__ = At, bt
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(tt, pt, ht) {
        var Lt;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== pt.length)
          if (null === (Lt = this._client) || void 0 === Lt ? void 0 : Lt.canCapture) {
            if (ht > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: tt,
                  args: pt,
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
          for (const tt of this._consoleRecorderUnpatchers) tt();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const tt = this._consoleBuffer;
        return this._stopConsoleRecorder(), tt
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (tt, pt) => this.captureLog({
            body: tt,
            level: "trace",
            attributes: pt
          }),
          debug: (tt, pt) => this.captureLog({
            body: tt,
            level: "debug",
            attributes: pt
          }),
          info: (tt, pt) => this.captureLog({
            body: tt,
            level: "info",
            attributes: pt
          }),
          warn: (tt, pt) => this.captureLog({
            body: tt,
            level: "warn",
            attributes: pt
          }),
          error: (tt, pt) => this.captureLog({
            body: tt,
            level: "error",
            attributes: pt
          }),
          fatal: (tt, pt) => this.captureLog({
            body: tt,
            level: "fatal",
            attributes: pt
          })
        }), this._capture_logger
      }
      flushLogs(tt) {
        this._client && (tt ? this._flushViaTransport(tt) : (this._core && this._core.flush().catch((tt => this._logFlushError(tt))), this._consoleCore && this._consoleCore.flush().catch((tt => this._logFlushError(tt)))))
      }
      flush() {
        var tt = this;
        return Hh((function*() {
          var pt, ht;
          const Lt = null === (pt = tt._core) || void 0 === pt ? void 0 : pt.flush().catch((pt => tt._logFlushError(pt))),
            Rt = null === (ht = tt._consoleCore) || void 0 === ht ? void 0 : ht.flush().catch((pt => tt._logFlushError(pt)));
          yield Lt, yield Rt
        }))()
      }
      _logFlushError(tt) {
        mO(tt) || this._logger.error("PostHog logs flush failed:", tt)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const tt = this._getConsoleLoader();
        if (tt) {
          this._isLoading = !0;
          try {
            tt(((tt, pt) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (tt || !pt) this._logger.error("Could not load logs script", tt), this._stopConsoleRecorder();
                else {
                  const tt = this._takeConsoleBuffer();
                  this._consoleLogsDispose = pt.initialize(this._client), this._isLoaded = !0, tt.length > 0 && pt.replay(this._client, tt)
                }
            }))
          } catch (tt) {
            throw this._isLoading = !1, tt
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(tt, pt) {
        const ht = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !ht.canCapture
          },
          getPersistedProperty: pt => pt === kh.LogsQueue ? tt() : void 0,
          setPersistedProperty(tt, ht) {
            tt === kh.LogsQueue && pt(null != ht ? ht : [])
          },
          _sendLogsBatch: tt => this._sendLogsBatch(tt),
          getLibraryId: () => ht.library.name,
          getLibraryVersion: () => ht.library.version
        }
      }
      _sendLogsBatch(tt) {
        return new Promise((pt => {
          if (gG(this._consecutiveStatusZeroFailures, 3)) return void pt({
            kind: "fatal",
            error: kO(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let ht = !1;
          const Lt = tt => {
              ht || (ht = !0, clearTimeout(Rt), pt(tt))
            },
            Rt = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), Lt({
                kind: "retry-later",
                error: kO(void 0, "logs request timed out")
              })
            }), 9e4),
            At = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: tt,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((tt => {
            var pt;
            const ht = tt.statusCode;
            this._trackEndpointReachability(ht, At), ht >= 200 && 300 > ht ? Lt({
              kind: "ok"
            }) : 413 === ht ? Lt({
              kind: "too-large"
            }) : 0 !== ht && 408 !== ht && 429 !== ht && 500 > ht ? Lt({
              kind: "fatal",
              error: new Error(`logs request failed with status ${ht}`)
            }) : 0 === ht ? (tt.error || this._logger.warn("Logs request failed before receiving an HTTP response"), Lt({
              kind: "retry-later",
              error: kO(tt.error, "logs request failed before receiving an HTTP response")
            })) : Lt({
              kind: "retry-later",
              error: null !== (pt = tt.error) && void 0 !== pt ? pt : new Error(`logs request failed with status ${ht}`)
            })
          }), (tt => {
            Lt({
              kind: "retry-later",
              error: tt
            })
          }))
        }))
      }
      _trackEndpointReachability(tt, pt) {
        (0 !== tt || pt) && (this._consecutiveStatusZeroFailures = FG(tt, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(tt) {
        this._queue.length > 0 && this._drainQueueViaTransport(tt, this._queue, this._resolvedConfig, this._client.library.name, (tt => {
          this._queue = tt
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(tt, this._consoleQueue, this._consoleResolvedConfig, GO, (tt => {
          this._consoleQueue = tt
        }))
      }
      _drainQueueViaTransport(tt, pt, ht, Lt, Rt) {
        if (0 === pt.length) return;
        const At = pt.map((tt => tt.record));
        Rt([]);
        const bt = jb(At, Cb(ht, this._client.library.name, this._client.library.version), Lt, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: bt,
          compression: "best-available",
          transport: tt,
          timeoutMs: 6e4
        }).catch((tt => this._logFlushError(tt)))
      }
    };
    const OO = vb("[NetworkMetrics]"),
      rO = () => {
        var tt;
        return (null == Sp || null === (tt = Sp.performance) || void 0 === tt ? void 0 : tt.now) ? Sp.performance.now() : Date.now()
      },
      fO = {
        "http:": 80,
        "https:": 443
      },
      KO = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      iO = (tt, pt) => {
        var ht;
        const Lt = String(pt);
        return {
          method: String(tt).toUpperCase(),
          url: (null === (ht = vG(Lt)) || void 0 === ht ? void 0 : ht.href) || Lt
        }
      },
      qO = function(tt, pt, ht, Lt, Rt, At) {
        let bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Ut, Gt;
          const et = Rt();
          if (!et) return;
          const kt = ht || void 0,
            mt = rO() - Lt,
            Tt = vG(pt.url);
          if (Tt && "http:" !== Tt.protocol && "https:" !== Tt.protocol) return;
          const Ot = {
              url: (null == Tt ? void 0 : Tt.href) || pt.url,
              method: pt.method
            },
            rt = Yh(et.name) ? et.name(Ot) : Ch(et.name) ? et.name : "http.client.request.duration";
          if (!rt) return;
          const ft = bt && !kt ? void 0 : ((tt, pt) => tt ? 400 > tt ? void 0 : String(tt) : (null == pt ? void 0 : pt.name) || "_OTHER")(kt, At),
            Kt = IR(IR(IR(IR(IR({}, (tt => {
              const pt = KO.has(tt) ? tt : "_OTHER";
              return IR({
                "http.request.method": pt
              }, "_OTHER" === pt && tt !== pt ? {
                "http.request.method_original": tt
              } : {})
            })(Ot.method)), Tt ? (tt => {
              return {
                "server.address": tt.hostname.startsWith("[") && tt.hostname.endsWith("]") ? tt.hostname.slice(1, -1) : tt.hostname,
                "server.port": Number(tt.port) || fO[tt.protocol],
                "url.scheme": tt.protocol.slice(0, -1),
                "url.template": (pt = tt.pathname, pt.split("/").map((tt => (tt => /^\d+$/.test(tt) || tt.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(tt))(tt) ? ":id" : tt)).join("/"))
              };
              var pt
            })(Tt) : {}), kt ? {
              "http.response.status_code": kt
            } : {}), ft ? {
              "error.type": ft
            } : {}), null === (Ut = et.attributes) || void 0 === Ut ? void 0 : Ut.call(et, Ot, {
              status: kt,
              durationMs: mt
            }));
          null === (Gt = tt.metrics) || void 0 === Gt || Gt.histogram(rt, mt, {
            unit: "ms",
            attributes: Kt
          })
        } catch (tt) {
          OO.error("Failed to record network metric", tt)
        }
      },
      oO = () => {},
      IO = (tt, pt) => Yh(null == Sp ? void 0 : Sp.fetch) ? AT(Sp, "fetch", (ht => function() {
        for (var Lt = arguments.length, Rt = new Array(Lt), At = 0; At < Lt; At++) Rt[At] = arguments[At];
        const bt = rO(),
          Ut = ht.apply(this, Rt);
        if (!pt()) return Ut;
        try {
          var Gt, et, kt;
          const [ht, Lt] = Rt, At = iO(null !== (Gt = null !== (et = null == Lt ? void 0 : Lt.method) && void 0 !== et ? et : null == ht ? void 0 : ht.method) && void 0 !== Gt ? Gt : "GET", null !== (kt = null == ht ? void 0 : ht.url) && void 0 !== kt ? kt : ht);
          return Ut.then((ht => (qO(tt, At, null == ht ? void 0 : ht.status, bt, pt, void 0, !0), ht)), (ht => {
            throw qO(tt, At, void 0, bt, pt, ht), ht
          }))
        } catch (tt) {
          return OO.error("Failed to observe fetch", tt), Ut
        }
      })) : oO,
      QO = (tt, pt) => {
        var ht;
        const Lt = null == Sp || null === (ht = Sp.XMLHttpRequest) || void 0 === ht ? void 0 : ht.prototype;
        if (!Lt) return oO;
        const Rt = new WeakMap,
          At = AT(Lt, "open", (tt => function() {
            for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
            try {
              (() => Ik.has(this))() || Rt.set(this, iO(ht[0], ht[1]))
            } catch (tt) {
              OO.error("Failed to observe XHR open", tt)
            }
            return tt.apply(this, ht)
          })),
          bt = AT(Lt, "send", (ht => function() {
            let Lt;
            try {
              const ht = Rt.get(this);
              if (ht && pt()) {
                const Rt = rO();
                Lt = () => {
                  this.removeEventListener("loadend", Lt), qO(tt, ht, this.status, Rt, pt)
                }, ab(this, "loadend", Lt)
              }
            } catch (tt) {
              OO.error("Failed to observe XHR send", tt)
            }
            try {
              for (var At = arguments.length, bt = new Array(At), Ut = 0; Ut < At; Ut++) bt[Ut] = arguments[Ut];
              return ht.apply(this, bt)
            } catch (tt) {
              throw Lt && this.removeEventListener("loadend", Lt), tt
            }
          }));
        return () => {
          At(), bt()
        }
      },
      YO = new WeakMap,
      BO = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      DO = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function MO(tt) {
      if (tt) return !0 === tt ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== tt.intent,
        model: !1 !== tt.model
      }
    }

    function CO(tt, pt) {
      return {}.hasOwnProperty.call(tt, pt)
    }

    function jO(tt, pt) {
      const ht = Object.create(tt);
      return pt && Object.defineProperty(ht, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: pt
      }), ht
    }

    function lO(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Ch(tt)) return;
      const Lt = tt.trim();
      return Lt ? (ht ? function(tt, pt) {
        return function(tt) {
          return tt.length >= 10240 && (XA.test(tt) || function(tt) {
            const pt = WA.exec(tt);
            if (!pt) return !1;
            let ht;
            try {
              ht = decodeURIComponent(tt.slice(pt[0].length))
            } catch (tt) {
              return !1
            }
            return uA.test(ht.replace(/[\r\n]/g, ""))
          }(tt) || dA.test(tt) && sA.test(tt))
        }(tt) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(tt, pt, ht) {
          const Lt = 4 * ht.maxStringLength;
          if (tt.length > Lt) {
            const Rt = pt(tt.slice(0, function(tt, pt) {
              let ht = pt;
              for (; ht > 0 && !nA.test(tt[ht - 1]);) ht--;
              return ht
            }(tt, Lt)));
            if (Rt.length >= 2 * ht.maxStringLength) return Rt + ht.truncationSuffix
          }
          return pt(tt)
        }(tt, (tt => function(tt) {
          return eb(tt, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(tt) {
          let pt = tt.replace(HA, " ");
          return pt = pt.replace(VA, lA), pt = pt.replace(cA, lA), pt = pt.replace(zA, `$1${lA}`), pt = pt.replace(EA, Tb), pt = pt.replace(aA, lA), pt = pt.replace(JA, `$1${lA}`), pt = pt.replace(tb, `$1${lA}`), pt
        }(kb(tt)))), pt)
      }(Lt, DO) : Lt).slice(0, pt) : void 0
    }

    function XO(tt) {
      try {
        return Bh(tt) && !0 === tt.isError
      } catch (tt) {
        return !1
      }
    }
    const sO = {
        featureFlags: class extends HT {
          constructor(tt) {
            const pt = new cT(tt.config, tt._shouldDisableFlags());
            super(pt), this.name = Im, this._instance = tt, this._mutableConfigSource = pt
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(tt, pt) {
            this._mutableConfigSource.update(tt, pt), this._onConfigUpdated()
          }
        }
      },
      dO = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var tt;
            return !!(null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt ? void 0 : tt.isStarted)
          }
          get status() {
            var tt, pt;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (tt = null === (pt = this._lazyLoadedSessionRecording) || void 0 === pt ? void 0 : pt.status) && void 0 !== tt ? tt : this._recordingStatus
          }
          constructor(tt) {
            if (this._instance = tt, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = TT, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var tt, pt;
                if (!(null == ph ? void 0 : ph.visibilityState) || "visible" === ph.visibilityState) return !0;
                const ht = null == Sp || null === (tt = Sp.performance) || void 0 === tt || null === (pt = tt.getEntriesByType) || void 0 === pt ? void 0 : pt.call(tt, "visibility-state");
                return !(null == ht ? void 0 : ht.length) || ht.some((tt => "visible" === tt.name))
              })(), this._onVisibilityChange = () => {
                var tt, pt;
                "visible" === (null == ph ? void 0 : ph.visibilityState) && (this._documentWasEverVisible = !0, null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || null === (pt = tt.setDocumentWasEverVisible) || void 0 === pt || pt.call(tt, !0))
              }, !this._instance.sessionManager) throw rT.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == ph ? void 0 : ph.addEventListener) && ab(ph, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: tt = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var pt;
            this._sessionRecordingDisposed = !0, null == ph || null === (pt = ph.removeEventListener) || void 0 === pt || pt.call(ph, "visibilitychange", this._onVisibilityChange), tt ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var tt;
            const pt = !!(null === (tt = this._instance.get_property("$session_recording_remote_config")) || void 0 === tt ? void 0 : tt.enabled),
              ht = !this._config.disable_session_recording,
              Lt = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return Sp && pt && ht && !Lt
          }
          startIfEnabledOrStop(tt) {
            var pt;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (pt = this._lazyLoadedSessionRecording) || void 0 === pt ? void 0 : pt.isStarted)) return;
            const ht = !Mh(Object.assign) && !Mh(Array.from);
            this._isRecordingEnabled && ht ? (this._lazyLoadAndStart(tt), rT.info("starting")) : (this._recordingStatus = TT, this.stopRecording())
          }
          _lazyLoadAndStart(tt) {
            var pt, ht;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = OT), (null == eh || null === (pt = eh.__PosthogExtensions__) || void 0 === pt || null === (pt = pt.rrweb) || void 0 === pt ? void 0 : pt.record) && (null === (ht = eh.__PosthogExtensions__) || void 0 === ht ? void 0 : ht.initSessionRecording)) this._onScriptLoaded(tt);
              else {
                var Lt, Rt;
                const pt = this._instance.sessionManager;
                null === (Lt = eh.__PosthogExtensions__) || void 0 === Lt || null === (Rt = Lt.loadExternalDependency) || void 0 === Rt || Rt.call(Lt, this._instance, this._scriptName, (ht => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === pt) return ht ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), rT.error("could not load recorder", ht)) : void this._onScriptLoaded(tt);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var tt, pt;
            null === (tt = this._persistFlagsOnSessionListener) || void 0 === tt || tt.call(this), this._persistFlagsOnSessionListener = void 0, null === (pt = this._lazyLoadedSessionRecording) || void 0 === pt || pt.stop()
          }
          _discardRecording() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var pt, ht;
            null === (pt = this._persistFlagsOnSessionListener) || void 0 === pt || pt.call(this), this._persistFlagsOnSessionListener = void 0, null === (ht = this._lazyLoadedSessionRecording) || void 0 === ht || ht.discard({
              discardProducerEvents: tt
            })
          }
          _resetSampling() {
            var tt, pt;
            null === (tt = this._persistence) || void 0 === tt || tt.unregister("$session_is_sampled"), null === (pt = this._persistence) || void 0 === pt || pt.unregister("$replay_sample_rate")
          }
          _validateSampleRate(tt, pt) {
            if (Xh(tt)) return null;
            const ht = sh(tt) ? tt : parseFloat(tt);
            return "number" != typeof(Lt = ht) || !Number.isFinite(Lt) || 0 > Lt || Lt > 1 ? (rT.warn(`${pt} must be between 0 and 1. Ignoring invalid value:`, tt), null) : ht;
            var Lt
          }
          _persistRemoteConfig(tt) {
            if (this._persistence) {
              var pt, ht;
              const Lt = this._persistence,
                Rt = () => {
                  var pt;
                  const ht = !1 === tt.sessionRecording ? void 0 : tt.sessionRecording,
                    Rt = this._validateSampleRate(null === (pt = this._config.session_recording) || void 0 === pt ? void 0 : pt.sampleRate, "session_recording.sampleRate"),
                    At = this._validateSampleRate(null == ht ? void 0 : ht.sampleRate, "remote config sampleRate"),
                    bt = null != Rt ? Rt : At;
                  Xh(bt) && this._resetSampling();
                  const Ut = null == ht ? void 0 : ht.minimumDurationMilliseconds;
                  Lt.register({
                    [xt]: IR(IR({
                      cache_timestamp: Date.now(),
                      enabled: !!ht
                    }, ht), {}, {
                      networkPayloadCapture: IR({
                        capturePerformance: tt.capturePerformance
                      }, null == ht ? void 0 : ht.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == ht ? void 0 : ht.recordCanvas,
                        fps: null == ht ? void 0 : ht.canvasFps,
                        quality: null == ht ? void 0 : ht.canvasQuality
                      },
                      sampleRate: bt,
                      minimumDurationMilliseconds: Mh(Ut) ? null : Ut,
                      endpoint: null == ht ? void 0 : ht.endpoint,
                      triggerMatchType: null == ht ? void 0 : ht.triggerMatchType,
                      masking: null == ht ? void 0 : ht.masking,
                      urlTriggers: null == ht ? void 0 : ht.urlTriggers,
                      version: null == ht ? void 0 : ht.version,
                      triggerGroups: null == ht ? void 0 : ht.triggerGroups
                    })
                  })
                };
              Rt(), null === (pt = this._persistFlagsOnSessionListener) || void 0 === pt || pt.call(this), this._persistFlagsOnSessionListener = null === (ht = this._instance.sessionManager) || void 0 === ht ? void 0 : ht.onSessionId(Rt)
            }
          }
          onRemoteConfig(tt) {
            const pt = tt.ok ? tt.config : void 0;
            return pt && "sessionRecording" in pt ? !1 === pt.sessionRecording ? (this._persistRemoteConfig(pt), void this._discardRecording()) : (this._persistRemoteConfig(pt), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [dp]: !0
            }), rT.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var ht;
            (null === (ht = this._lazyLoadedSessionRecording) || void 0 === ht ? void 0 : ht.log) ? this._lazyLoadedSessionRecording.log(tt, pt): rT.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var tt, pt;
            const ht = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.persistence) || void 0 === tt ? void 0 : tt.get_property(xt);
            return (null == ht || null === (pt = ht.scriptConfig) || void 0 === pt ? void 0 : pt.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const tt = this._instance.get_property(xt);
            if (!tt) return !1;
            let pt;
            try {
              pt = "object" == typeof tt ? tt : JSON.parse(tt)
            } catch (tt) {
              return rT.warn("persisted remote config for session recording is invalid and will be ignored", tt), !1
            }
            return !Xh(pt.cache_timestamp) && 36e5 >= Date.now() - pt.cache_timestamp
          }
          _onScriptLoaded(tt) {
            var pt, ht, Lt;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (pt = eh.__PosthogExtensions__) || void 0 === pt ? void 0 : pt.initSessionRecording)) return rT.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [sp]: !0
              });
              var Rt;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Rt = eh.__PosthogExtensions__) || void 0 === Rt ? void 0 : Rt.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", rT.info("persisted remote config is stale, requesting fresh config before starting"), void new ve(this._instance).load()
              }
              this._recordingStatus = OT, null === (ht = (Lt = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === ht || ht.call(Lt, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(tt)
            } else this._recordingStatus = TT
          }
          onRRwebEmit(tt) {
            var pt, ht;
            null === (pt = this._lazyLoadedSessionRecording) || void 0 === pt || null === (ht = pt.onRRwebEmit) || void 0 === ht || ht.call(pt, tt)
          }
          overrideLinkedFlag() {
            var tt, pt;
            this._lazyLoadedSessionRecording || null === (pt = this._persistence) || void 0 === pt || pt.register({
              $replay_override_linked_flag: !0
            }), null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || tt.overrideLinkedFlag()
          }
          overrideSampling() {
            var tt, pt;
            this._lazyLoadedSessionRecording || null === (pt = this._persistence) || void 0 === pt || pt.register({
              $replay_override_sampling: !0
            }), null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || tt.overrideSampling()
          }
          overrideTrigger(tt) {
            var pt, ht;
            this._lazyLoadedSessionRecording || null === (ht = this._persistence) || void 0 === ht || ht.register({
              ["url" === tt ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (pt = this._lazyLoadedSessionRecording) || void 0 === pt || pt.overrideTrigger(tt)
          }
          get sdkDebugProperties() {
            var tt;
            const pt = {};
            for (const Lt of fT) {
              var ht;
              const tt = null === (ht = this._instance.sessionPersistence) || void 0 === ht ? void 0 : ht.get_property(Lt);
              Mh(tt) || (pt[Lt] = tt)
            }
            return IR(IR({}, pt), (null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt ? void 0 : tt.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(tt, pt) {
            var ht;
            return !!(null === (ht = this._lazyLoadedSessionRecording) || void 0 === ht ? void 0 : ht.tryAddCustomEvent(tt, pt))
          }
          flushBeforeIdentityReset() {
            var tt, pt;
            null === (tt = this._lazyLoadedSessionRecording) || void 0 === tt || null === (pt = tt.flushBeforeIdentityReset) || void 0 === pt || pt.call(tt)
          }
        }
      },
      WO = {
        autocapture: class extends tT {
          constructor(tt) {
            super(new pT(tt)), this.instance = tt
          }
        },
        historyAutocapture: class {
          constructor(tt) {
            this._isFlushingPageview = !1, this._instance = tt, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const tt = this._getCaptureOptions();
            return !!(tt.path || tt.search || this._shouldCaptureHashChanges(tt))
          }
          startIfEnabled() {
            this.isEnabled && (nb.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, nb.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            Sp && Sp.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(tt) {
            var pt;
            if (!Sp || (null === (pt = Sp.history[tt]) || void 0 === pt ? void 0 : pt.__posthog_wrapped__)) return;
            const ht = this;
            AT(Sp.history, tt, (pt => function(Lt, Rt, At) {
              var bt;
              ht._isUrlChanging(At) && ht._flushPendingPageview(), pt.call(this, Lt, Rt, At), ht._capturePageview(tt, !ht._isFlushingPageview && "popstate" !== (null == Sp || null === (bt = Sp.event) || void 0 === bt ? void 0 : bt.type))
            }))
          }
          _getCurrentLocation() {
            const tt = null == Sp ? void 0 : Sp.location;
            if (null == tt ? void 0 : tt.pathname) return {
              pathname: tt.pathname,
              search: tt.search,
              hash: tt.hash
            }
          }
          _getCaptureOptions() {
            const tt = this._instance.config.capture_pageview;
            return "history_change" === tt ? {
              path: !0
            } : Bh(tt) ? tt : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(tt) {
            const pt = this._getCaptureOptions(),
              ht = this._lastLocation;
            return !(!ht || !(pt.path && tt.pathname !== ht.pathname || pt.search && tt.search !== ht.search || this._shouldCaptureHashChanges(pt) && tt.hash !== ht.hash))
          }
          _capturePageview(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              pt || this._flushPendingPageview();
              const ht = this._getCurrentLocation();
              if (!ht) return;
              if (this._hasLocationChanged(ht)) {
                const ht = () => this._instance.capture(cp, {
                  navigation_type: tt
                });
                pt ? (this._pendingPageview = ht, Promise.resolve().then((() => this._flushPendingPageview()))) : ht()
              }
              this._lastLocation = ht
            } catch (pt) {
              nb.error(`Error capturing ${tt} pageview`, pt)
            }
          }
          _isUrlChanging(tt) {
            var pt, ht;
            return !(Xh(tt) || !Sp) && (null === (pt = vG(String(tt))) || void 0 === pt ? void 0 : pt.href) !== (null === (ht = Sp.location) || void 0 === ht ? void 0 : ht.href)
          }
          _flushPendingPageview() {
            const tt = this._pendingPageview;
            if (tt) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                tt()
              } catch (tt) {
                nb.error("Error capturing deferred pageview", tt)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const tt = () => {
              this._capturePageview("popstate")
            };
            ab(Sp, "popstate", tt), this._popstateListener = () => {
              Sp && Sp.removeEventListener("popstate", tt)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const tt = () => {
              this._capturePageview("hashchange")
            };
            ab(Sp, "hashchange", tt), this._hashchangeListener = () => {
              Sp && Sp.removeEventListener("hashchange", tt)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(tt) {
            var pt;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = tt, this._enabledServerSide = !!(null === (pt = this.instance.persistence) || void 0 === pt ? void 0 : pt.props[Pt]), this.rageclicks = new zm(tt.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let tt = 5e3;
            return Bh(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (tt = this._config.capture_heatmaps.flush_interval_milliseconds), tt
          }
          get isEnabled() {
            return Xh(this._config.capture_heatmaps) ? Xh(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              KT.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var tt;
              clearInterval(null !== (tt = this._flushInterval) && void 0 !== tt ? tt : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const pt = tt.config;
            if (!("heatmaps" in pt)) return;
            const ht = !!pt.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Pt]: ht
            }), this._enabledServerSide = ht, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const tt = this._buffer;
            return this._buffer = void 0, tt
          }
          _onDeadClick(tt) {
            iT(tt.originalEvent) && this._onClick(tt.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == ph ? void 0 : ph.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            Sp && ph && (this._flushHandler = this._flush.bind(this), ab(Sp, Vp, this._flushHandler), this._onClickHandler = tt => this._onClick(tt || (null == Sp ? void 0 : Sp.event)), ab(ph, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = tt => this._onMouseMove(tt || (null == Sp ? void 0 : Sp.event)), ab(ph, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new YG(this.instance, IG, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), ab(ph, Qt, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var tt;
            Sp && ph && (this._flushHandler && Sp.removeEventListener(Vp, this._flushHandler), this._onClickHandler && ph.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && ph.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && ph.removeEventListener(Qt, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (tt = this._deadClicksCapture) || void 0 === tt || tt.stop(), this._initialized = !1)
          }
          _getProperties(tt, pt) {
            const ht = this.instance.scrollManager.scrollY(),
              Lt = this.instance.scrollManager.scrollX(),
              Rt = this.instance.scrollManager.scrollElement(),
              At = function(tt, pt, ht) {
                let Lt = tt;
                for (; Lt && XU(Lt) && !sU(Lt, "body");) {
                  if (Lt === ht) return !1;
                  let Ut;
                  try {
                    var Rt, At, bt;
                    Ut = null === (Rt = null !== (At = null === (bt = Lt.ownerDocument) || void 0 === bt ? void 0 : bt.defaultView) && void 0 !== At ? At : Sp) || void 0 === Rt ? void 0 : Rt.getComputedStyle(Lt).position
                  } catch (tt) {
                    return !1
                  }
                  if (rh(pt, Ut)) return !0;
                  Lt = wU(Lt)
                }
                return !1
              }(vU(tt), ["fixed", "sticky"], Rt);
            return {
              x: tt.clientX + (At ? 0 : Lt),
              y: tt.clientY + (At ? 0 : ht),
              target_fixed: At,
              type: pt
            }
          }
          _onClick(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var ht;
            if (lU(tt.target) || !iT(tt)) return;
            const Lt = this._getProperties(tt, pt);
            (null === (ht = this.rageclicks) || void 0 === ht ? void 0 : ht.isRageClick(tt.clientX, tt.clientY, (new Date).getTime())) && hG(vU(tt), this.instance.config.rageclick) && this._capture(IR(IR({}, Lt), {}, {
              type: "rageclick"
            })), this._capture(Lt)
          }
          _onMouseMove(tt) {
            !lU(tt.target) && iT(tt) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(tt, "mousemove"))
            }), 500))
          }
          _capture(tt) {
            if (!Sp) return;
            const pt = this._config.disable_capture_url_hashes ? TR(Sp.location.href) : Sp.location.href,
              ht = this._config.custom_personal_data_properties,
              Lt = this._config.mask_personal_data_properties ? [...wG, ...ht || []] : [],
              Rt = yG(pt, Lt, HG);
            this._buffer = this._buffer || {}, this._buffer[Rt] || (this._buffer[Rt] = []), this._buffer[Rt].push(tt)
          }
          _flush() {
            this._buffer && !Dh(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: YG,
        webVitalsAutocapture: class {
          constructor(tt) {
            var pt;
            this._instance = tt, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", IR({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((tt, pt) => IR(IR({}, tt), {}, {
                [`$web_vitals_${pt.name}_event`]: IR({}, pt),
                [`$web_vitals_${pt.name}_value`]: pt.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = tt => {
              var pt;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Xh(null == tt ? void 0 : tt.name) || Xh(null == tt ? void 0 : tt.value)) return void UT.error("Invalid metric received", tt);
              const ht = "string" == typeof tt.navigationURL ? tt.navigationURL : void 0,
                Lt = this._maskedURL(ht);
              if (Mh(Lt)) return;
              const Rt = sh(tt.navigationId) || "string" == typeof tt.navigationId ? `navigation:${tt.navigationId}` : `url:${Lt}`;
              if (this._maxAllowedValue && tt.value >= this._maxAllowedValue) return void UT.error("Ignoring metric with value >= " + this._maxAllowedValue, tt);
              this._buffer.navigationKey !== Rt && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), Mh(this._buffer.navigationKey) && (this._buffer.navigationKey = Rt, this._buffer.url = Lt), this._buffer.firstMetricTimestamp = Mh(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const At = null === (pt = this._instance.sessionManager) || void 0 === pt ? void 0 : pt.checkAndGetSessionAndWindowId(!0),
                bt = IR(IR(IR({}, tt), ht ? {
                  navigationURL: Lt
                } : {}), {}, {
                  $current_url: Lt,
                  timestamp: Date.now()
                });
              if (delete bt.entries, Bh(tt.attribution) && this.attributionMetrics.indexOf(tt.name) > -1) {
                const pt = {};
                for (const ht of mT) {
                  const Lt = "url" === ht && "string" == typeof tt.attribution[ht] ? this._maskedURL(tt.attribution[ht]) : tt.attribution[ht];
                  Mh(Lt) || (pt[ht] = Lt)
                }
                bt.attribution = pt
              } else delete bt.attribution;
              Mh(At) || (bt.$session_id = At.sessionId, bt.$window_id = At.windowId), this._buffer.metrics.push(bt), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let tt, pt, ht, Lt, Rt = !1;
              const At = eh.__PosthogExtensions__,
                bt = null == At ? void 0 : At.postHogWebVitalsCallbacksByFlavor,
                Ut = (null == bt ? void 0 : bt[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && Mh(bt) ? null == At ? void 0 : At.postHogWebVitalsCallbacks : void 0);
              if (!Mh(Ut)) {
                const At = Ut.withoutAttribution,
                  bt = this.attributionMetrics;
                Rt = !Mh(At), tt = bt.indexOf("LCP") > -1 ? Ut.onLCP : (null == At ? void 0 : At.onLCP) || Ut.onLCP, pt = bt.indexOf("CLS") > -1 ? Ut.onCLS : (null == At ? void 0 : At.onCLS) || Ut.onCLS, ht = bt.indexOf("FCP") > -1 ? Ut.onFCP : (null == At ? void 0 : At.onFCP) || Ut.onFCP, Lt = bt.indexOf("INP") > -1 ? Ut.onINP : (null == At ? void 0 : At.onINP) || Ut.onINP
              }
              if (!(tt && pt && ht && Lt)) return void UT.error("web vitals callbacks not loaded - not starting");
              const Gt = {
                  reportSoftNavs: this.useSoftNavs
                },
                et = Rt && this.attributionMetrics.indexOf("INP") > -1 ? IR(IR({}, Gt), {}, {
                  includeProcessedEventEntries: !1
                }) : Gt;
              this.allowedMetrics.indexOf("LCP") > -1 && tt(this._addToBuffer.bind(this), Gt), this.allowedMetrics.indexOf("CLS") > -1 && pt(this._addToBuffer.bind(this), Gt), this.allowedMetrics.indexOf("FCP") > -1 && ht(this._addToBuffer.bind(this), Gt), this.allowedMetrics.indexOf("INP") > -1 && Lt(this._addToBuffer.bind(this), et), this._initialized = !0
            }, this._enabledServerSide = !!(null === (pt = this._instance.persistence) || void 0 === pt ? void 0 : pt.props[vt]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var tt, pt;
            const ht = Bh(this._perfConfig) ? null === (tt = this._perfConfig) || void 0 === tt ? void 0 : tt.web_vitals_allowed_metrics : void 0;
            return Xh(ht) ? (null === (pt = this._instance.persistence) || void 0 === pt ? void 0 : pt.props.$web_vitals_allowed_metrics) || eT : ht
          }
          get flushToCaptureTimeoutMs() {
            return (Bh(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const tt = Bh(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Wh(tt) ? tt ? eT : [] : Qh(tt) ? tt : kT
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const tt = Bh(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != tt && tt
          }
          get _maxAllowedValue() {
            const tt = Bh(this._perfConfig) && sh(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : GT;
            return tt > 0 && 6e4 >= tt ? GT : tt
          }
          get isEnabled() {
            const tt = null == hh ? void 0 : hh.protocol;
            if ("http:" !== tt && "https:" !== tt) return UT.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const pt = Bh(this._perfConfig) ? this._perfConfig.web_vitals : Wh(this._perfConfig) ? this._perfConfig : void 0;
            return Wh(pt) ? pt : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (UT.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const pt = tt.config;
            if (!("capturePerformance" in pt)) return;
            const ht = Bh(pt.capturePerformance) && !!pt.capturePerformance.web_vitals,
              Lt = Bh(pt.capturePerformance) ? pt.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [vt]: ht
            }), this._instance.persistence.register({
              [wt]: Lt
            })), this._enabledServerSide = ht, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(tt) {
            var pt;
            const ht = eh.__PosthogExtensions__,
              Lt = this._callbackFlavor,
              Rt = null == ht ? void 0 : ht.postHogWebVitalsCallbacksByFlavor;
            (null == Rt ? void 0 : Rt[Lt]) || "web-vitals" === Lt && Mh(Rt) && (null == ht ? void 0 : ht.postHogWebVitalsCallbacks) ? tt() : null == ht || null === (pt = ht.loadExternalDependency) || void 0 === pt || pt.call(ht, this._instance, Lt, (pt => {
              pt ? UT.error("failed to load script", pt) : tt()
            }))
          }
          _maskedURL(tt) {
            const pt = tt || (null == Sp ? void 0 : Sp.location.href);
            if (!pt) return void UT.error("Could not determine current URL");
            const ht = this._instance.config.disable_capture_url_hashes ? TR(pt) : pt,
              Lt = this._instance.config.custom_personal_data_properties,
              Rt = this._instance.config.mask_personal_data_properties ? [...wG, ...Lt || []] : [];
            return yG(ht, Rt, HG)
          }
        }
      },
      uO = {
        exceptionObserver: class {
          constructor(tt) {
            var pt;
            this._startCapturing = () => {
              var tt;
              if (!Sp || !this.isEnabled || !(null === (tt = eh.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.errorWrappingFunctions)) return;
              const pt = eh.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                ht = eh.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                Lt = eh.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = pt(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = ht(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = Lt(this.captureException.bind(this)))
              } catch (tt) {
                hT.error("failed to start", tt), this._stopCapturing()
              }
            }, this._instance = tt, this._remoteEnabled = !!(null === (pt = this._instance.persistence) || void 0 === pt ? void 0 : pt.props[gt]), this._rateLimiter = new Eh(IR(IR({}, function() {
              let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var pt, ht, Lt, Rt;
              return {
                refillRate: null !== (pt = null !== (ht = tt.exceptionRateLimiterRefillRate) && void 0 !== ht ? ht : tt.__exceptionRateLimiterRefillRate) && void 0 !== pt ? pt : 1,
                bucketSize: null !== (Lt = null !== (Rt = tt.exceptionRateLimiterBucketSize) && void 0 !== Rt ? Rt : tt.__exceptionRateLimiterBucketSize) && void 0 !== Lt ? Lt : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: hT
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const tt = this._instance.config.capture_exceptions;
            let pt = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Bh(tt) ? pt = IR(IR({}, pt), tt) : (Mh(tt) ? this._remoteEnabled : tt) && (pt = IR(IR({}, pt), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), pt
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (hT.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(tt) {
            var pt, ht, Lt;
            (null === (pt = eh.__PosthogExtensions__) || void 0 === pt ? void 0 : pt.errorWrappingFunctions) ? tt(): null === (ht = eh.__PosthogExtensions__) || void 0 === ht || null === (Lt = ht.loadExternalDependency) || void 0 === Lt || Lt.call(ht, this._instance, "exception-autocapture", (pt => {
              if (pt) return hT.error("failed to load script", pt);
              tt()
            }))
          }
          _stopCapturing() {
            var tt, pt, ht;
            null === (tt = this._unwrapOnError) || void 0 === tt || tt.call(this), this._unwrapOnError = void 0, null === (pt = this._unwrapUnhandledRejection) || void 0 === pt || pt.call(this), this._unwrapUnhandledRejection = void 0, null === (ht = this._unwrapConsoleError) || void 0 === ht || ht.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const pt = tt.config;
            "autocaptureExceptions" in pt && (this._remoteEnabled = !!pt.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [gt]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(tt) {
            try {
              var pt, ht, Lt;
              const Rt = null !== (pt = null == tt || null === (ht = tt.$exception_list) || void 0 === ht || null === (ht = ht[0]) || void 0 === ht ? void 0 : ht.type) && void 0 !== pt ? pt : "Exception";
              if (this._rateLimiter.consumeRateLimit(Rt)) return void hT.info("Skipping exception capture because of client rate limiting.", {
                exception: Rt
              });
              null === (Lt = this._instance.exceptions) || void 0 === Lt || Lt.sendExceptionEvent(tt)
            } catch (tt) {}
          }
        },
        exceptions: class {
          constructor(tt) {
            var pt, ht;
            this._suppressionRules = [], this._errorPropertiesBuilder = new jR([new aR, new bA, new SR, new ER, new RA, new LA, new tA, new AA], function(tt) {
              for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
              return function(pt) {
                let Lt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Rt = [],
                  At = pt.split("\n"),
                  bt = Math.min(At.length, Lt + 1e3),
                  Ut = [];
                for (let kt = Lt; bt > kt; kt++) {
                  const pt = At[kt];
                  if (pt.length > 1024) continue;
                  const Lt = yR.test(pt) ? pt.replace(yR, "$1") : pt;
                  if (!Lt.match(/\S*Error: /)) {
                    for (const pt of ht) {
                      const ht = pt(Lt, tt);
                      if (ht) {
                        Rt.push(ht);
                        const tt = wR(Rt);
                        if (tt) {
                          for (let pt = Ut.length - 1; pt >= 0; pt--) {
                            const ht = Ut[pt];
                            if (tt.start >= ht.start + ht.length) break;
                            Ut.pop()
                          }
                          Ut.push(tt)
                        }
                        break
                      }
                    }
                    if (cR(Rt, Ut) >= 50) break
                  }
                }
                const Gt = [...Ut].sort(((tt, pt) => pt.start - tt.start)),
                  et = Gt[Gt.length - 1];
                if (et) {
                  const tt = HR(Rt, et);
                  Rt.splice(et.start - tt, tt);
                  for (const pt of Gt) pt.start -= tt
                }
                for (const tt of Gt) xR(Rt, tt);
                return Ut.some((tt => 0 === tt.start && Rt.length === tt.length)) && function(tt) {
                    const pt = tt.map((tt => `${tt.function}|${tt.filename}|${tt.lineno}|${tt.colno}|${tt.module}`));
                    let ht = 0;
                    for (let Lt = 1; pt.length > Lt; Lt++) zR(pt, Lt, ht) && (ht = Lt);
                    tt.push(...tt.splice(0, ht))
                  }(Rt),
                  function(tt) {
                    if (!tt.length) return [];
                    const pt = Array.from(tt);
                    return pt.reverse(), pt.slice(0, 50).map((tt => {
                      return IR(IR({}, tt), {}, {
                        filename: tt.filename || (ht = pt, ht[ht.length - 1] || {}).filename,
                        function: tt.function || "?"
                      });
                      var ht
                    }))
                  }(Rt)
              }
            }("web:javascript", FR, ZR)), this._instance = tt, this._suppressionRules = null !== (pt = null === (ht = this._instance.persistence) || void 0 === ht ? void 0 : ht.get_property("$error_tracking_suppression_rules")) && void 0 !== pt ? pt : [], this._exceptionStepsConfig = mA(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new TA(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = mA(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(tt) {
            var pt, ht, Lt;
            if (!tt.ok) return;
            const Rt = tt.config;
            if (!("errorTracking" in Rt)) return;
            const At = null !== (pt = null === (ht = Rt.errorTracking) || void 0 === ht ? void 0 : ht.suppressionRules) && void 0 !== pt ? pt : [],
              bt = null === (Lt = Rt.errorTracking) || void 0 === Lt ? void 0 : Lt.captureExtensionExceptions;
            this._suppressionRules = At, this._instance.persistence && this._instance.persistence.register({
              [Ft]: this._suppressionRules,
              [nt]: bt
            })
          }
          get _captureExtensionExceptions() {
            var tt;
            const pt = !!this._instance.get_property(nt),
              ht = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (tt = null != ht ? ht : pt) && void 0 !== tt && tt
          }
          buildProperties(tt, pt) {
            return this._errorPropertiesBuilder.buildFromUnknown(tt, {
              syntheticException: null == pt ? void 0 : pt.syntheticException,
              mechanism: {
                handled: null == pt ? void 0 : pt.handled
              }
            })
          }
          addExceptionStep(tt, pt) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Ch(tt) || 0 === tt.trim().length) return void aT.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: ht,
                droppedKeys: Lt
              } = function(tt) {
                if (!tt) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const pt = [];
                return {
                  sanitizedProperties: Object.keys(tt).reduce(((ht, Lt) => eA.has(Lt) ? (pt.push(Lt), ht) : (ht[Lt] = tt[Lt], ht)), {}),
                  droppedKeys: pt
                }
              }(this._coerceExceptionStepProperties(pt));
              Lt.length > 0 && aT.warn("Ignoring reserved exception step fields", {
                droppedKeys: Lt
              }), this._exceptionStepsBuffer.add(IR({
                [UA]: tt,
                [GA]: (new Date).toISOString()
              }, ht))
            } catch (tt) {
              aT.error("Failed to add exception step. Ignoring breadcrumb.", tt)
            }
          }
          sendExceptionEvent(tt) {
            try {
              const pt = tt.$exception_list;
              if (this._isExceptionList(pt)) {
                if (this._matchesSuppressionRule(pt)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void aT.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(pt)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void aT.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(pt)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void aT.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(pt)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void aT.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const ht = this._exceptionStepsConfig.enabled && Xh(tt.$exception_steps) ? this._addBufferedExceptionSteps(tt) : tt,
                Lt = function() {
                  if ("u" > typeof process) {
                    var tt;
                    const pt = null === (tt = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === tt ? void 0 : tt.trim();
                    if (pt) return pt
                  }
                  const pt = globalThis._posthogReleaseId;
                  return "string" == typeof pt && pt.length > 0 ? pt : void 0
                }();
              Lt && (ht.$release_id = Lt);
              try {
                const tt = this._instance.capture("$exception", ht, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return tt && this._exceptionStepsBuffer.clear(), tt
              } catch (tt) {
                return zT(tt) || aT.error("Failed to capture exception event. Dropping this exception.", tt), void this._exceptionStepsBuffer.clear()
              }
            } catch (tt) {
              return void(zT(tt) || aT.error("Failed to process exception event. Ignoring this exception.", tt))
            }
          }
          _addBufferedExceptionSteps(tt) {
            try {
              const pt = this._exceptionStepsBuffer.getAttachable();
              return 0 === pt.length ? tt : IR(IR({}, tt), {}, {
                $exception_steps: pt
              })
            } catch (Rt) {
              return aT.error("Failed to read buffered exception steps. Capturing exception without steps.", Rt), tt
            }
          }
          _addDroppedExceptionStep(tt) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [UA]: tt,
              [GA]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(tt) {
            return Bh(tt) ? IR({}, tt) : {}
          }
          _getExceptionStepsConfig() {
            var tt, pt;
            return null !== (tt = null === (pt = this._instance.config.error_tracking) || void 0 === pt ? void 0 : pt.exception_steps) && void 0 !== tt ? tt : {}
          }
          _matchesSuppressionRule(tt) {
            if (0 === tt.length) return !1;
            try {
              const pt = tt.reduce(((tt, pt) => {
                let {
                  type: ht,
                  value: Lt
                } = pt;
                return Ch(ht) && ht.length > 0 && tt.$exception_types.push(ht), Ch(Lt) && Lt.length > 0 && tt.$exception_values.push(Lt), tt
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((tt => {
                const ht = tt.values.map((tt => {
                  const ht = Rm[tt.operator],
                    Lt = pt[tt.key];
                  if (!ht || !Lt) return !1;
                  const Rt = Qh(tt.value) ? tt.value : [tt.value];
                  return Rt.length > 0 && ht(Rt, Lt)
                }));
                return "OR" === tt.type ? ht.some(Boolean) : ht.every(Boolean)
              }))
            } catch (tt) {
              return aT.warn("Failed to evaluate suppression rules. Capturing the exception.", tt), !1
            }
          }
          _isExtensionException(tt) {
            const pt = tt.flatMap((tt => {
                var pt, ht;
                return null !== (pt = null === (ht = tt.stacktrace) || void 0 === ht ? void 0 : ht.frames) && void 0 !== pt ? pt : []
              })),
              ht = pt.filter((tt => {
                let {
                  filename: pt
                } = tt;
                return !!pt && JT.some((tt => pt.startsWith(tt)))
              }));
            return 0 !== ht.length && (!ht.every((tt => {
              let {
                filename: pt
              } = tt;
              return !!pt && pt.startsWith(ET)
            })) || tt.some((tt => {
              let {
                type: pt,
                value: ht
              } = tt;
              return "NoResponse" === pt || Ch(ht) && ST.some((tt => {
                let {
                  value: pt,
                  exact: Lt
                } = tt;
                return Lt ? ht === pt : ht.includes(pt)
              }))
            })) && !pt.some((tt => {
              let {
                in_app: pt,
                filename: ht
              } = tt;
              return pt && !(null == ht ? void 0 : ht.startsWith(ET))
            })))
          }
          _isInjectedBrowserScriptException(tt) {
            return tt.some((tt => {
              let {
                value: pt
              } = tt;
              return Ch(pt) && tO.some((tt => pt.includes(tt)))
            }))
          }
          _isPostHogException(tt) {
            if (tt.length > 0) {
              var pt, ht, Lt, Rt;
              const At = null !== (pt = null === (ht = tt[0].stacktrace) || void 0 === ht ? void 0 : ht.frames) && void 0 !== pt ? pt : [],
                bt = At[At.length - 1];
              return null !== (Lt = null == bt || null === (Rt = bt.filename) || void 0 === Rt ? void 0 : Rt.includes("posthog.com/static")) && void 0 !== Lt && Lt
            }
            return !1
          }
          _isExceptionList(tt) {
            return !Xh(tt) && Qh(tt)
          }
        }
      },
      PO = IR({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(tt) {
            this._productTourManager = null, this._cachedTours = null, this._instance = tt
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(tt) {
            if (!tt.ok) return;
            const pt = tt.config;
            if ("productTours" in pt) {
              var ht, Lt;
              if (this._persistence && this._persistence.register({
                  [yt]: !!pt.productTours
                }), !oT(this._instance)) return !this._productTourManager && Xh(null === (ht = this._persistence) || void 0 === ht ? void 0 : ht.props.ph_product_tours) || qT.info("product tours disabled; stopping and clearing cached tours"), null === (Lt = this._productTourManager) || void 0 === Lt || Lt.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && oT(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(tt) {
            var pt, ht, Lt;
            (null === (pt = eh.__PosthogExtensions__) || void 0 === pt ? void 0 : pt.generateProductTours) ? tt(): null === (ht = eh.__PosthogExtensions__) || void 0 === ht || null === (Lt = ht.loadExternalDependency) || void 0 === Lt || Lt.call(ht, this._instance, "product-tours", (pt => {
              pt ? qT.error("Could not load product tours script", pt) : tt()
            }))
          }
          _startProductTours() {
            var tt;
            !this._productTourManager && (null === (tt = eh.__PosthogExtensions__) || void 0 === tt ? void 0 : tt.generateProductTours) && (this._productTourManager = eh.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (Qh(this._cachedTours) && !pt) return void tt(this._cachedTours, {
              isLoaded: !0
            });
            const ht = this._persistence;
            if (ht) {
              const Lt = ht.props[Tp];
              if (Qh(Lt) && !pt) return this._cachedTours = Lt, void tt(Lt, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: pt => {
                if (!oT(this._instance)) return void tt([], {
                  isLoaded: !0
                });
                const Lt = pt.statusCode;
                if (200 !== Lt || !pt.json) {
                  const ht = `Product Tours API could not be loaded, status: ${Lt}`;
                  return 0 === Lt ? pt.error || qT.warn(ht) : qT.error(ht), void tt([], {
                    isLoaded: !1,
                    error: ht
                  })
                }
                const Rt = Qh(pt.json.product_tours) ? pt.json.product_tours : [];
                this._cachedTours = Rt, ht && ht.register({
                  [Tp]: Rt
                }), tt(Rt, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(tt) {
            Xh(this._productTourManager) ? tt([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(tt)
          }
          showProductTour(tt) {
            var pt;
            null === (pt = this._productTourManager) || void 0 === pt || pt.showTourById(tt)
          }
          previewTour(tt) {
            this._productTourManager ? this._productTourManager.previewTour(tt) : this._loadScript((() => {
              var pt;
              this._startProductTours(), null === (pt = this._productTourManager) || void 0 === pt || pt.previewTour(tt)
            }))
          }
          dismissProductTour() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.nextStep()
          }
          previousStep() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.previousStep()
          }
          clearCache() {
            var tt;
            this._cachedTours = null, null === (tt = this._persistence) || void 0 === tt || tt.unregister("ph_product_tours")
          }
          resetTour(tt) {
            var pt;
            null === (pt = this._productTourManager) || void 0 === pt || pt.resetTour(tt)
          }
          resetAllTours() {
            var tt;
            null === (tt = this._productTourManager) || void 0 === tt || tt.resetAllTours()
          }
          cancelPendingTour(tt) {
            var pt;
            null === (pt = this._productTourManager) || void 0 === pt || pt.cancelPendingTour(tt)
          }
        }
      }, sO),
      gO = {
        siteApps: class {
          constructor(tt) {
            this._instance = tt, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(tt, pt) {
            if (!pt) return;
            const ht = this.globalsForEvent(pt);
            this._bufferedInvocations.push(ht), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var tt;
            return null === (tt = eh._POSTHOG_REMOTE_CONFIG) || void 0 === tt || null === (tt = tt[this._instance.config.token]) || void 0 === tt ? void 0 : tt.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const tt = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                tt(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(tt) {
            var pt, ht, Lt, Rt, At, bt, Ut;
            if (!tt) throw new Error("Event payload is required");
            const Gt = {},
              et = this._instance.get_property("$groups") || [],
              kt = this._instance.get_property("$stored_group_properties") || {};
            for (const [Ot, rt] of Object.entries(kt)) Gt[Ot] = {
              id: et[Ot],
              type: Ot,
              properties: rt
            };
            const {
              $set_once: mt,
              $set: Tt
            } = tt;
            return {
              event: IR(IR({}, jA(tt, IT)), {}, {
                properties: IR(IR(IR({}, tt.properties), Tt ? {
                  $set: IR(IR({}, null !== (pt = null === (ht = tt.properties) || void 0 === ht ? void 0 : ht.$set) && void 0 !== pt ? pt : {}), Tt)
                } : {}), mt ? {
                  $set_once: IR(IR({}, null !== (Lt = null === (Rt = tt.properties) || void 0 === Rt ? void 0 : Rt.$set_once) && void 0 !== Lt ? Lt : {}), mt)
                } : {}),
                elements_chain: null !== (At = null === (bt = tt.properties) || void 0 === bt ? void 0 : bt.$elements_chain) && void 0 !== At ? At : "",
                distinct_id: null === (Ut = tt.properties) || void 0 === Ut ? void 0 : Ut.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: Gt
            }
          }
          _prepareElementForSiteApp(tt) {
            var pt;
            const ht = null === (pt = tt.tagName) || void 0 === pt ? void 0 : pt.toLowerCase();
            return "style" === ht && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(tt) || (QT.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === ht && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(tt) || (QT.error("prepare_external_dependency_script returned null"), null) : tt
          }
          _patchSiteAppElementInsertionMethods() {
            var tt, pt, ht, Lt, Rt, At, bt, Ut;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const Gt = null == ph ? void 0 : ph.defaultView,
              et = null == Gt || null === (tt = Gt.Node) || void 0 === tt ? void 0 : tt.prototype;
            if (!Gt || !et) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const kt = [],
              mt = this,
              Tt = new WeakSet,
              Ot = (tt, pt, ht) => {
                if (!(null == tt ? void 0 : tt[pt])) return;
                const Lt = tt[pt];
                tt[pt] = ht(Lt), kt.push((() => {
                  tt[pt] = Lt
                }))
              },
              rt = tt => {
                if (Tt.has(tt)) return tt;
                const pt = mt._prepareElementForSiteApp(tt);
                return pt && Tt.add(pt), pt
              },
              ft = tt => tt.map((tt => "string" == typeof tt ? tt : rt(tt))).filter((tt => !lh(tt)));
            return Ot(et, "appendChild", (tt => function(pt) {
              const ht = rt(pt);
              return ht ? tt.call(this, ht) : pt
            })), Ot(et, "insertBefore", (tt => function(pt, ht) {
              const Lt = rt(pt);
              return Lt ? tt.call(this, Lt, ht) : pt
            })), Ot(et, "replaceChild", (tt => function(pt, ht) {
              const Lt = rt(pt);
              return Lt ? tt.call(this, Lt, ht) : ht
            })), [null === (pt = Gt.Element) || void 0 === pt ? void 0 : pt.prototype, null === (ht = Gt.Document) || void 0 === ht ? void 0 : ht.prototype, null === (Lt = Gt.DocumentFragment) || void 0 === Lt ? void 0 : Lt.prototype].forEach((tt => {
              Ot(tt, "append", (tt => function() {
                for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
                return tt.apply(this, ft(ht))
              })), Ot(tt, "prepend", (tt => function() {
                for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
                return tt.apply(this, ft(ht))
              }))
            })), [null === (Rt = Gt.Element) || void 0 === Rt ? void 0 : Rt.prototype, null === (At = Gt.CharacterData) || void 0 === At ? void 0 : At.prototype, null === (bt = Gt.DocumentType) || void 0 === bt ? void 0 : bt.prototype].forEach((tt => {
              Ot(tt, "before", (tt => function() {
                for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
                return tt.apply(this, ft(ht))
              })), Ot(tt, "after", (tt => function() {
                for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
                return tt.apply(this, ft(ht))
              })), Ot(tt, "replaceWith", (tt => function() {
                for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
                const Rt = ft(ht);
                return ht.length && !Rt.length ? void 0 : tt.apply(this, Rt)
              }))
            })), Ot(null === (Ut = Gt.Element) || void 0 === Ut ? void 0 : Ut.prototype, "insertAdjacentElement", (tt => function(pt, ht) {
              const Lt = rt(ht);
              return Lt ? tt.call(this, pt, Lt) : null
            })), this._restoreSiteAppElementPatches = () => {
              kt.forEach((tt => tt())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let tt = !1;
            return () => {
              var pt;
              tt || (tt = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (pt = this._restoreSiteAppElementPatches) || void 0 === pt || pt.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(tt) {
            let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const ht = this._patchSiteAppElementInsertionMethods();
            try {
              const Lt = tt(ht);
              return pt && ht(), Lt
            } catch (tt) {
              throw ht(), tt
            }
          }
          setupSiteApp(tt) {
            const pt = this.apps[tt.id],
              ht = () => {
                var ht;
                !pt.errored && this._bufferedInvocations.length && (QT.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${tt.id}`), this._bufferedInvocations.forEach((tt => this._runWithPreparedSiteAppElements((() => {
                  var ht;
                  return null === (ht = pt.processEvent) || void 0 === ht ? void 0 : ht.call(pt, tt)
                })))), pt.processedBuffer = !0), Object.values(this.apps).every((tt => tt.processedBuffer || tt.errored)) && (null === (ht = this._stopBuffering) || void 0 === ht || ht.call(this))
              };
            let Lt = !1;
            const Rt = Rt => {
              pt.errored = !Rt, pt.loaded = !0, QT.info(`Site app with id ${tt.id} ${Rt?"loaded":"errored"}`), Lt && ht()
            };
            try {
              const {
                processEvent: ht
              } = this._runWithPreparedSiteAppElements((pt => tt.init({
                posthog: this._instance,
                callback(tt) {
                  pt(), Rt(tt)
                }
              })), !1);
              ht && (pt.processEvent = ht), Lt = !0
            } catch (pt) {
              QT.error(YT + tt.id, pt), Rt(!1)
            }
            if (Lt && pt.loaded) try {
              ht()
            } catch (ht) {
              QT.error(`Error while processing buffered events PostHog app with config id ${tt.id}`, ht), pt.errored = !0
            }
          }
          _setupSiteApps() {
            const tt = this.siteAppLoaders || [];
            for (const pt of tt) this.apps[pt.id] = {
              id: pt.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const pt of tt) this.setupSiteApp(pt)
          }
          _onCapturedEvent(tt) {
            if (0 === Object.keys(this.apps).length) return;
            const pt = this.globalsForEvent(tt);
            for (const ht of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var tt;
                return null === (tt = ht.processEvent) || void 0 === tt ? void 0 : tt.call(ht, pt)
              }))
            } catch (pt) {
              QT.error(`Error while processing event ${tt.event} for site app ${ht.id}`, pt)
            }
          }
          onRemoteConfig(tt) {
            var pt, ht, Lt;
            if (null === (pt = this.siteAppLoaders) || void 0 === pt ? void 0 : pt.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (tt => this._onCapturedEvent(tt)))) : void QT.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (ht = this._stopBuffering) || void 0 === ht || ht.call(this), !tt.ok) return;
            const Rt = tt.config;
            if (null === (Lt = Rt.siteApps) || void 0 === Lt ? void 0 : Lt.length)
              if (this.isEnabled)
                for (const {
                    id: Ut,
                    url: Gt
                  }
                  of Rt.siteApps) {
                  var At, bt;
                  eh[`__$$ph_site_app_${Ut}`] = this._instance, null === (At = eh.__PosthogExtensions__) || void 0 === At || null === (bt = At.loadSiteApp) || void 0 === bt || bt.call(At, this._instance, Gt, (tt => {
                    if (tt) return QT.error(YT + Ut, tt)
                  }))
                } else QT.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      FO = {
        tracingHeaders: class {
          constructor(tt) {
            this._instance = tt, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const tt = this._syncHostnamesForPatch();
              var pt, ht;
              tt ? (Mh(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (pt = eh.__PosthogExtensions__) || void 0 === pt || null === (pt = pt.tracingHeadersPatchFns) || void 0 === pt ? void 0 : pt._patchXHR(tt, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), Mh(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (ht = eh.__PosthogExtensions__) || void 0 === ht || null === (ht = ht.tracingHeadersPatchFns) || void 0 === ht ? void 0 : ht._patchFetch(tt, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(tt) {
            var pt, ht, Lt;
            (null === (pt = eh.__PosthogExtensions__) || void 0 === pt ? void 0 : pt.tracingHeadersPatchFns) ? tt(): null === (ht = eh.__PosthogExtensions__) || void 0 === ht || null === (Lt = ht.loadExternalDependency) || void 0 === Lt || Lt.call(ht, this._instance, "tracing-headers", (pt => {
              if (pt) return bT.error("failed to load script", pt);
              tt()
            }))
          }
          _getConfiguredHostnames() {
            var tt, pt;
            return null !== (tt = null !== (pt = this._instance.config.tracing_headers) && void 0 !== pt ? pt : this._instance.config.addTracingHeaders) && void 0 !== tt ? tt : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const tt = this._getConfiguredHostnames();
            return Qh(tt) ? (Qh(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...tt) : this._hostnamesForPatch = [...tt], tt.length > 0 ? this._hostnamesForPatch : void 0) : (Qh(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = tt || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var tt, pt;
            null === (tt = this._restoreXHRPatch) || void 0 === tt || tt.call(this), null === (pt = this._restoreFetchPatch) || void 0 === pt || pt.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      nO = IR({
        surveys: class extends CT {
          constructor(tt) {
            var pt;
            super(new WT(tt), (pt = tt, {
              get projectToken() {
                return pt.config.token
              },
              kv: new dT(pt)
            })), this._instance = tt
          }
          _sendSurveysRequest(tt, pt) {
            const ht = pt.query ? Mk(tt, pt.query) : tt;
            return new Promise((tt => {
              var Lt;
              this._instance._send_request({
                method: pt.method,
                url: this._instance.requestRouter.endpointFor(null !== (Lt = pt.target) && void 0 !== Lt ? Lt : "api", ht),
                data: pt.body,
                headers: pt.headers,
                timeout: pt.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: pt.transport,
                compression: pt.compression,
                timestampMode: pt.sentAt,
                callback: tt
              })
            }))
          }
        }
      }, sO),
      vO = {
        toolbar: class {
          constructor(tt) {
            this.instance = tt
          }
          _setToolbarState(tt) {
            eh.ph_toolbar_state = tt
          }
          _getToolbarState() {
            var tt;
            return null !== (tt = eh.ph_toolbar_state) && void 0 !== tt ? tt : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var Lt, Rt;
            if (Eb(this.instance.config)) return !1;
            if (!Sp || !ph) return !1;
            tt = null !== (Lt = tt) && void 0 !== Lt ? Lt : Sp.location, ht = null !== (Rt = ht) && void 0 !== Rt ? Rt : Sp.history;
            try {
              if (!pt) {
                try {
                  Sp.localStorage.setItem("test", "test"), Sp.localStorage.removeItem("test")
                } catch (tt) {
                  return !1
                }
                pt = null == Sp ? void 0 : Sp.localStorage
              }
              const Lt = uT || NG(tt.hash, "__posthog") || NG(tt.hash, "state");
              let Rt;
              const At = Lt ? OR((() => JSON.parse(atob(decodeURIComponent(Lt))))) || OR((() => JSON.parse(decodeURIComponent(Lt)))) : null;
              return At && "ph_authorize" === At.action ? (Rt = At, Rt.source = "url", Rt && Object.keys(Rt).length > 0 && (At.desiredHash ? tt.hash = At.desiredHash : ht ? ht.replaceState(ht.state, "", tt.pathname + tt.search) : tt.hash = "")) : (Rt = JSON.parse(pt.getItem(PT) || "{}"), Rt.source = "localstorage", delete Rt.userIntent), !(!Rt.token || this.instance.config.token !== Rt.token || (this.loadToolbar(Rt), 0))
            } catch (tt) {
              return !1
            }
          }
          _callLoadToolbar(tt) {
            const pt = eh.ph_load_toolbar || eh.ph_load_editor;
            !Xh(pt) && Yh(pt) ? pt(tt, this.instance) : gT.warn("No toolbar load function found")
          }
          loadToolbar(tt) {
            const pt = !!(null == ph ? void 0 : ph.getElementById("__POSTHOG_TOOLBAR__"));
            if (!Sp || pt) return !1;
            const ht = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              Lt = IR(IR({
                token: this.instance.config.token
              }, tt), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, ht ? {
                instrument: !1
              } : {});
            if (Sp.localStorage.setItem(PT, JSON.stringify(IR(IR({}, Lt), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(Lt);
            else if (0 === this._getToolbarState()) {
              var Rt, At;
              this._setToolbarState(1), null === (Rt = eh.__PosthogExtensions__) || void 0 === Rt || null === (At = Rt.loadExternalDependency) || void 0 === At || At.call(Rt, this.instance, "toolbar", (tt => {
                if (tt) return gT.error("[Toolbar] Failed to load", tt), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(Lt)
              })), ab(Sp, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(Lt)
              }))
            }
            return !0
          }
          _loadEditor(tt) {
            return this.loadToolbar(tt)
          }
          maybeLoadEditor() {
            let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(tt, pt, ht)
          }
        }
      },
      ZO = IR({
        experiments: class tt {
          get _config() {
            return this._instance.config
          }
          constructor(pt) {
            var ht = this;
            this._instance = pt, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let pt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              ht.getWebExperiments((pt => {
                tt._logInfo("retrieved web experiments from the server"), ht._flagToExperiments = new Map, pt.forEach((pt => {
                  if (pt.feature_flag_key) {
                    var Lt;
                    ht._flagToExperiments && (tt._logInfo("setting flag key ", pt.feature_flag_key, " to web experiment ", pt), null === (Lt = ht._flagToExperiments) || void 0 === Lt || Lt.set(pt.feature_flag_key, pt));
                    const Rt = ht._instance.getFeatureFlag(pt.feature_flag_key);
                    Ch(Rt) && pt.variants[Rt] && ht._applyTransforms(pt.name, Rt, pt.variants[Rt].transforms)
                  } else if (pt.variants)
                    for (const Rt in pt.variants) {
                      const Lt = pt.variants[Rt];
                      tt._matchesTestVariant(Lt, ht._instance) && ht._applyTransforms(pt.name, Rt, Lt.transforms)
                    }
                }))
              }), pt)
            }, this._instance.onFeatureFlags((tt => {
              this.onFeatureFlags(tt)
            }))
          }
          initialize() {}
          onFeatureFlags(pt) {
            if (this._is_bot()) tt._logInfo(pO);
            else if (!this._config.disable_web_experiments) {
              if (Xh(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              tt._logInfo("applying feature flags", pt), pt.forEach((tt => {
                var pt;
                if (this._flagToExperiments && (null === (pt = this._flagToExperiments) || void 0 === pt ? void 0 : pt.has(tt))) {
                  var ht;
                  const pt = this._instance.getFeatureFlag(tt),
                    Lt = null === (ht = this._flagToExperiments) || void 0 === ht ? void 0 : ht.get(tt);
                  pt && (null == Lt ? void 0 : Lt.variants[pt]) && this._applyTransforms(Lt.name, pt, Lt.variants[pt].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const pt = tt.getWindowLocation();
            if (null == pt ? void 0 : pt.search) {
              const ht = ZG(null == pt ? void 0 : pt.search, "__experiment_id"),
                Lt = ZG(null == pt ? void 0 : pt.search, "__experiment_variant");
              ht && Lt && (tt._logInfo(`previewing web experiments ${ht} && ${Lt}`), this.getWebExperiments((tt => {
                this._showPreviewWebExperiment(parseInt(ht), Lt, tt)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(tt, pt, ht) {
            if (this._config.disable_web_experiments && !ht) return tt([]);
            const Lt = this._instance.get_property("$web_experiments");
            if (Lt && !pt) return tt(Lt);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: pt => tt(200 === pt.statusCode && pt.json && pt.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(pt, ht, Lt) {
            const Rt = Lt.filter((tt => tt.id === pt));
            Rt && Rt.length > 0 && (tt._logInfo(`Previewing web experiment [${Rt[0].name}] with variant [${ht}]`), this._applyTransforms(Rt[0].name, ht, Rt[0].variants[ht].transforms))
          }
          static _matchesTestVariant(pt, ht) {
            return !Xh(pt.conditions) && tt._matchUrlConditions(pt, ht) && tt._matchUTMConditions(pt)
          }
          static _matchUrlConditions(pt, ht) {
            var Lt;
            if (Xh(pt.conditions) || Xh(null === (Lt = pt.conditions) || void 0 === Lt ? void 0 : Lt.url)) return !0;
            const Rt = tt.getWindowLocation();
            if (Rt) {
              var At, bt, Ut;
              const tt = jU(ht, Rt.href);
              return !(null === (At = pt.conditions) || void 0 === At ? void 0 : At.url) || hO[null !== (bt = null === (Ut = pt.conditions) || void 0 === Ut ? void 0 : Ut.urlMatchType) && void 0 !== bt ? bt : "icontains"](pt.conditions.url, tt)
            }
            return !1
          }
          static getWindowLocation() {
            return null == Sp ? void 0 : Sp.location
          }
          static _matchUTMConditions(tt) {
            var pt;
            if (Xh(tt.conditions) || Xh(null === (pt = tt.conditions) || void 0 === pt ? void 0 : pt.utm)) return !0;
            const ht = cG();
            if (ht.utm_source) {
              var Lt, Rt, At, bt, Ut, Gt, et, kt;
              const pt = !(null === (Lt = tt.conditions) || void 0 === Lt || null === (Lt = Lt.utm) || void 0 === Lt ? void 0 : Lt.utm_campaign) || (null === (Rt = tt.conditions) || void 0 === Rt || null === (Rt = Rt.utm) || void 0 === Rt ? void 0 : Rt.utm_campaign) == ht.utm_campaign,
                mt = !(null === (At = tt.conditions) || void 0 === At || null === (At = At.utm) || void 0 === At ? void 0 : At.utm_source) || (null === (bt = tt.conditions) || void 0 === bt || null === (bt = bt.utm) || void 0 === bt ? void 0 : bt.utm_source) == ht.utm_source,
                Tt = !(null === (Ut = tt.conditions) || void 0 === Ut || null === (Ut = Ut.utm) || void 0 === Ut ? void 0 : Ut.utm_medium) || (null === (Gt = tt.conditions) || void 0 === Gt || null === (Gt = Gt.utm) || void 0 === Gt ? void 0 : Gt.utm_medium) == ht.utm_medium,
                Ot = !(null === (et = tt.conditions) || void 0 === et || null === (et = et.utm) || void 0 === et ? void 0 : et.utm_term) || (null === (kt = tt.conditions) || void 0 === kt || null === (kt = kt.utm) || void 0 === kt ? void 0 : kt.utm_term) == ht.utm_term;
              return pt && Tt && Ot && mt
            }
            return !1
          }
          static _logInfo(tt) {
            for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
            nb.info(`[WebExperiments] ${tt}`, ht)
          }
          _applyTransforms(pt, ht, Lt) {
            this._is_bot() ? tt._logInfo(pO) : "control" !== ht ? Lt.forEach((Lt => {
              if (Lt.selector) {
                var Rt;
                tt._logInfo(`applying transform of variant ${ht} for experiment ${pt} `, Lt);
                const At = null === (Rt = document) || void 0 === Rt ? void 0 : Rt.querySelectorAll(Lt.selector);
                null == At || At.forEach((tt => {
                  const pt = tt;
                  Lt.html && (pt.innerHTML = Lt.html), Lt.css && pt.setAttribute("style", Lt.css)
                }))
              }
            })) : tt._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return th && this._instance ? Sk(th, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, sO),
      yO = {
        conversations: class {
          constructor(tt) {
            this._instance = tt, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(tt) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = tt.ok, !tt.ok) return;
            const pt = tt.config.conversations;
            Xh(pt) || (Wh(pt) ? this._isConversationsEnabled = pt : (this._isConversationsEnabled = pt.enabled, this._remoteConfig = pt), this.loadIfEnabled())
          }
          reset() {
            var tt;
            null === (tt = this._conversationsManager) || void 0 === tt || tt.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Eb(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const tt = null == eh ? void 0 : eh.__PosthogExtensions__;
            if (tt && !Mh(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const pt = tt.initConversations;
                  if (pt) return this._completeInitialization(pt), void(this._isInitializing = !1);
                  const ht = tt.loadExternalDependency;
                  if (!ht) return void this._handleLoadError(Np);
                  ht(this._instance, "conversations", (pt => {
                    pt || !tt.initConversations ? this._handleLoadError("Could not load conversations script", pt) : this._completeInitialization(tt.initConversations), this._isInitializing = !1
                  }))
                } catch (tt) {
                  this._handleLoadError("Error initializing conversations", tt), this._isInitializing = !1
                }
              } else LO.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(tt) {
            if (this._remoteConfig) try {
              this._conversationsManager = tt(this._remoteConfig, this._instance), this._loadFailed = !1, LO.info("Conversations loaded successfully")
            } catch (tt) {
              this._handleLoadError("Error completing conversations initialization", tt)
            } else LO.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(tt, pt) {
            LO.error(tt, pt), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : LO.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !lh(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Eb(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : Mh(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Xh(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == eh ? void 0 : eh.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var tt, pt;
            return null !== (tt = null === (pt = this._conversationsManager) || void 0 === pt ? void 0 : pt.isVisible()) && void 0 !== tt && tt
          }
          sendMessage(tt, pt, ht) {
            var Lt = this;
            return Hh((function*() {
              return Lt._conversationsManager ? Lt._conversationsManager.sendMessage(tt, pt, ht) : (LO.warn(RO), null)
            }))()
          }
          getMessages(tt, pt) {
            var ht = this;
            return Hh((function*() {
              return ht._conversationsManager ? ht._conversationsManager.getMessages(tt, pt) : (LO.warn(RO), null)
            }))()
          }
          markAsRead(tt) {
            var pt = this;
            return Hh((function*() {
              return pt._conversationsManager ? pt._conversationsManager.markAsRead(tt) : (LO.warn(RO), null)
            }))()
          }
          getTickets(tt) {
            var pt = this;
            return Hh((function*() {
              return pt._conversationsManager ? pt._conversationsManager.getTickets(tt) : (LO.warn(RO), null)
            }))()
          }
          requestRestoreLink(tt) {
            var pt = this;
            return Hh((function*() {
              return pt._conversationsManager ? pt._conversationsManager.requestRestoreLink(tt) : (LO.warn(RO), null)
            }))()
          }
          restoreFromToken(tt) {
            var pt = this;
            return Hh((function*() {
              return pt._conversationsManager ? pt._conversationsManager.restoreFromToken(tt) : (LO.warn(RO), null)
            }))()
          }
          restoreFromUrlToken() {
            var tt = this;
            return Hh((function*() {
              return tt._conversationsManager ? tt._conversationsManager.restoreFromUrlToken() : (LO.warn(RO), null)
            }))()
          }
          getCurrentTicketId() {
            var tt, pt;
            return null !== (tt = null === (pt = this._conversationsManager) || void 0 === pt ? void 0 : pt.getCurrentTicketId()) && void 0 !== tt ? tt : null
          }
          getWidgetSessionId() {
            var tt, pt;
            return null !== (tt = null === (pt = this._conversationsManager) || void 0 === pt ? void 0 : pt.getWidgetSessionId()) && void 0 !== tt ? tt : null
          }
          _onIdentityChanged() {
            var tt;
            null === (tt = this._conversationsManager) || void 0 === tt || tt.setIdentity()
          }
          _onIdentityCleared() {
            var tt;
            null === (tt = this._conversationsManager) || void 0 === tt || tt.clearIdentity()
          }
        }
      },
      NO = {
        logs: class extends TO {
          constructor(tt) {
            super({
              get() {
                var pt;
                return null == tt || null === (pt = tt.config) || void 0 === pt ? void 0 : pt.logs
              },
              captureHintKey: Nt,
              get remoteConfigWillArrive() {
                var pt, ht;
                return !(null === (pt = tt._shouldDisableFlags) || void 0 === pt ? void 0 : pt.call(tt)) || !!(null === (ht = eh._POSTHOG_REMOTE_CONFIG) || void 0 === ht || null === (ht = ht[tt.config.token]) || void 0 === ht ? void 0 : ht.config)
              }
            }, (() => function(tt) {
              var pt;
              const ht = {};
              if (ht.distinctId = tt.get_distinct_id(), tt.sessionManager) {
                const {
                  sessionId: pt,
                  windowId: Lt,
                  sessionStartTimestamp: Rt,
                  lastActivityTimestamp: At
                } = tt.sessionManager.checkAndGetSessionAndWindowId(!0);
                ht.sessionId = pt, ht.windowId = Lt, Xh(Rt) || (ht.sessionStartTimestamp = Rt), Xh(At) || (ht.lastActivityTimestamp = At)
              }
              if ((null == eh || null === (pt = eh.location) || void 0 === pt ? void 0 : pt.href) && (ht.currentUrl = tt.config.disable_capture_url_hashes ? TR(eh.location.href) : eh.location.href), tt.featureFlags) {
                const pt = tt.featureFlags.getFlags();
                pt && pt.length > 0 && (ht.activeFeatureFlags = pt)
              }
              return ht
            }(tt))), this._instance = tt, this.name = Qm, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const tt = vb("[logs]"),
              pt = null == eh ? void 0 : eh.__PosthogExtensions__;
            if (!pt) return void tt.error("PostHog Extensions not found.");
            const ht = pt.loadExternalDependency;
            if (ht) return tt => {
              ht(this._instance, "logs", (ht => {
                const Lt = pt.logs;
                tt(ht, (null == Lt ? void 0 : Lt.initializeLogs) ? {
                  initialize: tt => Lt.initializeLogs(tt),
                  replay(tt, pt) {
                    var ht;
                    return null === (ht = Lt.replayConsoleBuffer) || void 0 === ht ? void 0 : ht.call(Lt, tt, pt)
                  }
                } : void 0)
              }))
            };
            tt.error(Np)
          }
        }
      },
      wO = {
        metrics: class {
          constructor(tt) {
            this._instance = tt, this._logger = vb("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var tt;
            if (this._disposed) return;
            const pt = !!(null === (tt = this._instance.config.metrics) || void 0 === tt ? void 0 : tt.network);
            pt && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (tt => {
              let pt = !0;
              const ht = () => pt ? (tt => {
                  var pt;
                  const ht = null === (pt = tt.config.metrics) || void 0 === pt ? void 0 : pt.network;
                  return !0 === ht ? {} : ht || void 0
                })(tt) : void 0,
                Lt = IO(tt, ht),
                Rt = QO(tt, ht);
              return () => {
                pt = !1, Lt(), Rt()
              }
            })(this._instance) : !pt && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var tt;
            const pt = null === (tt = this._instance) || void 0 === tt || null === (tt = tt.config) || void 0 === tt ? void 0 : tt.metrics;
            var ht;
            return this._core && this._resolvedFrom === pt || (null === (ht = this._core) || void 0 === ht || ht.reset(), this._resolvedFrom = pt, this._core = new gb(this._createHost(), function(tt) {
              var pt, ht, Lt, Rt, At;
              const bt = null == tt ? void 0 : tt.resourceAttributes;
              return {
                serviceName: null !== (pt = null == bt ? void 0 : bt["service.name"]) && void 0 !== pt ? pt : null == tt ? void 0 : tt.serviceName,
                serviceVersion: null !== (ht = null == bt ? void 0 : bt["service.version"]) && void 0 !== ht ? ht : null == tt ? void 0 : tt.serviceVersion,
                environment: null !== (Lt = null == bt ? void 0 : bt["deployment.environment"]) && void 0 !== Lt ? Lt : null == tt ? void 0 : tt.environment,
                resourceAttributes: bt,
                beforeSend: null == tt ? void 0 : tt.beforeSend,
                flushIntervalMs: null !== (Rt = null == tt ? void 0 : tt.flushIntervalMs) && void 0 !== Rt ? Rt : 1e4,
                maxSeriesPerFlush: null !== (At = null == tt ? void 0 : tt.maxSeriesPerFlush) && void 0 !== At ? At : 1e3
              }
            }(pt), this._logger)), this._core
          }
          count(tt) {
            let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              ht = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(tt, pt, ht)
          }
          gauge(tt, pt, ht) {
            this._getCore().gauge(tt, pt, ht)
          }
          histogram(tt, pt, ht) {
            this._getCore().histogram(tt, pt, ht)
          }
          flush(tt) {
            if (!this._core) return Promise.resolve();
            if (tt) {
              const pt = this._core.drainWindow();
              return pt && this._sendMetricsBatch(pt, tt), Promise.resolve()
            }
            return this._core.flush().catch((tt => this._logger.error("PostHog metrics flush failed:", tt)))
          }
          reset() {
            var tt;
            null === (tt = this._core) || void 0 === tt || tt.reset()
          }
          dispose() {
            var tt, pt;
            this._disposed = !0, null === (tt = this._stopNetworkMetrics) || void 0 === tt || tt.call(this), this._stopNetworkMetrics = void 0, null === (pt = this._core) || void 0 === pt || pt.reset()
          }
          _createHost() {
            const tt = this._instance,
              pt = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !tt.is_capturing()
              },
              _sendMetricsBatch: tt => pt._sendMetricsBatch(tt),
              getLibraryId: () => At.LIB_NAME,
              getLibraryVersion: () => At.LIB_VERSION
            }
          }
          _sendMetricsBatch(tt, pt) {
            return new Promise((ht => {
              let Lt = !1;
              const Rt = tt => {
                  Lt || (Lt = !0, clearTimeout(At), ht(tt))
                },
                At = setTimeout((() => Rt({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(IR(IR({
                method: "POST",
                url: this._metricsUrl(),
                data: tt,
                compression: "best-available",
                batchKey: "metrics"
              }, pt && {
                transport: pt
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(tt) {
                  const pt = tt.statusCode;
                  if (pt >= 200 && 300 > pt) Rt({
                    kind: "ok"
                  });
                  else if (413 === pt) Rt({
                    kind: "too-large"
                  });
                  else if (0 !== pt && 408 !== pt && 429 !== pt && 500 > pt) Rt({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${pt}`)
                  });
                  else {
                    var ht;
                    Rt({
                      kind: "retry-later",
                      error: null !== (ht = tt.error) && void 0 !== ht ? ht : new Error(`metrics request failed with status ${pt}`)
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
      xO = {
        webMCP: class {
          constructor(tt) {
            this._instance = tt, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const tt = null == ph ? void 0 : ph.modelContext;
            if (!tt || !Yh(tt.registerTool)) return;
            const pt = YO.get(tt);
            if (pt) return pt.instances.add(this._instance), void(this._isPatched = !0);
            const ht = {
                instances: new Set([this._instance])
              },
              Lt = tt.registerTool,
              Rt = this;
            AT(tt, "registerTool", (tt => {
              const pt = tt;
              return function(tt) {
                let Lt = tt;
                for (var At = arguments.length, bt = new Array(At > 1 ? At - 1 : 0), Ut = 1; Ut < At; Ut++) bt[Ut - 1] = arguments[Ut];
                try {
                  Lt = Rt._wrapTool(tt, ht)
                } catch (ht) {
                  return pt.call(this, tt, ...bt)
                }
                return pt.call(this, Lt, ...bt)
              }
            })), tt.registerTool !== Lt && (YO.set(tt, ht), this._isPatched = !0)
          }
          _wrapTool(tt, pt) {
            if (!tt || !Yh(tt.execute)) return tt;
            const ht = tt.execute,
              Lt = this,
              {
                tool: Rt,
                injected: At
              } = function(tt, pt) {
                const ht = {
                    intent: !1,
                    model: !1
                  },
                  Lt = tt.inputSchema;
                if (! function(tt) {
                    return !!Mh(tt) || Bh(tt) && Object.keys(tt).every((tt => BO.has(tt) || tt.startsWith("x-"))) && !0 !== tt.additionalProperties && !Bh(tt.additionalProperties) && (!tt.type || "object" === tt.type) && (!tt.properties || Bh(tt.properties)) && (!tt.required || Qh(tt.required))
                  }(Lt)) return {
                  tool: jO(tt),
                  injected: ht
                };
                const Rt = (null == Lt ? void 0 : Lt.properties) || {},
                  At = tt => CO(Rt, tt) || Qh(null == Lt ? void 0 : Lt.required) && Lt.required.includes(tt);
                if (ht.intent = pt.intent && !At("context"), ht.model = pt.model && !At("llm_model"), !ht.intent && !ht.model) return {
                  tool: jO(tt),
                  injected: ht
                };
                const bt = IR({}, Rt),
                  Ut = Qh(null == Lt ? void 0 : Lt.required) ? [...Lt.required] : [];
                return ht.intent && (bt.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Ut.includes("context") || Ut.push("context")), ht.model && (bt.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Ut.includes("llm_model") || Ut.push("llm_model")), {
                  tool: jO(tt, IR(IR({}, Lt), {}, {
                    type: (null == Lt ? void 0 : Lt.type) || "object",
                    properties: bt,
                    required: Ut
                  })),
                  injected: ht
                }
              }(tt, function(tt) {
                const pt = {
                  intent: !1,
                  model: !1
                };
                for (const ht of tt.instances) {
                  const tt = MO(ht.config.capture_webmcp);
                  pt.intent || (pt.intent = !0 === (null == tt ? void 0 : tt.intent)), pt.model || (pt.model = !0 === (null == tt ? void 0 : tt.model))
                }
                return pt
              }(pt));
            return Object.defineProperty(Rt, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var bt = arguments.length, Ut = new Array(bt), Gt = 0; Gt < bt; Gt++) Ut[Gt] = arguments[Gt];
                const et = new Date,
                  kt = function(tt, pt) {
                    if (!Bh(tt)) return {};
                    try {
                      const ht = pt.intent ? lO(tt.context, 2048, !0) : void 0,
                        Lt = pt.model ? lO(tt.llm_model, 256) : void 0;
                      return IR(IR({}, ht && "{}" !== ht ? {
                        intent: ht
                      } : {}), Lt && "unknown" !== Lt.toLowerCase() ? {
                        model: Lt
                      } : {})
                    } catch (tt) {
                      return {}
                    }
                  }(Ut[0], At),
                  mt = function(tt, pt) {
                    const ht = tt[0];
                    if (!Bh(ht)) return tt;
                    try {
                      const Lt = pt.intent && CO(ht, "context"),
                        Rt = pt.model && CO(ht, "llm_model");
                      if (!Lt && !Rt) return tt;
                      const At = IR({}, ht);
                      return Lt && delete At.context, Rt && delete At.llm_model, [At, ...tt.slice(1)]
                    } catch (pt) {
                      return tt
                    }
                  }(Ut, At);
                let Tt;
                try {
                  Tt = ht.apply(this === Rt ? tt : this, mt)
                } catch (tt) {
                  throw Lt._captureToolCall(pt, Rt, et, !0, kt), tt
                }
                return (Ot = Tt) && "function" == typeof Ot.then ? Promise.resolve(Tt).then((tt => (Lt._captureToolCall(pt, Rt, et, XO(tt), kt), tt)), (tt => {
                  throw Lt._captureToolCall(pt, Rt, et, !0, kt), tt
                })) : (Lt._captureToolCall(pt, Rt, et, XO(Tt), kt), Tt);
                var Ot
              }
            }), Rt
          }
          _captureToolCall(tt, pt, ht, Lt, Rt) {
            const At = Date.now() - ht.getTime();
            for (const bt of tt.instances) {
              const Ut = MO(bt.config.capture_webmcp);
              if (Ut) try {
                bt.capture("$mcp_tool_call", IR(IR({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: pt.name,
                  $mcp_resource_name: pt.name,
                  $mcp_tool_description: pt.description,
                  $mcp_server_name: null == hh ? void 0 : hh.hostname,
                  $mcp_duration_ms: At,
                  $mcp_is_error: Lt
                }, Ut.intent && Rt.intent ? {
                  $mcp_intent: Rt.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Ut.model && Rt.model ? {
                  $mcp_llm_model: Rt.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: ht
                })
              } catch (tt) {
                continue
              }
            }
          }
        }
      };
    cm.__defaultExtensionClasses = IR({}, IR(IR(IR(IR(IR(IR(IR(IR(IR(IR(IR(IR(IR(IR({}, sO), dO), WO), uO), PO), gO), nO), FO), vO), ZO), yO), NO), wO), xO));
    const HO = function() {
      At.SDK_DIST_CHANNEL = "npm";
      const tt = Mm[ym] = new cm;
      return function() {
        function tt() {
          tt.done || (tt.done = !0, vk = !1, yb(Mm, (function(tt) {
            tt._dom_loaded()
          })))
        }(null == ph ? void 0 : ph.addEventListener) ? "complete" === ph.readyState ? tt() : ab(ph, "DOMContentLoaded", tt, {
          capture: !1
        }): Sp && nb.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), tt
    }()
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);