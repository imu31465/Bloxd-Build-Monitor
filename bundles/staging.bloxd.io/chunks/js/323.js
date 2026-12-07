export const id = 323;
export const ids = [323];
export const modules = {
  44217: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(42401),
      Px = gx(40711);
    class Ux {
      static Instantiate(xx) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[xx]) return this.RegisteredExternalClasses[xx];
        const px = (0, Px.e)(xx);
        if (px) return px;
        Zx.c.Warn(xx + " not found, you may have missed an import.");
        const gx = xx.split(".");
        let Ux = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let Zx = 0, Px = gx.length; Zx < Px; Zx++) Ux = Ux[gx[Zx]];
        return "function" !== typeof Ux ? null : Ux
      }
    }
    Ux.RegisteredExternalClasses = {}
  },
  44025: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(43985);
    class Px {
      static get Now() {
        return (0, Zx.o)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  44051: (xx, px, gx) => {
    function Zx(xx) {
      let px = 1;
      do {
        px *= 2
      } while (px < xx);
      return px === xx
    }

    function Px(xx, px, gx) {
      return xx * (1 - gx) + px * gx
    }

    function Ux(xx) {
      const px = bx(xx),
        gx = Fx(xx);
      return px - xx > xx - gx ? gx : px
    }

    function bx(xx) {
      return xx--, xx |= xx >> 1, xx |= xx >> 2, xx |= xx >> 4, xx |= xx >> 8, xx |= xx >> 16, ++xx
    }

    function Fx(xx) {
      return xx |= xx >> 1, xx |= xx >> 2, xx |= xx >> 4, xx |= xx >> 8, (xx |= xx >> 16) - (xx >> 1)
    }

    function fx(xx, px) {
      let gx;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          gx = Fx(xx);
          break;
        case 2:
          gx = Ux(xx);
          break;
        default:
          gx = bx(xx)
      }
      return Math.min(gx, px)
    }
    gx.d(px, {
      d: () => Fx,
      g: () => fx,
      h: () => Zx,
      k: () => Px,
      l: () => Ux
    })
  },
  44214: (xx, px, gx) => {
    gx.d(px, {
      c: () => dx,
      d: () => qx,
      e: () => cx,
      h: () => vx
    });
    var Zx, Px = gx(40693),
      Ux = gx(43985),
      bx = gx(42401),
      Fx = gx(42396),
      fx = gx(44025),
      zx = gx(44002),
      kx = gx(44167),
      sx = gx(40687),
      ax = gx(44160),
      wx = gx(44018),
      Nx = gx(44217),
      lx = gx(41539),
      Ix = gx(44051);
    class cx {
      static get BaseUrl() {
        return ax.f.BaseUrl
      }
      static set BaseUrl(xx) {
        ax.f.BaseUrl = xx
      }
      static get CleanUrl() {
        return ax.f.CleanUrl
      }
      static set CleanUrl(xx) {
        ax.f.CleanUrl = xx
      }
      static IsAbsoluteUrl(xx) {
        return 0 === xx.indexOf("//") || -1 !== xx.indexOf("://") && (-1 !== xx.indexOf(".") && (-1 !== xx.indexOf("/") && (!(xx.indexOf(":") > xx.indexOf("/")) && (xx.indexOf("://") < xx.indexOf(".") || (0 === xx.indexOf("data:") || 0 === xx.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(xx) {
        ax.f.ScriptBaseUrl = xx
      }
      static get ScriptBaseUrl() {
        return ax.f.ScriptBaseUrl
      }
      static set CDNBaseUrl(xx) {
        Zx.ScriptBaseUrl = xx, Zx.AssetBaseUrl = xx
      }
      static set ScriptPreprocessUrl(xx) {
        ax.f.ScriptPreprocessUrl = xx
      }
      static get ScriptPreprocessUrl() {
        return ax.f.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return ax.f.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(xx) {
        ax.f.DefaultRetryStrategy = xx
      }
      static get CorsBehavior() {
        return ax.f.CorsBehavior
      }
      static set CorsBehavior(xx) {
        ax.f.CorsBehavior = xx
      }
      static get UseFallbackTexture() {
        return sx.b.UseFallbackTexture
      }
      static set UseFallbackTexture(xx) {
        sx.b.UseFallbackTexture = xx
      }
      static get RegisteredExternalClasses() {
        return Nx.b.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(xx) {
        Nx.b.RegisteredExternalClasses = xx
      }
      static get fallbackTexture() {
        return sx.b.FallbackTexture
      }
      static set fallbackTexture(xx) {
        sx.b.FallbackTexture = xx
      }
      static FetchToRef(xx, px, gx, Zx, Px, Ux) {
        const bx = 4 * ((Math.abs(xx) * gx % gx | 0) + (Math.abs(px) * Zx % Zx | 0) * gx);
        Ux.r = Px[bx] / 255, Ux.g = Px[bx + 1] / 255, Ux.b = Px[bx + 2] / 255, Ux.a = Px[bx + 3] / 255
      }
      static Mix(xx, px, gx) {
        return 0
      }
      static Instantiate(xx) {
        return Nx.b.Instantiate(xx)
      }
      static SetImmediate(xx) {
        wx.b.SetImmediate(xx)
      }
      static IsExponentOfTwo(xx) {
        return !0
      }
      static FloatRound(xx) {
        return Math.fround(xx)
      }
      static GetFilename(xx) {
        const px = xx.lastIndexOf("/");
        return px < 0 ? xx : xx.substring(px + 1)
      }
      static GetFolderPath(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const gx = xx.lastIndexOf("/");
        return gx < 0 ? px ? xx : "" : xx.substring(0, gx + 1)
      }
      static ToDegrees(xx) {
        return 180 * xx / Math.PI
      }
      static ToRadians(xx) {
        return xx * Math.PI / 180
      }
      static SmoothAngleChange(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const Zx = this.ToRadians(xx),
          Px = this.ToRadians(px);
        return this.ToDegrees(Math.atan2((1 - gx) * Math.sin(Px) + gx * Math.sin(Zx), (1 - gx) * Math.cos(Px) + gx * Math.cos(Zx)))
      }
      static MakeArray(xx, px) {
        return !0 === px || void 0 !== xx && null != xx ? Array.isArray(xx) ? xx : [xx] : null
      }
      static GetPointerPrefix(xx) {
        return (0, Ux.o)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(xx, px) {
        (0, ax.z)(xx, px)
      }
      static SetReferrerPolicyBehavior(xx, px) {
        px.referrerPolicy = xx
      }
      static get PreprocessUrl() {
        return ax.f.PreprocessUrl
      }
      static set PreprocessUrl(xx) {
        ax.f.PreprocessUrl = xx
      }
      static LoadImage(xx, px, gx, Zx, Px, Ux) {
        return (0, ax.q)(xx, px, gx, Zx, Px, Ux)
      }
      static LoadFile(xx, px, gx, Zx, Px, Ux) {
        return (0, ax.p)(xx, px, gx, Zx, Px, Ux)
      }
      static async LoadFileAsync(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((gx, Zx) => {
          (0, ax.p)(xx, (xx => {
            gx(xx)
          }), void 0, void 0, px, ((xx, px) => {
            Zx(px)
          }))
        }))
      }
      static GetAssetUrl(xx) {
        if (!xx) return "";
        if (Zx.AssetBaseUrl && xx.startsWith(Zx._DefaultAssetsUrl)) {
          const px = Zx.AssetBaseUrl.endsWith("/") ? Zx.AssetBaseUrl.slice(0, -1) : Zx.AssetBaseUrl;
          return xx.replace(Zx._DefaultAssetsUrl, px)
        }
        return xx
      }
      static GetBabylonScriptURL(xx, px) {
        if (!xx) return "";
        if (xx.startsWith(Zx._DefaultCdnUrl))
          if (Zx.ScriptBaseUrl) {
            const px = Zx.ScriptBaseUrl.endsWith("/") ? Zx.ScriptBaseUrl.slice(0, -1) : Zx.ScriptBaseUrl;
            xx = xx.replace(Zx._DefaultCdnUrl, px)
          } else if (Zx._CdnVersion) {
          const px = `${Zx._DefaultCdnUrl}/v${Zx._CdnVersion}`;
          xx.startsWith(px) || (xx = xx.replace(Zx._DefaultCdnUrl, px))
        }
        return xx = Zx.ScriptPreprocessUrl(xx), px && !Zx.IsAbsoluteUrl(xx) && (xx = Zx.GetAbsoluteUrl(xx)), xx
      }
      static LoadBabylonScript(xx, px, gx, Px) {
        xx = Zx.GetBabylonScriptURL(xx), Zx.LoadScript(xx, px, gx)
      }
      static async LoadBabylonScriptAsync(xx) {
        return xx = Zx.GetBabylonScriptURL(xx), await Zx.LoadScriptAsync(xx)
      }
      static _LoadScriptNative(xx, px, gx, Px) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const xx = "Loading a script as an ES module is not supported in Babylon Native";
            return void gx?.(xx, new Error(xx))
          }
          Zx.LoadFile(xx, (xx => {
            try {
              Function(xx).apply(null), px && px()
            } catch (Zx) {
              gx && gx("LoadScript Error", Zx)
            }
          }), void 0, void 0, !1, ((xx, px) => {
            gx && gx("LoadScript Error", px)
          }))
        }
      }
      static _LoadScriptWeb(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(xx), px && px()
          } catch (fx) {
            gx?.(`Unable to load script '${xx}' in worker`, fx)
          }
          return
        }
        if (!(0, Ux.o)()) return void gx?.(`Cannot load script '${xx}' outside of a window or a worker`);
        const bx = document.getElementsByTagName("head")[0],
          Fx = document.createElement("script");
        Px ? (Fx.setAttribute("type", "module"), Fx.innerText = xx) : (Fx.setAttribute("type", "text/javascript"), Fx.setAttribute("src", xx)), Zx && (Fx.id = Zx), Fx.onload = () => {
          px && px()
        }, Fx.onerror = px => {
          gx && gx(`Unable to load script '${xx}'`, px)
        }, bx.appendChild(Fx)
      }
      static async LoadScriptAsync(xx, px) {
        return await new Promise(((gx, Zx) => {
          this.LoadScript(xx, (() => {
            gx()
          }), ((xx, px) => {
            Zx(px || new Error(xx))
          }), px)
        }))
      }
      static ReadFileAsDataURL(xx, px, gx) {
        const Zx = new FileReader,
          Ux = {
            onCompleteObservable: new Px.d,
            abort: () => Zx.abort()
          };
        return Zx.onloadend = () => {
          Ux.onCompleteObservable.notifyObservers(Ux)
        }, Zx.onload = xx => {
          px(xx.target.result)
        }, Zx.onprogress = gx, Zx.readAsDataURL(xx), Ux
      }
      static ReadFile(xx, px, gx, Zx, Px) {
        return (0, ax.s)(xx, px, gx, Zx, Px)
      }
      static FileAsURL(xx) {
        const px = new Blob([xx]);
        return window.URL.createObjectURL(px)
      }
      static Format(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return xx.toFixed(px)
      }
      static DeepCopy(xx, px, gx, Zx) {
        Fx.d.DeepCopy(xx, px, gx, Zx)
      }
      static IsEmpty(xx) {
        for (const px in xx)
          if (Object.prototype.hasOwnProperty.call(xx, px)) return !1;
        return !0
      }
      static RegisterTopRootEvents(xx, px) {
        for (let Zx = 0; Zx < px.length; Zx++) {
          const Px = px[Zx];
          xx.addEventListener(Px.name, Px.handler, !1);
          try {
            window.parent && window.parent.addEventListener(Px.name, Px.handler, !1)
          } catch (gx) {}
        }
      }
      static UnregisterTopRootEvents(xx, px) {
        for (let Zx = 0; Zx < px.length; Zx++) {
          const Px = px[Zx];
          xx.removeEventListener(Px.name, Px.handler);
          try {
            xx.parent && xx.parent.removeEventListener(Px.name, Px.handler)
          } catch (gx) {}
        }
      }
      static async DumpFramebuffer(xx, px, gx, Zx) {
        throw (0, zx.m)("DumpTools")
      }
      static DumpData(xx, px, gx, Zx) {
        throw (0, zx.m)("DumpTools")
      }
      static async DumpDataAsync(xx, px, gx) {
        throw (0, zx.m)("DumpTools")
      }
      static _IsOffScreenCanvas(xx) {
        return void 0 !== xx.convertToBlob
      }
      static ToBlob(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Px = arguments.length > 3 ? arguments[3] : void 0;
        Zx._IsOffScreenCanvas(xx) || xx.toBlob || (xx.toBlob = function(xx, px, gx) {
          setTimeout((() => {
            const Zx = atob(this.toDataURL(px, gx).split(",")[1]),
              Px = Zx.length,
              Ux = new Uint8Array(Px);
            for (let xx = 0; xx < Px; xx++) Ux[xx] = Zx.charCodeAt(xx);
            xx(new Blob([Ux]))
          }))
        }), Zx._IsOffScreenCanvas(xx) ? xx.convertToBlob({
          type: gx,
          quality: Px
        }).then((xx => px(xx))) : xx.toBlob((function(xx) {
          px(xx)
        }), gx, Px)
      }
      static DownloadBlob(xx, px) {
        if ("download" in document.createElement("a")) {
          if (!px) {
            const xx = new Date;
            px = "screenshot_" + ((xx.getFullYear() + "-" + (xx.getMonth() + 1)).slice(2) + "-" + xx.getDate() + "_" + xx.getHours() + "-" + ("0" + xx.getMinutes()).slice(-2)) + ".png"
          }
          Zx.Download(xx, px)
        } else if (xx && "undefined" !== typeof URL) {
          const px = URL.createObjectURL(xx),
            gx = window.open("");
          if (!gx) return;
          const Zx = gx.document.createElement("img");
          Zx.onload = function() {
            URL.revokeObjectURL(px)
          }, Zx.src = px, gx.document.body.appendChild(Zx)
        }
      }
      static EncodeScreenshotCanvasData(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Px = arguments.length > 3 ? arguments[3] : void 0,
          Ux = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof Px && px) {
          if (px) {
            if (Zx._IsOffScreenCanvas(xx)) return void xx.convertToBlob({
              type: gx,
              quality: Ux
            }).then((xx => {
              const gx = new FileReader;
              gx.readAsDataURL(xx), gx.onloadend = () => {
                const xx = gx.result;
                px(xx)
              }
            }));
            const Px = xx.toDataURL(gx, Ux);
            px(Px)
          }
        } else this.ToBlob(xx, (function(xx) {
          xx && Zx.DownloadBlob(xx, Px), px && px("")
        }), gx, Ux)
      }
      static Download(xx, px) {
        if ("undefined" === typeof URL) return;
        const gx = window.URL.createObjectURL(xx),
          Zx = document.createElement("a");
        document.body.appendChild(Zx), Zx.style.display = "none", Zx.href = gx, Zx.download = px, Zx.addEventListener("click", (() => {
          Zx.parentElement && Zx.parentElement.removeChild(Zx)
        })), Zx.click(), window.URL.revokeObjectURL(gx)
      }
      static BackCompatCameraNoPreventDefault(xx) {
        return "boolean" === typeof xx[0] ? xx[0] : "boolean" === typeof xx[1] && xx[1]
      }
      static CreateScreenshot(xx, px, gx, Zx) {
        throw (0, zx.m)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(xx, px, gx) {
        throw (0, zx.m)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(xx, px, gx, Zx) {
        throw (0, zx.m)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(xx, px, gx) {
        throw (0, zx.m)("ScreenshotTools")
      }
      static RandomId() {
        return (0, lx.d)()
      }
      static IsBase64(xx) {
        return (0, ax.l)(xx)
      }
      static DecodeBase64(xx) {
        return (0, ax.d)(xx)
      }
      static get errorsCount() {
        return bx.c.errorsCount
      }
      static Log(xx) {
        bx.c.Log(xx)
      }
      static Warn(xx) {
        bx.c.Warn(xx)
      }
      static Error(xx) {
        bx.c.Error(xx)
      }
      static get LogCache() {
        return bx.c.LogCache
      }
      static ClearLogCache() {
        bx.c.ClearLogCache()
      }
      static set LogLevels(xx) {
        bx.c.LogLevels = xx
      }
      static set PerformanceLogLevel(xx) {
        (xx & Zx.PerformanceUserMarkLogLevel) !== Zx.PerformanceUserMarkLogLevel ? (xx & Zx.PerformanceConsoleLogLevel) !== Zx.PerformanceConsoleLogLevel ? (Zx.StartPerformanceCounter = Zx._StartPerformanceCounterDisabled, Zx.EndPerformanceCounter = Zx._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), Zx.StartPerformanceCounter = Zx._StartMarkNative, Zx.EndPerformanceCounter = Zx._EndMarkNative) : (Zx.StartPerformanceCounter = Zx._StartPerformanceConsole, Zx.EndPerformanceCounter = Zx._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), Zx.StartPerformanceCounter = Zx._StartMarkNative, Zx.EndPerformanceCounter = Zx._EndMarkNative) : (Zx.StartPerformanceCounter = Zx._StartUserMark, Zx.EndPerformanceCounter = Zx._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(xx, px) {}
      static _EndPerformanceCounterDisabled(xx, px) {}
      static _StartUserMark(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!Zx._Performance) {
          if (!(0, Ux.o)()) return;
          Zx._Performance = window.performance
        }
        px && Zx._Performance.mark && Zx._Performance.mark(xx + "-Begin")
      }
      static _EndUserMark(xx) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && Zx._Performance.mark && (Zx._Performance.mark(xx + "-End"), Zx._Performance.measure(xx, xx + "-Begin", xx + "-End"))
      }
      static _StartPerformanceConsole(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        px && (Zx._StartUserMark(xx, px), console.time && console.time(xx))
      }
      static _EndPerformanceConsole(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        px && (Zx._EndUserMark(xx, px), console.timeEnd(xx))
      }
      static _StartMarkNative(xx) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (Zx._NativePerformanceCounterHandles.has(xx)) Zx.Warn(`Performance counter with name ${xx} is already started.`);
          else {
            const px = _native.startPerformanceCounter(xx);
            Zx._NativePerformanceCounterHandles.set(xx, px)
          }
      }
      static _EndMarkNative(xx) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const px = Zx._NativePerformanceCounterHandles.get(xx);
          px ? (_native.endPerformanceCounter(px), Zx._NativePerformanceCounterHandles.delete(xx)) : Zx.Warn(`Performance counter with name ${xx} was not started.`)
        }
      }
      static get Now() {
        return fx.d.Now
      }
      static GetClassName(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = null;
        if (!px && xx.getClassName) gx = xx.getClassName();
        else {
          if (xx instanceof Object) {
            gx = (px ? xx : Object.getPrototypeOf(xx)).constructor.__bjsclassName__
          }
          gx || (gx = typeof xx)
        }
        return gx
      }
      static First(xx, px) {
        for (const gx of xx)
          if (px(gx)) return gx;
        return null
      }
      static getFullClassName(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = null,
          Zx = null;
        if (!px && xx.getClassName) gx = xx.getClassName();
        else {
          if (xx instanceof Object) {
            const Px = px ? xx : Object.getPrototypeOf(xx);
            gx = Px.constructor.__bjsclassName__, Zx = Px.constructor.__bjsmoduleName__
          }
          gx || (gx = typeof xx)
        }
        return gx ? (null != Zx ? Zx + "." : "") + gx : null
      }
      static async DelayAsync(xx) {
        await new Promise((px => {
          setTimeout((() => {
            px()
          }), xx)
        }))
      }
      static IsSafari() {
        return !!(0, Ux.k)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function vx(xx, px) {
      return gx => {
        gx.__bjsclassName__ = xx, gx.__bjsmoduleName__ = null != px ? px : null
      }
    }
    Zx = cx, cx.AssetBaseUrl = "", cx.UseCustomRequestHeaders = !1, cx.CustomRequestHeaders = kx.d.CustomRequestHeaders, cx.GetDOMTextContent = Ux.e, cx._DefaultCdnUrl = "https://cdn.babylonjs.com", cx._CdnVersion = "9.28.0", cx._DefaultAssetsUrl = "https://assets.babylonjs.com/core", cx.LoadScript = "undefined" === typeof _native ? Zx._LoadScriptWeb : Zx._LoadScriptNative, cx.GetAbsoluteUrl = "object" === typeof document ? xx => {
      const px = document.createElement("a");
      return px.href = xx, px.href
    } : "function" === typeof URL && "object" === typeof location ? xx => new URL(xx, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, cx.NoneLogLevel = bx.c.NoneLogLevel, cx.MessageLogLevel = bx.c.MessageLogLevel, cx.WarningLogLevel = bx.c.WarningLogLevel, cx.ErrorLogLevel = bx.c.ErrorLogLevel, cx.AllLogLevel = bx.c.AllLogLevel, cx.IsWindowObjectExist = Ux.o, cx.PerformanceNoneLogLevel = 0, cx.PerformanceUserMarkLogLevel = 1, cx.PerformanceConsoleLogLevel = 2, cx._NativePerformanceCounterHandles = new Map, cx.StartPerformanceCounter = Zx._StartPerformanceCounterDisabled, cx.EndPerformanceCounter = Zx._EndPerformanceCounterDisabled;
    class dx {
      constructor(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = xx, this.index = Zx - 1, this._done = !1, this._fn = px, this._successCallback = gx
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(xx, px, gx) {
        const Zx = new dx(xx, px, gx, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return Zx.executeNext(), Zx
      }
      static SyncAsyncForLoop(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return dx.Run(Math.ceil(xx / px), (Zx => {
          Px && Px() ? Zx.breakLoop() : setTimeout((() => {
            for (let Ux = 0; Ux < px; ++Ux) {
              const bx = Zx.index * px + Ux;
              if (bx >= xx) break;
              if (gx(bx), Px && Px()) {
                Zx.breakLoop();
                break
              }
            }
            Zx.executeNext()
          }), Ux)
        }), Zx)
      }
    }
    let Yx = !1;

    function qx() {
      Yx || (Yx = !0, cx.Mix = Ix.k, cx.IsExponentOfTwo = Ix.h, sx.b.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);