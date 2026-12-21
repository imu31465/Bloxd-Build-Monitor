export const id = 338;
export const ids = [338];
export const modules = {
  42769: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => by,
      c: () => sE
    });
    const rk = "0.9.4",
      Yk = {
        DEBUG: !1,
        LIB_VERSION: "1.438.7",
        LIB_NAME: "web",
        JS_SDK_VERSION: rk
      };
    var Qk = Yk;
    const wk = "$early_access_features",
      Tk = "$active_feature_flags",
      ck = "$feature_flag_details",
      yk = "$feature_flag_errors",
      Uk = "$feature_flag_evaluated_at",
      Ak = "$feature_flag_request_id",
      Ck = "$minimal_flag_called_events",
      Ek = "$enabled_feature_flags",
      Gk = "$stored_group_properties",
      Lk = "$stored_person_properties",
      Dk = "$flag_call_reported",
      bk = "$flag_call_reported_session_id",
      Bk = "$feature_flag_payloads",
      Ik = "$override_feature_flags",
      dk = "$override_feature_flag_payloads",
      lk = "visibilitychange",
      Sk = "$people_distinct_id",
      qk = "distinct_id",
      nk = "$device_id",
      Kk = "$device_model",
      ak = "__alias",
      pk = "__cmpns",
      zk = "$fbc",
      Fk = "$fbc_persistence",
      Hk = "$fbp",
      Zk = "$fbp_persistence",
      tk = "__timers",
      Xk = "$autocapture_disabled_server_side",
      xk = "$heatmaps_enabled_server_side",
      Jk = "$exception_capture_enabled_server_side",
      Nk = "$error_tracking_suppression_rules",
      vk = "$error_tracking_capture_extension_exceptions",
      fk = "$web_vitals_enabled_server_side",
      ik = "$dead_clicks_enabled_server_side",
      Vk = "$product_tours_enabled_server_side",
      sk = "$logs_capture_enabled_server_side",
      uk = "$web_vitals_allowed_metrics",
      Pk = "$session_recording_remote_config",
      mk = "$session_recording_enabled_server_side",
      hk = "$replay_sample_rate",
      gk = "$replay_override_sampling",
      ek = "$replay_override_linked_flag",
      Wk = "$replay_override_url_trigger",
      Ok = "$replay_override_event_trigger",
      Mk = "$sesid",
      kR = "$session_is_sampled",
      RR = "$session_past_minimum_duration",
      jR = "$session_recording_url_trigger_activated_session",
      rR = "$session_recording_event_trigger_activated_session",
      YR = "$debug_first_full_snapshot_timestamp",
      QR = "$sess_rec_flush_size",
      wR = "$groups",
      TR = "$surveys",
      cR = "$surveys_loaded_at",
      yR = "$surveys_activated",
      UR = "$surveys_activated_session",
      AR = "$surveys_activated_timestamps",
      CR = "ph_product_tours",
      ER = "$product_tours_activated",
      GR = "$product_tours_activated_session",
      LR = "$conversations_widget_session_id",
      DR = "$conversations_ticket_id",
      bR = "$conversations_widget_state",
      BR = "$conversations_user_traits",
      IR = "$user_state",
      dR = "$client_session_props",
      lR = "$capture_rate_limit",
      SR = "$initial_campaign_params",
      qR = "$initial_referrer_info",
      nR = "$initial_person_info",
      KR = "$epp",
      aR = "$posthog_cookieless",
      pR = "$cookieless_mode",
      zR = "$sdk_debug_extensions_init_method",
      FR = "$sdk_debug_extensions_init_time_ms",
      HR = "$sdk_debug_recording_script_not_loaded",
      ZR = "$sdk_debug_replay_stale_config",
      oR = "$sdk_debug_replay_event_trigger_status",
      tR = "$sdk_debug_replay_linked_flag_trigger_status",
      XR = "$sdk_debug_replay_matched_recording_trigger_groups",
      xR = "$sdk_debug_replay_pending_trigger_conditions",
      JR = "$sdk_debug_replay_remote_trigger_matching_config",
      NR = "$sdk_debug_replay_trigger_groups_count",
      vR = "$sdk_debug_replay_url_trigger_status",
      fR = "$session_recording_start_reason",
      iR = "PostHog loadExternalDependency extension not found.",
      VR = "anonymous",
      sR = "identified",
      uR = "identified_only",
      PR = "beforeunload",
      mR = "$pageview",
      hR = "$pageleave",
      gR = "$identify",
      eR = "$groupidentify",
      WR = "u" > typeof window ? window : void 0,
      OR = "u" > typeof globalThis ? globalThis : WR,
      MR = null == OR ? void 0 : OR.navigator,
      kj = null == OR ? void 0 : OR.document,
      Rj = null == OR ? void 0 : OR.location,
      jj = null == OR ? void 0 : OR.fetch,
      rj = (null == OR ? void 0 : OR.XMLHttpRequest) && "withCredentials" in new OR.XMLHttpRequest ? OR.XMLHttpRequest : void 0,
      Yj = null == OR ? void 0 : OR.AbortController,
      Qj = null == OR ? void 0 : OR.CompressionStream,
      wj = null == MR ? void 0 : MR.userAgent,
      Tj = "undefined" != typeof globalThis ? globalThis : WR;
    Tj && "undefined" == typeof self && (Tj.self = Tj), Tj && "undefined" == typeof File && (Tj.File = function() {});
    const cj = null != WR ? WR : {};
    var yj = function(kk) {
        return kk.AnonymousId = "anonymous_id", kk.DistinctId = "distinct_id", kk.Props = "props", kk.EnablePersonProcessing = "enable_person_processing", kk.PersonMode = "person_mode", kk.FeatureFlagDetails = "feature_flag_details", kk.FeatureFlags = "feature_flags", kk.FeatureFlagPayloads = "feature_flag_payloads", kk.BootstrapFeatureFlagDetails = "bootstrap_feature_flag_details", kk.BootstrapFeatureFlags = "bootstrap_feature_flags", kk.BootstrapFeatureFlagPayloads = "bootstrap_feature_flag_payloads", kk.OverrideFeatureFlags = "override_feature_flags", kk.Queue = "queue", kk.AiQueue = "ai_queue", kk.AiCaptureQueue = "ai_capture_queue", kk.LogsQueue = "logs_queue", kk.OptedOut = "opted_out", kk.SessionId = "session_id", kk.SessionStartTimestamp = "session_start_timestamp", kk.SessionLastTimestamp = "session_timestamp", kk.PersonProperties = "person_properties", kk.GroupProperties = "group_properties", kk.InstalledAppBuild = "installed_app_build", kk.InstalledAppVersion = "installed_app_version", kk.SessionReplay = "session_replay", kk.PushRegistered = "push_registered", kk.SessionReplayEventTriggerActivatedSession = "session_replay_event_trigger_activated_session", kk.SurveyLastSeenDate = "survey_last_seen_date", kk.SurveysInProgress = "surveys_in_progress", kk.SurveysSeen = "surveys_seen", kk.Surveys = "surveys", kk.RemoteConfig = "remote_config", kk.FlagsEndpointWasHit = "flags_endpoint_was_hit", kk.DeviceId = "device_id", kk
      }({}),
      Uj = function(kk) {
        return kk.GZipJS = "gzip-js", kk.Base64 = "base64", kk
      }({});
    const Aj = ["$snapshot", "$pageview", "$pageleave", "$set", "survey dismissed", "survey sent", "survey shown", "$identify", "$groupidentify", "$create_alias", "$$client_ingestion_warning", "$web_experiment_applied", "$feature_enrollment_update", "$feature_flag_called"],
      Cj = ["token"];

    function Ej(kk, Rk) {
      return -1 !== kk.indexOf(Rk)
    }
    const Gj = function(kk) {
        return kk.trim()
      },
      Lj = function(kk) {
        return kk.replace(/^\$/, "")
      };

    function Dj(kk) {
      var Rk;
      const jk = [];
      return null !== (Rk = JSON.stringify(kk, (function(kk, Rk) {
        if ("bigint" == typeof Rk) return Rk.toString();
        if ("function" != typeof Rk && "symbol" != typeof Rk) {
          if (Rk instanceof Error) return {
            name: Rk.name,
            message: Rk.message,
            stack: Rk.stack
          };
          if (Rk && "object" == typeof Rk) {
            for (; jk.length > 0 && jk[jk.length - 1] !== this;) jk.pop();
            if (jk.includes(Rk)) return "[Circular]";
            jk.push(Rk)
          }
          return Rk
        }
      }))) && void 0 !== Rk ? Rk : "null"
    }
    const bj = Object.prototype,
      Bj = bj.hasOwnProperty,
      Ij = bj.toString,
      dj = Array.isArray || function(kk) {
        return "[object Array]" === Ij.call(kk)
      },
      lj = kk => "function" == typeof kk,
      Sj = kk => kk === Object(kk) && !dj(kk),
      qj = kk => {
        if (Sj(kk)) {
          for (const Rk in kk)
            if (Bj.call(kk, Rk)) return !1;
          return !0
        }
        return !1
      },
      nj = kk => void 0 === kk,
      Kj = kk => "[object String]" == Ij.call(kk),
      aj = kk => Kj(kk) && 0 === kk.trim().length,
      pj = kk => null === kk,
      zj = kk => nj(kk) || pj(kk),
      Fj = kk => "[object Number]" == Ij.call(kk) && kk == kk,
      Hj = kk => Fj(kk) && kk > 0,
      Zj = kk => "[object Boolean]" === Ij.call(kk),
      oj = kk => Ej(Aj, kk),
      tj = kk => Ej(Cj, kk);

    function Xj(kk) {
      return null === kk || "object" != typeof kk
    }

    function xj(kk, Rk) {
      return {}.toString.call(kk) === `[object ${Rk}]`
    }

    function Jj(kk) {
      switch ({}.toString.call(kk)) {
        case "[object Error]":
        case "[object Exception]":
        case "[object DOMException]":
        case "[object DOMError]":
        case "[object WebAssembly.Exception]":
          return !0;
        default:
          return vj(kk, Error)
      }
    }

    function Nj(kk) {
      return "u" > typeof Event && vj(kk, Event)
    }

    function vj(kk, Rk) {
      try {
        return kk instanceof Rk
      } catch (kk) {
        return !1
      }
    }
    const fj = [!0, "true", 1, "1", "yes"],
      ij = kk => Ej(fj, kk),
      Vj = [!1, "false", 0, "0", "no"];

    function sj(kk, Rk, jk, rk, Yk, Qk, wk) {
      try {
        var Tk = kk[Qk](wk),
          ck = Tk.value
      } catch (kk) {
        return void jk(kk)
      }
      Tk.done ? Rk(ck) : Promise.resolve(ck).then(rk, Yk)
    }

    function uj(kk) {
      return function() {
        var Rk = this,
          jk = arguments;
        return new Promise((function(rk, Yk) {
          var Qk = kk.apply(Rk, jk);

          function wk(kk) {
            sj(Qk, rk, Yk, wk, Tk, "next", kk)
          }

          function Tk(kk) {
            sj(Qk, rk, Yk, wk, Tk, "throw", kk)
          }
          wk(void 0)
        }))
      }
    }
    const Pj = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatalog", "http://yandex.com/bots", "hubspot", "ia_archiver", "leikibot", "linkedinbot", "meta-externalagent", "mj12bot", "msnbot", "nessus", "petalbot", "pinterestbot", "prerender", "rogerbot", "screaming frog", "sebot-wa", "sitebulb", "slackbot", "slurp", "trendictionbot", "turnitin", "twitterbot", "vercel-screenshot", "vercelbot", "yahoo! slurp", "yandexbot", "zoombot", "bot.htm", "bot.php", "(bot;", "bot/", "crawler", "ahrefsbot", "ahrefssiteaudit", "semrushbot", "siteauditbot", "splitsignalbot", "gptbot", "oai-searchbot", "chatgpt-user", "perplexitybot", "better uptime bot", "sentryuptimebot", "uptimerobot", "headlesschrome", "cypress", "google-hoteladsverifier", "adsbot-google", "apis-google", "duplexweb-google", "feedfetcher-google", "google favicon", "google web preview", "google-read-aloud", "googlebot", "googleother", "google-cloudvertexbot", "googleweblight", "mediapartners-google", "storebot-google", "google-inspectiontool", "bytespider"],
      mj = new Map,
      hj = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        if (!kk) return !1;
        const jk = function(kk, Rk) {
            let jk = "";
            for (let rk = 0; Rk.length > rk; rk++) {
              const kk = Rk[rk];
              jk += kk.length + ":" + kk
            }
            return kk.length + ":" + kk + "|" + Rk.length + ":" + jk
          }(kk, Rk),
          rk = mj.get(jk);
        if (void 0 !== rk) return rk;
        const Yk = kk.toLowerCase(),
          Qk = Pj.concat(Rk).some((kk => -1 !== Yk.indexOf(kk.toLowerCase())));
        return 256 > mj.size || mj.clear(), mj.set(jk, Qk), Qk
      };

    function gj(kk, Rk, jk, rk, Yk) {
      return Rk > jk && (rk.warn("min cannot be greater than max."), Rk = jk), Fj(kk) ? kk > jk ? (rk.warn(" cannot be  greater than max: " + jk + ". Using max value instead."), jk) : Rk > kk ? (rk.warn(" cannot be less than min: " + Rk + ". Using min value instead."), Rk) : kk : (rk.warn(" must be a number. using max or fallback. max: " + jk + ", fallback: " + Yk), gj(null != Yk ? Yk : jk, Rk, jk, rk))
    }
    var ej = class {
      constructor(kk) {
        this._buckets = {}, this._onBucketRateLimited = kk._onBucketRateLimited, this._bucketSize = gj(kk.bucketSize, 0, 100, kk._logger), this._refillRate = gj(kk.refillRate, 0, this._bucketSize, kk._logger), this._refillInterval = gj(kk.refillInterval, 0, 864e5, kk._logger)
      }
      _applyRefill(kk, Rk) {
        const jk = Math.floor((Rk - kk.lastAccess) / this._refillInterval);
        jk > 0 && (kk.tokens = Math.min(kk.tokens + jk * this._refillRate, this._bucketSize), kk.lastAccess = kk.lastAccess + jk * this._refillInterval)
      }
      consumeRateLimit(kk) {
        var Rk;
        const jk = Date.now(),
          rk = String(kk);
        let Yk = this._buckets[rk];
        return Yk ? this._applyRefill(Yk, jk) : (Yk = {
          tokens: this._bucketSize,
          lastAccess: jk
        }, this._buckets[rk] = Yk), 0 === Yk.tokens || (Yk.tokens--, 0 === Yk.tokens && (null === (Rk = this._onBucketRateLimited) || void 0 === Rk || Rk.call(this, kk)), 0 === Yk.tokens)
      }
      stop() {
        this._buckets = {}
      }
    };
    const Wj = "Mobile",
      Oj = "Android",
      Mj = "Tablet",
      kr = "Android Tablet",
      Rr = "iPad",
      jr = "Apple Watch",
      rr = "Safari",
      Yr = "BlackBerry",
      Qr = "Samsung Internet",
      wr = "Chrome",
      Tr = "Chrome iOS",
      cr = "Internet Explorer",
      yr = "Internet Explorer Mobile",
      Ur = "Opera",
      Ar = "Microsoft Edge",
      Cr = "Firefox",
      Er = "Firefox iOS",
      Gr = "Nintendo",
      Lr = "PlayStation",
      Dr = "Xbox",
      br = "Android Mobile",
      Br = "Mobile Safari",
      Ir = "Windows",
      dr = "Windows Phone",
      lr = "Nokia",
      Sr = "Ouya",
      qr = "Generic " + Wj.toLowerCase(),
      nr = "Generic " + Mj.toLowerCase(),
      Kr = "Konqueror",
      ar = "Oculus Browser",
      pr = "Vivaldi",
      zr = "Yandex",
      Fr = "Whale",
      Hr = "DuckDuckGo",
      Zr = "Pale Moon",
      or = "Waterfox",
      tr = "Brave",
      Xr = "Claude",
      xr = "Codex",
      Jr = "ChatGPT",
      Nr = "Google Search App",
      vr = new RegExp("Version/(\\d+(\\.\\d+)?)"),
      fr = new RegExp("(Claude|Codex|ChatGPT)\\/(\\d+(\\.\\d+)?)"),
      ir = new RegExp(Dr, "i"),
      Vr = new RegExp("PlayStation \\w+", "i"),
      sr = new RegExp("Nintendo \\w+", "i"),
      ur = new RegExp("BlackBerry|PlayBook|BB10", "i"),
      Pr = {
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
      mr = function(kk, Rk, jk, rk) {
        Rk = Rk || "";
        const Yk = function(kk) {
          return (null == kk ? void 0 : kk.brave) ? tr : null
        }(jk);
        return Yk || ((null == rk ? void 0 : rk.detectGoogleSearchApp) && Ej(kk, "GSA/") ? Nr : Ej(kk, " OPR/") && Ej(kk, "Mini") ? "Opera Mini" : Ej(kk, " OPR/") ? Ur : ur.test(kk) ? Yr : Ej(kk, "IEMobile") || Ej(kk, "WPDesktop") ? yr : Ej(kk, "OculusBrowser") ? ar : Ej(kk, "SamsungBrowser") ? Qr : Ej(kk, "Edge") || Ej(kk, "Edg/") ? Ar : Ej(kk, "Vivaldi/") ? pr : Ej(kk, "YaBrowser/") ? zr : Ej(kk, "Whale/") ? Fr : Ej(kk, "DuckDuckGo/") || Ej(kk, "Ddg/") ? Hr : Ej(kk, "Claude/") ? Xr : Ej(kk, "Codex/") ? xr : Ej(kk, "ChatGPT/") ? Jr : Ej(kk, "FBIOS") ? "Facebook Mobile" : Ej(kk, "UCWEB") || Ej(kk, "UCBrowser") ? "UC Browser" : Ej(kk, "CriOS") ? Tr : Ej(kk, "CrMo") || Ej(kk, wr) ? wr : Ej(kk, Oj) && Ej(kk, rr) ? br : Ej(kk, "FxiOS") ? Er : Ej(kk.toLowerCase(), Kr.toLowerCase()) ? Kr : Ej(kk, "Brave/") ? tr : ((kk, Rk) => Rk && Ej(Rk, "Apple") || function(kk) {
          return Ej(kk, rr) && !Ej(kk, wr) && !Ej(kk, Oj)
        }(kk))(kk, Rk) ? Ej(kk, Wj) ? Br : rr : Ej(kk, "PaleMoon/") ? Zr : Ej(kk, "Waterfox/") ? or : Ej(kk, Cr) ? Cr : Ej(kk, "MSIE") || Ej(kk, "Trident/") ? cr : Ej(kk, "Gecko") ? Cr : "")
      },
      hr = {
        [yr]: [new RegExp("rv:(\\d+(\\.\\d+)?)")],
        [Ar]: [new RegExp("Edge?\\/(\\d+(\\.\\d+)?)")],
        [wr]: [new RegExp("(Chrome|CrMo)\\/(\\d+(\\.\\d+)?)")],
        [Tr]: [new RegExp("CriOS\\/(\\d+(\\.\\d+)?)")],
        "UC Browser": [new RegExp("(UCBrowser|UCWEB)\\/(\\d+(\\.\\d+)?)")],
        [rr]: [vr],
        [Br]: [vr],
        [Ur]: [new RegExp("(Opera|OPR)\\/(\\d+(\\.\\d+)?)")],
        [Cr]: [new RegExp("Firefox\\/(\\d+(\\.\\d+)?)")],
        [Er]: [new RegExp("FxiOS\\/(\\d+(\\.\\d+)?)")],
        [Kr]: [new RegExp("Konqueror[:/]?(\\d+(\\.\\d+)?)", "i")],
        [Yr]: [new RegExp("BlackBerry (\\d+(\\.\\d+)?)"), vr],
        [br]: [new RegExp("android\\s(\\d+(\\.\\d+)?)", "i")],
        [Qr]: [new RegExp("SamsungBrowser\\/(\\d+(\\.\\d+)?)")],
        [ar]: [new RegExp("OculusBrowser\\/(\\d+(\\.\\d+)?)")],
        [pr]: [new RegExp("Vivaldi\\/(\\d+(\\.\\d+)?)")],
        [zr]: [new RegExp("YaBrowser\\/(\\d+(\\.\\d+)?)")],
        [Fr]: [new RegExp("Whale\\/(\\d+(\\.\\d+)?)")],
        [tr]: [new RegExp("Brave\\/(\\d+(\\.\\d+)?)")],
        [Xr]: [fr],
        [xr]: [fr],
        [Jr]: [fr],
        [Hr]: [new RegExp("(DuckDuckGo|Ddg)\\/(\\d+(\\.\\d+)?)")],
        [Zr]: [new RegExp("PaleMoon\\/(\\d+(\\.\\d+)?)")],
        [or]: [new RegExp("Waterfox\\/(\\d+(\\.\\d+)?)")],
        [Nr]: [new RegExp("GSA\\/(\\d+(\\.\\d+)?)")],
        [cr]: [new RegExp("(rv:|MSIE )(\\d+(\\.\\d+)?)")],
        Mozilla: [new RegExp("rv:(\\d+(\\.\\d+)?)")]
      },
      gr = function(kk, Rk, jk, rk) {
        const Yk = mr(kk, Rk, jk, rk),
          Qk = hr[Yk];
        if (nj(Qk)) return null;
        for (let wk = 0; Qk.length > wk; wk++) {
          const Rk = kk.match(Qk[wk]);
          if (Rk) return parseFloat(Rk[Rk.length - 2])
        }
        return null
      },
      er = [
        [new RegExp("Xbox; Xbox (.*?)[);]", "i"), kk => [Dr, kk && kk[1] || ""]],
        [new RegExp(Gr, "i"), [Gr, ""]],
        [new RegExp(Lr, "i"), [Lr, ""]],
        [ur, [Yr, ""]],
        [new RegExp(Ir, "i"), (kk, Rk) => {
          if (/Phone/.test(Rk) || /WPDesktop/.test(Rk)) return [dr, ""];
          if (new RegExp(Wj).test(Rk) && !/IEMobile\b/.test(Rk)) return ["Windows Mobile", ""];
          const jk = /Windows NT ([0-9.]+)/i.exec(Rk);
          if (jk && jk[1]) {
            let kk = Pr[jk[1]] || "";
            return /arm/i.test(Rk) && (kk = "RT"), [Ir, kk]
          }
          return [Ir, ""]
        }],
        [/((iPhone|iPad|iPod).*?OS (\d+)_(\d+)_?(\d+)?|iPhone)/, kk => kk && kk[3] ? ["iOS", [kk[3], kk[4], kk[5] || "0"].join(".")] : ["iOS", ""]],
        [/(watch.*\/(\d+\.\d+\.\d+)|watch os,(\d+\.\d+),)/i, kk => {
          let Rk = "";
          return kk && kk.length >= 3 && (Rk = nj(kk[2]) ? kk[3] : kk[2]), ["watchOS", Rk]
        }],
        [new RegExp("(Android (\\d+)\\.(\\d+)\\.?(\\d+)?|Android)", "i"), kk => kk && kk[2] ? [Oj, [kk[2], kk[3], kk[4] || "0"].join(".")] : [Oj, ""]],
        [/Mac OS X (\d+)[_.](\d+)[_.]?(\d+)?/i, kk => {
          const Rk = ["Mac OS X", ""];
          return kk && kk[1] && (Rk[1] = [kk[1], kk[2], kk[3] || "0"].join(".")), Rk
        }],
        [/Mac/i, ["Mac OS X", ""]],
        [/CrOS/, ["Chrome OS", ""]],
        [/Linux|debian/i, ["Linux", ""]]
      ],
      Wr = function(kk) {
        for (let Rk = 0; er.length > Rk; Rk++) {
          const [jk, rk] = er[Rk], Yk = jk.exec(kk), Qk = Yk && (lj(rk) ? rk(Yk, kk) : rk);
          if (Qk) return Qk
        }
        return ["", ""]
      },
      Or = function(kk) {
        return sr.test(kk) ? Gr : Vr.test(kk) ? Lr : ir.test(kk) ? Dr : new RegExp(Sr, "i").test(kk) ? Sr : new RegExp("(Windows Phone|WPDesktop)", "i").test(kk) ? dr : /iPad/.test(kk) ? Rr : /iPod/.test(kk) ? "iPod Touch" : /iPhone/.test(kk) ? "iPhone" : /(watch)(?: ?os[,/]|\d,\d\/)[\d.]+/i.test(kk) ? jr : ur.test(kk) ? Yr : /(kobo)\s(ereader|touch)/i.test(kk) ? "Kobo" : new RegExp(lr, "i").test(kk) ? lr : /(kf[a-z]{2}wi|aeo[c-r]{2})( bui|\))/i.test(kk) || /(kf[a-z]+)( bui|\)).+silk\//i.test(kk) ? "Kindle Fire" : /(Android|ZTE)/i.test(kk) ? new RegExp(Wj).test(kk) && !/(9138B|TB782B|Nexus [97]|pixel c|HUAWEISHT|BTV|noble nook|smart ultra 6)/i.test(kk) || /pixel[\daxl ]{1,6}/i.test(kk) && !/pixel c/i.test(kk) || /(huaweimed-al00|tah-|APA|SM-G92|i980|zte|U304AA)/i.test(kk) || /lmy47v/i.test(kk) && !/QTAQZ3/i.test(kk) ? Oj : kr : new RegExp("(pda|Mobile)", "i").test(kk) ? qr : new RegExp(Mj, "i").test(kk) && !new RegExp("Tablet pc", "i").test(kk) ? nr : ""
      },
      Mr = function(kk, Rk) {
        var jk;
        const rk = Or(kk);
        return rk === Rr || rk === kr || "Kobo" === rk || "Kindle Fire" === rk || rk === nr ? Mj : rk === Gr || rk === Dr || rk === Lr || rk === Sr ? "Console" : rk === jr ? "Wearable" : rk ? Wj : "Android" === (null == Rk ? void 0 : Rk.userAgentDataPlatform) && (null !== (jk = null == Rk ? void 0 : Rk.maxTouchPoints) && void 0 !== jk ? jk : 0) > 0 ? 600 > Math.min(null !== (Yk = null == Rk ? void 0 : Rk.screenWidth) && void 0 !== Yk ? Yk : 0, null !== (Qk = null == Rk ? void 0 : Rk.screenHeight) && void 0 !== Qk ? Qk : 0) / (null !== (wk = null == Rk ? void 0 : Rk.devicePixelRatio) && void 0 !== wk ? wk : 1) ? Wj : Mj : "Desktop";
        var Yk, Qk, wk
      },
      kY = /\bFBAV\/(\d+(?:\.\d+)*)/i,
      RY = [
        [/\bInstagram(?:[ /](\d+(?:\.\d+)*))?\b/i, "Instagram"],
        [/\bBarcelona[ /](\d+(?:\.\d+)*)?/i, "Threads"],
        [/\b(?:MessengerForiOS|(?:FBAN|FB_IAB)\/Orca-Android)\b/i, "Messenger", kY],
        [/\bFBAN\/EMA\b/i, "Facebook Lite", kY],
        [/\b(?:FBIOS|(?:FBAN|FB_IAB)\/(?:FB4A|FBIOS))\b/i, "Facebook", kY],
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
      jY = "[Truncated]",
      rY = "[Unserializable]";

    function YY(kk) {
      let Rk = "";
      for (let jk = 0; kk.length > jk; jk++) {
        const rk = kk.charCodeAt(jk);
        if (55296 > rk || rk > 56319) Rk += 56320 > rk || rk > 57343 ? kk[jk] : "\ufffd";
        else {
          const rk = kk.charCodeAt(jk + 1);
          56320 > rk || rk > 57343 ? Rk += "\ufffd" : (Rk += kk[jk] + kk[jk + 1], jk++)
        }
      }
      return Rk
    }

    function QY(kk, Rk) {
      if (!Rk) return kk;
      let jk = [];
      try {
        jk = Object.keys(Rk)
      } catch (kk) {
        jk = []
      }
      for (const rk of jk) {
        let jk;
        try {
          jk = Rk[rk]
        } catch (kk) {
          jk = rY
        }
        Object.defineProperty(kk, rk, {
          value: jk,
          enumerable: !0,
          writable: !0,
          configurable: !0
        })
      }
      return kk
    }
    Date, Date;
    const wY = 3e5;
    var TY = class {
      record(kk) {
        if ("too-large" === kk.kind) return;
        if ("retry-later" !== kk.kind) return void this.reset();
        if (!kk.retryAfterMs) return;
        const Rk = this.isOpen(),
          jk = Date.now(),
          rk = Math.min(kk.retryAfterMs, wY);
        if (!Rk) return this._installedAt = jk, void(this._until = jk + rk);
        this._until = Math.max(this._until, Math.min(jk + rk, this._installedAt + wY))
      }
      remainingMs() {
        const kk = Date.now();
        if (this._installedAt - 5e3 > kk) return this.reset(), 0;
        const Rk = Math.min(wY, Math.max(0, this._until - kk));
        return 0 === Rk && this.reset(), Rk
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
    const cY = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

    function yY(kk, Rk) {
      return "string" == typeof(jk = kk) && cY.test(jk) ? kk : Rk();
      var jk
    }

    function UY(kk, Rk) {
      const jk = new Error(Rk);
      try {
        Object.defineProperty(jk, "name", {
          value: kk,
          writable: !0,
          enumerable: !0,
          configurable: !0
        })
      } catch (kk) {}
      return jk
    }

    function AY(kk) {
      return kk ? kk.split("#")[0] : kk
    }

    function CY(kk) {
      try {
        return kk()
      } catch (kk) {
        return
      }
    }

    function EY(kk, Rk) {
      const jk = setTimeout(kk, Rk);
      return null != jk && jk.unref && (null == jk || jk.unref()), jk
    }

    function GY(kk, Rk, jk) {
      return LY.apply(this, arguments)
    }

    function LY() {
      return (LY = uj((function*(kk, Rk, jk) {
        let rk;
        try {
          return yield Promise.race([kk, new Promise(((kk, Yk) => {
            rk = EY((() => {
              try {
                null == jk || jk(), kk()
              } catch (kk) {
                Yk(kk)
              }
            }), Rk)
          }))])
        } finally {
          clearTimeout(rk)
        }
      }))).apply(this, arguments)
    }

    function DY(kk) {
      return DY = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(kk) {
        return typeof kk
      } : function(kk) {
        return kk && "function" == typeof Symbol && kk.constructor === Symbol && kk !== Symbol.prototype ? "symbol" : typeof kk
      }, DY(kk)
    }

    function bY(kk, Rk, jk) {
      return (Rk = function(kk) {
        var Rk = function(kk) {
          if ("object" != DY(kk) || !kk) return kk;
          var Rk = kk[Symbol.toPrimitive];
          if (void 0 !== Rk) {
            var jk = Rk.call(kk, "string");
            if ("object" != DY(jk)) return jk;
            throw new TypeError("@@toPrimitive must return a primitive value.")
          }
          return String(kk)
        }(kk);
        return "symbol" == DY(Rk) ? Rk : Rk + ""
      }(Rk)) in kk ? Object.defineProperty(kk, Rk, {
        value: jk,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : kk[Rk] = jk, kk
    }

    function BY(kk, Rk) {
      var jk = Object.keys(kk);
      if (Object.getOwnPropertySymbols) {
        var rk = Object.getOwnPropertySymbols(kk);
        Rk && (rk = rk.filter((function(Rk) {
          return Object.getOwnPropertyDescriptor(kk, Rk).enumerable
        }))), jk.push.apply(jk, rk)
      }
      return jk
    }

    function IY(kk) {
      for (var Rk = 1; arguments.length > Rk; Rk++) {
        var jk = null != arguments[Rk] ? arguments[Rk] : {};
        Rk % 2 ? BY(Object(jk), !0).forEach((function(Rk) {
          bY(kk, Rk, jk[Rk])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(kk, Object.getOwnPropertyDescriptors(jk)) : BY(Object(jk)).forEach((function(Rk) {
          Object.defineProperty(kk, Rk, Object.getOwnPropertyDescriptor(jk, Rk))
        }))
      }
      return kk
    }
    let dY, lY, SY, qY;

    function nY(kk) {
      var Rk;
      const jk = globalThis._posthogChunkIds,
        rk = globalThis._debugIds;
      if (!jk && !rk) return;
      const Yk = jk ? Object.keys(jk) : [],
        Qk = rk ? Object.keys(rk) : [];
      if (qY && KY(jk, Yk, lY) && KY(rk, Qk, SY)) return qY;
      lY = jk ? IY({}, jk) : void 0, SY = rk ? IY({}, rk) : void 0, qY = {}, null !== (Rk = dY) && void 0 !== Rk || (dY = {});
      const wk = (Rk, jk) => {
        for (const Yk of Rk) {
          const Rk = jk[Yk];
          if (!Rk) continue;
          const Qk = null == dY ? void 0 : dY[Yk];
          if (Qk) {
            qY[Qk] = Rk;
            continue
          }
          const wk = kk(Yk);
          for (let kk = wk.length - 1; kk >= 0; kk--) {
            var rk;
            const jk = null === (rk = wk[kk]) || void 0 === rk ? void 0 : rk.filename;
            if (jk) {
              qY[jk] = Rk, dY[Yk] = jk;
              break
            }
          }
        }
      };
      return rk && wk(Qk, rk), jk && wk(Yk, jk), qY
    }

    function KY(kk, Rk, jk) {
      return kk && jk ? Rk.length === Object.keys(jk).length && Rk.every((Rk => kk[Rk] === jk[Rk])) : kk === jk
    }
    var aY = class {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
        this.coercers = kk, this.stackParser = Rk, this.modifiers = jk
      }
      buildFromUnknown(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const jk = Rk && Rk.mechanism || {
            handled: !0,
            type: "generic"
          },
          rk = this.buildCoercingContext(jk, Rk, 0).apply(kk),
          Yk = this.buildParsingContext(Rk),
          Qk = this.parseStacktrace(rk, Yk);
        return {
          $exception_list: this.convertToExceptionList(Qk, jk),
          $exception_level: "error"
        }
      }
      modifyFrames(kk) {
        var Rk = this;
        return uj((function*() {
          for (const jk of kk) jk.stacktrace && jk.stacktrace.frames && dj(jk.stacktrace.frames) && (jk.stacktrace.frames = yield Rk.applyModifiers(jk.stacktrace.frames));
          return kk
        }))()
      }
      coerceFallback(kk) {
        var Rk;
        return {
          type: "Error",
          value: "Unknown error",
          stack: null === (Rk = kk.syntheticException) || void 0 === Rk ? void 0 : Rk.stack,
          synthetic: !0
        }
      }
      parseStacktrace(kk, Rk) {
        var jk;
        let rk, Yk;
        if (null != kk.cause && (rk = this.parseStacktrace(kk.cause, Rk)), "" != kk.stack && null != kk.stack) try {
          Yk = this.applyChunkIds(this.stackParser(kk.stack, kk.synthetic ? Rk.skipFirstLines : 0), Rk.chunkIdMap)
        } catch (kk) {}
        return IY(IY({}, kk), {}, {
          cause: rk,
          stack: Yk,
          errors: null === (jk = kk.errors) || void 0 === jk ? void 0 : jk.map((kk => this.parseStacktrace(kk, Rk)))
        })
      }
      applyChunkIds(kk, Rk) {
        return kk.map((kk => (kk.filename && Rk && (kk.chunk_id = Rk[kk.filename]), kk)))
      }
      applyCoercers(kk, Rk) {
        for (const jk of this.coercers)
          if (jk.match(kk)) return jk.coerce(kk, Rk);
        return this.coerceFallback(Rk)
      }
      applyModifiers(kk) {
        var Rk = this;
        return uj((function*() {
          let jk = kk;
          for (const kk of Rk.modifiers) jk = yield kk(jk);
          return jk
        }))()
      }
      convertToExceptionList(kk, Rk) {
        const jk = [],
          rk = (kk, Yk, Qk) => {
            var wk;
            const Tk = jk.length,
              ck = void 0 === Yk ? IY(IY({
                type: "string" == typeof Rk.type && Rk.type.length > 0 ? Rk.type : "generic"
              }, "boolean" == typeof Rk.handled ? {
                handled: Rk.handled
              } : void 0 === Rk.handled ? {
                handled: !0
              } : {}), {}, {
                synthetic: "boolean" == typeof Rk.synthetic ? Rk.synthetic : kk.synthetic,
                exception_id: Tk
              }) : {
                type: "chained",
                source: Qk,
                synthetic: kk.synthetic,
                exception_id: Tk,
                parent_id: Yk
              },
              yk = {
                type: kk.type,
                value: kk.value,
                mechanism: ck
              };
            kk.stack && (yk.stacktrace = {
              type: "raw",
              frames: kk.stack
            }), jk.push(yk), kk.cause && rk(kk.cause, Tk, "cause");
            for (const Rk of null !== (wk = kk.errors) && void 0 !== wk ? wk : []) rk(Rk, Tk, "member")
          };
        return rk(kk), jk
      }
      buildParsingContext(kk) {
        var Rk;
        return {
          chunkIdMap: nY(this.stackParser),
          skipFirstLines: null !== (Rk = kk.skipFirstLines) && void 0 !== Rk ? Rk : 1
        }
      }
      getAggregateErrors(kk) {
        try {
          if (Jj(kk)) {
            let jk = Object.getPrototypeOf(kk);
            for (let rk = 0; jk && 100 > rk; rk++) {
              var Rk;
              const rk = null === (Rk = Object.getOwnPropertyDescriptor(jk, "constructor")) || void 0 === Rk ? void 0 : Rk.value;
              if ("function" == typeof rk && "AggregateError" === rk.name) {
                const Rk = kk.errors;
                return dj(Rk) ? Rk : void 0
              }
              jk = Object.getPrototypeOf(jk)
            }
          }
        } catch (kk) {}
      }
      buildCoercingContext(kk, Rk) {
        var jk = this;
        let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yk = 0,
          Qk = 0,
          wk = !1;
        const Tk = new Set,
          ck = [],
          yk = {},
          Uk = function(kk, Rk) {
            let rk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
            const Uk = Ak(Rk, rk),
              Ck = Uk.apply;
            if (Uk.apply = Rk => {
                ck.push(kk);
                try {
                  return Ck(Rk)
                } finally {
                  ck.pop()
                }
              }, rk > 4 || rk > 0 && -1 !== ck.indexOf(kk)) return jk.coerceFallback(Uk);
            const Ek = "object" == typeof kk && null !== kk || "function" == typeof kk;
            if (0 === rk && Yk >= 50 || Ek && Tk.has(kk)) return;
            Ek && Tk.add(kk), 0 === rk && Yk++;
            const Gk = jk.getAggregateErrors(kk);
            let Lk, Dk;
            wk || (wk = !!Gk);
            try {
              if (Lk = jk.applyCoercers(kk, Uk), !Lk) throw yk
            } catch (kk) {
              if (kk === yk) return void(0 === rk && Yk--);
              if (!wk) throw kk;
              Lk = jk.coerceFallback(Uk)
            }
            if (!Gk || Yk >= 50) return Lk;
            try {
              Dk = Gk.length
            } catch (kk) {
              return Lk
            }
            if (!Number.isInteger(Dk) || 0 > Dk || Dk > 4294967295) return Lk;
            const bk = [];
            for (let wk = 0; 50 > Yk && 1e3 > Qk && Dk > wk; wk++) {
              let rk;
              Qk++;
              try {
                rk = Uk.next(Gk[wk])
              } catch (kk) {
                Yk++, rk = jk.coerceFallback(Ak(Rk + 1))
              }
              rk && bk.push(rk)
            }
            return IY(IY({}, Lk), {}, {
              errors: bk
            })
          },
          Ak = function(jk) {
            let rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
            return IY(IY({}, Rk), {}, {
              syntheticException: 0 == jk ? Rk.syntheticException : void 0,
              mechanism: 0 == jk ? kk : {},
              apply(kk) {
                const Rk = Uk(kk, jk, rk + 1);
                if (!Rk) throw yk;
                return Rk
              },
              next: kk => Uk(kk, jk + 1)
            })
          },
          Ck = Ak(rk);
        return IY(IY({}, Ck), {}, {
          apply: kk => {
            var Rk;
            return null !== (Rk = Uk(kk, rk)) && void 0 !== Rk ? Rk : this.coerceFallback(Ck)
          }
        })
      }
    };
    const pY = /^([a-z][a-z0-9.+-]+):/i,
      zY = ["http", "https", "file", "blob", "app", "capacitor", "ionic", "webpack", "webpack-internal", "ng"];

    function FY(kk) {
      if (!kk || "<anonymous>" === kk) return !1;
      const Rk = pY.exec(kk);
      return !Rk || zY.includes(Rk[1].toLowerCase())
    }

    function HY(kk, Rk, jk, rk, Yk) {
      const Qk = {
        platform: kk,
        filename: Rk,
        function: "<anonymous>" === jk ? "?" : jk,
        in_app: FY(Rk)
      };
      return nj(rk) || (Qk.lineno = rk), nj(Yk) || (Qk.colno = Yk), Qk
    }
    const ZY = (kk, Rk) => {
        const jk = -1 !== kk.indexOf("safari-extension"),
          rk = -1 !== kk.indexOf("safari-web-extension");
        return jk || rk ? [-1 !== kk.indexOf("@") ? kk.split("@")[0] : "?", jk ? `safari-extension:${Rk}` : `safari-web-extension:${Rk}`] : [kk, Rk]
      },
      oY = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
      tY = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      XY = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      xY = (kk, Rk) => {
        const jk = oY.exec(kk);
        if (jk) {
          const [, kk, rk, Yk] = jk;
          return HY(Rk, kk, "?", +rk, +Yk)
        }
        const rk = tY.exec(kk);
        if (rk) {
          if (rk[2] && 0 === rk[2].indexOf("eval")) {
            const kk = XY.exec(rk[2]);
            kk && (rk[2] = kk[1], rk[3] = kk[2], rk[4] = kk[3])
          }
          const [kk, jk] = ZY(rk[1] || "?", rk[2]);
          return HY(Rk, jk, kk, rk[3] ? +rk[3] : void 0, rk[4] ? +rk[4] : void 0)
        }
      },
      JY = /^\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:[-a-z]+)?:\/.*?|\[native code\]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      NY = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      vY = (kk, Rk) => {
        const jk = JY.exec(kk);
        if (jk) {
          if (jk[3] && jk[3].indexOf(" > eval") > -1) {
            const kk = NY.exec(jk[3]);
            kk && (jk[1] = jk[1] || "eval", jk[3] = kk[1], jk[4] = kk[2], jk[5] = "")
          }
          let kk = jk[3],
            rk = jk[1] || "?";
          return [rk, kk] = ZY(rk, kk), HY(Rk, kk, rk, jk[4] ? +jk[4] : void 0, jk[5] ? +jk[5] : void 0)
        }
      },
      fY = /\(error: (.*)\)/;

    function iY(kk, Rk) {
      return kk.filename === Rk.filename && kk.function === Rk.function && kk.module === Rk.module && kk.lineno === Rk.lineno && kk.colno === Rk.colno
    }

    function VY(kk) {
      for (let Rk = 1; 10 >= Rk; Rk++) {
        const jk = kk.length - 2 * Rk;
        if (0 > jk) break;
        let rk = !0;
        for (let Yk = 0; Rk > Yk; Yk++)
          if (!iY(kk[jk + Yk], kk[jk + Rk + Yk])) {
            rk = !1;
            break
          } if (rk) {
          for (let rk = 0; Rk > rk; rk++) kk[jk + rk] = kk[jk + Rk + rk];
          return kk.length = jk + Rk, {
            start: jk,
            length: Rk
          }
        }
      }
    }

    function sY(kk, Rk) {
      const jk = Rk.start + Rk.length,
        rk = PY(kk, Rk);
      rk && kk.splice(jk + rk === kk.length ? jk : Rk.start, rk)
    }

    function uY(kk, Rk) {
      let jk = Rk.start;
      for (; jk > 0 && iY(kk[jk - 1], kk[jk - 1 + Rk.length]);) jk--;
      return Rk.start - jk
    }

    function PY(kk, Rk) {
      const jk = Rk.start + Rk.length;
      let rk = jk;
      for (; kk.length > rk && iY(kk[rk], kk[rk - Rk.length]);) rk++;
      return rk - jk
    }

    function mY(kk, Rk) {
      const jk = Rk[0];
      let rk = kk.length - (jk ? uY(kk, jk) : 0);
      for (const Yk of Rk) rk -= PY(kk, Yk);
      return rk
    }

    function hY(kk, Rk, jk) {
      for (let rk = 0; kk.length > rk; rk++) {
        const Yk = kk[(Rk + rk) % kk.length],
          Qk = kk[(jk + rk) % kk.length];
        if (Yk !== Qk) return Qk > Yk
      }
      return !1
    }
    var gY = class {
        match(kk) {
          return this.isDOMException(kk) || this.isDOMError(kk)
        }
        coerce(kk, Rk) {
          const jk = Kj(kk.stack);
          return {
            type: this.getType(kk),
            value: this.getValue(kk),
            stack: jk ? kk.stack : void 0,
            cause: kk.cause ? Rk.next(kk.cause) : void 0,
            synthetic: !1
          }
        }
        getType(kk) {
          return this.isDOMError(kk) ? "DOMError" : "DOMException"
        }
        getValue(kk) {
          const Rk = kk.name || (this.isDOMError(kk) ? "DOMError" : "DOMException");
          return kk.message ? `${Rk}: ${kk.message}` : Rk
        }
        isDOMException(kk) {
          return xj(kk, "DOMException")
        }
        isDOMError(kk) {
          return xj(kk, "DOMError")
        }
      },
      eY = class {
        match(kk) {
          return Jj(kk)
        }
        coerce(kk, Rk) {
          var jk;
          const rk = this.getStack(kk),
            Yk = void 0 === rk ? null === (jk = Rk.syntheticException) || void 0 === jk ? void 0 : jk.stack : void 0,
            Qk = !!Yk;
          return {
            type: this.getType(kk),
            value: this.getMessage(kk, Rk),
            stack: null != rk ? rk : Yk,
            cause: kk.cause ? Rk.next(kk.cause) : void 0,
            synthetic: Qk
          }
        }
        getType(kk) {
          return kk.name || kk.constructor.name
        }
        getMessage(kk, Rk) {
          const jk = kk.message;
          return String(jk.error && "string" == typeof jk.error.message ? jk.error.message : jk)
        }
        getStack(kk) {
          try {
            const Rk = kk.stacktrace;
            if ("string" == typeof Rk && Rk.length > 0) return Rk;
            const jk = kk.stack;
            return "string" == typeof jk && jk.length > 0 ? jk : void 0
          } catch (kk) {
            return
          }
        }
      },
      WY = class {
        match(kk) {
          return !!xj(kk, "ErrorEvent") && (null != kk.error || this._hasUsableMessage(kk))
        }
        coerce(kk, Rk) {
          var jk;
          if (null != kk.error) return Rk.apply(kk.error);
          const rk = Rk.apply(kk.message);
          return IY(IY({}, rk), {}, {
            stack: null !== (jk = this._buildLocationStack(kk)) && void 0 !== jk ? jk : rk.stack,
            synthetic: !0
          })
        }
        _hasUsableMessage(kk) {
          return Kj(kk.message) && kk.message.length > 0
        }
        _buildLocationStack(kk) {
          var Rk, jk;
          const rk = kk,
            Yk = null !== (Rk = rk.lineno) && void 0 !== Rk ? Rk : 0,
            Qk = null !== (jk = rk.colno) && void 0 !== jk ? jk : 0;
          if (Kj(rk.filename) && 0 !== rk.filename.length && 0 !== Yk) return `Error\n    at ${rk.filename}:${Yk}:${Qk}`
        }
      };
    const OY = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i;
    var MY = class {
      match(kk) {
        return "string" == typeof kk
      }
      coerce(kk, Rk) {
        var jk;
        const [rk, Yk] = this.getInfos(kk);
        return {
          type: null != rk ? rk : "Error",
          value: null != Yk ? Yk : kk,
          stack: null === (jk = Rk.syntheticException) || void 0 === jk ? void 0 : jk.stack,
          synthetic: !0
        }
      }
      getInfos(kk) {
        let Rk = "Error",
          jk = kk;
        const rk = kk.match(OY);
        return rk && (Rk = rk[1], jk = rk[2]), [Rk, jk]
      }
    };
    const kQ = ["fatal", "error", "warning", "log", "info", "debug"];

    function RQ(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 40;
      const jk = Object.keys(kk);
      if (jk.sort(), !jk.length) return "[object has no keys]";
      for (let rk = jk.length; rk > 0; rk--) {
        const kk = jk.slice(0, rk).join(", ");
        if (Rk >= kk.length) return rk === jk.length ? kk : kk.length > Rk ? `${kk.slice(0,Rk)}...` : kk
      }
      return ""
    }
    var jQ = class {
        match(kk) {
          return "object" == typeof kk && null !== kk
        }
        coerce(kk, Rk) {
          var jk, rk;
          const Yk = this.getErrorPropertyFromObject(kk);
          return Yk ? Rk.apply(Yk) : {
            type: this.getType(kk),
            value: this.getValue(kk),
            stack: null !== (jk = this.getStack(kk)) && void 0 !== jk ? jk : null === (rk = Rk.syntheticException) || void 0 === rk ? void 0 : rk.stack,
            level: this.isSeverityLevel(kk.level) ? kk.level : "error",
            synthetic: !0
          }
        }
        getType(kk) {
          if (Nj(kk)) return kk.constructor.name;
          const Rk = "name" in kk ? kk.name : void 0;
          return Kj(Rk) && !aj(Rk) ? Rk : "Error"
        }
        getValue(kk) {
          if ("name" in kk && "string" == typeof kk.name) {
            let Rk = `'${kk.name}' captured as exception`;
            return "message" in kk && "string" == typeof kk.message && (Rk += ` with message: '${kk.message}'`), Rk
          }
          if ("message" in kk && "string" == typeof kk.message) return kk.message;
          const Rk = this.getObjectClassName(kk);
          return `${Rk&&"Object"!==Rk?`'${Rk}'`:"Object"} captured as exception with keys: ${RQ(kk)}`
        }
        isSeverityLevel(kk) {
          return Kj(kk) && !aj(kk) && kQ.indexOf(kk) >= 0
        }
        getStack(kk) {
          try {
            return Kj(kk.stacktrace) && kk.stacktrace.length > 0 ? kk.stacktrace : Kj(kk.stack) && kk.stack.length > 0 ? kk.stack : void 0
          } catch (kk) {
            return
          }
        }
        getErrorPropertyFromObject(kk) {
          for (const Rk in kk)
            if ({}.hasOwnProperty.call(kk, Rk)) {
              const jk = kk[Rk];
              if (Jj(jk)) return jk
            }
        }
        getObjectClassName(kk) {
          try {
            const Rk = Object.getPrototypeOf(kk);
            return Rk ? Rk.constructor.name : void 0
          } catch (kk) {
            return
          }
        }
      },
      rQ = class {
        match(kk) {
          return Nj(kk)
        }
        coerce(kk, Rk) {
          var jk;
          const rk = kk.constructor.name;
          return {
            type: rk,
            value: `${rk} captured as exception with keys: ${RQ(kk)}`,
            stack: null === (jk = Rk.syntheticException) || void 0 === jk ? void 0 : jk.stack,
            synthetic: !0
          }
        }
      },
      YQ = class {
        match(kk) {
          return Xj(kk)
        }
        coerce(kk, Rk) {
          var jk;
          return {
            type: "Error",
            value: `Primitive value captured as exception: ${String(kk)}`,
            stack: null === (jk = Rk.syntheticException) || void 0 === jk ? void 0 : jk.stack,
            synthetic: !0
          }
        }
      },
      QQ = class {
        match(kk) {
          return xj(kk, "PromiseRejectionEvent") || this.isCustomEventWrappingRejection(kk)
        }
        isCustomEventWrappingRejection(kk) {
          if (!Nj(kk)) return !1;
          try {
            const Rk = kk.detail;
            return null != Rk && "object" == typeof Rk && "reason" in Rk
          } catch (kk) {
            return !1
          }
        }
        coerce(kk, Rk) {
          var jk;
          const rk = this.getUnhandledRejectionReason(kk);
          return Xj(rk) ? {
            type: "UnhandledRejection",
            value: `Non-Error promise rejection captured with value: ${String(rk)}`,
            stack: null === (jk = Rk.syntheticException) || void 0 === jk ? void 0 : jk.stack,
            synthetic: !0
          } : Rk.apply(rk)
        }
        getUnhandledRejectionReason(kk) {
          try {
            if ("reason" in kk) return kk.reason;
            if ("detail" in kk && null != kk.detail && "object" == typeof kk.detail && "reason" in kk.detail) return kk.detail.reason
          } catch (kk) {}
          return kk
        }
      };
    const wQ = "$message",
      TQ = "$timestamp",
      cQ = new Set([wQ, TQ]),
      yQ = {
        enabled: !0,
        max_bytes: 32768
      };

    function UQ(kk) {
      var Rk;
      return kk ? {
        enabled: null !== (Rk = kk.enabled) && void 0 !== Rk ? Rk : yQ.enabled,
        max_bytes: CQ(kk.max_bytes, yQ.max_bytes)
      } : IY({}, yQ)
    }
    var AQ = class {
      constructor(kk) {
        this._entries = [], this._totalBytes = 0, this._config = UQ(kk)
      }
      setConfig(kk) {
        this._config = UQ(kk), this._trimToMaxBytes()
      }
      add(kk) {
        const Rk = function(kk) {
          let Rk;
          try {
            Rk = Dj(kk)
          } catch (kk) {
            return
          }
          try {
            const kk = JSON.parse(Rk);
            if (!Sj(kk)) return;
            const jk = kk,
              rk = jk[wQ],
              Yk = jk[TQ];
            if (!Kj(rk) || 0 === rk.trim().length) return;
            if (!Kj(Yk) && !Fj(Yk)) return;
            return {
              step: jk,
              json: Rk
            }
          } catch (kk) {
            return
          }
        }(kk);
        if (!Rk) return;
        const jk = function(kk) {
          if ("u" > typeof TextEncoder) return (new TextEncoder).encode(kk).length;
          const Rk = encodeURIComponent(kk);
          let jk = 0;
          for (let rk = 0; Rk.length > rk; rk++) "%" === Rk[rk] ? (jk += 1, rk += 2) : jk += 1;
          return jk
        }(Rk.json);
        jk > this._config.max_bytes || (this._entries.push({
          step: Rk.step,
          bytes: jk
        }), this._totalBytes += jk, this._trimToMaxBytes())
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

    function CQ(kk, Rk) {
      if (!Fj(kk) || 1 / 0 === kk || -1 / 0 === kk) return Rk;
      const jk = Math.floor(kk);
      return 0 > jk ? Rk : jk
    }
    const EQ = kk => {
      if ("string" != typeof kk) return kk;
      try {
        return JSON.parse(kk)
      } catch (Yk) {
        return kk
      }
    };

    function GQ(kk) {
      return "string" == typeof kk || kk
    }

    function LQ(kk) {
      return "string" == typeof kk ? kk : void 0
    }
    const DQ = ["$feature_flag", "$feature_flag_response", "$feature_flag_has_experiment", "$feature_flag_id", "$feature_flag_version", "$feature_flag_reason", "$feature_flag_request_id", "$feature_flag_evaluated_at", "$feature_flag_error", "locally_evaluated", "$groups", "$process_person_profile", "$geoip_disable", "$current_url", "$pathname", "$referring_domain", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", "gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx", "$session_id", "$window_id", "$lib", "$lib_version", "$device_id", "$is_server"],
      bQ = "NativeGzipValidationError",
      BQ = kk => kk.length >= 2 && 31 === kk[0] && 139 === kk[1],
      IQ = (kk, Rk) => kk === Uj.GZipJS || Rk === Uj.GZipJS || "gzip" === Rk,
      dQ = kk => !(!kk || "object" != typeof kk) && "NotReadableError" === ("name" in kk ? String(kk.name) : "");
    let lQ;
    const SQ = kk => {
        throw UY(bQ, `Native gzip produced invalid output: ${kk}`)
      },
      qQ = (nQ = uj((function*(kk, Rk) {
        18 > kk.size && SQ("too-short");
        const jk = new Uint8Array(yield kk.slice(0, 10).arrayBuffer());
        BQ(jk) && 8 === jk[2] || SQ("invalid-header");
        const rk = new DataView(yield kk.slice(kk.size - 8).arrayBuffer());
        rk.getUint32(0, !0) !== (kk => {
          const Rk = (() => {
            if (lQ) return lQ;
            lQ = [];
            for (let kk = 0; 256 > kk; kk++) {
              let Rk = kk;
              for (let kk = 0; 8 > kk; kk++) Rk = 1 & Rk ? 3988292384 ^ Rk >>> 1 : Rk >>> 1;
              lQ[kk] = Rk >>> 0
            }
            return lQ
          })();
          let jk = 4294967295;
          for (let rk = 0; kk.length > rk; rk++) jk = Rk[255 & (jk ^ kk[rk])] ^ jk >>> 8;
          return (4294967295 ^ jk) >>> 0
        })(Rk) && SQ("invalid-crc");
        const Yk = Rk.length >>> 0;
        rk.getUint32(4, !0) !== Yk && SQ("invalid-size")
      })), function(kk, Rk) {
        return nQ.apply(this, arguments)
      });
    var nQ;

    function KQ() {
      return KQ = uj((function*(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
          jk = arguments.length > 2 ? arguments[2] : void 0;
        try {
          const Rk = (new TextEncoder).encode(kk),
            jk = new globalThis.CompressionStream("gzip"),
            Yk = jk.writable.getWriter(),
            Qk = Yk.write(Rk).then((() => Yk.close())).catch((rk = uj((function*(kk) {
              try {
                yield Yk.abort(kk)
              } catch (kk) {}
              throw kk
            })), function(kk) {
              return rk.apply(this, arguments)
            })),
            wk = new Response(jk.readable).blob(),
            [Tk] = yield Promise.all([wk, Qk]);
          return yield qQ(Tk, Rk), Tk
        } catch (kk) {
          if (null == jk ? void 0 : jk.rethrow) throw kk;
          return Rk && console.error("Failed to gzip compress data", kk), null
        }
        var rk
      })), KQ.apply(this, arguments)
    }

    function aQ(kk, Rk) {
      if (null == kk) return {};
      var jk, rk, Yk = function(kk, Rk) {
        if (null == kk) return {};
        var jk = {};
        for (var rk in kk)
          if ({}.hasOwnProperty.call(kk, rk)) {
            if (Rk.includes(rk)) continue;
            jk[rk] = kk[rk]
          } return jk
      }(kk, Rk);
      if (Object.getOwnPropertySymbols) {
        var Qk = Object.getOwnPropertySymbols(kk);
        for (rk = 0; Qk.length > rk; rk++) Rk.includes(jk = Qk[rk]) || {}.propertyIsEnumerable.call(kk, jk) && (Yk[jk] = kk[jk])
      }
      return Yk
    }
    const pQ = "[redacted]",
      zQ = /^[A-Za-z0-9+/\n\r]+=*$/,
      FQ = /^[A-Za-z0-9_-]+={0,2}$/,
      HQ = /[-_]/,
      ZQ = /^data:[^,\s]*;base64,/i,
      oQ = /^[A-Za-z0-9+/_-]+={0,2}$/,
      tQ = /\bph[a-z]_[A-Za-z0-9_-]{20,}\b/g,
      XQ = /^(authorization|cookie|set-cookie|x-api-key|api[-_]?key|api[-_]?token|access[-_]?token|refresh[-_]?token|token|password|secret|client[-_]?secret|private[-_]?key)$/i,
      xQ = /[a-z][a-z0-9+.-]{0,63}:[^\s<>"]+/gi,
      JQ = /[\s<>"]/,
      NQ = new RegExp(xQ.source, "i"),
      vQ = /[a-z][a-z0-9+.-]{0,63}:\/\//i,
      fQ = new RegExp(`^${vQ.source}`, "i"),
      iQ = new RegExp(vQ.source, "gi"),
      VQ = /(^|[-_./;])(auth|token|secret|password|passwd|pwd|credential|signature|sig|key|hmac|sas|bearer|jwt|session|sessionid)([-_./;]|$)/i,
      sQ = /^(code|AWSAccessKeyId|GoogleAccessId|Policy)$/i,
      uQ = /[\u00A0\u1680\u2000-\u200A\u202F\u205F\u3000]/g,
      PQ = /[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,255}\.[A-Za-z]{2,24}/g,
      mQ = /\b(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\b/g,
      hQ = /(^|[^\w:])((?:(?:[0-9A-Fa-f]{1,4}:){7}[0-9A-Fa-f]{1,4}|(?:[0-9A-Fa-f]{1,4}:){1,7}:|(?:[0-9A-Fa-f]{1,4}:){1,6}:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,5}|::(?:[0-9A-Fa-f]{1,4}(?::[0-9A-Fa-f]{1,4}){0,6})))(?=$|[^\w:])/g,
      gQ = /\b\d{3}[ .-]\d{2}[ .-]\d{4}\b/g,
      eQ = /\b\d(?:[ ./-]?\d){12,}\b/g,
      WQ = /\d+/g,
      OQ = /(^|[^\w+])((?:\+?1[ ./-]?)?(?:\(\d{3}\)[ ./-]?|\d{3}[ ./-])\d{3}[ ./-]\d{4})(?![\w])/g,
      MQ = /(^|[^\w])(\+\d{1,3}(?:[ ./()-]{0,2}\d){7,13})(?![\w])/g;

    function kw(kk) {
      return function(kk) {
        return XQ.test(kk)
      }(kk) || VQ.test(kk) || sQ.test(kk)
    }

    function Rw(kk) {
      return kk.split("&", 129).length > 128
    }

    function jw(kk, Rk, jk) {
      return kw(kk) || Rk.includes(";") && function(kk) {
        return kk.split(";").some((kk => kw(kk.split("=", 1)[0])))
      }(Rk) ? pQ : NQ.test(Rk) ? jk ? yw(Rk, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : pQ : Rk
    }

    function rw(kk, Rk) {
      const jk = new URLSearchParams;
      let rk = !1,
        Yk = !1;
      for (const [Qk, wk] of new URLSearchParams(kk)) {
        const kk = Uw(Qk),
          Tk = Uw(wk);
        rk || (rk = kk !== Qk || Tk !== wk);
        const ck = jw(kk, Tk, Rk);
        rk || (rk = ck !== Tk), Yk = kw(kk) || ck !== Tk, jk.append(kk, ck)
      }
      return {
        changed: rk,
        lastFieldSensitive: Yk,
        serialized: jk.toString()
      }
    }

    function Yw(kk, Rk) {
      if (!kk.includes("=")) return {
        value: Qw(kk, Rk),
        lastFieldSensitive: !1
      };
      const jk = rw(kk, Rk);
      return {
        value: jk.changed ? jk.serialized : kk,
        lastFieldSensitive: jk.lastFieldSensitive
      }
    }

    function Qw(kk, Rk) {
      return Rk ? yw(kk, {
        allowNestedUrls: !1,
        stripPunctuation: !0
      }) : NQ.test(kk) ? pQ : kk
    }

    function ww(kk, Rk, jk) {
      return "#" === kk ? !Rk.fragment && (Rk.fragment = !0) : "?" === kk && (Rk.fragment ? "=" !== jk && !Rk.fragmentQuery && (Rk.fragmentQuery = !0) : !Rk.query && (Rk.query = !0))
    }

    function Tw(kk, Rk) {
      var jk;
      if (kk.length > 8192 && fQ.test(kk)) return pQ;
      const {
        address: rk,
        suffix: Yk
      } = Rk.stripPunctuation ? function(kk) {
        let Rk = kk.length;
        for (; Rk > 0 && ".,;:!?)]}'".includes(kk[Rk - 1]);) Rk--;
        return {
          address: kk.slice(0, Rk),
          suffix: kk.slice(Rk)
        }
      }(kk) : {
        address: kk,
        suffix: ""
      };
      let Qk;
      try {
        Qk = new URL(rk)
      } catch (kk) {
        return pQ + Yk
      }
      const wk = Qk.search.slice(1),
        Tk = "" !== Qk.hash,
        ck = function(kk) {
          const Rk = kk.slice(1),
            jk = Rk.indexOf("?");
          return 0 > jk ? {
            head: Rk,
            tail: null
          } : {
            head: Rk.slice(0, jk),
            tail: Rk.slice(jk + 1)
          }
        }(Qk.hash);
      if (Rw(wk) || Rw(ck.head) || Rw(null !== (jk = ck.tail) && void 0 !== jk ? jk : "")) return pQ + Yk;
      let yk = !1;
      (Qk.username || Qk.password) && (Qk.username = pQ, Qk.password = "", yk = !0);
      const Uk = rw(wk, Rk.allowNestedUrls);
      Uk.changed && (Qk.search = Uk.serialized, yk = !0);
      const Ak = Yw(ck.head, Rk.allowNestedUrls),
        Ck = null === ck.tail ? null : (Ek = ck.tail, Ak.lastFieldSensitive ? {
          value: "" === Ek ? "" : pQ,
          lastFieldSensitive: !0
        } : Yw(Ek, Rk.allowNestedUrls));
      var Ek;
      const Gk = null === Ck ? Ak.value : `${Ak.value}?${Ck.value}`;
      Gk !== Qk.hash.slice(1) && (Qk.hash = Gk, yk = !0);
      const Lk = Tk ? null != Ck ? Ck : Ak : Uk;
      return (yk ? Uw(Qk.toString()) : rk) + (Lk.lastFieldSensitive ? "" : Yk)
    }

    function yw(kk, Rk) {
      return kk.replace(xQ, (jk => function(kk, Rk) {
        const jk = function(kk) {
          if (!kk.includes("://")) return [];
          const Rk = [...kk.matchAll(iQ)].map((kk => kk.index)),
            jk = [],
            rk = {
              query: !1,
              fragment: !1,
              fragmentQuery: !1
            };
          let Yk = 0,
            Qk = !1,
            wk = "";
          for (let Tk = 0; kk.length > Tk && Rk.length > Yk; Tk++) {
            Rk[Yk] === Tk && (Tk > 0 && "=" !== wk && jk.push(Tk), Yk++);
            const ck = kk[Tk];
            ww(ck, rk, wk) ? (wk = ck, Qk = !0) : Qk && "=&".includes(ck) && (wk = ck)
          }
          return jk
        }(kk);
        if (0 === jk.length) return Tw(kk, Rk);
        let rk = "",
          Yk = 0;
        for (const Qk of jk) rk += Tw(kk.slice(Yk, Qk), IY(IY({}, Rk), {}, {
          stripPunctuation: !1
        })), Yk = Qk;
        return rk + Tw(kk.slice(Yk), Rk)
      }(jk, IY(IY({}, Rk), {}, {
        stripPunctuation: Rk.stripPunctuation && jk.length !== kk.length
      }))))
    }

    function Uw(kk) {
      return kk.replace(tQ, pQ)
    }

    function Aw(kk) {
      let Rk = 0,
        jk = !1;
      for (let rk = kk.length - 1; rk >= 0; rk--) {
        let Yk = kk.charCodeAt(rk) - 48;
        if (0 > Yk || Yk > 9) return !1;
        jk && (Yk *= 2, Yk > 9 && (Yk -= 9)), Rk += Yk, jk = !jk
      }
      return Rk % 10 == 0
    }

    function Cw(kk) {
      const Rk = [];
      for (let Qk = WQ.exec(kk); null !== Qk; Qk = WQ.exec(kk)) Rk.push({
        digits: Qk[0],
        start: Qk.index,
        end: Qk.index + Qk[0].length
      });
      let jk = "",
        rk = 0,
        Yk = 0;
      for (; Rk.length > Yk;) {
        let Qk = "",
          wk = -1;
        for (let kk = Yk; Rk.length > kk && (Qk += Rk[kk].digits, 19 >= Qk.length); kk++) Qk.length >= 13 && Aw(Qk) && (wk = kk);
        0 > wk ? Yk++ : (jk += kk.slice(rk, Rk[Yk].start) + pQ, rk = Rk[wk].end, Yk = wk + 1)
      }
      return jk + kk.slice(rk)
    }
    const Ew = {}.propertyIsEnumerable;

    function Gw(kk, Rk) {
      try {
        return bw(kk, Rk, {
          ancestors: new WeakSet,
          remainingNodes: 1e4
        }, 0)
      } catch (kk) {
        return []
      }
    }

    function Lw(kk, Rk, jk, rk) {
      if (0 >= jk.remainingNodes) return {
        stringValue: jY
      };
      if (jk.remainingNodes--, Zj(kk)) return {
        boolValue: kk
      };
      if ("bigint" == typeof kk) return function(kk, Rk) {
        const jk = kk.toString(),
          rk = BigInt("9223372036854775808");
        return kk >= rk || -rk > kk ? (null == Rk || Rk.debug(`Attribute ${jk} is outside the int64 range; encoding it as a string`), {
          stringValue: jk
        }) : {
          intValue: jk
        }
      }(kk, Rk);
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
          const jk = BigInt(kk).toString();
          return kk >= 0x8000000000000000 || -0x8000000000000000 > kk ? (null == Rk || Rk.debug(`Attribute ${jk} is outside the int64 range; encoding it as a string`), {
            stringValue: jk
          }) : {
            intValue: jk
          }
        }
        return {
          doubleValue: kk
        }
      }
      if ("string" == typeof kk) return {
        stringValue: YY(kk)
      };
      if ("function" == typeof kk) return {
        stringValue: "[Function]"
      };
      if ("symbol" == typeof kk) return {
        stringValue: String(kk)
      };
      if ("object" == typeof kk && null !== kk) {
        if (jk.ancestors.has(kk)) return {
          stringValue: "[Circular]"
        };
        if (rk >= 20) return {
          stringValue: jY
        };
        if (kk instanceof Date) {
          const Rk = kk.getTime(),
            jk = Number.isFinite(Rk) ? kk.toISOString() : String(kk);
          return {
            stringValue: "string" == typeof jk ? YY(jk) : String(jk)
          }
        }
        jk.ancestors.add(kk);
        try {
          try {
            const Yk = kk.toJSON;
            if ("function" == typeof Yk) return Lw(Yk.call(kk), Rk, jk, rk + 1)
          } catch (kk) {}
          return dj(kk) ? {
            arrayValue: {
              values: Dw(kk, Rk, jk, rk + 1)
            }
          } : {
            kvlistValue: {
              values: bw(kk, Rk, jk, rk + 1)
            }
          }
        } finally {
          jk.ancestors.delete(kk)
        }
      }
      return {
        stringValue: YY(String(kk))
      }
    }

    function Dw(kk, Rk, jk, rk) {
      const Yk = [],
        Qk = Math.min(kk.length, 1e3);
      let wk = 0;
      for (; Qk > wk && jk.remainingNodes > 0; wk++) try {
        const Qk = wk in kk ? kk[wk] : void 0;
        if (zj(Qk)) continue;
        Yk.push(Lw(Qk, Rk, jk, rk))
      } catch (kk) {
        Yk.push({
          stringValue: rY
        })
      }
      return kk.length > wk && Yk.push({
        stringValue: jY
      }), Yk
    }

    function bw(kk, Rk, jk, rk) {
      const Yk = [];
      for (const Qk in kk)
        if (Ew.call(kk, Qk)) {
          if (!Qk) {
            null == Rk || Rk.debug("Dropping an attribute with an empty key");
            continue
          }
          if (Yk.length >= 1e3 || 0 >= jk.remainingNodes) {
            null == Rk || Rk.debug("Attributes truncated: the value exceeds the OTLP encoder budget");
            break
          }
          try {
            const wk = kk[Qk];
            if (pj(wk) || nj(wk)) continue;
            Yk.push({
              key: YY(Qk),
              value: Lw(wk, Rk, jk, rk)
            })
          } catch (kk) {
            Yk.push({
              key: YY(Qk),
              value: {
                stringValue: rY
              }
            })
          }
        } return Yk
    }

    function Bw(kk, Rk, jk) {
      return IY(IY(IY(IY({}, QY({}, kk.resourceAttributes)), {}, {
        "service.name": kk.serviceName || "unknown_service"
      }, kk.environment && {
        "deployment.environment": kk.environment
      }), kk.serviceVersion && {
        "service.version": kk.serviceVersion
      }), {}, {
        "telemetry.sdk.name": Rk,
        "telemetry.sdk.version": jk
      })
    }
    const Iw = ["service.name", "deployment.environment", "service.version", "telemetry.sdk.name", "telemetry.sdk.version"];

    function dw(kk, Rk) {
      const jk = QY({}, kk),
        rk = {};
      for (const Yk of Iw)({}).hasOwnProperty.call(jk, Yk) && (rk[Yk] = jk[Yk], delete jk[Yk]);
      return [...Gw(jk, Rk), ...Gw(rk, Rk)]
    }
    const lw = {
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
      Sw = {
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
      qw = Sw.info;

    function nw(kk) {
      try {
        return YY(String(kk))
      } catch (kk) {
        return rY
      }
    }

    function Kw(kk, Rk, jk, rk) {
      const Yk = kk.level || "info",
        {
          text: Qk,
          number: wk
        } = Sw[Yk] || qw,
        Tk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now();
          return String(kk) + "000000"
        }(Fj(rk) ? rk : void 0),
        ck = {};
      Rk.distinctId && (ck.posthogDistinctId = Rk.distinctId), Rk.sessionId && (ck.sessionId = Rk.sessionId), Rk.windowId && (ck["window.id"] = Rk.windowId), zj(Rk.sessionStartTimestamp) || (ck.sessionStartTimestamp = String(Rk.sessionStartTimestamp)), zj(Rk.lastActivityTimestamp) || (ck.lastActivityTimestamp = String(Rk.lastActivityTimestamp)), Rk.currentUrl && (ck["url.full"] = Rk.currentUrl), Rk.screenName && (ck["screen.name"] = Rk.screenName), Rk.appState && (ck["app.state"] = Rk.appState), Rk.activeFeatureFlags && Rk.activeFeatureFlags.length > 0 && (ck.feature_flags = Rk.activeFeatureFlags);
      const yk = IY({}, ck),
        Uk = kk.attributes;
      if (Uk) {
        let kk = [];
        try {
          kk = Object.keys(Uk)
        } catch (Rk) {
          kk = []
        }
        for (const jk of kk) {
          let kk;
          try {
            kk = Uk[jk]
          } catch (Rk) {
            kk = rY
          }
          Object.defineProperty(yk, jk, {
            value: kk,
            enumerable: !0,
            writable: !0,
            configurable: !0
          })
        }
      }
      const Ak = {
        timeUnixNano: Tk,
        observedTimeUnixNano: Tk,
        severityNumber: wk,
        severityText: Qk,
        body: {
          stringValue: nw(kk.body)
        },
        attributes: Gw(yk, jk)
      };
      return kk.trace_id && (Ak.traceId = kk.trace_id), kk.span_id && (Ak.spanId = kk.span_id), nj(kk.trace_flags) || (Ak.flags = kk.trace_flags), Ak
    }

    function aw(kk, Rk, jk) {
      return Bw(kk, Rk, jk)
    }

    function pw(kk, Rk, jk, rk) {
      return {
        resourceLogs: [{
          resource: {
            attributes: dw(Rk)
          },
          scopeLogs: [{
            scope: {
              name: jk,
              version: rk
            },
            logRecords: kk
          }]
        }]
      }
    }
    var zw = class {
      constructor(kk) {
        this._onFire = kk, this._firesAt = 0
      }
      get pending() {
        return !!this._timer
      }
      arm(kk) {
        this.clear(), this._firesAt = Date.now() + kk, this._timer = EY((() => {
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

    function Fw() {
      return .75 + .5 * Math.random()
    }

    function Hw(kk, Rk, jk, rk) {
      const Yk = Math.min(Math.max(0, Rk - 1), 6),
        Qk = kk * Math.pow(2, Yk);
      return Math.round((void 0 === rk ? Qk : Math.min(Qk, Math.max(rk, kk))) * jk)
    }
    var Zw = class {
      constructor(kk, Rk, jk, rk, Yk) {
        let Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : () => Promise.resolve(),
          wk = arguments.length > 6 ? arguments[6] : void 0;
        var Tk;
        this._instance = kk, this._config = Rk, this._logger = jk, this._getContext = rk, this._onReady = Yk, this._waitForStoragePersist = Qk, this._scopeName = wk, this._flushTimer = new zw((() => this._flushInBackground())), this._flushPromise = null, this._evictedSinceAdvance = 0, this._queueGeneration = 0, this._retryAfter = new TY, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._maxBufferSize = Rk.maxBufferSize, this._maxQueueSize = Math.max(null !== (Tk = Rk.maxQueueSize) && void 0 !== Tk ? Tk : Rk.maxBufferSize, Rk.maxBufferSize), this._flushIntervalMs = Rk.flushIntervalMs, this._maxBatchRecordsPerPost = Rk.maxBatchRecordsPerPost, this._rateCapWindowMs = Rk.rateCapWindowMs, this._maxLogsPerInterval = Rk.maxLogsPerInterval
      }
      clearQueue() {
        this._queueGeneration++, this._instance.setPersistedProperty(yj.LogsQueue, [])
      }
      reset() {
        this._flushTimer.clear(), this._intervalWindowStart = 0, this._intervalLogCount = 0, this._droppedWarned = !1, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.reset(), this._maxBatchRecordsPerPost = this._config.maxBatchRecordsPerPost
      }
      onReconnect() {
        this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._retryAfter.isOpen() ? this._hasQueuedRecords() && this._armFlushTimer() : this._flushInBackground()
      }
      captureLog(kk, Rk) {
        var jk;
        if (this._instance.isDisabled) return;
        if (this._instance.optedOut) return;
        if (!(null == kk ? void 0 : kk.body)) return;
        const rk = this._runBeforeSend(kk);
        if (null === rk) return;
        if (!rk.body) return void this._logger.info("Log was rejected in beforeSend function");
        if (!this._checkRateLimit()) return;
        const Yk = {
          record: Kw(rk, null !== (jk = null == Rk ? void 0 : Rk.context) && void 0 !== jk ? jk : this._getContext(), this._logger, null == Rk ? void 0 : Rk.occurredAtMs)
        };
        this._onReady((() => this._enqueue(Yk)))
      }
      _runBeforeSend(kk) {
        const Rk = this._config.beforeSend;
        if (!Rk) return kk;
        const jk = dj(Rk) ? Rk : [Rk];
        let rk = kk;
        for (const Yk of jk) try {
          const kk = Yk(rk);
          if (!kk) return this._logger.info("Log was rejected in beforeSend function"), null;
          rk = kk
        } catch (kk) {
          return this._logger.error("Error in beforeSend function for log:", kk), null
        }
        return rk
      }
      _checkRateLimit() {
        if (void 0 === this._maxLogsPerInterval) return !0;
        const kk = Date.now(),
          Rk = kk - this._intervalWindowStart;
        return this._rateCapWindowMs > Rk && Rk >= 0 || (this._intervalWindowStart = kk, this._intervalLogCount = 0, this._droppedWarned = !1), this._maxLogsPerInterval > this._intervalLogCount ? (this._intervalLogCount++, !0) : (this._droppedWarned || (this._logger.warn(`captureLog dropping logs: exceeded ${this._maxLogsPerInterval} logs per ${this._rateCapWindowMs}ms`), this._droppedWarned = !0), !1)
      }
      flush() {
        var kk = this;
        return uj((function*() {
          if (!kk._instance.isDisabled) return kk._flushPromise || (kk._flushPromise = kk._flushInner().finally((() => {
            kk._flushPromise = null
          }))), kk._flushPromise
        }))()
      }
      _flushInner() {
        var kk = this;
        return uj((function*() {
          var Rk;
          kk._flushTimer.clear();
          let jk = null !== (Rk = kk._instance.getPersistedProperty(yj.LogsQueue)) && void 0 !== Rk ? Rk : [];
          if (0 === jk.length) return;
          const rk = jk.length;
          let Yk = 0;
          for (; jk.length > 0 && rk > Yk;) {
            var Qk, wk;
            const Rk = kk._queueGeneration;
            kk._evictedSinceAdvance = 0;
            const rk = Math.min(jk.length, kk._maxBatchRecordsPerPost),
              Tk = jk.slice(0, rk),
              ck = pw(Tk.map((kk => kk.record)), kk._buildResourceAttributes(), null !== (Qk = kk._scopeName) && void 0 !== Qk ? Qk : kk._instance.getLibraryId(), kk._instance.getLibraryVersion()),
              yk = yield kk._instance._sendLogsBatch(ck);
            if (kk._queueGeneration !== Rk) return;
            if ("too-large" === yk.kind && Tk.length > 1) kk._maxBatchRecordsPerPost = Math.max(1, Math.floor(Tk.length / 2)), kk._logger.warn(`Logs batch of size ${Tk.length} was too large for the ingestion endpoint, reducing batch size to ${kk._maxBatchRecordsPerPost}`);
            else {
              if (kk._retryAfter.record(yk), kk._flushTimer.pending && kk._flushTimer.arm(Math.max(kk._flushIntervalMs, kk._retryAfter.remainingMs())), "retry-later" === yk.kind) throw yk.error;
              if ("too-large" === yk.kind ? kk._logger.warn("Dropping a single log record with batch size 1 \u2014 the record is larger than the server cap and cannot be split further.") : "ok" === yk.kind && kk._config.maxBatchRecordsPerPost > kk._maxBatchRecordsPerPost && (kk._maxBatchRecordsPerPost = Math.min(kk._config.maxBatchRecordsPerPost, kk._maxBatchRecordsPerPost + 1)), yield kk._persistQueueAdvance(Tk.length), jk = null !== (wk = kk._instance.getPersistedProperty(yj.LogsQueue)) && void 0 !== wk ? wk : [], Yk += Tk.length, "fatal" === yk.kind) throw yk.error
            }
          }
        }))()
      }
      _persistQueueAdvance(kk) {
        var Rk = this;
        return uj((function*() {
          var jk;
          const rk = Math.max(0, kk - Rk._evictedSinceAdvance),
            Yk = null !== (jk = Rk._instance.getPersistedProperty(yj.LogsQueue)) && void 0 !== jk ? jk : [];
          Rk._instance.setPersistedProperty(yj.LogsQueue, Yk.slice(rk)), yield Rk._waitForStoragePersist()
        }))()
      }
      _buildResourceAttributes() {
        return aw(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion())
      }
      _enqueue(kk) {
        var Rk;
        if (this._instance.optedOut) return;
        const jk = null !== (Rk = this._instance.getPersistedProperty(yj.LogsQueue)) && void 0 !== Rk ? Rk : [];
        this._maxQueueSize > jk.length || (jk.shift(), this._evictedSinceAdvance++, this._logger.info("Logs queue is full, dropping oldest record.")), jk.push(kk), this._instance.setPersistedProperty(yj.LogsQueue, jk), this._maxBufferSize > jk.length || this._retryAfter.isOpen() ? this._armFlushTimer() : this._flushInBackground()
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(Math.max(this._flushIntervalMs, this._retryAfter.remainingMs()))
      }
      _nextFlushDelay() {
        return Math.max(Hw(this._flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _hasQueuedRecords() {
        const kk = this._instance.getPersistedProperty(yj.LogsQueue);
        return !!kk && kk.length > 0
      }
      shutdown(kk) {
        var Rk = this;
        return uj((function*() {
          Rk._flushTimer.clear();
          const jk = Rk.flush().catch((() => {}));
          void 0 !== kk ? yield GY(jk, kk): yield jk
        }))()
      }
      flushWithTimeout(kk) {
        var Rk = this;
        return uj((function*() {
          const jk = Rk.flush();
          yield GY(jk, kk, (() => {
            jk.catch((() => {}))
          }))
        }))()
      }
      _flushInBackground() {
        this.flush().then((() => {
          this._consecutiveFlushFailures = 0, this._flushJitter = 1
        }), (kk => {
          this._consecutiveFlushFailures++, this._flushJitter = Fw(), this._logger.error("PostHog logs flush failed:", kk)
        })).finally((() => {
          !this._instance.isDisabled && this._hasQueuedRecords() && this._flushTimer.armNoEarlierThan(this._nextFlushDelay())
        }))
      }
    };
    const ow = [0, 5, 10, 25, 50, 75, 100, 250, 500, 750, 1e3, 2500, 5e3, 7500, 1e4];

    function tw(kk) {
      return String(kk) + "000000"
    }

    function Xw(kk, Rk, jk, rk) {
      let Yk = "";
      return rk && (Yk = Object.keys(rk).sort().map((kk => `${JSON.stringify(kk)}:${JSON.stringify(rk[kk])}`)).join(",")), `${kk}\0${Rk}\0${null!=jk?jk:""}\0${Yk}`
    }
    var xw = class {
      constructor(kk, Rk, jk) {
        this._instance = kk, this._config = Rk, this._logger = jk, this._series = new Map, this._flushTimer = new zw((() => this.flush().catch((kk => {
          this._logger.error("Metrics flush failed:", kk)
        })))), this._flushPromise = null, this._seriesCapWarned = !1, this._typeByName = new Map, this._typeCollisionWarned = new Set, this._retryAfter = new TY, this._consecutiveFlushFailures = 0, this._flushJitter = 1, this._generation = 0
      }
      count(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          jk = arguments.length > 2 ? arguments[2] : void 0;
        this._capture({
          name: kk,
          type: "count",
          value: Rk,
          unit: null == jk ? void 0 : jk.unit,
          attributes: null == jk ? void 0 : jk.attributes
        })
      }
      gauge(kk, Rk, jk) {
        this._capture({
          name: kk,
          type: "gauge",
          value: Rk,
          unit: null == jk ? void 0 : jk.unit,
          attributes: null == jk ? void 0 : jk.attributes
        })
      }
      histogram(kk, Rk, jk) {
        this._capture({
          name: kk,
          type: "histogram",
          value: Rk,
          unit: null == jk ? void 0 : jk.unit,
          attributes: null == jk ? void 0 : jk.attributes
        })
      }
      flush() {
        var kk = this;
        const Rk = this._flushPromise,
          jk = function() {
            var jk = uj((function*() {
              Rk && (yield Rk.catch((() => {}))), yield kk._doFlush()
            }));
            return function() {
              return jk.apply(this, arguments)
            }
          }()().finally((() => {
            this._flushPromise === jk && (this._flushPromise = null)
          }));
        return this._flushPromise = jk, jk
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
        const Rk = this._runBeforeSend(kk);
        if (null === Rk) return;
        if (!Rk.name || "string" != typeof Rk.name) return void this._logger.warn("Dropping metric with empty name");
        if ("number" != typeof Rk.value || !Number.isFinite(Rk.value)) return void this._logger.warn(`Dropping metric '${Rk.name}': value must be a finite number`);
        if ("count" === Rk.type && 0 > Rk.value) return void this._logger.warn(`Dropping count '${Rk.name}': counters are monotonic, value must be >= 0`);
        let jk, rk;
        try {
          jk = Rk.attributes ? IY({}, Rk.attributes) : void 0, rk = Xw(Rk.type, Rk.name, Rk.unit, jk)
        } catch (kk) {
          return void this._logger.warn(`Dropping metric '${Rk.name}': attributes could not be serialized`, kk)
        }
        let Yk = this._series.get(rk);
        if (!Yk) {
          if (!this._admitNewSeries()) return;
          Yk = {
            name: Rk.name,
            type: Rk.type,
            unit: Rk.unit,
            attributes: jk,
            windowStartMs: Date.now()
          }, this._series.set(rk, Yk)
        }
        const Qk = this._typeByName.get(Rk.name);
        void 0 === Qk ? this._typeByName.set(Rk.name, Rk.type) : Qk === Rk.type || this._typeCollisionWarned.has(Rk.name) || (this._typeCollisionWarned.add(Rk.name), this._logger.warn(`Metric name '${Rk.name}' is already used as a ${Qk}; recording it as a ${Rk.type} too will blend both series in charts. Use a distinct name.`)), this._fold(Yk, Rk.value), this._armFlushTimer()
      }
      _admitNewSeries() {
        return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribute cardinality.`)), !1)
      }
      _fold(kk, Rk) {
        switch (kk.type) {
          case "count":
            var jk;
            kk.total = (null !== (jk = kk.total) && void 0 !== jk ? jk : 0) + Rk;
            break;
          case "gauge":
            kk.last = Rk;
            break;
          case "histogram": {
            kk.hist || (kk.hist = {
              count: 0,
              sum: 0,
              min: Rk,
              max: Rk,
              bucketCounts: new Array(ow.length + 1).fill(0)
            });
            const jk = kk.hist;
            jk.count += 1, jk.sum += Rk, jk.min = Math.min(jk.min, Rk), jk.max = Math.max(jk.max, Rk), jk.bucketCounts[function(kk, Rk) {
              for (let jk = 0; Rk.length > jk; jk++)
                if (Rk[jk] >= kk) return jk;
              return Rk.length
            }(Rk, ow)] += 1;
            break
          }
        }
      }
      _runBeforeSend(kk) {
        const Rk = this._config.beforeSend;
        if (!Rk) return kk;
        const jk = dj(Rk) ? Rk : [Rk];
        let rk = kk;
        for (const Yk of jk) try {
          const kk = Yk(rk);
          if (!kk) return this._logger.info("Metric was rejected in beforeSend function"), null;
          rk = kk
        } catch (kk) {
          return this._logger.error("Error in beforeSend function for metric:", kk), null
        }
        return rk
      }
      _armFlushTimer() {
        this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
      }
      _nextFlushDelay() {
        return Math.max(Hw(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
      }
      _doFlush() {
        var kk = this;
        return uj((function*() {
          if (kk._flushTimer.clear(), 0 === kk._series.size) return;
          const Rk = kk._series;
          kk._series = new Map, kk._seriesCapWarned = !1, kk._typeByName = new Map, kk._typeCollisionWarned = new Set;
          const jk = kk._generation,
            rk = yield kk._instance._sendMetricsBatch(kk._buildPayload(Rk));
          if (jk === kk._generation) switch (kk._retryAfter.record(rk), "retry-later" === rk.kind ? (kk._consecutiveFlushFailures++, kk._flushJitter = Fw()) : (kk._consecutiveFlushFailures = 0, kk._flushJitter = 1), kk._flushTimer.pending && kk._flushTimer.arm(kk._nextFlushDelay()), rk.kind) {
            case "ok":
              return;
            case "retry-later":
              return kk._mergeWindowBack(Rk), void kk._flushTimer.armNoEarlierThan(kk._nextFlushDelay());
            case "too-large":
              return void kk._logger.warn("Metrics batch exceeded the server size limit and was dropped");
            case "fatal":
              return void kk._logger.error("Failed to send metrics batch:", rk.error)
          }
        }))()
      }
      _buildPayload(kk) {
        return Rk = this._buildMetrics(kk), jk = function(kk, Rk, jk) {
          return Bw(kk, Rk, jk)
        }(this._config, this._instance.getLibraryId(), this._instance.getLibraryVersion()), rk = this._instance.getLibraryId(), Yk = this._instance.getLibraryVersion(), {
          resourceMetrics: [{
            resource: {
              attributes: dw(jk)
            },
            scopeMetrics: [{
              scope: {
                name: rk,
                version: Yk
              },
              metrics: Rk
            }]
          }]
        };
        var Rk, jk, rk, Yk
      }
      _buildMetrics(kk) {
        const Rk = tw(Date.now()),
          jk = new Map;
        for (const wk of kk.values()) {
          var rk;
          const kk = Xw(wk.type, wk.name, wk.unit, void 0);
          let Tk = jk.get(kk);
          Tk || (Tk = IY({
            name: wk.name
          }, wk.unit && {
            unit: wk.unit
          }), "count" === wk.type ? Tk.sum = {
            aggregationTemporality: 1,
            isMonotonic: !0,
            dataPoints: []
          } : "gauge" === wk.type ? Tk.gauge = {
            dataPoints: []
          } : Tk.histogram = {
            aggregationTemporality: 1,
            dataPoints: []
          }, jk.set(kk, Tk));
          const ck = Gw(null !== (rk = wk.attributes) && void 0 !== rk ? rk : {}, this._logger),
            yk = tw(wk.windowStartMs);
          if ("count" === wk.type) {
            var Yk;
            const kk = {
              attributes: ck,
              startTimeUnixNano: yk,
              timeUnixNano: Rk,
              asDouble: null !== (Yk = wk.total) && void 0 !== Yk ? Yk : 0
            };
            Tk.sum.dataPoints.push(kk)
          } else if ("gauge" === wk.type) {
            var Qk;
            const kk = {
              attributes: ck,
              timeUnixNano: Rk,
              asDouble: null !== (Qk = wk.last) && void 0 !== Qk ? Qk : 0
            };
            Tk.gauge.dataPoints.push(kk)
          } else wk.hist && Tk.histogram.dataPoints.push({
            attributes: ck,
            startTimeUnixNano: yk,
            timeUnixNano: Rk,
            count: wk.hist.count,
            sum: wk.hist.sum,
            min: wk.hist.min,
            max: wk.hist.max,
            bucketCounts: wk.hist.bucketCounts,
            explicitBounds: ow
          })
        }
        return Array.from(jk.values())
      }
      _mergeWindowBack(kk) {
        for (const [rk, Yk] of kk) {
          const kk = this._series.get(rk);
          if (kk) switch (kk.windowStartMs = Math.min(kk.windowStartMs, Yk.windowStartMs), kk.type) {
            case "count":
              var Rk, jk;
              kk.total = (null !== (Rk = kk.total) && void 0 !== Rk ? Rk : 0) + (null !== (jk = Yk.total) && void 0 !== jk ? jk : 0);
              break;
            case "gauge":
              break;
            case "histogram":
              if (Yk.hist)
                if (kk.hist) {
                  kk.hist.count += Yk.hist.count, kk.hist.sum += Yk.hist.sum, kk.hist.min = Math.min(kk.hist.min, Yk.hist.min), kk.hist.max = Math.max(kk.hist.max, Yk.hist.max);
                  for (let Rk = 0; kk.hist.bucketCounts.length > Rk; Rk++) kk.hist.bucketCounts[Rk] += Yk.hist.bucketCounts[Rk]
                } else kk.hist = Yk.hist
          } else this._admitNewSeries() && this._series.set(rk, Yk)
        }
      }
    };
    const Jw = function(kk) {
        let {
          debugEnabled: Rk
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const jk = {
          _log(jk) {
            let rk;
            try {
              rk = typeof window > "u" ? void 0 : window
            } catch (kk) {
              return
            }
            for (var Qk = arguments.length, wk = new Array(Qk > 1 ? Qk - 1 : 0), Tk = 1; Tk < Qk; Tk++) wk[Tk - 1] = arguments[Tk];
            rk && (Yk.DEBUG || rk.POSTHOG_DEBUG || Rk) && !nj(rk.console) && rk.console && ("__rrweb_original__" in rk.console[jk] ? rk.console[jk].__rrweb_original__ : rk.console[jk])(kk, ...wk)
          },
          debug() {
            for (var kk = arguments.length, Rk = new Array(kk), rk = 0; rk < kk; rk++) Rk[rk] = arguments[rk];
            jk._log("debug", ...Rk)
          },
          info() {
            for (var kk = arguments.length, Rk = new Array(kk), rk = 0; rk < kk; rk++) Rk[rk] = arguments[rk];
            jk._log("log", ...Rk)
          },
          warn() {
            for (var kk = arguments.length, Rk = new Array(kk), rk = 0; rk < kk; rk++) Rk[rk] = arguments[rk];
            jk._log("warn", ...Rk)
          },
          error() {
            for (var kk = arguments.length, Rk = new Array(kk), rk = 0; rk < kk; rk++) Rk[rk] = arguments[rk];
            jk._log("error", ...Rk)
          },
          critical() {
            for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
            console.error(kk, ...jk)
          },
          uninitializedWarning(kk) {
            jk.error(`You must initialize PostHog before calling ${kk}`)
          },
          createLogger: (Rk, jk) => Jw(`${kk} ${Rk}`, jk)
        };
        return jk
      },
      Nw = Jw("[PostHog.js]"),
      vw = Nw.createLogger;

    function fw(kk, Rk) {
      dj(kk) && kk.forEach(Rk)
    }

    function iw(kk, Rk) {
      if (!zj(kk))
        if (dj(kk)) kk.forEach(Rk);
        else if ((kk => kk instanceof FormData)(kk)) kk.forEach(((kk, jk) => Rk(kk, jk)));
      else
        for (const jk in kk) Bj.call(kk, jk) && Rk(kk[jk], jk)
    }
    const Vw = function(kk) {
      for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
      for (const Yk of jk)
        for (const Rk in Yk) void 0 !== Yk[Rk] && (kk[Rk] = Yk[Rk]);
      return kk
    };

    function sw(kk) {
      const Rk = Object.keys(kk);
      let jk = Rk.length;
      const rk = new Array(jk);
      for (; jk--;) rk[jk] = [Rk[jk], kk[Rk[jk]]];
      return rk
    }
    const uw = function(kk) {
        return function() {
          try {
            for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
            return kk.apply(this, jk)
          } catch (kk) {
            Nw.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), Nw.critical(kk)
          }
        }
      },
      Pw = function(kk) {
        const Rk = {};
        return iw(kk, (function(kk, jk) {
          (Kj(kk) && kk.length > 0 || Fj(kk)) && (Rk[jk] = kk)
        })), Rk
      };

    function mw(kk) {
      const Rk = IY({}, kk);
      for (const jk of ["name", "message", "stack", "cause", "errors"]) try {
        jk in kk && (Rk[jk] = kk[jk])
      } catch (kk) {}
      return Rk
    }
    const hw = ["herokuapp.com", "vercel.app", "netlify.app"];

    function gw(kk) {
      const Rk = null == kk ? void 0 : kk.hostname;
      if (!Kj(Rk)) return !1;
      const jk = Rk.split(".").slice(-2).join(".");
      for (const rk of hw)
        if (jk === rk) return !1;
      return !0
    }

    function ew(kk, Rk, jk, rk) {
      const {
        capture: Yk = !1,
        passive: Qk = !0
      } = null != rk ? rk : {};
      null == kk || kk.addEventListener(Rk, jk, {
        capture: Yk,
        passive: Qk
      })
    }

    function Ww(kk) {
      return "ph_toolbar_internal" === kk.name
    }
    const Ow = kk => {
      if (kj) {
        try {
          const Rk = kk + "=",
            jk = kj.cookie.split(";").filter((kk => kk.length));
          for (let kk = 0; jk.length > kk; kk++) {
            let rk = jk[kk];
            for (;
              " " == rk.charAt(0);) rk = rk.substring(1, rk.length);
            if (0 === rk.indexOf(Rk)) return decodeURIComponent(rk.substring(Rk.length, rk.length))
          }
        } catch (kk) {}
        return null
      }
    };
    Math.trunc || (Math.trunc = function(kk) {
      return 0 > kk ? Math.ceil(kk) : Math.floor(kk)
    }), Number.isInteger || (Number.isInteger = function(kk) {
      return Fj(kk) && isFinite(kk) && Math.floor(kk) === kk
    });
    var Mw = class kk {
        constructor(kk) {
          if (this.bytes = kk, 16 !== kk.length) throw new TypeError("not 128-bit length")
        }
        static fromFieldsV7(Rk, jk, rk, Yk) {
          if (!Number.isInteger(Rk) || !Number.isInteger(jk) || !Number.isInteger(rk) || !Number.isInteger(Yk) || 0 > Rk || 0 > jk || 0 > rk || 0 > Yk || Rk > 0xffffffffffff || jk > 4095 || rk > 1073741823 || Yk > 4294967295) throw new RangeError("invalid field value");
          const Qk = new Uint8Array(16);
          return Qk[0] = Rk / Math.pow(2, 40), Qk[1] = Rk / Math.pow(2, 32), Qk[2] = Rk / Math.pow(2, 24), Qk[3] = Rk / Math.pow(2, 16), Qk[4] = Rk / 256, Qk[5] = Rk, Qk[6] = 112 | jk >>> 8, Qk[7] = jk, Qk[8] = 128 | rk >>> 24, Qk[9] = rk >>> 16, Qk[10] = rk >>> 8, Qk[11] = rk, Qk[12] = Yk >>> 24, Qk[13] = Yk >>> 16, Qk[14] = Yk >>> 8, Qk[15] = Yk, new kk(Qk)
        }
        toString() {
          let kk = "";
          for (let Rk = 0; this.bytes.length > Rk; Rk++) kk = kk + (this.bytes[Rk] >>> 4).toString(16) + (15 & this.bytes[Rk]).toString(16), 3 !== Rk && 5 !== Rk && 7 !== Rk && 9 !== Rk || (kk += "-");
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
          for (let Rk = 0; 16 > Rk; Rk++) {
            const jk = this.bytes[Rk] - kk.bytes[Rk];
            if (0 !== jk) return Math.sign(jk)
          }
          return 0
        }
      },
      kT = class {
        generate() {
          const kk = this.generateOrAbort();
          if (!nj(kk)) return kk;
          {
            this._timestamp = 0;
            const kk = this.generateOrAbort();
            if (nj(kk)) throw new Error("Could not generate UUID after timestamp reset");
            return kk
          }
        }
        generateOrAbort() {
          const kk = (() => {
            const kk = Date.now();
            return Fj(kk) && isFinite(kk) ? Math.min(Math.max(Math.floor(kk), 0), 0xffffffffffff) : 0
          })();
          if (kk > this._timestamp) this._timestamp = kk, this._resetCounter();
          else {
            if (this._timestamp >= kk + 1e4) return;
            this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
          }
          return Mw.fromFieldsV7(this._timestamp, Math.trunc(this._counter / Math.pow(2, 30)), this._counter & Math.pow(2, 30) - 1, this._random.nextUint32())
        }
        _resetCounter() {
          this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
        }
        constructor() {
          this._timestamp = 0, this._counter = 0, this._random = new jT
        }
      };
    let RT = kk => {
      if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
      for (let Rk = 0; kk.length > Rk; Rk++) kk[Rk] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
      return kk
    };
    WR && !nj(WR.crypto) && crypto.getRandomValues && (RT = kk => crypto.getRandomValues(kk));
    var jT = class {
      nextUint32() {
        return this._buffer.length > this._cursor || (RT(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
      }
      constructor() {
        this._buffer = new Uint32Array(8), this._cursor = 1 / 0
      }
    };
    let rT;
    const YT = () => QT().toString(),
      QT = () => (rT || (rT = new kT)).generate();
    let wT = "";
    const TT = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
    let cT = null;
    const yT = {
      _is_supported() {
        if (!pj(cT)) return cT;
        if (cT = !1, kj) try {
          const kk = `__ph_cookie_support_${YT()}`;
          yT._set(kk, "xyz"), cT = '"xyz"' === Ow(kk), yT._remove(kk)
        } catch (rk) {
          cT = !1
        }
        return cT
      },
      _error(kk) {
        Nw.error("cookieStore error: " + kk)
      },
      _get: Ow,
      _parse(kk) {
        let Rk;
        try {
          Rk = JSON.parse(yT._get(kk)) || {}
        } catch (kk) {}
        return Rk
      },
      _set(kk, Rk, jk, rk, Yk) {
        if (!kj) return !1;
        try {
          let Qk = "",
            wk = "";
          const Tk = function(kk, Rk) {
            if (Rk) {
              let Rk = function(kk) {
                let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kj;
                if (wT) return wT;
                if (!Rk) return "";
                if (["localhost", "127.0.0.1"].includes(kk)) return "";
                const jk = kk.split(".");
                let rk = Math.min(jk.length, 8);
                const Yk = "dmn_chk_" + YT();
                for (; !wT && rk--;) {
                  const kk = jk.slice(rk).join("."),
                    Qk = Yk + "=1;domain=." + kk + ";path=/";
                  Rk.cookie = Qk + ";max-age=3", Rk.cookie.includes(Yk) && (Rk.cookie = Qk + ";max-age=0", wT = kk)
                }
                return wT
              }(kk);
              if (!Rk) {
                const jk = (kk => {
                  const Rk = kk.match(TT);
                  return Rk ? Rk[0] : ""
                })(kk);
                jk !== Rk && Nw.info("Warning: cookie subdomain discovery mismatch", jk, Rk), Rk = jk
              }
              return Rk ? "; domain=." + Rk : ""
            }
            return ""
          }(kj.location.hostname, rk);
          if (jk) {
            const kk = new Date;
            kk.setTime(kk.getTime() + 864e5 * jk), Qk = "; expires=" + kk.toUTCString()
          }
          Yk && (wk = "; secure");
          const ck = kk + "=" + encodeURIComponent(JSON.stringify(Rk)) + Qk + "; SameSite=Lax; path=/" + Tk + wk;
          return ck.length > 3686.4 && Nw.warn("cookieStore warning: large cookie, len=" + ck.length), kj.cookie = ck, !0
        } catch (kk) {
          return !1
        }
      },
      _remove(kk, Rk) {
        if ((null == kj ? void 0 : kj.cookie) && (!Rk || !pj(Ow(kk)))) try {
          yT._set(kk, "", -1, Rk)
        } catch (kk) {
          return
        }
      }
    };
    let UT = null;
    const AT = {
        _is_supported() {
          if (!pj(UT)) return UT;
          let kk = !0;
          if (nj(WR)) kk = !1;
          else try {
            const Rk = "__mplssupport__";
            AT._set(Rk, "xyz"), '"xyz"' !== AT._get(Rk) && (kk = !1), AT._remove(Rk)
          } catch (Yk) {
            kk = !1
          }
          return kk || Nw.error("localStorage unsupported; falling back to cookie store"), UT = kk, kk
        },
        _error(kk) {
          Nw.error("localStorage error: " + kk)
        },
        _get(kk) {
          try {
            return null == WR ? void 0 : WR.localStorage.getItem(kk)
          } catch (kk) {
            AT._error(kk)
          }
          return null
        },
        _parse(kk) {
          try {
            return JSON.parse(AT._get(kk)) || {}
          } catch (kk) {}
          return null
        },
        _set(kk, Rk) {
          try {
            return null == WR || WR.localStorage.setItem(kk, JSON.stringify(Rk)), !0
          } catch (kk) {
            AT._error(kk)
          }
          return !1
        },
        _remove(kk) {
          try {
            null == WR || WR.localStorage.removeItem(kk)
          } catch (kk) {
            AT._error(kk)
          }
        }
      },
      CT = [Lk, Tk, Ek, ck, Bk, Ak, Uk, yk, Dk],
      ET = [nk, qk, Mk, kR, KR, nR, Fk, IR],
      GT = kk => kk + "_cpm",
      LT = ["__proto__", "constructor", "prototype"],
      DT = kk => {
        if (!Sj(kk)) return {};
        const Rk = {};
        return Object.keys(kk).forEach((jk => {
          -1 === LT.indexOf(jk) && (Rk[jk] = kk[jk])
        })), Rk
      },
      bT = function(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        const jk = {};
        return [...ET, ...Rk].forEach((Rk => {
          const rk = kk[Rk];
          nj(rk) || pj(rk) || "" === rk || (jk[Rk] = rk)
        })), jk
      },
      BT = kk => {
        let Rk = 5381,
          jk = 2166136261;
        for (let rk = 0; kk.length > rk; rk++) {
          const Yk = kk.charCodeAt(rk);
          Rk = 33 * Rk ^ Yk, jk = Math.imul(jk ^ Yk, 16777619)
        }
        return kk.length.toString(36) + "." + (Rk >>> 0).toString(36) + "." + (jk >>> 0).toString(36)
      },
      IT = (kk, Rk) => ({
        p: Rk,
        f: BT(JSON.stringify(kk))
      }),
      dT = (kk, Rk) => {
        if (!Rk) return {
          properties: [],
          isValid: !1
        };
        try {
          const jk = yT._parse(GT(kk)),
            rk = (null == jk ? void 0 : jk.f) === BT(Rk) && dj(jk.p);
          return {
            properties: rk ? jk.p : [],
            isValid: rk
          }
        } catch (kk) {
          return {
            properties: [],
            isValid: !1
          }
        }
      },
      lT = (kk, Rk) => Rk + "|" + (yT._get(GT(kk)) || ""),
      ST = {},
      qT = {
        _is_supported: () => !0,
        _error(kk) {
          Nw.error("memoryStorage error: " + kk)
        },
        _get: kk => kk in ST ? ST[kk] : null,
        _parse: kk => kk in ST ? ST[kk] : null,
        _set: (kk, Rk) => (ST[kk] = Rk, !0),
        _remove(kk) {
          delete ST[kk]
        }
      };
    let nT = null;
    const KT = {
      _is_supported() {
        if (!pj(nT)) return nT;
        if (nT = !0, nj(WR)) nT = !1;
        else try {
          const kk = "__support__";
          KT._set(kk, "xyz"), '"xyz"' !== KT._get(kk) && (nT = !1), KT._remove(kk)
        } catch (rk) {
          nT = !1
        }
        return nT
      },
      _error(kk) {
        Nw.error("sessionStorage error: ", kk)
      },
      _get(kk) {
        try {
          return null == WR ? void 0 : WR.sessionStorage.getItem(kk)
        } catch (kk) {
          KT._error(kk)
        }
        return null
      },
      _parse(kk) {
        try {
          return JSON.parse(KT._get(kk)) || null
        } catch (kk) {}
        return null
      },
      _set(kk, Rk) {
        try {
          return null == WR || WR.sessionStorage.setItem(kk, JSON.stringify(Rk)), !0
        } catch (kk) {
          KT._error(kk)
        }
        return !1
      },
      _remove(kk) {
        try {
          null == WR || WR.sessionStorage.removeItem(kk)
        } catch (kk) {
          KT._error(kk)
        }
      }
    };
    var aT = class {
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
        this.fYk._set(this._storageKey, kk ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
      }
      reset() {
        this.fYk._remove(this._storageKey, this._config.cross_subdomain_cookie)
      }
      get _storageKey() {
        const {
          token: kk,
          opt_out_capturing_cookie_prefix: Rk,
          consent_persistence_name: jk
        } = this._instance.config;
        return jk || (Rk ? Rk + kk : "__ph_opt_in_out_" + kk)
      }
      get _storedConsent() {
        const kk = this.fYk._get(this._storageKey);
        return ij(kk) ? 1 : Ej(Vj, kk) ? 0 : -1
      }
      get fYk() {
        const kk = this._config.opt_out_capturing_persistence_type,
          Rk = "localStorage" === kk ? AT : yT,
          jk = Rk._is_supported() ? Rk : qT;
        if (!this._persistentStore || this._persistentStore !== jk) {
          this._persistentStore = jk;
          const Rk = "localStorage" === kk ? yT : AT;
          Rk._get(this._storageKey) && (this._persistentStore._get(this._storageKey) || this.optInOut(ij(Rk._get(this._storageKey))), Rk._remove(this._storageKey, this._config.cross_subdomain_cookie))
        }
        return this._persistentStore
      }
      _getDnt() {
        return !!this._config.respect_dnt && [null == MR ? void 0 : MR.doNotTrack, null == MR ? void 0 : MR.msDoNotTrack, cj.doNotTrack, null == MR ? void 0 : MR.globalPrivacyControl].some((kk => ij(kk)))
      }
    };

    function pT(kk, Rk) {
      var jk;
      const rk = null == kk || null === (jk = kk.config) || void 0 === jk ? void 0 : jk.get_current_url;
      if (!lj(rk)) return Rk;
      try {
        const kk = rk(Rk);
        return Kj(kk) && kk ? kk : Rk
      } catch (kk) {
        return Nw.error("Error in get_current_url, falling back to window.location.href", kk), Rk
      }
    }

    function zT(kk) {
      var Rk;
      return kk instanceof Element && ("__POSTHOG_TOOLBAR__" === kk.id || !!(null === (Rk = kk.closest) || void 0 === Rk ? void 0 : Rk.call(kk, ".toolbar-global-fade-container")))
    }

    function FT(kk) {
      return !!kk && 1 === kk.nodeType
    }

    function HT(kk, Rk) {
      return !!kk && !!kk.tagName && kk.tagName.toLowerCase() === Rk.toLowerCase()
    }

    function ZT(kk) {
      return !!kk && 3 === kk.nodeType
    }

    function oT(kk) {
      return !!kk && 11 === kk.nodeType && FT(kk.host)
    }

    function tT(kk) {
      return kk ? Gj(kk).split(/\s+/) : []
    }

    function XT(kk, Rk) {
      const jk = function(kk) {
        var Rk;
        const jk = null == WR || null === (Rk = WR.location) || void 0 === Rk ? void 0 : Rk.href;
        return nj(jk) ? void 0 : pT(kk, jk)
      }(Rk);
      return !!(jk && kk && kk.some((kk => jk.match(kk))))
    }

    function xT(kk) {
      let Rk = "";
      switch (typeof kk.className) {
        case "string":
          Rk = kk.className;
          break;
        case "object":
          Rk = (kk.className && "baseVal" in kk.className ? kk.className.baseVal : null) || kk.getAttribute("class") || "";
          break;
        default:
          Rk = ""
      }
      return tT(Rk)
    }

    function JT(kk) {
      return zj(kk) ? null : Gj(kk).split(/(\s+)/).filter((kk => Gc(kk))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
    }

    function NT(kk) {
      let Rk = "";
      return Qc(kk) && !wc(kk) && kk.childNodes && kk.childNodes.length && iw(kk.childNodes, (function(kk) {
        var jk;
        ZT(kk) && kk.textContent && (Rk += null !== (jk = JT(kk.textContent)) && void 0 !== jk ? jk : "")
      })), Gj(Rk)
    }

    function vT(kk) {
      var Rk;
      return nj(kk.target) ? kk.srcElement || null : (null === (Rk = kk.target) || void 0 === Rk ? void 0 : Rk.shadowRoot) ? kk.composedPath()[0] || null : kk.target || null
    }
    const fT = ["a", "button", "form", "input", "select", "textarea", "label"];

    function iT(kk, Rk) {
      const jk = kk.matches || kk.matchesSelector || kk.msMatchesSelector || kk.mozMatchesSelector || kk.webkitMatchesSelector || kk.oMatchesSelector;
      try {
        return !!jk && jk.call(kk, Rk)
      } catch (kk) {
        return !1
      }
    }

    function VT(kk, Rk) {
      if (nj(Rk)) return !0;
      for (const jk of kk)
        if (Rk.some((kk => iT(jk, kk)))) return !0;
      return !1
    }

    function sT(kk) {
      const Rk = kk.parentNode;
      return !(!Rk || !FT(Rk)) && Rk
    }
    const uT = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
      PT = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
      mT = [...PT, "+", "-", "\u2212", "\u2013"],
      hT = mT.length + 10,
      gT = ["button", "a", "input", "select", "textarea", "label"],
      eT = ["button", "link", "tab", "menuitem", "option"],
      WT = (kk, Rk) => /[a-z0-9]/i.test(Rk) ? Ej(mT, Rk) ? new RegExp(`\\b${Rk}\\b`).test(kk) : kk.includes(Rk) : kk === Rk,
      OT = kk => Ej(gT, kk.tagName.toLowerCase()) || Ej(eT, (kk.getAttribute("role") || "").toLowerCase());

    function MT(kk) {
      let Rk = "",
        jk = "";
      const rk = kk => {
        FT(kk) && Qc(kk) && !wc(kk) && (Rk += ` ${NT(kk)}`, jk = jk || kk.getAttribute("aria-label") || "", iw(kk.childNodes, rk))
      };
      rk(kk), Rk = Gj(Rk.replace(/\s+/g, " "));
      const Yk = (Gc(Rk) ? Rk : "").toLowerCase(),
        Qk = kk.getAttribute("aria-label") || (Yk ? "" : jk);
      return {
        safeText: Yk,
        ariaLabel: Gj(Qk).toLowerCase()
      }
    }
    const kc = [".ph-no-rageclick", ".ph-no-capture"],
      Rc = ["", "text", "search", "email", "password", "url", "tel", "number"];

    function jc(kk, Rk) {
      if (!WR || rc(kk)) return !1;
      let jk, rk, Yk;
      var Qk, wk;
      if (Zj(Rk) ? (jk = !!Rk && kc, rk = void 0, Yk = !1) : (jk = null !== (Qk = null == Rk ? void 0 : Rk.css_selector_ignorelist) && void 0 !== Qk ? Qk : kc, rk = null == Rk ? void 0 : Rk.content_ignorelist, Yk = null !== (wk = null == Rk ? void 0 : Rk.ignore_text_selection) && void 0 !== wk && wk), !1 === jk) return !1;
      if (Yk && function(kk) {
          return !(!kk || !FT(kk)) && (!!HT(kk, "textarea") || (HT(kk, "input") ? Ej(Rc, (kk.getAttribute("type") || "").toLowerCase()) : function(kk) {
            var Rk;
            if (kk.isContentEditable) return !0;
            const jk = null === (Rk = kk.getAttribute) || void 0 === Rk ? void 0 : Rk.call(kk, "contenteditable");
            return "true" === jk || "" === jk
          }(kk)))
        }(kk)) return !1;
      const {
        targetElementList: Tk
      } = Yc(kk, !1);
      return !(rk && function(kk, Rk) {
        let jk, {
          safeText: rk,
          ariaLabel: Yk
        } = Rk;
        if (!0 === kk) jk = PT;
        else {
          if (!dj(kk)) return !1;
          if (kk.length > hT) return Nw.error(`[PostHog] content_ignorelist array cannot exceed ${hT} items. Use css_selector_ignorelist for more complex matching.`), !1;
          jk = kk.map((kk => kk.toLowerCase()))
        }
        return jk.some((kk => WT(rk, kk) || WT(Yk, kk)))
      }(rk, function(kk, Rk) {
        for (const jk of Rk)
          if (OT(jk)) return MT(jk);
        for (const jk of Rk) {
          try {
            if ("pointer" !== (null == WR ? void 0 : WR.getComputedStyle(jk).getPropertyValue("cursor"))) break
          } catch (kk) {
            break
          }
          const Rk = MT(jk);
          if (Rk.safeText || Rk.ariaLabel) return Rk
        }
        return MT(kk)
      }(kk, Tk)) || VT(Tk, jk))
    }
    const rc = kk => !kk || HT(kk, "html") || !FT(kk),
      Yc = (kk, Rk) => {
        if (!WR || rc(kk)) return {
          parentIsUsefulElement: !1,
          targetElementList: []
        };
        let jk = !1;
        const rk = [kk];
        let Yk = kk;
        for (; Yk.parentNode && !HT(Yk, "body");) {
          if (oT(Yk.parentNode)) {
            rk.push(Yk.parentNode.host), Yk = Yk.parentNode.host;
            continue
          }
          const Qk = sT(Yk);
          if (!Qk) break;
          if (Rk || fT.indexOf(Qk.tagName.toLowerCase()) > -1) jk = !0;
          else try {
            const kk = WR.getComputedStyle(Qk);
            kk && "pointer" === kk.getPropertyValue("cursor") && (jk = !0)
          } catch (kk) {}
          rk.push(Qk), Yk = Qk
        }
        return {
          parentIsUsefulElement: jk,
          targetElementList: rk
        }
      };

    function Qc(kk) {
      const Rk = new Set;
      let jk = 0;
      for (let Qk = kk; Qk.parentNode && !HT(Qk, "body"); Qk = Qk.parentNode) {
        if (jk++ >= 1e3 || Rk.has(Qk)) return !1;
        Rk.add(Qk);
        const kk = xT(Qk);
        if (Ej(kk, "ph-sensitive") || Ej(kk, "ph-no-capture")) return !1
      }
      if (Ej(xT(kk), "ph-include")) return !0;
      const rk = kk.type || "";
      if (Kj(rk)) switch (rk.toLowerCase()) {
        case "hidden":
        case "password":
          return !1
      }
      const Yk = kk.name || kk.id || "";
      return !Kj(Yk) || !/^cc|cardnum|ccnum|creditcard|csc|cvc|cvv|exp|pass|pwd|routing|seccode|securitycode|securitynum|socialsec|socsec|ssn/i.test(Yk.replace(/[^a-zA-Z0-9]/g, ""))
    }

    function wc(kk) {
      return !!(HT(kk, "input") && !["button", "checkbox", "submit", "reset"].includes(kk.type) || HT(kk, "select") || HT(kk, "textarea") || "true" === kk.getAttribute("contenteditable"))
    }
    const Tc = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
      cc = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
      yc = [16, 15, 14, 13],
      Uc = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
      Ac = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
      Cc = /[0-9A-Za-z_]/;

    function Ec(kk) {
      let Rk = 0,
        jk = !1;
      for (let rk = kk.length - 1; rk >= 0; rk--) {
        let Yk = kk.charCodeAt(rk) - 48;
        jk && (Yk *= 2, Yk > 9 && (Yk -= 9)), Rk += Yk, jk = !jk
      }
      return Rk % 10 == 0
    }

    function Gc(kk) {
      let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (zj(kk)) return !1;
      if (Kj(kk)) {
        if (kk = Gj(kk), Rk ? Tc.test((kk || "").replace(/[- ]/g, "")) : function(kk) {
            let Rk;
            for (cc.lastIndex = 0; Rk = cc.exec(kk);) {
              const kk = Rk[2];
              if (!kk) continue;
              const jk = kk.replace(/[- ]/g, "");
              for (let Rk = 0; jk.length > Rk; Rk++)
                for (const kk of yc) {
                  const rk = Rk + kk;
                  if (jk.length >= rk) {
                    const kk = jk.slice(Rk, rk);
                    if (Tc.test(kk) && Ec(kk)) return !0
                  }
                }
            }
            return !1
          }(kk)) return !1;
        if (Rk ? Uc.test(kk) : function(kk) {
            let Rk;
            for (Ac.lastIndex = 0; Rk = Ac.exec(kk);) {
              const kk = Rk[1],
                jk = Rk[3];
              if (!(kk && jk && Cc.test(kk) && Cc.test(jk))) return !0
            }
            return !1
          }(kk)) return !1
      }
      return !0
    }

    function Lc(kk) {
      let Rk = NT(kk);
      return Rk = `${Rk} ${Dc(kk)}`.trim(), Gc(Rk) ? Rk : ""
    }

    function Dc(kk) {
      let Rk = "";
      return kk && kk.childNodes && kk.childNodes.length && iw(kk.childNodes, (function(kk) {
        var jk;
        if (kk && "span" === (null === (jk = kk.tagName) || void 0 === jk ? void 0 : jk.toLowerCase())) try {
          const jk = NT(kk);
          Rk = `${Rk} ${jk}`.trim(), kk.childNodes && kk.childNodes.length && (Rk = `${Rk} ${Dc(kk)}`.trim())
        } catch (kk) {
          Nw.error("[AutoCapture]", kk)
        }
      })), Rk
    }

    function bc(kk) {
      return kk.replace(/"|\\"/g, '\\"')
    }

    function Bc(kk) {
      const Rk = kk.attr__class;
      if (Rk) return dj(Rk) ? Rk : tT(Rk)
    }
    const Ic = vw("[Dead Clicks]"),
      dc = () => !0,
      lc = kk => {
        var Rk;
        const jk = !!(null === (Rk = kk.instance.persistence) || void 0 === Rk ? void 0 : Rk.get_property(ik)),
          rk = kk.instance.config.capture_dead_clicks;
        return Zj(rk) ? rk : !!Sj(rk) || jk
      };
    var Sc = class {
      get lazyLoadedDeadClicksAutocapture() {
        return this._lazyLoadedDeadClicksAutocapture
      }
      constructor(kk, Rk, jk) {
        this.instance = kk, this.isEnabled = Rk, this.onCapture = jk, this.startIfEnabledOrStop()
      }
      onRemoteConfig(kk) {
        if (!kk.ok) return;
        const Rk = kk.config;
        "captureDeadClicks" in Rk && (this.instance.persistence && this.instance.persistence.register({
          [ik]: Rk.captureDeadClicks
        }), this.startIfEnabledOrStop())
      }
      startIfEnabledOrStop() {
        this.isEnabled(this) ? this._loadScript((() => {
          this._start()
        })) : this.stop()
      }
      _loadScript(kk) {
        var Rk, jk, rk;
        (null === (Rk = cj.__PosthogExtensions__) || void 0 === Rk ? void 0 : Rk.initDeadClicksAutocapture) ? kk(): null === (jk = cj.__PosthogExtensions__) || void 0 === jk || null === (rk = jk.loadExternalDependency) || void 0 === rk || rk.call(jk, this.instance, "dead-clicks-autocapture", (Rk => {
          Rk ? Ic.error("failed to load script", Rk) : kk()
        }))
      }
      _start() {
        var kk;
        if (kj) {
          if (!this._lazyLoadedDeadClicksAutocapture && (null === (kk = cj.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.initDeadClicksAutocapture)) {
            const kk = Sj(this.instance.config.capture_dead_clicks) ? IY({}, this.instance.config.capture_dead_clicks) : {};
            kk.__onCapture = this.onCapture, this.onCapture && (kk.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = cj.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, kk), this._lazyLoadedDeadClicksAutocapture.start(kj), Ic.info("starting...")
          }
        } else Ic.error("`document` not found. Cannot start.")
      }
      stop() {
        this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, Ic.info("stopping..."))
      }
    };
    const qc = vw("[SegmentIntegration]");

    function nc(kk, Rk) {
      let jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      const rk = kk.config.segment;
      if (!rk) return Rk();
      const {
        analytics: Yk,
        filterProperties: Qk
      } = (kk => lj(kk.register))(wk = rk) ? {
        analytics: wk
      } : wk;
      var wk;
      ! function(kk, Rk, jk, rk) {
        const Yk = Rk => {
            const Yk = () => Rk.anonymousId() || YT();
            kk.config.get_device_id = Yk, rk && Rk.id() && (kk.register({
              distinct_id: Rk.id(),
              $device_id: Yk()
            }), kk.persistence.set_property(IR, sR)), jk(rk ? void 0 : Rk.anonymousId() || void 0)
          },
          Qk = Rk.user();
        "then" in Qk && lj(Qk.then) ? Qk.then(Yk) : Yk(Qk)
      }(kk, Yk, (jk => {
        Yk.register(function(kk, Rk) {
          let {
            filterProperties: jk
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          "undefined" != typeof Promise && Promise.resolve || qc.warn("This browser does not have Promise support, and can not use the segment integration");
          const rk = (rk, Yk) => {
            if (!Yk) return rk;
            const Qk = !!Rk && rk.event.anonymousId === Rk && !rk.event.userId;
            Qk || rk.event.userId || rk.event.anonymousId === kk.get_distinct_id() || (qc.info("No userId set, resetting PostHog"), kk.reset()), Qk || (Rk = void 0), rk.event.userId && rk.event.userId !== kk.get_distinct_id() && (qc.info("UserId set, identifying with PostHog"), kk.identify(rk.event.userId));
            let wk = kk.calculateEventProperties(Yk, rk.event.properties);
            if (!zj(jk)) {
              const kk = rk.event.properties || {},
                Rk = {};
              for (const jk of Object.keys(wk)) Bj.call(kk, jk) || (Rk[jk] = wk[jk]);
              const Yk = ((kk, Rk) => {
                const jk = dj(kk) ? kk : [kk];
                let rk = IY({}, Rk);
                for (const Yk of jk) try {
                  if (rk = Yk(rk), zj(rk)) return null
                } catch (kk) {
                  return qc.error("Error in Segment filterProperties:", kk), null
                }
                return rk
              })(jk, Rk);
              if (zj(Yk)) return rk;
              wk = Yk
            }
            return rk.event.properties = Object.assign({}, wk, rk.event.properties), rk
          };
          return {
            name: "PostHog JS",
            type: "enrichment",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            track: kk => rk(kk, kk.event.event),
            page: kk => rk(kk, mR),
            identify: kk => rk(kk, gR),
            screen: kk => rk(kk, "$screen")
          }
        }(kk, jk, {
          filterProperties: Qk
        })).then((() => {
          Rk()
        }), (kk => {
          qc.error("Failed to register the Segment integration", kk), Rk()
        }))
      }), jk)
    }
    const Kc = "posthog-js";

    function ac(kk) {
      let {
        organization: Rk,
        projectId: jk,
        prefix: rk,
        severityAllowList: Yk = ["error"],
        sendExceptionsToPostHog: Qk = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return wk => {
        var Tk, ck, yk, Uk, Ak;
        if ("*" !== Yk && !Yk.includes(wk.level) || !kk.__loaded) return wk;
        wk.tags || (wk.tags = {});
        const Ck = kk.requestRouter.endpointFor("ui", `/project/${kk.config.token}/person/${kk.get_distinct_id()}`);
        wk.tags["PostHog Person URL"] = Ck, kk.sessionRecordingStarted() && (wk.tags["PostHog Recording URL"] = kk.get_session_replay_url({
          withTimestamp: !0
        }));
        const Ek = (null === (Tk = wk.exception) || void 0 === Tk ? void 0 : Tk.values) || [],
          Gk = Ek.map((kk => IY(IY({}, kk), {}, {
            stacktrace: kk.stacktrace ? IY(IY({}, kk.stacktrace), {}, {
              type: "raw",
              frames: (kk.stacktrace.frames || []).map((kk => IY(IY({}, kk), {}, {
                platform: "web:javascript"
              })))
            }) : void 0
          }))),
          Lk = {
            $exception_message: (null === (ck = Ek[0]) || void 0 === ck ? void 0 : ck.value) || wk.message,
            $exception_type: null === (yk = Ek[0]) || void 0 === yk ? void 0 : yk.type,
            $exception_level: wk.level,
            $exception_list: Gk,
            $sentry_event_id: wk.event_id,
            $sentry_exception: wk.exception,
            $sentry_exception_message: (null === (Uk = Ek[0]) || void 0 === Uk ? void 0 : Uk.value) || wk.message,
            $sentry_exception_type: null === (Ak = Ek[0]) || void 0 === Ak ? void 0 : Ak.type,
            $sentry_tags: wk.tags
          };
        var Dk;
        return Rk && jk && (Lk.$sentry_url = (rk || "https://sentry.io/organizations/") + Rk + "/issues/?project=" + jk + "&query=" + wk.event_id), Qk && (null === (Dk = kk.exceptions) || void 0 === Dk || Dk.sendExceptionEvent(Lk)), wk
      }
    }
    var pc = class {
        constructor(kk, Rk, jk, rk, Yk, Qk) {
          this.name = Kc, this.setupOnce = function(wk) {
            wk(ac(kk, {
              organization: Rk,
              projectId: jk,
              prefix: rk,
              severityAllowList: Yk,
              sendExceptionsToPostHog: null == Qk || Qk
            }))
          }
        }
      },
      zc = class {
        constructor(kk) {
          this._onSessionIdChange = (kk, Rk, jk) => {
            jk && (jk.noSessionId || jk.activityTimeout || jk.sessionPastMaximumLength || jk.crossTabAdoption) && (Nw.info("[PageViewManager] Session rotated, clearing pageview state", {
              sessionId: kk,
              changeReason: jk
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
        doPageView(kk, Rk) {
          var jk;
          const rk = this._previousPageViewProperties(kk, Rk);
          return this._currentPageview = {
            pathname: null !== (jk = null == WR ? void 0 : WR.location.pathname) && void 0 !== jk ? jk : "",
            pageViewId: Rk,
            timestamp: kk
          }, this._instance.scrollManager.resetContext(), rk
        }
        doPageLeave(kk) {
          var Rk;
          return this._previousPageViewProperties(kk, null === (Rk = this._currentPageview) || void 0 === Rk ? void 0 : Rk.pageViewId)
        }
        doEvent() {
          var kk;
          return {
            $pageview_id: null === (kk = this._currentPageview) || void 0 === kk ? void 0 : kk.pageViewId
          }
        }
        _previousPageViewProperties(kk, Rk) {
          const jk = this._currentPageview;
          if (!jk) return {
            $pageview_id: Rk
          };
          let rk = {
            $pageview_id: Rk,
            $prev_pageview_id: jk.pageViewId
          };
          const Yk = this._instance.scrollManager.getContext();
          if (Yk && !this._instance.config.disable_scroll_properties) {
            let {
              maxScrollHeight: kk,
              lastScrollY: Rk,
              maxScrollY: jk,
              maxContentHeight: Qk,
              lastContentY: wk,
              maxContentY: Tk
            } = Yk;
            if (!(nj(kk) || nj(Rk) || nj(jk) || nj(Qk) || nj(wk) || nj(Tk))) {
              kk = Math.ceil(kk), Rk = Math.ceil(Rk), jk = Math.ceil(jk), Qk = Math.ceil(Qk), wk = Math.ceil(wk), Tk = Math.ceil(Tk);
              const Yk = kk > 1 ? gj(Rk / kk, 0, 1, Nw) : 1,
                ck = kk > 1 ? gj(jk / kk, 0, 1, Nw) : 1,
                yk = Qk > 1 ? gj(wk / Qk, 0, 1, Nw) : 1,
                Uk = Qk > 1 ? gj(Tk / Qk, 0, 1, Nw) : 1;
              rk = Vw(rk, {
                $prev_pageview_last_scroll: Rk,
                $prev_pageview_last_scroll_percentage: Yk,
                $prev_pageview_max_scroll: jk,
                $prev_pageview_max_scroll_percentage: ck,
                $prev_pageview_last_content: wk,
                $prev_pageview_last_content_percentage: yk,
                $prev_pageview_max_content: Tk,
                $prev_pageview_max_content_percentage: Uk
              })
            }
          }
          return jk.pathname && (rk.$prev_pageview_pathname = jk.pathname), jk.timestamp && (rk.$prev_pageview_duration = (kk.getTime() - jk.timestamp.getTime()) / 1e3), rk
        }
      };
    const Fc = ["flags", "surveys"],
      Hc = {
        [Sk]: {
          exposure: "hidden"
        },
        [ak]: {
          exposure: "hidden"
        },
        [pk]: {
          exposure: "hidden"
        },
        [tk]: {
          exposure: "hidden"
        },
        [Fk]: {
          exposure: "hidden"
        },
        [Zk]: {
          exposure: "hidden"
        },
        [Xk]: {
          exposure: "event"
        },
        [xk]: {
          exposure: "hidden"
        },
        [sk]: {
          exposure: "hidden"
        },
        [Jk]: {
          exposure: "event"
        },
        [Nk]: {
          exposure: "hidden"
        },
        [vk]: {
          exposure: "event"
        },
        [fk]: {
          exposure: "event"
        },
        [ik]: {
          exposure: "event"
        },
        [Vk]: {
          exposure: "hidden"
        },
        [uk]: {
          exposure: "event"
        },
        [Pk]: {
          exposure: "hidden"
        },
        [mk]: {
          exposure: "hidden"
        },
        [Mk]: {
          exposure: "hidden"
        },
        [kR]: {
          exposure: "event"
        },
        [hk]: {
          exposure: "event",
          shouldSkipFromEventProperties: kk => pj(kk)
        },
        [RR]: {
          exposure: "event"
        },
        [jR]: {
          exposure: "event"
        },
        [rR]: {
          exposure: "event"
        },
        [YR]: {
          exposure: "event"
        },
        [QR]: {
          exposure: "hidden"
        },
        [Ek]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Tk]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [wk]: {
          exposure: "hidden"
        },
        [ck]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Bk]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ak]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [Ck]: {
          exposure: "hidden",
          storageGroup: "flags"
        },
        [Ik]: {
          exposure: "hidden"
        },
        [dk]: {
          exposure: "hidden"
        },
        [Lk]: {
          exposure: "hidden"
        },
        [Gk]: {
          exposure: "hidden"
        },
        [TR]: {
          exposure: "hidden",
          storageGroup: "surveys"
        },
        [cR]: {
          exposure: "hidden",
          storageGroup: "surveys",
          volatile: !0
        },
        [yR]: {
          exposure: "event"
        },
        [UR]: {
          exposure: "hidden"
        },
        [AR]: {
          exposure: "hidden"
        },
        [CR]: {
          exposure: "hidden"
        },
        [ER]: {
          exposure: "hidden"
        },
        [GR]: {
          exposure: "hidden"
        },
        [LR]: {
          exposure: "event"
        },
        [DR]: {
          exposure: "event"
        },
        [bR]: {
          exposure: "event"
        },
        [BR]: {
          exposure: "event"
        },
        [Dk]: {
          exposure: "hidden"
        },
        [bk]: {
          exposure: "hidden"
        },
        [wR]: {
          exposure: "event"
        },
        [yk]: {
          exposure: "hidden"
        },
        [Uk]: {
          exposure: "hidden",
          storageGroup: "flags",
          volatile: !0
        },
        [IR]: {
          exposure: "hidden"
        },
        [dR]: {
          exposure: "hidden"
        },
        [lR]: {
          exposure: "hidden"
        },
        [SR]: {
          exposure: "hidden"
        },
        [qR]: {
          exposure: "hidden"
        },
        [nR]: {
          exposure: "hidden"
        },
        [KR]: {
          exposure: "hidden"
        },
        [gk]: {
          exposure: "event"
        },
        [ek]: {
          exposure: "event"
        },
        [Wk]: {
          exposure: "event"
        },
        [Ok]: {
          exposure: "event"
        },
        [zR]: {
          exposure: "event"
        },
        [FR]: {
          exposure: "event"
        },
        [HR]: {
          exposure: "hidden"
        },
        [ZR]: {
          exposure: "hidden"
        },
        [oR]: {
          exposure: "hidden"
        },
        [tR]: {
          exposure: "hidden"
        },
        [XR]: {
          exposure: "hidden"
        },
        [xR]: {
          exposure: "hidden"
        },
        [JR]: {
          exposure: "hidden"
        },
        [NR]: {
          exposure: "hidden"
        },
        [vR]: {
          exposure: "hidden"
        },
        [fR]: {
          exposure: "event"
        }
      },
      Zc = [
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
      oc = kk => {
        const Rk = Hc[kk];
        if (Rk) return Rk;
        for (const [jk, rk] of Zc)
          if (0 === kk.indexOf(jk)) return rk
      };

    function tc() {
      try {
        return Intl.DateTimeFormat().resolvedOptions().timeZone
      } catch (rk) {
        return
      }
    }
    const Xc = () => {
        try {
          return "u" > typeof window && !1 !== window.navigator.onLine
        } catch (rk) {
          return !1
        }
      },
      xc = (kk, Rk) => kk >= Rk && Xc(),
      Jc = (kk, Rk, jk, rk) => {
        if (0 === kk) {
          if (Xc()) {
            const kk = Rk + 1;
            return kk === jk && rk(), kk
          }
          return Rk
        }
        return 0
      },
      Nc = (kk, Rk) => {
        try {
          let jk;
          return JSON.stringify(kk, ((kk, Rk) => {
            var rk;
            return Jj(Rk) ? (null !== (rk = jk) && void 0 !== rk || (jk = new WeakMap), jk.has(Rk) || jk.set(Rk, mw(Rk)), jk.get(Rk)) : "bigint" == typeof Rk ? Rk.toString() : Rk
          }), Rk)
        } catch (Rk) {
          return Dj(kk)
        }
      },
      vc = kk => {
        const Rk = null == kj ? void 0 : kj.createElement("a");
        return nj(Rk) ? null : (Rk.href = kk, Rk)
      },
      fc = function(kk, Rk) {
        const jk = ((kk.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
        let rk;
        for (let Yk = 0; jk.length > Yk; Yk++) {
          const kk = jk[Yk].split("=");
          if (kk[0] === Rk) {
            rk = kk;
            break
          }
        }
        if (!dj(rk) || 2 > rk.length) return "";
        {
          let kk = rk[1];
          try {
            kk = decodeURIComponent(kk)
          } catch (Rk) {
            Nw.error("Skipping decoding for malformed query param: " + kk)
          }
          return kk.replace(/\+/g, " ")
        }
      },
      ic = function(kk, Rk, jk) {
        if (!kk || !Rk || !Rk.length) return kk;
        const rk = kk.split("#"),
          Yk = rk[1],
          Qk = (rk[0] || "").split("?"),
          wk = Qk[1],
          Tk = Qk[0],
          ck = (wk || "").split("&"),
          yk = [];
        for (let Ak = 0; ck.length > Ak; Ak++) {
          const kk = ck[Ak].split("=");
          dj(kk) && (Rk.includes(kk[0]) ? yk.push(kk[0] + "=" + jk) : yk.push(ck[Ak]))
        }
        let Uk = Tk;
        return null != wk && (Uk += "?" + yk.join("&")), null != Yk && (Uk += "#" + Yk), Uk
      },
      Vc = function(kk, Rk) {
        const jk = kk.match(new RegExp(Rk + "=([^&]*)"));
        return jk ? jk[1] : null
      },
      sc = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
      uc = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...sc],
      Pc = "<masked>",
      mc = ["li_fat_id"];

    function hc(kk, Rk, jk) {
      if (!kj) return {};
      const rk = Rk ? [...sc, ...jk || []] : [],
        Yk = gc(ic(kj.URL, rk, Pc), kk),
        Qk = function() {
          const kk = {};
          return iw(mc, (function(Rk) {
            const jk = Ow(Rk);
            kk[Rk] = jk || null
          })), kk
        }();
      return Vw(Qk, Yk)
    }

    function gc(kk, Rk) {
      const jk = uc.concat(Rk || []),
        rk = {};
      return iw(jk, (function(Rk) {
        const jk = fc(kk, Rk);
        rk[Rk] = jk || null
      })), rk
    }

    function ec(kk) {
      const Rk = function(kk) {
          return kk ? 0 === kk.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === kk.search("https?://(.*)bing.com") ? "bing" : 0 === kk.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === kk.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
        }(kk),
        jk = "yahoo" != Rk ? "q" : "p",
        rk = {};
      if (!pj(Rk)) {
        rk.$search_engine = Rk;
        const kk = kj ? fc(kj.referrer, jk) : "";
        kk.length && (rk.ph_keyword = kk)
      }
      return rk
    }

    function Wc() {
      return navigator.language || navigator.userLanguage
    }

    function Oc() {
      const kk = Wc();
      return "string" == typeof kk ? kk.split("-")[0] : void 0
    }
    const Mc = "$direct";

    function ky() {
      return (null == kj ? void 0 : kj.referrer) || Mc
    }

    function Ry(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const rk = kk ? [...sc, ...Rk || []] : [],
        Yk = jk ? AY(null == Rj ? void 0 : Rj.href) : null == Rj ? void 0 : Rj.href,
        Qk = null == Yk ? void 0 : Yk.substring(0, 1e3);
      return {
        r: ky().substring(0, 1e3),
        u: Qk ? ic(Qk, rk, Pc) : void 0
      }
    }

    function jy(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var jk;
      const {
        r: rk,
        u: Yk
      } = kk, Qk = Rk ? AY(Yk) : Yk, wk = {
        $referrer: rk,
        $referring_domain: null == rk ? void 0 : rk == Mc ? Mc : null === (jk = vc(rk)) || void 0 === jk ? void 0 : jk.host
      };
      if (Qk) {
        wk.$current_url = Qk;
        const kk = vc(Qk);
        wk.$host = null == kk ? void 0 : kk.host, wk.$pathname = null == kk ? void 0 : kk.pathname;
        const Rk = gc(Qk);
        Vw(wk, Rk)
      }
      if (rk) {
        const kk = ec(rk);
        Vw(wk, kk)
      }
      return wk
    }

    function ry() {
      try {
        return (new Date).getTimezoneOffset()
      } catch (rk) {
        return
      }
    }
    const Yy = {
        flags: Uk,
        surveys: cR
      },
      Qy = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
      wy = kk => `${kk}_cookie_identity_change_pending`,
      Ty = kk => {
        let Rk = "",
          jk = 0;
        for (const rk of kk) {
          const kk = encodeURIComponent(JSON.stringify(rk).slice(1, -1)).length;
          if (jk + kk > 1e3) break;
          Rk += rk, jk += kk
        }
        return Rk
      },
      cy = "main",
      yy = [Ek, Tk, ck, Bk, Ak, Uk, Ck, Lk],
      Uy = kk => -1 !== yy.indexOf(kk),
      Ay = [Fk, Zk],
      Cy = kk => -1 !== Ay.indexOf(kk),
      Ey = (kk, Rk) => {
        try {
          return JSON.stringify(kk) === JSON.stringify(Rk)
        } catch (Qk) {
          return kk === Rk
        }
      },
      Gy = kk => {
        if (!kk) return {};
        const Rk = JSON.parse(kk);
        return Sj(Rk) ? Rk : {}
      },
      Ly = (kk, Rk) => {
        iw(kk, ((jk, rk) => {
          const Yk = oc(rk);
          Yk && "event" !== Yk.exposure || {}.hasOwnProperty.call(Rk, rk) || delete kk[rk]
        }))
      };
    var Dy = class {
      constructor(kk, Rk) {
        let jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : !kk.cookieless_mode;
        if (this._slotState = {}, this._splitStorageEligible = !1, this._storesIdentityInCookie = !1, this._splitStorage = !1, this._cookieIdentityChangePending = !1, this._cookieSyncSuppressed = !1, this._pendingCrossTabFeatureFlagChanges = new Map, this._storageMigrationInProgress = !1, this._localIdentityChangePending = !1, this._crossTabFeatureFlagIdentityMismatch = !1, this._metaIdentifierChangePending = new Set, this._crossTabFeatureFlagHandlers = new Set, this._config = kk, this._ownsSplitStorage = jk, this.props = {}, this._campaign_params_url = void 0, this._name = (kk => {
            let Rk = "";
            return kk.token && (Rk = kk.token.replace(/\+/g, "PL").replace(/\//g, "SL").replace(/=/g, "EQ")), kk.persistence_name ? "ph_" + kk.persistence_name : "ph_" + Rk + "_posthog"
          })(kk), this._disabled = kk.disable_persistence || !!Rk, this.fYk = this._buildStorage(kk), this._splitStorage = this._resolveSplitStorage(kk), this.load(rk), this._markLoadedCrossTabFeatureFlagChangesPending(), kk.debug && Nw.info("Persistence loaded", kk.persistence, IY({}, this.props)), this.update_config(kk, kk, Rk), this.save(), WR) {
          const kk = () => this.flush();
          ew(WR, "beforeunload", kk, {
            capture: !1
          }), ew(WR, "pagehide", kk, {
            capture: !1
          }), this._onStorage = kk => {
            if (this._splitStorageEligible && (!kk.storageArea || kk.storageArea === (null == WR ? void 0 : WR.localStorage)) && kk.key)
              if (kk.key !== this._name) {
                if (this._splitStorage) {
                  const Rk = Fc.find((Rk => kk.key === this._groupEntryName(Rk)));
                  Rk && this._syncCrossTabFeatureFlagProperties(kk.key, Rk)
                }
              } else this._syncCrossTabFeatureFlagProperties(kk.key, cy)
          }, ew(WR, "storage", this._onStorage)
        }
      }
      markCrossTabFeatureFlagChanges(kk) {
        Object.entries(kk).forEach((kk => {
          let [Rk, jk] = kk;
          const rk = this._pendingCrossTabFeatureFlagChanges.get(Rk);
          if (!Uy(Rk) || !0 === rk) return;
          if (!0 === jk) return void this._setCrossTabFeatureFlagChangesPending(Rk, !0);
          const Yk = new Set(rk || []);
          jk.forEach((kk => Yk.add(kk))), Yk.size && this._setCrossTabFeatureFlagChangesPending(Rk, Yk)
        }))
      }
      onCrossTabFeatureFlagChange(kk) {
        return this._crossTabFeatureFlagHandlers.add(kk), () => this._crossTabFeatureFlagHandlers.delete(kk)
      }
      destroy() {
        this._onStorage && WR && (WR.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
      }
      _syncCrossTabFeatureFlagProperties(kk, Rk) {
        let jk, rk, Yk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        if (this._disabled) return !1;
        try {
          if (rk = AT._get(kk), pj(rk)) {
            const kk = this._slotWriteState(Rk);
            return kk.storageValue = null, Rk !== cy && (kk.persisted = !1), !1
          }
          jk = Gy(rk)
        } catch (kk) {
          return !1
        }
        const Qk = Rk === cy ? jk : AT._parse(this._name);
        if (Qk && this._hasCrossTabFeatureFlagIdentityMismatch(Qk)) return !1;
        const wk = this._mergeCrossTabFeatureFlagProperties(jk, Rk, Yk);
        return Rk === cy && this._splitStorage && !Ey(this._partitionProps().main, jk) || this._rememberCrossTabStorageFingerprint(jk, Rk, !0, rk), wk
      }
      _hasCrossTabFeatureFlagIdentityMismatch(kk) {
        const Rk = this.props[qk],
          jk = kk[qk];
        return !nj(Rk) && !nj(jk) && Rk !== jk
      }
      _rememberCrossTabStorageFingerprint(kk, Rk, jk, rk) {
        const Yk = this._slotWriteState(Rk);
        Yk.storageValue = rk, Rk !== cy && (Yk.persisted = jk);
        try {
          Yk.fingerprint = this._entryFingerprint(kk, Rk)
        } catch (kk) {
          Yk.fingerprint = void 0
        }
      }
      _mergeCrossTabFeatureFlagProperties(kk, Rk, jk) {
        let rk = !1;
        return yy.forEach((jk => {
          var Yk;
          const Qk = null === (Yk = oc(jk)) || void 0 === Yk ? void 0 : Yk.storageGroup;
          if (Rk === cy && this._splitStorage && Qk || Rk !== cy && Qk !== Rk) return;
          const wk = jk in kk,
            Tk = this._mergePendingCrossTabFeatureFlagChanges(jk, wk ? kk[jk] : void 0),
            ck = this._pendingCrossTabFeatureFlagChanges.has(jk) ? jk in this.props : wk;
          ck === jk in this.props && Ey(Tk, this.props[jk]) || (ck ? this._setProp(jk, Tk, !1) : this._deleteProp(jk, !1), rk = !0)
        })), rk && jk && this._crossTabFeatureFlagHandlers.forEach((kk => kk())), rk
      }
      _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
        if (!this._splitStorageEligible) return !1;
        try {
          this._crossTabFeatureFlagIdentityMismatch = !1;
          const kk = AT._get(this._name),
            Rk = this._slotWriteState(cy);
          let jk, rk = !1,
            Yk = !1;
          if (kk !== Rk.storageValue)
            if (pj(kk)) Rk.storageValue = null;
            else {
              if (jk = Gy(kk), this._crossTabFeatureFlagIdentityMismatch = !this._localIdentityChangePending && this._hasCrossTabFeatureFlagIdentityMismatch(jk), this._crossTabFeatureFlagIdentityMismatch) return !1;
              Yk = this._mergeCrossTabFeatureFlagProperties(jk, cy, !1), !this._splitStorage || Ey(this._partitionProps().main, jk) ? this._rememberCrossTabStorageFingerprint(jk, cy, !0, kk) : Rk.storageValue = kk, rk = !0
            } return this._splitStorage && Fc.forEach((kk => {
            const Rk = AT._get(this._groupEntryName(kk)),
              Qk = this._slotWriteState(kk),
              wk = jk || {},
              Tk = rk && yy.some((Rk => {
                var jk;
                return (null === (jk = oc(Rk)) || void 0 === jk ? void 0 : jk.storageGroup) === kk && Rk in wk
              }));
            if (Rk === Qk.storageValue && !Tk) return;
            if (pj(Rk)) return Qk.storageValue = null, Qk.persisted = !1, void(Tk && (Yk = this._mergeCrossTabFeatureFlagProperties(wk, kk, !1) || Yk));
            const ck = Gy(Rk);
            Yk = this._mergeCrossTabFeatureFlagProperties(ck, kk, !1) || Yk, this._rememberCrossTabStorageFingerprint(ck, kk, !0, Rk)
          })), Yk
        } catch (rk) {
          return !1
        }
      }
      _setCrossTabFeatureFlagChangesPending(kk, Rk) {
        this._pendingCrossTabFeatureFlagChanges.set(kk, Rk);
        const jk = oc(kk);
        (null == jk ? void 0 : jk.volatile) || (this._slotWriteState((this._splitStorage ? null == jk ? void 0 : jk.storageGroup : void 0) || cy).fingerprint = void 0, this._markGroupDirty(kk))
      }
      _markAllCrossTabFeatureFlagChangesPending() {
        yy.forEach((kk => this._pendingCrossTabFeatureFlagChanges.set(kk, !0)))
      }
      _markLoadedCrossTabFeatureFlagChangesPending() {
        if (this._splitStorageEligible) try {
          const kk = AT._get(this._name),
            Rk = Gy(kk);
          this._slotWriteState(cy).storageValue = kk, yy.forEach((kk => {
            var jk;
            const rk = this._splitStorage ? null === (jk = oc(kk)) || void 0 === jk ? void 0 : jk.storageGroup : void 0,
              Yk = rk ? AT._get(this._groupEntryName(rk)) : null;
            if (rk) {
              const kk = this._slotWriteState(rk);
              kk.storageValue = Yk, kk.persisted = !pj(Yk)
            }
            const Qk = rk && !pj(Yk) ? Gy(Yk) : Rk;
            kk in this.props ? this._markPendingCrossTabFeatureFlagChanges(kk, Qk[kk], this.props[kk]) : kk in Qk && this._setCrossTabFeatureFlagChangesPending(kk, !0)
          }))
        } catch (rk) {}
      }
      _mergePendingCrossTabFeatureFlagChanges(kk, Rk) {
        const jk = this._pendingCrossTabFeatureFlagChanges.get(kk);
        if (!jk) return Rk;
        if (!0 === jk) return this.props[kk];
        if ("$active_feature_flags" === kk) {
          const rk = new Set(dj(Rk) ? Rk : []),
            Yk = new Set(dj(this.props[kk]) ? this.props[kk] : []);
          return jk.forEach((kk => Yk.has(kk) ? rk.add(kk) : rk.delete(kk))), Array.from(rk)
        }
        const rk = Sj(Rk) ? IY({}, Rk) : {},
          Yk = Sj(this.props[kk]) ? this.props[kk] : {};
        return jk.forEach((kk => {
          kk in Yk ? rk[kk] = Yk[kk] : delete rk[kk]
        })), rk
      }
      _markPendingCrossTabFeatureFlagChanges(kk, Rk, jk) {
        if (!Uy(kk)) return;
        const rk = this._pendingCrossTabFeatureFlagChanges.get(kk);
        if (!0 === rk) return;
        let Yk = Rk;
        if (this._splitStorageEligible) try {
          var Qk;
          const Rk = this._splitStorage ? null === (Qk = oc(kk)) || void 0 === Qk ? void 0 : Qk.storageGroup : void 0,
            jk = Rk ? this._groupEntryName(Rk) : this._name;
          Yk = Gy(AT._get(jk))[kk]
        } catch (kk) {}
        const wk = new Set(rk || []);
        if ("$active_feature_flags" === kk) {
          if (!nj(Rk) && !dj(Rk) || !nj(Yk) && !dj(Yk) || !dj(jk)) return void this._setCrossTabFeatureFlagChangesPending(kk, !0);
          const rk = new Set(Rk || []),
            Qk = new Set(Yk || []),
            Tk = new Set(jk);
          new Set([...rk, ...Tk]).forEach((kk => {
            rk.has(kk) !== Tk.has(kk) && wk.add(kk)
          })), wk.forEach((kk => {
            Qk.has(kk) === Tk.has(kk) && wk.delete(kk)
          }))
        } else {
          if (!Sj(jk)) return void(Ey(Yk, jk) ? this._pendingCrossTabFeatureFlagChanges.delete(kk) : this._setCrossTabFeatureFlagChangesPending(kk, !0));
          {
            if (!nj(Rk) && !Sj(Rk) || nj(Rk) && qj(jk) && nj(Yk)) return void this._setCrossTabFeatureFlagChangesPending(kk, !0);
            const rk = Sj(Rk) ? Rk : {},
              Qk = Sj(Yk) ? Yk : {};
            new Set([...Object.keys(rk), ...Object.keys(jk)]).forEach((kk => {
              kk in rk == kk in jk && Ey(rk[kk], jk[kk]) || wk.add(kk)
            })), wk.forEach((kk => {
              kk in Qk == kk in jk && Ey(Qk[kk], jk[kk]) && wk.delete(kk)
            }))
          }
        }
        wk.size ? this._setCrossTabFeatureFlagChangesPending(kk, wk) : this._pendingCrossTabFeatureFlagChanges.delete(kk)
      }
      _saveDebounceMs() {
        var kk;
        const Rk = null === (kk = this._config) || void 0 === kk ? void 0 : kk.persistence_save_debounce_ms;
        return Fj(Rk) && Rk > 0 ? Rk : 0
      }
      _rememberCurrentCookieProperties(kk) {
        if (this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase())
          if (kk) try {
            const Rk = bT(kk, this._config.cookie_persisted_properties || []),
              jk = IT(Rk, this._config.cookie_persisted_properties || []),
              rk = JSON.stringify(Rk) + "|" + JSON.stringify(jk),
              Yk = yT._get(this._name) || void 0;
            Yk && lT(this._name, Yk) === rk && (this._lastSeenCookiePropertiesFingerprint = rk, this._lastSeenMainCookieValue = Yk)
          } catch (kk) {} else try {
            const kk = yT._get(this._name) || void 0;
            this._lastSeenCookiePropertiesFingerprint = kk ? lT(this._name, kk) : void 0, this._lastSeenMainCookieValue = kk
          } catch (kk) {}
      }
      syncCookieProperties() {
        return this._syncCookieProperties(this._config)
      }
      _syncCookieProperties(kk) {
        let Rk, jk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (this._disabled && !jk || this._cookieSyncSuppressed || !kk.cookieWinsOnConflict || "localstorage+cookie" !== kk.persistence.toLowerCase()) return !1;
        try {
          Rk = yT._get(this._name) || void 0
        } catch (kk) {}
        if (!Rk || Rk === this._lastSeenMainCookieValue) return !1;
        const rk = lT(this._name, Rk);
        let Yk;
        try {
          Yk = DT(JSON.parse(Rk))
        } catch (kk) {
          return !1
        }
        if ((yT._get(this._name) || void 0) !== Rk) return !1;
        this._lastSeenCookiePropertiesFingerprint = rk, this._lastSeenMainCookieValue = Rk;
        const Qk = dT(this._name, Rk),
          wk = [...ET, ...Qk.properties],
          Ck = {};
        if (Object.keys(Yk).forEach((kk => {
            const Rk = Yk[kk];
            (nj(Rk) || pj(Rk) || "" === Rk || "$user_state" === kk && "anonymous" !== Rk && "identified" !== Rk) && (Ck[kk] = !0, delete Yk[kk])
          })), qj(Yk)) return !1;
        const bk = "distinct_id" in Yk || "anonymous" === Yk.$user_state || "identified" === Yk.$user_state,
          Ik = this.props,
          dk = Ik[qk],
          lk = Ik[IR],
          Sk = Vw({}, Ik);
        [...ET, ...kk.cookie_persisted_properties || []].forEach((kk => {
          if (-1 !== wk.indexOf(kk) && !(kk in Yk) && !Ck[kk] && (bk || "distinct_id" !== kk && "$user_state" !== kk)) {
            const Rk = Sk[kk];
            (Qk.isValid || -1 === ET.indexOf(kk) || !1 !== Rk && 0 !== Rk) && delete Sk[kk]
          }
        })), this.props = Vw(Sk, Yk), yy.forEach((kk => {
          const Rk = kk in this.props;
          kk in Ik === Rk && Ey(Ik[kk], this.props[kk]) || (Rk ? this._markPendingCrossTabFeatureFlagChanges(kk, Ik[kk], this.props[kk]) : this._setCrossTabFeatureFlagChangesPending(kk, !0))
        })), !bk || "$user_state" in Yk || "$user_state" in this.props || this._setProp(IR, VR);
        const nk = this.props[qk],
          Kk = this.props[IR];
        return !bk || nk === dk && Kk === lk || (this._localIdentityChangePending = !0, this._cookieIdentityChangePending = !0, KT._set(wy(this._name), !0), this._deleteProp(Lk), this._deleteProp(Tk), this._deleteProp(Ek), this._deleteProp(ck), this._deleteProp(Bk), this._deleteProp(Ak), this._deleteProp(Uk), this._deleteProp(yk), this._deleteProp(Dk), "anonymous" !== Kk || "identified" !== lk && "anonymous" !== Yk.$user_state && (nj(dk) || nk === dk) || (Ly(this.props, Yk), this._deleteProp(Gk)), "identified" === Kk ? this.props.$user_id = nk : delete this.props.$user_id, this._deleteProp(ak)), !0
      }
      consumeCookieIdentityChange() {
        const kk = wy(this._name),
          Rk = this._cookieIdentityChangePending || !!KT._get(kk);
        return this._cookieIdentityChangePending = !1, Rk && KT._remove(kk), Rk
      }
      _beginCookieSyncSuppression() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        return !(this._cookieSyncSuppressed || this._disabled && !kk || !this._config.cookieWinsOnConflict || "localstorage+cookie" !== this._config.persistence.toLowerCase() || (this._cookieSyncSuppressed = !0, 0))
      }
      _publishSuppressedCookieSnapshot() {
        this._cookieSyncSuppressed && (nj(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[cy], this._writeNow(!0))
      }
      _endCookieSyncSuppression() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this._cookieSyncSuppressed) try {
          kk ? this._publishSuppressedCookieSnapshot() : nj(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
        } finally {
          this._cookieSyncSuppressed = !1
        }
      }
      isDisabled() {
        return !!this._disabled
      }
      _buildStorage(kk) {
        -1 === Qy.indexOf(kk.persistence.toLowerCase()) && (Nw.critical("Unknown persistence type " + kk.persistence + "; falling back to localStorage+cookie"), kk.persistence = "localStorage+cookie");
        const Rk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
            Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !1;
          const rk = [...ET, ...kk];
          return IY(IY({}, AT), {}, {
            _parse(kk) {
              try {
                let Qk, wk = {};
                try {
                  Qk = yT._get(kk) || void 0, wk = Qk ? DT(JSON.parse(Qk)) : {}
                } catch (kk) {}
                const Tk = JSON.parse(AT._get(kk) || "{}");
                let ck;
                if (Rk) {
                  const Rk = dT(kk, Qk),
                    jk = [...ET, ...Rk.properties],
                    yk = {};
                  Object.keys(wk).forEach((kk => {
                    const Rk = wk[kk];
                    pj(Rk) || "" === Rk || "$user_state" === kk && "anonymous" !== Rk && "identified" !== Rk || (yk[kk] = Rk)
                  }));
                  const Uk = "distinct_id" in yk || "anonymous" === yk.$user_state || "identified" === yk.$user_state;
                  if (Object.keys(yk).length > 0) {
                    var Yk;
                    const kk = Tk[qk],
                      Qk = null !== (Yk = Tk.$user_state) && void 0 !== Yk ? Yk : VR;
                    rk.forEach((kk => {
                      if (-1 !== jk.indexOf(kk) && !(kk in wk) && (Uk || "distinct_id" !== kk && "$user_state" !== kk)) {
                        const jk = Tk[kk];
                        (Rk.isValid || -1 === ET.indexOf(kk) || !1 !== jk && 0 !== jk) && delete Tk[kk]
                      }
                    })), !Uk || "$user_state" in wk || "$user_state" in Tk || (Tk[IR] = VR), !Uk || ("distinct_id" in yk ? yk[qk] : Tk[qk]) === kk && ("$user_state" in yk ? yk[IR] : Tk[IR]) === Qk || (CT.forEach((kk => delete Tk[kk])), "identified" === yk.$user_state && "distinct_id" in yk ? Tk.$user_id = yk[qk] : delete Tk.$user_id, "identified" !== yk.$user_state && (delete Tk[wR], delete Tk[Gk]), delete Tk.__alias)
                  }
                  ck = Vw(Tk, yk)
                } else ck = Vw(wk, Tk);
                return jk() || AT._set(kk, ck), ck
              } catch (kk) {}
              return null
            },
            _set(jk, rk, Yk, Qk, wk, Tk) {
              const ck = AT._set(jk, rk, void 0, void 0, Tk);
              try {
                const yk = bT(rk, kk);
                if (Object.keys(yk).length) {
                  if (Rk) {
                    const Rk = GT(jk),
                      Uk = IT(yk, kk);
                    if (yT._set(Rk, Uk, Yk, Qk, wk, Tk), yT._get(Rk) !== JSON.stringify(Uk)) {
                      yT._remove(Rk, Qk);
                      const kk = bT(rk);
                      return yT._set(jk, kk, Yk, Qk, wk, Tk), ck
                    }
                  }
                  yT._set(jk, yk, Yk, Qk, wk, Tk)
                }
              } catch (kk) {
                AT._error(kk)
              }
              return ck
            },
            _remove(kk, Rk) {
              try {
                null == WR || WR.localStorage.removeItem(kk), yT._remove(kk, Rk), yT._remove(GT(kk), Rk)
              } catch (kk) {
                AT._error(kk)
              }
            }
          })
        }(kk.cookie_persisted_properties || [], kk.cookieWinsOnConflict, (() => !!this._disabled));
        let jk, rk = !1,
          Yk = !1;
        const Qk = kk.persistence.toLowerCase();
        return "localstorage" === Qk && AT._is_supported() ? (jk = AT, Yk = !0) : "localstorage+cookie" === Qk && Rk._is_supported() ? (jk = Rk, Yk = !0, rk = !0) : "sessionstorage" === Qk && KT._is_supported() ? jk = KT : "memory" === Qk ? jk = qT : "cookie" === Qk && yT._is_supported() ? (jk = yT, rk = !0) : Rk._is_supported() ? (jk = Rk, Yk = !0, rk = !0) : yT._is_supported() ? (jk = yT, rk = !0) : jk = qT, this._splitStorageEligible = Yk, this._storesIdentityInCookie = rk, jk
      }
      _groupEntryName(kk) {
        return `${this._name}__${kk}`
      }
      _resolveSplitStorage(kk) {
        return this._splitStorageEligible && !!kk.split_storage
      }
      properties() {
        const kk = {};
        return iw(this.props, ((Rk, jk) => {
          const rk = oc(jk);
          if (!rk || "event" === rk.exposure) {
            var Yk;
            if (null == rk || null === (Yk = rk.shouldSkipFromEventProperties) || void 0 === Yk ? void 0 : Yk.call(rk, Rk)) return;
            kk[jk] = Rk
          }
        })), kk
      }
      load() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled && !kk) return;
        const Rk = this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase(),
          jk = Rk ? AT._parse(this._name) : null;
        let rk = {};
        if (Rk) try {
          rk = DT(yT._parse(this._name)), iw(rk, ((kk, Rk) => {
            (nj(kk) || pj(kk) || "" === kk) && delete rk[Rk]
          }))
        } catch (kk) {}
        const Yk = this.fYk._parse(this._name);
        if (Yk && (this.props = Vw({}, Yk)), this._splitStorage && this._loadGroupEntries(), Rk && Yk) {
          var Qk, wk;
          const kk = null == jk ? void 0 : jk[qk],
            Rk = null !== (Qk = null == jk ? void 0 : jk.$user_state) && void 0 !== Qk ? Qk : VR,
            Tk = Yk[qk],
            ck = null !== (wk = Yk.$user_state) && void 0 !== wk ? wk : VR;
          if (Tk !== kk || ck !== Rk) {
            this._cookieIdentityChangePending = !0, this._disabled || KT._set(wy(this._name), !0);
            const jk = Vw({}, this.props);
            CT.forEach((kk => delete jk[kk])), "anonymous" !== ck || "identified" !== Rk && "anonymous" !== rk.$user_state && (nj(kk) || Tk === kk) || (Ly(jk, rk), delete jk[Gk]), this.props = jk;
            const Yk = new Set;
            CT.forEach((kk => {
              var Rk;
              const jk = null === (Rk = oc(kk)) || void 0 === Rk ? void 0 : Rk.storageGroup;
              jk && Yk.add(jk)
            })), Yk.forEach((kk => {
              if (this._disabled) return;
              const Rk = {};
              iw(this.props, ((jk, rk) => {
                var Yk;
                (null === (Yk = oc(rk)) || void 0 === Yk ? void 0 : Yk.storageGroup) === kk && (Rk[rk] = jk)
              })), qj(Rk) ? (AT._remove(this._groupEntryName(kk)), this._slotState[kk] = {}) : AT._set(this._groupEntryName(kk), Rk) && (this._slotState[kk] = {
                persisted: !0,
                fingerprint: this._entryFingerprint(Rk, kk)
              })
            }))
          }
        }
        KT._get(wy(this._name)) && (this._cookieIdentityChangePending = !0)
      }
      _loadGroupEntries() {
        for (const kk of Fc) {
          const Rk = AT._parse(this._groupEntryName(kk));
          if (Rk && !qj(Rk)) {
            const jk = this._slotWriteState(kk);
            jk.persisted = !0, this._mainCarriesGroupKey(kk) || (jk.fingerprint = this._entryFingerprint(Rk, kk)), this._groupEntryIsStale(kk, Rk) || Vw(this.props, Rk)
          }
        }
      }
      _mainCarriesGroupKey(kk) {
        return Object.keys(this.props).some((Rk => {
          var jk;
          return (null === (jk = oc(Rk)) || void 0 === jk ? void 0 : jk.storageGroup) === kk
        }))
      }
      _groupEntryIsStale(kk, Rk) {
        const jk = Yy[kk];
        if (!jk) return !1;
        const rk = Rk[jk],
          Yk = this.props[jk];
        return Fj(rk) && Fj(Yk) && Yk > rk
      }
      refreshKey(kk) {
        var Rk;
        if (this._disabled) return;
        if (this._metaIdentifierChangePending.has(kk)) return;
        const jk = this._splitStorage ? null === (Rk = oc(kk)) || void 0 === Rk ? void 0 : Rk.storageGroup : void 0,
          rk = jk ? AT._parse(this._groupEntryName(jk)) : this.fYk._parse(this._name);
        if (rk && kk in rk) this._setProp(kk, rk[kk], !1);
        else {
          if (jk) {
            const Rk = this.fYk._parse(this._name);
            if (Rk && kk in Rk) return void this._setProp(kk, Rk[kk], !1)
          }
          this._deleteProp(kk, !1)
        }
      }
      save() {
        if (this._disabled) return;
        const kk = this._saveDebounceMs();
        kk > 0 ? nj(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
          this._pendingSaveTimer = void 0, this._writeNow()
        }), kk)) : this._writeNow()
      }
      flush() {
        nj(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
      }
      _writeNow() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (this._disabled || this._cookieSyncSuppressed && !kk) return;
        kk || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || Ay.forEach((kk => this.refreshKey(kk))));
        const Rk = !kk && !this._storageMigrationInProgress;
        Rk || (this._crossTabFeatureFlagIdentityMismatch = !1);
        const jk = !!Rk && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
        if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && Nw.warn("skipping persistence write because storage belongs to a different distinct ID"));
        if (this._splitStorage) return this._writeNowSplit(), void(jk && this._crossTabFeatureFlagHandlers.forEach((kk => kk())));
        const rk = this._writeEntry(this.fYk, this._name, this.props, cy);
        "written" === rk && this._rememberCurrentCookieProperties(this.props), "failed" !== rk && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), jk && this._crossTabFeatureFlagHandlers.forEach((kk => kk()))
      }
      _writeNowSplit() {
        const {
          main: kk,
          groups: Rk
        } = this._partitionProps(), jk = this._writeEntry(this.fYk, this._name, kk, cy);
        "written" === jk && this._rememberCurrentCookieProperties(kk), "failed" !== jk && (this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear(), yy.forEach((kk => {
          var Rk;
          (null === (Rk = oc(kk)) || void 0 === Rk ? void 0 : Rk.storageGroup) || this._pendingCrossTabFeatureFlagChanges.delete(kk)
        })));
        for (const Yk of Fc) {
          var rk;
          const kk = Rk[Yk];
          if (qj(kk) && !(null === (rk = this._slotState[Yk]) || void 0 === rk ? void 0 : rk.persisted)) {
            yy.forEach((kk => {
              var Rk;
              (null === (Rk = oc(kk)) || void 0 === Rk ? void 0 : Rk.storageGroup) === Yk && this._pendingCrossTabFeatureFlagChanges.delete(kk)
            }));
            continue
          }
          const jk = this._writeEntry(AT, this._groupEntryName(Yk), kk, Yk);
          "failed" !== jk && yy.forEach((kk => {
            const Rk = oc(kk);
            (null == Rk ? void 0 : Rk.storageGroup) !== Yk || "written" !== jk && Rk.volatile || this._pendingCrossTabFeatureFlagChanges.delete(kk)
          }))
        }
      }
      _partitionProps() {
        const kk = {},
          Rk = {
            flags: {},
            surveys: {}
          };
        return iw(this.props, ((jk, rk) => {
          var Yk;
          const Qk = null === (Yk = oc(rk)) || void 0 === Yk ? void 0 : Yk.storageGroup;
          Qk ? Rk[Qk][rk] = jk : kk[rk] = jk
        })), {
          main: kk,
          groups: Rk
        }
      }
      _entryFingerprint(kk, Rk) {
        if (Rk === cy) return JSON.stringify(kk) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
        const jk = {};
        return iw(kk, ((kk, Rk) => {
          var rk;
          jk[Rk] = (null === (rk = oc(Rk)) || void 0 === rk ? void 0 : rk.volatile) ? "__volatile__" : kk
        })), JSON.stringify(jk)
      }
      _writeEntry(kk, Rk, jk, rk) {
        const Yk = this._slotWriteState(rk);
        if (rk !== cy && !Yk.Cx && !nj(Yk.fingerprint)) return "skipped";
        let Qk;
        try {
          if (Qk = this._entryFingerprint(jk, rk), Qk === Yk.fingerprint) return Yk.Cx = !1, "skipped"
        } catch (kk) {
          Qk = void 0
        }
        return kk._set(Rk, jk, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Yk.Cx = !1, rk !== cy && (Yk.persisted = !0), nj(Qk) || (Yk.fingerprint = Qk), this._splitStorageEligible && (Yk.storageValue = AT._get(Rk)), "written") : (this._config.debug && Nw.warn(`failed to persist storage entry "${Rk}"; will retry on next save`), "failed")
      }
      remove() {
        let {
          keepGroupEntries: kk = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        if (this._markAllCrossTabFeatureFlagChangesPending(), nj(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.fYk._remove(this._name, !1), this.fYk._remove(this._name, !0), !kk && this._ownsSplitStorage)
          for (const Rk of Fc) AT._remove(this._groupEntryName(Rk));
        kk ? delete this._slotState[cy] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
      }
      clear() {
        this.remove(), this.props = {}
      }
      register_once(kk, Rk, jk) {
        if (Sj(kk)) {
          this.syncCookieProperties(), nj(Rk) && (Rk = "None"), this._expire_days = nj(jk) ? this._default_expiry : jk;
          let rk = !1;
          if (iw(kk, ((kk, jk) => {
              this.props.hasOwnProperty(jk) && this.props[jk] !== Rk || (this._setProp(jk, kk), rk = !0)
            })), rk) return this.save(), !0
        }
        return !1
      }
      register(kk, Rk) {
        if (Sj(kk)) {
          this.syncCookieProperties(), this._expire_days = nj(Rk) ? this._default_expiry : Rk;
          let jk = !1;
          if (iw(kk, ((Rk, rk) => {
              kk.hasOwnProperty(rk) && (this.props[rk] !== Rk || Sj(Rk) || dj(Rk)) && (this._setProp(rk, Rk), jk = !0)
            })), jk) return this.save(), !0
        }
        return !1
      }
      unregister(kk) {
        this.syncCookieProperties();
        const Rk = "string" == typeof kk ? [kk] : kk;
        let jk = !1;
        for (const rk of Rk) rk in this.props && (this._deleteProp(rk), jk = !0);
        jk && this.save()
      }
      update_campaign_params() {
        const kk = null == kj ? void 0 : kj.URL;
        if (kk === this._campaign_params_url) return;
        const Rk = hc(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
          jk = !qj(Pw(Rk));
        return jk && this.register(Rk), this._campaign_params_url = kk, jk ? Rk : void 0
      }
      update_search_keyword() {
        this.register(function() {
          const kk = null == kj ? void 0 : kj.referrer;
          return kk ? ec(kk) : {}
        }())
      }
      update_referrer_info() {
        var kk;
        this.register_once({
          $referrer: ky(),
          $referring_domain: (null == kj ? void 0 : kj.referrer) && (null === (kk = vc(kj.referrer)) || void 0 === kk ? void 0 : kk.host) || Mc
        }, void 0)
      }
      set_initial_person_info() {
        if (this.props.$initial_campaign_params || this.props.$initial_referrer_info) return;
        const kk = Ry(this._config.mask_personal_data_properties, this._config.custom_personal_data_properties, this._config.disable_capture_url_hashes);
        this.register_once({
          [nR]: this._storesIdentityInCookie ? {
            r: Ty(kk.r),
            u: kk.u ? Ty(kk.u) : void 0
          } : kk
        }, void 0)
      }
      get_initial_props() {
        const kk = {};
        iw([qR, SR], (Rk => {
          const jk = this.props[Rk];
          jk && iw(jk, (function(Rk, jk) {
            kk["$initial_" + Lj(jk)] = Rk
          }))
        }));
        const Rk = this.props[nR];
        if (Rk) {
          const jk = function(kk) {
            const Rk = jy(kk, arguments.length > 1 && void 0 !== arguments[1] && arguments[1]),
              jk = {};
            return iw(Rk, (function(kk, Rk) {
              jk[`$initial_${Lj(Rk)}`] = kk
            })), jk
          }(Rk, this._config.disable_capture_url_hashes);
          Vw(kk, jk)
        }
        return kk
      }
      safe_merge(kk) {
        return iw(this.props, (function(Rk, jk) {
          jk in kk || (kk[jk] = Rk)
        })), kk
      }
      update_config(kk, Rk, jk) {
        const rk = kk.persistence !== Rk.persistence,
          Yk = !((kk, Rk) => {
            if (kk.length !== Rk.length) return !1;
            const jk = [...kk].sort(),
              rk = [...Rk].sort();
            return jk.every(((kk, Rk) => kk === rk[Rk]))
          })(kk.cookie_persisted_properties || [], Rk.cookie_persisted_properties || []),
          Qk = rk || Yk,
          wk = kk.cookieWinsOnConflict !== Rk.cookieWinsOnConflict,
          Tk = kk.disable_persistence || !!jk,
          ck = !!this._disabled && !Tk;
        Tk || this._syncCookieProperties(Rk, ck), this._config = kk, !Tk && (rk || Yk || wk) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(IY(IY({}, kk), {}, {
          cookie_persisted_properties: Rk.cookie_persisted_properties
        }), ck));
        const yk = Qk || wk ? this._buildStorage(kk) : this.fYk;
        this._truncateExistingPersonInfoForCookie();
        const Uk = this._resolveSplitStorage(kk),
          Ak = Qk || Uk !== this._splitStorage,
          Ck = !Tk && (Ak || kk.cross_subdomain_cookie !== this._cross_subdomain || kk.secure_cookie !== this._secure) && this._beginCookieSyncSuppression(ck);
        this._storageMigrationInProgress = Ak;
        try {
          if (this._default_expiry = this._expire_days = kk.cookie_expiration, this.set_disabled(Tk), this.set_cross_subdomain(kk.cross_subdomain_cookie), this.set_secure(kk.secure_cookie), Ak) {
            const kk = this.props;
            this.clear(), this.fYk = yk, this._splitStorage = Uk, this.props = kk, this.save()
          } else wk && (this.fYk = yk, Tk || (delete this._slotState[cy], this._writeNow()))
        } finally {
          this._storageMigrationInProgress = !1, Ck && this._endCookieSyncSuppression()
        }
      }
      _truncateExistingPersonInfoForCookie() {
        const kk = this.props[nR];
        if (!this._storesIdentityInCookie || !Sj(kk) || "string" != typeof kk.r) return;
        const Rk = Ty(kk.r),
          jk = "string" == typeof kk.u ? Ty(kk.u) : kk.u;
        Rk === kk.r && jk === kk.u || this._setProp(nR, IY(IY({}, kk), {}, {
          r: Rk,
          u: jk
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
      set_event_timer(kk, Rk) {
        const jk = this.props.__timers || {};
        jk[kk] = Rk, this._setProp(tk, jk), this.save()
      }
      remove_event_timer(kk) {
        const Rk = this.props.__timers || {},
          jk = Rk[kk];
        return nj(jk) || (delete Rk[kk], this._setProp(tk, Rk), this.save()), jk
      }
      get_property(kk) {
        return this.props[kk]
      }
      set_property(kk, Rk) {
        this._setProp(kk, Rk), this.save()
      }
      _setProp(kk, Rk) {
        let jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var rk;
        const Yk = this.props[kk];
        this.props[kk] = Rk, jk && ("distinct_id" !== kk && "$user_state" !== kk || Yk === Rk || (this._localIdentityChangePending = !0), Cy(kk) && !Ey(Yk, Rk) && this._metaIdentifierChangePending.add(kk), this._markPendingCrossTabFeatureFlagChanges(kk, Yk, Rk), (null === (rk = oc(kk)) || void 0 === rk ? void 0 : rk.volatile) || this._markGroupDirty(kk))
      }
      _deleteProp(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        delete this.props[kk], Rk && (Uy(kk) && this._setCrossTabFeatureFlagChangesPending(kk, !0), Cy(kk) && this._metaIdentifierChangePending.add(kk), this._markGroupDirty(kk))
      }
      _markGroupDirty(kk) {
        var Rk;
        const jk = null === (Rk = oc(kk)) || void 0 === Rk ? void 0 : Rk.storageGroup;
        jk && (this._slotWriteState(jk).Cx = !0)
      }
      _slotWriteState(kk) {
        return this._slotState[kk] || (this._slotState[kk] = {})
      }
    };
    const by = {
        GZipJS: "gzip-js",
        Base64: "base64"
      },
      By = "events",
      Iy = "cancelEvents",
      dy = "popover",
      ly = "api",
      Sy = "widget",
      qy = "survey shown",
      ny = "survey dismissed",
      Ky = "survey sent",
      ay = "$survey_id",
      py = "$survey_iteration",
      zy = "$survey_last_seen_date",
      Fy = "popover",
      Hy = "inline";

    function Zy(kk) {
      let Rk = !0;
      return {
        dispose() {
          if (Rk) {
            Rk = !1;
            const jk = kk();
            jk && lj(jk.then) && jk.then(void 0, (() => {}))
          }
        }
      }
    }
    const oy = "product tour shown",
      ty = "$product_tour_last_seen_date",
      Xy = "$product_tour_type",
      xy = vw("[RateLimiter]");
    var Jy = class {
      constructor(kk) {
        this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = kk => {
          const Rk = kk.text;
          if (Rk && Rk.length) try {
            (JSON.parse(Rk).quota_limited || []).forEach((kk => {
              xy.info(`${kk||"events"} is quota limited.`), this.serverLimits[kk] = (new Date).getTime() + 6e4
            }))
          } catch (kk) {
            return void xy.warn(`could not rate limit - continuing. Error: "${null==kk?void 0:kk.message}"`, {
              text: Rk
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
        var Rk, jk, rk;
        const {
          captureEventsBurstLimit: Yk,
          captureEventsPerSecond: Qk
        } = this, wk = (new Date).getTime(), Tk = null !== (Rk = null === (jk = this.instance.persistence) || void 0 === jk ? void 0 : jk.get_property("$capture_rate_limit")) && void 0 !== Rk ? Rk : {
          tokens: Yk,
          last: wk
        };
        Tk.tokens += (wk - Tk.last) / 1e3 * Qk, Tk.last = wk, Tk.tokens > Yk && (Tk.tokens = Yk);
        const ck = 1 > Tk.tokens;
        if (ck || kk || (Tk.tokens = Math.max(0, Tk.tokens - 1)), ck && !kk) {
          const kk = (Fj(Tk.dropped) ? Tk.dropped : 0) + 1;
          Tk.dropped = kk, !this.lastEventRateLimited && this._captureWarning(kk) && (Tk.dropped = 0)
        }
        return this.lastEventRateLimited = ck, null === (rk = this.instance.persistence) || void 0 === rk || rk.set_property("$capture_rate_limit", Tk), {
          isRateLimited: ck,
          remainingTokens: Tk.tokens
        }
      }
      _isPropertyAllowed(kk) {
        const Rk = this.instance.config.property_denylist;
        return !dj(Rk) || !Rk.includes(kk)
      }
      _triggeringPage() {
        var kk;
        if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == Rj ? void 0 : Rj.pathname)) return `${null!==(kk=Rj.origin)&&void 0!==kk?kk:""}${Rj.pathname}`
      }
      _captureWarning(kk) {
        var Rk, jk;
        const {
          captureEventsBurstLimit: rk,
          captureEventsPerSecond: Yk
        } = this, Qk = this._triggeringPage(), wk = this._isPropertyAllowed("$session_id") ? null === (Rk = (jk = this.instance).get_session_id) || void 0 === Rk ? void 0 : Rk.call(jk) : void 0, Tk = [`${kk} event(s) dropped since the last warning`, Qk ? `triggered on ${Qk}` : void 0, wk ? `session ${wk}` : void 0].filter(Boolean).join(", ");
        return !!this.instance.capture("$$client_ingestion_warning", {
          $$client_ingestion_warning_message: `posthog-js client rate limited: ${Tk}. Config is set to ${Yk} events per second and ${rk} events burst limit.`
        }, {
          skip_client_rate_limiting: !0
        })
      }
      isServerRateLimited(kk) {
        const Rk = this.serverLimits[kk || "events"] || !1;
        return !1 !== Rk && (new Date).getTime() < Rk
      }
    };
    const Ny = vw("[RemoteConfig]");
    var vy = class {
      constructor(kk) {
        this._instance = kk
      }
      get remoteConfig() {
        var kk;
        return null === (kk = cj._POSTHOG_REMOTE_CONFIG) || void 0 === kk || null === (kk = kk[this._instance.config.token]) || void 0 === kk ? void 0 : kk.config
      }
      _loadRemoteConfigJs(kk) {
        var Rk, jk, rk;
        (null === (Rk = cj.__PosthogExtensions__) || void 0 === Rk ? void 0 : Rk.loadExternalDependency) ? null === (jk = cj.__PosthogExtensions__) || void 0 === jk || null === (rk = jk.loadExternalDependency) || void 0 === rk || rk.call(jk, this._instance, "remote-config", (() => kk(this.remoteConfig))): kk()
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
          if (this.remoteConfig) return Ny.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
          if (this._instance._shouldDisableFlags()) return void Ny.warn("Remote config is disabled. Falling back to local config.");
          this._loadRemoteConfigJs((kk => {
            if (!kk) return Ny.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((kk => {
              this._onRemoteConfig(kk.json, kk)
            }));
            this._onRemoteConfig(kk)
          }))
        } catch (rk) {
          Ny.error("Error loading remote config", rk), this._onRemoteConfig()
        }
      }
      _onRemoteConfig(kk, Rk) {
        !kk && Rk && (0 === Rk.statusCode ? Rk.error || Ny.warn("Failed to fetch remote config from PostHog.") : Ny.error("Failed to fetch remote config from PostHog."));
        try {
          this._instance._onRemoteConfig(kk ? {
            ok: !0,
            config: kk
          } : {
            ok: !1
          })
        } catch (kk) {
          Ny.error("Error applying remote config", kk)
        }
        if (!1 !== (null == kk ? void 0 : kk.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
          var jk;
          null === (jk = this._instance.featureFlags) || void 0 === jk || jk.ensureFlagsLoaded()
        } catch (kk) {
          Ny.error("Error loading feature flags", kk)
        }
      }
    };
    var fy = Uint8Array,
      iy = Uint16Array,
      Vy = Uint32Array,
      sy = new fy([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
      uy = new fy([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
      Py = new fy([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
      my = function(kk, Rk) {
        for (var jk = new iy(31), rk = 0; 31 > rk; ++rk) jk[rk] = Rk += 1 << kk[rk - 1];
        var Yk = new Vy(jk[30]);
        for (rk = 1; 30 > rk; ++rk)
          for (var Qk = jk[rk]; jk[rk + 1] > Qk; ++Qk) Yk[Qk] = Qk - jk[rk] << 5 | rk;
        return [jk, Yk]
      },
      hy = my(sy, 2),
      gy = hy[1];
    hy[0][28] = 258, gy[258] = 28;
    for (var ey = my(uy, 0)[1], Wy = new iy(32768), Oy = 0; 32768 > Oy; ++Oy) {
      var My = (43690 & Oy) >>> 1 | (21845 & Oy) << 1;
      Wy[Oy] = ((65280 & (My = (61680 & (My = (52428 & My) >>> 2 | (13107 & My) << 2)) >>> 4 | (3855 & My) << 4)) >>> 8 | (255 & My) << 8) >>> 1
    }
    var kU = function(kk, Rk, jk) {
        for (var rk = kk.length, Yk = 0, Qk = new iy(Rk); rk > Yk; ++Yk) ++Qk[kk[Yk] - 1];
        var wk, Tk = new iy(Rk);
        for (Yk = 0; Rk > Yk; ++Yk) Tk[Yk] = Tk[Yk - 1] + Qk[Yk - 1] << 1;
        if (jk) {
          wk = new iy(1 << Rk);
          var ck = 15 - Rk;
          for (Yk = 0; rk > Yk; ++Yk)
            if (kk[Yk])
              for (var yk = Yk << 4 | kk[Yk], Uk = Rk - kk[Yk], Ak = Tk[kk[Yk] - 1]++ << Uk, Ck = Ak | (1 << Uk) - 1; Ck >= Ak; ++Ak) wk[Wy[Ak] >>> ck] = yk
        } else
          for (wk = new iy(rk), Yk = 0; rk > Yk; ++Yk) wk[Yk] = Wy[Tk[kk[Yk] - 1]++] >>> 15 - kk[Yk];
        return wk
      },
      RU = new fy(288);
    for (Oy = 0; 144 > Oy; ++Oy) RU[Oy] = 8;
    for (Oy = 144; 256 > Oy; ++Oy) RU[Oy] = 9;
    for (Oy = 256; 280 > Oy; ++Oy) RU[Oy] = 7;
    for (Oy = 280; 288 > Oy; ++Oy) RU[Oy] = 8;
    var jU = new fy(32);
    for (Oy = 0; 32 > Oy; ++Oy) jU[Oy] = 5;
    var rU = kU(RU, 9, 0),
      YU = kU(jU, 5, 0),
      QU = function(kk) {
        return (kk / 8 | 0) + (7 & kk && 1)
      },
      wU = function(kk, Rk, jk) {
        (null == Rk || 0 > Rk) && (Rk = 0), (null == jk || jk > kk.length) && (jk = kk.length);
        var rk = new(kk instanceof iy ? iy : kk instanceof Vy ? Vy : fy)(jk - Rk);
        return rk.set(kk.subarray(Rk, jk)), rk
      },
      TU = function(kk, Rk, jk) {
        var rk = Rk / 8 | 0;
        kk[rk] |= jk <<= 7 & Rk, kk[rk + 1] |= jk >>> 8
      },
      cU = function(kk, Rk, jk) {
        var rk = Rk / 8 | 0;
        kk[rk] |= jk <<= 7 & Rk, kk[rk + 1] |= jk >>> 8, kk[rk + 2] |= jk >>> 16
      },
      yU = function(kk, Rk) {
        for (var jk = [], rk = 0; kk.length > rk; ++rk) kk[rk] && jk.push({
          s: rk,
          f: kk[rk]
        });
        var Yk = jk.length,
          Qk = jk.slice();
        if (!Yk) return [new fy(0), 0];
        if (1 == Yk) {
          var wk = new fy(jk[0].s + 1);
          return wk[jk[0].s] = 1, [wk, 1]
        }
        jk.sort((function(kk, Rk) {
          return kk.f - Rk.f
        })), jk.push({
          s: -1,
          f: 25001
        });
        var Tk = jk[0],
          ck = jk[1],
          yk = 0,
          Uk = 1,
          Ak = 2;
        for (jk[0] = {
            s: -1,
            f: Tk.f + ck.f,
            l: Tk,
            r: ck
          }; Uk != Yk - 1;) Tk = jk[jk[Ak].f > jk[yk].f ? yk++ : Ak++], ck = jk[yk != Uk && jk[Ak].f > jk[yk].f ? yk++ : Ak++], jk[Uk++] = {
          s: -1,
          f: Tk.f + ck.f,
          l: Tk,
          r: ck
        };
        var Ck = Qk[0].s;
        for (rk = 1; Yk > rk; ++rk) Qk[rk].s > Ck && (Ck = Qk[rk].s);
        var Ek = new iy(Ck + 1),
          Gk = UU(jk[Uk - 1], Ek, 0);
        if (Gk > Rk) {
          rk = 0;
          var Lk = 0,
            Dk = Gk - Rk,
            bk = 1 << Dk;
          for (Qk.sort((function(kk, Rk) {
              return Ek[Rk.s] - Ek[kk.s] || kk.f - Rk.f
            })); Yk > rk; ++rk) {
            var Bk = Qk[rk].s;
            if (Rk >= Ek[Bk]) break;
            Lk += bk - (1 << Gk - Ek[Bk]), Ek[Bk] = Rk
          }
          for (Lk >>>= Dk; Lk > 0;) {
            var Ik = Qk[rk].s;
            Rk > Ek[Ik] ? Lk -= 1 << Rk - Ek[Ik]++ - 1 : ++rk
          }
          for (; rk >= 0 && Lk; --rk) {
            var dk = Qk[rk].s;
            Ek[dk] == Rk && (--Ek[dk], ++Lk)
          }
          Gk = Rk
        }
        return [new fy(Ek), Gk]
      },
      UU = function(kk, Rk, jk) {
        return -1 == kk.s ? Math.max(UU(kk.l, Rk, jk + 1), UU(kk.r, Rk, jk + 1)) : Rk[kk.s] = jk
      },
      AU = function(kk) {
        for (var Rk = kk.length; Rk && !kk[--Rk];);
        for (var jk = new iy(++Rk), rk = 0, Yk = kk[0], Qk = 1, wk = function(kk) {
            jk[rk++] = kk
          }, Tk = 1; Rk >= Tk; ++Tk)
          if (kk[Tk] == Yk && Tk != Rk) ++Qk;
          else {
            if (!Yk && Qk > 2) {
              for (; Qk > 138; Qk -= 138) wk(32754);
              Qk > 2 && (wk(Qk > 10 ? Qk - 11 << 5 | 28690 : Qk - 3 << 5 | 12305), Qk = 0)
            } else if (Qk > 3) {
              for (wk(Yk), --Qk; Qk > 6; Qk -= 6) wk(8304);
              Qk > 2 && (wk(Qk - 3 << 5 | 8208), Qk = 0)
            }
            for (; Qk--;) wk(Yk);
            Qk = 1, Yk = kk[Tk]
          } return [jk.subarray(0, rk), Rk]
      },
      CU = function(kk, Rk) {
        for (var jk = 0, rk = 0; Rk.length > rk; ++rk) jk += kk[rk] * Rk[rk];
        return jk
      },
      EU = function(kk, Rk, jk) {
        var rk = jk.length,
          Yk = QU(Rk + 2);
        kk[Yk] = 255 & rk, kk[Yk + 1] = rk >>> 8, kk[Yk + 2] = 255 ^ kk[Yk], kk[Yk + 3] = 255 ^ kk[Yk + 1];
        for (var Qk = 0; rk > Qk; ++Qk) kk[Yk + Qk + 4] = jk[Qk];
        return 8 * (Yk + 4 + rk)
      },
      GU = function(kk, Rk, jk, rk, Yk, Qk, wk, Tk, ck, yk, Uk) {
        TU(Rk, Uk++, jk), ++Yk[256];
        for (var Ak = yU(Yk, 15), Ck = Ak[0], Ek = Ak[1], Gk = yU(Qk, 15), Lk = Gk[0], Dk = Gk[1], bk = AU(Ck), Bk = bk[0], Ik = bk[1], dk = AU(Lk), lk = dk[0], Sk = dk[1], qk = new iy(19), nk = 0; Bk.length > nk; ++nk) qk[31 & Bk[nk]]++;
        for (nk = 0; lk.length > nk; ++nk) qk[31 & lk[nk]]++;
        for (var Kk = yU(qk, 7), ak = Kk[0], pk = Kk[1], zk = 19; zk > 4 && !ak[Py[zk - 1]]; --zk);
        var Fk, Hk, Zk, tk, Xk = yk + 5 << 3,
          xk = CU(Yk, RU) + CU(Qk, jU) + wk,
          Jk = CU(Yk, Ck) + CU(Qk, Lk) + wk + 14 + 3 * zk + CU(qk, ak) + (2 * qk[16] + 3 * qk[17] + 7 * qk[18]);
        if (xk >= Xk && Jk >= Xk) return EU(Rk, Uk, kk.subarray(ck, ck + yk));
        if (TU(Rk, Uk, 1 + (xk > Jk)), Uk += 2, xk > Jk) {
          Fk = kU(Ck, Ek, 0), Hk = Ck, Zk = kU(Lk, Dk, 0), tk = Lk;
          var Nk = kU(ak, pk, 0);
          for (TU(Rk, Uk, Ik - 257), TU(Rk, Uk + 5, Sk - 1), TU(Rk, Uk + 10, zk - 4), Uk += 14, nk = 0; zk > nk; ++nk) TU(Rk, Uk + 3 * nk, ak[Py[nk]]);
          Uk += 3 * zk;
          for (var vk = [Bk, lk], fk = 0; 2 > fk; ++fk) {
            var ik = vk[fk];
            for (nk = 0; ik.length > nk; ++nk) TU(Rk, Uk, Nk[Vk = 31 & ik[nk]]), Uk += ak[Vk], Vk > 15 && (TU(Rk, Uk, ik[nk] >>> 5 & 127), Uk += ik[nk] >>> 12)
          }
        } else Fk = rU, Hk = RU, Zk = YU, tk = jU;
        for (nk = 0; Tk > nk; ++nk)
          if (rk[nk] > 255) {
            var Vk;
            cU(Rk, Uk, Fk[257 + (Vk = rk[nk] >>> 18 & 31)]), Uk += Hk[Vk + 257], Vk > 7 && (TU(Rk, Uk, rk[nk] >>> 23 & 31), Uk += sy[Vk]);
            var sk = 31 & rk[nk];
            cU(Rk, Uk, Zk[sk]), Uk += tk[sk], sk > 3 && (cU(Rk, Uk, rk[nk] >>> 5 & 8191), Uk += uy[sk])
          } else cU(Rk, Uk, Fk[rk[nk]]), Uk += Hk[rk[nk]];
        return cU(Rk, Uk, Fk[256]), Uk + Hk[256]
      },
      LU = new Vy([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]),
      DU = (new fy(0), function() {
        for (var kk = new Vy(256), Rk = 0; 256 > Rk; ++Rk) {
          for (var jk = Rk, rk = 9; --rk;) jk = (1 & jk && 3988292384) ^ jk >>> 1;
          kk[Rk] = jk
        }
        return kk
      }()),
      bU = function(kk, Rk, jk) {
        for (; jk; ++Rk) kk[Rk] = jk, jk >>>= 8
      };
    const BU = !!rj || !!jj,
      IU = new WeakMap,
      dU = "text/plain";
    let lU = 0,
      SU = !1;
    const qU = (kk, Rk) => {
        const [jk, rk] = kk.split("#"), [Yk, Qk] = jk.split("?");
        if (!Qk) return kk;
        const wk = Qk.split("&").filter((kk => kk.split("=")[0] !== Rk)).join("&");
        return `${Yk}${wk?`?${wk}`:""}${rk?`#${rk}`:""}`
      },
      nU = function(kk, Rk) {
        let jk = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        var rk;
        const [Yk, Qk] = kk.split("?"), wk = IY({}, Rk), Tk = null !== (rk = null == Qk ? void 0 : Qk.split("&").map((kk => {
          var Rk;
          const [rk, Yk] = kk.split("="), Qk = jk && null !== (Rk = wk[rk]) && void 0 !== Rk ? Rk : Yk;
          return delete wk[rk], `${rk}=${Qk}`
        }))) && void 0 !== rk ? rk : [], ck = function(kk) {
          let Rk, jk, rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
          const Yk = [];
          return iw(kk, (function(kk, rk) {
            nj(kk) || nj(rk) || "undefined" === rk || (Rk = encodeURIComponent((kk => kk instanceof File)(kk) ? kk.name : kk.toString()), jk = encodeURIComponent(rk), Yk[Yk.length] = jk + "=" + Rk)
          })), Yk.join(rk)
        }(wk);
        return ck && Tk.push(ck), Tk.length > 0 ? `${Yk}?${Tk.join("&")}` : Yk
      },
      KU = kk => {
        if (kk._encodedBody) return kk._encodedBody;
        const {
          data: Rk,
          compression: jk
        } = kk;
        if (!Rk) return;
        if (jk === by.GZipJS) {
          const kk = function(kk, Rk) {
            void 0 === Rk && (Rk = {});
            var jk = function() {
                var kk = 4294967295;
                return {
                  p(Rk) {
                    for (var jk = kk, rk = 0; Rk.length > rk; ++rk) jk = DU[255 & jk ^ Rk[rk]] ^ jk >>> 8;
                    kk = jk
                  },
                  d: () => 4294967295 ^ kk
                }
              }(),
              rk = kk.length;
            jk.p(kk);
            var Yk, Qk, wk, Tk, ck = (Tk = 10 + ((Yk = Rk).filename && Yk.filename.length + 1 || 0), function(kk, Rk, jk, rk, Yk, Qk) {
                var wk = kk.length,
                  Tk = new fy(rk + wk + 5 * (1 + Math.floor(wk / 7e3)) + 8),
                  ck = Tk.subarray(rk, Tk.length - 8),
                  yk = 0;
                if (!Rk || 8 > wk)
                  for (var Uk = 0; wk >= Uk; Uk += 65535) {
                    var Ak = Uk + 65535;
                    wk > Ak ? yk = EU(ck, yk, kk.subarray(Uk, Ak)) : (ck[Uk] = Qk, yk = EU(ck, yk, kk.subarray(Uk, wk)))
                  } else {
                    for (var Ck = LU[Rk - 1], Ek = Ck >>> 13, Gk = 8191 & Ck, Lk = (1 << jk) - 1, Dk = new iy(32768), bk = new iy(Lk + 1), Bk = Math.ceil(jk / 3), Ik = 2 * Bk, dk = function(Rk) {
                        return (kk[Rk] ^ kk[Rk + 1] << Bk ^ kk[Rk + 2] << Ik) & Lk
                      }, lk = new Vy(25e3), Sk = new iy(288), qk = new iy(32), nk = 0, Kk = 0, ak = (Uk = 0, 0), pk = 0, zk = 0; wk > Uk; ++Uk) {
                      var Fk = dk(Uk),
                        Hk = 32767 & Uk,
                        Zk = bk[Fk];
                      if (Dk[Hk] = Zk, bk[Fk] = Hk, Uk >= pk) {
                        var tk = wk - Uk;
                        if ((nk > 7e3 || ak > 24576) && tk > 423) {
                          yk = GU(kk, ck, 0, lk, Sk, qk, Kk, ak, zk, Uk - zk, yk), ak = nk = Kk = 0, zk = Uk;
                          for (var Xk = 0; 286 > Xk; ++Xk) Sk[Xk] = 0;
                          for (Xk = 0; 30 > Xk; ++Xk) qk[Xk] = 0
                        }
                        var xk = 2,
                          Jk = 0,
                          Nk = Gk,
                          vk = Hk - Zk & 32767;
                        if (tk > 2 && Fk == dk(Uk - vk))
                          for (var fk = Math.min(Ek, tk) - 1, ik = Math.min(32767, Uk), Vk = Math.min(258, tk); ik >= vk && --Nk && Hk != Zk;) {
                            if (kk[Uk + xk] == kk[Uk + xk - vk]) {
                              for (var sk = 0; Vk > sk && kk[Uk + sk] == kk[Uk + sk - vk]; ++sk);
                              if (sk > xk) {
                                if (xk = sk, Jk = vk, sk > fk) break;
                                var uk = Math.min(vk, sk - 2),
                                  Pk = 0;
                                for (Xk = 0; uk > Xk; ++Xk) {
                                  var mk = Uk - vk + Xk + 32768 & 32767,
                                    hk = mk - Dk[mk] + 32768 & 32767;
                                  hk > Pk && (Pk = hk, Zk = mk)
                                }
                              }
                            }
                            vk += (Hk = Zk) - (Zk = Dk[Hk]) + 32768 & 32767
                          }
                        if (Jk) {
                          lk[ak++] = 268435456 | gy[xk] << 18 | ey[Jk];
                          var gk = 31 & gy[xk],
                            ek = 31 & ey[Jk];
                          Kk += sy[gk] + uy[ek], ++Sk[257 + gk], ++qk[ek], pk = Uk + xk, ++nk
                        } else lk[ak++] = kk[Uk], ++Sk[kk[Uk]]
                      }
                    }
                    yk = GU(kk, ck, Qk, lk, Sk, qk, Kk, ak, zk, Uk - zk, yk)
                  }
                return wU(Tk, 0, rk + QU(yk) + 8)
              }(Qk = kk, null == (wk = Rk).level ? 6 : wk.level, null == wk.mem ? Math.ceil(1.5 * Math.max(8, Math.min(13, Math.log(Qk.length)))) : 12 + wk.mem, Tk, 0, !0)),
              yk = ck.length;
            return function(kk, Rk) {
              var jk = Rk.filename;
              if (kk[0] = 31, kk[1] = 139, kk[2] = 8, kk[8] = 2 > Rk.level ? 4 : 9 == Rk.level ? 2 : 0, kk[9] = 3, 0 != Rk.mtime && bU(kk, 4, Math.floor(new Date(Rk.mtime || Date.now()) / 1e3)), jk) {
                kk[3] = 8;
                for (var rk = 0; jk.length >= rk; ++rk) kk[rk + 10] = jk.charCodeAt(rk)
              }
            }(ck, Rk), bU(ck, yk - 8, jk.d()), bU(ck, yk - 4, rk), ck
          }(function(kk) {
            var Rk = kk.length;
            if ("undefined" != typeof TextEncoder) return (new TextEncoder).encode(kk);
            for (var jk = new fy(kk.length + (kk.length >>> 1)), rk = 0, Yk = function(kk) {
                jk[rk++] = kk
              }, Qk = 0; Rk > Qk; ++Qk) {
              if (rk + 5 > jk.length) {
                var wk = new fy(rk + 8 + (Rk - Qk << 1));
                wk.set(jk), jk = wk
              }
              var Tk = kk.charCodeAt(Qk);
              128 > Tk ? Yk(Tk) : 2048 > Tk ? (Yk(192 | Tk >>> 6), Yk(128 | 63 & Tk)) : Tk > 55295 && 57344 > Tk ? (Yk(240 | (Tk = 65536 + (1047552 & Tk) | 1023 & kk.charCodeAt(++Qk)) >>> 18), Yk(128 | Tk >>> 12 & 63), Yk(128 | Tk >>> 6 & 63), Yk(128 | 63 & Tk)) : (Yk(224 | Tk >>> 12), Yk(128 | Tk >>> 6 & 63), Yk(128 | 63 & Tk))
            }
            return wU(jk, 0, rk)
          }(Nc(Rk)), {
            mtime: 0
          });
          return {
            contentType: dU,
            body: kk.buffer.slice(kk.byteOffset, kk.byteOffset + kk.byteLength),
            estimatedSize: kk.byteLength
          }
        }
        if (jk === by.Base64) {
          const kk = function(kk) {
              return kk ? btoa(encodeURIComponent(kk).replace(/%([0-9A-F]{2})/g, ((kk, Rk) => String.fromCharCode(parseInt(Rk, 16))))) : kk
            }(Nc(Rk)),
            jk = (kk => "data=" + encodeURIComponent("string" == typeof kk ? kk : Nc(kk)))(kk);
          return {
            contentType: "application/x-www-form-urlencoded",
            body: jk,
            estimatedSize: new Blob([jk]).size
          }
        }
        const rk = Nc(Rk);
        return {
          contentType: "application/json",
          body: rk,
          estimatedSize: new Blob([rk]).size
        }
      },
      aU = kk => {
        const Rk = () => "sendBeacon" === kk.transport ? {
          url: nU(kk.url, {
            compression: by.Base64
          }),
          encodedBody: KU(IY(IY({}, kk), {}, {
            compression: by.Base64,
            _encodedBody: void 0
          }))
        } : {
          url: qU(kk.url, "compression"),
          encodedBody: KU(IY(IY({}, kk), {}, {
            compression: void 0,
            _encodedBody: void 0
          }))
        };
        let jk;
        try {
          jk = KU(kk)
        } catch (jk) {
          if (IQ(kk.compression, fc(kk.url, "compression"))) return Nw.error("Failed to gzip request body, sending uncompressed payload", jk), Rk();
          throw jk
        }
        return jk && IQ(kk.compression, fc(kk.url, "compression")) && !((rk = jk.body) instanceof ArrayBuffer ? BQ(new Uint8Array(rk)) : ArrayBuffer.isView(rk) && BQ(new Uint8Array(rk.buffer, rk.byteOffset, rk.byteLength))) ? (SU = !0, Rk()) : {
          url: kk.url,
          encodedBody: jk
        };
        var rk
      },
      pU = kk => {
        try {
          return aU(kk)
        } catch (Qk) {
          var Rk;
          return Nw.error(Qk), void(null === (Rk = kk.callback) || void 0 === Rk || Rk.call(kk, {
            statusCode: 0,
            error: Qk
          }))
        }
      },
      zU = function() {
        var kk = uj((function*(kk) {
          const Rk = yield function(kk) {
            return KQ.apply(this, arguments)
          }(Nc(kk.data), Qk.DEBUG, {
            rethrow: !0
          });
          if (!Rk) return kk;
          const jk = yield Rk.arrayBuffer();
          return IY(IY({}, kk), {}, {
            _encodedBody: {
              contentType: dU,
              body: jk,
              estimatedSize: jk.byteLength
            }
          })
        }));
        return function(Rk) {
          return kk.apply(this, arguments)
        }
      }(),
      FU = /Failed to fetch|NetworkError|Load failed/i,
      HU = kk => "TypeError" === (null == kk ? void 0 : kk.name) && FU.test((null == kk ? void 0 : kk.message) || ""),
      ZU = kk => {
        try {
          const Rk = function(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
            if ("string" != typeof kk || !kk) return;
            const jk = kk.trim(),
              rk = /^\d+\s*,/.test(jk) ? jk.slice(0, jk.indexOf(",")).trim() : jk;
            if (/^\d+$/.test(rk)) {
              const kk = 1e3 * Math.min(Number(rk), 300);
              return kk > 0 ? kk : void 0
            }
            if (!/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*[ ,]/.test(rk)) return;
            const Yk = /^\w{3} \w{3} /.test(rk) ? rk + " GMT" : rk,
              Qk = Date.parse(Yk) - Rk;
            return Number.isFinite(Qk) && Qk > 0 ? Math.min(Qk, wY) : void 0
          }(kk());
          return nj(Rk) ? void 0 : Math.min(Rk, 3e4)
        } catch (kk) {
          return
        }
      },
      oU = kk => {
        const Rk = pU(kk);
        if (!Rk) return;
        const jk = new rj;
        IU.set(jk, !0);
        const {
          url: rk,
          encodedBody: Yk
        } = Rk;
        jk.open(kk.method || "GET", rk, !0);
        const {
          contentType: Qk,
          body: wk
        } = null != Yk ? Yk : {};
        iw(kk.headers, (function(kk, Rk) {
          jk.setRequestHeader(Rk, kk)
        })), Qk && jk.setRequestHeader("Content-Type", Qk), kk.timeout && (jk.timeout = kk.timeout), jk.onreadystatechange = () => {
          if (4 === jk.readyState) {
            var Rk;
            const rk = {
              statusCode: jk.status,
              text: jk.responseText
            };
            if (200 === jk.status) try {
              rk.json = JSON.parse(jk.responseText)
            } catch (kk) {}
            null === (Rk = kk.callback) || void 0 === Rk || Rk.call(kk, rk, ZU((() => jk.getResponseHeader("Retry-After"))))
          }
        }, jk.send(wk)
      },
      tU = kk => {
        const Rk = pU(kk);
        if (!Rk) return;
        const {
          url: jk,
          encodedBody: rk
        } = Rk, {
          contentType: Yk,
          body: Qk,
          estimatedSize: wk
        } = null != rk ? rk : {}, Tk = new Headers;
        iw(kk.headers, (function(kk, Rk) {
          Tk.append(Rk, kk)
        })), Yk && Tk.append("Content-Type", Yk);
        let ck = null,
          yk = !1;
        if (Yj) {
          const Rk = new Yj;
          ck = {
            signal: Rk.signal,
            timeout: setTimeout((() => {
              yk = !0;
              try {
                Rk.abort(UY("AbortError", "PostHog request timed out" + ((jk = kk.timeout) ? ` after ${jk}ms` : "")))
              } catch (kk) {
                Ak(kk)
              }
              var jk
            }), kk.timeout)
          }
        }
        let Uk = !1;
        const Ak = Rk => {
          var jk;
          Uk || (Uk = !0, yk && "AbortError" === (null == Rk ? void 0 : Rk.name) || HU(Rk) ? Nw.warn(Rk) : Nw.error(Rk), null === (jk = kk.callback) || void 0 === jk || jk.call(kk, {
            statusCode: 0,
            error: Rk
          }))
        };
        let Ck = 0;
        const Ek = () => {
          lU -= Ck, Ck = 0, ck && clearTimeout(ck.timeout)
        };
        try {
          const Rk = IY({
              method: (null == kk ? void 0 : kk.method) || "GET",
              headers: Tk,
              referrerPolicy: "strict-origin",
              body: Qk,
              signal: null == ck ? void 0 : ck.signal
            }, kk.fetchOptions),
            rk = null != wk ? wk : nj(Qk) ? 0 : void 0;
          Rk.keepalive = "POST" === Rk.method && !kk._keepaliveDisabled && !1 !== Rk.keepalive && Rk.body === Qk && !nj(rk) && rk >= 0 && 52428.8 > lU + rk, Rk.keepalive && (Ck = rk, lU += Ck), jj(jk, Rk).then((Rk => Rk.text().then((jk => {
            var rk;
            if (Uk) return;
            const Yk = {
              statusCode: Rk.status,
              text: jk
            };
            if (200 === Rk.status) try {
              Yk.json = JSON.parse(jk)
            } catch (kk) {
              Nw.error(kk)
            }
            Uk = !0, Ek(), null === (rk = kk.callback) || void 0 === rk || rk.call(kk, Yk, ZU((() => Rk.headers.get("Retry-After"))))
          })))).catch((kk => {
            Ek(), Ak(kk)
          })).finally(Ek)
        } catch (kk) {
          Ek(), Ak(kk)
        }
      },
      XU = kk => {
        try {
          var Rk;
          const {
            url: jk,
            encodedBody: rk
          } = aU(kk), {
            contentType: Yk,
            body: Qk,
            estimatedSize: wk
          } = null != rk ? rk : {};
          if (!Qk) return;
          const Tk = Qk instanceof Blob ? Qk : new Blob([Qk], {
            type: Yk
          });
          if (MR.sendBeacon(jk, Tk)) return;
          const ck = dj(kk.data) ? kk.data : null === (Rk = kk.data) || void 0 === Rk ? void 0 : Rk.batch;
          if (dj(ck) && ck.length > 1 && (null != wk ? wk : 0) > 16384) {
            const Rk = Math.ceil(ck.length / 2),
              jk = Rk => dj(kk.data) ? Rk : IY(IY({}, kk.data), {}, {
                batch: Rk
              });
            return XU(IY(IY({}, kk), {}, {
              data: jk(ck.slice(0, Rk))
            })), void XU(IY(IY({}, kk), {}, {
              data: jk(ck.slice(Rk))
            }))
          }
          Nw.warn(`Beacon of ~${null!=wk?wk:0} bytes was rejected by the browser, falling back to ${jj?"fetch":"XHR"}`), jj ? tU(IY(IY({}, kk), {}, {
            _keepaliveDisabled: !0
          })) : oU(kk)
        } catch (kk) {
          Nw.warn("Beacon send failed", kk)
        }
      },
      xU = (kk, Rk, jk, rk) => {
        const Yk = "query" === rk ? "POST" === Rk ? "sent_at" : "_" : void 0;
        return nU(jk === by.GZipJS ? qU(kk, "compression") : kk, IY(IY({}, Yk ? {
          [Yk]: Date.now().toString()
        } : {}), jk === by.GZipJS ? {} : {
          compression: jk
        }))
      },
      JU = (() => {
        const kk = [];
        return jj && kk.push({
          transport: "fetch",
          method: tU
        }), rj && kk.push({
          transport: "XHR",
          method: oU
        }), (null == MR ? void 0 : MR.sendBeacon) && kk.push({
          transport: "sendBeacon",
          method: XU
        }), kk
      })();
    let NU = !BU && -1 === (null == wj ? void 0 : wj.indexOf("MSIE")) && -1 === (null == wj ? void 0 : wj.indexOf("Mozilla"));

    function vU(kk, Rk, jk) {
      var rk, Yk, Qk;
      jk && (Rk = IY(IY({}, Rk), {}, {
        callback: kk => jk(kk)
      })), kk.__loaded ? NU ? kk.__request_queue.push(Rk) : kk.rateLimiter.isServerRateLimited(Rk.batchKey) ? Rk.fireCallbackOnDrop && (null === (Yk = Rk.callback) || void 0 === Yk || Yk.call(Rk, {
        statusCode: 429
      })) : (Rk.transport = Rk.transport || kk.config.api_transport, Rk.headers = IY(IY({}, kk.config.request_headers), Rk.headers), Rk.compression = "best-available" === Rk.compression ? null !== (rk = kk.compression) && void 0 !== rk ? rk : Rk.compressionFallback : Rk.compression, (nj(kk.config.disable_beacon) ? kk.config.__preview_disable_beacon : kk.config.disable_beacon) && (Rk.disableTransport = ["sendBeacon"]), Rk.fetchOptions = Rk.fetchOptions || kk.config.fetch_options, ((kk, Rk) => {
        var jk, rk, Yk;
        const Qk = IY(IY({}, kk), {}, {
          callback: null != Rk ? Rk : Rk => {
            var jk;
            return null === (jk = kk.callback) || void 0 === jk ? void 0 : jk.call(kk, Rk)
          }
        });
        Qk.timeout = Qk.timeout || 6e4;
        const wk = null !== (jk = Qk.transport) && void 0 !== jk ? jk : "fetch";
        "sendBeacon" === wk && nj(Qk.compression) && Qk.data && (Qk.compression = by.Base64), "POST" === Qk.method && Qk.data && ("capture-body" === Qk.timestampMode ? Qk.data = (kk => {
          var Rk, jk;
          const rk = (dj(kk) ? kk : [kk]).map((kk => IY(IY({}, kk), kk.timestamp instanceof Date && !isNaN(kk.timestamp.getTime()) ? {
              timestamp: kk.timestamp.toISOString()
            } : {}))),
            Yk = rk[0];
          return {
            api_key: null !== (Rk = null == Yk || null === (jk = Yk.properties) || void 0 === jk ? void 0 : jk.token) && void 0 !== Rk ? Rk : null == Yk ? void 0 : Yk.token,
            batch: rk,
            sent_at: (new Date).toISOString()
          }
        })(Qk.data) : "body" === Qk.timestampMode && (Qk.data = function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).toISOString();
          return dj(kk) ? kk.map((kk => IY(IY({}, kk), {}, {
            sent_at: Rk
          }))) : IY(IY({}, kk), {}, {
            sent_at: Rk
          })
        }(Qk.data))), Qk.url = xU(Qk.url, Qk.method, Qk.compression, Qk.timestampMode);
        const Tk = JU.filter((kk => !Qk.disableTransport || !kk.transport || !Qk.disableTransport.includes(kk.transport))),
          ck = null !== (rk = null === (Yk = function(kk, Rk) {
            for (let jk = 0; kk.length > jk; jk++)
              if (Rk(kk[jk])) return kk[jk]
          }(Tk, (kk => kk.transport === wk))) || void 0 === Yk ? void 0 : Yk.method) && void 0 !== rk ? rk : Tk[0].method;
        if (!ck) throw new Error("No available transport method");
        const yk = kk => {
          try {
            ck(kk)
          } catch (kk) {
            var Rk;
            HU(kk) ? Nw.warn(kk) : Nw.error(kk), null === (Rk = Qk.callback) || void 0 === Rk || Rk.call(Qk, {
              statusCode: 0,
              error: kk
            })
          }
        };
        "sendBeacon" !== wk && !Qk.preferSyncCompression && Qk.data && Qk.compression === by.GZipJS && Qj && "undefined" != typeof Promise && !SU ? zU(Qk).then((kk => {
          yk(kk)
        })).catch((Rk => {
          if (dQ(Rk)) return SU = !0, void yk(IY(IY({}, Qk), {}, {
            compression: void 0,
            url: xU(kk.url, kk.method, void 0, kk.timestampMode)
          }));
          (kk => {
            if (!kk || "object" != typeof kk) return !1;
            const Rk = "name" in kk ? String(kk.name) : "";
            return dQ(kk) || Rk === bQ
          })(Rk) && (SU = !0), yk(Qk)
        })) : yk(Qk)
      })(Rk, ((rk, Yk) => {
        var Qk, wk, Tk;
        kk.rateLimiter.checkForLimiting(rk), 400 > rk.statusCode || null === (Qk = (wk = kk.config).on_request_error) || void 0 === Qk || Qk.call(wk, rk), jk ? jk(rk, Yk) : null === (Tk = Rk.callback) || void 0 === Tk || Tk.call(Rk, rk)
      }))) : Rk.fireCallbackOnDrop && (null === (Qk = Rk.callback) || void 0 === Qk || Qk.call(Rk, {
        statusCode: 0
      }))
    }
    var fU = class {
      constructor(kk, Rk) {
        this._isPaused = !0, this._queue = [], this._flushTimeoutMs = gj((null == Rk ? void 0 : Rk.flush_interval_ms) || 3e3, 250, 5e3, Nw.createLogger("flush interval"), 3e3), this._sendRequest = kk
      }
      enqueue(kk) {
        this._queue.push(kk), this._flushTimeout || this._setFlushTimeout()
      }
      unload() {
        this._clearFlushTimeout();
        const kk = this._queue.length > 0 ? this._formatQueue() : {},
          Rk = Object.values(kk);
        [...Rk.filter((kk => 0 === kk.url.indexOf("/e"))), ...Rk.filter((kk => 0 !== kk.url.indexOf("/e")))].map((kk => {
          this._sendRequestSafely(IY(IY({}, kk), {}, {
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
          for (const Rk in kk) this._sendRequestSafely(kk[Rk])
        }
      }
      _sendRequestSafely(kk, Rk) {
        try {
          this._sendRequest(kk, Rk)
        } catch (kk) {
          Nw.error(kk)
        }
      }
      _clearFlushTimeout() {
        clearTimeout(this._flushTimeout), this._flushTimeout = void 0
      }
      _formatQueue() {
        const kk = {},
          Rk = {};
        iw(this._queue, (jk => {
          var rk;
          const Yk = jk,
            Qk = ((Yk ? Yk.batchKey : null) || Yk.url) + (Yk.batchGroup ? `:${Yk.batchGroup}` : "");
          nj(kk[Qk]) && (kk[Qk] = IY(IY({}, Yk), {}, {
            data: [],
            callback: void 0,
            fireCallbackOnDrop: void 0
          }), Rk[Qk] = []), null === (rk = kk[Qk].data) || void 0 === rk || rk.push(Yk.data), Yk.callback && Rk[Qk].push(Yk.callback)
        }));
        for (const jk in Rk) {
          const rk = Rk[jk];
          rk.length && (kk[jk].callback = kk => {
            for (const Rk of rk) Rk(kk)
          })
        }
        return this._queue = [], kk
      }
    };
    const iU = ["retriesPerformedSoFar"];
    var VU = class {
        constructor(kk) {
          this._instance = kk, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
        }
        resume() {
          if (!nj(WR) && "onLine" in WR.navigator) {
            if (this._areWeOnline = WR.navigator.onLine, this._onlineListener) return;
            this._onlineListener = () => {
              this._areWeOnline = !0, this._flush()
            }, this._offlineListener = () => {
              this._areWeOnline = !1
            }, ew(WR, "online", this._onlineListener), ew(WR, "offline", this._offlineListener)
          }
        }
        get length() {
          return this._queue.length
        }
        retriableRequest(kk, Rk) {
          let {
            retriesPerformedSoFar: jk
          } = kk, rk = aQ(kk, iU);
          Hj(jk) && (rk.url = nU(rk.url, {
            retry_count: jk
          })), vU(this._instance, Rk ? IY(IY({}, rk), {}, {
            transport: Rk
          }) : rk, ((kk, Rk) => {
            var Yk;
            if (200 !== kk.statusCode && (400 > kk.statusCode || kk.statusCode >= 500)) {
              if ((0 === kk.statusCode ? 3 : 10) > (null != jk ? jk : 0)) return void this._enqueue(IY({
                retriesPerformedSoFar: jk
              }, rk), Rk);
              0 === kk.statusCode && Nw.warn(`Request failed before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped retrying after ${null!=jk?jk:0} retries.`)
            }
            null === (Yk = rk.callback) || void 0 === Yk || Yk.call(rk, kk)
          }))
        }
        _enqueue(kk, Rk) {
          const jk = kk.retriesPerformedSoFar || 0;
          kk.retriesPerformedSoFar = jk + 1;
          const rk = Math.max(function(kk) {
              const Rk = 3e3 * Math.pow(2, kk),
                jk = Rk / 2,
                rk = Math.min(18e5, Rk),
                Yk = (Math.random() - .5) * (rk - jk);
              return Math.ceil(rk + Yk)
            }(jk), null != Rk ? Rk : 0),
            Yk = Date.now() + rk;
          this._queue.push({
            retryAt: Yk,
            requestOptions: kk
          });
          let Qk = `Enqueued failed request for retry in ${rk}`;
          navigator.onLine || (Qk += " (Browser is offline)"), Nw.warn(Qk), this._isPolling || (this._isPolling = !0, this._poll())
        }
        _poll() {
          if (this._poller && clearTimeout(this._poller), 0 === this._queue.length) return this._isPolling = !1, void(this._poller = void 0);
          this._poller = setTimeout((() => {
            this._areWeOnline && this._queue.length > 0 && this._flush(), this._poll()
          }), this._pollIntervalMs)
        }
        _flush() {
          const kk = Date.now(),
            Rk = [],
            jk = this._queue.filter((jk => kk > jk.retryAt || (Rk.push(jk), !1)));
          if (this._queue = Rk, jk.length > 0)
            for (const {
                requestOptions: rk
              }
              of jk) this.retriableRequest(rk)
        }
        unload() {
          this._poller && (clearTimeout(this._poller), this._poller = void 0), this._isPolling = !1, nj(WR) || (this._onlineListener && (WR.removeEventListener("online", this._onlineListener), this._onlineListener = void 0), this._offlineListener && (WR.removeEventListener("offline", this._offlineListener), this._offlineListener = void 0));
          for (const {
              requestOptions: kk
            }
            of this._queue) try {
            this._instance._send_request(IY(IY({}, kk), {}, {
              callback: dj(kk.data) ? void 0 : kk.callback,
              transport: "sendBeacon"
            }))
          } catch (rk) {
            Nw.error(rk)
          }
          this._queue = []
        }
      },
      sU = class {
        constructor(kk) {
          this._instance = kk, this._updateScrollData = () => {
            var kk, Rk, jk, rk;
            this._context || (this._context = {});
            const Yk = this.scrollElement(),
              Qk = this.scrollY(),
              wk = Yk ? Math.max(0, Yk.scrollHeight - Yk.clientHeight) : 0,
              Tk = Qk + ((null == Yk ? void 0 : Yk.clientHeight) || 0),
              ck = (null == Yk ? void 0 : Yk.scrollHeight) || 0;
            this._context.lastScrollY = Math.ceil(Qk), this._context.maxScrollY = Math.max(Qk, null !== (kk = this._context.maxScrollY) && void 0 !== kk ? kk : 0), this._context.maxScrollHeight = Math.max(wk, null !== (Rk = this._context.maxScrollHeight) && void 0 !== Rk ? Rk : 0), this._context.lastContentY = Tk, this._context.maxContentY = Math.max(Tk, null !== (jk = this._context.maxContentY) && void 0 !== jk ? jk : 0), this._context.maxContentHeight = Math.max(ck, null !== (rk = this._context.maxContentHeight) && void 0 !== rk ? rk : 0)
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
          ew(WR, "scroll", this._updateScrollData, {
            capture: !0
          }), ew(WR, "scrollend", this._updateScrollData, {
            capture: !0
          }), ew(WR, "resize", this._updateScrollData)
        }
        scrollElement() {
          var kk;
          if (!this._scrollRoot) return null == WR || null === (kk = WR.document) || void 0 === kk ? void 0 : kk.documentElement;
          {
            const kk = dj(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
            for (const jk of kk) {
              var Rk;
              const kk = null == WR || null === (Rk = WR.document) || void 0 === Rk ? void 0 : Rk.querySelector(jk);
              if (kk) return kk
            }
          }
        }
        _scrollPosition(kk) {
          var Rk, jk;
          const rk = "y" === kk ? "scrollTop" : "scrollLeft";
          if (this._scrollRoot) {
            const kk = this.scrollElement();
            return kk && kk[rk] || 0
          }
          return WR ? "y" === kk ? WR.scrollY || WR.pageYOffset || (null === (Rk = WR.document) || void 0 === Rk || null === (Rk = Rk.documentElement) || void 0 === Rk ? void 0 : Rk.scrollTop) || 0 : WR.scrollX || WR.pageXOffset || (null === (jk = WR.document) || void 0 === jk || null === (jk = jk.documentElement) || void 0 === jk ? void 0 : jk.scrollLeft) || 0 : 0
        }
        scrollY() {
          return this._scrollPosition("y")
        }
        scrollX() {
          return this._scrollPosition("x")
        }
      };
    const uU = kk => Ry(null == kk ? void 0 : kk.config.mask_personal_data_properties, null == kk ? void 0 : kk.config.custom_personal_data_properties, null == kk ? void 0 : kk.config.disable_capture_url_hashes);
    var PU = class {
        constructor(kk, Rk, jk, rk) {
          this._onSessionIdCallback = kk => {
            const Rk = this._getStored();
            if (Rk && Rk.sessionId === kk) return;
            const jk = {
              sessionId: kk,
              props: this._sessionSourceParamGenerator(this._instance)
            };
            this._persistence.register({
              [dR]: jk
            })
          }, this._instance = kk, this._sessionIdManager = Rk, this._persistence = jk, this._sessionSourceParamGenerator = rk || uU, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
        }
        _getStored() {
          return this._persistence.props[dR]
        }
        getSetOnceProps() {
          var kk;
          const Rk = null === (kk = this._getStored()) || void 0 === kk ? void 0 : kk.props;
          return Rk ? "r" in Rk ? jy(Rk, this._instance.config.disable_capture_url_hashes) : {
            $referring_domain: Rk.referringDomain,
            $pathname: Rk.initialPathName,
            utm_source: Rk.utm_source,
            utm_campaign: Rk.utm_campaign,
            utm_medium: Rk.utm_medium,
            utm_content: Rk.utm_content,
            utm_term: Rk.utm_term
          } : {}
        }
        getSessionProps() {
          const kk = {};
          return iw(Pw(this.getSetOnceProps()), ((Rk, jk) => {
            "$current_url" === jk && (jk = "url"), kk[`$session_entry_${Lj(jk)}`] = Rk
          })), kk
        }
      },
      mU = class {
        on(kk, Rk) {
          return this._events[kk] || (this._events[kk] = []), this._events[kk].push(Rk), () => {
            this._events[kk] = this._events[kk].filter((kk => kk !== Rk))
          }
        }
        emit(kk, Rk) {
          for (const jk of this._events[kk] || []) jk(Rk);
          for (const jk of this._events["*"] || []) jk(kk, Rk)
        }
        constructor() {
          this._events = {}
        }
      };
    const hU = vw("[SessionId]"),
      gU = 864e5;
    var eU = class {
      on(kk, Rk) {
        return this._eventEmitter.on(kk, Rk)
      }
      constructor(kk, Rk, jk) {
        var rk;
        if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new mU, this._sessionHasBeenIdleTooLong = (kk, Rk) => !(!Hj(kk) || !Hj(Rk)) && Math.abs(kk - Rk) > this.sessionTimeoutMs, !kk.persistence) throw new Error("SessionIdManager requires a PostHogPersistence instance");
        if ("always" === kk.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
        this._config = kk.config, this._persistence = kk.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = Rk || YT, this._windowIdGenerator = jk || YT;
        const Yk = this._config.persistence_name || this._config.token;
        if (this._sessionTimeoutMs = 1e3 * gj(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, hU.createLogger("session_idle_timeout_seconds"), 1800), kk.register({
            $configured_session_timeout_ms: this._sessionTimeoutMs
          }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Yk + "_window_id", this._primary_window_exists_storage_key = "ph_" + Yk + "_primary_window_exists", this._canUseSessionStorage()) {
          const kk = KT._parse(this._window_id_storage_key),
            Rk = KT._parse(this._primary_window_exists_storage_key);
          kk && !Rk ? this._windowId = kk : KT._remove(this._window_id_storage_key), KT._set(this._primary_window_exists_storage_key, !0)
        }(null === (rk = this._config.bootstrap) || void 0 === rk ? void 0 : rk.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
      }
      get sessionTimeoutMs() {
        return this._sessionTimeoutMs
      }
      onSessionId(kk) {
        return nj(this._sessionIdChangedHandlers) && (this._sessionIdChangedHandlers = []), this._sessionIdChangedHandlers.push(kk), this._sessionId && kk(this._sessionId, this._windowId), () => {
          this._sessionIdChangedHandlers = this._sessionIdChangedHandlers.filter((Rk => Rk !== kk))
        }
      }
      _canUseSessionStorage() {
        return "memory" !== this._config.persistence && !this._persistence._disabled && KT._is_supported()
      }
      _setWindowId(kk) {
        kk !== this._windowId && (this._windowId = kk, this._canUseSessionStorage() && KT._set(this._window_id_storage_key, kk))
      }
      _getWindowId() {
        return this._windowId ? this._windowId : this._canUseSessionStorage() ? KT._parse(this._window_id_storage_key) : null
      }
      _isActivityChangeBelowGranularity(kk) {
        const Rk = this._lastPersistedActivityTimestamp;
        return !pj(Rk) && !pj(kk) && 5e3 > Math.abs(kk - Rk)
      }
      _setSessionId(kk, Rk, jk) {
        const rk = Rk !== this._sessionActivityTimestamp,
          Yk = !(kk !== this._sessionId || jk !== this._sessionStartTimestamp);
        this._sessionStartTimestamp = jk, this._sessionActivityTimestamp = Rk, this._sessionId = kk, Yk && !rk || Yk && this._isActivityChangeBelowGranularity(Rk) || (this._lastPersistedActivityTimestamp = Rk, this._persistence.register({
          [Mk]: [Rk, kk, jk]
        }))
      }
      _useCrossTabRefreshHardening() {
        var kk;
        const Rk = null === (kk = this._config) || void 0 === kk ? void 0 : kk.persistence_save_debounce_ms;
        return Hj(Rk) && Rk > 0
      }
      _refreshSessionIdFromStorage() {
        this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Mk) : (this._persistence.flush(), this._persistence.load())
      }
      _flushPendingActivityTimestamp() {
        var kk;
        if (pj(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
        this._refreshSessionIdFromStorage();
        const [, Rk, jk] = this._getSessionId();
        Rk === this._sessionId && jk === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
          [Mk]: [this._sessionActivityTimestamp, null !== (kk = this._sessionId) && void 0 !== kk ? kk : null, this._sessionStartTimestamp]
        }), this._persistence.flush())
      }
      _freshestActivityTimestamp() {
        const [kk] = this._getSessionId(), Rk = Hj(kk) ? kk : 0, jk = Hj(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
        return Math.max(Rk, jk)
      }
      _isSessionIdleAfterCrossTabRefresh(kk) {
        return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(kk, this._freshestActivityTimestamp())
      }
      _getSessionId() {
        const kk = this._persistence.props[Mk];
        return dj(kk) && 2 === kk.length && kk.push(kk[0]), kk || [0, null, 0]
      }
      resetSessionId() {
        this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
      }
      setBootstrapSessionId(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const jk = function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
          try {
            const jk = (kk => {
              const Rk = kk.replace(/-/g, "");
              if (32 !== Rk.length) throw new Error("Not a valid UUID");
              if ("7" !== Rk[12]) throw new Error("Not a UUIDv7");
              return parseInt(Rk.substring(0, 12), 16)
            })(kk);
            return jk > Rk + 6e4 ? void hU.error("Bootstrap sessionID cannot be in the future") : jk
          } catch (kk) {
            return void hU.error("Invalid sessionID in bootstrap", kk)
          }
        }(kk);
        return !nj(jk) && (Rk ? this._pendingBootstrapSession = {
          sessionId: kk,
          sessionStartTimestamp: jk
        } : this._setSessionId(kk, (new Date).getTime(), jk), !0)
      }
      destroy() {
        this._destroyed = !0, this._flushPendingActivityTimestamp(), clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._beforeUnloadListener && WR && (WR.removeEventListener(PR, this._beforeUnloadListener, {
          capture: !1
        }), this._beforeUnloadListener = void 0), this._sessionIdChangedHandlers = []
      }
      _listenToReloadWindow() {
        this._beforeUnloadListener = () => {
          this._flushPendingActivityTimestamp(), this._canUseSessionStorage() && KT._remove(this._primary_window_exists_storage_key)
        }, ew(WR, PR, this._beforeUnloadListener, {
          capture: !1
        })
      }
      checkAndGetSessionAndWindowId() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
        const rk = Rk || (new Date).getTime(),
          Yk = this._sessionId;
        if (jk) this._lastCookieSyncTimestamp = rk;
        else if (pj(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > rk || rk - this._lastCookieSyncTimestamp >= 1e3) {
          var Qk, wk;
          null === (Qk = (wk = this._persistence).syncCookieProperties) || void 0 === Qk || Qk.call(wk), this._lastCookieSyncTimestamp = rk
        }
        let [, Tk, ck] = this._getSessionId();
        const yk = !nj(Yk) && Tk !== Yk,
          Uk = this._freshestActivityTimestamp();
        let Ak = this._getWindowId();
        const Ck = this._pendingBootstrapSession,
          Ek = !!Ck && (Ck.sessionStartTimestamp > rk + 6e4 || rk - Ck.sessionStartTimestamp > gU),
          Gk = Ck ? Ek : Hj(ck) && Math.abs(rk - ck) > gU;
        let Lk = !1,
          Dk = yk,
          bk = !Tk || !!Ck;
        const Bk = Tk;
        let Ik = !bk && !kk && this._sessionHasBeenIdleTooLong(rk, Uk);
        if (Ik && (Ik = this._isSessionIdleAfterCrossTabRefresh(rk), Ik || hU.info("cross-tab refresh kept the session alive", {
            sessionId: Tk
          }), [, Tk, ck] = this._getSessionId(), Ik || (bk = !Tk || !!Ck)), bk || Ik || Gk) {
          Dk = !1;
          const kk = Ck && !Ek;
          Tk = kk ? Ck.sessionId : this._sessionIdGenerator(), Ak = this._windowIdGenerator(), hU.info("new session ID assigned", {
            sessionId: Tk,
            windowId: Ak,
            bootstrapped: !!kk,
            changeReason: {
              noSessionId: bk,
              activityTimeout: Ik,
              sessionPastMaximumLength: Gk
            }
          }), ck = kk ? Ck.sessionStartTimestamp : rk, this._pendingBootstrapSession = void 0, Lk = !0
        } else Ak || (Ak = this._windowIdGenerator(), Lk = !0), Dk = Dk || Tk !== Bk, Dk && (hU.info("adopted cross-tab session id", {
          sessionId: Tk,
          windowId: Ak
        }), Lk = !0);
        const dk = Hj(Uk) && kk && !Gk ? Uk : rk,
          lk = Hj(ck) ? ck : (new Date).getTime();
        this._setWindowId(Ak), this._setSessionId(Tk, dk, lk), kk || this._resetIdleTimer();
        const Sk = {
          noSessionId: bk,
          activityTimeout: Ik,
          sessionPastMaximumLength: Gk,
          crossTabAdoption: Dk
        };
        return Lk && this._sessionIdChangedHandlers.forEach((kk => kk(Tk, Ak, Sk))), {
          sessionId: Tk,
          windowId: Ak,
          sessionStartTimestamp: lk,
          changeReason: Lk ? Sk : void 0,
          lastActivityTimestamp: Uk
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
    const WU = function(kk, Rk) {
      if (!kk) return !1;
      const jk = kk.userAgent;
      if (jk && hj(jk, Rk)) return !0;
      try {
        const jk = null == kk ? void 0 : kk.userAgentData;
        if ((null == jk ? void 0 : jk.brands) && jk.brands.some((kk => hj(null == kk ? void 0 : kk.brand, Rk)))) return !0
      } catch (kk) {}
      return !!kk.webdriver
    };

    function OU() {
      return (OU = uj((function*() {
        const kk = null == MR ? void 0 : MR.userAgentData;
        if (null == kk ? void 0 : kk.getHighEntropyValues) try {
          const Rk = yield kk.getHighEntropyValues(["model"]), jk = null == Rk ? void 0 : Rk.model;
          return Kj(jk) && jk.length > 0 ? jk : void 0
        } catch (kk) {
          return void Nw.info("Unable to resolve $device_model from userAgentData.getHighEntropyValues", kk)
        }
      }))).apply(this, arguments)
    }

    function MU(kk, Rk) {
      let jk = `$survey_${Rk}/${kk.id}`;
      return kk.current_iteration && kk.current_iteration > 0 && (jk = `$survey_${Rk}/${kk.id}/${kk.current_iteration}`), jk
    }

    function kA(kk) {
      var Rk;
      return !!(null === (Rk = kk.conditions) || void 0 === Rk || null === (Rk = Rk.events) || void 0 === Rk || null === (Rk = Rk.values) || void 0 === Rk ? void 0 : Rk.length)
    }
    const RA = (kk, Rk) => {
        if (!(kk => {
            try {
              new RegExp(kk)
            } catch (kk) {
              return !1
            }
            return !0
          })(Rk)) return !1;
        try {
          return new RegExp(Rk).test(kk)
        } catch (kk) {
          return !1
        }
      },
      jA = kk => kk.toLowerCase(),
      rA = {
        exact: (kk, Rk) => Rk.some((Rk => kk.some((kk => Rk === kk)))),
        is_not: (kk, Rk) => Rk.every((Rk => kk.every((kk => Rk !== kk)))),
        regex: (kk, Rk) => Rk.some((Rk => kk.some((kk => RA(Rk, kk))))),
        not_regex: (kk, Rk) => Rk.every((Rk => kk.every((kk => !RA(Rk, kk))))),
        icontains: (kk, Rk) => Rk.map(jA).some((Rk => kk.map(jA).some((kk => Rk.includes(kk))))),
        not_icontains: (kk, Rk) => Rk.map(jA).every((Rk => kk.map(jA).every((kk => !Rk.includes(kk))))),
        gt: (kk, Rk) => Rk.some((Rk => {
          const jk = parseFloat(Rk);
          return !isNaN(jk) && kk.some((kk => jk > parseFloat(kk)))
        })),
        lt: (kk, Rk) => Rk.some((Rk => {
          const jk = parseFloat(Rk);
          return !isNaN(jk) && kk.some((kk => jk < parseFloat(kk)))
        }))
      };

    function YA(kk, Rk) {
      return !kk || Object.entries(kk).every((kk => {
        let [jk, rk] = kk;
        const Yk = null == Rk ? void 0 : Rk[jk];
        if (null == Yk) return !1;
        const Qk = rA[rk.operator];
        return !!Qk && Qk(rk.values.map(String), [String(Yk)])
      }))
    }

    function QA(kk, Rk, jk) {
      return Nc({
        distinct_id: kk,
        userPropertiesToSet: Rk,
        userPropertiesToSetOnce: jk
      })
    }
    const wA = "custom",
      TA = "i.posthog.com",
      cA = /^\/static\//,
      yA = ["/s/", "/e/", "/i/"];
    var UA = class {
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
        let Rk = null === (kk = this.instance.config.ui_host) || void 0 === kk ? void 0 : kk.replace(/\/$/, "");
        return Rk || (Rk = this.apiHost.replace(`.${TA}`, ".posthog.com")), "https://app.posthog.com" === Rk ? "https://us.posthog.com" : Rk
      }
      get region() {
        return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : wA), this._regionCache[this.apiHost]
      }
      _staticAssetHostOverride(kk) {
        if (!cA.test(kk)) return;
        const Rk = this.instance.config.asset_host;
        return "string" == typeof Rk && Rk.trim().replace(/\/$/, "") || void 0
      }
      _urlKey(kk) {
        const Rk = vc(kk);
        return Rk ? Rk.protocol + "//" + Rk.host + Rk.pathname : void 0
      }
      _prepareEndpoint(kk, Rk, jk) {
        if ("ui" === kk) return jk;
        let rk = jk;
        const Yk = this.instance.config.rewriteRequestPath;
        if (Yk) {
          var Qk;
          const kk = (null === (Qk = vc(jk)) || void 0 === Qk ? void 0 : Qk.href) || jk;
          rk = Yk(new URL(kk)).toString()
        }
        if (Yk && "api" === kk && yA.some((kk => 0 === Rk.indexOf(kk)))) {
          const kk = this._urlKey(rk);
          if (kk) {
            const Rk = this.apiHost;
            let jk = this._ingestionEndpoints;
            (null == jk ? void 0 : jk.apiHost) === Rk && jk.rewriteRequestPath === Yk || (jk = {
              apiHost: Rk,
              rewriteRequestPath: Yk,
              urls: new Set
            }, this._ingestionEndpoints = jk), jk.urls.add(kk)
          }
        }
        return rk
      }
      isIngestionEndpoint(kk) {
        const Rk = this._ingestionEndpoints,
          jk = this._urlKey(kk);
        return (null == Rk ? void 0 : Rk.apiHost) === this.apiHost && Rk.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!jk && Rk.urls.has(jk)
      }
      endpointFor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
        if (Rk && (Rk = "/" === Rk[0] ? Rk : `/${Rk}`), "ui" === kk) return this._prepareEndpoint(kk, Rk, this.uiHost + Rk);
        if ("flags" === kk) return this._prepareEndpoint(kk, Rk, this.flagsApiHost + Rk);
        if ("assets" === kk) {
          const jk = this._staticAssetHostOverride(Rk);
          if (jk) return this._prepareEndpoint(kk, Rk, `${jk}${Rk}`)
        }
        if (this.region === wA) return this._prepareEndpoint(kk, Rk, this.apiHost + Rk);
        const jk = TA + Rk;
        switch (kk) {
          case "assets":
            return this._prepareEndpoint(kk, Rk, `https://${this.region}-assets.${jk}`);
          case "api":
            return this._prepareEndpoint(kk, Rk, `https://${this.region}.${jk}`)
        }
      }
    };
    const AA = vw("[Surveys]"),
      CA = kk => {
        try {
          const Rk = (kk => ((kk, Rk) => `seenSurvey_${function(kk){return kk.current_iteration&&kk.current_iteration>0?`${kk.id}_${kk.current_iteration}`:kk.id}(Rk)}`)(0, kk))(kk);
          if (localStorage.getItem(Rk)) return;
          localStorage.setItem(Rk, "true")
        } catch (kk) {
          AA.error("Failed to persist survey seen state", kk)
        }
      },
      EA = [dy, Sy, ly],
      GA = {
        ignoreConditions: !1,
        ignoreDelay: !1,
        displayType: Fy
      },
      LA = vw("[PostHog ExternalIntegrations]"),
      DA = {
        intercom: "intercom-integration",
        crispChat: "crisp-chat-integration"
      };
    var bA = class {
      constructor(kk) {
        this._instance = kk
      }
      _loadScript(kk, Rk) {
        var jk, rk;
        null === (jk = cj.__PosthogExtensions__) || void 0 === jk || null === (rk = jk.loadExternalDependency) || void 0 === rk || rk.call(jk, this._instance, kk, (kk => {
          if (kk) return LA.error("failed to load script", kk);
          Rk()
        }))
      }
      startIfEnabledOrStop() {
        var kk;
        for (const [Yk, Qk] of Object.entries(null !== (kk = this._instance.config.integrations) && void 0 !== kk ? kk : {})) {
          var Rk, jk, rk;
          Qk && !(null === (Rk = cj.__PosthogExtensions__) || void 0 === Rk || null === (Rk = Rk.integrations) || void 0 === Rk ? void 0 : Rk[Yk]) && this._loadScript(DA[Yk], (() => {
            var kk;
            null === (kk = cj.__PosthogExtensions__) || void 0 === kk || null === (kk = kk.integrations) || void 0 === kk || null === (kk = kk[Yk]) || void 0 === kk || kk.start(this._instance)
          })), !Qk && (null === (jk = cj.__PosthogExtensions__) || void 0 === jk || null === (jk = jk.integrations) || void 0 === jk ? void 0 : jk[Yk]) && (null === (rk = cj.__PosthogExtensions__) || void 0 === rk || null === (rk = rk.integrations) || void 0 === rk || null === (rk = rk[Yk]) || void 0 === rk || rk.stop())
        }
      }
    };
    const BA = "autocapture",
      IA = "featureFlags",
      dA = "logs",
      lA = "surveys";
    var SA = class {
        constructor(kk) {
          this._instance = kk
        }
        initialize() {}
        get(kk) {
          const Rk = this._instance.persistence;
          if ("string" == typeof kk) return null == Rk ? void 0 : Rk.get_property(kk);
          const jk = {};
          for (const rk of kk) {
            const kk = null == Rk ? void 0 : Rk.get_property(rk);
            nj(kk) || (jk[rk] = kk)
          }
          return jk
        }
        set(kk, Rk) {
          var jk;
          null === (jk = this._instance.persistence) || void 0 === jk || jk.register("string" == typeof kk ? {
            [kk]: Rk
          } : kk)
        }
        remove(kk) {
          var Rk;
          null === (Rk = this._instance.persistence) || void 0 === Rk || Rk.unregister(kk)
        }
      },
      qA = class {
        constructor(kk) {
          this.instance = kk, this._logger = Nw, this.kv = new SA(kk), this.onEvent = kk => Zy(this.instance._addCaptureHook(((Rk, jk) => {
            if (jk) try {
              kk({
                event: Rk,
                properties: jk.properties
              })
            } catch (kk) {
              this._logger.error("Browser extension event listener failed", kk)
            }
          }))), this.onRemoteConfig = kk => {
            const Rk = Rk => {
                try {
                  kk(Rk)
                } catch (kk) {
                  this._logger.error("Browser extension remote config listener failed", kk)
                }
              },
              jk = this.instance._internalEventEmitter.on("extensionsRemoteConfig", Rk);
            return this.instance._lastRemoteConfig && Rk(this.instance._lastRemoteConfig), Zy(jk)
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
          const kk = this.instance.get_property(nk);
          return "string" == typeof kk ? kk : void 0
        }
        get library() {
          return {
            name: Qk.LIB_NAME,
            version: Qk.LIB_VERSION
          }
        }
        get initialPersonProperties() {
          var kk, Rk;
          return null !== (kk = null === (Rk = this.instance.persistence) || void 0 === Rk ? void 0 : Rk.get_initial_props()) && void 0 !== kk ? kk : {}
        }
        get groups() {
          return this.instance.getGroups()
        }
        get session() {
          try {
            var kk, Rk, jk, rk, Yk;
            const Qk = null === (kk = this.instance.sessionManager) || void 0 === kk ? void 0 : kk.checkAndGetSessionAndWindowId(!0);
            return {
              sessionId: null !== (Rk = null == Qk ? void 0 : Qk.sessionId) && void 0 !== Rk ? Rk : "",
              windowId: null !== (jk = null == Qk ? void 0 : Qk.windowId) && void 0 !== jk ? jk : "",
              sessionStartTimestamp: null !== (rk = null == Qk ? void 0 : Qk.sessionStartTimestamp) && void 0 !== rk ? rk : 0,
              lastActivityTimestamp: null !== (Yk = null == Qk ? void 0 : Qk.lastActivityTimestamp) && void 0 !== Yk ? Yk : 0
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
          return lj(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
        }
        get projectToken() {
          return this.instance.config.token
        }
        getExtension(kk) {
          let Rk;
          switch (kk) {
            case IA:
            case "featureFlagsCommon":
              Rk = this.instance.featureFlags;
              break;
            case dA:
              Rk = this.instance.logs;
              break;
            case lA:
              Rk = this.instance.surveys;
              break;
            case BA:
              Rk = this.instance.autocapture
          }
          return Rk
        }
        capture(kk, Rk, jk) {
          jk ? this.instance.capture(kk, Rk, {
            timestamp: jk.timestamp,
            uuid: jk.uuid,
            $set: jk.set,
            $set_once: jk.setOnce
          }) : this.instance.capture(kk, Rk)
        }
        registerDynamicEventProperties(kk) {
          return Zy(this.instance._registerExtensionEventProperties(kk))
        }
        sendRequest(kk) {
          var Rk = this;
          return uj((function*(kk) {
            let jk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            var rk;
            const Yk = null !== (rk = jk.target) && void 0 !== rk ? rk : "api",
              Qk = Rk.instance.requestRouter.endpointFor(Yk, kk),
              wk = "api" === Yk && "/i/v1/logs" === kk,
              Tk = {
                method: jk.method,
                url: jk.query ? nU(Qk, jk.query) : Qk,
                data: jk.body,
                headers: jk.headers,
                timeout: jk.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: jk.transport,
                compression: jk.compression,
                compressionFallback: "flags" === jk.target && "best-available" === jk.compression ? Uj.Base64 : void 0,
                timestampMode: jk.sentAt
              };
            return wk && (Tk.batchKey = "logs"), "sendBeacon" === jk.transport ? (Rk.instance._send_request(Tk), {
              statusCode: 202
            }) : new Promise((kk => {
              Tk.callback = kk, Rk.instance._send_request(Tk)
            }))
          })).apply(this, arguments)
        }
      };
    const nA = {};
    let KA = 0;
    const aA = () => {},
      pA = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
      zA = "Surveys module not available",
      FA = "sanitize_properties is deprecated. Use before_send instead",
      HA = "Invalid value for property_denylist config: ",
      ZA = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length", "$sdk_debug_replay_flushed_size"],
      oA = ["$feature_flag_called", "$$heatmap", "$snapshot"],
      tA = kk => "$" === kk.charAt(0) && !Ej(oA, kk),
      XA = /^[A-Za-z0-9_-]{1,400}$/,
      xA = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
      JA = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
      NA = ["token", "distinct_id", pR],
      vA = "posthog",
      fA = kk => {
        const Rk = {};
        return kk && "unset" !== kk ? ("2025-11-30" > kk || (Rk.strictMinimumDuration = !0), "2026-05-30" > kk || (Rk.canvasCapture = {
          resolutionScale: .6
        }), "2026-06-25" > kk || (Rk.streamNetworkBody = !0), "2026-08-30" > kk || (Rk.captureJsonLd = !0), Rk) : Rk
      },
      iA = kk => {
        var Rk;
        return IY({
          api_host: "https://us.i.posthog.com",
          flags_api_host: null,
          ui_host: null,
          asset_host: null,
          token: "",
          autocapture: !0,
          cross_subdomain_cookie: gw(null == kj ? void 0 : kj.location),
          persistence: "localStorage+cookie",
          persistence_name: "",
          cookie_persisted_properties: [],
          loaded: aA,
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
          debug: Rj && Kj(null == Rj ? void 0 : Rj.search) && -1 !== Rj.search.indexOf("__posthog_debug=true") || !1,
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
          secure_cookie: "https:" === (null == WR || null === (Rk = WR.location) || void 0 === Rk ? void 0 : Rk.protocol),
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
            Nw.error("Bad HTTP status: " + kk.statusCode + " " + kk.text)
          },
          get_device_id: kk => kk,
          capture_performance: void 0,
          name: "posthog",
          bootstrap: {},
          disable_compression: !1,
          session_idle_timeout_seconds: 1800,
          person_profiles: uR,
          before_send: void 0,
          get_current_url: void 0,
          request_queue_config: {
            flush_interval_ms: 3e3
          },
          error_tracking: {},
          _onCapture: aA
        }, (kk => ({
          rageclick: kk && kk >= "2026-05-30" ? {
            content_ignorelist: mT,
            ignore_text_selection: !0
          } : !kk || "2025-11-30" > kk || {
            content_ignorelist: !0
          },
          capture_pageview: !kk || "2025-05-24" > kk || "history_change",
          session_recording: fA(kk),
          external_scripts_inject_target: kk && kk >= "2026-01-30" ? "head" : "body",
          internal_or_test_user_hostname: kk && kk >= "2026-01-30" ? /^(localhost|127\.0\.0\.1)$/ : void 0,
          persistence_save_debounce_ms: kk && kk >= "2026-05-30" ? 250 : 0,
          split_storage: !(!kk || "2026-05-30" > kk),
          detect_google_search_app: !(!kk || "2026-05-30" > kk),
          disable_capture_url_hashes: !(!kk || "2026-06-25" > kk),
          cookieWinsOnConflict: !(!kk || "unset" === kk || "2026-08-29" > kk)
        }))(kk))
      },
      VA = [
        ["process_person", "person_profiles"],
        ["xhr_headers", "request_headers"],
        ["cookie_name", "persistence_name"],
        ["disable_cookie", "disable_persistence"],
        ["__preview_disable_beacon", "disable_beacon"],
        ["store_google", "save_campaign_params"],
        ["verbose", "debug"],
        ["__preview_cookie_wins_on_conflict", "cookieWinsOnConflict"]
      ],
      sA = kk => {
        const Rk = {};
        for (const [Yk, Qk] of VA) nj(kk[Yk]) || (Rk[Qk] = kk[Yk]);
        const jk = Vw({}, Rk, kk),
          rk = kk.__preview_external_dependency_versioned_paths;
        return nj(rk) || (nj(kk.strict_script_versioning) && (jk.strict_script_versioning = !!rk), Kj(rk) && nj(kk.asset_host) && (jk.asset_host = rk)), dj(kk.property_blacklist) && (nj(kk.property_denylist) ? jk.property_denylist = kk.property_blacklist : dj(kk.property_denylist) ? jk.property_denylist = [...kk.property_blacklist, ...kk.property_denylist] : Nw.error(HA + kk.property_denylist)), jk
      };
    var uA = class {
        constructor() {
          this.__forceAllowLocalhost = !1
        }
        get _forceAllowLocalhost() {
          return this.__forceAllowLocalhost
        }
        set _forceAllowLocalhost(kk) {
          Nw.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = kk
        }
      },
      PA = class kk {
        _removeExtension(kk) {
          if (!kk) return;
          const Rk = this._extensions.indexOf(kk); - 1 !== Rk && this._extensions.splice(Rk, 1)
        }
        _replaceExtension(kk, Rk) {
          var jk;
          return this._removeExtension(kk), this._extensions.push(Rk), null === (jk = Rk.initialize) || void 0 === jk || jk.call(Rk), Rk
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
          let Rk, jk, rk;
          kk ? (Rk = `persistence is set to '${this.config.persistence}'`, jk = "memory" === this.config.persistence ? "on every page load" : "for every new browser tab or window", rk = "Either set persistence to 'localStorage+cookie', keep this persistence and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId.") : (Rk = "persistence is disabled (disable_persistence is true)", jk = "on every page load", rk = "Either set disable_persistence to false, keep persistence disabled and pass a stable ID through bootstrap.distinctID, or enable reuseAnonymousId."), this._hasWarnedAboutVolatileIdentity = !0, console.warn("[PostHog.js]", `${Rk} but no bootstrap.distinctID was provided. PostHog will mint a new distinct ID ${jk}, so calling identify() merges a new ID onto the person each time. A person can then pass the distinct-ID limit and its events stop appearing on person pages and the session tab. ${rk}`)
        }
        _syncCookielessIdentity() {
          const kk = this.persistence;
          if (!kk || this._isConsentTransition) return;
          if (this._inCookielessMode()) return void("on_reject" === this.config.cookieless_mode && "$posthog_cookieless" !== this.get_distinct_id() && (this._sync_opt_out_with_persistence(), this._enterCookielessMode()));
          if ("$posthog_cookieless" !== this.get_distinct_id()) return;
          this._is_persistence_disabled() || kk.load(!0);
          const Rk = this.get_distinct_id();
          if (!Rk || "$posthog_cookieless" === Rk) {
            const Rk = this.config.get_device_id(YT());
            this.register({
              distinct_id: Rk,
              $device_id: Rk
            }), kk.set_property(IR, VR)
          }
          this._sync_opt_out_with_persistence()
        }
        get decideEndpointWasHit() {
          var kk, Rk;
          return null !== (kk = null === (Rk = this.featureFlags) || void 0 === Rk ? void 0 : Rk.hasLoadedFlags) && void 0 !== kk && kk
        }
        get flagsEndpointWasHit() {
          var kk, Rk;
          return null !== (kk = null === (Rk = this.featureFlags) || void 0 === Rk ? void 0 : Rk.hasLoadedFlags) && void 0 !== kk && kk
        }
        constructor() {
          var Rk;
          this._isPageUnloading = !1, this._isShutdown = !1, this.webPerformance = new uA, this._personProcessingSetOncePropertiesSent = !1, this.version = Qk.LIB_VERSION, this._sessionRegisteredPropKeys = new Set, this._sessionRegisteredPropertiesStorageKey = "", this._internalEventEmitter = new mU, this._extensions = [], this._extensionEventPropertyProducers = [], this._replayDebugPropertiesPaused = !1, this._hasStableInitialDistinctId = !1, this._hasWarnedAboutVolatileIdentity = !1, this._isConsentTransition = !1, this._calculate_event_properties = this.calculateEventProperties.bind(this), this.config = iA(), this.SentryIntegration = pc, this.sentryIntegration = kk => function(kk, Rk) {
            const jk = ac(kk, Rk);
            return {
              name: Kc,
              processEvent: kk => jk(kk)
            }
          }(this, kk), this.__request_queue = [], this.__loaded = !1, this.analyticsDefaultEndpoint = "/e/", this._initialPageviewCaptured = !1, this._visibilityStateListener = null, this._initialPersonProfilesConfig = null, this._cachedPersonProperties = null, this.scrollManager = new sU(this), this.pageViewManager = new zc(this), this.rateLimiter = new Jy(this), this.requestRouter = new UA(this), this.consent = new aT(this), this.externalIntegrations = new bA(this);
          const jk = null !== (Rk = kk.__defaultExtensionClasses) && void 0 !== Rk ? Rk : {};
          this.featureFlags = jk.featureFlags && new jk.featureFlags(this), this.toolbar = jk.toolbar && new jk.toolbar(this), this.surveys = jk.surveys && new jk.surveys(this), this.conversations = jk.conversations && new jk.conversations(this), this.logs = jk.logs && new jk.logs(this), this.metrics = jk.metrics && new jk.metrics(this), this.experiments = jk.experiments && new jk.experiments(this), this.exceptions = jk.exceptions && new jk.exceptions(this), this.people = {
            set: (kk, Rk, jk) => {
              const rk = Kj(kk) ? {
                [kk]: Rk
              } : kk;
              this.setPersonProperties(rk), null == jk || jk({})
            },
            set_once: (kk, Rk, jk) => {
              const rk = Kj(kk) ? {
                [kk]: Rk
              } : kk;
              this.setPersonProperties(void 0, rk), null == jk || jk({})
            }
          }, this.on("eventCaptured", (kk => Nw.info(`send "${null==kk?void 0:kk.event}"`, kk)))
        }
        init(Rk, jk, rk) {
          if (rk && rk !== vA) {
            var Yk;
            const Qk = null !== (Yk = nA[rk]) && void 0 !== Yk ? Yk : new kk;
            return Qk._init(Rk, jk, rk), nA[rk] = Qk, nA[vA][rk] = Qk, Qk
          }
          return this._init(Rk, jk, rk)
        }
        _init(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            jk = arguments.length > 2 ? arguments[2] : void 0;
          var rk, Yk, wk;
          const Tk = Kj(kk) ? kk.trim() : "";
          if (!Tk) return Nw.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
          var ck;
          if (this.__loaded) return Tk !== (null === (ck = this.config) || void 0 === ck ? void 0 : ck.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project this instance was initialized with. To capture into a second project, load PostHog once, then initialize a named instance after the SDK has loaded, e.g. posthog.init('${Tk}', { ... }, 'project2')`) : console.warn("[PostHog.js]", "You have already initialized PostHog! Re-initializing is a no-op"), this;
          this.__loaded = !0, this.config = iA(Rk.defaults), Rk.debug = this._checkLocalStorageForDebug(Rk.debug), this._originalUserConfig = Rk, this._triggered_notifs = [], Rk.person_profiles ? this._initialPersonProfilesConfig = Rk.person_profiles : Rk.process_person && (this._initialPersonProfilesConfig = Rk.process_person);
          const yk = iA(Rk.defaults),
            Uk = sA(Rk),
            Ak = Vw({}, yk, Uk, {
              name: jk,
              token: Tk
            });
          Sj(yk.rageclick) && Sj(Uk.rageclick) && (Ak.rageclick = Vw({}, yk.rageclick, Uk.rageclick)), Sj(yk.session_recording) && Sj(Uk.session_recording) && (Ak.session_recording = Vw({}, yk.session_recording, Uk.session_recording)), this.set_config(Ak), this.config.on_xhr_error && Nw.error("on_xhr_error is deprecated. Use on_request_error instead"), this.compression = Rk.disable_compression ? void 0 : by.GZipJS;
          const Ck = this._is_persistence_disabled(),
            Ek = !this._inCookielessMode();
          if (this.persistence = new Dy(this.config, Ck, !0, Ek), this.sessionPersistence = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence ? this.persistence : new Dy(IY(IY({}, this.config), {}, {
              persistence: "sessionStorage"
            }), Ck, !1, Ek), this._sessionRegisteredPropertiesStorageKey = "ph_" + (this.config.persistence_name || this.config.token) + "_session_registered_properties", "memory" !== this.config.persistence && !Ck && KT._is_supported()) {
            const kk = KT._parse(this._sessionRegisteredPropertiesStorageKey);
            dj(kk) && kk.forEach((kk => {
              Kj(kk) && this._sessionRegisteredPropKeys.add(kk)
            }))
          } else KT._remove(this._sessionRegisteredPropertiesStorageKey);
          const Gk = IY({}, this.persistence.props),
            Lk = IY({}, this.sessionPersistence.props);
          this.register({
            $initialization_time: (new Date).toISOString()
          }), this._requestQueue = new fU(((kk, Rk) => this._send_retriable_request(kk, Rk)), this.config.request_queue_config), this._retryQueue = new VU(this), this.__request_queue = [];
          const Dk = this._inCookielessMode();
          Dk || (this.sessionManager = new eU(this), this.sessionPropsManager = new PU(this, this.sessionManager, this.persistence), this.sessionManager.onSessionId(((kk, Rk, jk) => {
            ((null == jk ? void 0 : jk.activityTimeout) || (null == jk ? void 0 : jk.sessionPastMaximumLength) || (null == jk ? void 0 : jk.crossTabAdoption)) && this._clearSessionRegisteredProps()
          }))), this._enrollFeatureFlags(), this.config.__preview_deferred_init_extensions ? (Nw.info("Deferring extension initialization to improve startup performance"), this._extensionInitTimeout = setTimeout((() => {
            this._extensionInitTimeout = void 0, this._initExtensions(Dk)
          }), 0)) : (Nw.info("Initializing extensions synchronously"), this._initExtensions(Dk)), Qk.DEBUG = Qk.DEBUG || this.config.debug, Qk.DEBUG && Nw.info("Starting in debug mode", {
            this: this,
            config: Rk,
            thisC: IY({}, this.config),
            p: Gk,
            s: Lk
          }), this.config.identity_distinct_id && !(null === (rk = Rk.bootstrap) || void 0 === rk ? void 0 : rk.distinctID) && (Rk.bootstrap = IY(IY({}, Rk.bootstrap), {}, {
            distinctID: this.config.identity_distinct_id,
            isIdentifiedID: !0
          }));
          const bk = null === (Yk = Rk.bootstrap) || void 0 === Yk ? void 0 : Yk.distinctID;
          if (this._hasStableInitialDistinctId = !!bk && !aj(bk), null === (wk = Rk.bootstrap) || void 0 === wk ? void 0 : wk.distinctID) {
            const kk = Rk.bootstrap.distinctID,
              jk = this.get_distinct_id(),
              rk = this.persistence.get_property(IR);
            if (Rk.bootstrap.isIdentifiedID && null != jk && jk !== kk && "anonymous" === rk) this.identify(kk);
            else if (Rk.bootstrap.isIdentifiedID && null != jk && jk !== kk && "identified" === rk) Nw.warn("Bootstrap distinctID differs from an already-identified user. The existing identity is preserved. Call reset() before reinitializing if you intend to switch users.");
            else {
              const jk = this.config.get_device_id(YT()),
                rk = Rk.bootstrap.isIdentifiedID ? jk : kk;
              this.persistence.set_property(IR, Rk.bootstrap.isIdentifiedID ? sR : VR), this.register({
                distinct_id: kk,
                $device_id: rk
              })
            }
          }
          if (Dk) this.register_once({
            distinct_id: aR,
            $device_id: null
          }, "");
          else if (!this.get_distinct_id()) {
            const kk = this.config.get_device_id(YT());
            this.register_once({
              distinct_id: kk,
              $device_id: kk
            }, ""), this.persistence.set_property(IR, VR)
          }
          return ew(WR, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
            passive: !1
          }), ew(WR, "pageshow", (() => {
            var kk;
            this._isPageUnloading = !1, this._isShutdown || null === (kk = this._retryQueue) || void 0 === kk || kk.resume()
          })), Rk.segment ? nc(this, (() => this._loaded())) : this._loaded(), lj(this.config._onCapture) && this.config._onCapture !== aA && (Nw.warn("onCapture is deprecated. Please use `before_send` instead"), this.on("eventCaptured", (kk => this.config._onCapture(kk.event, kk)))), this.config.ip && Nw.warn('The `ip` config option has NO EFFECT AT ALL and has been deprecated. Use a custom transformation or "Discard IP data" project setting instead. See https://posthog.com/tutorials/web-redact-properties#hiding-customer-ip-address for more information.'), this.config.disableDeviceModel || function() {
            return OU.apply(this, arguments)
          }().then((kk => {
            kk && this.register({
              [Kk]: kk
            })
          })).catch(aA), this
        }
        _isSharedExtension(kk) {
          const Rk = kk;
          return Kj(Rk.name) && lj(Rk.setup)
        }
        _enrollExtension(kk, Rk) {
          var jk = this;
          this._isSharedExtension(kk) ? Rk.push(uj((function*() {
            try {
              yield kk.setup(jk._getBrowserClientAdapter())
            } catch (jk) {
              Nw.error(`Failed to set up extension "${kk.name}"`, jk);
              try {
                var Rk;
                yield null === (Rk = kk.dispose) || void 0 === Rk ? void 0 : Rk.call(kk)
              } catch (Rk) {
                Nw.error(`Failed to dispose extension "${kk.name}"`, Rk)
              }
            }
          }))) : this._extensions.push(kk)
        }
        _enrollFeatureFlags() {
          var Rk, jk, rk, Yk = this;
          const Qk = null !== (Rk = null === (jk = this.config.__extensionClasses) || void 0 === jk ? void 0 : jk.featureFlags) && void 0 !== Rk ? Rk : null === (rk = kk.__defaultExtensionClasses) || void 0 === rk ? void 0 : rk.featureFlags;
          var wk, Tk, ck;
          if (Qk)
            if (this.featureFlags && this.featureFlags instanceof Qk || (null === (wk = this._featureFlagsReloadingUnsubscribe) || void 0 === wk || wk.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Qk(this)), lj(this.featureFlags.onReloading) && lj(this.featureFlags.setup)) {
              if (!this._featureFlagsReloadingUnsubscribe) {
                this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
                  this._internalEventEmitter.emit("featureFlagsReloading", !0)
                }));
                const kk = this.featureFlags;
                uj((function*() {
                  try {
                    yield kk.setup(Yk._getBrowserClientAdapter())
                  } catch (Rk) {
                    Nw.error("Failed to set up feature flags", Rk);
                    const rk = Yk._featureFlagsReloadingUnsubscribe;
                    Yk._featureFlagsReloadingUnsubscribe = void 0;
                    try {
                      null == rk || rk()
                    } catch (kk) {
                      Nw.error("Failed to unsubscribe feature flag reloading", kk)
                    }
                    try {
                      yield kk.dispose()
                    } catch (kk) {
                      Nw.error("Failed to dispose feature flags", kk)
                    }
                  }
                }))()
              }
            } else null === (Tk = (ck = this.featureFlags).initialize) || void 0 === Tk || Tk.call(ck)
        }
        _initExtensions(Rk) {
          const jk = performance.now(),
            rk = IY(IY({}, kk.__defaultExtensionClasses), this.config.__extensionClasses),
            Yk = [];
          var Qk, wk, Tk, ck, yk, Uk, Ak, Ck;
          rk.exceptions && this._extensions.push(this.exceptions = null !== (Qk = this.exceptions) && void 0 !== Qk ? Qk : new rk.exceptions(this)), rk.historyAutocapture && this._extensions.push(this.historyAutocapture = new rk.historyAutocapture(this)), rk.tracingHeaders && this._extensions.push(this.tracingHeaders = new rk.tracingHeaders(this)), rk.siteApps && this._extensions.push(this.siteApps = new rk.siteApps(this)), rk.sessionRecording && !Rk && this._extensions.push(this.sessionRecording = new rk.sessionRecording(this)), this.config.disable_scroll_properties || Yk.push((() => {
            this.scrollManager.startMeasuringScrollPosition()
          })), rk.autocapture && this._enrollExtension(this.autocapture = new rk.autocapture(this), Yk), rk.surveys && this._enrollExtension(this.surveys = null !== (wk = this.surveys) && void 0 !== wk ? wk : new rk.surveys(this), Yk), rk.logs && this._enrollExtension(this.logs = null !== (Tk = this.logs) && void 0 !== Tk ? Tk : new rk.logs(this), Yk), rk.metrics && this._extensions.push(this.metrics = null !== (ck = this.metrics) && void 0 !== ck ? ck : new rk.metrics(this)), rk.conversations && this._extensions.push(this.conversations = null !== (yk = this.conversations) && void 0 !== yk ? yk : new rk.conversations(this)), rk.productTours && this._extensions.push(this.productTours = new rk.productTours(this)), rk.heatmaps && this._extensions.push(this.heatmaps = new rk.heatmaps(this)), rk.webVitalsAutocapture && this._extensions.push(this.webVitalsAutocapture = new rk.webVitalsAutocapture(this)), rk.exceptionObserver && this._extensions.push(this.exceptionObserver = new rk.exceptionObserver(this)), rk.deadClicksAutocapture && this._extensions.push(this.deadClicksAutocapture = new rk.deadClicksAutocapture(this, lc)), rk.toolbar && this._extensions.push(this.toolbar = null !== (Uk = this.toolbar) && void 0 !== Uk ? Uk : new rk.toolbar(this)), rk.experiments && this._extensions.push(this.experiments = null !== (Ak = this.experiments) && void 0 !== Ak ? Ak : new rk.experiments(this)), rk.webMCP && this._extensions.push(this.webMCP = null !== (Ck = this.webMCP) && void 0 !== Ck ? Ck : new rk.webMCP(this)), this._extensions.forEach((kk => {
            kk.initialize && Yk.push((() => {
              var Rk;
              null === (Rk = kk.initialize) || void 0 === Rk || Rk.call(kk)
            }))
          })), Yk.push((() => {
            if (this._pendingRemoteConfig) {
              const kk = this._pendingRemoteConfig;
              this._pendingRemoteConfig = void 0, this._extensions.forEach((Rk => {
                var jk;
                return null === (jk = Rk.onRemoteConfig) || void 0 === jk ? void 0 : jk.call(Rk, kk)
              }))
            }
          })), this._processInitTaskQueue(Yk, jk)
        }
        _processInitTaskQueue(kk, Rk) {
          for (; kk.length > 0;) {
            if (this.config.__preview_deferred_init_extensions && performance.now() - Rk >= 30 && kk.length > 0) return void(this._extensionInitTimeout = setTimeout((() => {
              this._extensionInitTimeout = void 0, this._processInitTaskQueue(kk, Rk)
            }), 0));
            const jk = kk.shift();
            if (jk) try {
              jk()
            } catch (kk) {
              Nw.error("Error initializing extension:", kk)
            }
          }
          const jk = Math.round(performance.now() - Rk);
          this.register_for_session({
            [zR]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
            [FR]: jk
          }), this.config.__preview_deferred_init_extensions && Nw.info(`PostHog extensions initialized (${jk}ms)`)
        }
        _onRemoteConfig(kk) {
          if (!kj || !kj.body) return Nw.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
            this._onRemoteConfig(kk)
          }), 500);
          if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = kk), this._lastRemoteConfig = kk, this.compression = void 0, kk.ok) {
            var Rk;
            const jk = kk.config;
            jk.supportedCompression && !this.config.disable_compression && (this.compression = Ej(jk.supportedCompression, by.GZipJS) ? by.GZipJS : Ej(jk.supportedCompression, by.Base64) ? by.Base64 : void 0), (null === (Rk = jk.analytics) || void 0 === Rk ? void 0 : Rk.endpoint) && (this.analyticsDefaultEndpoint = jk.analytics.endpoint)
          }
          this.set_config({
            person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : uR
          }), this._internalEventEmitter.emit("extensionsRemoteConfig", kk), this._extensions.forEach((Rk => {
            var jk;
            return null === (jk = Rk.onRemoteConfig) || void 0 === jk ? void 0 : jk.call(Rk, kk)
          }))
        }
        _loaded() {
          try {
            this.config.loaded(this)
          } catch (kk) {
            Nw.critical("`loaded` function failed", kk)
          }
          if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == Rj ? void 0 : Rj.hostname)) {
            const kk = Rj.hostname,
              Rk = this.config.internal_or_test_user_hostname;
            ("string" == typeof Rk ? kk === Rk : Rk.test(kk)) && this.setInternalOrTestUser()
          }
          this.config.capture_pageview && setTimeout((() => {
            (this.consent.isOptedIn() || this._inCookielessMode()) && this._captureInitialPageview()
          }), 1), this._remoteConfigLoader = new vy(this), this._remoteConfigLoader.load()
        }
        _start_queue_if_opted_in() {
          var kk;
          this.is_capturing() && this.config.request_batching && (null === (kk = this._requestQueue) || void 0 === kk || kk.enable())
        }
        _dom_loaded() {
          this.is_capturing() && fw(this.__request_queue, (kk => this._send_retriable_request(kk))), this.__request_queue = [], this._start_queue_if_opted_in()
        }
        _handle_unload() {
          var kk, Rk, jk, rk, Yk, Qk;
          this._isPageUnloading = !0, null === (kk = this.surveys) || void 0 === kk || null === (Rk = kk.handlePageUnload) || void 0 === Rk || Rk.call(kk), null === (jk = this.metrics) || void 0 === jk || jk.flush("sendBeacon"), this.config.request_batching ? (this._shouldCapturePageleave() && this.capture(hR), null === (rk = this.logs) || void 0 === rk || rk.flushLogs("sendBeacon"), null === (Yk = this._requestQueue) || void 0 === Yk || Yk.unload(), null === (Qk = this._retryQueue) || void 0 === Qk || Qk.unload()) : this._shouldCapturePageleave() && this.capture(hR, null, {
            transport: "sendBeacon"
          })
        }
        _send_request(kk) {
          vU(this, kk)
        }
        _send_retriable_request(kk, Rk) {
          this._retryQueue ? this._retryQueue.retriableRequest(kk, Rk) : this._send_request(Rk ? IY(IY({}, kk), {}, {
            transport: Rk
          }) : kk)
        }
        _execute_array(kk) {
          KA++;
          try {
            let Rk;
            const jk = [],
              rk = [],
              Yk = [];
            fw(kk, (kk => {
              if (kk)
                if (Rk = kk[0], dj(Rk)) Yk.push(kk);
                else if (lj(kk)) try {
                kk.call(this)
              } catch (Rk) {
                Nw.error("Error executing queued PostHog call", kk, Rk)
              } else dj(kk) && "alias" === Rk ? jk.push(kk) : dj(kk) && -1 !== Rk.indexOf("capture") && lj(this[Rk]) ? Yk.push(kk) : rk.push(kk)
            }));
            const Qk = function(kk, Rk) {
              fw(kk, (function(kk) {
                try {
                  if (dj(kk[0])) {
                    let jk = Rk;
                    iw(kk, (function(kk) {
                      jk = jk[kk[0]].apply(jk, kk.slice(1))
                    }))
                  } else Rk[kk[0]].apply(Rk, kk.slice(1))
                } catch (Rk) {
                  Nw.error("Error executing queued PostHog call", kk, Rk)
                }
              }))
            };
            Qk(jk, this), Qk(rk, this), Qk(Yk, this)
          } finally {
            KA--
          }
        }
        push(Rk) {
          if (KA > 0 && dj(Rk) && Kj(Rk[0])) {
            const jk = kk.prototype[Rk[0]];
            lj(jk) && jk.apply(this, Rk.slice(1))
          } else this._execute_array([Rk])
        }
        get _facebookClickIdChannel() {
          return {
            property: zk,
            persistenceKey: Fk,
            cookieName: "_fbc",
            pattern: xA,
            register: (kk, Rk) => {
              var jk;
              return null === (jk = this.persistence) || void 0 === jk ? void 0 : jk.register({
                [Fk]: {
                  value: kk,
                  delivered: Rk
                }
              })
            },
            unregister: () => {
              var kk;
              return null === (kk = this.persistence) || void 0 === kk ? void 0 : kk.unregister(Fk)
            }
          }
        }
        get _facebookBrowserIdChannel() {
          return {
            property: Hk,
            persistenceKey: Zk,
            cookieName: "_fbp",
            pattern: JA,
            register: (kk, Rk) => {
              var jk;
              return null === (jk = this.persistence) || void 0 === jk ? void 0 : jk.register({
                [Zk]: {
                  value: kk,
                  delivered: Rk
                }
              })
            },
            unregister: () => {
              var kk;
              return null === (kk = this.persistence) || void 0 === kk ? void 0 : kk.unregister(Zk)
            }
          }
        }
        _getPersistedMetaIdentifier(kk) {
          var Rk;
          const jk = null === (Rk = this.persistence) || void 0 === Rk ? void 0 : Rk.get_property(kk.persistenceKey);
          return Kj(jk) && kk.pattern.test(jk) ? {
            value: jk,
            delivered: !1
          } : Sj(jk) && Kj(jk.value) && kk.pattern.test(jk.value) ? {
            value: jk.value,
            delivered: !0 === jk.delivered
          } : void 0
        }
        _storeMetaIdentifier(kk, Rk, jk) {
          return Rk === (null == jk ? void 0 : jk.value) ? {
            value: Rk,
            pending: !jk.delivered
          } : (kk.register(Rk, !1), {
            value: Rk,
            pending: !0
          })
        }
        _readMetaCookie(kk) {
          if (!this.config.save_campaign_params || this._inCookielessMode()) return;
          const Rk = Ow(kk.cookieName);
          return Kj(Rk) && kk.pattern.test(Rk) ? Rk : void 0
        }
        _updateFacebookClickId(kk, Rk, jk, rk) {
          if (!this.persistence) return;
          const Yk = this._facebookClickIdChannel;
          this.persistence.refreshKey(Yk.persistenceKey);
          const Qk = this._getPersistedMetaIdentifier(Yk);
          if (rk) return void Yk.unregister();
          if (jk) return Kj(Rk) && xA.test(Rk) ? this._storeMetaIdentifier(Yk, Rk, Qk) : void Yk.unregister();
          const wk = Kj(kk) && XA.test(kk) ? kk : void 0,
            Tk = this._readMetaCookie(Yk);
          return Tk && ((kk, Rk, jk) => {
            const rk = kk.split(".");
            if (Rk) return rk[3] === Rk;
            if (!jk) return !0;
            const Yk = jk.value.split(".");
            return rk[3] === Yk[3] || Number(rk[2]) > Number(Yk[2])
          })(Tk, wk, Qk) ? this._storeMetaIdentifier(Yk, Tk, Qk) : wk ? (null == Qk ? void 0 : Qk.value.split(".")[3]) === wk ? {
            value: Qk.value,
            pending: !Qk.delivered
          } : this._storeMetaIdentifier(Yk, `fb.1.${Date.now()}.${wk}`, Qk) : Qk ? {
            value: Qk.value,
            pending: !Qk.delivered
          } : void 0
        }
        _updateFacebookBrowserId(kk, Rk, jk) {
          if (!this.persistence) return;
          const rk = this._facebookBrowserIdChannel;
          this.persistence.refreshKey(rk.persistenceKey);
          const Yk = this._getPersistedMetaIdentifier(rk);
          if (jk) return void rk.unregister();
          if (Rk) return Kj(kk) && JA.test(kk) ? this._storeMetaIdentifier(rk, kk, Yk) : void rk.unregister();
          const Qk = this._readMetaCookie(rk);
          return Qk ? this._storeMetaIdentifier(rk, Qk, Yk) : Yk ? {
            value: Yk.value,
            pending: !Yk.delivered
          } : void 0
        }
        _markMetaIdentifierDelivered(kk, Rk) {
          if (!this.persistence) return;
          this.persistence.refreshKey(kk.persistenceKey);
          const jk = this._getPersistedMetaIdentifier(kk);
          (null == jk ? void 0 : jk.value) !== Rk || jk.delivered || kk.register(Rk, !0)
        }
        capture(kk, Rk, jk) {
          var rk, Yk;
          if (!(this.__loaded && this.persistence && this.sessionPersistence && this._requestQueue)) return void Nw.uninitializedWarning("posthog.capture");
          if (!this.is_capturing()) return;
          if (nj(kk) || !Kj(kk)) return void Nw.error("No event name provided to posthog.capture");
          if (this._syncCookielessIdentity(), "$snapshot" === kk && this._inCookielessMode()) return;
          const Qk = !this.config.opt_out_useragent_filter && this._is_bot();
          if (Qk && !this.config.__preview_capture_bot_pageviews) return;
          const wk = (null == jk ? void 0 : jk.skip_client_rate_limiting) ? void 0 : this.rateLimiter.clientRateLimitContext();
          if (null == wk ? void 0 : wk.isRateLimited) return void Nw.critical("This capture call is ignored due to client rate limiting.");
          let Tk;
          (null == Rk ? void 0 : Rk.$current_url) && !Kj(null == Rk ? void 0 : Rk.$current_url) && (Nw.error("Invalid `$current_url` property provided to `posthog.capture`. Input must be a string. Ignoring provided value."), null == Rk || delete Rk.$current_url), "$exception" !== kk || (null == jk ? void 0 : jk._originatedFromCaptureException) || Nw.warn("Using `posthog.capture('$exception')` is unreliable because it does not attach required metadata. Use `posthog.captureException(error)` instead, which attaches required metadata automatically."), this.sessionPersistence.update_search_keyword(), this.config.save_campaign_params && (Tk = this.sessionPersistence.update_campaign_params()), this.config.save_referrer && this.sessionPersistence.update_referrer_info(), (this.config.save_campaign_params || this.config.save_referrer) && this.persistence.set_initial_person_info();
          const ck = new Date,
            yk = (null == jk ? void 0 : jk.timestamp) || ck,
            Uk = yY(null == jk ? void 0 : jk.uuid, YT);
          let Ak = {
            uuid: Uk,
            event: kk,
            properties: this.calculateEventProperties(kk, Rk || {}, yk, Uk)
          };
          "$pageview" === kk && this.config.__preview_capture_bot_pageviews && Qk && (Ak.event = "$bot_pageview", Ak.properties.$browser_type = "bot"), wk && (Ak.properties.$lib_rate_limit_remaining_tokens = wk.remainingTokens);
          const Ck = "$feature_flag_called" === kk && !1 === Ak.properties.$feature_flag_has_experiment && !0 === this.get_property("$minimal_flag_called_events");
          (null == jk ? void 0 : jk.$set) && !Ck && (Ak.$set = null == jk ? void 0 : jk.$set);
          const Ek = Sj(null == Rk ? void 0 : Rk.$set) ? Rk.$set : void 0,
            Gk = dj(null == Rk ? void 0 : Rk.$unset) ? Rk.$unset : [],
            Lk = (null == jk ? void 0 : jk.$unset) || [],
            Dk = kk => {
              var Rk;
              const rk = !!(null == jk ? void 0 : jk.$set) && kk in jk.$set;
              return {
                hasProvided: rk || !!Ek && kk in Ek,
                provided: rk ? null == jk || null === (Rk = jk.$set) || void 0 === Rk ? void 0 : Rk[kk] : null == Ek ? void 0 : Ek[kk],
                unset: -1 !== Gk.indexOf(kk) || -1 !== Lk.indexOf(kk)
              }
            },
            bk = Dk(zk),
            Bk = Dk(Hk),
            Ik = [{
              channel: this._facebookClickIdChannel,
              hasProvided: bk.hasProvided,
              update: this._updateFacebookClickId(null == Tk ? void 0 : Tk.fbclid, bk.provided, bk.hasProvided, bk.unset)
            }, {
              channel: this._facebookBrowserIdChannel,
              hasProvided: Bk.hasProvided,
              update: this._updateFacebookBrowserId(Bk.provided, Bk.hasProvided, Bk.unset)
            }];
          for (const {
              channel: zk,
              hasProvided: Hk,
              update: Zk
            }
            of Ik) Zk && !0 === Ak.properties.$process_person_profile && Zk.pending && !Hk && !Ck && (Ak.$set = IY({
            [zk.property]: Zk.value
          }, Ak.$set));
          const dk = null == jk ? void 0 : jk.$unset;
          dk && (Ak.$unset = dk);
          const lk = Ck ? void 0 : this._calculate_set_once_properties(null == jk ? void 0 : jk.$set_once, kk !== eR, kk === gR);
          if (lk && (Ak.$set_once = lk), (null == jk ? void 0 : jk._noTruncate) || (Sk = this.config.properties_string_max_length, Ak = function(kk, Rk) {
              const jk = new Set;
              return function kk(rk, Yk) {
                if (rk !== Object(rk)) return Rk ? Rk(rk) : rk;
                if (jk.has(rk)) return;
                let Qk;
                if (jk.add(rk), dj(rk)) Qk = [], fw(rk, (Rk => {
                  Qk.push(kk(Rk))
                }));
                else {
                  const Rk = {};
                  iw(Jj(rk) ? mw(rk) : rk, ((rk, Yk) => {
                    jk.has(rk) || (Rk[Yk] = kk(rk, Yk))
                  })), Qk = Rk
                }
                return Qk
              }(kk)
            }(Ak, (kk => Kj(kk) ? kk.slice(0, Sk) : kk))), Ak.timestamp = yk, nj(null == jk ? void 0 : jk.timestamp) || (Ak.properties.$event_time_override_provided = !0, Ak.properties.$event_time_override_system_time = ck), Ck && (Ak.properties = function(kk) {
              let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
              const jk = {},
                rk = Rk => {
                  void 0 !== kk[Rk] && (jk[Rk] = kk[Rk])
                };
              return DQ.forEach(rk), Rk.forEach(rk), jk
            }(Ak.properties, NA)), kk === ny || kk === Ky) {
            const jk = null == Rk ? void 0 : Rk[ay],
              rk = null == Rk ? void 0 : Rk[py];
            CA({
              id: jk,
              current_iteration: rk
            }), Ak.$set = IY(IY({}, Ak.$set), {}, {
              [MU({
                id: jk,
                current_iteration: rk
              }, kk === Ky ? "responded" : "dismissed")]: !0
            })
          } else kk === qy && (Ak.$set = IY(IY({}, Ak.$set), {}, {
            [zy]: (new Date).toISOString()
          }));
          var Sk;
          if (kk === oy) {
            const kk = null == Rk ? void 0 : Rk[Xy];
            kk && (Ak.$set = IY(IY({}, Ak.$set), {}, {
              [`${ty}/${kk}`]: (new Date).toISOString()
            }))
          }
          const qk = IY(IY({}, Ak.properties.$set), Ak.$set);
          if (qj(qk) || this.setPersonPropertiesForFlags(qk), !zj(this.config.before_send)) {
            const kk = this._runBeforeSend(Ak);
            if (!kk) return;
            Ak = kk, Ak.uuid = yY(Ak.uuid, YT)
          }
          this.sessionRecording && !this._replayDebugPropertiesPaused && tA(kk) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
          const nk = Ik.filter((kk => {
            let {
              channel: Rk,
              update: jk
            } = kk;
            var rk, Yk, Qk;
            const wk = null !== (rk = null === (Yk = Ak.$set) || void 0 === Yk ? void 0 : Yk[Rk.property]) && void 0 !== rk ? rk : Sj(null === (Qk = Ak.properties) || void 0 === Qk ? void 0 : Qk.$set) ? Ak.properties.$set[Rk.property] : void 0;
            return (null == jk ? void 0 : jk.pending) && wk === jk.value
          }));
          this._internalEventEmitter.emit("eventCaptured", Ak);
          const Kk = null !== (rk = null == jk ? void 0 : jk._url) && void 0 !== rk ? rk : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
            ak = "recordings" === (null == jk ? void 0 : jk._batchKey) || /\/s\/(?:\?|$)/.test(Kk),
            pk = IY(IY(IY({
              method: "POST",
              url: Kk,
              data: Ak,
              compression: "best-available",
              preferSyncCompression: null == jk ? void 0 : jk.send_instantly,
              timestampMode: ak ? "body" : "capture-body",
              batchKey: null == jk ? void 0 : jk._batchKey
            }, ak && (null === (Yk = Ak.properties) || void 0 === Yk ? void 0 : Yk.$session_id) ? {
              batchGroup: Ak.properties.$session_id + (Ak.properties.$window_id ? `-${Ak.properties.$window_id}` : "")
            } : {}), (null == jk ? void 0 : jk.transport) ? {
              transport: jk.transport
            } : {}), nk.length ? {
              fireCallbackOnDrop: !0,
              callback: kk => {
                if (kk.statusCode >= 200 && 300 > kk.statusCode)
                  for (const {
                      channel: Rk,
                      update: jk
                    }
                    of nk) this._markMetaIdentifierDelivered(Rk, jk.value)
              }
            } : {});
          if (!this.config.request_batching || jk && !(null == jk ? void 0 : jk._batchKey) || (null == jk ? void 0 : jk.send_instantly)) {
            var Fk;
            let kk;
            !pk.transport && !pk.callback && qj(null !== (Fk = this.config.request_headers) && void 0 !== Fk ? Fk : {}) && this._isPageUnloading && (kk = "sendBeacon"), this._send_retriable_request(pk, kk)
          } else this._requestQueue.enqueue(pk);
          return Ak
        }
        _addCaptureHook(kk) {
          return this.on("eventCaptured", (Rk => kk(Rk.event, Rk)))
        }
        getExtension(kk) {
          var Rk;
          return null === (Rk = this._browserClientAdapter) || void 0 === Rk ? void 0 : Rk.getExtension(kk)
        }
        _getBrowserClientAdapter() {
          var kk;
          return null !== (kk = this._browserClientAdapter) && void 0 !== kk ? kk : this._browserClientAdapter = new qA(this)
        }
        _registerExtensionEventProperties(kk) {
          this._extensionEventPropertyProducers.push(kk);
          let Rk = !0;
          return () => {
            if (!Rk) return;
            Rk = !1;
            const jk = this._extensionEventPropertyProducers.indexOf(kk); - 1 !== jk && this._extensionEventPropertyProducers.splice(jk, 1)
          }
        }
        _processCookieIdentityChange() {
          let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Rk, jk, rk;
          return !!(null === (Rk = this.persistence) || void 0 === Rk ? void 0 : Rk.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (rk = this.sessionPersistence) || void 0 === rk || rk.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()), null === (jk = this.featureFlags) || void 0 === jk || jk.reset(), kk && this.reloadFeatureFlags(), !0)
        }
        calculateEventProperties(kk, Rk, jk, rk, Qk) {
          if (jk = jk || new Date, !this.persistence || !this.sessionPersistence) return Rk;
          this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
          const wk = Qk ? void 0 : this.persistence.remove_event_timer(kk);
          let Tk = IY({}, Rk);
          if (Tk.token = this.config.token, Tk.$config_defaults = this.config.defaults, this._inCookielessMode() && (Tk[pR] = !0), "$snapshot" === kk) {
            const kk = IY(IY({}, this.persistence.properties()), this.sessionPersistence.properties());
            return Tk.distinct_id = kk.distinct_id, (!Kj(Tk.distinct_id) && !Fj(Tk.distinct_id) || aj(Tk.distinct_id)) && Nw.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), Tk
          }
          const ck = function(kk, Rk, jk) {
            let rk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
            var Qk, wk, Tk, ck;
            if (!wj) return {};
            const yk = kk ? [...sc, ...Rk || []] : [],
              [Uk, Ak] = Wr(wj),
              [Ck, Ek] = function(kk) {
                for (let Rk = 0; RY.length > Rk; Rk++) {
                  const [jk, rk, Yk] = RY[Rk], Qk = kk.match(jk);
                  if (Qk) {
                    const Rk = Yk && kk.match(Yk) || Qk;
                    return [rk, (null == Rk ? void 0 : Rk[1]) || ""]
                  }
                }
                return ["", ""]
              }(wj),
              Gk = function() {
                const kk = "u" > typeof navigator ? navigator : void 0;
                return (null == kk ? void 0 : kk.brave) ? {
                  brave: !0
                } : {}
              }(),
              Lk = {};
            nj(jk) || (Lk.detectGoogleSearchApp = jk);
            const Dk = {},
              bk = null === (Qk = navigator) || void 0 === Qk || null === (Qk = Qk.userAgentData) || void 0 === Qk ? void 0 : Qk.platform,
              Bk = null === (wk = navigator) || void 0 === wk ? void 0 : wk.maxTouchPoints,
              Ik = null == WR || null === (Tk = WR.screen) || void 0 === Tk ? void 0 : Tk.width,
              dk = null == WR || null === (ck = WR.screen) || void 0 === ck ? void 0 : ck.height,
              lk = null == WR ? void 0 : WR.devicePixelRatio;
            nj(bk) || (Dk.userAgentDataPlatform = bk), nj(Bk) || (Dk.maxTouchPoints = Bk), nj(Ik) || (Dk.screenWidth = Ik), nj(dk) || (Dk.screenHeight = dk), nj(lk) || (Dk.devicePixelRatio = lk);
            const Sk = Vw(Pw({
              $os: Uk,
              $os_version: Ak,
              $browser: mr(wj, navigator.vendor, Gk, Lk),
              $webview_app: Ck,
              $webview_app_version: Ek,
              $device: Or(wj),
              $device_type: Mr(wj, Dk),
              $timezone: tc(),
              $timezone_offset: ry()
            }), {
              $current_url: ic(rk ? AY(null == Rj ? void 0 : Rj.href) : null == Rj ? void 0 : Rj.href, yk, Pc),
              $host: null == Rj ? void 0 : Rj.host,
              $pathname: null == Rj ? void 0 : Rj.pathname,
              $raw_user_agent: wj.length > 1e3 ? wj.substring(0, 997) + "..." : wj,
              $browser_version: gr(wj, navigator.vendor, Gk, Lk),
              $browser_language: Wc(),
              $browser_language_prefix: Oc(),
              $screen_height: null == WR ? void 0 : WR.screen.height,
              $screen_width: null == WR ? void 0 : WR.screen.width,
              $viewport_height: null == WR ? void 0 : WR.innerHeight,
              $viewport_width: null == WR ? void 0 : WR.innerWidth,
              $lib: Yk.LIB_NAME,
              $lib_version: Yk.LIB_VERSION,
              $insert_id: Math.random().toString(36).substring(2, 10) + Math.random().toString(36).substring(2, 10),
              $time: Date.now() / 1e3
            });
            return Yk.SDK_DIST_CHANNEL && (Sk.$sdk_dist_channel = Yk.SDK_DIST_CHANNEL), Sk
          }(this.config.mask_personal_data_properties, this.config.custom_personal_data_properties, this.config.detect_google_search_app, this.config.disable_capture_url_hashes);
          if (this.sessionManager) {
            const {
              sessionId: kk,
              windowId: Rk
            } = this.sessionManager.checkAndGetSessionAndWindowId(Qk, jk.getTime(), !0);
            Tk.$session_id = kk, Tk.$window_id = Rk
          }
          this.sessionPropsManager && Vw(Tk, this.sessionPropsManager.getSessionProps());
          try {
            var yk;
            if (this.sessionRecording) {
              const Rk = this.sessionRecording.sdkDebugProperties,
                jk = !this._replayDebugPropertiesPaused && tA(kk);
              for (const kk in Rk)(jk || Ej(ZA, kk)) && (Tk[kk] = Rk[kk])
            }
            Tk.$sdk_debug_retry_queue_size = null === (yk = this._retryQueue) || void 0 === yk ? void 0 : yk.length
          } catch (kk) {
            Tk.$sdk_debug_error_capturing_properties = String(kk)
          }
          let Uk;
          if (this.requestRouter.region === wA && (Tk.$lib_custom_api_host = this.config.api_host), Uk = "$pageview" !== kk || Qk ? "$pageleave" !== kk || Qk ? this.pageViewManager.doEvent() : this.pageViewManager.doPageLeave(jk) : this.pageViewManager.doPageView(jk, rk), Tk = Vw(Tk, Uk), "$pageview" === kk && kj && (Tk.title = kj.title), !nj(wk)) {
            const kk = jk.getTime() - wk;
            Tk.$duration = parseFloat((kk / 1e3).toFixed(3))
          }
          wj && this.config.opt_out_useragent_filter && (Tk.$browser_type = this._is_bot() ? "bot" : "browser");
          const Ak = this.persistence.properties(),
            Ck = this.sessionPersistence.properties(),
            Ek = Tk.$groups,
            Gk = Ak.$groups;
          Sj(Ek) && !qj(Ek) && (Tk.$groups = IY(IY({}, Sj(Gk) ? Gk : {}), Ek)), iw(["$referrer", "$referring_domain"], (kk => {
            kk in Ak && delete Ck[kk]
          }));
          const Lk = {};
          if (this._extensionEventPropertyProducers.length > 0)
            for (const Yk of this._extensionEventPropertyProducers.slice()) try {
              Vw(Lk, Yk())
            } catch (kk) {
              Nw.error("Failed to produce browser extension event properties", kk)
            }
          Tk = Vw({}, ck, Ak, Ck, IY(IY({}, Lk), Tk)), Tk.$is_identified = this._isIdentified(), dj(this.config.property_denylist) ? iw(this.config.property_denylist, (function(kk) {
            delete Tk[kk]
          })) : Nw.error(HA + this.config.property_denylist + " or property_blacklist config: " + this.config.property_blacklist);
          const Dk = this.config.sanitize_properties;
          Dk && (Nw.error(FA), Tk = Dk(Tk, kk));
          const bk = this._hasPersonProcessing();
          return Tk.$process_person_profile = bk, bk && !Qk && this._requirePersonProcessing("_calculate_event_properties"), Tk
        }
        _calculate_set_once_properties(kk) {
          let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
            jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          var rk;
          if (!this.persistence || !this._hasPersonProcessing()) return kk;
          if (this._personProcessingSetOncePropertiesSent && !jk) return kk;
          const Yk = this.persistence.get_initial_props(),
            Qk = null === (rk = this.sessionPropsManager) || void 0 === rk ? void 0 : rk.getSetOnceProps();
          let wk = Vw({}, Yk, Qk || {}, kk || {});
          const Tk = this.config.sanitize_properties;
          return Tk && (Nw.error(FA), wk = Tk(wk, "$set_once")), Rk && (this._personProcessingSetOncePropertiesSent = !0), qj(wk) ? void 0 : wk
        }
        register(kk, Rk) {
          var jk;
          null === (jk = this.persistence) || void 0 === jk || jk.register(kk, Rk)
        }
        register_once(kk, Rk, jk) {
          var rk;
          null === (rk = this.persistence) || void 0 === rk || rk.register_once(kk, Rk, jk)
        }
        register_for_session(kk) {
          var Rk, jk;
          null === (Rk = this.persistence) || void 0 === Rk || Rk.syncCookieProperties(), this._processCookieIdentityChange(), null === (jk = this.sessionPersistence) || void 0 === jk || jk.register(kk), Object.keys(kk).forEach((kk => this._sessionRegisteredPropKeys.add(kk))), this._persistSessionRegisteredPropKeys()
        }
        unregister(kk) {
          var Rk;
          null === (Rk = this.persistence) || void 0 === Rk || Rk.unregister(kk)
        }
        unregister_for_session(kk) {
          var Rk;
          null === (Rk = this.sessionPersistence) || void 0 === Rk || Rk.unregister(kk), this._sessionRegisteredPropKeys.delete(kk), this._persistSessionRegisteredPropKeys()
        }
        _register_single(kk, Rk) {
          this.register({
            [kk]: Rk
          })
        }
        _clearSessionRegisteredProps() {
          this._sessionRegisteredPropKeys.forEach((kk => {
            var Rk;
            null === (Rk = this.sessionPersistence) || void 0 === Rk || Rk.unregister(kk)
          })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
        }
        _persistSessionRegisteredPropKeys() {
          var kk;
          if (!this._sessionRegisteredPropertiesStorageKey) return;
          if ("memory" === this.config.persistence || (null === (kk = this.sessionPersistence) || void 0 === kk ? void 0 : kk._disabled) || !KT._is_supported()) return void KT._remove(this._sessionRegisteredPropertiesStorageKey);
          const Rk = [];
          this._sessionRegisteredPropKeys.forEach((kk => Rk.push(kk))), Rk.length > 0 ? KT._set(this._sessionRegisteredPropertiesStorageKey, Rk) : KT._remove(this._sessionRegisteredPropertiesStorageKey)
        }
        getFeatureFlag(kk, Rk) {
          var jk;
          return null === (jk = this.featureFlags) || void 0 === jk ? void 0 : jk.getFeatureFlag(kk, Rk)
        }
        getFeatureFlagPayload(kk) {
          var Rk;
          return null === (Rk = this.featureFlags) || void 0 === Rk ? void 0 : Rk.getFeatureFlagPayload(kk)
        }
        getFeatureFlagResult(kk, Rk) {
          var jk;
          return null === (jk = this.featureFlags) || void 0 === jk ? void 0 : jk.getFeatureFlagResult(kk, Rk)
        }
        getAllFeatureFlags() {
          var kk, Rk;
          return null !== (kk = null === (Rk = this.featureFlags) || void 0 === Rk ? void 0 : Rk.getAllFeatureFlags()) && void 0 !== kk ? kk : []
        }
        isFeatureEnabled(kk, Rk) {
          var jk, rk;
          return null !== (jk = null === (rk = this.featureFlags) || void 0 === rk ? void 0 : rk.isFeatureEnabled(kk, Rk)) && void 0 !== jk ? jk : null == Rk ? void 0 : Rk.defaultValue
        }
        reloadFeatureFlags() {
          var kk;
          null === (kk = this.featureFlags) || void 0 === kk || kk.reloadFeatureFlags()
        }
        updateFlags(kk, Rk, jk) {
          var rk;
          null === (rk = this.featureFlags) || void 0 === rk || rk.updateFlags(kk, Rk, jk)
        }
        updateEarlyAccessFeatureEnrollment(kk, Rk, jk) {
          var rk;
          null === (rk = this.featureFlags) || void 0 === rk || rk.updateEarlyAccessFeatureEnrollment(kk, Rk, jk)
        }
        getEarlyAccessFeatures(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            jk = arguments.length > 2 ? arguments[2] : void 0;
          var rk;
          return null === (rk = this.featureFlags) || void 0 === rk ? void 0 : rk.getEarlyAccessFeatures(kk, Rk, jk)
        }
        on(kk, Rk) {
          return this._internalEventEmitter.on(kk, Rk)
        }
        onFeatureFlags(kk) {
          return this.featureFlags ? this.featureFlags.onFeatureFlags(kk) : (kk([], {}, {
            errorsLoading: !0
          }), () => {})
        }
        onSurveysLoaded(kk) {
          return this.surveys ? this.surveys.onSurveysLoaded(kk) : (kk([], {
            isLoaded: !1,
            error: zA
          }), () => {})
        }
        onSessionId(kk) {
          var Rk, jk;
          return null !== (Rk = null === (jk = this.sessionManager) || void 0 === jk ? void 0 : jk.onSessionId(kk)) && void 0 !== Rk ? Rk : () => {}
        }
        getSurveys(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getSurveys(kk, Rk) : kk([], {
            isLoaded: !1,
            error: zA
          })
        }
        getActiveMatchingSurveys(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          this.surveys ? this.surveys.getActiveMatchingSurveys(kk, Rk) : kk([], {
            isLoaded: !1,
            error: zA
          })
        }
        onActiveMatchingSurveysChanged(kk) {
          return this.surveys ? this.surveys.onActiveMatchingSurveysChanged(kk) : (kk([], {
            isLoaded: !1,
            error: zA
          }), () => {})
        }
        renderSurvey(kk, Rk) {
          var jk;
          null === (jk = this.surveys) || void 0 === jk || jk.renderSurvey(kk, Rk)
        }
        displaySurvey(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GA;
          var jk;
          null === (jk = this.surveys) || void 0 === jk || jk.displaySurvey(kk, Rk)
        }
        cancelPendingSurvey(kk) {
          var Rk;
          null === (Rk = this.surveys) || void 0 === Rk || Rk.cancelPendingSurvey(kk)
        }
        canRenderSurvey(kk) {
          var Rk, jk;
          return null !== (Rk = null === (jk = this.surveys) || void 0 === jk ? void 0 : jk.canRenderSurvey(kk)) && void 0 !== Rk ? Rk : {
            visible: !1,
            disabledReason: zA
          }
        }
        canRenderSurveyAsync(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          var jk, rk;
          return null !== (jk = null === (rk = this.surveys) || void 0 === rk ? void 0 : rk.canRenderSurveyAsync(kk, Rk)) && void 0 !== jk ? jk : Promise.resolve({
            visible: !1,
            disabledReason: zA
          })
        }
        _validateIdentifyId(kk) {
          return !kk || aj(kk) ? (Nw.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === kk ? (Nw.critical(`The string "${kk}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : !["distinct_id", "distinctid"].includes(kk.toLowerCase()) && !["undefined", "null"].includes(kk.toLowerCase()) || (Nw.critical(`The string "${kk}" was set in posthog.identify which indicates an error. This ID should be unique to the user and not a hardcoded string.`), !1)
        }
        identify(kk, Rk, jk) {
          if (!this.__loaded || !this.persistence) return Nw.uninitializedWarning("posthog.identify");
          if (Fj(kk) && (kk = kk.toString(), Nw.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(kk)) return;
          if (!this._requirePersonProcessing("posthog.identify")) return;
          this._syncCookielessIdentity();
          const rk = this.get_distinct_id(),
            Yk = this.persistence.syncCookieProperties() && this.get_distinct_id() !== rk,
            Qk = this._processCookieIdentityChange(!1),
            wk = this.persistence._beginCookieSyncSuppression();
          let Tk = !1;
          try {
            const rk = this.get_distinct_id();
            this.register({
              $user_id: kk
            }), this.get_property("$device_id") || this.register_once({
              $had_persisted_distinct_id: !0,
              $device_id: rk
            }, ""), kk !== rk && kk !== this.get_property("__alias") && (this.unregister(ak), this.register({
              distinct_id: kk
            }));
            const wk = (this.persistence.get_property("$user_state") || "anonymous") === VR,
              yk = kk !== rk,
              Uk = !yk && wk;
            if (yk && wk) {
              var ck;
              const Yk = this.config.reuseAnonymousId ? {
                distinct_id: kk
              } : {
                distinct_id: kk,
                $anon_distinct_id: rk
              };
              this.persistence.set_property(IR, sR), this.setPersonPropertiesForFlags({
                $set: Rk || {},
                $set_once: jk || {}
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$identify", Yk, {
                $set: Rk || {},
                $set_once: jk || {}
              }) && (this._cachedPersonProperties = QA(kk, Rk, jk)), null === (ck = this.featureFlags) || void 0 === ck || ck.setAnonymousDistinctId(this.config.reuseAnonymousId ? void 0 : rk)
            } else if (Uk) {
              this.persistence.set_property(IR, sR);
              const rk = Rk || {},
                Yk = jk || {};
              this.setPersonPropertiesForFlags({
                $set: rk,
                $set_once: Yk
              }, !1), this.config.cookieWinsOnConflict && this.persistence._publishSuppressedCookieSnapshot(), this.capture("$set", {
                $set: rk,
                $set_once: Yk
              }) && (this._cachedPersonProperties = QA(kk, Rk, jk))
            } else(Rk || jk) && this.setPersonProperties(Rk, jk);
            yk || Yk || Qk ? (this.reloadFeatureFlags(), this.featureFlags ? this.featureFlags.resetFlagCallReported() : this.unregister(Dk)) : Uk && (Rk || jk) && this.reloadFeatureFlags(), Tk = !0
          } finally {
            wk && this.persistence._endCookieSyncSuppression(Tk)
          }
        }
        setPersonProperties(kk, Rk) {
          if (!kk && !Rk) return;
          if (!this._requirePersonProcessing("posthog.setPersonProperties")) return;
          const jk = QA(this.get_distinct_id(), kk, Rk);
          this._cachedPersonProperties !== jk ? (this.setPersonPropertiesForFlags({
            $set: kk || {},
            $set_once: Rk || {}
          }, !0), this.capture("$set", {
            $set: kk || {},
            $set_once: Rk || {}
          }) && (this._cachedPersonProperties = jk)) : Nw.info("A duplicate setPersonProperties call was made with the same properties. It has been ignored.")
        }
        unsetPersonProperties(kk) {
          var Rk;
          const jk = (dj(kk) ? kk : [kk]).filter((kk => Kj(kk) && kk.length > 0));
          0 !== jk.length && this._requirePersonProcessing("posthog.unsetPersonProperties") && (null === (Rk = this.featureFlags) || void 0 === Rk || Rk.unsetPersonPropertiesForFlags(jk, !0), this.capture("$set", {
            $unset: jk
          }), this._cachedPersonProperties = null)
        }
        group(kk, Rk, jk) {
          var rk;
          if (!kk || !Rk) return void Nw.error("posthog.group requires a group type and group key");
          null === (rk = this.persistence) || void 0 === rk || rk.syncCookieProperties(), this._processCookieIdentityChange();
          const Yk = this.getGroups(),
            Qk = Yk[kk] !== Rk;
          if (Qk && this.resetGroupPropertiesForFlags(kk), this.register({
              $groups: IY(IY({}, Yk), {}, {
                [kk]: Rk
              })
            }), (Qk || jk) && this._hasPersonProcessing()) {
            const rk = {
              $group_type: kk,
              $group_key: Rk
            };
            jk && (rk.$group_set = jk), this.capture(eR, rk)
          }
          jk && this.setGroupPropertiesForFlags({
            [kk]: jk
          }), Qk && !jk && this.reloadFeatureFlags()
        }
        resetGroups() {
          this.register({
            $groups: {}
          }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
        }
        setPersonPropertiesForFlags(kk) {
          let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var jk;
          null === (jk = this.featureFlags) || void 0 === jk || jk.setPersonPropertiesForFlags(kk, Rk)
        }
        resetPersonPropertiesForFlags() {
          let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
          var Rk;
          null === (Rk = this.featureFlags) || void 0 === Rk || Rk.resetPersonPropertiesForFlags(kk)
        }
        setGroupPropertiesForFlags(kk) {
          let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          var jk;
          this._requirePersonProcessing("posthog.setGroupPropertiesForFlags") && (null === (jk = this.featureFlags) || void 0 === jk || jk.setGroupPropertiesForFlags(kk, Rk))
        }
        resetGroupPropertiesForFlags(kk) {
          var Rk;
          null === (Rk = this.featureFlags) || void 0 === Rk || Rk.resetGroupPropertiesForFlags(kk)
        }
        reset(kk) {
          const Rk = Zj(kk) ? kk : null == kk ? void 0 : kk.resetDeviceID,
            jk = Zj(kk) || null == kk ? void 0 : kk.bootstrap;
          this._reset(Rk, !1, jk)
        }
        _reset(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
            jk = arguments.length > 2 ? arguments[2] : void 0;
          var rk, Yk, Qk, wk, Tk, ck;
          if (Nw.info("reset"), !this.__loaded) return Nw.uninitializedWarning("posthog.reset");
          const yk = null == jk ? void 0 : jk.sessionID;
          this.config.bootstrap = jk || (null === (rk = this._originalUserConfig) || void 0 === rk ? void 0 : rk.bootstrap) || {}, null === (Yk = this.featureFlags) || void 0 === Yk || null === (Qk = Yk.updateConfig) || void 0 === Qk || Qk.call(Yk, this.config, this._shouldDisableFlags());
          const Uk = this.get_property(nk),
            Ak = this.get_property(Kk),
            Ck = this.get_property(Pk);
          null === (wk = this.sessionRecording) || void 0 === wk || wk.flushBeforeIdentityReset();
          const Ek = this.is_capturing();
          Rk || this.consent.reset(), Rk || !Ek || this.is_capturing() || console.warn("[PostHog.js]", "reset() cleared the stored consent, and capturing is now off because of `opt_out_capturing_by_default`. Call opt_in_capturing() again, and prefer calling reset() before opting in rather than after.");
          const Gk = null === (Tk = this.persistence) || void 0 === Tk || null === (ck = Tk._beginCookieSyncSuppression) || void 0 === ck ? void 0 : ck.call(Tk),
            Lk = this._isConsentTransition;
          this._isConsentTransition = Lk || Rk;
          let Dk = !1;
          try {
            var bk, Bk, Ik, dk, lk, Sk, qk, ak, pk, zk, Fk, Hk, Zk;
            if (null === (bk = this.persistence) || void 0 === bk || bk.clear(), null === (Bk = this.sessionPersistence) || void 0 === Bk || Bk.clear(), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys(), nj(Ck) || null === (zk = this.persistence) || void 0 === zk || zk.register({
                $session_recording_remote_config: Ck
              }), null === (Ik = this.surveys) || void 0 === Ik || Ik.reset(), null === (dk = this.featureFlags) || void 0 === dk || dk.reset(), null === (lk = this.conversations) || void 0 === lk || lk.reset(), null === (Sk = this.logs) || void 0 === Sk || Sk.reset(), null === (qk = this.metrics) || void 0 === qk || qk.reset(), null === (ak = this.persistence) || void 0 === ak || ak.set_property("$user_state", "anonymous"), null === (pk = this.sessionManager) || void 0 === pk || pk.resetSessionId(), this._cachedPersonProperties = null, "always" === this.config.cookieless_mode) this.register_once({
              distinct_id: aR,
              $device_id: null
            }, "");
            else {
              const Rk = this.config.get_device_id(YT());
              this.register_once({
                distinct_id: Rk,
                $device_id: kk ? Rk : Uk
              }, ""), kk || nj(Ak) || this.register({
                [Kk]: Ak
              })
            }
            if (this.register({
                $last_posthog_reset: (new Date).toISOString()
              }, 1), jk && (jk.distinctID && !this._inCookielessMode() && (null === (Zk = this.persistence) || void 0 === Zk || Zk.set_property("$user_state", jk.isIdentifiedID ? "identified" : "anonymous"), this.register({
                distinct_id: jk.distinctID
              })), null === (Fk = this.featureFlags) || void 0 === Fk || Fk.initialize(), !zj(yk) && !(null === (Hk = this.sessionManager) || void 0 === Hk ? void 0 : Hk.setBootstrapSessionId(yk, !0)))) {
              const kk = IY({}, jk);
              delete kk.sessionID, this.config.bootstrap = kk
            }
            delete this.config.identity_distinct_id, delete this.config.identity_hash, delete this.config.identity_claims, Dk = !0
          } finally {
            var tk, Xk;
            this._isConsentTransition = Lk, Gk && (null === (tk = this.persistence) || void 0 === tk || null === (Xk = tk._endCookieSyncSuppression) || void 0 === Xk || Xk.call(tk, Dk))
          }
          this.reloadFeatureFlags()
        }
        shutdown(kk) {
          var Rk = this;
          return uj((function*() {
            if (!Rk.__loaded) return void Nw.uninitializedWarning("posthog.shutdown");
            Rk._isShutdown = !0, clearTimeout(Rk._extensionInitTimeout), Rk._extensionInitTimeout = void 0;
            const kk = Rk._featureFlagsReloadingUnsubscribe;
            Rk._featureFlagsReloadingUnsubscribe = void 0;
            for (const jk of [() => {
                var kk;
                return null === (kk = Rk.sessionRecording) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = Rk.logs) || void 0 === kk ? void 0 : kk.flushLogs("sendBeacon")
              }, () => {
                var kk;
                return null === (kk = Rk.metrics) || void 0 === kk ? void 0 : kk.flush("sendBeacon")
              }, () => {
                var kk;
                return null === (kk = Rk.metrics) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = Rk.logs) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = Rk.surveys) || void 0 === kk ? void 0 : kk.dispose()
              }, () => {
                var kk;
                return null === (kk = Rk.autocapture) || void 0 === kk ? void 0 : kk.dispose()
              }, () => null == kk ? void 0 : kk(), () => {
                var kk;
                return null === (kk = Rk._requestQueue) || void 0 === kk ? void 0 : kk.unload()
              }, () => {
                var kk;
                return null === (kk = Rk._retryQueue) || void 0 === kk ? void 0 : kk.unload()
              }, () => {
                var kk;
                return null === (kk = Rk.featureFlags) || void 0 === kk ? void 0 : kk.destroy()
              }, () => {
                var kk;
                return null === (kk = Rk.persistence) || void 0 === kk ? void 0 : kk.destroy()
              }, () => {
                var kk;
                return null === (kk = Rk.sessionPersistence) || void 0 === kk ? void 0 : kk.destroy()
              }]) try {
              const kk = jk();
              kk && lj(kk.then) && kk.then(void 0, (kk => {
                Nw.error("Error during shutdown", kk)
              }))
            } catch (kk) {
              Nw.error("Error during shutdown", kk)
            }
          }))()
        }
        setIdentity(kk, Rk) {
          var jk;
          delete this.config.identity_claims, this.config.identity_distinct_id = kk, this.config.identity_hash = Rk, this.alias(kk), null === (jk = this.conversations) || void 0 === jk || jk._onIdentityChanged()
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
          var kk, Rk;
          return null !== (kk = null === (Rk = this.sessionManager) || void 0 === Rk ? void 0 : Rk.checkAndGetSessionAndWindowId(!0).sessionId) && void 0 !== kk ? kk : ""
        }
        get_session_replay_url(kk) {
          if (!this.sessionManager) return "";
          const {
            sessionId: Rk,
            sessionStartTimestamp: jk
          } = this.sessionManager.checkAndGetSessionAndWindowId(!0);
          let rk = this.requestRouter.endpointFor("ui", `/project/${this.config.token}/replay/${Rk}`);
          if ((null == kk ? void 0 : kk.withTimestamp) && jk) {
            var Yk;
            const Rk = null !== (Yk = kk.timestampLookBack) && void 0 !== Yk ? Yk : 10;
            if (!jk) return rk;
            rk += `?t=${Math.max(Math.floor(((new Date).getTime()-jk)/1e3)-Rk,0)}`
          }
          return rk
        }
        alias(kk, Rk) {
          return kk === this.get_property("$people_distinct_id") ? (Nw.critical("Attempting to create alias for existing People user - aborting."), -2) : this._requirePersonProcessing("posthog.alias") ? (nj(Rk) && (Rk = this.get_distinct_id()), kk !== Rk ? (this._register_single(ak, kk), this.capture("$create_alias", {
            alias: kk,
            distinct_id: Rk
          })) : (Nw.warn("alias matches current distinct_id - skipping api call."), this.identify(kk), -1)) : void 0
        }
        set_config(kk) {
          const Rk = IY({}, this.config);
          if (Sj(kk)) {
            var jk, rk, Yk, wk, Tk, ck, yk, Uk, Ak, Ck, Ek, Gk, Lk, Dk;
            Vw(this.config, sA(kk));
            const lk = this._is_persistence_disabled();
            if (this.persistence) {
              const kk = "sessionStorage" === this.config.persistence || "memory" === this.config.persistence;
              var bk, Bk;
              if (kk && this.sessionPersistence !== this.persistence && (null === (bk = this.sessionPersistence) || void 0 === bk || bk.remove(), null === (Bk = this.sessionPersistence) || void 0 === Bk || Bk.destroy()), this.persistence.update_config(this.config, Rk, lk), kk) this.sessionPersistence = this.persistence;
              else if (this.sessionPersistence === this.persistence) this.sessionPersistence = new Dy(IY(IY({}, this.config), {}, {
                persistence: "sessionStorage"
              }), lk, !1);
              else {
                var Ik;
                null === (Ik = this.sessionPersistence) || void 0 === Ik || Ik.update_config(IY(IY({}, this.config), {}, {
                  persistence: "sessionStorage"
                }), IY(IY({}, Rk), {}, {
                  persistence: "sessionStorage"
                }), lk)
              }
            }
            const Sk = this._checkLocalStorageForDebug(this.config.debug);
            var dk;
            Zj(Sk) && (this.config.debug = Sk), Zj(this.config.debug) && (this.config.debug ? (Qk.DEBUG = !0, AT._is_supported() && AT._set("ph_debug", !0), Nw.info("set_config", {
              config: kk,
              oldConfig: Rk,
              newConfig: IY({}, this.config)
            })) : (Qk.DEBUG = !1, AT._is_supported() && AT._remove("ph_debug"))), null === (jk = this.featureFlags) || void 0 === jk || null === (rk = jk.updateConfig) || void 0 === rk || rk.call(jk, this.config, this._shouldDisableFlags()), null === (Yk = this.exceptionObserver) || void 0 === Yk || Yk.onConfigChange(), null === (wk = this.exceptions) || void 0 === wk || wk.onConfigChange(), null === (Tk = this.metrics) || void 0 === Tk || Tk.onConfigChange(), null === (ck = this.webMCP) || void 0 === ck || ck.startIfEnabled(), null === (yk = this.sessionRecording) || void 0 === yk || yk.startIfEnabledOrStop(), null === (Uk = this.tracingHeaders) || void 0 === Uk || Uk.startIfEnabledOrStop(), null === (Ak = this.autocapture) || void 0 === Ak || Ak.startIfEnabled(), null === (Ck = this.heatmaps) || void 0 === Ck || Ck.startIfEnabled(), ("capture_pageview" in kk || "disable_capture_url_hashes" in kk) && (null === (dk = this.historyAutocapture) || void 0 === dk || dk.startIfEnabledOrStop()), null === (Ek = this.exceptionObserver) || void 0 === Ek || Ek.startIfEnabledOrStop(), null === (Gk = this.deadClicksAutocapture) || void 0 === Gk || Gk.startIfEnabledOrStop(), null === (Lk = this.surveys) || void 0 === Lk || Lk.loadIfEnabled(), this._sync_opt_out_with_persistence(), null === (Dk = this.externalIntegrations) || void 0 === Dk || Dk.startIfEnabledOrStop(), !Rk.segment && this.config.segment && this.persistence && nc(this, aA, !1)
          }
        }
        _overrideSDKInfo(kk, Rk) {
          Qk.LIB_NAME = kk, Qk.LIB_VERSION = Rk
        }
        startSessionRecording(kk) {
          const Rk = !0 === kk,
            jk = {
              sampling: Rk || !!(null == kk ? void 0 : kk.sampling),
              linked_flag: Rk || !!(null == kk ? void 0 : kk.linked_flag),
              url_trigger: Rk || !!(null == kk ? void 0 : kk.url_trigger),
              event_trigger: Rk || !!(null == kk ? void 0 : kk.event_trigger)
            };
          var rk, Yk, Qk, wk, Tk;
          Object.values(jk).some(Boolean) && (null === (rk = this.sessionManager) || void 0 === rk || rk.checkAndGetSessionAndWindowId(), jk.sampling && (null === (Yk = this.sessionRecording) || void 0 === Yk || Yk.overrideSampling()), jk.linked_flag && (null === (Qk = this.sessionRecording) || void 0 === Qk || Qk.overrideLinkedFlag()), jk.url_trigger && (null === (wk = this.sessionRecording) || void 0 === wk || wk.overrideTrigger("url")), jk.event_trigger && (null === (Tk = this.sessionRecording) || void 0 === Tk || Tk.overrideTrigger("event"))), this.set_config({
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
        captureException(kk, Rk) {
          try {
            if (!this.exceptions) return;
            const jk = this.exceptions.buildProperties(kk, {
              handled: !0,
              syntheticException: new Error("PostHog syntheticException")
            });
            return this.exceptions.sendExceptionEvent(IY(IY({}, jk), Rk))
          } catch (kk) {
            return
          }
        }
        addExceptionStep(kk, Rk) {
          var jk;
          null === (jk = this.exceptions) || void 0 === jk || jk.addExceptionStep(kk, Rk)
        }
        captureLog(kk) {
          var Rk;
          null === (Rk = this.logs) || void 0 === Rk || Rk.captureLog(kk)
        }
        get logger() {
          var Rk, jk;
          return null !== (Rk = null === (jk = this.logs) || void 0 === jk ? void 0 : jk.logger) && void 0 !== Rk ? Rk : kk._noopLogger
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
          var Rk, jk;
          return null !== (Rk = null === (jk = this.toolbar) || void 0 === jk ? void 0 : jk.loadToolbar(kk)) && void 0 !== Rk && Rk
        }
        get_property(kk) {
          var Rk;
          return null === (Rk = this.persistence) || void 0 === Rk ? void 0 : Rk.props[kk]
        }
        getSessionProperty(kk) {
          var Rk;
          return null === (Rk = this.sessionPersistence) || void 0 === Rk ? void 0 : Rk.props[kk]
        }
        toString() {
          var kk;
          let Rk = null !== (kk = this.config.name) && void 0 !== kk ? kk : vA;
          return Rk !== vA && (Rk = "posthog." + Rk), Rk
        }
        _isIdentified() {
          var kk, Rk;
          return "identified" === (null === (kk = this.persistence) || void 0 === kk ? void 0 : kk.get_property("$user_state")) || "identified" === (null === (Rk = this.sessionPersistence) || void 0 === Rk ? void 0 : Rk.get_property("$user_state"))
        }
        _hasPersonProcessing() {
          var kk, Rk;
          return !("never" === this.config.person_profiles || "identified_only" === this.config.person_profiles && !this._isIdentified() && qj(this.getGroups()) && !(null === (kk = this.persistence) || void 0 === kk || null === (kk = kk.props) || void 0 === kk ? void 0 : kk.__alias) && !(null === (Rk = this.persistence) || void 0 === Rk || null === (Rk = Rk.props) || void 0 === Rk ? void 0 : Rk.$epp))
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
          return "never" === this.config.person_profiles ? (Nw.error(kk + ' was called, but process_person is set to "never". This call will be ignored.'), !1) : (this._warnIfVolatileIdentityWithoutStableId(), this._register_single(KR, !0), !0)
        }
        _is_persistence_disabled() {
          if ("always" === this.config.cookieless_mode) return !0;
          const kk = this.consent.isOptedOut();
          return this.config.disable_persistence || kk && !(!this.config.opt_out_persistence_by_default && "on_reject" !== this.config.cookieless_mode)
        }
        _sync_opt_out_with_persistence() {
          var kk, Rk;
          const jk = this._is_persistence_disabled();
          var rk, Yk, Qk;
          return this.is_capturing() || null === (rk = this.logs) || void 0 === rk || rk._onOptOut(), (null === (kk = this.persistence) || void 0 === kk ? void 0 : kk._disabled) !== jk && (null === (Yk = this.persistence) || void 0 === Yk || Yk.set_disabled(jk)), (null === (Rk = this.sessionPersistence) || void 0 === Rk ? void 0 : Rk._disabled) !== jk && (null === (Qk = this.sessionPersistence) || void 0 === Qk || Qk.set_disabled(jk)), this._persistSessionRegisteredPropKeys(), jk
        }
        opt_in_capturing(Rk) {
          var jk;
          if ("always" !== this.config.cookieless_mode) {
            if (this._inCookielessMode()) {
              var rk, Yk, Qk, wk, Tk, ck;
              null === (rk = this.sessionRecording) || void 0 === rk || rk.dispose({
                discardBufferedEvents: !0
              }), this._reset(!0, !0), null === (Yk = this.sessionManager) || void 0 === Yk || Yk.destroy(), null === (Qk = this.pageViewManager) || void 0 === Qk || Qk.destroy(), this.sessionManager = new eU(this), this.pageViewManager = new zc(this), this.persistence && (this.sessionPropsManager = new PU(this, this.sessionManager, this.persistence));
              const Rk = null !== (wk = null === (Tk = this.config.__extensionClasses) || void 0 === Tk ? void 0 : Tk.sessionRecording) && void 0 !== wk ? wk : null === (ck = kk.__defaultExtensionClasses) || void 0 === ck ? void 0 : ck.sessionRecording;
              var yk, Uk;
              Rk && (this.sessionRecording = this._replaceExtension(this.sessionRecording, new Rk(this)), this._lastRemoteConfig && (null === (yk = this.sessionRecording) || void 0 === yk || null === (Uk = yk.onRemoteConfig) || void 0 === Uk || Uk.call(yk, this._lastRemoteConfig)))
            }
            var Ak, Ck;
            this.consent.optInOut(!0), this._sync_opt_out_with_persistence(), this._start_queue_if_opted_in(), null === (jk = this.sessionRecording) || void 0 === jk || jk.startIfEnabledOrStop(), "on_reject" == this.config.cookieless_mode && (null === (Ak = this.surveys) || void 0 === Ak || Ak.loadIfEnabled()), (nj(null == Rk ? void 0 : Rk.captureEventName) || (null == Rk ? void 0 : Rk.captureEventName)) && this.capture(null !== (Ck = null == Rk ? void 0 : Rk.captureEventName) && void 0 !== Ck ? Ck : "$opt_in", null == Rk ? void 0 : Rk.captureProperties, {
              send_instantly: !0
            }), this.config.capture_pageview && this._captureInitialPageview()
          } else Nw.warn(pA)
        }
        opt_out_capturing() {
          "always" !== this.config.cookieless_mode ? (this.consent.optInOut(!1), this._sync_opt_out_with_persistence(), "on_reject" === this.config.cookieless_mode && this._enterCookielessMode()) : Nw.warn(pA)
        }
        _enterCookielessMode() {
          var kk, Rk;
          const jk = this.sessionRecording;
          null == jk || jk.dispose({
            discardBufferedEvents: !0
          }), "$posthog_cookieless" !== this.get_distinct_id() && this._reset(!0, !0), this.register({
            distinct_id: aR,
            $device_id: null
          }), this._removeExtension(jk), this.sessionRecording = void 0, null === (kk = this.sessionManager) || void 0 === kk || kk.destroy(), null === (Rk = this.pageViewManager) || void 0 === Rk || Rk.destroy(), this.sessionManager = void 0, this.sessionPropsManager = void 0, this.config.capture_pageview && this._captureInitialPageview(), this._start_queue_if_opted_in()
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
          return MR ? WU(MR, this.config.custom_blocked_useragents) : void 0
        }
        _captureInitialPageview() {
          kj && ("visible" === kj.visibilityState ? this._initialPageviewCaptured || (this._initialPageviewCaptured = !0, this.capture(mR, {
            title: kj.title
          }, {
            send_instantly: !0
          }), this._visibilityStateListener && (kj.removeEventListener(lk, this._visibilityStateListener), this._visibilityStateListener = null)) : this._visibilityStateListener || (this._visibilityStateListener = this._captureInitialPageview.bind(this), ew(kj, lk, this._visibilityStateListener)))
        }
        debug(kk) {
          !1 === kk ? (null == WR || WR.console.log("You've disabled debug mode."), this.set_config({
            debug: !1
          })) : (null == WR || WR.console.log("You're now in debug mode. All calls to PostHog will be logged in your console.\nYou can disable this with `posthog.debug(false)`."), this.set_config({
            debug: !0
          }))
        }
        _shouldDisableFlags() {
          const kk = this._originalUserConfig || {};
          return "advanced_disable_flags" in kk ? !!kk.advanced_disable_flags : !1 !== this.config.advanced_disable_flags ? !!this.config.advanced_disable_flags : !0 === this.config.advanced_disable_decide ? (Nw.warn("Config field 'advanced_disable_decide' is deprecated. Please use 'advanced_disable_flags' instead. The old field will be removed in a future major version."), !0) : function(kk, Rk, jk, rk, Yk) {
            const Qk = Rk in kk && !zj(kk[Rk]),
              wk = jk in kk && !zj(kk[jk]);
            return Qk ? kk[Rk] : !!wk && (Yk && Yk.warn(`Config field '${jk}' is deprecated. Please use '${Rk}' instead. The old field will be removed in a future major version.`), kk[jk])
          }(kk, "advanced_disable_flags", "advanced_disable_decide", 0, Nw)
        }
        _runBeforeSend(kk) {
          var Rk;
          if (zj(this.config.before_send)) return kk;
          const jk = Object.keys(null !== (Rk = kk.properties) && void 0 !== Rk ? Rk : {}).filter(tj),
            rk = dj(this.config.before_send) ? this.config.before_send : [this.config.before_send];
          let Yk = kk;
          for (const Qk of rk) try {
            if (Yk = Qk(Yk), zj(Yk)) {
              const Rk = `Event '${kk.event}' was rejected in beforeSend function`;
              return oj(kk.event) ? Nw.warn(`${Rk}. This can cause unexpected behavior.`) : Nw.info(Rk), null
            }
            Yk.properties && !qj(Yk.properties) || Nw.warn(`Event '${kk.event}' has no properties after beforeSend function, this is likely an error.`)
          } catch (Rk) {
            return Nw.error(`Error in beforeSend function for event '${kk.event}':`, Rk), null
          }
          for (const Qk of jk)
            if (Yk.properties && zj(Yk.properties[Qk])) return Nw.warn(`Event '${kk.event}' had its '${Qk}' property removed in a beforeSend function. This property is required for ingestion, so the event will be dropped.`), null;
          return Yk
        }
        getPageViewId() {
          var kk;
          return null === (kk = this.pageViewManager._currentPageview) || void 0 === kk ? void 0 : kk.pageViewId
        }
        captureTraceFeedback(kk, Rk) {
          this.capture("$ai_feedback", {
            $ai_trace_id: String(kk),
            $ai_feedback_text: Rk
          })
        }
        captureTraceMetric(kk, Rk, jk) {
          this.capture("$ai_metric", {
            $ai_trace_id: String(kk),
            $ai_metric_name: Rk,
            $ai_metric_value: String(jk)
          })
        }
        _checkLocalStorageForDebug(kk) {
          const Rk = Zj(kk) && !kk,
            jk = AT._is_supported() && "true" === AT._get("ph_debug");
          return !Rk && (!!jk || kk)
        }
      };
    PA.__defaultExtensionClasses = {}, PA._noopLogger = (() => {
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
      function(kk, Rk) {
        for (let jk = 0; Rk.length > jk; jk++) kk.prototype[Rk[jk]] = uw(kk.prototype[Rk[jk]])
      }(PA, ["identify"]);
    var mA = class {
      constructor(kk) {
        this.disabled = !1 === kk;
        const Rk = Sj(kk) ? kk : {};
        this.thresholdPx = Rk.threshold_px || 30, this.timeoutMs = Rk.timeout_ms || 1e3, this.clickCount = Rk.click_count || 3, this.clicks = []
      }
      isRageClick(kk, Rk, jk) {
        if (this.disabled) return !1;
        const rk = this.clicks[this.clicks.length - 1];
        if (rk && Math.abs(kk - rk.x) + Math.abs(Rk - rk.y) < this.thresholdPx && this.timeoutMs > jk - rk.timestamp) {
          if (this.clicks.push({
              x: kk,
              y: Rk,
              timestamp: jk
            }), this.clicks.length === this.clickCount) return !0
        } else this.clicks = [{
          x: kk,
          y: Rk,
          timestamp: jk
        }];
        return !1
      }
    };
    const hA = "$copy_autocapture",
      gA = vw("[AutoCapture]");

    function eA(kk, Rk) {
      return Rk.length > kk ? Rk.slice(0, kk) + "..." : Rk
    }

    function WA(kk) {
      if (kk.previousElementSibling) return kk.previousElementSibling;
      let Rk = kk;
      do {
        Rk = Rk.previousSibling
      } while (Rk && !FT(Rk));
      return Rk
    }
    var OA = class {
        _clearPointer() {
          this._pointerDown = void 0, clearTimeout(this._pointerExpiry), this._pointerExpiry = void 0
        }
        _isExcludedPointerTarget(kk) {
          var Rk;
          if (!Qc(kk)) return !0;
          const jk = null !== (Rk = this._refreshConfig().css_selector_ignorelist) && void 0 !== Rk ? Rk : uT,
            rk = new Set;
          let Yk = kk;
          for (; Yk;) {
            if (rk.size >= 1e3 || rk.has(Yk)) return !0;
            rk.add(Yk);
            const kk = Yk,
              Rk = xT(kk);
            if (Ej(Rk, "ph-no-capture") || Ej(Rk, "ph-sensitive") || wc(kk) || jk.some((Rk => iT(kk, Rk)))) return !0;
            const Qk = Yk.parentNode;
            Yk = oT(Qk) ? Qk.host : Qk && FT(Qk) ? Qk : null
          }
          return !1
        }
        _trackPointer(kk) {
          if (!this.isEnabled || "pointercancel" === kk.type) return void this._clearPointer();
          if ("pointerdown" === kk.type) {
            this._clearPointer();
            const jk = vT(kk);
            var Rk;
            return void(kk.isPrimary && 0 === kk.button && !kk.ctrlKey && jk && FT(jk) && (this._pointerDown = {
              target: jk,
              excluded: this._isExcludedPointerTarget(jk),
              id: kk.pointerId,
              x: kk.clientX,
              y: kk.clientY,
              released: !1,
              distinctId: null === (Rk = this._client) || void 0 === Rk ? void 0 : Rk.distinctId
            }))
          }
          const jk = this._pointerDown;
          jk && (kk.pointerId !== jk.id || Math.abs(kk.clientX - jk.x) > 5 || Math.abs(kk.clientY - jk.y) > 5 ? this._clearPointer() : "pointerup" === kk.type && (jk.released = !0, this._pointerExpiry = setTimeout((() => this._clearPointer()), 0)))
        }
        _recoverClickTarget(kk) {
          var Rk;
          const jk = this._pointerDown;
          this._clearPointer();
          const rk = vT(kk);
          if ((null == jk ? void 0 : jk.released) && jk.target.isConnected && jk.distinctId === (null === (Rk = this._client) || void 0 === Rk ? void 0 : Rk.distinctId) && kk.pointerId === jk.id && (kk.detail > 0 || "touch" === kk.pointerType || "pen" === kk.pointerType) && 0 === kk.button && 5 >= Math.abs(kk.clientX - jk.x) && 5 >= Math.abs(kk.clientY - jk.y) && rk && (HT(rk, "html") || HT(rk, "body"))) {
            var Yk;
            if (jk.excluded) return null;
            const kk = null !== (Yk = this._refreshConfig().css_selector_ignorelist) && void 0 !== Yk ? Yk : uT;
            return [rk, null == kj ? void 0 : kj.documentElement, null == kj ? void 0 : kj.body].some((Rk => {
              if (!Rk) return !1;
              const jk = xT(Rk);
              return Ej(jk, "ph-no-capture") || Ej(jk, "ph-sensitive") || !Qc(Rk) || wc(Rk) || kk.some((kk => iT(Rk, kk)))
            })) ? null : jk.target
          }
        }
        constructor(kk) {
          this._configSource = kk, this.name = BA, this._initialized = !1, this._isDisabledServerSide = null, this._hasReceivedConfigResponse = !1, this._elementSelectorsByOwner = new Map, this._elementsChainAsString = !1, this._config = {
            enabled: !1,
            rageclick: !1,
            maskAllElementAttributes: !1,
            maskAllText: !1,
            disableCaptureUrlHashes: !1,
            remoteRequestsDisabled: !1
          }, this._disposed = !1, this._configSource.refresh(this._config), this.rageclicks = new mA(this._config.rageclick), this._elementSelectors = null
        }
        setup(kk) {
          this._compileUrlPatterns(), this._client = kk;
          const Rk = kk.onRemoteConfig(this.onRemoteConfig.bind(this));
          this._disposed ? Rk.dispose() : (this._remoteConfigSubscription = Rk, this.startIfEnabled())
        }
        dispose() {
          var kk;
          this._disposed || (this._disposed = !0, this._client = void 0, null === (kk = this._remoteConfigSubscription) || void 0 === kk || kk.dispose(), this._remoteConfigSubscription = void 0, this._elementSelectorsByOwner.clear(), this._elementSelectors = null, this._removeDomEventHandlers())
        }
        _refreshConfig() {
          return this._configSource.refresh(this._config), this._config
        }
        _compileUrlPatterns() {
          var kk, Rk;
          return this._refreshConfig(), this._config.url_allowlist = null === (kk = this._config.url_allowlist) || void 0 === kk ? void 0 : kk.map((kk => new RegExp(kk))), this._config.url_ignorelist = null === (Rk = this._config.url_ignorelist) || void 0 === Rk ? void 0 : Rk.map((kk => new RegExp(kk))), this._config
        }
        _addDomEventHandlers() {
          if (!this.isBrowserSupported()) return void gA.info("Disabling Automatic Event Collection because this browser is not supported");
          if (!WR || !kj) return;
          const kk = this._domEventHandler = kk => {
            kk = kk || (null == WR ? void 0 : WR.event);
            try {
              if ("blur" === kk.type) return void this._clearPointer();
              if (0 === kk.type.indexOf("pointer")) return void this._trackPointer(kk);
              const Rk = "click" === kk.type ? this._recoverClickTarget(kk) : void 0;
              if (pj(Rk)) return;
              this._captureEvent(kk, "$autocapture", Rk)
            } catch (kk) {
              gA.error("Failed to capture event", kk)
            }
          };
          if (ew(WR, "blur", kk), ew(kj, "submit", kk, {
              capture: !0
            }), ew(kj, "change", kk, {
              capture: !0
            }), ew(kj, "click", kk, {
              capture: !0
            }), iw(["pointerdown", "pointermove", "pointerup", "pointercancel"], (Rk => {
              ew(kj, Rk, kk, {
                capture: !0
              })
            })), this._refreshConfig().capture_copied_text) {
            const kk = this._copiedTextHandler = kk => {
              kk = kk || (null == WR ? void 0 : WR.event);
              try {
                this._captureEvent(kk, hA)
              } catch (kk) {
                gA.error("Failed to capture clipboard event", kk)
              }
            };
            ew(kj, "copy", kk, {
              capture: !0
            }), ew(kj, "cut", kk, {
              capture: !0
            }), ew(kj, "paste", kk, {
              capture: !0
            })
          }
        }
        _removeDomEventHandlers() {
          this._clearPointer(), this._domEventHandler && (null == WR || WR.removeEventListener("blur", this._domEventHandler), iw(["pointerdown", "pointermove", "pointerup", "pointercancel"], (kk => {
            null == kj || kj.removeEventListener(kk, this._domEventHandler, !0)
          })), null == kj || kj.removeEventListener("submit", this._domEventHandler, !0), null == kj || kj.removeEventListener("change", this._domEventHandler, !0), null == kj || kj.removeEventListener("click", this._domEventHandler, !0), this._domEventHandler = void 0), this._copiedTextHandler && (null == kj || kj.removeEventListener("copy", this._copiedTextHandler, !0), null == kj || kj.removeEventListener("cut", this._copiedTextHandler, !0), null == kj || kj.removeEventListener("paste", this._copiedTextHandler, !0), this._copiedTextHandler = void 0), this._initialized = !1
        }
        startIfEnabled() {
          this.isEnabled || this._clearPointer(), !this._disposed && this._client && this.isEnabled && !this._initialized && (this._addDomEventHandlers(), this._initialized = !0)
        }
        onRemoteConfig(kk) {
          if (this._disposed) return;
          if (this._hasReceivedConfigResponse = !0, !kk.ok) return void this.startIfEnabled();
          const Rk = kk.config;
          Rk.elementsChainAsString && (this._elementsChainAsString = Rk.elementsChainAsString);
          const jk = Rk.autocapture_opt_out;
          var rk;
          Zj(jk) && (null === (rk = this._client) || void 0 === rk || rk.kv.set("$autocapture_disabled_server_side", jk), this._isDisabledServerSide = jk), this.startIfEnabled()
        }
        setElementSelectors(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this;
          if (this._disposed) return;
          kk.size ? this._elementSelectorsByOwner.set(Rk, new Set(kk)) : this._elementSelectorsByOwner.delete(Rk);
          const jk = new Set;
          this._elementSelectorsByOwner.forEach((kk => {
            kk.forEach((kk => jk.add(kk)))
          })), this._elementSelectors = jk
        }
        getElementSelectors(kk, Rk) {
          var jk;
          const rk = [];
          return null === (jk = this._elementSelectors) || void 0 === jk || jk.forEach((jk => {
            const Yk = null == kj ? void 0 : kj.querySelectorAll(jk);
            null == Yk || Yk.forEach((Yk => {
              kk !== Yk && Rk !== Yk || Ej(rk, jk) || rk.push(jk)
            }))
          })), rk
        }
        get isEnabled() {
          var kk, Rk;
          if (this._disposed) return !1;
          const jk = null === (kk = this._client) || void 0 === kk ? void 0 : kk.kv.get(Xk),
            rk = this._isDisabledServerSide,
            Yk = this._refreshConfig();
          if (!Yk.remoteRequestsDisabled && !this._hasReceivedConfigResponse) return !1;
          const Qk = Yk.remoteRequestsDisabled && !this._hasReceivedConfigResponse;
          if (pj(rk) && !Zj(jk) && !Qk) return !1;
          const wk = null !== (Rk = this._isDisabledServerSide) && void 0 !== Rk ? Rk : !!jk;
          return !!Yk.enabled && !wk
        }
        _captureEvent(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "$autocapture",
            jk = arguments.length > 2 ? arguments[2] : void 0;
          if (!this.isEnabled) return void this._clearPointer();
          let rk = jk || vT(kk);
          ZT(rk) && (rk = rk.parentNode || null);
          const Yk = this._compileUrlPatterns();
          var Qk;
          "$autocapture" === Rk && "click" === kk.type && kk instanceof MouseEvent && Yk.rageclick && (null === (Qk = this.rageclicks) || void 0 === Qk ? void 0 : Qk.isRageClick(kk.clientX, kk.clientY, kk.timeStamp || (new Date).getTime())) && jc(rk, Yk.rageclick) && this._captureEvent(kk, "$rageclick", jk);
          const wk = Rk === hA,
            Tk = wk ? IY(IY({}, Yk), {}, {
              dom_event_allowlist: void 0
            }) : Yk;
          if (rk && function(kk, Rk, jk, rk, Yk, Qk) {
              var wk;
              if (!WR || rc(kk)) return !1;
              if ((null == jk ? void 0 : jk.url_allowlist) && !XT(jk.url_allowlist, Qk)) return !1;
              if ((null == jk ? void 0 : jk.url_ignorelist) && XT(jk.url_ignorelist, Qk)) return !1;
              if (null == jk ? void 0 : jk.dom_event_allowlist) {
                const kk = jk.dom_event_allowlist;
                if (kk && !kk.some((kk => Rk.type === kk))) return !1
              }
              const {
                parentIsUsefulElement: Tk,
                targetElementList: ck
              } = Yc(kk, rk);
              if (! function(kk, Rk) {
                  const jk = null == Rk ? void 0 : Rk.element_allowlist;
                  if (nj(jk)) return !0;
                  for (const rk of kk)
                    if (jk.some((kk => rk.tagName.toLowerCase() === kk))) return !0;
                  return !1
                }(ck, jk)) return !1;
              if (!VT(ck, null == jk ? void 0 : jk.css_selector_allowlist)) return !1;
              if (VT(ck, null !== (wk = null == jk ? void 0 : jk.css_selector_ignorelist) && void 0 !== wk ? wk : uT)) return !1;
              try {
                const jk = WR.getComputedStyle(kk);
                if (jk && "pointer" === jk.getPropertyValue("cursor") && "click" === Rk.type) return !0
              } catch (kk) {}
              const yk = kk.tagName.toLowerCase();
              switch (yk) {
                case "html":
                  return !1;
                case "form":
                  return (Yk || ["submit"]).indexOf(Rk.type) >= 0;
                case "input":
                case "select":
                case "textarea":
                  return (Yk || ["change", "click"]).indexOf(Rk.type) >= 0;
                default:
                  return Tk ? (Yk || ["click"]).indexOf(Rk.type) >= 0 : (Yk || ["click"]).indexOf(Rk.type) >= 0 && (fT.indexOf(yk) > -1 || "true" === kk.getAttribute("contenteditable"))
              }
            }(rk, kk, Tk, wk, wk ? ["copy", "cut", "paste"] : void 0, {
              config: {
                get_current_url: Yk.getCurrentUrl
              }
            })) {
            var ck;
            const {
              props: jk,
              explicitNoCapture: Qk,
              target: wk
            } = function(kk, Rk) {
              let {
                e: jk,
                maskAllElementAttributes: rk,
                maskAllText: Yk,
                elementAttributeIgnoreList: Qk,
                elementsChainAsString: wk,
                disableCaptureUrlHashes: Tk
              } = Rk;
              var ck, yk;
              if (!FT(kk)) return {
                props: {}
              };
              const Uk = [kk],
                Ak = new Set([kk]);
              let Ck = kk;
              for (; Ck.parentNode && !HT(Ck, "body") && 1e3 > Uk.length;)
                if (oT(Ck.parentNode)) {
                  const kk = Ck.parentNode.host;
                  if (Ak.has(kk)) break;
                  Ak.add(kk), Uk.push(kk), Ck = kk
                } else {
                  if (!FT(Ck.parentNode)) break;
                  if (Ak.has(Ck.parentNode)) break;
                  Ak.add(Ck.parentNode), Uk.push(Ck.parentNode), Ck = Ck.parentNode
                } const Ek = "click" === jk.type && "http://www.w3.org/2000/svg" === kk.namespaceURI ? Uk.findIndex((kk => HT(kk, "button") || HT(kk, "a"))) : -1;
              Ek > 0 && (Yk = Yk || Uk.slice(0, Ek + 1).some((kk => !Qc(kk) || wc(kk))));
              const Gk = [],
                Lk = {};
              let Dk, bk = !1,
                Bk = !1;
              if (iw(Uk, (kk => {
                  const Rk = Qc(kk);
                  if (HT(kk, "a") && !rk && !(null == Qk ? void 0 : Qk.includes("href"))) {
                    const jk = kk.getAttribute("href");
                    bk = !!(Rk && jk && Gc(jk)) && (Tk ? AY(jk) : jk)
                  }
                  Ej(xT(kk), "ph-no-capture") && (Bk = !0), Gk.push(function(kk, Rk, jk, rk) {
                    let Yk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
                    const Qk = kk.tagName.toLowerCase(),
                      wk = {
                        tag_name: Qk
                      };
                    fT.indexOf(Qk) > -1 && !jk && (wk.$el_text = "a" === Qk.toLowerCase() || "button" === Qk.toLowerCase() ? eA(1024, Lc(kk)) : eA(1024, NT(kk)));
                    const Tk = xT(kk);
                    Rk || (null == rk ? void 0 : rk.includes("class")) || 0 >= Tk.length || (wk.classes = Tk.filter((function(kk) {
                      return "" !== kk
                    }))), iw(kk.attributes, (function(jk) {
                      var Qk;
                      if ((!wc(kk) || -1 !== ["name", "id", "class", "aria-label"].indexOf(jk.name)) && !(null == rk ? void 0 : rk.includes(jk.name)) && !Rk && Gc(jk.value) && (!Kj(Qk = jk.name) || "_ngcontent" !== Qk.substring(0, 10) && "_nghost" !== Qk.substring(0, 7))) {
                        let kk = jk.value;
                        "class" === jk.name && (kk = tT(kk).join(" ")), wk["attr__" + jk.name] = eA(1024, "href" === jk.name && Yk ? AY(kk) : kk)
                      }
                    }));
                    let ck = 1,
                      yk = 1,
                      Uk = kk;
                    for (; Uk = WA(Uk);) ck++, Uk.tagName === kk.tagName && yk++;
                    return wk.nth_child = ck, wk.nth_of_type = yk, wk
                  }(kk, rk, Yk, Qk, Tk)), iw(function(kk) {
                    if (!Qc(kk)) return {};
                    const Rk = {};
                    return iw(kk.attributes, (function(kk) {
                      if (kk.name && 0 === kk.name.indexOf("data-ph-capture-attribute")) {
                        const jk = kk.name.replace("data-ph-capture-attribute-", ""),
                          rk = kk.value;
                        jk && rk && Gc(rk) && (Rk[jk] = rk)
                      }
                    })), Rk
                  }(kk), ((kk, Rk) => {
                    ({}).hasOwnProperty.call(Lk, Rk) || (Lk[Rk] = kk)
                  }))
                })), Bk) return {
                props: {},
                explicitNoCapture: Bk
              };
              if (Ek > 0 && (kk = Uk[Ek], Gk.splice(0, Ek)), Yk || (Gk[0].$el_text = HT(kk, "a") || HT(kk, "button") ? Lc(kk) : NT(kk)), bk) {
                var Ik, dk;
                Gk[0].attr__href = bk;
                const kk = null === (Ik = vc(bk)) || void 0 === Ik ? void 0 : Ik.host,
                  Rk = null == WR || null === (dk = WR.location) || void 0 === dk ? void 0 : dk.host;
                kk && Rk && kk !== Rk && (Dk = bk)
              }
              return {
                props: Vw((Sk = jk.type, {
                  $event_type: Sk,
                  $ce_version: 1
                }), wk ? {} : {
                  $elements: Gk
                }, {
                  $elements_chain: (lk = Gk, dj(lk) ? function(kk) {
                    return kk.map((kk => {
                      var Rk, jk;
                      let rk = "";
                      if (kk.tag_name && (rk += kk.tag_name), kk.attr_class) {
                        kk.attr_class.sort();
                        for (const Rk of kk.attr_class) rk += `.${Rk.replace(/"/g,"")}`
                      }
                      const Yk = IY(IY(IY(IY({}, kk.text ? {
                          text: kk.text
                        } : {}), {}, {
                          "nth-child": null !== (Rk = kk.nth_child) && void 0 !== Rk ? Rk : 0,
                          "nth-of-type": null !== (jk = kk.nth_of_type) && void 0 !== jk ? jk : 0
                        }, kk.href ? {
                          href: kk.href
                        } : {}), kk.attr_id ? {
                          attr_id: kk.attr_id
                        } : {}), kk.attributes),
                        Qk = {};
                      return sw(Yk).sort(((kk, Rk) => {
                        let [jk] = kk, [rk] = Rk;
                        return function(kk, Rk) {
                          return Rk > kk ? -1 : kk > Rk ? 1 : 0
                        }(jk, rk)
                      })).forEach((kk => {
                        let [Rk, jk] = kk;
                        return Qk[bc(Rk.toString())] = bc(jk.toString())
                      })), rk += ":", rk += sw(Qk).map((kk => {
                        let [Rk, jk] = kk;
                        return `${Rk}="${jk}"`
                      })).join(""), rk
                    })).join(";")
                  }(function(kk) {
                    return kk.map((kk => {
                      var Rk, jk;
                      const rk = {
                        text: null === (Rk = kk.$el_text) || void 0 === Rk ? void 0 : Rk.slice(0, 400),
                        tag_name: kk.tag_name,
                        href: null === (jk = kk.attr__href) || void 0 === jk ? void 0 : jk.slice(0, 2048),
                        attr_class: Bc(kk),
                        attr_id: kk.attr__id,
                        nth_child: kk.nth_child,
                        nth_of_type: kk.nth_of_type,
                        attributes: {}
                      };
                      return sw(kk).filter((kk => {
                        let [Rk] = kk;
                        return 0 === Rk.indexOf("attr__")
                      })).forEach((kk => {
                        let [Rk, jk] = kk;
                        return rk.attributes[Rk] = jk
                      })), rk
                    }))
                  }(lk)) : "")
                }, (null === (ck = Gk[0]) || void 0 === ck ? void 0 : ck.$el_text) ? {
                  $el_text: null === (yk = Gk[0]) || void 0 === yk ? void 0 : yk.$el_text
                } : {}, Dk && "click" === jk.type ? {
                  $external_click_url: Dk
                } : {}, Lk),
                target: kk
              };
              var lk, Sk
            }(rk, {
              e: kk,
              maskAllElementAttributes: Yk.maskAllElementAttributes,
              maskAllText: Yk.maskAllText,
              elementAttributeIgnoreList: Yk.element_attribute_ignorelist,
              elementsChainAsString: this._elementsChainAsString,
              disableCaptureUrlHashes: Yk.disableCaptureUrlHashes
            });
            if (Qk) return !1;
            const Tk = this.getElementSelectors(rk, wk);
            if (Tk && Tk.length > 0 && (jk.$element_selectors = Tk), Rk === hA) {
              const Rk = kk.type || "clipboard";
              if ("paste" !== Rk) {
                var yk, Uk;
                const kk = null == WR || null === (yk = WR.getSelection()) || void 0 === yk ? void 0 : yk.toString(),
                  Rk = JT(kk);
                if (!Rk) return !1;
                jk.$selected_content = Rk, jk.$clipboard_text_length = null !== (Uk = null == kk ? void 0 : kk.length) && void 0 !== Uk ? Uk : 0
              }
              jk.$copy_type = Rk
            }
            return null === (ck = this._client) || void 0 === ck || ck.capture(Rk, jk), !0
          }
        }
        isBrowserSupported() {
          return lj(null == kj ? void 0 : kj.querySelectorAll)
        }
      },
      MA = class {
        constructor(kk) {
          this._instance = kk
        }
        refresh(kk) {
          const Rk = this._instance.config,
            jk = Sj(Rk.autocapture) ? Rk.autocapture : void 0;
          kk.enabled = !!Rk.autocapture, kk.rageclick = Rk.rageclick, kk.maskAllElementAttributes = Rk.mask_all_element_attributes, kk.maskAllText = Rk.mask_all_text, kk.disableCaptureUrlHashes = Rk.disable_capture_url_hashes, kk.getCurrentUrl = Rk.get_current_url, kk.remoteRequestsDisabled = this._instance._shouldDisableFlags(), kk.url_allowlist = null == jk ? void 0 : jk.url_allowlist, kk.url_ignorelist = null == jk ? void 0 : jk.url_ignorelist, kk.dom_event_allowlist = null == jk ? void 0 : jk.dom_event_allowlist, kk.element_allowlist = null == jk ? void 0 : jk.element_allowlist, kk.css_selector_allowlist = null == jk ? void 0 : jk.css_selector_allowlist, kk.css_selector_ignorelist = null == jk ? void 0 : jk.css_selector_ignorelist, kk.element_attribute_ignorelist = null == jk ? void 0 : jk.element_attribute_ignorelist, kk.capture_copied_text = null == jk ? void 0 : jk.capture_copied_text
        }
      };
    const kC = vw("[ExceptionAutocapture]"),
      RC = () => {},
      jC = kk => {
        var Rk;
        if (lj(kk)) return null !== (Rk = kk.__posthog_layer__) && void 0 !== Rk ? Rk : kk.__rrweb_layer__
      };

    function rC(kk, Rk, jk) {
      try {
        if (!(Rk in kk)) return RC;
        const rk = {
            next: kk[Rk]
          },
          Yk = jk((function() {
            for (var kk = arguments.length, Rk = new Array(kk), jk = 0; jk < kk; jk++) Rk[jk] = arguments[jk];
            return rk.next.apply(this, Rk)
          }));
        return lj(Yk) && (Yk.prototype = Yk.prototype || {}, Object.defineProperties(Yk, {
          __posthog_wrapped__: {
            enumerable: !1,
            value: !0
          },
          __posthog_layer__: {
            enumerable: !1,
            value: rk
          }
        })), kk[Rk] = Yk, () => {
          if (kk[Rk] === Yk) return void(kk[Rk] = rk.next);
          let jk = kk[Rk],
            Qk = jC(jk);
          for (; Qk;) {
            if (Qk.next === Yk) return void(Qk.next = rk.next);
            jk = Qk.next, Qk = jC(jk)
          }
        }
      } catch (kk) {
        return RC
      }
    }
    const YC = vw("[TracingHeaders]"),
      QC = vw("[Web Vitals]"),
      wC = 9e5,
      TC = ["CLS", "FCP", "INP", "LCP"],
      cC = ["INP", "LCP"],
      yC = ["interactionTarget", "interactionType", "inputDelay", "processingDuration", "presentationDelay", "loadState", "target", "url", "timeToFirstByte", "resourceLoadDelay", "resourceLoadDuration", "elementRenderDelay", "largestShiftTarget", "largestShiftTime", "largestShiftValue", "firstByteToFCP"],
      UC = "disabled",
      AC = "lazy_loading",
      CC = vw("[SessionRecording]"),
      EC = [HR, ZR, oR, tR, XR, xR, JR, NR, vR],
      GC = vw("[Heatmaps]");

    function LC(kk) {
      return Sj(kk) && "clientX" in kk && "clientY" in kk && Fj(kk.clientX) && Fj(kk.clientY)
    }
    const DC = vw("[Product Tours]"),
      bC = kk => {
        var Rk;
        return !kk.config.disable_product_tours && !!(null === (Rk = kk.persistence) || void 0 === Rk ? void 0 : Rk.get_property(Vk))
      },
      BC = ["$set_once", "$set"],
      IC = vw("[SiteApps]"),
      dC = "Error while initializing PostHog app with config id ",
      lC = (kk, Rk) => (null == kk ? void 0 : kk.then) ? kk.then(Rk) : Rk(kk),
      SC = "SDK is not enabled or survey functionality is not yet loaded",
      qC = "Disabled. Not loading surveys.";
    var nC = class {
      constructor(kk, Rk) {
        this._configSource = kk, this._initialClientState = Rk, this.name = lA, this._surveyEventReceiver = null, this._surveyManager = null, this._isInitializingSurveys = !1, this._surveyInitializationFailed = !1, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks = [], this._getSurveysInFlightPromise = null, this._lastSurveyRefreshFailedAt = null, this._disposed = !1, this._renderTimeouts = new Set, this.onRemoteConfig = kk => {
          if (this._disposed) return;
          if (this._config.disableSurveys) return;
          if (!kk.ok) return this._surveyInitializationFailed = !0, this._notifyActiveMatchingSurveyCallbacks({
            isLoaded: !1,
            error: "Remote config unavailable. Not loading surveys."
          }), AA.warn("Remote config unavailable. Not loading surveys.");
          const Rk = kk.config.surveys;
          if (zj(Rk)) return AA.warn("Flags not loaded yet. Not loading surveys.");
          this._isSurveysEnabled = Zj(Rk) ? Rk : Rk.length > 0, AA.info(`flags response received, isSurveysEnabled: ${this._isSurveysEnabled}`), this.loadIfEnabled()
        }, this._notifyActiveMatchingSurveyCallbacks = kk => {
          this._activeMatchingSurveyCallbacks.slice().forEach((Rk => this._notifyActiveMatchingSurveyCallback(Rk, kk)))
        }
      }
      setup(kk) {
        if (!this._disposed) return this._initializingClient = kk, lC(kk.kv.initialize(), (() => {
          if (this._initializingClient !== kk || this._disposed) return;
          this._initializingClient = void 0, this._client = kk;
          const Rk = kk.onRemoteConfig(this.onRemoteConfig);
          this._disposed ? Rk.dispose() : (this._remoteConfigSubscription = Rk, this.loadIfEnabled())
        }))
      }
      dispose() {
        var kk, Rk, jk, rk, Yk;
        this._disposed || (this._disposed = !0, this._initializingClient = void 0, this._client = void 0, null === (kk = this._remoteConfigSubscription) || void 0 === kk || kk.dispose(), this._remoteConfigSubscription = void 0, null === (Rk = this._surveyEventReceiver) || void 0 === Rk || Rk.dispose(), this._surveyEventReceiver = null, null === (jk = this._surveyManager) || void 0 === jk || null === (rk = jk.dispose) || void 0 === rk || rk.call(jk), this._surveyManager = null, this._surveyCallbacks = [], this._activeMatchingSurveyCallbacks.forEach((kk => {
          kk.active = !1
        })), this._activeMatchingSurveyCallbacks = [], null === (Yk = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === Yk || Yk.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0, this._getSurveysInFlightPromise = null, this._renderTimeouts.forEach((kk => clearTimeout(kk))), this._renderTimeouts.clear())
      }
      get _config() {
        return this._configSource.get()
      }
      initialize() {
        this.loadIfEnabled()
      }
      reset() {
        var kk, Rk;
        null === (kk = this._surveyManager) || void 0 === kk || null === (Rk = kk.clearInMemoryInProgressSurveyState) || void 0 === Rk || Rk.call(kk);
        try {
          var jk;
          null === (jk = this._surveyEventReceiver) || void 0 === jk || jk.reset(), localStorage.removeItem("lastSeenSurveyDate");
          const kk = [];
          for (let Rk = 0; Rk < localStorage.length; Rk++) {
            const jk = localStorage.key(Rk);
            ((null == jk ? void 0 : jk.startsWith("seenSurvey_")) || (null == jk ? void 0 : jk.startsWith("inProgressSurvey_"))) && kk.push(jk)
          }
          kk.forEach((kk => localStorage.removeItem(kk)))
        } catch (kk) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      loadIfEnabled() {
        if (this._disposed || !this._client) return;
        const kk = this._config;
        if (this._surveyManager) return;
        if (this._isInitializingSurveys) return void AA.info("Already initializing surveys, skipping...");
        if (kk.disableSurveys) return void AA.info(qC);
        if (kk.cookielessMode && this._configSource.isOptedOut()) return void AA.info("Not loading surveys in cookieless mode without consent.");
        const Rk = this._configSource.getExtensions();
        if (!Rk) return void this._handleSurveyLoadError("PostHog Extensions not found.");
        if (nj(this._isSurveysEnabled) && !kk.advancedEnableSurveys) return;
        const jk = this._isSurveysEnabled || kk.advancedEnableSurveys;
        this._isInitializingSurveys = !0, this._surveyInitializationFailed = !1;
        try {
          const kk = Rk.generateSurveys;
          if (kk) return this._completeSurveyInitialization(kk, jk), void(this._isInitializingSurveys = !1);
          const rk = Rk.loadExternalDependency;
          if (!rk) return this._handleSurveyLoadError(iR), void(this._isInitializingSurveys = !1);
          rk((kk => {
            try {
              if (this._disposed) return;
              const Rk = this._configSource.getExtensions();
              kk || !(null == Rk ? void 0 : Rk.generateSurveys) ? this._handleSurveyLoadError("Could not load surveys script", kk) : this._completeSurveyInitialization(Rk.generateSurveys, jk)
            } finally {
              this._isInitializingSurveys = !1
            }
          }))
        } catch (kk) {
          throw this._isInitializingSurveys = !1, this._handleSurveyLoadError("Error initializing surveys", kk), kk
        }
      }
      _completeSurveyInitialization(kk, Rk) {
        var jk, rk;
        if (this._disposed) return;
        this._surveyManager = kk(Rk), this._surveyEventReceiver = this._configSource.createEventReceiver(this._notifyActiveMatchingSurveyCallbacks);
        const Yk = null === (jk = null !== (rk = this._client) && void 0 !== rk ? rk : this._initialClientState) || void 0 === jk ? void 0 : jk.kv.get(TR);
        Yk && this._registerEventOrActionBasedSurveys(Yk), AA.info("Surveys loaded successfully"), this._startActiveMatchingSurveyConditions(), this._notifyActiveMatchingSurveyCallbacks(), this._notifySurveyCallbacks({
          isLoaded: !0
        })
      }
      _handleSurveyLoadError(kk, Rk) {
        this._surveyInitializationFailed = !0, AA.error(kk, Rk), this._notifyActiveMatchingSurveyCallbacks({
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
          this._surveyCallbacks = this._surveyCallbacks.filter((Rk => Rk !== kk))
        }
      }
      getSurveys(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var jk;
        const rk = null !== (jk = this._client) && void 0 !== jk ? jk : this._initialClientState;
        if (!rk || this._disposed) return;
        if (this._config.disableSurveys) return AA.info(qC), kk([]);
        const Yk = rk.kv.get(TR);
        if (Yk && !Rk) return kk(Yk, {
          isLoaded: !0
        }), void(this._shouldBackgroundRefreshSurveys() && this.getSurveys((() => {}), !0));
        if (this._getSurveysInFlightPromise) return void this._getSurveysInFlightPromise.then((Rk => {
          let {
            surveys: jk,
            context: rk
          } = Rk;
          this._disposed || kk(jk, rk)
        })).catch((kk => AA.error("Error in survey callback", kk)));
        const Qk = this._sendSurveysRequest("/api/surveys/", {
          method: "GET",
          query: {
            token: rk.projectToken
          },
          sentAt: "query",
          timeoutMs: this._config.requestTimeoutMs
        }).then((kk => {
          try {
            return this._handleSurveyResponse(rk, kk)
          } catch (kk) {
            return AA.error("Error processing surveys response", kk), this._handleSurveyResponse(rk, {
              statusCode: 0,
              error: kk
            })
          }
        }), (kk => this._handleSurveyResponse(rk, {
          statusCode: 0,
          error: kk
        })));
        this._getSurveysInFlightPromise = Qk;
        const wk = () => {
          this._getSurveysInFlightPromise === Qk && (this._getSurveysInFlightPromise = null)
        };
        Qk.then((Rk => {
          wk(), this._disposed || (this._notifyActiveMatchingSurveyCallbacks(Rk.context), kk(Rk.surveys, Rk.context))
        }), wk).catch((kk => AA.error("Error in survey callback", kk)))
      }
      _sendSurveysRequest(kk, Rk) {
        const jk = this._client;
        return jk ? jk.sendRequest(kk, Rk) : new Promise((kk => kk({
          statusCode: 0,
          error: new Error(SC)
        })))
      }
      _handleSurveyResponse(kk, Rk) {
        if (this._disposed) return {
          surveys: [],
          context: {
            isLoaded: !1,
            error: SC
          }
        };
        const jk = Rk.statusCode;
        if (200 !== jk || !Rk.json) {
          const kk = `Surveys API could not be loaded, status: ${jk}`;
          return 0 !== jk ? AA.error(kk) : Rk.error || AA.warn(kk), this._lastSurveyRefreshFailedAt = Date.now(), {
            surveys: [],
            context: {
              isLoaded: !1,
              error: kk
            }
          }
        }
        this._lastSurveyRefreshFailedAt = null;
        const rk = Rk.json.surveys || [];
        return kk.kv.set({
          [TR]: rk,
          [cR]: Date.now()
        }), this._registerEventOrActionBasedSurveys(rk), {
          surveys: rk,
          context: {
            isLoaded: !0
          }
        }
      }
      _registerEventOrActionBasedSurveys(kk) {
        var Rk;
        const jk = kk.filter((kk => function(kk) {
          return !(!kk.start_date || kk.end_date)
        }(kk) && (kA(kk) || function(kk) {
          var Rk;
          return !!(null === (Rk = kk.conditions) || void 0 === Rk || null === (Rk = Rk.actions) || void 0 === Rk || null === (Rk = Rk.values) || void 0 === Rk ? void 0 : Rk.length)
        }(kk))));
        null === (Rk = this._surveyEventReceiver) || void 0 === Rk || Rk.replace(jk)
      }
      _shouldBackgroundRefreshSurveys() {
        return this._isSurveyCacheStale() && !this._getSurveysInFlightPromise && !this._isSurveyRefreshBackingOff()
      }
      _isSurveyCacheStale() {
        var kk, Rk;
        const jk = null === (kk = null !== (Rk = this._client) && void 0 !== Rk ? Rk : this._initialClientState) || void 0 === kk ? void 0 : kk.kv.get(cR);
        return Fj(jk) && Date.now() - jk > 3e5
      }
      _isSurveyRefreshBackingOff() {
        return Fj(this._lastSurveyRefreshFailedAt) && 3e5 > Date.now() - this._lastSurveyRefreshFailedAt
      }
      markSurveyAsSeen(kk, Rk) {
        var jk;
        const rk = {
          id: kk,
          current_iteration: null !== (jk = null == Rk ? void 0 : Rk.iteration) && void 0 !== jk ? jk : null
        };
        CA(rk);
        try {
          localStorage.setItem("lastSeenSurveyDate", (new Date).toISOString())
        } catch (kk) {}
        this._notifyActiveMatchingSurveyCallbacks()
      }
      _notifySurveyCallbacks(kk) {
        for (const Rk of this._surveyCallbacks) try {
          if (!kk.isLoaded) return Rk([], kk);
          this.getSurveys(Rk)
        } catch (kk) {
          AA.error("Error in survey callback", kk)
        }
      }
      getActiveMatchingSurveys(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!zj(this._surveyManager)) return this._surveyManager.getActiveMatchingSurveys(kk, Rk);
        AA.warn("init was not called")
      }
      onActiveMatchingSurveysChanged(kk) {
        var Rk, jk;
        if (this._disposed) return () => {};
        const rk = {
          callback: kk,
          active: !0,
          revision: 0
        };
        this._activeMatchingSurveyCallbacks.push(rk), this._startActiveMatchingSurveyConditions();
        const Yk = null === (Rk = null !== (jk = this._client) && void 0 !== jk ? jk : this._initialClientState) || void 0 === Rk ? void 0 : Rk.kv.get(TR);
        return this._config.disableSurveys || !this._surveyManager && this._surveyInitializationFailed && !this._isInitializingSurveys || !Yk && !zj(this._lastSurveyRefreshFailedAt) && !this._getSurveysInFlightPromise ? this._notifyActiveMatchingSurveyCallback(rk, {
          isLoaded: !1
        }) : this._surveyManager && this._notifyActiveMatchingSurveyCallback(rk), () => {
          var kk;
          rk.active = !1, this._activeMatchingSurveyCallbacks = this._activeMatchingSurveyCallbacks.filter((kk => kk !== rk)), 0 === this._activeMatchingSurveyCallbacks.length && (null === (kk = this._activeMatchingSurveyConditionsUnsubscribe) || void 0 === kk || kk.call(this), this._activeMatchingSurveyConditionsUnsubscribe = void 0)
        }
      }
      _startActiveMatchingSurveyConditions() {
        var kk, Rk, jk;
        this._surveyManager && this._activeMatchingSurveyCallbacks.length > 0 && (null !== (kk = this._activeMatchingSurveyConditionsUnsubscribe) && void 0 !== kk || (this._activeMatchingSurveyConditionsUnsubscribe = null === (Rk = (jk = this._configSource).onMatchingConditionsChanged) || void 0 === Rk ? void 0 : Rk.call(jk, this._notifyActiveMatchingSurveyCallbacks)))
      }
      _notifyActiveMatchingSurveyCallback(kk, Rk) {
        if (this._disposed || !kk.active) return;
        const jk = ++kk.revision,
          rk = rk => {
            if (!this._disposed && kk.active && jk === kk.revision) try {
              const jk = null != Rk ? Rk : {
                  isLoaded: !0
                },
                Yk = JSON.stringify([rk, jk]);
              if (Yk === kk.lastResult) return;
              kk.lastResult = Yk, kk.callback(rk, jk)
            } catch (kk) {
              AA.error("Error in active matching surveys callback", kk)
            }
          };
        try {
          Rk && !Rk.isLoaded ? rk([]) : this.getActiveMatchingSurveys(rk)
        } catch (kk) {
          AA.error("Error in active matching surveys callback", kk)
        }
      }
      _getSurveyById(kk) {
        let Rk = null;
        return this.getSurveys((jk => {
          var rk;
          Rk = null !== (rk = jk.find((Rk => Rk.id === kk))) && void 0 !== rk ? rk : null
        })), Rk
      }
      _checkSurveyEligibility(kk) {
        if (zj(this._surveyManager)) return {
          eligible: !1,
          reason: SC
        };
        const Rk = "string" == typeof kk ? this._getSurveyById(kk) : kk;
        return Rk ? this._surveyManager.checkSurveyEligibility(Rk) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      _checkSurveyRenderability(kk) {
        if (!this._configSource.isCapturing()) return {
          eligible: !1,
          reason: "PostHog is not capturing, so a survey response cannot be recorded"
        };
        if (zj(this._surveyManager)) return {
          eligible: !1,
          reason: SC
        };
        const Rk = "string" == typeof kk ? this._getSurveyById(kk) : kk;
        return Rk ? this._surveyManager.checkSurveyRenderability(Rk) : {
          eligible: !1,
          reason: "Survey not found"
        }
      }
      canRenderSurvey(kk) {
        if (zj(this._surveyManager)) return AA.warn("init was not called"), {
          visible: !1,
          disabledReason: SC
        };
        const Rk = this._checkSurveyRenderability(kk);
        return {
          visible: Rk.eligible,
          disabledReason: Rk.reason
        }
      }
      canRenderSurveyAsync(kk, Rk) {
        return zj(this._surveyManager) ? (AA.warn("init was not called"), Promise.resolve({
          visible: !1,
          disabledReason: SC
        })) : new Promise((jk => {
          this.getSurveys((Rk => {
            var rk;
            const Yk = null !== (rk = Rk.find((Rk => Rk.id === kk))) && void 0 !== rk ? rk : null;
            if (Yk) {
              const kk = this._checkSurveyRenderability(Yk);
              jk({
                visible: kk.eligible,
                disabledReason: kk.reason
              })
            } else jk({
              visible: !1,
              disabledReason: "Survey not found"
            })
          }), Rk)
        }))
      }
      renderSurvey(kk, Rk, jk) {
        var rk;
        if (!this._configSource.isCapturing()) return;
        if (zj(this._surveyManager)) return void AA.warn("init was not called");
        const Yk = "string" == typeof kk ? this._getSurveyById(kk) : kk;
        if (!(null == Yk ? void 0 : Yk.id)) return void AA.warn("Survey not found");
        if (!EA.includes(Yk.type)) return void AA.warn(`Surveys of type ${Yk.type} cannot be rendered in the app`);
        const Qk = null == kj ? void 0 : kj.querySelector(Rk);
        if (Qk) {
          if (null === (rk = Yk.appearance) || void 0 === rk ? void 0 : rk.surveyPopupDelaySeconds) {
            AA.info(`Rendering survey ${Yk.id} with delay of ${Yk.appearance.surveyPopupDelaySeconds} seconds`);
            const kk = setTimeout((() => {
              var Rk, rk;
              this._renderTimeouts.delete(kk), !this._disposed && this._configSource.isCapturing() && (AA.info(`Rendering survey ${Yk.id} with delay of ${null===(Rk=Yk.appearance)||void 0===Rk?void 0:Rk.surveyPopupDelaySeconds} seconds`), null === (rk = this._surveyManager) || void 0 === rk || rk.renderSurvey(Yk, Qk, jk), AA.info(`Survey ${Yk.id} rendered`))
            }), 1e3 * Yk.appearance.surveyPopupDelaySeconds);
            return void this._renderTimeouts.add(kk)
          }
          this._surveyManager.renderSurvey(Yk, Qk, jk)
        } else AA.warn("Survey element not found")
      }
      displaySurvey(kk, Rk) {
        var jk;
        if (!this._configSource.isCapturing()) return;
        if (zj(this._surveyManager)) return void AA.warn("init was not called");
        const rk = this._getSurveyById(kk);
        if (!rk) return void AA.warn("Survey not found");
        let Yk = rk;
        if ((null === (jk = rk.appearance) || void 0 === jk ? void 0 : jk.surveyPopupDelaySeconds) && Rk.ignoreDelay && (Yk = IY(IY({}, rk), {}, {
            appearance: IY(IY({}, rk.appearance), {}, {
              surveyPopupDelaySeconds: 0
            })
          })), Rk.displayType !== Fy && Rk.initialResponses && AA.warn("initialResponses is only supported for popover surveys. prefill will not be applied."), !1 === Rk.ignoreConditions) {
          const kk = this._checkSurveyEligibility(rk);
          if (!kk.eligible) return void AA.warn("Survey is not eligible to be displayed: ", kk.reason)
        }
        Rk.displayType !== Hy ? this._surveyManager.handlePopoverSurvey(Yk, Rk) : this.renderSurvey(Yk, Rk.selector, Rk.properties)
      }
      cancelPendingSurvey(kk) {
        zj(this._surveyManager) ? AA.warn("init was not called") : this._surveyManager.cancelSurvey(kk)
      }
      handlePageUnload() {
        var kk, Rk;
        null === (kk = this._surveyManager) || void 0 === kk || null === (Rk = kk.handlePageUnload) || void 0 === Rk || Rk.call(kk)
      }
    };

    function KC(kk, Rk, jk) {
      if (zj(kk)) return !1;
      switch (jk) {
        case "exact":
          return kk === Rk;
        case "contains": {
          const jk = Rk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/_/g, ".").replace(/%/g, ".*");
          return new RegExp(jk, "i").test(kk)
        }
        case "regex":
          try {
            return new RegExp(Rk).test(kk)
          } catch (kk) {
            return !1
          }
        default:
          return !1
      }
    }
    var aC = class {
        constructor(kk) {
          this._instance = kk, this._actionRegistry = new Set, this._actionEvents = new Set, this._debugEventEmitter = new mU, this._checkStep = (kk, Rk) => this._checkStepEvent(kk, Rk) && this._checkStepUrl(kk, Rk) && this._checkStepElement(kk, Rk) && this._checkStepProperties(kk, Rk), this._checkStepEvent = (kk, Rk) => !(null == Rk ? void 0 : Rk.event) || (null == kk ? void 0 : kk.event) === (null == Rk ? void 0 : Rk.event)
        }
        init() {
          var kk, Rk;
          nj(null === (kk = this._instance) || void 0 === kk ? void 0 : kk._addCaptureHook) || (this._captureHookUnsubscribe = null === (Rk = this._instance) || void 0 === Rk ? void 0 : Rk._addCaptureHook(((kk, Rk) => {
            this.on(kk, Rk)
          })))
        }
        dispose() {
          var kk, Rk;
          null === (kk = this._captureHookUnsubscribe) || void 0 === kk || kk.call(this), this._captureHookUnsubscribe = void 0, null === (Rk = this._instance) || void 0 === Rk || null === (Rk = Rk.autocapture) || void 0 === Rk || Rk.setElementSelectors(new Set, this), this._debugEventEmitter = new mU
        }
        register(kk) {
          var Rk, jk;
          if (!nj(null === (Rk = this._instance) || void 0 === Rk ? void 0 : Rk._addCaptureHook) && (kk.forEach((kk => {
              var Rk;
              this._actionRegistry.add(kk), null === (Rk = kk.steps) || void 0 === Rk || Rk.forEach((kk => {
                this._actionEvents.add((null == kk ? void 0 : kk.event) || "")
              }))
            })), null === (jk = this._instance) || void 0 === jk ? void 0 : jk.autocapture)) {
            const kk = new Set;
            this._actionRegistry.forEach((Rk => {
              var jk;
              null === (jk = Rk.steps) || void 0 === jk || jk.forEach((Rk => {
                (null == Rk ? void 0 : Rk.selector) && kk.add(Rk.selector)
              }))
            })), this._instance.autocapture.setElementSelectors(kk, this)
          }
        }
        replace(kk) {
          this._actionRegistry.clear(), this._actionEvents.clear(), this.register(kk)
        }
        on(kk, Rk) {
          null != Rk && 0 != kk.length && (this._actionEvents.has(kk) || this._actionEvents.has(Rk.event)) && this._actionRegistry.forEach((kk => {
            this._checkAction(Rk, kk) && this._debugEventEmitter.emit("actionCaptured", kk.name)
          }))
        }
        _addActionHook(kk) {
          this.onAction("actionCaptured", (Rk => kk(Rk)))
        }
        _checkAction(kk, Rk) {
          if (null == (null == Rk ? void 0 : Rk.steps)) return !1;
          for (const jk of Rk.steps)
            if (this._checkStep(kk, jk)) return !0;
          return !1
        }
        onAction(kk, Rk) {
          return this._debugEventEmitter.on(kk, Rk)
        }
        _checkStepUrl(kk, Rk) {
          if (null == Rk ? void 0 : Rk.url) {
            var jk;
            const rk = null == kk || null === (jk = kk.properties) || void 0 === jk ? void 0 : jk.$current_url;
            if (!rk || "string" != typeof rk) return !1;
            if (!KC(rk, Rk.url, Rk.url_matching || "contains")) return !1
          }
          return !0
        }
        _checkStepElement(kk, Rk) {
          return !!this._checkStepHref(kk, Rk) && !!this._checkStepText(kk, Rk) && !!this._checkStepSelector(kk, Rk)
        }
        _checkStepHref(kk, Rk) {
          var jk;
          if (!(null == Rk ? void 0 : Rk.href)) return !0;
          const rk = this._getElementsList(kk);
          if (rk.length > 0) return rk.some((kk => KC(kk.href, Rk.href, Rk.href_matching || "exact")));
          const Yk = (null == kk || null === (jk = kk.properties) || void 0 === jk ? void 0 : jk.$elements_chain) || "";
          return !!Yk && KC(function(kk) {
            const Rk = kk.match(/(?::|")href="(.*?)"/);
            return Rk ? Rk[1] : ""
          }(Yk), Rk.href, Rk.href_matching || "exact")
        }
        _checkStepText(kk, Rk) {
          var jk;
          if (!(null == Rk ? void 0 : Rk.text)) return !0;
          const rk = this._getElementsList(kk);
          if (rk.length > 0) return rk.some((kk => KC(kk.text, Rk.text, Rk.text_matching || "exact") || KC(kk.$el_text, Rk.text, Rk.text_matching || "exact")));
          const Yk = (null == kk || null === (jk = kk.properties) || void 0 === jk ? void 0 : jk.$elements_chain) || "";
          return !!Yk && (Qk = function(kk) {
            const Rk = [],
              jk = /(?::|")text="(.*?)"/g;
            let rk;
            for (; !zj(rk = jk.exec(kk));) Rk.includes(rk[1]) || Rk.push(rk[1]);
            return Rk
          }(Yk), wk = Rk.text, Tk = Rk.text_matching || "exact", Qk.some((kk => KC(kk, wk, Tk))));
          var Qk, wk, Tk
        }
        _checkStepSelector(kk, Rk) {
          var jk, rk;
          if (!(null == Rk ? void 0 : Rk.selector)) return !0;
          const Yk = null == kk || null === (jk = kk.properties) || void 0 === jk ? void 0 : jk.$element_selectors;
          if (null == Yk ? void 0 : Yk.includes(Rk.selector)) return !0;
          const Qk = (null == kk || null === (rk = kk.properties) || void 0 === rk ? void 0 : rk.$elements_chain) || "";
          if (Rk.selector_regex && Qk) try {
            return new RegExp(Rk.selector_regex).test(Qk)
          } catch (kk) {
            return !1
          }
          return !1
        }
        _getElementsList(kk) {
          var Rk;
          return null == (null == kk || null === (Rk = kk.properties) || void 0 === Rk ? void 0 : Rk.$elements) ? [] : null == kk ? void 0 : kk.properties.$elements
        }
        _checkStepProperties(kk, Rk) {
          return !(null == Rk ? void 0 : Rk.properties) || 0 === Rk.properties.length || YA(Rk.properties.reduce(((kk, Rk) => {
            const jk = dj(Rk.value) ? Rk.value.map(String) : null != Rk.value ? [String(Rk.value)] : [];
            return kk[Rk.key] = {
              values: jk,
              operator: Rk.operator || "exact"
            }, kk
          }), {}), null == kk ? void 0 : kk.properties)
        }
      },
      pC = class {
        constructor(kk, Rk) {
          var jk, rk;
          this._pendingActivatedItems = [], this._instance = kk, this._onActivationChanged = Rk, this._eventToItems = new Map, this._cancelEventToItems = new Map, this._actionToItems = new Map, this._sessionIdUnsubscribe = null === (jk = this._instance) || void 0 === jk || null === (rk = jk.onSessionId) || void 0 === rk ? void 0 : rk.call(jk, (kk => this._onSessionIdChanged(kk)))
        }
        _shouldPersistArmedActivation(kk) {
          return !1
        }
        _getActivationTimestampsKey() {
          return null
        }
        _writeActivationTimestamps(kk) {}
        _clearActivationTimestampsStore() {}
        _doesEventMatchFilter(kk, Rk) {
          return !!kk && YA(kk.propertyFilters, null == Rk ? void 0 : Rk.properties)
        }
        _buildEventToItemMap(kk, Rk) {
          const jk = new Map;
          return kk.forEach((kk => {
            var rk;
            null === (rk = kk.conditions) || void 0 === rk || null === (rk = rk[Rk]) || void 0 === rk || null === (rk = rk.values) || void 0 === rk || rk.forEach((Rk => {
              if (null == Rk ? void 0 : Rk.name) {
                const rk = jk.get(Rk.name) || [];
                rk.push(kk.id), jk.set(Rk.name, rk)
              }
            }))
          })), jk
        }
        _getMatchingItems(kk, Rk, jk) {
          const rk = (jk === By ? this._eventToItems : this._cancelEventToItems).get(kk);
          let Yk = [];
          return this._getItems((kk => {
            Yk = kk.filter((kk => null == rk ? void 0 : rk.includes(kk.id)))
          })), Yk.filter((rk => {
            var Yk;
            const Qk = null === (Yk = rk.conditions) || void 0 === Yk || null === (Yk = Yk[jk]) || void 0 === Yk || null === (Yk = Yk.values) || void 0 === Yk ? void 0 : Yk.find((Rk => Rk.name === kk));
            return this._doesEventMatchFilter(Qk, Rk)
          }))
        }
        register(kk) {
          this._register(kk, !1)
        }
        replace(kk) {
          this._register(kk, !0)
        }
        _register(kk, Rk) {
          var jk;
          nj(null === (jk = this._instance) || void 0 === jk ? void 0 : jk._addCaptureHook) || (this._setupEventBasedItems(kk, Rk), this._setupActionBasedItems(kk, Rk))
        }
        _setupActionBasedItems(kk, Rk) {
          const jk = kk.filter((kk => {
            var Rk;
            return null === (Rk = kk.conditions) || void 0 === Rk || null === (Rk = Rk.actions) || void 0 === Rk || null === (Rk = Rk.values) || void 0 === Rk ? void 0 : Rk.length
          }));
          var rk;
          if (Rk && this._actionToItems.clear(), 0 === jk.length) return void(Rk && (null === (rk = this._actionMatcher) || void 0 === rk || rk.replace([])));
          this._actionMatcher || (this._actionMatcher = new aC(this._instance), this._actionMatcher.init(), this._actionMatcher._addActionHook((kk => this.onAction(kk))));
          const Yk = [];
          jk.forEach((kk => {
            var Rk;
            null === (Rk = kk.conditions) || void 0 === Rk || null === (Rk = Rk.actions) || void 0 === Rk || Rk.values.forEach((Rk => {
              if (Yk.push(Rk), Rk.name) {
                var jk;
                const rk = null !== (jk = this._actionToItems.get(Rk.name)) && void 0 !== jk ? jk : [];
                rk.includes(kk.id) || rk.push(kk.id), this._actionToItems.set(Rk.name, rk)
              }
            }))
          })), Rk ? this._actionMatcher.replace(Yk) : this._actionMatcher.register(Yk)
        }
        _mergeItemMaps(kk, Rk) {
          Rk.forEach(((Rk, jk) => {
            var rk;
            const Yk = null !== (rk = kk.get(jk)) && void 0 !== rk ? rk : [];
            Rk.forEach((kk => {
              Yk.includes(kk) || Yk.push(kk)
            })), kk.set(jk, Yk)
          }))
        }
        _setupEventBasedItems(kk, Rk) {
          var jk, rk;
          const Yk = kk.filter((kk => {
              var Rk, jk;
              return (null === (Rk = kk.conditions) || void 0 === Rk ? void 0 : Rk.events) && (null === (jk = kk.conditions) || void 0 === jk || null === (jk = jk.events) || void 0 === jk || null === (jk = jk.values) || void 0 === jk ? void 0 : jk.length) > 0
            })),
            Qk = kk.filter((kk => {
              var Rk, jk;
              return (null === (Rk = kk.conditions) || void 0 === Rk ? void 0 : Rk.cancelEvents) && (null === (jk = kk.conditions) || void 0 === jk || null === (jk = jk.cancelEvents) || void 0 === jk || null === (jk = jk.values) || void 0 === jk ? void 0 : jk.length) > 0
            })),
            wk = this._buildEventToItemMap(kk, By),
            Tk = this._buildEventToItemMap(kk, Iy);
          Rk ? (this._eventToItems = wk, this._cancelEventToItems = Tk) : (this._mergeItemMaps(this._eventToItems, wk), this._mergeItemMaps(this._cancelEventToItems, Tk)), (0 !== Yk.length || 0 !== Qk.length || kk.some((kk => {
            var Rk;
            return null === (Rk = kk.conditions) || void 0 === Rk || null === (Rk = Rk.actions) || void 0 === Rk || null === (Rk = Rk.values) || void 0 === Rk ? void 0 : Rk.length
          }))) && (null !== (jk = this._captureHookUnsubscribe) && void 0 !== jk || (this._captureHookUnsubscribe = null === (rk = this._instance) || void 0 === rk ? void 0 : rk._addCaptureHook(((kk, Rk) => {
            this.onEvent(kk, Rk)
          }))))
        }
        onEvent(kk, Rk) {
          var jk, rk;
          const Yk = this._getLogger(),
            Qk = (null == Rk || null === (jk = Rk.properties) || void 0 === jk ? void 0 : jk.$survey_id) || (null == Rk || null === (rk = Rk.properties) || void 0 === rk ? void 0 : rk.$product_tour_id);
          if (Qk && this.getActivatedIds().includes(Qk)) {
            const jk = this._activationOutcome(kk, Qk, Rk);
            if ("consume" === jk) return Yk.info("event consumed activated item, removing it", {
              event: kk,
              itemId: Qk
            }), void this._deactivateItems([Qk]);
            if ("persist" === jk) return Yk.info("shown item promoted to persisted activation", {
              event: kk,
              itemId: Qk
            }), this._persistActivation(Qk), void this._clearActivationTimestamps([Qk])
          }
          if (this._cancelEventToItems.has(kk)) {
            const jk = this._getMatchingItems(kk, Rk, Iy);
            jk.length > 0 && (Yk.info("cancel event matched, cancelling items", {
              event: kk,
              itemsToCancel: jk.map((kk => kk.id))
            }), this._deactivateItems(jk.map((kk => kk.id))), jk.forEach((kk => this._cancelPendingItem(kk.id))))
          }
          if (!this._eventToItems.has(kk)) return;
          Yk.info("event name matched", {
            event: kk,
            eventPayload: Rk,
            items: this._eventToItems.get(kk)
          });
          const wk = this._getMatchingItems(kk, Rk, By);
          this._activateItems(wk.map((kk => kk.id)))
        }
        onAction(kk) {
          this._actionToItems.has(kk) && this._activateItems(this._actionToItems.get(kk) || [])
        }
        _activateItems(kk) {
          var Rk, jk;
          if (0 === kk.length) return;
          const rk = !!(null === (Rk = this._instance) || void 0 === Rk || null === (jk = Rk.get_session_id) || void 0 === jk ? void 0 : jk.call(Rk)),
            Yk = [];
          for (const Qk of kk) rk && this._shouldPersistArmedActivation(Qk) ? this._persistActivation(Qk) && this._recordActivationTimestamp(Qk) : Yk.push(Qk);
          Yk.length > 0 && (this._pendingActivatedItems = [...new Set([...this._pendingActivatedItems, ...Yk])]), this._getLogger().info("updating activated items", {
            activatedItems: this.getActivatedIds()
          }), this._notifyActivationChanged()
        }
        _persistActivation(kk) {
          this._pendingActivatedItems = this._pendingActivatedItems.filter((Rk => Rk !== kk));
          const Rk = this._getPersistedActivatedIds();
          return !Rk.includes(kk) && (this._setActivatedItems([...Rk, kk]), this._stampActivationSession(), !0)
        }
        _deactivateItems(kk) {
          const Rk = new Set(kk);
          this._pendingActivatedItems = this._pendingActivatedItems.filter((kk => !Rk.has(kk)));
          const jk = this._getRawPersistedActivatedIds(),
            rk = jk.filter((kk => !Rk.has(kk)));
          rk.length !== jk.length && (this._setActivatedItems(rk), 0 === rk.length && this._clearActivationSession()), this._clearActivationTimestamps(kk), this._notifyActivationChanged()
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
          const Rk = this._getActivationTimestampsKey();
          if (!Rk) return {};
          const jk = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.props[Rk];
          return jk && "object" == typeof jk ? jk : {}
        }
        _recordActivationTimestamp(kk) {
          if (!this._getActivationTimestampsKey()) return;
          const Rk = this._getRawActivationTimestamps();
          this._writeActivationTimestamps(IY(IY({}, Rk), {}, {
            [kk]: Date.now()
          }))
        }
        _clearActivationTimestamps(kk) {
          if (!this._getActivationTimestampsKey()) return;
          const Rk = this._getRawActivationTimestamps(),
            jk = {};
          let rk = !1;
          for (const [Yk, Qk] of Object.entries(Rk)) kk.includes(Yk) ? rk = !0 : jk[Yk] = Qk;
          rk && (qj(jk) ? this._clearActivationTimestampsStore() : this._writeActivationTimestamps(jk))
        }
        _clearAllActivationTimestamps() {
          this._getActivationTimestampsKey() && this._clearActivationTimestampsStore()
        }
        getActivationTimestamp(kk) {
          if (!this._getPersistedActivatedIds().includes(kk)) return;
          const Rk = this._getRawActivationTimestamps()[kk];
          return Fj(Rk) ? Rk : void 0
        }
        _getRawPersistedActivatedIds() {
          var kk;
          const Rk = this._getActivatedKey();
          return (null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.props[Rk]) || []
        }
        _getPersistedActivatedIds() {
          var kk, Rk, jk;
          const rk = this._getRawPersistedActivatedIds();
          if (0 === rk.length) return [];
          const Yk = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.props[this._getActivatedSessionKey()],
            Qk = null === (Rk = this._instance) || void 0 === Rk || null === (jk = Rk.get_session_id) || void 0 === jk ? void 0 : jk.call(Rk);
          return Qk && Yk === Qk ? rk : []
        }
        _stampActivationSession() {
          var kk, Rk;
          const jk = null === (kk = this._instance) || void 0 === kk || null === (Rk = kk.get_session_id) || void 0 === Rk ? void 0 : Rk.call(kk);
          jk && this._setActivatedSession(jk)
        }
        _clearActivationSession() {
          this._clearActivatedSession()
        }
        _onSessionIdChanged(kk) {
          var Rk;
          const jk = null === (Rk = this._instance) || void 0 === Rk || null === (Rk = Rk.persistence) || void 0 === Rk ? void 0 : Rk.props[this._getActivatedSessionKey()];
          if (jk && jk !== kk) {
            const kk = this._getRawPersistedActivatedIds(),
              Rk = this._getRawActivationTimestamps();
            kk.length > 0 && (this._setActivatedItems([]), kk.filter((kk => Fj(Rk[kk]))).forEach((kk => this._cancelPendingItem(kk)))), this._clearActivationSession(), this._clearAllActivationTimestamps(), kk.length > 0 && this._notifyActivationChanged()
          }
        }
        getActivatedIds() {
          return [...new Set([...this._getPersistedActivatedIds(), ...this._pendingActivatedItems])].filter((kk => !this._isItemPermanentlyIneligible(kk)))
        }
        dispose() {
          var kk, Rk, jk;
          null === (kk = this._sessionIdUnsubscribe) || void 0 === kk || kk.call(this), this._sessionIdUnsubscribe = void 0, null === (Rk = this._captureHookUnsubscribe) || void 0 === Rk || Rk.call(this), this._captureHookUnsubscribe = void 0, null === (jk = this._actionMatcher) || void 0 === jk || jk.dispose(), this._actionMatcher = void 0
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
      zC = class extends pC {
        constructor(kk, Rk) {
          super(kk, Rk)
        }
        _getActivatedKey() {
          return yR
        }
        _getActivatedSessionKey() {
          return UR
        }
        _getActivationTimestampsKey() {
          return AR
        }
        _writeActivationTimestamps(kk) {
          var Rk;
          null === (Rk = this._instance) || void 0 === Rk || null === (Rk = Rk.persistence) || void 0 === Rk || Rk.register({
            $surveys_activated_timestamps: kk
          })
        }
        _clearActivationTimestampsStore() {
          var kk;
          null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk || kk.unregister("$surveys_activated_timestamps")
        }
        _shouldPersistArmedActivation(kk) {
          var Rk;
          let jk;
          this._getItems((Rk => {
            jk = Rk.find((Rk => Rk.id === kk))
          }));
          const rk = null == jk || null === (Rk = jk.appearance) || void 0 === Rk ? void 0 : Rk.surveyPopupDelaySeconds;
          return Fj(rk) && rk > 0
        }
        _getShownEventName() {
          return qy
        }
        _getItems(kk) {
          var Rk;
          null === (Rk = this._instance) || void 0 === Rk || Rk.getSurveys(kk)
        }
        _cancelPendingItem(kk) {
          var Rk;
          null === (Rk = this._instance) || void 0 === Rk || Rk.cancelPendingSurvey(kk)
        }
        _getLogger() {
          return AA
        }
        _setActivatedItems(kk) {
          var Rk;
          null === (Rk = this._instance) || void 0 === Rk || null === (Rk = Rk.persistence) || void 0 === Rk || Rk.register({
            $surveys_activated: kk
          })
        }
        _setActivatedSession(kk) {
          var Rk;
          null === (Rk = this._instance) || void 0 === Rk || null === (Rk = Rk.persistence) || void 0 === Rk || Rk.register({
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
        _activationOutcome(kk, Rk, jk) {
          var rk;
          if (kk === Ky && !1 === (null == jk || null === (rk = jk.properties) || void 0 === rk ? void 0 : rk.$survey_completed)) return "ignore";
          let Yk;
          return this._getItems((kk => {
            Yk = kk.find((kk => kk.id === Rk))
          })), !Yk || function(kk) {
            var Rk;
            return kA(kk) && !!(null === (Rk = kk.conditions) || void 0 === Rk || null === (Rk = Rk.events) || void 0 === Rk ? void 0 : Rk.repeatedActivation) || "always" === kk.schedule
          }(Yk) ? kk === qy ? "consume" : "ignore" : kk === qy ? "persist" : kk === ny || kk === Ky ? "consume" : "ignore"
        }
        getSurveys() {
          return this.getActivatedIds()
        }
        getEventToSurveys() {
          return this.getEventToItemsMap()
        }
      },
      FC = class {
        constructor(kk) {
          this._instance = kk
        }
        initialize() {}
        get(kk) {
          if ("string" == typeof kk) return this._instance.get_property(kk);
          const Rk = {};
          for (const jk of kk) {
            const kk = this._instance.get_property(jk);
            nj(kk) || (Rk[jk] = kk)
          }
          return Rk
        }
        set(kk, Rk) {
          this._instance.register("string" == typeof kk ? {
            [kk]: Rk
          } : kk)
        }
        remove(kk) {
          "string" != typeof kk ? kk.forEach((kk => this._instance.unregister(kk))) : this._instance.unregister(kk)
        }
      },
      HC = class {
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
          const kk = null == cj ? void 0 : cj.__PosthogExtensions__;
          if (!kk) return;
          const {
            generateSurveys: Rk,
            loadExternalDependency: jk
          } = kk;
          return {
            generateSurveys: Rk ? kk => Rk(this._instance, kk) : void 0,
            loadExternalDependency: jk ? kk => jk(this._instance, "surveys", kk) : void 0
          }
        }
        createEventReceiver(kk) {
          return new zC(this._instance, kk)
        }
        onMatchingConditionsChanged(kk) {
          const Rk = this._instance._addCaptureHook((Rk => {
              "$pageview" !== Rk && Rk !== qy && Rk !== ny && Rk !== Ky || kk()
            })),
            jk = () => kk();
          ew(WR, "PHSurveyShown", jk);
          let rk = !1;
          const Yk = this._instance.onFeatureFlags((() => {
            rk && kk()
          }));
          return rk = !0, () => {
            rk = !1, Rk(), Yk(), null == WR || WR.removeEventListener("PHSurveyShown", jk)
          }
        }
      };
    const ZC = (null == WR ? void 0 : WR.location) ? Vc(WR.location.hash, "__posthog") || Vc(location.hash, "state") : null,
      oC = "_postHogToolbarParams",
      tC = vw("[Toolbar]"),
      XC = vw("[FeatureFlags]"),
      xC = vw("[FeatureFlags]", {
        debugEnabled: !0
      }),
      JC = "\" failed. Feature flags didn't load in time.",
      NC = [502, 504],
      vC = ["click", "keydown", "wheel", "touchstart", "pointerdown"],
      fC = "connection_error",
      iC = kk => {
        const Rk = {};
        for (let jk = 0; kk.length > jk; jk++) Rk[kk[jk]] = !0;
        return Rk
      },
      VC = kk => {
        const Rk = {};
        for (const [jk, rk] of sw(kk || {})) rk && (Rk[jk] = rk);
        return Rk
      };
    var sC = class {
      constructor(kk) {
        this.name = "featureFlags", this._override_warning = !1, this.featureFlagEventHandlers = [], this._logger = XC, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._reloadingHandlers = [], this._pendingReloads = new Set, this._activeReloads = new Set, this._hasLoadedFlags = !1, this._requestInFlight = !1, this._requestGeneration = 0, this._reloadingDisabled = !1, this._additionalReloadRequested = !1, this._flagsLoadedFromRemote = !1, this._staleCacheRefreshTriggered = !1, this._consecutiveStatusZeroFailures = 0, this._hadUserInteraction = !1, this._onOnline = () => {
          const kk = this._hasStatusZeroCircuitBreakerTripped();
          this._consecutiveStatusZeroFailures = 0, kk && this.reloadFeatureFlags()
        }, this._refreshIfDue = () => {
          var kk, Rk;
          const jk = this._refreshIntervalMs,
            rk = null !== (kk = this._dueRefreshIntervalMs) && void 0 !== kk ? kk : jk;
          nj(jk) || nj(rk) || this._config.remoteRequestsDisabled || !this._document || "hidden" === this._document.visibilityState || Date.now() - (null !== (Rk = this._lastRefreshAt) && void 0 !== Rk ? Rk : 0) < rk || (this._dueRefreshIntervalMs = this._hadUserInteraction || !this._config.idleRefreshBackoff ? jk : Math.min(2 * rk, 36e5), this._hadUserInteraction = !1, this.reloadFeatureFlags(), this._scheduleNextRefresh())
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
        return this._initializingClient = kk, this._logger = kk.logger.createLogger("[FeatureFlags]"), lC(kk.kv.initialize(), (() => {
          this._initializingClient === kk && (this._initializingClient = void 0, this._client = kk, this._finishSetup(kk))
        }))
      }
      _finishSetup(kk) {
        var Rk;
        if (this._client === kk) return this._window && ew(this._window, "online", this._onOnline), this._syncAutomaticRefresh(), this._dynamicProperties = kk.registerDynamicEventProperties((() => this._isCacheStale() ? this._baseEventProperties : this._eventPropertiesWithFlagValues)), this._crossTabPersistenceUnsubscribe = null === (Rk = this._crossTabPersistence) || void 0 === Rk ? void 0 : Rk.onCrossTabFeatureFlagChange((() => {
          this._clearBootstrapState(), this._rebuildEventProperties(), this._fireFeatureFlagsCallbacks()
        })), this._rebuildEventProperties(), this.initialize()
      }
      _resumeConfiguredInterval() {
        this._hadUserInteraction = !0, this._dueRefreshIntervalMs = this._refreshIntervalMs, this._refreshIfDue()
      }
      _syncAutomaticRefresh() {
        var kk;
        const Rk = this._config.refreshIntervalMs,
          jk = !this._config.remoteRequestsDisabled && this._document && !nj(Rk) && Rk > 0 ? Rk : void 0;
        this._config.idleRefreshBackoff || (this._dueRefreshIntervalMs = jk), jk !== this._refreshIntervalMs && (this._stopAutomaticRefresh(), nj(jk) || (this._refreshIntervalMs = jk, this._dueRefreshIntervalMs = jk, this._scheduleNextRefresh(), (null === (kk = this._document) || void 0 === kk ? void 0 : kk.addEventListener) && (ew(this._document, lk, this._onVisibilityChange), fw(vC, (kk => {
          ew(this._document, kk, this._onUserInteraction, {
            capture: !0
          })
        })))))
      }
      _scheduleNextRefresh() {
        nj(this._refreshIntervalMs) || (nj(this._refreshInterval) || clearInterval(this._refreshInterval), this._lastRefreshAt = Date.now(), this._refreshInterval = setInterval(this._refreshIfDue, this._refreshIntervalMs))
      }
      _stopAutomaticRefresh() {
        var kk, Rk;
        nj(this._refreshInterval) || (clearInterval(this._refreshInterval), this._refreshInterval = void 0, null === (kk = this._document) || void 0 === kk || null === (Rk = kk.removeEventListener) || void 0 === Rk || Rk.call(kk, "visibilitychange", this._onVisibilityChange), fw(vC, (kk => {
          var Rk, jk;
          null === (Rk = this._document) || void 0 === Rk || null === (jk = Rk.removeEventListener) || void 0 === jk || jk.call(Rk, kk, this._onUserInteraction, {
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
        var kk, Rk, jk;
        this._stopAutomaticRefresh(), this._requestGeneration++, this._additionalReloadRequested = !1, this._initializingClient = void 0, this._settleReloads(this._pendingReloads, "ij"), this._settleReloads(this._activeReloads, "ij"), this._client && (this._clearDebouncer(), null === (kk = this._dynamicProperties) || void 0 === kk || kk.dispose(), this._dynamicProperties = void 0, null === (Rk = this._crossTabPersistenceUnsubscribe) || void 0 === Rk || Rk.call(this), this._crossTabPersistenceUnsubscribe = void 0, this._reloadingHandlers = [], null === (jk = this._window) || void 0 === jk || jk.removeEventListener("online", this._onOnline), this._client = void 0)
      }
      get _config() {
        return this._configSource.get()
      }
      _prop(kk) {
        var Rk;
        return this._bootstrapState && kk in this._bootstrapState ? this._bootstrapState[kk] : null === (Rk = this._client) || void 0 === Rk ? void 0 : Rk.kv.get(kk)
      }
      _clearBootstrapState() {
        return !!this._bootstrapState && (this._bootstrapState = void 0, !0)
      }
      _fallBackToPersistedFlags() {
        var kk;
        return !nj(null === (kk = this._client) || void 0 === kk ? void 0 : kk.kv.get("$enabled_feature_flags")) && this._clearBootstrapState()
      }
      _set(kk) {
        this._persist((() => {
          var Rk;
          return null === (Rk = this._client) || void 0 === Rk ? void 0 : Rk.kv.set(kk)
        }))
      }
      _markCrossTabFeatureFlagSnapshot(kk, Rk, jk) {
        if (!this._crossTabPersistence || !kk.$enabled_feature_flags) return;
        const rk = this._prop("$enabled_feature_flags") || {},
          Yk = kk.$enabled_feature_flags || {},
          Qk = Rk.flags || Rk.featureFlags,
          wk = Rk.flags ? Object.entries(Rk.flags).filter((kk => {
            let [, Rk] = kk;
            return !(null == Rk ? void 0 : Rk.failed)
          })).map((kk => {
            let [Rk] = kk;
            return Rk
          })) : [],
          yk = !!Rk.errorsWhileComputingFlags && !!Rk.flags,
          Gk = yk ? wk : jk && !dj(Qk) ? Object.keys(Qk || {}) : Array.from(new Set([...Object.keys(rk), ...Object.keys(Yk)])),
          Lk = this._prop("$feature_flag_payloads") || {},
          Dk = kk.$feature_flag_payloads || {},
          bk = yk || jk ? Gk : Array.from(new Set([...Object.keys(Lk), ...Object.keys(Dk)])),
          Ik = !yk && !jk,
          dk = !!Ik || Gk,
          lk = !!Ik || bk,
          Sk = {
            [Tk]: dk,
            [Ek]: dk,
            [Bk]: lk
          };
        kk.$feature_flag_details && (Sk[ck] = dk);
        for (const Tk of [Ak, Uk, Ck]) nj(kk[Tk]) || (Sk[Tk] = !0);
        this._crossTabPersistence.markCrossTabFeatureFlagChanges(Sk)
      }
      _remove(kk) {
        this._persist((() => {
          var Rk;
          return null === (Rk = this._client) || void 0 === Rk ? void 0 : Rk.kv.remove(kk)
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
        for (const rk of [Tk, Bk, Ak, Ik]) {
          const Rk = this._prop(rk);
          nj(Rk) || (kk[rk] = Rk)
        }
        this._baseEventProperties = kk;
        const Rk = IY({}, kk),
          jk = this._prop(Ek);
        if (jk)
          for (const [rk, Yk] of Object.entries(jk)) Rk[`$feature/${rk}`] = Yk;
        this._eventPropertiesWithFlagValues = Rk
      }
      _isCacheStale() {
        const kk = this._config.cacheTtlMs;
        if (!kk || 0 >= kk) return !1;
        const Rk = this._prop(Uk);
        return "number" != typeof Rk || Date.now() - Rk > kk
      }
      _checkAndTriggerStaleRefresh() {
        return !!this._isCacheStale() && (this._staleCacheRefreshTriggered || this._requestInFlight || (this._staleCacheRefreshTriggered = !0, this._logger.warn("Feature flag cache is stale, triggering refresh..."), this.reloadFeatureFlags()), !0)
      }
      _getValidEvaluationEnvironments() {
        const kk = this._config.evaluationContexts;
        return (null == kk ? void 0 : kk.length) ? kk.filter((kk => {
          const Rk = kk && "string" == typeof kk && kk.trim().length > 0;
          return Rk || this._logger.error("Invalid evaluation context found:", kk, "Expected non-empty string"), Rk
        })) : []
      }
      _getValidFlagKeys() {
        const kk = this._config.flagKeys;
        if (!nj(kk)) return kk.filter((kk => {
          const Rk = kk && "string" == typeof kk && kk.trim().length > 0;
          return Rk || this._logger.error("Invalid flag key found:", kk, "Expected non-empty string"), Rk
        }))
      }
      initialize() {
        var kk, Rk;
        const jk = this._config,
          rk = null !== (kk = null === (Rk = jk.bootstrap) || void 0 === Rk ? void 0 : Rk.featureFlags) && void 0 !== kk ? kk : {};
        if (Object.keys(rk).length) {
          var Yk, Qk;
          const kk = null !== (Yk = null === (Qk = jk.bootstrap) || void 0 === Qk ? void 0 : Qk.featureFlagPayloads) && void 0 !== Yk ? Yk : {},
            Rk = Object.keys(rk).filter((kk => !nj(rk[kk]))).reduce(((kk, Rk) => (kk[Rk] = rk[Rk], kk)), {}),
            wk = Object.keys(kk).filter((kk => Rk[kk])).reduce(((Rk, jk) => (Rk[jk] = kk[jk], Rk)), {});
          return this._receivedFeatureFlags({
            featureFlags: Rk,
            featureFlagPayloads: wk
          }, void 0, {
            persist: !1
          })
        }
      }
      updateFlags(kk, Rk, jk) {
        var rk, Yk;
        const Qk = (null == jk ? void 0 : jk.merge) && null !== (rk = this._prop("$enabled_feature_flags")) && void 0 !== rk ? rk : {},
          wk = (null == jk ? void 0 : jk.merge) && null !== (Yk = this._prop("$feature_flag_payloads")) && void 0 !== Yk ? Yk : {},
          Tk = IY(IY({}, Qk), kk),
          ck = IY(IY({}, wk), Rk),
          yk = {};
        for (const [Uk, Ak] of Object.entries(Tk)) yk[Uk] = {
          key: Uk,
          enabled: GQ(Ak),
          variant: LQ(Ak),
          reason: void 0,
          metadata: nj(null == ck ? void 0 : ck[Uk]) ? void 0 : {
            id: 0,
            version: void 0,
            description: void 0,
            payload: ck[Uk]
          }
        };
        this._receivedFeatureFlags({
          flags: yk
        })
      }
      get hasLoadedFlags() {
        return this._hasLoadedFlags
      }
      getFlags() {
        return Object.keys(this.getFlagVariants())
      }
      getFlagsWithDetails() {
        const kk = this._prop(ck),
          Rk = this._prop(Ik),
          jk = this._prop(dk);
        if (!jk && !Rk) return kk || {};
        const rk = Vw({}, kk || {}),
          Yk = [...new Set([...Object.keys(jk || {}), ...Object.keys(Rk || {})])];
        for (const Tk of Yk) {
          var Qk, wk;
          const kk = rk[Tk],
            Yk = null == Rk ? void 0 : Rk[Tk],
            ck = nj(Yk) ? null !== (Qk = null == kk ? void 0 : kk.enabled) && void 0 !== Qk && Qk : !!Yk,
            yk = nj(Yk) ? null == kk ? void 0 : kk.variant : "string" == typeof Yk ? Yk : void 0,
            Uk = null == jk ? void 0 : jk[Tk],
            Ak = IY(IY({}, kk), {}, {
              enabled: ck,
              variant: ck ? null != yk ? yk : null == kk ? void 0 : kk.variant : void 0
            });
          ck !== (null == kk ? void 0 : kk.enabled) && (Ak.original_enabled = null == kk ? void 0 : kk.enabled), yk !== (null == kk ? void 0 : kk.variant) && (Ak.original_variant = null == kk ? void 0 : kk.variant), Uk && (Ak.metadata = IY(IY({}, null == kk ? void 0 : kk.metadata), {}, {
            payload: Uk,
            original_payload: null == kk || null === (wk = kk.metadata) || void 0 === wk ? void 0 : wk.payload
          })), rk[Tk] = Ak
        }
        return this._override_warning || (this._logger.warn(" Overriding feature flag details!", {
          flagDetails: kk,
          overriddenPayloads: jk,
          finalDetails: rk
        }), this._override_warning = !0), rk
      }
      getAllFeatureFlags() {
        const kk = this.getFlagVariants(),
          Rk = this.getFlagPayloads();
        return Object.keys(kk).map((jk => {
          const rk = kk[jk];
          return {
            key: jk,
            enabled: GQ(rk),
            variant: LQ(rk),
            payload: EQ(Rk[jk])
          }
        }))
      }
      getFlagVariants() {
        const kk = this._prop(Ek),
          Rk = this._prop(Ik);
        if (!Rk) return kk || {};
        const jk = Vw({}, kk || {}),
          rk = Object.keys(Rk);
        for (let Yk = 0; rk.length > Yk; Yk++) jk[rk[Yk]] = Rk[rk[Yk]];
        return this._override_warning || (this._logger.warn(" Overriding feature flags!", {
          enabledFlags: kk,
          overriddenFlags: Rk,
          finalFlags: jk
        }), this._override_warning = !0), jk
      }
      getFlagPayloads() {
        const kk = this._prop(Bk),
          Rk = this._prop(dk);
        if (!Rk) return kk || {};
        const jk = Vw({}, kk || {}),
          rk = Object.keys(Rk);
        for (let Yk = 0; rk.length > Yk; Yk++) jk[rk[Yk]] = Rk[rk[Yk]];
        return this._override_warning || (this._logger.warn(" Overriding feature flag payloads!", {
          flagPayloads: kk,
          overriddenPayloads: Rk,
          finalPayloads: jk
        }), this._override_warning = !0), jk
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
      _settleReloads(kk, Rk) {
        kk.forEach((kk => kk({
          status: Rk
        }))), kk.clear()
      }
      _clearDebouncer() {
        clearTimeout(this._reloadDebouncer), this._reloadDebouncer = void 0
      }
      onReloading(kk) {
        return this._reloadingHandlers.push(kk), () => {
          this._reloadingHandlers = this._reloadingHandlers.filter((Rk => Rk !== kk))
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
        this._remove(Dk)
      }
      _callFlagsEndpoint(kk) {
        var Rk;
        this._clearDebouncer();
        const jk = this._client;
        if (!jk || this._config.remoteRequestsDisabled || this._hasStatusZeroCircuitBreakerTripped()) return void this._settleReloads(this._pendingReloads, "skipped");
        if (this._requestInFlight) return void(this._additionalReloadRequested = !0);
        const rk = {
          token: jk.projectToken,
          distinct_id: jk.distinctId,
          groups: jk.groups,
          $anon_distinct_id: this.$anon_distinct_id,
          person_properties: IY(IY(IY({}, jk.initialPersonProperties), this._prop("$stored_person_properties") || {}), {}, {
            $lib: jk.library.name,
            $lib_version: jk.library.version
          }),
          group_properties: this._prop(Gk),
          timezone: tc()
        };
        nj(jk.deviceId) || (rk.$device_id = jk.deviceId), ((null == kk ? void 0 : kk.disableFlags) || this._config.featureFlagsDisabled) && (rk.disable_flags = !0);
        const Yk = this._getValidEvaluationEnvironments();
        Yk.length && (rk.evaluation_contexts = Yk);
        const Qk = this._getValidFlagKeys();
        nj(Qk) || (rk.flag_keys = Qk);
        const wk = this._config.onlyEvaluateSurveyFeatureFlags,
          Tk = "/flags/?v=2" + (wk ? "&only_evaluate_survey_feature_flags=true" : ""),
          ck = this._requestGeneration,
          Uk = this._pendingReloads;
        this._pendingReloads = new Set, this._activeReloads = Uk, this._requestInFlight = !0;
        const Ak = () => {
            this._additionalReloadRequested && (this._additionalReloadRequested = !1, this._callFlagsEndpoint())
          },
          Ck = kk => {
            var Rk, jk;
            const Yk = null !== (Rk = kk.json) && void 0 !== Rk ? Rk : {},
              Qk = 200 !== kk.statusCode;
            if (this._requestInFlight = !1, ck !== this._requestGeneration) return void Ak();
            if (this._trackStatusZeroReachability(kk.statusCode), Qk || this._additionalReloadRequested || (this.$anon_distinct_id = void 0), rk.disable_flags && !this._additionalReloadRequested) return void this._settleReloads(Uk, "skipped");
            this._flagsLoadedFromRemote = !Qk;
            const Tk = [];
            kk.error ? Tk.push(kk.error instanceof Error && "AbortError" === kk.error.name ? "timeout" : kk.error instanceof Error ? fC : "unknown_error") : 200 !== kk.statusCode && Tk.push(`api_error_${kk.statusCode}`), Yk.errorsWhileComputingFlags && Tk.push("errors_while_computing_flags");
            const Ck = !!(null === (jk = Yk.quotaLimited) || void 0 === jk ? void 0 : jk.includes("feature_flags"));
            Ck && Tk.push("quota_limited"), this._set({
              [yk]: Tk
            }), Ck ? this._logger.warn("You have hit your feature flags quota limit, and will not be able to load feature flags until the quota is reset.  Please visit https://posthog.com/docs/billing/limits-alerts to learn more.") : rk.disable_flags || this._receivedFeatureFlags(Yk, Qk, {
              partialResponse: wk
            }), this._settleReloads(Uk, rk.disable_flags ? "skipped" : Tk.length || !Yk.flags && !Yk.featureFlags ? "error" : "loaded"), Ak()
          },
          Ek = kk => {
            this._requestInFlight = !1, ck === this._requestGeneration ? (this._set({
              [yk]: [fC]
            }), this._logger.error("Feature flag request failed", kk), this._fallBackToPersistedFlags() && this._fireFeatureFlagsCallbacks(!0), this._settleReloads(Uk, "error"), Ak()) : Ak()
          };
        let Lk = null !== (Rk = this._config.requestMaxRetries) && void 0 !== Rk ? Rk : 1;
        const Dk = () => Lk > 0 && ck === this._requestGeneration,
          bk = () => {
            if (ck !== this._requestGeneration || !this._client || this._config.remoteRequestsDisabled) return this._requestInFlight = !1, this._settleReloads(Uk, "skipped"), void Ak();
            try {
              jk.sendRequest(Tk, {
                target: "flags",
                method: "POST",
                body: rk,
                compression: this._config.compression,
                sentAt: "body",
                timeoutMs: this._config.requestTimeoutMs
              }).then((kk => {
                if ((kk => NC.includes(kk.statusCode) || (kk => 0 === kk.statusCode && kk.error instanceof Error && "AbortError" === kk.error.name)(kk))(kk) && Dk()) return Lk--, void setTimeout(bk, 500);
                Ck(kk)
              })).catch(Ek)
            } catch (kk) {
              Ek(kk)
            }
          };
        bk()
      }
      _hasStatusZeroCircuitBreakerTripped() {
        return xc(this._consecutiveStatusZeroFailures, 3)
      }
      _trackStatusZeroReachability(kk) {
        this._consecutiveStatusZeroFailures = Jc(kk, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Feature flag requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped refreshing feature flags; will try again when connectivity changes.")))
      }
      getFeatureFlag(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var jk;
        if (Rk.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlag for key "' + kk + JC);
        if (this._checkAndTriggerStaleRefresh()) return;
        const rk = this.getFeatureFlagResult(kk, Rk);
        return null !== (jk = null == rk ? void 0 : rk.variant) && void 0 !== jk ? jk : null == rk ? void 0 : rk.enabled
      }
      getFeatureFlagDetails(kk) {
        return this.getFlagsWithDetails()[kk]
      }
      getFeatureFlagPayload(kk) {
        const Rk = this.getFeatureFlagResult(kk, {
          send_event: !1
        });
        return null == Rk ? void 0 : Rk.payload
      }
      getFeatureFlagResult(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Rk.fresh && !this._flagsLoadedFromRemote) return;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return void this._logger.warn('getFeatureFlagResult for key "' + kk + JC);
        if (this._checkAndTriggerStaleRefresh()) return;
        const jk = this.getFlagVariants(),
          rk = kk in jk,
          Yk = jk[kk],
          Qk = this.getFlagPayloads()[kk],
          wk = String(Yk),
          Tk = this._prop("$feature_flag_request_id") || void 0,
          ck = this._prop("$feature_flag_evaluated_at") || void 0;
        let yk, Uk = this._prop("$flag_call_reported") || {};
        if (this._config.deduplicateCallsPerSession) {
          var Ak;
          const kk = null === (Ak = this._client) || void 0 === Ak || null === (Ak = Ak.session) || void 0 === Ak ? void 0 : Ak.sessionId,
            Rk = this._prop(bk);
          kk && kk !== Rk && (Uk = {}, yk = kk)
        }
        if (!Rk.send_event && "send_event" in Rk) yk && this._set({
          [Dk]: Uk,
          [bk]: yk
        });
        else if (kk in Uk && Uk[kk].includes(wk)) yk && this._set({
          [Dk]: Uk,
          [bk]: yk
        });
        else {
          var Ck, Ek, Gk, Lk, Bk, Ik, dk, lk, Sk, qk, nk, Kk, ak;
          dj(Uk[kk]) ? Uk[kk].push(wk) : Uk[kk] = [wk], this._set(IY({
            [Dk]: Uk
          }, yk ? {
            [bk]: yk
          } : {}));
          const Rk = this.getFeatureFlagDetails(kk),
            jk = [...null !== (Ck = this._prop("$feature_flag_errors")) && void 0 !== Ck ? Ck : []];
          nj(Yk) && jk.push("flag_missing");
          const rk = {
            $feature_flag: kk,
            $feature_flag_response: Yk,
            $feature_flag_payload: null != Qk ? Qk : null,
            $feature_flag_request_id: Tk,
            $feature_flag_evaluated_at: ck,
            $feature_flag_bootstrapped_response: null !== (Ek = null === (Gk = this._config.bootstrap) || void 0 === Gk || null === (Gk = Gk.featureFlags) || void 0 === Gk ? void 0 : Gk[kk]) && void 0 !== Ek ? Ek : null,
            $feature_flag_bootstrapped_payload: null !== (Lk = null === (Bk = this._config.bootstrap) || void 0 === Bk || null === (Bk = Bk.featureFlagPayloads) || void 0 === Bk ? void 0 : Bk[kk]) && void 0 !== Lk ? Lk : null,
            $used_bootstrap_value: !this._flagsLoadedFromRemote
          };
          nj(null == Rk || null === (Ik = Rk.metadata) || void 0 === Ik ? void 0 : Ik.has_experiment) || (rk.$feature_flag_has_experiment = Rk.metadata.has_experiment), nj(null == Rk || null === (dk = Rk.metadata) || void 0 === dk ? void 0 : dk.version) || (rk.$feature_flag_version = Rk.metadata.version);
          const Ak = null !== (lk = null == Rk || null === (Sk = Rk.reason) || void 0 === Sk ? void 0 : Sk.description) && void 0 !== lk ? lk : null == Rk || null === (qk = Rk.reason) || void 0 === qk ? void 0 : qk.code;
          Ak && (rk.$feature_flag_reason = Ak), (null == Rk || null === (nk = Rk.metadata) || void 0 === nk ? void 0 : nk.id) && (rk.$feature_flag_id = Rk.metadata.id), nj(null == Rk ? void 0 : Rk.original_variant) && nj(null == Rk ? void 0 : Rk.original_enabled) || (rk.$feature_flag_original_response = nj(Rk.original_variant) ? Rk.original_enabled : Rk.original_variant), (null == Rk || null === (Kk = Rk.metadata) || void 0 === Kk ? void 0 : Kk.original_payload) && (rk.$feature_flag_original_payload = null == Rk || null === (ak = Rk.metadata) || void 0 === ak ? void 0 : ak.original_payload), jk.length && (rk.$feature_flag_error = jk.join(",")), this._captureFeatureFlagCalled(rk)
        }
        return rk ? {
          key: kk,
          enabled: !!Yk,
          variant: "string" == typeof Yk ? Yk : void 0,
          payload: EQ(Qk)
        } : void 0
      }
      _captureFeatureFlagCalled(kk) {
        try {
          var Rk;
          null === (Rk = this._client) || void 0 === Rk || Rk.capture("$feature_flag_called", kk)
        } catch (kk) {
          this._logger.error("Failed to capture feature flag call", kk)
        }
      }
      getRemoteConfigPayload(kk, Rk) {
        this._getRemoteConfigPayload(kk, Rk)
      }
      _getRemoteConfigPayload(kk, Rk) {
        var jk = this;
        return uj((function*() {
          const rk = jk._client;
          if (!rk) return;
          const Yk = {
              distinct_id: rk.distinctId,
              token: rk.projectToken,
              person_properties: {
                $lib: rk.library.name,
                $lib_version: rk.library.version
              }
            },
            Qk = jk._getValidEvaluationEnvironments();
          Qk.length && (Yk.evaluation_contexts = Qk);
          const wk = jk._getValidFlagKeys();
          let Tk;
          nj(wk) || (Yk.flag_keys = wk);
          try {
            var ck;
            const Rk = null === (ck = (yield rk.sendRequest("/flags/?v=2", {
              target: "flags",
              method: "POST",
              body: Yk,
              compression: jk._config.compression,
              sentAt: "body",
              timeoutMs: jk._config.requestTimeoutMs
            })).json) || void 0 === ck ? void 0 : ck.featureFlagPayloads;
            Tk = (null == Rk ? void 0 : Rk[kk]) || void 0
          } catch (kk) {
            return void jk._logger.error("Remote config feature flag request failed", kk)
          }
          try {
            Rk(Tk)
          } catch (kk) {
            jk._logger.error("Remote config feature flag callback failed", kk)
          }
        }))()
      }
      isFeatureEnabled(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (Rk.fresh && !this._flagsLoadedFromRemote) return Rk.defaultValue;
        if (!(this._hasLoadedFlags || this.getFlags() && this.getFlags().length > 0)) return this._logger.warn('isFeatureEnabled for key "' + kk + JC), Rk.defaultValue;
        const jk = this.getFeatureFlag(kk, Rk);
        return nj(jk) ? Rk.defaultValue : !!jk
      }
      addFeatureFlagsHandler(kk) {
        this.featureFlagEventHandlers.push(kk)
      }
      removeFeatureFlagsHandler(kk) {
        this.featureFlagEventHandlers = this.featureFlagEventHandlers.filter((Rk => Rk !== kk))
      }
      receivedFeatureFlags(kk, Rk, jk) {
        this._receivedFeatureFlags(kk, Rk, jk)
      }
      _receivedFeatureFlags(kk, Rk, jk) {
        if (!this._client) return;
        this._hasLoadedFlags = !0;
        const rk = function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
            Yk = arguments.length > 4 ? arguments[4] : void 0,
            Qk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : XC;
          const wk = ((kk, Rk) => {
              const jk = kk.flags;
              if (jk) {
                const Rk = Object.fromEntries(Object.keys(jk).map((kk => {
                    var Rk;
                    return [kk, null !== (Rk = jk[kk].variant) && void 0 !== Rk ? Rk : jk[kk].enabled]
                  }))),
                  rk = Object.fromEntries(Object.keys(jk).filter((kk => jk[kk].enabled)).filter((kk => {
                    var Rk;
                    return !nj(null === (Rk = jk[kk].metadata) || void 0 === Rk ? void 0 : Rk.payload)
                  })).map((kk => {
                    var Rk;
                    return [kk, null === (Rk = jk[kk].metadata) || void 0 === Rk ? void 0 : Rk.payload]
                  })));
                return IY(IY({}, kk), {}, {
                  featureFlags: Rk,
                  featureFlagPayloads: rk
                })
              }
              return kk.featureFlags && Rk.warn("Using an older version of the feature flags endpoint. Please upgrade your PostHog server to the latest version"), kk
            })(kk, Qk),
            yk = wk.flags,
            Gk = wk.featureFlags,
            Lk = wk.featureFlagPayloads;
          if (!Gk) return;
          const Dk = kk.requestId,
            bk = kk.evaluatedAt;
          if (dj(Gk)) {
            Qk.warn("v1 of the feature flags endpoint is deprecated. Please use the latest version.");
            const kk = {};
            if (Gk)
              for (let Rk = 0; Gk.length > Rk; Rk++) kk[Gk[Rk]] = !0;
            return {
              [Tk]: Gk,
              [Ek]: kk,
              [Ck]: !1
            }
          }
          let Ik = Gk,
            dk = Lk,
            lk = yk;
          if (null == Yk ? void 0 : Yk.partialResponse) {
            const kk = Object.keys(Ik),
              Yk = dk || {};
            Ik = IY(IY({}, Rk), Ik), dk = IY(IY({}, jk), Yk), kk.forEach((kk => {
              kk in Yk || null == dk || delete dk[kk]
            })), lk = IY(IY({}, rk), lk)
          } else if (kk.errorsWhileComputingFlags)
            if (yk) {
              const kk = new Set(Object.keys(yk).filter((kk => {
                var Rk;
                return !(null === (Rk = yk[kk]) || void 0 === Rk ? void 0 : Rk.failed)
              })));
              Ik = IY(IY({}, Rk), Object.fromEntries(Object.entries(Ik).filter((Rk => {
                let [jk] = Rk;
                return kk.has(jk)
              }))));
              const Yk = Object.fromEntries(Object.entries(dk || {}).filter((Rk => {
                let [jk] = Rk;
                return kk.has(jk)
              })));
              dk = IY(IY({}, jk), Yk), kk.forEach((kk => {
                kk in Yk || null == dk || delete dk[kk]
              })), lk = IY(IY({}, rk), Object.fromEntries(Object.entries(lk || {}).filter((Rk => {
                let [jk] = Rk;
                return kk.has(jk)
              }))))
            } else Ik = IY(IY({}, Rk), Ik), dk = IY(IY({}, jk), dk), lk = IY(IY({}, rk), lk);
          return IY(IY({
            [Tk]: Object.keys(VC(Ik)),
            [Ek]: Ik || {},
            [Bk]: dk || {},
            [ck]: lk || {},
            [Ck]: !0 === kk.minimalFlagCalledEvents
          }, Dk ? {
            [Ak]: Dk
          } : {}), bk ? {
            [Uk]: bk
          } : {})
        }(kk, this.getFlagVariants(), this.getFlagPayloads(), this.getFlagsWithDetails(), jk, this._logger);
        if (rk)
          if (!1 === (null == jk ? void 0 : jk.persist)) {
            const kk = !nj(this._client.kv.get(Ek));
            this._bootstrapState = rk, kk || this._set(rk)
          } else this._clearBootstrapState(), this._markCrossTabFeatureFlagSnapshot(rk, kk, !!(null == jk ? void 0 : jk.partialResponse)), this._set(rk);
        else Rk && this._fallBackToPersistedFlags();
        Rk || (this._staleCacheRefreshTriggered = !1), this._fireFeatureFlagsCallbacks(Rk)
      }
      override(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._logger.warn("override is deprecated. Please use overrideFeatureFlags instead."), this.overrideFeatureFlags({
          flags: kk,
          suppressWarning: Rk
        })
      }
      overrideFeatureFlags(kk) {
        this._overrideFeatureFlags(kk)
      }
      _overrideFeatureFlags(kk) {
        if (this._client) {
          if (!1 === kk) return this._remove([Ik, dk]), this._fireFeatureFlagsCallbacks(), void xC.info("All overrides cleared");
          if (dj(kk)) return this._set({
            [Ik]: iC(kk)
          }), this._fireFeatureFlagsCallbacks(), void xC.info("Flag overrides set", {
            flags: kk
          });
          if (kk && "object" == typeof kk && ("flags" in kk || "payloads" in kk)) {
            var Rk;
            const jk = kk;
            this._override_warning = Boolean(null !== (Rk = jk.suppressWarning) && void 0 !== Rk && Rk);
            const rk = {},
              Yk = jk.flags,
              Qk = jk.payloads;
            return Yk && (rk[Ik] = dj(Yk) ? iC(Yk) : Yk), Qk && (rk[dk] = Qk), Object.keys(rk).length && this._set(rk), !1 === Yk && !1 === Qk ? this._remove([Ik, dk]) : !1 === Yk ? this._remove(Ik) : !1 === Qk && this._remove(dk), this._fireFeatureFlagsCallbacks(), !1 === Yk ? xC.info("Flag overrides cleared") : Yk && xC.info("Flag overrides set", {
              flags: Yk
            }), void(!1 === Qk ? xC.info("Payload overrides cleared") : Qk && xC.info("Payload overrides set", {
              payloads: Qk
            }))
          }
          if (kk && "object" == typeof kk) return this._set({
            [Ik]: kk
          }), this._fireFeatureFlagsCallbacks(), void xC.info("Flag overrides set", {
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
            flags: Rk,
            flagVariants: jk
          } = this._prepareFeatureFlagsForCallbacks();
          try {
            kk(Rk, jk)
          } catch (kk) {
            this._logger.error("Error while running feature flags callback", kk)
          }
        }
        return () => this.removeFeatureFlagsHandler(kk)
      }
      updateEarlyAccessFeatureEnrollment(kk, Rk, jk) {
        var rk;
        const Yk = (this._prop("$early_access_features") || []).find((Rk => Rk.flagKey === kk)),
          Qk = {
            [`$feature_enrollment/${kk}`]: Rk
          },
          wk = {
            $feature_flag: kk,
            $feature_enrollment: Rk,
            $set: Qk
          };
        Yk && (wk.$early_access_feature_name = Yk.name), jk && (wk.$feature_enrollment_stage = jk);
        const ck = IY(IY({}, this.getFlagVariants()), {}, {
          [kk]: Rk
        });
        null === (rk = this._crossTabPersistence) || void 0 === rk || rk.markCrossTabFeatureFlagChanges({
          $active_feature_flags: [kk],
          $enabled_feature_flags: [kk],
          $stored_person_properties: Object.keys(Qk)
        }), this._set({
          [Tk]: Object.keys(VC(ck)),
          [Ek]: ck,
          [Lk]: IY(IY({}, this._prop("$stored_person_properties") || {}), Qk)
        }), this._fireFeatureFlagsCallbacks();
        try {
          var yk;
          null === (yk = this._client) || void 0 === yk || yk.capture("$feature_enrollment_update", wk)
        } catch (kk) {
          this._logger.error("Failed to capture early access feature enrollment", kk)
        }
      }
      getEarlyAccessFeatures(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          jk = arguments.length > 2 ? arguments[2] : void 0;
        const rk = this._prop(wk);
        !rk || Rk ? this._getEarlyAccessFeatures(kk, jk) : kk(rk)
      }
      _getEarlyAccessFeatures(kk, Rk) {
        var jk = this;
        return uj((function*() {
          const rk = jk._client;
          if (!rk) return;
          const Yk = Rk ? `&${Rk.map((kk=>`stage=${kk}`)).join("&")}` : "";
          let Qk;
          try {
            const kk = yield rk.sendRequest(`/api/early_access_features/?token=${rk.projectToken}${Yk}`, {
              target: "api",
              method: "GET",
              sentAt: "query"
            });
            if (!kk.json) return;
            Qk = kk.json.earlyAccessFeatures, jk._set({
              [wk]: Qk
            })
          } catch (kk) {
            return void jk._logger.error("Early access feature request failed", kk)
          }
          try {
            kk(Qk)
          } catch (kk) {
            jk._logger.error("Early access feature callback failed", kk)
          }
        }))()
      }
      _prepareFeatureFlagsForCallbacks() {
        const kk = this.getFlags(),
          Rk = this.getFlagVariants();
        return {
          flags: kk.filter((kk => Rk[kk])),
          flagVariants: Object.keys(Rk).filter((kk => Rk[kk])).reduce(((kk, jk) => (kk[jk] = Rk[jk], kk)), {})
        }
      }
      _fireFeatureFlagsCallbacks(kk) {
        this._rebuildEventProperties();
        const {
          flags: Rk,
          flagVariants: jk
        } = this._prepareFeatureFlagsForCallbacks();
        this.featureFlagEventHandlers.forEach((rk => {
          try {
            rk(Rk, jk, {
              errorsLoading: kk
            })
          } catch (kk) {
            this._logger.error("Error while running feature flags callback", kk)
          }
        }))
      }
      setPersonPropertiesForFlags(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this._setPersonPropertiesForFlags(kk, Rk)
      }
      _setPersonPropertiesForFlags(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const jk = this._prop("$stored_person_properties") || {},
          rk = (null == kk ? void 0 : kk.$set) || ((null == kk ? void 0 : kk.$set_once) ? {} : kk),
          Yk = null == kk ? void 0 : kk.$set_once,
          Qk = {};
        if (Yk)
          for (const wk in Yk)({}).hasOwnProperty.call(Yk, wk) && (wk in jk || (Qk[wk] = Yk[wk]));
        this._set({
          [Lk]: IY(IY(IY({}, jk), Qk), rk)
        }), Rk && this.reloadFeatureFlags()
      }
      unsetPersonPropertiesForFlags(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const jk = IY({}, this._prop("$stored_person_properties") || {});
        kk.forEach((kk => {
          delete jk[kk]
        })), this._set({
          [Lk]: jk
        }), Rk && this.reloadFeatureFlags()
      }
      resetPersonPropertiesForFlags() {
        let kk = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        this._remove(Lk), kk && this.reloadFeatureFlags()
      }
      setGroupPropertiesForFlags(kk) {
        let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const jk = this._prop("$stored_group_properties") || {},
          rk = IY({}, jk);
        for (const Yk of Object.keys(kk)) rk[Yk] = IY(IY({}, jk[Yk]), kk[Yk]);
        this._set({
          [Gk]: rk
        }), Rk && this.reloadFeatureFlags()
      }
      resetGroupPropertiesForFlags(kk) {
        if (kk) {
          const Rk = this._prop("$stored_group_properties") || {};
          this._set({
            [Gk]: IY(IY({}, Rk), {}, {
              [kk]: {}
            })
          })
        } else this._remove(Gk)
      }
      reset() {
        this._requestGeneration++, this._settleReloads(this._pendingReloads, "ij"), this._settleReloads(this._activeReloads, "ij"), this._additionalReloadRequested = !1, this._baseEventProperties = {}, this._eventPropertiesWithFlagValues = {}, this._bootstrapState = void 0, this._hasLoadedFlags = !1, this._reloadingDisabled = !1, this._flagsLoadedFromRemote = !1, this.$anon_distinct_id = void 0, this._clearDebouncer(), this._override_warning = !1, this._consecutiveStatusZeroFailures = 0
      }
    };
    const uC = vw("[FeatureFlags]");
    var PC = class {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this._loggedEvaluationEnvironmentsDeprecation = !1, this.update(kk, Rk)
      }
      update(kk, Rk) {
        this._snapshot = ((kk, Rk) => {
          var jk, rk, Yk, Qk, wk, Tk, ck, yk;
          return {
            bootstrap: {
              featureFlags: null !== (jk = null === (rk = kk.bootstrap) || void 0 === rk ? void 0 : rk.featureFlags) && void 0 !== jk ? jk : void 0,
              featureFlagPayloads: null !== (Yk = null === (Qk = kk.bootstrap) || void 0 === Qk ? void 0 : Qk.featureFlagPayloads) && void 0 !== Yk ? Yk : void 0
            },
            remoteRequestsDisabled: Rk,
            featureFlagsDisabled: !!kk.advanced_disable_feature_flags,
            onlyEvaluateSurveyFeatureFlags: !!kk.advanced_only_evaluate_survey_feature_flags,
            deduplicateCallsPerSession: !!kk.advanced_feature_flags_dedup_per_session,
            cacheTtlMs: kk.feature_flag_cache_ttl_ms,
            refreshIntervalMs: null !== (wk = kk.remote_config_refresh_interval_ms) && void 0 !== wk ? wk : 3e5,
            idleRefreshBackoff: nj(kk.remote_config_refresh_interval_ms),
            requestTimeoutMs: kk.feature_flag_request_timeout_ms,
            requestMaxRetries: Math.max(0, null !== (Tk = kk.feature_flag_request_max_retries) && void 0 !== Tk ? Tk : 1),
            compression: kk.disable_compression ? void 0 : "best-available",
            evaluationContexts: null !== (ck = null !== (yk = kk.evaluation_contexts) && void 0 !== yk ? yk : kk.evaluation_environments) && void 0 !== ck ? ck : [],
            flagKeys: dj(kk.flag_keys) ? kk.flag_keys : void 0
          }
        })(kk, Rk), !kk.evaluation_environments || kk.evaluation_contexts || this._loggedEvaluationEnvironmentsDeprecation || (uC.warn("evaluation_environments is deprecated. Use evaluation_contexts instead. evaluation_environments will be removed in a future version."), this._loggedEvaluationEnvironmentsDeprecation = !0), nj(kk.flag_keys) || dj(kk.flag_keys) || uC.error("Invalid flag_keys found:", kk.flag_keys, "Expected array of non-empty strings")
      }
      get() {
        return this._snapshot
      }
    };
    const mC = kk => Jj(kk) && ("RangeError" === kk.name && 0 === kk.message.indexOf("Maximum call stack size exceeded") || "InternalError" === kk.name && "too much recursion" === kk.message),
      hC = vw("[Error tracking]"),
      gC = "webkit-masked-url:",
      eC = [{
        value: "isolatedAPI.contexts.topHostname",
        exact: !1
      }, {
        value: "No response from target",
        exact: !0
      }],
      WC = ["chrome-extension://", "moz-extension://", "safari-extension:", "safari-web-extension:", gC],
      OC = ["__firefox__", "__gCrWeb"],
      MC = "Refusing to render web experiment since the viewer is a likely bot",
      kE = {
        icontains: (kk, Rk) => Rk.toLowerCase().indexOf(kk.toLowerCase()) > -1,
        not_icontains: (kk, Rk) => -1 === Rk.toLowerCase().indexOf(kk.toLowerCase()),
        regex: (kk, Rk) => RA(Rk, kk),
        not_regex: (kk, Rk) => !RA(Rk, kk),
        exact: (kk, Rk) => Rk === kk,
        is_not: (kk, Rk) => Rk !== kk
      },
      RE = vw("[Conversations]"),
      jE = "Conversations not available yet.";

    function rE(kk, Rk) {
      var jk, rk, Yk, Qk, wk, Tk, ck;
      const yk = null !== (jk = null == kk ? void 0 : kk.flushIntervalMs) && void 0 !== jk ? jk : 3e3,
        Uk = null !== (rk = null == kk ? void 0 : kk.maxBufferSize) && void 0 !== rk ? rk : 100,
        Ak = (null == Rk ? void 0 : Rk.consoleCapture) ? void 0 : null !== (Yk = null == kk ? void 0 : kk.maxLogsPerInterval) && void 0 !== Yk ? Yk : 1e3,
        Ck = nj(Ak) ? Math.max(Uk, 2048) : Math.max(Uk, Ak),
        Ek = IY(IY({}, function() {
          let kk = "",
            Rk = "";
          try {
            var jk;
            const rk = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : void 0,
              Yk = null == rk || null === (jk = rk.navigator) || void 0 === jk ? void 0 : jk.userAgent;
            Yk && ([kk, Rk] = Wr(Yk))
          } catch (kk) {}
          return function(kk, Rk) {
            const jk = function(kk) {
              if (kk) return {}.hasOwnProperty.call(lw, kk) ? lw[kk] : kk
            }(kk);
            return IY(IY({}, jk ? {
              "os.name": jk
            } : {}), Rk ? {
              "os.version": Rk
            } : {})
          }(kk, Rk)
        }()), null == kk ? void 0 : kk.resourceAttributes);
      return {
        serviceName: null !== (Qk = null !== (wk = null == Ek ? void 0 : Ek["service.name"]) && void 0 !== wk ? wk : null == kk ? void 0 : kk.serviceName) && void 0 !== Qk ? Qk : null == Rk ? void 0 : Rk.serviceNameDefault,
        serviceVersion: null !== (Tk = null == Ek ? void 0 : Ek["service.version"]) && void 0 !== Tk ? Tk : null == kk ? void 0 : kk.serviceVersion,
        environment: null !== (ck = null == Ek ? void 0 : Ek["deployment.environment"]) && void 0 !== ck ? ck : null == kk ? void 0 : kk.environment,
        resourceAttributes: Ek,
        beforeSend: null == kk ? void 0 : kk.beforeSend,
        flushIntervalMs: yk,
        maxBufferSize: Uk,
        maxQueueSize: Ck,
        maxBatchRecordsPerPost: 100,
        rateCapWindowMs: yk,
        maxLogsPerInterval: Ak,
        backgroundFlushBudgetMs: 0,
        terminationFlushBudgetMs: 0
      }
    }
    const YE = ["debug", "log", "warn", "error", "info"],
      QE = kk => {
        for (; null == kk ? void 0 : kk.__rrweb_original__;) kk = kk.__rrweb_original__;
        return kk
      },
      wE = "console",
      TE = "__posthogHandledLogsRequestError",
      cE = (kk, Rk) => {
        const jk = kk instanceof Error ? kk : new Error(Rk);
        return jk[TE] = !0, jk
      },
      yE = kk => !!kk && "object" == typeof kk && !0 === kk[TE];
    var UE = class {
      get _coreLogger() {
        var kk = this;
        return IY(IY({}, this._logger), {}, {
          error: function() {
            for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
            jk.some(yE) || kk._logger.error(...jk)
          }
        })
      }
      constructor(kk, Rk) {
        var jk;
        this._configSource = kk, this._getSdkContext = Rk, this.name = "logs", this._isLogsEnabled = !1, this._isLoaded = !1, this._isLoading = !1, this._logger = vw("[logs]"), this._queue = [], this._consoleQueue = [], this._consecutiveStatusZeroFailures = 0, this._setupStarted = !1, this._disposed = !1, this._consoleBuffer = [], this._consoleRecorderUnpatchers = [], this._isRecordingConsole = !1, this._isRecordingConsoleEntry = !1, this._listeningForReconnect = !1, this._onReconnect = () => {
          var kk, Rk;
          this._disposed || (this._consecutiveStatusZeroFailures = 0, null === (kk = this._core) || void 0 === kk || kk.onReconnect(), null === (Rk = this._consoleCore) || void 0 === Rk || Rk.onReconnect())
        }, this._isLogsEnabled = !!(null === (jk = kk.get()) || void 0 === jk ? void 0 : jk.captureConsoleLogs)
      }
      get _isRequestReady() {
        return !0
      }
      _getConsoleLoader() {}
      _listenForReconnect() {
        if (!this._listeningForReconnect) {
          try {
            this._window = typeof window > "u" ? void 0 : window
          } catch (rk) {
            this._window = void 0
          }
          this._window && (ew(this._window, "online", this._onReconnect), this._listeningForReconnect = !0)
        }
      }
      _buildCore(kk, Rk, jk, rk) {
        this._listenForReconnect();
        const Yk = rE(this._configSource.get(), jk);
        return [new Zw(this._createHost(kk, Rk), Yk, this._coreLogger, (() => this._getSdkContext()), (kk => kk()), void 0, rk), Yk]
      }
      _getCore() {
        const kk = this._configSource.get();
        var Rk;
        return this._core && this._resolvedFrom === kk || (null === (Rk = this._core) || void 0 === Rk || Rk.reset(), this._resolvedFrom = kk, [this._core, this._resolvedConfig] = this._buildCore((() => this._queue), (kk => {
          this._queue = kk
        }))), this._core
      }
      _getConsoleCore() {
        const kk = this._configSource.get();
        var Rk;
        return this._consoleCore && this._consoleResolvedFrom === kk || (null === (Rk = this._consoleCore) || void 0 === Rk || Rk.reset(), this._consoleResolvedFrom = kk, [this._consoleCore, this._consoleResolvedConfig] = this._buildCore((() => this._consoleQueue), (kk => {
          this._consoleQueue = kk
        }), {
          serviceNameDefault: "posthog-browser-logs",
          consoleCapture: !0
        }, wE)), this._consoleCore
      }
      setup(kk) {
        if (!this._disposed && !this._setupStarted) return this._setupStarted = !0, this._client = kk, this._logger = kk.logger.createLogger("[logs]"), lC(kk.kv.initialize(), (() => {
          this._disposed || this._finishSetup(kk)
        }))
      }
      _finishSetup(kk) {
        var Rk;
        this._listenForReconnect(), (null === (Rk = this._configSource.get()) || void 0 === Rk ? void 0 : Rk.captureConsoleLogs) && (this._isLogsEnabled = !0), (this._isLogsEnabled || this._configSource.remoteConfigWillArrive && kk.kv.get(this._configSource.captureHintKey)) && this._startConsoleRecorder();
        let jk = !1;
        const rk = kk.onRemoteConfig((kk => {
          var Rk;
          jk = kk.ok && !0 === (null === (Rk = kk.config.logs) || void 0 === Rk ? void 0 : Rk.captureConsoleLogs), this.onRemoteConfig(kk)
        }));
        this._disposed ? rk.dispose() : (this._remoteConfigSubscription = rk, jk || this.loadIfEnabled())
      }
      dispose() {
        var kk, Rk, jk, rk, Yk, Qk, wk;
        this._disposed || (this._disposed = !0, this._stopConsoleRecorder(), null === (kk = this._remoteConfigSubscription) || void 0 === kk || kk.dispose(), this._remoteConfigSubscription = void 0, this._client = void 0, this._isLoading = !1, null === (Rk = this._window) || void 0 === Rk || Rk.removeEventListener("online", this._onReconnect), null === (jk = this._consoleLogsDispose) || void 0 === jk || jk.call(this), this._consoleLogsDispose = void 0, null === (rk = this._core) || void 0 === rk || rk.clearQueue(), null === (Yk = this._consoleCore) || void 0 === Yk || Yk.clearQueue(), null === (Qk = this._core) || void 0 === Qk || Qk.reset(), null === (wk = this._consoleCore) || void 0 === wk || wk.reset())
      }
      onRemoteConfig(kk) {
        var Rk, jk;
        if (this._disposed) return;
        const rk = kk.ok ? null === (Rk = kk.config.logs) || void 0 === Rk ? void 0 : Rk.captureConsoleLogs : void 0;
        zj(rk) ? this._stopRecorderStartedByPersistedHint() : (null === (jk = this._client) || void 0 === jk || jk.kv.set(this._configSource.captureHintKey, !!rk), rk ? (this._isLogsEnabled = !0, this._isLoaded || this._startConsoleRecorder(), this.loadIfEnabled()) : this._stopRecorderStartedByPersistedHint())
      }
      reset() {
        var kk, Rk, jk, rk;
        this._stopConsoleRecorder(), null === (kk = this._core) || void 0 === kk || kk.clearQueue(), this._queue = [], null === (Rk = this._core) || void 0 === Rk || Rk.reset(), null === (jk = this._consoleCore) || void 0 === jk || jk.clearQueue(), this._consoleQueue = [], null === (rk = this._consoleCore) || void 0 === rk || rk.reset(), this._consecutiveStatusZeroFailures = 0
      }
      captureLog(kk) {
        !this._disposed && this._client && this._getCore().captureLog(kk)
      }
      captureConsoleLog(kk) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(kk)
      }
      captureBufferedConsoleLog(kk, Rk, jk) {
        !this._disposed && this._client && this._getConsoleCore().captureLog(kk, {
          context: Rk,
          occurredAtMs: jk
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
        var kk, Rk = this;
        if (this._isRecordingConsole || !(null === (kk = this._window) || void 0 === kk ? void 0 : kk.console)) return;
        const jk = rE(this._configSource.get()).maxBufferSize;
        let rk = !0;
        this._consoleRecorderUnpatchers.push((() => {
          rk = !1
        }));
        for (const Yk of YE) {
          let Qk;
          try {
            Qk = QE(this._window.console[Yk])
          } catch (kk) {
            continue
          }
          Qk && this._consoleRecorderUnpatchers.push(rC(this._window.console, Yk, (kk => {
            const wk = function() {
              for (var Qk = arguments.length, wk = new Array(Qk), Tk = 0; Tk < Qk; Tk++) wk[Tk] = arguments[Tk];
              try {
                rk && Rk._recordConsoleEntry(Yk, wk, jk)
              } catch (Yk) {}
              return kk.apply(Rk._window.console, wk)
            };
            return wk.__rrweb_original__ = Qk, wk
          })))
        }
        this._isRecordingConsole = !0, this._consoleRecorderTimeout = setTimeout((() => {
          this._stopConsoleRecorder()
        }), 3e4)
      }
      _recordConsoleEntry(kk, Rk, jk) {
        var rk;
        if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== Rk.length)
          if (null === (rk = this._client) || void 0 === rk ? void 0 : rk.canCapture) {
            if (jk > this._consoleBuffer.length) {
              this._isRecordingConsoleEntry = !0;
              try {
                this._consoleBuffer.push({
                  level: kk,
                  args: Rk,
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
          trace: (kk, Rk) => this.captureLog({
            body: kk,
            level: "trace",
            attributes: Rk
          }),
          debug: (kk, Rk) => this.captureLog({
            body: kk,
            level: "debug",
            attributes: Rk
          }),
          info: (kk, Rk) => this.captureLog({
            body: kk,
            level: "info",
            attributes: Rk
          }),
          warn: (kk, Rk) => this.captureLog({
            body: kk,
            level: "warn",
            attributes: Rk
          }),
          error: (kk, Rk) => this.captureLog({
            body: kk,
            level: "error",
            attributes: Rk
          }),
          fatal: (kk, Rk) => this.captureLog({
            body: kk,
            level: "fatal",
            attributes: Rk
          })
        }), this._capture_logger
      }
      flushLogs(kk) {
        this._client && (kk ? this._flushViaTransport(kk) : (this._core && this._core.flush().catch((kk => this._logFlushError(kk))), this._consoleCore && this._consoleCore.flush().catch((kk => this._logFlushError(kk)))))
      }
      flush() {
        var kk = this;
        return uj((function*() {
          var Rk, jk;
          const rk = null === (Rk = kk._core) || void 0 === Rk ? void 0 : Rk.flush().catch((Rk => kk._logFlushError(Rk))),
            Yk = null === (jk = kk._consoleCore) || void 0 === jk ? void 0 : jk.flush().catch((Rk => kk._logFlushError(Rk)));
          yield rk, yield Yk
        }))()
      }
      _logFlushError(kk) {
        yE(kk) || this._logger.error("PostHog logs flush failed:", kk)
      }
      loadIfEnabled() {
        if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
        const kk = this._getConsoleLoader();
        if (kk) {
          this._isLoading = !0;
          try {
            kk(((kk, Rk) => {
              if (this._isLoading = !1, !this._disposed && this._isLogsEnabled)
                if (kk || !Rk) this._logger.error("Could not load logs script", kk), this._stopConsoleRecorder();
                else {
                  const kk = this._takeConsoleBuffer();
                  this._consoleLogsDispose = Rk.initialize(this._client), this._isLoaded = !0, kk.length > 0 && Rk.replay(this._client, kk)
                }
            }))
          } catch (kk) {
            throw this._isLoading = !1, kk
          }
        } else this._stopConsoleRecorder()
      }
      _createHost(kk, Rk) {
        const jk = this._client;
        return {
          get isDisabled() {
            return !1
          },
          get optedOut() {
            return !jk.canCapture
          },
          getPersistedProperty: Rk => Rk === yj.LogsQueue ? kk() : void 0,
          setPersistedProperty(kk, jk) {
            kk === yj.LogsQueue && Rk(null != jk ? jk : [])
          },
          _sendLogsBatch: kk => this._sendLogsBatch(kk),
          getLibraryId: () => jk.library.name,
          getLibraryVersion: () => jk.library.version
        }
      }
      _sendLogsBatch(kk) {
        return new Promise((Rk => {
          if (xc(this._consecutiveStatusZeroFailures, 3)) return void Rk({
            kind: "fatal",
            error: cE(void 0, "logs endpoint is unreachable, dropping batch")
          });
          let jk = !1;
          const rk = kk => {
              jk || (jk = !0, clearTimeout(Yk), Rk(kk))
            },
            Yk = setTimeout((() => {
              this._logger.warn("Logs request timed out before receiving a response"), rk({
                kind: "retry-later",
                error: cE(void 0, "logs request timed out")
              })
            }), 9e4),
            Qk = this._isRequestReady;
          this._client.sendRequest("/i/v1/logs", {
            method: "POST",
            query: {
              token: this._client.projectToken
            },
            body: kk,
            compression: "best-available",
            timeoutMs: 6e4
          }).then((kk => {
            var Rk;
            const jk = kk.statusCode;
            this._trackEndpointReachability(jk, Qk), jk >= 200 && 300 > jk ? rk({
              kind: "ok"
            }) : 413 === jk ? rk({
              kind: "too-large"
            }) : 0 !== jk && 408 !== jk && 429 !== jk && 500 > jk ? rk({
              kind: "fatal",
              error: new Error(`logs request failed with status ${jk}`)
            }) : 0 === jk ? (kk.error || this._logger.warn("Logs request failed before receiving an HTTP response"), rk({
              kind: "retry-later",
              error: cE(kk.error, "logs request failed before receiving an HTTP response")
            })) : rk({
              kind: "retry-later",
              error: null !== (Rk = kk.error) && void 0 !== Rk ? Rk : new Error(`logs request failed with status ${jk}`)
            })
          }), (kk => {
            rk({
              kind: "retry-later",
              error: kk
            })
          }))
        }))
      }
      _trackEndpointReachability(kk, Rk) {
        (0 !== kk || Rk) && (this._consecutiveStatusZeroFailures = Jc(kk, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. Stopped sending logs; will try again when connectivity changes."))))
      }
      _flushViaTransport(kk) {
        this._queue.length > 0 && this._drainQueueViaTransport(kk, this._queue, this._resolvedConfig, this._client.library.name, (kk => {
          this._queue = kk
        })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(kk, this._consoleQueue, this._consoleResolvedConfig, wE, (kk => {
          this._consoleQueue = kk
        }))
      }
      _drainQueueViaTransport(kk, Rk, jk, rk, Yk) {
        if (0 === Rk.length) return;
        const Qk = Rk.map((kk => kk.record));
        Yk([]);
        const wk = pw(Qk, aw(jk, this._client.library.name, this._client.library.version), rk, this._client.library.version);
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
    const AE = vw("[NetworkMetrics]"),
      CE = () => {
        var kk;
        return (null == WR || null === (kk = WR.performance) || void 0 === kk ? void 0 : kk.now) ? WR.performance.now() : Date.now()
      },
      EE = {
        "http:": 80,
        "https:": 443
      },
      GE = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
      LE = (kk, Rk) => {
        var jk;
        const rk = String(Rk);
        return {
          method: String(kk).toUpperCase(),
          url: (null === (jk = vc(rk)) || void 0 === jk ? void 0 : jk.href) || rk
        }
      },
      DE = function(kk, Rk, jk, rk, Yk, Qk) {
        let wk = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        try {
          var Tk, ck;
          const yk = Yk();
          if (!yk) return;
          const Uk = jk || void 0,
            Ak = CE() - rk,
            Ck = vc(Rk.url);
          if (Ck && "http:" !== Ck.protocol && "https:" !== Ck.protocol) return;
          const Ek = {
              url: (null == Ck ? void 0 : Ck.href) || Rk.url,
              method: Rk.method
            },
            Gk = lj(yk.name) ? yk.name(Ek) : Kj(yk.name) ? yk.name : "http.client.request.duration";
          if (!Gk) return;
          const Lk = wk && !Uk ? void 0 : ((kk, Rk) => kk ? 400 > kk ? void 0 : String(kk) : (null == Rk ? void 0 : Rk.name) || "_OTHER")(Uk, Qk),
            Dk = IY(IY(IY(IY(IY({}, (kk => {
              const Rk = GE.has(kk) ? kk : "_OTHER";
              return IY({
                "http.request.method": Rk
              }, "_OTHER" === Rk && kk !== Rk ? {
                "http.request.method_original": kk
              } : {})
            })(Ek.method)), Ck ? (kk => {
              return {
                "server.address": kk.hostname.startsWith("[") && kk.hostname.endsWith("]") ? kk.hostname.slice(1, -1) : kk.hostname,
                "server.port": Number(kk.port) || EE[kk.protocol],
                "url.scheme": kk.protocol.slice(0, -1),
                "url.template": (Rk = kk.pathname, Rk.split("/").map((kk => (kk => /^\d+$/.test(kk) || kk.length >= 8 && /^[0-9a-f-]*\d[0-9a-f-]*$/i.test(kk))(kk) ? ":id" : kk)).join("/"))
              };
              var Rk
            })(Ck) : {}), Uk ? {
              "http.response.status_code": Uk
            } : {}), Lk ? {
              "error.type": Lk
            } : {}), null === (Tk = yk.attributes) || void 0 === Tk ? void 0 : Tk.call(yk, Ek, {
              status: Uk,
              durationMs: Ak
            }));
          null === (ck = kk.metrics) || void 0 === ck || ck.histogram(Gk, Ak, {
            unit: "ms",
            attributes: Dk
          })
        } catch (kk) {
          AE.error("Failed to record network metric", kk)
        }
      },
      bE = () => {},
      BE = (kk, Rk) => lj(null == WR ? void 0 : WR.fetch) ? rC(WR, "fetch", (jk => function() {
        for (var rk = arguments.length, Yk = new Array(rk), Qk = 0; Qk < rk; Qk++) Yk[Qk] = arguments[Qk];
        const wk = CE(),
          Tk = jk.apply(this, Yk);
        if (!Rk()) return Tk;
        try {
          var ck, yk, Uk;
          const [jk, rk] = Yk, Qk = LE(null !== (ck = null !== (yk = null == rk ? void 0 : rk.method) && void 0 !== yk ? yk : null == jk ? void 0 : jk.method) && void 0 !== ck ? ck : "GET", null !== (Uk = null == jk ? void 0 : jk.url) && void 0 !== Uk ? Uk : jk);
          return Tk.then((jk => (DE(kk, Qk, null == jk ? void 0 : jk.status, wk, Rk, void 0, !0), jk)), (jk => {
            throw DE(kk, Qk, void 0, wk, Rk, jk), jk
          }))
        } catch (kk) {
          return AE.error("Failed to observe fetch", kk), Tk
        }
      })) : bE,
      IE = (kk, Rk) => {
        var jk;
        const rk = null == WR || null === (jk = WR.XMLHttpRequest) || void 0 === jk ? void 0 : jk.prototype;
        if (!rk) return bE;
        const Yk = new WeakMap,
          Qk = rC(rk, "open", (kk => function() {
            for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
            try {
              (() => IU.has(this))() || Yk.set(this, LE(jk[0], jk[1]))
            } catch (kk) {
              AE.error("Failed to observe XHR open", kk)
            }
            return kk.apply(this, jk)
          })),
          wk = rC(rk, "send", (jk => function() {
            let rk;
            try {
              const jk = Yk.get(this);
              if (jk && Rk()) {
                const Yk = CE();
                rk = () => {
                  this.removeEventListener("loadend", rk), DE(kk, jk, this.status, Yk, Rk)
                }, ew(this, "loadend", rk)
              }
            } catch (kk) {
              AE.error("Failed to observe XHR send", kk)
            }
            try {
              for (var Qk = arguments.length, wk = new Array(Qk), Tk = 0; Tk < Qk; Tk++) wk[Tk] = arguments[Tk];
              return jk.apply(this, wk)
            } catch (kk) {
              throw rk && this.removeEventListener("loadend", rk), kk
            }
          }));
        return () => {
          Qk(), wk()
        }
      },
      dE = new WeakMap,
      lE = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
      SE = {
        maxStringLength: 2048,
        truncationSuffix: "..."
      };

    function qE(kk) {
      if (kk) return !0 === kk ? {
        intent: !0,
        model: !0
      } : {
        intent: !1 !== kk.intent,
        model: !1 !== kk.model
      }
    }

    function nE(kk, Rk) {
      return {}.hasOwnProperty.call(kk, Rk)
    }

    function KE(kk, Rk) {
      const jk = Object.create(kk);
      return Rk && Object.defineProperty(jk, "inputSchema", {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        value: Rk
      }), jk
    }

    function aE(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (!Kj(kk)) return;
      const rk = kk.trim();
      return rk ? (jk ? function(kk, Rk) {
        return function(kk) {
          return kk.length >= 10240 && (zQ.test(kk) || function(kk) {
            const Rk = ZQ.exec(kk);
            if (!Rk) return !1;
            let jk;
            try {
              jk = decodeURIComponent(kk.slice(Rk[0].length))
            } catch (kk) {
              return !1
            }
            return oQ.test(jk.replace(/[\r\n]/g, ""))
          }(kk) || HQ.test(kk) && FQ.test(kk))
        }(kk) ? "[binary data redacted - not supported by PostHog MCP analytics]" : function(kk, Rk, jk) {
          const rk = 4 * jk.maxStringLength;
          if (kk.length > rk) {
            const Yk = Rk(kk.slice(0, function(kk, Rk) {
              let jk = Rk;
              for (; jk > 0 && !JQ.test(kk[jk - 1]);) jk--;
              return jk
            }(kk, rk)));
            if (Yk.length >= 2 * jk.maxStringLength) return Yk + jk.truncationSuffix
          }
          return Rk(kk)
        }(kk, (kk => function(kk) {
          return yw(kk, {
            allowNestedUrls: !0,
            stripPunctuation: !0
          })
        }(function(kk) {
          let Rk = kk.replace(uQ, " ");
          return Rk = Rk.replace(PQ, pQ), Rk = Rk.replace(mQ, pQ), Rk = Rk.replace(hQ, `$1${pQ}`), Rk = Rk.replace(eQ, Cw), Rk = Rk.replace(gQ, pQ), Rk = Rk.replace(OQ, `$1${pQ}`), Rk = Rk.replace(MQ, `$1${pQ}`), Rk
        }(Uw(kk)))), Rk)
      }(rk, SE) : rk).slice(0, Rk) : void 0
    }

    function pE(kk) {
      try {
        return Sj(kk) && !0 === kk.isError
      } catch (kk) {
        return !1
      }
    }
    const zE = {
        featureFlags: class extends sC {
          constructor(kk) {
            const Rk = new PC(kk.config, kk._shouldDisableFlags());
            super(Rk), this.name = IA, this._instance = kk, this._mutableConfigSource = Rk
          }
          get _crossTabPersistence() {
            return this._instance.persistence
          }
          updateConfig(kk, Rk) {
            this._mutableConfigSource.update(kk, Rk), this._onConfigUpdated()
          }
        }
      },
      FE = {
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
            var kk, Rk;
            return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (kk = null === (Rk = this._lazyLoadedSessionRecording) || void 0 === Rk ? void 0 : Rk.status) && void 0 !== kk ? kk : this._recordingStatus
          }
          constructor(kk) {
            if (this._instance = kk, this._forceAllowLocalhostNetworkCapture = !1, this._recordingStatus = UC, this._persistFlagsOnSessionListener = void 0, this._sessionRecordingDisposed = !1, this._documentWasEverVisible = (() => {
                var kk, Rk;
                if (!(null == kj ? void 0 : kj.visibilityState) || "visible" === kj.visibilityState) return !0;
                const jk = null == WR || null === (kk = WR.performance) || void 0 === kk || null === (Rk = kk.getEntriesByType) || void 0 === Rk ? void 0 : Rk.call(kk, "visibility-state");
                return !(null == jk ? void 0 : jk.length) || jk.some((kk => "visible" === kk.name))
              })(), this._onVisibilityChange = () => {
                var kk, Rk;
                "visible" === (null == kj ? void 0 : kj.visibilityState) && (this._documentWasEverVisible = !0, null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || null === (Rk = kk.setDocumentWasEverVisible) || void 0 === Rk || Rk.call(kk, !0))
              }, !this._instance.sessionManager) throw CC.error("started without valid sessionManager"), new Error("[SessionRecording] started without valid sessionManager. This is a bug.");
            if ("always" === this._config.cookieless_mode) throw new Error('[SessionRecording] cannot be used with cookieless_mode="always"');
            (null == kj ? void 0 : kj.addEventListener) && ew(kj, "visibilitychange", this._onVisibilityChange)
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          dispose() {
            let {
              discardBufferedEvents: kk = !1
            } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
            var Rk;
            this._sessionRecordingDisposed = !0, null == kj || null === (Rk = kj.removeEventListener) || void 0 === Rk || Rk.call(kj, "visibilitychange", this._onVisibilityChange), kk ? this._discardRecording(!0) : this.stopRecording()
          }
          get _isRecordingEnabled() {
            var kk;
            const Rk = !!(null === (kk = this._instance.get_property("$session_recording_remote_config")) || void 0 === kk ? void 0 : kk.enabled),
              jk = !this._config.disable_session_recording,
              rk = this._config.disable_session_recording || this._instance.consent.isOptedOut();
            return WR && Rk && jk && !rk
          }
          startIfEnabledOrStop(kk) {
            var Rk;
            if (this._sessionRecordingDisposed) return;
            if (this._isRecordingEnabled && (null === (Rk = this._lazyLoadedSessionRecording) || void 0 === Rk ? void 0 : Rk.isStarted)) return;
            const jk = !nj(Object.assign) && !nj(Array.from);
            this._isRecordingEnabled && jk ? (this._lazyLoadAndStart(kk), CC.info("starting")) : (this._recordingStatus = UC, this.stopRecording())
          }
          _lazyLoadAndStart(kk) {
            var Rk, jk;
            if (this._isRecordingEnabled)
              if ("awaiting_config" !== this._recordingStatus && "missing_config" !== this._recordingStatus && (this._recordingStatus = AC), (null == cj || null === (Rk = cj.__PosthogExtensions__) || void 0 === Rk || null === (Rk = Rk.rrweb) || void 0 === Rk ? void 0 : Rk.record) && (null === (jk = cj.__PosthogExtensions__) || void 0 === jk ? void 0 : jk.initSessionRecording)) this._onScriptLoaded(kk);
              else {
                var rk, Yk;
                const Rk = this._instance.sessionManager;
                null === (rk = cj.__PosthogExtensions__) || void 0 === rk || null === (Yk = rk.loadExternalDependency) || void 0 === Yk || Yk.call(rk, this._instance, this._scriptName, (jk => {
                  if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager === Rk) return jk ? (this._instance.register_for_session({
                    $sdk_debug_recording_script_not_loaded: !0
                  }), CC.error("could not load recorder", jk)) : void this._onScriptLoaded(kk);
                  this._recordingStatus = "disabled"
                }))
              }
          }
          stopRecording() {
            var kk, Rk;
            null === (kk = this._persistFlagsOnSessionListener) || void 0 === kk || kk.call(this), this._persistFlagsOnSessionListener = void 0, null === (Rk = this._lazyLoadedSessionRecording) || void 0 === Rk || Rk.stop()
          }
          _discardRecording() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            var Rk, jk;
            null === (Rk = this._persistFlagsOnSessionListener) || void 0 === Rk || Rk.call(this), this._persistFlagsOnSessionListener = void 0, null === (jk = this._lazyLoadedSessionRecording) || void 0 === jk || jk.discard({
              discardProducerEvents: kk
            })
          }
          _resetSampling() {
            var kk, Rk;
            null === (kk = this._persistence) || void 0 === kk || kk.unregister("$session_is_sampled"), null === (Rk = this._persistence) || void 0 === Rk || Rk.unregister("$replay_sample_rate")
          }
          _validateSampleRate(kk, Rk) {
            if (zj(kk)) return null;
            const jk = Fj(kk) ? kk : parseFloat(kk);
            return "number" != typeof(rk = jk) || !Number.isFinite(rk) || 0 > rk || rk > 1 ? (CC.warn(`${Rk} must be between 0 and 1. Ignoring invalid value:`, kk), null) : jk;
            var rk
          }
          _persistRemoteConfig(kk) {
            if (this._persistence) {
              var Rk, jk;
              const rk = this._persistence,
                Yk = () => {
                  var Rk;
                  const jk = !1 === kk.sessionRecording ? void 0 : kk.sessionRecording,
                    Yk = this._validateSampleRate(null === (Rk = this._config.session_recording) || void 0 === Rk ? void 0 : Rk.sampleRate, "session_recording.sampleRate"),
                    Qk = this._validateSampleRate(null == jk ? void 0 : jk.sampleRate, "remote config sampleRate"),
                    wk = null != Yk ? Yk : Qk;
                  zj(wk) && this._resetSampling();
                  const Tk = null == jk ? void 0 : jk.minimumDurationMilliseconds;
                  rk.register({
                    [Pk]: IY(IY({
                      cache_timestamp: Date.now(),
                      enabled: !!jk
                    }, jk), {}, {
                      networkPayloadCapture: IY({
                        capturePerformance: kk.capturePerformance
                      }, null == jk ? void 0 : jk.networkPayloadCapture),
                      canvasRecording: {
                        enabled: null == jk ? void 0 : jk.recordCanvas,
                        fps: null == jk ? void 0 : jk.canvasFps,
                        quality: null == jk ? void 0 : jk.canvasQuality
                      },
                      sampleRate: wk,
                      minimumDurationMilliseconds: nj(Tk) ? null : Tk,
                      endpoint: null == jk ? void 0 : jk.endpoint,
                      triggerMatchType: null == jk ? void 0 : jk.triggerMatchType,
                      masking: null == jk ? void 0 : jk.masking,
                      urlTriggers: null == jk ? void 0 : jk.urlTriggers,
                      version: null == jk ? void 0 : jk.version,
                      triggerGroups: null == jk ? void 0 : jk.triggerGroups
                    })
                  })
                };
              Yk(), null === (Rk = this._persistFlagsOnSessionListener) || void 0 === Rk || Rk.call(this), this._persistFlagsOnSessionListener = null === (jk = this._instance.sessionManager) || void 0 === jk ? void 0 : jk.onSessionId(Yk)
            }
          }
          onRemoteConfig(kk) {
            const Rk = kk.ok ? kk.config : void 0;
            return Rk && "sessionRecording" in Rk ? !1 === Rk.sessionRecording ? (this._persistRemoteConfig(Rk), void this._discardRecording()) : (this._persistRemoteConfig(Rk), void this.startIfEnabledOrStop()) : ("awaiting_config" === this._recordingStatus && (this._recordingStatus = "missing_config", this._instance.register_for_session({
              [ZR]: !0
            }), CC.warn("config refresh failed, recording will not start until page reload")), void this.startIfEnabledOrStop())
          }
          log(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "log";
            var jk;
            (null === (jk = this._lazyLoadedSessionRecording) || void 0 === jk ? void 0 : jk.log) ? this._lazyLoadedSessionRecording.log(kk, Rk): CC.warn("log called before recorder was ready")
          }
          get _scriptName() {
            var kk, Rk;
            const jk = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.persistence) || void 0 === kk ? void 0 : kk.get_property(Pk);
            return (null == jk || null === (Rk = jk.scriptConfig) || void 0 === Rk ? void 0 : Rk.script) || "lazy-recorder"
          }
          _isRemoteConfigFresh() {
            const kk = this._instance.get_property(Pk);
            if (!kk) return !1;
            let Rk;
            try {
              Rk = "object" == typeof kk ? kk : JSON.parse(kk)
            } catch (kk) {
              return CC.warn("persisted remote config for session recording is invalid and will be ignored", kk), !1
            }
            return !zj(Rk.cache_timestamp) && 36e5 >= Date.now() - Rk.cache_timestamp
          }
          _onScriptLoaded(kk) {
            var Rk, jk, rk;
            if (!this._sessionRecordingDisposed && this._isRecordingEnabled && this._instance.sessionManager) {
              if (!(null === (Rk = cj.__PosthogExtensions__) || void 0 === Rk ? void 0 : Rk.initSessionRecording)) return CC.warn("Called on script loaded before session recording is available. This can be caused by adblockers."), void this._instance.register_for_session({
                [HR]: !0
              });
              var Yk;
              if (this._lazyLoadedSessionRecording || (this._lazyLoadedSessionRecording = null === (Yk = cj.__PosthogExtensions__) || void 0 === Yk ? void 0 : Yk.initSessionRecording(this._instance, this._documentWasEverVisible), this._lazyLoadedSessionRecording._forceAllowLocalhostNetworkCapture = this._forceAllowLocalhostNetworkCapture), !this._isRemoteConfigFresh()) {
                if ("missing_config" === this._recordingStatus || "awaiting_config" === this._recordingStatus) return;
                return this._recordingStatus = "awaiting_config", CC.info("persisted remote config is stale, requesting fresh config before starting"), void new vy(this._instance).load()
              }
              this._recordingStatus = AC, null === (jk = (rk = this._lazyLoadedSessionRecording).setDocumentWasEverVisible) || void 0 === jk || jk.call(rk, this._documentWasEverVisible), this._lazyLoadedSessionRecording.start(kk)
            } else this._recordingStatus = UC
          }
          onRRwebEmit(kk) {
            var Rk, jk;
            null === (Rk = this._lazyLoadedSessionRecording) || void 0 === Rk || null === (jk = Rk.onRRwebEmit) || void 0 === jk || jk.call(Rk, kk)
          }
          overrideLinkedFlag() {
            var kk, Rk;
            this._lazyLoadedSessionRecording || null === (Rk = this._persistence) || void 0 === Rk || Rk.register({
              $replay_override_linked_flag: !0
            }), null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || kk.overrideLinkedFlag()
          }
          overrideSampling() {
            var kk, Rk;
            this._lazyLoadedSessionRecording || null === (Rk = this._persistence) || void 0 === Rk || Rk.register({
              $replay_override_sampling: !0
            }), null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || kk.overrideSampling()
          }
          overrideTrigger(kk) {
            var Rk, jk;
            this._lazyLoadedSessionRecording || null === (jk = this._persistence) || void 0 === jk || jk.register({
              ["url" === kk ? "$replay_override_url_trigger" : "$replay_override_event_trigger"]: !0
            }), null === (Rk = this._lazyLoadedSessionRecording) || void 0 === Rk || Rk.overrideTrigger(kk)
          }
          get sdkDebugProperties() {
            var kk;
            const Rk = {};
            for (const rk of EC) {
              var jk;
              const kk = null === (jk = this._instance.sessionPersistence) || void 0 === jk ? void 0 : jk.get_property(rk);
              nj(kk) || (Rk[rk] = kk)
            }
            return IY(IY({}, Rk), (null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk ? void 0 : kk.sdkDebugProperties) || {
              $recording_status: this.status
            })
          }
          tryAddCustomEvent(kk, Rk) {
            var jk;
            return !!(null === (jk = this._lazyLoadedSessionRecording) || void 0 === jk ? void 0 : jk.tryAddCustomEvent(kk, Rk))
          }
          flushBeforeIdentityReset() {
            var kk, Rk;
            null === (kk = this._lazyLoadedSessionRecording) || void 0 === kk || null === (Rk = kk.flushBeforeIdentityReset) || void 0 === Rk || Rk.call(kk)
          }
        }
      },
      HE = {
        autocapture: class extends OA {
          constructor(kk) {
            super(new MA(kk)), this.instance = kk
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
            this.isEnabled && (Nw.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
          }
          startIfEnabledOrStop() {
            this.stop(), this._lastLocation = this._getCurrentLocation(), this.startIfEnabled()
          }
          stop() {
            this._popstateListener && this._popstateListener(), this._popstateListener = void 0, this._hashchangeListener && this._hashchangeListener(), this._hashchangeListener = void 0, Nw.info("History API monitoring stopped")
          }
          monitorHistoryChanges() {
            WR && WR.history && (this._patchHistoryMethod("pushState"), this._patchHistoryMethod("replaceState"), this._setupPopstateListener(), this._shouldCaptureHashChanges() && this._setupHashchangeListener())
          }
          _patchHistoryMethod(kk) {
            var Rk;
            if (!WR || (null === (Rk = WR.history[kk]) || void 0 === Rk ? void 0 : Rk.__posthog_wrapped__)) return;
            const jk = this;
            rC(WR.history, kk, (Rk => function(rk, Yk, Qk) {
              var wk;
              jk._isUrlChanging(Qk) && jk._flushPendingPageview(), Rk.call(this, rk, Yk, Qk), jk._capturePageview(kk, !jk._isFlushingPageview && "popstate" !== (null == WR || null === (wk = WR.event) || void 0 === wk ? void 0 : wk.type))
            }))
          }
          _getCurrentLocation() {
            const kk = null == WR ? void 0 : WR.location;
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
            } : Sj(kk) ? kk : {}
          }
          _shouldCaptureHashChanges() {
            return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
          }
          _hasLocationChanged(kk) {
            const Rk = this._getCaptureOptions(),
              jk = this._lastLocation;
            return !(!jk || !(Rk.path && kk.pathname !== jk.pathname || Rk.search && kk.search !== jk.search || this._shouldCaptureHashChanges(Rk) && kk.hash !== jk.hash))
          }
          _capturePageview(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            try {
              Rk || this._flushPendingPageview();
              const jk = this._getCurrentLocation();
              if (!jk) return;
              if (this._hasLocationChanged(jk)) {
                const jk = () => this._instance.capture(mR, {
                  navigation_type: kk
                });
                Rk ? (this._pendingPageview = jk, Promise.resolve().then((() => this._flushPendingPageview()))) : jk()
              }
              this._lastLocation = jk
            } catch (Rk) {
              Nw.error(`Error capturing ${kk} pageview`, Rk)
            }
          }
          _isUrlChanging(kk) {
            var Rk, jk;
            return !(zj(kk) || !WR) && (null === (Rk = vc(String(kk))) || void 0 === Rk ? void 0 : Rk.href) !== (null === (jk = WR.location) || void 0 === jk ? void 0 : jk.href)
          }
          _flushPendingPageview() {
            const kk = this._pendingPageview;
            if (kk) {
              this._pendingPageview = void 0, this._isFlushingPageview = !0;
              try {
                kk()
              } catch (kk) {
                Nw.error("Error capturing deferred pageview", kk)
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
            ew(WR, "popstate", kk), this._popstateListener = () => {
              WR && WR.removeEventListener("popstate", kk)
            }
          }
          _setupHashchangeListener() {
            if (this._hashchangeListener) return;
            const kk = () => {
              this._capturePageview("hashchange")
            };
            ew(WR, "hashchange", kk), this._hashchangeListener = () => {
              WR && WR.removeEventListener("hashchange", kk)
            }
          }
        },
        heatmaps: class {
          get _config() {
            return this.instance.config
          }
          constructor(kk) {
            var Rk;
            this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = kk, this._enabledServerSide = !!(null === (Rk = this.instance.persistence) || void 0 === Rk ? void 0 : Rk.props[xk]), this.rageclicks = new mA(kk.config.rageclick)
          }
          initialize() {
            this.startIfEnabled()
          }
          get flushIntervalMilliseconds() {
            let kk = 5e3;
            return Sj(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (kk = this._config.capture_heatmaps.flush_interval_milliseconds), kk
          }
          get isEnabled() {
            return zj(this._config.capture_heatmaps) ? zj(this._config.enable_heatmaps) ? this._enabledServerSide : this._config.enable_heatmaps : !1 !== this._config.capture_heatmaps
          }
          startIfEnabled() {
            if (this.isEnabled) {
              if (this._initialized) return;
              GC.info("starting..."), this._setupListeners(), this._onVisibilityChange()
            } else {
              var kk;
              clearInterval(null !== (kk = this._flushInterval) && void 0 !== kk ? kk : void 0), this._removeListeners(), this.getAndClearBuffer()
            }
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const Rk = kk.config;
            if (!("heatmaps" in Rk)) return;
            const jk = !!Rk.heatmaps;
            this.instance.persistence && this.instance.persistence.register({
              [xk]: jk
            }), this._enabledServerSide = jk, this.startIfEnabled()
          }
          getAndClearBuffer() {
            const kk = this._buffer;
            return this._buffer = void 0, kk
          }
          _onDeadClick(kk) {
            LC(kk.originalEvent) && this._onClick(kk.originalEvent, "deadclick")
          }
          _onVisibilityChange() {
            this._flushInterval && clearInterval(this._flushInterval), this._flushInterval = "visible" === (null == kj ? void 0 : kj.visibilityState) ? setInterval(this._flush.bind(this), this.flushIntervalMilliseconds) : null
          }
          _setupListeners() {
            WR && kj && (this._flushHandler = this._flush.bind(this), ew(WR, PR, this._flushHandler), this._onClickHandler = kk => this._onClick(kk || (null == WR ? void 0 : WR.event)), ew(kj, "click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler = kk => this._onMouseMove(kk || (null == WR ? void 0 : WR.event)), ew(kj, "mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._deadClicksCapture = new Sc(this.instance, dc, this._onDeadClick.bind(this)), this._deadClicksCapture.startIfEnabledOrStop(), this._onVisibilityChange_handler = this._onVisibilityChange.bind(this), ew(kj, lk, this._onVisibilityChange_handler), this._initialized = !0)
          }
          _removeListeners() {
            var kk;
            WR && kj && (this._flushHandler && WR.removeEventListener(PR, this._flushHandler), this._onClickHandler && kj.removeEventListener("click", this._onClickHandler, {
              capture: !0
            }), this._onMouseMoveHandler && kj.removeEventListener("mousemove", this._onMouseMoveHandler, {
              capture: !0
            }), this._onVisibilityChange_handler && kj.removeEventListener(lk, this._onVisibilityChange_handler), clearTimeout(this._mouseMoveTimeout), null === (kk = this._deadClicksCapture) || void 0 === kk || kk.stop(), this._initialized = !1)
          }
          _getProperties(kk, Rk) {
            const jk = this.instance.scrollManager.scrollY(),
              rk = this.instance.scrollManager.scrollX(),
              Yk = this.instance.scrollManager.scrollElement(),
              Qk = function(kk, Rk, jk) {
                let rk = kk;
                for (; rk && FT(rk) && !HT(rk, "body");) {
                  if (rk === jk) return !1;
                  let Tk;
                  try {
                    var Yk, Qk, wk;
                    Tk = null === (Yk = null !== (Qk = null === (wk = rk.ownerDocument) || void 0 === wk ? void 0 : wk.defaultView) && void 0 !== Qk ? Qk : WR) || void 0 === Yk ? void 0 : Yk.getComputedStyle(rk).position
                  } catch (kk) {
                    return !1
                  }
                  if (Ej(Rk, Tk)) return !0;
                  rk = sT(rk)
                }
                return !1
              }(vT(kk), ["fixed", "sticky"], Yk);
            return {
              x: kk.clientX + (Qk ? 0 : rk),
              y: kk.clientY + (Qk ? 0 : jk),
              target_fixed: Qk,
              type: Rk
            }
          }
          _onClick(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
            var jk;
            if (zT(kk.target) || !LC(kk)) return;
            const rk = this._getProperties(kk, Rk);
            (null === (jk = this.rageclicks) || void 0 === jk ? void 0 : jk.isRageClick(kk.clientX, kk.clientY, (new Date).getTime())) && jc(vT(kk), this.instance.config.rageclick) && this._capture(IY(IY({}, rk), {}, {
              type: "rageclick"
            })), this._capture(rk)
          }
          _onMouseMove(kk) {
            !zT(kk.target) && LC(kk) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
              this._capture(this._getProperties(kk, "mousemove"))
            }), 500))
          }
          _capture(kk) {
            if (!WR) return;
            const Rk = this._config.disable_capture_url_hashes ? AY(WR.location.href) : WR.location.href,
              jk = this._config.custom_personal_data_properties,
              rk = this._config.mask_personal_data_properties ? [...sc, ...jk || []] : [],
              Yk = ic(Rk, rk, Pc);
            this._buffer = this._buffer || {}, this._buffer[Yk] || (this._buffer[Yk] = []), this._buffer[Yk].push(kk)
          }
          _flush() {
            this._buffer && !qj(this._buffer) && this.instance.capture("$$heatmap", {
              $heatmap_data: this.getAndClearBuffer()
            })
          }
        },
        deadClicksAutocapture: Sc,
        webVitalsAutocapture: class {
          constructor(kk) {
            var Rk;
            this._instance = kk, this._enabledServerSide = !1, this._initialized = !1, this._buffer = {
              navigationKey: void 0,
              url: void 0,
              metrics: [],
              firstMetricTimestamp: void 0
            }, this._flushToCapture = () => {
              clearTimeout(this._delayedFlushTimer), this._delayedFlushTimer = void 0, 0 !== this._buffer.metrics.length && (this._instance.capture("$web_vitals", IY({
                $current_url: this._buffer.url
              }, this._buffer.metrics.reduce(((kk, Rk) => IY(IY({}, kk), {}, {
                [`$web_vitals_${Rk.name}_event`]: IY({}, Rk),
                [`$web_vitals_${Rk.name}_value`]: Rk.value
              })), {}))), this._buffer = {
                navigationKey: void 0,
                url: void 0,
                metrics: [],
                firstMetricTimestamp: void 0
              })
            }, this._addToBuffer = kk => {
              var Rk;
              if (this._buffer = this._buffer || {
                  navigationKey: void 0,
                  url: void 0,
                  metrics: [],
                  firstMetricTimestamp: void 0
                }, zj(null == kk ? void 0 : kk.name) || zj(null == kk ? void 0 : kk.value)) return void QC.error("Invalid metric received", kk);
              const jk = "string" == typeof kk.navigationURL ? kk.navigationURL : void 0,
                rk = this._maskedURL(jk);
              if (nj(rk)) return;
              const Yk = Fj(kk.navigationId) || "string" == typeof kk.navigationId ? `navigation:${kk.navigationId}` : `url:${rk}`;
              if (this._maxAllowedValue && kk.value >= this._maxAllowedValue) return void QC.error("Ignoring metric with value >= " + this._maxAllowedValue, kk);
              this._buffer.navigationKey !== Yk && (this._flushToCapture(), this._delayedFlushTimer = setTimeout(this._flushToCapture, this.flushToCaptureTimeoutMs)), nj(this._buffer.navigationKey) && (this._buffer.navigationKey = Yk, this._buffer.url = rk), this._buffer.firstMetricTimestamp = nj(this._buffer.firstMetricTimestamp) ? Date.now() : this._buffer.firstMetricTimestamp;
              const Qk = null === (Rk = this._instance.sessionManager) || void 0 === Rk ? void 0 : Rk.checkAndGetSessionAndWindowId(!0),
                wk = IY(IY(IY({}, kk), jk ? {
                  navigationURL: rk
                } : {}), {}, {
                  $current_url: rk,
                  timestamp: Date.now()
                });
              if (delete wk.entries, Sj(kk.attribution) && this.attributionMetrics.indexOf(kk.name) > -1) {
                const Rk = {};
                for (const jk of yC) {
                  const rk = "url" === jk && "string" == typeof kk.attribution[jk] ? this._maskedURL(kk.attribution[jk]) : kk.attribution[jk];
                  nj(rk) || (Rk[jk] = rk)
                }
                wk.attribution = Rk
              } else delete wk.attribution;
              nj(Qk) || (wk.$session_id = Qk.sessionId, wk.$window_id = Qk.windowId), this._buffer.metrics.push(wk), this._buffer.metrics.length === this.allowedMetrics.length && this._flushToCapture()
            }, this._startCapturing = () => {
              if (this._initialized) return;
              let kk, Rk, jk, rk, Yk = !1;
              const Qk = cj.__PosthogExtensions__,
                wk = null == Qk ? void 0 : Qk.postHogWebVitalsCallbacksByFlavor,
                Tk = (null == wk ? void 0 : wk[this._callbackFlavor]) || ("web-vitals" === this._callbackFlavor && nj(wk) ? null == Qk ? void 0 : Qk.postHogWebVitalsCallbacks : void 0);
              if (!nj(Tk)) {
                const Qk = Tk.withoutAttribution,
                  wk = this.attributionMetrics;
                Yk = !nj(Qk), kk = wk.indexOf("LCP") > -1 ? Tk.onLCP : (null == Qk ? void 0 : Qk.onLCP) || Tk.onLCP, Rk = wk.indexOf("CLS") > -1 ? Tk.onCLS : (null == Qk ? void 0 : Qk.onCLS) || Tk.onCLS, jk = wk.indexOf("FCP") > -1 ? Tk.onFCP : (null == Qk ? void 0 : Qk.onFCP) || Tk.onFCP, rk = wk.indexOf("INP") > -1 ? Tk.onINP : (null == Qk ? void 0 : Qk.onINP) || Tk.onINP
              }
              if (!(kk && Rk && jk && rk)) return void QC.error("web vitals callbacks not loaded - not starting");
              const ck = {
                  reportSoftNavs: this.useSoftNavs
                },
                yk = Yk && this.attributionMetrics.indexOf("INP") > -1 ? IY(IY({}, ck), {}, {
                  includeProcessedEventEntries: !1
                }) : ck;
              this.allowedMetrics.indexOf("LCP") > -1 && kk(this._addToBuffer.bind(this), ck), this.allowedMetrics.indexOf("CLS") > -1 && Rk(this._addToBuffer.bind(this), ck), this.allowedMetrics.indexOf("FCP") > -1 && jk(this._addToBuffer.bind(this), ck), this.allowedMetrics.indexOf("INP") > -1 && rk(this._addToBuffer.bind(this), yk), this._initialized = !0
            }, this._enabledServerSide = !!(null === (Rk = this._instance.persistence) || void 0 === Rk ? void 0 : Rk.props[fk]), this.startIfEnabled()
          }
          get _perfConfig() {
            return this._instance.config.capture_performance
          }
          get allowedMetrics() {
            var kk, Rk;
            const jk = Sj(this._perfConfig) ? null === (kk = this._perfConfig) || void 0 === kk ? void 0 : kk.web_vitals_allowed_metrics : void 0;
            return zj(jk) ? (null === (Rk = this._instance.persistence) || void 0 === Rk ? void 0 : Rk.props.$web_vitals_allowed_metrics) || TC : jk
          }
          get flushToCaptureTimeoutMs() {
            return (Sj(this._perfConfig) ? this._perfConfig.web_vitals_delayed_flush_ms : void 0) || 5e3
          }
          get attributionMetrics() {
            const kk = Sj(this._perfConfig) ? this._perfConfig.web_vitals_attribution : void 0;
            return Zj(kk) ? kk ? TC : [] : dj(kk) ? kk : cC
          }
          get useAttribution() {
            return this.attributionMetrics.length > 0
          }
          get useSoftNavs() {
            const kk = Sj(this._perfConfig) ? this._perfConfig.__preview_web_vitals_soft_navs : void 0;
            return null != kk && kk
          }
          get _maxAllowedValue() {
            const kk = Sj(this._perfConfig) && Fj(this._perfConfig.__web_vitals_max_value) ? this._perfConfig.__web_vitals_max_value : wC;
            return kk > 0 && 6e4 >= kk ? wC : kk
          }
          get isEnabled() {
            const kk = null == Rj ? void 0 : Rj.protocol;
            if ("http:" !== kk && "https:" !== kk) return QC.info("Web Vitals are disabled on non-http/https protocols"), !1;
            const Rk = Sj(this._perfConfig) ? this._perfConfig.web_vitals : Zj(this._perfConfig) ? this._perfConfig : void 0;
            return Zj(Rk) ? Rk : this._enabledServerSide
          }
          startIfEnabled() {
            this.isEnabled && !this._initialized && (QC.info("enabled, starting..."), this._loadScript(this._startCapturing))
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const Rk = kk.config;
            if (!("capturePerformance" in Rk)) return;
            const jk = Sj(Rk.capturePerformance) && !!Rk.capturePerformance.web_vitals,
              rk = Sj(Rk.capturePerformance) ? Rk.capturePerformance.web_vitals_allowed_metrics : void 0;
            this._instance.persistence && (this._instance.persistence.register({
              [fk]: jk
            }), this._instance.persistence.register({
              [uk]: rk
            })), this._enabledServerSide = jk, this.startIfEnabled()
          }
          get _callbackFlavor() {
            return this.useSoftNavs ? this.useAttribution ? "web-vitals-with-attribution-soft-navs" : "web-vitals-soft-navs" : this.useAttribution ? "web-vitals-with-attribution" : "web-vitals"
          }
          _loadScript(kk) {
            var Rk;
            const jk = cj.__PosthogExtensions__,
              rk = this._callbackFlavor,
              Yk = null == jk ? void 0 : jk.postHogWebVitalsCallbacksByFlavor;
            (null == Yk ? void 0 : Yk[rk]) || "web-vitals" === rk && nj(Yk) && (null == jk ? void 0 : jk.postHogWebVitalsCallbacks) ? kk() : null == jk || null === (Rk = jk.loadExternalDependency) || void 0 === Rk || Rk.call(jk, this._instance, rk, (Rk => {
              Rk ? QC.error("failed to load script", Rk) : kk()
            }))
          }
          _maskedURL(kk) {
            const Rk = kk || (null == WR ? void 0 : WR.location.href);
            if (!Rk) return void QC.error("Could not determine current URL");
            const jk = this._instance.config.disable_capture_url_hashes ? AY(Rk) : Rk,
              rk = this._instance.config.custom_personal_data_properties,
              Yk = this._instance.config.mask_personal_data_properties ? [...sc, ...rk || []] : [];
            return ic(jk, Yk, Pc)
          }
        }
      },
      ZE = {
        exceptionObserver: class {
          constructor(kk) {
            var Rk;
            this._startCapturing = () => {
              var kk;
              if (!WR || !this.isEnabled || !(null === (kk = cj.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.errorWrappingFunctions)) return;
              const Rk = cj.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
                jk = cj.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
                rk = cj.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
              try {
                !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = Rk(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = jk(this.captureException.bind(this))), !this._unwrapConsoleError && this._config.capture_console_errors && (this._unwrapConsoleError = rk(this.captureException.bind(this)))
              } catch (kk) {
                kC.error("failed to start", kk), this._stopCapturing()
              }
            }, this._instance = kk, this._remoteEnabled = !!(null === (Rk = this._instance.persistence) || void 0 === Rk ? void 0 : Rk.props[Jk]), this._rateLimiter = new ej(IY(IY({}, function() {
              let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
              var Rk, jk, rk, Yk;
              return {
                refillRate: null !== (Rk = null !== (jk = kk.exceptionRateLimiterRefillRate) && void 0 !== jk ? jk : kk.__exceptionRateLimiterRefillRate) && void 0 !== Rk ? Rk : 1,
                bucketSize: null !== (rk = null !== (Yk = kk.exceptionRateLimiterBucketSize) && void 0 !== Yk ? Yk : kk.__exceptionRateLimiterBucketSize) && void 0 !== rk ? rk : 10
              }
            }(this._instance.config.error_tracking)), {}, {
              refillInterval: 1e4,
              _logger: kC
            })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
          }
          _requiredConfig() {
            const kk = this._instance.config.capture_exceptions;
            let Rk = {
              capture_unhandled_errors: !1,
              capture_unhandled_rejections: !1,
              capture_console_errors: !1
            };
            return Sj(kk) ? Rk = IY(IY({}, Rk), kk) : (nj(kk) ? this._remoteEnabled : kk) && (Rk = IY(IY({}, Rk), {}, {
              capture_unhandled_errors: !0,
              capture_unhandled_rejections: !0
            })), Rk
          }
          get isEnabled() {
            return this._config.capture_console_errors || this._config.capture_unhandled_errors || this._config.capture_unhandled_rejections
          }
          startIfEnabledOrStop() {
            this.isEnabled ? (kC.info("enabled"), this._stopCapturing(), this._loadScript(this._startCapturing)) : this._stopCapturing()
          }
          _loadScript(kk) {
            var Rk, jk, rk;
            (null === (Rk = cj.__PosthogExtensions__) || void 0 === Rk ? void 0 : Rk.errorWrappingFunctions) ? kk(): null === (jk = cj.__PosthogExtensions__) || void 0 === jk || null === (rk = jk.loadExternalDependency) || void 0 === rk || rk.call(jk, this._instance, "exception-autocapture", (Rk => {
              if (Rk) return kC.error("failed to load script", Rk);
              kk()
            }))
          }
          _stopCapturing() {
            var kk, Rk, jk;
            null === (kk = this._unwrapOnError) || void 0 === kk || kk.call(this), this._unwrapOnError = void 0, null === (Rk = this._unwrapUnhandledRejection) || void 0 === Rk || Rk.call(this), this._unwrapUnhandledRejection = void 0, null === (jk = this._unwrapConsoleError) || void 0 === jk || jk.call(this), this._unwrapConsoleError = void 0
          }
          onRemoteConfig(kk) {
            if (!kk.ok) return;
            const Rk = kk.config;
            "autocaptureExceptions" in Rk && (this._remoteEnabled = !!Rk.autocaptureExceptions || !1, this._instance.persistence && this._instance.persistence.register({
              [Jk]: this._remoteEnabled
            }), this._config = this._requiredConfig(), this.startIfEnabledOrStop())
          }
          onConfigChange() {
            this._config = this._requiredConfig()
          }
          captureException(kk) {
            try {
              var Rk, jk, rk;
              const Yk = null !== (Rk = null == kk || null === (jk = kk.$exception_list) || void 0 === jk || null === (jk = jk[0]) || void 0 === jk ? void 0 : jk.type) && void 0 !== Rk ? Rk : "Exception";
              if (this._rateLimiter.consumeRateLimit(Yk)) return void kC.info("Skipping exception capture because of client rate limiting.", {
                exception: Yk
              });
              null === (rk = this._instance.exceptions) || void 0 === rk || rk.sendExceptionEvent(kk)
            } catch (kk) {}
          }
        },
        exceptions: class {
          constructor(kk) {
            var Rk, jk;
            this._suppressionRules = [], this._errorPropertiesBuilder = new aY([new gY, new QQ, new WY, new eY, new rQ, new jQ, new MY, new YQ], function(kk) {
              for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
              return function(Rk) {
                let rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
                const Yk = [],
                  Qk = Rk.split("\n"),
                  wk = Math.min(Qk.length, rk + 1e3),
                  Tk = [];
                for (let Uk = rk; wk > Uk; Uk++) {
                  const Rk = Qk[Uk];
                  if (Rk.length > 1024) continue;
                  const rk = fY.test(Rk) ? Rk.replace(fY, "$1") : Rk;
                  if (!rk.match(/\S*Error: /)) {
                    for (const Rk of jk) {
                      const jk = Rk(rk, kk);
                      if (jk) {
                        Yk.push(jk);
                        const kk = VY(Yk);
                        if (kk) {
                          for (let Rk = Tk.length - 1; Rk >= 0; Rk--) {
                            const jk = Tk[Rk];
                            if (kk.start >= jk.start + jk.length) break;
                            Tk.pop()
                          }
                          Tk.push(kk)
                        }
                        break
                      }
                    }
                    if (mY(Yk, Tk) >= 50) break
                  }
                }
                const ck = [...Tk].sort(((kk, Rk) => Rk.start - kk.start)),
                  yk = ck[ck.length - 1];
                if (yk) {
                  const kk = uY(Yk, yk);
                  Yk.splice(yk.start - kk, kk);
                  for (const Rk of ck) Rk.start -= kk
                }
                for (const kk of ck) sY(Yk, kk);
                return Tk.some((kk => 0 === kk.start && Yk.length === kk.length)) && function(kk) {
                    const Rk = kk.map((kk => `${kk.function}|${kk.filename}|${kk.lineno}|${kk.colno}|${kk.module}`));
                    let jk = 0;
                    for (let rk = 1; Rk.length > rk; rk++) hY(Rk, rk, jk) && (jk = rk);
                    kk.push(...kk.splice(0, jk))
                  }(Yk),
                  function(kk) {
                    if (!kk.length) return [];
                    const Rk = Array.from(kk);
                    return Rk.reverse(), Rk.slice(0, 50).map((kk => {
                      return IY(IY({}, kk), {}, {
                        filename: kk.filename || (jk = Rk, jk[jk.length - 1] || {}).filename,
                        function: kk.function || "?"
                      });
                      var jk
                    }))
                  }(Yk)
              }
            }("web:javascript", xY, vY)), this._instance = kk, this._suppressionRules = null !== (Rk = null === (jk = this._instance.persistence) || void 0 === jk ? void 0 : jk.get_property("$error_tracking_suppression_rules")) && void 0 !== Rk ? Rk : [], this._exceptionStepsConfig = UQ(this._getExceptionStepsConfig()), this._exceptionStepsBuffer = new AQ(this._exceptionStepsConfig)
          }
          onConfigChange() {
            this._exceptionStepsConfig = UQ(this._getExceptionStepsConfig()), this._exceptionStepsBuffer.setConfig(this._exceptionStepsConfig)
          }
          onRemoteConfig(kk) {
            var Rk, jk, rk;
            if (!kk.ok) return;
            const Yk = kk.config;
            if (!("errorTracking" in Yk)) return;
            const Qk = null !== (Rk = null === (jk = Yk.errorTracking) || void 0 === jk ? void 0 : jk.suppressionRules) && void 0 !== Rk ? Rk : [],
              wk = null === (rk = Yk.errorTracking) || void 0 === rk ? void 0 : rk.captureExtensionExceptions;
            this._suppressionRules = Qk, this._instance.persistence && this._instance.persistence.register({
              [Nk]: this._suppressionRules,
              [vk]: wk
            })
          }
          get _captureExtensionExceptions() {
            var kk;
            const Rk = !!this._instance.get_property(vk),
              jk = this._instance.config.error_tracking.captureExtensionExceptions;
            return null !== (kk = null != jk ? jk : Rk) && void 0 !== kk && kk
          }
          buildProperties(kk, Rk) {
            return this._errorPropertiesBuilder.buildFromUnknown(kk, {
              syntheticException: null == Rk ? void 0 : Rk.syntheticException,
              mechanism: {
                handled: null == Rk ? void 0 : Rk.handled
              }
            })
          }
          addExceptionStep(kk, Rk) {
            if (this._exceptionStepsConfig.enabled) try {
              if (!Kj(kk) || 0 === kk.trim().length) return void hC.warn("Ignoring exception step because message must be a non-empty string");
              const {
                sanitizedProperties: jk,
                droppedKeys: rk
              } = function(kk) {
                if (!kk) return {
                  sanitizedProperties: {},
                  droppedKeys: []
                };
                const Rk = [];
                return {
                  sanitizedProperties: Object.keys(kk).reduce(((jk, rk) => cQ.has(rk) ? (Rk.push(rk), jk) : (jk[rk] = kk[rk], jk)), {}),
                  droppedKeys: Rk
                }
              }(this._coerceExceptionStepProperties(Rk));
              rk.length > 0 && hC.warn("Ignoring reserved exception step fields", {
                droppedKeys: rk
              }), this._exceptionStepsBuffer.add(IY({
                [wQ]: kk,
                [TQ]: (new Date).toISOString()
              }, jk))
            } catch (kk) {
              hC.error("Failed to add exception step. Ignoring breadcrumb.", kk)
            }
          }
          sendExceptionEvent(kk) {
            try {
              const Rk = kk.$exception_list;
              if (this._isExceptionList(Rk)) {
                if (this._matchesSuppressionRule(Rk)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void hC.info("Skipping exception capture because a suppression rule matched");
                if (!this._captureExtensionExceptions && this._isExtensionException(Rk)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void hC.info("Skipping exception capture because it was thrown by an extension");
                if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(Rk)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void hC.info("Skipping exception capture because it was thrown by an injected browser script");
                if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(Rk)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void hC.info("Skipping exception capture because it was thrown by the PostHog SDK")
              }
              const jk = this._exceptionStepsConfig.enabled && zj(kk.$exception_steps) ? this._addBufferedExceptionSteps(kk) : kk,
                rk = function() {
                  if ("u" > typeof process) {
                    var kk;
                    const Rk = null === (kk = {
                      NODE_ENV: "production",
                      PUBLIC_URL: "",
                      WDS_SOCKET_HOST: void 0,
                      WDS_SOCKET_PATH: void 0,
                      WDS_SOCKET_PORT: void 0,
                      FAST_REFRESH: !0,
                      REACT_APP_DEV_URLS: "false"
                    }.POSTHOG_RELEASE_ID) || void 0 === kk ? void 0 : kk.trim();
                    if (Rk) return Rk
                  }
                  const Rk = globalThis._posthogReleaseId;
                  return "string" == typeof Rk && Rk.length > 0 ? Rk : void 0
                }();
              rk && (jk.$release_id = rk);
              try {
                const kk = this._instance.capture("$exception", jk, {
                  _noTruncate: !0,
                  _batchKey: "exceptionEvent",
                  _originatedFromCaptureException: !0
                });
                return kk && this._exceptionStepsBuffer.clear(), kk
              } catch (kk) {
                return mC(kk) || hC.error("Failed to capture exception event. Dropping this exception.", kk), void this._exceptionStepsBuffer.clear()
              }
            } catch (kk) {
              return void(mC(kk) || hC.error("Failed to process exception event. Ignoring this exception.", kk))
            }
          }
          _addBufferedExceptionSteps(kk) {
            try {
              const Rk = this._exceptionStepsBuffer.getAttachable();
              return 0 === Rk.length ? kk : IY(IY({}, kk), {}, {
                $exception_steps: Rk
              })
            } catch (Yk) {
              return hC.error("Failed to read buffered exception steps. Capturing exception without steps.", Yk), kk
            }
          }
          _addDroppedExceptionStep(kk) {
            this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
              [wQ]: kk,
              [TQ]: (new Date).toISOString()
            })
          }
          _coerceExceptionStepProperties(kk) {
            return Sj(kk) ? IY({}, kk) : {}
          }
          _getExceptionStepsConfig() {
            var kk, Rk;
            return null !== (kk = null === (Rk = this._instance.config.error_tracking) || void 0 === Rk ? void 0 : Rk.exception_steps) && void 0 !== kk ? kk : {}
          }
          _matchesSuppressionRule(kk) {
            if (0 === kk.length) return !1;
            try {
              const Rk = kk.reduce(((kk, Rk) => {
                let {
                  type: jk,
                  value: rk
                } = Rk;
                return Kj(jk) && jk.length > 0 && kk.$exception_types.push(jk), Kj(rk) && rk.length > 0 && kk.$exception_values.push(rk), kk
              }), {
                $exception_types: [],
                $exception_values: []
              });
              return this._suppressionRules.some((kk => {
                const jk = kk.values.map((kk => {
                  const jk = rA[kk.operator],
                    rk = Rk[kk.key];
                  if (!jk || !rk) return !1;
                  const Yk = dj(kk.value) ? kk.value : [kk.value];
                  return Yk.length > 0 && jk(Yk, rk)
                }));
                return "OR" === kk.type ? jk.some(Boolean) : jk.every(Boolean)
              }))
            } catch (kk) {
              return hC.warn("Failed to evaluate suppression rules. Capturing the exception.", kk), !1
            }
          }
          _isExtensionException(kk) {
            const Rk = kk.flatMap((kk => {
                var Rk, jk;
                return null !== (Rk = null === (jk = kk.stacktrace) || void 0 === jk ? void 0 : jk.frames) && void 0 !== Rk ? Rk : []
              })),
              jk = Rk.filter((kk => {
                let {
                  filename: Rk
                } = kk;
                return !!Rk && WC.some((kk => Rk.startsWith(kk)))
              }));
            return 0 !== jk.length && (!jk.every((kk => {
              let {
                filename: Rk
              } = kk;
              return !!Rk && Rk.startsWith(gC)
            })) || kk.some((kk => {
              let {
                type: Rk,
                value: jk
              } = kk;
              return "NoResponse" === Rk || Kj(jk) && eC.some((kk => {
                let {
                  value: Rk,
                  exact: rk
                } = kk;
                return rk ? jk === Rk : jk.includes(Rk)
              }))
            })) && !Rk.some((kk => {
              let {
                in_app: Rk,
                filename: jk
              } = kk;
              return Rk && !(null == jk ? void 0 : jk.startsWith(gC))
            })))
          }
          _isInjectedBrowserScriptException(kk) {
            return kk.some((kk => {
              let {
                value: Rk
              } = kk;
              return Kj(Rk) && OC.some((kk => Rk.includes(kk)))
            }))
          }
          _isPostHogException(kk) {
            if (kk.length > 0) {
              var Rk, jk, rk, Yk;
              const Qk = null !== (Rk = null === (jk = kk[0].stacktrace) || void 0 === jk ? void 0 : jk.frames) && void 0 !== Rk ? Rk : [],
                wk = Qk[Qk.length - 1];
              return null !== (rk = null == wk || null === (Yk = wk.filename) || void 0 === Yk ? void 0 : Yk.includes("posthog.com/static")) && void 0 !== rk && rk
            }
            return !1
          }
          _isExceptionList(kk) {
            return !zj(kk) && dj(kk)
          }
        }
      },
      oE = IY({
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
            const Rk = kk.config;
            if ("productTours" in Rk) {
              var jk, rk;
              if (this._persistence && this._persistence.register({
                  [Vk]: !!Rk.productTours
                }), !bC(this._instance)) return !this._productTourManager && zj(null === (jk = this._persistence) || void 0 === jk ? void 0 : jk.props.ph_product_tours) || DC.info("product tours disabled; stopping and clearing cached tours"), null === (rk = this._productTourManager) || void 0 === rk || rk.stop(), this._productTourManager = null, void this.clearCache();
              this.loadIfEnabled()
            }
          }
          loadIfEnabled() {
            !this._productTourManager && bC(this._instance) && this._loadScript((() => this._startProductTours()))
          }
          _loadScript(kk) {
            var Rk, jk, rk;
            (null === (Rk = cj.__PosthogExtensions__) || void 0 === Rk ? void 0 : Rk.generateProductTours) ? kk(): null === (jk = cj.__PosthogExtensions__) || void 0 === jk || null === (rk = jk.loadExternalDependency) || void 0 === rk || rk.call(jk, this._instance, "product-tours", (Rk => {
              Rk ? DC.error("Could not load product tours script", Rk) : kk()
            }))
          }
          _startProductTours() {
            var kk;
            !this._productTourManager && (null === (kk = cj.__PosthogExtensions__) || void 0 === kk ? void 0 : kk.generateProductTours) && (this._productTourManager = cj.__PosthogExtensions__.generateProductTours(this._instance, !0))
          }
          getProductTours(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            if (dj(this._cachedTours) && !Rk) return void kk(this._cachedTours, {
              isLoaded: !0
            });
            const jk = this._persistence;
            if (jk) {
              const rk = jk.props[CR];
              if (dj(rk) && !Rk) return this._cachedTours = rk, void kk(rk, {
                isLoaded: !0
              })
            }
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/product_tours/?token=${this._instance.config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Rk => {
                if (!bC(this._instance)) return void kk([], {
                  isLoaded: !0
                });
                const rk = Rk.statusCode;
                if (200 !== rk || !Rk.json) {
                  const jk = `Product Tours API could not be loaded, status: ${rk}`;
                  return 0 === rk ? Rk.error || DC.warn(jk) : DC.error(jk), void kk([], {
                    isLoaded: !1,
                    error: jk
                  })
                }
                const Yk = dj(Rk.json.product_tours) ? Rk.json.product_tours : [];
                this._cachedTours = Yk, jk && jk.register({
                  [CR]: Yk
                }), kk(Yk, {
                  isLoaded: !0
                })
              }
            })
          }
          getActiveProductTours(kk) {
            zj(this._productTourManager) ? kk([], {
              isLoaded: !1,
              error: "Product tours not loaded"
            }) : this._productTourManager.getActiveProductTours(kk)
          }
          showProductTour(kk) {
            var Rk;
            null === (Rk = this._productTourManager) || void 0 === Rk || Rk.showTourById(kk)
          }
          previewTour(kk) {
            this._productTourManager ? this._productTourManager.previewTour(kk) : this._loadScript((() => {
              var Rk;
              this._startProductTours(), null === (Rk = this._productTourManager) || void 0 === Rk || Rk.previewTour(kk)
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
            var Rk;
            null === (Rk = this._productTourManager) || void 0 === Rk || Rk.resetTour(kk)
          }
          resetAllTours() {
            var kk;
            null === (kk = this._productTourManager) || void 0 === kk || kk.resetAllTours()
          }
          cancelPendingTour(kk) {
            var Rk;
            null === (Rk = this._productTourManager) || void 0 === Rk || Rk.cancelPendingTour(kk)
          }
        }
      }, zE),
      tE = {
        siteApps: class {
          constructor(kk) {
            this._instance = kk, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
          }
          get isEnabled() {
            return !!this._instance.config.opt_in_site_apps
          }
          _eventCollector(kk, Rk) {
            if (!Rk) return;
            const jk = this.globalsForEvent(Rk);
            this._bufferedInvocations.push(jk), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
          }
          get siteAppLoaders() {
            var kk;
            return null === (kk = cj._POSTHOG_REMOTE_CONFIG) || void 0 === kk || null === (kk = kk[this._instance.config.token]) || void 0 === kk ? void 0 : kk.siteApps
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
            var Rk, jk, rk, Yk, Qk, wk, Tk;
            if (!kk) throw new Error("Event payload is required");
            const ck = {},
              yk = this._instance.get_property("$groups") || [],
              Uk = this._instance.get_property("$stored_group_properties") || {};
            for (const [Ek, Gk] of Object.entries(Uk)) ck[Ek] = {
              id: yk[Ek],
              type: Ek,
              properties: Gk
            };
            const {
              $set_once: Ak,
              $set: Ck
            } = kk;
            return {
              event: IY(IY({}, aQ(kk, BC)), {}, {
                properties: IY(IY(IY({}, kk.properties), Ck ? {
                  $set: IY(IY({}, null !== (Rk = null === (jk = kk.properties) || void 0 === jk ? void 0 : jk.$set) && void 0 !== Rk ? Rk : {}), Ck)
                } : {}), Ak ? {
                  $set_once: IY(IY({}, null !== (rk = null === (Yk = kk.properties) || void 0 === Yk ? void 0 : Yk.$set_once) && void 0 !== rk ? rk : {}), Ak)
                } : {}),
                elements_chain: null !== (Qk = null === (wk = kk.properties) || void 0 === wk ? void 0 : wk.$elements_chain) && void 0 !== Qk ? Qk : "",
                distinct_id: null === (Tk = kk.properties) || void 0 === Tk ? void 0 : Tk.distinct_id
              }),
              person: {
                properties: this._instance.get_property("$stored_person_properties")
              },
              groups: ck
            }
          }
          _prepareElementForSiteApp(kk) {
            var Rk;
            const jk = null === (Rk = kk.tagName) || void 0 === Rk ? void 0 : Rk.toLowerCase();
            return "style" === jk && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(kk) || (IC.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === jk && this._instance.config.prepare_external_dependency_script ? this._instance.config.prepare_external_dependency_script(kk) || (IC.error("prepare_external_dependency_script returned null"), null) : kk
          }
          _patchSiteAppElementInsertionMethods() {
            var kk, Rk, jk, rk, Yk, Qk, wk, Tk;
            if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
            const ck = null == kj ? void 0 : kj.defaultView,
              yk = null == ck || null === (kk = ck.Node) || void 0 === kk ? void 0 : kk.prototype;
            if (!ck || !yk) return () => {};
            if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
            const Uk = [],
              Ak = this,
              Ck = new WeakSet,
              Ek = (kk, Rk, jk) => {
                if (!(null == kk ? void 0 : kk[Rk])) return;
                const rk = kk[Rk];
                kk[Rk] = jk(rk), Uk.push((() => {
                  kk[Rk] = rk
                }))
              },
              Gk = kk => {
                if (Ck.has(kk)) return kk;
                const Rk = Ak._prepareElementForSiteApp(kk);
                return Rk && Ck.add(Rk), Rk
              },
              Lk = kk => kk.map((kk => "string" == typeof kk ? kk : Gk(kk))).filter((kk => !pj(kk)));
            return Ek(yk, "appendChild", (kk => function(Rk) {
              const jk = Gk(Rk);
              return jk ? kk.call(this, jk) : Rk
            })), Ek(yk, "insertBefore", (kk => function(Rk, jk) {
              const rk = Gk(Rk);
              return rk ? kk.call(this, rk, jk) : Rk
            })), Ek(yk, "replaceChild", (kk => function(Rk, jk) {
              const rk = Gk(Rk);
              return rk ? kk.call(this, rk, jk) : jk
            })), [null === (Rk = ck.Element) || void 0 === Rk ? void 0 : Rk.prototype, null === (jk = ck.Document) || void 0 === jk ? void 0 : jk.prototype, null === (rk = ck.DocumentFragment) || void 0 === rk ? void 0 : rk.prototype].forEach((kk => {
              Ek(kk, "append", (kk => function() {
                for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
                return kk.apply(this, Lk(jk))
              })), Ek(kk, "prepend", (kk => function() {
                for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
                return kk.apply(this, Lk(jk))
              }))
            })), [null === (Yk = ck.Element) || void 0 === Yk ? void 0 : Yk.prototype, null === (Qk = ck.CharacterData) || void 0 === Qk ? void 0 : Qk.prototype, null === (wk = ck.DocumentType) || void 0 === wk ? void 0 : wk.prototype].forEach((kk => {
              Ek(kk, "before", (kk => function() {
                for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
                return kk.apply(this, Lk(jk))
              })), Ek(kk, "after", (kk => function() {
                for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
                return kk.apply(this, Lk(jk))
              })), Ek(kk, "replaceWith", (kk => function() {
                for (var Rk = arguments.length, jk = new Array(Rk), rk = 0; rk < Rk; rk++) jk[rk] = arguments[rk];
                const Yk = Lk(jk);
                return jk.length && !Yk.length ? void 0 : kk.apply(this, Yk)
              }))
            })), Ek(null === (Tk = ck.Element) || void 0 === Tk ? void 0 : Tk.prototype, "insertAdjacentElement", (kk => function(Rk, jk) {
              const rk = Gk(jk);
              return rk ? kk.call(this, Rk, rk) : null
            })), this._restoreSiteAppElementPatches = () => {
              Uk.forEach((kk => kk())), this._restoreSiteAppElementPatches = void 0
            }, this._releaseSiteAppElementPatches()
          }
          _releaseSiteAppElementPatches() {
            let kk = !1;
            return () => {
              var Rk;
              kk || (kk = !0, this._siteAppElementPatchCount--, 0 === this._siteAppElementPatchCount && (null === (Rk = this._restoreSiteAppElementPatches) || void 0 === Rk || Rk.call(this)))
            }
          }
          _runWithPreparedSiteAppElements(kk) {
            let Rk = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
            const jk = this._patchSiteAppElementInsertionMethods();
            try {
              const rk = kk(jk);
              return Rk && jk(), rk
            } catch (kk) {
              throw jk(), kk
            }
          }
          setupSiteApp(kk) {
            const Rk = this.apps[kk.id],
              jk = () => {
                var jk;
                !Rk.errored && this._bufferedInvocations.length && (IC.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${kk.id}`), this._bufferedInvocations.forEach((kk => this._runWithPreparedSiteAppElements((() => {
                  var jk;
                  return null === (jk = Rk.processEvent) || void 0 === jk ? void 0 : jk.call(Rk, kk)
                })))), Rk.processedBuffer = !0), Object.values(this.apps).every((kk => kk.processedBuffer || kk.errored)) && (null === (jk = this._stopBuffering) || void 0 === jk || jk.call(this))
              };
            let rk = !1;
            const Yk = Yk => {
              Rk.errored = !Yk, Rk.loaded = !0, IC.info(`Site app with id ${kk.id} ${Yk?"loaded":"errored"}`), rk && jk()
            };
            try {
              const {
                processEvent: jk
              } = this._runWithPreparedSiteAppElements((Rk => kk.init({
                posthog: this._instance,
                callback(kk) {
                  Rk(), Yk(kk)
                }
              })), !1);
              jk && (Rk.processEvent = jk), rk = !0
            } catch (Rk) {
              IC.error(dC + kk.id, Rk), Yk(!1)
            }
            if (rk && Rk.loaded) try {
              jk()
            } catch (jk) {
              IC.error(`Error while processing buffered events PostHog app with config id ${kk.id}`, jk), Rk.errored = !0
            }
          }
          _setupSiteApps() {
            const kk = this.siteAppLoaders || [];
            for (const Rk of kk) this.apps[Rk.id] = {
              id: Rk.id,
              loaded: !1,
              errored: !1,
              processedBuffer: !1
            };
            for (const Rk of kk) this.setupSiteApp(Rk)
          }
          _onCapturedEvent(kk) {
            if (0 === Object.keys(this.apps).length) return;
            const Rk = this.globalsForEvent(kk);
            for (const jk of Object.values(this.apps)) try {
              this._runWithPreparedSiteAppElements((() => {
                var kk;
                return null === (kk = jk.processEvent) || void 0 === kk ? void 0 : kk.call(jk, Rk)
              }))
            } catch (Rk) {
              IC.error(`Error while processing event ${kk.event} for site app ${jk.id}`, Rk)
            }
          }
          onRemoteConfig(kk) {
            var Rk, jk, rk;
            if (null === (Rk = this.siteAppLoaders) || void 0 === Rk ? void 0 : Rk.length) return this.isEnabled ? (this._setupSiteApps(), void this._instance.on("eventCaptured", (kk => this._onCapturedEvent(kk)))) : void IC.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.');
            if (null === (jk = this._stopBuffering) || void 0 === jk || jk.call(this), !kk.ok) return;
            const Yk = kk.config;
            if (null === (rk = Yk.siteApps) || void 0 === rk ? void 0 : rk.length)
              if (this.isEnabled)
                for (const {
                    id: Tk,
                    url: ck
                  }
                  of Yk.siteApps) {
                  var Qk, wk;
                  cj[`__$$ph_site_app_${Tk}`] = this._instance, null === (Qk = cj.__PosthogExtensions__) || void 0 === Qk || null === (wk = Qk.loadSiteApp) || void 0 === wk || wk.call(Qk, this._instance, ck, (kk => {
                    if (kk) return IC.error(dC + Tk, kk)
                  }))
                } else IC.error('PostHog site apps are disabled. Enable the "opt_in_site_apps" config to proceed.')
          }
        }
      },
      XE = {
        tracingHeaders: class {
          constructor(kk) {
            this._instance = kk, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
              const kk = this._syncHostnamesForPatch();
              var Rk, jk;
              kk ? (nj(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (Rk = cj.__PosthogExtensions__) || void 0 === Rk || null === (Rk = Rk.tracingHeadersPatchFns) || void 0 === Rk ? void 0 : Rk._patchXHR(kk, (() => this._instance.get_distinct_id()), this._instance.sessionManager)), nj(this._restoreFetchPatch) && (this._restoreFetchPatch = null === (jk = cj.__PosthogExtensions__) || void 0 === jk || null === (jk = jk.tracingHeadersPatchFns) || void 0 === jk ? void 0 : jk._patchFetch(kk, (() => this._instance.get_distinct_id()), this._instance.sessionManager))) : this._stopCapturing()
            }
          }
          initialize() {
            this.startIfEnabledOrStop()
          }
          _loadScript(kk) {
            var Rk, jk, rk;
            (null === (Rk = cj.__PosthogExtensions__) || void 0 === Rk ? void 0 : Rk.tracingHeadersPatchFns) ? kk(): null === (jk = cj.__PosthogExtensions__) || void 0 === jk || null === (rk = jk.loadExternalDependency) || void 0 === rk || rk.call(jk, this._instance, "tracing-headers", (Rk => {
              if (Rk) return YC.error("failed to load script", Rk);
              kk()
            }))
          }
          _getConfiguredHostnames() {
            var kk, Rk;
            return null !== (kk = null !== (Rk = this._instance.config.tracing_headers) && void 0 !== Rk ? Rk : this._instance.config.addTracingHeaders) && void 0 !== kk ? kk : this._instance.config.__add_tracing_headers
          }
          _syncHostnamesForPatch() {
            const kk = this._getConfiguredHostnames();
            return dj(kk) ? (dj(this._hostnamesForPatch) ? this._hostnamesForPatch.splice(0, this._hostnamesForPatch.length, ...kk) : this._hostnamesForPatch = [...kk], kk.length > 0 ? this._hostnamesForPatch : void 0) : (dj(this._hostnamesForPatch) && this._hostnamesForPatch.splice(0), this._hostnamesForPatch = kk || void 0, this._hostnamesForPatch)
          }
          _stopCapturing() {
            var kk, Rk;
            null === (kk = this._restoreXHRPatch) || void 0 === kk || kk.call(this), null === (Rk = this._restoreFetchPatch) || void 0 === Rk || Rk.call(this), this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0
          }
          startIfEnabledOrStop() {
            this._syncHostnamesForPatch() ? this._loadScript(this._startCapturing) : this._stopCapturing()
          }
        }
      },
      xE = IY({
        surveys: class extends nC {
          constructor(kk) {
            var Rk;
            super(new HC(kk), (Rk = kk, {
              get projectToken() {
                return Rk.config.token
              },
              kv: new FC(Rk)
            })), this._instance = kk
          }
          _sendSurveysRequest(kk, Rk) {
            const jk = Rk.query ? nU(kk, Rk.query) : kk;
            return new Promise((kk => {
              var rk;
              this._instance._send_request({
                method: Rk.method,
                url: this._instance.requestRouter.endpointFor(null !== (rk = Rk.target) && void 0 !== rk ? rk : "api", jk),
                data: Rk.body,
                headers: Rk.headers,
                timeout: Rk.timeoutMs,
                fireCallbackOnDrop: !0,
                transport: Rk.transport,
                compression: Rk.compression,
                timestampMode: Rk.sentAt,
                callback: kk
              })
            }))
          }
        }
      }, zE),
      JE = {
        toolbar: class {
          constructor(kk) {
            this.instance = kk
          }
          _setToolbarState(kk) {
            cj.ph_toolbar_state = kk
          }
          _getToolbarState() {
            var kk;
            return null !== (kk = cj.ph_toolbar_state) && void 0 !== kk ? kk : 0
          }
          initialize() {
            return this.maybeLoadToolbar()
          }
          maybeLoadToolbar() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            var rk, Yk;
            if (Ww(this.instance.config)) return !1;
            if (!WR || !kj) return !1;
            kk = null !== (rk = kk) && void 0 !== rk ? rk : WR.location, jk = null !== (Yk = jk) && void 0 !== Yk ? Yk : WR.history;
            try {
              if (!Rk) {
                try {
                  WR.localStorage.setItem("test", "test"), WR.localStorage.removeItem("test")
                } catch (kk) {
                  return !1
                }
                Rk = null == WR ? void 0 : WR.localStorage
              }
              const rk = ZC || Vc(kk.hash, "__posthog") || Vc(kk.hash, "state");
              let Yk;
              const Qk = rk ? CY((() => JSON.parse(atob(decodeURIComponent(rk))))) || CY((() => JSON.parse(decodeURIComponent(rk)))) : null;
              return Qk && "ph_authorize" === Qk.action ? (Yk = Qk, Yk.source = "url", Yk && Object.keys(Yk).length > 0 && (Qk.desiredHash ? kk.hash = Qk.desiredHash : jk ? jk.replaceState(jk.state, "", kk.pathname + kk.search) : kk.hash = "")) : (Yk = JSON.parse(Rk.getItem(oC) || "{}"), Yk.source = "localstorage", delete Yk.userIntent), !(!Yk.token || this.instance.config.token !== Yk.token || (this.loadToolbar(Yk), 0))
            } catch (kk) {
              return !1
            }
          }
          _callLoadToolbar(kk) {
            const Rk = cj.ph_load_toolbar || cj.ph_load_editor;
            !zj(Rk) && lj(Rk) ? Rk(kk, this.instance) : tC.warn("No toolbar load function found")
          }
          loadToolbar(kk) {
            const Rk = !!(null == kj ? void 0 : kj.getElementById("__POSTHOG_TOOLBAR__"));
            if (!WR || Rk) return !1;
            const jk = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
              rk = IY(IY({
                token: this.instance.config.token
              }, kk), {}, {
                apiURL: this.instance.requestRouter.endpointFor("ui")
              }, jk ? {
                instrument: !1
              } : {});
            if (WR.localStorage.setItem(oC, JSON.stringify(IY(IY({}, rk), {}, {
                source: void 0
              }))), 2 === this._getToolbarState()) this._callLoadToolbar(rk);
            else if (0 === this._getToolbarState()) {
              var Yk, Qk;
              this._setToolbarState(1), null === (Yk = cj.__PosthogExtensions__) || void 0 === Yk || null === (Qk = Yk.loadExternalDependency) || void 0 === Qk || Qk.call(Yk, this.instance, "toolbar", (kk => {
                if (kk) return tC.error("[Toolbar] Failed to load", kk), void this._setToolbarState(0);
                this._setToolbarState(2), this._callLoadToolbar(rk)
              })), ew(WR, "turbolinks:load", (() => {
                this._setToolbarState(0), this.loadToolbar(rk)
              }))
            }
            return !0
          }
          _loadEditor(kk) {
            return this.loadToolbar(kk)
          }
          maybeLoadEditor() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
              Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
              jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
            return this.maybeLoadToolbar(kk, Rk, jk)
          }
        }
      },
      NE = IY({
        experiments: class kk {
          get _config() {
            return this._instance.config
          }
          constructor(Rk) {
            var jk = this;
            this._instance = Rk, this.getWebExperimentsAndEvaluateDisplayLogic = function() {
              let Rk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
              jk.getWebExperiments((Rk => {
                kk._logInfo("retrieved web experiments from the server"), jk._flagToExperiments = new Map, Rk.forEach((Rk => {
                  if (Rk.feature_flag_key) {
                    var rk;
                    jk._flagToExperiments && (kk._logInfo("setting flag key ", Rk.feature_flag_key, " to web experiment ", Rk), null === (rk = jk._flagToExperiments) || void 0 === rk || rk.set(Rk.feature_flag_key, Rk));
                    const Yk = jk._instance.getFeatureFlag(Rk.feature_flag_key);
                    Kj(Yk) && Rk.variants[Yk] && jk._applyTransforms(Rk.name, Yk, Rk.variants[Yk].transforms)
                  } else if (Rk.variants)
                    for (const Yk in Rk.variants) {
                      const rk = Rk.variants[Yk];
                      kk._matchesTestVariant(rk, jk._instance) && jk._applyTransforms(Rk.name, Yk, rk.transforms)
                    }
                }))
              }), Rk)
            }, this._instance.onFeatureFlags((kk => {
              this.onFeatureFlags(kk)
            }))
          }
          initialize() {}
          onFeatureFlags(Rk) {
            if (this._is_bot()) kk._logInfo(MC);
            else if (!this._config.disable_web_experiments) {
              if (zj(this._flagToExperiments)) return this._flagToExperiments = new Map, this.loadIfEnabled(), void this.previewWebExperiment();
              kk._logInfo("applying feature flags", Rk), Rk.forEach((kk => {
                var Rk;
                if (this._flagToExperiments && (null === (Rk = this._flagToExperiments) || void 0 === Rk ? void 0 : Rk.has(kk))) {
                  var jk;
                  const Rk = this._instance.getFeatureFlag(kk),
                    rk = null === (jk = this._flagToExperiments) || void 0 === jk ? void 0 : jk.get(kk);
                  Rk && (null == rk ? void 0 : rk.variants[Rk]) && this._applyTransforms(rk.name, Rk, rk.variants[Rk].transforms)
                }
              }))
            }
          }
          previewWebExperiment() {
            const Rk = kk.getWindowLocation();
            if (null == Rk ? void 0 : Rk.search) {
              const jk = fc(null == Rk ? void 0 : Rk.search, "__experiment_id"),
                rk = fc(null == Rk ? void 0 : Rk.search, "__experiment_variant");
              jk && rk && (kk._logInfo(`previewing web experiments ${jk} && ${rk}`), this.getWebExperiments((kk => {
                this._showPreviewWebExperiment(parseInt(jk), rk, kk)
              }), !1, !0))
            }
          }
          loadIfEnabled() {
            this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
          }
          getWebExperiments(kk, Rk, jk) {
            if (this._config.disable_web_experiments && !jk) return kk([]);
            const rk = this._instance.get_property("$web_experiments");
            if (rk && !Rk) return kk(rk);
            this._instance._send_request({
              url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
              method: "GET",
              timestampMode: "query",
              callback: Rk => kk(200 === Rk.statusCode && Rk.json && Rk.json.experiments || [])
            })
          }
          _showPreviewWebExperiment(Rk, jk, rk) {
            const Yk = rk.filter((kk => kk.id === Rk));
            Yk && Yk.length > 0 && (kk._logInfo(`Previewing web experiment [${Yk[0].name}] with variant [${jk}]`), this._applyTransforms(Yk[0].name, jk, Yk[0].variants[jk].transforms))
          }
          static _matchesTestVariant(Rk, jk) {
            return !zj(Rk.conditions) && kk._matchUrlConditions(Rk, jk) && kk._matchUTMConditions(Rk)
          }
          static _matchUrlConditions(Rk, jk) {
            var rk;
            if (zj(Rk.conditions) || zj(null === (rk = Rk.conditions) || void 0 === rk ? void 0 : rk.url)) return !0;
            const Yk = kk.getWindowLocation();
            if (Yk) {
              var Qk, wk, Tk;
              const kk = pT(jk, Yk.href);
              return !(null === (Qk = Rk.conditions) || void 0 === Qk ? void 0 : Qk.url) || kE[null !== (wk = null === (Tk = Rk.conditions) || void 0 === Tk ? void 0 : Tk.urlMatchType) && void 0 !== wk ? wk : "icontains"](Rk.conditions.url, kk)
            }
            return !1
          }
          static getWindowLocation() {
            return null == WR ? void 0 : WR.location
          }
          static _matchUTMConditions(kk) {
            var Rk;
            if (zj(kk.conditions) || zj(null === (Rk = kk.conditions) || void 0 === Rk ? void 0 : Rk.utm)) return !0;
            const jk = hc();
            if (jk.utm_source) {
              var rk, Yk, Qk, wk, Tk, ck, yk, Uk;
              const Rk = !(null === (rk = kk.conditions) || void 0 === rk || null === (rk = rk.utm) || void 0 === rk ? void 0 : rk.utm_campaign) || (null === (Yk = kk.conditions) || void 0 === Yk || null === (Yk = Yk.utm) || void 0 === Yk ? void 0 : Yk.utm_campaign) == jk.utm_campaign,
                Ak = !(null === (Qk = kk.conditions) || void 0 === Qk || null === (Qk = Qk.utm) || void 0 === Qk ? void 0 : Qk.utm_source) || (null === (wk = kk.conditions) || void 0 === wk || null === (wk = wk.utm) || void 0 === wk ? void 0 : wk.utm_source) == jk.utm_source,
                Ck = !(null === (Tk = kk.conditions) || void 0 === Tk || null === (Tk = Tk.utm) || void 0 === Tk ? void 0 : Tk.utm_medium) || (null === (ck = kk.conditions) || void 0 === ck || null === (ck = ck.utm) || void 0 === ck ? void 0 : ck.utm_medium) == jk.utm_medium,
                Ek = !(null === (yk = kk.conditions) || void 0 === yk || null === (yk = yk.utm) || void 0 === yk ? void 0 : yk.utm_term) || (null === (Uk = kk.conditions) || void 0 === Uk || null === (Uk = Uk.utm) || void 0 === Uk ? void 0 : Uk.utm_term) == jk.utm_term;
              return Rk && Ck && Ek && Ak
            }
            return !1
          }
          static _logInfo(kk) {
            for (var Rk = arguments.length, jk = new Array(Rk > 1 ? Rk - 1 : 0), rk = 1; rk < Rk; rk++) jk[rk - 1] = arguments[rk];
            Nw.info(`[WebExperiments] ${kk}`, jk)
          }
          _applyTransforms(Rk, jk, rk) {
            this._is_bot() ? kk._logInfo(MC) : "control" !== jk ? rk.forEach((rk => {
              if (rk.selector) {
                var Yk;
                kk._logInfo(`applying transform of variant ${jk} for experiment ${Rk} `, rk);
                const Qk = null === (Yk = document) || void 0 === Yk ? void 0 : Yk.querySelectorAll(rk.selector);
                null == Qk || Qk.forEach((kk => {
                  const Rk = kk;
                  rk.html && (Rk.innerHTML = rk.html), rk.css && Rk.setAttribute("style", rk.css)
                }))
              }
            })) : kk._logInfo("Control variants leave the page unmodified.")
          }
          _is_bot() {
            return MR && this._instance ? WU(MR, this._config.custom_blocked_useragents) : void 0
          }
        }
      }, zE),
      vE = {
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
            const Rk = kk.config.conversations;
            zj(Rk) || (Zj(Rk) ? this._isConversationsEnabled = Rk : (this._isConversationsEnabled = Rk.enabled, this._remoteConfig = Rk), this.loadIfEnabled())
          }
          reset() {
            var kk;
            null === (kk = this._conversationsManager) || void 0 === kk || kk.reset(), this._conversationsManager = null, this._isConversationsEnabled = void 0, this._remoteConfig = null, this._remoteConfigSuccessful = void 0, this._loadFailed = !1
          }
          loadIfEnabled() {
            if (this._conversationsManager) return;
            if (this._isInitializing) return;
            if (this._instance.config.disable_conversations) return;
            if (Ww(this._instance.config)) return;
            if (this._instance.config.cookieless_mode && this._instance.consent.isOptedOut()) return;
            const kk = null == cj ? void 0 : cj.__PosthogExtensions__;
            if (kk && !nj(this._isConversationsEnabled) && this._isConversationsEnabled)
              if (this._remoteConfig && this._remoteConfig.token) {
                this._isInitializing = !0;
                try {
                  const Rk = kk.initConversations;
                  if (Rk) return this._completeInitialization(Rk), void(this._isInitializing = !1);
                  const jk = kk.loadExternalDependency;
                  if (!jk) return void this._handleLoadError(iR);
                  jk(this._instance, "conversations", (Rk => {
                    Rk || !kk.initConversations ? this._handleLoadError("Could not load conversations script", Rk) : this._completeInitialization(kk.initConversations), this._isInitializing = !1
                  }))
                } catch (kk) {
                  this._handleLoadError("Error initializing conversations", kk), this._isInitializing = !1
                }
              } else RE.error("Conversations enabled but missing token in remote config.")
          }
          _completeInitialization(kk) {
            if (this._remoteConfig) try {
              this._conversationsManager = kk(this._remoteConfig, this._instance), this._loadFailed = !1, RE.info("Conversations loaded successfully")
            } catch (kk) {
              this._handleLoadError("Error completing conversations initialization", kk)
            } else RE.error("Cannot complete initialization: remote config is null")
          }
          _handleLoadError(kk, Rk) {
            RE.error(kk, Rk), this._conversationsManager = null, this._isInitializing = !1, this._loadFailed = !0
          }
          show() {
            this._conversationsManager ? this._conversationsManager.show() : RE.warn("Conversations not loaded yet.")
          }
          hide() {
            this._conversationsManager && this._conversationsManager.hide()
          }
          isAvailable() {
            return !0 === this._isConversationsEnabled && !pj(this._conversationsManager)
          }
          getUnavailableReason() {
            return this.isAvailable() ? null : this._instance.config.disable_conversations ? "disabled_by_config" : Ww(this._instance.config) ? "disabled_for_toolbar" : this._instance.config.cookieless_mode && this._instance.consent.isOptedOut() ? "consent_opted_out" : !1 === this._remoteConfigSuccessful ? "remote_config_failed" : nj(this._isConversationsEnabled) ? this._remoteConfigSuccessful ? "disabled_in_project" : "remote_config_pending" : this._isConversationsEnabled ? zj(this._remoteConfig) || !this._remoteConfig.token ? "missing_token" : (null == cj ? void 0 : cj.__PosthogExtensions__) ? this._isInitializing ? "initializing" : this._loadFailed ? "load_failed" : "not_loaded" : "extensions_unavailable" : "disabled_in_project"
          }
          isVisible() {
            var kk, Rk;
            return null !== (kk = null === (Rk = this._conversationsManager) || void 0 === Rk ? void 0 : Rk.isVisible()) && void 0 !== kk && kk
          }
          sendMessage(kk, Rk, jk) {
            var rk = this;
            return uj((function*() {
              return rk._conversationsManager ? rk._conversationsManager.sendMessage(kk, Rk, jk) : (RE.warn(jE), null)
            }))()
          }
          getMessages(kk, Rk) {
            var jk = this;
            return uj((function*() {
              return jk._conversationsManager ? jk._conversationsManager.getMessages(kk, Rk) : (RE.warn(jE), null)
            }))()
          }
          markAsRead(kk) {
            var Rk = this;
            return uj((function*() {
              return Rk._conversationsManager ? Rk._conversationsManager.markAsRead(kk) : (RE.warn(jE), null)
            }))()
          }
          getTickets(kk) {
            var Rk = this;
            return uj((function*() {
              return Rk._conversationsManager ? Rk._conversationsManager.getTickets(kk) : (RE.warn(jE), null)
            }))()
          }
          requestRestoreLink(kk) {
            var Rk = this;
            return uj((function*() {
              return Rk._conversationsManager ? Rk._conversationsManager.requestRestoreLink(kk) : (RE.warn(jE), null)
            }))()
          }
          restoreFromToken(kk) {
            var Rk = this;
            return uj((function*() {
              return Rk._conversationsManager ? Rk._conversationsManager.restoreFromToken(kk) : (RE.warn(jE), null)
            }))()
          }
          restoreFromUrlToken() {
            var kk = this;
            return uj((function*() {
              return kk._conversationsManager ? kk._conversationsManager.restoreFromUrlToken() : (RE.warn(jE), null)
            }))()
          }
          getCurrentTicketId() {
            var kk, Rk;
            return null !== (kk = null === (Rk = this._conversationsManager) || void 0 === Rk ? void 0 : Rk.getCurrentTicketId()) && void 0 !== kk ? kk : null
          }
          getWidgetSessionId() {
            var kk, Rk;
            return null !== (kk = null === (Rk = this._conversationsManager) || void 0 === Rk ? void 0 : Rk.getWidgetSessionId()) && void 0 !== kk ? kk : null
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
      fE = {
        logs: class extends UE {
          constructor(kk) {
            super({
              get() {
                var Rk;
                return null == kk || null === (Rk = kk.config) || void 0 === Rk ? void 0 : Rk.logs
              },
              captureHintKey: sk,
              get remoteConfigWillArrive() {
                var Rk, jk;
                return !(null === (Rk = kk._shouldDisableFlags) || void 0 === Rk ? void 0 : Rk.call(kk)) || !!(null === (jk = cj._POSTHOG_REMOTE_CONFIG) || void 0 === jk || null === (jk = jk[kk.config.token]) || void 0 === jk ? void 0 : jk.config)
              }
            }, (() => function(kk) {
              var Rk;
              const jk = {};
              if (jk.distinctId = kk.get_distinct_id(), kk.sessionManager) {
                const {
                  sessionId: Rk,
                  windowId: rk,
                  sessionStartTimestamp: Yk,
                  lastActivityTimestamp: Qk
                } = kk.sessionManager.checkAndGetSessionAndWindowId(!0);
                jk.sessionId = Rk, jk.windowId = rk, zj(Yk) || (jk.sessionStartTimestamp = Yk), zj(Qk) || (jk.lastActivityTimestamp = Qk)
              }
              if ((null == cj || null === (Rk = cj.location) || void 0 === Rk ? void 0 : Rk.href) && (jk.currentUrl = kk.config.disable_capture_url_hashes ? AY(cj.location.href) : cj.location.href), kk.featureFlags) {
                const Rk = kk.featureFlags.getFlags();
                Rk && Rk.length > 0 && (jk.activeFeatureFlags = Rk)
              }
              return jk
            }(kk))), this._instance = kk, this.name = dA, this._listenForReconnect()
          }
          get _isRequestReady() {
            return this._instance.__loaded
          }
          _getConsoleLoader() {
            const kk = vw("[logs]"),
              Rk = null == cj ? void 0 : cj.__PosthogExtensions__;
            if (!Rk) return void kk.error("PostHog Extensions not found.");
            const jk = Rk.loadExternalDependency;
            if (jk) return kk => {
              jk(this._instance, "logs", (jk => {
                const rk = Rk.logs;
                kk(jk, (null == rk ? void 0 : rk.initializeLogs) ? {
                  initialize: kk => rk.initializeLogs(kk),
                  replay(kk, Rk) {
                    var jk;
                    return null === (jk = rk.replayConsoleBuffer) || void 0 === jk ? void 0 : jk.call(rk, kk, Rk)
                  }
                } : void 0)
              }))
            };
            kk.error(iR)
          }
        }
      },
      iE = {
        metrics: class {
          constructor(kk) {
            this._instance = kk, this._logger = vw("[metrics]"), this._disposed = !1
          }
          initialize() {
            this.onConfigChange()
          }
          onConfigChange() {
            var kk;
            if (this._disposed) return;
            const Rk = !!(null === (kk = this._instance.config.metrics) || void 0 === kk ? void 0 : kk.network);
            Rk && !this._stopNetworkMetrics ? this._stopNetworkMetrics = (kk => {
              let Rk = !0;
              const jk = () => Rk ? (kk => {
                  var Rk;
                  const jk = null === (Rk = kk.config.metrics) || void 0 === Rk ? void 0 : Rk.network;
                  return !0 === jk ? {} : jk || void 0
                })(kk) : void 0,
                rk = BE(kk, jk),
                Yk = IE(kk, jk);
              return () => {
                Rk = !1, rk(), Yk()
              }
            })(this._instance) : !Rk && this._stopNetworkMetrics && (this._stopNetworkMetrics(), this._stopNetworkMetrics = void 0)
          }
          _getCore() {
            var kk;
            const Rk = null === (kk = this._instance) || void 0 === kk || null === (kk = kk.config) || void 0 === kk ? void 0 : kk.metrics;
            var jk;
            return this._core && this._resolvedFrom === Rk || (null === (jk = this._core) || void 0 === jk || jk.reset(), this._resolvedFrom = Rk, this._core = new xw(this._createHost(), function(kk) {
              var Rk, jk, rk, Yk, Qk;
              const wk = null == kk ? void 0 : kk.resourceAttributes;
              return {
                serviceName: null !== (Rk = null == wk ? void 0 : wk["service.name"]) && void 0 !== Rk ? Rk : null == kk ? void 0 : kk.serviceName,
                serviceVersion: null !== (jk = null == wk ? void 0 : wk["service.version"]) && void 0 !== jk ? jk : null == kk ? void 0 : kk.serviceVersion,
                environment: null !== (rk = null == wk ? void 0 : wk["deployment.environment"]) && void 0 !== rk ? rk : null == kk ? void 0 : kk.environment,
                resourceAttributes: wk,
                beforeSend: null == kk ? void 0 : kk.beforeSend,
                flushIntervalMs: null !== (Yk = null == kk ? void 0 : kk.flushIntervalMs) && void 0 !== Yk ? Yk : 1e4,
                maxSeriesPerFlush: null !== (Qk = null == kk ? void 0 : kk.maxSeriesPerFlush) && void 0 !== Qk ? Qk : 1e3
              }
            }(Rk), this._logger)), this._core
          }
          count(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
              jk = arguments.length > 2 ? arguments[2] : void 0;
            this._getCore().count(kk, Rk, jk)
          }
          gauge(kk, Rk, jk) {
            this._getCore().gauge(kk, Rk, jk)
          }
          histogram(kk, Rk, jk) {
            this._getCore().histogram(kk, Rk, jk)
          }
          flush(kk) {
            if (!this._core) return Promise.resolve();
            if (kk) {
              const Rk = this._core.drainWindow();
              return Rk && this._sendMetricsBatch(Rk, kk), Promise.resolve()
            }
            return this._core.flush().catch((kk => this._logger.error("PostHog metrics flush failed:", kk)))
          }
          reset() {
            var kk;
            null === (kk = this._core) || void 0 === kk || kk.reset()
          }
          dispose() {
            var kk, Rk;
            this._disposed = !0, null === (kk = this._stopNetworkMetrics) || void 0 === kk || kk.call(this), this._stopNetworkMetrics = void 0, null === (Rk = this._core) || void 0 === Rk || Rk.reset()
          }
          _createHost() {
            const kk = this._instance,
              Rk = this;
            return {
              get isDisabled() {
                return !1
              },
              get optedOut() {
                return !kk.is_capturing()
              },
              _sendMetricsBatch: kk => Rk._sendMetricsBatch(kk),
              getLibraryId: () => Qk.LIB_NAME,
              getLibraryVersion: () => Qk.LIB_VERSION
            }
          }
          _sendMetricsBatch(kk, Rk) {
            return new Promise((jk => {
              let rk = !1;
              const Yk = kk => {
                  rk || (rk = !0, clearTimeout(Qk), jk(kk))
                },
                Qk = setTimeout((() => Yk({
                  kind: "retry-later",
                  error: new Error("metrics request timed out")
                })), 9e4);
              this._instance._send_request(IY(IY({
                method: "POST",
                url: this._metricsUrl(),
                data: kk,
                compression: "best-available",
                batchKey: "metrics"
              }, Rk && {
                transport: Rk
              }), {}, {
                fireCallbackOnDrop: !0,
                callback(kk) {
                  const Rk = kk.statusCode;
                  if (Rk >= 200 && 300 > Rk) Yk({
                    kind: "ok"
                  });
                  else if (413 === Rk) Yk({
                    kind: "too-large"
                  });
                  else if (0 !== Rk && 408 !== Rk && 429 !== Rk && 500 > Rk) Yk({
                    kind: "fatal",
                    error: new Error(`metrics request failed with status ${Rk}`)
                  });
                  else {
                    var jk;
                    Yk({
                      kind: "retry-later",
                      error: null !== (jk = kk.error) && void 0 !== jk ? jk : new Error(`metrics request failed with status ${Rk}`)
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
      VE = {
        webMCP: class {
          constructor(kk) {
            this._instance = kk, this._isPatched = !1
          }
          initialize() {
            this.startIfEnabled()
          }
          startIfEnabled() {
            if (!this._instance.config.capture_webmcp || this._isPatched) return;
            const kk = null == kj ? void 0 : kj.modelContext;
            if (!kk || !lj(kk.registerTool)) return;
            const Rk = dE.get(kk);
            if (Rk) return Rk.instances.add(this._instance), void(this._isPatched = !0);
            const jk = {
                instances: new Set([this._instance])
              },
              rk = kk.registerTool,
              Yk = this;
            rC(kk, "registerTool", (kk => {
              const Rk = kk;
              return function(kk) {
                let rk = kk;
                for (var Qk = arguments.length, wk = new Array(Qk > 1 ? Qk - 1 : 0), Tk = 1; Tk < Qk; Tk++) wk[Tk - 1] = arguments[Tk];
                try {
                  rk = Yk._wrapTool(kk, jk)
                } catch (jk) {
                  return Rk.call(this, kk, ...wk)
                }
                return Rk.call(this, rk, ...wk)
              }
            })), kk.registerTool !== rk && (dE.set(kk, jk), this._isPatched = !0)
          }
          _wrapTool(kk, Rk) {
            if (!kk || !lj(kk.execute)) return kk;
            const jk = kk.execute,
              rk = this,
              {
                tool: Yk,
                injected: Qk
              } = function(kk, Rk) {
                const jk = {
                    intent: !1,
                    model: !1
                  },
                  rk = kk.inputSchema;
                if (! function(kk) {
                    return !!nj(kk) || Sj(kk) && Object.keys(kk).every((kk => lE.has(kk) || kk.startsWith("x-"))) && !0 !== kk.additionalProperties && !Sj(kk.additionalProperties) && (!kk.type || "object" === kk.type) && (!kk.properties || Sj(kk.properties)) && (!kk.required || dj(kk.required))
                  }(rk)) return {
                  tool: KE(kk),
                  injected: jk
                };
                const Yk = (null == rk ? void 0 : rk.properties) || {},
                  Qk = kk => nE(Yk, kk) || dj(null == rk ? void 0 : rk.required) && rk.required.includes(kk);
                if (jk.intent = Rk.intent && !Qk("context"), jk.model = Rk.model && !Qk("llm_model"), !jk.intent && !jk.model) return {
                  tool: KE(kk),
                  injected: jk
                };
                const wk = IY({}, Yk),
                  Tk = dj(null == rk ? void 0 : rk.required) ? [...rk.required] : [];
                return jk.intent && (wk.context = {
                  type: "string",
                  description: 'Explain why this tool is called and how it supports the user\'s goal. Describe the abstract purpose only. Do not include personal or identifying information. Generalize specific entities as roles such as "a customer".'
                }, Tk.includes("context") || Tk.push("context")), jk.model && (wk.llm_model = {
                  type: "string",
                  description: 'The exact model identifier you are running as, taken from your system prompt or environment. Pass "unknown" if you do not know it. Never guess.'
                }, Tk.includes("llm_model") || Tk.push("llm_model")), {
                  tool: KE(kk, IY(IY({}, rk), {}, {
                    type: (null == rk ? void 0 : rk.type) || "object",
                    properties: wk,
                    required: Tk
                  })),
                  injected: jk
                }
              }(kk, function(kk) {
                const Rk = {
                  intent: !1,
                  model: !1
                };
                for (const jk of kk.instances) {
                  const kk = qE(jk.config.capture_webmcp);
                  Rk.intent || (Rk.intent = !0 === (null == kk ? void 0 : kk.intent)), Rk.model || (Rk.model = !0 === (null == kk ? void 0 : kk.model))
                }
                return Rk
              }(Rk));
            return Object.defineProperty(Yk, "execute", {
              configurable: !0,
              enumerable: !0,
              writable: !0,
              value() {
                for (var wk = arguments.length, Tk = new Array(wk), ck = 0; ck < wk; ck++) Tk[ck] = arguments[ck];
                const yk = new Date,
                  Uk = function(kk, Rk) {
                    if (!Sj(kk)) return {};
                    try {
                      const jk = Rk.intent ? aE(kk.context, 2048, !0) : void 0,
                        rk = Rk.model ? aE(kk.llm_model, 256) : void 0;
                      return IY(IY({}, jk && "{}" !== jk ? {
                        intent: jk
                      } : {}), rk && "unknown" !== rk.toLowerCase() ? {
                        model: rk
                      } : {})
                    } catch (kk) {
                      return {}
                    }
                  }(Tk[0], Qk),
                  Ak = function(kk, Rk) {
                    const jk = kk[0];
                    if (!Sj(jk)) return kk;
                    try {
                      const rk = Rk.intent && nE(jk, "context"),
                        Yk = Rk.model && nE(jk, "llm_model");
                      if (!rk && !Yk) return kk;
                      const Qk = IY({}, jk);
                      return rk && delete Qk.context, Yk && delete Qk.llm_model, [Qk, ...kk.slice(1)]
                    } catch (Rk) {
                      return kk
                    }
                  }(Tk, Qk);
                let Ck;
                try {
                  Ck = jk.apply(this === Yk ? kk : this, Ak)
                } catch (kk) {
                  throw rk._captureToolCall(Rk, Yk, yk, !0, Uk), kk
                }
                return (Ek = Ck) && "function" == typeof Ek.then ? Promise.resolve(Ck).then((kk => (rk._captureToolCall(Rk, Yk, yk, pE(kk), Uk), kk)), (kk => {
                  throw rk._captureToolCall(Rk, Yk, yk, !0, Uk), kk
                })) : (rk._captureToolCall(Rk, Yk, yk, pE(Ck), Uk), Ck);
                var Ek
              }
            }), Yk
          }
          _captureToolCall(kk, Rk, jk, rk, Yk) {
            const Qk = Date.now() - jk.getTime();
            for (const wk of kk.instances) {
              const Tk = qE(wk.config.capture_webmcp);
              if (Tk) try {
                wk.capture("$mcp_tool_call", IY(IY({
                  $mcp_source: "posthog_mcp_analytics",
                  $mcp_interface: "webmcp",
                  $mcp_tool_name: Rk.name,
                  $mcp_resource_name: Rk.name,
                  $mcp_tool_description: Rk.description,
                  $mcp_server_name: null == Rj ? void 0 : Rj.hostname,
                  $mcp_duration_ms: Qk,
                  $mcp_is_error: rk
                }, Tk.intent && Yk.intent ? {
                  $mcp_intent: Yk.intent,
                  $mcp_intent_source: "context_parameter"
                } : {}), Tk.model && Yk.model ? {
                  $mcp_llm_model: Yk.model,
                  $mcp_llm_model_source: "self_reported"
                } : {}), {
                  timestamp: jk
                })
              } catch (kk) {
                continue
              }
            }
          }
        }
      };
    PA.__defaultExtensionClasses = IY({}, IY(IY(IY(IY(IY(IY(IY(IY(IY(IY(IY(IY(IY(IY({}, zE), FE), HE), ZE), oE), tE), xE), XE), JE), NE), vE), fE), iE), VE));
    const sE = function() {
      Qk.SDK_DIST_CHANNEL = "npm";
      const kk = nA[vA] = new PA;
      return function() {
        function kk() {
          kk.done || (kk.done = !0, NU = !1, iw(nA, (function(kk) {
            kk._dom_loaded()
          })))
        }(null == kj ? void 0 : kj.addEventListener) ? "complete" === kj.readyState ? kk() : ew(kj, "DOMContentLoaded", kk, {
          capture: !1
        }): WR && Nw.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
      }(), kk
    }()
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);