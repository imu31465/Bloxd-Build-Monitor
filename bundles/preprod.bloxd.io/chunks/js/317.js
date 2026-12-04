export const id = 317;
export const ids = [317];
export const modules = {
  43828: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(42004),
      Bs = xs(40317);
    class Gs {
      static Instantiate(ss) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ss]) return this.RegisteredExternalClasses[ss];
        const ds = (0, Bs.c)(ss);
        if (ds) return ds;
        fs.d.Warn(ss + " not found, you may have missed an import.");
        const xs = ss.split(".");
        let Gs = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let fs = 0, Bs = xs.length; fs < Bs; fs++) Gs = Gs[xs[fs]];
        return "function" !== typeof Gs ? null : Gs
      }
    }
    Gs.RegisteredExternalClasses = {}
  },
  43625: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    var fs = xs(43592);
    class Bs {
      static get Now() {
        return (0, fs.i)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  43652: (ss, ds, xs) => {
    function fs(ss) {
      let ds = 1;
      do {
        ds *= 2
      } while (ds < ss);
      return ds === ss
    }

    function Bs(ss, ds, xs) {
      return ss * (1 - xs) + ds * xs
    }

    function Gs(ss) {
      const ds = Ys(ss),
        xs = Xs(ss);
      return ds - ss > ss - xs ? xs : ds
    }

    function Ys(ss) {
      return ss--, ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, ss |= ss >> 16, ++ss
    }

    function Xs(ss) {
      return ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, (ss |= ss >> 16) - (ss >> 1)
    }

    function rs(ss, ds) {
      let xs;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          xs = Xs(ss);
          break;
        case 2:
          xs = Gs(ss);
          break;
        default:
          xs = Ys(ss)
      }
      return Math.min(xs, ds)
    }
    xs.d(ds, {
      e: () => Xs,
      i: () => rs,
      m: () => fs,
      o: () => Bs,
      s: () => Gs
    })
  },
  43823: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => ps,
      e: () => gs,
      f: () => is,
      j: () => Os
    });
    var fs, Bs = xs(40298),
      Gs = xs(43592),
      Ys = xs(42004),
      Xs = xs(42002),
      rs = xs(43625),
      Es = xs(43610),
      qs = xs(43769),
      Ns = xs(40293),
      Ks = xs(43763),
      ws = xs(43621),
      Ls = xs(43828),
      Vs = xs(41150),
      Fs = xs(43652);
    class is {
      static get BaseUrl() {
        return Ks.d.BaseUrl
      }
      static set BaseUrl(ss) {
        Ks.d.BaseUrl = ss
      }
      static get CleanUrl() {
        return Ks.d.CleanUrl
      }
      static set CleanUrl(ss) {
        Ks.d.CleanUrl = ss
      }
      static IsAbsoluteUrl(ss) {
        return 0 === ss.indexOf("//") || -1 !== ss.indexOf("://") && (-1 !== ss.indexOf(".") && (-1 !== ss.indexOf("/") && (!(ss.indexOf(":") > ss.indexOf("/")) && (ss.indexOf("://") < ss.indexOf(".") || (0 === ss.indexOf("data:") || 0 === ss.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(ss) {
        Ks.d.ScriptBaseUrl = ss
      }
      static get ScriptBaseUrl() {
        return Ks.d.ScriptBaseUrl
      }
      static set CDNBaseUrl(ss) {
        fs.ScriptBaseUrl = ss, fs.AssetBaseUrl = ss
      }
      static set ScriptPreprocessUrl(ss) {
        Ks.d.ScriptPreprocessUrl = ss
      }
      static get ScriptPreprocessUrl() {
        return Ks.d.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return Ks.d.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(ss) {
        Ks.d.DefaultRetryStrategy = ss
      }
      static get CorsBehavior() {
        return Ks.d.CorsBehavior
      }
      static set CorsBehavior(ss) {
        Ks.d.CorsBehavior = ss
      }
      static get UseFallbackTexture() {
        return Ns.c.UseFallbackTexture
      }
      static set UseFallbackTexture(ss) {
        Ns.c.UseFallbackTexture = ss
      }
      static get RegisteredExternalClasses() {
        return Ls.b.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(ss) {
        Ls.b.RegisteredExternalClasses = ss
      }
      static get fallbackTexture() {
        return Ns.c.FallbackTexture
      }
      static set fallbackTexture(ss) {
        Ns.c.FallbackTexture = ss
      }
      static FetchToRef(ss, ds, xs, fs, Bs, Gs) {
        const Ys = 4 * ((Math.abs(ss) * xs % xs | 0) + (Math.abs(ds) * fs % fs | 0) * xs);
        Gs.r = Bs[Ys] / 255, Gs.g = Bs[Ys + 1] / 255, Gs.b = Bs[Ys + 2] / 255, Gs.a = Bs[Ys + 3] / 255
      }
      static Mix(ss, ds, xs) {
        return 0
      }
      static Instantiate(ss) {
        return Ls.b.Instantiate(ss)
      }
      static SetImmediate(ss) {
        ws.b.SetImmediate(ss)
      }
      static IsExponentOfTwo(ss) {
        return !0
      }
      static FloatRound(ss) {
        return Math.fround(ss)
      }
      static GetFilename(ss) {
        const ds = ss.lastIndexOf("/");
        return ds < 0 ? ss : ss.substring(ds + 1)
      }
      static GetFolderPath(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const xs = ss.lastIndexOf("/");
        return xs < 0 ? ds ? ss : "" : ss.substring(0, xs + 1)
      }
      static ToDegrees(ss) {
        return 180 * ss / Math.PI
      }
      static ToRadians(ss) {
        return ss * Math.PI / 180
      }
      static SmoothAngleChange(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const fs = this.ToRadians(ss),
          Bs = this.ToRadians(ds);
        return this.ToDegrees(Math.atan2((1 - xs) * Math.sin(Bs) + xs * Math.sin(fs), (1 - xs) * Math.cos(Bs) + xs * Math.cos(fs)))
      }
      static MakeArray(ss, ds) {
        return !0 === ds || void 0 !== ss && null != ss ? Array.isArray(ss) ? ss : [ss] : null
      }
      static GetPointerPrefix(ss) {
        return (0, Gs.i)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(ss, ds) {
        (0, Ks.w)(ss, ds)
      }
      static SetReferrerPolicyBehavior(ss, ds) {
        ds.referrerPolicy = ss
      }
      static get PreprocessUrl() {
        return Ks.d.PreprocessUrl
      }
      static set PreprocessUrl(ss) {
        Ks.d.PreprocessUrl = ss
      }
      static LoadImage(ss, ds, xs, fs, Bs, Gs) {
        return (0, Ks.n)(ss, ds, xs, fs, Bs, Gs)
      }
      static LoadFile(ss, ds, xs, fs, Bs, Gs) {
        return (0, Ks.l)(ss, ds, xs, fs, Bs, Gs)
      }
      static async LoadFileAsync(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((xs, fs) => {
          (0, Ks.l)(ss, (ss => {
            xs(ss)
          }), void 0, void 0, ds, ((ss, ds) => {
            fs(ds)
          }))
        }))
      }
      static GetAssetUrl(ss) {
        if (!ss) return "";
        if (fs.AssetBaseUrl && ss.startsWith(fs._DefaultAssetsUrl)) {
          const ds = fs.AssetBaseUrl.endsWith("/") ? fs.AssetBaseUrl.slice(0, -1) : fs.AssetBaseUrl;
          return ss.replace(fs._DefaultAssetsUrl, ds)
        }
        return ss
      }
      static GetBabylonScriptURL(ss, ds) {
        if (!ss) return "";
        if (ss.startsWith(fs._DefaultCdnUrl))
          if (fs.ScriptBaseUrl) {
            const ds = fs.ScriptBaseUrl.endsWith("/") ? fs.ScriptBaseUrl.slice(0, -1) : fs.ScriptBaseUrl;
            ss = ss.replace(fs._DefaultCdnUrl, ds)
          } else if (fs._CdnVersion) {
          const ds = `${fs._DefaultCdnUrl}/v${fs._CdnVersion}`;
          ss.startsWith(ds) || (ss = ss.replace(fs._DefaultCdnUrl, ds))
        }
        return ss = fs.ScriptPreprocessUrl(ss), ds && !fs.IsAbsoluteUrl(ss) && (ss = fs.GetAbsoluteUrl(ss)), ss
      }
      static LoadBabylonScript(ss, ds, xs, Bs) {
        ss = fs.GetBabylonScriptURL(ss), fs.LoadScript(ss, ds, xs)
      }
      static async LoadBabylonScriptAsync(ss) {
        return ss = fs.GetBabylonScriptURL(ss), await fs.LoadScriptAsync(ss)
      }
      static _LoadScriptNative(ss, ds, xs, Bs) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const ss = "Loading a script as an ES module is not supported in Babylon Native";
            return void xs?.(ss, new Error(ss))
          }
          fs.LoadFile(ss, (ss => {
            try {
              Function(ss).apply(null), ds && ds()
            } catch (fs) {
              xs && xs("LoadScript Error", fs)
            }
          }), void 0, void 0, !1, ((ss, ds) => {
            xs && xs("LoadScript Error", ds)
          }))
        }
      }
      static _LoadScriptWeb(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(ss), ds && ds()
          } catch (rs) {
            xs?.(`Unable to load script '${ss}' in worker`, rs)
          }
          return
        }
        if (!(0, Gs.i)()) return void xs?.(`Cannot load script '${ss}' outside of a window or a worker`);
        const Ys = document.getElementsByTagName("head")[0],
          Xs = document.createElement("script");
        Bs ? (Xs.setAttribute("type", "module"), Xs.innerText = ss) : (Xs.setAttribute("type", "text/javascript"), Xs.setAttribute("src", ss)), fs && (Xs.id = fs), Xs.onload = () => {
          ds && ds()
        }, Xs.onerror = ds => {
          xs && xs(`Unable to load script '${ss}'`, ds)
        }, Ys.appendChild(Xs)
      }
      static async LoadScriptAsync(ss, ds) {
        return await new Promise(((xs, fs) => {
          this.LoadScript(ss, (() => {
            xs()
          }), ((ss, ds) => {
            fs(ds || new Error(ss))
          }), ds)
        }))
      }
      static ReadFileAsDataURL(ss, ds, xs) {
        const fs = new FileReader,
          Gs = {
            onCompleteObservable: new Bs.c,
            abort: () => fs.abort()
          };
        return fs.onloadend = () => {
          Gs.onCompleteObservable.notifyObservers(Gs)
        }, fs.onload = ss => {
          ds(ss.target.result)
        }, fs.onprogress = xs, fs.readAsDataURL(ss), Gs
      }
      static ReadFile(ss, ds, xs, fs, Bs) {
        return (0, Ks.r)(ss, ds, xs, fs, Bs)
      }
      static FileAsURL(ss) {
        const ds = new Blob([ss]);
        return window.URL.createObjectURL(ds)
      }
      static Format(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return ss.toFixed(ds)
      }
      static DeepCopy(ss, ds, xs, fs) {
        Xs.b.DeepCopy(ss, ds, xs, fs)
      }
      static IsEmpty(ss) {
        for (const ds in ss)
          if (Object.prototype.hasOwnProperty.call(ss, ds)) return !1;
        return !0
      }
      static RegisterTopRootEvents(ss, ds) {
        for (let fs = 0; fs < ds.length; fs++) {
          const Bs = ds[fs];
          ss.addEventListener(Bs.name, Bs.handler, !1);
          try {
            window.parent && window.parent.addEventListener(Bs.name, Bs.handler, !1)
          } catch (xs) {}
        }
      }
      static UnregisterTopRootEvents(ss, ds) {
        for (let fs = 0; fs < ds.length; fs++) {
          const Bs = ds[fs];
          ss.removeEventListener(Bs.name, Bs.handler);
          try {
            ss.parent && ss.parent.removeEventListener(Bs.name, Bs.handler)
          } catch (xs) {}
        }
      }
      static async DumpFramebuffer(ss, ds, xs, fs) {
        throw (0, Es.h)("DumpTools")
      }
      static DumpData(ss, ds, xs, fs) {
        throw (0, Es.h)("DumpTools")
      }
      static async DumpDataAsync(ss, ds, xs) {
        throw (0, Es.h)("DumpTools")
      }
      static _IsOffScreenCanvas(ss) {
        return void 0 !== ss.convertToBlob
      }
      static ToBlob(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Bs = arguments.length > 3 ? arguments[3] : void 0;
        fs._IsOffScreenCanvas(ss) || ss.toBlob || (ss.toBlob = function(ss, ds, xs) {
          setTimeout((() => {
            const fs = atob(this.toDataURL(ds, xs).split(",")[1]),
              Bs = fs.length,
              Gs = new Uint8Array(Bs);
            for (let ss = 0; ss < Bs; ss++) Gs[ss] = fs.charCodeAt(ss);
            ss(new Blob([Gs]))
          }))
        }), fs._IsOffScreenCanvas(ss) ? ss.convertToBlob({
          type: xs,
          quality: Bs
        }).then((ss => ds(ss))) : ss.toBlob((function(ss) {
          ds(ss)
        }), xs, Bs)
      }
      static DownloadBlob(ss, ds) {
        if ("download" in document.createElement("a")) {
          if (!ds) {
            const ss = new Date;
            ds = "screenshot_" + ((ss.getFullYear() + "-" + (ss.getMonth() + 1)).slice(2) + "-" + ss.getDate() + "_" + ss.getHours() + "-" + ("0" + ss.getMinutes()).slice(-2)) + ".png"
          }
          fs.Download(ss, ds)
        } else if (ss && "undefined" !== typeof URL) {
          const ds = URL.createObjectURL(ss),
            xs = window.open("");
          if (!xs) return;
          const fs = xs.document.createElement("img");
          fs.onload = function() {
            URL.revokeObjectURL(ds)
          }, fs.src = ds, xs.document.body.appendChild(fs)
        }
      }
      static EncodeScreenshotCanvasData(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Bs = arguments.length > 3 ? arguments[3] : void 0,
          Gs = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof Bs && ds) {
          if (ds) {
            if (fs._IsOffScreenCanvas(ss)) return void ss.convertToBlob({
              type: xs,
              quality: Gs
            }).then((ss => {
              const xs = new FileReader;
              xs.readAsDataURL(ss), xs.onloadend = () => {
                const ss = xs.result;
                ds(ss)
              }
            }));
            const Bs = ss.toDataURL(xs, Gs);
            ds(Bs)
          }
        } else this.ToBlob(ss, (function(ss) {
          ss && fs.DownloadBlob(ss, Bs), ds && ds("")
        }), xs, Gs)
      }
      static Download(ss, ds) {
        if ("undefined" === typeof URL) return;
        const xs = window.URL.createObjectURL(ss),
          fs = document.createElement("a");
        document.body.appendChild(fs), fs.style.display = "none", fs.href = xs, fs.download = ds, fs.addEventListener("click", (() => {
          fs.parentElement && fs.parentElement.removeChild(fs)
        })), fs.click(), window.URL.revokeObjectURL(xs)
      }
      static BackCompatCameraNoPreventDefault(ss) {
        return "boolean" === typeof ss[0] ? ss[0] : "boolean" === typeof ss[1] && ss[1]
      }
      static CreateScreenshot(ss, ds, xs, fs) {
        throw (0, Es.h)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(ss, ds, xs) {
        throw (0, Es.h)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(ss, ds, xs, fs) {
        throw (0, Es.h)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(ss, ds, xs) {
        throw (0, Es.h)("ScreenshotTools")
      }
      static RandomId() {
        return (0, Vs.d)()
      }
      static IsBase64(ss) {
        return (0, Ks.i)(ss)
      }
      static DecodeBase64(ss) {
        return (0, Ks.b)(ss)
      }
      static get errorsCount() {
        return Ys.d.errorsCount
      }
      static Log(ss) {
        Ys.d.Log(ss)
      }
      static Warn(ss) {
        Ys.d.Warn(ss)
      }
      static Error(ss) {
        Ys.d.Error(ss)
      }
      static get LogCache() {
        return Ys.d.LogCache
      }
      static ClearLogCache() {
        Ys.d.ClearLogCache()
      }
      static set LogLevels(ss) {
        Ys.d.LogLevels = ss
      }
      static set PerformanceLogLevel(ss) {
        (ss & fs.PerformanceUserMarkLogLevel) !== fs.PerformanceUserMarkLogLevel ? (ss & fs.PerformanceConsoleLogLevel) !== fs.PerformanceConsoleLogLevel ? (fs.StartPerformanceCounter = fs._StartPerformanceCounterDisabled, fs.EndPerformanceCounter = fs._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), fs.StartPerformanceCounter = fs._StartMarkNative, fs.EndPerformanceCounter = fs._EndMarkNative) : (fs.StartPerformanceCounter = fs._StartPerformanceConsole, fs.EndPerformanceCounter = fs._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), fs.StartPerformanceCounter = fs._StartMarkNative, fs.EndPerformanceCounter = fs._EndMarkNative) : (fs.StartPerformanceCounter = fs._StartUserMark, fs.EndPerformanceCounter = fs._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(ss, ds) {}
      static _EndPerformanceCounterDisabled(ss, ds) {}
      static _StartUserMark(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!fs._Performance) {
          if (!(0, Gs.i)()) return;
          fs._Performance = window.performance
        }
        ds && fs._Performance.mark && fs._Performance.mark(ss + "-Begin")
      }
      static _EndUserMark(ss) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && fs._Performance.mark && (fs._Performance.mark(ss + "-End"), fs._Performance.measure(ss, ss + "-Begin", ss + "-End"))
      }
      static _StartPerformanceConsole(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        ds && (fs._StartUserMark(ss, ds), console.time && console.time(ss))
      }
      static _EndPerformanceConsole(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        ds && (fs._EndUserMark(ss, ds), console.timeEnd(ss))
      }
      static _StartMarkNative(ss) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (fs._NativePerformanceCounterHandles.has(ss)) fs.Warn(`Performance counter with name ${ss} is already started.`);
          else {
            const ds = _native.startPerformanceCounter(ss);
            fs._NativePerformanceCounterHandles.set(ss, ds)
          }
      }
      static _EndMarkNative(ss) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const ds = fs._NativePerformanceCounterHandles.get(ss);
          ds ? (_native.endPerformanceCounter(ds), fs._NativePerformanceCounterHandles.delete(ss)) : fs.Warn(`Performance counter with name ${ss} was not started.`)
        }
      }
      static get Now() {
        return rs.c.Now
      }
      static GetClassName(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = null;
        if (!ds && ss.getClassName) xs = ss.getClassName();
        else {
          if (ss instanceof Object) {
            xs = (ds ? ss : Object.getPrototypeOf(ss)).constructor.__bjsclassName__
          }
          xs || (xs = typeof ss)
        }
        return xs
      }
      static First(ss, ds) {
        for (const xs of ss)
          if (ds(xs)) return xs;
        return null
      }
      static getFullClassName(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = null,
          fs = null;
        if (!ds && ss.getClassName) xs = ss.getClassName();
        else {
          if (ss instanceof Object) {
            const Bs = ds ? ss : Object.getPrototypeOf(ss);
            xs = Bs.constructor.__bjsclassName__, fs = Bs.constructor.__bjsmoduleName__
          }
          xs || (xs = typeof ss)
        }
        return xs ? (null != fs ? fs + "." : "") + xs : null
      }
      static async DelayAsync(ss) {
        await new Promise((ds => {
          setTimeout((() => {
            ds()
          }), ss)
        }))
      }
      static IsSafari() {
        return !!(0, Gs.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function Os(ss, ds) {
      return xs => {
        xs.__bjsclassName__ = ss, xs.__bjsmoduleName__ = null != ds ? ds : null
      }
    }
    fs = is, is.AssetBaseUrl = "", is.UseCustomRequestHeaders = !1, is.CustomRequestHeaders = qs.e.CustomRequestHeaders, is.GetDOMTextContent = Gs.e, is._DefaultCdnUrl = "https://cdn.babylonjs.com", is._CdnVersion = "9.28.0", is._DefaultAssetsUrl = "https://assets.babylonjs.com/core", is.LoadScript = "undefined" === typeof _native ? fs._LoadScriptWeb : fs._LoadScriptNative, is.GetAbsoluteUrl = "object" === typeof document ? ss => {
      const ds = document.createElement("a");
      return ds.href = ss, ds.href
    } : "function" === typeof URL && "object" === typeof location ? ss => new URL(ss, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, is.NoneLogLevel = Ys.d.NoneLogLevel, is.MessageLogLevel = Ys.d.MessageLogLevel, is.WarningLogLevel = Ys.d.WarningLogLevel, is.ErrorLogLevel = Ys.d.ErrorLogLevel, is.AllLogLevel = Ys.d.AllLogLevel, is.IsWindowObjectExist = Gs.i, is.PerformanceNoneLogLevel = 0, is.PerformanceUserMarkLogLevel = 1, is.PerformanceConsoleLogLevel = 2, is._NativePerformanceCounterHandles = new Map, is.StartPerformanceCounter = fs._StartPerformanceCounterDisabled, is.EndPerformanceCounter = fs._EndPerformanceCounterDisabled;
    class ps {
      constructor(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = ss, this.index = fs - 1, this._done = !1, this._fn = ds, this._successCallback = xs
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(ss, ds, xs) {
        const fs = new ps(ss, ds, xs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return fs.executeNext(), fs
      }
      static SyncAsyncForLoop(ss, ds, xs, fs, Bs) {
        let Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return ps.Run(Math.ceil(ss / ds), (fs => {
          Bs && Bs() ? fs.breakLoop() : setTimeout((() => {
            for (let Gs = 0; Gs < ds; ++Gs) {
              const Ys = fs.index * ds + Gs;
              if (Ys >= ss) break;
              if (xs(Ys), Bs && Bs()) {
                fs.breakLoop();
                break
              }
            }
            fs.executeNext()
          }), Gs)
        }), fs)
      }
    }
    let us = !1;

    function gs() {
      us || (us = !0, is.Mix = Fs.o, is.IsExponentOfTwo = Fs.m, Ns.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);