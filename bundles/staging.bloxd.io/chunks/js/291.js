export const id = 291;
export const ids = [291];
export const modules = {
  41917: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(40187),
      qt = bt(38591);
    class Kt {
      static Instantiate(tt) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[tt]) return this.RegisteredExternalClasses[tt];
        const jt = (0, qt.c)(tt);
        if (jt) return jt;
        dt.d.Warn(tt + " not found, you may have missed an import.");
        const bt = tt.split(".");
        let Kt = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let dt = 0, qt = bt.length; dt < qt; dt++) Kt = Kt[bt[dt]];
        return "function" !== typeof Kt ? null : Kt
      }
    }
    Kt.RegisteredExternalClasses = {}
  },
  41723: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(41688);
    class qt {
      static get Now() {
        return (0, dt.k)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  41754: (tt, jt, bt) => {
    function dt(tt) {
      let jt = 1;
      do {
        jt *= 2
      } while (jt < tt);
      return jt === tt
    }

    function qt(tt, jt, bt) {
      return tt * (1 - bt) + jt * bt
    }

    function Kt(tt) {
      const jt = Wt(tt),
        bt = Dt(tt);
      return jt - tt > tt - bt ? bt : jt
    }

    function Wt(tt) {
      return tt--, tt |= tt >> 1, tt |= tt >> 2, tt |= tt >> 4, tt |= tt >> 8, tt |= tt >> 16, ++tt
    }

    function Dt(tt) {
      return tt |= tt >> 1, tt |= tt >> 2, tt |= tt >> 4, tt |= tt >> 8, (tt |= tt >> 16) - (tt >> 1)
    }

    function Qt(tt, jt) {
      let bt;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          bt = Dt(tt);
          break;
        case 2:
          bt = Kt(tt);
          break;
        default:
          bt = Wt(tt)
      }
      return Math.min(bt, jt)
    }
    bt.d(jt, {
      b: () => Dt,
      e: () => Qt,
      i: () => dt,
      m: () => qt,
      p: () => Kt
    })
  },
  41912: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Rt,
      c: () => lt,
      e: () => rt,
      g: () => it
    });
    var dt, qt = bt(38578),
      Kt = bt(41688),
      Wt = bt(40187),
      Dt = bt(40185),
      Qt = bt(41723),
      Ct = bt(41707),
      Jt = bt(41849),
      Vt = bt(38570),
      pt = bt(41846),
      It = bt(41713),
      Tt = bt(41917),
      nt = bt(39409),
      ot = bt(41754);
    class rt {
      static get BaseUrl() {
        return pt.g.BaseUrl
      }
      static set BaseUrl(tt) {
        pt.g.BaseUrl = tt
      }
      static get CleanUrl() {
        return pt.g.CleanUrl
      }
      static set CleanUrl(tt) {
        pt.g.CleanUrl = tt
      }
      static IsAbsoluteUrl(tt) {
        return 0 === tt.indexOf("//") || -1 !== tt.indexOf("://") && (-1 !== tt.indexOf(".") && (-1 !== tt.indexOf("/") && (!(tt.indexOf(":") > tt.indexOf("/")) && (tt.indexOf("://") < tt.indexOf(".") || (0 === tt.indexOf("data:") || 0 === tt.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(tt) {
        pt.g.ScriptBaseUrl = tt
      }
      static get ScriptBaseUrl() {
        return pt.g.ScriptBaseUrl
      }
      static set CDNBaseUrl(tt) {
        dt.ScriptBaseUrl = tt, dt.AssetBaseUrl = tt
      }
      static set ScriptPreprocessUrl(tt) {
        pt.g.ScriptPreprocessUrl = tt
      }
      static get ScriptPreprocessUrl() {
        return pt.g.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return pt.g.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(tt) {
        pt.g.DefaultRetryStrategy = tt
      }
      static get CorsBehavior() {
        return pt.g.CorsBehavior
      }
      static set CorsBehavior(tt) {
        pt.g.CorsBehavior = tt
      }
      static get UseFallbackTexture() {
        return Vt.d.UseFallbackTexture
      }
      static set UseFallbackTexture(tt) {
        Vt.d.UseFallbackTexture = tt
      }
      static get RegisteredExternalClasses() {
        return Tt.d.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(tt) {
        Tt.d.RegisteredExternalClasses = tt
      }
      static get fallbackTexture() {
        return Vt.d.FallbackTexture
      }
      static set fallbackTexture(tt) {
        Vt.d.FallbackTexture = tt
      }
      static FetchToRef(tt, jt, bt, dt, qt, Kt) {
        const Wt = 4 * ((Math.abs(tt) * bt % bt | 0) + (Math.abs(jt) * dt % dt | 0) * bt);
        Kt.r = qt[Wt] / 255, Kt.g = qt[Wt + 1] / 255, Kt.b = qt[Wt + 2] / 255, Kt.a = qt[Wt + 3] / 255
      }
      static Mix(tt, jt, bt) {
        return 0
      }
      static Instantiate(tt) {
        return Tt.d.Instantiate(tt)
      }
      static SetImmediate(tt) {
        It.e.SetImmediate(tt)
      }
      static IsExponentOfTwo(tt) {
        return !0
      }
      static FloatRound(tt) {
        return Math.fround(tt)
      }
      static GetFilename(tt) {
        const jt = tt.lastIndexOf("/");
        return jt < 0 ? tt : tt.substring(jt + 1)
      }
      static GetFolderPath(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const bt = tt.lastIndexOf("/");
        return bt < 0 ? jt ? tt : "" : tt.substring(0, bt + 1)
      }
      static ToDegrees(tt) {
        return 180 * tt / Math.PI
      }
      static ToRadians(tt) {
        return tt * Math.PI / 180
      }
      static SmoothAngleChange(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const dt = this.ToRadians(tt),
          qt = this.ToRadians(jt);
        return this.ToDegrees(Math.atan2((1 - bt) * Math.sin(qt) + bt * Math.sin(dt), (1 - bt) * Math.cos(qt) + bt * Math.cos(dt)))
      }
      static MakeArray(tt, jt) {
        return !0 === jt || void 0 !== tt && null != tt ? Array.isArray(tt) ? tt : [tt] : null
      }
      static GetPointerPrefix(tt) {
        return (0, Kt.k)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(tt, jt) {
        (0, pt.A)(tt, jt)
      }
      static SetReferrerPolicyBehavior(tt, jt) {
        jt.referrerPolicy = tt
      }
      static get PreprocessUrl() {
        return pt.g.PreprocessUrl
      }
      static set PreprocessUrl(tt) {
        pt.g.PreprocessUrl = tt
      }
      static LoadImage(tt, jt, bt, dt, qt, Kt) {
        return (0, pt.q)(tt, jt, bt, dt, qt, Kt)
      }
      static LoadFile(tt, jt, bt, dt, qt, Kt) {
        return (0, pt.p)(tt, jt, bt, dt, qt, Kt)
      }
      static async LoadFileAsync(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((bt, dt) => {
          (0, pt.p)(tt, (tt => {
            bt(tt)
          }), void 0, void 0, jt, ((tt, jt) => {
            dt(jt)
          }))
        }))
      }
      static GetAssetUrl(tt) {
        if (!tt) return "";
        if (dt.AssetBaseUrl && tt.startsWith(dt._DefaultAssetsUrl)) {
          const jt = dt.AssetBaseUrl.endsWith("/") ? dt.AssetBaseUrl.slice(0, -1) : dt.AssetBaseUrl;
          return tt.replace(dt._DefaultAssetsUrl, jt)
        }
        return tt
      }
      static GetBabylonScriptURL(tt, jt) {
        if (!tt) return "";
        if (tt.startsWith(dt._DefaultCdnUrl))
          if (dt.ScriptBaseUrl) {
            const jt = dt.ScriptBaseUrl.endsWith("/") ? dt.ScriptBaseUrl.slice(0, -1) : dt.ScriptBaseUrl;
            tt = tt.replace(dt._DefaultCdnUrl, jt)
          } else if (dt._CdnVersion) {
          const jt = `${dt._DefaultCdnUrl}/v${dt._CdnVersion}`;
          tt.startsWith(jt) || (tt = tt.replace(dt._DefaultCdnUrl, jt))
        }
        return tt = dt.ScriptPreprocessUrl(tt), jt && !dt.IsAbsoluteUrl(tt) && (tt = dt.GetAbsoluteUrl(tt)), tt
      }
      static LoadBabylonScript(tt, jt, bt, qt) {
        tt = dt.GetBabylonScriptURL(tt), dt.LoadScript(tt, jt, bt)
      }
      static async LoadBabylonScriptAsync(tt) {
        return tt = dt.GetBabylonScriptURL(tt), await dt.LoadScriptAsync(tt)
      }
      static _LoadScriptNative(tt, jt, bt, qt) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const tt = "Loading a script as an ES module is not supported in Babylon Native";
            return void bt?.(tt, new Error(tt))
          }
          dt.LoadFile(tt, (tt => {
            try {
              Function(tt).apply(null), jt && jt()
            } catch (dt) {
              bt && bt("LoadScript Error", dt)
            }
          }), void 0, void 0, !1, ((tt, jt) => {
            bt && bt("LoadScript Error", jt)
          }))
        }
      }
      static _LoadScriptWeb(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(tt), jt && jt()
          } catch (Qt) {
            bt?.(`Unable to load script '${tt}' in worker`, Qt)
          }
          return
        }
        if (!(0, Kt.k)()) return void bt?.(`Cannot load script '${tt}' outside of a window or a worker`);
        const Wt = document.getElementsByTagName("head")[0],
          Dt = document.createElement("script");
        qt ? (Dt.setAttribute("type", "module"), Dt.innerText = tt) : (Dt.setAttribute("type", "text/javascript"), Dt.setAttribute("src", tt)), dt && (Dt.id = dt), Dt.onload = () => {
          jt && jt()
        }, Dt.onerror = jt => {
          bt && bt(`Unable to load script '${tt}'`, jt)
        }, Wt.appendChild(Dt)
      }
      static async LoadScriptAsync(tt, jt) {
        return await new Promise(((bt, dt) => {
          this.LoadScript(tt, (() => {
            bt()
          }), ((tt, jt) => {
            dt(jt || new Error(tt))
          }), jt)
        }))
      }
      static ReadFileAsDataURL(tt, jt, bt) {
        const dt = new FileReader,
          Kt = {
            onCompleteObservable: new qt.d,
            abort: () => dt.abort()
          };
        return dt.onloadend = () => {
          Kt.onCompleteObservable.notifyObservers(Kt)
        }, dt.onload = tt => {
          jt(tt.target.result)
        }, dt.onprogress = bt, dt.readAsDataURL(tt), Kt
      }
      static ReadFile(tt, jt, bt, dt, qt) {
        return (0, pt.r)(tt, jt, bt, dt, qt)
      }
      static FileAsURL(tt) {
        const jt = new Blob([tt]);
        return window.URL.createObjectURL(jt)
      }
      static Format(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return tt.toFixed(jt)
      }
      static DeepCopy(tt, jt, bt, dt) {
        Dt.d.DeepCopy(tt, jt, bt, dt)
      }
      static IsEmpty(tt) {
        for (const jt in tt)
          if (Object.prototype.hasOwnProperty.call(tt, jt)) return !1;
        return !0
      }
      static RegisterTopRootEvents(tt, jt) {
        for (let dt = 0; dt < jt.length; dt++) {
          const qt = jt[dt];
          tt.addEventListener(qt.name, qt.handler, !1);
          try {
            window.parent && window.parent.addEventListener(qt.name, qt.handler, !1)
          } catch (bt) {}
        }
      }
      static UnregisterTopRootEvents(tt, jt) {
        for (let dt = 0; dt < jt.length; dt++) {
          const qt = jt[dt];
          tt.removeEventListener(qt.name, qt.handler);
          try {
            tt.parent && tt.parent.removeEventListener(qt.name, qt.handler)
          } catch (bt) {}
        }
      }
      static async DumpFramebuffer(tt, jt, bt, dt) {
        throw (0, Ct.m)("DumpTools")
      }
      static DumpData(tt, jt, bt, dt) {
        throw (0, Ct.m)("DumpTools")
      }
      static async DumpDataAsync(tt, jt, bt) {
        throw (0, Ct.m)("DumpTools")
      }
      static _IsOffScreenCanvas(tt) {
        return void 0 !== tt.convertToBlob
      }
      static ToBlob(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          qt = arguments.length > 3 ? arguments[3] : void 0;
        dt._IsOffScreenCanvas(tt) || tt.toBlob || (tt.toBlob = function(tt, jt, bt) {
          setTimeout((() => {
            const dt = atob(this.toDataURL(jt, bt).split(",")[1]),
              qt = dt.length,
              Kt = new Uint8Array(qt);
            for (let tt = 0; tt < qt; tt++) Kt[tt] = dt.charCodeAt(tt);
            tt(new Blob([Kt]))
          }))
        }), dt._IsOffScreenCanvas(tt) ? tt.convertToBlob({
          type: bt,
          quality: qt
        }).then((tt => jt(tt))) : tt.toBlob((function(tt) {
          jt(tt)
        }), bt, qt)
      }
      static DownloadBlob(tt, jt) {
        if ("download" in document.createElement("a")) {
          if (!jt) {
            const tt = new Date;
            jt = "screenshot_" + ((tt.getFullYear() + "-" + (tt.getMonth() + 1)).slice(2) + "-" + tt.getDate() + "_" + tt.getHours() + "-" + ("0" + tt.getMinutes()).slice(-2)) + ".png"
          }
          dt.Download(tt, jt)
        } else if (tt && "undefined" !== typeof URL) {
          const jt = URL.createObjectURL(tt),
            bt = window.open("");
          if (!bt) return;
          const dt = bt.document.createElement("img");
          dt.onload = function() {
            URL.revokeObjectURL(jt)
          }, dt.src = jt, bt.document.body.appendChild(dt)
        }
      }
      static EncodeScreenshotCanvasData(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          qt = arguments.length > 3 ? arguments[3] : void 0,
          Kt = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof qt && jt) {
          if (jt) {
            if (dt._IsOffScreenCanvas(tt)) return void tt.convertToBlob({
              type: bt,
              quality: Kt
            }).then((tt => {
              const bt = new FileReader;
              bt.readAsDataURL(tt), bt.onloadend = () => {
                const tt = bt.result;
                jt(tt)
              }
            }));
            const qt = tt.toDataURL(bt, Kt);
            jt(qt)
          }
        } else this.ToBlob(tt, (function(tt) {
          tt && dt.DownloadBlob(tt, qt), jt && jt("")
        }), bt, Kt)
      }
      static Download(tt, jt) {
        if ("undefined" === typeof URL) return;
        const bt = window.URL.createObjectURL(tt),
          dt = document.createElement("a");
        document.body.appendChild(dt), dt.style.display = "none", dt.href = bt, dt.download = jt, dt.addEventListener("click", (() => {
          dt.parentElement && dt.parentElement.removeChild(dt)
        })), dt.click(), window.URL.revokeObjectURL(bt)
      }
      static BackCompatCameraNoPreventDefault(tt) {
        return "boolean" === typeof tt[0] ? tt[0] : "boolean" === typeof tt[1] && tt[1]
      }
      static CreateScreenshot(tt, jt, bt, dt) {
        throw (0, Ct.m)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(tt, jt, bt) {
        throw (0, Ct.m)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(tt, jt, bt, dt) {
        throw (0, Ct.m)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(tt, jt, bt) {
        throw (0, Ct.m)("ScreenshotTools")
      }
      static RandomId() {
        return (0, nt.d)()
      }
      static IsBase64(tt) {
        return (0, pt.l)(tt)
      }
      static DecodeBase64(tt) {
        return (0, pt.e)(tt)
      }
      static get errorsCount() {
        return Wt.d.errorsCount
      }
      static Log(tt) {
        Wt.d.Log(tt)
      }
      static Warn(tt) {
        Wt.d.Warn(tt)
      }
      static Error(tt) {
        Wt.d.Error(tt)
      }
      static get LogCache() {
        return Wt.d.LogCache
      }
      static ClearLogCache() {
        Wt.d.ClearLogCache()
      }
      static set LogLevels(tt) {
        Wt.d.LogLevels = tt
      }
      static set PerformanceLogLevel(tt) {
        (tt & dt.PerformanceUserMarkLogLevel) !== dt.PerformanceUserMarkLogLevel ? (tt & dt.PerformanceConsoleLogLevel) !== dt.PerformanceConsoleLogLevel ? (dt.StartPerformanceCounter = dt._StartPerformanceCounterDisabled, dt.EndPerformanceCounter = dt._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), dt.StartPerformanceCounter = dt._StartMarkNative, dt.EndPerformanceCounter = dt._EndMarkNative) : (dt.StartPerformanceCounter = dt._StartPerformanceConsole, dt.EndPerformanceCounter = dt._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), dt.StartPerformanceCounter = dt._StartMarkNative, dt.EndPerformanceCounter = dt._EndMarkNative) : (dt.StartPerformanceCounter = dt._StartUserMark, dt.EndPerformanceCounter = dt._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(tt, jt) {}
      static _EndPerformanceCounterDisabled(tt, jt) {}
      static _StartUserMark(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!dt._Performance) {
          if (!(0, Kt.k)()) return;
          dt._Performance = window.performance
        }
        jt && dt._Performance.mark && dt._Performance.mark(tt + "-Begin")
      }
      static _EndUserMark(tt) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && dt._Performance.mark && (dt._Performance.mark(tt + "-End"), dt._Performance.measure(tt, tt + "-Begin", tt + "-End"))
      }
      static _StartPerformanceConsole(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        jt && (dt._StartUserMark(tt, jt), console.time && console.time(tt))
      }
      static _EndPerformanceConsole(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        jt && (dt._EndUserMark(tt, jt), console.timeEnd(tt))
      }
      static _StartMarkNative(tt) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (dt._NativePerformanceCounterHandles.has(tt)) dt.Warn(`Performance counter with name ${tt} is already started.`);
          else {
            const jt = _native.startPerformanceCounter(tt);
            dt._NativePerformanceCounterHandles.set(tt, jt)
          }
      }
      static _EndMarkNative(tt) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const jt = dt._NativePerformanceCounterHandles.get(tt);
          jt ? (_native.endPerformanceCounter(jt), dt._NativePerformanceCounterHandles.delete(tt)) : dt.Warn(`Performance counter with name ${tt} was not started.`)
        }
      }
      static get Now() {
        return Qt.d.Now
      }
      static GetClassName(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = null;
        if (!jt && tt.getClassName) bt = tt.getClassName();
        else {
          if (tt instanceof Object) {
            bt = (jt ? tt : Object.getPrototypeOf(tt)).constructor.__bjsclassName__
          }
          bt || (bt = typeof tt)
        }
        return bt
      }
      static First(tt, jt) {
        for (const bt of tt)
          if (jt(bt)) return bt;
        return null
      }
      static getFullClassName(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = null,
          dt = null;
        if (!jt && tt.getClassName) bt = tt.getClassName();
        else {
          if (tt instanceof Object) {
            const qt = jt ? tt : Object.getPrototypeOf(tt);
            bt = qt.constructor.__bjsclassName__, dt = qt.constructor.__bjsmoduleName__
          }
          bt || (bt = typeof tt)
        }
        return bt ? (null != dt ? dt + "." : "") + bt : null
      }
      static async DelayAsync(tt) {
        await new Promise((jt => {
          setTimeout((() => {
            jt()
          }), tt)
        }))
      }
      static IsSafari() {
        return !!(0, Kt.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function it(tt, jt) {
      return bt => {
        bt.__bjsclassName__ = tt, bt.__bjsmoduleName__ = null != jt ? jt : null
      }
    }
    dt = rt, rt.AssetBaseUrl = "", rt.UseCustomRequestHeaders = !1, rt.CustomRequestHeaders = Jt.b.CustomRequestHeaders, rt.GetDOMTextContent = Kt.e, rt._DefaultCdnUrl = "https://cdn.babylonjs.com", rt._CdnVersion = "9.28.0", rt._DefaultAssetsUrl = "https://assets.babylonjs.com/core", rt.LoadScript = "undefined" === typeof _native ? dt._LoadScriptWeb : dt._LoadScriptNative, rt.GetAbsoluteUrl = "object" === typeof document ? tt => {
      const jt = document.createElement("a");
      return jt.href = tt, jt.href
    } : "function" === typeof URL && "object" === typeof location ? tt => new URL(tt, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, rt.NoneLogLevel = Wt.d.NoneLogLevel, rt.MessageLogLevel = Wt.d.MessageLogLevel, rt.WarningLogLevel = Wt.d.WarningLogLevel, rt.ErrorLogLevel = Wt.d.ErrorLogLevel, rt.AllLogLevel = Wt.d.AllLogLevel, rt.IsWindowObjectExist = Kt.k, rt.PerformanceNoneLogLevel = 0, rt.PerformanceUserMarkLogLevel = 1, rt.PerformanceConsoleLogLevel = 2, rt._NativePerformanceCounterHandles = new Map, rt.StartPerformanceCounter = dt._StartPerformanceCounterDisabled, rt.EndPerformanceCounter = dt._EndPerformanceCounterDisabled;
    class Rt {
      constructor(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = tt, this.index = dt - 1, this._done = !1, this._fn = jt, this._successCallback = bt
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(tt, jt, bt) {
        const dt = new Rt(tt, jt, bt, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return dt.executeNext(), dt
      }
      static SyncAsyncForLoop(tt, jt, bt, dt, qt) {
        let Kt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return Rt.Run(Math.ceil(tt / jt), (dt => {
          qt && qt() ? dt.breakLoop() : setTimeout((() => {
            for (let Kt = 0; Kt < jt; ++Kt) {
              const Wt = dt.index * jt + Kt;
              if (Wt >= tt) break;
              if (bt(Wt), qt && qt()) {
                dt.breakLoop();
                break
              }
            }
            dt.executeNext()
          }), Kt)
        }), dt)
      }
    }
    let zt = !1;

    function lt() {
      zt || (zt = !0, rt.Mix = ot.m, rt.IsExponentOfTwo = ot.i, Vt.d.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);