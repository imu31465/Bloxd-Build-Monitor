export const id = 325;
export const ids = [325];
export const modules = {
  44654: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP
    });
    var AP = RP(42702),
      fP = RP(41014);
    class sP {
      static Instantiate(PP) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[PP]) return this.RegisteredExternalClasses[PP];
        const JP = (0, fP.c)(PP);
        if (JP) return JP;
        AP.e.Warn(PP + " not found, you may have missed an import.");
        const RP = PP.split(".");
        let sP = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let AP = 0, fP = RP.length; AP < fP; AP++) sP = sP[RP[AP]];
        return "function" !== typeof sP ? null : sP
      }
    }
    sP.RegisteredExternalClasses = {}
  },
  44455: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP
    });
    var AP = RP(44414);
    class fP {
      static get Now() {
        return (0, AP.i)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  44483: (PP, JP, RP) => {
    function AP(PP) {
      let JP = 1;
      do {
        JP *= 2
      } while (JP < PP);
      return JP === PP
    }

    function fP(PP, JP, RP) {
      return PP * (1 - RP) + JP * RP
    }

    function sP(PP) {
      const JP = SP(PP),
        RP = GP(PP);
      return JP - PP > PP - RP ? RP : JP
    }

    function SP(PP) {
      return PP--, PP |= PP >> 1, PP |= PP >> 2, PP |= PP >> 4, PP |= PP >> 8, PP |= PP >> 16, ++PP
    }

    function GP(PP) {
      return PP |= PP >> 1, PP |= PP >> 2, PP |= PP >> 4, PP |= PP >> 8, (PP |= PP >> 16) - (PP >> 1)
    }

    function lP(PP, JP) {
      let RP;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          RP = GP(PP);
          break;
        case 2:
          RP = sP(PP);
          break;
        default:
          RP = SP(PP)
      }
      return Math.min(RP, JP)
    }
    RP.d(JP, {
      e: () => GP,
      i: () => lP,
      k: () => AP,
      n: () => fP,
      r: () => sP
    })
  },
  44651: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => HP,
      d: () => nP,
      e: () => xP,
      g: () => LP
    });
    var AP, fP = RP(40997),
      sP = RP(44414),
      SP = RP(42702),
      GP = RP(42694),
      lP = RP(44455),
      wP = RP(44430),
      IP = RP(44597),
      gP = RP(40988),
      jP = RP(44591),
      vP = RP(44446),
      yP = RP(44654),
      zP = RP(41835),
      pP = RP(44483);
    class xP {
      static get BaseUrl() {
        return jP.g.BaseUrl
      }
      static set BaseUrl(PP) {
        jP.g.BaseUrl = PP
      }
      static get CleanUrl() {
        return jP.g.CleanUrl
      }
      static set CleanUrl(PP) {
        jP.g.CleanUrl = PP
      }
      static IsAbsoluteUrl(PP) {
        return 0 === PP.indexOf("//") || -1 !== PP.indexOf("://") && (-1 !== PP.indexOf(".") && (-1 !== PP.indexOf("/") && (!(PP.indexOf(":") > PP.indexOf("/")) && (PP.indexOf("://") < PP.indexOf(".") || (0 === PP.indexOf("data:") || 0 === PP.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(PP) {
        jP.g.ScriptBaseUrl = PP
      }
      static get ScriptBaseUrl() {
        return jP.g.ScriptBaseUrl
      }
      static set CDNBaseUrl(PP) {
        AP.ScriptBaseUrl = PP, AP.AssetBaseUrl = PP
      }
      static set ScriptPreprocessUrl(PP) {
        jP.g.ScriptPreprocessUrl = PP
      }
      static get ScriptPreprocessUrl() {
        return jP.g.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return jP.g.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(PP) {
        jP.g.DefaultRetryStrategy = PP
      }
      static get CorsBehavior() {
        return jP.g.CorsBehavior
      }
      static set CorsBehavior(PP) {
        jP.g.CorsBehavior = PP
      }
      static get UseFallbackTexture() {
        return gP.b.UseFallbackTexture
      }
      static set UseFallbackTexture(PP) {
        gP.b.UseFallbackTexture = PP
      }
      static get RegisteredExternalClasses() {
        return yP.d.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(PP) {
        yP.d.RegisteredExternalClasses = PP
      }
      static get fallbackTexture() {
        return gP.b.FallbackTexture
      }
      static set fallbackTexture(PP) {
        gP.b.FallbackTexture = PP
      }
      static FetchToRef(PP, JP, RP, AP, fP, sP) {
        const SP = 4 * ((Math.abs(PP) * RP % RP | 0) + (Math.abs(JP) * AP % AP | 0) * RP);
        sP.r = fP[SP] / 255, sP.g = fP[SP + 1] / 255, sP.b = fP[SP + 2] / 255, sP.a = fP[SP + 3] / 255
      }
      static Mix(PP, JP, RP) {
        return 0
      }
      static Instantiate(PP) {
        return yP.d.Instantiate(PP)
      }
      static SetImmediate(PP) {
        vP.b.SetImmediate(PP)
      }
      static IsExponentOfTwo(PP) {
        return !0
      }
      static FloatRound(PP) {
        return Math.fround(PP)
      }
      static GetFilename(PP) {
        const JP = PP.lastIndexOf("/");
        return JP < 0 ? PP : PP.substring(JP + 1)
      }
      static GetFolderPath(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const RP = PP.lastIndexOf("/");
        return RP < 0 ? JP ? PP : "" : PP.substring(0, RP + 1)
      }
      static ToDegrees(PP) {
        return 180 * PP / Math.PI
      }
      static ToRadians(PP) {
        return PP * Math.PI / 180
      }
      static SmoothAngleChange(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const AP = this.ToRadians(PP),
          fP = this.ToRadians(JP);
        return this.ToDegrees(Math.atan2((1 - RP) * Math.sin(fP) + RP * Math.sin(AP), (1 - RP) * Math.cos(fP) + RP * Math.cos(AP)))
      }
      static MakeArray(PP, JP) {
        return !0 === JP || void 0 !== PP && null != PP ? Array.isArray(PP) ? PP : [PP] : null
      }
      static GetPointerPrefix(PP) {
        return (0, sP.i)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(PP, JP) {
        (0, jP.C)(PP, JP)
      }
      static SetReferrerPolicyBehavior(PP, JP) {
        JP.referrerPolicy = PP
      }
      static get PreprocessUrl() {
        return jP.g.PreprocessUrl
      }
      static set PreprocessUrl(PP) {
        jP.g.PreprocessUrl = PP
      }
      static LoadImage(PP, JP, RP, AP, fP, sP) {
        return (0, jP.q)(PP, JP, RP, AP, fP, sP)
      }
      static LoadFile(PP, JP, RP, AP, fP, sP) {
        return (0, jP.m)(PP, JP, RP, AP, fP, sP)
      }
      static async LoadFileAsync(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((RP, AP) => {
          (0, jP.m)(PP, (PP => {
            RP(PP)
          }), void 0, void 0, JP, ((PP, JP) => {
            AP(JP)
          }))
        }))
      }
      static GetAssetUrl(PP) {
        if (!PP) return "";
        if (AP.AssetBaseUrl && PP.startsWith(AP._DefaultAssetsUrl)) {
          const JP = AP.AssetBaseUrl.endsWith("/") ? AP.AssetBaseUrl.slice(0, -1) : AP.AssetBaseUrl;
          return PP.replace(AP._DefaultAssetsUrl, JP)
        }
        return PP
      }
      static GetBabylonScriptURL(PP, JP) {
        if (!PP) return "";
        if (PP.startsWith(AP._DefaultCdnUrl))
          if (AP.ScriptBaseUrl) {
            const JP = AP.ScriptBaseUrl.endsWith("/") ? AP.ScriptBaseUrl.slice(0, -1) : AP.ScriptBaseUrl;
            PP = PP.replace(AP._DefaultCdnUrl, JP)
          } else if (AP._CdnVersion) {
          const JP = `${AP._DefaultCdnUrl}/v${AP._CdnVersion}`;
          PP.startsWith(JP) || (PP = PP.replace(AP._DefaultCdnUrl, JP))
        }
        return PP = AP.ScriptPreprocessUrl(PP), JP && !AP.IsAbsoluteUrl(PP) && (PP = AP.GetAbsoluteUrl(PP)), PP
      }
      static LoadBabylonScript(PP, JP, RP, fP) {
        PP = AP.GetBabylonScriptURL(PP), AP.LoadScript(PP, JP, RP)
      }
      static async LoadBabylonScriptAsync(PP) {
        return PP = AP.GetBabylonScriptURL(PP), await AP.LoadScriptAsync(PP)
      }
      static _LoadScriptNative(PP, JP, RP, fP) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const PP = "Loading a script as an ES module is not supported in Babylon Native";
            return void RP?.(PP, new Error(PP))
          }
          AP.LoadFile(PP, (PP => {
            try {
              Function(PP).apply(null), JP && JP()
            } catch (AP) {
              RP && RP("LoadScript Error", AP)
            }
          }), void 0, void 0, !1, ((PP, JP) => {
            RP && RP("LoadScript Error", JP)
          }))
        }
      }
      static _LoadScriptWeb(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(PP), JP && JP()
          } catch (lP) {
            RP?.(`Unable to load script '${PP}' in worker`, lP)
          }
          return
        }
        if (!(0, sP.i)()) return void RP?.(`Cannot load script '${PP}' outside of a window or a worker`);
        const SP = document.getElementsByTagName("head")[0],
          GP = document.createElement("script");
        fP ? (GP.setAttribute("type", "module"), GP.innerText = PP) : (GP.setAttribute("type", "text/javascript"), GP.setAttribute("src", PP)), AP && (GP.id = AP), GP.onload = () => {
          JP && JP()
        }, GP.onerror = JP => {
          RP && RP(`Unable to load script '${PP}'`, JP)
        }, SP.appendChild(GP)
      }
      static async LoadScriptAsync(PP, JP) {
        return await new Promise(((RP, AP) => {
          this.LoadScript(PP, (() => {
            RP()
          }), ((PP, JP) => {
            AP(JP || new Error(PP))
          }), JP)
        }))
      }
      static ReadFileAsDataURL(PP, JP, RP) {
        const AP = new FileReader,
          sP = {
            onCompleteObservable: new fP.b,
            abort: () => AP.abort()
          };
        return AP.onloadend = () => {
          sP.onCompleteObservable.notifyObservers(sP)
        }, AP.onload = PP => {
          JP(PP.target.result)
        }, AP.onprogress = RP, AP.readAsDataURL(PP), sP
      }
      static ReadFile(PP, JP, RP, AP, fP) {
        return (0, jP.u)(PP, JP, RP, AP, fP)
      }
      static FileAsURL(PP) {
        const JP = new Blob([PP]);
        return window.URL.createObjectURL(JP)
      }
      static Format(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return PP.toFixed(JP)
      }
      static DeepCopy(PP, JP, RP, AP) {
        GP.b.DeepCopy(PP, JP, RP, AP)
      }
      static IsEmpty(PP) {
        for (const JP in PP)
          if (Object.prototype.hasOwnProperty.call(PP, JP)) return !1;
        return !0
      }
      static RegisterTopRootEvents(PP, JP) {
        for (let AP = 0; AP < JP.length; AP++) {
          const fP = JP[AP];
          PP.addEventListener(fP.name, fP.handler, !1);
          try {
            window.parent && window.parent.addEventListener(fP.name, fP.handler, !1)
          } catch (RP) {}
        }
      }
      static UnregisterTopRootEvents(PP, JP) {
        for (let AP = 0; AP < JP.length; AP++) {
          const fP = JP[AP];
          PP.removeEventListener(fP.name, fP.handler);
          try {
            PP.parent && PP.parent.removeEventListener(fP.name, fP.handler)
          } catch (RP) {}
        }
      }
      static async DumpFramebuffer(PP, JP, RP, AP) {
        throw (0, wP.m)("DumpTools")
      }
      static DumpData(PP, JP, RP, AP) {
        throw (0, wP.m)("DumpTools")
      }
      static async DumpDataAsync(PP, JP, RP) {
        throw (0, wP.m)("DumpTools")
      }
      static _IsOffScreenCanvas(PP) {
        return void 0 !== PP.convertToBlob
      }
      static ToBlob(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          fP = arguments.length > 3 ? arguments[3] : void 0;
        AP._IsOffScreenCanvas(PP) || PP.toBlob || (PP.toBlob = function(PP, JP, RP) {
          setTimeout((() => {
            const AP = atob(this.toDataURL(JP, RP).split(",")[1]),
              fP = AP.length,
              sP = new Uint8Array(fP);
            for (let PP = 0; PP < fP; PP++) sP[PP] = AP.charCodeAt(PP);
            PP(new Blob([sP]))
          }))
        }), AP._IsOffScreenCanvas(PP) ? PP.convertToBlob({
          type: RP,
          quality: fP
        }).then((PP => JP(PP))) : PP.toBlob((function(PP) {
          JP(PP)
        }), RP, fP)
      }
      static DownloadBlob(PP, JP) {
        if ("download" in document.createElement("a")) {
          if (!JP) {
            const PP = new Date;
            JP = "screenshot_" + ((PP.getFullYear() + "-" + (PP.getMonth() + 1)).slice(2) + "-" + PP.getDate() + "_" + PP.getHours() + "-" + ("0" + PP.getMinutes()).slice(-2)) + ".png"
          }
          AP.Download(PP, JP)
        } else if (PP && "undefined" !== typeof URL) {
          const JP = URL.createObjectURL(PP),
            RP = window.open("");
          if (!RP) return;
          const AP = RP.document.createElement("img");
          AP.onload = function() {
            URL.revokeObjectURL(JP)
          }, AP.src = JP, RP.document.body.appendChild(AP)
        }
      }
      static EncodeScreenshotCanvasData(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          fP = arguments.length > 3 ? arguments[3] : void 0,
          sP = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof fP && JP) {
          if (JP) {
            if (AP._IsOffScreenCanvas(PP)) return void PP.convertToBlob({
              type: RP,
              quality: sP
            }).then((PP => {
              const RP = new FileReader;
              RP.readAsDataURL(PP), RP.onloadend = () => {
                const PP = RP.result;
                JP(PP)
              }
            }));
            const fP = PP.toDataURL(RP, sP);
            JP(fP)
          }
        } else this.ToBlob(PP, (function(PP) {
          PP && AP.DownloadBlob(PP, fP), JP && JP("")
        }), RP, sP)
      }
      static Download(PP, JP) {
        if ("undefined" === typeof URL) return;
        const RP = window.URL.createObjectURL(PP),
          AP = document.createElement("a");
        document.body.appendChild(AP), AP.style.display = "none", AP.href = RP, AP.download = JP, AP.addEventListener("click", (() => {
          AP.parentElement && AP.parentElement.removeChild(AP)
        })), AP.click(), window.URL.revokeObjectURL(RP)
      }
      static BackCompatCameraNoPreventDefault(PP) {
        return "boolean" === typeof PP[0] ? PP[0] : "boolean" === typeof PP[1] && PP[1]
      }
      static CreateScreenshot(PP, JP, RP, AP) {
        throw (0, wP.m)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(PP, JP, RP) {
        throw (0, wP.m)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(PP, JP, RP, AP) {
        throw (0, wP.m)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(PP, JP, RP) {
        throw (0, wP.m)("ScreenshotTools")
      }
      static RandomId() {
        return (0, zP.e)()
      }
      static IsBase64(PP) {
        return (0, jP.j)(PP)
      }
      static DecodeBase64(PP) {
        return (0, jP.c)(PP)
      }
      static get errorsCount() {
        return SP.e.errorsCount
      }
      static Log(PP) {
        SP.e.Log(PP)
      }
      static Warn(PP) {
        SP.e.Warn(PP)
      }
      static Error(PP) {
        SP.e.Error(PP)
      }
      static get LogCache() {
        return SP.e.LogCache
      }
      static ClearLogCache() {
        SP.e.ClearLogCache()
      }
      static set LogLevels(PP) {
        SP.e.LogLevels = PP
      }
      static set PerformanceLogLevel(PP) {
        (PP & AP.PerformanceUserMarkLogLevel) !== AP.PerformanceUserMarkLogLevel ? (PP & AP.PerformanceConsoleLogLevel) !== AP.PerformanceConsoleLogLevel ? (AP.StartPerformanceCounter = AP._StartPerformanceCounterDisabled, AP.EndPerformanceCounter = AP._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), AP.StartPerformanceCounter = AP._StartMarkNative, AP.EndPerformanceCounter = AP._EndMarkNative) : (AP.StartPerformanceCounter = AP._StartPerformanceConsole, AP.EndPerformanceCounter = AP._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), AP.StartPerformanceCounter = AP._StartMarkNative, AP.EndPerformanceCounter = AP._EndMarkNative) : (AP.StartPerformanceCounter = AP._StartUserMark, AP.EndPerformanceCounter = AP._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(PP, JP) {}
      static _EndPerformanceCounterDisabled(PP, JP) {}
      static _StartUserMark(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!AP._Performance) {
          if (!(0, sP.i)()) return;
          AP._Performance = window.performance
        }
        JP && AP._Performance.mark && AP._Performance.mark(PP + "-Begin")
      }
      static _EndUserMark(PP) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && AP._Performance.mark && (AP._Performance.mark(PP + "-End"), AP._Performance.measure(PP, PP + "-Begin", PP + "-End"))
      }
      static _StartPerformanceConsole(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        JP && (AP._StartUserMark(PP, JP), console.time && console.time(PP))
      }
      static _EndPerformanceConsole(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        JP && (AP._EndUserMark(PP, JP), console.timeEnd(PP))
      }
      static _StartMarkNative(PP) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (AP._NativePerformanceCounterHandles.has(PP)) AP.Warn(`Performance counter with name ${PP} is already started.`);
          else {
            const JP = _native.startPerformanceCounter(PP);
            AP._NativePerformanceCounterHandles.set(PP, JP)
          }
      }
      static _EndMarkNative(PP) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const JP = AP._NativePerformanceCounterHandles.get(PP);
          JP ? (_native.endPerformanceCounter(JP), AP._NativePerformanceCounterHandles.delete(PP)) : AP.Warn(`Performance counter with name ${PP} was not started.`)
        }
      }
      static get Now() {
        return lP.e.Now
      }
      static GetClassName(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = null;
        if (!JP && PP.getClassName) RP = PP.getClassName();
        else {
          if (PP instanceof Object) {
            RP = (JP ? PP : Object.getPrototypeOf(PP)).constructor.__bjsclassName__
          }
          RP || (RP = typeof PP)
        }
        return RP
      }
      static First(PP, JP) {
        for (const RP of PP)
          if (JP(RP)) return RP;
        return null
      }
      static getFullClassName(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = null,
          AP = null;
        if (!JP && PP.getClassName) RP = PP.getClassName();
        else {
          if (PP instanceof Object) {
            const fP = JP ? PP : Object.getPrototypeOf(PP);
            RP = fP.constructor.__bjsclassName__, AP = fP.constructor.__bjsmoduleName__
          }
          RP || (RP = typeof PP)
        }
        return RP ? (null != AP ? AP + "." : "") + RP : null
      }
      static async DelayAsync(PP) {
        await new Promise((JP => {
          setTimeout((() => {
            JP()
          }), PP)
        }))
      }
      static IsSafari() {
        return !!(0, sP.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function LP(PP, JP) {
      return RP => {
        RP.__bjsclassName__ = PP, RP.__bjsmoduleName__ = null != JP ? JP : null
      }
    }
    AP = xP, xP.AssetBaseUrl = "", xP.UseCustomRequestHeaders = !1, xP.CustomRequestHeaders = IP.e.CustomRequestHeaders, xP.GetDOMTextContent = sP.d, xP._DefaultCdnUrl = "https://cdn.babylonjs.com", xP._CdnVersion = "9.28.0", xP._DefaultAssetsUrl = "https://assets.babylonjs.com/core", xP.LoadScript = "undefined" === typeof _native ? AP._LoadScriptWeb : AP._LoadScriptNative, xP.GetAbsoluteUrl = "object" === typeof document ? PP => {
      const JP = document.createElement("a");
      return JP.href = PP, JP.href
    } : "function" === typeof URL && "object" === typeof location ? PP => new URL(PP, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, xP.NoneLogLevel = SP.e.NoneLogLevel, xP.MessageLogLevel = SP.e.MessageLogLevel, xP.WarningLogLevel = SP.e.WarningLogLevel, xP.ErrorLogLevel = SP.e.ErrorLogLevel, xP.AllLogLevel = SP.e.AllLogLevel, xP.IsWindowObjectExist = sP.i, xP.PerformanceNoneLogLevel = 0, xP.PerformanceUserMarkLogLevel = 1, xP.PerformanceConsoleLogLevel = 2, xP._NativePerformanceCounterHandles = new Map, xP.StartPerformanceCounter = AP._StartPerformanceCounterDisabled, xP.EndPerformanceCounter = AP._EndPerformanceCounterDisabled;
    class HP {
      constructor(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = PP, this.index = AP - 1, this._done = !1, this._fn = JP, this._successCallback = RP
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(PP, JP, RP) {
        const AP = new HP(PP, JP, RP, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return AP.executeNext(), AP
      }
      static SyncAsyncForLoop(PP, JP, RP, AP, fP) {
        let sP = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return HP.Run(Math.ceil(PP / JP), (AP => {
          fP && fP() ? AP.breakLoop() : setTimeout((() => {
            for (let sP = 0; sP < JP; ++sP) {
              const SP = AP.index * JP + sP;
              if (SP >= PP) break;
              if (RP(SP), fP && fP()) {
                AP.breakLoop();
                break
              }
            }
            AP.executeNext()
          }), sP)
        }), AP)
      }
    }
    let ZP = !1;

    function nP() {
      ZP || (ZP = !0, xP.Mix = pP.n, xP.IsExponentOfTwo = pP.k, gP.b.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);