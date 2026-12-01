export const id = 297;
export const ids = [297];
export const modules = {
  42861: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx
    });
    var rx = Ox(41066),
      Kx = Ox(39478);
    class hx {
      static Instantiate(xx) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[xx]) return this.RegisteredExternalClasses[xx];
        const Hx = (0, Kx.d)(xx);
        if (Hx) return Hx;
        rx.d.Warn(xx + " not found, you may have missed an import.");
        const Ox = xx.split(".");
        let hx = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let rx = 0, Kx = Ox.length; rx < Kx; rx++) hx = hx[Ox[rx]];
        return "function" !== typeof hx ? null : hx
      }
    }
    hx.RegisteredExternalClasses = {}
  },
  42624: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx
    });
    var rx = Ox(42579);
    class Kx {
      static get Now() {
        return (0, rx.g)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  42651: (xx, Hx, Ox) => {
    function rx(xx) {
      let Hx = 1;
      do {
        Hx *= 2
      } while (Hx < xx);
      return Hx === xx
    }

    function Kx(xx, Hx, Ox) {
      return xx * (1 - Ox) + Hx * Ox
    }

    function hx(xx) {
      const Hx = cx(xx),
        Ox = Jx(xx);
      return Hx - xx > xx - Ox ? Ox : Hx
    }

    function cx(xx) {
      return xx--, xx |= xx >> 1, xx |= xx >> 2, xx |= xx >> 4, xx |= xx >> 8, xx |= xx >> 16, ++xx
    }

    function Jx(xx) {
      return xx |= xx >> 1, xx |= xx >> 2, xx |= xx >> 4, xx |= xx >> 8, (xx |= xx >> 16) - (xx >> 1)
    }

    function tx(xx, Hx) {
      let Ox;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          Ox = Jx(xx);
          break;
        case 2:
          Ox = hx(xx);
          break;
        default:
          Ox = cx(xx)
      }
      return Math.min(Ox, Hx)
    }
    Ox.d(Hx, {
      d: () => Jx,
      e: () => tx,
      g: () => rx,
      k: () => Kx,
      l: () => hx
    })
  },
  42853: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Tx,
      g: () => Px,
      h: () => Ax,
      j: () => fx
    });
    var rx, Kx = Ox(39463),
      hx = Ox(42579),
      cx = Ox(41066),
      Jx = Ox(41062),
      tx = Ox(42624),
      Sx = Ox(42595),
      Dx = Ox(42788),
      ox = Ox(39456),
      ix = Ox(42780),
      Xx = Ox(42610),
      Ix = Ox(42861),
      jx = Ox(40270),
      Nx = Ox(42651);
    class Ax {
      static get BaseUrl() {
        return ix.f.BaseUrl
      }
      static set BaseUrl(xx) {
        ix.f.BaseUrl = xx
      }
      static get CleanUrl() {
        return ix.f.CleanUrl
      }
      static set CleanUrl(xx) {
        ix.f.CleanUrl = xx
      }
      static IsAbsoluteUrl(xx) {
        return 0 === xx.indexOf("//") || -1 !== xx.indexOf("://") && (-1 !== xx.indexOf(".") && (-1 !== xx.indexOf("/") && (!(xx.indexOf(":") > xx.indexOf("/")) && (xx.indexOf("://") < xx.indexOf(".") || (0 === xx.indexOf("data:") || 0 === xx.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(xx) {
        ix.f.ScriptBaseUrl = xx
      }
      static get ScriptBaseUrl() {
        return ix.f.ScriptBaseUrl
      }
      static set CDNBaseUrl(xx) {
        rx.ScriptBaseUrl = xx, rx.AssetBaseUrl = xx
      }
      static set ScriptPreprocessUrl(xx) {
        ix.f.ScriptPreprocessUrl = xx
      }
      static get ScriptPreprocessUrl() {
        return ix.f.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return ix.f.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(xx) {
        ix.f.DefaultRetryStrategy = xx
      }
      static get CorsBehavior() {
        return ix.f.CorsBehavior
      }
      static set CorsBehavior(xx) {
        ix.f.CorsBehavior = xx
      }
      static get UseFallbackTexture() {
        return ox.c.UseFallbackTexture
      }
      static set UseFallbackTexture(xx) {
        ox.c.UseFallbackTexture = xx
      }
      static get RegisteredExternalClasses() {
        return Ix.e.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(xx) {
        Ix.e.RegisteredExternalClasses = xx
      }
      static get fallbackTexture() {
        return ox.c.FallbackTexture
      }
      static set fallbackTexture(xx) {
        ox.c.FallbackTexture = xx
      }
      static FetchToRef(xx, Hx, Ox, rx, Kx, hx) {
        const cx = 4 * ((Math.abs(xx) * Ox % Ox | 0) + (Math.abs(Hx) * rx % rx | 0) * Ox);
        hx.r = Kx[cx] / 255, hx.g = Kx[cx + 1] / 255, hx.b = Kx[cx + 2] / 255, hx.a = Kx[cx + 3] / 255
      }
      static Mix(xx, Hx, Ox) {
        return 0
      }
      static Instantiate(xx) {
        return Ix.e.Instantiate(xx)
      }
      static SetImmediate(xx) {
        Xx.c.SetImmediate(xx)
      }
      static IsExponentOfTwo(xx) {
        return !0
      }
      static FloatRound(xx) {
        return Math.fround(xx)
      }
      static GetFilename(xx) {
        const Hx = xx.lastIndexOf("/");
        return Hx < 0 ? xx : xx.substring(Hx + 1)
      }
      static GetFolderPath(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Ox = xx.lastIndexOf("/");
        return Ox < 0 ? Hx ? xx : "" : xx.substring(0, Ox + 1)
      }
      static ToDegrees(xx) {
        return 180 * xx / Math.PI
      }
      static ToRadians(xx) {
        return xx * Math.PI / 180
      }
      static SmoothAngleChange(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const rx = this.ToRadians(xx),
          Kx = this.ToRadians(Hx);
        return this.ToDegrees(Math.atan2((1 - Ox) * Math.sin(Kx) + Ox * Math.sin(rx), (1 - Ox) * Math.cos(Kx) + Ox * Math.cos(rx)))
      }
      static MakeArray(xx, Hx) {
        return !0 === Hx || void 0 !== xx && null != xx ? Array.isArray(xx) ? xx : [xx] : null
      }
      static GetPointerPrefix(xx) {
        return (0, hx.g)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(xx, Hx) {
        (0, ix.A)(xx, Hx)
      }
      static SetReferrerPolicyBehavior(xx, Hx) {
        Hx.referrerPolicy = xx
      }
      static get PreprocessUrl() {
        return ix.f.PreprocessUrl
      }
      static set PreprocessUrl(xx) {
        ix.f.PreprocessUrl = xx
      }
      static LoadImage(xx, Hx, Ox, rx, Kx, hx) {
        return (0, ix.p)(xx, Hx, Ox, rx, Kx, hx)
      }
      static LoadFile(xx, Hx, Ox, rx, Kx, hx) {
        return (0, ix.m)(xx, Hx, Ox, rx, Kx, hx)
      }
      static async LoadFileAsync(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((Ox, rx) => {
          (0, ix.m)(xx, (xx => {
            Ox(xx)
          }), void 0, void 0, Hx, ((xx, Hx) => {
            rx(Hx)
          }))
        }))
      }
      static GetAssetUrl(xx) {
        if (!xx) return "";
        if (rx.AssetBaseUrl && xx.startsWith(rx._DefaultAssetsUrl)) {
          const Hx = rx.AssetBaseUrl.endsWith("/") ? rx.AssetBaseUrl.slice(0, -1) : rx.AssetBaseUrl;
          return xx.replace(rx._DefaultAssetsUrl, Hx)
        }
        return xx
      }
      static GetBabylonScriptURL(xx, Hx) {
        if (!xx) return "";
        if (xx.startsWith(rx._DefaultCdnUrl))
          if (rx.ScriptBaseUrl) {
            const Hx = rx.ScriptBaseUrl.endsWith("/") ? rx.ScriptBaseUrl.slice(0, -1) : rx.ScriptBaseUrl;
            xx = xx.replace(rx._DefaultCdnUrl, Hx)
          } else if (rx._CdnVersion) {
          const Hx = `${rx._DefaultCdnUrl}/v${rx._CdnVersion}`;
          xx.startsWith(Hx) || (xx = xx.replace(rx._DefaultCdnUrl, Hx))
        }
        return xx = rx.ScriptPreprocessUrl(xx), Hx && !rx.IsAbsoluteUrl(xx) && (xx = rx.GetAbsoluteUrl(xx)), xx
      }
      static LoadBabylonScript(xx, Hx, Ox, Kx) {
        xx = rx.GetBabylonScriptURL(xx), rx.LoadScript(xx, Hx, Ox)
      }
      static async LoadBabylonScriptAsync(xx) {
        return xx = rx.GetBabylonScriptURL(xx), await rx.LoadScriptAsync(xx)
      }
      static _LoadScriptNative(xx, Hx, Ox, Kx) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const xx = "Loading a script as an ES module is not supported in Babylon Native";
            return void Ox?.(xx, new Error(xx))
          }
          rx.LoadFile(xx, (xx => {
            try {
              Function(xx).apply(null), Hx && Hx()
            } catch (rx) {
              Ox && Ox("LoadScript Error", rx)
            }
          }), void 0, void 0, !1, ((xx, Hx) => {
            Ox && Ox("LoadScript Error", Hx)
          }))
        }
      }
      static _LoadScriptWeb(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(xx), Hx && Hx()
          } catch (tx) {
            Ox?.(`Unable to load script '${xx}' in worker`, tx)
          }
          return
        }
        if (!(0, hx.g)()) return void Ox?.(`Cannot load script '${xx}' outside of a window or a worker`);
        const cx = document.getElementsByTagName("head")[0],
          Jx = document.createElement("script");
        Kx ? (Jx.setAttribute("type", "module"), Jx.innerText = xx) : (Jx.setAttribute("type", "text/javascript"), Jx.setAttribute("src", xx)), rx && (Jx.id = rx), Jx.onload = () => {
          Hx && Hx()
        }, Jx.onerror = Hx => {
          Ox && Ox(`Unable to load script '${xx}'`, Hx)
        }, cx.appendChild(Jx)
      }
      static async LoadScriptAsync(xx, Hx) {
        return await new Promise(((Ox, rx) => {
          this.LoadScript(xx, (() => {
            Ox()
          }), ((xx, Hx) => {
            rx(Hx || new Error(xx))
          }), Hx)
        }))
      }
      static ReadFileAsDataURL(xx, Hx, Ox) {
        const rx = new FileReader,
          hx = {
            onCompleteObservable: new Kx.c,
            abort: () => rx.abort()
          };
        return rx.onloadend = () => {
          hx.onCompleteObservable.notifyObservers(hx)
        }, rx.onload = xx => {
          Hx(xx.target.result)
        }, rx.onprogress = Ox, rx.readAsDataURL(xx), hx
      }
      static ReadFile(xx, Hx, Ox, rx, Kx) {
        return (0, ix.s)(xx, Hx, Ox, rx, Kx)
      }
      static FileAsURL(xx) {
        const Hx = new Blob([xx]);
        return window.URL.createObjectURL(Hx)
      }
      static Format(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return xx.toFixed(Hx)
      }
      static DeepCopy(xx, Hx, Ox, rx) {
        Jx.d.DeepCopy(xx, Hx, Ox, rx)
      }
      static IsEmpty(xx) {
        for (const Hx in xx)
          if (Object.prototype.hasOwnProperty.call(xx, Hx)) return !1;
        return !0
      }
      static RegisterTopRootEvents(xx, Hx) {
        for (let rx = 0; rx < Hx.length; rx++) {
          const Kx = Hx[rx];
          xx.addEventListener(Kx.name, Kx.handler, !1);
          try {
            window.parent && window.parent.addEventListener(Kx.name, Kx.handler, !1)
          } catch (Ox) {}
        }
      }
      static UnregisterTopRootEvents(xx, Hx) {
        for (let rx = 0; rx < Hx.length; rx++) {
          const Kx = Hx[rx];
          xx.removeEventListener(Kx.name, Kx.handler);
          try {
            xx.parent && xx.parent.removeEventListener(Kx.name, Kx.handler)
          } catch (Ox) {}
        }
      }
      static async DumpFramebuffer(xx, Hx, Ox, rx) {
        throw (0, Sx.k)("DumpTools")
      }
      static DumpData(xx, Hx, Ox, rx) {
        throw (0, Sx.k)("DumpTools")
      }
      static async DumpDataAsync(xx, Hx, Ox) {
        throw (0, Sx.k)("DumpTools")
      }
      static _IsOffScreenCanvas(xx) {
        return void 0 !== xx.convertToBlob
      }
      static ToBlob(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Kx = arguments.length > 3 ? arguments[3] : void 0;
        rx._IsOffScreenCanvas(xx) || xx.toBlob || (xx.toBlob = function(xx, Hx, Ox) {
          setTimeout((() => {
            const rx = atob(this.toDataURL(Hx, Ox).split(",")[1]),
              Kx = rx.length,
              hx = new Uint8Array(Kx);
            for (let xx = 0; xx < Kx; xx++) hx[xx] = rx.charCodeAt(xx);
            xx(new Blob([hx]))
          }))
        }), rx._IsOffScreenCanvas(xx) ? xx.convertToBlob({
          type: Ox,
          quality: Kx
        }).then((xx => Hx(xx))) : xx.toBlob((function(xx) {
          Hx(xx)
        }), Ox, Kx)
      }
      static DownloadBlob(xx, Hx) {
        if ("download" in document.createElement("a")) {
          if (!Hx) {
            const xx = new Date;
            Hx = "screenshot_" + ((xx.getFullYear() + "-" + (xx.getMonth() + 1)).slice(2) + "-" + xx.getDate() + "_" + xx.getHours() + "-" + ("0" + xx.getMinutes()).slice(-2)) + ".png"
          }
          rx.Download(xx, Hx)
        } else if (xx && "undefined" !== typeof URL) {
          const Hx = URL.createObjectURL(xx),
            Ox = window.open("");
          if (!Ox) return;
          const rx = Ox.document.createElement("img");
          rx.onload = function() {
            URL.revokeObjectURL(Hx)
          }, rx.src = Hx, Ox.document.body.appendChild(rx)
        }
      }
      static EncodeScreenshotCanvasData(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Kx = arguments.length > 3 ? arguments[3] : void 0,
          hx = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof Kx && Hx) {
          if (Hx) {
            if (rx._IsOffScreenCanvas(xx)) return void xx.convertToBlob({
              type: Ox,
              quality: hx
            }).then((xx => {
              const Ox = new FileReader;
              Ox.readAsDataURL(xx), Ox.onloadend = () => {
                const xx = Ox.result;
                Hx(xx)
              }
            }));
            const Kx = xx.toDataURL(Ox, hx);
            Hx(Kx)
          }
        } else this.ToBlob(xx, (function(xx) {
          xx && rx.DownloadBlob(xx, Kx), Hx && Hx("")
        }), Ox, hx)
      }
      static Download(xx, Hx) {
        if ("undefined" === typeof URL) return;
        const Ox = window.URL.createObjectURL(xx),
          rx = document.createElement("a");
        document.body.appendChild(rx), rx.style.display = "none", rx.href = Ox, rx.download = Hx, rx.addEventListener("click", (() => {
          rx.parentElement && rx.parentElement.removeChild(rx)
        })), rx.click(), window.URL.revokeObjectURL(Ox)
      }
      static BackCompatCameraNoPreventDefault(xx) {
        return "boolean" === typeof xx[0] ? xx[0] : "boolean" === typeof xx[1] && xx[1]
      }
      static CreateScreenshot(xx, Hx, Ox, rx) {
        throw (0, Sx.k)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(xx, Hx, Ox) {
        throw (0, Sx.k)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(xx, Hx, Ox, rx) {
        throw (0, Sx.k)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(xx, Hx, Ox) {
        throw (0, Sx.k)("ScreenshotTools")
      }
      static RandomId() {
        return (0, jx.d)()
      }
      static IsBase64(xx) {
        return (0, ix.l)(xx)
      }
      static DecodeBase64(xx) {
        return (0, ix.c)(xx)
      }
      static get errorsCount() {
        return cx.d.errorsCount
      }
      static Log(xx) {
        cx.d.Log(xx)
      }
      static Warn(xx) {
        cx.d.Warn(xx)
      }
      static Error(xx) {
        cx.d.Error(xx)
      }
      static get LogCache() {
        return cx.d.LogCache
      }
      static ClearLogCache() {
        cx.d.ClearLogCache()
      }
      static set LogLevels(xx) {
        cx.d.LogLevels = xx
      }
      static set PerformanceLogLevel(xx) {
        (xx & rx.PerformanceUserMarkLogLevel) !== rx.PerformanceUserMarkLogLevel ? (xx & rx.PerformanceConsoleLogLevel) !== rx.PerformanceConsoleLogLevel ? (rx.StartPerformanceCounter = rx._StartPerformanceCounterDisabled, rx.EndPerformanceCounter = rx._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), rx.StartPerformanceCounter = rx._StartMarkNative, rx.EndPerformanceCounter = rx._EndMarkNative) : (rx.StartPerformanceCounter = rx._StartPerformanceConsole, rx.EndPerformanceCounter = rx._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), rx.StartPerformanceCounter = rx._StartMarkNative, rx.EndPerformanceCounter = rx._EndMarkNative) : (rx.StartPerformanceCounter = rx._StartUserMark, rx.EndPerformanceCounter = rx._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(xx, Hx) {}
      static _EndPerformanceCounterDisabled(xx, Hx) {}
      static _StartUserMark(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!rx._Performance) {
          if (!(0, hx.g)()) return;
          rx._Performance = window.performance
        }
        Hx && rx._Performance.mark && rx._Performance.mark(xx + "-Begin")
      }
      static _EndUserMark(xx) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && rx._Performance.mark && (rx._Performance.mark(xx + "-End"), rx._Performance.measure(xx, xx + "-Begin", xx + "-End"))
      }
      static _StartPerformanceConsole(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Hx && (rx._StartUserMark(xx, Hx), console.time && console.time(xx))
      }
      static _EndPerformanceConsole(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Hx && (rx._EndUserMark(xx, Hx), console.timeEnd(xx))
      }
      static _StartMarkNative(xx) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (rx._NativePerformanceCounterHandles.has(xx)) rx.Warn(`Performance counter with name ${xx} is already started.`);
          else {
            const Hx = _native.startPerformanceCounter(xx);
            rx._NativePerformanceCounterHandles.set(xx, Hx)
          }
      }
      static _EndMarkNative(xx) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const Hx = rx._NativePerformanceCounterHandles.get(xx);
          Hx ? (_native.endPerformanceCounter(Hx), rx._NativePerformanceCounterHandles.delete(xx)) : rx.Warn(`Performance counter with name ${xx} was not started.`)
        }
      }
      static get Now() {
        return tx.e.Now
      }
      static GetClassName(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = null;
        if (!Hx && xx.getClassName) Ox = xx.getClassName();
        else {
          if (xx instanceof Object) {
            Ox = (Hx ? xx : Object.getPrototypeOf(xx)).constructor.__bjsclassName__
          }
          Ox || (Ox = typeof xx)
        }
        return Ox
      }
      static First(xx, Hx) {
        for (const Ox of xx)
          if (Hx(Ox)) return Ox;
        return null
      }
      static getFullClassName(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = null,
          rx = null;
        if (!Hx && xx.getClassName) Ox = xx.getClassName();
        else {
          if (xx instanceof Object) {
            const Kx = Hx ? xx : Object.getPrototypeOf(xx);
            Ox = Kx.constructor.__bjsclassName__, rx = Kx.constructor.__bjsmoduleName__
          }
          Ox || (Ox = typeof xx)
        }
        return Ox ? (null != rx ? rx + "." : "") + Ox : null
      }
      static async DelayAsync(xx) {
        await new Promise((Hx => {
          setTimeout((() => {
            Hx()
          }), xx)
        }))
      }
      static IsSafari() {
        return !!(0, hx.e)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function fx(xx, Hx) {
      return Ox => {
        Ox.__bjsclassName__ = xx, Ox.__bjsmoduleName__ = null != Hx ? Hx : null
      }
    }
    rx = Ax, Ax.AssetBaseUrl = "", Ax.UseCustomRequestHeaders = !1, Ax.CustomRequestHeaders = Dx.c.CustomRequestHeaders, Ax.GetDOMTextContent = hx.c, Ax._DefaultCdnUrl = "https://cdn.babylonjs.com", Ax._CdnVersion = "9.28.0", Ax._DefaultAssetsUrl = "https://assets.babylonjs.com/core", Ax.LoadScript = "undefined" === typeof _native ? rx._LoadScriptWeb : rx._LoadScriptNative, Ax.GetAbsoluteUrl = "object" === typeof document ? xx => {
      const Hx = document.createElement("a");
      return Hx.href = xx, Hx.href
    } : "function" === typeof URL && "object" === typeof location ? xx => new URL(xx, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, Ax.NoneLogLevel = cx.d.NoneLogLevel, Ax.MessageLogLevel = cx.d.MessageLogLevel, Ax.WarningLogLevel = cx.d.WarningLogLevel, Ax.ErrorLogLevel = cx.d.ErrorLogLevel, Ax.AllLogLevel = cx.d.AllLogLevel, Ax.IsWindowObjectExist = hx.g, Ax.PerformanceNoneLogLevel = 0, Ax.PerformanceUserMarkLogLevel = 1, Ax.PerformanceConsoleLogLevel = 2, Ax._NativePerformanceCounterHandles = new Map, Ax.StartPerformanceCounter = rx._StartPerformanceCounterDisabled, Ax.EndPerformanceCounter = rx._EndPerformanceCounterDisabled;
    class Tx {
      constructor(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = xx, this.index = rx - 1, this._done = !1, this._fn = Hx, this._successCallback = Ox
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(xx, Hx, Ox) {
        const rx = new Tx(xx, Hx, Ox, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return rx.executeNext(), rx
      }
      static SyncAsyncForLoop(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return Tx.Run(Math.ceil(xx / Hx), (rx => {
          Kx && Kx() ? rx.breakLoop() : setTimeout((() => {
            for (let hx = 0; hx < Hx; ++hx) {
              const cx = rx.index * Hx + hx;
              if (cx >= xx) break;
              if (Ox(cx), Kx && Kx()) {
                rx.breakLoop();
                break
              }
            }
            rx.executeNext()
          }), hx)
        }), rx)
      }
    }
    let ax = !1;

    function Px() {
      ax || (ax = !0, Ax.Mix = Nx.k, Ax.IsExponentOfTwo = Nx.g, ox.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);