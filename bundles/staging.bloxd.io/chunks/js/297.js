export const id = 297;
export const ids = [297];
export const modules = {
  42494: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(40759),
      ws = fs(39095);
    class Ds {
      static Instantiate(ss) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ss]) return this.RegisteredExternalClasses[ss];
        const Qs = (0, ws.d)(ss);
        if (Qs) return Qs;
        Ts.e.Warn(ss + " not found, you may have missed an import.");
        const fs = ss.split(".");
        let Ds = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let Ts = 0, ws = fs.length; Ts < ws; Ts++) Ds = Ds[fs[Ts]];
        return "function" !== typeof Ds ? null : Ds
      }
    }
    Ds.RegisteredExternalClasses = {}
  },
  42301: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws
    });
    var Ts = fs(42271);
    class ws {
      static get Now() {
        return (0, Ts.k)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  42326: (ss, Qs, fs) => {
    function Ts(ss) {
      let Qs = 1;
      do {
        Qs *= 2
      } while (Qs < ss);
      return Qs === ss
    }

    function ws(ss, Qs, fs) {
      return ss * (1 - fs) + Qs * fs
    }

    function Ds(ss) {
      const Qs = Ks(ss),
        fs = ls(ss);
      return Qs - ss > ss - fs ? fs : Qs
    }

    function Ks(ss) {
      return ss--, ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, ss |= ss >> 16, ++ss
    }

    function ls(ss) {
      return ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, (ss |= ss >> 16) - (ss >> 1)
    }

    function Fs(ss, Qs) {
      let fs;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          fs = ls(ss);
          break;
        case 2:
          fs = Ds(ss);
          break;
        default:
          fs = Ks(ss)
      }
      return Math.min(fs, Qs)
    }
    fs.d(Qs, {
      b: () => ls,
      e: () => Fs,
      f: () => Ts,
      h: () => ws,
      l: () => Ds
    })
  },
  42490: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => ns,
      h: () => cs,
      k: () => ys,
      l: () => es
    });
    var Ts, ws = fs(39081),
      Ds = fs(42271),
      Ks = fs(40759),
      ls = fs(40750),
      Fs = fs(42301),
      vs = fs(42282),
      Us = fs(42448),
      Hs = fs(39074),
      as = fs(42441),
      Bs = fs(42290),
      Os = fs(42494),
      As = fs(39913),
      Ms = fs(42326);
    class ys {
      static get BaseUrl() {
        return as.c.BaseUrl
      }
      static set BaseUrl(ss) {
        as.c.BaseUrl = ss
      }
      static get CleanUrl() {
        return as.c.CleanUrl
      }
      static set CleanUrl(ss) {
        as.c.CleanUrl = ss
      }
      static IsAbsoluteUrl(ss) {
        return 0 === ss.indexOf("//") || -1 !== ss.indexOf("://") && (-1 !== ss.indexOf(".") && (-1 !== ss.indexOf("/") && (!(ss.indexOf(":") > ss.indexOf("/")) && (ss.indexOf("://") < ss.indexOf(".") || (0 === ss.indexOf("data:") || 0 === ss.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(ss) {
        as.c.ScriptBaseUrl = ss
      }
      static get ScriptBaseUrl() {
        return as.c.ScriptBaseUrl
      }
      static set CDNBaseUrl(ss) {
        Ts.ScriptBaseUrl = ss, Ts.AssetBaseUrl = ss
      }
      static set ScriptPreprocessUrl(ss) {
        as.c.ScriptPreprocessUrl = ss
      }
      static get ScriptPreprocessUrl() {
        return as.c.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return as.c.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(ss) {
        as.c.DefaultRetryStrategy = ss
      }
      static get CorsBehavior() {
        return as.c.CorsBehavior
      }
      static set CorsBehavior(ss) {
        as.c.CorsBehavior = ss
      }
      static get UseFallbackTexture() {
        return Hs.c.UseFallbackTexture
      }
      static set UseFallbackTexture(ss) {
        Hs.c.UseFallbackTexture = ss
      }
      static get RegisteredExternalClasses() {
        return Os.e.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(ss) {
        Os.e.RegisteredExternalClasses = ss
      }
      static get fallbackTexture() {
        return Hs.c.FallbackTexture
      }
      static set fallbackTexture(ss) {
        Hs.c.FallbackTexture = ss
      }
      static FetchToRef(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = 4 * ((Math.abs(ss) * fs % fs | 0) + (Math.abs(Qs) * Ts % Ts | 0) * fs);
        Ds.r = ws[Ks] / 255, Ds.g = ws[Ks + 1] / 255, Ds.b = ws[Ks + 2] / 255, Ds.a = ws[Ks + 3] / 255
      }
      static Mix(ss, Qs, fs) {
        return 0
      }
      static Instantiate(ss) {
        return Os.e.Instantiate(ss)
      }
      static SetImmediate(ss) {
        Bs.c.SetImmediate(ss)
      }
      static IsExponentOfTwo(ss) {
        return !0
      }
      static FloatRound(ss) {
        return Math.fround(ss)
      }
      static GetFilename(ss) {
        const Qs = ss.lastIndexOf("/");
        return Qs < 0 ? ss : ss.substring(Qs + 1)
      }
      static GetFolderPath(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const fs = ss.lastIndexOf("/");
        return fs < 0 ? Qs ? ss : "" : ss.substring(0, fs + 1)
      }
      static ToDegrees(ss) {
        return 180 * ss / Math.PI
      }
      static ToRadians(ss) {
        return ss * Math.PI / 180
      }
      static SmoothAngleChange(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const Ts = this.ToRadians(ss),
          ws = this.ToRadians(Qs);
        return this.ToDegrees(Math.atan2((1 - fs) * Math.sin(ws) + fs * Math.sin(Ts), (1 - fs) * Math.cos(ws) + fs * Math.cos(Ts)))
      }
      static MakeArray(ss, Qs) {
        return !0 === Qs || void 0 !== ss && null != ss ? Array.isArray(ss) ? ss : [ss] : null
      }
      static GetPointerPrefix(ss) {
        return (0, Ds.k)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(ss, Qs) {
        (0, as.t)(ss, Qs)
      }
      static SetReferrerPolicyBehavior(ss, Qs) {
        Qs.referrerPolicy = ss
      }
      static get PreprocessUrl() {
        return as.c.PreprocessUrl
      }
      static set PreprocessUrl(ss) {
        as.c.PreprocessUrl = ss
      }
      static LoadImage(ss, Qs, fs, Ts, ws, Ds) {
        return (0, as.i)(ss, Qs, fs, Ts, ws, Ds)
      }
      static LoadFile(ss, Qs, fs, Ts, ws, Ds) {
        return (0, as.h)(ss, Qs, fs, Ts, ws, Ds)
      }
      static async LoadFileAsync(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((fs, Ts) => {
          (0, as.h)(ss, (ss => {
            fs(ss)
          }), void 0, void 0, Qs, ((ss, Qs) => {
            Ts(Qs)
          }))
        }))
      }
      static GetAssetUrl(ss) {
        if (!ss) return "";
        if (Ts.AssetBaseUrl && ss.startsWith(Ts._DefaultAssetsUrl)) {
          const Qs = Ts.AssetBaseUrl.endsWith("/") ? Ts.AssetBaseUrl.slice(0, -1) : Ts.AssetBaseUrl;
          return ss.replace(Ts._DefaultAssetsUrl, Qs)
        }
        return ss
      }
      static GetBabylonScriptURL(ss, Qs) {
        if (!ss) return "";
        if (ss.startsWith(Ts._DefaultCdnUrl))
          if (Ts.ScriptBaseUrl) {
            const Qs = Ts.ScriptBaseUrl.endsWith("/") ? Ts.ScriptBaseUrl.slice(0, -1) : Ts.ScriptBaseUrl;
            ss = ss.replace(Ts._DefaultCdnUrl, Qs)
          } else if (Ts._CdnVersion) {
          const Qs = `${Ts._DefaultCdnUrl}/v${Ts._CdnVersion}`;
          ss.startsWith(Qs) || (ss = ss.replace(Ts._DefaultCdnUrl, Qs))
        }
        return ss = Ts.ScriptPreprocessUrl(ss), Qs && !Ts.IsAbsoluteUrl(ss) && (ss = Ts.GetAbsoluteUrl(ss)), ss
      }
      static LoadBabylonScript(ss, Qs, fs, ws) {
        ss = Ts.GetBabylonScriptURL(ss), Ts.LoadScript(ss, Qs, fs)
      }
      static async LoadBabylonScriptAsync(ss) {
        return ss = Ts.GetBabylonScriptURL(ss), await Ts.LoadScriptAsync(ss)
      }
      static _LoadScriptNative(ss, Qs, fs, ws) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const ss = "Loading a script as an ES module is not supported in Babylon Native";
            return void fs?.(ss, new Error(ss))
          }
          Ts.LoadFile(ss, (ss => {
            try {
              Function(ss).apply(null), Qs && Qs()
            } catch (Ts) {
              fs && fs("LoadScript Error", Ts)
            }
          }), void 0, void 0, !1, ((ss, Qs) => {
            fs && fs("LoadScript Error", Qs)
          }))
        }
      }
      static _LoadScriptWeb(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(ss), Qs && Qs()
          } catch (Fs) {
            fs?.(`Unable to load script '${ss}' in worker`, Fs)
          }
          return
        }
        if (!(0, Ds.k)()) return void fs?.(`Cannot load script '${ss}' outside of a window or a worker`);
        const Ks = document.getElementsByTagName("head")[0],
          ls = document.createElement("script");
        ws ? (ls.setAttribute("type", "module"), ls.innerText = ss) : (ls.setAttribute("type", "text/javascript"), ls.setAttribute("src", ss)), Ts && (ls.id = Ts), ls.onload = () => {
          Qs && Qs()
        }, ls.onerror = Qs => {
          fs && fs(`Unable to load script '${ss}'`, Qs)
        }, Ks.appendChild(ls)
      }
      static async LoadScriptAsync(ss, Qs) {
        return await new Promise(((fs, Ts) => {
          this.LoadScript(ss, (() => {
            fs()
          }), ((ss, Qs) => {
            Ts(Qs || new Error(ss))
          }), Qs)
        }))
      }
      static ReadFileAsDataURL(ss, Qs, fs) {
        const Ts = new FileReader,
          Ds = {
            onCompleteObservable: new ws.e,
            abort: () => Ts.abort()
          };
        return Ts.onloadend = () => {
          Ds.onCompleteObservable.notifyObservers(Ds)
        }, Ts.onload = ss => {
          Qs(ss.target.result)
        }, Ts.onprogress = fs, Ts.readAsDataURL(ss), Ds
      }
      static ReadFile(ss, Qs, fs, Ts, ws) {
        return (0, as.k)(ss, Qs, fs, Ts, ws)
      }
      static FileAsURL(ss) {
        const Qs = new Blob([ss]);
        return window.URL.createObjectURL(Qs)
      }
      static Format(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return ss.toFixed(Qs)
      }
      static DeepCopy(ss, Qs, fs, Ts) {
        ls.e.DeepCopy(ss, Qs, fs, Ts)
      }
      static IsEmpty(ss) {
        for (const Qs in ss)
          if (Object.prototype.hasOwnProperty.call(ss, Qs)) return !1;
        return !0
      }
      static RegisterTopRootEvents(ss, Qs) {
        for (let Ts = 0; Ts < Qs.length; Ts++) {
          const ws = Qs[Ts];
          ss.addEventListener(ws.name, ws.handler, !1);
          try {
            window.parent && window.parent.addEventListener(ws.name, ws.handler, !1)
          } catch (fs) {}
        }
      }
      static UnregisterTopRootEvents(ss, Qs) {
        for (let Ts = 0; Ts < Qs.length; Ts++) {
          const ws = Qs[Ts];
          ss.removeEventListener(ws.name, ws.handler);
          try {
            ss.parent && ss.parent.removeEventListener(ws.name, ws.handler)
          } catch (fs) {}
        }
      }
      static async DumpFramebuffer(ss, Qs, fs, Ts) {
        throw (0, vs.i)("DumpTools")
      }
      static DumpData(ss, Qs, fs, Ts) {
        throw (0, vs.i)("DumpTools")
      }
      static async DumpDataAsync(ss, Qs, fs) {
        throw (0, vs.i)("DumpTools")
      }
      static _IsOffScreenCanvas(ss) {
        return void 0 !== ss.convertToBlob
      }
      static ToBlob(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          ws = arguments.length > 3 ? arguments[3] : void 0;
        Ts._IsOffScreenCanvas(ss) || ss.toBlob || (ss.toBlob = function(ss, Qs, fs) {
          setTimeout((() => {
            const Ts = atob(this.toDataURL(Qs, fs).split(",")[1]),
              ws = Ts.length,
              Ds = new Uint8Array(ws);
            for (let ss = 0; ss < ws; ss++) Ds[ss] = Ts.charCodeAt(ss);
            ss(new Blob([Ds]))
          }))
        }), Ts._IsOffScreenCanvas(ss) ? ss.convertToBlob({
          type: fs,
          quality: ws
        }).then((ss => Qs(ss))) : ss.toBlob((function(ss) {
          Qs(ss)
        }), fs, ws)
      }
      static DownloadBlob(ss, Qs) {
        if ("download" in document.createElement("a")) {
          if (!Qs) {
            const ss = new Date;
            Qs = "screenshot_" + ((ss.getFullYear() + "-" + (ss.getMonth() + 1)).slice(2) + "-" + ss.getDate() + "_" + ss.getHours() + "-" + ("0" + ss.getMinutes()).slice(-2)) + ".png"
          }
          Ts.Download(ss, Qs)
        } else if (ss && "undefined" !== typeof URL) {
          const Qs = URL.createObjectURL(ss),
            fs = window.open("");
          if (!fs) return;
          const Ts = fs.document.createElement("img");
          Ts.onload = function() {
            URL.revokeObjectURL(Qs)
          }, Ts.src = Qs, fs.document.body.appendChild(Ts)
        }
      }
      static EncodeScreenshotCanvasData(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          ws = arguments.length > 3 ? arguments[3] : void 0,
          Ds = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof ws && Qs) {
          if (Qs) {
            if (Ts._IsOffScreenCanvas(ss)) return void ss.convertToBlob({
              type: fs,
              quality: Ds
            }).then((ss => {
              const fs = new FileReader;
              fs.readAsDataURL(ss), fs.onloadend = () => {
                const ss = fs.result;
                Qs(ss)
              }
            }));
            const ws = ss.toDataURL(fs, Ds);
            Qs(ws)
          }
        } else this.ToBlob(ss, (function(ss) {
          ss && Ts.DownloadBlob(ss, ws), Qs && Qs("")
        }), fs, Ds)
      }
      static Download(ss, Qs) {
        if ("undefined" === typeof URL) return;
        const fs = window.URL.createObjectURL(ss),
          Ts = document.createElement("a");
        document.body.appendChild(Ts), Ts.style.display = "none", Ts.href = fs, Ts.download = Qs, Ts.addEventListener("click", (() => {
          Ts.parentElement && Ts.parentElement.removeChild(Ts)
        })), Ts.click(), window.URL.revokeObjectURL(fs)
      }
      static BackCompatCameraNoPreventDefault(ss) {
        return "boolean" === typeof ss[0] ? ss[0] : "boolean" === typeof ss[1] && ss[1]
      }
      static CreateScreenshot(ss, Qs, fs, Ts) {
        throw (0, vs.i)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(ss, Qs, fs) {
        throw (0, vs.i)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(ss, Qs, fs, Ts) {
        throw (0, vs.i)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(ss, Qs, fs) {
        throw (0, vs.i)("ScreenshotTools")
      }
      static RandomId() {
        return (0, As.e)()
      }
      static IsBase64(ss) {
        return (0, as.g)(ss)
      }
      static DecodeBase64(ss) {
        return (0, as.b)(ss)
      }
      static get errorsCount() {
        return Ks.e.errorsCount
      }
      static Log(ss) {
        Ks.e.Log(ss)
      }
      static Warn(ss) {
        Ks.e.Warn(ss)
      }
      static Error(ss) {
        Ks.e.Error(ss)
      }
      static get LogCache() {
        return Ks.e.LogCache
      }
      static ClearLogCache() {
        Ks.e.ClearLogCache()
      }
      static set LogLevels(ss) {
        Ks.e.LogLevels = ss
      }
      static set PerformanceLogLevel(ss) {
        (ss & Ts.PerformanceUserMarkLogLevel) !== Ts.PerformanceUserMarkLogLevel ? (ss & Ts.PerformanceConsoleLogLevel) !== Ts.PerformanceConsoleLogLevel ? (Ts.StartPerformanceCounter = Ts._StartPerformanceCounterDisabled, Ts.EndPerformanceCounter = Ts._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), Ts.StartPerformanceCounter = Ts._StartMarkNative, Ts.EndPerformanceCounter = Ts._EndMarkNative) : (Ts.StartPerformanceCounter = Ts._StartPerformanceConsole, Ts.EndPerformanceCounter = Ts._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), Ts.StartPerformanceCounter = Ts._StartMarkNative, Ts.EndPerformanceCounter = Ts._EndMarkNative) : (Ts.StartPerformanceCounter = Ts._StartUserMark, Ts.EndPerformanceCounter = Ts._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(ss, Qs) {}
      static _EndPerformanceCounterDisabled(ss, Qs) {}
      static _StartUserMark(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!Ts._Performance) {
          if (!(0, Ds.k)()) return;
          Ts._Performance = window.performance
        }
        Qs && Ts._Performance.mark && Ts._Performance.mark(ss + "-Begin")
      }
      static _EndUserMark(ss) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && Ts._Performance.mark && (Ts._Performance.mark(ss + "-End"), Ts._Performance.measure(ss, ss + "-Begin", ss + "-End"))
      }
      static _StartPerformanceConsole(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Qs && (Ts._StartUserMark(ss, Qs), console.time && console.time(ss))
      }
      static _EndPerformanceConsole(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Qs && (Ts._EndUserMark(ss, Qs), console.timeEnd(ss))
      }
      static _StartMarkNative(ss) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (Ts._NativePerformanceCounterHandles.has(ss)) Ts.Warn(`Performance counter with name ${ss} is already started.`);
          else {
            const Qs = _native.startPerformanceCounter(ss);
            Ts._NativePerformanceCounterHandles.set(ss, Qs)
          }
      }
      static _EndMarkNative(ss) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const Qs = Ts._NativePerformanceCounterHandles.get(ss);
          Qs ? (_native.endPerformanceCounter(Qs), Ts._NativePerformanceCounterHandles.delete(ss)) : Ts.Warn(`Performance counter with name ${ss} was not started.`)
        }
      }
      static get Now() {
        return Fs.d.Now
      }
      static GetClassName(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = null;
        if (!Qs && ss.getClassName) fs = ss.getClassName();
        else {
          if (ss instanceof Object) {
            fs = (Qs ? ss : Object.getPrototypeOf(ss)).constructor.__bjsclassName__
          }
          fs || (fs = typeof ss)
        }
        return fs
      }
      static First(ss, Qs) {
        for (const fs of ss)
          if (Qs(fs)) return fs;
        return null
      }
      static getFullClassName(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = null,
          Ts = null;
        if (!Qs && ss.getClassName) fs = ss.getClassName();
        else {
          if (ss instanceof Object) {
            const ws = Qs ? ss : Object.getPrototypeOf(ss);
            fs = ws.constructor.__bjsclassName__, Ts = ws.constructor.__bjsmoduleName__
          }
          fs || (fs = typeof ss)
        }
        return fs ? (null != Ts ? Ts + "." : "") + fs : null
      }
      static async DelayAsync(ss) {
        await new Promise((Qs => {
          setTimeout((() => {
            Qs()
          }), ss)
        }))
      }
      static IsSafari() {
        return !!(0, Ds.g)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function es(ss, Qs) {
      return fs => {
        fs.__bjsclassName__ = ss, fs.__bjsmoduleName__ = null != Qs ? Qs : null
      }
    }
    Ts = ys, ys.AssetBaseUrl = "", ys.UseCustomRequestHeaders = !1, ys.CustomRequestHeaders = Us.d.CustomRequestHeaders, ys.GetDOMTextContent = Ds.d, ys._DefaultCdnUrl = "https://cdn.babylonjs.com", ys._CdnVersion = "9.28.0", ys._DefaultAssetsUrl = "https://assets.babylonjs.com/core", ys.LoadScript = "undefined" === typeof _native ? Ts._LoadScriptWeb : Ts._LoadScriptNative, ys.GetAbsoluteUrl = "object" === typeof document ? ss => {
      const Qs = document.createElement("a");
      return Qs.href = ss, Qs.href
    } : "function" === typeof URL && "object" === typeof location ? ss => new URL(ss, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, ys.NoneLogLevel = Ks.e.NoneLogLevel, ys.MessageLogLevel = Ks.e.MessageLogLevel, ys.WarningLogLevel = Ks.e.WarningLogLevel, ys.ErrorLogLevel = Ks.e.ErrorLogLevel, ys.AllLogLevel = Ks.e.AllLogLevel, ys.IsWindowObjectExist = Ds.k, ys.PerformanceNoneLogLevel = 0, ys.PerformanceUserMarkLogLevel = 1, ys.PerformanceConsoleLogLevel = 2, ys._NativePerformanceCounterHandles = new Map, ys.StartPerformanceCounter = Ts._StartPerformanceCounterDisabled, ys.EndPerformanceCounter = Ts._EndPerformanceCounterDisabled;
    class ns {
      constructor(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = ss, this.index = Ts - 1, this._done = !1, this._fn = Qs, this._successCallback = fs
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(ss, Qs, fs) {
        const Ts = new ns(ss, Qs, fs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return Ts.executeNext(), Ts
      }
      static SyncAsyncForLoop(ss, Qs, fs, Ts, ws) {
        let Ds = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return ns.Run(Math.ceil(ss / Qs), (Ts => {
          ws && ws() ? Ts.breakLoop() : setTimeout((() => {
            for (let Ds = 0; Ds < Qs; ++Ds) {
              const Ks = Ts.index * Qs + Ds;
              if (Ks >= ss) break;
              if (fs(Ks), ws && ws()) {
                Ts.breakLoop();
                break
              }
            }
            Ts.executeNext()
          }), Ds)
        }), Ts)
      }
    }
    let Ns = !1;

    function cs() {
      Ns || (Ns = !0, ys.Mix = Ms.h, ys.IsExponentOfTwo = Ms.f, Hs.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);