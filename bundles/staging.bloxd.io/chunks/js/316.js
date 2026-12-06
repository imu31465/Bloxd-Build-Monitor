export const id = 316;
export const ids = [316];
export const modules = {
  43689: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(41872),
      os = ts(40220);
    class Es {
      static Instantiate(ss) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ss]) return this.RegisteredExternalClasses[ss];
        const Cs = (0, os.e)(ss);
        if (Cs) return Cs;
        ks.e.Warn(ss + " not found, you may have missed an import.");
        const ts = ss.split(".");
        let Es = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let ks = 0, os = ts.length; ks < os; ks++) Es = Es[ts[ks]];
        return "function" !== typeof Es ? null : Es
      }
    }
    Es.RegisteredExternalClasses = {}
  },
  43492: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => os
    });
    var ks = ts(43456);
    class os {
      static get Now() {
        return (0, ks.h)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  43524: (ss, Cs, ts) => {
    function ks(ss) {
      let Cs = 1;
      do {
        Cs *= 2
      } while (Cs < ss);
      return Cs === ss
    }

    function os(ss, Cs, ts) {
      return ss * (1 - ts) + Cs * ts
    }

    function Es(ss) {
      const Cs = Ps(ss),
        ts = Os(ss);
      return Cs - ss > ss - ts ? ts : Cs
    }

    function Ps(ss) {
      return ss--, ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, ss |= ss >> 16, ++ss
    }

    function Os(ss) {
      return ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, (ss |= ss >> 16) - (ss >> 1)
    }

    function zs(ss, Cs) {
      let ts;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          ts = Os(ss);
          break;
        case 2:
          ts = Es(ss);
          break;
        default:
          ts = Ps(ss)
      }
      return Math.min(ts, Cs)
    }
    ts.d(Cs, {
      c: () => Os,
      e: () => zs,
      h: () => ks,
      i: () => os,
      k: () => Es
    })
  },
  43686: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Xs,
      g: () => Ss,
      h: () => Ms,
      i: () => ws
    });
    var ks, os = ts(40199),
      Es = ts(43456),
      Ps = ts(41872),
      Os = ts(41868),
      zs = ts(43492),
      hs = ts(43468),
      ps = ts(43640),
      xs = ts(40194),
      Ds = ts(43632),
      qs = ts(43478),
      fs = ts(43689),
      Hs = ts(40984),
      Ts = ts(43524);
    class Ms {
      static get BaseUrl() {
        return Ds.i.BaseUrl
      }
      static set BaseUrl(ss) {
        Ds.i.BaseUrl = ss
      }
      static get CleanUrl() {
        return Ds.i.CleanUrl
      }
      static set CleanUrl(ss) {
        Ds.i.CleanUrl = ss
      }
      static IsAbsoluteUrl(ss) {
        return 0 === ss.indexOf("//") || -1 !== ss.indexOf("://") && (-1 !== ss.indexOf(".") && (-1 !== ss.indexOf("/") && (!(ss.indexOf(":") > ss.indexOf("/")) && (ss.indexOf("://") < ss.indexOf(".") || (0 === ss.indexOf("data:") || 0 === ss.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(ss) {
        Ds.i.ScriptBaseUrl = ss
      }
      static get ScriptBaseUrl() {
        return Ds.i.ScriptBaseUrl
      }
      static set CDNBaseUrl(ss) {
        ks.ScriptBaseUrl = ss, ks.AssetBaseUrl = ss
      }
      static set ScriptPreprocessUrl(ss) {
        Ds.i.ScriptPreprocessUrl = ss
      }
      static get ScriptPreprocessUrl() {
        return Ds.i.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return Ds.i.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(ss) {
        Ds.i.DefaultRetryStrategy = ss
      }
      static get CorsBehavior() {
        return Ds.i.CorsBehavior
      }
      static set CorsBehavior(ss) {
        Ds.i.CorsBehavior = ss
      }
      static get UseFallbackTexture() {
        return xs.e.UseFallbackTexture
      }
      static set UseFallbackTexture(ss) {
        xs.e.UseFallbackTexture = ss
      }
      static get RegisteredExternalClasses() {
        return fs.c.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(ss) {
        fs.c.RegisteredExternalClasses = ss
      }
      static get fallbackTexture() {
        return xs.e.FallbackTexture
      }
      static set fallbackTexture(ss) {
        xs.e.FallbackTexture = ss
      }
      static FetchToRef(ss, Cs, ts, ks, os, Es) {
        const Ps = 4 * ((Math.abs(ss) * ts % ts | 0) + (Math.abs(Cs) * ks % ks | 0) * ts);
        Es.r = os[Ps] / 255, Es.g = os[Ps + 1] / 255, Es.b = os[Ps + 2] / 255, Es.a = os[Ps + 3] / 255
      }
      static Mix(ss, Cs, ts) {
        return 0
      }
      static Instantiate(ss) {
        return fs.c.Instantiate(ss)
      }
      static SetImmediate(ss) {
        qs.b.SetImmediate(ss)
      }
      static IsExponentOfTwo(ss) {
        return !0
      }
      static FloatRound(ss) {
        return Math.fround(ss)
      }
      static GetFilename(ss) {
        const Cs = ss.lastIndexOf("/");
        return Cs < 0 ? ss : ss.substring(Cs + 1)
      }
      static GetFolderPath(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ts = ss.lastIndexOf("/");
        return ts < 0 ? Cs ? ss : "" : ss.substring(0, ts + 1)
      }
      static ToDegrees(ss) {
        return 180 * ss / Math.PI
      }
      static ToRadians(ss) {
        return ss * Math.PI / 180
      }
      static SmoothAngleChange(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const ks = this.ToRadians(ss),
          os = this.ToRadians(Cs);
        return this.ToDegrees(Math.atan2((1 - ts) * Math.sin(os) + ts * Math.sin(ks), (1 - ts) * Math.cos(os) + ts * Math.cos(ks)))
      }
      static MakeArray(ss, Cs) {
        return !0 === Cs || void 0 !== ss && null != ss ? Array.isArray(ss) ? ss : [ss] : null
      }
      static GetPointerPrefix(ss) {
        return (0, Es.h)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(ss, Cs) {
        (0, Ds.z)(ss, Cs)
      }
      static SetReferrerPolicyBehavior(ss, Cs) {
        Cs.referrerPolicy = ss
      }
      static get PreprocessUrl() {
        return Ds.i.PreprocessUrl
      }
      static set PreprocessUrl(ss) {
        Ds.i.PreprocessUrl = ss
      }
      static LoadImage(ss, Cs, ts, ks, os, Es) {
        return (0, Ds.q)(ss, Cs, ts, ks, os, Es)
      }
      static LoadFile(ss, Cs, ts, ks, os, Es) {
        return (0, Ds.n)(ss, Cs, ts, ks, os, Es)
      }
      static async LoadFileAsync(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((ts, ks) => {
          (0, Ds.n)(ss, (ss => {
            ts(ss)
          }), void 0, void 0, Cs, ((ss, Cs) => {
            ks(Cs)
          }))
        }))
      }
      static GetAssetUrl(ss) {
        if (!ss) return "";
        if (ks.AssetBaseUrl && ss.startsWith(ks._DefaultAssetsUrl)) {
          const Cs = ks.AssetBaseUrl.endsWith("/") ? ks.AssetBaseUrl.slice(0, -1) : ks.AssetBaseUrl;
          return ss.replace(ks._DefaultAssetsUrl, Cs)
        }
        return ss
      }
      static GetBabylonScriptURL(ss, Cs) {
        if (!ss) return "";
        if (ss.startsWith(ks._DefaultCdnUrl))
          if (ks.ScriptBaseUrl) {
            const Cs = ks.ScriptBaseUrl.endsWith("/") ? ks.ScriptBaseUrl.slice(0, -1) : ks.ScriptBaseUrl;
            ss = ss.replace(ks._DefaultCdnUrl, Cs)
          } else if (ks._CdnVersion) {
          const Cs = `${ks._DefaultCdnUrl}/v${ks._CdnVersion}`;
          ss.startsWith(Cs) || (ss = ss.replace(ks._DefaultCdnUrl, Cs))
        }
        return ss = ks.ScriptPreprocessUrl(ss), Cs && !ks.IsAbsoluteUrl(ss) && (ss = ks.GetAbsoluteUrl(ss)), ss
      }
      static LoadBabylonScript(ss, Cs, ts, os) {
        ss = ks.GetBabylonScriptURL(ss), ks.LoadScript(ss, Cs, ts)
      }
      static async LoadBabylonScriptAsync(ss) {
        return ss = ks.GetBabylonScriptURL(ss), await ks.LoadScriptAsync(ss)
      }
      static _LoadScriptNative(ss, Cs, ts, os) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const ss = "Loading a script as an ES module is not supported in Babylon Native";
            return void ts?.(ss, new Error(ss))
          }
          ks.LoadFile(ss, (ss => {
            try {
              Function(ss).apply(null), Cs && Cs()
            } catch (ks) {
              ts && ts("LoadScript Error", ks)
            }
          }), void 0, void 0, !1, ((ss, Cs) => {
            ts && ts("LoadScript Error", Cs)
          }))
        }
      }
      static _LoadScriptWeb(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(ss), Cs && Cs()
          } catch (zs) {
            ts?.(`Unable to load script '${ss}' in worker`, zs)
          }
          return
        }
        if (!(0, Es.h)()) return void ts?.(`Cannot load script '${ss}' outside of a window or a worker`);
        const Ps = document.getElementsByTagName("head")[0],
          Os = document.createElement("script");
        os ? (Os.setAttribute("type", "module"), Os.innerText = ss) : (Os.setAttribute("type", "text/javascript"), Os.setAttribute("src", ss)), ks && (Os.id = ks), Os.onload = () => {
          Cs && Cs()
        }, Os.onerror = Cs => {
          ts && ts(`Unable to load script '${ss}'`, Cs)
        }, Ps.appendChild(Os)
      }
      static async LoadScriptAsync(ss, Cs) {
        return await new Promise(((ts, ks) => {
          this.LoadScript(ss, (() => {
            ts()
          }), ((ss, Cs) => {
            ks(Cs || new Error(ss))
          }), Cs)
        }))
      }
      static ReadFileAsDataURL(ss, Cs, ts) {
        const ks = new FileReader,
          Es = {
            onCompleteObservable: new os.e,
            abort: () => ks.abort()
          };
        return ks.onloadend = () => {
          Es.onCompleteObservable.notifyObservers(Es)
        }, ks.onload = ss => {
          Cs(ss.target.result)
        }, ks.onprogress = ts, ks.readAsDataURL(ss), Es
      }
      static ReadFile(ss, Cs, ts, ks, os) {
        return (0, Ds.r)(ss, Cs, ts, ks, os)
      }
      static FileAsURL(ss) {
        const Cs = new Blob([ss]);
        return window.URL.createObjectURL(Cs)
      }
      static Format(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return ss.toFixed(Cs)
      }
      static DeepCopy(ss, Cs, ts, ks) {
        Os.c.DeepCopy(ss, Cs, ts, ks)
      }
      static IsEmpty(ss) {
        for (const Cs in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Cs)) return !1;
        return !0
      }
      static RegisterTopRootEvents(ss, Cs) {
        for (let ks = 0; ks < Cs.length; ks++) {
          const os = Cs[ks];
          ss.addEventListener(os.name, os.handler, !1);
          try {
            window.parent && window.parent.addEventListener(os.name, os.handler, !1)
          } catch (ts) {}
        }
      }
      static UnregisterTopRootEvents(ss, Cs) {
        for (let ks = 0; ks < Cs.length; ks++) {
          const os = Cs[ks];
          ss.removeEventListener(os.name, os.handler);
          try {
            ss.parent && ss.parent.removeEventListener(os.name, os.handler)
          } catch (ts) {}
        }
      }
      static async DumpFramebuffer(ss, Cs, ts, ks) {
        throw (0, hs.j)("DumpTools")
      }
      static DumpData(ss, Cs, ts, ks) {
        throw (0, hs.j)("DumpTools")
      }
      static async DumpDataAsync(ss, Cs, ts) {
        throw (0, hs.j)("DumpTools")
      }
      static _IsOffScreenCanvas(ss) {
        return void 0 !== ss.convertToBlob
      }
      static ToBlob(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          os = arguments.length > 3 ? arguments[3] : void 0;
        ks._IsOffScreenCanvas(ss) || ss.toBlob || (ss.toBlob = function(ss, Cs, ts) {
          setTimeout((() => {
            const ks = atob(this.toDataURL(Cs, ts).split(",")[1]),
              os = ks.length,
              Es = new Uint8Array(os);
            for (let ss = 0; ss < os; ss++) Es[ss] = ks.charCodeAt(ss);
            ss(new Blob([Es]))
          }))
        }), ks._IsOffScreenCanvas(ss) ? ss.convertToBlob({
          type: ts,
          quality: os
        }).then((ss => Cs(ss))) : ss.toBlob((function(ss) {
          Cs(ss)
        }), ts, os)
      }
      static DownloadBlob(ss, Cs) {
        if ("download" in document.createElement("a")) {
          if (!Cs) {
            const ss = new Date;
            Cs = "screenshot_" + ((ss.getFullYear() + "-" + (ss.getMonth() + 1)).slice(2) + "-" + ss.getDate() + "_" + ss.getHours() + "-" + ("0" + ss.getMinutes()).slice(-2)) + ".png"
          }
          ks.Download(ss, Cs)
        } else if (ss && "undefined" !== typeof URL) {
          const Cs = URL.createObjectURL(ss),
            ts = window.open("");
          if (!ts) return;
          const ks = ts.document.createElement("img");
          ks.onload = function() {
            URL.revokeObjectURL(Cs)
          }, ks.src = Cs, ts.document.body.appendChild(ks)
        }
      }
      static EncodeScreenshotCanvasData(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          os = arguments.length > 3 ? arguments[3] : void 0,
          Es = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof os && Cs) {
          if (Cs) {
            if (ks._IsOffScreenCanvas(ss)) return void ss.convertToBlob({
              type: ts,
              quality: Es
            }).then((ss => {
              const ts = new FileReader;
              ts.readAsDataURL(ss), ts.onloadend = () => {
                const ss = ts.result;
                Cs(ss)
              }
            }));
            const os = ss.toDataURL(ts, Es);
            Cs(os)
          }
        } else this.ToBlob(ss, (function(ss) {
          ss && ks.DownloadBlob(ss, os), Cs && Cs("")
        }), ts, Es)
      }
      static Download(ss, Cs) {
        if ("undefined" === typeof URL) return;
        const ts = window.URL.createObjectURL(ss),
          ks = document.createElement("a");
        document.body.appendChild(ks), ks.style.display = "none", ks.href = ts, ks.download = Cs, ks.addEventListener("click", (() => {
          ks.parentElement && ks.parentElement.removeChild(ks)
        })), ks.click(), window.URL.revokeObjectURL(ts)
      }
      static BackCompatCameraNoPreventDefault(ss) {
        return "boolean" === typeof ss[0] ? ss[0] : "boolean" === typeof ss[1] && ss[1]
      }
      static CreateScreenshot(ss, Cs, ts, ks) {
        throw (0, hs.j)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(ss, Cs, ts) {
        throw (0, hs.j)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(ss, Cs, ts, ks) {
        throw (0, hs.j)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(ss, Cs, ts) {
        throw (0, hs.j)("ScreenshotTools")
      }
      static RandomId() {
        return (0, Hs.d)()
      }
      static IsBase64(ss) {
        return (0, Ds.l)(ss)
      }
      static DecodeBase64(ss) {
        return (0, Ds.e)(ss)
      }
      static get errorsCount() {
        return Ps.e.errorsCount
      }
      static Log(ss) {
        Ps.e.Log(ss)
      }
      static Warn(ss) {
        Ps.e.Warn(ss)
      }
      static Error(ss) {
        Ps.e.Error(ss)
      }
      static get LogCache() {
        return Ps.e.LogCache
      }
      static ClearLogCache() {
        Ps.e.ClearLogCache()
      }
      static set LogLevels(ss) {
        Ps.e.LogLevels = ss
      }
      static set PerformanceLogLevel(ss) {
        (ss & ks.PerformanceUserMarkLogLevel) !== ks.PerformanceUserMarkLogLevel ? (ss & ks.PerformanceConsoleLogLevel) !== ks.PerformanceConsoleLogLevel ? (ks.StartPerformanceCounter = ks._StartPerformanceCounterDisabled, ks.EndPerformanceCounter = ks._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), ks.StartPerformanceCounter = ks._StartMarkNative, ks.EndPerformanceCounter = ks._EndMarkNative) : (ks.StartPerformanceCounter = ks._StartPerformanceConsole, ks.EndPerformanceCounter = ks._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), ks.StartPerformanceCounter = ks._StartMarkNative, ks.EndPerformanceCounter = ks._EndMarkNative) : (ks.StartPerformanceCounter = ks._StartUserMark, ks.EndPerformanceCounter = ks._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(ss, Cs) {}
      static _EndPerformanceCounterDisabled(ss, Cs) {}
      static _StartUserMark(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ks._Performance) {
          if (!(0, Es.h)()) return;
          ks._Performance = window.performance
        }
        Cs && ks._Performance.mark && ks._Performance.mark(ss + "-Begin")
      }
      static _EndUserMark(ss) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && ks._Performance.mark && (ks._Performance.mark(ss + "-End"), ks._Performance.measure(ss, ss + "-Begin", ss + "-End"))
      }
      static _StartPerformanceConsole(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Cs && (ks._StartUserMark(ss, Cs), console.time && console.time(ss))
      }
      static _EndPerformanceConsole(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Cs && (ks._EndUserMark(ss, Cs), console.timeEnd(ss))
      }
      static _StartMarkNative(ss) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (ks._NativePerformanceCounterHandles.has(ss)) ks.Warn(`Performance counter with name ${ss} is already started.`);
          else {
            const Cs = _native.startPerformanceCounter(ss);
            ks._NativePerformanceCounterHandles.set(ss, Cs)
          }
      }
      static _EndMarkNative(ss) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const Cs = ks._NativePerformanceCounterHandles.get(ss);
          Cs ? (_native.endPerformanceCounter(Cs), ks._NativePerformanceCounterHandles.delete(ss)) : ks.Warn(`Performance counter with name ${ss} was not started.`)
        }
      }
      static get Now() {
        return zs.b.Now
      }
      static GetClassName(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = null;
        if (!Cs && ss.getClassName) ts = ss.getClassName();
        else {
          if (ss instanceof Object) {
            ts = (Cs ? ss : Object.getPrototypeOf(ss)).constructor.__bjsclassName__
          }
          ts || (ts = typeof ss)
        }
        return ts
      }
      static First(ss, Cs) {
        for (const ts of ss)
          if (Cs(ts)) return ts;
        return null
      }
      static getFullClassName(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = null,
          ks = null;
        if (!Cs && ss.getClassName) ts = ss.getClassName();
        else {
          if (ss instanceof Object) {
            const os = Cs ? ss : Object.getPrototypeOf(ss);
            ts = os.constructor.__bjsclassName__, ks = os.constructor.__bjsmoduleName__
          }
          ts || (ts = typeof ss)
        }
        return ts ? (null != ks ? ks + "." : "") + ts : null
      }
      static async DelayAsync(ss) {
        await new Promise((Cs => {
          setTimeout((() => {
            Cs()
          }), ss)
        }))
      }
      static IsSafari() {
        return !!(0, Es.e)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function ws(ss, Cs) {
      return ts => {
        ts.__bjsclassName__ = ss, ts.__bjsmoduleName__ = null != Cs ? Cs : null
      }
    }
    ks = Ms, Ms.AssetBaseUrl = "", Ms.UseCustomRequestHeaders = !1, Ms.CustomRequestHeaders = ps.e.CustomRequestHeaders, Ms.GetDOMTextContent = Es.c, Ms._DefaultCdnUrl = "https://cdn.babylonjs.com", Ms._CdnVersion = "9.28.0", Ms._DefaultAssetsUrl = "https://assets.babylonjs.com/core", Ms.LoadScript = "undefined" === typeof _native ? ks._LoadScriptWeb : ks._LoadScriptNative, Ms.GetAbsoluteUrl = "object" === typeof document ? ss => {
      const Cs = document.createElement("a");
      return Cs.href = ss, Cs.href
    } : "function" === typeof URL && "object" === typeof location ? ss => new URL(ss, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, Ms.NoneLogLevel = Ps.e.NoneLogLevel, Ms.MessageLogLevel = Ps.e.MessageLogLevel, Ms.WarningLogLevel = Ps.e.WarningLogLevel, Ms.ErrorLogLevel = Ps.e.ErrorLogLevel, Ms.AllLogLevel = Ps.e.AllLogLevel, Ms.IsWindowObjectExist = Es.h, Ms.PerformanceNoneLogLevel = 0, Ms.PerformanceUserMarkLogLevel = 1, Ms.PerformanceConsoleLogLevel = 2, Ms._NativePerformanceCounterHandles = new Map, Ms.StartPerformanceCounter = ks._StartPerformanceCounterDisabled, Ms.EndPerformanceCounter = ks._EndPerformanceCounterDisabled;
    class Xs {
      constructor(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = ss, this.index = ks - 1, this._done = !1, this._fn = Cs, this._successCallback = ts
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(ss, Cs, ts) {
        const ks = new Xs(ss, Cs, ts, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return ks.executeNext(), ks
      }
      static SyncAsyncForLoop(ss, Cs, ts, ks, os) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return Xs.Run(Math.ceil(ss / Cs), (ks => {
          os && os() ? ks.breakLoop() : setTimeout((() => {
            for (let Es = 0; Es < Cs; ++Es) {
              const Ps = ks.index * Cs + Es;
              if (Ps >= ss) break;
              if (ts(Ps), os && os()) {
                ks.breakLoop();
                break
              }
            }
            ks.executeNext()
          }), Es)
        }), ks)
      }
    }
    let As = !1;

    function Ss() {
      As || (As = !0, Ms.Mix = Ts.i, Ms.IsExponentOfTwo = Ts.h, xs.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);