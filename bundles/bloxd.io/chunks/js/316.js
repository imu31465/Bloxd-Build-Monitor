export const id = 316;
export const ids = [316];
export const modules = {
  43566: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(41720),
      sF = IF(40111);
    class AF {
      static Instantiate(FF) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[FF]) return this.RegisteredExternalClasses[FF];
        const cF = (0, sF.e)(FF);
        if (cF) return cF;
        KF.e.Warn(FF + " not found, you may have missed an import.");
        const IF = FF.split(".");
        let AF = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let KF = 0, sF = IF.length; KF < sF; KF++) AF = AF[IF[KF]];
        return "function" !== typeof AF ? null : AF
      }
    }
    AF.RegisteredExternalClasses = {}
  },
  43371: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF
    });
    var KF = IF(43328);
    class sF {
      static get Now() {
        return (0, KF.k)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  43402: (FF, cF, IF) => {
    function KF(FF) {
      let cF = 1;
      do {
        cF *= 2
      } while (cF < FF);
      return cF === FF
    }

    function sF(FF, cF, IF) {
      return FF * (1 - IF) + cF * IF
    }

    function AF(FF) {
      const cF = uF(FF),
        IF = iF(FF);
      return cF - FF > FF - IF ? IF : cF
    }

    function uF(FF) {
      return FF--, FF |= FF >> 1, FF |= FF >> 2, FF |= FF >> 4, FF |= FF >> 8, FF |= FF >> 16, ++FF
    }

    function iF(FF) {
      return FF |= FF >> 1, FF |= FF >> 2, FF |= FF >> 4, FF |= FF >> 8, (FF |= FF >> 16) - (FF >> 1)
    }

    function bF(FF, cF) {
      let IF;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          IF = iF(FF);
          break;
        case 2:
          IF = AF(FF);
          break;
        default:
          IF = uF(FF)
      }
      return Math.min(IF, cF)
    }
    IF.d(cF, {
      b: () => iF,
      d: () => bF,
      h: () => KF,
      l: () => sF,
      n: () => AF
    })
  },
  43558: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => VF,
      i: () => RF,
      l: () => JF,
      n: () => SF
    });
    var KF, sF = IF(40097),
      AF = IF(43328),
      uF = IF(41720),
      iF = IF(41713),
      bF = IF(43371),
      oF = IF(43351),
      rF = IF(43511),
      GF = IF(40093),
      kF = IF(43507),
      QF = IF(43358),
      YF = IF(43566),
      zF = IF(40896),
      BF = IF(43402);
    class JF {
      static get BaseUrl() {
        return kF.e.BaseUrl
      }
      static set BaseUrl(FF) {
        kF.e.BaseUrl = FF
      }
      static get CleanUrl() {
        return kF.e.CleanUrl
      }
      static set CleanUrl(FF) {
        kF.e.CleanUrl = FF
      }
      static IsAbsoluteUrl(FF) {
        return 0 === FF.indexOf("//") || -1 !== FF.indexOf("://") && (-1 !== FF.indexOf(".") && (-1 !== FF.indexOf("/") && (!(FF.indexOf(":") > FF.indexOf("/")) && (FF.indexOf("://") < FF.indexOf(".") || (0 === FF.indexOf("data:") || 0 === FF.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(FF) {
        kF.e.ScriptBaseUrl = FF
      }
      static get ScriptBaseUrl() {
        return kF.e.ScriptBaseUrl
      }
      static set CDNBaseUrl(FF) {
        KF.ScriptBaseUrl = FF, KF.AssetBaseUrl = FF
      }
      static set ScriptPreprocessUrl(FF) {
        kF.e.ScriptPreprocessUrl = FF
      }
      static get ScriptPreprocessUrl() {
        return kF.e.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return kF.e.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(FF) {
        kF.e.DefaultRetryStrategy = FF
      }
      static get CorsBehavior() {
        return kF.e.CorsBehavior
      }
      static set CorsBehavior(FF) {
        kF.e.CorsBehavior = FF
      }
      static get UseFallbackTexture() {
        return GF.e.UseFallbackTexture
      }
      static set UseFallbackTexture(FF) {
        GF.e.UseFallbackTexture = FF
      }
      static get RegisteredExternalClasses() {
        return YF.b.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(FF) {
        YF.b.RegisteredExternalClasses = FF
      }
      static get fallbackTexture() {
        return GF.e.FallbackTexture
      }
      static set fallbackTexture(FF) {
        GF.e.FallbackTexture = FF
      }
      static FetchToRef(FF, cF, IF, KF, sF, AF) {
        const uF = 4 * ((Math.abs(FF) * IF % IF | 0) + (Math.abs(cF) * KF % KF | 0) * IF);
        AF.r = sF[uF] / 255, AF.g = sF[uF + 1] / 255, AF.b = sF[uF + 2] / 255, AF.a = sF[uF + 3] / 255
      }
      static Mix(FF, cF, IF) {
        return 0
      }
      static Instantiate(FF) {
        return YF.b.Instantiate(FF)
      }
      static SetImmediate(FF) {
        QF.b.SetImmediate(FF)
      }
      static IsExponentOfTwo(FF) {
        return !0
      }
      static FloatRound(FF) {
        return Math.fround(FF)
      }
      static GetFilename(FF) {
        const cF = FF.lastIndexOf("/");
        return cF < 0 ? FF : FF.substring(cF + 1)
      }
      static GetFolderPath(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const IF = FF.lastIndexOf("/");
        return IF < 0 ? cF ? FF : "" : FF.substring(0, IF + 1)
      }
      static ToDegrees(FF) {
        return 180 * FF / Math.PI
      }
      static ToRadians(FF) {
        return FF * Math.PI / 180
      }
      static SmoothAngleChange(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const KF = this.ToRadians(FF),
          sF = this.ToRadians(cF);
        return this.ToDegrees(Math.atan2((1 - IF) * Math.sin(sF) + IF * Math.sin(KF), (1 - IF) * Math.cos(sF) + IF * Math.cos(KF)))
      }
      static MakeArray(FF, cF) {
        return !0 === cF || void 0 !== FF && null != FF ? Array.isArray(FF) ? FF : [FF] : null
      }
      static GetPointerPrefix(FF) {
        return (0, AF.k)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(FF, cF) {
        (0, kF.C)(FF, cF)
      }
      static SetReferrerPolicyBehavior(FF, cF) {
        cF.referrerPolicy = FF
      }
      static get PreprocessUrl() {
        return kF.e.PreprocessUrl
      }
      static set PreprocessUrl(FF) {
        kF.e.PreprocessUrl = FF
      }
      static LoadImage(FF, cF, IF, KF, sF, AF) {
        return (0, kF.o)(FF, cF, IF, KF, sF, AF)
      }
      static LoadFile(FF, cF, IF, KF, sF, AF) {
        return (0, kF.m)(FF, cF, IF, KF, sF, AF)
      }
      static async LoadFileAsync(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((IF, KF) => {
          (0, kF.m)(FF, (FF => {
            IF(FF)
          }), void 0, void 0, cF, ((FF, cF) => {
            KF(cF)
          }))
        }))
      }
      static GetAssetUrl(FF) {
        if (!FF) return "";
        if (KF.AssetBaseUrl && FF.startsWith(KF._DefaultAssetsUrl)) {
          const cF = KF.AssetBaseUrl.endsWith("/") ? KF.AssetBaseUrl.slice(0, -1) : KF.AssetBaseUrl;
          return FF.replace(KF._DefaultAssetsUrl, cF)
        }
        return FF
      }
      static GetBabylonScriptURL(FF, cF) {
        if (!FF) return "";
        if (FF.startsWith(KF._DefaultCdnUrl))
          if (KF.ScriptBaseUrl) {
            const cF = KF.ScriptBaseUrl.endsWith("/") ? KF.ScriptBaseUrl.slice(0, -1) : KF.ScriptBaseUrl;
            FF = FF.replace(KF._DefaultCdnUrl, cF)
          } else if (KF._CdnVersion) {
          const cF = `${KF._DefaultCdnUrl}/v${KF._CdnVersion}`;
          FF.startsWith(cF) || (FF = FF.replace(KF._DefaultCdnUrl, cF))
        }
        return FF = KF.ScriptPreprocessUrl(FF), cF && !KF.IsAbsoluteUrl(FF) && (FF = KF.GetAbsoluteUrl(FF)), FF
      }
      static LoadBabylonScript(FF, cF, IF, sF) {
        FF = KF.GetBabylonScriptURL(FF), KF.LoadScript(FF, cF, IF)
      }
      static async LoadBabylonScriptAsync(FF) {
        return FF = KF.GetBabylonScriptURL(FF), await KF.LoadScriptAsync(FF)
      }
      static _LoadScriptNative(FF, cF, IF, sF) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const FF = "Loading a script as an ES module is not supported in Babylon Native";
            return void IF?.(FF, new Error(FF))
          }
          KF.LoadFile(FF, (FF => {
            try {
              Function(FF).apply(null), cF && cF()
            } catch (KF) {
              IF && IF("LoadScript Error", KF)
            }
          }), void 0, void 0, !1, ((FF, cF) => {
            IF && IF("LoadScript Error", cF)
          }))
        }
      }
      static _LoadScriptWeb(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(FF), cF && cF()
          } catch (bF) {
            IF?.(`Unable to load script '${FF}' in worker`, bF)
          }
          return
        }
        if (!(0, AF.k)()) return void IF?.(`Cannot load script '${FF}' outside of a window or a worker`);
        const uF = document.getElementsByTagName("head")[0],
          iF = document.createElement("script");
        sF ? (iF.setAttribute("type", "module"), iF.innerText = FF) : (iF.setAttribute("type", "text/javascript"), iF.setAttribute("src", FF)), KF && (iF.id = KF), iF.onload = () => {
          cF && cF()
        }, iF.onerror = cF => {
          IF && IF(`Unable to load script '${FF}'`, cF)
        }, uF.appendChild(iF)
      }
      static async LoadScriptAsync(FF, cF) {
        return await new Promise(((IF, KF) => {
          this.LoadScript(FF, (() => {
            IF()
          }), ((FF, cF) => {
            KF(cF || new Error(FF))
          }), cF)
        }))
      }
      static ReadFileAsDataURL(FF, cF, IF) {
        const KF = new FileReader,
          AF = {
            onCompleteObservable: new sF.c,
            abort: () => KF.abort()
          };
        return KF.onloadend = () => {
          AF.onCompleteObservable.notifyObservers(AF)
        }, KF.onload = FF => {
          cF(FF.target.result)
        }, KF.onprogress = IF, KF.readAsDataURL(FF), AF
      }
      static ReadFile(FF, cF, IF, KF, sF) {
        return (0, kF.s)(FF, cF, IF, KF, sF)
      }
      static FileAsURL(FF) {
        const cF = new Blob([FF]);
        return window.URL.createObjectURL(cF)
      }
      static Format(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return FF.toFixed(cF)
      }
      static DeepCopy(FF, cF, IF, KF) {
        iF.d.DeepCopy(FF, cF, IF, KF)
      }
      static IsEmpty(FF) {
        for (const cF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, cF)) return !1;
        return !0
      }
      static RegisterTopRootEvents(FF, cF) {
        for (let KF = 0; KF < cF.length; KF++) {
          const sF = cF[KF];
          FF.addEventListener(sF.name, sF.handler, !1);
          try {
            window.parent && window.parent.addEventListener(sF.name, sF.handler, !1)
          } catch (IF) {}
        }
      }
      static UnregisterTopRootEvents(FF, cF) {
        for (let KF = 0; KF < cF.length; KF++) {
          const sF = cF[KF];
          FF.removeEventListener(sF.name, sF.handler);
          try {
            FF.parent && FF.parent.removeEventListener(sF.name, sF.handler)
          } catch (IF) {}
        }
      }
      static async DumpFramebuffer(FF, cF, IF, KF) {
        throw (0, oF.j)("DumpTools")
      }
      static DumpData(FF, cF, IF, KF) {
        throw (0, oF.j)("DumpTools")
      }
      static async DumpDataAsync(FF, cF, IF) {
        throw (0, oF.j)("DumpTools")
      }
      static _IsOffScreenCanvas(FF) {
        return void 0 !== FF.convertToBlob
      }
      static ToBlob(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          sF = arguments.length > 3 ? arguments[3] : void 0;
        KF._IsOffScreenCanvas(FF) || FF.toBlob || (FF.toBlob = function(FF, cF, IF) {
          setTimeout((() => {
            const KF = atob(this.toDataURL(cF, IF).split(",")[1]),
              sF = KF.length,
              AF = new Uint8Array(sF);
            for (let FF = 0; FF < sF; FF++) AF[FF] = KF.charCodeAt(FF);
            FF(new Blob([AF]))
          }))
        }), KF._IsOffScreenCanvas(FF) ? FF.convertToBlob({
          type: IF,
          quality: sF
        }).then((FF => cF(FF))) : FF.toBlob((function(FF) {
          cF(FF)
        }), IF, sF)
      }
      static DownloadBlob(FF, cF) {
        if ("download" in document.createElement("a")) {
          if (!cF) {
            const FF = new Date;
            cF = "screenshot_" + ((FF.getFullYear() + "-" + (FF.getMonth() + 1)).slice(2) + "-" + FF.getDate() + "_" + FF.getHours() + "-" + ("0" + FF.getMinutes()).slice(-2)) + ".png"
          }
          KF.Download(FF, cF)
        } else if (FF && "undefined" !== typeof URL) {
          const cF = URL.createObjectURL(FF),
            IF = window.open("");
          if (!IF) return;
          const KF = IF.document.createElement("img");
          KF.onload = function() {
            URL.revokeObjectURL(cF)
          }, KF.src = cF, IF.document.body.appendChild(KF)
        }
      }
      static EncodeScreenshotCanvasData(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          sF = arguments.length > 3 ? arguments[3] : void 0,
          AF = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof sF && cF) {
          if (cF) {
            if (KF._IsOffScreenCanvas(FF)) return void FF.convertToBlob({
              type: IF,
              quality: AF
            }).then((FF => {
              const IF = new FileReader;
              IF.readAsDataURL(FF), IF.onloadend = () => {
                const FF = IF.result;
                cF(FF)
              }
            }));
            const sF = FF.toDataURL(IF, AF);
            cF(sF)
          }
        } else this.ToBlob(FF, (function(FF) {
          FF && KF.DownloadBlob(FF, sF), cF && cF("")
        }), IF, AF)
      }
      static Download(FF, cF) {
        if ("undefined" === typeof URL) return;
        const IF = window.URL.createObjectURL(FF),
          KF = document.createElement("a");
        document.body.appendChild(KF), KF.style.display = "none", KF.href = IF, KF.download = cF, KF.addEventListener("click", (() => {
          KF.parentElement && KF.parentElement.removeChild(KF)
        })), KF.click(), window.URL.revokeObjectURL(IF)
      }
      static BackCompatCameraNoPreventDefault(FF) {
        return "boolean" === typeof FF[0] ? FF[0] : "boolean" === typeof FF[1] && FF[1]
      }
      static CreateScreenshot(FF, cF, IF, KF) {
        throw (0, oF.j)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(FF, cF, IF) {
        throw (0, oF.j)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(FF, cF, IF, KF) {
        throw (0, oF.j)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(FF, cF, IF) {
        throw (0, oF.j)("ScreenshotTools")
      }
      static RandomId() {
        return (0, zF.c)()
      }
      static IsBase64(FF) {
        return (0, kF.k)(FF)
      }
      static DecodeBase64(FF) {
        return (0, kF.b)(FF)
      }
      static get errorsCount() {
        return uF.e.errorsCount
      }
      static Log(FF) {
        uF.e.Log(FF)
      }
      static Warn(FF) {
        uF.e.Warn(FF)
      }
      static Error(FF) {
        uF.e.Error(FF)
      }
      static get LogCache() {
        return uF.e.LogCache
      }
      static ClearLogCache() {
        uF.e.ClearLogCache()
      }
      static set LogLevels(FF) {
        uF.e.LogLevels = FF
      }
      static set PerformanceLogLevel(FF) {
        (FF & KF.PerformanceUserMarkLogLevel) !== KF.PerformanceUserMarkLogLevel ? (FF & KF.PerformanceConsoleLogLevel) !== KF.PerformanceConsoleLogLevel ? (KF.StartPerformanceCounter = KF._StartPerformanceCounterDisabled, KF.EndPerformanceCounter = KF._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), KF.StartPerformanceCounter = KF._StartMarkNative, KF.EndPerformanceCounter = KF._EndMarkNative) : (KF.StartPerformanceCounter = KF._StartPerformanceConsole, KF.EndPerformanceCounter = KF._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), KF.StartPerformanceCounter = KF._StartMarkNative, KF.EndPerformanceCounter = KF._EndMarkNative) : (KF.StartPerformanceCounter = KF._StartUserMark, KF.EndPerformanceCounter = KF._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(FF, cF) {}
      static _EndPerformanceCounterDisabled(FF, cF) {}
      static _StartUserMark(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!KF._Performance) {
          if (!(0, AF.k)()) return;
          KF._Performance = window.performance
        }
        cF && KF._Performance.mark && KF._Performance.mark(FF + "-Begin")
      }
      static _EndUserMark(FF) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && KF._Performance.mark && (KF._Performance.mark(FF + "-End"), KF._Performance.measure(FF, FF + "-Begin", FF + "-End"))
      }
      static _StartPerformanceConsole(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        cF && (KF._StartUserMark(FF, cF), console.time && console.time(FF))
      }
      static _EndPerformanceConsole(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        cF && (KF._EndUserMark(FF, cF), console.timeEnd(FF))
      }
      static _StartMarkNative(FF) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (KF._NativePerformanceCounterHandles.has(FF)) KF.Warn(`Performance counter with name ${FF} is already started.`);
          else {
            const cF = _native.startPerformanceCounter(FF);
            KF._NativePerformanceCounterHandles.set(FF, cF)
          }
      }
      static _EndMarkNative(FF) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const cF = KF._NativePerformanceCounterHandles.get(FF);
          cF ? (_native.endPerformanceCounter(cF), KF._NativePerformanceCounterHandles.delete(FF)) : KF.Warn(`Performance counter with name ${FF} was not started.`)
        }
      }
      static get Now() {
        return bF.e.Now
      }
      static GetClassName(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = null;
        if (!cF && FF.getClassName) IF = FF.getClassName();
        else {
          if (FF instanceof Object) {
            IF = (cF ? FF : Object.getPrototypeOf(FF)).constructor.__bjsclassName__
          }
          IF || (IF = typeof FF)
        }
        return IF
      }
      static First(FF, cF) {
        for (const IF of FF)
          if (cF(IF)) return IF;
        return null
      }
      static getFullClassName(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = null,
          KF = null;
        if (!cF && FF.getClassName) IF = FF.getClassName();
        else {
          if (FF instanceof Object) {
            const sF = cF ? FF : Object.getPrototypeOf(FF);
            IF = sF.constructor.__bjsclassName__, KF = sF.constructor.__bjsmoduleName__
          }
          IF || (IF = typeof FF)
        }
        return IF ? (null != KF ? KF + "." : "") + IF : null
      }
      static async DelayAsync(FF) {
        await new Promise((cF => {
          setTimeout((() => {
            cF()
          }), FF)
        }))
      }
      static IsSafari() {
        return !!(0, AF.g)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function SF(FF, cF) {
      return IF => {
        IF.__bjsclassName__ = FF, IF.__bjsmoduleName__ = null != cF ? cF : null
      }
    }
    KF = JF, JF.AssetBaseUrl = "", JF.UseCustomRequestHeaders = !1, JF.CustomRequestHeaders = rF.d.CustomRequestHeaders, JF.GetDOMTextContent = AF.b, JF._DefaultCdnUrl = "https://cdn.babylonjs.com", JF._CdnVersion = "9.28.0", JF._DefaultAssetsUrl = "https://assets.babylonjs.com/core", JF.LoadScript = "undefined" === typeof _native ? KF._LoadScriptWeb : KF._LoadScriptNative, JF.GetAbsoluteUrl = "object" === typeof document ? FF => {
      const cF = document.createElement("a");
      return cF.href = FF, cF.href
    } : "function" === typeof URL && "object" === typeof location ? FF => new URL(FF, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, JF.NoneLogLevel = uF.e.NoneLogLevel, JF.MessageLogLevel = uF.e.MessageLogLevel, JF.WarningLogLevel = uF.e.WarningLogLevel, JF.ErrorLogLevel = uF.e.ErrorLogLevel, JF.AllLogLevel = uF.e.AllLogLevel, JF.IsWindowObjectExist = AF.k, JF.PerformanceNoneLogLevel = 0, JF.PerformanceUserMarkLogLevel = 1, JF.PerformanceConsoleLogLevel = 2, JF._NativePerformanceCounterHandles = new Map, JF.StartPerformanceCounter = KF._StartPerformanceCounterDisabled, JF.EndPerformanceCounter = KF._EndPerformanceCounterDisabled;
    class VF {
      constructor(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = FF, this.index = KF - 1, this._done = !1, this._fn = cF, this._successCallback = IF
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(FF, cF, IF) {
        const KF = new VF(FF, cF, IF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return KF.executeNext(), KF
      }
      static SyncAsyncForLoop(FF, cF, IF, KF, sF) {
        let AF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return VF.Run(Math.ceil(FF / cF), (KF => {
          sF && sF() ? KF.breakLoop() : setTimeout((() => {
            for (let AF = 0; AF < cF; ++AF) {
              const uF = KF.index * cF + AF;
              if (uF >= FF) break;
              if (IF(uF), sF && sF()) {
                KF.breakLoop();
                break
              }
            }
            KF.executeNext()
          }), AF)
        }), KF)
      }
    }
    let tF = !1;

    function RF() {
      tF || (tF = !0, JF.Mix = BF.l, JF.IsExponentOfTwo = BF.h, GF.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);