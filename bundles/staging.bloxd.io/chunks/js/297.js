export const id = 297;
export const ids = [297];
export const modules = {
  42332: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => xS,
      e: () => hq
    });
    const pr = "0.9.4",
      sr = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: pr
      };
    var Kr = sr;
    const Cr = "$early_access_features",
      br = "$active_feature_flags",
      kr = "$feature_flag_details",
      Sr = "$feature_flag_errors",
      Rr = "$feature_flag_evaluated_at",
      Nr = "$feature_flag_request_id",
      yr = "$minimal_flag_called_events",
      qr = "$enabled_feature_flags",
      Br = "$stored_group_properties",
      ar = "$stored_person_properties",
      er = "$flag_call_reported",
      Zr = "$flag_call_reported_session_id",
      vr = "$feature_flag_payloads",
      wr = "$override_feature_flags",
      xr = "$override_feature_flag_payloads",
      jr = "visibilitychange",
      gr = "$people_distinct_id",
      cr = "distinct_id",
      lr = "$device_id",
      fr = "$device_model",
      ur = "__alias",
      Hr = "__cmpns",
      Er = "$fbc",
      Yr = "$fbc_persistence",
      Fr = "$fbp",
      ir = "$fbp_persistence",
      nr = "__timers",
      Dr = "$autocapture_disabled_server_side",
      Tr = "$heatmaps_enabled_server_side",
      Jr = "$exception_capture_enabled_server_side",
      Wr = "$error_tracking_suppression_rules",
      Pr = "$error_tracking_capture_extension_exceptions",
      or = "$web_vitals_enabled_server_side",
      Or = "$dead_clicks_enabled_server_side",
      Ar = "$product_tours_enabled_server_side",
      dr = "$logs_capture_enabled_server_side",
      Ir = "$web_vitals_allowed_metrics",
      Xr = "$session_recording_remote_config",
      Mr = "$session_recording_enabled_server_side",
      hr = "$replay_sample_rate",
      mr = "$replay_override_sampling",
      Gr = "$replay_override_linked_flag",
      Qr = "$replay_override_url_trigger",
      Vr = "$replay_override_event_trigger",
      zr = "$sesid",
      Ur = "$session_is_sampled",
      rL = "$session_past_minimum_duration",
      LL = "$session_recording_url_trigger_activated_session",
      tL = "$session_recording_event_trigger_activated_session",
      pL = "$debug_first_full_snapshot_timestamp",
      sL = "$sess_rec_flush_size",
      KL = "$groups",
      CL = "$surveys",
      bL = "$surveys_loaded_at",
      kL = "$surveys_activated",
      SL = "$surveys_activated_session",
      RL = "$surveys_activated_timestamps",
      NL = "ph_product_tours",
      yL = "$product_tours_activated",
      qL = "$product_tours_activated_session",
      BL = "$conversations_widget_session_id",
      aL = "$conversations_ticket_id",
      eL = "$conversations_widget_state",
      ZL = "$conversations_user_traits",
      vL = "$user_state",
      wL = "$client_session_props",
      xL = "$capture_rate_limit",
      jL = "$initial_campaign_params",
      gL = "$initial_referrer_info",
      cL = "$initial_person_info",
      lL = "$epp",
      fL = "$posthog_cookieless",
      uL = "$cookieless_mode",
      HL = "$sdk_debug_extensions_init_method",
      EL = "$sdk_debug_extensions_init_time_ms",
      YL = "$sdk_debug_recording_script_not_loaded",
      FL = "$sdk_debug_replay_stale_config",
      iL = "$sdk_debug_replay_event_trigger_status",
      nL = "$sdk_debug_replay_linked_flag_trigger_status",
      DL = "$sdk_debug_replay_matched_recording_trigger_groups",
      TL = "$sdk_debug_replay_pending_trigger_conditions",
      JL = "$sdk_debug_replay_remote_trigger_matching_config",
      WL = "$sdk_debug_replay_trigger_groups_count",
      PL = "$sdk_debug_replay_url_trigger_status",
      oL = "$session_recording_start_reason",
      OL = "PostHog loadExternalDependency extension not found.",
      AL = "anonymous",
      dL = "identified",
      IL = "identified_only",
      XL = "beforeunload",
      ML = "$pageview",
      hL = "$pageleave",
      mL = "$identify",
      GL = "$groupidentify",
      QL = "u" > typeof window ? window : void 0,
      VL = "u" > typeof globalThis ? globalThis : QL,
      zL = null == VL ? void 0 : VL.navigator,
      UL = null == VL ? void 0 : VL.document,
      rt = null == VL ? void 0 : VL.location,
      Lt = null == VL ? void 0 : VL.fetch,
      tt = (null == VL ? void 0 : VL.XMLHttpRequest) && "withCredentials" in new VL.XMLHttpRequest ? VL.XMLHttpRequest : void 0,
      pt = null == VL ? void 0 : VL.AbortController,
      st = null == VL ? void 0 : VL.CompressionStream,
      Kt = null == zL ? void 0 : zL.userAgent,
      Ct = "undefined" != typeof globalThis ? globalThis : QL;
    Ct && "undefined" == typeof self && (Ct.self = Ct), Ct && "undefined" == typeof File && (Ct.File = function() {});
    const bt = null != QL ? QL : {};
    var kt = function(rr) {
        return rr.AnonymousId = "anonymous_id", rr.DistinctId = "distinct_id", rr.Props = "props", rr.EnablePersonProcessing = "enable_person_processing", rr.PersonMode = "person_mode", rr.FeatureFlagDetails = "feature_flag_details", rr.FeatureFlags = "feature_flags", rr.FeatureFlagPayloads = "feature_flag_payloads", rr.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", rr.BootstrapFeatureFlags = "bootstrap_feature_flags", rr.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", rr.OverrideFeatureFlags = "override_feature_flags", rr.Queue = "queue", rr.AiQueue = "ai_queue", rr.AiCaptureQueue = "ai_capture_queue", rr.LogsQueue = "logs_queue", rr.OptedOut = "opted_out", rr.SessionId = "session_id", rr.SessionStartTimestamp = "session_start_timestamp", rr.SessionLastTimestamp = "session_timestamp", rr.PersonProperties = "person_properties", rr.GroupProperties = "group_properties", rr.InstalledAppBuild = "installed_app_build", rr.InstalledAppVersion = "installed_app_version", rr.SessionReplay = "session_replay", rr.PushRegistered = "push_registered", rr.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", rr.SurveyLastSeenDate = "survey_last_seen_date", rr.SurveysInProgress = "surveys_in_progress", rr.SurveysSeen = "surveys_seen", rr.Surveys = "surveys", rr.RemoteConfig = "remote_config", rr.FlagsEndpointWasHit = "flags_endpoint_was_hit", rr.DeviceId = "device_id", rr
      }({}),
      St = function(rr) {
        return rr.GZipJS = "gzip-js", rr.Base64 = "base64", rr
      }({});
    const Rt = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Nt = ["token"];

    function yt(rr, Lr) {
      return -1 !== rr.indexOf(Lr)
    }
    const qt = function(rr) {
        return rr.trim()
      },
      Bt = function(rr) {
        return rr.replace(/^\$/, "")
      };

    function et(rr) {
      var Lr;
      const tr = [];
      return null !== (Lr = JSON.stringify(rr, (function(rr, Lr) {
        if ("bigint" == typeof Lr) return Lr.toString();
        if ("function" != typeof Lr && "symbol" != typeof Lr) {
          if (Lr instanceof Error) return {
            name: Lr.name,
            message: Lr.message,
            stack: Lr.stack
          };
          if (Lr && "object" == typeof Lr) {
            for (; tr.length > 0 && tr[tr.length - 1] !== this;) tr.pop();
            if (tr.includes(Lr)) return "[Circular]";
            tr.push(Lr)
          }
          return Lr
        }
      }))) && void 0 !== Lr ? Lr : "null"
    }
    const Zt = Object.prototype,
      vt = Zt.hasOwnProperty,
      wt = Zt.toString,
      xt = Array.isArray || function(rr) {
        return "[object Array]" === wt.call(rr)
      },
      jt = rr => "function" == typeof rr,
      gt = rr => rr === Object(rr) && !xt(rr),
      ct = rr => {
        if (gt(rr)) {
          for (const Lr in rr)
            if (vt.call(rr, Lr)) return !1;
          return !0
        }
        return !1
      },
      lt = rr => void 0 === rr,
      ft = rr => "[object String]" == wt.call(rr),
      ut = rr => ft(rr) && 0 === rr.trim().length,
      Ht = rr => null === rr,
      Et = rr => lt(rr) || Ht(rr),
      Yt = rr => "[object Number]" == wt.call(rr) && rr == rr,
      Ft = rr => Yt(rr) && rr > 0,
      it = rr => "[object Boolean]" === wt.call(rr),
      nt = rr => yt(Rt, rr),
      Dt = rr => yt(Nt, rr);

    function Tt(rr) {
      return null === rr || "object" != typeof rr
    }

    function Jt(rr, Lr) {
      return {}.toString.call(rr) === `[object ${Lr}]`
    }

    function Wt(rr) {
      switch ({}.toString.call(rr)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return ot(rr, Error)
      }
    }

    function Pt(rr) {
      return "u" > typeof Event && ot(rr, Event)
    }

    function ot(rr, Lr) {
      try {
        return rr instanceof Lr
      } catch (rr) {
        return !1
      }
    }
    const Ot = [!0, "true", 1, "1", "yes"],
      At = rr => yt(Ot, rr),
      dt = [!1, "false", 0, "0", "no"];

    function It(rr, Lr, tr, pr, sr, Kr, Cr) {
      try {
        var br = rr[Kr](Cr),
          kr = br.value
      } catch (rr) {
        return void tr(rr)
      }
      br.done ? Lr(kr) : Promise.resolve(kr).then(pr, sr)
    }

    function Xt(rr) {
      return function() {
        var Lr = this,
          tr = arguments;
        return new Promise((function(pr, sr) {
          var Kr = rr.apply(Lr, tr);

          function Cr(rr) {
            It(Kr, pr, sr, Cr, br, "next", rr)
          }

          function br(rr) {
            It(Kr, pr, sr, Cr, br, "throw", rr)
          }
          Cr(void 0)
        }))
      }
    }
    const Mt = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      ht = new Map,
      mt = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!rr) return !1;
        const tr = function(rr, Lr) {
            let tr = "";
            for (let pr = 0; Lr.length > pr; pr++) {
              const rr = Lr[pr];
              tr += rr.length + ":" + rr
            }
            return rr.length + ":" + rr + "|" + Lr.length + ":" + tr
          }(rr, Lr),
          pr = ht.get(tr);
        if (void 0 !== pr) return pr;
        const sr = rr.toLowerCase(),
          Kr = Mt.concat(Lr).some((rr => -1 !== sr.indexOf(rr.toLowerCase())));
        return 256 > ht.size || ht.clear(), ht.set(tr, Kr), Kr
      };

    function Gt(rr, Lr, tr, pr, sr) {
      return Lr > tr && (pr.warn("min cannot be greater than max."), Lr = tr), Yt(rr) ? rr > tr ? (pr.warn(" cannot be  greater than max: " + tr + ". Using max value instead."), tr) : Lr > rr ? (pr.warn(" cannot be less than min: " + Lr + ". Using min value instead."), Lr) : rr : (pr.warn(" must be a number. using max or fallback. max: " + tr + ", fallback: " + sr), Gt(null != sr ? sr : tr, Lr, tr, pr))
    }
    var Qt = class {
      constructor(rr) {
        this._buckets = {}, this._onBucketRateLimited = rr._onBucketRateLimited, this._bucketSize = Gt(rr.bucketSize, 0, 100, rr._logger), this._refillRate = Gt(rr.refillRate, 0, this._bucketSize, rr._logger), this._refillInterval = Gt(rr.refillInterval, 0, 864e5, rr._logger)
      }
      _applyRefill(rr, Lr) {
        const tr = Math.floor((Lr - rr.lastAccess) / this._refillInterval);
        tr > 0 && (rr.tokens = Math.min(rr.tokens + tr * this._refillRate, this._bucketSize), rr.lastAccess = rr.lastAccess + tr * this._refillInterval)
      }
      consumeRateLimit(rr) {
        var Lr;
        const tr = Date.now(),
          pr = String(rr);
        let sr = this._buckets[pr];
        return sr ? this._applyRefill(sr, tr) : (sr = {
          tokens: this._bucketSize,
          lastAccess: tr
        }, this._buckets[pr] = sr), 0 === sr.tokens || (sr.tokens--, 0 === sr.tokens && (null === (Lr = this._onBucketRateLimited) || void 0 === Lr || Lr.call(this, rr)), 0 === sr.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Vt = "Mobile",
      zt = "Android",
      Ut = "Tablet",
      rp = "Android Tablet",
      Lp = "iPad",
      tp = "Apple Watch",
      pp = "Safari",
      sp = "BlackBerry",
      Kp = "Samsung Internet",
      Cp = "Chrome",
      bp = "Chrome iOS",
      kp = "Internet Explorer",
      Sp = "Internet Explorer Mobile",
      Rp = "Opera",
      Np = "Microsoft Edge",
      yp = "Firefox",
      qp = "Firefox iOS",
      Bp = "Nintendo",
      ap = "PlayStation",
      ep = "Xbox",
      Zp = "Android Mobile",
      vp = "Mobile Safari",
      wp = "Windows",
      xp = "Windows Phone",
      jp = "Nokia",
      gp = "Ouya",
      cp = "Generic " + Vt.toLowerCase(),
      lp = "Generic " + Ut.toLowerCase(),
      fp = "Konqueror",
      Hp = "Oculus Browser",
      Ep = "Vivaldi",
      Yp = "Yandex",
      Fp = "Whale",
      ip = "DuckDuckGo",
      np = "Pale Moon",
      Dp = "Waterfox",
      Tp = "Brave",
      Jp = "Claude",
      Wp = "Codex",
      Pp = "ChatGPT",
      op = "Google Search App",
      Op = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      Ap = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      dp = new RegExp(ep, "i"),
      Ip = new RegExp("PlayStation \\w+", "i"),
      Xp = new RegExp("Nintendo \\w+", "i"),
      Mp = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      hp = {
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
      mp = function(rr, Lr, tr, pr) {
        Lr = Lr || "";
        const sr = function(rr) {
          return (null == rr ? void 0 : rr.brave) ? Tp : null
        }(tr);
        return sr || ((null == pr ? void 0 : pr.detectGoogleSearchApp) && yt(rr, "GSA/") ? op : yt(rr, " OPR/") && yt(rr, "Mini") ? "Opera Mini" : yt(rr, " OPR/") ? Rp : Mp.test(rr) ? sp : yt(rr, "IEMobile") || yt(rr, "WPDesktop") ? Sp : yt(rr, "OculusBrowser") ? Hp : yt(rr, "SamsungBrowser") ? Kp : yt(rr, "Edge") || yt(rr, "Edg/") ? Np : yt(rr, "Vivaldi/") ? Ep : yt(rr, "YaBrowser/") ? Yp : yt(rr, "Whale/") ? Fp : yt(rr, "DuckDuckGo/") || yt(rr, "Ddg/") ? ip : yt(rr, "Claude/") ? Jp : yt(rr, "Codex/") ? Wp : yt(rr, "ChatGPT/") ? Pp : yt(rr, "FBIOS") ? "Facebook Mobile" : yt(rr, "UCWEB") || yt(rr, "UCBrowser") ? "UC Browser" : yt(rr, "CriOS") ? bp : yt(rr, "CrMo") || yt(rr, Cp) ? Cp : yt(rr, zt) && yt(rr, pp) ? Zp : yt(rr, "FxiOS") ? qp : yt(rr.toLowerCase(), fp.toLowerCase()) ? fp : yt(rr, "Brave/") ? Tp : ((rr, Lr) => Lr && yt(Lr, "Apple") || function(rr) {
          return yt(rr, pp) && !yt(rr, Cp) && !yt(rr, zt)
        }(rr))(rr, Lr) ? yt(rr, Vt) ? vp : pp : yt(rr, "PaleMoon/") ? np : yt(rr, "Waterfox/") ? Dp : yt(rr, yp) ? yp : yt(rr, "MSIE") || yt(rr, "Trident/") ? kp : yt(rr, "Gecko") ? yp : "")
      },
      Gp = {
        [Sp]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Np]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [Cp]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [bp]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [pp]: [Op],
        [vp]: [Op],
        [Rp]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [yp]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [qp]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [fp]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [sp]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), Op],
        [Zp]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Kp]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [Hp]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [Ep]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [Yp]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Fp]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [Tp]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Jp]: [Ap],
        [Wp]: [Ap],
        [Pp]: [Ap],
        [ip]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [np]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [Dp]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [op]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [kp]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      Qp = function(rr, Lr, tr, pr) {
        const sr = mp(rr, Lr, tr, pr),
          Kr = Gp[sr];
        if (lt(Kr)) return null;
        for (let Cr = 0; Kr.length > Cr; Cr++) {
          const Lr = rr.match(Kr[Cr]);
          if (Lr) return parseFloat(Lr[Lr.length - 2])
        }
        return null
      },
      Vp = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), rr => [ep, rr && rr[1] || ""]],
        [new RegExp(Bp, "i"), [Bp, ""]],
        [new RegExp(ap, "i"), [ap, ""]],
        [Mp, [sp, ""]],
        [new RegExp(wp, "i"), (rr, Lr) => {
          if (/Phone/.test(Lr) || /WPDesktop/.test(Lr)) return [xp, ""];
          if (new RegExp(Vt).test(Lr) && !/IEMobile\b/.test(Lr)) return ["Windows Mobile", ""];
          const tr = /Windows NT ([0-9.]+)/i.exec(Lr);
          if (tr && tr[1]) {
            let rr = hp[tr[1]] || "";
            return /arm/i.test(Lr) && (rr = "RT"), [wp, rr]
          }
          return [wp, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, rr => rr && rr[3] ? ["iOS", [rr[3], rr[4], rr[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, rr => {
          let Lr = "";
          return rr && rr.length >= 3 && (Lr = lt(rr[2]) ? rr[3] : rr[2]), ["watchOS", Lr]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), rr => rr && rr[2] ? [zt, [rr[2], rr[3], rr[4] || "0"].join(".")] : [zt, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, rr => {
          const Lr = ["Mac OS X", ""];
          return rr && rr[1] && (Lr[1] = [rr[1], rr[2], rr[3] || "0"].join(".")), Lr
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      zp = function(rr) {
        for (let Lr = 0; Vp.length > Lr; Lr++) {
          const [tr, pr] = Vp[Lr], sr = tr.exec(rr), Kr = sr && (jt(pr) ? pr(sr, rr) : pr);
          if (Kr) return Kr
        }
        return ["", ""]
      },
      Up = function(rr) {
        return Xp.test(rr) ? Bp : Ip.test(rr) ? ap : dp.test(rr) ? ep : new RegExp(gp, "i").test(rr) ? gp : new RegExp("(Windows Phone|WPDesktop)", "i").test(rr) ? xp : /iPad/.test(rr) ? Lp : /iPod/.test(rr) ? "iPod Touch" : /iPhone/.test(rr) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(rr) ? tp : Mp.test(rr) ? sp : /(kobo)\s(ereader|touch)/i.test(rr) ? "Kobo" : new RegExp(jp, "i").test(rr) ? jp : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(rr) || /(kf[a-z]+)( bui|\)).+silk\//i.test(rr) ? "Kindle Fire" : /(Android|ZTE)/i.test(rr) ? new RegExp(Vt).test(rr) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(rr) || /pixel[\daxl ]{1,6}/i.test(rr) && !/pixel c/i.test(rr) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(rr) || /lmy47v/i.test(rr) && !/QTAQZ3/i.test(rr) ? zt : rp : new RegExp("(pda|Mobile)", "i").test(rr) ? cp : new RegExp(Ut, "i").test(rr) && !new RegExp("Tablet pc", "i").test(rr) ? lp : ""
      },
      rs = function(rr, Lr) {
        var tr;
        const pr = Up(rr);
        return pr === Lp || pr === rp || "Kobo" === pr || "Kindle Fire" === pr || pr === lp ? Ut : pr === Bp || pr === ep || pr === ap || pr === gp ? "Console" : pr === tp ? "Wearable" : pr ? Vt : "Android" === (null == Lr ? void 0 : Lr.userAgentDataPlatform) && (null !== (tr = null == Lr ? void 0 : Lr.maxTouchPoints) && void 0 !== tr ? tr : 0) > 0 ? 600 > Math.min(null !== (sr = null == Lr ? void 0 : Lr.screenWidth) && void 0 !== sr ? sr : 0, null !== (Kr = null == Lr ? void 0 : Lr.screenHeight) && void 0 !== Kr ? Kr : 0) / (null !== (Cr = null == Lr ? void 0 : Lr.devicePixelRatio) && void 0 !== Cr ? Cr : 1) ? Vt : Ut : "Desktop";
        var sr, Kr, Cr
      },
      Ls = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      ts = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", Ls],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", Ls],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", Ls],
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
      ps = "[Truncated]",
      ss = "[Unserializable]";

    function Ks(rr) {
      let Lr = "";
      for (let tr = 0; rr.length > tr; tr++) {
        const pr = rr.charCodeAt(tr);
        if (55296 > pr || pr > 56319) Lr += 56320 > pr || pr > 57343 ? rr[tr] : "\ufffd";
        else {
          const pr = rr.charCodeAt(tr + 1);
          56320 > pr || pr > 57343 ? Lr += "\ufffd" : (Lr += rr[tr] + rr[tr + 1], tr++)
        }
      }
      return Lr
    }

    function Cs(rr, Lr) {
      if (!Lr) return rr;
      let tr = [];
      try {
        tr = Object.keys(Lr)
      } catch (rr) {
        tr = []
      }
      for (const pr of tr) {
        let tr;
        try {
          tr = Lr[pr]
        } catch (rr) {
          tr = ss
        }
        Object.defineProperty(rr, pr, {
          value: tr,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return rr
    }
    Date, Date;
    const bs = 3e5;
    var ks = class {
      record(rr) {
        if ("too-large" === rr.kind) return;
        if ("retry-later" !== rr.kind) return void this.reset();
        if (!rr.retryAfterMs) return;
        const Lr = this.isOpen(),
          tr = Date.now(),
          pr = Math.min(rr.retryAfterMs, bs);
        if (!Lr) return this._installedAt = tr, void(this._until = tr + pr);
        this._until = Math.max(this._until, Math.min(tr + pr, this._installedAt + bs))
      }
      remainingMs() {
        const rr = Date.now();
        if (this._installedAt - 5e3 > rr) return this.reset(), 0;
        const Lr = Math.min(bs, Math.max(0, this._until - rr));
        return 0 === Lr && this.reset(), Lr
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
    const Ss = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function Rs(rr, Lr) {
      return "string" == typeof(tr = rr) && Ss.test(tr) ? rr : Lr();
      var tr
    }

    function Ns(rr, Lr) {
      const tr = new Error(Lr);
      try {
        Object.defineProperty(tr, "name", {
          value: rr,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (rr) {}
      return tr
    }

    function ys(rr) {
      return rr ? rr.split("#")[0] : rr
    }

    function qs(rr) {
      try {
        return rr()
      } catch (rr) {
        return
      }
    }

    function Bs(rr, Lr) {
      const tr = setTimeout(rr, Lr);
      return null != tr && tr.unref && (null == tr || tr.unref()), tr
    }

    function as(rr, Lr, tr) {
      return es.apply(this, arguments)
    }

    function es() {
      return (es = Xt((function*(rr, Lr, tr) {
        let pr;
        try {
          return yield Promise.race([rr, new Promise(((rr, sr) => {
            pr = Bs((() => {
              try {
                null == tr || tr(), rr()
              } catch (rr) {
                sr(rr)
              }
            }), Lr)
          }))])
        } finally {
          clearTimeout(pr)
        }
      }))).apply(this, arguments)
    }

    function Zs(rr) {
      return Zs = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, Zs(rr)
    }

    function vs(rr, Lr, tr) {
      return (Lr = function(rr) {
        var Lr = function(rr) {
          if ("object" != Zs(rr) || !rr) return rr;
          var Lr = rr[Symbol.toPrimitive];
          if (void 0 !== Lr) {
            var tr = Lr.call(rr, "string");
            if ("object" != Zs(tr)) return tr;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(rr)
        }(rr);
        return "symbol" == Zs(Lr) ? Lr : Lr + ""
      }(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function ws(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function xs(rr) {
      for (var Lr = 1; arguments.length > Lr; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? ws(Object(tr), !0).forEach((function(Lr) {
          vs(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : ws(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }
    let gs, cs, ls, fs;

    function us(rr) {
      var Lr;
      const tr = globalThis._posthogChunkIds,
        pr = globalThis._debugIds;
      if (!tr && !pr) return;
      const sr = tr ? Object.keys(tr) : [],
        Kr = pr ? Object.keys(pr) : [];
      if (fs && Hs(tr, sr, cs) && Hs(pr, Kr, ls)) return fs;
      cs = tr ? xs({}, tr) : void 0, ls = pr ? xs({}, pr) : void 0, fs = {}, null !== (Lr = gs) && void 0 !== Lr || (gs = {});
      const Cr = (Lr, tr) => {
        for (const sr of Lr) {
          const Lr = tr[sr];
          if (!Lr) continue;
          const Kr = null == gs ? void 0 : gs[sr];
          if (Kr) {
            fs[Kr] = Lr;
            continue
          }
          const Cr = rr(sr);
          for (let rr = Cr.length - 1; rr >= 0; rr--) {
            var pr;
            const tr = null === (pr = Cr[rr]) || void 0 === pr ? void 0 : pr.filename;
            if (tr) {
              fs[tr] = Lr, gs[sr] = tr;
              break
            }
          }
        }
      };
      return pr && Cr(Kr, pr), tr && Cr(sr, tr), fs
    }

    function Hs(rr, Lr, tr) {
      return rr && tr ? Lr.length === Object.keys(tr).length && Lr.every((Lr => rr[Lr] === tr[Lr])) : rr === tr
    }
    var Es = class {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = rr, this.stackParser = Lr, this.modifiers = tr
      }
      buildFromUnknown(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tr = Lr && Lr.mechanism || {
            handled: !0,
            type: "generic"
          },
          pr = this.buildCoercingContext(tr, Lr, 0).apply(rr),
          sr = this.buildParsingContext(Lr),
          Kr = this.parseStacktrace(pr, sr);
        return {
          $exception_list: this.convertToExceptionList(Kr, tr),
          $exception_level: "error"
        }
      }
      modifyFrames(rr) {
        var Lr = this;
        return Xt((function*() {
          for (const tr of rr) tr.stacktrace && tr.stacktrace.frames && xt(tr.stacktrace.frames) && (tr.stacktrace.frames = yield Lr.applyModifiers(tr.stacktrace.frames));
          return rr
        }))()
      }
      coerceFallback(rr) {
        var Lr;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Lr = rr.syntheticException) || void 0 === Lr ? void 0 : Lr.stack,
          synthetic: !0
        }
      }
      parseStacktrace(rr, Lr) {
        var tr;
        let pr, sr;
        if (null != rr.cause && (pr = this.parseStacktrace(rr.cause, Lr)), "" != rr.stack && null != rr.stack) try {
          sr = this.applyChunkIds(this.stackParser(rr.stack, rr.synthetic ? Lr.skipFirstLines : 0), Lr.chunkIdMap)
        } catch (rr) {}
        return xs(xs({}, rr), {}, {
          cause: pr,
          stack: sr,
          errors: null === (tr = rr.errors) || void 0 === tr ? void 0 : tr.map((rr => this.parseStacktrace(rr, Lr)))
        })
      }
      applyChunkIds(rr, Lr) {
        return rr.map((rr => (rr.filename && Lr && (rr.chunk_id = Lr[rr.filename]), rr)))
      }
      applyCoercers(rr, Lr) {
        for (const tr of this.coercers)
          if (tr.match(rr)) return tr.coerce(rr, Lr);
        return this.coerceFallback(Lr)
      }
      applyModifiers(rr) {
        var Lr = this;
        return Xt((function*() {
          let tr = rr;
          for (const rr of Lr.modifiers) tr = yield rr(tr);
          return tr
        }))()
      }
      convertToExceptionList(rr, Lr) {
        const tr = [],
          pr = (rr, sr, Kr) => {
            var Cr;
            const br = tr.length,
              kr = void 0 === sr ? xs(xs({
                type: "string" == typeof Lr.type && Lr.type.length > 0 ? Lr.type : "generic"
              }, "boolean" == typeof Lr.handled ? {
                handled: Lr.handled
              } : void 0 === Lr.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Lr.synthetic ? Lr.synthetic : rr.synthetic,
                exception_id: br
              }) : {
                type: "chained",
                source: Kr,
                synthetic: rr.synthetic,
                exception_id: br,
                parent_id: sr
              },
              Sr = {
                type: rr.type,
                value: rr.value,
                mechanism: kr
              };
            rr.stack && (Sr.stacktrace = {
              type: "raw",
              frames: rr.stack
            }), tr.push(Sr), rr.cause && pr(rr.cause, br, "cause");
            for (const Lr of null !== (Cr = rr.errors) && void 0 !== Cr ? Cr : []) pr(Lr, br, "member")
          };
        return pr(rr), tr
      }
      buildParsingContext(rr) {
        var Lr;
        return {
          chunkIdMap: us(this.stackParser),
          skipFirstLines: null !== (Lr = rr.skipFirstLines) && void 0 !== Lr ? Lr : 1
        }
      }
      getAggregateErrors(rr) {
        try {
          if (Wt(rr)) {
            let tr = Object.getPrototypeOf(rr);
            for (let pr = 0; tr && 100 > pr; pr++) {
              var Lr;
              const pr = null === (Lr = Object.getOwnPropertyDescriptor(tr, "constructor")) || void 0 === Lr ? void 0 : Lr.value;
              if ("function" == typeof pr && "AggregateError" === pr.name) {
                const Lr = rr.errors;
                return xt(Lr) ? Lr : void 0
              }
              tr = Object.getPrototypeOf(tr)
            }
          }
        } catch (rr) {}
      }
      buildCoercingContext(rr, Lr) {
        var tr = this;
        let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          sr = 0,
          Kr = 0,
          Cr = !1;
        const br = new Set,
          kr = [],
          Sr = {},
          Rr = function(rr, Lr) {
            let pr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Rr = Nr(Lr, pr),
              yr = Rr.apply;
            if (Rr.apply = Lr => {
                kr.push(rr);
                try {
                  return yr(Lr)
                } finally {
                  kr.pop()
                }
              }, pr > 4 || pr > 0 && -1 !== kr.indexOf(rr)) return tr.coerceFallback(Rr);
            const qr = "object" == typeof rr && null !== rr || "function" == typeof rr;
            if (0 === pr && sr >= 50 || qr && br.has(rr)) return;
            qr && br.add(rr), 0 === pr && sr++;
            const Br = tr.getAggregateErrors(rr);
            let ar, er;
            Cr || (Cr = !!Br);
            try {
              if (ar = tr.applyCoercers(rr, Rr), !ar) throw Sr
            } catch (rr) {
              if (rr === Sr) return void(0 === pr && sr--);
              if (!Cr) throw rr;
              ar = tr.coerceFallback(Rr)
            }
            if (!Br || sr >= 50) return ar;
            try {
              er = Br.length
            } catch (rr) {
              return ar
            }
            if (!Number.isInteger(er) || 0 > er || er > 4294967295) return ar;
            const Zr = [];
            for (let Cr = 0; 50 > sr && 1e3 > Kr && er > Cr; Cr++) {
              let pr;
              Kr++;
              try {
                pr = Rr.next(Br[Cr])
              } catch (rr) {
                sr++, pr = tr.coerceFallback(Nr(Lr + 1))
              }
              pr && Zr.push(pr)
            }
            return xs(xs({}, ar), {}, {
              errors: Zr
            })
          },
          Nr = function(tr) {
            let pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return xs(xs({}, Lr), {}, {
              syntheticException: 0 == tr ? Lr.syntheticException : void 0,
              mechanism: 0 == tr ? rr : {},
              apply(rr) {
                const Lr = Rr(rr, tr, pr + 1);
                if (!Lr) throw Sr;
                return Lr
              },
              next: rr => Rr(rr, tr + 1)
            })
          },
          yr = Nr(pr);
        return xs(xs({}, yr), {}, {
          apply: rr => {
            var Lr;
            return null !== (Lr = Rr(rr, pr)) && void 0 !== Lr ? Lr : this.coerceFallback(yr)
          }
        })
      }
    };
    const Ys = /^([a-z][a-z0-9.+-]+):/i,
      Fs = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function is(rr) {
      if (!rr || "<anonymous>" === rr) return !1;
      const Lr = Ys.exec(rr);
      return !Lr || Fs.includes(Lr[1].toLowerCase())
    }

    function ns(rr, Lr, tr, pr, sr) {
      const Kr = {
        platform: rr,
        filename: Lr,
        function: "<anonymous>" === tr ? "?" : tr,
        in_app: is(Lr)
      };
      return lt(pr) || (Kr.lineno = pr), lt(sr) || (Kr.colno = sr), Kr
    }
    const Ds = (rr, Lr) => {
        const tr = -1 !== rr.indexOf("safari-extension"),
          pr = -1 !== rr.indexOf("safari-web-extension");
        return tr || pr ? [-1 !== rr.indexOf("@") ? rr.split("@")[0] : "?", tr ? `safari-extension:${Lr}` : `safari-web-extension:${Lr}`] : [rr, Lr]
      },
      Ts = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      Ws = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Ps = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      os = (rr, Lr) => {
        const tr = Ts.exec(rr);
        if (tr) {
          const [, rr, pr, sr] = tr;
          return ns(Lr, rr, "?", +pr, +sr)
        }
        const pr = Ws.exec(rr);
        if (pr) {
          if (pr[2] && 0 === pr[2].indexOf("eval")) {
            const rr = Ps.exec(pr[2]);
            rr && (pr[2] = rr[1], pr[3] = rr[2], pr[4] = rr[3])
          }
          const [rr, tr] = Ds(pr[1] || "?", pr[2]);
          return ns(Lr, tr, rr, pr[3] ? +pr[3] : void 0, pr[4] ? +pr[4] : void 0)
        }
      },
      Os = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      As = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      ds = (rr, Lr) => {
        const tr = Os.exec(rr);
        if (tr) {
          if (tr[3] && tr[3].indexOf(" > eval") > -1) {
            const rr = As.exec(tr[3]);
            rr && (tr[1] = tr[1] || "eval", tr[3] = rr[1], tr[4] = rr[2], tr[5] = "")
          }
          let rr = tr[3],
            pr = tr[1] || "?";
          return [pr, rr] = Ds(pr, rr), ns(Lr, rr, pr, tr[4] ? +tr[4] : void 0, tr[5] ? +tr[5] : void 0)
        }
      },
      Is = /\(error: (.*)\)/;

    function Xs(rr, Lr) {
      return rr.filename === Lr.filename && rr.function === Lr.function && rr.module === Lr.module && rr.lineno === Lr.lineno && rr.colno === Lr.colno
    }

    function Ms(rr) {
      for (let Lr = 1; 10 >= Lr; Lr++) {
        const tr = rr.length - 2 * Lr;
        if (0 > tr) break;
        let pr = !0;
        for (let sr = 0; Lr > sr; sr++)
          if (!Xs(rr[tr + sr], rr[tr + Lr + sr])) {
            pr = !1;
            break
          } if (pr) {
          for (let pr = 0; Lr > pr; pr++) rr[tr + pr] = rr[tr + Lr + pr];
          return rr.length = tr + Lr, {
            start: tr,
            length: Lr
          }
        }
      }
    }

    function hs(rr, Lr) {
      const tr = Lr.start + Lr.length,
        pr = Gs(rr, Lr);
      pr && rr.splice(tr + pr === rr.length ? tr : Lr.start, pr)
    }

    function ms(rr, Lr) {
      let tr = Lr.start;
      for (; tr > 0 && Xs(rr[tr - 1], rr[tr - 1 + Lr.length]);) tr--;
      return Lr.start - tr
    }

    function Gs(rr, Lr) {
      const tr = Lr.start + Lr.length;
      let pr = tr;
      for (; rr.length > pr && Xs(rr[pr], rr[pr - Lr.length]);) pr++;
      return pr - tr
    }

    function Qs(rr, Lr) {
      const tr = Lr[0];
      let pr = rr.length - (tr ? ms(rr, tr) : 0);
      for (const sr of Lr) pr -= Gs(rr, sr);
      return pr
    }

    function Vs(rr, Lr, tr) {
      for (let pr = 0; rr.length > pr; pr++) {
        const sr = rr[(Lr + pr) % rr.length],
          Kr = rr[(tr + pr) % rr.length];
        if (sr !== Kr) return Kr > sr
      }
      return !1
    }
    var zs = class {
        match(rr) {
          return this.isDOMException(rr) || this.isDOMError(rr)
        }
        coerce(rr, Lr) {
          const tr = ft(rr.stack);
          return {
            type: this.getType(rr),
            value: this.getValue(rr),
            stack: tr ? rr.stack : void 0,
            cause: rr.cause ? Lr.next(rr.cause) : void 0,
            synthetic: !1
          }
        }
        getType(rr) {
          return this.isDOMError(rr) ? "DOMError" : "DOMException"
        }
        getValue(rr) {
          const Lr = rr.name || (this.isDOMError(rr) ? "DOMError" : "DOMException");
          return rr.message ? `${Lr}: ${rr.message}` : Lr
        }
        isDOMException(rr) {
          return Jt(rr, "DOMException")
        }
        isDOMError(rr) {
          return Jt(rr, "DOMError")
        }
      },
      Us = class {
        match(rr) {
          return Wt(rr)
        }
        coerce(rr, Lr) {
          var tr;
          const pr = this.getStack(rr),
            sr = void 0 === pr ? null === (tr = Lr.syntheticException) || void 0 === tr ? void 0 : tr.stack : void 0,
            Kr = !!sr;
          return {
            type: this.getType(rr),
            value: this.getMessage(rr, Lr),
            stack: null != pr ? pr : sr,
            cause: rr.cause ? Lr.next(rr.cause) : void 0,
            synthetic: Kr
          }
        }
        getType(rr) {
          return rr.name || rr.constructor.name
        }
        getMessage(rr, Lr) {
          const tr = rr.message;
          return String(tr.error && "string" == typeof tr.error.message ? tr.error.message : tr)
        }
        getStack(rr) {
          try {
            const Lr = rr.stacktrace;
            if ("string" == typeof Lr && Lr.length > 0) return Lr;
            const tr = rr.stack;
            return "string" == typeof tr && tr.length > 0 ? tr : void 0
          } catch (rr) {
            return
          }
        }
      },
      rK = class {
        match(rr) {
          return !!Jt(rr, "ErrorEvent") && (null != rr.error || this._hasUsableMessage(rr))
        }
        coerce(rr, Lr) {
          var tr;
          if (null != rr.error) return Lr.apply(rr.error);
          const pr = Lr.apply(rr.message);
          return xs(xs({}, pr), {}, {
            stack: null !== (tr = this._buildLocationStack(rr)) && void 0 !== tr ? tr : pr.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(rr) {
          return ft(rr.message) && rr.message.length > 0
        }
        _buildLocationStack(rr) {
          var Lr, tr;
          const pr = rr,
            sr = null !== (Lr = pr.lineno) && void 0 !== Lr ? Lr : 0,
            Kr = null !== (tr = pr.colno) && void 0 !== tr ? tr : 0;
          if (ft(pr.filename) && 0 !== pr.filename.length && 0 !== sr) return `Error\n    at ${pr.filename}:${sr}:${Kr}`
        }
      };
    const LK = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var tK = class {
      match(rr) {
        return "string" == typeof rr
      }
      coerce(rr, Lr) {
        var tr;
        const [pr, sr] = this.getInfos(rr);
        return {
          type: null != pr ? pr : "Error",
          value: null != sr ? sr : rr,
          stack: null === (tr = Lr.syntheticException) || void 0 === tr ? void 0 : tr.stack,
          synthetic: !0
        }
      }
      getInfos(rr) {
        let Lr = "Error",
          tr = rr;
        const pr = rr.match(LK);
        return pr && (Lr = pr[1], tr = pr[2]), [Lr, tr]
      }
    };
    const pK = ["fatal", "error", "warning", "log", "info", "debug"];

    function sK(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const tr = Object.keys(rr);
      if (tr.sort(), !tr.length) return "[object has no keys]";
      for (let pr = tr.length; pr > 0; pr--) {
        const rr = tr.slice(0, pr).join(", ");
        if (Lr >= rr.length) return pr === tr.length ? rr : rr.length > Lr ? `${rr.slice(0,Lr)}...` : rr
      }
      return ""
    }
    var KK = class {
        match(rr) {
          return "object" == typeof rr && null !== rr
        }
        coerce(rr, Lr) {
          var tr, pr;
          const sr = this.getErrorPropertyFromObject(rr);
          return sr ? Lr.apply(sr) : {
            type: this.getType(rr),
            value: this.getValue(rr),
            stack: null !== (tr = this.getStack(rr)) && void 0 !== tr ? tr : null === (pr = Lr.syntheticException) || void 0 === pr ? void 0 : pr.stack,
            level: this.isSeverityLevel(rr.level) ? rr.level : "error",
            synthetic: !0
          }
        }
        getType(rr) {
          if (Pt(rr)) return rr.constructor.name;
          const Lr = "name" in rr ? rr.name : void 0;
          return ft(Lr) && !ut(Lr) ? Lr : "Error"
        }
        getValue(rr) {
          if ("name" in rr && "string" == typeof rr.name) {
            let Lr = `'${rr.name}' captured as exception`;
            return "message" in rr && "string" == typeof rr.message && (Lr += ` with message: '${rr.message}'`), Lr
          }
          if ("message" in rr && "string" == typeof rr.message) return rr.message;
          const Lr = this.getObjectClassName(rr);
          return `${Lr&&"Object"!==Lr?`'${Lr}'`:"Object"} captured as exception with keys: ${sK(rr)}`
        }
        isSeverityLevel(rr) {
          return ft(rr) && !ut(rr) && pK.indexOf(rr) >= 0
        }
        getStack(rr) {
          try {
            return ft(rr.stacktrace) && rr.stacktrace.length > 0 ? rr.stacktrace : ft(rr.stack) && rr.stack.length > 0 ? rr.stack : void 0
          } catch (rr) {
            return
          }
        }
        getErrorPropertyFromObject(rr) {
          for (const Lr in rr)
            if ({}.hasOwnProperty.call(rr, Lr)) {
              const tr = rr[Lr];
              if (Wt(tr)) return tr
            }
        }
        getObjectClassName(rr) {
          try {
            const Lr = Object.getPrototypeOf(rr);
            return Lr ? Lr.constructor.name : void 0
          } catch (rr) {
            return
          }
        }
      },
      CK = class {
        match(rr) {
          return Pt(rr)
        }
        coerce(rr, Lr) {
          var tr;
          const pr = rr.constructor.name;
          return {
            type: pr,
            value: `${pr} captured as exception with keys: ${sK(rr)}`,
            stack: null === (tr = Lr.syntheticException) || void 0 === tr ? void 0 : tr.stack,
            synthetic: !0
          }
        }
      },
      bK = class {
        match(rr) {
          return Tt(rr)
        }
        coerce(rr, Lr) {
          var tr;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(rr)}`,
            stack: null === (tr = Lr.syntheticException) || void 0 === tr ? void 0 : tr.stack,
            synthetic: !0
          }
        }
      },
      kK = class {
        match(rr) {
          return Jt(rr, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(rr)
        }
        isCustomEventWrappingRejection(rr) {
          if (!Pt(rr)) return !1;
          try {
            const Lr = rr.detail;
            return null != Lr && "object" == typeof Lr && "reason" in Lr
          } catch (rr) {
            return !1
          }
        }
        coerce(rr, Lr) {
          var tr;
          const pr = this.getUnhandledRejectionReason(rr);
          return Tt(pr) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(pr)}`,
            stack: null === (tr = Lr.syntheticException) || void 0 === tr ? void 0 : tr.stack,
            synthetic: !0
          } : Lr.apply(pr)
        }
        getUnhandledRejectionReason(rr) {
          try {
            if ("reason" in rr) return rr.reason;
            if ("detail" in rr && null != rr.detail && "object" == typeof rr.detail && "reason" in rr.detail) return rr.detail.reason
          } catch (rr) {}
          return rr
        }
      };
    const SK = "$message",
      RK = "$timestamp",
      NK = new Set([SK, RK]),
      yK = {
        enabled: !0,
        max_bytes: 32768
      };

    function qK(rr) {
      var Lr;
      return rr ? {
        enabled: null !== (Lr = rr.enabled) && void 0 !== Lr ? Lr : yK.enabled,
        max_bytes: aK(rr.max_bytes, yK.max_bytes)
      } : xs({}, yK)
    }
    var BK = class {
      constructor(rr) {
        this._entries = [], this._totalBytes = 0, this._config = qK(rr)
      }
      setConfig(rr) {
        this._config = qK(rr), this._trimToMaxBytes()
      }
      add(rr) {
        const Lr = function(rr) {
          let Lr;
          try {
            Lr = et(rr)
          } catch (rr) {
            return
          }
          try {
            const rr = JSON.parse(Lr);
            if (!gt(rr)) return;
            const tr = rr,
              pr = tr[SK],
              sr = tr[RK];
            if (!ft(pr) || 0 === pr.trim().length) return;
            if (!ft(sr) && !Yt(sr)) return;
            return {
              step: tr,
              json: Lr
            }
          } catch (rr) {
            return
          }
        }(rr);
        if (!Lr) return;
        const tr = function(rr) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(rr).length;
          const Lr = encodeURIComponent(rr);
          let tr = 0;
          for (let pr = 0; Lr.length > pr; pr++) "%" === Lr[pr] ? (tr += 1, pr += 2) : tr += 1;
          return tr
        }(Lr.json);
        tr > this._config.max_bytes || (this._entries.push({
          step: Lr.step,
          bytes: tr
        }), this._totalBytes += tr, this._trimToMaxBytes())
      }
      getAttachable() {
        return this._entries.map((rr => rr.step))
      }
      clear() {
        this._entries = [], this._totalBytes = 0
      }
      size() {
        return this._entries.length
      }
      _trimToMaxBytes() {
        for (; this._totalBytes > this._config.max_bytes && this._entries.length > 0;) {
          const rr = this._entries.shift();
          rr && (this._totalBytes -= rr.bytes)
        }
      }
    };

    function aK(rr, Lr) {
      if (!Yt(rr) || 1 / 0 === rr || -1 / 0 === rr) return Lr;
      const tr = Math.floor(rr);
      return 0 > tr ? Lr : tr
    }
    const eK = rr => {
      if ("string" != typeof rr) return rr;
      try {
        return JSON.parse(rr)
      } catch (sr) {
        return rr
      }
    };

    function ZK(rr) {
      return "string" == typeof rr || rr
    }

    function vK(rr) {
      return "string" == typeof rr ? rr : void 0
    }
    const wK = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      xK = "NativeGzipValidationError",
      jK = rr => rr.length >= 2 && 31 === rr[0] && 139 === rr[1],
      gK = (rr, Lr) => rr === St.GZipJS || Lr === St.GZipJS || "gzip" === Lr,
      cK = rr => !(!rr || "object" != typeof rr) && "NotReadableError" === ("name" in rr ? String(rr.name) : "");
    let lK;
    const fK = rr => {
        throw Ns(xK, `Native gzip produced invalid output: ${rr}`)
      },
      uK = (HK = Xt((function*(rr, Lr) {
        18 > rr.size && fK("too-short");
        const tr = new Uint8Array(yield rr.slice(0, 10).arrayBuffer());
        jK(tr) && 8 === tr[2] || fK("invalid-header");
        const pr = new DataView(yield rr.slice(rr.size - 8).arrayBuffer());
        pr.getUint32(0, !0) !== (rr => {
          const Lr = (() => {
            if (lK) return lK;
            lK = [];
            for (let rr = 0; 256 > rr; rr++) {
              let Lr = rr;
              for (let rr = 0; 8 > rr; rr++) Lr = 1 & Lr ? 3988292384 ^ Lr >>> 1 : Lr >>> 1;
              lK[rr] = Lr >>> 0
            }
            return lK
          })();
          let tr = 4294967295;
          for (let pr = 0; rr.length > pr; pr++) tr = Lr[255 & (tr ^ rr[pr])] ^ tr >>> 8;
          return (4294967295 ^ tr) >>> 0
        })(Lr) && fK("invalid-crc");
        const sr = Lr.length >>> 0;
        pr.getUint32(4, !0) !== sr && fK("invalid-size")
      })), function(rr, Lr) {
        return HK.apply(this, arguments)
      });
    var HK;

    function EK() {
      return EK = Xt((function*(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          tr = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Lr = (new TextEncoder).encode(rr),
            tr = new globalThis.CompressionStream("gzip"),
            sr = tr.writable.getWriter(),
            Kr = sr.write(Lr).then((() => sr.close())).catch((pr = Xt((function*(rr) {
              try {
                yield sr.abort(rr)
              } catch (rr) {}
              throw rr
            })), function(rr) {
              return pr.apply(this, arguments)
            })),
            Cr = new Response(tr.readable).blob(),
            [br] = yield Promise.all([Cr, Kr]);
          return yield uK(br, Lr), br
        } catch (rr) {
          if (null == tr ? void 0 : tr.rethrow) throw rr;
          return Lr && console.error("Failed to gzip compress data", rr), null
        }
        var pr
      })), EK.apply(this, arguments)
    }

    function YK(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if ({}.hasOwnProperty.call(rr, pr)) {
            if (Lr.includes(pr)) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; Kr.length > pr; pr++) Lr.includes(tr = Kr[pr]) || {}.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }
    const FK = "[redacted]",
      iK = /^[A-Za-z0-9+/\n\r]+=*$/,
      nK = /^[A-Za-z0-9_-]+={0,2}$/,
      DK = /[-_]/,
      TK = /^data:[^,\s]*;base64,/i,
      JK = /^[A-Za-z0-9+/_-]+={0,2}$/,
      WK = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      PK = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      oK = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      OK = /[\s<>"]/,
      AK = new RegExp(oK.source, "i"),
      dK = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      IK = new RegExp(`^${dK.source}`, "i"),
      XK = new RegExp(dK.source, "gi"),
      MK = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      hK = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      mK = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      GK = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      QK = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      VK = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      zK = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      UK = /\b\d(?:[ ./-]?\d){12,}\b/g,
      rC = /\d+/g,
      LC = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      tC = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function pC(rr) {
      return function(rr) {
        return PK.test(rr)
      }(rr) || MK.test(rr) || hK.test(rr)
    }

    function sC(rr) {
      return rr.split("&", 129).length > 128
    }

    function KC(rr, Lr, tr) {
      return pC(rr) || Lr.includes(";") && function(rr) {
        return rr.split(";").some((rr => pC(rr.split("=", 1)[0])))
      }(Lr) ? FK : AK.test(Lr) ? tr ? NC(Lr, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : FK : Lr
    }

    function CC(rr, Lr) {
      const tr = new URLSearchParams;
      let pr = !1,
        sr = !1;
      for (const [Kr, Cr] of new URLSearchParams(rr)) {
        const rr = yC(Kr),
          br = yC(Cr);
        pr || (pr = rr !== Kr || br !== Cr);
        const kr = KC(rr, br, Lr);
        pr || (pr = kr !== br), sr = pC(rr) || kr !== br, tr.append(rr, kr)
      }
      return {
        changed: pr,
        lastFieldSensitive: sr,
        serialized: tr.toString()
      }
    }

    function bC(rr, Lr) {
      if (!rr.includes("=")) return {
        value: kC(rr, Lr),
        lastFieldSensitive: !1
      };
      const tr = CC(rr, Lr);
      return {
        value: tr.changed ? tr.serialized : rr,
        lastFieldSensitive: tr.lastFieldSensitive
      }
    }

    function kC(rr, Lr) {
      return Lr ? NC(rr, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : AK.test(rr) ? FK : rr
    }

    function SC(rr, Lr, tr) {
      return "#" === rr ? !Lr.fragment && (Lr.fragment = !0) : "?" === rr && (Lr.fragment ? "=" !== tr && !Lr.fragmentQuery && (Lr.fragmentQuery = !0) : !Lr.query && (Lr.query = !0))
    }

    function RC(rr, Lr) {
      var tr;
      if (rr.length > 8192 && IK.test(rr)) return FK;
      const {
        address: pr,
        suffix: sr
      } = Lr.stripPunctuation ? function(rr) {
        let Lr = rr.length;
        for (; Lr > 0 && ".,;:!?)]}'".includes(rr[Lr - 1]);) Lr--;
        return {
          address: rr.slice(0, Lr),
          suffix: rr.slice(Lr)
        }
      }(rr) : {
        address: rr,
        suffix: ""
      };
      let Kr;
      try {
        Kr = new URL(pr)
      } catch (rr) {
        return FK + sr
      }
      const Cr = Kr.search.slice(1),
        br = "" !== Kr.hash,
        kr = function(rr) {
          const Lr = rr.slice(1),
            tr = Lr.indexOf("?");
          return 0 > tr ? {
            head: Lr,
            tail: null
          } : {
            head: Lr.slice(0, tr),
            tail: Lr.slice(tr + 1)
          }
        }(Kr.hash);
      if (sC(Cr) || sC(kr.head) || sC(null !== (tr = kr.tail) && void 0 !== tr ? tr : "")) return FK + sr;
      let Sr = !1;
      (Kr.username || Kr.password) && (Kr.username = FK, Kr.password = "", Sr = !0);
      const Rr = CC(Cr, Lr.allowNestedUrls);
      Rr.changed && (Kr.search = Rr.serialized, Sr = !0);
      const Nr = bC(kr.head, Lr.allowNestedUrls),
        yr = null === kr.tail ? null : (qr = kr.tail, Nr.lastFieldSensitive ? {
          value: "" === qr ? "" : FK,
          lastFieldSensitive: !0
        } : bC(qr, Lr.allowNestedUrls));
      var qr;
      const Br = null === yr ? Nr.value : `${Nr.value}?${yr.value}`;
      Br !== Kr.hash.slice(1) && (Kr.hash = Br, Sr = !0);
      const ar = br ? null != yr ? yr : Nr : Rr;
      return (Sr ? yC(Kr.toString()) : pr) + (ar.lastFieldSensitive ? "" : sr)
    }

    function NC(rr, Lr) {
      return rr.replace(oK, (tr => function(rr, Lr) {
        const tr = function(rr) {
          if (!rr.includes("://")) return [];
          const Lr = [...rr.matchAll(XK)].map((rr => rr.index)),
            tr = [],
            pr = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let sr = 0,
            Kr = !1,
            Cr = "";
          for (let br = 0; rr.length > br && Lr.length > sr; br++) {
            Lr[sr] === br && (br > 0 && "=" !== Cr && tr.push(br), sr++);
            const kr = rr[br];
            SC(kr, pr, Cr) ? (Cr = kr, Kr = !0) : Kr && "=&".includes(kr) && (Cr = kr)
          }
          return tr
        }(rr);
        if (0 === tr.length) return RC(rr, Lr);
        let pr = "",
          sr = 0;
        for (const Kr of tr) pr += RC(rr.slice(sr, Kr), xs(xs({}, Lr), {}, {
          stripPunctuation: !1
        })), sr = Kr;
        return pr + RC(rr.slice(sr), Lr)
      }(tr, xs(xs({}, Lr), {}, {
        stripPunctuation: Lr.stripPunctuation && tr.length !== rr.length
      }))))
    }

    function yC(rr) {
      return rr.replace(WK, FK)
    }

    function qC(rr) {
      let Lr = 0,
        tr = !1;
      for (let pr = rr.length - 1; pr >= 0; pr--) {
        let sr = rr.charCodeAt(pr) - 48;
        if (0 > sr || sr > 9) return !1;
        tr && (sr *= 2, sr > 9 && (sr -= 9)), Lr += sr, tr = !tr
      }
      return Lr % 10 == 0
    }

    function BC(rr) {
      const Lr = [];
      for (let Kr = rC.exec(rr); null !== Kr; Kr = rC.exec(rr)) Lr.push({
        digits: Kr[0],
        start: Kr.index,
        end: Kr.index + Kr[0].length
      });
      let tr = "",
        pr = 0,
        sr = 0;
      for (; Lr.length > sr;) {
        let Kr = "",
          Cr = -1;
        for (let rr = sr; Lr.length > rr && (Kr += Lr[rr].digits, 19 >= Kr.length); rr++) Kr.length >= 13 && qC(Kr) && (Cr = rr);
        0 > Cr ? sr++ : (tr += rr.slice(pr, Lr[sr].start) + FK, pr = Lr[Cr].end, sr = Cr + 1)
      }
      return tr + rr.slice(pr)
    }
    const aC = {}.propertyIsEnumerable;

    function eC(rr, Lr) {
      try {
        return wC(rr, Lr, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (rr) {
        return []
      }
    }

    function ZC(rr, Lr, tr, pr) {
      if (0 >= tr.remainingNodes) return {
        stringValue: ps
      };
      if (tr.remainingNodes--, it(rr)) return {
        boolValue: rr
      };
      if ("bigint" == typeof rr) return function(rr, Lr) {
        const tr = rr.toString(),
          pr = BigInt("9223372036854775808");
        return rr >= pr || -pr > rr ? (null == Lr || Lr.debug(`Attribute ${tr} is outside the int64 range; encoding it as a string`), {
          stringValue: tr
        }) : {
          intValue: tr
        }
      }(rr, Lr);
      if ("number" == typeof rr) {
        if (!Number.isFinite(rr)) return {
          stringValue: String(rr)
        };
        if (Number.isInteger(rr)) {
          if (Number.isSafeInteger(rr)) return {
            intValue: String(rr)
          };
          if (typeof BigInt > "u") return {
            stringValue: String(rr)
          };
          const tr = BigInt(rr).toString();
          return rr >= 0x8000000000000000 || -0x8000000000000000 > rr ? (null == Lr || Lr.debug(`Attribute ${tr} is outside the int64 range; encoding it as a string`), {
            stringValue: tr
          }) : {
            intValue: tr
          }
        }
        return {
          doubleValue: rr
        }
      }
      if ("string" == typeof rr) return {
        stringValue: Ks(rr)
      };
      if ("function" == typeof rr) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof rr) return {
        stringValue: String(rr)
      };
      if ("object" == typeof rr && null !== rr) {
        if (tr.ancestors.has(rr)) return {
          stringValue: "[Circular]"
        };
        if (pr >= 20) return {
          stringValue: ps
        };
        if (rr instanceof Date) {
          const Lr = rr.getTime(),
            tr = Number.isFinite(Lr) ? rr.toISOString() : String(rr);
          return {
            stringValue: "string" == typeof tr ? Ks(tr) : String(tr)
          }
        }
        tr.ancestors.add(rr);
        try {
          try {
            const sr = rr.toJSON;
            if ("function" == typeof sr) return ZC(sr.call(rr), Lr, tr, pr + 1)
          } catch (rr) {}
          return xt(rr) ? {
            arrayValue: {
              values: vC(rr, Lr, tr, pr + 1)
            }
          } : {
            kvlistValue: {
              values: wC(rr, Lr, tr, pr + 1)
            }
          }
        } finally {
          tr.ancestors.delete(rr)
        }
      }
      return {
        stringValue: Ks(String(rr))
      }
    }

    function vC(rr, Lr, tr, pr) {
      const sr = [],
        Kr = Math.min(rr.length, 1e3);
      let Cr = 0;
      for (; Kr > Cr && tr.remainingNodes > 0; Cr++) try {
        const Kr = Cr in rr ? rr[Cr] : void 0;
        if (Et(Kr)) continue;
        sr.push(ZC(Kr, Lr, tr, pr))
      } catch (rr) {
        sr.push({
          stringValue: ss
        })
      }
      return rr.length > Cr && sr.push({
        stringValue: ps
      }), sr
    }

    function wC(rr, Lr, tr, pr) {
      const sr = [];
      for (const Kr in rr)
        if (aC.call(rr, Kr)) {
          if (!Kr) {
            null == Lr || Lr.debug("Dropping an attribute with an empty key");
            continue
          }
          if (sr.length >= 1e3 || 0 >= tr.remainingNodes) {
            null == Lr || Lr.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const Cr = rr[Kr];
            if (Ht(Cr) || lt(Cr)) continue;
            sr.push({
              key: Ks(Kr),
              value: ZC(Cr, Lr, tr, pr)
            })
          } catch (rr) {
            sr.push({
              key: Ks(Kr),
              value: {
                stringValue: ss
              }
            })
          }
        } return sr
    }

    function xC(rr, Lr, tr) {
      return xs(xs(xs(xs({}, Cs({}, rr.resourceAttributes)), {}, {
        "service.name": rr.serviceName || "unknown_service"
      }, rr.environment && {
        "deployment.environment": rr.environment
      }), rr.serviceVersion && {
        "service.version": rr.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Lr,
        "telemetry.sdk.version": tr
      })
    }
    const jC = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function gC(rr, Lr) {
      const tr = Cs({}, rr),
        pr = {};
      for (const sr of jC)({}).hasOwnProperty.call(tr, sr) && (pr[sr] = tr[sr], delete tr[sr]);
      return [...eC(tr, Lr), ...eC(pr, Lr)]
    }
    const cC = {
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
      lC = {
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
      fC = lC.info;

    function uC(rr) {
      try {
        return Ks(String(rr))
      } catch (rr) {
        return ss
      }
    }

    function HC(rr, Lr, tr, pr) {
      const sr = rr.level || "info",
        {
          text: Kr,
          number: Cr
        } = lC[sr] || fC,
        br = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(rr) + "000000"
        }(Yt(pr) ? pr : void 0),
        kr = {};
      Lr.distinctId && (kr.posthogDistinctId = Lr.distinctId), Lr.sessionId && (kr.sessionId = Lr.sessionId), Lr.windowId && (kr["window.id"] = Lr.windowId), Et(Lr.sessionStartTimestamp) || (kr.sessionStartTimestamp = String(Lr.sessionStartTimestamp)), Et(Lr.lastActivityTimestamp) || (kr.lastActivityTimestamp = String(Lr.lastActivityTimestamp)), Lr.currentUrl && (kr["url.full"] = Lr.currentUrl), Lr.screenName && (kr["screen.name"] = Lr.screenName), Lr.appState && (kr["app.state"] = Lr.appState), Lr.activeFeatureFlags && Lr.activeFeatureFlags.length > 0 && (kr.feature_flags = Lr.activeFeatureFlags);
      const Sr = xs({}, kr),
        Rr = rr.attributes;
      if (Rr) {
        let rr = [];
        try {
          rr = Object.keys(Rr)
        } catch (Lr) {
          rr = []
        }
        for (const tr of rr) {
          let rr;
          try {
            rr = Rr[tr]
          } catch (Lr) {
            rr = ss
          }
          Object.defineProperty(Sr, tr, {
            value: rr,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Nr = {
        timeUnixNano: br,
        observedTimeUnixNano: br,
        severityNumber: Cr,
        severityText: Kr,
        body: {
          stringValue: uC(rr.body)
        },
        attributes: eC(Sr, tr)
      };
      return rr.trace_id && (Nr.traceId = rr.trace_id), rr.span_id && (Nr.spanId = rr.span_id), lt(rr.trace_flags) || (Nr.flags = rr.trace_flags), Nr
    }

    function EC(rr, Lr, tr) {
      return xC(rr, Lr, tr)
    }

    function YC(rr, Lr, tr, pr) {
      return {
        resourceLogs: [{
          resource: {
            attributes: gC(Lr)
          },
          scopeLogs: [{
            scope: {
              name: tr,
              version: pr
            },
            logRecords: rr
          }]
        }]
      }
    }
    var FC = class {
      constructor(rr) {
        this._onFire = rr, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(rr) {
        this.clear(), this._firesAt = Date.now() + rr, this._timer = Bs((() => {
          this._timer = void 0, this._onFire()
        }), rr)
      }
      armNoEarlierThan(rr) {
        this._timer && Date.now() + rr <= this._firesAt || this.arm(rr)
      }
      clear() {
        this._timer && (clearTimeout(this._timer), this._timer = void 0)
      }
    };

    function iC() {
      return .75 + .5 * Math.random()
    }

    function nC(rr, Lr, tr, pr) {
      const sr = Math.min(Math.max(0, Lr - 1), 6),
        Kr = rr * Math.pow(2, sr);
      return Math.round((void 0 === pr ? Kr : Math.min(Kr, Math.max(pr, rr))) * tr)
    }
    var DC = class {
      constructor(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          Cr = arguments.length > 6 ? arguments[6] : void 0;
        var br;
        this._instance = rr, this._config = Lr, this._logger = tr, this._getContext = pr, this._onReady = sr, this._waitForStoragePersist = Kr, this._scopeName = Cr, this._flushTimer = new FC((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new ks, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Lr.maxBufferSize, this._maxQueueSize = Math.max(null !== (br = Lr.maxQueueSize) && void 0 !== br ? br : Lr.maxBufferSize, Lr.maxBufferSize), this._flushIntervalMs = Lr.flushIntervalMs, this._maxBatchRecordsPerPost = Lr.maxBatchRecordsPerPost, this._rateCapWindowMs = Lr.rateCapWindowMs, this._maxLogsPerInterval = Lr.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(kt.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(rr, Lr) {
        var tr;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == rr ? void 0 : rr.body)) return;
        const pr = this._runBeforeSend(rr);
        if (null === pr) return;
        if (!pr.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const sr = {
          record: HC(pr, null !== (tr = null == Lr ? void 0 : Lr.context) && void 0 !== tr ? tr : this._getContext(), this._logger, null == Lr ? void 0 : Lr.occurredAtMs)
        };
        this._onReady((() => this._enqueue(sr)))
      }
      _runBeforeSend(rr) {
        const Lr = this._config.beforeSend;
        if (!Lr) return rr;
        const tr = xt(Lr) ? Lr : [Lr];
        let pr = rr;
        for (const sr of tr) try {
          const rr = sr(pr);
          if (!rr) return this._logger.info("Log was rejected in beforeSend function"), null;
          pr = rr
        } catch (rr) {
          return this._logger.error("Error in beforeSend function for log:", rr), null
        }
        return pr
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const rr = Date.now(),
          Lr = rr - this._intervalWindowStart;
        return this._rateCapWindowMs > Lr && Lr >= 0 || (this._intervalWindowStart = rr, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var rr = this;
        return Xt((function*() {
          if (!rr._instance.isDisabled) return rr._flushPromise || (rr._flushPromise = rr._flushInner().finally((() => {
            rr._flushPromise = null
          }))), rr._flushPromise
        }))()
      }
      _flushInner() {
        var rr = this;
        return Xt((function*() {
          var Lr;
          rr._flushTimer.clear();
          let tr = null !== (Lr = rr._instance.getPersistedProperty(kt.LogsQueue)) && void 0 !== Lr ? Lr : [];
          if (0 === tr.length) return;
          const pr = tr.length;
          let sr = 0;
          for (; tr.length > 0 && pr > sr;) {
            var Kr, Cr;
            const Lr = rr._queueGeneration;
            rr._evictedSinceAdvance = 0;
            const pr = Math.min(tr.length, rr._maxBatchRecordsPerPost),
              br = tr.slice(0, pr),
              kr = YC(br.map((rr => rr.record)), rr._buildResourceAttributes(), null !== (Kr = rr._scopeName) && void 0 !== Kr ? Kr : rr._instance.getLibraryId(), rr._instance.getLibraryVersion()),
              Sr = yield rr._instance._sendLogsBatch(kr);
            if (rr._queueGeneration !== Lr) return;
            if ("too-large" === Sr.kind && br.length > 1) rr._maxBatchRecordsPerPost = Math.max(1, Math.floor(br.length / 2)), rr._logger.warn(`Logs batch of size ${br.length} was too large for the ingestion endpoint, reducing batch size to ${rr._maxBatchRecordsPerPost}`);
            else {
              if (rr._retryAfter.record(Sr), rr._flushTimer.pending && rr._flushTimer.arm(Math.max(rr._flushIntervalMs, rr._retryAfter.remainingMs())), "retry-later" === Sr.kind) throw Sr.error;
              if ("too-large" === Sr.kind ? rr._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === Sr.kind && rr._config.maxBatchRecordsPerPost > rr._maxBatchRecordsPerPost && (rr._maxBatchRecordsPerPost = Math.min(rr._config.maxBatchRecordsPerPost, rr._maxBatchRecordsPerPost + 1)), yield rr._persistQueueAdvance(br.length), tr = null !== (Cr = rr._instance.getPersistedProperty(kt.LogsQueue)) && void 0 !== Cr ? Cr : [], sr += br.length, "fatal" === Sr.kind) throw Sr.error
            }
          }
        }))()
      }
      _persistQueueAdvance(rr) {
        var Lr = this;
        return Xt((function*() {
          var tr;
          const pr = Math.max(0, rr - Lr._evictedSinceAdvance),
            sr = null !== (tr = Lr._instance.getPersistedProperty(kt.LogsQueue)) && void 0 !== tr ? tr : [];
          Lr._instance.setPersistedProperty(kt.LogsQueue, sr.slice(pr)), yield Lr._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return EC(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(rr) {
        var Lr;
        if (this._instance.optedOut) return;
        const tr = null !== (Lr = this._instance.getPersistedProperty(kt.LogsQueue)) && void 0 !== Lr ? Lr : [];
        this._maxQueueSize > tr.length || (tr.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), tr.push(rr), this._instance.setPersistedProperty(kt.LogsQueue, tr), this._maxBufferSize > tr.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(nC(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const rr = this._instance.getPersistedProperty(kt.LogsQueue);
        return !!rr && rr.length > 0
      }
      shutdown(rr) {
        var Lr = this;
        return Xt((function*() {
          Lr._flushTimer.clear();
          const tr = Lr.flush().catch((() => {}));
          void 0 !== rr ? yield as(tr, rr): yield tr
        }))()
      }
      flushWithTimeout(rr) {
        var Lr = this;
        return Xt((function*() {
          const tr = Lr.flush();
          yield as(tr, rr, (() => {
            tr.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (rr => {
          this._consecutiveFlushFailures++, this._flushJitter = iC(), this._logger.error("PostHog logs flush failed:", rr)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const TC = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function JC(rr) {
      return String(rr) + "000000"
    }

    function WC(rr, Lr, tr, pr) {
      let sr = "";
      return pr && (sr = Object.keys(pr).sort().map((rr => `${JSON.stringify(rr)}:${JSON.stringify(pr[rr])}`)).join(",")), `${rr}\0${Lr}\0${null!=tr?tr:""}\0${sr}`
    }
    var PC = class {
      constructor(rr, Lr, tr) {
        this._instance = rr, this._config = Lr, this._logger = tr, this._series = new Map, this._flushTimer = new FC((() => this.flush().catch((rr => {
          this._logger.error("Metrics flush failed:", rr)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new ks, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: rr,
          type: "count",
          value: Lr,
          unit: null == tr ? void 0 : tr.unit,
          attributes: null == tr ? void 0 : tr.attributes
        })
      }
      gauge(rr, Lr, tr) {
        this._capture({
          name: rr,
          type: "gauge",
          value: Lr,
          unit: null == tr ? void 0 : tr.unit,
          attributes: null == tr ? void 0 : tr.attributes
        })
      }
      histogram(rr, Lr, tr) {
        this._capture({
          name: rr,
          type: "histogram",
          value: Lr,
          unit: null == tr ? void 0 : tr.unit,
          attributes: null == tr ? void 0 : tr.attributes
        })
      }
      flush() {
        var rr = this;
        const Lr = this._flushPromise,
          tr = function() {
            var tr = Xt((function*() {
              Lr && (yield Lr.catch((() => {}))), yield rr._doFlush()
            }));
            return function() {
              return tr.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === tr && (this._flushPromise = null)
          }));
        return this._flushPromise = tr, tr
      }
      drainWindow() {
        if (0 === this._series.size) return null;
        const rr = this._series;
        return this._series = new Map, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._buildPayload(rr)
      }
      reset() {
        this._generation++, this._retryAfter.reset(), this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._flushTimer.clear(), this._series = new Map, this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set
      }
      _capture(rr) {
        if (this._instance.isDisabled || this._instance.optedOut) return;
        const Lr = this._runBeforeSend(rr);
        if (null === Lr) return;
        if (!Lr.name || "string" != typeof Lr.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Lr.value || !Number.isFinite(Lr.value)) return void this._logger.warn(`Dropping metric '${Lr.name}': value must be a finite number`);
        if ("count" === Lr.type && 0 > Lr.value) return void this._logger.warn(`Dropping count '${Lr.name}': counters are monotonic, value must be >= 0`);
        let tr, pr;
        try {
          tr = Lr.attributes ? xs({}, Lr.attributes) : void 0, pr = WC(Lr.type, Lr.name, Lr.unit, tr)
        } catch (rr) {
          return void this._logger.warn(`Dropping metric '${Lr.name}': attributes could not be serialized`, rr)
        }
        let sr = this._series.get(pr);
        if (!sr) {
          if (!this._admitNewSeries()) return;
          sr = {
            name: Lr.name,
            type: Lr.type,
            unit: Lr.unit,
            attributes: tr,
            windowStartMs: Date.now()
          }, this._series.set(pr, sr)
        }
        const Kr = this._typeByName.get(Lr.name);
        void 0 === Kr ? this._typeByName.set(Lr.name, Lr.type) : Kr === Lr.type || this._typeCollisionWarned.has(Lr.name) || (this._typeCollisionWarned.add(Lr.name), this._logger.warn(`Metric name '${Lr.name}' is already used as a ${Kr}; recording it as a ${Lr.type} too will blend both series in charts. Use a distinct name.`)), this._fold(sr, Lr.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(rr, Lr) {
        switch (rr.type) {
          case "count":
            var tr;
            rr.total = (null !== (tr = rr.total) && void 0 !== tr ? tr : 0) + Lr;
            break;
          case "gauge":
            rr.last = Lr;
            break;
          case "histogram": {
            rr.hist || (rr.hist = {
              count: 0,
              sum: 0,
              min: Lr,
              max: Lr,
              bucketCounts: new Array(TC.length + 1).fill(0)
            });
            const tr = rr.hist;
            tr.count += 1, tr.sum += Lr, tr.min = Math.min(tr.min, Lr), tr.max = Math.max(tr.max, Lr), tr.bucketCounts[function(rr, Lr) {
              for (let tr = 0; Lr.length > tr; tr++)
                if (Lr[tr] >= rr) return tr;
              return Lr.length
            }(Lr, TC)] += 1;
            break
          }
        }
      }
      _runBeforeSend(rr) {
        const Lr = this._config.beforeSend;
        if (!Lr) return rr;
        const tr = xt(Lr) ? Lr : [Lr];
        let pr = rr;
        for (const sr of tr) try {
          const rr = sr(pr);
          if (!rr) return this._logger.info("Metric was rejected in beforeSend function"), null;
          pr = rr
        } catch (rr) {
          return this._logger.error("Error in beforeSend function for metric:", rr), null
        }
        return pr
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(nC(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var rr = this;
        return Xt((function*() {
          if (rr._flushTimer.clear(), 0 === rr._series.size) return;
          const Lr = rr._series;
          rr._series = new Map, rr._seriesCapWarned = !1, rr._typeByName = new Map, rr._typeCollisionWarned = new Set;
          const tr = rr._generation,
            pr = yield rr._instance._sendMetricsBatch(rr._buildPayload(Lr));
          if (tr === rr._generation) switch (rr._retryAfter.record(pr), "retry-later" === pr.kind ? (rr._consecutiveFlushFailures++, rr._flushJitter = iC()) : (rr._consecutiveFlushFailures = 0, rr._flushJitter = 1), rr._flushTimer.pending && rr._flushTimer.arm(rr._nextFlushDelay()), pr.kind) {
            case "ok":
              return;
            case "retry-later":
              return rr._mergeWindowBack(Lr), void rr._flushTimer.armNoEarlierThan(rr._nextFlushDelay());
            case "too-large":
              return void rr._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void rr._logger.error("Failed to send metrics batch:", pr.error)
          }
        }))()
      }
      _buildPayload(rr) {
        return Lr = this._buildMetrics(rr), tr = function(rr, Lr, tr) {
          return xC(rr, Lr, tr)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), pr = this._instance.getLibraryId(), sr = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: gC(tr)
            },
            scopeMetrics: [{
              scope: {
                name: pr,
                version: sr
              },
              metrics: Lr
            }]
          }]
        };
        var Lr, tr, pr, sr
      }
      _buildMetrics(rr) {
        const Lr = JC(Date.now()),
          tr = new Map;
        for (const Cr of rr.values()) {
          var pr;
          const rr = WC(Cr.type, Cr.name, Cr.unit, void 0);
          let br = tr.get(rr);
          br || (br = xs({
            name: Cr.name
          }, Cr.unit && {
            unit: Cr.unit
          }), "count" === Cr.type ? br.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === Cr.type ? br.gauge = {
            dataPoints: []
          } : br.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, tr.set(rr, br));
          const kr = eC(null !== (pr = Cr.attributes) && void 0 !== pr ? pr : {}, this._logger),
            Sr = JC(Cr.windowStartMs);
          if ("count" === Cr.type) {
            var sr;
            const rr = {
              attributes: kr,
              startTimeUnixNano: Sr,
              timeUnixNano: Lr,
              asDouble: null !== (sr = Cr.total) && void 0 !== sr ? sr : 0
            };
            br.sum.dataPoints.push(rr)
          } else if ("gauge" === Cr.type) {
            var Kr;
            const rr = {
              attributes: kr,
              timeUnixNano: Lr,
              asDouble: null !== (Kr = Cr.last) && void 0 !== Kr ? Kr : 0
            };
            br.gauge.dataPoints.push(rr)
          } else Cr.hist && br.histogram.dataPoints.push({
            attributes: kr,
            startTimeUnixNano: Sr,
            timeUnixNano: Lr,
            count: Cr.hist.count,
            sum: Cr.hist.sum,
            min: Cr.hist.min,
            max: Cr.hist.max,
            bucketCounts: Cr.hist.bucketCounts,
            explicitBounds: TC
          })
        }
        return Array.from(tr.values())
      }
      _mergeWindowBack(rr) {
        for (const [pr, sr] of rr) {
          const rr = this._series.get(pr);
          if (rr) switch (rr.windowStartMs = Math.min(rr.windowStartMs, sr.windowStartMs), rr.type) {
            case "count":
              var Lr, tr;
              rr.total = (null !== (Lr = rr.total) && void 0 !== Lr ? Lr : 0) + (null !== (tr = sr.total) && void 0 !== tr ? tr : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (sr.hist)
                if (rr.hist) {
                  rr.hist.count += sr.hist.count, rr.hist.sum += sr.hist.sum, rr.hist.min = Math.min(rr.hist.min, sr.hist.min), rr.hist.max = Math.max(rr.hist.max, sr.hist.max);
                  for (let Lr = 0; rr.hist.bucketCounts.length > Lr; Lr++) rr.hist.bucketCounts[Lr] += sr.hist.bucketCounts[Lr]
                } else rr.hist = sr.hist
          } else this._admitNewSeries() && this._series.set(pr, sr)
        }
      }
    };
    const oC = function(rr) {
        let {
          debugEnabled: Lr
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tr = {
          _log(tr) {
            let pr;
            try {
              pr = typeof window > "u" ? void 0 : window
            } catch (rr) {
              return
            }
            for (var Kr = arguments.length, Cr = new Array(Kr > 1 ? Kr - 1 : 0), br = 1; br < Kr; br++) Cr[br - 1] = arguments[br];
            pr && (sr.DEBUG || pr.POSTHOG_DEBUG || Lr) && !lt(pr.console) && pr.console && ("__rrweb_original__" in pr.console[tr] ? pr.console[tr].__rrweb_original__ : pr.console[tr])(rr, ...Cr)
          },
          debug() {
            for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
            tr._log("debug", ...Lr)
          },
          info() {
            for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
            tr._log("log", ...Lr)
          },
          warn() {
            for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
            tr._log("warn", ...Lr)
          },
          error() {
            for (var rr = arguments.length, Lr = new Array(rr), pr = 0; pr < rr; pr++) Lr[pr] = arguments[pr];
            tr._log("error", ...Lr)
          },
          critical() {
            for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
            console.error(rr, ...tr)
          },
          uninitializedWarning(rr) {
            tr.error(`You must initialize PostHog before calling ${rr}`)
          },
          createLogger: (Lr, tr) => oC(`${rr} ${Lr}`, tr)
        };
        return tr
      },
      OC = oC("[PostHog.js]"),
      AC = OC.createLogger;

    function dC(rr, Lr) {
      xt(rr) && rr.forEach(Lr)
    }

    function IC(rr, Lr) {
      if (!Et(rr))
        if (xt(rr)) rr.forEach(Lr);
        else if ((rr => rr instanceof FormData)(rr)) rr.forEach(((rr, tr) => Lr(rr, tr)));
      else
        for (const tr in rr) vt.call(rr, tr) && Lr(rr[tr], tr)
    }
    const XC = function(rr) {
      for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
      for (const sr of tr)
        for (const Lr in sr) void 0 !== sr[Lr] && (rr[Lr] = sr[Lr]);
      return rr
    };

    function MC(rr) {
      const Lr = Object.keys(rr);
      let tr = Lr.length;
      const pr = new Array(tr);
      for (; tr--;) pr[tr] = [Lr[tr], rr[Lr[tr]]];
      return pr
    }
    const hC = function(rr) {
        return function() {
          try {
            for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
            return rr.apply(this, tr)
          } catch (rr) {
            OC.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), OC.critical(rr)
          }
        }
      },
      mC = function(rr) {
        const Lr = {};
        return IC(rr, (function(rr, tr) {
          (ft(rr) && rr.length > 0 || Yt(rr)) && (Lr[tr] = rr)
        })), Lr
      };

    function GC(rr) {
      const Lr = xs({}, rr);
      for (const tr of ["name", "message", "stack", "cause", "errors"]) try {
        tr in rr && (Lr[tr] = rr[tr])
      } catch (rr) {}
      return Lr
    }
    const QC = ["herokuapp.com", "vercel.app", "netlify.app"];

    function VC(rr) {
      const Lr = null == rr ? void 0 : rr.hostname;
      if (!ft(Lr)) return !1;
      const tr = Lr.split(".").slice(-2).join(".");
      for (const pr of QC)
        if (tr === pr) return !1;
      return !0
    }

    function zC(rr, Lr, tr, pr) {
      const {
        capture: sr = !1,
        passive: Kr = !0
      } = null != pr ? pr : {};
      null == rr || rr.addEventListener(Lr, tr, {
        capture: sr,
        passive: Kr
      })
    }

    function UC(rr) {
      return "ph_toolbar_internal" === rr.name
    }
    const rb = rr => {
      if (UL) {
        try {
          const Lr = rr + "=",
            tr = UL.cookie.split(";").filter((rr => rr.length));
          for (let rr = 0; tr.length > rr; rr++) {
            let pr = tr[rr];
            for (;
              " " == pr.charAt(0);) pr = pr.substring(1, pr.length);
            if (0 === pr.indexOf(Lr)) return decodeURIComponent(pr.substring(Lr.length, pr.length))
          }
        } catch (rr) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(rr) {
      return 0 > rr ? Math.ceil(rr) : Math.floor(rr)
    }), Number.isInteger || (Number.isInteger = function(rr) {
      return Yt(rr) && isFinite(rr) && Math.floor(rr) === rr
    });
    var Lb = class rr {
        constructor(rr) {
          if (this.bytes = rr, 16 !== rr.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Lr, tr, pr, sr) {
          if (!Number.isInteger(Lr) || !Number.isInteger(tr) || !Number.isInteger(pr) || !Number.isInteger(sr) || 0 > Lr || 0 > tr || 0 > pr || 0 > sr || Lr > 0xffffffffffff || tr > 4095 || pr > 1073741823 || sr > 4294967295) throw new RangeError("invalid field value");
          const Kr = new Uint8Array(16);
          return Kr[0] = Lr / Math.pow(2, 40), Kr[1] = Lr / Math.pow(2, 32), Kr[2] = Lr / Math.pow(2, 24), Kr[3] = Lr / Math.pow(2, 16), Kr[4] = Lr / 256, Kr[5] = Lr, Kr[6] = 112 | tr >>> 8, Kr[7] = tr, Kr[8] = 128 | pr >>> 24, Kr[9] = pr >>> 16, Kr[10] = pr >>> 8, Kr[11] = pr, Kr[12] = sr >>> 24, Kr[13] = sr >>> 16, Kr[14] = sr >>> 8, Kr[15] = sr, new rr(Kr)
        }
        toString() {
          let rr = "";
          for (let Lr = 0; this.bytes.length > Lr; Lr++) rr = rr + (this.bytes[Lr] >>> 4).toString(16) + (15 & this.bytes[Lr]).toString(16), 3 !== Lr && 5 !== Lr && 7 !== Lr && 9 !== Lr || (rr += "-");
          if (36 !== rr.length) throw new Error("Invalid UUIDv7 was generated");
          return rr
        }
        clone() {
          return new rr(this.bytes.slice(0))
        }
        equals(rr) {
          return 0 === this.compareTo(rr)
        }
        compareTo(rr) {
          for (let Lr = 0; 16 > Lr; Lr++) {
            const tr = this.bytes[Lr] - rr.bytes[Lr];
            if (0 !== tr) return Math.sign(tr)
          }
          return 0
        }
      },
      tb = class {
        generate() {
          const rr = this.generateOrAbort();
          if (!lt(rr)) return rr;
          {
            this._timestamp = 0;
            const rr = this.generateOrAbort();
            if (lt(rr)) throw new Error("Could not generate UUID after timestamp reset");
            return rr
          }
        }
        generateOrAbort() {
          const rr = (() => {
            const rr = Date.now();
            return Yt(rr) && isFinite(rr) ? Math.min(Math.max(Math.floor(rr), 0), 0xffffffffffff) : 0
          })();
          if (rr > this._timestamp) this._timestamp = rr, this._resetCounter();
          else {
            if (this._timestamp >= rr + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Lb.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new sb
        }
      };
    let pb = rr => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Lr = 0; rr.length > Lr; Lr++) rr[Lr] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return rr
    };
    QL && !lt(QL.crypto) && crypto.getRandomValues && (pb = rr => crypto.getRandomValues(rr));
    var sb = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (pb(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let Kb;
    const Cb = () => bb().toString(),
      bb = () => (Kb || (Kb = new tb)).generate();
    let kb = "";
    const Sb = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let Rb = null;
    const Nb = {
      _is_supported() {
        if (!Ht(Rb)) return Rb;
        if (Rb = !1, UL) try {
          const rr = `__ph_cookie_support_${Cb()}`;
          Nb._set(rr, "xyz"), Rb = '"xyz"' === rb(rr), Nb._remove(rr)
        } catch (pr) {
          Rb = !1
        }
        return Rb
      },
      _error(rr) {
        OC.error("cookieStore error: " + rr)
      },
      _get: rb,
      _parse(rr) {
        let Lr;
        try {
          Lr = JSON.parse(Nb._get(rr)) || {}
        } catch (rr) {}
        return Lr
      },
      _set(rr, Lr, tr, pr, sr) {
        if (!UL) return !1;
        try {
          let Kr = "",
            Cr = "";
          const br = function(rr, Lr) {
            if (Lr) {
              let Lr = function(rr) {
                let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UL;
                if (kb) return kb;
                if (!Lr) return "";
                if (["localhost", "127.0.0.1"].includes(rr)) return "";
                const tr = rr.split(".");
                let pr = Math.min(tr.length, 8);
                const sr = "dmn_chk_" + Cb();
                for (; !kb && pr--;) {
                  const rr = tr.slice(pr).join("."),
                    Kr = sr + "=1;domain=." + rr + ";path=/";
                  Lr.cookie = Kr + ";max-age=3", Lr.cookie.includes(sr) && (Lr.cookie = Kr + ";max-age=0", kb = rr)
                }
                return kb
              }(rr);
              if (!Lr) {
                const tr = (rr => {
                  const Lr = rr.match(Sb);
                  return Lr ? Lr[0] : ""
                })(rr);
                tr !== Lr && OC.info("Warning: cookie subdomain discovery mismatch", tr, Lr), Lr = tr
              }
              return Lr ? "; domain=." + Lr : ""
            }
            return ""
          }(UL.location.hostname, pr);
          if (tr) {
            const rr = new Date;
            rr.setTime(rr.getTime() + 864e5 * tr), Kr = "; expires=" + rr.toUTCString()
          }
          sr && (Cr = "; secure");
          const kr = rr + "=" + encodeURIComponent(JSON.stringify(Lr)) + Kr + "; SameSite=Lax; path=/" + br + Cr;
          return kr.length > 3686.4 && OC.warn("cookieStore warning: large cookie, len=" + kr.length), UL.cookie = kr, !0
        } catch (rr) {
          return !1
        }
      },
      _remove(rr, Lr) {
        if ((null == UL ? void 0 : UL.cookie) && (!Lr || !Ht(rb(rr)))) try {
          Nb._set(rr, "", -1, Lr)
        } catch (rr) {
          return
        }
      }
    };
    let yb = null;
    const qb = {
        _is_supported() {
          if (!Ht(yb)) return yb;
          let rr = !0;
          if (lt(QL)) rr = !1;
          else try {
            const Lr = "__mplssupport__";
            qb._set(Lr, "xyz"), '"xyz"' !== qb._get(Lr) && (rr = !1), qb._remove(Lr)
          } catch (sr) {
            rr = !1
          }
          return rr || OC.error("localStorage unsupported; falling back to cookie store"), yb = rr, rr
        },
        _error(rr) {
          OC.error("localStorage error: " + rr)
        },
        _get(rr) {
          try {
            return null == QL ? void 0 : QL.localStorage.getItem(rr)
          } catch (rr) {
            qb._error(rr)
          }
          return null
        },
        _parse(rr) {
          try {
            return JSON.parse(qb._get(rr)) || {}
          } catch (rr) {}
          return null
        },
        _set(rr, Lr) {
          try {
            return null == QL || QL.localStorage.setItem(rr, JSON.stringify(Lr)), !0
          } catch (rr) {
            qb._error(rr)
          }
          return !1
        },
        _remove(rr) {
          try {
            null == QL || QL.localStorage.removeItem(rr)
          } catch (rr) {
            qb._error(rr)
          }
        }
      },
      Bb = [ar, br, qr, kr, vr, Nr, Rr, Sr, er],
      ab = [lr, cr, zr, Ur, lL, cL, Yr, vL],
      eb = rr => rr + "_cpm",
      Zb = ["__proto__", "constructor", "prototype"],
      vb = rr => {
        if (!gt(rr)) return {};
        const Lr = {};
        return Object.keys(rr).forEach((tr => {
          -1 === Zb.indexOf(tr) && (Lr[tr] = rr[tr])
        })), Lr
      },
      wb = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const tr = {};
        return [...ab, ...Lr].forEach((Lr => {
          const pr = rr[Lr];
          lt(pr) || Ht(pr) || "" === pr || (tr[Lr] = pr)
        })), tr
      },
      xb = rr => {
        let Lr = 5381,
          tr = 2166136261;
        for (let pr = 0; rr.length > pr; pr++) {
          const sr = rr.charCodeAt(pr);
          Lr = 33 * Lr ^ sr, tr = Math.imul(tr ^ sr, 16777619)
        }
        return rr.length.toString(36) + "." + (Lr >>> 0).toString(36) + "." + (tr >>> 0).toString(36)
      },
      jb = (rr, Lr) => ({
        p: Lr,
        f: xb(JSON.stringify(rr))
      }),
      gb = (rr, Lr) => {
        if (!Lr) return {
          properties: [],
          isValid: !1
        };
        try {
          const tr = Nb._parse(eb(rr)),
            pr = (null == tr ? void 0 : tr.f) === xb(Lr) && xt(tr.p);
          return {
            properties: pr ? tr.p : [],
            isValid: pr
          }
        } catch (rr) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      cb = (rr, Lr) => Lr + "|" + (Nb._get(eb(rr)) || ""),
      lb = {},
      fb = {
        _is_supported: () => !0,
        _error(rr) {
          OC.error("memoryStorage error: " + rr)
        },
        _get: rr => rr in lb ? lb[rr] : null,
        _parse: rr => rr in lb ? lb[rr] : null,
        _set: (rr, Lr) => (lb[rr] = Lr, !0),
        _remove(rr) {
          delete lb[rr]
        }
      };
    let ub = null;
    const Hb = {
      _is_supported() {
        if (!Ht(ub)) return ub;
        if (ub = !0, lt(QL)) ub = !1;
        else try {
          const rr = "__support__";
          Hb._set(rr, "xyz"), '"xyz"' !== Hb._get(rr) && (ub = !1), Hb._remove(rr)
        } catch (pr) {
          ub = !1
        }
        return ub
      },
      _error(rr) {
        OC.error("sessionStorage error: ", rr)
      },
      _get(rr) {
        try {
          return null == QL ? void 0 : QL.sessionStorage.getItem(rr)
        } catch (rr) {
          Hb._error(rr)
        }
        return null
      },
      _parse(rr) {
        try {
          return JSON.parse(Hb._get(rr)) || null
        } catch (rr) {}
        return null
      },
      _set(rr, Lr) {
        try {
          return null == QL || QL.sessionStorage.setItem(rr, JSON.stringify(Lr)), !0
        } catch (rr) {
          Hb._error(rr)
        }
        return !1
      },
      _remove(rr) {
        try {
          null == QL || QL.sessionStorage.removeItem(rr)
        } catch (rr) {
          Hb._error(rr)
        }
      }
    };
    var Eb = class {
      constructor(rr) {
        this._instance = rr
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
      optInOut(rr) {
        this.oa._set(this._storageKey, rr ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.oa._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: rr,
          opt_out_capturing_cookie_prefix: Lr,
          consent_persistence_name: tr
        } = this._instance.config;
        return tr || (Lr ? Lr + rr : "__ph_opt_in_out_" + rr)
      }
      get _storedConsent() {
        const rr = this.oa._get(this._storageKey);
        return At(rr) ? 1 : yt(dt, rr) ? 0 : -1
      }
      get oa() {
        const rr = this._config.opt_out_capturing_persistence_type,
          Lr = "localStorage" === rr ? qb : Nb,
          tr = Lr._is_supported() ? Lr : fb;
        if (!this._persistentStore || this._persistentStore !== tr) {
          this._persistentStore = tr;
          const Lr = "localStorage" === rr ? Nb : qb;
          Lr._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(At(Lr._get(this._storageKey))), Lr._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == zL ? void 0 : zL.doNotTrack, null == zL ? void 0 : zL.msDoNotTrack, bt.doNotTrack, null == zL ? void 0 : zL.globalPrivacyControl].some((rr => At(rr)))
      }
    };

    function Yb(rr, Lr) {
      var tr;
      const pr = null == rr || null === (tr = rr.config) || void 0 === tr ? void 0 : tr.get_current_url;
      if (!jt(pr)) return Lr;
      try {
        const rr = pr(Lr);
        return ft(rr) && rr ? rr : Lr
      } catch (rr) {
        return OC.error("Error in get_current_url, falling back to window.location.href", rr), Lr
      }
    }

    function Fb(rr) {
      var Lr;
      return rr instanceof Element && ("__POSTHOG_TOOLBAR__" === rr.id || !!(null === (Lr = rr.closest) || void 0 === Lr ? void 0 : Lr.call(rr, ".toolbar-global-fade-container")))
    }

    function ib(rr) {
      return !!rr && 1 === rr.nodeType
    }

    function nb(rr, Lr) {
      return !!rr && !!rr.tagName && rr.tagName.toLowerCase() === Lr.toLowerCase()
    }

    function Db(rr) {
      return !!rr && 3 === rr.nodeType
    }

    function Tb(rr) {
      return !!rr && 11 === rr.nodeType && ib(rr.host)
    }

    function Jb(rr) {
      return rr ? qt(rr).split(/\s+/) : []
    }

    function Wb(rr, Lr) {
      const tr = function(rr) {
        var Lr;
        const tr = null == QL || null === (Lr = QL.location) || void 0 === Lr ? void 0 : Lr.href;
        return lt(tr) ? void 0 : Yb(rr, tr)
      }(Lr);
      return !!(tr && rr && rr.some((rr => tr.match(rr))))
    }

    function Pb(rr) {
      let Lr = "";
      switch (typeof rr.className) {
        case "string":
          Lr = rr.className;
          break;
        case "object":
          Lr = (rr.className && "baseVal" in rr.className ? rr.className.baseVal : null) || rr.getAttribute("class") || "";
          break;
        default:
          Lr = ""
      }
      return Jb(Lr)
    }

    function ob(rr) {
      return Et(rr) ? null : qt(rr).split(/(\s+)/).filter((rr => ek(rr))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function Ob(rr) {
      let Lr = "";
      return bk(rr) && !kk(rr) && rr.childNodes && rr.childNodes.length && IC(rr.childNodes, (function(rr) {
        var tr;
        Db(rr) && rr.textContent && (Lr += null !== (tr = ob(rr.textContent)) && void 0 !== tr ? tr : "")
      })), qt(Lr)
    }

    function Ab(rr) {
      var Lr;
      return lt(rr.target) ? rr.srcElement || null : (null === (Lr = rr.target) || void 0 === Lr ? void 0 : Lr.shadowRoot) ? rr.composedPath()[0] || null : rr.target || null
    }
    const db = ["a", "button", "form", "input", "select", "textarea", "label"];

    function Ib(rr, Lr) {
      const tr = rr.matches || rr.matchesSelector || rr.msMatchesSelector || rr.mozMatchesSelector || rr.webkitMatchesSelector || rr.oMatchesSelector;
      try {
        return !!tr && tr.call(rr, Lr)
      } catch (rr) {
        return !1
      }
    }

    function Xb(rr, Lr) {
      if (lt(Lr)) return !0;
      for (const tr of rr)
        if (Lr.some((rr => Ib(tr, rr)))) return !0;
      return !1
    }

    function Mb(rr) {
      const Lr = rr.parentNode;
      return !(!Lr || !ib(Lr)) && Lr
    }
    const hb = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      mb = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      Gb = [...mb, "+", "-", "\u2212", "\u2013"],
      Qb = Gb.length + 10,
      Vb = ["button", "a", "input", "select", "textarea", "label"],
      zb = ["button", "link", "tab", "menuitem", "option"],
      Ub = (rr, Lr) => /[a-z0-9]/i.test(Lr) ? yt(Gb, Lr) ? new RegExp(`\\b${Lr}\\b`).test(rr) : rr.includes(Lr) : rr === Lr,
      rk = rr => yt(Vb, rr.tagName.toLowerCase()) || yt(zb, (rr.getAttribute("role") || "").toLowerCase());

    function Lk(rr) {
      let Lr = "",
        tr = "";
      const pr = rr => {
        ib(rr) && bk(rr) && !kk(rr) && (Lr += ` ${Ob(rr)}`, tr = tr || rr.getAttribute("aria-label") || "", IC(rr.childNodes, pr))
      };
      pr(rr), Lr = qt(Lr.replace(/\s+/g, " "));
      const sr = (ek(Lr) ? Lr : "").toLowerCase(),
        Kr = rr.getAttribute("aria-label") || (sr ? "" : tr);
      return {
        safeText: sr,
        ariaLabel: qt(Kr).toLowerCase()
      }
    }
    const tk = [".ph-no-rageclick", ".ph-no-capture"],
      pk = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function sk(rr, Lr) {
      if (!QL || Kk(rr)) return !1;
      let tr, pr, sr;
      var Kr, Cr;
      if (it(Lr) ? (tr = !!Lr && tk, pr = void 0, sr = !1) : (tr = null !== (Kr = null == Lr ? void 0 : Lr.css_selector_ignorelist) && void 0 !== Kr ? Kr : tk, pr = null == Lr ? void 0 : Lr.content_ignorelist, sr = null !== (Cr = null == Lr ? void 0 : Lr.ignore_text_selection) && void 0 !== Cr && Cr), !1 === tr) return !1;
      if (sr && function(rr) {
          return !(!rr || !ib(rr)) && (!!nb(rr, "textarea") || (nb(rr, "input") ? yt(pk, (rr.getAttribute("type") || "").toLowerCase()) : function(rr) {
            var Lr;
            if (rr.isContentEditable) return !0;
            const tr = null === (Lr = rr.getAttribute) || void 0 === Lr ? void 0 : Lr.call(rr, "contenteditable");
            return "true" === tr || "" === tr
          }(rr)))
        }(rr)) return !1;
      const {
        targetElementList: br
      } = Ck(rr, !1);
      return !(pr && function(rr, Lr) {
        let tr, {
          safeText: pr,
          ariaLabel: sr
        } = Lr;
        if (!0 === rr) tr = mb;
        else {
          if (!xt(rr)) return !1;
          if (rr.length > Qb) return OC.error(`[PostHog] content_ignorelist array cannot exceed ${Qb} items. Use css_selector_ignorelist for more complex matching.`), !1;
          tr = rr.map((rr => rr.toLowerCase()))
        }
        return tr.some((rr => Ub(pr, rr) || Ub(sr, rr)))
      }(pr, function(rr, Lr) {
        for (const tr of Lr)
          if (rk(tr)) return Lk(tr);
        for (const tr of Lr) {
          try {
            if ("pointer" !== (null == QL ? void 0 : QL.getComputedStyle(tr).getPropertyValue("cursor"))) break
          } catch (rr) {
            break
          }
          const Lr = Lk(tr);
          if (Lr.safeText || Lr.ariaLabel) return Lr
        }
        return Lk(rr)
      }(rr, br)) || Xb(br, tr))
    }
    const Kk = rr => !rr || nb(rr, "html") || !ib(rr),
      Ck = (rr, Lr) => {
        if (!QL || Kk(rr)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let tr = !1;
        const pr = [rr];
        let sr = rr;
        for (; sr.parentNode && !nb(sr, "body");) {
          if (Tb(sr.parentNode)) {
            pr.push(sr.parentNode.host), sr = sr.parentNode.host;
            continue
          }
          const Kr = Mb(sr);
          if (!Kr) break;
          if (Lr || db.indexOf(Kr.tagName.toLowerCase()) > -1) tr = !0;
          else try {
            const rr = QL.getComputedStyle(Kr);
            rr && "pointer" === rr.getPropertyValue("cursor") && (tr = !0)
          } catch (rr) {}
          pr.push(Kr), sr = Kr
        }
        return {
          parentIsUsefulElement: tr,
          targetElementList: pr
        }
      };

    function bk(rr) {
      const Lr = new Set;
      let tr = 0;
      for (let Kr = rr; Kr.parentNode && !nb(Kr, "body"); Kr = Kr.parentNode) {
        if (tr++ >= 1e3 || Lr.has(Kr)) return !1;
        Lr.add(Kr);
        const rr = Pb(Kr);
        if (yt(rr, "ph-sensitive") || yt(rr, "ph-no-capture")) return !1
      }
      if (yt(Pb(rr), "ph-include")) return !0;
      const pr = rr.type || "";
      if (ft(pr)) switch (pr.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const sr = rr.name || rr.id || "";
      return !ft(sr) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(sr.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function kk(rr) {
      return !!(nb(rr, "input") && !["button", "checkbox", "submit", "reset"].includes(rr.type) || nb(rr, "select") || nb(rr, "textarea") || "true" === rr.getAttribute("contenteditable"))
    }
    const Sk = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      Rk = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      Nk = [16, 15, 14, 13],
      yk = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      qk = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Bk = /[0-9A-Za-z_]/;

    function ak(rr) {
      let Lr = 0,
        tr = !1;
      for (let pr = rr.length - 1; pr >= 0; pr--) {
        let sr = rr.charCodeAt(pr) - 48;
        tr && (sr *= 2, sr > 9 && (sr -= 9)), Lr += sr, tr = !tr
      }
      return Lr % 10 == 0
    }

    function ek(rr) {
      let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (Et(rr)) return !1;
      if (ft(rr)) {
        if (rr = qt(rr), Lr ? Sk.test((rr || "").replace(/[- ]/g, "")) : function(rr) {
            let Lr;
            for (Rk.lastIndex = 0; Lr = Rk.exec(rr);) {
              const rr = Lr[2];
              if (!rr) continue;
              const tr = rr.replace(/[- ]/g, "");
              for (let Lr = 0; tr.length > Lr; Lr++)
                for (const rr of Nk) {
                  const pr = Lr + rr;
                  if (tr.length >= pr) {
                    const rr = tr.slice(Lr, pr);
                    if (Sk.test(rr) && ak(rr)) return !0
                  }
                }
            }
            return !1
          }(rr)) return !1;
        if (Lr ? yk.test(rr) : function(rr) {
            let Lr;
            for (qk.lastIndex = 0; Lr = qk.exec(rr);) {
              const rr = Lr[1],
                tr = Lr[3];
              if (!(rr && tr && Bk.test(rr) && Bk.test(tr))) return !0
            }
            return !1
          }(rr)) return !1
      }
      return !0
    }

    function Zk(rr) {
      let Lr = Ob(rr);
      return Lr = `${Lr} ${vk(rr)}`.trim(), ek(Lr) ? Lr : ""
    }

    function vk(rr) {
      let Lr = "";
      return rr && rr.childNodes && rr.childNodes.length && IC(rr.childNodes, (function(rr) {
        var tr;
        if (rr && "span" === (null === (tr = rr.tagName) || void 0 === tr ? void 0 : tr.toLowerCase())) try {
          const tr = Ob(rr);
          Lr = `${Lr} ${tr}`.trim(), rr.childNodes && rr.childNodes.length && (Lr = `${Lr} ${vk(rr)}`.trim())
        } catch (rr) {
          OC.error("[AutoCapture]", rr)
        }
      })), Lr
    }

    function wk(rr) {
      return rr.replace(/"|\\"/g, '\\"')
    }

    function xk(rr) {
      const Lr = rr.attr__class;
      if (Lr) return xt(Lr) ? Lr : Jb(Lr)
    }
    const jk = AC("[Dead Clicks]"),
      gk = () => !0,
      ck = rr => {
        var Lr;
        const tr = !!(null === (Lr = rr.instance.persistence) || void 0 === Lr ? void 0 : Lr.get_property(Or)),
          pr = rr.instance.config.capture_dead_clicks;
        return it(pr) ? pr : !!gt(pr) || tr
      };
    var lk = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(rr, Lr, tr) {
        this.instance = rr, this.isEnabled = Lr, this.onCapture = tr, this.startIfEnabledOrStop()
      }
      onRemoteConfig(rr) {
        if (!rr.ok) return;
        const Lr = rr.config;
        "captureDeadClicks" in Lr && (this.instance.persistence && this.instance.persistence.register({
          [Or]: Lr.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(rr) {
        var Lr, tr, pr;
        (null === (Lr = bt.__PosthogExtensions__) || void 0 === Lr ? void 0 : Lr.initDeadClicksAutocapture) ? rr(): null === (tr = bt.__PosthogExtensions__) || void 0 === tr || null === (pr = tr.loadExternalDependency) || void 0 === pr || pr.call(tr, this.instance, "dead-clicks-autocapture", (Lr => {
          Lr ? jk.error("failed to load script", Lr) : rr()
        }))
      }
      _start() {
        var rr;
        if (UL) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (rr = bt.__PosthogExtensions__) || void 0 === rr ? void 0 : rr.initDeadClicksAutocapture)) {
            const rr = gt(this.instance.config.capture_dead_clicks) ? xs({}, this.instance.config.capture_dead_clicks) : {};
            rr.__onCapture = this.onCapture, this.onCapture && (rr.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = bt.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, rr), this._lazyLoadedDeadClicksAutocapture.start(UL), jk.info("starting...")
          }
        } else jk.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, jk.info("stopping..."))
      }
    };
    const fk = AC("[SegmentIntegration]");

    function uk(rr, Lr) {
      let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const pr = rr.config.segment;
      if (!pr) return Lr();
      const {
        analytics: sr,
        filterProperties: Kr
      } = (rr => jt(rr.register))(Cr = pr) ? {
        analytics: Cr
      } : Cr;
      var Cr;
      ! function(rr, Lr, tr, pr) {
        const sr = Lr => {
            const sr = () => Lr.anonymousId() || Cb();
            rr.config.get_device_id = sr, pr && Lr.id() && (rr.register({
              distinct_id: Lr.id(),
              $device_id: sr()
            }), rr.persistence.set_property(vL, dL)), tr(pr ? void 0 : Lr.anonymousId() || void 0)
          },
          Kr = Lr.user();
        "then" in Kr && jt(Kr.then) ? Kr.then(sr) : sr(Kr)
      }(rr, sr, (tr => {
        sr.register(function(rr, Lr) {
          let {
            filterProperties: tr
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || fk.warn("This browser does not have Promise support, and can not use the segment integration");
          const pr = (pr, sr) => {
            if (!sr) return pr;
            const Kr = !!Lr && pr.event.anonymousId === Lr && !pr.event.userId;
            Kr || pr.event.userId || pr.event.anonymousId === rr.get_distinct_id() || (fk.info("No userId set, resetting PostHog"), rr.reset()), Kr || (Lr = void 0), pr.event.userId && pr.event.userId !== rr.get_distinct_id() && (fk.info("UserId set, identifying with PostHog"), rr.identify(pr.event.userId));
            let Cr = rr.calculateEventProperties(sr, pr.event.properties);
            if (!Et(tr)) {
              const rr = pr.event.properties || {},
                Lr = {};
              for (const tr of Object.keys(Cr)) vt.call(rr, tr) || (Lr[tr] = Cr[tr]);
              const sr = ((rr, Lr) => {
                const tr = xt(rr) ? rr : [rr];
                let pr = xs({}, Lr);
                for (const sr of tr) try {
                  if (pr = sr(pr), Et(pr)) return null
                } catch (rr) {
                  return fk.error("Error in Segment filterProperties:", rr), null
                }
                return pr
              })(tr, Lr);
              if (Et(sr)) return pr;
              Cr = sr
            }
            return pr.event.properties = Object.assign({}, Cr, pr.event.properties), pr
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: rr => pr(rr, rr.event.event),
            page: rr => pr(rr, ML),
            identify: rr => pr(rr, mL),
            screen: rr => pr(rr, "$screen")
          }
        }(rr, tr, {
          filterProperties: Kr
        })).then((() => {
          Lr()
        }), (rr => {
          fk.error("Failed to register the Segment integration", rr), Lr()
        }))
      }), tr)
    }
    const Hk = "posthog-js";

    function Ek(rr) {
      let {
        organization: Lr,
        projectId: tr,
        prefix: pr,
        severityAllowList: sr = ["error"],
        sendExceptionsToPostHog: Kr = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return Cr => {
        var br, kr, Sr, Rr, Nr;
        if ("*" !== sr && !sr.includes(Cr.level) || !rr.__loaded) return Cr;
        Cr.tags || (Cr.tags = {});
        const yr = rr.requestRouter.endpointFor("ui", `/project/${rr.config.token}/person/${rr.get_distinct_id()}`);
        Cr.tags["PostHog Person URL"] = yr, rr.sessionRecordingStarted() && (Cr.tags["PostHog Recording URL"] = rr.get_session_replay_url({
          withTimestamp: !0
        }));
        const qr = (null === (br = Cr.exception) || void 0 === br ? void 0 : br.values) || [],
          Br = qr.map((rr => xs(xs({}, rr), {}, {
            stacktrace: rr.stacktrace ? xs(xs({}, rr.stacktrace), {}, {
              type: "raw",
              frames: (rr.stacktrace.frames || []).map((rr => xs(xs({}, rr), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          ar = {
            $exception_message: (null === (kr = qr[0]) || void 0 === kr ? void 0 : kr.value) || Cr.message,
            $exception_type: null === (Sr = qr[0]) || void 0 === Sr ? void 0 : Sr.type,
            $exception_level: Cr.level,
            $exception_list: Br,
            $sentry_event_id: Cr.event_id,
            $sentry_exception: Cr.exception,
            $sentry_exception_message: (null === (Rr = qr[0]) || void 0 === Rr ? void 0 : Rr.value) || Cr.message,
            $sentry_exception_type: null === (Nr = qr[0]) || void 0 === Nr ? void 0 : Nr.type,
            $sentry_tags: Cr.tags
          };
        var er;
        return Lr && tr && (ar.$sentry_url = (pr || "https://sentry.io/organizations/") + Lr + "/issues/?project=" + tr + "&query=" + Cr.event_id), Kr && (null === (er = rr.exceptions) || void 0 === er || er.sendExceptionEvent(ar)), Cr
      }
    }
    var Yk = class {
        constructor(rr, Lr, tr, pr, sr, Kr) {
          this.name = Hk, this.setupOnce = function(Cr) {
            Cr(Ek(rr, {
              organization: Lr,
              projectId: tr,
              prefix: pr,
              severityAllowList: sr,
              sendExceptionsToPostHog: null == Kr || Kr
            }))
          }
        }
      },
      Fk = class {
        constructor(rr) {
          this._onSessionIdChange = (rr, Lr, tr) => {
            tr && (tr.noSessionId || tr.activityTimeout || tr.sessionPastMaximumLength || tr.crossTabAdoption) && (OC.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: rr,
              changeReason: tr
            }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
          }, this._instance = rr, this._setupSessionRotationHandler()
        }
        _setupSessionRotationHandler() {
          var rr;
          this._unsubscribeSessionId = null === (rr = this._instance.sessionManager) || void 0 === rr ? void 0 : rr.onSessionId(this._onSessionIdChange)
        }
        destroy() {
          var rr;
          null === (rr = this._unsubscribeSessionId) || void 0 === rr || rr.call(this), this._unsubscribeSessionId = void 0
        }
        doPageView(rr, Lr) {
          var tr;
          const pr = this._previousPageViewProperties(rr, Lr);
          return this._currentPageview = {
            pathname: null !== (tr = null == QL ? void 0 : QL.location.pathname) && void 0 !== tr ? tr : "",
            pageViewId: Lr,
            timestamp: rr
          }, this._instance.scrollManager.resetContext(), pr
        }
        doPageLeave(rr) {
          var Lr;
          return this._previousPageViewProperties(rr, null === (Lr = this._currentPageview) || void 0 === Lr ? void 0 : Lr.pageViewId)
        }
        doEvent() {
          var rr;
          return {
            $pageview_id: null === (rr = this._currentPageview) || void 0 === rr ? void 0 : rr.pageViewId
          }
        }
        _previousPageViewProperties(rr, Lr) {
          const tr = this._currentPageview;
          if (!tr) return {
            $pageview_id: Lr
          };
          let pr = {
            $pageview_id: Lr,
            $prev_pageview_id: tr.pageViewId
          };
          const sr = this._instance.scrollManager.getContext();
          if (sr && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: rr,
              lastScrollY: Lr,
              maxScrollY: tr,
              maxContentHeight: Kr,
              lastContentY: Cr,
              maxContentY: br
            } = sr;
            if (!(lt(rr) || lt(Lr) || lt(tr) || lt(Kr) || lt(Cr) || lt(br))) {
              rr = Math.ceil(rr), Lr = Math.ceil(Lr), tr = Math.ceil(tr), Kr = Math.ceil(Kr), Cr = Math.ceil(Cr), br = Math.ceil(br);
              const sr = rr > 1 ? Gt(Lr / rr, 0, 1, OC) : 1,
                kr = rr > 1 ? Gt(tr / rr, 0, 1, OC) : 1,
                Sr = Kr > 1 ? Gt(Cr / Kr, 0, 1, OC) : 1,
                Rr = Kr > 1 ? Gt(br / Kr, 0, 1, OC) : 1;
              pr = XC(pr, {
                $prev_pageview_last_scroll: Lr,
                $prev_pageview_last_scroll_percentage: sr,
                $prev_pageview_max_scroll: tr,
                $prev_pageview_max_scroll_percentage: kr,
                $prev_pageview_last_content: Cr,
                $prev_pageview_last_content_percentage: Sr,
                $prev_pageview_max_content: br,
                $prev_pageview_max_content_percentage: Rr
              })
            }
          }
          return tr.pathname && (pr.$prev_pageview_pathname = tr.pathname), tr.timestamp && (pr.$prev_pageview_duration = (rr.getTime() - tr.timestamp.getTime()) / 1e3), pr
        }
      };
    const ik = ["flags", "surveys"],
      nk = {
        [gr]: {
          exposure: "hidden"
        },
        [ur]: {
          exposure: "hidden"
        },
        [Hr]: {
          exposure: "hidden"
        },
        [nr]: {
          exposure: "hidden"
        },
        [Yr]: {
          exposure: "hidden"
        },
        [ir]: {
          exposure: "hidden"
        },
        [Dr]: {
          exposure: "event"
        },
        [Tr]: {
          exposure: "hidden"
        },
        [dr]: {
          exposure: "hidden"
        },
        [Jr]: {
          exposure: "event"
        },
        [Wr]: {
          exposure: "hidden"
        },
        [Pr]: {
          exposure: "event"
        },
        [or]: {
          exposure: "event"
        },
        [Or]: {
          exposure: "event"
        },
        [Ar]: {
          exposure: "hidden"
        },
        [Ir]: {
          exposure: "event"
        },
        [Xr]: {
          exposure: "hidden"
        },
        [Mr]: {
          exposure: "hidden"
        },
        [zr]: {
          exposure: "hidden"
        },
        [Ur]: {
          exposure: "event"
        },
        [hr]: {
          exposure: "event",
          shouldSkipFromEventProperties: rr => Ht(rr)
        },
        [rL]: {
          exposure: "event"
        },
        [LL]: {
          exposure: "event"
        },
        [tL]: {
          exposure: "event"
        },
        [pL]: {
          exposure: "event"
        },
        [sL]: {
          exposure: "hidden"
        },
        [qr]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [br]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Cr]: {
          exposure: "hidden"
        },
        [kr]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [vr]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Nr]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [yr]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [wr]: {
          exposure: "hidden"
        },
        [xr]: {
          exposure: "hidden"
        },
        [ar]: {
          exposure: "hidden"
        },
        [Br]: {
          exposure: "hidden"
        },
        [CL]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [bL]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [kL]: {
          exposure: "event"
        },
        [SL]: {
          exposure: "hidden"
        },
        [RL]: {
          exposure: "hidden"
        },
        [NL]: {
          exposure: "hidden"
        },
        [yL]: {
          exposure: "hidden"
        },
        [qL]: {
          exposure: "hidden"
        },
        [BL]: {
          exposure: "event"
        },
        [aL]: {
          exposure: "event"
        },
        [eL]: {
          exposure: "event"
        },
        [ZL]: {
          exposure: "event"
        },
        [er]: {
          exposure: "hidden"
        },
        [Zr]: {
          exposure: "hidden"
        },
        [KL]: {
          exposure: "event"
        },
        [Sr]: {
          exposure: "hidden"
        },
        [Rr]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [vL]: {
          exposure: "hidden"
        },
        [wL]: {
          exposure: "hidden"
        },
        [xL]: {
          exposure: "hidden"
        },
        [jL]: {
          exposure: "hidden"
        },
        [gL]: {
          exposure: "hidden"
        },
        [cL]: {
          exposure: "hidden"
        },
        [lL]: {
          exposure: "hidden"
        },
        [mr]: {
          exposure: "event"
        },
        [Gr]: {
          exposure: "event"
        },
        [Qr]: {
          exposure: "event"
        },
        [Vr]: {
          exposure: "event"
        },
        [HL]: {
          exposure: "event"
        },
        [EL]: {
          exposure: "event"
        },
        [YL]: {
          exposure: "hidden"
        },
        [FL]: {
          exposure: "hidden"
        },
        [iL]: {
          exposure: "hidden"
        },
        [nL]: {
          exposure: "hidden"
        },
        [DL]: {
          exposure: "hidden"
        },
        [TL]: {
          exposure: "hidden"
        },
        [JL]: {
          exposure: "hidden"
        },
        [WL]: {
          exposure: "hidden"
        },
        [PL]: {
          exposure: "hidden"
        },
        [oL]: {
          exposure: "event"
        }
      },
      Dk = [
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
      Tk = rr => {
        const Lr = nk[rr];
        if (Lr) return Lr;
        for (const [tr, pr] of Dk)
          if (0 === rr.indexOf(tr)) return pr
      };

    function Jk() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (pr) {
        return
      }
    }
    const Wk = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (pr) {
          return !1
        }
      },
      Pk = (rr, Lr) => rr >= Lr && Wk(),
      Ok = (rr, Lr, tr, pr) => {
        if (0 === rr) {
          if (Wk()) {
            const rr = Lr + 1;
            return rr === tr && pr(), rr
          }
          return Lr
        }
        return 0
      },
      Ak = (rr, Lr) => {
        try {
          let tr;
          return JSON.stringify(rr, ((rr, Lr) => {
            var pr;
            return Wt(Lr) ? (null !== (pr = tr) && void 0 !== pr || (tr = new WeakMap), tr.has(Lr) || tr.set(Lr, GC(Lr)), tr.get(Lr)) : "bigint" == typeof Lr ? Lr.toString() : Lr
          }), Lr)
        } catch (Lr) {
          return et(rr)
        }
      },
      dk = rr => {
        const Lr = null == UL ? void 0 : UL.createElement("a");
        return lt(Lr) ? null : (Lr.href = rr, Lr)
      },
      Ik = function(rr, Lr) {
        const tr = ((rr.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let pr;
        for (let sr = 0; tr.length > sr; sr++) {
          const rr = tr[sr].split("=");
          if (rr[0] === Lr) {
            pr = rr;
            break
          }
        }
        if (!xt(pr) || 2 > pr.length) return "";
        {
          let rr = pr[1];
          try {
            rr = decodeURIComponent(rr)
          } catch (Lr) {
            OC.error("Skipping decoding for malformed query param: " + rr)
          }
          return rr.replace(/\+/g, " ")
        }
      },
      Xk = function(rr, Lr, tr) {
        if (!rr || !Lr || !Lr.length) return rr;
        const pr = rr.split("#"),
          sr = pr[1],
          Kr = (pr[0] || "").split("?"),
          Cr = Kr[1],
          br = Kr[0],
          kr = (Cr || "").split("&"),
          Sr = [];
        for (let Nr = 0; kr.length > Nr; Nr++) {
          const rr = kr[Nr].split("=");
          xt(rr) && (Lr.includes(rr[0]) ? Sr.push(rr[0] + "=" + tr) : Sr.push(kr[Nr]))
        }
        let Rr = br;
        return null != Cr && (Rr += "?" + Sr.join("&")), null != sr && (Rr += "#" + sr), Rr
      },
      Mk = function(rr, Lr) {
        const tr = rr.match(new RegExp(Lr + "=([^&]*)"));
        return tr ? tr[1] : null
      },
      hk = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      mk = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...hk],
      Gk = "<masked>",
      Qk = ["li_fat_id"];

    function Vk(rr, Lr, tr) {
      if (!UL) return {};
      const pr = Lr ? [...hk, ...tr || []] : [],
        sr = zk(Xk(UL.URL, pr, Gk), rr),
        Kr = function() {
          const rr = {};
          return IC(Qk, (function(Lr) {
            const tr = rb(Lr);
            rr[Lr] = tr || null
          })), rr
        }();
      return XC(Kr, sr)
    }

    function zk(rr, Lr) {
      const tr = mk.concat(Lr || []),
        pr = {};
      return IC(tr, (function(Lr) {
        const tr = Ik(rr, Lr);
        pr[Lr] = tr || null
      })), pr
    }

    function Uk(rr) {
      const Lr = function(rr) {
          return rr ? 0 === rr.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === rr.search("https?://(.*)bing.com") ? "bing" : 0 === rr.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === rr.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(rr),
        tr = "yahoo" != Lr ? "q" : "p",
        pr = {};
      if (!Ht(Lr)) {
        pr.$search_engine = Lr;
        const rr = UL ? Ik(UL.referrer, tr) : "";
        rr.length && (pr.ph_keyword = rr)
      }
      return pr
    }

    function rS() {
      return navigator.language || navigator.userLanguage
    }

    function LS() {
      const rr = rS();
      return "string" == typeof rr ? rr.split("-")[0] : void 0
    }
    const tS = "$direct";

    function pS() {
      return (null == UL ? void 0 : UL.referrer) || tS
    }

    function sS(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const pr = rr ? [...hk, ...Lr || []] : [],
        sr = tr ? ys(null == rt ? void 0 : rt.href) : null == rt ? void 0 : rt.href,
        Kr = null == sr ? void 0 : sr.substring(0, 1e3);
      return {
        r: pS().substring(0, 1e3),
        u: Kr ? Xk(Kr, pr, Gk) : void 0
      }
    }

    function KS(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var tr;
      const {
        r: pr,
        u: sr
      } = rr, Kr = Lr ? ys(sr) : sr, Cr = {
        $referrer: pr,
        $referring_domain: null == pr ? void 0 : pr == tS ? tS : null === (tr = dk(pr)) || void 0 === tr ? void 0 : tr.host
      };
      if (Kr) {
        Cr.$current_url = Kr;
        const rr = dk(Kr);
        Cr.$host = null == rr ? void 0 : rr.host, Cr.$pathname = null == rr ? void 0 : rr.pathname;
        const Lr = zk(Kr);
        XC(Cr, Lr)
      }
      if (pr) {
        const rr = Uk(pr);
        XC(Cr, rr)
      }
      return Cr
    }

    function CS() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (pr) {
        return
      }
    }
    const bS = {
        flags: Rr,
        surveys: bL
      },
      kS = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      SS = rr => `${rr}_cookie_identity_change_pending`,
      RS = rr => {
        let Lr = "",
          tr = 0;
        for (const pr of rr) {
          const rr = encodeURIComponent(JSON.stringify(pr).slice(1, -1)).length;
          if (tr + rr > 1e3) break;
          Lr += pr, tr += rr
        }
        return Lr
      },
      NS = "main",
      yS = [qr, br, kr, vr, Nr, Rr, yr, ar],
      qS = rr => -1 !== yS.indexOf(rr),
      BS = [Yr, ir],
      aS = rr => -1 !== BS.indexOf(rr),
      eS = (rr, Lr) => {
        try {
          return JSON.stringify(rr) === JSON.stringify(Lr)
        } catch (Kr) {
          return rr === Lr
        }
      },
      ZS = rr => {
        if (!rr) return {};
        const Lr = JSON.parse(rr);
        return gt(Lr) ? Lr : {}
      },
      vS = (rr, Lr) => {
        IC(rr, ((tr, pr) => {
          const sr = Tk(pr);
          sr && "event" !== sr.exposure || {}.hasOwnProperty.call(Lr, pr) || delete rr[pr]
        }))
      };
    var wS = class {
      constructor(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !rr.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = rr, this._ownsSplitStorage = tr, this.props = {}, this._campaign_params_url = void 0, this._name = (rr => {
            let Lr = "";
            return rr.token && (Lr = rr.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), rr.persistence_name ? "ph_" + rr.persistence_name : "ph_" + Lr + "_posthog"
          })(rr), this._disabled = rr.disable_persistence || !!Lr, this.oa = this._buildStorage(rr), this._splitStorage = this._resolveSplitStorage(rr), this.load(pr), this._markLoadedCrossTabFeatureFlagChangesPending(), rr.debug && OC.info("Persistence loaded", rr.persistence, xs({}, this.props)), this.update_config(rr, rr, Lr), this.save(), QL) {
          const rr = () => this.flush();
          zC(QL, "beforeunload", rr, {
            capture: !1
          }), zC(QL, "pagehide", rr, {
            capture: !1
          }), this._onStorage = rr => {
            if (this._splitStorageEligible && (!rr.storageArea || rr.storageArea === (null == QL ? void 0 : QL.localStorage)) && rr.key)
              if (rr.key !== this._name) {
                if (this._splitStorage) {
                  const Lr = ik.find((Lr => rr.key === this._groupEntryName(Lr)));
                  Lr && this._syncCrossTabFeatureFlagProperties(rr.key, Lr)
                }
              } else this._syncCrossTabFeatureFlagProperties(rr.key, NS)
          }, zC(QL, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(rr) {
        Object.entries(rr).forEach((rr => {
          let [Lr, tr] = rr;
          const pr = this._pendingCrossTabFeatureFlagChanges.get(Lr);
          if (!qS(Lr) || !0 === pr) return;
          if (!0 === tr) return void this._setCrossTabFeatureFlagChangesPending(Lr, !0);
          const sr = new Set(pr || []);
          tr.forEach((rr => sr.add(rr))), sr.size && this._setCrossTabFeatureFlagChangesPending(Lr, sr)
        }))
      }
      onCrossTabFeatureFlagChange(rr) {
        return this._crossTabFeatureFlagHandlers.add(rr), () => this._crossTabFeatureFlagHandlers.delete(rr)
      }
      destroy() {
        this._onStorage && QL && (QL.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(rr, Lr) {
        let tr, pr, sr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (pr = qb._get(rr), Ht(pr)) {
            const rr = this._slotWriteState(Lr);
            return rr.storageValue = null, Lr !== NS && (rr.persisted = !1), !1
          }
          tr = ZS(pr)
        } catch (rr) {
          return !1
        }
        const Kr = Lr === NS ? tr : qb._parse(this._name);
        if (Kr && this._hasCrossTabFeatureFlagIdentityMismatch(Kr)) return !1;
        const Cr = this._mergeCrossTabFeatureFlagProperties(tr, Lr, sr);
        return Lr === NS && this._splitStorage && !eS(this._partitionProps().main, tr) || this._rememberCrossTabStorageFingerprint(tr, Lr, !0, pr), Cr
      }
      _hasCrossTabFeatureFlagIdentityMismatch(rr) {
        const Lr = this.props[cr],
          tr = rr[cr];
        return !lt(Lr) && !lt(tr) && Lr !== tr
      }
      _rememberCrossTabStorageFingerprint(rr, Lr, tr, pr) {
        const sr = this._slotWriteState(Lr);
        sr.storageValue = pr, Lr !== NS && (sr.persisted = tr);
        try {
          sr.fingerprint = this._entryFingerprint(rr, Lr)
        } catch (rr) {
          sr.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(rr, Lr, tr) {
        let pr = !1;
        return yS.forEach((tr => {
          var sr;
          const Kr = null === (sr = Tk(tr)) || void 0 === sr ? void 0 : sr.storageGroup;
          if (Lr === NS && this._splitStorage && Kr || Lr !== NS && Kr !== Lr) return;
          const Cr = tr in rr,
            br = this._mergePendingCrossTabFeatureFlagChanges(tr, Cr ? rr[tr] : void 0),
            kr = this._pendingCrossTabFeatureFlagChanges.has(tr) ? tr in this.props : Cr;
          kr === tr in this.props && eS(br, this.props[tr]) || (kr ? this._setProp(tr, br, !1) : this._deleteProp(tr, !1), pr = !0)
        })), pr && tr && this._crossTabFeatureFlagHandlers.forEach((rr => rr())), pr
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const rr = qb._get(this._name),
            Lr = this._slotWriteState(NS);
          let tr, pr = !1,
            sr = !1;
          if (rr !== Lr.storageValue)
            if (Ht(rr)) Lr.storageValue = null;
            else {
              if (tr = ZS(rr), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(tr), this._crossTabFeatureFlagIdentityMismatch) return !1;
              sr = this._mergeCrossTabFeatureFlagProperties(tr, NS, !1), !this._splitStorage || eS(this._partitionProps().main, tr) ? this._rememberCrossTabStorageFingerprint(tr, NS, !0, rr) : Lr.storageValue = rr, pr = !0
            } return this._splitStorage && ik.forEach((rr => {
            const Lr = qb._get(this._groupEntryName(rr)),
              Kr = this._slotWriteState(rr),
              Cr = tr || {},
              br = pr && yS.some((Lr => {
                var tr;
                return (null === (tr = Tk(Lr)) || void 0 === tr ? void 0 : tr.storageGroup) === rr && Lr in Cr
              }));
            if (Lr === Kr.storageValue && !br) return;
            if (Ht(Lr)) return Kr.storageValue = null, Kr.persisted = !1, void(br && (sr = this._mergeCrossTabFeatureFlagProperties(Cr, rr, !1) || sr));
            const kr = ZS(Lr);
            sr = this._mergeCrossTabFeatureFlagProperties(kr, rr, !1) || sr, this._rememberCrossTabStorageFingerprint(kr, rr, !0, Lr)
          })), sr
        } catch (pr) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(rr, Lr) {
        this._pendingCrossTabFeatureFlagChanges.set(rr, Lr);
        const tr = Tk(rr);
        (null == tr ? void 0 : tr.volatile) || (this._slotWriteState((this._splitStorage ? null == tr ? void 0 : tr.storageGroup : void 0) || NS).fingerprint = void 0, this._markGroupDirty(rr))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        yS.forEach((rr => this._pendingCrossTabFeatureFlagChanges.set(rr, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const rr = qb._get(this._name),
            Lr = ZS(rr);
          this._slotWriteState(NS).storageValue = rr, yS.forEach((rr => {
            var tr;
            const pr = this._splitStorage ? null === (tr = Tk(rr)) || void 0 === tr ? void 0 : tr.storageGroup : void 0,
              sr = pr ? qb._get(this._groupEntryName(pr)) : null;
            if (pr) {
              const rr = this._slotWriteState(pr);
              rr.storageValue = sr, rr.persisted = !Ht(sr)
            }
            const Kr = pr && !Ht(sr) ? ZS(sr) : Lr;
            rr in this.props ? this._markPendingCrossTabFeatureFlagChanges(rr, Kr[rr], this.props[rr]) : rr in Kr && this._setCrossTabFeatureFlagChangesPending(rr, !0)
          }))
        } catch (pr) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(rr, Lr) {
        const tr = this._pendingCrossTabFeatureFlagChanges.get(rr);
        if (!tr) return Lr;
        if (!0 === tr) return this.props[rr];
        if ("$active_feature_flags" === rr) {
          const pr = new Set(xt(Lr) ? Lr : []),
            sr = new Set(xt(this.props[rr]) ? this.props[rr] : []);
          return tr.forEach((rr => sr.has(rr) ? pr.add(rr) : pr.delete(rr))), Array.from(pr)
        }
        const pr = gt(Lr) ? xs({}, Lr) : {},
          sr = gt(this.props[rr]) ? this.props[rr] : {};
        return tr.forEach((rr => {
          rr in sr ? pr[rr] = sr[rr] : delete pr[rr]
        })), pr
      }
      _markPendingCrossTabFeatureFlagChanges(rr, Lr, tr) {
        if (!qS(rr)) return;
        const pr = this._pendingCrossTabFeatureFlagChanges.get(rr);
        if (!0 === pr) return;
        let sr = Lr;
        if (this._splitStorageEligible) try {
          var Kr;
          const Lr = this._splitStorage ? null === (Kr = Tk(rr)) || void 0 === Kr ? void 0 : Kr.storageGroup : void 0,
            tr = Lr ? this._groupEntryName(Lr) : this._name;
          sr = ZS(qb._get(tr))[rr]
        } catch (rr) {}
        const Cr = new Set(pr || []);
        if ("$active_feature_flags" === rr) {
          if (!lt(Lr) && !xt(Lr) || !lt(sr) && !xt(sr) || !xt(tr)) return void this._setCrossTabFeatureFlagChangesPending(rr, !0);
          const pr = new Set(Lr || []),
            Kr = new Set(sr || []),
            br = new Set(tr);
          new Set([...pr, ...br]).forEach((rr => {
            pr.has(rr) !== br.has(rr) && Cr.add(rr)
          })), Cr.forEach((rr => {
            Kr.has(rr) === br.has(rr) && Cr.delete(rr)
          }))
        } else {
          if (!gt(tr)) return void(eS(sr, tr) ? this._pendingCrossTabFeatureFlagChanges.delete(rr) : this._setCrossTabFeatureFlagChangesPending(rr, !0));
          {
            if (!lt(Lr) && !gt(Lr) || lt(Lr) && ct(tr) && lt(sr)) return void this._setCrossTabFeatureFlagChangesPending(rr, !0);
            const pr = gt(Lr) ? Lr : {},
              Kr = gt(sr) ? sr : {};
            new Set([...Object.keys(pr), ...Object.keys(tr)]).forEach((rr => {
              rr in pr == rr in tr && eS(pr[rr], tr[rr]) || Cr.add(rr)
            })), Cr.forEach((rr => {
              rr in Kr == rr in tr && eS(Kr[rr], tr[rr]) && Cr.delete(rr)
            }))
          }
        }
        Cr.size ? this._setCrossTabFeatureFlagChangesPending(rr, Cr) : this._pendingCrossTabFeatureFlagChanges.delete(rr)
      }
      _saveDebounceMs() {
        var rr;
        const Lr = null === (rr = this._config) || void 0 === rr ? void 0 : rr.persistence_save_debounce_ms;
        return Yt(Lr) && Lr > 0 ? Lr : 0
      }
      _rememberCurrentCookieProperties(rr) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (rr) try {
            const Lr = wb(rr, this._config.cookie_persisted_properties || []),
              tr = jb(Lr, this._config.cookie_persisted_properties || []),
              pr = JSON.stringify(Lr) + "|" + JSON.stringify(tr),
              sr = Nb._get(this._name) || void 0;
            sr && cb(this._name, sr) === pr && (this._lastSeenCookiePropertiesFingerprint = pr, this._lastSeenMainCookieValue = sr)
          } catch (rr) {} else try {
            const rr = Nb._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = rr ? cb(this._name, rr) : void 0, this._lastSeenMainCookieValue = rr
          } catch (rr) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(rr) {
        let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !tr || this._cookieSyncSuppressed || !rr.cookieWinsOnConflict || "localstorage+cookie" !== rr.persistence.toLowerCase()) return !1;
        try {
          Lr = Nb._get(this._name) || void 0
        } catch (rr) {}
        if (!Lr || Lr === this._lastSeenMainCookieValue) return !1;
        const pr = cb(this._name, Lr);
        let sr;
        try {
          sr = vb(JSON.parse(Lr))
        } catch (rr) {
          return !1
        }
        if ((Nb._get(this._name) || void 0) !== Lr) return !1;
        this._lastSeenCookiePropertiesFingerprint = pr, this._lastSeenMainCookieValue = Lr;
        const Kr = gb(this._name, Lr),
          Cr = [...ab, ...Kr.properties],
          yr = {};
        if (Object.keys(sr).forEach((rr => {
            const Lr = sr[rr];
            (lt(Lr) || Ht(Lr) || "" === Lr || "$user_state" === rr && "anonymous" !== Lr && "identified" !== Lr) && (yr[rr] = !0, delete sr[rr])
          })), ct(sr)) return !1;
        const Zr = "distinct_id" in sr || "anonymous" === sr.$user_state || "identified" === sr.$user_state,
          wr = this.props,
          xr = wr[cr],
          jr = wr[vL],
          gr = XC({}, wr);
        [...ab, ...rr.cookie_persisted_properties || []].forEach((rr => {
          if (-1 !== Cr.indexOf(rr) && !(rr in sr) && !yr[rr] && (Zr || "distinct_id" !== rr && "$user_state" !== rr)) {
            const Lr = gr[rr];
            (Kr.isValid || -1 === ab.indexOf(rr) || !1 !== Lr && 0 !== Lr) && delete gr[rr]
          }
        })), this.props = XC(gr, sr), yS.forEach((rr => {
          const Lr = rr in this.props;
          rr in wr === Lr && eS(wr[rr], this.props[rr]) || (Lr ? this._markPendingCrossTabFeatureFlagChanges(rr, wr[rr], this.props[rr]) : this._setCrossTabFeatureFlagChangesPending(rr, !0))
        })), !Zr || "$user_state" in sr || "$user_state" in this.props || this._setProp(vL, AL);
        const lr = this.props[cr],
          fr = this.props[vL];
        return !Zr || lr === xr && fr === jr || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, Hb._set(SS(this._name), !0), this._deleteProp(ar), this._deleteProp(br), this._deleteProp(qr), this._deleteProp(kr), this._deleteProp(vr), this._deleteProp(Nr), this._deleteProp(Rr), this._deleteProp(Sr), this._deleteProp(er), "anonymous" !== fr || "identified" !== jr && "anonymous" !== sr.$user_state && (lt(xr) || lr === xr) || (vS(this.props, sr), this._deleteProp(Br)), "identified" === fr ? this.props.$user_id = lr : delete this.props.$user_id, this._deleteProp(ur)), !0
      }
      consumeCookieIdentityChange() {
        const rr = SS(this._name),
          Lr = this._cookieIdentityChangePending || !!Hb._get(rr);
        return this._cookieIdentityChangePending = !1, Lr && Hb._remove(rr), Lr
      }
      _beginCookieSyncSuppression() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !rr || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (lt(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[NS], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          rr ? this._publishSuppressedCookieSnapshot() : lt(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(rr) {
        -1 === kS.indexOf(rr.persistence.toLowerCase()) && (OC.critical("Unknown persistence type " + rr.persistence + "; falling back to localStorage+cookie"), rr.persistence = "localStorage+cookie");
        const Lr = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const pr = [...ab, ...rr];
          return xs(xs({}, qb), {}, {
            _parse(rr) {
              try {
                let Kr, Cr = {};
                try {
                  Kr = Nb._get(rr) || void 0, Cr = Kr ? vb(JSON.parse(Kr)) : {}
                } catch (rr) {}
                const br = JSON.parse(qb._get(rr) || "{}");
                let kr;
                if (Lr) {
                  const Lr = gb(rr, Kr),
                    tr = [...ab, ...Lr.properties],
                    Sr = {};
                  Object.keys(Cr).forEach((rr => {
                    const Lr = Cr[rr];
                    Ht(Lr) || "" === Lr || "$user_state" === rr && "anonymous" !== Lr && "identified" !== Lr || (Sr[rr] = Lr)
                  }));
                  const Rr = "distinct_id" in Sr || "anonymous" === Sr.$user_state || "identified" === Sr.$user_state;
                  if (Object.keys(Sr).length > 0) {
                    var sr;
                    const rr = br[cr],
                      Kr = null !== (sr = br.$user_state) && void 0 !== sr ? sr : AL;
                    pr.forEach((rr => {
                      if (-1 !== tr.indexOf(rr) && !(rr in Cr) && (Rr || "distinct_id" !== rr && "$user_state" !== rr)) {
                        const tr = br[rr];
                        (Lr.isValid || -1 === ab.indexOf(rr) || !1 !== tr && 0 !== tr) && delete br[rr]
                      }
                    })), !Rr || "$user_state" in Cr || "$user_state" in br || (br[vL] = AL), !Rr || ("distinct_id" in Sr ? Sr[cr] : br[cr]) === rr && ("$user_state" in Sr ? Sr[vL] : br[vL]) === Kr || (Bb.forEach((rr => delete br[rr])), "identified" === Sr.$user_state && "distinct_id" in Sr ? br.$user_id = Sr[cr] : delete br.$user_id, "identified" !== Sr.$user_state && (delete br[KL], delete br[Br]), delete br.__alias)
                  }
                  kr = XC(br, Sr)
                } else kr = XC(Cr, br);
                return tr() || qb._set(rr, kr), kr
              } catch (rr) {}
              return null
            },
            _set(tr, pr, sr, Kr, Cr, br) {
              const kr = qb._set(tr, pr, void 0, void 0, br);
              try {
                const Sr = wb(pr, rr);
                if (Object.keys(Sr).length) {
                  if (Lr) {
                    const Lr = eb(tr),
                      Rr = jb(Sr, rr);
                    if (Nb._set(Lr, Rr, sr, Kr, Cr, br), Nb._get(Lr) !== JSON.stringify(Rr)) {
                      Nb._remove(Lr, Kr);
                      const rr = wb(pr);
                      return Nb._set(tr, rr, sr, Kr, Cr, br), kr
                    }
                  }
                  Nb._set(tr, Sr, sr, Kr, Cr, br)
                }
              } catch (rr) {
                qb._error(rr)
              }
              return kr
            },
            _remove(rr, Lr) {
              try {
                null == QL || QL.localStorage.removeItem(rr), Nb._remove(rr, Lr), Nb._remove(eb(rr), Lr)
              } catch (rr) {
                qb._error(rr)
              }
            }
          })
        }(rr.cookie_persisted_properties || [], rr.cookieWinsOnConflict, (() => !!this._disabled));
        let tr, pr = !1,
          sr = !1;
        const Kr = rr.persistence.toLowerCase();
        return "localstorage" === Kr && qb._is_supported() ? (tr = qb, sr = !0) : "localstorage+cookie" === Kr && Lr._is_supported() ? (tr = Lr, sr = !0, pr = !0) : "sessionstorage" === Kr && Hb._is_supported() ? tr = Hb : "memory" === Kr ? tr = fb : "cookie" === Kr && Nb._is_supported() ? (tr = Nb, pr = !0) : Lr._is_supported() ? (tr = Lr, sr = !0, pr = !0) : Nb._is_supported() ? (tr = Nb, pr = !0) : tr = fb, this._splitStorageEligible = sr, this._storesIdentityInCookie = pr, tr
      }
      _groupEntryName(rr) {
        return `${this._name}__${rr}`
      }
      _resolveSplitStorage(rr) {
        return this._splitStorageEligible && !!rr.split_storage
      }
      properties() {
        const rr = {};
        return IC(this.props, ((Lr, tr) => {
          const pr = Tk(tr);
          if (!pr || "event" === pr.exposure) {
            var sr;
            if (null == pr || null === (sr = pr.shouldSkipFromEventProperties) || void 0 === sr ? void 0 : sr.call(pr, Lr)) return;
            rr[tr] = Lr
          }
        })), rr
      }
      load() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !rr) return;
        const Lr = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          tr = Lr ? qb._parse(this._name) : null;
        let pr = {};
        if (Lr) try {
          pr = vb(Nb._parse(this._name)), IC(pr, ((rr, Lr) => {
            (lt(rr) || Ht(rr) || "" === rr) && delete pr[Lr]
          }))
        } catch (rr) {}
        const sr = this.oa._parse(this._name);
        if (sr && (this.props = XC({}, sr)), this._splitStorage && this._loadGroupEntries(), Lr && sr) {
          var Kr, Cr;
          const rr = null == tr ? void 0 : tr[cr],
            Lr = null !== (Kr = null == tr ? void 0 : tr.$user_state) && void 0 !== Kr ? Kr : AL,
            br = sr[cr],
            kr = null !== (Cr = sr.$user_state) && void 0 !== Cr ? Cr : AL;
          if (br !== rr || kr !== Lr) {
            this._cookieIdentityChangePending = !0, this._disabled || Hb._set(SS(this._name), !0);
            const tr = XC({}, this.props);
            Bb.forEach((rr => delete tr[rr])), "anonymous" !== kr || "identified" !== Lr && "anonymous" !== pr.$user_state && (lt(rr) || br === rr) || (vS(tr, pr), delete tr[Br]), this.props = tr;
            const sr = new Set;
            Bb.forEach((rr => {
              var Lr;
              const tr = null === (Lr = Tk(rr)) || void 0 === Lr ? void 0 : Lr.storageGroup;
              tr && sr.add(tr)
            })), sr.forEach((rr => {
              if (this._disabled) return;
              const Lr = {};
              IC(this.props, ((tr, pr) => {
                var sr;
                (null === (sr = Tk(pr)) || void 0 === sr ? void 0 : sr.storageGroup) === rr && (Lr[pr] = tr)
              })), ct(Lr) ? (qb._remove(this._groupEntryName(rr)), this._slotState[rr] = {}) : qb._set(this._groupEntryName(rr), Lr) && (this._slotState[rr] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Lr, rr)
              })
            }))
          }
        }
        Hb._get(SS(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const rr of ik) {
          const Lr = qb._parse(this._groupEntryName(rr));
          if (Lr && !ct(Lr)) {
            const tr = this._slotWriteState(rr);
            tr.persisted = !0, this._mainCarriesGroupKey(rr) || (tr.fingerprint = this._entryFingerprint(Lr, rr)), this._groupEntryIsStale(rr, Lr) || XC(this.props, Lr)
          }
        }
      }
      _mainCarriesGroupKey(rr) {
        return Object.keys(this.props).some((Lr => {
          var tr;
          return (null === (tr = Tk(Lr)) || void 0 === tr ? void 0 : tr.storageGroup) === rr
        }))
      }
      _groupEntryIsStale(rr, Lr) {
        const tr = bS[rr];
        if (!tr) return !1;
        const pr = Lr[tr],
          sr = this.props[tr];
        return Yt(pr) && Yt(sr) && sr > pr
      }
      refreshKey(rr) {
        var Lr;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(rr)) return;
        const tr = this._splitStorage ? null === (Lr = Tk(rr)) || void 0 === Lr ? void 0 : Lr.storageGroup : void 0,
          pr = tr ? qb._parse(this._groupEntryName(tr)) : this.oa._parse(this._name);
        if (pr && rr in pr) this._setProp(rr, pr[rr], !1);
        else {
          if (tr) {
            const Lr = this.oa._parse(this._name);
            if (Lr && rr in Lr) return void this._setProp(rr, Lr[rr], !1)
          }
          this._deleteProp(rr, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const rr = this._saveDebounceMs();
        rr > 0 ? lt(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), rr)) : this._writeNow()
      }
      flush() {
        lt(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !rr) return;
        rr || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || BS.forEach((rr => this.refreshKey(rr))));
        const Lr = !rr && !this._storageMigrationInProgress;
        Lr || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const tr = !!Lr && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && OC.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(tr && this._crossTabFeatureFlagHandlers.forEach((rr => rr())));
        const pr = this._writeEntry(this.oa, this._name, this.props, NS);
        "written" === pr && this._rememberCurrentCookieProperties(this.props), "failed" !== pr && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), tr && this._crossTabFeatureFlagHandlers.forEach((rr => rr()))
      }
      _writeNowSplit() {
        const {
          main: rr,
          groups: Lr
        } = this._partitionProps(), tr = this._writeEntry(this.oa, this._name, rr, NS);
        "written" === tr && this._rememberCurrentCookieProperties(rr), "failed" !== tr && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), yS.forEach((rr => {
          var Lr;
          (null === (Lr = Tk(rr)) || void 0 === Lr ? void 0 : Lr.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(rr)
        })));
        for (const sr of ik) {
          var pr;
          const rr = Lr[sr];
          if (ct(rr) && !(null === (pr = this._slotState[sr]) || void 0 === pr ? void 0 : pr.persisted)) {
            yS.forEach((rr => {
              var Lr;
              (null === (Lr = Tk(rr)) || void 0 === Lr ? void 0 : Lr.storageGroup) === sr && this._pendingCrossTabFeatureFlagChanges.delete(rr)
            }));
            continue
          }
          const tr = this._writeEntry(qb, this._groupEntryName(sr), rr, sr);
          "failed" !== tr && yS.forEach((rr => {
            const Lr = Tk(rr);
            (null == Lr ? void 0 : Lr.storageGroup) !== sr || "written" !== tr && Lr.volatile || this._pendingCrossTabFeatureFlagChanges.delete(rr)
          }))
        }
      }
      _partitionProps() {
        const rr = {},
          Lr = {
            flags: {},
            surveys: {}
          };
        return IC(this.props, ((tr, pr) => {
          var sr;
          const Kr = null === (sr = Tk(pr)) || void 0 === sr ? void 0 : sr.storageGroup;
          Kr ? Lr[Kr][pr] = tr : rr[pr] = tr
        })), {
          main: rr,
          groups: Lr
        }
      }
      _entryFingerprint(rr, Lr) {
        if (Lr === NS) return JSON.stringify(rr) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const tr = {};
        return IC(rr, ((rr, Lr) => {
          var pr;
          tr[Lr] = (null === (pr = Tk(Lr)) || void 0 === pr ? void 0 : pr.volatile) ? "__volatile__" : rr
        })), JSON.stringify(tr)
      }
      _writeEntry(rr, Lr, tr, pr) {
        const sr = this._slotWriteState(pr);
        if (pr !== NS && !sr.ba && !lt(sr.fingerprint)) return "skipped";
        let Kr;
        try {
          if (Kr = this._entryFingerprint(tr, pr), Kr === sr.fingerprint) return sr.ba = !1, "skipped"
        } catch (rr) {
          Kr = void 0
        }
        return rr._set(Lr, tr, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (sr.ba = !1, pr !== NS && (sr.persisted = !0), lt(Kr) || (sr.fingerprint = Kr), this._splitStorageEligible && (sr.storageValue = qb._get(Lr)), "written") : (this._config.debug && OC.warn(`failed to persist storage entry "${Lr}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: rr = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), lt(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.oa._remove(this._name, !1), this.oa._remove(this._name, !0), !rr && this._ownsSplitStorage)
          for (const Lr of ik) qb._remove(this._groupEntryName(Lr));
        rr ? delete this._slotState[NS] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(rr, Lr, tr) {
        if (gt(rr)) {
          this.syncCookieProperties(), lt(Lr) && (Lr = "None"), this._expire_days = lt(tr) ? this._default_expiry : tr;
          let pr = !1;
          if (IC(rr, ((rr, tr) => {
              this.props.hasOwnProperty(tr) && this.props[tr] !== Lr || (this._setProp(tr, rr), pr = !0)
            })), pr) return this.save(), !0
        }
        return !1
      }
      register(rr, Lr) {
        if (gt(rr)) {
          this.syncCookieProperties(), this._expire_days = lt(Lr) ? this._default_expiry : Lr;
          let tr = !1;
          if (IC(rr, ((Lr, pr) => {
              rr.hasOwnProperty(pr) && (this.props[pr] !== Lr || gt(Lr) || xt(Lr)) && (this._setProp(pr, Lr), tr = !0)
            })), tr) return this.save(), !0
        }
        return !1
      }
      unregister(rr) {
        this.syncCookieProperties();
        const Lr = "string" == typeof rr ? [rr] : rr;
        let tr = !1;
        for (const pr of Lr) pr in this.props && (this._deleteProp(pr), tr = !0);
        tr && this.save()
      }
      update_campaign_params() {
        const rr = null == UL ? void 0 : UL.URL;
        if (rr === this._campaign_params_url) return;
        const Lr = Vk(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          tr = !ct(mC(Lr));
        return tr && this.register(Lr), this._campaign_params_url = rr, tr ? Lr : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const rr = null == UL ? void 0 : UL.referrer;
          return rr ? Uk(rr) : {}
        }())
      }
      update_referrer_info() {
        var rr;
        this.register_once({
          $referrer: pS(),
          $referring_domain: (null == UL ? void 0 : UL.referrer) && (null === (rr = dk(UL.referrer)) || void 0 === rr ? void 0 : rr.host) || tS
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const rr = sS(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [cL]: this._storesIdentityInCookie ? {
            r: RS(rr.r),
            u: rr.u ? RS(rr.u) : void 0
          } : rr
        }, void 0)
      }
      get_initial_props() {
        const rr = {};
        IC([gL, jL], (Lr => {
          const tr = this.props[Lr];
          tr && IC(tr, (function(Lr, tr) {
            rr["$initial_" + Bt(tr)] = Lr
          }))
        }));
        const Lr = this.props[cL];
        if (Lr) {
          const tr = function(rr) {
            const Lr = KS(rr, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              tr = {};
            return IC(Lr, (function(rr, Lr) {
              tr[`$initial_${Bt(Lr)}`] = rr
            })), tr
          }(Lr, this._config.disable_capture_url_hashes);
          XC(rr, tr)
        }
        return rr
      }
      safe_merge(rr) {
        return IC(this.props, (function(Lr, tr) {
          tr in rr || (rr[tr] = Lr)
        })), rr
      }
      update_config(rr, Lr, tr) {
        const pr = rr.persistence !== Lr.persistence,
          sr = !((rr, Lr) => {
            if (rr.length !== Lr.length) return !1;
            const tr = [...rr].sort(),
              pr = [...Lr].sort();
            return tr.every(((rr, Lr) => rr === pr[Lr]))
          })(rr.cookie_persisted_properties || [], Lr.cookie_persisted_properties || []),
          Kr = pr || sr,
          Cr = rr.cookieWinsOnConflict !== Lr.cookieWinsOnConflict,
          br = rr.disable_persistence || !!tr,
          kr = !!this._disabled && !br;
        br || this._syncCookieProperties(Lr, kr), this._config = rr, !br && (pr || sr || Cr) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(xs(xs({}, rr), {}, {
          cookie_persisted_properties: Lr.cookie_persisted_properties
        }), kr));
        const Sr = Kr || Cr ? this._buildStorage(rr) : this.oa;
        this._truncateExistingPersonInfoForCookie();
        const Rr = this._resolveSplitStorage(rr),
          Nr = Kr || Rr !== this._splitStorage,
          yr = !br && (Nr || rr.cross_subdomain_cookie !== this._cross_subdomain || rr.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(kr);
        this._storageMigrationInProgress = Nr;
        try {
          if (this._default_expiry = this._expire_days = rr.cookie_expiration, this.set_disabled(br), this.set_cross_subdomain(rr.cross_subdomain_cookie), this.set_secure(rr.secure_cookie), Nr) {
            const rr = this.props;
            this.clear(), this.oa = Sr, this._splitStorage = Rr, this.props = rr, this.save()
          } else Cr && (this.oa = Sr, br || (delete this._slotState[NS], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, yr && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const rr = this.props[cL];
        if (!this._storesIdentityInCookie || !gt(rr) || "string" != typeof rr.r) return;
        const Lr = RS(rr.r),
          tr = "string" == typeof rr.u ? RS(rr.u) : rr.u;
        Lr === rr.r && tr === rr.u || this._setProp(cL, xs(xs({}, rr), {}, {
          r: Lr,
          u: tr
        }))
      }
      set_disabled(rr) {
        this._disabled = rr, this._disabled ? this.remove() : this.save()
      }
      set_cross_subdomain(rr) {
        rr !== this._cross_subdomain && (this._cross_subdomain = rr, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_secure(rr) {
        rr !== this._secure && (this._secure = rr, this.remove({
          keepGroupEntries: !0
        }), this.save())
      }
      set_event_timer(rr, Lr) {
        const tr = this.props.__timers || {};
        tr[rr] = Lr, this._setProp(nr, tr), this.save()
      }
      remove_event_timer(rr) {
        const Lr = this.props.__timers || {},
          tr = Lr[rr];
        return lt(tr) || (delete Lr[rr], this._setProp(nr, Lr), this.save()), tr
      }
      get_property(rr) {
        return this.props[rr]
      }
      set_property(rr, Lr) {
        this._setProp(rr, Lr), this.save()
      }
      _setProp(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var pr;
        const sr = this.props[rr];
        this.props[rr] = Lr, tr && ("distinct_id" !== rr && "$user_state" !== rr || sr === Lr || (this._localIdentityChangePending = !0), aS(rr) && !eS(sr, Lr) && this._metaIdentifierChangePending.add(rr), this._markPendingCrossTabFeatureFlagChanges(rr, sr, Lr), (null === (pr = Tk(rr)) || void 0 === pr ? void 0 : pr.volatile) || this._markGroupDirty(rr))
      }
      _deleteProp(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[rr], Lr && (qS(rr) && this._setCrossTabFeatureFlagChangesPending(rr, !0), aS(rr) && this._metaIdentifierChangePending.add(rr), this._markGroupDirty(rr))
      }
      _markGroupDirty(rr) {
        var Lr;
        const tr = null === (Lr = Tk(rr)) || void 0 === Lr ? void 0 : Lr.storageGroup;
        tr && (this._slotWriteState(tr).ba = !0)
      }
      _slotWriteState(rr) {
        return this._slotState[rr] || (this._slotState[rr] = {})
      }
    };
    const xS = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      jS = "events",
      gS = "cancelEvents",
      cS = "popover",
      lS = "api",
      fS = "widget",
      uS = "survey shown",
      HS = "survey dismissed",
      ES = "survey sent",
      YS = "$survey_id",
      FS = "$survey_iteration",
      iS = "$survey_last_seen_date",
      nS = "popover",
      DS = "inline";

    function TS(rr) {
      let Lr = !0;
      return {
        dispose() {
          if (Lr) {
            Lr = !1;
            const tr = rr();
            tr && jt(tr.then) && tr.then(void 0, (() => {}))
          }
        }
      }
    }
    const JS = "product tour shown",
      WS = "$product_tour_last_seen_date",
      PS = "$product_tour_type",
      oS = AC("[RateLimiter]");
    var OS = class {
      constructor(rr) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = rr => {
          const Lr = rr.text;
          if (Lr && Lr.length) try {
            (JSON.parse(Lr).quota_limited || []).forEach((rr => {
              oS.info(`${rr||"events"} is quota limited.`), this.serverLimits[rr] = (new Date).getTime() + 6e4
            }))
          } catch (rr) {
            return void oS.warn(`could not rate limit - continuing. Error: "${null==rr?void 0:rr.message}"`, {
              text: Lr
            })
          }
        }, this.instance = rr, this.lastEventRateLimited = this.clientRateLimitContext(!0).isRateLimited
      }
      get captureEventsPerSecond() {
        var rr;
        return (null === (rr = this.instance.config.rate_limiting) || void 0 === rr ? void 0 : rr.events_per_second) || 10
      }
      get captureEventsBurstLimit() {
        var rr;
        return Math.max((null === (rr = this.instance.config.rate_limiting) || void 0 === rr ? void 0 : rr.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
      }
      clientRateLimitContext() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        var Lr, tr, pr;
        const {
          captureEventsBurstLimit: sr,
          captureEventsPerSecond: Kr
        } = this, Cr = (new Date).getTime(), br = null !== (Lr = null === (tr = this.instance.persistence) || void 0 === tr ? void 0 : tr.get_property("$capture_rate_limit")) && void 0 !== Lr ? Lr : {
          tokens: sr,
          last: Cr
        };
        br.tokens += (Cr - br.last) / 1e3 * Kr, br.last = Cr, br.tokens > sr && (br.tokens = sr);
        const kr = 1 > br.tokens;
        if (kr || rr || (br.tokens = Math.max(0, br.tokens - 1)), kr && !rr) {
          const rr = (Yt(br.dropped) ? br.dropped : 0) + 1;
          br.dropped = rr, !this.lastEventRateLimited && this._captureWarning(rr) && (br.dropped = 0)
        }
        return this.lastEventRateLimited = kr, null === (pr = this.instance.persistence) || void 0 === pr || pr.set_property("$capture_rate_limit", br), {
          isRateLimited: kr,
          remainingTokens: br.tokens
        }
      }
      _isPropertyAllowed(rr) {
        const Lr = this.instance.config.property_denylist;
        return !xt(Lr) || !Lr.includes(rr)
      }
      _triggeringPage() {
        var rr;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == rt ? void 0 : rt.pathname)) return `${null!==(rr=rt.origin)&&void 0!==rr?rr:""}${rt.pathname}`
      }
      _captureWarning(rr) {
        var Lr, tr;
        const {
          captureEventsBurstLimit: pr,
          captureEventsPerSecond: sr
        } = this, Kr = this._triggeringPage(), Cr = this._isPropertyAllowed("$session_id") ? null === (Lr = (tr = this.instance).get_session_id) || void 0 === Lr ? void 0 : Lr.call(tr) : void 0, br = [`${rr} event(s) dropped since the last warning`, Kr ? `triggered on ${Kr}` : void 0, Cr ? `session ${Cr}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${br}. Config is set to ${sr} events per second and ${pr} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(rr) {
        const Lr = this.serverLimits[rr || "events"] || !1;
        return !1 !== Lr && (new Date).getTime() < Lr
      }
    };
    const AS = AC("[RemoteConfig]");
    var dS = class {
      constructor(rr) {
        this._instance = rr
      }
      get remoteConfig() {
        var rr;
        return null === (rr = bt._POSTHOG_REMOTE_CONFIG) || void 0 === rr || null === (rr = rr[this._instance.config.token]) || void 0 === rr ? void 0 : rr.config
      }
      _loadRemoteConfigJs(rr) {
        var Lr, tr, pr;
        (null === (Lr = bt.__PosthogExtensions__) || void 0 === Lr ? void 0 : Lr.loadExternalDependency) ? null === (tr = bt.__PosthogExtensions__) || void 0 === tr || null === (pr = tr.loadExternalDependency) || void 0 === pr || pr.call(tr, this._instance, "remote-config", (() => rr(this.remoteConfig))): rr()
      }
      _loadRemoteConfigJSON(rr) {
        this._instance._send_request({
          method: "GET",
          url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
          callback: rr
        })
      }
      load() {
        try {
          if (this.remoteConfig) return AS.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void AS.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((rr => {
            if (!rr) return AS.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((rr => {
              this._onRemoteConfig(rr.json, rr)
            }));
            this._onRemoteConfig(rr)
          }))
        } catch (pr) {
          AS.error("Error loading remote config", pr), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(rr, Lr) {
        !rr && Lr && (0 === Lr.statusCode ? Lr.error || AS.warn("Failed to fetch remote config from PostHog.") : AS.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(rr ? {
            ok: !0,
            config: rr
          } : {
            ok: !1
          })
        } catch (rr) {
          AS.error("Error applying remote config", rr)
        }
        if (!1 !== (null == rr ? void 0 : rr.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var tr;
          null === (tr = this._instance.featureFlags) || void 0 === tr || tr.ensureFlagsLoaded()
        } catch (rr) {
          AS.error("Error loading feature flags", rr)
        }
      }
    };
    var IS = Uint8Array,
      XS = Uint16Array,
      MS = Uint32Array,
      hS = new IS([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      mS = new IS([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      GS = new IS([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      QS = function(rr, Lr) {
        for (var tr = new XS(31), pr = 0; 31 > pr; ++pr) tr[pr] = Lr += 1 << rr[pr - 1];
        var sr = new MS(tr[30]);
        for (pr = 1; 30 > pr; ++pr)
          for (var Kr = tr[pr]; tr[pr + 1] > Kr; ++Kr) sr[Kr] = Kr - tr[pr] << 5 | pr;
        return [tr, sr]
      },
      VS = QS(hS, 2),
      zS = VS[1];
    VS[0][28] = 258, zS[258] = 28;
    for (var US = QS(mS, 0)[1], rR = new XS(32768), LR = 0; 32768 > LR; ++LR) {
      var tR = (43690 & LR) >>> 1 | (21845 & LR) << 1;
      rR[LR] = ((65280 & (tR = (61680 & (tR = (52428 & tR) >>> 2 | (13107 & tR) << 2)) >>> 4 | (3855 & tR) << 4)) >>> 8 | (255 & tR) << 8) >>> 1
    }
    var pR = function(rr, Lr, tr) {
        for (var pr = rr.length, sr = 0, Kr = new XS(Lr); pr > sr; ++sr) ++Kr[rr[sr] - 1];
        var Cr, br = new XS(Lr);
        for (sr = 0; Lr > sr; ++sr) br[sr] = br[sr - 1] + Kr[sr - 1] << 1;
        if (tr) {
          Cr = new XS(1 << Lr);
          var kr = 15 - Lr;
          for (sr = 0; pr > sr; ++sr)
            if (rr[sr])
              for (var Sr = sr << 4 | rr[sr], Rr = Lr - rr[sr], Nr = br[rr[sr] - 1]++ << Rr, yr = Nr | (1 << Rr) - 1; yr >= Nr; ++Nr) Cr[rR[Nr] >>> kr] = Sr
        } else
          for (Cr = new XS(pr), sr = 0; pr > sr; ++sr) Cr[sr] = rR[br[rr[sr] - 1]++] >>> 15 - rr[sr];
        return Cr
      },
      sR = new IS(288);
    for (LR = 0; 144 > LR; ++LR) sR[LR] = 8;
    for (LR = 144; 256 > LR; ++LR) sR[LR] = 9;
    for (LR = 256; 280 > LR; ++LR) sR[LR] = 7;
    for (LR = 280; 288 > LR; ++LR) sR[LR] = 8;
    var KR = new IS(32);
    for (LR = 0; 32 > LR; ++LR) KR[LR] = 5;
    var CR = pR(sR, 9, 0),
      bR = pR(KR, 5, 0),
      kR = function(rr) {
        return (rr / 8 | 0) + (7 & rr && 1)
      },
      SR = function(rr, Lr, tr) {
        (null == Lr || 0 > Lr) && (Lr = 0), (null == tr || tr > rr.length) && (tr = rr.length);
        var pr = new(rr instanceof XS ? XS : rr instanceof MS ? MS : IS)(tr - Lr);
        return pr.set(rr.subarray(Lr, tr)), pr
      },
      RR = function(rr, Lr, tr) {
        var pr = Lr / 8 | 0;
        rr[pr] |= tr <<= 7 & Lr, rr[pr + 1] |= tr >>> 8
      },
      NR = function(rr, Lr, tr) {
        var pr = Lr / 8 | 0;
        rr[pr] |= tr <<= 7 & Lr, rr[pr + 1] |= tr >>> 8, rr[pr + 2] |= tr >>> 16
      },
      yR = function(rr, Lr) {
        for (var tr = [], pr = 0; rr.length > pr; ++pr) rr[pr] && tr.push({
          s: pr,
          f: rr[pr]
        });
        var sr = tr.length,
          Kr = tr.slice();
        if (!sr) return [new IS(0), 0];
        if (1 == sr) {
          var Cr = new IS(tr[0].s + 1);
          return Cr[tr[0].s] = 1, [Cr, 1]
        }
        tr.sort((function(rr, Lr) {
          return rr.f - Lr.f
        })), tr.push({
          s: -1,
          f: 25001
        });
        var br = tr[0],
          kr = tr[1],
          Sr = 0,
          Rr = 1,
          Nr = 2;
        for (tr[0] = {
            s: -1,
            f: br.f + kr.f,
            l: br,
            r: kr
          }; Rr != sr - 1;) br = tr[tr[Nr].f > tr[Sr].f ? Sr++ : Nr++], kr = tr[Sr != Rr && tr[Nr].f > tr[Sr].f ? Sr++ : Nr++], tr[Rr++] = {
          s: -1,
          f: br.f + kr.f,
          l: br,
          r: kr
        };
        var yr = Kr[0].s;
        for (pr = 1; sr > pr; ++pr) Kr[pr].s > yr && (yr = Kr[pr].s);
        var qr = new XS(yr + 1),
          Br = qR(tr[Rr - 1], qr, 0);
        if (Br > Lr) {
          pr = 0;
          var ar = 0,
            er = Br - Lr,
            Zr = 1 << er;
          for (Kr.sort((function(rr, Lr) {
              return qr[Lr.s] - qr[rr.s] || rr.f - Lr.f
            })); sr > pr; ++pr) {
            var vr = Kr[pr].s;
            if (Lr >= qr[vr]) break;
            ar += Zr - (1 << Br - qr[vr]), qr[vr] = Lr
          }
          for (ar >>>= er; ar > 0;) {
            var wr = Kr[pr].s;
            Lr > qr[wr] ? ar -= 1 << Lr - qr[wr]++ - 1 : ++pr
          }
          for (; pr >= 0 && ar; --pr) {
            var xr = Kr[pr].s;
            qr[xr] == Lr && (--qr[xr], ++ar)
          }
          Br = Lr
        }
        return [new IS(qr), Br]
      },
      qR = function(rr, Lr, tr) {
        return -1 == rr.s ? Math.max(qR(rr.l, Lr, tr + 1), qR(rr.r, Lr, tr + 1)) : Lr[rr.s] = tr
      },
      BR = function(rr) {
        for (var Lr = rr.length; Lr && !rr[--Lr];);
        for (var tr = new XS(++Lr), pr = 0, sr = rr[0], Kr = 1, Cr = function(rr) {
            tr[pr++] = rr
          }, br = 1; Lr >= br; ++br)
          if (rr[br] == sr && br != Lr) ++Kr;
          else {
            if (!sr && Kr > 2) {
              for (; Kr > 138; Kr -= 138) Cr(32754);
              Kr > 2 && (Cr(Kr > 10 ? Kr - 11 << 5 | 28690 : Kr - 3 << 5 | 12305), Kr = 0)
            } else if (Kr > 3) {
              for (Cr(sr), --Kr; Kr > 6; Kr -= 6) Cr(8304);
              Kr > 2 && (Cr(Kr - 3 << 5 | 8208), Kr = 0)
            }
            for (; Kr--;) Cr(sr);
            Kr = 1, sr = rr[br]
          } return [tr.subarray(0, pr), Lr]
      },
      aR = function(rr, Lr) {
        for (var tr = 0, pr = 0; Lr.length > pr; ++pr) tr += rr[pr] * Lr[pr];
        return tr
      },
      eR = function(rr, Lr, tr) {
        var pr = tr.length,
          sr = kR(Lr + 2);
        rr[sr] = 255 & pr, rr[sr + 1] = pr >>> 8, rr[sr + 2] = 255 ^ rr[sr], rr[sr + 3] = 255 ^ rr[sr + 1];
        for (var Kr = 0; pr > Kr; ++Kr) rr[sr + Kr + 4] = tr[Kr];
        return 8 * (sr + 4 + pr)
      },
      ZR = function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr) {
        RR(Lr, Rr++, tr), ++sr[256];
        for (var Nr = yR(sr, 15), yr = Nr[0], qr = Nr[1], Br = yR(Kr, 15), ar = Br[0], er = Br[1], Zr = BR(yr), vr = Zr[0], wr = Zr[1], xr = BR(ar), jr = xr[0], gr = xr[1], cr = new XS(19), lr = 0; vr.length > lr; ++lr) cr[31 & vr[lr]]++;
        for (lr = 0; jr.length > lr; ++lr) cr[31 & jr[lr]]++;
        for (var fr = yR(cr, 7), ur = fr[0], Hr = fr[1], Er = 19; Er > 4 && !ur[GS[Er - 1]]; --Er);
        var Yr, Fr, ir, nr, Dr = Sr + 5 << 3,
          Tr = aR(sr, sR) + aR(Kr, KR) + Cr,
          Jr = aR(sr, yr) + aR(Kr, ar) + Cr + 14 + 3 * Er + aR(cr, ur) + (2 * cr[16] + 3 * cr[17] + 7 * cr[18]);
        if (Tr >= Dr && Jr >= Dr) return eR(Lr, Rr, rr.subarray(kr, kr + Sr));
        if (RR(Lr, Rr, 1 + (Tr > Jr)), Rr += 2, Tr > Jr) {
          Yr = pR(yr, qr, 0), Fr = yr, ir = pR(ar, er, 0), nr = ar;
          var Wr = pR(ur, Hr, 0);
          for (RR(Lr, Rr, wr - 257), RR(Lr, Rr + 5, gr - 1), RR(Lr, Rr + 10, Er - 4), Rr += 14, lr = 0; Er > lr; ++lr) RR(Lr, Rr + 3 * lr, ur[GS[lr]]);
          Rr += 3 * Er;
          for (var Pr = [vr, jr], or = 0; 2 > or; ++or) {
            var Or = Pr[or];
            for (lr = 0; Or.length > lr; ++lr) RR(Lr, Rr, Wr[Ar = 31 & Or[lr]]), Rr += ur[Ar], Ar > 15 && (RR(Lr, Rr, Or[lr] >>> 5 & 127), Rr += Or[lr] >>> 12)
          }
        } else Yr = CR, Fr = sR, ir = bR, nr = KR;
        for (lr = 0; br > lr; ++lr)
          if (pr[lr] > 255) {
            var Ar;
            NR(Lr, Rr, Yr[257 + (Ar = pr[lr] >>> 18 & 31)]), Rr += Fr[Ar + 257], Ar > 7 && (RR(Lr, Rr, pr[lr] >>> 23 & 31), Rr += hS[Ar]);
            var dr = 31 & pr[lr];
            NR(Lr, Rr, ir[dr]), Rr += nr[dr], dr > 3 && (NR(Lr, Rr, pr[lr] >>> 5 & 8191), Rr += mS[dr])
          } else NR(Lr, Rr, Yr[pr[lr]]), Rr += Fr[pr[lr]];
        return NR(Lr, Rr, Yr[256]), Rr + Fr[256]
      },
      vR = new MS([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      wR = (new IS(0), function() {
        for (var rr = new MS(256), Lr = 0; 256 > Lr; ++Lr) {
          for (var tr = Lr, pr = 9; --pr;) tr = (1 & tr && 3988292384) ^ tr >>> 1;
          rr[Lr] = tr
        }
        return rr
      }()),
      xR = function(rr, Lr, tr) {
        for (; tr; ++Lr) rr[Lr] = tr, tr >>>= 8
      };
    const jR = !!tt || !!Lt,
      gR = new WeakMap,
      cR = "text/plain";
    let lR = 0,
      fR = !1;
    const uR = (rr, Lr) => {
        const [tr, pr] = rr.split("#"), [sr, Kr] = tr.split("?");
        if (!Kr) return rr;
        const Cr = Kr.split("&").filter((rr => rr.split("=")[0] !== Lr)).join("&");
        return `${sr}${Cr?`?${Cr}`:""}${pr?`#${pr}`:""}`
      },
      HR = function(rr, Lr) {
        let tr = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var pr;
        const [sr, Kr] = rr.split("?"), Cr = xs({}, Lr), br = null !== (pr = null == Kr ? void 0 : Kr.split("&").map((rr => {
          var Lr;
          const [pr, sr] = rr.split("="), Kr = tr && null !== (Lr = Cr[pr]) && void 0 !== Lr ? Lr : sr;
          return delete Cr[pr], `${pr}=${Kr}`
        }))) && void 0 !== pr ? pr : [], kr = function(rr) {
          let Lr, tr, pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const sr = [];
          return IC(rr, (function(rr, pr) {
            lt(rr) || lt(pr) || "undefined" === pr || (Lr = encodeURIComponent((rr => rr instanceof File)(rr) ? rr.name : rr.toString()), tr = encodeURIComponent(pr), sr[sr.length] = tr + "=" + Lr)
          })), sr.join(pr)
        }(Cr);
        return kr && br.push(kr), br.length > 0 ? `${sr}?${br.join("&")}` : sr
      },
      ER = rr => {
        if (rr._encodedBody) return rr._encodedBody;
        const {
          data: Lr,
          compression: tr
        } = rr;
        if (!Lr) return;
        if (tr === xS.GZipJS) {
          const rr = function(rr, Lr) {
            void 0 === Lr && (Lr = {});
            var tr = function() {
                var rr = 4294967295;
                return {
                  p(Lr) {
                    for (var tr = rr, pr = 0; Lr.length > pr; ++pr) tr = wR[255 & tr ^ Lr[pr]] ^ tr >>> 8;
                    rr = tr
                  },
                  d: () => 4294967295 ^ rr
                }
              }(),
              pr = rr.length;
            tr.p(rr);
            var sr, Kr, Cr, br, kr = (br = 10 + ((sr = Lr).filename && sr.filename.length + 1 || 0), function(rr, Lr, tr, pr, sr, Kr) {
                var Cr = rr.length,
                  br = new IS(pr + Cr + 5 * (1 + Math.floor(Cr / 7e3)) + 8),
                  kr = br.subarray(pr, br.length - 8),
                  Sr = 0;
                if (!Lr || 8 > Cr)
                  for (var Rr = 0; Cr >= Rr; Rr += 65535) {
                    var Nr = Rr + 65535;
                    Cr > Nr ? Sr = eR(kr, Sr, rr.subarray(Rr, Nr)) : (kr[Rr] = Kr, Sr = eR(kr, Sr, rr.subarray(Rr, Cr)))
                  } else {
                    for (var yr = vR[Lr - 1], qr = yr >>> 13, Br = 8191 & yr, ar = (1 << tr) - 1, er = new XS(32768), Zr = new XS(ar + 1), vr = Math.ceil(tr / 3), wr = 2 * vr, xr = function(Lr) {
                        return (rr[Lr] ^ rr[Lr + 1] << vr ^ rr[Lr + 2] << wr) & ar
                      }, jr = new MS(25e3), gr = new XS(288), cr = new XS(32), lr = 0, fr = 0, ur = (Rr = 0, 0), Hr = 0, Er = 0; Cr > Rr; ++Rr) {
                      var Yr = xr(Rr),
                        Fr = 32767 & Rr,
                        ir = Zr[Yr];
                      if (er[Fr] = ir, Zr[Yr] = Fr, Rr >= Hr) {
                        var nr = Cr - Rr;
                        if ((lr > 7e3 || ur > 24576) && nr > 423) {
                          Sr = ZR(rr, kr, 0, jr, gr, cr, fr, ur, Er, Rr - Er, Sr), ur = lr = fr = 0, Er = Rr;
                          for (var Dr = 0; 286 > Dr; ++Dr) gr[Dr] = 0;
                          for (Dr = 0; 30 > Dr; ++Dr) cr[Dr] = 0
                        }
                        var Tr = 2,
                          Jr = 0,
                          Wr = Br,
                          Pr = Fr - ir & 32767;
                        if (nr > 2 && Yr == xr(Rr - Pr))
                          for (var or = Math.min(qr, nr) - 1, Or = Math.min(32767, Rr), Ar = Math.min(258, nr); Or >= Pr && --Wr && Fr != ir;) {
                            if (rr[Rr + Tr] == rr[Rr + Tr - Pr]) {
                              for (var dr = 0; Ar > dr && rr[Rr + dr] == rr[Rr + dr - Pr]; ++dr);
                              if (dr > Tr) {
                                if (Tr = dr, Jr = Pr, dr > or) break;
                                var Ir = Math.min(Pr, dr - 2),
                                  Xr = 0;
                                for (Dr = 0; Ir > Dr; ++Dr) {
                                  var Mr = Rr - Pr + Dr + 32768 & 32767,
                                    hr = Mr - er[Mr] + 32768 & 32767;
                                  hr > Xr && (Xr = hr, ir = Mr)
                                }
                              }
                            }
                            Pr += (Fr = ir) - (ir = er[Fr]) + 32768 & 32767
                          }
                        if (Jr) {
                          jr[ur++] = 268435456 | zS[Tr] << 18 | US[Jr];
                          var mr = 31 & zS[Tr],
                            Gr = 31 & US[Jr];
                          fr += hS[mr] + mS[Gr], ++gr[257 + mr], ++cr[Gr], Hr = Rr + Tr, ++lr
                        } else jr[ur++] = rr[Rr], ++gr[rr[Rr]]
                      }
                    }
                    Sr = ZR(rr, kr, Kr, jr, gr, cr, fr, ur, Er, Rr - Er, Sr)
                  }
                return SR(br, 0, pr + kR(Sr) + 8)
              }(Kr = rr, null == (Cr = Lr).level ? 6 : Cr.level, null == Cr.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Kr.length)))) : 12 + Cr.mem, br, 0, !0)),
              Sr = kr.length;
            return function(rr, Lr) {
              var tr = Lr.filename;
              if (rr[0] = 31, rr[1] = 139, rr[2] = 8, rr[8] = 2 > Lr.level ? 4 : 9 == Lr.level ? 2 : 0, rr[9] = 3, 0 != Lr.mtime && xR(rr, 4, Math.floor(new Date(Lr.mtime || Date.now()) / 1e3)), tr) {
                rr[3] = 8;
                for (var pr = 0; tr.length >= pr; ++pr) rr[pr + 10] = tr.charCodeAt(pr)
              }
            }(kr, Lr), xR(kr, Sr - 8, tr.d()), xR(kr, Sr - 4, pr), kr
          }(function(rr) {
            var Lr = rr.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(rr);
            for (var tr = new IS(rr.length + (rr.length >>> 1)), pr = 0, sr = function(rr) {
                tr[pr++] = rr
              }, Kr = 0; Lr > Kr; ++Kr) {
              if (pr + 5 > tr.length) {
                var Cr = new IS(pr + 8 + (Lr - Kr << 1));
                Cr.set(tr), tr = Cr
              }
              var br = rr.charCodeAt(Kr);
              128 > br ? sr(br) : 2048 > br ? (sr(192 | br >>> 6), sr(128 | 63 & br)) : br > 55295 && 57344 > br ? (sr(240 | (br = 65536 + (1047552 & br) | 1023 & rr.charCodeAt(++Kr)) >>> 18), sr(128 | br >>> 12 & 63), sr(128 | br >>> 6 & 63), sr(128 | 63 & br)) : (sr(224 | br >>> 12), sr(128 | br >>> 6 & 63), sr(128 | 63 & br))
            }
            return SR(tr, 0, pr)
          }(Ak(Lr)), {
            mtime: 0
          });
          return {
            contentType: cR,
            body: rr.buffer.slice(rr.byteOffset, rr.byteOffset + rr.byteLength),
            estimatedSize: rr.byteLength
          }
        }
        if (tr === xS.Base64) {
          const rr = function(rr) {
              return rr ? btoa(encodeURIComponent(rr).replace(/%([0-9A-F]{2})/g, ((rr, Lr) => String.fromCharCode(parseInt(Lr, 16))))) : rr
            }(Ak(Lr)),
            tr = (rr => "data=" + encodeURIComponent("string" == typeof rr ? rr : Ak(rr)))(rr);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: tr,
            estimatedSize: new Blob([tr]).size
          }
        }
        const pr = Ak(Lr);
        return {
          contentType: "application/json",
          body: pr,
          estimatedSize: new Blob([pr]).size
        }
      },
      YR = rr => {
        const Lr = () => "sendBeacon" === rr.transport ? {
          url: HR(rr.url, {
            compression: xS.Base64
          }),
          encodedBody: ER(xs(xs({}, rr), {}, {
            compression: xS.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: uR(rr.url, "compression"),
          encodedBody: ER(xs(xs({}, rr), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let tr;
        try {
          tr = ER(rr)
        } catch (tr) {
          if (gK(rr.compression, Ik(rr.url, "compression"))) return OC.error("Failed to gzip request body, sending uncompressed payload", tr), Lr();
          throw tr
        }
        return tr && gK(rr.compression, Ik(rr.url, "compression")) && !((pr = tr.body) instanceof ArrayBuffer ? jK(new Uint8Array(pr)) : ArrayBuffer.isView(pr) && jK(new Uint8Array(pr.buffer, pr.byteOffset, pr.byteLength))) ? (fR = !0, Lr()) : {
          url: rr.url,
          encodedBody: tr
        };
        var pr
      },
      FR = rr => {
        try {
          return YR(rr)
        } catch (Kr) {
          var Lr;
          return OC.error(Kr), void(null === (Lr = rr.callback) || void 0 === Lr || Lr.call(rr, {
            statusCode: 0,
            error: Kr
          }))
        }
      },
      iR = function() {
        var rr = Xt((function*(rr) {
          const Lr = yield function(rr) {
            return EK.apply(this, arguments)
          }(Ak(rr.data), Kr.DEBUG, {
            rethrow: !0
          });
          if (!Lr) return rr;
          const tr = yield Lr.arrayBuffer();
          return xs(xs({}, rr), {}, {
            _encodedBody: {
              contentType: cR,
              body: tr,
              estimatedSize: tr.byteLength
            }
          })
        }));
        return function(Lr) {
          return rr.apply(this, arguments)
        }
      }(),
      nR = /Failed to fetch|NetworkError|Load failed/i,
      DR = rr => "TypeError" === (null == rr ? void 0 : rr.name) && nR.test((null == rr ? void 0 : rr.message) || ""),
      TR = rr => {
        try {
          const Lr = function(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof rr || !rr) return;
            const tr = rr.trim(),
              pr = /^\d+\s*,/.test(tr) ? tr.slice(0, tr.indexOf(",")).trim() : tr;
            if (/^\d+$/.test(pr)) {
              const rr = 1e3 * Math.min(Number(pr), 300);
              return rr > 0 ? rr : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(pr)) return;
            const sr = /^\w{3} \w{3} /.test(pr) ? pr + " GMT" : pr,
              Kr = Date.parse(sr) - Lr;
            return Number.isFinite(Kr) && Kr > 0 ? Math.min(Kr, bs) : void 0
          }(rr());
          return lt(Lr) ? void 0 : Math.min(Lr, 3e4)
        } catch (rr) {
          return
        }
      },
      JR = rr => {
        const Lr = FR(rr);
        if (!Lr) return;
        const tr = new tt;
        gR.set(tr, !0);
        const {
          url: pr,
          encodedBody: sr
        } = Lr;
        tr.open(rr.method || "GET", pr, !0);
        const {
          contentType: Kr,
          body: Cr
        } = null != sr ? sr : {};
        IC(rr.headers, (function(rr, Lr) {
          tr.setRequestHeader(Lr, rr)
        })), Kr && tr.setRequestHeader("Content-Type", Kr), rr.timeout && (tr.timeout = rr.timeout), tr.onreadystatechange = () => {
          if (4 === tr.readyState) {
            var Lr;
            const pr = {
              statusCode: tr.status,
              text: tr.responseText
            };
            if (200 === tr.status) try {
              pr.json = JSON.parse(tr.responseText)
            } catch (rr) {}
            null === (Lr = rr.callback) || void 0 === Lr || Lr.call(rr, pr, TR((() => tr.getResponseHeader("Retry-After"))))
          }
        }, tr.send(Cr)
      },
      WR = rr => {
        const Lr = FR(rr);
        if (!Lr) return;
        const {
          url: tr,
          encodedBody: pr
        } = Lr, {
          contentType: sr,
          body: Kr,
          estimatedSize: Cr
        } = null != pr ? pr : {}, br = new Headers;
        IC(rr.headers, (function(rr, Lr) {
          br.append(Lr, rr)
        })), sr && br.append("Content-Type", sr);
        let kr = null,
          Sr = !1;
        if (pt) {
          const Lr = new pt;
          kr = {
            signal: Lr.signal,
            timeout: setTimeout((() => {
              Sr = !0;
              try {
                Lr.abort(Ns("AbortError", "PostHog request timed out" + ((tr = rr.timeout) ? ` after ${tr}ms` : "")))
              } catch (rr) {
                Nr(rr)
              }
              var tr
            }), rr.timeout)
          }
        }
        let Rr = !1;
        const Nr = Lr => {
          var tr;
          Rr || (Rr = !0, Sr && "AbortError" === (null == Lr ? void 0 : Lr.name) || DR(Lr) ? OC.warn(Lr) : OC.error(Lr), null === (tr = rr.callback) || void 0 === tr || tr.call(rr, {
            statusCode: 0,
            error: Lr
          }))
        };
        let yr = 0;
        const qr = () => {
          lR -= yr, yr = 0, kr && clearTimeout(kr.timeout)
        };
        try {
          const Lr = xs({
              method: (null == rr ? void 0 : rr.method) || "GET",
              headers: br,
              referrerPolicy: "strict-origin",
              body: Kr,
              signal: null == kr ? void 0 : kr.signal
            }, rr.fetchOptions),
            pr = null != Cr ? Cr : lt(Kr) ? 0 : void 0;
          Lr.keepalive = "POST" === Lr.method && !rr._keepaliveDisabled && !1 !== Lr.keepalive && Lr.body === Kr && !lt(pr) && pr >= 0 && 52428.8 > lR + pr, Lr.keepalive && (yr = pr, lR += yr), Lt(tr, Lr).then((Lr => Lr.text().then((tr => {
            var pr;
            if (Rr) return;
            const sr = {
              statusCode: Lr.status,
              text: tr
            };
            if (200 === Lr.status) try {
              sr.json = JSON.parse(tr)
            } catch (rr) {
              OC.error(rr)
            }
            Rr = !0, qr(), null === (pr = rr.callback) || void 0 === pr || pr.call(rr, sr, TR((() => Lr.headers.get("Retry-After"))))
          })))).catch((rr => {
            qr(), Nr(rr)
          })).finally(qr)
        } catch (rr) {
          qr(), Nr(rr)
        }
      },
      PR = rr => {
        try {
          var Lr;
          const {
            url: tr,
            encodedBody: pr
          } = YR(rr), {
            contentType: sr,
            body: Kr,
            estimatedSize: Cr
          } = null != pr ? pr : {};
          if (!Kr) return;
          const br = Kr instanceof Blob ? Kr : new Blob([Kr], {
            type: sr
          });
          if (zL.sendBeacon(tr, br)) return;
          const kr = xt(rr.data) ? rr.data : null === (Lr = rr.data) || void 0 === Lr ? void 0 : Lr.batch;
          if (xt(kr) && kr.length > 1 && (null != Cr ? Cr : 0) > 16384) {
            const Lr = Math.ceil(kr.length / 2),
              tr = Lr => xt(rr.data) ? Lr : xs(xs({}, rr.data), {}, {
                batch: Lr
              });
            return PR(xs(xs({}, rr), {}, {
              data: tr(kr.slice(0, Lr))
            })), void PR(xs(xs({}, rr), {}, {
              data: tr(kr.slice(Lr))
            }))
          }
          OC.warn(`Beacon of ~${null!=Cr?Cr:0} bytes was rejected by the browser, falling back to ${Lt?"fetch":"XHR"}`), Lt ? WR(xs(xs({}, rr), {}, {
            _keepaliveDisabled: !0
          })) : JR(rr)
        } catch (rr) {
          OC.warn("Beacon send failed", rr)
        }
      },
      oR = (rr, Lr, tr, pr) => {
        const sr = "query" === pr ? "POST" === Lr ? "sent_at" : "_" : void 0;
        return HR(tr === xS.GZipJS ? uR(rr, "compression") : rr, xs(xs({}, sr ? {
          [sr]: Date.now().toString()
        } : {}), tr === xS.GZipJS ? {} : {
          compression: tr
        }))
      },
      OR = (() => {
        const rr = [];
        return Lt && rr.push({
          transport: "fetch",
          method: WR
        }), tt && rr.push({
          transport: "XHR",
          method: JR
        }), (null == zL ? void 0 : zL.sendBeacon) && rr.push({
          transport: "sendBeacon",
          method: PR
        }), rr
      })();
    let AR = !jR && -1 === (null == Kt ? void 0 : Kt.indexOf("MSIE")) && -1 === (null == Kt ? void 0 : Kt.indexOf("Mozilla"));

    function dR(rr, Lr, tr) {
      var pr, sr, Kr;
      tr && (Lr = xs(xs({}, Lr), {}, {
        callback: rr => tr(rr)
      })), rr.__loaded ? AR ? rr.__request_queue.push(Lr) : rr.rateLimiter.isServerRateLimited(Lr.batchKey) ? Lr.fireCallbackOnDrop && (null === (sr = Lr.callback) || void 0 === sr || sr.call(Lr, {
        statusCode: 429
      })) : (Lr.transport = Lr.transport || rr.config.api_transport, Lr.headers = xs(xs({}, rr.config.request_headers), Lr.headers), Lr.compression = "best-available" === Lr.compression ? null !== (pr = rr.compression) && void 0 !== pr ? pr : Lr.compressionFallback : Lr.compression, (lt(rr.config.disable_beacon) ? rr.config.__preview_disable_beacon : rr.config.disable_beacon) && (Lr.disableTransport = ["sendBeacon"]), Lr.fetchOptions = Lr.fetchOptions || rr.config.fetch_options, ((rr, Lr) => {
        var tr, pr, sr;
        const Kr = xs(xs({}, rr), {}, {
          callback: null != Lr ? Lr : Lr => {
            var tr;
            return null === (tr = rr.callback) || void 0 === tr ? void 0 : tr.call(rr, Lr)
          }
        });
        Kr.timeout = Kr.timeout || 6e4;
        const Cr = null !== (tr = Kr.transport) && void 0 !== tr ? tr : "fetch";
        "sendBeacon" === Cr && lt(Kr.compression) && Kr.data && (Kr.compression = xS.Base64), "POST" === Kr.method && Kr.data && ("capture-body" === Kr.timestampMode ? Kr.data = (rr => {
          var Lr, tr;
          const pr = (xt(rr) ? rr : [rr]).map((rr => xs(xs({}, rr), rr.timestamp instanceof Date && !isNaN(rr.timestamp.getTime()) ? {
              timestamp: rr.timestamp.toISOString()
            } : {}))),
            sr = pr[0];
          return {
            api_key: null !== (Lr = null == sr || null === (tr = sr.properties) || void 0 === tr ? void 0 : tr.token) && void 0 !== Lr ? Lr : null == sr ? void 0 : sr.token,
            batch: pr,
            sent_at: (new Date).toISOString()
          }
        })(Kr.data) : "body" === Kr.timestampMode && (Kr.data = function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return xt(rr) ? rr.map((rr => xs(xs({}, rr), {}, {
            sent_at: Lr
          }))) : xs(xs({}, rr), {}, {
            sent_at: Lr
          })
        }(Kr.data))), Kr.url = oR(Kr.url, Kr.method, Kr.compression, Kr.timestampMode);
        const br = OR.filter((rr => !Kr.disableTransport || !rr.transport || !Kr.disableTransport.includes(rr.transport))),
          kr = null !== (pr = null === (sr = function(rr, Lr) {
            for (let tr = 0; rr.length > tr; tr++)
              if (Lr(rr[tr])) return rr[tr]
          }(br, (rr => rr.transport === Cr))) || void 0 === sr ? void 0 : sr.method) && void 0 !== pr ? pr : br[0].method;
        if (!kr) throw new Error("No available transport method");
        const Sr = rr => {
          try {
            kr(rr)
          } catch (rr) {
            var Lr;
            DR(rr) ? OC.warn(rr) : OC.error(rr), null === (Lr = Kr.callback) || void 0 === Lr || Lr.call(Kr, {
              statusCode: 0,
              error: rr
            })
          }
        };
        "sendBeacon" !== Cr && !Kr.preferSyncCompression && Kr.data && Kr.compression === xS.GZipJS && st && "undefined" != typeof Promise && !fR ? iR(Kr).then((rr => {
          Sr(rr)
        })).catch((Lr => {
          if (cK(Lr)) return fR = !0, void Sr(xs(xs({}, Kr), {}, {
            compression: void 0,
            url: oR(rr.url, rr.method, void 0, rr.timestampMode)
          }));
          (rr => {
            if (!rr || "object" != typeof rr) return !1;
            const Lr = "name" in rr ? String(rr.name) : "";
            return cK(rr) || Lr === xK
          })(Lr) && (fR = !0), Sr(Kr)
        })) : Sr(Kr)
      })(Lr, ((pr, sr) => {
        var Kr, Cr, br;
        rr.rateLimiter.checkForLimiting(pr), 400 > pr.statusCode || null === (Kr = (Cr = rr.config).on_request_error) || void 0 === Kr || Kr.call(Cr, pr), tr ? tr(pr, sr) : null === (br = Lr.callback) || void 0 === br || br.call(Lr, pr)
      }))) : Lr.fireCallbackOnDrop && (null === (Kr = Lr.callback) || void 0 === Kr || Kr.call(Lr, {
        statusCode: 0
      }))
    }
    var IR = class {
      constructor(rr, Lr) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = Gt((null == Lr ? void 0 : Lr.flush_interval_ms) || 3e3, 250, 5e3, OC.createLogger("flush interval"), 3e3), this._sendRequest = rr
      }
      enqueue(rr) {
        this._queue.push(rr), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const rr = this._queue.length > 0 ? this._formatQueue() : {},
          Lr = Object.values(rr);
        [...Lr.filter((rr => 0 === rr.url.indexOf("/e"))), ...Lr.filter((rr => 0 !== rr.url.indexOf("/e")))].map((rr => {
          this._sendRequestSafely(xs(xs({}, rr), {}, {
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
          const rr = this._formatQueue();
          for (const Lr in rr) this._sendRequestSafely(rr[Lr])
        }
      }
      _sendRequestSafely(rr, Lr) {
        try {
          this._sendRequest(rr, Lr)
        } catch (rr) {
          OC.error(rr)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const rr = {},
          Lr = {};
        IC(this._queue, (tr => {
          var pr;
          const sr = tr,
            Kr = ((sr ? sr.batchKey : null) || sr.url) + (sr.batchGroup ? `:${sr.batchGroup}` : "");
          lt(rr[Kr]) && (rr[Kr] = xs(xs({}, sr), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Lr[Kr] = []), null === (pr = rr[Kr].data) || void 0 === pr || pr.push(sr.data), sr.callback && Lr[Kr].push(sr.callback)
        }));
        for (const tr in Lr) {
          const pr = Lr[tr];
          pr.length && (rr[tr].callback = rr => {
            for (const Lr of pr) Lr(rr)
          })
        }
        return this._queue = [], rr
      }
    };
    const XR = ["retriesPerformedSoFar"];
    var MR = class {
        constructor(rr) {
          this._instance = rr, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!lt(QL) && "onLine" in QL.navigator) {
            if (this._areWeOnline = QL.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, zC(QL, "online", this._onlineListener), zC(QL, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(rr, Lr) {
          let {
            retriesPerformedSoFar: tr
          } = rr, pr = YK(rr, XR);
          Ft(tr) && (pr.url = HR(pr.url, {
            retry_count: tr
          })), dR(this._instance, Lr ? xs(xs({}, pr), {}, {
            transport: Lr
          }) : pr, ((rr, Lr) => {
            var sr;
            if (200 !== rr.statusCode && (400 > rr.statusCode || rr.statusCode >= 500)) {
              if ((0 === rr.statusCode ? 3 : 10) > (null != tr ? tr : 0)) return void this._enqueue(xs({
                retriesPerformedSoFar: tr
              }, pr), Lr);
              0 === rr.statusCode && OC.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=tr?tr:0} retries.`)
            }
            null === (sr = pr.callback) || void 0 === sr || sr.call(pr, rr)
          }))
        }
        _enqueue(rr, Lr) {
          const tr = rr.retriesPerformedSoFar || 0;
          rr.retriesPerformedSoFar = tr + 1;
          const pr = Math.max(function(rr) {
              const Lr = 3e3 * Math.pow(2, rr),
                tr = Lr / 2,
                pr = Math.min(18e5, Lr),
                sr = (Math.random() - .5) * (pr - tr);
              return Math.ceil(pr + sr)
            }(tr), null != Lr ? Lr : 0),
            sr = Date.now() + pr;
          this._queue.push({
            retryAt: sr,
            requestOptions: rr
          });
          let Kr = `Enqueued failed request for retry in ${pr}`;
          navigator.onLine || (Kr += " (Browser is offline)"), OC.warn(Kr), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const rr = Date.now(),
            Lr = [],
            tr = this._queue.filter((tr => rr > tr.retryAt || (Lr.push(tr), !1)));
          if (this._queue = Lr, tr.length > 0)
            for (const {
                requestOptions: pr
              }
              of tr) this.retriableRequest(pr)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, lt(QL) || (this._onlineListener && (QL.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (QL.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: rr
            }
            of this._queue) try {
            this._instance._send_request(xs(xs({}, rr), {}, {
              callback: xt(rr.data) ? void 0 : rr.callback,
              transport: "sendBeacon"
            }))
          } catch (pr) {
            OC.error(pr)
          }
          this._queue = []
        }
      },
      hR = class {
        constructor(rr) {
          this._instance = rr, this._updateScrollData = () => {
            var rr, Lr, tr, pr;
            this._context || (this._context = {});
            const sr = this.scrollElement(),
              Kr = this.scrollY(),
              Cr = sr ? Math.max(0, sr.scrollHeight - sr.clientHeight) : 0,
              br = Kr + ((null == sr ? void 0 : sr.clientHeight) || 0),
              kr = (null == sr ? void 0 : sr.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Kr), this._context.maxScrollY = Math.max(Kr, null !== (rr = this._context.maxScrollY) && void 0 !== rr ? rr : 0), this._context.maxScrollHeight = Math.max(Cr, null !== (Lr = this._context.maxScrollHeight) && void 0 !== Lr ? Lr : 0), this._context.lastContentY = br, this._context.maxContentY = Math.max(br, null !== (tr = this._context.maxContentY) && void 0 !== tr ? tr : 0), this._context.maxContentHeight = Math.max(kr, null !== (pr = this._context.maxContentHeight) && void 0 !== pr ? pr : 0)
          }
        }
        get _scrollRoot() {
          return this._instance.config.scroll_root_selector
        }
        getContext() {
          return this._context
        }
        resetContext() {
          const rr = this._context;
          return this._context = void 0, setTimeout(this._updateScrollData, 0), rr
        }
        startMeasuringScrollPosition() {
          zC(QL, "scroll", this._updateScrollData, {
            capture: !0
          }), zC(QL, "scrollend", this._updateScrollData, {
            capture: !0
          }), zC(QL, "resize", this._updateScrollData)
        }
        scrollElement() {
          var rr;
          if (!this._scrollRoot) return null == QL || null === (rr = QL.document) || void 0 === rr ? void 0 : rr.documentElement;
          {
            const rr = xt(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const tr of rr) {
              var Lr;
              const rr = null == QL || null === (Lr = QL.document) || void 0 === Lr ? void 0 : Lr.querySelector(tr);
              if (rr) return rr
            }
          }
        }
        _scrollPosition(rr) {
          var Lr, tr;
          const pr = "y" === rr ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const rr = this.scrollElement();
            return rr && rr[pr] || 0
          }
          return QL ? "y" === rr ? QL.scrollY || QL.pageYOffset || (null === (Lr = QL.document) || void 0 === Lr || null === (Lr = Lr.documentElement) || void 0 === Lr ? void 0 : Lr.scrollTop) || 0 : QL.scrollX || QL.pageXOffset || (null === (tr = QL.document) || void 0 === tr || null === (tr = tr.documentElement) || void 0 === tr ? void 0 : tr.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const mR = rr => sS(null == rr ? void 0 : rr.config.mask_personal_data_properties, null == rr ? void 0 : rr.config.custom_personal_data_properties, null == rr ? void 0 : rr.config.disable_capture_url_hashes);
    var GR = class {
        constructor(rr, Lr, tr, pr) {
          this._onSessionIdCallback = rr => {
            const Lr = this._getStored();
            if (Lr && Lr.sessionId === rr) return;
            const tr = {
              sessionId: rr,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [wL]: tr
            })
          }, this._instance = rr, this._sessionIdManager = Lr, this._persistence = tr, this._sessionSourceParamGenerator = pr || mR, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[wL]
        }
        getSetOnceProps() {
          var rr;
          const Lr = null === (rr = this._getStored()) || void 0 === rr ? void 0 : rr.props;
          return Lr ? "r" in Lr ? KS(Lr, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Lr.referringDomain,
            $pathname: Lr.initialPathName,
            utm_source: Lr.utm_source,
            utm_campaign: Lr.utm_campaign,
            utm_medium: Lr.utm_medium,
            utm_content: Lr.utm_content,
            utm_term: Lr.utm_term
          } : {}
        }
        getSessionProps() {
          const rr = {};
          return IC(mC(this.getSetOnceProps()), ((Lr, tr) => {
            "$current_url" === tr && (tr = "url"), rr[`$session_entry_${Bt(tr)}`] = Lr
          })), rr
        }
      },
      QR = class {
        on(rr, Lr) {
          return this._events[rr] || (this._events[rr] = []), this._events[rr].push(Lr), () => {
            this._events[rr] = this._events[rr].filter((rr => rr !== Lr))
          }
        }
        emit(rr, Lr) {
          for (const tr of this._events[rr] || []) tr(Lr);
          for (const tr of this._events["*"] || []) tr(rr, Lr)
        }
        constructor() {
          this._events = {}
        }
      };
    const VR = AC("[SessionId]"),
      zR = 864e5;
    var UR = class {
      on(rr, Lr) {
        return this._eventEmitter.on(rr, Lr)
      }
      constructor(rr, Lr, tr) {
        var pr;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new QR, this._sessionHasBeenIdleTooLong = (rr, Lr) => !(!Ft(rr) || !Ft(Lr)) && Math.abs(rr - Lr) > this.sessionTimeoutMs, !rr.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === rr.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = rr.config, this._persistence = rr.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Lr || Cb, this._windowIdGenerator = tr || Cb;
        const sr = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * Gt(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, VR.createLogger("session_idle_timeout_seconds"), 1800), rr.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + sr + "_window_id", this._primary_window_exists_storage_key = "ph_" + sr + "_primary_window_exists", this._canUseSessionStorage()) {
          const rr = Hb._parse(this._window_id_storage_key),
            Lr = Hb._parse(this._primary_window_exists_storage_key);
          rr && !Lr ? this._windowId = rr : Hb._remove(this._window_id_storage_key), Hb._set(this._primary_window_exists_storage_key, !0)
        }(null === (pr = this._config.bootstrap) || void 0 === pr ? void 0 : pr.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(rr) {
        return lt(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(rr), this._sessionId && rr(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Lr => Lr !== rr))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && Hb._is_supported()
      }
      _setWindowId(rr) {
        rr !== this._windowId && (this._windowId = rr, this._canUseSessionStorage() && Hb._set(this._window_id_storage_key, rr))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? Hb._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(rr) {
        const Lr = this._lastPersistedActivityTimestamp;
        return !Ht(Lr) && !Ht(rr) && 5e3 > Math.abs(rr - Lr)
      }
      _setSessionId(rr, Lr, tr) {
        const pr = Lr !== this._sessionActivityTimestamp,
          sr = !(rr !== this._sessionId || tr !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = tr, this._sessionActivityTimestamp = Lr, this._sessionId = rr, sr && !pr || sr && this._isActivityChangeBelowGranularity(Lr) || (this._lastPersistedActivityTimestamp = Lr, this._persistence.register({
          [zr]: [Lr, rr, tr]
        }))
      }
      _useCrossTabRefreshHardening() {
        var rr;
        const Lr = null === (rr = this._config) || void 0 === rr ? void 0 : rr.persistence_save_debounce_ms;
        return Ft(Lr) && Lr > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(zr) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var rr;
        if (Ht(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Lr, tr] = this._getSessionId();
        Lr === this._sessionId && tr === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [zr]: [this._sessionActivityTimestamp, null !== (rr = this._sessionId) && void 0 !== rr ? rr : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [rr] = this._getSessionId(), Lr = Ft(rr) ? rr : 0, tr = Ft(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Lr, tr)
      }
      _isSessionIdleAfterCrossTabRefresh(rr) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(rr, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const rr = this._persistence.props[zr];
        return xt(rr) && 2 === rr.length && rr.push(rr[0]), rr || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const tr = (rr => {
              const Lr = rr.replace(/-/g, "");
              if (32 !== Lr.length) throw new Error("Not a valid UUID");
              if ("7" !== Lr[12]) throw new Error("Not a UUIDv7");
              return parseInt(Lr.substring(0, 12), 16)
            })(rr);
            return tr > Lr + 6e4 ? void VR.error("Bootstrap sessionID cannot be in the future") : tr
          } catch (rr) {
            return void VR.error("Invalid sessionID in bootstrap", rr)
          }
        }(rr);
        return !lt(tr) && (Lr ? this._pendingBootstrapSession = {
          sessionId: rr,
          sessionStartTimestamp: tr
        } : this._setSessionId(rr, (new Date).getTime(), tr), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && QL && (QL.removeEventListener(XL, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && Hb._remove(this._primary_window_exists_storage_key)
        }, zC(QL, XL, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const pr = Lr || (new Date).getTime(),
          sr = this._sessionId;
        if (tr) this._lastCookieSyncTimestamp = pr;
        else if (Ht(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > pr || pr - this._lastCookieSyncTimestamp >= 1e3) {
          var Kr, Cr;
          null === (Kr = (Cr = this._persistence).syncCookieProperties) || void 0 === Kr || Kr.call(Cr), this._lastCookieSyncTimestamp = pr
        }
        let [, br, kr] = this._getSessionId();
        const Sr = !lt(sr) && br !== sr,
          Rr = this._freshestActivityTimestamp();
        let Nr = this._getWindowId();
        const yr = this._pendingBootstrapSession,
          qr = !!yr && (yr.sessionStartTimestamp > pr + 6e4 || pr - yr.sessionStartTimestamp > zR),
          Br = yr ? qr : Ft(kr) && Math.abs(pr - kr) > zR;
        let ar = !1,
          er = Sr,
          Zr = !br || !!yr;
        const vr = br;
        let wr = !Zr && !rr && this._sessionHasBeenIdleTooLong(pr, Rr);
        if (wr && (wr = this._isSessionIdleAfterCrossTabRefresh(pr), wr || VR.info("cross-tab refresh kept the session alive", {
            sessionId: br
          }), [, br, kr] = this._getSessionId(), wr || (Zr = !br || !!yr)), Zr || wr || Br) {
          er = !1;
          const rr = yr && !qr;
          br = rr ? yr.sessionId : this._sessionIdGenerator(), Nr = this._windowIdGenerator(), VR.info("new session ID assigned", {
            sessionId: br,
            windowId: Nr,
            bootstrapped: !!rr,
            changeReason: {
              noSessionId: Zr,
              activityTimeout: wr,
              sessionPastMaximumLength: Br
            }
          }), kr = rr ? yr.sessionStartTimestamp : pr, this._pendingBootstrapSession = void 0, ar = !0
        } else Nr || (Nr = this._windowIdGenerator(), ar = !0), er = er || br !== vr, er && (VR.info("adopted cross-tab session id", {
          sessionId: br,
          windowId: Nr
        }), ar = !0);
        const xr = Ft(Rr) && rr && !Br ? Rr : pr,
          jr = Ft(kr) ? kr : (new Date).getTime();
        this._setWindowId(Nr), this._setSessionId(br, xr, jr), rr || this._resetIdleTimer();
        const gr = {
          noSessionId: Zr,
          activityTimeout: wr,
          sessionPastMaximumLength: Br,
          crossTabAdoption: er
        };
        return ar && this._sessionIdChangedHandlers.forEach((rr => rr(br, Nr, gr))), {
          sessionId: br,
          windowId: Nr,
          sessionStartTimestamp: jr,
          changeReason: ar ? gr : void 0,
          lastActivityTimestamp: Rr
        }
      }
      _resetIdleTimer() {
        this._destroyed || (clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = setTimeout((() => {
          if (!this._destroyed)
            if (this._isSessionIdleAfterCrossTabRefresh((new Date).getTime())) {
              const rr = this._sessionId;
              this.resetSessionId(), this._eventEmitter.emit("forcedIdleReset", {
                idleSessionId: rr
              })
            } else this._resetIdleTimer()
        }), 1.1 * this.sessionTimeoutMs))
      }
    };
    const rN = function(rr, Lr) {
      if (!rr) return !1;
      const tr = rr.userAgent;
      if (tr && mt(tr, Lr)) return !0;
      try {
        const tr = null == rr ? void 0 : rr.userAgentData;
        if ((null == tr ? void 0 : tr.brands) && tr.brands.some((rr => mt(null == rr ? void 0 : rr.brand, Lr)))) return !0
      } catch (rr) {}
      return !!rr.webdriver
    };

    function LN() {
      return (LN = Xt((function*() {
        const rr = null == zL ? void 0 : zL.userAgentData;
        if (null == rr ? void 0 : rr.getHighEntropyValues) try {
          const Lr = yield rr.getHighEntropyValues(["model"]), tr = null == Lr ? void 0 : Lr.model;
          return ft(tr) && tr.length > 0 ? tr : void 0
        } catch (rr) {
          return void OC.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", rr)
        }
      }))).apply(this, arguments)
    }

    function tN(rr, Lr) {
      let tr = `$survey_${Lr}/${rr.id}`;
      return rr.current_iteration && rr.current_iteration > 0 && (tr = `$survey_${Lr}/${rr.id}/${rr.current_iteration}`), tr
    }

    function pN(rr) {
      var Lr;
      return !!(null === (Lr = rr.conditions) || void 0 === Lr || null === (Lr = Lr.events) || void 0 === Lr || null === (Lr = Lr.values) || void 0 === Lr ? void 0 : Lr.length)
    }
    const sN = (rr, Lr) => {
        if (!(rr => {
            try {
              new RegExp(rr)
            } catch (rr) {
              return !1
            }
            return !0
          })(Lr)) return !1;
        try {
          return new RegExp(Lr).test(rr)
        } catch (rr) {
          return !1
        }
      },
      KN = rr => rr.toLowerCase(),
      CN = {
        exact: (rr, Lr) => Lr.some((Lr => rr.some((rr => Lr === rr)))),
        is_not: (rr, Lr) => Lr.every((Lr => rr.every((rr => Lr !== rr)))),
        regex: (rr, Lr) => Lr.some((Lr => rr.some((rr => sN(Lr, rr))))),
        not_regex: (rr, Lr) => Lr.every((Lr => rr.every((rr => !sN(Lr, rr))))),
        icontains: (rr, Lr) => Lr.map(KN).some((Lr => rr.map(KN).some((rr => Lr.includes(rr))))),
        not_icontains: (rr, Lr) => Lr.map(KN).every((Lr => rr.map(KN).every((rr => !Lr.includes(rr))))),
        gt: (rr, Lr) => Lr.some((Lr => {
          const tr = parseFloat(Lr);
          return !isNaN(tr) && rr.some((rr => tr > parseFloat(rr)))
        })),
        lt: (rr, Lr) => Lr.some((Lr => {
          const tr = parseFloat(Lr);
          return !isNaN(tr) && rr.some((rr => tr < parseFloat(rr)))
        }))
      };

    function bN(rr, Lr) {
      return !rr || Object.entries(rr).every((rr => {
        let [tr, pr] = rr;
        const sr = null == Lr ? void 0 : Lr[tr];
        if (null == sr) return !1;
        const Kr = CN[pr.operator];
        return !!Kr && Kr(pr.values.map(String), [String(sr)])
      }))
    }

    function kN(rr, Lr, tr) {
      return Ak({
        distinct_id: rr,
        userPropertiesToSet: Lr,
        userPropertiesToSetOnce: tr
      })
    }
    const SN = "custom",
      RN = "i.posthog.com",
      NN = /^\/static\//,
      yN = ["/s/", "/e/", "/i/"];
    var qN = class {
      constructor(rr) {
        this._regionCache = {}, this.instance = rr
      }
      get apiHost() {
        const rr = this.instance.config.api_host.trim().replace(/\/$/, "");
        return "https://app.posthog.com" === rr ? "https://us.i.posthog.com" : rr
      }
      get flagsApiHost() {
        const rr = this.instance.config.flags_api_host;
        return rr ? rr.trim().replace(/\/$/, "") : this.apiHost
      }
      get uiHost() {
        var rr;
        let Lr = null === (rr = this.instance.config.ui_host) || void 0 === rr ? void 0 : rr.replace(/\/$/, "");
        return Lr || (Lr = this.apiHost.replace(`.${RN}`, ".posthog.com")), "https://app.posthog.com" === Lr ? "https://us.posthog.com" : Lr
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : SN), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(rr) {
        if (!NN.test(rr)) return;
        const Lr = this.instance.config.asset_host;
        return "string" == typeof Lr && Lr.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(rr) {
        const Lr = dk(rr);
        return Lr ? Lr.protocol + "//" + Lr.host + Lr.pathname : void 0
      }
      _prepareEndpoint(rr, Lr, tr) {
        if ("ui" === rr) return tr;
        let pr = tr;
        const sr = this.instance.config.rewriteRequestPath;
        if (sr) {
          var Kr;
          const rr = (null === (Kr = dk(tr)) || void 0 === Kr ? void 0 : Kr.href) || tr;
          pr = sr(new URL(rr)).toString()
        }
        if (sr && "api" === rr && yN.some((rr => 0 === Lr.indexOf(rr)))) {
          const rr = this._urlKey(pr);
          if (rr) {
            const Lr = this.apiHost;
            let tr = this._ingestionEndpoints;
            (null == tr ? void 0 : tr.apiHost) === Lr && tr.rewriteRequestPath === sr || (tr = {
              apiHost: Lr,
              rewriteRequestPath: sr,
              urls: new Set
            }, this._ingestionEndpoints = tr), tr.urls.add(rr)
          }
        }
        return pr
      }
      isIngestionEndpoint(rr) {
        const Lr = this._ingestionEndpoints,
          tr = this._urlKey(rr);
        return (null == Lr ? void 0 : Lr.apiHost) === this.apiHost && Lr.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!tr && Lr.urls.has(tr)
      }
      endpointFor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Lr && (Lr = "/" === Lr[0] ? Lr : `/${Lr}`), "ui" === rr) return this._prepareEndpoint(rr, Lr, this.uiHost + Lr);
        if ("flags" === rr) return this._prepareEndpoint(rr, Lr, this.flagsApiHost + Lr);
        if ("assets" === rr) {
          const tr = this._staticAssetHostOverride(Lr);
          if (tr) return this._prepareEndpoint(rr, Lr, `${tr}${Lr}`)
        }
        if (this.region === SN) return this._prepareEndpoint(rr, Lr, this.apiHost + Lr);
        const tr = RN + Lr;
        switch (rr) {
          case "assets":
            return this._prepareEndpoint(rr, Lr, `https://${this.region}-assets.${tr}`);
          case "api":
            return this._prepareEndpoint(rr, Lr, `https://${this.region}.${tr}`)
        }
      }
    };
    const BN = AC("[Surveys]"),
      aN = rr => {
        try {
          const Lr = (rr => ((rr, Lr) => `seenSurvey_${function(rr){return rr.current_iteration&&rr.current_iteration>0?`${rr.id}_${rr.current_iteration}`:rr.id}(Lr)}`)(0, rr))(rr);
          if (localStorage.getItem(Lr)) return;
          localStorage.setItem(Lr, "true")
        } catch (rr) {
          BN.error("Failed to persist survey seen state", rr)
        }
      },
      eN = [cS, fS, lS],
      ZN = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: nS
      },
      vN = AC("[PostHog ExternalIntegrations]"),
      wN = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var xN = class {
      constructor(rr) {
        this._instance = rr
      }
      _loadScript(rr, Lr) {
        var tr, pr;
        null === (tr = bt.__PosthogExtensions__) || void 0 === tr || null === (pr = tr.loadExternalDependency) || void 0 === pr || pr.call(tr, this._instance, rr, (rr => {
          if (rr) return vN.error("failed to load script", rr);
          Lr()
        }))
      }
      startIfEnabledOrStop() {
        var rr;
        for (const [sr, Kr] of Object.entries(null !== (rr = this._instance.config.integrations) && void 0 !== rr ? rr : {})) {
          var Lr, tr, pr;
          Kr && !(null === (Lr = bt.__PosthogExtensions__) || void 0 === Lr || null === (Lr = Lr.integrations) || void 0 === Lr ? void 0 : Lr[sr]) && this._loadScript(wN[sr], (() => {
            var rr;
            null === (rr = bt.__PosthogExtensions__) || void 0 === rr || null === (rr = rr.integrations) || void 0 === rr || null === (rr = rr[sr]) || void 0 === rr || rr.start(this._instance)
          })), !Kr && (null === (tr = bt.__PosthogExtensions__) || void 0 === tr || null === (tr = tr.integrations) || void 0 === tr ? void 0 : tr[sr]) && (null === (pr = bt.__PosthogExtensions__) || void 0 === pr || null === (pr = pr.integrations) || void 0 === pr || null === (pr = pr[sr]) || void 0 === pr || pr.stop())
        }
      }
    };
    const jN = "autocapture",
      gN = "featureFlags",
      cN = "logs",
      lN = "surveys";
    var fN = class {
        constructor(rr) {
          this._instance = rr
        }
        initialize() {}
        get(rr) {
          const Lr = this._instance.persistence;
          if ("string" == typeof rr) return null == Lr ? void 0 : Lr.get_property(rr);
          const tr = {};
          for (const pr of rr) {
            const rr = null == Lr ? void 0 : Lr.get_property(pr);
            lt(rr) || (tr[pr] = rr)
          }
          return tr
        }
        set(rr, Lr) {
          var tr;
          null === (tr = this._instance.persistence) || void 0 === tr || tr.register("string" == typeof rr ? {
            [rr]: Lr
          } : rr)
        }
        remove(rr) {
          var Lr;
          null === (Lr = this._instance.persistence) || void 0 === Lr || Lr.unregister(rr)
        }
      },
      uN = class {
        constructor(rr) {
          this.instance = rr, this._logger = OC, this.kv = new fN(rr), this.onEvent = rr => TS(this.instance._addCaptureHook(((Lr, tr) => {
            if (tr) try {
              rr({
                event: Lr,
                properties: tr.properties
              })
            } catch (rr) {
              this._logger.error("Browser extension event listener failed", rr)
            }
          }))), this.onRemoteConfig = rr => {
            const Lr = Lr => {
                try {
                  rr(Lr)
                } catch (rr) {
                  this._logger.error("Browser extension remote config listener failed", rr)
                }
              },
              tr = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Lr);
            return this.instance._lastRemoteConfig && Lr(this.instance._lastRemoteConfig), TS(tr)
          }
        }
        get logger() {
          return this._logger
        }
        get distinctId() {
          return this.instance.get_distinct_id()
        }
        get anonymousId() {
          var rr;
          return null !== (rr = this.instance.get_property("$device_id")) && void 0 !== rr ? rr : this.distinctId
        }
        get deviceId() {
          const rr = this.instance.get_property(lr);
          return "string" == typeof rr ? rr : void 0
        }
        get library() {
          return {
            name: Kr.LIB_NAME,
            version: Kr.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var rr, Lr;
          return null !== (rr = null === (Lr = this.instance.persistence) || void 0 === Lr ? void 0 : Lr.get_initial_props()) && void 0 !== rr ? rr : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var rr, Lr, tr, pr, sr;
            const Kr = null === (rr = this.instance.sessionManager) || void 0 === rr ? void 0 : rr.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Lr = null == Kr ? void 0 : Kr.sessionId) && void 0 !== Lr ? Lr : "",
              windowId: null !== (tr = null == Kr ? void 0 : Kr.windowId) && void 0 !== tr ? tr : "",
              sessionStartTimestamp: null !== (pr = null == Kr ? void 0 : Kr.sessionStartTimestamp) && void 0 !== pr ? pr : 0,
              lastActivityTimestamp: null !== (sr = null == Kr ? void 0 : Kr.lastActivityTimestamp) && void 0 !== sr ? sr : 0
            }
          } catch (rr) {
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
          return jt(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(rr) {
          let Lr;
          switch (rr) {
            case gN:
            case "featureFlagsCommon":
              Lr = this.instance.featureFlags;
              break;
            case cN:
              Lr = this.instance.logs;
              break;
            case lN:
              Lr = this.instance.surveys;
              break;
            case jN:
              Lr = this.instance.autocapture
          }
          return Lr
        }
        capture(rr, Lr, tr) {
          tr ? this.instance.capture(rr, Lr, {
            timestamp: tr.timestamp,
            uuid: tr.uuid,
            $set: tr.set,
            $set_once: tr.setOnce
          }) : this.instance.capture(rr, Lr)
        }
        registerDynamicEventProperties(rr) {
          return TS(this.instance._registerExtensionEventProperties(rr))
        }
        sendRequest(rr) {
          var Lr = this;
          return Xt((function*(rr) {
            let tr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var pr;
            const sr = null !== (pr = tr.target) && void 0 !== pr ? pr : "api",
              Kr = Lr.instance.requestRouter.endpointFor(sr, rr),
              Cr = "api" === sr && "/i/v1/logs" === rr,
              br = {
                method: tr.method,
                url: tr.query ? HR(Kr, tr.query) : Kr,
                data: tr.body,
                headers: tr.headers,
                timeout: tr.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: tr.transport,
                compression: tr.compression,
                compressionFallback: "flags" === tr.target && "best-available" === tr.compression ? St.Base64 : void 0,
                timestampMode: tr.sentAt
              };
            return Cr && (br.batchKey = "logs"), "sendBeacon" === tr.transport ? (Lr.instance._send_request(br), {
              statusCode: 202
            }) : new Promise((rr => {
              br.callback = rr, Lr.instance._send_request(br)
            }))
          })).apply(this, arguments)
        }
      };
    const HN = {};
    let EN = 0;
    const YN = () => {},
      FN = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      iN = "Surveys module not available",
      nN = "sanitize_properties is deprecated. Use before_send instead",
      DN = "Invalid value for property_denylist config: ",
      TN = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      JN = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      WN = rr => "$" === rr.charAt(0) && !yt(JN, rr),
      PN = /^[A-Za-z0-9_-]{1,400}$/,
      oN = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      ON = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      AN = ["token", "distinct_id", uL],
      dN = "posthog",
      IN = rr => {
        const Lr = {};
        return rr && "unset" !== rr ? ("2025-11-30" > rr || (Lr.strictMinimumDuration = !0), "2026-05-30" > rr || (Lr.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > rr || (Lr.streamNetworkBody = !0), "2026-08-30" > rr || (Lr.captureJsonLd = !0), Lr) : Lr
      },
      XN = rr => {
        var Lr;
        return xs({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: VC(null == UL ? void 0 : UL.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: YN,
          save_campaign_params: !0,
          custom_campaign_params: [],
          custom_blocked_useragents: [],
          save_referrer: !0,
          capture_pageleave: "if_capture_pageview",
          defaults: null != rr ? rr : "unset",
          __preview_deferred_init_extensions: !1,
          __preview_replay_sync_fetch: !1,
          __preview_external_dependency_versioned_paths: !1,
          __preview_cookie_wins_on_conflict: !1,
          debug: rt && ft(null == rt ? void 0 : rt.search) && -1 !== rt.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == QL || null === (Lr = QL.location) || void 0 === Lr ? void 0 : Lr.protocol),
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
          on_request_error(rr) {
            OC.error("Bad HTTP status: " + rr.statusCode + " " + rr.text)
          },
          get_device_id: rr => rr,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: IL,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: YN
        }, (rr => ({
          rageclick: rr && rr >= "2026-05-30" ? {
            content_ignorelist: Gb,
            ignore_text_selection: !0
          } : !rr || "2025-11-30" > rr || {
            content_ignorelist: !0
          },
          capture_pageview: !rr || "2025-05-24" > rr || "history_change",
          session_recording: IN(rr),
          external_scripts_inject_target: rr && rr >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: rr && rr >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: rr && rr >= "2026-05-30" ? 250 : 0,
          split_storage: !(!rr || "2026-05-30" > rr),
          detect_google_search_app: !(!rr || "2026-05-30" > rr),
          disable_capture_url_hashes: !(!rr || "2026-06-25" > rr),
          cookieWinsOnConflict: !(!rr || "unset" === rr || "2026-08-29" > rr)
        }))(rr))
      },
      MN = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      hN = rr => {
        const Lr = {};
        for (const [sr, Kr] of MN) lt(rr[sr]) || (Lr[Kr] = rr[sr]);
        const tr = XC({}, Lr, rr),
          pr = rr.__preview_external_dependency_versioned_paths;
        return lt(pr) || (lt(rr.strict_script_versioning) && (tr.strict_script_versioning = !!pr), ft(pr) && lt(rr.asset_host) && (tr.asset_host = pr)), xt(rr.property_blacklist) && (lt(rr.property_denylist) ? tr.property_denylist = rr.property_blacklist : xt(rr.property_denylist) ? tr.property_denylist = [...rr.property_blacklist, ...rr.property_denylist] : OC.error(DN + rr.property_denylist)), tr
      };
    var mN = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(rr) {
          OC.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = rr
        }
      },
      GN = class rr {
        _removeExtension(rr) {
          if (!rr) return;
          const Lr = this._extensions.indexOf(rr); - 1 !== Lr && this._extensions.splice(Lr, 1)
        }
        _replaceExtension(rr, Lr) {
          var tr;
          return this._removeExtension(rr), this._extensions.push(Lr), null === (tr = Lr.initialize) || void 0 === tr || tr.call(Lr), Lr
        }
        _inCookielessMode() {
          return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
        }
        _warnIfVolatileIdentityWithoutStableId() {
          if (this._hasWarnedAboutVolatileIdentity) return;
          if (this.config.reuseAnonymousId) return;
          if (this.config.segment) return;
          if (this._inCookielessMode()) return;
          const rr = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
          if (!rr && !this.config.disable_persistence) return;
          if (this._hasStableInitialDistinctId) return;
          let Lr, tr, pr;
          rr ? (Lr = `persistence is set to '${this.config.persistence}'`, tr = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", pr = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Lr = "persistence is disabled (disable_persistence is true)", tr = "on every page load", pr = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Lr} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${tr}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${pr}`)
        }
        _syncCookielessIdentity() {
          const rr = this.persistence;
          if (!rr || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || rr.load(!0);
          const Lr = this.get_distinct_id();
          if (!Lr || "$posthog_cookieless" === Lr) {
            const Lr = this.config.get_device_id(Cb());
            this.register({
              distinct_id: Lr,
              $device_id: Lr
            }), rr.set_property(vL, AL)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var rr, Lr;
          return null !== (rr = null === (Lr = this.featureFlags) || void 0 === Lr ? void 0 : Lr.hasLoadedFlags) && void 0 !== rr && rr
        }
        get flagsEndpointWasHit() {
          var rr, Lr;
          return null !== (rr = null === (Lr = this.featureFlags) || void 0 === Lr ? void 0 : Lr.hasLoadedFlags) && void 0 !== rr && rr
        }
        constructor() {
          var Lr;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new mN, this._personProcessingSetOncePropertiesSent = !1, this.version = Kr.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new QR, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = XN(), this.SentryIntegration = Yk, this.sentryIntegration = rr => function(rr, Lr) {
            const tr = Ek(rr, Lr);
            return {
              name: Hk,
              processEvent: rr => tr(rr)
            }
          }(this, rr), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new hR(this), this.pageViewManager = new Fk(this), this.rateLimiter = new OS(this), this.requestRouter = new qN(this), this.consent = new Eb(this), this.externalIntegrations = new xN(this);
          const tr = null !== (Lr = rr.__defaultExtensionClasses) && void 0 !== Lr ? Lr : {};
          this.featureFlags = tr.featureFlags && new tr.featureFlags(this), this.toolbar = tr.toolbar && new tr.toolbar(this), this.surveys = tr.surveys && new tr.surveys(this), this.conversations = tr.conversations && new tr.conversations(this), this.logs = tr.logs && new tr.logs(this), this.metrics = tr.metrics && new tr.metrics(this), this.experiments = tr.experiments && new tr.experiments(this), this.exceptions = tr.exceptions && new tr.exceptions(this), this.people = {
            set: (rr, Lr, tr) => {
              const pr = ft(rr) ? {
                [rr]: Lr
              } : rr;
              this.setPersonProperties(pr), null == tr || tr({})
            },
            set_once: (rr, Lr, tr) => {
              const pr = ft(rr) ? {
                [rr]: Lr
              } : rr;
              this.setPersonProperties(void 0, pr), null == tr || tr({})
            }
          }, this.on("eventCaptured", (rr => OC.info(`send "${null==rr?void 0:rr.event}"`, rr)))
        }
        init(Lr, tr, pr) {
          if (pr && pr !== dN) {
            var sr;
            const Kr = null !== (sr = HN[pr]) && void 0 !== sr ? sr : new rr;
            return Kr._init(Lr, tr, pr), HN[pr] = Kr, HN[dN][pr] = Kr, Kr
          }
          return this._init(Lr, tr, pr)
        }
        _init(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            tr = arguments.length > 2 ? arguments[2] : void 0;
          var pr, sr, Cr;
          const br = ft(rr) ? rr.trim() : "";
          if (!br) return OC.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var kr;
          if (this.__loaded) return br !== (null === (kr = this.config) || void 0 === kr ? void 0 : kr.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${br}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = XN(Lr.defaults), Lr.debug = this._checkLocalStorageForDebug(Lr.debug), this._originalUserConfig = Lr, this._triggered_notifs = [], Lr.person_profiles ? this._initialPersonProfilesConfig = Lr.person_profiles : Lr.process_person && (this._initialPersonProfilesConfig = Lr.process_person);
          const Sr = XN(Lr.defaults),
            Rr = hN(Lr),
            Nr = XC({}, Sr, Rr, {
              name: tr,
              token: br
            });
          gt(Sr.rageclick) && gt(Rr.rageclick) && (Nr.rageclick = XC({}, Sr.rageclick, Rr.rageclick)), gt(Sr.session_recording) && gt(Rr.session_recording) && (Nr.session_recording = XC({}, Sr.session_recording, Rr.session_recording)), this.set_config(Nr), this.config.on_xhr_error && OC.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Lr.disable_compression ? void 0 : xS.GZipJS;
          const yr = this._is_persistence_disabled(),
            qr = !this._inCookielessMode();
          if (this.persistence = new wS(this.config, yr, !0, qr), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new wS(xs(xs({}, this.config), {}, {
              persistence: "sessionStorage"
            }), yr, !1, qr), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !yr && Hb._is_supported()) {
            const rr = Hb._parse(this._sessionRegisteredPropertiesStorageKey);
            xt(rr) && rr.forEach((rr => {
              ft(rr) && this._sessionRegisteredPropKeys.add(rr)
            }))
          } else Hb._remove(this._sessionRegisteredPropertiesStorageKey);
          const Br = xs({}, this.persistence.props),
            ar = xs({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new IR(((rr, Lr) => this._send_retriable_request(rr, Lr)), this.config.request_queue_config), this._retryQueue = new MR(this), this.__request_queue = [];
          const er = this._inCookielessMode();
          er || (this.sessionManager = new UR(this), this.sessionPropsManager = new GR(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((rr, Lr, tr) => {
            ((null == tr ? void 0 : tr.activityTimeout) || (null == tr ? void 0 : tr.sessionPastMaximumLength) || (null == tr ? void 0 : tr.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (OC.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(er)
          }), 0)) : (OC.info("Initializing extensions synchronously"), this._initExtensions(er)), Kr.DEBUG = Kr.DEBUG || this.config.debug, Kr.DEBUG && OC.info("Starting in debug mode", {
            this: this,
            config: Lr,
            thisC: xs({}, this.config),
            p: Br,
            s: ar
          }), this.config.identity_distinct_id && !(null === (pr = Lr.bootstrap) || void 0 === pr ? void 0 : pr.distinctID) && (Lr.bootstrap = xs(xs({}, Lr.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const Zr = null === (sr = Lr.bootstrap) || void 0 === sr ? void 0 : sr.distinctID;
          if (this._hasStableInitialDistinctId = !!Zr && !ut(Zr), null === (Cr = Lr.bootstrap) || void 0 === Cr ? void 0 : Cr.distinctID) {
            const rr = Lr.bootstrap.distinctID,
              tr = this.get_distinct_id(),
              pr = this.persistence.get_property(vL);
            if (Lr.bootstrap.isIdentifiedID && null != tr && tr !== rr && "anonymous" === pr) this.identify(rr);
            else if (Lr.bootstrap.isIdentifiedID && null != tr && tr !== rr && "identified" === pr) OC.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const tr = this.config.get_device_id(Cb()),
                pr = Lr.bootstrap.isIdentifiedID ? tr : rr;
              this.persistence.set_property(vL, Lr.bootstrap.isIdentifiedID ? dL : AL), this.register({
                distinct_id: rr,
                $device_id: pr
              })
            }
          }
          if (er) this.register_once({
            distinct_id: fL,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const rr = this.config.get_device_id(Cb());
            this.register_once({
              distinct_id: rr,
              $device_id: rr
            }, ""), this.persistence.set_property(vL, AL)
          }
          return zC(QL, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), zC(QL, "pageshow", (() => {
            var rr;
            this._isPageUnloading = !1, this._isShutdown || null === (rr = this._retryQueue) || void 0 === rr || rr.resume()
          })), Lr.segment ? uk(this, (() => this._loaded())) : this._loaded(), jt(this.config._onCapture) && this.config._onCapture !== YN && (OC.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (rr => this.config._onCapture(rr.event, rr)))), this.config.ip && OC.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return LN.apply(this, arguments)
          }().then((rr => {
            rr && this.register({
              [fr]: rr
            })
          })).catch(YN), this
        }
        _isSharedExtension(rr) {
          const Lr = rr;
          return ft(Lr.name) && jt(Lr.setup)
        }
        _enrollExtension(rr, Lr) {
          var tr = this;
          this._isSharedExtension(rr) ? Lr.push(Xt((function*() {
            try {
              yield rr.setup(tr._getBrowserClientAdapter())
            } catch (tr) {
              OC.error(`Failed to set up extension "${rr.name}"`, tr);
              try {
                var Lr;
                yield null === (Lr = rr.dispose) || void 0 === Lr ? void 0 : Lr.call(rr)
              } catch (Lr) {
                OC.error(`Failed to dispose extension "${rr.name}"`, Lr)
              }
            }
          }))) : this._extensions.push(rr)
        }
        _enrollFeatureFlags() {
          var Lr, tr, pr, sr = this;
          const Kr = null !== (Lr = null === (tr = this.config.__extensionClasses) || void 0 === tr ? void 0 : tr.featureFlags) && void 0 !== Lr ? Lr : null === (pr = rr.__defaultExtensionClasses) || void 0 === pr ? void 0 : pr.featureFlags;
          var Cr, br, kr;
          if (Kr)
            if (this.featureFlags && this.featureFlags instanceof Kr || (null === (Cr = this._featureFlagsReloadingUnsubscribe) || void 0 === Cr || Cr.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Kr(this)), jt(this.featureFlags.onReloading) && jt(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const rr = this.featureFlags;
                Xt((function*() {
                  try {
                    yield rr.setup(sr._getBrowserClientAdapter())
                  } catch (Lr) {
                    OC.error("Failed to set up feature flags", Lr);
                    const pr = sr._featureFlagsReloadingUnsubscribe;
                    sr._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == pr || pr()
                    } catch (rr) {
                      OC.error("Failed to unsubscribe feature flag reloading", rr)
                    }
                    try {
                      yield rr.dispose()
                    } catch (rr) {
                      OC.error("Failed to dispose feature flags", rr)
                    }
                  }
                }))()
              }
            } else null === (br = (kr = this.featureFlags).initialize) || void 0 === br || br.call(kr)
        }
        _initExtensions(Lr) {
          const tr = performance.now(),
            pr = xs(xs({}, rr.__defaultExtensionClasses), this.config.__extensionClasses),
            sr = [];
          var Kr, Cr, br, kr, Sr, Rr, Nr, yr;
          pr.exceptions && this._extensions.push(this.exceptions = null !== (Kr = this.exceptions) && void 0 !== Kr ? Kr : new pr.exceptions(this)), pr.historyAutocapture && this._extensions.push(this.historyAutocapture = new pr.historyAutocapture(this)), pr.tracingHeaders && this._extensions.push(this.tracingHeaders = new pr.tracingHeaders(this)), pr.siteApps && this._extensions.push(this.siteApps = new pr.siteApps(this)), pr.sessionRecording && !Lr && this._extensions.push(this.sessionRecording = new pr.sessionRecording(this)), this.config.disable_scroll_properties || sr.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), pr.autocapture && this._enrollExtension(this.autocapture = new pr.autocapture(this), sr), pr.surveys && this._enrollExtension(this.surveys = null !== (Cr = this.surveys) && void 0 !== Cr ? Cr : new pr.surveys(this), sr), pr.logs && this._enrollExtension(this.logs = null !== (br = this.logs) && void 0 !== br ? br : new pr.logs(this), sr), pr.metrics && this._extensions.push(this.metrics = null !== (kr = this.metrics) && void 0 !== kr ? kr : new pr.metrics(this)), pr.conversations && this._extensions.push(this.conversations = null !== (Sr = this.conversations) && void 0 !== Sr ? Sr : new pr.conversations(this)), pr.productTours && this._extensions.push(this.productTours = new pr.productTours(this)), pr.heatmaps && this._extensions.push(this.heatmaps = new pr.heatmaps(this)), pr.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new pr.webVitalsAutocapture(this)), pr.exceptionObserver && this._extensions.push(this.exceptionObserver = new pr.exceptionObserver(this)), pr.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new pr.deadClicksAutocapture(this, ck)), pr.toolbar && this._extensions.push(this.toolbar = null !== (Rr = this.toolbar) && void 0 !== Rr ? Rr : new pr.toolbar(this)), pr.experiments && this._extensions.push(this.experiments = null !== (Nr = this.experiments) && void 0 !== Nr ? Nr : new pr.experiments(this)), pr.webMCP && this._extensions.push(this.webMCP = null !== (yr = this.webMCP) && void 0 !== yr ? yr : new pr.webMCP(this)), this._extensions.forEach((rr => {
            rr.initialize && sr.push((() => {
              var Lr;
              null === (Lr = rr.initialize) || void 0 === Lr || Lr.call(rr)
            }))
          })), sr.push((() => {
            if (this._pendingRemoteConfig) {
              const rr = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Lr => {
                var tr;
                return null === (tr = Lr.onRemoteConfig) || void 0 === tr ? void 0 : tr.call(Lr, rr)
              }))
            }
          })), this._processInitTaskQueue(sr, tr)
        }
        _processInitTaskQueue(rr, Lr) {
          for (; rr.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Lr >= 30 && rr.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(rr, Lr)
            }), 0));
            const tr = rr.shift();
            if (tr) try {
              tr()
            } catch (rr) {
              OC.error("Error initializing extension:", rr)
            }
          }
          const tr = Math.round(performance.now() - Lr);
          this.register_for_session({
            [HL]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [EL]: tr
          }), this.config.__preview_deferred_init_extensions && OC.info(`PostHog extensions initialized (${tr}ms)`)
        }
        _onRemoteConfig(rr) {
          if (!UL || !UL.body) return OC.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(rr)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = rr), this._lastRemoteConfig = rr, this.compression = void 0, rr.ok) {
            var Lr;
            const tr = rr.config;
            tr.supportedCompression && !this.config.disable_compression && (this.compression = yt(tr.supportedCompression, xS.GZipJS) ? xS.GZipJS : yt(tr.supportedCompression, xS.Base64) ? xS.Base64 : void 0), (null === (Lr = tr.analytics) || void 0 === Lr ? void 0 : Lr.endpoint) && (this.analyticsDefaultEndpoint = tr.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : IL
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", rr), this._extensions.forEach((Lr => {
            var tr;
            return null === (tr = Lr.onRemoteConfig) || void 0 === tr ? void 0 : tr.call(Lr, rr)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (rr) {
            OC.critical("`loaded` function failed", rr)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == rt ? void 0 : rt.hostname)) {
            const rr = rt.hostname,
              Lr = this.config.internal_or_test_user_hostname;
            ("string" == typeof Lr ? rr === Lr : Lr.test(rr)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new dS(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var rr;
          this.is_capturing() && this.config.request_batching && (null === (rr = this._requestQueue) || void 0 === rr || rr.enable())
        }
        _dom_loaded() {
          this.is_capturing() && dC(this.__request_queue, (rr => this._send_retriable_request(rr))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var rr, Lr, tr, pr, sr, Kr;
          this._isPageUnloading = !0, null === (rr = this.surveys) || void 0 === rr || null === (Lr = rr.handlePageUnload) || void 0 === Lr || Lr.call(rr), null === (tr = this.metrics) || void 0 === tr || tr.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(hL), null === (pr = this.logs) || void 0 === pr || pr.flushLogs("sendBeacon"), null === (sr = this._requestQueue) || void 0 === sr || sr.unload(), null === (Kr = this._retryQueue) || void 0 === Kr || Kr.unload()) : this._shouldCapturePageleave() && this.capture(hL, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(rr) {
          dR(this, rr)
        }
        _send_retriable_request(rr, Lr) {
          this._retryQueue ? this._retryQueue.retriableRequest(rr, Lr) : this._send_request(Lr ? xs(xs({}, rr), {}, {
            transport: Lr
          }) : rr)
        }
        _execute_array(rr) {
          EN++;
          try {
            let Lr;
            const tr = [],
              pr = [],
              sr = [];
            dC(rr, (rr => {
              if (rr)
                if (Lr = rr[0], xt(Lr)) sr.push(rr);
                else if (jt(rr)) try {
                rr.call(this)
              } catch (Lr) {
                OC.error("Error executing queued PostHog call", rr, Lr)
              } else xt(rr) && "alias" === Lr ? tr.push(rr) : xt(rr) && -1 !== Lr.indexOf("capture") && jt(this[Lr]) ? sr.push(rr) : pr.push(rr)
            }));
            const Kr = function(rr, Lr) {
              dC(rr, (function(rr) {
                try {
                  if (xt(rr[0])) {
                    let tr = Lr;
                    IC(rr, (function(rr) {
                      tr = tr[rr[0]].apply(tr, rr.slice(1))
                    }))
                  } else Lr[rr[0]].apply(Lr, rr.slice(1))
                } catch (Lr) {
                  OC.error("Error executing queued PostHog call", rr, Lr)
                }
              }))
            };
            Kr(tr, this), Kr(pr, this), Kr(sr, this)
          } finally {
            EN--
          }
        }
        push(Lr) {
          if (EN > 0 && xt(Lr) && ft(Lr[0])) {
            const tr = rr.prototype[Lr[0]];
            jt(tr) && tr.apply(this, Lr.slice(1))
          } else this._execute_array([Lr])
        }
        get _facebookClickIdChannel() {
          return {
            property: Er,
            persistenceKey: Yr,
            cookieName: "_fbc",
            pattern: oN,
            register: (rr, Lr) => {
              var tr;
              return null === (tr = this.persistence) || void 0 === tr ? void 0 : tr.register({
                [Yr]: {
                  value: rr,
                  delivered: Lr
                }
              })
            },
            unregister: () => {
              var rr;
              return null === (rr = this.persistence) || void 0 === rr ? void 0 : rr.unregister(Yr)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Fr,
            persistenceKey: ir,
            cookieName: "_fbp",
            pattern: ON,
            register: (rr, Lr) => {
              var tr;
              return null === (tr = this.persistence) || void 0 === tr ? void 0 : tr.register({
                [ir]: {
                  value: rr,
                  delivered: Lr
                }
              })
            },
            unregister: () => {
              var rr;
              return null === (rr = this.persistence) || void 0 === rr ? void 0 : rr.unregister(ir)
            }
          }
        }
        _getPersistedMetaIdentifier(rr) {
          var Lr;
          const tr = null === (Lr = this.persistence) || void 0 === Lr ? void 0 : Lr.get_property(rr.persistenceKey);
          return ft(tr) && rr.pattern.test(tr) ? {
            value: tr,
            delivered: !1
          } : gt(tr) && ft(tr.value) && rr.pattern.test(tr.value) ? {
            value: tr.value,
            delivered: !0 === tr.delivered
          } : void 0
        }
        _storeMetaIdentifier(rr, Lr, tr) {
          return Lr === (null == tr ? void 0 : tr.value) ? {
            value: Lr,
            pending: !tr.delivered
          } : (rr.register(Lr, !1), {
            value: Lr,
            pending: !0
          })
        }
        _readMetaCookie(rr) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Lr = rb(rr.cookieName);
          return ft(Lr) && rr.pattern.test(Lr) ? Lr : void 0
        }
        _updateFacebookClickId(rr, Lr, tr, pr) {
          if (!this.persistence) return;
          const sr = this._facebookClickIdChannel;
          this.persistence.refreshKey(sr.persistenceKey);
          const Kr = this._getPersistedMetaIdentifier(sr);
          if (pr) return void sr.unregister();
          if (tr) return ft(Lr) && oN.test(Lr) ? this._storeMetaIdentifier(sr, Lr, Kr) : void sr.unregister();
          const Cr = ft(rr) && PN.test(rr) ? rr : void 0,
            br = this._readMetaCookie(sr);
          return br && ((rr, Lr, tr) => {
            const pr = rr.split(".");
            if (Lr) return pr[3] === Lr;
            if (!tr) return !0;
            const sr = tr.value.split(".");
            return pr[3] === sr[3] || Number(pr[2]) > Number(sr[2])
          })(br, Cr, Kr) ? this._storeMetaIdentifier(sr, br, Kr) : Cr ? (null == Kr ? void 0 : Kr.value.split(".")[3]) === Cr ? {
            value: Kr.value,
            pending: !Kr.delivered
          } : this._storeMetaIdentifier(sr, `fb.1.${Date.now()}.${Cr}`, Kr) : Kr ? {
            value: Kr.value,
            pending: !Kr.delivered
          } : void 0
        }
        _updateFacebookBrowserId(rr, Lr, tr) {
          if (!this.persistence) return;
          const pr = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(pr.persistenceKey);
          const sr = this._getPersistedMetaIdentifier(pr);
          if (tr) return void pr.unregister();
          if (Lr) return ft(rr) && ON.test(rr) ? this._storeMetaIdentifier(pr, rr, sr) : void pr.unregister();
          const Kr = this._readMetaCookie(pr);
          return Kr ? this._storeMetaIdentifier(pr, Kr, sr) : sr ? {
            value: sr.value,
            pending: !sr.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(rr, Lr) {
          if (!this.persistence) return;
          this.persistence.refreshKey(rr.persistenceKey);
          const tr = this._getPersistedMetaIdentifier(rr);
          (null == tr ? void 0 : tr.value) !== Lr || tr.delivered || rr.register(Lr, !0)
        }
        capture(rr, Lr, tr) {
          var pr, sr;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void OC.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (lt(rr) || !ft(rr)) return void OC.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === rr && this._inCookielessMode()) return;
          const Kr = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Kr && !this.config.__preview_capture_bot_pageviews) return;
          const Cr = (null == tr ? void 0 : tr.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == Cr ? void 0 : Cr.isRateLimited) return void OC.critical("This capture call is ignored due to client rate limiting.");
          let br;
          (null == Lr ? void 0 : Lr.$current_url) && !ft(null == Lr ? void 0 : Lr.$current_url) && (OC.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Lr || delete Lr.$current_url), "$exception" !== rr || (null == tr ? void 0 : tr._originatedFromCaptureException) || OC.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (br = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const kr = new Date,
            Sr = (null == tr ? void 0 : tr.timestamp) || kr,
            Rr = Rs(null == tr ? void 0 : tr.uuid, Cb);
          let Nr = {
            uuid: Rr,
            event: rr,
            properties: this.calculateEventProperties(rr, Lr || {}, Sr, Rr)
          };
          "$pageview" === rr && this.config.__preview_capture_bot_pageviews && Kr && (Nr.event = "$bot_pageview", Nr.properties.$browser_type = "bot"), Cr && (Nr.properties.$lib_rate_limit_remaining_tokens = Cr.remainingTokens);
          const yr = "$feature_flag_called" === rr && !1 === Nr.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == tr ? void 0 : tr.$set) && !yr && (Nr.$set = null == tr ? void 0 : tr.$set);
          const qr = gt(null == Lr ? void 0 : Lr.$set) ? Lr.$set : void 0,
            Br = xt(null == Lr ? void 0 : Lr.$unset) ? Lr.$unset : [],
            ar = (null == tr ? void 0 : tr.$unset) || [],
            er = rr => {
              var Lr;
              const pr = !!(null == tr ? void 0 : tr.$set) && rr in tr.$set;
              return {
                hasProvided: pr || !!qr && rr in qr,
                provided: pr ? null == tr || null === (Lr = tr.$set) || void 0 === Lr ? void 0 : Lr[rr] : null == qr ? void 0 : qr[rr],
                unset: -1 !== Br.indexOf(rr) || -1 !== ar.indexOf(rr)
              }
            },
            Zr = er(Er),
            vr = er(Fr),
            wr = [{
              channel: this._facebookClickIdChannel,
              hasProvided: Zr.hasProvided,
              update: this._updateFacebookClickId(null == br ? void 0 : br.fbclid, Zr.provided, Zr.hasProvided, Zr.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: vr.hasProvided,
              update: this._updateFacebookBrowserId(vr.provided, vr.hasProvided, vr.unset)
            }];
          for (const {
              channel: Er,
              hasProvided: Fr,
              update: ir
            }
            of wr) ir && !0 === Nr.properties.$process_person_profile && ir.pending && !Fr && !yr && (Nr.$set = xs({
            [Er.property]: ir.value
          }, Nr.$set));
          const xr = null == tr ? void 0 : tr.$unset;
          xr && (Nr.$unset = xr);
          const jr = yr ? void 0 : this._calculate_set_once_properties(null == tr ? void 0 : tr.$set_once, rr !== GL, rr === mL);
          if (jr && (Nr.$set_once = jr), (null == tr ? void 0 : tr._noTruncate) || (gr = this.config.properties_string_max_length, Nr = function(rr, Lr) {
              const tr = new Set;
              return function rr(pr, sr) {
                if (pr !== Object(pr)) return Lr ? Lr(pr) : pr;
                if (tr.has(pr)) return;
                let Kr;
                if (tr.add(pr), xt(pr)) Kr = [], dC(pr, (Lr => {
                  Kr.push(rr(Lr))
                }));
                else {
                  const Lr = {};
                  IC(Wt(pr) ? GC(pr) : pr, ((pr, sr) => {
                    tr.has(pr) || (Lr[sr] = rr(pr, sr))
                  })), Kr = Lr
                }
                return Kr
              }(rr)
            }(Nr, (rr => ft(rr) ? rr.slice(0, gr) : rr))), Nr.timestamp = Sr, lt(null == tr ? void 0 : tr.timestamp) || (Nr.properties.$event_time_override_provided = !0, Nr.properties.$event_time_override_system_time = kr), yr && (Nr.properties = function(rr) {
              let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const tr = {},
                pr = Lr => {
                  void 0 !== rr[Lr] && (tr[Lr] = rr[Lr])
                };
              return wK.forEach(pr), Lr.forEach(pr), tr
            }(Nr.properties, AN)), rr === HS || rr === ES) {
            const tr = null == Lr ? void 0 : Lr[YS],
              pr = null == Lr ? void 0 : Lr[FS];
            aN({
              id: tr,
              current_iteration: pr
            }), Nr.$set = xs(xs({}, Nr.$set), {}, {
              [tN({
                id: tr,
                current_iteration: pr
              }, rr === ES ? "responded" : "dismissed")]: !0
            })
          } else rr === uS && (Nr.$set = xs(xs({}, Nr.$set), {}, {
            [iS]: (new Date).toISOString()
          }));
          var gr;
          if (rr === JS) {
            const rr = null == Lr ? void 0 : Lr[PS];
            rr && (Nr.$set = xs(xs({}, Nr.$set), {}, {
              [`${WS}/${rr}`]: (new Date).toISOString()
            }))
          }
          const cr = xs(xs({}, Nr.properties.$set), Nr.$set);
          if (ct(cr) || this.setPersonPropertiesForFlags(cr), !Et(this.config.before_send)) {
            const rr = this._runBeforeSend(Nr);
            if (!rr) return;
            Nr = rr, Nr.uuid = Rs(Nr.uuid, Cb)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && WN(rr) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const lr = wr.filter((rr => {
            let {
              channel: Lr,
              update: tr
            } = rr;
            var pr, sr, Kr;
            const Cr = null !== (pr = null === (sr = Nr.$set) || void 0 === sr ? void 0 : sr[Lr.property]) && void 0 !== pr ? pr : gt(null === (Kr = Nr.properties) || void 0 === Kr ? void 0 : Kr.$set) ? Nr.properties.$set[Lr.property] : void 0;
            return (null == tr ? void 0 : tr.pending) && Cr === tr.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Nr);
          const fr = null !== (pr = null == tr ? void 0 : tr._url) && void 0 !== pr ? pr : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            ur = "recordings" === (null == tr ? void 0 : tr._batchKey) || /\/s\/(?:\?|$)/.test(fr),
            Hr = xs(xs(xs({
              method: "POST",
              url: fr,
              data: Nr,
              compression: "best-available",
              preferSyncCompression: null == tr ? void 0 : tr.send_instantly,
              timestampMode: ur ? "body" : "capture-body",
              batchKey: null == tr ? void 0 : tr._batchKey
            }, ur && (null === (sr = Nr.properties) || void 0 === sr ? void 0 : sr.$session_id) ? {
              batchGroup: Nr.properties.$session_id + (Nr.properties.$window_id ? `-${Nr.properties.$window_id}` : "")
            } : {}), (null == tr ? void 0 : tr.transport) ? {
              transport: tr.transport
            } : {}), lr.length ? {
              fireCallbackOnDrop: !0,
              callback: rr => {
                if (rr.statusCode >= 200 && 300 > rr.statusCode)
                  for (const {
                      channel: Lr,
                      update: tr
                    }
                    of lr) this._markMetaIdentifierDelivered(Lr, tr.value)
              }
            } : {});
          if (!this.config.request_batching || tr && !(null == tr ? void 0 : tr._batchKey) || (null == tr ? void 0 : tr.send_instantly)) {
            var Yr;
            let rr;
            !Hr.transport && !Hr.callback && ct(null !== (Yr = this.config.request_headers) && void 0 !== Yr ? Yr : {}) && this._isPageUnloading && (rr = "sendBeacon"), this._send_retriable_request(Hr, rr)
          } else this._requestQueue.enqueue(Hr);
          return Nr
        }
        _addCaptureHook(rr) {
          return this.on("eventCaptured", (Lr => rr(Lr.event, Lr)))
        }
        getExtension(rr) {
          var Lr;
          return null === (Lr = this._browserClientAdapter) || void 0 === Lr ? void 0 : Lr.getExtension(rr)
        }
        _getBrowserClientAdapter() {
          var rr;
          return null !== (rr = this._browserClientAdapter) && void 0 !== rr ? rr : this._browserClientAdapter = new uN(this)
        }
        _registerExtensionEventProperties(rr) {
          this._extensionEventPropertyProducers.push(rr);
          let Lr = !0;
          return () => {
            if (!Lr) return;
            Lr = !1;
            const tr = this._extensionEventPropertyProducers.indexOf(rr); - 1 !== tr && this._extensionEventPropertyProducers.splice(tr, 1)
          }
        }
        _processCookieIdentityChange() {
          let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Lr, tr, pr;
          return !!(null === (Lr = this.persistence) || void 0 === Lr ? void 0 : Lr.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (pr = this.sessionPersistence) || void 0 === pr || pr.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (tr = this.featureFlags) || void 0 === tr || tr.reset(), rr && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(rr, Lr, tr, pr, Kr) {
          if (tr = tr || new Date, !this.persistence || !this.sessionPersistence) return Lr;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const Cr = Kr ? void 0 : this.persistence.remove_event_timer(rr);
          let br = xs({}, Lr);
          if (br.token = this.config.token, br.$config_defaults = this.config.defaults, this._inCookielessMode() && (br[uL] = !0), "$snapshot" === rr) {
            const rr = xs(xs({}, this.persistence.properties()), this.sessionPersistence.properties());
            return br.distinct_id = rr.distinct_id, (!ft(br.distinct_id) && !Yt(br.distinct_id) || ut(br.distinct_id)) && OC.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), br
          }
          const kr = function(rr, Lr, tr) {
            let pr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Kr, Cr, br, kr;
            if (!Kt) return {};
            const Sr = rr ? [...hk, ...Lr || []] : [],
              [Rr, Nr] = zp(Kt),
              [yr, qr] = function(rr) {
                for (let Lr = 0; ts.length > Lr; Lr++) {
                  const [tr, pr, sr] = ts[Lr], Kr = rr.match(tr);
                  if (Kr) {
                    const Lr = sr && rr.match(sr) || Kr;
                    return [pr, (null == Lr ? void 0 : Lr[1]) || ""]
                  }
                }
                return ["", ""]
              }(Kt),
              Br = function() {
                const rr = "u" > typeof navigator ? navigator : void 0;
                return (null == rr ? void 0 : rr.brave) ? {
                  brave: !0
                } : {}
              }(),
              ar = {};
            lt(tr) || (ar.detectGoogleSearchApp = tr);
            const er = {},
              Zr = null === (Kr = navigator) || void 0 === Kr || null === (Kr = Kr.userAgentData) || void 0 === Kr ? void 0 : Kr.platform,
              vr = null === (Cr = navigator) || void 0 === Cr ? void 0 : Cr.maxTouchPoints,
              wr = null == QL || null === (br = QL.screen) || void 0 === br ? void 0 : br.width,
              xr = null == QL || null === (kr = QL.screen) || void 0 === kr ? void 0 : kr.height,
              jr = null == QL ? void 0 : QL.devicePixelRatio;
            lt(Zr) || (er.userAgentDataPlatform = Zr), lt(vr) || (er.maxTouchPoints = vr), lt(wr) || (er.screenWidth = wr), lt(xr) || (er.screenHeight = xr), lt(jr) || (er.devicePixelRatio = jr);
            const gr = XC(mC({
              $os: Rr,
              $os_version: Nr,
              $browser: mp(Kt, navigator.vendor, Br, ar),
              $webview_app: yr,
              $webview_app_version: qr,
              $device: Up(Kt),
              $device_type: rs(Kt, er),
              $timezone: Jk(),
              $timezone_offset: CS()
            }), {
              $current_url: Xk(pr ? ys(null == rt ? void 0 : rt.href) : null == rt ? void 0 : rt.href, Sr, Gk),
              $host: null == rt ? void 0 : rt.host,
              $pathname: null == rt ? void 0 : rt.pathname,
              $raw_user_agent: Kt.length > 1e3 ? Kt.substring(0, 997) + "..." : Kt,
              $browser_version: Qp(Kt, navigator.vendor, Br, ar),
              $browser_language: rS(),
              $browser_language_prefix: LS(),
              $screen_height: null == QL ? void 0 : QL.screen.height,
              $screen_width: null == QL ? void 0 : QL.screen.width,
              $viewport_height: null == QL ? void 0 : QL.innerHeight,
              $viewport_width: null == QL ? void 0 : QL.innerWidth,
              $lib: sr.LIB_NAME,
              $lib_version: sr.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return sr.SDK_DIST_CHANNEL && (gr.$sdk_dist_channel = sr.SDK_DIST_CHANNEL), gr
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: rr,
              windowId: Lr
            } = this.sessionManager.checkAndGetSessionAndWindowId(Kr, tr.getTime(), !0);
            br.$session_id = rr, br.$window_id = Lr
          }
          this.sessionPropsManager && XC(br, this.sessionPropsManager.getSessionProps());
          try {
            var Sr;
            if (this.sessionRecording) {
              const Lr = this.sessionRecording.sdkDebugProperties,
                tr = !this._replayDebugPropertiesPaused && WN(rr);
              for (const rr in Lr)(tr || yt(TN, rr)) && (br[rr] = Lr[rr])
            }
            br.$sdk_debug_retry_queue_size = null === (Sr = this._retryQueue) || void 0 === Sr ? void 0 : Sr.length
          } catch (rr) {
            br.$sdk_debug_error_capturing_properties = String(rr)
          }
          let Rr;
          if (this.requestRouter.region === SN && (br.$lib_custom_api_host = this.config.api_host), Rr = "$pageview" !== rr || Kr ? "$pageleave" !== rr || Kr ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(tr) : this.pageViewManager.doPageView(tr, pr), br = XC(br, Rr), "$pageview" === rr && UL && (br.title = UL.title), !lt(Cr)) {
            const rr = tr.getTime() - Cr;
            br.$duration = parseFloat((rr / 1e3).toFixed(3))
          }
          Kt && this.config.opt_out_useragent_filter && (br.$browser_type = this._is_bot() ? "bot" : "browser");
          const Nr = this.persistence.properties(),
            yr = this.sessionPersistence.properties(),
            qr = br.$groups,
            Br = Nr.$groups;
          gt(qr) && !ct(qr) && (br.$groups = xs(xs({}, gt(Br) ? Br : {}), qr)), IC(["$referrer", "$referring_domain"], (rr => {
            rr in Nr && delete yr[rr]
          }));
          const ar = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const sr of this._extensionEventPropertyProducers.slice()) try {
              XC(ar, sr())
            } catch (rr) {
              OC.error("Failed to produce browser extension event properties", rr)
            }
          br = XC({}, kr, Nr, yr, xs(xs({}, ar), br)), br.$is_identified = this._isIdentified(), xt(this.config.property_denylist) ? IC(this.config.property_denylist, (function(rr) {
            delete br[rr]
          })) : OC.error(DN + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const er = this.config.sanitize_properties;
          er && (OC.error(nN), br = er(br, rr));
          const Zr = this._hasPersonProcessing();
          return br.$process_person_profile = Zr, Zr && !Kr && this._requirePersonProcessing("_calculate_event_properties"), br
        }
        _calculate_set_once_properties(rr) {
          let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var pr;
          if (!this.persistence || !this._hasPersonProcessing()) return rr;
          if (this._personProcessingSetOncePropertiesSent && !tr) return rr;
          const sr = this.persistence.get_initial_props(),
            Kr = null === (pr = this.sessionPropsManager) || void 0 === pr ? void 0 : pr.getSetOnceProps();
          let Cr = XC({}, sr, Kr || {}, rr || {});
          const br = this.config.sanitize_properties;
          return br && (OC.error(nN), Cr = br(Cr, "$set_once")), Lr && (this._personProcessingSetOncePropertiesSent = !0), ct(Cr) ? void 0 : Cr
        }
        register(rr, Lr) {
          var tr;
          null === (tr = this.persistence) || void 0 === tr || tr.register(rr, Lr)
        }
        register_once(rr, Lr, tr) {
          var pr;
          null === (pr = this.persistence) || void 0 === pr || pr.register_once(rr, Lr, tr)
        }
        register_for_session(rr) {
          var Lr, tr;
          null === (Lr = this.persistence) || void 0 === Lr || Lr.syncCookieProperties(), this._processCookieIdentityChange(), null === (tr = this.sessionPersistence) || void 0 === tr || tr.register(rr), Object.keys(rr).forEach((rr => this._sessionRegisteredPropKeys.add(rr))), this._persistSessionRegisteredPropKeys()
        }
        unregister(rr) {
          var Lr;
          null === (Lr = this.persistence) || void 0 === Lr || Lr.unregister(rr)
        }
        unregister_for_session(rr) {
          var Lr;
          null === (Lr = this.sessionPersistence) || void 0 === Lr || Lr.unregister(rr), this._sessionRegisteredPropKeys.delete(rr), this._persistSessionRegisteredPropKeys()
        }
        _register_single(rr, Lr) {
          this.register({
            [rr]: Lr
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((rr => {
            var Lr;
            null === (Lr = this.sessionPersistence) || void 0 === Lr || Lr.unregister(rr)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var rr;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (rr = this.sessionPersistence) || void 0 === rr ? void 0 : rr._disabled) || !Hb._is_supported()) return void Hb._remove(this._sessionRegisteredPropertiesStorageKey);
          const Lr = [];
          this._sessionRegisteredPropKeys.forEach((rr => Lr.push(rr))), Lr.length > 0 ? Hb._set(this._sessionRegisteredPropertiesStorageKey, Lr) : Hb._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(rr, Lr) {
          var tr;
          return null === (tr = this.featureFlags) || void 0 === tr ? void 0 : tr.getFeatureFlag(rr, Lr)
        }
        getFeatureFlagPayload(rr) {
          var Lr;
          return null === (Lr = this.featureFlags) || void 0 === Lr ? void 0 : Lr.getFeatureFlagPayload(rr)
        }
        getFeatureFlagResult(rr, Lr) {
          var tr;
          return null === (tr = this.featureFlags) || void 0 === tr ? void 0 : tr.getFeatureFlagResult(rr, Lr)
        }
        getAllFeatureFlags() {
          var rr, Lr;
          return null !== (rr = null === (Lr = this.featureFlags) || void 0 === Lr ? void 0 : Lr.getAllFeatureFlags()) && void 0 !== rr ? rr : []
        }
        isFeatureEnabled(rr, Lr) {
          var tr, pr;
          return null !== (tr = null === (pr = this.featureFlags) || void 0 === pr ? void 0 : pr.isFeatureEnabled(rr, Lr)) && void 0 !== tr ? tr : null == Lr ? void 0 : Lr.defaultValue
        }
        reloadFeatureFlags() {
          var rr;
          null === (rr = this.featureFlags) || void 0 === rr || rr.reloadFeatureFlags()
        }
        updateFlags(rr, Lr, tr) {
          var pr;
          null === (pr = this.featureFlags) || void 0 === pr || pr.updateFlags(rr, Lr, tr)
        }
        updateEarlyAccessFeatureEnrollment(rr, Lr, tr) {
          var pr;
          null === (pr = this.featureFlags) || void 0 === pr || pr.updateEarlyAccessFeatureEnrollment(rr, Lr, tr)
        }
        getEarlyAccessFeatures(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            tr = arguments.length > 2 ? arguments[2] : void 0;
          var pr;
          return null === (pr = this.featureFlags) || void 0 === pr ? void 0 : pr.getEarlyAccessFeatures(rr, Lr, tr)
        }
        on(rr, Lr) {
          return this._internalEventEmitter.on(rr, Lr)
        }
        onFeatureFlags(rr) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(rr) : (rr([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(rr) {
          return this.surveys ? this.surveys.onSurveysLoaded(rr) : (rr([], {
            isLoaded: !1,
            error: iN
          }), () => {})
        }
        onSessionId(rr) {
          var Lr, tr;
          return null !== (Lr = null === (tr = this.sessionManager) || void 0 === tr ? void 0 : tr.onSessionId(rr)) && void 0 !== Lr ? Lr : () => {}
        }
        getSurveys(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(rr, Lr) : rr([], {
            isLoaded: !1,
            error: iN
          })
        }
        getActiveMatchingSurveys(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(rr, Lr) : rr([], {
            isLoaded: !1,
            error: iN
          })
        }
        onActiveMatchingSurveysChanged(rr) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(rr) : (rr([], {
            isLoaded: !1,
            error: iN
          }), () => {})
        }
        renderSurvey(rr, Lr) {
          var tr;
          null === (tr = this.surveys) || void 0 === tr || tr.renderSurvey(rr, Lr)
        }
        displaySurvey(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZN;
          var tr;
          null === (tr = this.surveys) || void 0 === tr || tr.displaySurvey(rr, Lr)
        }
        cancelPendingSurvey(rr) {
          var Lr;
          null === (Lr = this.surveys) || void 0 === Lr || Lr.cancelPendingSurvey(rr)
        }
        canRenderSurvey(rr) {
          var Lr, tr;
          return null !== (Lr = null === (tr = this.surveys) || void 0 === tr ? void 0 : tr.canRenderSurvey(rr)) && void 0 !== Lr ? Lr : {
            visible: !1,
            disabledReason: iN
          }
        }
        canRenderSurveyAsync(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var tr, pr;
          return null !== (tr = null === (pr = this.surveys) || void 0 === pr ? void 0 : pr.canRenderSurveyAsync(rr, Lr)) && void 0 !== tr ? tr : Promise.resolve({
            visible: !1,
            disabledReason: iN
          })
        }
        _validateIdentifyId(rr) {
          return !rr || ut(rr) ? (OC.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === rr ? (OC.critical(`The string "${rr}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(rr.toLowerCase()) && !["undefined", "null"].includes(rr.toLowerCase()) || (OC.critical(`The string "${rr}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(rr, Lr, tr) {
          if (!this.__loaded || !this.persistence) return OC.uninitializedWarning("posthog.identify");
          if (Yt(rr) && (rr = rr.toString(), OC.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(rr)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const pr = this.get_distinct_id(),
            sr = this.persistence.syncCookieProperties() && this.get_distinct_id() !== pr,
            Kr = this._processCookieIdentityChange(!1),
            Cr = this.persistence._beginCookieSyncSuppression();
          let br = !1;
          try {
            const pr = this.get_distinct_id();
            this.register({
              $user_id: rr
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: pr
            }, ""), rr !== pr && rr !== this.get_property("__alias") && (this.unregister(ur), this.register({
              distinct_id: rr
            }));
            const Cr = (this.persistence.get_property("$user_state") || "anonymous") === AL,
              Sr = rr !== pr,
              Rr = !Sr && Cr;
            if (Sr && Cr) {
              var kr;
              const sr = this.config.reuseAnonymousId ? {
                distinct_id: rr
              } : {
                distinct_id: rr,
                $anon_distinct_id: pr
              };
              this.persistence.set_property(vL, dL), this.setPersonPropertiesForFlags({
                $set: Lr || {},
                $set_once: tr || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", sr, {
                $set: Lr || {},
                $set_once: tr || {}
              }) && (this._cachedPersonProperties = kN(rr, Lr, tr)), null === (kr = this.featureFlags) || void 0 === kr || kr.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : pr)
            } else if (Rr) {
              this.persistence.set_property(vL, dL);
              const pr = Lr || {},
                sr = tr || {};
              this.setPersonPropertiesForFlags({
                $set: pr,
                $set_once: sr
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: pr,
                $set_once: sr
              }) && (this._cachedPersonProperties = kN(rr, Lr, tr))
            } else(Lr || tr) && this.setPersonProperties(Lr, tr);
            Sr || sr || Kr ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(er)) : Rr && (Lr || tr) && this.reloadFeatureFlags(), br = !0
          } finally {
            Cr && this.persistence._endCookieSyncSuppression(br)
          }
        }
        setPersonProperties(rr, Lr) {
          if (!rr && !Lr) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const tr = kN(this.get_distinct_id(), rr, Lr);
          this._cachedPersonProperties !== tr ? (this.setPersonPropertiesForFlags({
            $set: rr || {},
            $set_once: Lr || {}
          }, !0), this.capture("$set", {
            $set: rr || {},
            $set_once: Lr || {}
          }) && (this._cachedPersonProperties = tr)) : OC.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(rr) {
          var Lr;
          const tr = (xt(rr) ? rr : [rr]).filter((rr => ft(rr) && rr.length > 0));
          0 !== tr.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Lr = this.featureFlags) || void 0 === Lr || Lr.unsetPersonPropertiesForFlags(tr, !0), this.capture("$set", {
            $unset: tr
          }), this._cachedPersonProperties = null)
        }
        group(rr, Lr, tr) {
          var pr;
          if (!rr || !Lr) return void OC.error("posthog.group requires a group type and group key");
          null === (pr = this.persistence) || void 0 === pr || pr.syncCookieProperties(), this._processCookieIdentityChange();
          const sr = this.getGroups(),
            Kr = sr[rr] !== Lr;
          if (Kr && this.resetGroupPropertiesForFlags(rr), this.register({
              $groups: xs(xs({}, sr), {}, {
                [rr]: Lr
              })
            }), (Kr || tr) && this._hasPersonProcessing()) {
            const pr = {
              $group_type: rr,
              $group_key: Lr
            };
            tr && (pr.$group_set = tr), this.capture(GL, pr)
          }
          tr && this.setGroupPropertiesForFlags({
            [rr]: tr
          }), Kr && !tr && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(rr) {
          let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var tr;
          null === (tr = this.featureFlags) || void 0 === tr || tr.setPersonPropertiesForFlags(rr, Lr)
        }
        resetPersonPropertiesForFlags() {
          let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Lr;
          null === (Lr = this.featureFlags) || void 0 === Lr || Lr.resetPersonPropertiesForFlags(rr)
        }
        setGroupPropertiesForFlags(rr) {
          let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var tr;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (tr = this.featureFlags) || void 0 === tr || tr.setGroupPropertiesForFlags(rr, Lr))
        }
        resetGroupPropertiesForFlags(rr) {
          var Lr;
          null === (Lr = this.featureFlags) || void 0 === Lr || Lr.resetGroupPropertiesForFlags(rr)
        }
        reset(rr) {
          const Lr = it(rr) ? rr : null == rr ? void 0 : rr.resetDeviceID,
            tr = it(rr) || null == rr ? void 0 : rr.bootstrap;
          this._reset(Lr, !1, tr)
        }
        _reset(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            tr = arguments.length > 2 ? arguments[2] : void 0;
          var pr, sr, Kr, Cr, br, kr;
          if (OC.info("reset"), !this.__loaded) return OC.uninitializedWarning("posthog.reset");
          const Sr = null == tr ? void 0 : tr.sessionID;
          this.config.bootstrap = tr || (null === (pr = this._originalUserConfig) || void 0 === pr ? void 0 : pr.bootstrap) || {}, null === (sr = this.featureFlags) || void 0 === sr || null === (Kr = sr.updateConfig) || void 0 === Kr || Kr.call(sr, this.config, this._shouldDisableFlags());
          const Rr = this.get_property(lr),
            Nr = this.get_property(fr),
            yr = this.get_property(Xr);
          null === (Cr = this.sessionRecording) || void 0 === Cr || Cr.flushBeforeIdentityReset();
          const qr = this.is_capturing();
          Lr || this.consent.reset(), Lr || !qr || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Br = null === (br = this.persistence) || void 0 === br || null === (kr = br._beginCookieSyncSuppression) || void 0 === kr ? void 0 : kr.call(br),
            ar = this._isConsentTransition;
          this._isConsentTransition = ar || Lr;
          let er = !1;
          try {
            var Zr, vr, wr, xr, jr, gr, cr, ur, Hr, Er, Yr, Fr, ir;
            if (null === (Zr = this.persistence) || void 0 === Zr || Zr.clear(), null === (vr = this.sessionPersistence) || void 0 === vr || vr.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), lt(yr) || null === (Er = this.persistence) || void 0 === Er || Er.register({
                $session_recording_remote_config: yr
              }), null === (wr = this.surveys) || void 0 === wr || wr.reset(), null === (xr = this.featureFlags) || void 0 === xr || xr.reset(), null === (jr = this.conversations) || void 0 === jr || jr.reset(), null === (gr = this.logs) || void 0 === gr || gr.reset(), null === (cr = this.metrics) || void 0 === cr || cr.reset(), null === (ur = this.persistence) || void 0 === ur || ur.set_property("$user_state", "anonymous"), null === (Hr = this.sessionManager) || void 0 === Hr || Hr.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: fL,
              $device_id: null
            }, "");
            else {
              const Lr = this.config.get_device_id(Cb());
              this.register_once({
                distinct_id: Lr,
                $device_id: rr ? Lr : Rr
              }, ""), rr || lt(Nr) || this.register({
                [fr]: Nr
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), tr && (tr.distinctID && !this._inCookielessMode() && (null === (ir = this.persistence) || void 0 === ir || ir.set_property("$user_state", tr.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: tr.distinctID
              })), null === (Yr = this.featureFlags) || void 0 === Yr || Yr.initialize(), !Et(Sr) && !(null === (Fr = this.sessionManager) || void 0 === Fr ? void 0 : Fr.setBootstrapSessionId(Sr, !0)))) {
              const rr = xs({}, tr);
              delete rr.sessionID, this.config.bootstrap = rr
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, er = !0
          } finally {
            var nr, Dr;
            this._isConsentTransition = ar, Br && (null === (nr = this.persistence) || void 0 === nr || null === (Dr = nr._endCookieSyncSuppression) || void 0 === Dr || Dr.call(nr, er))
          }
          this.reloadFeatureFlags()
        }
        shutdown(rr) {
          var Lr = this;
          return Xt((function*() {
            if (!Lr.__loaded) return void OC.uninitializedWarning("posthog.shutdown");
            Lr._isShutdown = !0, clearTimeout(Lr._extensionInitTimeout), Lr._extensionInitTimeout = void 0;
            const rr = Lr._featureFlagsReloadingUnsubscribe;
            Lr._featureFlagsReloadingUnsubscribe = void 0;
            for (const tr of [() => {
                var rr;
                return null === (rr = Lr.sessionRecording) || void 0 === rr ? void 0 : rr.dispose()
              }, () => {
                var rr;
                return null === (rr = Lr.logs) || void 0 === rr ? void 0 : rr.flushLogs("sendBeacon")
              }, () => {
                var rr;
                return null === (rr = Lr.metrics) || void 0 === rr ? void 0 : rr.flush("sendBeacon")
              }, () => {
                var rr;
                return null === (rr = Lr.metrics) || void 0 === rr ? void 0 : rr.dispose()
              }, () => {
                var rr;
                return null === (rr = Lr.logs) || void 0 === rr ? void 0 : rr.dispose()
              }, () => {
                var rr;
                return null === (rr = Lr.surveys) || void 0 === rr ? void 0 : rr.dispose()
              }, () => {
                var rr;
                return null === (rr = Lr.autocapture) || void 0 === rr ? void 0 : rr.dispose()
              }, () => null == rr ? void 0 : rr(), () => {
                var rr;
                return null === (rr = Lr._requestQueue) || void 0 === rr ? void 0 : rr.unload()
              }, () => {
                var rr;
                return null === (rr = Lr._retryQueue) || void 0 === rr ? void 0 : rr.unload()
              }, () => {
                var rr;
                return null === (rr = Lr.featureFlags) || void 0 === rr ? void 0 : rr.destroy()
              }, () => {
                var rr;
                return null === (rr = Lr.persistence) || void 0 === rr ? void 0 : rr.destroy()
              }, () => {
                var rr;
                return null === (rr = Lr.sessionPersistence) || void 0 === rr ? void 0 : rr.destroy()
              }]) try {
              const rr = tr();
              rr && jt(rr.then) && rr.then(void 0, (rr => {
                OC.error("Error during shutdown", rr)
              }))
            } catch (rr) {
              OC.error("Error during shutdown", rr)
            }
          }))()
        }
        setIdentity(rr, Lr) {
          var tr;
          delete this.config.identity_claims, this.config.identity_distinct_id = rr, this.config.identity_hash = Lr, this.alias(rr), null === (tr = this.conversations) || void 0 === tr || tr._onIdentityChanged()
        }
        clearIdentity() {
          var rr;
          delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, null === (rr = this.conversations) || void 0 === rr || rr._onIdentityCleared()
        }
        get_distinct_id() {
          return this.get_property("distinct_id")
        }
        getGroups() {
          return this.get_property("$groups") || {}
        }
        get_session_id() {
          var rr, Lr;
          return null !== (rr = null === (Lr = this.sessionManager) || void 0 === Lr ? void 0 : Lr.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== rr ? rr : ""
        }
        get_session_replay_url(rr) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Lr,
            sessionStartTimestamp: tr
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let pr = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Lr}`);
          if ((null == rr ? void 0 : rr.withTimestamp) && tr) {
            var sr;
            const Lr = null !== (sr = rr.timestampLookBack) && void 0 !== sr ? sr : 10;
            if (!tr) return pr;
            pr += `?t=${Math.max(Math.floor(((new Date).getTime()-tr)/1e3)-Lr,0)}`
          }
          return pr
        }
        alias(rr, Lr) {
          return rr === this.get_property("$people_distinct_id") ? (OC.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (lt(Lr) && (Lr = this.get_distinct_id()), rr !== Lr ? (this._register_single(ur, rr), this.capture("$create_alias", {
            alias: rr,
            distinct_id: Lr
          })) : (OC.warn("alias matches current distinct_id - skipping api call."), this.identify(rr), -1)) : void 0
        }
        set_config(rr) {
          const Lr = xs({}, this.config);
          if (gt(rr)) {
            var tr, pr, sr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er;
            XC(this.config, hN(rr));
            const jr = this._is_persistence_disabled();
            if (this.persistence) {
              const rr = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var Zr, vr;
              if (rr && this.sessionPersistence !== this.persistence && (null === (Zr = this.sessionPersistence) || void 0 === Zr || Zr.remove(), null === (vr = this.sessionPersistence) || void 0 === vr || vr.destroy()), this.persistence.update_config(this.config, Lr, jr), rr) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new wS(xs(xs({}, this.config), {}, {
                persistence: "sessionStorage"
              }), jr, !1);
              else {
                var wr;
                null === (wr = this.sessionPersistence) || void 0 === wr || wr.update_config(xs(xs({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), xs(xs({}, Lr), {}, {
                  persistence: "sessionStorage"
                }), jr)
              }
            }
            const gr = this._checkLocalStorageForDebug(this.config.debug);
            var xr;
            it(gr) && (this.config.debug = gr), it(this.config.debug) && (this.config.debug ? (Kr.DEBUG = !0, qb._is_supported() && qb._set("ph_debug", !0), OC.info("set_config", {
              config: rr,
              oldConfig: Lr,
              newConfig: xs({}, this.config)
            })) : (Kr.DEBUG = !1, qb._is_supported() && qb._remove("ph_debug"))), null === (tr = this.featureFlags) || void 0 === tr || null === (pr = tr.updateConfig) || void 0 === pr || pr.call(tr, this.config, this._shouldDisableFlags()), null === (sr = this.exceptionObserver) || void 0 === sr || sr.onConfigChange(), null === (Cr = this.exceptions) || void 0 === Cr || Cr.onConfigChange(), null === (br = this.metrics) || void 0 === br || br.onConfigChange(), null === (kr = this.webMCP) || void 0 === kr || kr.startIfEnabled(), null === (Sr = this.sessionRecording) || void 0 === Sr || Sr.startIfEnabledOrStop(), null === (Rr = this.tracingHeaders) || void 0 === Rr || Rr.startIfEnabledOrStop(), null === (Nr = this.autocapture) || void 0 === Nr || Nr.startIfEnabled(), null === (yr = this.heatmaps) || void 0 === yr || yr.startIfEnabled(), ("capture_pageview" in rr || "disable_capture_url_hashes" in rr) && (null === (xr = this.historyAutocapture) || void 0 === xr || xr.startIfEnabledOrStop()), null === (qr = this.exceptionObserver) || void 0 === qr || qr.startIfEnabledOrStop(), null === (Br = this.deadClicksAutocapture) || void 0 === Br || Br.startIfEnabledOrStop(), null === (ar = this.surveys) || void 0 === ar || ar.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (er = this.externalIntegrations) || void 0 === er || er.startIfEnabledOrStop(), !Lr.segment && this.config.segment && this.persistence && uk(this, YN, !1)
          }
        }
        _overrideSDKInfo(rr, Lr) {
          Kr.LIB_NAME = rr, Kr.LIB_VERSION = Lr
        }
        startSessionRecording(rr) {
          const Lr = !0 === rr,
            tr = {
              sampling: Lr || !!(null == rr ? void 0 : rr.sampling),
              linked_flag: Lr || !!(null == rr ? void 0 : rr.linked_flag),
              url_trigger: Lr || !!(null == rr ? void 0 : rr.url_trigger),
              event_trigger: Lr || !!(null == rr ? void 0 : rr.event_trigger)
            };
          var pr, sr, Kr, Cr, br;
          Object.values(tr).some(Boolean) && (null === (pr = this.sessionManager) || void 0 === pr || pr.checkAndGetSessionAndWindowId(), tr.sampling && (null === (sr = this.sessionRecording) || void 0 === sr || sr.overrideSampling()), tr.linked_flag && (null === (Kr = this.sessionRecording) || void 0 === Kr || Kr.overrideLinkedFlag()), tr.url_trigger && (null === (Cr = this.sessionRecording) || void 0 === Cr || Cr.overrideTrigger("url")), tr.event_trigger && (null === (br = this.sessionRecording) || void 0 === br || br.overrideTrigger("event"))), this.set_config({
            disable_session_recording: !1
          })
        }
        stopSessionRecording() {
          this.set_config({
            disable_session_recording: !0
          })
        }
        sessionRecordingStarted() {
          var rr;
          return !!(null === (rr = this.sessionRecording) || void 0 === rr ? void 0 : rr.started)
        }
        captureException(rr, Lr) {
          try {
            if (!this.exceptions) return;
            const tr = this.exceptions.buildProperties(rr, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(xs(xs({}, tr), Lr))
          } catch (rr) {
            return
          }
        }
        addExceptionStep(rr, Lr) {
          var tr;
          null === (tr = this.exceptions) || void 0 === tr || tr.addExceptionStep(rr, Lr)
        }
        captureLog(rr) {
          var Lr;
          null === (Lr = this.logs) || void 0 === Lr || Lr.captureLog(rr)
        }
        get logger() {
          var Lr, tr;
          return null !== (Lr = null === (tr = this.logs) || void 0 === tr ? void 0 : tr.logger) && void 0 !== Lr ? Lr : rr._noopLogger
        }
        startExceptionAutocapture(rr) {
          this.set_config({
            capture_exceptions: null == rr || rr
          })
        }
        stopExceptionAutocapture() {
          this.set_config({
            capture_exceptions: !1
          })
        }
        loadToolbar(rr) {
          var Lr, tr;
          return null !== (Lr = null === (tr = this.toolbar) || void 0 === tr ? void 0 : tr.loadToolbar(rr)) && void 0 !== Lr && Lr
        }
        get_property(rr) {
          var Lr;
          return null === (Lr = this.persistence) || void 0 === Lr ? void 0 : Lr.props[rr]
        }
        getSessionProperty(rr) {
          var Lr;
          return null === (Lr = this.sessionPersistence) || void 0 === Lr ? void 0 : Lr.props[rr]
        }
        toString() {
          var rr;
          let Lr = null !== (rr = this.config.name) && void 0 !== rr ? rr : dN;
          return Lr !== dN && (Lr = "posthog." + Lr), Lr
        }
        _isIdentified() {
          var rr, Lr;
          return "identified" === (null === (rr = this.persistence) || void 0 === rr ? void 0 : rr.get_property("$user_state")) || "identified" === (null === (Lr = this.sessionPersistence) || void 0 === Lr ? void 0 : Lr.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var rr, Lr;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && ct(this.getGroups()) && !(null === (rr = this.persistence) || void 0 === rr || null === (rr = rr.props) || void 0 === rr ? void 0 : rr.__alias) && !(null === (Lr = this.persistence) || void 0 === Lr || null === (Lr = Lr.props) || void 0 === Lr ? void 0 : Lr.$epp))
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
        _requirePersonProcessing(rr) {
          return "never" === this.config.person_profiles ? (OC.error(rr + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(lL, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const rr = this.consent.isOptedOut();
          return this.config.disable_persistence || rr && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var rr, Lr;
          const tr = this._is_persistence_disabled();
          var pr, sr, Kr;
          return this.is_capturing() || null === (pr = this.logs) || void 0 === pr || pr._onOptOut(), (null === (rr = this.persistence) || void 0 === rr ? void 0 : rr._disabled) !== tr && (null === (sr = this.persistence) || void 0 === sr || sr.set_disabled(tr)), (null === (Lr = this.sessionPersistence) || void 0 === Lr ? void 0 : Lr._disabled) !== tr && (null === (Kr = this.sessionPersistence) || void 0 === Kr || Kr.set_disabled(tr)), this._persistSessionRegisteredPropKeys(), tr
        }
        opt_in_capturing(Lr) {
          var tr;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var pr, sr, Kr, Cr, br, kr;
              null === (pr = this.sessionRecording) || void 0 === pr || pr.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (sr = this.sessionManager) || void 0 === sr || sr.destroy(), null === (Kr = this.pageViewManager) || void 0 === Kr || Kr.destroy(), this.sessionManager = new UR(this), this.pageViewManager = new Fk(this), this.persistence && (this.sessionPropsManager = new GR(this, this.sessionManager, this.persistence));
              const Lr = null !== (Cr = null === (br = this.config.__extensionClasses) || void 0 === br ? void 0 : br.sessionRecording) && void 0 !== Cr ? Cr : null === (kr = rr.__defaultExtensionClasses) || void 0 === kr ? void 0 : kr.sessionRecording;
              var Sr, Rr;
              Lr && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Lr(this)), this._lastRemoteConfig && (null === (Sr = this.sessionRecording) || void 0 === Sr || null === (Rr = Sr.onRemoteConfig) || void 0 === Rr || Rr.call(Sr, this._lastRemoteConfig)))
            }
            var Nr, yr;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (tr = this.sessionRecording) || void 0 === tr || tr.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Nr = this.surveys) || void 0 === Nr || Nr.loadIfEnabled()), (lt(null == Lr ? void 0 : Lr.captureEventName) || (null == Lr ? void 0 : Lr.captureEventName)) && this.capture(null !== (yr = null == Lr ? void 0 : Lr.captureEventName) && void 0 !== yr ? yr : "$opt_in", null == Lr ? void 0 : Lr.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else OC.warn(FN)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : OC.warn(FN)
        }
        _enterCookielessMode() {
          var rr, Lr;
          const tr = this.sessionRecording;
          null == tr || tr.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: fL,
            $device_id: null
          }), this._removeExtension(tr), this.sessionRecording = void 0, null === (rr = this.sessionManager) || void 0 === rr || rr.destroy(), null === (Lr = this.pageViewManager) || void 0 === Lr || Lr.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
        }
        has_opted_in_capturing() {
          return this.consent.isOptedIn()
        }
        has_opted_out_capturing() {
          return this.consent.isOptedOut()
        }
        get_explicit_consent_status() {
          const rr = this.consent.consent;
          return 1 === rr ? "granted" : 0 === rr ? "denied" : "pending"
        }
        is_capturing() {
          return !this._isConsentTransition && ("always" === this.config.cookieless_mode || ("on_reject" === this.config.cookieless_mode ? this.consent.isRejected() || this.consent.isOptedIn() : !this.has_opted_out_capturing()))
        }
        clear_opt_in_out_capturing() {
          this.consent.reset(), this._sync_opt_out_with_persistence()
        }
        _is_bot() {
          return zL ? rN(zL, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          UL && ("visible" === UL.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(ML, {
            title: UL.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (UL.removeEventListener(jr, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), zC(UL, jr, this._visibilityStateListener)))
        }
        debug(rr) {
          !1 === rr ? (null == QL || QL.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == QL || QL.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const rr = this._originalUserConfig || {};
          return "advanced_disable_flags" in rr ? !!rr.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (OC.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(rr, Lr, tr, pr, sr) {
            const Kr = Lr in rr && !Et(rr[Lr]),
              Cr = tr in rr && !Et(rr[tr]);
            return Kr ? rr[Lr] : !!Cr && (sr && sr.warn(`Config field '${tr}' is deprecated. Please use '${Lr}' instead. The old field will be removed in a future major version.`), rr[tr])
          }(rr, "advanced_disable_flags", "advanced_disable_decide", 0, OC)
        }
        _runBeforeSend(rr) {
          var Lr;
          if (Et(this.config.before_send)) return rr;
          const tr = Object.keys(null !== (Lr = rr.properties) && void 0 !== Lr ? Lr : {}).filter(Dt),
            pr = xt(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let sr = rr;
          for (const Kr of pr) try {
            if (sr = Kr(sr), Et(sr)) {
              const Lr = `Event '${rr.event}' was rejected in beforeSend function`;
              return nt(rr.event) ? OC.warn(`${Lr}. This can cause unexpected behavior.`) : OC.info(Lr), null
            }
            sr.properties && !ct(sr.properties) || OC.warn(`Event '${rr.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Lr) {
            return OC.error(`Error in beforeSend function for event '${rr.event}':`, Lr), null
          }
          for (const Kr of tr)
            if (sr.properties && Et(sr.properties[Kr])) return OC.warn(`Event '${rr.event}' had its '${Kr}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return sr
        }
        getPageViewId() {
          var rr;
          return null === (rr = this.pageViewManager._currentPageview) || void 0 === rr ? void 0 : rr.pageViewId
        }
        captureTraceFeedback(rr, Lr) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(rr),
            $ai_feedback_text: Lr
          })
        }
        captureTraceMetric(rr, Lr, tr) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(rr),
            $ai_metric_name: Lr,
            $ai_metric_value: String(tr)
          })
        }
        _checkLocalStorageForDebug(rr) {
          const Lr = it(rr) && !rr,
            tr = qb._is_supported() && "true" === qb._get("ph_debug");
          return !Lr && (!!tr || rr)
        }
      };
    GN.__defaultExtensionClasses = {}, GN._noopLogger = (() => {
        const rr = () => {};
        return {
          trace: rr,
          debug: rr,
          info: rr,
          warn: rr,
          error: rr,
          fatal: rr
        }
      })(),
      function(rr, Lr) {
        for (let tr = 0; Lr.length > tr; tr++) rr.prototype[Lr[tr]] = hC(rr.prototype[Lr[tr]])
      }(GN, ["identify"]);
    var QN = class {
      constructor(rr) {
        this.disabled = !1 === rr;
        const Lr = gt(rr) ? rr : {};
        this.thresholdPx = Lr.threshold_px || 30, this.timeoutMs = Lr.timeout_ms || 1e3, this.clickCount = Lr.click_count || 3, this.clicks = []
      }
      isRageClick(rr, Lr, tr) {
        if (this.disabled) return !1;
        const pr = this.clicks[this.clicks.length - 1];
        if (pr && Math.abs(rr - pr.x) + Math.abs(Lr - pr.y) < this.thresholdPx && this.timeoutMs > tr - pr.timestamp) {
          if (this.clicks.push({
              x: rr,
              y: Lr,
              timestamp: tr
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: rr,
          y: Lr,
          timestamp: tr
        }];
        return !1
      }
    };
    const VN = "$copy_autocapture",
      zN = AC("[AutoCapture]");

    function UN(rr, Lr) {
      return Lr.length > rr ? Lr.slice(0, rr) + "..." : Lr
    }

    function ry(rr) {
      if (rr.previousElementSibling) return rr.previousElementSibling;
      let Lr = rr;
      do {
        Lr = Lr.previousSibling
      } while (Lr && !ib(Lr));
      return Lr
    }
    var Ly = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(rr) {
          var Lr;
          if (!bk(rr)) return !0;
          const tr = null !== (Lr = this._refreshConfig().css_selector_ignorelist) && void 0 !== Lr ? Lr : hb,
            pr = new Set;
          let sr = rr;
          for (; sr;) {
            if (pr.size >= 1e3 || pr.has(sr)) return !0;
            pr.add(sr);
            const rr = sr,
              Lr = Pb(rr);
            if (yt(Lr, "ph-no-capture") || yt(Lr, "ph-sensitive") || kk(rr) || tr.some((Lr => Ib(rr, Lr)))) return !0;
            const Kr = sr.parentNode;
            sr = Tb(Kr) ? Kr.host : Kr && ib(Kr) ? Kr : null
          }
          return !1
        }
        _trackPointer(rr) {
          if (!this.isEnabled || "pointercancel" === rr.type) return void this._clearPointer();
          if ("pointerdown" === rr.type) {
            this._clearPointer();
            const tr = Ab(rr);
            var Lr;
            return void(rr.isPrimary && 0 === rr.button && !rr.ctrlKey && tr && ib(tr) && (this._pointerDown = {
              target: tr,
              excluded: this._isExcludedPointerTarget(tr),
              id: rr.pointerId,
              x: rr.clientX,
              y: rr.clientY,
              released: !1,
              distinctId: null === (Lr = this._client) || void 0 === Lr ? void 0 : Lr.distinctId
            }))
          }
          const tr = this._pointerDown;
          tr && (rr.pointerId !== tr.id || Math.abs(rr.clientX - tr.x) > 5 || Math.abs(rr.clientY - tr.y) > 5 ? this._clearPointer() : "pointerup" === rr.type && (tr.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(rr) {
          var Lr;
          const tr = this._pointerDown;
          this._clearPointer();
          const pr = Ab(rr);
          if ((null == tr ? void 0 : tr.released) && tr.target.isConnected && tr.distinctId === (null === (Lr = this._client) || void 0 === Lr ? void 0 : Lr.distinctId) && rr.pointerId === tr.id && (rr.detail > 0 || "touch" === rr.pointerType || "pen" === rr.pointerType) && 0 === rr.button && 5 >= Math.abs(rr.clientX - tr.x) && 5 >= Math.abs(rr.clientY - tr.y) && pr && (nb(pr, "html") || nb(pr, "body"))) {
            var sr;
            if (tr.excluded) return null;
            const rr = null !== (sr = this._refreshConfig().css_selector_ignorelist) && void 0 !== sr ? sr : hb;
            return [pr, null == UL ? void 0 : UL.documentElement, null == UL ? void 0 : UL.body].some((Lr => {
              if (!Lr) return !1;
              const tr = Pb(Lr);
              return yt(tr, "ph-no-capture") || yt(tr, "ph-sensitive") || !bk(Lr) || kk(Lr) || rr.some((rr => Ib(Lr, rr)))
            })) ? null : tr.target
          }
        }
        constructor(rr) {
          this._configSource = rr, this.name = jN, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new QN(this._config.rageclick), this._elementSelectors = null
        }
        setup(rr) {
          this._compileUrlPatterns(), this._client = rr;
          const Lr = rr.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Lr.dispose() : (this._remoteConfigSubscription = Lr, this.startIfEnabled())
        }
        dispose() {
          var rr;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (rr = this._remoteConfigSubscription) || void 0 === rr || rr.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var rr, Lr;
          return this._refreshConfig(), this._config.url_allowlist = null === (rr = this._config.url_allowlist) || void 0 === rr ? void 0 : rr.map((rr => new RegExp(rr))), this._config.url_ignorelist = null === (Lr = this._config.url_ignorelist) || void 0 === Lr ? void 0 : Lr.map((rr => new RegExp(rr))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void zN.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!QL || !UL) return;
          const rr = this._domEventHandler = rr => {
            rr = rr || (null == QL ? void 0 : QL.event);
            try {
              if ("blur" === rr.type) return void this._clearPointer();
              if (0 === rr.type.indexOf("pointer")) return void this._trackPointer(rr);
              const Lr = "click" === rr.type ? this._recoverClickTarget(rr) : void 0;
              if (Ht(Lr)) return;
              this._captureEvent(rr, "$autocapture", Lr)
            } catch (rr) {
              zN.error("Failed to capture event", rr)
            }
          };
          if (zC(QL, "blur", rr), zC(UL, "submit", rr, {
              capture: !0
            }), zC(UL, "change", rr, {
              capture: !0
            }), zC(UL, "click", rr, {
              capture: !0
            }), IC(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Lr => {
              zC(UL, Lr, rr, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const rr = this._copiedTextHandler = rr => {
              rr = rr || (null == QL ? void 0 : QL.event);
              try {
                this._captureEvent(rr, VN)
              } catch (rr) {
                zN.error("Failed to capture clipboard event", rr)
              }
            };
            zC(UL, "copy", rr, {
              capture: !0
            }), zC(UL, "cut", rr, {
              capture: !0
            }), zC(UL, "paste", rr, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == QL || QL.removeEventListener("blur", this._domEventHandler), IC(["pointerdown", "pointermove", "pointerup", "pointercancel"], (rr => {
            null == UL || UL.removeEventListener(rr, this._domEventHandler, !0)
          })), null == UL || UL.removeEventListener("submit", this._domEventHandler, !0), null == UL || UL.removeEventListener("change", this._domEventHandler, !0), null == UL || UL.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == UL || UL.removeEventListener("copy", this._copiedTextHandler, !0), null == UL || UL.removeEventListener("cut", this._copiedTextHandler, !0), null == UL || UL.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(rr) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !rr.ok) return void this.startIfEnabled();
          const Lr = rr.config;
          Lr.elementsChainAsString && (this._elementsChainAsString = Lr.elementsChainAsString);
          const tr = Lr.autocapture_opt_out;
          var pr;
          it(tr) && (null === (pr = this._client) || void 0 === pr || pr.kv.set("$autocapture_disabled_server_side", tr), this._isDisabledServerSide = tr), this.startIfEnabled()
        }
        setElementSelectors(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          rr.size ? this._elementSelectorsByOwner.set(Lr, new Set(rr)) : this._elementSelectorsByOwner.delete(Lr);
          const tr = new Set;
          this._elementSelectorsByOwner.forEach((rr => {
            rr.forEach((rr => tr.add(rr)))
          })), this._elementSelectors = tr
        }
        getElementSelectors(rr, Lr) {
          var tr;
          const pr = [];
          return null === (tr = this._elementSelectors) || void 0 === tr || tr.forEach((tr => {
            const sr = null == UL ? void 0 : UL.querySelectorAll(tr);
            null == sr || sr.forEach((sr => {
              rr !== sr && Lr !== sr || yt(pr, tr) || pr.push(tr)
            }))
          })), pr
        }
        get isEnabled() {
          var rr, Lr;
          if (this._disposed) return !1;
          const tr = null === (rr = this._client) || void 0 === rr ? void 0 : rr.kv.get(Dr),
            pr = this._isDisabledServerSide,
            sr = this._refreshConfig();
          if (!sr.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Kr = sr.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (Ht(pr) && !it(tr) && !Kr) return !1;
          const Cr = null !== (Lr = this._isDisabledServerSide) && void 0 !== Lr ? Lr : !!tr;
          return !!sr.enabled && !Cr
        }
        _captureEvent(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            tr = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let pr = tr || Ab(rr);
          Db(pr) && (pr = pr.parentNode || null);
          const sr = this._compileUrlPatterns();
          var Kr;
          "$autocapture" === Lr && "click" === rr.type && rr instanceof MouseEvent && sr.rageclick && (null === (Kr = this.rageclicks) || void 0 === Kr ? void 0 : Kr.isRageClick(rr.clientX, rr.clientY, rr.timeStamp || (new Date).getTime())) && sk(pr, sr.rageclick) && this._captureEvent(rr, "$rageclick", tr);
          const Cr = Lr === VN,
            br = Cr ? xs(xs({}, sr), {}, {
              dom_event_allowlist: void 0
            }) : sr;
          if (pr && function(rr, Lr, tr, pr, sr, Kr) {
              var Cr;
              if (!QL || Kk(rr)) return !1;
              if ((null == tr ? void 0 : tr.url_allowlist) && !Wb(tr.url_allowlist, Kr)) return !1;
              if ((null == tr ? void 0 : tr.url_ignorelist) && Wb(tr.url_ignorelist, Kr)) return !1;
              if (null == tr ? void 0 : tr.dom_event_allowlist) {
                const rr = tr.dom_event_allowlist;
                if (rr && !rr.some((rr => Lr.type === rr))) return !1
              }
              const {
                parentIsUsefulElement: br,
                targetElementList: kr
              } = Ck(rr, pr);
              if (! function(rr, Lr) {
                  const tr = null == Lr ? void 0 : Lr.element_allowlist;
                  if (lt(tr)) return !0;
                  for (const pr of rr)
                    if (tr.some((rr => pr.tagName.toLowerCase() === rr))) return !0;
                  return !1
                }(kr, tr)) return !1;
              if (!Xb(kr, null == tr ? void 0 : tr.css_selector_allowlist)) return !1;
              if (Xb(kr, null !== (Cr = null == tr ? void 0 : tr.css_selector_ignorelist) && void 0 !== Cr ? Cr : hb)) return !1;
              try {
                const tr = QL.getComputedStyle(rr);
                if (tr && "pointer" === tr.getPropertyValue("cursor") && "click" === Lr.type) return !0
              } catch (rr) {}
              const Sr = rr.tagName.toLowerCase();
              switch (Sr) {
                case "html":
                  return !1;
                case "form":
                  return (sr || ["submit"]).indexOf(Lr.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (sr || ["change", "click"]).indexOf(Lr.type) >= 0;
                default:
                  return br ? (sr || ["click"]).indexOf(Lr.type) >= 0 : (sr || ["click"]).indexOf(Lr.type) >= 0 && (db.indexOf(Sr) > -1 || "true" === rr.getAttribute("contenteditable"))
              }
            }(pr, rr, br, Cr, Cr ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: sr.getCurrentUrl
              }
            })) {
            var kr;
            const {
              props: tr,
              explicitNoCapture: Kr,
              target: Cr
            } = function(rr, Lr) {
              let {
                e: tr,
                maskAllElementAttributes: pr,
                maskAllText: sr,
                elementAttributeIgnoreList: Kr,
                elementsChainAsString: Cr,
                disableCaptureUrlHashes: br
              } = Lr;
              var kr, Sr;
              if (!ib(rr)) return {
                props: {}
              };
              const Rr = [rr],
                Nr = new Set([rr]);
              let yr = rr;
              for (; yr.parentNode && !nb(yr, "body") && 1e3 > Rr.length;)
                if (Tb(yr.parentNode)) {
                  const rr = yr.parentNode.host;
                  if (Nr.has(rr)) break;
                  Nr.add(rr), Rr.push(rr), yr = rr
                } else {
                  if (!ib(yr.parentNode)) break;
                  if (Nr.has(yr.parentNode)) break;
                  Nr.add(yr.parentNode), Rr.push(yr.parentNode), yr = yr.parentNode
                } const qr = "click" === tr.type && "http://www.w3.org/2000/svg" === rr.namespaceURI ? Rr.findIndex((rr => nb(rr, "button") || nb(rr, "a"))) : -1;
              qr > 0 && (sr = sr || Rr.slice(0, qr + 1).some((rr => !bk(rr) || kk(rr))));
              const Br = [],
                ar = {};
              let er, Zr = !1,
                vr = !1;
              if (IC(Rr, (rr => {
                  const Lr = bk(rr);
                  if (nb(rr, "a") && !pr && !(null == Kr ? void 0 : Kr.includes("href"))) {
                    const tr = rr.getAttribute("href");
                    Zr = !!(Lr && tr && ek(tr)) && (br ? ys(tr) : tr)
                  }
                  yt(Pb(rr), "ph-no-capture") && (vr = !0), Br.push(function(rr, Lr, tr, pr) {
                    let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Kr = rr.tagName.toLowerCase(),
                      Cr = {
                        tag_name: Kr
                      };
                    db.indexOf(Kr) > -1 && !tr && (Cr.$el_text = "a" === Kr.toLowerCase() || "button" === Kr.toLowerCase() ? UN(1024, Zk(rr)) : UN(1024, Ob(rr)));
                    const br = Pb(rr);
                    Lr || (null == pr ? void 0 : pr.includes("class")) || 0 >= br.length || (Cr.classes = br.filter((function(rr) {
                      return "" !== rr
                    }))), IC(rr.attributes, (function(tr) {
                      var Kr;
                      if ((!kk(rr) || -1 !== ["name", "id", "class", "aria-label"].indexOf(tr.name)) && !(null == pr ? void 0 : pr.includes(tr.name)) && !Lr && ek(tr.value) && (!ft(Kr = tr.name) || "_ngcontent" !== Kr.substring(0, 10) && "_nghost" !== Kr.substring(0, 7))) {
                        let rr = tr.value;
                        "class" === tr.name && (rr = Jb(rr).join(" ")), Cr["attr__" + tr.name] = UN(1024, "href" === tr.name && sr ? ys(rr) : rr)
                      }
                    }));
                    let kr = 1,
                      Sr = 1,
                      Rr = rr;
                    for (; Rr = ry(Rr);) kr++, Rr.tagName === rr.tagName && Sr++;
                    return Cr.nth_child = kr, Cr.nth_of_type = Sr, Cr
                  }(rr, pr, sr, Kr, br)), IC(function(rr) {
                    if (!bk(rr)) return {};
                    const Lr = {};
                    return IC(rr.attributes, (function(rr) {
                      if (rr.name && 0 === rr.name.indexOf("data-ph-capture-attribute")) {
                        const tr = rr.name.replace("data-ph-capture-attribute-", ""),
                          pr = rr.value;
                        tr && pr && ek(pr) && (Lr[tr] = pr)
                      }
                    })), Lr
                  }(rr), ((rr, Lr) => {
                    ({}).hasOwnProperty.call(ar, Lr) || (ar[Lr] = rr)
                  }))
                })), vr) return {
                props: {},
                explicitNoCapture: vr
              };
              if (qr > 0 && (rr = Rr[qr], Br.splice(0, qr)), sr || (Br[0].$el_text = nb(rr, "a") || nb(rr, "button") ? Zk(rr) : Ob(rr)), Zr) {
                var wr, xr;
                Br[0].attr__href = Zr;
                const rr = null === (wr = dk(Zr)) || void 0 === wr ? void 0 : wr.host,
                  Lr = null == QL || null === (xr = QL.location) || void 0 === xr ? void 0 : xr.host;
                rr && Lr && rr !== Lr && (er = Zr)
              }
              return {
                props: XC((gr = tr.type, {
                  $event_type: gr,
                  $ce_version: 1
                }), Cr ? {} : {
                  $elements: Br
                }, {
                  $elements_chain: (jr = Br, xt(jr) ? function(rr) {
                    return rr.map((rr => {
                      var Lr, tr;
                      let pr = "";
                      if (rr.tag_name && (pr += rr.tag_name), rr.attr_class) {
                        rr.attr_class.sort();
                        for (const Lr of rr.attr_class) pr += `.${Lr.replace(/"/g,"")}`
                      }
                      const sr = xs(xs(xs(xs({}, rr.text ? {
                          text: rr.text
                        } : {}), {}, {
                          "nth-child": null !== (Lr = rr.nth_child) && void 0 !== Lr ? Lr : 0,
                          "nth-of-type": null !== (tr = rr.nth_of_type) && void 0 !== tr ? tr : 0
                        }, rr.href ? {
                          href: rr.href
                        } : {}), rr.attr_id ? {
                          attr_id: rr.attr_id
                        } : {}), rr.attributes),
                        Kr = {};
                      return MC(sr).sort(((rr, Lr) => {
                        let [tr] = rr, [pr] = Lr;
                        return function(rr, Lr) {
                          return Lr > rr ? -1 : rr > Lr ? 1 : 0
                        }(tr, pr)
                      })).forEach((rr => {
                        let [Lr, tr] = rr;
                        return Kr[wk(Lr.toString())] = wk(tr.toString())
                      })), pr += ":", pr += MC(Kr).map((rr => {
                        let [Lr, tr] = rr;
                        return `${Lr}="${tr}"`
                      })).join(""), pr
                    })).join(";")
                  }(function(rr) {
                    return rr.map((rr => {
                      var Lr, tr;
                      const pr = {
                        text: null === (Lr = rr.$el_text) || void 0 === Lr ? void 0 : Lr.slice(0, 400),
                        tag_name: rr.tag_name,
                        href: null === (tr = rr.attr__href) || void 0 === tr ? void 0 : tr.slice(0, 2048),
                        attr_class: xk(rr),
                        attr_id: rr.attr__id,
                        nth_child: rr.nth_child,
                        nth_of_type: rr.nth_of_type,
                        attributes: {}
                      };
                      return MC(rr).filter((rr => {
                        let [Lr] = rr;
                        return 0 === Lr.indexOf("attr__")
                      })).forEach((rr => {
                        let [Lr, tr] = rr;
                        return pr.attributes[Lr] = tr
                      })), pr
                    }))
                  }(jr)) : "")
                }, (null === (kr = Br[0]) || void 0 === kr ? void 0 : kr.$el_text) ? {
                  $el_text: null === (Sr = Br[0]) || void 0 === Sr ? void 0 : Sr.$el_text
                } : {}, er && "click" === tr.type ? {
                  $external_click_url: er
                } : {}, ar),
                target: rr
              };
              var jr, gr
            }(pr, {
              e: rr,
              maskAllElementAttributes: sr.maskAllElementAttributes,
              maskAllText: sr.maskAllText,
              elementAttributeIgnoreList: sr.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: sr.disableCaptureUrlHashes
            });
            if (Kr) return !1;
            const br = this.getElementSelectors(pr, Cr);
            if (br && br.length > 0 && (tr.$element_selectors = br), Lr === VN) {
              const Lr = rr.type || "clipboard";
              if ("paste" !== Lr) {
                var Sr, Rr;
                const rr = null == QL || null === (Sr = QL.getSelection()) || void 0 === Sr ? void 0 : Sr.toString(),
                  Lr = ob(rr);
                if (!Lr) return !1;
                tr.$selected_content = Lr, tr.$clipboard_text_length = null !== (Rr = null == rr ? void 0 : rr.length) && void 0 !== Rr ? Rr : 0
              }
              tr.$copy_type = Lr
            }
            return null === (kr = this._client) || void 0 === kr || kr.capture(Lr, tr), !0
          }
        }
        isBrowserSupported() {
          return jt(null == UL ? void 0 : UL.querySelectorAll)
        }
      },
      ty = class {
        constructor(rr) {
          this._instance = rr
        }
        refresh(rr) {
          const Lr = this._instance.config,
            tr = gt(Lr.autocapture) ? Lr.autocapture : void 0;
          rr.enabled = !!Lr.autocapture, rr.rageclick = Lr.rageclick, rr.maskAllElementAttributes = Lr.mask_all_element_attributes, rr.maskAllText = Lr.mask_all_text, rr.disableCaptureUrlHashes = Lr.disable_capture_url_hashes, rr.getCurrentUrl = Lr.get_current_url, rr.remoteRequestsDisabled = this._instance._shouldDisableFlags(), rr.url_allowlist = null == tr ? void 0 : tr.url_allowlist, rr.url_ignorelist = null == tr ? void 0 : tr.url_ignorelist, rr.dom_event_allowlist = null == tr ? void 0 : tr.dom_event_allowlist, rr.element_allowlist = null == tr ? void 0 : tr.element_allowlist, rr.css_selector_allowlist = null == tr ? void 0 : tr.css_selector_allowlist, rr.css_selector_ignorelist = null == tr ? void 0 : tr.css_selector_ignorelist, rr.element_attribute_ignorelist = null == tr ? void 0 : tr.element_attribute_ignorelist, rr.capture_copied_text = null == tr ? void 0 : tr.capture_copied_text
        }
      };
    const py = AC("[ExceptionAutocapture]"),
      sy = () => {},
      Ky = rr => {
        var Lr;
        if (jt(rr)) return null !== (Lr = rr.__posthog_layer__) && void 0 !== Lr ? Lr : rr.__rrweb_layer__
      };

    function Cy(rr, Lr, tr) {
      try {
        if (!(Lr in rr)) return sy;
        const pr = {
            next: rr[Lr]
          },
          sr = tr((function() {
            for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
            return pr.next.apply(this, Lr)
          }));
        return jt(sr) && (sr.prototype = sr.prototype || {}, Object.defineProperties(sr, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: pr
          }
        })), rr[Lr] = sr, () => {
          if (rr[Lr] === sr) return void(rr[Lr] = pr.next);
          let tr = rr[Lr],
            Kr = Ky(tr);
          for (; Kr;) {
            if (Kr.next === sr) return void(Kr.next = pr.next);
            tr = Kr.next, Kr = Ky(tr)
          }
        }
      } catch (rr) {
        return sy
      }
    }
    const by = AC("[TracingHeaders]"),
      ky = AC("[Web Vitals]"),
      Sy = 9e5,
      Ry = ["CLS", "FCP", "INP", "LCP"],
      Ny = ["INP", "LCP"],
      yy = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      qy = "disabled",
      By = "lazy_loading",
      ay = AC("[SessionRecording]"),
      ey = [YL, FL, iL, nL, DL, TL, JL, WL, PL],
      Zy = AC("[Heatmaps]");

    function vy(rr) {
      return gt(rr) && "clientX" in rr && "clientY" in rr && Yt(rr.clientX) && Yt(rr.clientY)
    }
    const wy = AC("[Product Tours]"),
      xy = rr => {
        var Lr;
        return !rr.config.disable_product_tours && !!(null === (Lr = rr.persistence) || void 0 === Lr ? void 0 : Lr.get_property(Ar))
      },
      jy = ["$set_once", "$set"],
      gy = AC("[SiteApps]"),
      cy = "Error while initializing PostHog app with config id ",
      ly = (rr, Lr) => (null == rr ? void 0 : rr.then) ? rr.then(Lr) : Lr(rr),
      fy = "SDK is not enabled or survey functionality is not yet loaded",
      uy = "Disabled. Not loading surveys.";
    var Hy = class {
      constructor(rr, Lr) {
        this._configSource = rr, this._initialClientState = Lr, this.name = lN, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = rr => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!rr.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), BN.warn("Remote config unavailable. Not loading surveys.");
          const Lr = rr.config.surveys;
          if (Et(Lr)) return BN.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = it(Lr) ? Lr : Lr.length > 0, BN.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = rr => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Lr => this._notifyActiveMatchingSurveyCallback(Lr, rr)))
        }
      }
      setup(rr) {
        if (!this._disposed) return this._initializingClient = rr, ly(rr.kv.initialize(), (() => {
          if (this._initializingClient !== rr || this._disposed) return;
          this._initializingClient = void 0, this._client = rr;
          const Lr = rr.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Lr.dispose() : (this._remoteConfigSubscription = Lr, this.loadIfEnabled())
        }))
      }
      dispose() {
        var rr, Lr, tr, pr, sr;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (rr = this._remoteConfigSubscription) || void 0 === rr || rr.dispose(), this._remoteConfigSubscription = void 0, null === (Lr = this._surveyEventReceiver) || void 0 === Lr || Lr.dispose(), this._surveyEventReceiver = null, null === (tr = this._surveyManager) || void 0 === tr || null === (pr = tr.dispose) || void 0 === pr || pr.call(tr), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((rr => {
          rr.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (sr = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === sr || sr.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((rr => clearTimeout(rr))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var rr, Lr;
        null === (rr = this._surveyManager) || void 0 === rr || null === (Lr = rr.clearInMemoryInProgressSurveyState) || void 0 === Lr || Lr.call(rr);
        try {
          var tr;
          null === (tr = this._surveyEventReceiver) || void 0 === tr || tr.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const rr = [];
          for (let Lr = 0; Lr < localStorage.length; Lr++) {
            const tr = localStorage.key(Lr);
            ((null == tr ? void 0 : tr.startsWith("seenSurvey_")) || (null == tr ? void 0 : tr.startsWith("inProgressSurvey_"))) && rr.push(tr)
          }
          rr.forEach((rr => localStorage.removeItem(rr)))
        } catch (rr) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const rr = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void BN.info("Already initializing surveys, skipping...");
        if (rr.disableSurveys) return void BN.info(uy);
        if (rr.cookielessMode && this._configSource.isOptedOut()) return void BN.info("Not loading surveys in cookieless mode without consent.");
        const Lr = this._configSource.getExtensions();
        if (!Lr) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (lt(this._isSurveysEnabled) && !rr.advancedEnableSurveys) return;
        const tr = this._isSurveysEnabled || rr.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const rr = Lr.generateSurveys;
          if (rr) return this._completeSurveyInitialization(rr, tr), void(this._isInitializingSurveys = !1);
          const pr = Lr.loadExternalDependency;
          if (!pr) return this._handleSurveyLoadError(OL), void(this._isInitializingSurveys = !1);
          pr((rr => {
            try {
              if (this._disposed) return;
              const Lr = this._configSource.getExtensions();
              rr || !(null == Lr ? void 0 : Lr.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", rr) : this._completeSurveyInitialization(Lr.generateSurveys, tr)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (rr) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", rr), rr
        }
      }
      _completeSurveyInitialization(rr, Lr) {
        var tr, pr;
        if (this._disposed) return;
        this._surveyManager = rr(Lr), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const sr = null === (tr = null !== (pr = this._client) && void 0 !== pr ? pr : this._initialClientState) || void 0 === tr ? void 0 : tr.kv.get(CL);
        sr && this._registerEventOrActionBasedSurveys(sr), BN.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(rr, Lr) {
        this._surveyInitializationFailed = !0, BN.error(rr, Lr), this._notifyActiveMatchingSurveyCallbacks({
          isLoaded: !1,
          error: rr
        }), this._notifySurveyCallbacks({
          isLoaded: !1,
          error: rr
        })
      }
      onSurveysLoaded(rr) {
        return this._surveyCallbacks.push(rr), this._surveyManager && this._notifySurveyCallbacks({
          isLoaded: !0
        }), () => {
          this._surveyCallbacks = this._surveyCallbacks.filter((Lr => Lr !== rr))
        }
      }
      getSurveys(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var tr;
        const pr = null !== (tr = this._client) && void 0 !== tr ? tr : this._initialClientState;
        if (!pr || this._disposed) return;
        if (this._config.disableSurveys) return BN.info(uy), rr([]);
        const sr = pr.kv.get(CL);
        if (sr && !Lr) return rr(sr, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Lr => {
          let {
            surveys: tr,
            context: pr
          } = Lr;
          this._disposed || rr(tr, pr)
        })).catch((rr => BN.error("Error in survey callback", rr)));
        const Kr = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: pr.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((rr => {
          try {
            return this._handleSurveyResponse(pr, rr)
          } catch (rr) {
            return BN.error("Error processing surveys response", rr), this._handleSurveyResponse(pr, {
              statusCode: 0,
              error: rr
            })
          }
        }), (rr => this._handleSurveyResponse(pr, {
          statusCode: 0,
          error: rr
        })));
        this._getSurveysInFlightPromise = Kr;
        const Cr = () => {
          this._getSurveysInFlightPromise === Kr && (this._getSurveysInFlightPromise = null)
        };
        Kr.then((Lr => {
          Cr(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Lr.context), rr(Lr.surveys, Lr.context))
        }), Cr).catch((rr => BN.error("Error in survey callback", rr)))
      }
      _sendSurveysRequest(rr, Lr) {
        const tr = this._client;
        return tr ? tr.sendRequest(rr, Lr) : new Promise((rr => rr({
          statusCode: 0,
          error: new Error(fy)
        })))
      }
      _handleSurveyResponse(rr, Lr) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: fy
          }
        };
        const tr = Lr.statusCode;
        if (200 !== tr || !Lr.json) {
          const rr = `Surveys API could not be loaded, status: ${tr}`;
          return 0 !== tr ? BN.error(rr) : Lr.error || BN.warn(rr), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: rr
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const pr = Lr.json.surveys || [];
        return rr.kv.set({
          [CL]: pr,
          [bL]: Date.now()
        }), this._registerEventOrActionBasedSurveys(pr), {
          surveys: pr,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(rr) {
        var Lr;
        const tr = rr.filter((rr => function(rr) {
          return !(!rr.start_date || rr.end_date)
        }(rr) && (pN(rr) || function(rr) {
          var Lr;
          return !!(null === (Lr = rr.conditions) || void 0 === Lr || null === (Lr = Lr.actions) || void 0 === Lr || null === (Lr = Lr.values) || void 0 === Lr ? void 0 : Lr.length)
        }(rr))));
        null === (Lr = this._surveyEventReceiver) || void 0 === Lr || Lr.replace(tr)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var rr, Lr;
        const tr = null === (rr = null !== (Lr = this._client) && void 0 !== Lr ? Lr : this._initialClientState) || void 0 === rr ? void 0 : rr.kv.get(bL);
        return Yt(tr) && Date.now() - tr > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Yt(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(rr, Lr) {
        var tr;
        const pr = {
          id: rr,
          current_iteration: null !== (tr = null == Lr ? void 0 : Lr.iteration) && void 0 !== tr ? tr : null
        };
        aN(pr);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (rr) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(rr) {
        for (const Lr of this._surveyCallbacks) try {
          if (!rr.isLoaded) return Lr([], rr);
          this.getSurveys(Lr)
        } catch (rr) {
          BN.error("Error in survey callback", rr)
        }
      }
      getActiveMatchingSurveys(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!Et(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(rr, Lr);
        BN.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(rr) {
        var Lr, tr;
        if (this._disposed) return () => {};
        const pr = {
          callback: rr,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(pr), this._startActiveMatchingSurveyConditions();
        const sr = null === (Lr = null !== (tr = this._client) && void 0 !== tr ? tr : this._initialClientState) || void 0 === Lr ? void 0 : Lr.kv.get(CL);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !sr && !Et(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(pr, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(pr), () => {
          var rr;
          pr.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((rr => rr !== pr)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (rr = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === rr || rr.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var rr, Lr, tr;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (rr = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== rr || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Lr = (tr = this._configSource).onMatchingConditionsChanged) || void 0 === Lr ? void 0 : Lr.call(tr, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(rr, Lr) {
        if (this._disposed || !rr.active) return;
        const tr = ++rr.revision,
          pr = pr => {
            if (!this._disposed && rr.active && tr === rr.revision) try {
              const tr = null != Lr ? Lr : {
                  isLoaded: !0
                },
                sr = JSON.stringify([pr, tr]);
              if (sr === rr.lastResult) return;
              rr.lastResult = sr, rr.callback(pr, tr)
            } catch (rr) {
              BN.error("Error in active matching surveys callback", rr)
            }
          };
        try {
          Lr && !Lr.isLoaded ? pr([]) : this.getActiveMatchingSurveys(pr)
        } catch (rr) {
          BN.error("Error in active matching surveys callback", rr)
        }
      }
      _getSurveyById(rr) {
        let Lr = null;
        return this.getSurveys((tr => {
          var pr;
          Lr = null !== (pr = tr.find((Lr => Lr.id === rr))) && void 0 !== pr ? pr : null
        })), Lr
      }
      _checkSurveyEligibility(rr) {
        if (Et(this._surveyManager)) return {
          eligible: !1,
          reason: fy
        };
        const Lr = "string" == typeof rr ? this._getSurveyById(rr) : rr;
        return Lr ? this._surveyManager.checkSurveyEligibility(Lr) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(rr) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (Et(this._surveyManager)) return {
          eligible: !1,
          reason: fy
        };
        const Lr = "string" == typeof rr ? this._getSurveyById(rr) : rr;
        return Lr ? this._surveyManager.checkSurveyRenderability(Lr) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(rr) {
        if (Et(this._surveyManager)) return BN.warn("init was not called"), {
          visible: !1,
          disabledReason: fy
        };
        const Lr = this._checkSurveyRenderability(rr);
        return {
          visible: Lr.eligible,
          disabledReason: Lr.reason
        }
      }
      canRenderSurveyAsync(rr, Lr) {
        return Et(this._surveyManager) ? (BN.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: fy
        })) : new Promise((tr => {
          this.getSurveys((Lr => {
            var pr;
            const sr = null !== (pr = Lr.find((Lr => Lr.id === rr))) && void 0 !== pr ? pr : null;
            if (sr) {
              const rr = this._checkSurveyRenderability(sr);
              tr({
                visible: rr.eligible,
                disabledReason: rr.reason
              })
            } else tr({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Lr)
        }))
      }
      renderSurvey(rr, Lr, tr) {
        var pr;
        if (!this._configSource.isCapturing()) return;
        if (Et(this._surveyManager)) return void BN.warn("init was not called");
        const sr = "string" == typeof rr ? this._getSurveyById(rr) : rr;
        if (!(null == sr ? void 0 : sr.id)) return void BN.warn("Survey not found");
        if (!eN.includes(sr.type)) return void BN.warn(`Surveys of type ${sr.type} cannot be rendered in the app`);
        const Kr = null == UL ? void 0 : UL.querySelector(Lr);
        if (Kr) {
          if (null === (pr = sr.appearance) || void 0 === pr ? void 0 : pr.surveyPopupDelaySeconds) {
            BN.info(`Rendering survey ${sr.id} with delay of ${sr.appearance.surveyPopupDelaySeconds} seconds`);
            const rr = setTimeout((() => {
              var Lr, pr;
              this._renderTimeouts.delete(rr), !this._disposed && this._configSource.isCapturing() && (BN.info(`Rendering survey ${sr.id} with delay of ${null===(Lr=sr.appearance)||void 0===Lr?void 0:Lr.surveyPopupDelaySeconds} seconds`), null === (pr = this._surveyManager) || void 0 === pr || pr.renderSurvey(sr, Kr, tr), BN.info(`Survey ${sr.id} rendered`))
            }), 1e3 * sr.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(rr)
          }
          this._surveyManager.renderSurvey(sr, Kr, tr)
        } else BN.warn("Survey element not found")
      }
      displaySurvey(rr, Lr) {
        var tr;
        if (!this._configSource.isCapturing()) return;
        if (Et(this._surveyManager)) return void BN.warn("init was not called");
        const pr = this._getSurveyById(rr);
        if (!pr) return void BN.warn("Survey not found");
        let sr = pr;
        if ((null === (tr = pr.appearance) || void 0 === tr ? void 0 : tr.surveyPopupDelaySeconds) && Lr.ignoreDelay && (sr = xs(xs({}, pr), {}, {
            appearance: xs(xs({}, pr.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Lr.displayType !== nS && Lr.initialResponses && BN.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Lr.ignoreConditions) {
          const rr = this._checkSurveyEligibility(pr);
          if (!rr.eligible) return void BN.warn("Survey is not eligible to be displayed: ", rr.reason)
        }
        Lr.displayType !== DS ? this._surveyManager.handlePopoverSurvey(sr, Lr) : this.renderSurvey(sr, Lr.selector, Lr.properties)
      }
      cancelPendingSurvey(rr) {
        Et(this._surveyManager) ? BN.warn("init was not called") : this._surveyManager.cancelSurvey(rr)
      }
      handlePageUnload() {
        var rr, Lr;
        null === (rr = this._surveyManager) || void 0 === rr || null === (Lr = rr.handlePageUnload) || void 0 === Lr || Lr.call(rr)
      }
    };

    function Ey(rr, Lr, tr) {
      if (Et(rr)) return !1;
      switch (tr) {
        case "exact":
          return rr === Lr;
        case "contains": {
          const tr = Lr.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(tr, "i").test(rr)
        }
        case "regex":
          try {
            return new RegExp(Lr).test(rr)
          } catch (rr) {
            return !1
          }
        default:
          return !1
      }
    }
    var Yy = class {
        constructor(rr) {
          this._instance = rr, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new QR, this._checkStep = (rr, Lr) => this._checkStepEvent(rr, Lr) && this._checkStepUrl(rr, Lr) && this._checkStepElement(rr, Lr) && this._checkStepProperties(rr, Lr), this._checkStepEvent = (rr, Lr) => !(null == Lr ? void 0 : Lr.event) || (null == rr ? void 0 : rr.event) === (null == Lr ? void 0 : Lr.event)
        }
        init() {
          var rr, Lr;
          lt(null === (rr = this._instance) || void 0 === rr ? void 0 : rr._addCaptureHook) || (this._captureHookUnsubscribe = null === (Lr = this._instance) || void 0 === Lr ? void 0 : Lr._addCaptureHook(((rr, Lr) => {
            this.on(rr, Lr)
          })))
        }
        dispose() {
          var rr, Lr;
          null === (rr = this._captureHookUnsubscribe) || void 0 === rr || rr.call(this), this._captureHookUnsubscribe = void 0, null === (Lr = this._instance) || void 0 === Lr || null === (Lr = Lr.autocapture) || void 0 === Lr || Lr.setElementSelectors(new Set, this), this._debugEventEmitter = new QR
        }
        register(rr) {
          var Lr, tr;
          if (!lt(null === (Lr = this._instance) || void 0 === Lr ? void 0 : Lr._addCaptureHook) && (rr.forEach((rr => {
              var Lr;
              this._actionRegistry.add(rr), null === (Lr = rr.steps) || void 0 === Lr || Lr.forEach((rr => {
                this._actionEvents.add((null == rr ? void 0 : rr.event) || "")
              }))
            })), null === (tr = this._instance) || void 0 === tr ? void 0 : tr.autocapture)) {
            const rr = new Set;
            this._actionRegistry.forEach((Lr => {
              var tr;
              null === (tr = Lr.steps) || void 0 === tr || tr.forEach((Lr => {
                (null == Lr ? void 0 : Lr.selector) && rr.add(Lr.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(rr, this)
          }
        }
        replace(rr) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(rr)
        }
        on(rr, Lr) {
          null != Lr && 0 != rr.length && (this._actionEvents.has(rr) || this._actionEvents.has(Lr.event)) && this._actionRegistry.forEach((rr => {
            this._checkAction(Lr, rr) && this._debugEventEmitter.emit("actionCaptured", rr.name)
          }))
        }
        _addActionHook(rr) {
          this.onAction("actionCaptured", (Lr => rr(Lr)))
        }
        _checkAction(rr, Lr) {
          if (null == (null == Lr ? void 0 : Lr.steps)) return !1;
          for (const tr of Lr.steps)
            if (this._checkStep(rr, tr)) return !0;
          return !1
        }
        onAction(rr, Lr) {
          return this._debugEventEmitter.on(rr, Lr)
        }
        _checkStepUrl(rr, Lr) {
          if (null == Lr ? void 0 : Lr.url) {
            var tr;
            const pr = null == rr || null === (tr = rr.properties) || void 0 === tr ? void 0 : tr.$current_url;
            if (!pr || "string" != typeof pr) return !1;
            if (!Ey(pr, Lr.url, Lr.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(rr, Lr) {
          return !!this._checkStepHref(rr, Lr) && !!this._checkStepText(rr, Lr) && !!this._checkStepSelector(rr, Lr)
        }
        _checkStepHref(rr, Lr) {
          var tr;
          if (!(null == Lr ? void 0 : Lr.href)) return !0;
          const pr = this._getElementsList(rr);
          if (pr.length > 0) return pr.some((rr => Ey(rr.href, Lr.href, Lr.href_matching || "exact")));
          const sr = (null == rr || null === (tr = rr.properties) || void 0 === tr ? void 0 : tr.$elements_chain) || "";
          return !!sr && Ey(function(rr) {
            const Lr = rr.match(/(?::|")href="(.*?)"/);
            return Lr ? Lr[1] : ""
          }(sr), Lr.href, Lr.href_matching || "exact")
        }
        _checkStepText(rr, Lr) {
          var tr;
          if (!(null == Lr ? void 0 : Lr.text)) return !0;
          const pr = this._getElementsList(rr);
          if (pr.length > 0) return pr.some((rr => Ey(rr.text, Lr.text, Lr.text_matching || "exact") || Ey(rr.$el_text, Lr.text, Lr.text_matching || "exact")));
          const sr = (null == rr || null === (tr = rr.properties) || void 0 === tr ? void 0 : tr.$elements_chain) || "";
          return !!sr && (Kr = function(rr) {
            const Lr = [],
              tr = /(?::|")text="(.*?)"/g;
            let pr;
            for (; !Et(pr = tr.exec(rr));) Lr.includes(pr[1]) || Lr.push(pr[1]);
            return Lr
          }(sr), Cr = Lr.text, br = Lr.text_matching || "exact", Kr.some((rr => Ey(rr, Cr, br))));
          var Kr, Cr, br
        }
        _checkStepSelector(rr, Lr) {
          var tr, pr;
          if (!(null == Lr ? void 0 : Lr.selector)) return !0;
          const sr = null == rr || null === (tr = rr.properties) || void 0 === tr ? void 0 : tr.$element_selectors;
          if (null == sr ? void 0 : sr.includes(Lr.selector)) return !0;
          const Kr = (null == rr || null === (pr = rr.properties) || void 0 === pr ? void 0 : pr.$elements_chain) || "";
          if (Lr.selector_regex && Kr) try {
            return new RegExp(Lr.selector_regex).test(Kr)
          } catch (rr) {
            return !1
          }
          return !1
        }
        _getElementsList(rr) {
          var Lr;
          return null == (null == rr || null === (Lr = rr.properties) || void 0 === Lr ? void 0 : Lr.$elements) ? [] : null == rr ? void 0 : rr.properties.$elements
        }
        _checkStepProperties(rr, Lr) {
          return !(null == Lr ? void 0 : Lr.properties) || 0 === Lr.properties.length || bN(Lr.properties.reduce(((rr, Lr) => {
            const tr = xt(Lr.value) ? Lr.value.map(String) : null != Lr.value ? [String(Lr.value)] : [];
            return rr[Lr.key] = {
              values: tr,
              operator: Lr.operator || "exact"
            }, rr
          }), {}), null == rr ? void 0 : rr.properties)
        }
      },
      Fy = class {
        constructor(rr, Lr) {
          var tr, pr;
          this._pendingActivatedItems = [], this._instance = rr, this._onActivationChanged = Lr, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (tr = this._instance) || void 0 === tr || null === (pr = tr.onSessionId) || void 0 === pr ? void 0 : pr.call(tr, (rr => this._onSessionIdChanged(rr)))
        }
        _shouldPersistArmedActivation(rr) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(rr) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(rr, Lr) {
          return !!rr && bN(rr.propertyFilters, null == Lr ? void 0 : Lr.properties)
        }
        _buildEventToItemMap(rr, Lr) {
          const tr = new Map;
          return rr.forEach((rr => {
            var pr;
            null === (pr = rr.conditions) || void 0 === pr || null === (pr = pr[Lr]) || void 0 === pr || null === (pr = pr.values) || void 0 === pr || pr.forEach((Lr => {
              if (null == Lr ? void 0 : Lr.name) {
                const pr = tr.get(Lr.name) || [];
                pr.push(rr.id), tr.set(Lr.name, pr)
              }
            }))
          })), tr
        }
        _getMatchingItems(rr, Lr, tr) {
          const pr = (tr === jS ? this._eventToItems : this._cancelEventToItems).get(rr);
          let sr = [];
          return this._getItems((rr => {
            sr = rr.filter((rr => null == pr ? void 0 : pr.includes(rr.id)))
          })), sr.filter((pr => {
            var sr;
            const Kr = null === (sr = pr.conditions) || void 0 === sr || null === (sr = sr[tr]) || void 0 === sr || null === (sr = sr.values) || void 0 === sr ? void 0 : sr.find((Lr => Lr.name === rr));
            return this._doesEventMatchFilter(Kr, Lr)
          }))
        }
        register(rr) {
          this._register(rr, !1)
        }
        replace(rr) {
          this._register(rr, !0)
        }
        _register(rr, Lr) {
          var tr;
          lt(null === (tr = this._instance) || void 0 === tr ? void 0 : tr._addCaptureHook) || (this._setupEventBasedItems(rr, Lr), this._setupActionBasedItems(rr, Lr))
        }
        _setupActionBasedItems(rr, Lr) {
          const tr = rr.filter((rr => {
            var Lr;
            return null === (Lr = rr.conditions) || void 0 === Lr || null === (Lr = Lr.actions) || void 0 === Lr || null === (Lr = Lr.values) || void 0 === Lr ? void 0 : Lr.length
          }));
          var pr;
          if (Lr && this._actionToItems.clear(), 0 === tr.length) return void(Lr && (null === (pr = this._actionMatcher) || void 0 === pr || pr.replace([])));
          this._actionMatcher || (this._actionMatcher = new Yy(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((rr => this.onAction(rr))));
          const sr = [];
          tr.forEach((rr => {
            var Lr;
            null === (Lr = rr.conditions) || void 0 === Lr || null === (Lr = Lr.actions) || void 0 === Lr || Lr.values.forEach((Lr => {
              if (sr.push(Lr), Lr.name) {
                var tr;
                const pr = null !== (tr = this._actionToItems.get(Lr.name)) && void 0 !== tr ? tr : [];
                pr.includes(rr.id) || pr.push(rr.id), this._actionToItems.set(Lr.name, pr)
              }
            }))
          })), Lr ? this._actionMatcher.replace(sr) : this._actionMatcher.register(sr)
        }
        _mergeItemMaps(rr, Lr) {
          Lr.forEach(((Lr, tr) => {
            var pr;
            const sr = null !== (pr = rr.get(tr)) && void 0 !== pr ? pr : [];
            Lr.forEach((rr => {
              sr.includes(rr) || sr.push(rr)
            })), rr.set(tr, sr)
          }))
        }
        _setupEventBasedItems(rr, Lr) {
          var tr, pr;
          const sr = rr.filter((rr => {
              var Lr, tr;
              return (null === (Lr = rr.conditions) || void 0 === Lr ? void 0 : Lr.events) && (null === (tr = rr.conditions) || void 0 === tr || null === (tr = tr.events) || void 0 === tr || null === (tr = tr.values) || void 0 === tr ? void 0 : tr.length) > 0
            })),
            Kr = rr.filter((rr => {
              var Lr, tr;
              return (null === (Lr = rr.conditions) || void 0 === Lr ? void 0 : Lr.cancelEvents) && (null === (tr = rr.conditions) || void 0 === tr || null === (tr = tr.cancelEvents) || void 0 === tr || null === (tr = tr.values) || void 0 === tr ? void 0 : tr.length) > 0
            })),
            Cr = this._buildEventToItemMap(rr, jS),
            br = this._buildEventToItemMap(rr, gS);
          Lr ? (this._eventToItems = Cr, this._cancelEventToItems = br) : (this._mergeItemMaps(this._eventToItems, Cr), this._mergeItemMaps(this._cancelEventToItems, br)), (0 !== sr.length || 0 !== Kr.length || rr.some((rr => {
            var Lr;
            return null === (Lr = rr.conditions) || void 0 === Lr || null === (Lr = Lr.actions) || void 0 === Lr || null === (Lr = Lr.values) || void 0 === Lr ? void 0 : Lr.length
          }))) && (null !== (tr = this._captureHookUnsubscribe) && void 0 !== tr || (this._captureHookUnsubscribe = null === (pr = this._instance) || void 0 === pr ? void 0 : pr._addCaptureHook(((rr, Lr) => {
            this.onEvent(rr, Lr)
          }))))
        }
        onEvent(rr, Lr) {
          var tr, pr;
          const sr = this._getLogger(),
            Kr = (null == Lr || null === (tr = Lr.properties) || void 0 === tr ? void 0 : tr.$survey_id) || (null == Lr || null === (pr = Lr.properties) || void 0 === pr ? void 0 : pr.$product_tour_id);
          if (Kr && this.getActivatedIds().includes(Kr)) {
            const tr = this._activationOutcome(rr, Kr, Lr);
            if ("consume" === tr) return sr.info("event consumed activated item, removing it", {
              event: rr,
              itemId: Kr
            }), void this._deactivateItems([Kr]);
            if ("persist" === tr) return sr.info("shown item promoted to persisted activation", {
              event: rr,
              itemId: Kr
            }), this._persistActivation(Kr), void this._clearActivationTimestamps([Kr])
          }
          if (this._cancelEventToItems.has(rr)) {
            const tr = this._getMatchingItems(rr, Lr, gS);
            tr.length > 0 && (sr.info("cancel event matched, cancelling items", {
              event: rr,
              itemsToCancel: tr.map((rr => rr.id))
            }), this._deactivateItems(tr.map((rr => rr.id))), tr.forEach((rr => this._cancelPendingItem(rr.id))))
          }
          if (!this._eventToItems.has(rr)) return;
          sr.info("event name matched", {
            event: rr,
            eventPayload: Lr,
            items: this._eventToItems.get(rr)
          });
          const Cr = this._getMatchingItems(rr, Lr, jS);
          this._activateItems(Cr.map((rr => rr.id)))
        }
        onAction(rr) {
          this._actionToItems.has(rr) && this._activateItems(this._actionToItems.get(rr) || [])
        }
        _activateItems(rr) {
          var Lr, tr;
          if (0 === rr.length) return;
          const pr = !!(null === (Lr = this._instance) || void 0 === Lr || null === (tr = Lr.get_session_id) || void 0 === tr ? void 0 : tr.call(Lr)),
            sr = [];
          for (const Kr of rr) pr && this._shouldPersistArmedActivation(Kr) ? this._persistActivation(Kr) && this._recordActivationTimestamp(Kr) : sr.push(Kr);
          sr.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...sr])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(rr) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Lr => Lr !== rr));
          const Lr = this._getPersistedActivatedIds();
          return !Lr.includes(rr) && (this._setActivatedItems([...Lr, rr]), this._stampActivationSession(), !0)
        }
        _deactivateItems(rr) {
          const Lr = new Set(rr);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((rr => !Lr.has(rr)));
          const tr = this._getRawPersistedActivatedIds(),
            pr = tr.filter((rr => !Lr.has(rr)));
          pr.length !== tr.length && (this._setActivatedItems(pr), 0 === pr.length && this._clearActivationSession()), this._clearActivationTimestamps(rr), this._notifyActivationChanged()
        }
        _notifyActivationChanged() {
          try {
            var rr;
            null === (rr = this._onActivationChanged) || void 0 === rr || rr.call(this)
          } catch (rr) {
            this._getLogger().error("Error while handling activated items change", rr)
          }
        }
        _getRawActivationTimestamps() {
          var rr;
          const Lr = this._getActivationTimestampsKey();
          if (!Lr) return {};
          const tr = null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr ? void 0 : rr.props[Lr];
          return tr && "object" == typeof tr ? tr : {}
        }
        _recordActivationTimestamp(rr) {
          if (!this._getActivationTimestampsKey()) return;
          const Lr = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(xs(xs({}, Lr), {}, {
            [rr]: Date.now()
          }))
        }
        _clearActivationTimestamps(rr) {
          if (!this._getActivationTimestampsKey()) return;
          const Lr = this._getRawActivationTimestamps(),
            tr = {};
          let pr = !1;
          for (const [sr, Kr] of Object.entries(Lr)) rr.includes(sr) ? pr = !0 : tr[sr] = Kr;
          pr && (ct(tr) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(tr))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(rr) {
          if (!this._getPersistedActivatedIds().includes(rr)) return;
          const Lr = this._getRawActivationTimestamps()[rr];
          return Yt(Lr) ? Lr : void 0
        }
        _getRawPersistedActivatedIds() {
          var rr;
          const Lr = this._getActivatedKey();
          return (null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr ? void 0 : rr.props[Lr]) || []
        }
        _getPersistedActivatedIds() {
          var rr, Lr, tr;
          const pr = this._getRawPersistedActivatedIds();
          if (0 === pr.length) return [];
          const sr = null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr ? void 0 : rr.props[this._getActivatedSessionKey()],
            Kr = null === (Lr = this._instance) || void 0 === Lr || null === (tr = Lr.get_session_id) || void 0 === tr ? void 0 : tr.call(Lr);
          return Kr && sr === Kr ? pr : []
        }
        _stampActivationSession() {
          var rr, Lr;
          const tr = null === (rr = this._instance) || void 0 === rr || null === (Lr = rr.get_session_id) || void 0 === Lr ? void 0 : Lr.call(rr);
          tr && this._setActivatedSession(tr)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(rr) {
          var Lr;
          const tr = null === (Lr = this._instance) || void 0 === Lr || null === (Lr = Lr.persistence) || void 0 === Lr ? void 0 : Lr.props[this._getActivatedSessionKey()];
          if (tr && tr !== rr) {
            const rr = this._getRawPersistedActivatedIds(),
              Lr = this._getRawActivationTimestamps();
            rr.length > 0 && (this._setActivatedItems([]), rr.filter((rr => Yt(Lr[rr]))).forEach((rr => this._cancelPendingItem(rr)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), rr.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((rr => !this._isItemPermanentlyIneligible(rr)))
        }
        dispose() {
          var rr, Lr, tr;
          null === (rr = this._sessionIdUnsubscribe) || void 0 === rr || rr.call(this), this._sessionIdUnsubscribe = void 0, null === (Lr = this._captureHookUnsubscribe) || void 0 === Lr || Lr.call(this), this._captureHookUnsubscribe = void 0, null === (tr = this._actionMatcher) || void 0 === tr || tr.dispose(), this._actionMatcher = void 0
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
      iy = class extends Fy {
        constructor(rr, Lr) {
          super(rr, Lr)
        }
        _getActivatedKey() {
          return kL
        }
        _getActivatedSessionKey() {
          return SL
        }
        _getActivationTimestampsKey() {
          return RL
        }
        _writeActivationTimestamps(rr) {
          var Lr;
          null === (Lr = this._instance) || void 0 === Lr || null === (Lr = Lr.persistence) || void 0 === Lr || Lr.register({
            $surveys_activated_timestamps: rr
          })
        }
        _clearActivationTimestampsStore() {
          var rr;
          null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr || rr.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(rr) {
          var Lr;
          let tr;
          this._getItems((Lr => {
            tr = Lr.find((Lr => Lr.id === rr))
          }));
          const pr = null == tr || null === (Lr = tr.appearance) || void 0 === Lr ? void 0 : Lr.surveyPopupDelaySeconds;
          return Yt(pr) && pr > 0
        }
        _getShownEventName() {
          return uS
        }
        _getItems(rr) {
          var Lr;
          null === (Lr = this._instance) || void 0 === Lr || Lr.getSurveys(rr)
        }
        _cancelPendingItem(rr) {
          var Lr;
          null === (Lr = this._instance) || void 0 === Lr || Lr.cancelPendingSurvey(rr)
        }
        _getLogger() {
          return BN
        }
        _setActivatedItems(rr) {
          var Lr;
          null === (Lr = this._instance) || void 0 === Lr || null === (Lr = Lr.persistence) || void 0 === Lr || Lr.register({
            $surveys_activated: rr
          })
        }
        _setActivatedSession(rr) {
          var Lr;
          null === (Lr = this._instance) || void 0 === Lr || null === (Lr = Lr.persistence) || void 0 === Lr || Lr.register({
            $surveys_activated_session: rr
          })
        }
        _clearActivatedSession() {
          var rr;
          null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr || rr.unregister("$surveys_activated_session")
        }
        _isItemPermanentlyIneligible() {
          return !1
        }
        _activationOutcome(rr, Lr, tr) {
          var pr;
          if (rr === ES && !1 === (null == tr || null === (pr = tr.properties) || void 0 === pr ? void 0 : pr.$survey_completed)) return "ignore";
          let sr;
          return this._getItems((rr => {
            sr = rr.find((rr => rr.id === Lr))
          })), !sr || function(rr) {
            var Lr;
            return pN(rr) && !!(null === (Lr = rr.conditions) || void 0 === Lr || null === (Lr = Lr.events) || void 0 === Lr ? void 0 : Lr.repeatedActivation) || "always" === rr.schedule
          }(sr) ? rr === uS ? "consume" : "ignore" : rr === uS ? "persist" : rr === HS || rr === ES ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      ny = class {
        constructor(rr) {
          this._instance = rr
        }
        initialize() {}
        get(rr) {
          if ("string" == typeof rr) return this._instance.get_property(rr);
          const Lr = {};
          for (const tr of rr) {
            const rr = this._instance.get_property(tr);
            lt(rr) || (Lr[tr] = rr)
          }
          return Lr
        }
        set(rr, Lr) {
          this._instance.register("string" == typeof rr ? {
            [rr]: Lr
          } : rr)
        }
        remove(rr) {
          "string" != typeof rr ? rr.forEach((rr => this._instance.unregister(rr))) : this._instance.unregister(rr)
        }
      },
      Dy = class {
        constructor(rr) {
          this._instance = rr
        }
        get() {
          const rr = this._instance.config;
          return {
            disableSurveys: rr.disable_surveys,
            cookielessMode: !!rr.cookieless_mode,
            advancedEnableSurveys: rr.advanced_enable_surveys,
            requestTimeoutMs: rr.surveys_request_timeout_ms
          }
        }
        isOptedOut() {
          return this._instance.consent.isOptedOut()
        }
        isCapturing() {
          return this._instance.is_capturing()
        }
        getExtensions() {
          const rr = null == bt ? void 0 : bt.__PosthogExtensions__;
          if (!rr) return;
          const {
            generateSurveys: Lr,
            loadExternalDependency: tr
          } = rr;
          return {
            generateSurveys: Lr ? rr => Lr(this._instance, rr) : void 0,
            loadExternalDependency: tr ? rr => tr(this._instance, "surveys", rr) : void 0
          }
        }
        createEventReceiver(rr) {
          return new iy(this._instance, rr)
        }
        onMatchingConditionsChanged(rr) {
          const Lr = this._instance._addCaptureHook((Lr => {
              "$pageview" !== Lr && Lr !== uS && Lr !== HS && Lr !== ES || rr()
            })),
            tr = () => rr();
          zC(QL, "PHSurveyShown", tr);
          let pr = !1;
          const sr = this._instance.onFeatureFlags((() => {
            pr && rr()
          }));
          return pr = !0, () => {
            pr = !1, Lr(), sr(), null == QL || QL.removeEventListener("PHSurveyShown", tr)
          }
        }
      };
    const Ty = (null == QL ? void 0 : QL.location) ? Mk(QL.location.hash, "__posthog") || Mk(location.hash, "state") : null,
      Jy = "_postHogToolbarParams",
      Wy = AC("[Toolbar]"),
      Py = AC("[FeatureFlags]"),
      oy = AC("[FeatureFlags]", {
        debugEnabled: !0
      }),
      Oy = "\" failed. Feature flags didn't load in time.",
      Ay = [502, 504],
      dy = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      Iy = "connection_error",
      Xy = rr => {
        const Lr = {};
        for (let tr = 0; rr.length > tr; tr++) Lr[rr[tr]] = !0;
        return Lr
      },
      My = rr => {
        const Lr = {};
        for (const [tr, pr] of MC(rr || {})) pr && (Lr[tr] = pr);
        return Lr
      };
    var hy = class {
      constructor(rr) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = Py, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const rr = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, rr && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var rr, Lr;
          const tr = this._refreshIntervalMs,
            pr = null !== (rr = this._dueRefreshIntervalMs) && void 0 !== rr ? rr : tr;
          lt(tr) || lt(pr) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Lr = this._lastRefreshAt) && void 0 !== Lr ? Lr : 0) < pr || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? tr : Math.min(2 * pr, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
        }, this._onUserInteraction = () => {
          this._hadUserInteraction && this._dueRefreshIntervalMs === this._refreshIntervalMs || this._resumeConfiguredInterval()
        }, this._onVisibilityChange = () => {
          var rr;
          "visible" === (null === (rr = this._document) || void 0 === rr ? void 0 : rr.visibilityState) && this._resumeConfiguredInterval()
        }, this._configSource = rr
      }
      get _crossTabPersistence() {}
      _onConfigUpdated() {
        this._client && this._syncAutomaticRefresh()
      }
      setup(rr) {
        try {
          this._window = typeof window > "u" ? void 0 : window, this._document = typeof document > "u" ? void 0 : document
        } catch (rr) {
          this._window = void 0, this._document = void 0
        }
        return this._initializingClient = rr, this._logger = rr.logger.createLogger("[FeatureFlags]"), ly(rr.kv.initialize(), (() => {
          this._initializingClient === rr && (this._initializingClient = void 0, this._client = rr, this._finishSetup(rr))
        }))
      }
      _finishSetup(rr) {
        var Lr;
        if (this._client === rr) return this._window && zC(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = rr.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Lr = this._crossTabPersistence) || void 0 === Lr ? void 0 : Lr.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var rr;
        const Lr = this._config.refreshIntervalMs,
          tr = !this._config.remoteRequestsDisabled && this._document && !lt(Lr) && Lr > 0 ? Lr : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = tr), tr !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), lt(tr) || (this._refreshIntervalMs = tr, this._dueRefreshIntervalMs = tr, this._scheduleNextRefresh(), (null === (rr = this._document) || void 0 === rr ? void 0 : rr.addEventListener) && (zC(this._document, jr, this._onVisibilityChange), dC(dy, (rr => {
          zC(this._document, rr, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        lt(this._refreshIntervalMs) || (lt(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var rr, Lr;
        lt(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (rr = this._document) || void 0 === rr || null === (Lr = rr.removeEventListener) || void 0 === Lr || Lr.call(rr, "visibilitychange", this._onVisibilityChange), dC(dy, (rr => {
          var Lr, tr;
          null === (Lr = this._document) || void 0 === Lr || null === (tr = Lr.removeEventListener) || void 0 === tr || tr.call(Lr, rr, this._onUserInteraction, {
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
        var rr, Lr, tr;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "Dr"), this._settleReloads(this._activeReloads, "Dr"), this._client && (this._clearDebouncer(), null === (rr = this._dynamicProperties) || void 0 === rr || rr.dispose(), this._dynamicProperties = void 0, null === (Lr = this._crossTabPersistenceUnsubscribe) || void 0 === Lr || Lr.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (tr = this._window) || void 0 === tr || tr.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(rr) {
        var Lr;
        return this._bootstrapState && rr in this._bootstrapState ? this._bootstrapState[rr] : null === (Lr = this._client) || void 0 === Lr ? void 0 : Lr.kv.get(rr)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var rr;
        return !lt(null === (rr = this._client) || void 0 === rr ? void 0 : rr.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(rr) {
        this._persist((() => {
          var Lr;
          return null === (Lr = this._client) || void 0 === Lr ? void 0 : Lr.kv.set(rr)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(rr, Lr, tr) {
        if (!this._crossTabPersistence || !rr.$enabled_feature_flags) return;
        const pr = this._prop("$enabled_feature_flags") || {},
          sr = rr.$enabled_feature_flags || {},
          Kr = Lr.flags || Lr.featureFlags,
          Cr = Lr.flags ? Object.entries(Lr.flags).filter((rr => {
            let [, Lr] = rr;
            return !(null == Lr ? void 0 : Lr.failed)
          })).map((rr => {
            let [Lr] = rr;
            return Lr
          })) : [],
          Sr = !!Lr.errorsWhileComputingFlags && !!Lr.flags,
          Br = Sr ? Cr : tr && !xt(Kr) ? Object.keys(Kr || {}) : Array.from(new Set([...Object.keys(pr), ...Object.keys(sr)])),
          ar = this._prop("$feature_flag_payloads") || {},
          er = rr.$feature_flag_payloads || {},
          Zr = Sr || tr ? Br : Array.from(new Set([...Object.keys(ar), ...Object.keys(er)])),
          wr = !Sr && !tr,
          xr = !!wr || Br,
          jr = !!wr || Zr,
          gr = {
            [br]: xr,
            [qr]: xr,
            [vr]: jr
          };
        rr.$feature_flag_details && (gr[kr] = xr);
        for (const br of [Nr, Rr, yr]) lt(rr[br]) || (gr[br] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(gr)
      }
      _remove(rr) {
        this._persist((() => {
          var Lr;
          return null === (Lr = this._client) || void 0 === Lr ? void 0 : Lr.kv.remove(rr)
        }))
      }
      _persist(rr) {
        try {
          rr()
        } catch (rr) {
          this._logger.error("Failed to update feature flag persistence", rr)
        }
      }
      _rebuildEventProperties() {
        const rr = {};
        for (const pr of [br, vr, Nr, wr]) {
          const Lr = this._prop(pr);
          lt(Lr) || (rr[pr] = Lr)
        }
        this._baseEventProperties = rr;
        const Lr = xs({}, rr),
          tr = this._prop(qr);
        if (tr)
          for (const [pr, sr] of Object.entries(tr)) Lr[`$feature/${pr}`] = sr;
        this._eventPropertiesWithFlagValues = Lr
      }
      _isCacheStale() {
        const rr = this._config.cacheTtlMs;
        if (!rr || 0 >= rr) return !1;
        const Lr = this._prop(Rr);
        return "number" != typeof Lr || Date.now() - Lr > rr
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const rr = this._config.evaluationContexts;
        return (null == rr ? void 0 : rr.length) ? rr.filter((rr => {
          const Lr = rr && "string" == typeof rr && rr.trim().length > 0;
          return Lr || this._logger.error("Invalid evaluation context found:", rr, "Expected non-empty string"), Lr
        })) : []
      }
      _getValidFlagKeys() {
        const rr = this._config.flagKeys;
        if (!lt(rr)) return rr.filter((rr => {
          const Lr = rr && "string" == typeof rr && rr.trim().length > 0;
          return Lr || this._logger.error("Invalid flag key found:", rr, "Expected non-empty string"), Lr
        }))
      }
      initialize() {
        var rr, Lr;
        const tr = this._config,
          pr = null !== (rr = null === (Lr = tr.bootstrap) || void 0 === Lr ? void 0 : Lr.featureFlags) && void 0 !== rr ? rr : {};
        if (Object.keys(pr).length) {
          var sr, Kr;
          const rr = null !== (sr = null === (Kr = tr.bootstrap) || void 0 === Kr ? void 0 : Kr.featureFlagPayloads) && void 0 !== sr ? sr : {},
            Lr = Object.keys(pr).filter((rr => !lt(pr[rr]))).reduce(((rr, Lr) => (rr[Lr] = pr[Lr], rr)), {}),
            Cr = Object.keys(rr).filter((rr => Lr[rr])).reduce(((Lr, tr) => (Lr[tr] = rr[tr], Lr)), {});
          return this._receivedFeatureFlags({
            featureFlags: Lr,
            featureFlagPayloads: Cr
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(rr, Lr, tr) {
        var pr, sr;
        const Kr = (null == tr ? void 0 : tr.merge) && null !== (pr = this._prop("$enabled_feature_flags")) && void 0 !== pr ? pr : {},
          Cr = (null == tr ? void 0 : tr.merge) && null !== (sr = this._prop("$feature_flag_payloads")) && void 0 !== sr ? sr : {},
          br = xs(xs({}, Kr), rr),
          kr = xs(xs({}, Cr), Lr),
          Sr = {};
        for (const [Rr, Nr] of Object.entries(br)) Sr[Rr] = {
          key: Rr,
          enabled: ZK(Nr),
          variant: vK(Nr),
          reason: void 0,
          metadata: lt(null == kr ? void 0 : kr[Rr]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: kr[Rr]
          }
        };
        this._receivedFeatureFlags({
          flags: Sr
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const rr = this._prop(kr),
          Lr = this._prop(wr),
          tr = this._prop(xr);
        if (!tr && !Lr) return rr || {};
        const pr = XC({}, rr || {}),
          sr = [...new Set([...Object.keys(tr || {}), ...Object.keys(Lr || {})])];
        for (const br of sr) {
          var Kr, Cr;
          const rr = pr[br],
            sr = null == Lr ? void 0 : Lr[br],
            kr = lt(sr) ? null !== (Kr = null == rr ? void 0 : rr.enabled) && void 0 !== Kr && Kr : !!sr,
            Sr = lt(sr) ? null == rr ? void 0 : rr.variant : "string" == typeof sr ? sr : void 0,
            Rr = null == tr ? void 0 : tr[br],
            Nr = xs(xs({}, rr), {}, {
              enabled: kr,
              variant: kr ? null != Sr ? Sr : null == rr ? void 0 : rr.variant : void 0
            });
          kr !== (null == rr ? void 0 : rr.enabled) && (Nr.original_enabled = null == rr ? void 0 : rr.enabled), Sr !== (null == rr ? void 0 : rr.variant) && (Nr.original_variant = null == rr ? void 0 : rr.variant), Rr && (Nr.metadata = xs(xs({}, null == rr ? void 0 : rr.metadata), {}, {
            payload: Rr,
            original_payload: null == rr || null === (Cr = rr.metadata) || void 0 === Cr ? void 0 : Cr.payload
          })), pr[br] = Nr
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: rr,
          overriddenPayloads: tr,
          finalDetails: pr
        }), this._override_warning = !0), pr
      }
      getAllFeatureFlags() {
        const rr = this.getFlagVariants(),
          Lr = this.getFlagPayloads();
        return Object.keys(rr).map((tr => {
          const pr = rr[tr];
          return {
            key: tr,
            enabled: ZK(pr),
            variant: vK(pr),
            payload: eK(Lr[tr])
          }
        }))
      }
      getFlagVariants() {
        const rr = this._prop(qr),
          Lr = this._prop(wr);
        if (!Lr) return rr || {};
        const tr = XC({}, rr || {}),
          pr = Object.keys(Lr);
        for (let sr = 0; pr.length > sr; sr++) tr[pr[sr]] = Lr[pr[sr]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: rr,
          overriddenFlags: Lr,
          finalFlags: tr
        }), this._override_warning = !0), tr
      }
      getFlagPayloads() {
        const rr = this._prop(vr),
          Lr = this._prop(xr);
        if (!Lr) return rr || {};
        const tr = XC({}, rr || {}),
          pr = Object.keys(Lr);
        for (let sr = 0; pr.length > sr; sr++) tr[pr[sr]] = Lr[pr[sr]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: rr,
          overriddenPayloads: Lr,
          finalPayloads: tr
        }), this._override_warning = !0), tr
      }
      reloadFeatureFlags() {
        this._reloadingDisabled || this._config.featureFlagsDisabled || this._hasStatusZeroCircuitBreakerTripped() || (this._requestInFlight && (this._additionalReloadRequested = !0), this._reloadDebouncer || (this._reloadingHandlers.slice().forEach((rr => {
          try {
            rr()
          } catch (rr) {
            this._logger.error("Error while running feature flags reloading callback", rr)
          }
        })), this._reloadDebouncer = setTimeout((() => {
          this._callFlagsEndpoint()
        }), 5)))
      }
      reloadFeatureFlagsAsync() {
        return !this._client || this._reloadingDisabled || this._config.featureFlagsDisabled || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped() ? Promise.resolve({
          status: "skipped"
        }) : new Promise((rr => {
          this._pendingReloads.add(rr), this.reloadFeatureFlags()
        }))
      }
      _settleReloads(rr, Lr) {
        rr.forEach((rr => rr({
          status: Lr
        }))), rr.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(rr) {
        return this._reloadingHandlers.push(rr), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Lr => Lr !== rr))
        }
      }
      ensureFlagsLoaded() {
        this._hasLoadedFlags || this._requestInFlight || this._reloadDebouncer || this.reloadFeatureFlags()
      }
      setAnonymousDistinctId(rr) {
        this.$anon_distinct_id = rr
      }
      setReloadingPaused(rr) {
        this._reloadingDisabled = rr
      }
      resetFlagCallReported() {
        this._remove(er)
      }
      _callFlagsEndpoint(rr) {
        var Lr;
        this._clearDebouncer();
        const tr = this._client;
        if (!tr || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const pr = {
          token: tr.projectToken,
          distinct_id: tr.distinctId,
          groups: tr.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: xs(xs(xs({}, tr.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: tr.library.name,
            $lib_version: tr.library.version
          }),
          group_properties: this._prop(Br),
          timezone: Jk()
        };
        lt(tr.deviceId) || (pr.$device_id = tr.deviceId), ((null == rr ? void 0 : rr.disableFlags) || this._config.featureFlagsDisabled) && (pr.disable_flags = !0);
        const sr = this._getValidEvaluationEnvironments();
        sr.length && (pr.evaluation_contexts = sr);
        const Kr = this._getValidFlagKeys();
        lt(Kr) || (pr.flag_keys = Kr);
        const Cr = this._config.onlyEvaluateSurveyFeatureFlags,
          br = "/flags/?v=2" + (Cr ? "&only_evaluate_survey_feature_flags=true" : ""),
          kr = this._requestGeneration,
          Rr = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Rr, this._requestInFlight = !0;
        const Nr = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          yr = rr => {
            var Lr, tr;
            const sr = null !== (Lr = rr.json) && void 0 !== Lr ? Lr : {},
              Kr = 200 !== rr.statusCode;
            if (this._requestInFlight = !1, kr !== this._requestGeneration) return void Nr();
            if (this._trackStatusZeroReachability(rr.statusCode), Kr || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), pr.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Rr, "skipped");
            this._flagsLoadedFromRemote = !Kr;
            const br = [];
            rr.error ? br.push(rr.error instanceof Error && "AbortError" === rr.error.name ? "timeout" : rr.error instanceof Error ? Iy : "unknown_error") : 200 !== rr.statusCode && br.push(`api_error_${rr.statusCode}`), sr.errorsWhileComputingFlags && br.push("errors_while_computing_flags");
            const yr = !!(null === (tr = sr.quotaLimited) || void 0 === tr ? void 0 : tr.includes("feature_flags"));
            yr && br.push("quota_limited"), this._set({
              [Sr]: br
            }), yr ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : pr.disable_flags || this._receivedFeatureFlags(sr, Kr, {
              partialResponse: Cr
            }), this._settleReloads(Rr, pr.disable_flags ? "skipped" : br.length || !sr.flags && !sr.featureFlags ? "error" : "loaded"), Nr()
          },
          qr = rr => {
            this._requestInFlight = !1, kr === this._requestGeneration ? (this._set({
              [Sr]: [Iy]
            }), this._logger.error("Feature flag request failed", rr), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Rr, "error"), Nr()) : Nr()
          };
        let ar = null !== (Lr = this._config.requestMaxRetries) && void 0 !== Lr ? Lr : 1;
        const er = () => ar > 0 && kr === this._requestGeneration,
          Zr = () => {
            if (kr !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Rr, "skipped"), void Nr();
            try {
              tr.sendRequest(br, {
                target: "flags",
                method: "POST",
                body: pr,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((rr => {
                if ((rr => Ay.includes(rr.statusCode) || (rr => 0 === rr.statusCode && rr.error instanceof Error && "AbortError" === rr.error.name)(rr))(rr) && er()) return ar--, void setTimeout(Zr, 500);
                yr(rr)
              })).catch(qr)
            } catch (rr) {
              qr(rr)
            }
          };
        Zr()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return Pk(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(rr) {
        this._consecutiveStatusZeroFailures = Ok(rr, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var tr;
        if (Lr.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + rr + Oy);
        if (this._checkAndTriggerStaleRefresh()) return;
        const pr = this.getFeatureFlagResult(rr, Lr);
        return null !== (tr = null == pr ? void 0 : pr.variant) && void 0 !== tr ? tr : null == pr ? void 0 : pr.enabled
      }
      getFeatureFlagDetails(rr) {
        return this.getFlagsWithDetails()[rr]
      }
      getFeatureFlagPayload(rr) {
        const Lr = this.getFeatureFlagResult(rr, {
          send_event: !1
        });
        return null == Lr ? void 0 : Lr.payload
      }
      getFeatureFlagResult(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Lr.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + rr + Oy);
        if (this._checkAndTriggerStaleRefresh()) return;
        const tr = this.getFlagVariants(),
          pr = rr in tr,
          sr = tr[rr],
          Kr = this.getFlagPayloads()[rr],
          Cr = String(sr),
          br = this._prop("$feature_flag_request_id") || void 0,
          kr = this._prop("$feature_flag_evaluated_at") || void 0;
        let Sr, Rr = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Nr;
          const rr = null === (Nr = this._client) || void 0 === Nr || null === (Nr = Nr.session) || void 0 === Nr ? void 0 : Nr.sessionId,
            Lr = this._prop(Zr);
          rr && rr !== Lr && (Rr = {}, Sr = rr)
        }
        if (!Lr.send_event && "send_event" in Lr) Sr && this._set({
          [er]: Rr,
          [Zr]: Sr
        });
        else if (rr in Rr && Rr[rr].includes(Cr)) Sr && this._set({
          [er]: Rr,
          [Zr]: Sr
        });
        else {
          var yr, qr, Br, ar, vr, wr, xr, jr, gr, cr, lr, fr, ur;
          xt(Rr[rr]) ? Rr[rr].push(Cr) : Rr[rr] = [Cr], this._set(xs({
            [er]: Rr
          }, Sr ? {
            [Zr]: Sr
          } : {}));
          const Lr = this.getFeatureFlagDetails(rr),
            tr = [...null !== (yr = this._prop("$feature_flag_errors")) && void 0 !== yr ? yr : []];
          lt(sr) && tr.push("flag_missing");
          const pr = {
            $feature_flag: rr,
            $feature_flag_response: sr,
            $feature_flag_payload: null != Kr ? Kr : null,
            $feature_flag_request_id: br,
            $feature_flag_evaluated_at: kr,
            $feature_flag_bootstrapped_response: null !== (qr = null === (Br = this._config.bootstrap) || void 0 === Br || null === (Br = Br.featureFlags) || void 0 === Br ? void 0 : Br[rr]) && void 0 !== qr ? qr : null,
            $feature_flag_bootstrapped_payload: null !== (ar = null === (vr = this._config.bootstrap) || void 0 === vr || null === (vr = vr.featureFlagPayloads) || void 0 === vr ? void 0 : vr[rr]) && void 0 !== ar ? ar : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          lt(null == Lr || null === (wr = Lr.metadata) || void 0 === wr ? void 0 : wr.has_experiment) || (pr.$feature_flag_has_experiment = Lr.metadata.has_experiment), lt(null == Lr || null === (xr = Lr.metadata) || void 0 === xr ? void 0 : xr.version) || (pr.$feature_flag_version = Lr.metadata.version);
          const Nr = null !== (jr = null == Lr || null === (gr = Lr.reason) || void 0 === gr ? void 0 : gr.description) && void 0 !== jr ? jr : null == Lr || null === (cr = Lr.reason) || void 0 === cr ? void 0 : cr.code;
          Nr && (pr.$feature_flag_reason = Nr), (null == Lr || null === (lr = Lr.metadata) || void 0 === lr ? void 0 : lr.id) && (pr.$feature_flag_id = Lr.metadata.id), lt(null == Lr ? void 0 : Lr.original_variant) && lt(null == Lr ? void 0 : Lr.original_enabled) || (pr.$feature_flag_original_response = lt(Lr.original_variant) ? Lr.original_enabled : Lr.original_variant), (null == Lr || null === (fr = Lr.metadata) || void 0 === fr ? void 0 : fr.original_payload) && (pr.$feature_flag_original_payload = null == Lr || null === (ur = Lr.metadata) || void 0 === ur ? void 0 : ur.original_payload), tr.length && (pr.$feature_flag_error = tr.join(",")), this._captureFeatureFlagCalled(pr)
        }
        return pr ? {
          key: rr,
          enabled: !!sr,
          variant: "string" == typeof sr ? sr : void 0,
          payload: eK(Kr)
        } : void 0
      }
      _captureFeatureFlagCalled(rr) {
        try {
          var Lr;
          null === (Lr = this._client) || void 0 === Lr || Lr.capture("$feature_flag_called", rr)
        } catch (rr) {
          this._logger.error("Failed to capture feature flag call", rr)
        }
      }
      getRemoteConfigPayload(rr, Lr) {
        this._getRemoteConfigPayload(rr, Lr)
      }
      _getRemoteConfigPayload(rr, Lr) {
        var tr = this;
        return Xt((function*() {
          const pr = tr._client;
          if (!pr) return;
          const sr = {
              distinct_id: pr.distinctId,
              token: pr.projectToken,
              person_properties: {
                $lib: pr.library.name,
                $lib_version: pr.library.version
              }
            },
            Kr = tr._getValidEvaluationEnvironments();
          Kr.length && (sr.evaluation_contexts = Kr);
          const Cr = tr._getValidFlagKeys();
          let br;
          lt(Cr) || (sr.flag_keys = Cr);
          try {
            var kr;
            const Lr = null === (kr = (yield pr.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: sr,
              compression: tr._config.compression,
              sentAt: "body",
              timeoutMs: tr._config.requestTimeoutMs
            })).json) || void 0 === kr ? void 0 : kr.featureFlagPayloads;
            br = (null == Lr ? void 0 : Lr[rr]) || void 0
          } catch (rr) {
            return void tr._logger.error("Remote config feature flag request failed", rr)
          }
          try {
            Lr(br)
          } catch (rr) {
            tr._logger.error("Remote config feature flag callback failed", rr)
          }
        }))()
      }
      isFeatureEnabled(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Lr.fresh && !this._flagsLoadedFromRemote) return Lr.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + rr + Oy), Lr.defaultValue;
        const tr = this.getFeatureFlag(rr, Lr);
        return lt(tr) ? Lr.defaultValue : !!tr
      }
      addFeatureFlagsHandler(rr) {
        this.featureFlagEventHandlers.push(rr)
      }
      removeFeatureFlagsHandler(rr) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Lr => Lr !== rr))
      }
      receivedFeatureFlags(rr, Lr, tr) {
        this._receivedFeatureFlags(rr, Lr, tr)
      }
      _receivedFeatureFlags(rr, Lr, tr) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const pr = function(rr) {
          let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            sr = arguments.length > 4 ? arguments[4] : void 0,
            Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Py;
          const Cr = ((rr, Lr) => {
              const tr = rr.flags;
              if (tr) {
                const Lr = Object.fromEntries(Object.keys(tr).map((rr => {
                    var Lr;
                    return [rr, null !== (Lr = tr[rr].variant) && void 0 !== Lr ? Lr : tr[rr].enabled]
                  }))),
                  pr = Object.fromEntries(Object.keys(tr).filter((rr => tr[rr].enabled)).filter((rr => {
                    var Lr;
                    return !lt(null === (Lr = tr[rr].metadata) || void 0 === Lr ? void 0 : Lr.payload)
                  })).map((rr => {
                    var Lr;
                    return [rr, null === (Lr = tr[rr].metadata) || void 0 === Lr ? void 0 : Lr.payload]
                  })));
                return xs(xs({}, rr), {}, {
                  featureFlags: Lr,
                  featureFlagPayloads: pr
                })
              }
              return rr.featureFlags && Lr.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), rr
            })(rr, Kr),
            Sr = Cr.flags,
            Br = Cr.featureFlags,
            ar = Cr.featureFlagPayloads;
          if (!Br) return;
          const er = rr.requestId,
            Zr = rr.evaluatedAt;
          if (xt(Br)) {
            Kr.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const rr = {};
            if (Br)
              for (let Lr = 0; Br.length > Lr; Lr++) rr[Br[Lr]] = !0;
            return {
              [br]: Br,
              [qr]: rr,
              [yr]: !1
            }
          }
          let wr = Br,
            xr = ar,
            jr = Sr;
          if (null == sr ? void 0 : sr.partialResponse) {
            const rr = Object.keys(wr),
              sr = xr || {};
            wr = xs(xs({}, Lr), wr), xr = xs(xs({}, tr), sr), rr.forEach((rr => {
              rr in sr || null == xr || delete xr[rr]
            })), jr = xs(xs({}, pr), jr)
          } else if (rr.errorsWhileComputingFlags)
            if (Sr) {
              const rr = new Set(Object.keys(Sr).filter((rr => {
                var Lr;
                return !(null === (Lr = Sr[rr]) || void 0 === Lr ? void 0 : Lr.failed)
              })));
              wr = xs(xs({}, Lr), Object.fromEntries(Object.entries(wr).filter((Lr => {
                let [tr] = Lr;
                return rr.has(tr)
              }))));
              const sr = Object.fromEntries(Object.entries(xr || {}).filter((Lr => {
                let [tr] = Lr;
                return rr.has(tr)
              })));
              xr = xs(xs({}, tr), sr), rr.forEach((rr => {
                rr in sr || null == xr || delete xr[rr]
              })), jr = xs(xs({}, pr), Object.fromEntries(Object.entries(jr || {}).filter((Lr => {
                let [tr] = Lr;
                return rr.has(tr)
              }))))
            } else wr = xs(xs({}, Lr), wr), xr = xs(xs({}, tr), xr), jr = xs(xs({}, pr), jr);
          return xs(xs({
            [br]: Object.keys(My(wr)),
            [qr]: wr || {},
            [vr]: xr || {},
            [kr]: jr || {},
            [yr]: !0 === rr.minimalFlagCalledEvents
          }, er ? {
            [Nr]: er
          } : {}), Zr ? {
            [Rr]: Zr
          } : {})
        }(rr, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), tr, this._logger);
        if (pr)
          if (!1 === (null == tr ? void 0 : tr.persist)) {
            const rr = !lt(this._client.kv.get(qr));
            this._bootstrapState = pr, rr || this._set(pr)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(pr, rr, !!(null == tr ? void 0 : tr.partialResponse)), this._set(pr);
        else Lr && this._fallBackToPersistedFlags();
        Lr || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Lr)
      }
      override(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: rr,
          suppressWarning: Lr
        })
      }
      overrideFeatureFlags(rr) {
        this._overrideFeatureFlags(rr)
      }
      _overrideFeatureFlags(rr) {
        if (this._client) {
          if (!1 === rr) return this._remove([wr, xr]), this._fireFeatureFlagsCallbacks(), void oy.info("All overrides cleared");
          if (xt(rr)) return this._set({
            [wr]: Xy(rr)
          }), this._fireFeatureFlagsCallbacks(), void oy.info("Flag overrides set", {
            flags: rr
          });
          if (rr && "object" == typeof rr && ("flags" in rr || "payloads" in rr)) {
            var Lr;
            const tr = rr;
            this._override_warning = Boolean(null !== (Lr = tr.suppressWarning) && void 0 !== Lr && Lr);
            const pr = {},
              sr = tr.flags,
              Kr = tr.payloads;
            return sr && (pr[wr] = xt(sr) ? Xy(sr) : sr), Kr && (pr[xr] = Kr), Object.keys(pr).length && this._set(pr), !1 === sr && !1 === Kr ? this._remove([wr, xr]) : !1 === sr ? this._remove(wr) : !1 === Kr && this._remove(xr), this._fireFeatureFlagsCallbacks(), !1 === sr ? oy.info("Flag overrides cleared") : sr && oy.info("Flag overrides set", {
              flags: sr
            }), void(!1 === Kr ? oy.info("Payload overrides cleared") : Kr && oy.info("Payload overrides set", {
              payloads: Kr
            }))
          }
          if (rr && "object" == typeof rr) return this._set({
            [wr]: rr
          }), this._fireFeatureFlagsCallbacks(), void oy.info("Flag overrides set", {
            flags: rr
          });
          this._logger.warn("Invalid overrideOptions provided to overrideFeatureFlags", {
            overrideOptions: rr
          })
        } else this._logger.warn("posthog.featureFlags.overrideFeatureFlags called before feature flags were ready")
      }
      onFeatureFlags(rr) {
        if (this.addFeatureFlagsHandler(rr), this._hasLoadedFlags) {
          const {
            flags: Lr,
            flagVariants: tr
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            rr(Lr, tr)
          } catch (rr) {
            this._logger.error("Error while running feature flags callback", rr)
          }
        }
        return () => this.removeFeatureFlagsHandler(rr)
      }
      updateEarlyAccessFeatureEnrollment(rr, Lr, tr) {
        var pr;
        const sr = (this._prop("$early_access_features") || []).find((Lr => Lr.flagKey === rr)),
          Kr = {
            [`$feature_enrollment/${rr}`]: Lr
          },
          Cr = {
            $feature_flag: rr,
            $feature_enrollment: Lr,
            $set: Kr
          };
        sr && (Cr.$early_access_feature_name = sr.name), tr && (Cr.$feature_enrollment_stage = tr);
        const kr = xs(xs({}, this.getFlagVariants()), {}, {
          [rr]: Lr
        });
        null === (pr = this._crossTabPersistence) || void 0 === pr || pr.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [rr],
          $enabled_feature_flags: [rr],
          $stored_person_properties: Object.keys(Kr)
        }), this._set({
          [br]: Object.keys(My(kr)),
          [qr]: kr,
          [ar]: xs(xs({}, this._prop("$stored_person_properties") || {}), Kr)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var Sr;
          null === (Sr = this._client) || void 0 === Sr || Sr.capture("$feature_enrollment_update", Cr)
        } catch (rr) {
          this._logger.error("Failed to capture early access feature enrollment", rr)
        }
      }
      getEarlyAccessFeatures(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const pr = this._prop(Cr);
        !pr || Lr ? this._getEarlyAccessFeatures(rr, tr) : rr(pr)
      }
      _getEarlyAccessFeatures(rr, Lr) {
        var tr = this;
        return Xt((function*() {
          const pr = tr._client;
          if (!pr) return;
          const sr = Lr ? `&${Lr.map((rr=>`stage=${rr}`)).join("&")}` : "";
          let Kr;
          try {
            const rr = yield pr.sendRequest(`/api/early_access_features/?token=${pr.projectToken}${sr}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!rr.json) return;
            Kr = rr.json.earlyAccessFeatures, tr._set({
              [Cr]: Kr
            })
          } catch (rr) {
            return void tr._logger.error("Early access feature request failed", rr)
          }
          try {
            rr(Kr)
          } catch (rr) {
            tr._logger.error("Early access feature callback failed", rr)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const rr = this.getFlags(),
          Lr = this.getFlagVariants();
        return {
          flags: rr.filter((rr => Lr[rr])),
          flagVariants: Object.keys(Lr).filter((rr => Lr[rr])).reduce(((rr, tr) => (rr[tr] = Lr[tr], rr)), {})
        }
      }
      _fireFeatureFlagsCallbacks(rr) {
        this._rebuildEventProperties();
        const {
          flags: Lr,
          flagVariants: tr
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((pr => {
          try {
            pr(Lr, tr, {
              errorsLoading: rr
            })
          } catch (rr) {
            this._logger.error("Error while running feature flags callback", rr)
          }
        }))
      }
      setPersonPropertiesForFlags(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(rr, Lr)
      }
      _setPersonPropertiesForFlags(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const tr = this._prop("$stored_person_properties") || {},
          pr = (null == rr ? void 0 : rr.$set) || ((null == rr ? void 0 : rr.$set_once) ? {} : rr),
          sr = null == rr ? void 0 : rr.$set_once,
          Kr = {};
        if (sr)
          for (const Cr in sr)({}).hasOwnProperty.call(sr, Cr) && (Cr in tr || (Kr[Cr] = sr[Cr]));
        this._set({
          [ar]: xs(xs(xs({}, tr), Kr), pr)
        }), Lr && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const tr = xs({}, this._prop("$stored_person_properties") || {});
        rr.forEach((rr => {
          delete tr[rr]
        })), this._set({
          [ar]: tr
        }), Lr && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let rr = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(ar), rr && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const tr = this._prop("$stored_group_properties") || {},
          pr = xs({}, tr);
        for (const sr of Object.keys(rr)) pr[sr] = xs(xs({}, tr[sr]), rr[sr]);
        this._set({
          [Br]: pr
        }), Lr && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(rr) {
        if (rr) {
          const Lr = this._prop("$stored_group_properties") || {};
          this._set({
            [Br]: xs(xs({}, Lr), {}, {
              [rr]: {}
            })
          })
        } else this._remove(Br)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "Dr"), this._settleReloads(this._activeReloads, "Dr"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const my = AC("[FeatureFlags]");
    var Gy = class {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(rr, Lr)
      }
      update(rr, Lr) {
        this._snapshot = ((rr, Lr) => {
          var tr, pr, sr, Kr, Cr, br, kr, Sr;
          return {
            bootstrap: {
              featureFlags: null !== (tr = null === (pr = rr.bootstrap) || void 0 === pr ? void 0 : pr.featureFlags) && void 0 !== tr ? tr : void 0,
              featureFlagPayloads: null !== (sr = null === (Kr = rr.bootstrap) || void 0 === Kr ? void 0 : Kr.featureFlagPayloads) && void 0 !== sr ? sr : void 0
            },
            remoteRequestsDisabled: Lr,
            featureFlagsDisabled: !!rr.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!rr.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!rr.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: rr.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (Cr = rr.remote_config_refresh_interval_ms) && void 0 !== Cr ? Cr : 3e5,
            idleRefreshBackoff: lt(rr.remote_config_refresh_interval_ms),
            requestTimeoutMs: rr.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (br = rr.feature_flag_request_max_retries) && void 0 !== br ? br : 1),
            compression: rr.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (kr = null !== (Sr = rr.evaluation_contexts) && void 0 !== Sr ? Sr : rr.evaluation_environments) && void 0 !== kr ? kr : [],
            flagKeys: xt(rr.flag_keys) ? rr.flag_keys : void 0
          }
        })(rr, Lr), !rr.evaluation_environments || rr.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (my.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), lt(rr.flag_keys) || xt(rr.flag_keys) || my.error("Invalid flag_keys found:", rr.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const Qy = rr => Wt(rr) && ("RangeError" === rr.name && 0 === rr.message.indexOf("Maximum call stack size exceeded") || "InternalError" === rr.name && "too much recursion" === rr.message),
      Vy = AC("[Error tracking]"),
      zy = "webkit-masked-url:",
      Uy = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      rq = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", zy],
      Lq = ["__firefox__", "__gCrWeb"],
      tq = "Refusing to render web experiment since the viewer is a likely bot",
      pq = {
        icontains: (rr, Lr) => Lr.toLowerCase().indexOf(rr.toLowerCase()) > -1,
        not_icontains: (rr, Lr) => -1 === Lr.toLowerCase().indexOf(rr.toLowerCase()),
        regex: (rr, Lr) => sN(Lr, rr),
        not_regex: (rr, Lr) => !sN(Lr, rr),
        exact: (rr, Lr) => Lr === rr,
        is_not: (rr, Lr) => Lr !== rr
      },
      sq = AC("[Conversations]"),
      Kq = "Conversations not available yet.";

    function Cq(rr, Lr) {
      var tr, pr, sr, Kr, Cr, br, kr;
      const Sr = null !== (tr = null == rr ? void 0 : rr.flushIntervalMs) && void 0 !== tr ? tr : 3e3,
        Rr = null !== (pr = null == rr ? void 0 : rr.maxBufferSize) && void 0 !== pr ? pr : 100,
        Nr = (null == Lr ? void 0 : Lr.consoleCapture) ? void 0 : null !== (sr = null == rr ? void 0 : rr.maxLogsPerInterval) && void 0 !== sr ? sr : 1e3,
        yr = lt(Nr) ? Math.max(Rr, 2048) : Math.max(Rr, Nr),
        qr = xs(xs({}, function() {
          let rr = "",
            Lr = "";
          try {
            var tr;
            const pr = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              sr = null == pr || null === (tr = pr.navigator) || void 0 === tr ? void 0 : tr.userAgent;
            sr && ([rr, Lr] = zp(sr))
          } catch (rr) {}
          return function(rr, Lr) {
            const tr = function(rr) {
              if (rr) return {}.hasOwnProperty.call(cC, rr) ? cC[rr] : rr
            }(rr);
            return xs(xs({}, tr ? {
              "os.name": tr
            } : {}), Lr ? {
              "os.version": Lr
            } : {})
          }(rr, Lr)
        }()), null == rr ? void 0 : rr.resourceAttributes);
      return {
        serviceName: null !== (Kr = null !== (Cr = null == qr ? void 0 : qr["service.name"]) && void 0 !== Cr ? Cr : null == rr ? void 0 : rr.serviceName) && void 0 !== Kr ? Kr : null == Lr ? void 0 : Lr.serviceNameDefault,
        serviceVersion: null !== (br = null == qr ? void 0 : qr["service.version"]) && void 0 !== br ? br : null == rr ? void 0 : rr.serviceVersion,
        environment: null !== (kr = null == qr ? void 0 : qr["deployment.environment"]) && void 0 !== kr ? kr : null == rr ? void 0 : rr.environment,
        resourceAttributes: qr,
        beforeSend: null == rr ? void 0 : rr.beforeSend,
        flushIntervalMs: Sr,
        maxBufferSize: Rr,
        maxQueueSize: yr,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: Sr,
        maxLogsPerInterval: Nr,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const bq = ["debug", "log", "warn", "error", "info"],
      kq = rr => {
        for (; null == rr ? void 0 : rr.__rrweb_original__;) rr = rr.__rrweb_original__;
        return rr
      },
      Sq = "console",
      Rq = "__posthogHandledLogsRequestError",
      Nq = (rr, Lr) => {
        const tr = rr instanceof Error ? rr : new Error(Lr);
        return tr[Rq] = !0, tr
      },
      yq = rr => !!rr && "object" == typeof rr && !0 === rr[Rq];
    var qq = class {
      get _coreLogger() {
        var rr = this;
        return xs(xs({}, this._logger), {}, {
          error: function() {
            for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
            tr.some(yq) || rr._logger.error(...tr)
          }
        })
      }
      constructor(rr, Lr) {
        var tr;
        this._configSource = rr, this._getSdkContext = Lr, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = AC("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var rr, Lr;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (rr = this._core) || void 0 === rr || rr.onReconnect(), null === (Lr = this._consoleCore) || void 0 === Lr || Lr.onReconnect())
        }, this._isLogsEnabled = !!(null === (tr = rr.get()) || void 0 === tr ? void 0 : tr.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (pr) {
            this._window = void 0
          }
          this._window && (zC(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(rr, Lr, tr, pr) {
        this._listenForReconnect();
        const sr = Cq(this._configSource.get(), tr);
        return [new DC(this._createHost(rr, Lr), sr, this._coreLogger, (() => this._getSdkContext()), (rr => rr()), void 0, pr), sr]
      }
      _getCore() {
        const rr = this._configSource.get();
        var Lr;
        return this._core && this._resolvedFrom === rr || (null === (Lr = this._core) || void 0 === Lr || Lr.reset(), this._resolvedFrom = rr, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (rr => {
          this._queue = rr
        }))), this._core
      }
      _getConsoleCore() {
        const rr = this._configSource.get();
        var Lr;
        return this._consoleCore && this._consoleResolvedFrom === rr || (null === (Lr = this._consoleCore) || void 0 === Lr || Lr.reset(), this._consoleResolvedFrom = rr, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (rr => {
          this._consoleQueue = rr
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, Sq)), this._consoleCore
      }
      setup(rr) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = rr, this._logger = rr.logger.createLogger("[logs]"), ly(rr.kv.initialize(), (() => {
          this._disposed || this._finishSetup(rr)
        }))
      }
      _finishSetup(rr) {
        var Lr;
        this._listenForReconnect(), (null === (Lr = this._configSource.get()) || void 0 === Lr ? void 0 : Lr.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && rr.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let tr = !1;
        const pr = rr.onRemoteConfig((rr => {
          var Lr;
          tr = rr.ok && !0 === (null === (Lr = rr.config.logs) || void 0 === Lr ? void 0 : Lr.captureConsoleLogs), this.onRemoteConfig(rr)
        }));
        this._disposed ? pr.dispose() : (this._remoteConfigSubscription = pr, tr || this.loadIfEnabled())
      }
      dispose() {
        var rr, Lr, tr, pr, sr, Kr, Cr;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (rr = this._remoteConfigSubscription) || void 0 === rr || rr.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Lr = this._window) || void 0 === Lr || Lr.removeEventListener("online", this._onReconnect), null === (tr = this._consoleLogsDispose) || void 0 === tr || tr.call(this), this._consoleLogsDispose = void 0, null === (pr = this._core) || void 0 === pr || pr.clearQueue(), null === (sr = this._consoleCore) || void 0 === sr || sr.clearQueue(), null === (Kr = this._core) || void 0 === Kr || Kr.reset(), null === (Cr = this._consoleCore) || void 0 === Cr || Cr.reset())
      }
      onRemoteConfig(rr) {
        var Lr, tr;
        if (this._disposed) return;
        const pr = rr.ok ? null === (Lr = rr.config.logs) || void 0 === Lr ? void 0 : Lr.captureConsoleLogs : void 0;
        Et(pr) ? this._stopRecorderStartedByPersistedHint() : (null === (tr = this._client) || void 0 === tr || tr.kv.set(this._configSource.captureHintKey, !!pr), pr ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var rr, Lr, tr, pr;
        this._stopConsoleRecorder(), null === (rr = this._core) || void 0 === rr || rr.clearQueue(), this._queue = [], null === (Lr = this._core) || void 0 === Lr || Lr.reset(), null === (tr = this._consoleCore) || void 0 === tr || tr.clearQueue(), this._consoleQueue = [], null === (pr = this._consoleCore) || void 0 === pr || pr.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(rr) {
        !this._disposed && this._client && this._getCore().captureLog(rr)
      }
      captureConsoleLog(rr) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(rr)
      }
      captureBufferedConsoleLog(rr, Lr, tr) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(rr, {
          context: Lr,
          occurredAtMs: tr
        })
      }
      _onOptOut() {
        var rr;
        this._stopConsoleRecorder(), null === (rr = this._consoleCore) || void 0 === rr || rr.clearQueue(), this._consoleQueue = []
      }
      _stopRecorderStartedByPersistedHint() {
        this._isLogsEnabled || this._stopConsoleRecorder()
      }
      _startConsoleRecorder() {
        var rr, Lr = this;
        if (this._isRecordingConsole || !(null === (rr = this._window) || void 0 === rr ? void 0 : rr.console)) return;
        const tr = Cq(this._configSource.get()).maxBufferSize;
        let pr = !0;
        this._consoleRecorderUnpatchers.push((() => {
          pr = !1
        }));
        for (const sr of bq) {
          let Kr;
          try {
            Kr = kq(this._window.console[sr])
          } catch (rr) {
            continue
          }
          Kr && this._consoleRecorderUnpatchers.push(Cy(this._window.console, sr, (rr => {
            const Cr = function() {
              for (var Kr = arguments.length, Cr = new Array(Kr), br = 0; br < Kr; br++) Cr[br] = arguments[br];
              try {
                pr && Lr._recordConsoleEntry(sr, Cr, tr)
              } catch (sr) {}
              return rr.apply(Lr._window.console, Cr)
            };
            return Cr.__rrweb_original__ = Kr, Cr
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(rr, Lr, tr) {
        var pr;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Lr.length)
          if (null === (pr = this._client) || void 0 === pr ? void 0 : pr.canCapture) {
            if (tr > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: rr,
                  args: Lr,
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
          for (const rr of this._consoleRecorderUnpatchers) rr();
          this._consoleRecorderUnpatchers = []
        }
      }
      _takeConsoleBuffer() {
        const rr = this._consoleBuffer;
        return this._stopConsoleRecorder(), rr
      }
      get logger() {
        return this._capture_logger || (this._capture_logger = {
          trace: (rr, Lr) => this.captureLog({
            body: rr,
            level: "trace",
            attributes: Lr
          }),
          debug: (rr, Lr) => this.captureLog({
            body: rr,
            level: "debug",
            attributes: Lr
          }),
          info: (rr, Lr) => this.captureLog({
            body: rr,
            level: "info",
            attributes: Lr
          }),
          warn: (rr, Lr) => this.captureLog({
            body: rr,
            level: "warn",
            attributes: Lr
          }),
          error: (rr, Lr) => this.captureLog({
            body: rr,
            level: "error",
            attributes: Lr
          }),
          fatal: (rr, Lr) => this.captureLog({
            body: rr,
            level: "fatal",
            attributes: Lr
          })
        }), this._capture_logger
      }
      flushLogs(rr) {
        this._client && (rr ? this._flushViaTransport(rr) : (this._core && this._core.flush().catch((rr => this._logFlushError(rr))), this._consoleCore && this._consoleCore.flush().catch((rr => this._logFlushError(rr)))))
      }
      flush() {
        var rr = this;
        return Xt((function*() {
          var Lr, tr;
          const pr = null === (Lr = rr._core) || void 0 === Lr ? void 0 : Lr.flush().catch((Lr => rr._logFlushError(Lr))),
            sr = null === (tr = rr._consoleCore) || void 0 === tr ? void 0 : tr.flush().catch((Lr => rr._logFlushError(Lr)));
          yield pr, yield sr
        }))()
      }
      _logFlushError(rr) {
        yq(rr) || this._logger.error("PostHog logs flush failed:", rr)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const rr = this._getConsoleLoader();
        if (rr) {
          this._isLoading = !0;
          try {
            rr(((rr, Lr) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (rr || !Lr) this._logger.error("Could not load logs script", rr), this._stopConsoleRecorder();
                else {
                  const rr = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Lr.initialize(this._client), this._isLoaded = !0, rr.length > 0 && Lr.replay(this._client, rr)
                }
            }))
          } catch (rr) {
            throw this._isLoading = !1, rr
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(rr, Lr) {
        const tr = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !tr.canCapture
          },
          getPersistedProperty: Lr => Lr === kt.LogsQueue ? rr() : void 0,
          setPersistedProperty(rr, tr) {
            rr === kt.LogsQueue && Lr(null != tr ? tr : [])
          },
          _sendLogsBatch: rr => this._sendLogsBatch(rr),
          getLibraryId: () => tr.library.name,
          getLibraryVersion: () => tr.library.version
        }
      }
      _sendLogsBatch(rr) {
        return new Promise((Lr => {
          if (Pk(this._consecutiveStatusZeroFailures, 3)) return void Lr({
            kind: "fatal",
            error: Nq(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let tr = !1;
          const pr = rr => {
              tr || (tr = !0, clearTimeout(sr), Lr(rr))
            },
            sr = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), pr({
                kind: "retry-later",
                error: Nq(void 0, "logs request timed out")
              })
            }), 9e4),
            Kr = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: rr,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((rr => {
            var Lr;
            const tr = rr.statusCode;
            this._trackEndpointReachability(tr, Kr), tr >= 200 && 300 > tr ? pr({
              kind: "ok"
            }) : 413 === tr ? pr({
              kind: "too-large"
            }) : 0 !== tr && 408 !== tr && 429 !== tr && 500 > tr ? pr({
              kind: "fatal",
              error: new Error(`logs request failed with status ${tr}`)
            }) : 0 === tr ? (rr.error || this._logger.warn("Logs request failed before receiving an HTTP response"), pr({
              kind: "retry-later",
              error: Nq(rr.error, "logs request failed before receiving an HTTP response")
            })) : pr({
              kind: "retry-later",
              error: null !== (Lr = rr.error) && void 0 !== Lr ? Lr : new Error(`logs request failed with status ${tr}`)
            })
          }), (rr => {
            pr({
              kind: "retry-later",
              error: rr
            })
          }))
        }))
      }
      _trackEndpointReachability(rr, Lr) {
        (0 !== rr || Lr) && (this._consecutiveStatusZeroFailures = Ok(rr, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(rr) {
        this._queue.length > 0 && this._drainQueueViaTransport(rr, this._queue, this._resolvedConfig, this._client.library.name, (rr => {
          this._queue = rr
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(rr, this._consoleQueue, this._consoleResolvedConfig, Sq, (rr => {
          this._consoleQueue = rr
        }))
      }
      _drainQueueViaTransport(rr, Lr, tr, pr, sr) {
        if (0 === Lr.length) return;
        const Kr = Lr.map((rr => rr.record));
        sr([]);
        const Cr = YC(Kr, EC(tr, this._client.library.name, this._client.library.version), pr, this._client.library.version);
        this._client.sendRequest("/i/v1/logs", {
          method: "POST",
          query: {
            token: this._client.projectToken
          },
          body: Cr,
          compression: "best-available",
          transport: rr,
          timeoutMs: 6e4
        }).catch((rr => this._logFlushError(rr)))
      }
    };
    const Bq = AC("[NetworkMetrics]"),
      aq = () => {
        var rr;
        return (null == QL || null === (rr = QL.performance) || void 0 === rr ? void 0 : rr.now) ? QL.performance.now() : Date.now()
      },
      eq = {
        "http:": 80,
        "https:": 443
      },
      Zq = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      vq = (rr, Lr) => {
        var tr;
        const pr = String(Lr);
        return {
          method: String(rr).toUpperCase(),
          url: (null === (tr = dk(pr)) || void 0 === tr ? void 0 : tr.href) || pr
        }
      },
      wq = function(rr, Lr, tr, pr, sr, Kr) {
        let Cr = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var br, kr;
          const Sr = sr();
          if (!Sr) return;
          const Rr = tr || void 0,
            Nr = aq() - pr,
            yr = dk(Lr.url);
          if (yr && "http:" !== yr.protocol && "https:" !== yr.protocol) return;
          const qr = {
              url: (null == yr ? void 0 : yr.href) || Lr.url,
              method: Lr.method
            },
            Br = jt(Sr.name) ? Sr.name(qr) : ft(Sr.name) ? Sr.name : "http.client.request.duration";
          if (!Br) return;
          const ar = Cr && !Rr ? void 0 : ((rr, Lr) => rr ? 400 > rr ? void 0 : String(rr) : (null == Lr ? void 0 : Lr.name) || "_OTHER")(Rr, Kr),
            er = xs(xs(xs(xs(xs({}, (rr => {
              const Lr = Zq.has(rr) ? rr : "_OTHER";
              return xs({
                "http.request.method": Lr
              }, "_OTHER" === Lr && rr !== Lr ? {
                "http.request.method_original": rr
              } : {})
            })(qr.method)), yr ? (rr => {
              return {
                "server.address": rr.hostname.startsWith("[") && rr.hostname.endsWith("]") ? rr.hostname.slice(1, -1) : rr.hostname,
                "server.port": Number(rr.port) || eq[rr.protocol],
                "url.scheme": rr.protocol.slice(0, -1),
                "url.template": (Lr = rr.pathname, Lr.split("/").map((rr => (rr => /^\d+$/.test(rr) || rr.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(rr))(rr) ? ":id" : rr)).join("/"))
              };
              var Lr
            })(yr) : {}), Rr ? {
              "http.response.status_code": Rr
            } : {}), ar ? {
              "error.type": ar
            } : {}), null === (br = Sr.attributes) || void 0 === br ? void 0 : br.call(Sr, qr, {
              status: Rr,
              durationMs: Nr
            }));
          null === (kr = rr.metrics) || void 0 === kr || kr.histogram(Br, Nr, {
            unit: "ms",
            attributes: er
          })
        } catch (rr) {
          Bq.error("Failed to record network metric", rr)
        }
      },
      xq = () => {},
      jq = (rr, Lr) => jt(null == QL ? void 0 : QL.fetch) ? Cy(QL, "fetch", (tr => function() {
        for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
        const Cr = aq(),
          br = tr.apply(this, sr);
        if (!Lr()) return br;
        try {
          var kr, Sr, Rr;
          const [tr, pr] = sr, Kr = vq(null !== (kr = null !== (Sr = null == pr ? void 0 : pr.method) && void 0 !== Sr ? Sr : null == tr ? void 0 : tr.method) && void 0 !== kr ? kr : "GET", null !== (Rr = null == tr ? void 0 : tr.url) && void 0 !== Rr ? Rr : tr);
          return br.then((tr => (wq(rr, Kr, null == tr ? void 0 : tr.status, Cr, Lr, void 0, !0), tr)), (tr => {
            throw wq(rr, Kr, void 0, Cr, Lr, tr), tr
          }))
        } catch (rr) {
          return Bq.error("Failed to observe fetch", rr), br
        }
      })) : xq,
      gq = (rr, Lr) => {
        var tr;
        const pr = null == QL || null === (tr = QL.XMLHttpRequest) || void 0 === tr ? void 0 : tr.prototype;
        if (!pr) return xq;
        const sr = new WeakMap,
          Kr = Cy(pr, "open", (rr => function() {
            for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
            try {
              (() => gR.has(this))() || sr.set(this, vq(tr[0], tr[1]))
            } catch (rr) {
              Bq.error("Failed to observe XHR open", rr)
            }
            return rr.apply(this, tr)
          })),
          Cr = Cy(pr, "send", (tr => function() {
            let pr;
            try {
              const tr = sr.get(this);
              if (tr && Lr()) {
                const sr = aq();
                pr = () => {
                  this.removeEventListener("loadend", pr), wq(rr, tr, this.status, sr, Lr)
                }, zC(this, "loadend", pr)
              }
            } catch (rr) {
              Bq.error("Failed to observe XHR send", rr)
            }
            try {
              for (var Kr = arguments.length, Cr = new Array(Kr), br = 0; br < Kr; br++) Cr[br] = arguments[br];
              return tr.apply(this, Cr)
            } catch (rr) {
              throw pr && this.removeEventListener("loadend", pr), rr
            }
          }));
        return () => {
          Kr(), Cr()
        }
      },
      cq = new WeakMap,
      lq = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      fq = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function uq(rr) {
      if (rr) return !0 === rr ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== rr.intent,
        model: !1 !== rr.model
      }
    }

    function Hq(rr, Lr) {
      return {}.hasOwnProperty.call(rr, Lr)
    }

    function Eq(rr, Lr) {
      const tr = Object.create(rr);
      return Lr && Object.defineProperty(tr, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Lr
      }), tr
    }

    function Yq(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!ft(rr)) return;
      const pr = rr.trim();
      return pr ? (tr ? function(rr, Lr) {
        return function(rr) {
          return rr.length >= 10240 && (iK.test(rr) || function(rr) {
            const Lr = TK.exec(rr);
            if (!Lr) return !1;
            let tr;
            try {
              tr = decodeURIComponent(rr.slice(Lr[0].length))
            } catch (rr) {
              return !1
            }
            return JK.test(tr.replace(/[\r\n]/g, ""))
          }(rr) || DK.test(rr) && nK.test(rr))
        }(rr) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(rr, Lr, tr) {
          const pr = 4 * tr.maxStringLength;
          if (rr.length > pr) {
            const sr = Lr(rr.slice(0, function(rr, Lr) {
              let tr = Lr;
              for (; tr > 0 && !OK.test(rr[tr - 1]);) tr--;
              return tr
            }(rr, pr)));
            if (sr.length >= 2 * tr.maxStringLength) return sr + tr.truncationSuffix
          }
          return Lr(rr)
        }(rr, (rr => function(rr) {
          return NC(rr, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(rr) {
          let Lr = rr.replace(mK, " ");
          return Lr = Lr.replace(GK, FK), Lr = Lr.replace(QK, FK), Lr = Lr.replace(VK, `$1${FK}`), Lr = Lr.replace(UK, BC), Lr = Lr.replace(zK, FK), Lr = Lr.replace(LC, `$1${FK}`), Lr = Lr.replace(tC, `$1${FK}`), Lr
        }(yC(rr)))), Lr)
      }(pr, fq) : pr).slice(0, Lr) : void 0
    }

    function Fq(rr) {
      try {
        return gt(rr) && !0 === rr.isError
      } catch (rr) {
        return !1
      }
    }
    const iq = {
        featureFlags: class extends hy {
          constructor(rr) {
            const Lr = new Gy(rr.config, rr._shouldDisableFlags());
            super(Lr), this.name = gN, this._instance = rr, this._mutableConfigSource = Lr
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(rr, Lr) {
            this._mutableConfigSource.update(rr, Lr), this._onConfigUpdated()
          }
        }
      },
      nq = {
        sessionRecording: class {
          get _config() {
            return this._instance.config
          }
          get _persistence() {
            return this._instance.persistence
          }
          get started() {
            var rr;
            return !!(null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr ? void 0 : rr.isStarted)
          }
          get status() {
            var rr, Lr;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (rr = null === (Lr = this._lazyLoadedSessionRecording) || void 0 === Lr ? void 0 : Lr.status) && void 0 !== rr ? rr : this._recordingStatus
          }
          constructor(rr) {
            if (this._instance = rr, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = qy, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var rr, Lr;
                if (!(null == UL ? void 0 : UL.visibilityState) || "visible" === UL.visibilityState) return !0;
                const tr = null == QL || null === (rr = QL.performance) || void 0 === rr || null === (Lr = rr.getEntriesByType) || void 0 === Lr ? void 0 : Lr.call(rr, "visibility-state");
                return !(null == tr ? void 0 : tr.length) || tr.some((rr => "visible" === rr.name))
              })(), this._onVisibilityChange = () => {
                var rr, Lr;
                "visible" === (null == UL ? void 0 : UL.visibilityState) && (this._documentWasEverVisible = !0, null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr || null === (Lr = rr.setDocumentWasEverVisible) || void 0 === Lr || Lr.call(rr, !0))
              }, !this._instance.sessionManager) throw ay.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == UL ? void 0 : UL.addEventListener) && zC(UL, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: rr = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Lr;
            this._sessionRecordingDisposed = !0, null == UL || null === (Lr = UL.removeEventListener) || void 0 === Lr || Lr.call(UL, "visibilitychange", this._onVisibilityChange), rr ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var rr;
            const Lr = !!(null === (rr = this._instance.get_property("$session_recording_remote_config")) || void 0 === rr ? void 0 : rr.enabled),
              tr = !this._config.disable_session_recording,
              pr = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return QL && Lr && tr && !pr
          }
          startIfEnabledOrStop(rr) {
            var Lr;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Lr = this._lazyLoadedSessionRecording) || void 0 === Lr ? void 0 : Lr.isStarted)) return;
            const tr = !lt(Object.assign) && !lt(Array.from);
            this._isRecordingEnabled && tr ? (this._lazyLoadAndStart(rr), ay.info("starting")) : (this._recordingStatus = qy, this.stopRecording())
          }
          _lazyLoadAndStart(rr) {
            var Lr, tr;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = By), (null == bt || null === (Lr = bt.__PosthogExtensions__) || void 0 === Lr || null === (Lr = Lr.rrweb) || void 0 === Lr ? void 0 : Lr.record) && (null === (tr = bt.__PosthogExtensions__) || void 0 === tr ? void 0 : tr.initSessionRecording)) this._onScriptLoaded(rr);
              else {
                var pr, sr;
                const Lr = this._instance.sessionManager;
                null === (pr = bt.__PosthogExtensions__) || void 0 === pr || null === (sr = pr.loadExternalDependency) || void 0 === sr || sr.call(pr, this._instance, this._scriptName, (tr => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Lr) return tr ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), ay.error("could not load recorder", tr)) : void this._onScriptLoaded(rr);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var rr, Lr;
            null === (rr = this._persistFlagsOnSessionListener) || void 0 === rr || rr.call(this), this._persistFlagsOnSessionListener = void 0, null === (Lr = this._lazyLoadedSessionRecording) || void 0 === Lr || Lr.stop()
          }
          _discardRecording() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Lr, tr;
            null === (Lr = this._persistFlagsOnSessionListener) || void 0 === Lr || Lr.call(this), this._persistFlagsOnSessionListener = void 0, null === (tr = this._lazyLoadedSessionRecording) || void 0 === tr || tr.discard({
              discardProducerEvents: rr
            })
          }
          _resetSampling() {
            var rr, Lr;
            null === (rr = this._persistence) || void 0 === rr || rr.unregister("$session_is_sampled"), null === (Lr = this._persistence) || void 0 === Lr || Lr.unregister("$replay_sample_rate")
          }
          _validateSampleRate(rr, Lr) {
            if (Et(rr)) return null;
            const tr = Yt(rr) ? rr : parseFloat(rr);
            return "number" != typeof(pr = tr) || !Number.isFinite(pr) || 0 > pr || pr > 1 ? (ay.warn(`${Lr} must be between 0 and 1. Ignoring invalid value:`, rr), null) : tr;
            var pr
          }
          _persistRemoteConfig(rr) {
            if (this._persistence) {
              var Lr, tr;
              const pr = this._persistence,
                sr = () => {
                  var Lr;
                  const tr = !1 === rr.sessionRecording ? void 0 : rr.sessionRecording,
                    sr = this._validateSampleRate(null === (Lr = this._config.session_recording) || void 0 === Lr ? void 0 : Lr.sampleRate, "session_recording.sampleRate"),
                    Kr = this._validateSampleRate(null == tr ? void 0 : tr.sampleRate, "remote config sampleRate"),
                    Cr = null != sr ? sr : Kr;
                  Et(Cr) && this._resetSampling();
                  const br = null == tr ? void 0 : tr.minimumDurationMilliseconds;
                  pr.register({
                    [Xr]: xs(xs({
                      cache_timestamp: Date.now(),
                      enabled: !!tr
                    }, tr), {}, {
                      networkPayloadCapture: xs({
                        capturePerformance: rr.capturePerformance
                      }, null == tr ? void 0 : tr.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == tr ? void 0 : tr.recordCanvas,
                        fps: null == tr ? void 0 : tr.canvasFps,
                        quality: null == tr ? void 0 : tr.canvasQuality
                      },
                      sampleRate: Cr,
                      minimumDurationMilliseconds: lt(br) ? null : br,
                      endpoint: null == tr ? void 0 : tr.endpoint,
                      triggerMatchType: null == tr ? void 0 : tr.triggerMatchType,
                      masking: null == tr ? void 0 : tr.masking,
                      urlTriggers: null == tr ? void 0 : tr.urlTriggers,
                      version: null == tr ? void 0 : tr.version,
                      triggerGroups: null == tr ? void 0 : tr.triggerGroups
                    })
                  })
                };
              sr(), null === (Lr = this._persistFlagsOnSessionListener) || void 0 === Lr || Lr.call(this), this._persistFlagsOnSessionListener = null === (tr = this._instance.sessionManager) || void 0 === tr ? void 0 : tr.onSessionId(sr)
            }
          }
          onRemoteConfig(rr) {
            const Lr = rr.ok ? rr.config : void 0;
            return Lr && "sessionRecording" in Lr ? !1 === Lr.sessionRecording ? (this._persistRemoteConfig(Lr), void this._discardRecording()) : (this._persistRemoteConfig(Lr), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [FL]: !0
            }), ay.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var tr;
            (null === (tr = this._lazyLoadedSessionRecording) || void 0 === tr ? void 0 : tr.log) ? this._lazyLoadedSessionRecording.log(rr, Lr): ay.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var rr, Lr;
            const tr = null === (rr = this._instance) || void 0 === rr || null === (rr = rr.persistence) || void 0 === rr ? void 0 : rr.get_property(Xr);
            return (null == tr || null === (Lr = tr.scriptConfig) || void 0 === Lr ? void 0 : Lr.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const rr = this._instance.get_property(Xr);
            if (!rr) return !1;
            let Lr;
            try {
              Lr = "object" == typeof rr ? rr : JSON.parse(rr)
            } catch (rr) {
              return ay.warn("persisted remote config for session recording is invalid and will be ignored", rr), !1
            }
            return !Et(Lr.cache_timestamp) && 36e5 >= Date.now() - Lr.cache_timestamp
          }
          _onScriptLoaded(rr) {
            var Lr, tr, pr;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Lr = bt.__PosthogExtensions__) || void 0 === Lr ? void 0 : Lr.initSessionRecording)) return ay.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [YL]: !0
              });
              var sr;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (sr = bt.__PosthogExtensions__) || void 0 === sr ? void 0 : sr.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", ay.info("persisted remote config is stale, requesting fresh config before starting"), void new dS(this._instance).load()
              }
              this._recordingStatus = By, null === (tr = (pr = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === tr || tr.call(pr, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(rr)
            } else this._recordingStatus = qy
          }
          onRRwebEmit(rr) {
            var Lr, tr;
            null === (Lr = this._lazyLoadedSessionRecording) || void 0 === Lr || null === (tr = Lr.onRRwebEmit) || void 0 === tr || tr.call(Lr, rr)
          }
          overrideLinkedFlag() {
            var rr, Lr;
            this._lazyLoadedSessionRecording || null === (Lr = this._persistence) || void 0 === Lr || Lr.register({
              $replay_override_linked_flag: !0
            }), null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr || rr.overrideLinkedFlag()
          }
          overrideSampling() {
            var rr, Lr;
            this._lazyLoadedSessionRecording || null === (Lr = this._persistence) || void 0 === Lr || Lr.register({
              $replay_override_sampling: !0
            }), null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr || rr.overrideSampling()
          }
          overrideTrigger(rr) {
            var Lr, tr;
            this._lazyLoadedSessionRecording || null === (tr = this._persistence) || void 0 === tr || tr.register({
              ["url" === rr ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Lr = this._lazyLoadedSessionRecording) || void 0 === Lr || Lr.overrideTrigger(rr)
          }
          get sdkDebugProperties() {
            var rr;
            const Lr = {};
            for (const pr of ey) {
              var tr;
              const rr = null === (tr = this._instance.sessionPersistence) || void 0 === tr ? void 0 : tr.get_property(pr);
              lt(rr) || (Lr[pr] = rr)
            }
            return xs(xs({}, Lr), (null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr ? void 0 : rr.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(rr, Lr) {
            var tr;
            return !!(null === (tr = this._lazyLoadedSessionRecording) || void 0 === tr ? void 0 : tr.tryAddCustomEvent(rr, Lr))
          }
          flushBeforeIdentityReset() {
            var rr, Lr;
            null === (rr = this._lazyLoadedSessionRecording) || void 0 === rr || null === (Lr = rr.flushBeforeIdentityReset) || void 0 === Lr || Lr.call(rr)
          }
        }
      },
      Dq = {
        autocapture: class extends Ly {
          constructor(rr) {
            super(new ty(rr)), this.instance = rr
          }
        },
        historyAutocapture: class {
          constructor(rr) {
            this._isFlushingPageview = !1, this._instance = rr, this._lastLocation = this._getCurrentLocation()
          }
          initialize() {
            this.startIfEnabled()
          }
          get isEnabled() {
            const rr = this._getCaptureOptions();
            return !!(rr.path || rr.search || this._shouldCaptureHashChanges(rr))
          }
          startIfEnabled() {
            this.isEnabled && (OC.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, OC.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            QL && QL.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(rr) {
            var Lr;
            if (!QL || (null === (Lr = QL.history[rr]) || void 0 === Lr ? void 0 : Lr.__posthog_wrapped__)) return;
            const tr = this;
            Cy(QL.history, rr, (Lr => function(pr, sr, Kr) {
              var Cr;
              tr._isUrlChanging(Kr) && tr._flushPendingPageview(), Lr.call(this, pr, sr, Kr), tr._capturePageview(rr, !tr._isFlushingPageview && "popstate" !== (null == QL || null === (Cr = QL.event) || void 0 === Cr ? void 0 : Cr.type))
            }))
          }
          _getCurrentLocation() {
            const rr = null == QL ? void 0 : QL.location;
            if (null == rr ? void 0 : rr.pathname) return {
              pathname: rr.pathname,
              search: rr.search,
              hash: rr.hash
            }
          }
          _getCaptureOptions() {
            const rr = this._instance.config.capture_pageview;
            return "history_change" === rr ? {
              path: !0
            } : gt(rr) ? rr : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(rr) {
            const Lr = this._getCaptureOptions(),
              tr = this._lastLocation;
            return !(!tr || !(Lr.path && rr.pathname !== tr.pathname || Lr.search && rr.search !== tr.search || this._shouldCaptureHashChanges(Lr) && rr.hash !== tr.hash))
          }
          _capturePageview(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Lr || this._flushPendingPageview();
              const tr = this._getCurrentLocation();
              if (!tr) return;
              if (this._hasLocationChanged(tr)) {
                const tr = () => this._instance.capture(ML, {
                  navigation_type: rr
                });
                Lr ? (this._pendingPageview = tr, Promise.resolve().then((() => this._flushPendingPageview()))) : tr()
              }
              this._lastLocation = tr
            } catch (Lr) {
              OC.error(`Error capturing ${rr} pageview`, Lr)
            }
          }
          _isUrlChanging(rr) {
            var Lr, tr;
            return !(Et(rr) || !QL) && (null === (Lr = dk(String(rr))) || void 0 === Lr ? void 0 : Lr.href) !== (null === (tr = QL.location) || void 0 === tr ? void 0 : tr.href)
          }
          _flushPendingPageview() {
            const rr = this._pendingPageview;
            if (rr) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                rr()
              } catch (rr) {
                OC.error("Error capturing deferred pageview", rr)
              } finally {
                this._isFlushingPageview = !1
              }
              this._lastLocation = this._getCurrentLocation()
            }
          }
          _setupPopstateListener() {
            if (this._popstateListener) return;
            const rr = () => {
              this._capturePageview("popstate")
            };
            zC(QL, "popstate", rr), this._popstateListener = () => {
              QL && QL.removeEventListener("popstate", rr)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const rr = () => {
              this._capturePageview("hashchange")
            };
            zC(QL, "hashchange", rr), this._hashchangeListener = () => {
              QL && QL.removeEventListener("hashchange", rr)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(rr) {
            var Lr;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = rr, this._enabledServerSide = !!(null === (Lr = this.instance.persistence) || void 0 === Lr ? void 0 : Lr.props[Tr]), this.rageclicks = new QN(rr.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let rr = 5e3;
            return gt(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (rr = this._config.capture_heatmaps.flush_interval_milliseconds), rr
          }
          get isEnabled() {
            return Et(this._config.capture_heatmaps) ? Et(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              Zy.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var rr;
              clearInterval(null !== (rr = this._flushInterval) && void 0 !== rr ? rr : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(rr) {
            if (!rr.ok) return;
            const Lr = rr.config;
            if (!("heatmaps" in Lr)) return;
            const tr = !!Lr.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [Tr]: tr
            }), this._enabledServerSide = tr, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const rr = this._buffer;
            return this._buffer = void 0, rr
          }
          _onDeadClick(rr) {
            vy(rr.originalEvent) && this._onClick(rr.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == UL ? void 0 : UL.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            QL && UL && (this._flushHandler = this._flush.bind(this), zC(QL, XL, this._flushHandler), this._onClickHandler = rr => this._onClick(rr || (null == QL ? void 0 : QL.event)), zC(UL, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = rr => this._onMouseMove(rr || (null == QL ? void 0 : QL.event)), zC(UL, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new lk(this.instance, gk, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), zC(UL, jr, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var rr;
            QL && UL && (this._flushHandler && QL.removeEventListener(XL, this._flushHandler), this._onClickHandler && UL.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && UL.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && UL.removeEventListener(jr, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (rr = this._deadClicksCapture) || void 0 === rr || rr.stop(), this._initialized = !1)
          }
          _getProperties(rr, Lr) {
            const tr = this.instance.scrollManager.scrollY(),
              pr = this.instance.scrollManager.scrollX(),
              sr = this.instance.scrollManager.scrollElement(),
              Kr = function(rr, Lr, tr) {
                let pr = rr;
                for (; pr && ib(pr) && !nb(pr, "body");) {
                  if (pr === tr) return !1;
                  let br;
                  try {
                    var sr, Kr, Cr;
                    br = null === (sr = null !== (Kr = null === (Cr = pr.ownerDocument) || void 0 === Cr ? void 0 : Cr.defaultView) && void 0 !== Kr ? Kr : QL) || void 0 === sr ? void 0 : sr.getComputedStyle(pr).position
                  } catch (rr) {
                    return !1
                  }
                  if (yt(Lr, br)) return !0;
                  pr = Mb(pr)
                }
                return !1
              }(Ab(rr), ["fixed", "sticky"], sr);
            return {
              x: rr.clientX + (Kr ? 0 : pr),
              y: rr.clientY + (Kr ? 0 : tr),
              target_fixed: Kr,
              type: Lr
            }
          }
          _onClick(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var tr;
            if (Fb(rr.target) || !vy(rr)) return;
            const pr = this._getProperties(rr, Lr);
            (null === (tr = this.rageclicks) || void 0 === tr ? void 0 : tr.isRageClick(rr.clientX, rr.clientY, (new Date).getTime())) && sk(Ab(rr), this.instance.config.rageclick) && this._capture(xs(xs({}, pr), {}, {
              type: "rageclick"
            })), this._capture(pr)
          }
          _onMouseMove(rr) {
            !Fb(rr.target) && vy(rr) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(rr, "mousemove"))
            }), 500))
          }
          _capture(rr) {
            if (!QL) return;
            const Lr = this._config.disable_capture_url_hashes ? ys(QL.location.href) : QL.location.href,
              tr = this._config.custom_personal_data_properties,
              pr = this._config.mask_personal_data_properties ? [...hk, ...tr || []] : [],
              sr = Xk(Lr, pr, Gk);
            this._buffer = this._buffer || {}, this._buffer[sr] || (this._buffer[sr] = []), this._buffer[sr].push(rr)
          }
          _flush() {
            this._buffer && !ct(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: lk,
        webVitalsAutocapture: class {
          constructor(rr) {
            var Lr;
            this._instance = rr, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", xs({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((rr, Lr) => xs(xs({}, rr), {}, {
                [`$web_vitals_${Lr.name}_event`]: xs({}, Lr),
                [`$web_vitals_${Lr.name}_value`]: Lr.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = rr => {
              var Lr;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, Et(null == rr ? void 0 : rr.name) || Et(null == rr ? void 0 : rr.value)) return void ky.error("Invalid metric received", rr);
              const tr = "string" == typeof rr.navigationURL ? rr.navigationURL : void 0,
                pr = this._maskedURL(tr);
              if (lt(pr)) return;
              const sr = Yt(rr.navigationId) || "string" == typeof rr.navigationId ? `navigation:${rr.navigationId}` : `url:${pr}`;
              if (this._maxAllowedValue && rr.value >= this._maxAllowedValue) return void ky.error("Ignoring metric with value >= " + this._maxAllowedValue, rr);
              this._buffer.navigationKey !== sr && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), lt(this._buffer.navigationKey) && (this._buffer.navigationKey = sr, this._buffer.url = pr), this._buffer.firstMetricTimestamp = lt(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Kr = null === (Lr = this._instance.sessionManager) || void 0 === Lr ? void 0 : Lr.checkAndGetSessionAndWindowId(!0),
                Cr = xs(xs(xs({}, rr), tr ? {
                  navigationURL: pr
                } : {}), {}, {
                  $current_url: pr,
                  timestamp: Date.now()
                });
              if (delete Cr.entries, gt(rr.attribution) && this.attributionMetrics.indexOf(rr.name) > -1) {
                const Lr = {};
                for (const tr of yy) {
                  const pr = "url" === tr && "string" == typeof rr.attribution[tr] ? this._maskedURL(rr.attribution[tr]) : rr.attribution[tr];
                  lt(pr) || (Lr[tr] = pr)
                }
                Cr.attribution = Lr
              } else delete Cr.attribution;
              lt(Kr) || (Cr.$session_id = Kr.sessionId, Cr.$window_id = Kr.windowId), this._buffer.metrics.push(Cr), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let rr, Lr, tr, pr, sr = !1;
              const Kr = bt.__PosthogExtensions__,
                Cr = null == Kr ? void 0 : Kr.postHogWebVitalsCallbacksByFlavor,
                br = (null == Cr ? void 0 : Cr[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && lt(Cr) ? null == Kr ? void 0 : Kr.postHogWebVitalsCallbacks : void 0);
              if (!lt(br)) {
                const Kr = br.withoutAttribution,
                  Cr = this.attributionMetrics;
                sr = !lt(Kr), rr = Cr.indexOf("LCP") > -1 ? br.onLCP : (null == Kr ? void 0 : Kr.onLCP) || br.onLCP, Lr = Cr.indexOf("CLS") > -1 ? br.onCLS : (null == Kr ? void 0 : Kr.onCLS) || br.onCLS, tr = Cr.indexOf("FCP") > -1 ? br.onFCP : (null == Kr ? void 0 : Kr.onFCP) || br.onFCP, pr = Cr.indexOf("INP") > -1 ? br.onINP : (null == Kr ? void 0 : Kr.onINP) || br.onINP
              }
              if (!(rr && Lr && tr && pr)) return void ky.error("web vitals callbacks not loaded - not starting");
              const kr = {
                  reportSoftNavs: this.useSoftNavs
                },
                Sr = sr && this.attributionMetrics.indexOf("INP") > -1 ? xs(xs({}, kr), {}, {
                  includeProcessedEventEntries: !1
                }) : kr;
              this.allowedMetrics.indexOf("LCP") > -1 && rr(this._addToBuffer.bind(this), kr), this.allowedMetrics.indexOf("CLS") > -1 && Lr(this._addToBuffer.bind(this), kr), this.allowedMetrics.indexOf("FCP") > -1 && tr(this._addToBuffer.bind(this), kr), this.allowedMetrics.indexOf("INP") > -1 && pr(this._addToBuffer.bind(this), Sr), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Lr = this._instance.persistence) || void 0 === Lr ? void 0 : Lr.props[or]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var rr, Lr;
            const tr = gt(this._perfConfig) ? null === (rr = this._perfConfig) || void 0 === rr ? void 0 : rr.web_vitals_allowed_metrics : void 0;
            return Et(tr) ? (null === (Lr = this._instance.persistence) || void 0 === Lr ? void 0 : Lr.props.$web_vitals_allowed_metrics) || Ry : tr
          }
          get flushToCaptureTimeoutMs() {
            return (gt(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const rr = gt(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return it(rr) ? rr ? Ry : [] : xt(rr) ? rr : Ny
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const rr = gt(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != rr && rr
          }
          get _maxAllowedValue() {
            const rr = gt(this._perfConfig) && Yt(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : Sy;
            return rr > 0 && 6e4 >= rr ? Sy : rr
          }
          get isEnabled() {
            const rr = null == rt ? void 0 : rt.protocol;
            if ("http:" !== rr && "https:" !== rr) return ky.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Lr = gt(this._perfConfig) ? this._perfConfig.web_vitals : it(this._perfConfig) ? this._perfConfig : void 0;
            return it(Lr) ? Lr : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (ky.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(rr) {
            if (!rr.ok) return;
            const Lr = rr.config;
            if (!("capturePerformance" in Lr)) return;
            const tr = gt(Lr.capturePerformance) && !!Lr.capturePerformance.web_vitals,
              pr = gt(Lr.capturePerformance) ? Lr.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [or]: tr
            }), this._instance.persistence.register({
              [Ir]: pr
            })), this._enabledServerSide = tr, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(rr) {
            var Lr;
            const tr = bt.__PosthogExtensions__,
              pr = this._callbackFlavor,
              sr = null == tr ? void 0 : tr.postHogWebVitalsCallbacksByFlavor;
            (null == sr ? void 0 : sr[pr]) || "web-vitals" === pr && lt(sr) && (null == tr ? void 0 : tr.postHogWebVitalsCallbacks) ? rr() : null == tr || null === (Lr = tr.loadExternalDependency) || void 0 === Lr || Lr.call(tr, this._instance, pr, (Lr => {
              Lr ? ky.error("failed to load script", Lr) : rr()
            }))
          }
          _maskedURL(rr) {
            const Lr = rr || (null == QL ? void 0 : QL.location.href);
            if (!Lr) return void ky.error("Could not determine current URL");
            const tr = this._instance.config.disable_capture_url_hashes ? ys(Lr) : Lr,
              pr = this._instance.config.custom_personal_data_properties,
              sr = this._instance.config.mask_personal_data_properties ? [...hk, ...pr || []] : [];
            return Xk(tr, sr, Gk)
          }
        }
      },
      Tq = {
        exceptionObserver: class {
          constructor(rr) {
            var Lr;
            this._startCapturing = () => {
              var rr;
              if (!QL || !this.isEnabled || !(null === (rr = bt.__PosthogExtensions__) || void 0 === rr ? void 0 : rr.errorWrappingFunctions)) return;
              const Lr = bt.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                tr = bt.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                pr = bt.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Lr(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = tr(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = pr(this.captureException.bind(this)))
              } catch (rr) {
                py.error("failed to start", rr), this._stopCapturing()
              }
            }, this._instance = rr, this._remoteEnabled = !!(null === (Lr = this._instance.persistence) || void 0 === Lr ? void 0 : Lr.props[Jr]), this._rateLimiter = new Qt(xs(xs({}, function() {
              let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Lr, tr, pr, sr;
              return {
                refillRate: null !== (Lr = null !== (tr = rr.exceptionRateLimiterRefillRate) && void 0 !== tr ? tr : rr.__exceptionRateLimiterRefillRate) && void 0 !== Lr ? Lr : 1,
                bucketSize: null !== (pr = null !== (sr = rr.exceptionRateLimiterBucketSize) && void 0 !== sr ? sr : rr.__exceptionRateLimiterBucketSize) && void 0 !== pr ? pr : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: py
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const rr = this._instance.config.capture_exceptions;
            let Lr = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return gt(rr) ? Lr = xs(xs({}, Lr), rr) : (lt(rr) ? this._remoteEnabled : rr) && (Lr = xs(xs({}, Lr), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Lr
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (py.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(rr) {
            var Lr, tr, pr;
            (null === (Lr = bt.__PosthogExtensions__) || void 0 === Lr ? void 0 : Lr.errorWrappingFunctions) ? rr(): null === (tr = bt.__PosthogExtensions__) || void 0 === tr || null === (pr = tr.loadExternalDependency) || void 0 === pr || pr.call(tr, this._instance, "exception-autocapture", (Lr => {
              if (Lr) return py.error("failed to load script", Lr);
              rr()
            }))
          }
          _stopCapturing() {
            var rr, Lr, tr;
            null === (rr = this._unwrapOnError) || void 0 === rr || rr.call(this), this._unwrapOnError = void 0, null === (Lr = this._unwrapUnhandledRejection) || void 0 === Lr || Lr.call(this), this._unwrapUnhandledRejection = void 0, null === (tr = this._unwrapConsoleError) || void 0 === tr || tr.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(rr) {
            if (!rr.ok) return;
            const Lr = rr.config;
            "autocaptureExceptions" in Lr && (this._remoteEnabled = !!Lr.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Jr]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(rr) {
            try {
              var Lr, tr, pr;
              const sr = null !== (Lr = null == rr || null === (tr = rr.$exception_list) || void 0 === tr || null === (tr = tr[0]) || void 0 === tr ? void 0 : tr.type) && void 0 !== Lr ? Lr : "Exception";
              if (this._rateLimiter.consumeRateLimit(sr)) return void py.info("Skipping exception capture because of client rate limiting.", {
                exception: sr
              });
              null === (pr = this._instance.exceptions) || void 0 === pr || pr.sendExceptionEvent(rr)
            } catch (rr) {}
          }
        },
        exceptions: class {
          constructor(rr) {
            var Lr, tr;
            this._suppressionRules = [], this._errorPropertiesBuilder = new Es([new zs, new kK, new rK, new Us, new CK, new KK, new tK, new bK], function(rr) {
              for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
              return function(Lr) {
                let pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const sr = [],
                  Kr = Lr.split("\n"),
                  Cr = Math.min(Kr.length, pr + 1e3),
                  br = [];
                for (let Rr = pr; Cr > Rr; Rr++) {
                  const Lr = Kr[Rr];
                  if (Lr.length > 1024) continue;
                  const pr = Is.test(Lr) ? Lr.replace(Is, "$1") : Lr;
                  if (!pr.match(/\S*Error: /)) {
                    for (const Lr of tr) {
                      const tr = Lr(pr, rr);
                      if (tr) {
                        sr.push(tr);
                        const rr = Ms(sr);
                        if (rr) {
                          for (let Lr = br.length - 1; Lr >= 0; Lr--) {
                            const tr = br[Lr];
                            if (rr.start >= tr.start + tr.length) break;
                            br.pop()
                          }
                          br.push(rr)
                        }
                        break
                      }
                    }
                    if (Qs(sr, br) >= 50) break
                  }
                }
                const kr = [...br].sort(((rr, Lr) => Lr.start - rr.start)),
                  Sr = kr[kr.length - 1];
                if (Sr) {
                  const rr = ms(sr, Sr);
                  sr.splice(Sr.start - rr, rr);
                  for (const Lr of kr) Lr.start -= rr
                }
                for (const rr of kr) hs(sr, rr);
                return br.some((rr => 0 === rr.start && sr.length === rr.length)) && function(rr) {
                    const Lr = rr.map((rr => `${rr.function}|${rr.filename}|${rr.lineno}|${rr.colno}|${rr.module}`));
                    let tr = 0;
                    for (let pr = 1; Lr.length > pr; pr++) Vs(Lr, pr, tr) && (tr = pr);
                    rr.push(...rr.splice(0, tr))
                  }(sr),
                  function(rr) {
                    if (!rr.length) return [];
                    const Lr = Array.from(rr);
                    return Lr.reverse(), Lr.slice(0, 50).map((rr => {
                      return xs(xs({}, rr), {}, {
                        filename: rr.filename || (tr = Lr, tr[tr.length - 1] || {}).filename,
                        function: rr.function || "?"
                      });
                      var tr
                    }))
                  }(sr)
              }
            }("web:javascript", os, ds)), this._instance = rr, this._suppressionRules = null !== (Lr = null === (tr = this._instance.persistence) || void 0 === tr ? void 0 : tr.get_property("$error_tracking_suppression_rules")) && void 0 !== Lr ? Lr : [], this._exceptionStepsConfig = qK(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new BK(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = qK(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(rr) {
            var Lr, tr, pr;
            if (!rr.ok) return;
            const sr = rr.config;
            if (!("errorTracking" in sr)) return;
            const Kr = null !== (Lr = null === (tr = sr.errorTracking) || void 0 === tr ? void 0 : tr.suppressionRules) && void 0 !== Lr ? Lr : [],
              Cr = null === (pr = sr.errorTracking) || void 0 === pr ? void 0 : pr.captureExtensionExceptions;
            this._suppressionRules = Kr, this._instance.persistence && this._instance.persistence.register({
              [Wr]: this._suppressionRules,
              [Pr]: Cr
            })
          }
          get _captureExtensionExceptions() {
            var rr;
            const Lr = !!this._instance.get_property(Pr),
              tr = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (rr = null != tr ? tr : Lr) && void 0 !== rr && rr
          }
          buildProperties(rr, Lr) {
            return this._errorPropertiesBuilder.buildFromUnknown(rr, {
              syntheticException: null == Lr ? void 0 : Lr.syntheticException,
              mechanism: {
                handled: null == Lr ? void 0 : Lr.handled
              }
            })
          }
          addExceptionStep(rr, Lr) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!ft(rr) || 0 === rr.trim().length) return void Vy.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: tr,
                droppedKeys: pr
              } = function(rr) {
                if (!rr) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Lr = [];
                return {
                  sanitizedProperties: Object.keys(rr).reduce(((tr, pr) => NK.has(pr) ? (Lr.push(pr), tr) : (tr[pr] = rr[pr], tr)), {}),
                  droppedKeys: Lr
                }
              }(this._coerceExceptionStepProperties(Lr));
              pr.length > 0 && Vy.warn("Ignoring reserved exception step fields", {
                droppedKeys: pr
              }), this._exceptionStepsBuffer.add(xs({
                [SK]: rr,
                [RK]: (new Date).toISOString()
              }, tr))
            } catch (rr) {
              Vy.error("Failed to add exception step. Ignoring breadcrumb.", rr)
            }
          }
          sendExceptionEvent(rr) {
            try {
              const Lr = rr.$exception_list;
              if (this._isExceptionList(Lr)) {
                if (this._matchesSuppressionRule(Lr)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void Vy.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Lr)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void Vy.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Lr)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void Vy.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Lr)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void Vy.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const tr = this._exceptionStepsConfig.enabled && Et(rr.$exception_steps) ? this._addBufferedExceptionSteps(rr) : rr,
                pr = function() {
                  if ("u" > typeof process) {
                    var rr;
                    const Lr = null === (rr = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === rr ? void 0 : rr.trim();
                    if (Lr) return Lr
                  }
                  const Lr = globalThis._posthogReleaseId;
                  return "string" == typeof Lr && Lr.length > 0 ? Lr : void 0
                }();
              pr && (tr.$release_id = pr);
              try {
                const rr = this._instance.capture("$exception", tr, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return rr && this._exceptionStepsBuffer.clear(), rr
              } catch (rr) {
                return Qy(rr) || Vy.error("Failed to capture exception event. Dropping this exception.", rr), void this._exceptionStepsBuffer.clear()
              }
            } catch (rr) {
              return void(Qy(rr) || Vy.error("Failed to process exception event. Ignoring this exception.", rr))
            }
          }
          _addBufferedExceptionSteps(rr) {
            try {
              const Lr = this._exceptionStepsBuffer.getAttachable();
              return 0 === Lr.length ? rr : xs(xs({}, rr), {}, {
                $exception_steps: Lr
              })
            } catch (sr) {
              return Vy.error("Failed to read buffered exception steps. Capturing exception without steps.", sr), rr
            }
          }
          _addDroppedExceptionStep(rr) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [SK]: rr,
              [RK]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(rr) {
            return gt(rr) ? xs({}, rr) : {}
          }
          _getExceptionStepsConfig() {
            var rr, Lr;
            return null !== (rr = null === (Lr = this._instance.config.error_tracking) || void 0 === Lr ? void 0 : Lr.exception_steps) && void 0 !== rr ? rr : {}
          }
          _matchesSuppressionRule(rr) {
            if (0 === rr.length) return !1;
            try {
              const Lr = rr.reduce(((rr, Lr) => {
                let {
                  type: tr,
                  value: pr
                } = Lr;
                return ft(tr) && tr.length > 0 && rr.$exception_types.push(tr), ft(pr) && pr.length > 0 && rr.$exception_values.push(pr), rr
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((rr => {
                const tr = rr.values.map((rr => {
                  const tr = CN[rr.operator],
                    pr = Lr[rr.key];
                  if (!tr || !pr) return !1;
                  const sr = xt(rr.value) ? rr.value : [rr.value];
                  return sr.length > 0 && tr(sr, pr)
                }));
                return "OR" === rr.type ? tr.some(Boolean) : tr.every(Boolean)
              }))
            } catch (rr) {
              return Vy.warn("Failed to evaluate suppression rules. Capturing the exception.", rr), !1
            }
          }
          _isExtensionException(rr) {
            const Lr = rr.flatMap((rr => {
                var Lr, tr;
                return null !== (Lr = null === (tr = rr.stacktrace) || void 0 === tr ? void 0 : tr.frames) && void 0 !== Lr ? Lr : []
              })),
              tr = Lr.filter((rr => {
                let {
                  filename: Lr
                } = rr;
                return !!Lr && rq.some((rr => Lr.startsWith(rr)))
              }));
            return 0 !== tr.length && (!tr.every((rr => {
              let {
                filename: Lr
              } = rr;
              return !!Lr && Lr.startsWith(zy)
            })) || rr.some((rr => {
              let {
                type: Lr,
                value: tr
              } = rr;
              return "NoResponse" === Lr || ft(tr) && Uy.some((rr => {
                let {
                  value: Lr,
                  exact: pr
                } = rr;
                return pr ? tr === Lr : tr.includes(Lr)
              }))
            })) && !Lr.some((rr => {
              let {
                in_app: Lr,
                filename: tr
              } = rr;
              return Lr && !(null == tr ? void 0 : tr.startsWith(zy))
            })))
          }
          _isInjectedBrowserScriptException(rr) {
            return rr.some((rr => {
              let {
                value: Lr
              } = rr;
              return ft(Lr) && Lq.some((rr => Lr.includes(rr)))
            }))
          }
          _isPostHogException(rr) {
            if (rr.length > 0) {
              var Lr, tr, pr, sr;
              const Kr = null !== (Lr = null === (tr = rr[0].stacktrace) || void 0 === tr ? void 0 : tr.frames) && void 0 !== Lr ? Lr : [],
                Cr = Kr[Kr.length - 1];
              return null !== (pr = null == Cr || null === (sr = Cr.filename) || void 0 === sr ? void 0 : sr.includes("posthog.com/static")) && void 0 !== pr && pr
            }
            return !1
          }
          _isExceptionList(rr) {
            return !Et(rr) && xt(rr)
          }
        }
      },
      Jq = xs({
        productTours: class {
          get _persistence() {
            return this._instance.persistence
          }
          constructor(rr) {
            this._productTourManager = null, this._cachedTours = null, this._instance = rr
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(rr) {
            if (!rr.ok) return;
            const Lr = rr.config;
            if ("productTours" in Lr) {
              var tr, pr;
              if (this._persistence && this._persistence.register({
                  [Ar]: !!Lr.productTours
                }), !xy(this._instance)) return !this._productTourManager && Et(null === (tr = this._persistence) || void 0 === tr ? void 0 : tr.props.ph_product_tours) || wy.info("product tours disabled; stopping and clearing cached tours"), null === (pr = this._productTourManager) || void 0 === pr || pr.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && xy(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(rr) {
            var Lr, tr, pr;
            (null === (Lr = bt.__PosthogExtensions__) || void 0 === Lr ? void 0 : Lr.generateProductTours) ? rr(): null === (tr = bt.__PosthogExtensions__) || void 0 === tr || null === (pr = tr.loadExternalDependency) || void 0 === pr || pr.call(tr, this._instance, "product-tours", (Lr => {
              Lr ? wy.error("Could not load product tours script", Lr) : rr()
            }))
          }
          _startProductTours() {
            var rr;
            !this._productTourManager && (null === (rr = bt.__PosthogExtensions__) || void 0 === rr ? void 0 : rr.generateProductTours) && (this._productTourManager = bt.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (xt(this._cachedTours) && !Lr) return void rr(this._cachedTours, {
              isLoaded: !0
            });
            const tr = this._persistence;
            if (tr) {
              const pr = tr.props[NL];
              if (xt(pr) && !Lr) return this._cachedTours = pr, void rr(pr, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Lr => {
                if (!xy(this._instance)) return void rr([], {
                  isLoaded: !0
                });
                const pr = Lr.statusCode;
                if (200 !== pr || !Lr.json) {
                  const tr = `Product Tours API could not be loaded, status: ${pr}`;
                  return 0 === pr ? Lr.error || wy.warn(tr) : wy.error(tr), void rr([], {
                    isLoaded: !1,
                    error: tr
                  })
                }
                const sr = xt(Lr.json.product_tours) ? Lr.json.product_tours : [];
                this._cachedTours = sr, tr && tr.register({
                  [NL]: sr
                }), rr(sr, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(rr) {
            Et(this._productTourManager) ? rr([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(rr)
          }
          showProductTour(rr) {
            var Lr;
            null === (Lr = this._productTourManager) || void 0 === Lr || Lr.showTourById(rr)
          }
          previewTour(rr) {
            this._productTourManager ? this._productTourManager.previewTour(rr) : this._loadScript((() => {
              var Lr;
              this._startProductTours(), null === (Lr = this._productTourManager) || void 0 === Lr || Lr.previewTour(rr)
            }))
          }
          dismissProductTour() {
            var rr;
            null === (rr = this._productTourManager) || void 0 === rr || rr.dismissTour("user_clicked_skip")
          }
          nextStep() {
            var rr;
            null === (rr = this._productTourManager) || void 0 === rr || rr.nextStep()
          }
          previousStep() {
            var rr;
            null === (rr = this._productTourManager) || void 0 === rr || rr.previousStep()
          }
          clearCache() {
            var rr;
            this._cachedTours = null, null === (rr = this._persistence) || void 0 === rr || rr.unregister("ph_product_tours")
          }
          resetTour(rr) {
            var Lr;
            null === (Lr = this._productTourManager) || void 0 === Lr || Lr.resetTour(rr)
          }
          resetAllTours() {
            var rr;
            null === (rr = this._productTourManager) || void 0 === rr || rr.resetAllTours()
          }
          cancelPendingTour(rr) {
            var Lr;
            null === (Lr = this._productTourManager) || void 0 === Lr || Lr.cancelPendingTour(rr)
          }
        }
      }, iq),
      Wq = {
        siteApps: class {
          constructor(rr) {
            this._instance = rr, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(rr, Lr) {
            if (!Lr) return;
            const tr = this.globalsForEvent(Lr);
            this._bufferedInvocations.push(tr), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var rr;
            return null === (rr = bt._POSTHOG_REMOTE_CONFIG) || void 0 === rr || null === (rr = rr[this._instance.config.token]) || void 0 === rr ? void 0 : rr.siteApps
          }
          initialize() {
            if (this.isEnabled) {
              const rr = this._instance._addCaptureHook(this._eventCollector.bind(this));
              this._stopBuffering = () => {
                rr(), this._bufferedInvocations = [], this._stopBuffering = void 0
              }
            }
          }
          globalsForEvent(rr) {
            var Lr, tr, pr, sr, Kr, Cr, br;
            if (!rr) throw new Error("Event payload is required");
            const kr = {},
              Sr = this._instance.get_property("$groups") || [],
              Rr = this._instance.get_property("$stored_group_properties") || {};
            for (const [qr, Br] of Object.entries(Rr)) kr[qr] = {
              id: Sr[qr],
              type: qr,
              properties: Br
            };
            const {
              $set_once: Nr,
              $set: yr
            } = rr;
            return {
              event: xs(xs({}, YK(rr, jy)), {}, {
                properties: xs(xs(xs({}, rr.properties), yr ? {
                  $set: xs(xs({}, null !== (Lr = null === (tr = rr.properties) || void 0 === tr ? void 0 : tr.$set) && void 0 !== Lr ? Lr : {}), yr)
                } : {}), Nr ? {
                  $set_once: xs(xs({}, null !== (pr = null === (sr = rr.properties) || void 0 === sr ? void 0 : sr.$set_once) && void 0 !== pr ? pr : {}), Nr)
                } : {}),
                elements_chain: null !== (Kr = null === (Cr = rr.properties) || void 0 === Cr ? void 0 : Cr.$elements_chain) && void 0 !== Kr ? Kr : "",
                distinct_id: null === (br = rr.properties) || void 0 === br ? void 0 : br.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: kr
            }
          }
          _prepareElementForSiteApp(rr) {
            var Lr;
            const tr = null === (Lr = rr.tagName) || void 0 === Lr ? void 0 : Lr.toLowerCase();
            return "style" === tr && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(rr) || (gy.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === tr && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(rr) || (gy.error("prepare_external_dependency_script returned null"), null) : rr
          }
          _patchSiteAppElementInsertionMethods() {
            var rr, Lr, tr, pr, sr, Kr, Cr, br;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const kr = null == UL ? void 0 : UL.defaultView,
              Sr = null == kr || null === (rr = kr.Node) || void 0 === rr ? void 0 : rr.prototype;
            if (!kr || !Sr) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Rr = [],
              Nr = this,
              yr = new WeakSet,
              qr = (rr, Lr, tr) => {
                if (!(null == rr ? void 0 : rr[Lr])) return;
                const pr = rr[Lr];
                rr[Lr] = tr(pr), Rr.push((() => {
                  rr[Lr] = pr
                }))
              },
              Br = rr => {
                if (yr.has(rr)) return rr;
                const Lr = Nr._prepareElementForSiteApp(rr);
                return Lr && yr.add(Lr), Lr
              },
              ar = rr => rr.map((rr => "string" == typeof rr ? rr : Br(rr))).filter((rr => !Ht(rr)));
            return qr(Sr, "appendChild", (rr => function(Lr) {
              const tr = Br(Lr);
              return tr ? rr.call(this, tr) : Lr
            })), qr(Sr, "insertBefore", (rr => function(Lr, tr) {
              const pr = Br(Lr);
              return pr ? rr.call(this, pr, tr) : Lr
            })), qr(Sr, "replaceChild", (rr => function(Lr, tr) {
              const pr = Br(Lr);
              return pr ? rr.call(this, pr, tr) : tr
            })), [null === (Lr = kr.Element) || void 0 === Lr ? void 0 : Lr.prototype, null === (tr = kr.Document) || void 0 === tr ? void 0 : tr.prototype, null === (pr = kr.DocumentFragment) || void 0 === pr ? void 0 : pr.prototype].forEach((rr => {
              qr(rr, "append", (rr => function() {
                for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
                return rr.apply(this, ar(tr))
              })), qr(rr, "prepend", (rr => function() {
                for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
                return rr.apply(this, ar(tr))
              }))
            })), [null === (sr = kr.Element) || void 0 === sr ? void 0 : sr.prototype, null === (Kr = kr.CharacterData) || void 0 === Kr ? void 0 : Kr.prototype, null === (Cr = kr.DocumentType) || void 0 === Cr ? void 0 : Cr.prototype].forEach((rr => {
              qr(rr, "before", (rr => function() {
                for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
                return rr.apply(this, ar(tr))
              })), qr(rr, "after", (rr => function() {
                for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
                return rr.apply(this, ar(tr))
              })), qr(rr, "replaceWith", (rr => function() {
                for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
                const sr = ar(tr);
                return tr.length && !sr.length ? void 0 : rr.apply(this, sr)
              }))
            })), qr(null === (br = kr.Element) || void 0 === br ? void 0 : br.prototype, "insertAdjacentElement", (rr => function(Lr, tr) {
              const pr = Br(tr);
              return pr ? rr.call(this, Lr, pr) : null
            })), this._restoreSiteAppElementPatches = () => {
              Rr.forEach((rr => rr())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let rr = !1;
            return () => {
              var Lr;
              rr || (rr = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Lr = this._restoreSiteAppElementPatches) || void 0 === Lr || Lr.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(rr) {
            let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const tr = this._patchSiteAppElementInsertionMethods();
            try {
              const pr = rr(tr);
              return Lr && tr(), pr
            } catch (rr) {
              throw tr(), rr
            }
          }
          setupSiteApp(rr) {
            const Lr = this.apps[rr.id],
              tr = () => {
                var tr;
                !Lr.errored && this._bufferedInvocations.length && (gy.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${rr.id}`), this._bufferedInvocations.forEach((rr => this._runWithPreparedSiteAppElements((() => {
                  var tr;
                  return null === (tr = Lr.processEvent) || void 0 === tr ? void 0 : tr.call(Lr, rr)
                })))), Lr.processedBuffer = !0), Object.values(this.apps).every((rr => rr.processedBuffer || rr.errored)) && (null === (tr = this._stopBuffering) || void 0 === tr || tr.call(this))
              };
            let pr = !1;
            const sr = sr => {
              Lr.errored = !sr, Lr.loaded = !0, gy.info(`Site app with id ${rr.id} ${sr?"loaded":"errored"}`), pr && tr()
            };
            try {
              const {
                processEvent: tr
              } = this._runWithPreparedSiteAppElements((Lr => rr.init({
                posthog: this._instance,
                callback(rr) {
                  Lr(), sr(rr)
                }
              })), !1);
              tr && (Lr.processEvent = tr), pr = !0
            } catch (Lr) {
              gy.error(cy + rr.id, Lr), sr(!1)
            }
            if (pr && Lr.loaded) try {
              tr()
            } catch (tr) {
              gy.error(`Error while processing buffered events PostHog app with config id ${rr.id}`, tr), Lr.errored = !0
            }
          }
          _setupSiteApps() {
            const rr = this.siteAppLoaders || [];
            for (const Lr of rr) this.apps[Lr.id] = {
              id: Lr.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Lr of rr) this.setupSiteApp(Lr)
          }
          _onCapturedEvent(rr) {
            if (0 === Object.keys(this.apps).length) return;
            const Lr = this.globalsForEvent(rr);
            for (const tr of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var rr;
                return null === (rr = tr.processEvent) || void 0 === rr ? void 0 : rr.call(tr, Lr)
              }))
            } catch (Lr) {
              gy.error(`Error while processing event ${rr.event} for site app ${tr.id}`, Lr)
            }
          }
          onRemoteConfig(rr) {
            var Lr, tr, pr;
            if (null === (Lr = this.siteAppLoaders) || void 0 === Lr ? void 0 : Lr.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (rr => this._onCapturedEvent(rr)))) : void gy.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (tr = this._stopBuffering) || void 0 === tr || tr.call(this), !rr.ok) return;
            const sr = rr.config;
            if (null === (pr = sr.siteApps) || void 0 === pr ? void 0 : pr.length)
              if (this.isEnabled)
                for (const {
                    id: br,
                    url: kr
                  }
                  of sr.siteApps) {
                  var Kr, Cr;
                  bt[`__$$ph_site_app_${br}`] = this._instance, null === (Kr = bt.__PosthogExtensions__) || void 0 === Kr || null === (Cr = Kr.loadSiteApp) || void 0 === Cr || Cr.call(Kr, this._instance, kr, (rr => {
                    if (rr) return gy.error(cy + br, rr)
                  }))
                } else gy.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      Pq = {
        tracingHeaders: class {
          constructor(rr) {
            this._instance = rr, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const rr = this._syncHostnamesForPatch();
              var Lr, tr;
              rr ? (lt(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Lr = bt.__PosthogExtensions__) || void 0 === Lr || null === (Lr = Lr.tracingHeadersPatchFns) || void 0 === Lr ? void 0 : Lr._patchXHR(rr, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), lt(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (tr = bt.__PosthogExtensions__) || void 0 === tr || null === (tr = tr.tracingHeadersPatchFns) || void 0 === tr ? void 0 : tr._patchFetch(rr, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(rr) {
            var Lr, tr, pr;
            (null === (Lr = bt.__PosthogExtensions__) || void 0 === Lr ? void 0 : Lr.tracingHeadersPatchFns) ? rr(): null === (tr = bt.__PosthogExtensions__) || void 0 === tr || null === (pr = tr.loadExternalDependency) || void 0 === pr || pr.call(tr, this._instance, "tracing-headers", (Lr => {
              if (Lr) return by.error("failed to load script", Lr);
              rr()
            }))
          }
          _getConfiguredHostnames() {
            var rr, Lr;
            return null !== (rr = null !== (Lr = this._instance.config.tracing_headers) && void 0 !== Lr ? Lr : this._instance.config.addTracingHeaders) && void 0 !== rr ? rr : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const rr = this._getConfiguredHostnames();
            return xt(rr) ? (xt(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...rr) : this._hostnamesForPatch = [...rr], rr.length > 0 ? this._hostnamesForPatch : void 0) : (xt(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = rr || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var rr, Lr;
            null === (rr = this._restoreXHRPatch) || void 0 === rr || rr.call(this), null === (Lr = this._restoreFetchPatch) || void 0 === Lr || Lr.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      oq = xs({
        surveys: class extends Hy {
          constructor(rr) {
            var Lr;
            super(new Dy(rr), (Lr = rr, {
              get projectToken() {
                return Lr.config.token
              },
              kv: new ny(Lr)
            })), this._instance = rr
          }
          _sendSurveysRequest(rr, Lr) {
            const tr = Lr.query ? HR(rr, Lr.query) : rr;
            return new Promise((rr => {
              var pr;
              this._instance._send_request({
                method: Lr.method,
                url: this._instance.requestRouter.endpointFor(null !== (pr = Lr.target) && void 0 !== pr ? pr : "api", tr),
                data: Lr.body,
                headers: Lr.headers,
                timeout: Lr.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Lr.transport,
                compression: Lr.compression,
                timestampMode: Lr.sentAt,
                callback: rr
              })
            }))
          }
        }
      }, iq),
      Oq = {
        toolbar: class {
          constructor(rr) {
            this.instance = rr
          }
          _setToolbarState(rr) {
            bt.ph_toolbar_state = rr
          }
          _getToolbarState() {
            var rr;
            return null !== (rr = bt.ph_toolbar_state) && void 0 !== rr ? rr : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var pr, sr;
            if (UC(this.instance.config)) return !1;
            if (!QL || !UL) return !1;
            rr = null !== (pr = rr) && void 0 !== pr ? pr : QL.location, tr = null !== (sr = tr) && void 0 !== sr ? sr : QL.history;
            try {
              if (!Lr) {
                try {
                  QL.localStorage.setItem("test", "test"), QL.localStorage.removeItem("test")
                } catch (rr) {
                  return !1
                }
                Lr = null == QL ? void 0 : QL.localStorage
              }
              const pr = Ty || Mk(rr.hash, "__posthog") || Mk(rr.hash, "state");
              let sr;
              const Kr = pr ? qs((() => JSON.parse(atob(decodeURIComponent(pr))))) || qs((() => JSON.parse(decodeURIComponent(pr)))) : null;
              return Kr && "ph_authorize" === Kr.action ? (sr = Kr, sr.source = "url", sr && Object.keys(sr).length > 0 && (Kr.desiredHash ? rr.hash = Kr.desiredHash : tr ? tr.replaceState(tr.state, "", rr.pathname + rr.search) : rr.hash = "")) : (sr = JSON.parse(Lr.getItem(Jy) || "{}"), sr.source = "localstorage", delete sr.userIntent), !(!sr.token || this.instance.config.token !== sr.token || (this.loadToolbar(sr), 0))
            } catch (rr) {
              return !1
            }
          }
          _callLoadToolbar(rr) {
            const Lr = bt.ph_load_toolbar || bt.ph_load_editor;
            !Et(Lr) && jt(Lr) ? Lr(rr, this.instance) : Wy.warn("No toolbar load function found")
          }
          loadToolbar(rr) {
            const Lr = !!(null == UL ? void 0 : UL.getElementById("__POSTHOG_TOOLBAR__"));
            if (!QL || Lr) return !1;
            const tr = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              pr = xs(xs({
                token: this.instance.config.token
              }, rr), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, tr ? {
                instrument: !1
              } : {});
            if (QL.localStorage.setItem(Jy, JSON.stringify(xs(xs({}, pr), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(pr);
            else if (0 === this._getToolbarState()) {
              var sr, Kr;
              this._setToolbarState(1), null === (sr = bt.__PosthogExtensions__) || void 0 === sr || null === (Kr = sr.loadExternalDependency) || void 0 === Kr || Kr.call(sr, this.instance, "toolbar", (rr => {
                if (rr) return Wy.error("[Toolbar] Failed to load", rr), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(pr)
              })), zC(QL, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(pr)
              }))
            }
            return !0
          }
          _loadEditor(rr) {
            return this.loadToolbar(rr)
          }
          maybeLoadEditor() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(rr, Lr, tr)
          }
        }
      },
      Aq = xs({
        experiments: class rr {
          get _config() {
            return this._instance.config
          }
          constructor(Lr) {
            var tr = this;
            this._instance = Lr, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Lr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              tr.getWebExperiments((Lr => {
                rr._logInfo("retrieved web experiments from the server"), tr._flagToExperiments = new Map, Lr.forEach((Lr => {
                  if (Lr.feature_flag_key) {
                    var pr;
                    tr._flagToExperiments && (rr._logInfo("setting flag key ", Lr.feature_flag_key, " to web experiment ", Lr), null === (pr = tr._flagToExperiments) || void 0 === pr || pr.set(Lr.feature_flag_key, Lr));
                    const sr = tr._instance.getFeatureFlag(Lr.feature_flag_key);
                    ft(sr) && Lr.variants[sr] && tr._applyTransforms(Lr.name, sr, Lr.variants[sr].transforms)
                  } else if (Lr.variants)
                    for (const sr in Lr.variants) {
                      const pr = Lr.variants[sr];
                      rr._matchesTestVariant(pr, tr._instance) && tr._applyTransforms(Lr.name, sr, pr.transforms)
                    }
                }))
              }), Lr)
            }, this._instance.onFeatureFlags((rr => {
              this.onFeatureFlags(rr)
            }))
          }
          initialize() {}
          onFeatureFlags(Lr) {
            if (this._is_bot()) rr._logInfo(tq);
            else if (!this._config.disable_web_experiments) {
              if (Et(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              rr._logInfo("applying feature flags", Lr), Lr.forEach((rr => {
                var Lr;
                if (this._flagToExperiments && (null === (Lr = this._flagToExperiments) || void 0 === Lr ? void 0 : Lr.has(rr))) {
                  var tr;
                  const Lr = this._instance.getFeatureFlag(rr),
                    pr = null === (tr = this._flagToExperiments) || void 0 === tr ? void 0 : tr.get(rr);
                  Lr && (null == pr ? void 0 : pr.variants[Lr]) && this._applyTransforms(pr.name, Lr, pr.variants[Lr].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Lr = rr.getWindowLocation();
            if (null == Lr ? void 0 : Lr.search) {
              const tr = Ik(null == Lr ? void 0 : Lr.search, "__experiment_id"),
                pr = Ik(null == Lr ? void 0 : Lr.search, "__experiment_variant");
              tr && pr && (rr._logInfo(`previewing web experiments ${tr} && ${pr}`), this.getWebExperiments((rr => {
                this._showPreviewWebExperiment(parseInt(tr), pr, rr)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(rr, Lr, tr) {
            if (this._config.disable_web_experiments && !tr) return rr([]);
            const pr = this._instance.get_property("$web_experiments");
            if (pr && !Lr) return rr(pr);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Lr => rr(200 === Lr.statusCode && Lr.json && Lr.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Lr, tr, pr) {
            const sr = pr.filter((rr => rr.id === Lr));
            sr && sr.length > 0 && (rr._logInfo(`Previewing web experiment [${sr[0].name}] with variant [${tr}]`), this._applyTransforms(sr[0].name, tr, sr[0].variants[tr].transforms))
          }
          static _matchesTestVariant(Lr, tr) {
            return !Et(Lr.conditions) && rr._matchUrlConditions(Lr, tr) && rr._matchUTMConditions(Lr)
          }
          static _matchUrlConditions(Lr, tr) {
            var pr;
            if (Et(Lr.conditions) || Et(null === (pr = Lr.conditions) || void 0 === pr ? void 0 : pr.url)) return !0;
            const sr = rr.getWindowLocation();
            if (sr) {
              var Kr, Cr, br;
              const rr = Yb(tr, sr.href);
              return !(null === (Kr = Lr.conditions) || void 0 === Kr ? void 0 : Kr.url) || pq[null !== (Cr = null === (br = Lr.conditions) || void 0 === br ? void 0 : br.urlMatchType) && void 0 !== Cr ? Cr : "icontains"](Lr.conditions.url, rr)
            }
            return !1
          }
          static getWindowLocation() {
            return null == QL ? void 0 : QL.location
          }
          static _matchUTMConditions(rr) {
            var Lr;
            if (Et(rr.conditions) || Et(null === (Lr = rr.conditions) || void 0 === Lr ? void 0 : Lr.utm)) return !0;
            const tr = Vk();
            if (tr.utm_source) {
              var pr, sr, Kr, Cr, br, kr, Sr, Rr;
              const Lr = !(null === (pr = rr.conditions) || void 0 === pr || null === (pr = pr.utm) || void 0 === pr ? void 0 : pr.utm_campaign) || (null === (sr = rr.conditions) || void 0 === sr || null === (sr = sr.utm) || void 0 === sr ? void 0 : sr.utm_campaign) == tr.utm_campaign,
                Nr = !(null === (Kr = rr.conditions) || void 0 === Kr || null === (Kr = Kr.utm) || void 0 === Kr ? void 0 : Kr.utm_source) || (null === (Cr = rr.conditions) || void 0 === Cr || null === (Cr = Cr.utm) || void 0 === Cr ? void 0 : Cr.utm_source) == tr.utm_source,
                yr = !(null === (br = rr.conditions) || void 0 === br || null === (br = br.utm) || void 0 === br ? void 0 : br.utm_medium) || (null === (kr = rr.conditions) || void 0 === kr || null === (kr = kr.utm) || void 0 === kr ? void 0 : kr.utm_medium) == tr.utm_medium,
                qr = !(null === (Sr = rr.conditions) || void 0 === Sr || null === (Sr = Sr.utm) || void 0 === Sr ? void 0 : Sr.utm_term) || (null === (Rr = rr.conditions) || void 0 === Rr || null === (Rr = Rr.utm) || void 0 === Rr ? void 0 : Rr.utm_term) == tr.utm_term;
              return Lr && yr && qr && Nr
            }
            return !1
          }
          static _logInfo(rr) {
            for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
            OC.info(`[WebExperiments] ${rr}`, tr)
          }
          _applyTransforms(Lr, tr, pr) {
            this._is_bot() ? rr._logInfo(tq) : "control" !== tr ? pr.forEach((pr => {
              if (pr.selector) {
                var sr;
                rr._logInfo(`applying transform of variant ${tr} for experiment ${Lr} `, pr);
                const Kr = null === (sr = document) || void 0 === sr ? void 0 : sr.querySelectorAll(pr.selector);
                null == Kr || Kr.forEach((rr => {
                  const Lr = rr;
                  pr.html && (Lr.innerHTML = pr.html), pr.css && Lr.setAttribute("style", pr.css)
                }))
              }
            })) : rr._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return zL && this._instance ? rN(zL, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, iq),
      dq = {
        conversations: class {
          constructor(rr) {
            this._instance = rr, this._isConversationsEnabled = void 0, this._conversationsManager = null, this._isInitializing = !1, this._remoteConfig = null, this._loadFailed = !1
          }
          initialize() {
            this.loadIfEnabled()
          }
          onRemoteConfig(rr) {
            if (this._instance.config.disable_conversations) return;
            if (this._remoteConfigSuccessful = rr.ok, !rr.ok) return;
            const Lr = rr.config.conversations;
            Et(Lr) || (it(Lr) ? this._isConversationsEnabled = Lr : (this._isConversationsEnabled = Lr.enabled, this._remoteConfig = Lr), this.loadIfEnabled())
          }
          reset() {
            var rr;
            null === (rr = this._conversationsManager) || void 0 === rr || rr.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (UC(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const rr = null == bt ? void 0 : bt.__PosthogExtensions__;
            if (rr && !lt(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Lr = rr.initConversations;
                  if (Lr) return this._completeInitialization(Lr), void(this._isInitializing = !1);
                  const tr = rr.loadExternalDependency;
                  if (!tr) return void this._handleLoadError(OL);
                  tr(this._instance, "conversations", (Lr => {
                    Lr || !rr.initConversations ? this._handleLoadError("Could not load conversations script", Lr) : this._completeInitialization(rr.initConversations), this._isInitializing = !1
                  }))
                } catch (rr) {
                  this._handleLoadError("Error initializing conversations", rr), this._isInitializing = !1
                }
              } else sq.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(rr) {
            if (this._remoteConfig) try {
              this._conversationsManager = rr(this._remoteConfig, this._instance), this._loadFailed = !1, sq.info("Conversations loaded successfully")
            } catch (rr) {
              this._handleLoadError("Error completing conversations initialization", rr)
            } else sq.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(rr, Lr) {
            sq.error(rr, Lr), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : sq.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !Ht(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : UC(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : lt(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? Et(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == bt ? void 0 : bt.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var rr, Lr;
            return null !== (rr = null === (Lr = this._conversationsManager) || void 0 === Lr ? void 0 : Lr.isVisible()) && void 0 !== rr && rr
          }
          sendMessage(rr, Lr, tr) {
            var pr = this;
            return Xt((function*() {
              return pr._conversationsManager ? pr._conversationsManager.sendMessage(rr, Lr, tr) : (sq.warn(Kq), null)
            }))()
          }
          getMessages(rr, Lr) {
            var tr = this;
            return Xt((function*() {
              return tr._conversationsManager ? tr._conversationsManager.getMessages(rr, Lr) : (sq.warn(Kq), null)
            }))()
          }
          markAsRead(rr) {
            var Lr = this;
            return Xt((function*() {
              return Lr._conversationsManager ? Lr._conversationsManager.markAsRead(rr) : (sq.warn(Kq), null)
            }))()
          }
          getTickets(rr) {
            var Lr = this;
            return Xt((function*() {
              return Lr._conversationsManager ? Lr._conversationsManager.getTickets(rr) : (sq.warn(Kq), null)
            }))()
          }
          requestRestoreLink(rr) {
            var Lr = this;
            return Xt((function*() {
              return Lr._conversationsManager ? Lr._conversationsManager.requestRestoreLink(rr) : (sq.warn(Kq), null)
            }))()
          }
          restoreFromToken(rr) {
            var Lr = this;
            return Xt((function*() {
              return Lr._conversationsManager ? Lr._conversationsManager.restoreFromToken(rr) : (sq.warn(Kq), null)
            }))()
          }
          restoreFromUrlToken() {
            var rr = this;
            return Xt((function*() {
              return rr._conversationsManager ? rr._conversationsManager.restoreFromUrlToken() : (sq.warn(Kq), null)
            }))()
          }
          getCurrentTicketId() {
            var rr, Lr;
            return null !== (rr = null === (Lr = this._conversationsManager) || void 0 === Lr ? void 0 : Lr.getCurrentTicketId()) && void 0 !== rr ? rr : null
          }
          getWidgetSessionId() {
            var rr, Lr;
            return null !== (rr = null === (Lr = this._conversationsManager) || void 0 === Lr ? void 0 : Lr.getWidgetSessionId()) && void 0 !== rr ? rr : null
          }
          _onIdentityChanged() {
            var rr;
            null === (rr = this._conversationsManager) || void 0 === rr || rr.setIdentity()
          }
          _onIdentityCleared() {
            var rr;
            null === (rr = this._conversationsManager) || void 0 === rr || rr.clearIdentity()
          }
        }
      },
      Iq = {
        logs: class extends qq {
          constructor(rr) {
            super({
              get() {
                var Lr;
                return null == rr || null === (Lr = rr.config) || void 0 === Lr ? void 0 : Lr.logs
              },
              captureHintKey: dr,
              get remoteConfigWillArrive() {
                var Lr, tr;
                return !(null === (Lr = rr._shouldDisableFlags) || void 0 === Lr ? void 0 : Lr.call(rr)) || !!(null === (tr = bt._POSTHOG_REMOTE_CONFIG) || void 0 === tr || null === (tr = tr[rr.config.token]) || void 0 === tr ? void 0 : tr.config)
              }
            }, (() => function(rr) {
              var Lr;
              const tr = {};
              if (tr.distinctId = rr.get_distinct_id(), rr.sessionManager) {
                const {
                  sessionId: Lr,
                  windowId: pr,
                  sessionStartTimestamp: sr,
                  lastActivityTimestamp: Kr
                } = rr.sessionManager.checkAndGetSessionAndWindowId(!0);
                tr.sessionId = Lr, tr.windowId = pr, Et(sr) || (tr.sessionStartTimestamp = sr), Et(Kr) || (tr.lastActivityTimestamp = Kr)
              }
              if ((null == bt || null === (Lr = bt.location) || void 0 === Lr ? void 0 : Lr.href) && (tr.currentUrl = rr.config.disable_capture_url_hashes ? ys(bt.location.href) : bt.location.href), rr.featureFlags) {
                const Lr = rr.featureFlags.getFlags();
                Lr && Lr.length > 0 && (tr.activeFeatureFlags = Lr)
              }
              return tr
            }(rr))), this._instance = rr, this.name = cN, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const rr = AC("[logs]"),
              Lr = null == bt ? void 0 : bt.__PosthogExtensions__;
            if (!Lr) return void rr.error("PostHog Extensions not found.");
            const tr = Lr.loadExternalDependency;
            if (tr) return rr => {
              tr(this._instance, "logs", (tr => {
                const pr = Lr.logs;
                rr(tr, (null == pr ? void 0 : pr.initializeLogs) ? {
                  initialize: rr => pr.initializeLogs(rr),
                  replay(rr, Lr) {
                    var tr;
                    return null === (tr = pr.replayConsoleBuffer) || void 0 === tr ? void 0 : tr.call(pr, rr, Lr)
                  }
                } : void 0)
              }))
            };
            rr.error(OL)
          }
        }
      },
      Xq = {
        metrics: class {
          constructor(rr) {
            this._instance = rr, this._logger = AC("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var rr;
            if (this._disposed) return;
            const Lr = !!(null === (rr = this._instance.config.metrics) || void 0 === rr ? void 0 : rr.network);
            Lr && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (rr => {
              let Lr = !0;
              const tr = () => Lr ? (rr => {
                  var Lr;
                  const tr = null === (Lr = rr.config.metrics) || void 0 === Lr ? void 0 : Lr.network;
                  return !0 === tr ? {} : tr || void 0
                })(rr) : void 0,
                pr = jq(rr, tr),
                sr = gq(rr, tr);
              return () => {
                Lr = !1, pr(), sr()
              }
            })(this._instance) : !Lr && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var rr;
            const Lr = null === (rr = this._instance) || void 0 === rr || null === (rr = rr.config) || void 0 === rr ? void 0 : rr.metrics;
            var tr;
            return this._core && this._resolvedFrom === Lr || (null === (tr = this._core) || void 0 === tr || tr.reset(), this._resolvedFrom = Lr, this._core = new PC(this._createHost(), function(rr) {
              var Lr, tr, pr, sr, Kr;
              const Cr = null == rr ? void 0 : rr.resourceAttributes;
              return {
                serviceName: null !== (Lr = null == Cr ? void 0 : Cr["service.name"]) && void 0 !== Lr ? Lr : null == rr ? void 0 : rr.serviceName,
                serviceVersion: null !== (tr = null == Cr ? void 0 : Cr["service.version"]) && void 0 !== tr ? tr : null == rr ? void 0 : rr.serviceVersion,
                environment: null !== (pr = null == Cr ? void 0 : Cr["deployment.environment"]) && void 0 !== pr ? pr : null == rr ? void 0 : rr.environment,
                resourceAttributes: Cr,
                beforeSend: null == rr ? void 0 : rr.beforeSend,
                flushIntervalMs: null !== (sr = null == rr ? void 0 : rr.flushIntervalMs) && void 0 !== sr ? sr : 1e4,
                maxSeriesPerFlush: null !== (Kr = null == rr ? void 0 : rr.maxSeriesPerFlush) && void 0 !== Kr ? Kr : 1e3
              }
            }(Lr), this._logger)), this._core
          }
          count(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              tr = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(rr, Lr, tr)
          }
          gauge(rr, Lr, tr) {
            this._getCore().gauge(rr, Lr, tr)
          }
          histogram(rr, Lr, tr) {
            this._getCore().histogram(rr, Lr, tr)
          }
          flush(rr) {
            if (!this._core) return Promise.resolve();
            if (rr) {
              const Lr = this._core.drainWindow();
              return Lr && this._sendMetricsBatch(Lr, rr), Promise.resolve()
            }
            return this._core.flush().catch((rr => this._logger.error("PostHog metrics flush failed:", rr)))
          }
          reset() {
            var rr;
            null === (rr = this._core) || void 0 === rr || rr.reset()
          }
          dispose() {
            var rr, Lr;
            this._disposed = !0, null === (rr = this._stopNetworkMetrics) || void 0 === rr || rr.call(this), this._stopNetworkMetrics = void 0, null === (Lr = this._core) || void 0 === Lr || Lr.reset()
          }
          _createHost() {
            const rr = this._instance,
              Lr = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !rr.is_capturing()
              },
              _sendMetricsBatch: rr => Lr._sendMetricsBatch(rr),
              getLibraryId: () => Kr.LIB_NAME,
              getLibraryVersion: () => Kr.LIB_VERSION
            }
          }
          _sendMetricsBatch(rr, Lr) {
            return new Promise((tr => {
              let pr = !1;
              const sr = rr => {
                  pr || (pr = !0, clearTimeout(Kr), tr(rr))
                },
                Kr = setTimeout((() => sr({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(xs(xs({
                method: "POST",
                url: this._metricsUrl(),
                data: rr,
                compression: "best-available",
                batchKey: "metrics"
              }, Lr && {
                transport: Lr
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(rr) {
                  const Lr = rr.statusCode;
                  if (Lr >= 200 && 300 > Lr) sr({
                    kind: "ok"
                  });
                  else if (413 === Lr) sr({
                    kind: "too-large"
                  });
                  else if (0 !== Lr && 408 !== Lr && 429 !== Lr && 500 > Lr) sr({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Lr}`)
                  });
                  else {
                    var tr;
                    sr({
                      kind: "retry-later",
                      error: null !== (tr = rr.error) && void 0 !== tr ? tr : new Error(`metrics request failed with status ${Lr}`)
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
      Mq = {
        webMCP: class {
          constructor(rr) {
            this._instance = rr, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const rr = null == UL ? void 0 : UL.modelContext;
            if (!rr || !jt(rr.registerTool)) return;
            const Lr = cq.get(rr);
            if (Lr) return Lr.instances.add(this._instance), void(this._isPatched = !0);
            const tr = {
                instances: new Set([this._instance])
              },
              pr = rr.registerTool,
              sr = this;
            Cy(rr, "registerTool", (rr => {
              const Lr = rr;
              return function(rr) {
                let pr = rr;
                for (var Kr = arguments.length, Cr = new Array(Kr > 1 ? Kr - 1 : 0), br = 1; br < Kr; br++) Cr[br - 1] = arguments[br];
                try {
                  pr = sr._wrapTool(rr, tr)
                } catch (tr) {
                  return Lr.call(this, rr, ...Cr)
                }
                return Lr.call(this, pr, ...Cr)
              }
            })), rr.registerTool !== pr && (cq.set(rr, tr), this._isPatched = !0)
          }
          _wrapTool(rr, Lr) {
            if (!rr || !jt(rr.execute)) return rr;
            const tr = rr.execute,
              pr = this,
              {
                tool: sr,
                injected: Kr
              } = function(rr, Lr) {
                const tr = {
                    intent: !1,
                    model: !1
                  },
                  pr = rr.inputSchema;
                if (! function(rr) {
                    return !!lt(rr) || gt(rr) && Object.keys(rr).every((rr => lq.has(rr) || rr.startsWith("x-"))) && !0 !== rr.additionalProperties && !gt(rr.additionalProperties) && (!rr.type || "object" === rr.type) && (!rr.properties || gt(rr.properties)) && (!rr.required || xt(rr.required))
                  }(pr)) return {
                  tool: Eq(rr),
                  injected: tr
                };
                const sr = (null == pr ? void 0 : pr.properties) || {},
                  Kr = rr => Hq(sr, rr) || xt(null == pr ? void 0 : pr.required) && pr.required.includes(rr);
                if (tr.intent = Lr.intent && !Kr("context"), tr.model = Lr.model && !Kr("llm_model"), !tr.intent && !tr.model) return {
                  tool: Eq(rr),
                  injected: tr
                };
                const Cr = xs({}, sr),
                  br = xt(null == pr ? void 0 : pr.required) ? [...pr.required] : [];
                return tr.intent && (Cr.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, br.includes("context") || br.push("context")), tr.model && (Cr.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, br.includes("llm_model") || br.push("llm_model")), {
                  tool: Eq(rr, xs(xs({}, pr), {}, {
                    type: (null == pr ? void 0 : pr.type) || "object",
                    properties: Cr,
                    required: br
                  })),
                  injected: tr
                }
              }(rr, function(rr) {
                const Lr = {
                  intent: !1,
                  model: !1
                };
                for (const tr of rr.instances) {
                  const rr = uq(tr.config.capture_webmcp);
                  Lr.intent || (Lr.intent = !0 === (null == rr ? void 0 : rr.intent)), Lr.model || (Lr.model = !0 === (null == rr ? void 0 : rr.model))
                }
                return Lr
              }(Lr));
            return Object.defineProperty(sr, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var Cr = arguments.length, br = new Array(Cr), kr = 0; kr < Cr; kr++) br[kr] = arguments[kr];
                const Sr = new Date,
                  Rr = function(rr, Lr) {
                    if (!gt(rr)) return {};
                    try {
                      const tr = Lr.intent ? Yq(rr.context, 2048, !0) : void 0,
                        pr = Lr.model ? Yq(rr.llm_model, 256) : void 0;
                      return xs(xs({}, tr && "{}" !== tr ? {
                        intent: tr
                      } : {}), pr && "unknown" !== pr.toLowerCase() ? {
                        model: pr
                      } : {})
                    } catch (rr) {
                      return {}
                    }
                  }(br[0], Kr),
                  Nr = function(rr, Lr) {
                    const tr = rr[0];
                    if (!gt(tr)) return rr;
                    try {
                      const pr = Lr.intent && Hq(tr, "context"),
                        sr = Lr.model && Hq(tr, "llm_model");
                      if (!pr && !sr) return rr;
                      const Kr = xs({}, tr);
                      return pr && delete Kr.context, sr && delete Kr.llm_model, [Kr, ...rr.slice(1)]
                    } catch (Lr) {
                      return rr
                    }
                  }(br, Kr);
                let yr;
                try {
                  yr = tr.apply(this === sr ? rr : this, Nr)
                } catch (rr) {
                  throw pr._captureToolCall(Lr, sr, Sr, !0, Rr), rr
                }
                return (qr = yr) && "function" == typeof qr.then ? Promise.resolve(yr).then((rr => (pr._captureToolCall(Lr, sr, Sr, Fq(rr), Rr), rr)), (rr => {
                  throw pr._captureToolCall(Lr, sr, Sr, !0, Rr), rr
                })) : (pr._captureToolCall(Lr, sr, Sr, Fq(yr), Rr), yr);
                var qr
              }
            }), sr
          }
          _captureToolCall(rr, Lr, tr, pr, sr) {
            const Kr = Date.now() - tr.getTime();
            for (const Cr of rr.instances) {
              const br = uq(Cr.config.capture_webmcp);
              if (br) try {
                Cr.capture("$mcp_tool_call", xs(xs({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Lr.name,
                  $mcp_resource_name: Lr.name,
                  $mcp_tool_description: Lr.description,
                  $mcp_server_name: null == rt ? void 0 : rt.hostname,
                  $mcp_duration_ms: Kr,
                  $mcp_is_error: pr
                }, br.intent && sr.intent ? {
                  $mcp_intent: sr.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), br.model && sr.model ? {
                  $mcp_llm_model: sr.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: tr
                })
              } catch (rr) {
                continue
              }
            }
          }
        }
      };
    GN.__defaultExtensionClasses = xs({}, xs(xs(xs(xs(xs(xs(xs(xs(xs(xs(xs(xs(xs(xs({}, iq), nq), Dq), Tq), Jq), Wq), oq), Pq), Oq), Aq), dq), Iq), Xq), Mq));
    const hq = function() {
      Kr.SDK_DIST_CHANNEL = "npm";
      const rr = HN[dN] = new GN;
      return function() {
        function rr() {
          rr.done || (rr.done = !0, AR = !1, IC(HN, (function(rr) {
            rr._dom_loaded()
          })))
        }(null == UL ? void 0 : UL.addEventListener) ? "complete" === UL.readyState ? rr() : zC(UL, "DOMContentLoaded", rr, {
          capture: !1
        }): QL && OC.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), rr
    }()
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);