export const id = 316;
export const ids = [316];
export const modules = {
  43644: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(41789),
      as = qs(40115);
    class Ys {
      static Instantiate(ss) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ss]) return this.RegisteredExternalClasses[ss];
        const Ms = (0, as.b)(ss);
        if (Ms) return Ms;
        Ps.e.Warn(ss + " not found, you may have missed an import.");
        const qs = ss.split(".");
        let Ys = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let Ps = 0, as = qs.length; Ps < as; Ps++) Ys = Ys[qs[Ps]];
        return "function" !== typeof Ys ? null : Ys
      }
    }
    Ys.RegisteredExternalClasses = {}
  },
  43434: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(43395);
    class as {
      static get Now() {
        return (0, Ps.j)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  43453: (ss, Ms, qs) => {
    function Ps(ss) {
      let Ms = 1;
      do {
        Ms *= 2
      } while (Ms < ss);
      return Ms === ss
    }

    function as(ss, Ms, qs) {
      return ss * (1 - qs) + Ms * qs
    }

    function Ys(ss) {
      const Ms = bs(ss),
        qs = gs(ss);
      return Ms - ss > ss - qs ? qs : Ms
    }

    function bs(ss) {
      return ss--, ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, ss |= ss >> 16, ++ss
    }

    function gs(ss) {
      return ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, (ss |= ss >> 16) - (ss >> 1)
    }

    function vs(ss, Ms) {
      let qs;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          qs = gs(ss);
          break;
        case 2:
          qs = Ys(ss);
          break;
        default:
          qs = bs(ss)
      }
      return Math.min(qs, Ms)
    }
    qs.d(Ms, {
      c: () => gs,
      e: () => vs,
      f: () => Ps,
      g: () => as,
      k: () => Ys
    })
  },
  43637: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Gs,
      h: () => Us,
      j: () => Ds,
      l: () => ts
    });
    var Ps, as = qs(40093),
      Ys = qs(43395),
      bs = qs(41789),
      gs = qs(41785),
      vs = qs(43434),
      Fs = qs(43408),
      zs = qs(43586),
      Xs = qs(40091),
      ds = qs(43580),
      os = qs(43419),
      Bs = qs(43644),
      Os = qs(40945),
      is = qs(43453);
    class Ds {
      static get BaseUrl() {
        return ds.h.BaseUrl
      }
      static set BaseUrl(ss) {
        ds.h.BaseUrl = ss
      }
      static get CleanUrl() {
        return ds.h.CleanUrl
      }
      static set CleanUrl(ss) {
        ds.h.CleanUrl = ss
      }
      static IsAbsoluteUrl(ss) {
        return 0 === ss.indexOf("//") || -1 !== ss.indexOf("://") && (-1 !== ss.indexOf(".") && (-1 !== ss.indexOf("/") && (!(ss.indexOf(":") > ss.indexOf("/")) && (ss.indexOf("://") < ss.indexOf(".") || (0 === ss.indexOf("data:") || 0 === ss.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(ss) {
        ds.h.ScriptBaseUrl = ss
      }
      static get ScriptBaseUrl() {
        return ds.h.ScriptBaseUrl
      }
      static set CDNBaseUrl(ss) {
        Ps.ScriptBaseUrl = ss, Ps.AssetBaseUrl = ss
      }
      static set ScriptPreprocessUrl(ss) {
        ds.h.ScriptPreprocessUrl = ss
      }
      static get ScriptPreprocessUrl() {
        return ds.h.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return ds.h.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(ss) {
        ds.h.DefaultRetryStrategy = ss
      }
      static get CorsBehavior() {
        return ds.h.CorsBehavior
      }
      static set CorsBehavior(ss) {
        ds.h.CorsBehavior = ss
      }
      static get UseFallbackTexture() {
        return Xs.d.UseFallbackTexture
      }
      static set UseFallbackTexture(ss) {
        Xs.d.UseFallbackTexture = ss
      }
      static get RegisteredExternalClasses() {
        return Bs.b.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(ss) {
        Bs.b.RegisteredExternalClasses = ss
      }
      static get fallbackTexture() {
        return Xs.d.FallbackTexture
      }
      static set fallbackTexture(ss) {
        Xs.d.FallbackTexture = ss
      }
      static FetchToRef(ss, Ms, qs, Ps, as, Ys) {
        const bs = 4 * ((Math.abs(ss) * qs % qs | 0) + (Math.abs(Ms) * Ps % Ps | 0) * qs);
        Ys.r = as[bs] / 255, Ys.g = as[bs + 1] / 255, Ys.b = as[bs + 2] / 255, Ys.a = as[bs + 3] / 255
      }
      static Mix(ss, Ms, qs) {
        return 0
      }
      static Instantiate(ss) {
        return Bs.b.Instantiate(ss)
      }
      static SetImmediate(ss) {
        os.c.SetImmediate(ss)
      }
      static IsExponentOfTwo(ss) {
        return !0
      }
      static FloatRound(ss) {
        return Math.fround(ss)
      }
      static GetFilename(ss) {
        const Ms = ss.lastIndexOf("/");
        return Ms < 0 ? ss : ss.substring(Ms + 1)
      }
      static GetFolderPath(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const qs = ss.lastIndexOf("/");
        return qs < 0 ? Ms ? ss : "" : ss.substring(0, qs + 1)
      }
      static ToDegrees(ss) {
        return 180 * ss / Math.PI
      }
      static ToRadians(ss) {
        return ss * Math.PI / 180
      }
      static SmoothAngleChange(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const Ps = this.ToRadians(ss),
          as = this.ToRadians(Ms);
        return this.ToDegrees(Math.atan2((1 - qs) * Math.sin(as) + qs * Math.sin(Ps), (1 - qs) * Math.cos(as) + qs * Math.cos(Ps)))
      }
      static MakeArray(ss, Ms) {
        return !0 === Ms || void 0 !== ss && null != ss ? Array.isArray(ss) ? ss : [ss] : null
      }
      static GetPointerPrefix(ss) {
        return (0, Ys.j)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(ss, Ms) {
        (0, ds.z)(ss, Ms)
      }
      static SetReferrerPolicyBehavior(ss, Ms) {
        Ms.referrerPolicy = ss
      }
      static get PreprocessUrl() {
        return ds.h.PreprocessUrl
      }
      static set PreprocessUrl(ss) {
        ds.h.PreprocessUrl = ss
      }
      static LoadImage(ss, Ms, qs, Ps, as, Ys) {
        return (0, ds.p)(ss, Ms, qs, Ps, as, Ys)
      }
      static LoadFile(ss, Ms, qs, Ps, as, Ys) {
        return (0, ds.n)(ss, Ms, qs, Ps, as, Ys)
      }
      static async LoadFileAsync(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((qs, Ps) => {
          (0, ds.n)(ss, (ss => {
            qs(ss)
          }), void 0, void 0, Ms, ((ss, Ms) => {
            Ps(Ms)
          }))
        }))
      }
      static GetAssetUrl(ss) {
        if (!ss) return "";
        if (Ps.AssetBaseUrl && ss.startsWith(Ps._DefaultAssetsUrl)) {
          const Ms = Ps.AssetBaseUrl.endsWith("/") ? Ps.AssetBaseUrl.slice(0, -1) : Ps.AssetBaseUrl;
          return ss.replace(Ps._DefaultAssetsUrl, Ms)
        }
        return ss
      }
      static GetBabylonScriptURL(ss, Ms) {
        if (!ss) return "";
        if (ss.startsWith(Ps._DefaultCdnUrl))
          if (Ps.ScriptBaseUrl) {
            const Ms = Ps.ScriptBaseUrl.endsWith("/") ? Ps.ScriptBaseUrl.slice(0, -1) : Ps.ScriptBaseUrl;
            ss = ss.replace(Ps._DefaultCdnUrl, Ms)
          } else if (Ps._CdnVersion) {
          const Ms = `${Ps._DefaultCdnUrl}/v${Ps._CdnVersion}`;
          ss.startsWith(Ms) || (ss = ss.replace(Ps._DefaultCdnUrl, Ms))
        }
        return ss = Ps.ScriptPreprocessUrl(ss), Ms && !Ps.IsAbsoluteUrl(ss) && (ss = Ps.GetAbsoluteUrl(ss)), ss
      }
      static LoadBabylonScript(ss, Ms, qs, as) {
        ss = Ps.GetBabylonScriptURL(ss), Ps.LoadScript(ss, Ms, qs)
      }
      static async LoadBabylonScriptAsync(ss) {
        return ss = Ps.GetBabylonScriptURL(ss), await Ps.LoadScriptAsync(ss)
      }
      static _LoadScriptNative(ss, Ms, qs, as) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const ss = "Loading a script as an ES module is not supported in Babylon Native";
            return void qs?.(ss, new Error(ss))
          }
          Ps.LoadFile(ss, (ss => {
            try {
              Function(ss).apply(null), Ms && Ms()
            } catch (Ps) {
              qs && qs("LoadScript Error", Ps)
            }
          }), void 0, void 0, !1, ((ss, Ms) => {
            qs && qs("LoadScript Error", Ms)
          }))
        }
      }
      static _LoadScriptWeb(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(ss), Ms && Ms()
          } catch (vs) {
            qs?.(`Unable to load script '${ss}' in worker`, vs)
          }
          return
        }
        if (!(0, Ys.j)()) return void qs?.(`Cannot load script '${ss}' outside of a window or a worker`);
        const bs = document.getElementsByTagName("head")[0],
          gs = document.createElement("script");
        as ? (gs.setAttribute("type", "module"), gs.innerText = ss) : (gs.setAttribute("type", "text/javascript"), gs.setAttribute("src", ss)), Ps && (gs.id = Ps), gs.onload = () => {
          Ms && Ms()
        }, gs.onerror = Ms => {
          qs && qs(`Unable to load script '${ss}'`, Ms)
        }, bs.appendChild(gs)
      }
      static async LoadScriptAsync(ss, Ms) {
        return await new Promise(((qs, Ps) => {
          this.LoadScript(ss, (() => {
            qs()
          }), ((ss, Ms) => {
            Ps(Ms || new Error(ss))
          }), Ms)
        }))
      }
      static ReadFileAsDataURL(ss, Ms, qs) {
        const Ps = new FileReader,
          Ys = {
            onCompleteObservable: new as.d,
            abort: () => Ps.abort()
          };
        return Ps.onloadend = () => {
          Ys.onCompleteObservable.notifyObservers(Ys)
        }, Ps.onload = ss => {
          Ms(ss.target.result)
        }, Ps.onprogress = qs, Ps.readAsDataURL(ss), Ys
      }
      static ReadFile(ss, Ms, qs, Ps, as) {
        return (0, ds.s)(ss, Ms, qs, Ps, as)
      }
      static FileAsURL(ss) {
        const Ms = new Blob([ss]);
        return window.URL.createObjectURL(Ms)
      }
      static Format(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return ss.toFixed(Ms)
      }
      static DeepCopy(ss, Ms, qs, Ps) {
        gs.d.DeepCopy(ss, Ms, qs, Ps)
      }
      static IsEmpty(ss) {
        for (const Ms in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Ms)) return !1;
        return !0
      }
      static RegisterTopRootEvents(ss, Ms) {
        for (let Ps = 0; Ps < Ms.length; Ps++) {
          const as = Ms[Ps];
          ss.addEventListener(as.name, as.handler, !1);
          try {
            window.parent && window.parent.addEventListener(as.name, as.handler, !1)
          } catch (qs) {}
        }
      }
      static UnregisterTopRootEvents(ss, Ms) {
        for (let Ps = 0; Ps < Ms.length; Ps++) {
          const as = Ms[Ps];
          ss.removeEventListener(as.name, as.handler);
          try {
            ss.parent && ss.parent.removeEventListener(as.name, as.handler)
          } catch (qs) {}
        }
      }
      static async DumpFramebuffer(ss, Ms, qs, Ps) {
        throw (0, Fs.m)("DumpTools")
      }
      static DumpData(ss, Ms, qs, Ps) {
        throw (0, Fs.m)("DumpTools")
      }
      static async DumpDataAsync(ss, Ms, qs) {
        throw (0, Fs.m)("DumpTools")
      }
      static _IsOffScreenCanvas(ss) {
        return void 0 !== ss.convertToBlob
      }
      static ToBlob(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          as = arguments.length > 3 ? arguments[3] : void 0;
        Ps._IsOffScreenCanvas(ss) || ss.toBlob || (ss.toBlob = function(ss, Ms, qs) {
          setTimeout((() => {
            const Ps = atob(this.toDataURL(Ms, qs).split(",")[1]),
              as = Ps.length,
              Ys = new Uint8Array(as);
            for (let ss = 0; ss < as; ss++) Ys[ss] = Ps.charCodeAt(ss);
            ss(new Blob([Ys]))
          }))
        }), Ps._IsOffScreenCanvas(ss) ? ss.convertToBlob({
          type: qs,
          quality: as
        }).then((ss => Ms(ss))) : ss.toBlob((function(ss) {
          Ms(ss)
        }), qs, as)
      }
      static DownloadBlob(ss, Ms) {
        if ("download" in document.createElement("a")) {
          if (!Ms) {
            const ss = new Date;
            Ms = "screenshot_" + ((ss.getFullYear() + "-" + (ss.getMonth() + 1)).slice(2) + "-" + ss.getDate() + "_" + ss.getHours() + "-" + ("0" + ss.getMinutes()).slice(-2)) + ".png"
          }
          Ps.Download(ss, Ms)
        } else if (ss && "undefined" !== typeof URL) {
          const Ms = URL.createObjectURL(ss),
            qs = window.open("");
          if (!qs) return;
          const Ps = qs.document.createElement("img");
          Ps.onload = function() {
            URL.revokeObjectURL(Ms)
          }, Ps.src = Ms, qs.document.body.appendChild(Ps)
        }
      }
      static EncodeScreenshotCanvasData(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          as = arguments.length > 3 ? arguments[3] : void 0,
          Ys = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof as && Ms) {
          if (Ms) {
            if (Ps._IsOffScreenCanvas(ss)) return void ss.convertToBlob({
              type: qs,
              quality: Ys
            }).then((ss => {
              const qs = new FileReader;
              qs.readAsDataURL(ss), qs.onloadend = () => {
                const ss = qs.result;
                Ms(ss)
              }
            }));
            const as = ss.toDataURL(qs, Ys);
            Ms(as)
          }
        } else this.ToBlob(ss, (function(ss) {
          ss && Ps.DownloadBlob(ss, as), Ms && Ms("")
        }), qs, Ys)
      }
      static Download(ss, Ms) {
        if ("undefined" === typeof URL) return;
        const qs = window.URL.createObjectURL(ss),
          Ps = document.createElement("a");
        document.body.appendChild(Ps), Ps.style.display = "none", Ps.href = qs, Ps.download = Ms, Ps.addEventListener("click", (() => {
          Ps.parentElement && Ps.parentElement.removeChild(Ps)
        })), Ps.click(), window.URL.revokeObjectURL(qs)
      }
      static BackCompatCameraNoPreventDefault(ss) {
        return "boolean" === typeof ss[0] ? ss[0] : "boolean" === typeof ss[1] && ss[1]
      }
      static CreateScreenshot(ss, Ms, qs, Ps) {
        throw (0, Fs.m)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(ss, Ms, qs) {
        throw (0, Fs.m)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(ss, Ms, qs, Ps) {
        throw (0, Fs.m)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(ss, Ms, qs) {
        throw (0, Fs.m)("ScreenshotTools")
      }
      static RandomId() {
        return (0, Os.b)()
      }
      static IsBase64(ss) {
        return (0, ds.k)(ss)
      }
      static DecodeBase64(ss) {
        return (0, ds.e)(ss)
      }
      static get errorsCount() {
        return bs.e.errorsCount
      }
      static Log(ss) {
        bs.e.Log(ss)
      }
      static Warn(ss) {
        bs.e.Warn(ss)
      }
      static Error(ss) {
        bs.e.Error(ss)
      }
      static get LogCache() {
        return bs.e.LogCache
      }
      static ClearLogCache() {
        bs.e.ClearLogCache()
      }
      static set LogLevels(ss) {
        bs.e.LogLevels = ss
      }
      static set PerformanceLogLevel(ss) {
        (ss & Ps.PerformanceUserMarkLogLevel) !== Ps.PerformanceUserMarkLogLevel ? (ss & Ps.PerformanceConsoleLogLevel) !== Ps.PerformanceConsoleLogLevel ? (Ps.StartPerformanceCounter = Ps._StartPerformanceCounterDisabled, Ps.EndPerformanceCounter = Ps._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), Ps.StartPerformanceCounter = Ps._StartMarkNative, Ps.EndPerformanceCounter = Ps._EndMarkNative) : (Ps.StartPerformanceCounter = Ps._StartPerformanceConsole, Ps.EndPerformanceCounter = Ps._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), Ps.StartPerformanceCounter = Ps._StartMarkNative, Ps.EndPerformanceCounter = Ps._EndMarkNative) : (Ps.StartPerformanceCounter = Ps._StartUserMark, Ps.EndPerformanceCounter = Ps._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(ss, Ms) {}
      static _EndPerformanceCounterDisabled(ss, Ms) {}
      static _StartUserMark(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!Ps._Performance) {
          if (!(0, Ys.j)()) return;
          Ps._Performance = window.performance
        }
        Ms && Ps._Performance.mark && Ps._Performance.mark(ss + "-Begin")
      }
      static _EndUserMark(ss) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && Ps._Performance.mark && (Ps._Performance.mark(ss + "-End"), Ps._Performance.measure(ss, ss + "-Begin", ss + "-End"))
      }
      static _StartPerformanceConsole(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Ms && (Ps._StartUserMark(ss, Ms), console.time && console.time(ss))
      }
      static _EndPerformanceConsole(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Ms && (Ps._EndUserMark(ss, Ms), console.timeEnd(ss))
      }
      static _StartMarkNative(ss) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (Ps._NativePerformanceCounterHandles.has(ss)) Ps.Warn(`Performance counter with name ${ss} is already started.`);
          else {
            const Ms = _native.startPerformanceCounter(ss);
            Ps._NativePerformanceCounterHandles.set(ss, Ms)
          }
      }
      static _EndMarkNative(ss) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const Ms = Ps._NativePerformanceCounterHandles.get(ss);
          Ms ? (_native.endPerformanceCounter(Ms), Ps._NativePerformanceCounterHandles.delete(ss)) : Ps.Warn(`Performance counter with name ${ss} was not started.`)
        }
      }
      static get Now() {
        return vs.b.Now
      }
      static GetClassName(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = null;
        if (!Ms && ss.getClassName) qs = ss.getClassName();
        else {
          if (ss instanceof Object) {
            qs = (Ms ? ss : Object.getPrototypeOf(ss)).constructor.__bjsclassName__
          }
          qs || (qs = typeof ss)
        }
        return qs
      }
      static First(ss, Ms) {
        for (const qs of ss)
          if (Ms(qs)) return qs;
        return null
      }
      static getFullClassName(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = null,
          Ps = null;
        if (!Ms && ss.getClassName) qs = ss.getClassName();
        else {
          if (ss instanceof Object) {
            const as = Ms ? ss : Object.getPrototypeOf(ss);
            qs = as.constructor.__bjsclassName__, Ps = as.constructor.__bjsmoduleName__
          }
          qs || (qs = typeof ss)
        }
        return qs ? (null != Ps ? Ps + "." : "") + qs : null
      }
      static async DelayAsync(ss) {
        await new Promise((Ms => {
          setTimeout((() => {
            Ms()
          }), ss)
        }))
      }
      static IsSafari() {
        return !!(0, Ys.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function ts(ss, Ms) {
      return qs => {
        qs.__bjsclassName__ = ss, qs.__bjsmoduleName__ = null != Ms ? Ms : null
      }
    }
    Ps = Ds, Ds.AssetBaseUrl = "", Ds.UseCustomRequestHeaders = !1, Ds.CustomRequestHeaders = zs.e.CustomRequestHeaders, Ds.GetDOMTextContent = Ys.b, Ds._DefaultCdnUrl = "https://cdn.babylonjs.com", Ds._CdnVersion = "9.28.0", Ds._DefaultAssetsUrl = "https://assets.babylonjs.com/core", Ds.LoadScript = "undefined" === typeof _native ? Ps._LoadScriptWeb : Ps._LoadScriptNative, Ds.GetAbsoluteUrl = "object" === typeof document ? ss => {
      const Ms = document.createElement("a");
      return Ms.href = ss, Ms.href
    } : "function" === typeof URL && "object" === typeof location ? ss => new URL(ss, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, Ds.NoneLogLevel = bs.e.NoneLogLevel, Ds.MessageLogLevel = bs.e.MessageLogLevel, Ds.WarningLogLevel = bs.e.WarningLogLevel, Ds.ErrorLogLevel = bs.e.ErrorLogLevel, Ds.AllLogLevel = bs.e.AllLogLevel, Ds.IsWindowObjectExist = Ys.j, Ds.PerformanceNoneLogLevel = 0, Ds.PerformanceUserMarkLogLevel = 1, Ds.PerformanceConsoleLogLevel = 2, Ds._NativePerformanceCounterHandles = new Map, Ds.StartPerformanceCounter = Ps._StartPerformanceCounterDisabled, Ds.EndPerformanceCounter = Ps._EndPerformanceCounterDisabled;
    class Gs {
      constructor(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = ss, this.index = Ps - 1, this._done = !1, this._fn = Ms, this._successCallback = qs
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(ss, Ms, qs) {
        const Ps = new Gs(ss, Ms, qs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return Ps.executeNext(), Ps
      }
      static SyncAsyncForLoop(ss, Ms, qs, Ps, as) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return Gs.Run(Math.ceil(ss / Ms), (Ps => {
          as && as() ? Ps.breakLoop() : setTimeout((() => {
            for (let Ys = 0; Ys < Ms; ++Ys) {
              const bs = Ps.index * Ms + Ys;
              if (bs >= ss) break;
              if (qs(bs), as && as()) {
                Ps.breakLoop();
                break
              }
            }
            Ps.executeNext()
          }), Ys)
        }), Ps)
      }
    }
    let Zs = !1;

    function Us() {
      Zs || (Zs = !0, Ds.Mix = is.g, Ds.IsExponentOfTwo = is.f, Xs.d.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);