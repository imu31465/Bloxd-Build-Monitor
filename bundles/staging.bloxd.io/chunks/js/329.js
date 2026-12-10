export const id = 329;
export const ids = [329];
export const modules = {
  44610: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs
    });
    var us = Gs(42727),
      ns = Gs(41135);
    class cs {
      static Instantiate(ss) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ss]) return this.RegisteredExternalClasses[ss];
        const ws = (0, ns.b)(ss);
        if (ws) return ws;
        us.c.Warn(ss + " not found, you may have missed an import.");
        const Gs = ss.split(".");
        let cs = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let us = 0, ns = Gs.length; us < ns; us++) cs = cs[Gs[us]];
        return "function" !== typeof cs ? null : cs
      }
    }
    cs.RegisteredExternalClasses = {}
  },
  44411: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(44384);
    class ns {
      static get Now() {
        return (0, us.i)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  44436: (ss, ws, Gs) => {
    function us(ss) {
      let ws = 1;
      do {
        ws *= 2
      } while (ws < ss);
      return ws === ss
    }

    function ns(ss, ws, Gs) {
      return ss * (1 - Gs) + ws * Gs
    }

    function cs(ss) {
      const ws = Es(ss),
        Gs = Ks(ss);
      return ws - ss > ss - Gs ? Gs : ws
    }

    function Es(ss) {
      return ss--, ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, ss |= ss >> 16, ++ss
    }

    function Ks(ss) {
      return ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, (ss |= ss >> 16) - (ss >> 1)
    }

    function bs(ss, ws) {
      let Gs;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          Gs = Ks(ss);
          break;
        case 2:
          Gs = cs(ss);
          break;
        default:
          Gs = Es(ss)
      }
      return Math.min(Gs, ws)
    }
    Gs.d(ws, {
      b: () => Ks,
      e: () => bs,
      h: () => us,
      k: () => ns,
      o: () => cs
    })
  },
  44603: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Cs,
      g: () => gs,
      h: () => Ms,
      i: () => ls
    });
    var us, ns = Gs(41119),
      cs = Gs(44384),
      Es = Gs(42727),
      Ks = Gs(42718),
      bs = Gs(44411),
      os = Gs(44391),
      Zs = Gs(44558),
      Us = Gs(41116),
      Ps = Gs(44550),
      xs = Gs(44398),
      qs = Gs(44610),
      ks = Gs(41901),
      Qs = Gs(44436);
    class Ms {
      static get BaseUrl() {
        return Ps.f.BaseUrl
      }
      static set BaseUrl(ss) {
        Ps.f.BaseUrl = ss
      }
      static get CleanUrl() {
        return Ps.f.CleanUrl
      }
      static set CleanUrl(ss) {
        Ps.f.CleanUrl = ss
      }
      static IsAbsoluteUrl(ss) {
        return 0 === ss.indexOf("//") || -1 !== ss.indexOf("://") && (-1 !== ss.indexOf(".") && (-1 !== ss.indexOf("/") && (!(ss.indexOf(":") > ss.indexOf("/")) && (ss.indexOf("://") < ss.indexOf(".") || (0 === ss.indexOf("data:") || 0 === ss.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(ss) {
        Ps.f.ScriptBaseUrl = ss
      }
      static get ScriptBaseUrl() {
        return Ps.f.ScriptBaseUrl
      }
      static set CDNBaseUrl(ss) {
        us.ScriptBaseUrl = ss, us.AssetBaseUrl = ss
      }
      static set ScriptPreprocessUrl(ss) {
        Ps.f.ScriptPreprocessUrl = ss
      }
      static get ScriptPreprocessUrl() {
        return Ps.f.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return Ps.f.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(ss) {
        Ps.f.DefaultRetryStrategy = ss
      }
      static get CorsBehavior() {
        return Ps.f.CorsBehavior
      }
      static set CorsBehavior(ss) {
        Ps.f.CorsBehavior = ss
      }
      static get UseFallbackTexture() {
        return Us.c.UseFallbackTexture
      }
      static set UseFallbackTexture(ss) {
        Us.c.UseFallbackTexture = ss
      }
      static get RegisteredExternalClasses() {
        return qs.c.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(ss) {
        qs.c.RegisteredExternalClasses = ss
      }
      static get fallbackTexture() {
        return Us.c.FallbackTexture
      }
      static set fallbackTexture(ss) {
        Us.c.FallbackTexture = ss
      }
      static FetchToRef(ss, ws, Gs, us, ns, cs) {
        const Es = 4 * ((Math.abs(ss) * Gs % Gs | 0) + (Math.abs(ws) * us % us | 0) * Gs);
        cs.r = ns[Es] / 255, cs.g = ns[Es + 1] / 255, cs.b = ns[Es + 2] / 255, cs.a = ns[Es + 3] / 255
      }
      static Mix(ss, ws, Gs) {
        return 0
      }
      static Instantiate(ss) {
        return qs.c.Instantiate(ss)
      }
      static SetImmediate(ss) {
        xs.b.SetImmediate(ss)
      }
      static IsExponentOfTwo(ss) {
        return !0
      }
      static FloatRound(ss) {
        return Math.fround(ss)
      }
      static GetFilename(ss) {
        const ws = ss.lastIndexOf("/");
        return ws < 0 ? ss : ss.substring(ws + 1)
      }
      static GetFolderPath(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Gs = ss.lastIndexOf("/");
        return Gs < 0 ? ws ? ss : "" : ss.substring(0, Gs + 1)
      }
      static ToDegrees(ss) {
        return 180 * ss / Math.PI
      }
      static ToRadians(ss) {
        return ss * Math.PI / 180
      }
      static SmoothAngleChange(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const us = this.ToRadians(ss),
          ns = this.ToRadians(ws);
        return this.ToDegrees(Math.atan2((1 - Gs) * Math.sin(ns) + Gs * Math.sin(us), (1 - Gs) * Math.cos(ns) + Gs * Math.cos(us)))
      }
      static MakeArray(ss, ws) {
        return !0 === ws || void 0 !== ss && null != ss ? Array.isArray(ss) ? ss : [ss] : null
      }
      static GetPointerPrefix(ss) {
        return (0, cs.i)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(ss, ws) {
        (0, Ps.x)(ss, ws)
      }
      static SetReferrerPolicyBehavior(ss, ws) {
        ws.referrerPolicy = ss
      }
      static get PreprocessUrl() {
        return Ps.f.PreprocessUrl
      }
      static set PreprocessUrl(ss) {
        Ps.f.PreprocessUrl = ss
      }
      static LoadImage(ss, ws, Gs, us, ns, cs) {
        return (0, Ps.q)(ss, ws, Gs, us, ns, cs)
      }
      static LoadFile(ss, ws, Gs, us, ns, cs) {
        return (0, Ps.n)(ss, ws, Gs, us, ns, cs)
      }
      static async LoadFileAsync(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((Gs, us) => {
          (0, Ps.n)(ss, (ss => {
            Gs(ss)
          }), void 0, void 0, ws, ((ss, ws) => {
            us(ws)
          }))
        }))
      }
      static GetAssetUrl(ss) {
        if (!ss) return "";
        if (us.AssetBaseUrl && ss.startsWith(us._DefaultAssetsUrl)) {
          const ws = us.AssetBaseUrl.endsWith("/") ? us.AssetBaseUrl.slice(0, -1) : us.AssetBaseUrl;
          return ss.replace(us._DefaultAssetsUrl, ws)
        }
        return ss
      }
      static GetBabylonScriptURL(ss, ws) {
        if (!ss) return "";
        if (ss.startsWith(us._DefaultCdnUrl))
          if (us.ScriptBaseUrl) {
            const ws = us.ScriptBaseUrl.endsWith("/") ? us.ScriptBaseUrl.slice(0, -1) : us.ScriptBaseUrl;
            ss = ss.replace(us._DefaultCdnUrl, ws)
          } else if (us._CdnVersion) {
          const ws = `${us._DefaultCdnUrl}/v${us._CdnVersion}`;
          ss.startsWith(ws) || (ss = ss.replace(us._DefaultCdnUrl, ws))
        }
        return ss = us.ScriptPreprocessUrl(ss), ws && !us.IsAbsoluteUrl(ss) && (ss = us.GetAbsoluteUrl(ss)), ss
      }
      static LoadBabylonScript(ss, ws, Gs, ns) {
        ss = us.GetBabylonScriptURL(ss), us.LoadScript(ss, ws, Gs)
      }
      static async LoadBabylonScriptAsync(ss) {
        return ss = us.GetBabylonScriptURL(ss), await us.LoadScriptAsync(ss)
      }
      static _LoadScriptNative(ss, ws, Gs, ns) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const ss = "Loading a script as an ES module is not supported in Babylon Native";
            return void Gs?.(ss, new Error(ss))
          }
          us.LoadFile(ss, (ss => {
            try {
              Function(ss).apply(null), ws && ws()
            } catch (us) {
              Gs && Gs("LoadScript Error", us)
            }
          }), void 0, void 0, !1, ((ss, ws) => {
            Gs && Gs("LoadScript Error", ws)
          }))
        }
      }
      static _LoadScriptWeb(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(ss), ws && ws()
          } catch (bs) {
            Gs?.(`Unable to load script '${ss}' in worker`, bs)
          }
          return
        }
        if (!(0, cs.i)()) return void Gs?.(`Cannot load script '${ss}' outside of a window or a worker`);
        const Es = document.getElementsByTagName("head")[0],
          Ks = document.createElement("script");
        ns ? (Ks.setAttribute("type", "module"), Ks.innerText = ss) : (Ks.setAttribute("type", "text/javascript"), Ks.setAttribute("src", ss)), us && (Ks.id = us), Ks.onload = () => {
          ws && ws()
        }, Ks.onerror = ws => {
          Gs && Gs(`Unable to load script '${ss}'`, ws)
        }, Es.appendChild(Ks)
      }
      static async LoadScriptAsync(ss, ws) {
        return await new Promise(((Gs, us) => {
          this.LoadScript(ss, (() => {
            Gs()
          }), ((ss, ws) => {
            us(ws || new Error(ss))
          }), ws)
        }))
      }
      static ReadFileAsDataURL(ss, ws, Gs) {
        const us = new FileReader,
          cs = {
            onCompleteObservable: new ns.b,
            abort: () => us.abort()
          };
        return us.onloadend = () => {
          cs.onCompleteObservable.notifyObservers(cs)
        }, us.onload = ss => {
          ws(ss.target.result)
        }, us.onprogress = Gs, us.readAsDataURL(ss), cs
      }
      static ReadFile(ss, ws, Gs, us, ns) {
        return (0, Ps.s)(ss, ws, Gs, us, ns)
      }
      static FileAsURL(ss) {
        const ws = new Blob([ss]);
        return window.URL.createObjectURL(ws)
      }
      static Format(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return ss.toFixed(ws)
      }
      static DeepCopy(ss, ws, Gs, us) {
        Ks.b.DeepCopy(ss, ws, Gs, us)
      }
      static IsEmpty(ss) {
        for (const ws in ss)
          if (Object.prototype.hasOwnProperty.call(ss, ws)) return !1;
        return !0
      }
      static RegisterTopRootEvents(ss, ws) {
        for (let us = 0; us < ws.length; us++) {
          const ns = ws[us];
          ss.addEventListener(ns.name, ns.handler, !1);
          try {
            window.parent && window.parent.addEventListener(ns.name, ns.handler, !1)
          } catch (Gs) {}
        }
      }
      static UnregisterTopRootEvents(ss, ws) {
        for (let us = 0; us < ws.length; us++) {
          const ns = ws[us];
          ss.removeEventListener(ns.name, ns.handler);
          try {
            ss.parent && ss.parent.removeEventListener(ns.name, ns.handler)
          } catch (Gs) {}
        }
      }
      static async DumpFramebuffer(ss, ws, Gs, us) {
        throw (0, os.n)("DumpTools")
      }
      static DumpData(ss, ws, Gs, us) {
        throw (0, os.n)("DumpTools")
      }
      static async DumpDataAsync(ss, ws, Gs) {
        throw (0, os.n)("DumpTools")
      }
      static _IsOffScreenCanvas(ss) {
        return void 0 !== ss.convertToBlob
      }
      static ToBlob(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          ns = arguments.length > 3 ? arguments[3] : void 0;
        us._IsOffScreenCanvas(ss) || ss.toBlob || (ss.toBlob = function(ss, ws, Gs) {
          setTimeout((() => {
            const us = atob(this.toDataURL(ws, Gs).split(",")[1]),
              ns = us.length,
              cs = new Uint8Array(ns);
            for (let ss = 0; ss < ns; ss++) cs[ss] = us.charCodeAt(ss);
            ss(new Blob([cs]))
          }))
        }), us._IsOffScreenCanvas(ss) ? ss.convertToBlob({
          type: Gs,
          quality: ns
        }).then((ss => ws(ss))) : ss.toBlob((function(ss) {
          ws(ss)
        }), Gs, ns)
      }
      static DownloadBlob(ss, ws) {
        if ("download" in document.createElement("a")) {
          if (!ws) {
            const ss = new Date;
            ws = "screenshot_" + ((ss.getFullYear() + "-" + (ss.getMonth() + 1)).slice(2) + "-" + ss.getDate() + "_" + ss.getHours() + "-" + ("0" + ss.getMinutes()).slice(-2)) + ".png"
          }
          us.Download(ss, ws)
        } else if (ss && "undefined" !== typeof URL) {
          const ws = URL.createObjectURL(ss),
            Gs = window.open("");
          if (!Gs) return;
          const us = Gs.document.createElement("img");
          us.onload = function() {
            URL.revokeObjectURL(ws)
          }, us.src = ws, Gs.document.body.appendChild(us)
        }
      }
      static EncodeScreenshotCanvasData(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          ns = arguments.length > 3 ? arguments[3] : void 0,
          cs = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof ns && ws) {
          if (ws) {
            if (us._IsOffScreenCanvas(ss)) return void ss.convertToBlob({
              type: Gs,
              quality: cs
            }).then((ss => {
              const Gs = new FileReader;
              Gs.readAsDataURL(ss), Gs.onloadend = () => {
                const ss = Gs.result;
                ws(ss)
              }
            }));
            const ns = ss.toDataURL(Gs, cs);
            ws(ns)
          }
        } else this.ToBlob(ss, (function(ss) {
          ss && us.DownloadBlob(ss, ns), ws && ws("")
        }), Gs, cs)
      }
      static Download(ss, ws) {
        if ("undefined" === typeof URL) return;
        const Gs = window.URL.createObjectURL(ss),
          us = document.createElement("a");
        document.body.appendChild(us), us.style.display = "none", us.href = Gs, us.download = ws, us.addEventListener("click", (() => {
          us.parentElement && us.parentElement.removeChild(us)
        })), us.click(), window.URL.revokeObjectURL(Gs)
      }
      static BackCompatCameraNoPreventDefault(ss) {
        return "boolean" === typeof ss[0] ? ss[0] : "boolean" === typeof ss[1] && ss[1]
      }
      static CreateScreenshot(ss, ws, Gs, us) {
        throw (0, os.n)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(ss, ws, Gs) {
        throw (0, os.n)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(ss, ws, Gs, us) {
        throw (0, os.n)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(ss, ws, Gs) {
        throw (0, os.n)("ScreenshotTools")
      }
      static RandomId() {
        return (0, ks.e)()
      }
      static IsBase64(ss) {
        return (0, Ps.l)(ss)
      }
      static DecodeBase64(ss) {
        return (0, Ps.d)(ss)
      }
      static get errorsCount() {
        return Es.c.errorsCount
      }
      static Log(ss) {
        Es.c.Log(ss)
      }
      static Warn(ss) {
        Es.c.Warn(ss)
      }
      static Error(ss) {
        Es.c.Error(ss)
      }
      static get LogCache() {
        return Es.c.LogCache
      }
      static ClearLogCache() {
        Es.c.ClearLogCache()
      }
      static set LogLevels(ss) {
        Es.c.LogLevels = ss
      }
      static set PerformanceLogLevel(ss) {
        (ss & us.PerformanceUserMarkLogLevel) !== us.PerformanceUserMarkLogLevel ? (ss & us.PerformanceConsoleLogLevel) !== us.PerformanceConsoleLogLevel ? (us.StartPerformanceCounter = us._StartPerformanceCounterDisabled, us.EndPerformanceCounter = us._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), us.StartPerformanceCounter = us._StartMarkNative, us.EndPerformanceCounter = us._EndMarkNative) : (us.StartPerformanceCounter = us._StartPerformanceConsole, us.EndPerformanceCounter = us._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), us.StartPerformanceCounter = us._StartMarkNative, us.EndPerformanceCounter = us._EndMarkNative) : (us.StartPerformanceCounter = us._StartUserMark, us.EndPerformanceCounter = us._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(ss, ws) {}
      static _EndPerformanceCounterDisabled(ss, ws) {}
      static _StartUserMark(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!us._Performance) {
          if (!(0, cs.i)()) return;
          us._Performance = window.performance
        }
        ws && us._Performance.mark && us._Performance.mark(ss + "-Begin")
      }
      static _EndUserMark(ss) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && us._Performance.mark && (us._Performance.mark(ss + "-End"), us._Performance.measure(ss, ss + "-Begin", ss + "-End"))
      }
      static _StartPerformanceConsole(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        ws && (us._StartUserMark(ss, ws), console.time && console.time(ss))
      }
      static _EndPerformanceConsole(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        ws && (us._EndUserMark(ss, ws), console.timeEnd(ss))
      }
      static _StartMarkNative(ss) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (us._NativePerformanceCounterHandles.has(ss)) us.Warn(`Performance counter with name ${ss} is already started.`);
          else {
            const ws = _native.startPerformanceCounter(ss);
            us._NativePerformanceCounterHandles.set(ss, ws)
          }
      }
      static _EndMarkNative(ss) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const ws = us._NativePerformanceCounterHandles.get(ss);
          ws ? (_native.endPerformanceCounter(ws), us._NativePerformanceCounterHandles.delete(ss)) : us.Warn(`Performance counter with name ${ss} was not started.`)
        }
      }
      static get Now() {
        return bs.d.Now
      }
      static GetClassName(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = null;
        if (!ws && ss.getClassName) Gs = ss.getClassName();
        else {
          if (ss instanceof Object) {
            Gs = (ws ? ss : Object.getPrototypeOf(ss)).constructor.__bjsclassName__
          }
          Gs || (Gs = typeof ss)
        }
        return Gs
      }
      static First(ss, ws) {
        for (const Gs of ss)
          if (ws(Gs)) return Gs;
        return null
      }
      static getFullClassName(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = null,
          us = null;
        if (!ws && ss.getClassName) Gs = ss.getClassName();
        else {
          if (ss instanceof Object) {
            const ns = ws ? ss : Object.getPrototypeOf(ss);
            Gs = ns.constructor.__bjsclassName__, us = ns.constructor.__bjsmoduleName__
          }
          Gs || (Gs = typeof ss)
        }
        return Gs ? (null != us ? us + "." : "") + Gs : null
      }
      static async DelayAsync(ss) {
        await new Promise((ws => {
          setTimeout((() => {
            ws()
          }), ss)
        }))
      }
      static IsSafari() {
        return !!(0, cs.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function ls(ss, ws) {
      return Gs => {
        Gs.__bjsclassName__ = ss, Gs.__bjsmoduleName__ = null != ws ? ws : null
      }
    }
    us = Ms, Ms.AssetBaseUrl = "", Ms.UseCustomRequestHeaders = !1, Ms.CustomRequestHeaders = Zs.e.CustomRequestHeaders, Ms.GetDOMTextContent = cs.e, Ms._DefaultCdnUrl = "https://cdn.babylonjs.com", Ms._CdnVersion = "9.28.0", Ms._DefaultAssetsUrl = "https://assets.babylonjs.com/core", Ms.LoadScript = "undefined" === typeof _native ? us._LoadScriptWeb : us._LoadScriptNative, Ms.GetAbsoluteUrl = "object" === typeof document ? ss => {
      const ws = document.createElement("a");
      return ws.href = ss, ws.href
    } : "function" === typeof URL && "object" === typeof location ? ss => new URL(ss, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, Ms.NoneLogLevel = Es.c.NoneLogLevel, Ms.MessageLogLevel = Es.c.MessageLogLevel, Ms.WarningLogLevel = Es.c.WarningLogLevel, Ms.ErrorLogLevel = Es.c.ErrorLogLevel, Ms.AllLogLevel = Es.c.AllLogLevel, Ms.IsWindowObjectExist = cs.i, Ms.PerformanceNoneLogLevel = 0, Ms.PerformanceUserMarkLogLevel = 1, Ms.PerformanceConsoleLogLevel = 2, Ms._NativePerformanceCounterHandles = new Map, Ms.StartPerformanceCounter = us._StartPerformanceCounterDisabled, Ms.EndPerformanceCounter = us._EndPerformanceCounterDisabled;
    class Cs {
      constructor(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = ss, this.index = us - 1, this._done = !1, this._fn = ws, this._successCallback = Gs
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(ss, ws, Gs) {
        const us = new Cs(ss, ws, Gs, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return us.executeNext(), us
      }
      static SyncAsyncForLoop(ss, ws, Gs, us, ns) {
        let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return Cs.Run(Math.ceil(ss / ws), (us => {
          ns && ns() ? us.breakLoop() : setTimeout((() => {
            for (let cs = 0; cs < ws; ++cs) {
              const Es = us.index * ws + cs;
              if (Es >= ss) break;
              if (Gs(Es), ns && ns()) {
                us.breakLoop();
                break
              }
            }
            us.executeNext()
          }), cs)
        }), us)
      }
    }
    let ms = !1;

    function gs() {
      ms || (ms = !0, Ms.Mix = Qs.k, Ms.IsExponentOfTwo = Qs.h, Us.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);