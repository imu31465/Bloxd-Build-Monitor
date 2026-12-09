export const id = 329;
export const ids = [329];
export const modules = {
  44936: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(42964),
      Rt = ht(41278);
    class At {
      static Instantiate(tt) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[tt]) return this.RegisteredExternalClasses[tt];
        const pt = (0, Rt.d)(tt);
        if (pt) return pt;
        Lt.c.Warn(tt + " not found, you may have missed an import.");
        const ht = tt.split(".");
        let At = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let Lt = 0, Rt = ht.length; Lt < Rt; Lt++) At = At[ht[Lt]];
        return "function" !== typeof At ? null : At
      }
    }
    At.RegisteredExternalClasses = {}
  },
  44747: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Rt
    });
    var Lt = ht(44708);
    class Rt {
      static get Now() {
        return (0, Lt.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  44771: (tt, pt, ht) => {
    function Lt(tt) {
      let pt = 1;
      do {
        pt *= 2
      } while (pt < tt);
      return pt === tt
    }

    function Rt(tt, pt, ht) {
      return tt * (1 - ht) + pt * ht
    }

    function At(tt) {
      const pt = bt(tt),
        ht = Ut(tt);
      return pt - tt > tt - ht ? ht : pt
    }

    function bt(tt) {
      return tt--, tt |= tt >> 1, tt |= tt >> 2, tt |= tt >> 4, tt |= tt >> 8, tt |= tt >> 16, ++tt
    }

    function Ut(tt) {
      return tt |= tt >> 1, tt |= tt >> 2, tt |= tt >> 4, tt |= tt >> 8, (tt |= tt >> 16) - (tt >> 1)
    }

    function Gt(tt, pt) {
      let ht;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          ht = Ut(tt);
          break;
        case 2:
          ht = At(tt);
          break;
        default:
          ht = bt(tt)
      }
      return Math.min(ht, pt)
    }
    ht.d(pt, {
      d: () => Ut,
      f: () => Gt,
      j: () => Lt,
      n: () => Rt,
      o: () => At
    })
  },
  44928: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => ot,
      f: () => Qt,
      j: () => it,
      m: () => qt
    });
    var Lt, Rt = ht(41258),
      At = ht(44708),
      bt = ht(42964),
      Ut = ht(42956),
      Gt = ht(44747),
      et = ht(44716),
      kt = ht(44877),
      mt = ht(41251),
      Tt = ht(44872),
      Ot = ht(44734),
      rt = ht(44936),
      ft = ht(42119),
      Kt = ht(44771);
    class it {
      static get BaseUrl() {
        return Tt.h.BaseUrl
      }
      static set BaseUrl(tt) {
        Tt.h.BaseUrl = tt
      }
      static get CleanUrl() {
        return Tt.h.CleanUrl
      }
      static set CleanUrl(tt) {
        Tt.h.CleanUrl = tt
      }
      static IsAbsoluteUrl(tt) {
        return 0 === tt.indexOf("//") || -1 !== tt.indexOf("://") && (-1 !== tt.indexOf(".") && (-1 !== tt.indexOf("/") && (!(tt.indexOf(":") > tt.indexOf("/")) && (tt.indexOf("://") < tt.indexOf(".") || (0 === tt.indexOf("data:") || 0 === tt.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(tt) {
        Tt.h.ScriptBaseUrl = tt
      }
      static get ScriptBaseUrl() {
        return Tt.h.ScriptBaseUrl
      }
      static set CDNBaseUrl(tt) {
        Lt.ScriptBaseUrl = tt, Lt.AssetBaseUrl = tt
      }
      static set ScriptPreprocessUrl(tt) {
        Tt.h.ScriptPreprocessUrl = tt
      }
      static get ScriptPreprocessUrl() {
        return Tt.h.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return Tt.h.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(tt) {
        Tt.h.DefaultRetryStrategy = tt
      }
      static get CorsBehavior() {
        return Tt.h.CorsBehavior
      }
      static set CorsBehavior(tt) {
        Tt.h.CorsBehavior = tt
      }
      static get UseFallbackTexture() {
        return mt.d.UseFallbackTexture
      }
      static set UseFallbackTexture(tt) {
        mt.d.UseFallbackTexture = tt
      }
      static get RegisteredExternalClasses() {
        return rt.b.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(tt) {
        rt.b.RegisteredExternalClasses = tt
      }
      static get fallbackTexture() {
        return mt.d.FallbackTexture
      }
      static set fallbackTexture(tt) {
        mt.d.FallbackTexture = tt
      }
      static FetchToRef(tt, pt, ht, Lt, Rt, At) {
        const bt = 4 * ((Math.abs(tt) * ht % ht | 0) + (Math.abs(pt) * Lt % Lt | 0) * ht);
        At.r = Rt[bt] / 255, At.g = Rt[bt + 1] / 255, At.b = Rt[bt + 2] / 255, At.a = Rt[bt + 3] / 255
      }
      static Mix(tt, pt, ht) {
        return 0
      }
      static Instantiate(tt) {
        return rt.b.Instantiate(tt)
      }
      static SetImmediate(tt) {
        Ot.d.SetImmediate(tt)
      }
      static IsExponentOfTwo(tt) {
        return !0
      }
      static FloatRound(tt) {
        return Math.fround(tt)
      }
      static GetFilename(tt) {
        const pt = tt.lastIndexOf("/");
        return pt < 0 ? tt : tt.substring(pt + 1)
      }
      static GetFolderPath(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const ht = tt.lastIndexOf("/");
        return ht < 0 ? pt ? tt : "" : tt.substring(0, ht + 1)
      }
      static ToDegrees(tt) {
        return 180 * tt / Math.PI
      }
      static ToRadians(tt) {
        return tt * Math.PI / 180
      }
      static SmoothAngleChange(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const Lt = this.ToRadians(tt),
          Rt = this.ToRadians(pt);
        return this.ToDegrees(Math.atan2((1 - ht) * Math.sin(Rt) + ht * Math.sin(Lt), (1 - ht) * Math.cos(Rt) + ht * Math.cos(Lt)))
      }
      static MakeArray(tt, pt) {
        return !0 === pt || void 0 !== tt && null != tt ? Array.isArray(tt) ? tt : [tt] : null
      }
      static GetPointerPrefix(tt) {
        return (0, At.l)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(tt, pt) {
        (0, Tt.G)(tt, pt)
      }
      static SetReferrerPolicyBehavior(tt, pt) {
        pt.referrerPolicy = tt
      }
      static get PreprocessUrl() {
        return Tt.h.PreprocessUrl
      }
      static set PreprocessUrl(tt) {
        Tt.h.PreprocessUrl = tt
      }
      static LoadImage(tt, pt, ht, Lt, Rt, At) {
        return (0, Tt.t)(tt, pt, ht, Lt, Rt, At)
      }
      static LoadFile(tt, pt, ht, Lt, Rt, At) {
        return (0, Tt.s)(tt, pt, ht, Lt, Rt, At)
      }
      static async LoadFileAsync(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((ht, Lt) => {
          (0, Tt.s)(tt, (tt => {
            ht(tt)
          }), void 0, void 0, pt, ((tt, pt) => {
            Lt(pt)
          }))
        }))
      }
      static GetAssetUrl(tt) {
        if (!tt) return "";
        if (Lt.AssetBaseUrl && tt.startsWith(Lt._DefaultAssetsUrl)) {
          const pt = Lt.AssetBaseUrl.endsWith("/") ? Lt.AssetBaseUrl.slice(0, -1) : Lt.AssetBaseUrl;
          return tt.replace(Lt._DefaultAssetsUrl, pt)
        }
        return tt
      }
      static GetBabylonScriptURL(tt, pt) {
        if (!tt) return "";
        if (tt.startsWith(Lt._DefaultCdnUrl))
          if (Lt.ScriptBaseUrl) {
            const pt = Lt.ScriptBaseUrl.endsWith("/") ? Lt.ScriptBaseUrl.slice(0, -1) : Lt.ScriptBaseUrl;
            tt = tt.replace(Lt._DefaultCdnUrl, pt)
          } else if (Lt._CdnVersion) {
          const pt = `${Lt._DefaultCdnUrl}/v${Lt._CdnVersion}`;
          tt.startsWith(pt) || (tt = tt.replace(Lt._DefaultCdnUrl, pt))
        }
        return tt = Lt.ScriptPreprocessUrl(tt), pt && !Lt.IsAbsoluteUrl(tt) && (tt = Lt.GetAbsoluteUrl(tt)), tt
      }
      static LoadBabylonScript(tt, pt, ht, Rt) {
        tt = Lt.GetBabylonScriptURL(tt), Lt.LoadScript(tt, pt, ht)
      }
      static async LoadBabylonScriptAsync(tt) {
        return tt = Lt.GetBabylonScriptURL(tt), await Lt.LoadScriptAsync(tt)
      }
      static _LoadScriptNative(tt, pt, ht, Rt) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const tt = "Loading a script as an ES module is not supported in Babylon Native";
            return void ht?.(tt, new Error(tt))
          }
          Lt.LoadFile(tt, (tt => {
            try {
              Function(tt).apply(null), pt && pt()
            } catch (Lt) {
              ht && ht("LoadScript Error", Lt)
            }
          }), void 0, void 0, !1, ((tt, pt) => {
            ht && ht("LoadScript Error", pt)
          }))
        }
      }
      static _LoadScriptWeb(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(tt), pt && pt()
          } catch (Gt) {
            ht?.(`Unable to load script '${tt}' in worker`, Gt)
          }
          return
        }
        if (!(0, At.l)()) return void ht?.(`Cannot load script '${tt}' outside of a window or a worker`);
        const bt = document.getElementsByTagName("head")[0],
          Ut = document.createElement("script");
        Rt ? (Ut.setAttribute("type", "module"), Ut.innerText = tt) : (Ut.setAttribute("type", "text/javascript"), Ut.setAttribute("src", tt)), Lt && (Ut.id = Lt), Ut.onload = () => {
          pt && pt()
        }, Ut.onerror = pt => {
          ht && ht(`Unable to load script '${tt}'`, pt)
        }, bt.appendChild(Ut)
      }
      static async LoadScriptAsync(tt, pt) {
        return await new Promise(((ht, Lt) => {
          this.LoadScript(tt, (() => {
            ht()
          }), ((tt, pt) => {
            Lt(pt || new Error(tt))
          }), pt)
        }))
      }
      static ReadFileAsDataURL(tt, pt, ht) {
        const Lt = new FileReader,
          At = {
            onCompleteObservable: new Rt.c,
            abort: () => Lt.abort()
          };
        return Lt.onloadend = () => {
          At.onCompleteObservable.notifyObservers(At)
        }, Lt.onload = tt => {
          pt(tt.target.result)
        }, Lt.onprogress = ht, Lt.readAsDataURL(tt), At
      }
      static ReadFile(tt, pt, ht, Lt, Rt) {
        return (0, Tt.x)(tt, pt, ht, Lt, Rt)
      }
      static FileAsURL(tt) {
        const pt = new Blob([tt]);
        return window.URL.createObjectURL(pt)
      }
      static Format(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return tt.toFixed(pt)
      }
      static DeepCopy(tt, pt, ht, Lt) {
        Ut.b.DeepCopy(tt, pt, ht, Lt)
      }
      static IsEmpty(tt) {
        for (const pt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, pt)) return !1;
        return !0
      }
      static RegisterTopRootEvents(tt, pt) {
        for (let Lt = 0; Lt < pt.length; Lt++) {
          const Rt = pt[Lt];
          tt.addEventListener(Rt.name, Rt.handler, !1);
          try {
            window.parent && window.parent.addEventListener(Rt.name, Rt.handler, !1)
          } catch (ht) {}
        }
      }
      static UnregisterTopRootEvents(tt, pt) {
        for (let Lt = 0; Lt < pt.length; Lt++) {
          const Rt = pt[Lt];
          tt.removeEventListener(Rt.name, Rt.handler);
          try {
            tt.parent && tt.parent.removeEventListener(Rt.name, Rt.handler)
          } catch (ht) {}
        }
      }
      static async DumpFramebuffer(tt, pt, ht, Lt) {
        throw (0, et.k)("DumpTools")
      }
      static DumpData(tt, pt, ht, Lt) {
        throw (0, et.k)("DumpTools")
      }
      static async DumpDataAsync(tt, pt, ht) {
        throw (0, et.k)("DumpTools")
      }
      static _IsOffScreenCanvas(tt) {
        return void 0 !== tt.convertToBlob
      }
      static ToBlob(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Rt = arguments.length > 3 ? arguments[3] : void 0;
        Lt._IsOffScreenCanvas(tt) || tt.toBlob || (tt.toBlob = function(tt, pt, ht) {
          setTimeout((() => {
            const Lt = atob(this.toDataURL(pt, ht).split(",")[1]),
              Rt = Lt.length,
              At = new Uint8Array(Rt);
            for (let tt = 0; tt < Rt; tt++) At[tt] = Lt.charCodeAt(tt);
            tt(new Blob([At]))
          }))
        }), Lt._IsOffScreenCanvas(tt) ? tt.convertToBlob({
          type: ht,
          quality: Rt
        }).then((tt => pt(tt))) : tt.toBlob((function(tt) {
          pt(tt)
        }), ht, Rt)
      }
      static DownloadBlob(tt, pt) {
        if ("download" in document.createElement("a")) {
          if (!pt) {
            const tt = new Date;
            pt = "screenshot_" + ((tt.getFullYear() + "-" + (tt.getMonth() + 1)).slice(2) + "-" + tt.getDate() + "_" + tt.getHours() + "-" + ("0" + tt.getMinutes()).slice(-2)) + ".png"
          }
          Lt.Download(tt, pt)
        } else if (tt && "undefined" !== typeof URL) {
          const pt = URL.createObjectURL(tt),
            ht = window.open("");
          if (!ht) return;
          const Lt = ht.document.createElement("img");
          Lt.onload = function() {
            URL.revokeObjectURL(pt)
          }, Lt.src = pt, ht.document.body.appendChild(Lt)
        }
      }
      static EncodeScreenshotCanvasData(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Rt = arguments.length > 3 ? arguments[3] : void 0,
          At = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof Rt && pt) {
          if (pt) {
            if (Lt._IsOffScreenCanvas(tt)) return void tt.convertToBlob({
              type: ht,
              quality: At
            }).then((tt => {
              const ht = new FileReader;
              ht.readAsDataURL(tt), ht.onloadend = () => {
                const tt = ht.result;
                pt(tt)
              }
            }));
            const Rt = tt.toDataURL(ht, At);
            pt(Rt)
          }
        } else this.ToBlob(tt, (function(tt) {
          tt && Lt.DownloadBlob(tt, Rt), pt && pt("")
        }), ht, At)
      }
      static Download(tt, pt) {
        if ("undefined" === typeof URL) return;
        const ht = window.URL.createObjectURL(tt),
          Lt = document.createElement("a");
        document.body.appendChild(Lt), Lt.style.display = "none", Lt.href = ht, Lt.download = pt, Lt.addEventListener("click", (() => {
          Lt.parentElement && Lt.parentElement.removeChild(Lt)
        })), Lt.click(), window.URL.revokeObjectURL(ht)
      }
      static BackCompatCameraNoPreventDefault(tt) {
        return "boolean" === typeof tt[0] ? tt[0] : "boolean" === typeof tt[1] && tt[1]
      }
      static CreateScreenshot(tt, pt, ht, Lt) {
        throw (0, et.k)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(tt, pt, ht) {
        throw (0, et.k)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(tt, pt, ht, Lt) {
        throw (0, et.k)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(tt, pt, ht) {
        throw (0, et.k)("ScreenshotTools")
      }
      static RandomId() {
        return (0, ft.e)()
      }
      static IsBase64(tt) {
        return (0, Tt.p)(tt)
      }
      static DecodeBase64(tt) {
        return (0, Tt.e)(tt)
      }
      static get errorsCount() {
        return bt.c.errorsCount
      }
      static Log(tt) {
        bt.c.Log(tt)
      }
      static Warn(tt) {
        bt.c.Warn(tt)
      }
      static Error(tt) {
        bt.c.Error(tt)
      }
      static get LogCache() {
        return bt.c.LogCache
      }
      static ClearLogCache() {
        bt.c.ClearLogCache()
      }
      static set LogLevels(tt) {
        bt.c.LogLevels = tt
      }
      static set PerformanceLogLevel(tt) {
        (tt & Lt.PerformanceUserMarkLogLevel) !== Lt.PerformanceUserMarkLogLevel ? (tt & Lt.PerformanceConsoleLogLevel) !== Lt.PerformanceConsoleLogLevel ? (Lt.StartPerformanceCounter = Lt._StartPerformanceCounterDisabled, Lt.EndPerformanceCounter = Lt._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), Lt.StartPerformanceCounter = Lt._StartMarkNative, Lt.EndPerformanceCounter = Lt._EndMarkNative) : (Lt.StartPerformanceCounter = Lt._StartPerformanceConsole, Lt.EndPerformanceCounter = Lt._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), Lt.StartPerformanceCounter = Lt._StartMarkNative, Lt.EndPerformanceCounter = Lt._EndMarkNative) : (Lt.StartPerformanceCounter = Lt._StartUserMark, Lt.EndPerformanceCounter = Lt._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(tt, pt) {}
      static _EndPerformanceCounterDisabled(tt, pt) {}
      static _StartUserMark(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!Lt._Performance) {
          if (!(0, At.l)()) return;
          Lt._Performance = window.performance
        }
        pt && Lt._Performance.mark && Lt._Performance.mark(tt + "-Begin")
      }
      static _EndUserMark(tt) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && Lt._Performance.mark && (Lt._Performance.mark(tt + "-End"), Lt._Performance.measure(tt, tt + "-Begin", tt + "-End"))
      }
      static _StartPerformanceConsole(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        pt && (Lt._StartUserMark(tt, pt), console.time && console.time(tt))
      }
      static _EndPerformanceConsole(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        pt && (Lt._EndUserMark(tt, pt), console.timeEnd(tt))
      }
      static _StartMarkNative(tt) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (Lt._NativePerformanceCounterHandles.has(tt)) Lt.Warn(`Performance counter with name ${tt} is already started.`);
          else {
            const pt = _native.startPerformanceCounter(tt);
            Lt._NativePerformanceCounterHandles.set(tt, pt)
          }
      }
      static _EndMarkNative(tt) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const pt = Lt._NativePerformanceCounterHandles.get(tt);
          pt ? (_native.endPerformanceCounter(pt), Lt._NativePerformanceCounterHandles.delete(tt)) : Lt.Warn(`Performance counter with name ${tt} was not started.`)
        }
      }
      static get Now() {
        return Gt.b.Now
      }
      static GetClassName(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = null;
        if (!pt && tt.getClassName) ht = tt.getClassName();
        else {
          if (tt instanceof Object) {
            ht = (pt ? tt : Object.getPrototypeOf(tt)).constructor.__bjsclassName__
          }
          ht || (ht = typeof tt)
        }
        return ht
      }
      static First(tt, pt) {
        for (const ht of tt)
          if (pt(ht)) return ht;
        return null
      }
      static getFullClassName(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = null,
          Lt = null;
        if (!pt && tt.getClassName) ht = tt.getClassName();
        else {
          if (tt instanceof Object) {
            const Rt = pt ? tt : Object.getPrototypeOf(tt);
            ht = Rt.constructor.__bjsclassName__, Lt = Rt.constructor.__bjsmoduleName__
          }
          ht || (ht = typeof tt)
        }
        return ht ? (null != Lt ? Lt + "." : "") + ht : null
      }
      static async DelayAsync(tt) {
        await new Promise((pt => {
          setTimeout((() => {
            pt()
          }), tt)
        }))
      }
      static IsSafari() {
        return !!(0, At.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function qt(tt, pt) {
      return ht => {
        ht.__bjsclassName__ = tt, ht.__bjsmoduleName__ = null != pt ? pt : null
      }
    }
    Lt = it, it.AssetBaseUrl = "", it.UseCustomRequestHeaders = !1, it.CustomRequestHeaders = kt.b.CustomRequestHeaders, it.GetDOMTextContent = At.e, it._DefaultCdnUrl = "https://cdn.babylonjs.com", it._CdnVersion = "9.28.0", it._DefaultAssetsUrl = "https://assets.babylonjs.com/core", it.LoadScript = "undefined" === typeof _native ? Lt._LoadScriptWeb : Lt._LoadScriptNative, it.GetAbsoluteUrl = "object" === typeof document ? tt => {
      const pt = document.createElement("a");
      return pt.href = tt, pt.href
    } : "function" === typeof URL && "object" === typeof location ? tt => new URL(tt, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, it.NoneLogLevel = bt.c.NoneLogLevel, it.MessageLogLevel = bt.c.MessageLogLevel, it.WarningLogLevel = bt.c.WarningLogLevel, it.ErrorLogLevel = bt.c.ErrorLogLevel, it.AllLogLevel = bt.c.AllLogLevel, it.IsWindowObjectExist = At.l, it.PerformanceNoneLogLevel = 0, it.PerformanceUserMarkLogLevel = 1, it.PerformanceConsoleLogLevel = 2, it._NativePerformanceCounterHandles = new Map, it.StartPerformanceCounter = Lt._StartPerformanceCounterDisabled, it.EndPerformanceCounter = Lt._EndPerformanceCounterDisabled;
    class ot {
      constructor(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = tt, this.index = Lt - 1, this._done = !1, this._fn = pt, this._successCallback = ht
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(tt, pt, ht) {
        const Lt = new ot(tt, pt, ht, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return Lt.executeNext(), Lt
      }
      static SyncAsyncForLoop(tt, pt, ht, Lt, Rt) {
        let At = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return ot.Run(Math.ceil(tt / pt), (Lt => {
          Rt && Rt() ? Lt.breakLoop() : setTimeout((() => {
            for (let At = 0; At < pt; ++At) {
              const bt = Lt.index * pt + At;
              if (bt >= tt) break;
              if (ht(bt), Rt && Rt()) {
                Lt.breakLoop();
                break
              }
            }
            Lt.executeNext()
          }), At)
        }), Lt)
      }
    }
    let It = !1;

    function Qt() {
      It || (It = !0, it.Mix = Kt.n, it.IsExponentOfTwo = Kt.j, mt.d.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);