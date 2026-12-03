export const id = 317;
export const ids = [317];
export const modules = {
  43730: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(41907),
      QI = sI(40277);
    class TI {
      static Instantiate(II) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[II]) return this.RegisteredExternalClasses[II];
        const RI = (0, QI.c)(II);
        if (RI) return RI;
        WI.c.Warn(II + " not found, you may have missed an import.");
        const sI = II.split(".");
        let TI = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let WI = 0, QI = sI.length; WI < QI; WI++) TI = TI[sI[WI]];
        return "function" !== typeof TI ? null : TI
      }
    }
    TI.RegisteredExternalClasses = {}
  },
  43529: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI
    });
    var WI = sI(43499);
    class QI {
      static get Now() {
        return (0, WI.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  43554: (II, RI, sI) => {
    function WI(II) {
      let RI = 1;
      do {
        RI *= 2
      } while (RI < II);
      return RI === II
    }

    function QI(II, RI, sI) {
      return II * (1 - sI) + RI * sI
    }

    function TI(II) {
      const RI = eI(II),
        sI = gI(II);
      return RI - II > II - sI ? sI : RI
    }

    function eI(II) {
      return II--, II |= II >> 1, II |= II >> 2, II |= II >> 4, II |= II >> 8, II |= II >> 16, ++II
    }

    function gI(II) {
      return II |= II >> 1, II |= II >> 2, II |= II >> 4, II |= II >> 8, (II |= II >> 16) - (II >> 1)
    }

    function MI(II, RI) {
      let sI;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          sI = gI(II);
          break;
        case 2:
          sI = TI(II);
          break;
        default:
          sI = eI(II)
      }
      return Math.min(sI, RI)
    }
    sI.d(RI, {
      b: () => gI,
      c: () => MI,
      f: () => WI,
      h: () => QI,
      l: () => TI
    })
  },
  43721: (II, RI, sI) => {
    sI.d(RI, {
      c: () => kI,
      g: () => xI,
      j: () => wI,
      m: () => EI
    });
    var WI, QI = sI(40266),
      TI = sI(43499),
      eI = sI(41907),
      gI = sI(41901),
      MI = sI(43529),
      OI = sI(43516),
      lI = sI(43675),
      AI = sI(40261),
      cI = sI(43673),
      zI = sI(43521),
      JI = sI(43730),
      qI = sI(41089),
      XI = sI(43554);
    class wI {
      static get BaseUrl() {
        return cI.f.BaseUrl
      }
      static set BaseUrl(II) {
        cI.f.BaseUrl = II
      }
      static get CleanUrl() {
        return cI.f.CleanUrl
      }
      static set CleanUrl(II) {
        cI.f.CleanUrl = II
      }
      static IsAbsoluteUrl(II) {
        return 0 === II.indexOf("//") || -1 !== II.indexOf("://") && (-1 !== II.indexOf(".") && (-1 !== II.indexOf("/") && (!(II.indexOf(":") > II.indexOf("/")) && (II.indexOf("://") < II.indexOf(".") || (0 === II.indexOf("data:") || 0 === II.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(II) {
        cI.f.ScriptBaseUrl = II
      }
      static get ScriptBaseUrl() {
        return cI.f.ScriptBaseUrl
      }
      static set CDNBaseUrl(II) {
        WI.ScriptBaseUrl = II, WI.AssetBaseUrl = II
      }
      static set ScriptPreprocessUrl(II) {
        cI.f.ScriptPreprocessUrl = II
      }
      static get ScriptPreprocessUrl() {
        return cI.f.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return cI.f.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(II) {
        cI.f.DefaultRetryStrategy = II
      }
      static get CorsBehavior() {
        return cI.f.CorsBehavior
      }
      static set CorsBehavior(II) {
        cI.f.CorsBehavior = II
      }
      static get UseFallbackTexture() {
        return AI.e.UseFallbackTexture
      }
      static set UseFallbackTexture(II) {
        AI.e.UseFallbackTexture = II
      }
      static get RegisteredExternalClasses() {
        return JI.c.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(II) {
        JI.c.RegisteredExternalClasses = II
      }
      static get fallbackTexture() {
        return AI.e.FallbackTexture
      }
      static set fallbackTexture(II) {
        AI.e.FallbackTexture = II
      }
      static FetchToRef(II, RI, sI, WI, QI, TI) {
        const eI = 4 * ((Math.abs(II) * sI % sI | 0) + (Math.abs(RI) * WI % WI | 0) * sI);
        TI.r = QI[eI] / 255, TI.g = QI[eI + 1] / 255, TI.b = QI[eI + 2] / 255, TI.a = QI[eI + 3] / 255
      }
      static Mix(II, RI, sI) {
        return 0
      }
      static Instantiate(II) {
        return JI.c.Instantiate(II)
      }
      static SetImmediate(II) {
        zI.d.SetImmediate(II)
      }
      static IsExponentOfTwo(II) {
        return !0
      }
      static FloatRound(II) {
        return Math.fround(II)
      }
      static GetFilename(II) {
        const RI = II.lastIndexOf("/");
        return RI < 0 ? II : II.substring(RI + 1)
      }
      static GetFolderPath(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = II.lastIndexOf("/");
        return sI < 0 ? RI ? II : "" : II.substring(0, sI + 1)
      }
      static ToDegrees(II) {
        return 180 * II / Math.PI
      }
      static ToRadians(II) {
        return II * Math.PI / 180
      }
      static SmoothAngleChange(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const WI = this.ToRadians(II),
          QI = this.ToRadians(RI);
        return this.ToDegrees(Math.atan2((1 - sI) * Math.sin(QI) + sI * Math.sin(WI), (1 - sI) * Math.cos(QI) + sI * Math.cos(WI)))
      }
      static MakeArray(II, RI) {
        return !0 === RI || void 0 !== II && null != II ? Array.isArray(II) ? II : [II] : null
      }
      static GetPointerPrefix(II) {
        return (0, TI.l)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(II, RI) {
        (0, cI.w)(II, RI)
      }
      static SetReferrerPolicyBehavior(II, RI) {
        RI.referrerPolicy = II
      }
      static get PreprocessUrl() {
        return cI.f.PreprocessUrl
      }
      static set PreprocessUrl(II) {
        cI.f.PreprocessUrl = II
      }
      static LoadImage(II, RI, sI, WI, QI, TI) {
        return (0, cI.l)(II, RI, sI, WI, QI, TI)
      }
      static LoadFile(II, RI, sI, WI, QI, TI) {
        return (0, cI.k)(II, RI, sI, WI, QI, TI)
      }
      static async LoadFileAsync(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((sI, WI) => {
          (0, cI.k)(II, (II => {
            sI(II)
          }), void 0, void 0, RI, ((II, RI) => {
            WI(RI)
          }))
        }))
      }
      static GetAssetUrl(II) {
        if (!II) return "";
        if (WI.AssetBaseUrl && II.startsWith(WI._DefaultAssetsUrl)) {
          const RI = WI.AssetBaseUrl.endsWith("/") ? WI.AssetBaseUrl.slice(0, -1) : WI.AssetBaseUrl;
          return II.replace(WI._DefaultAssetsUrl, RI)
        }
        return II
      }
      static GetBabylonScriptURL(II, RI) {
        if (!II) return "";
        if (II.startsWith(WI._DefaultCdnUrl))
          if (WI.ScriptBaseUrl) {
            const RI = WI.ScriptBaseUrl.endsWith("/") ? WI.ScriptBaseUrl.slice(0, -1) : WI.ScriptBaseUrl;
            II = II.replace(WI._DefaultCdnUrl, RI)
          } else if (WI._CdnVersion) {
          const RI = `${WI._DefaultCdnUrl}/v${WI._CdnVersion}`;
          II.startsWith(RI) || (II = II.replace(WI._DefaultCdnUrl, RI))
        }
        return II = WI.ScriptPreprocessUrl(II), RI && !WI.IsAbsoluteUrl(II) && (II = WI.GetAbsoluteUrl(II)), II
      }
      static LoadBabylonScript(II, RI, sI, QI) {
        II = WI.GetBabylonScriptURL(II), WI.LoadScript(II, RI, sI)
      }
      static async LoadBabylonScriptAsync(II) {
        return II = WI.GetBabylonScriptURL(II), await WI.LoadScriptAsync(II)
      }
      static _LoadScriptNative(II, RI, sI, QI) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const II = "Loading a script as an ES module is not supported in Babylon Native";
            return void sI?.(II, new Error(II))
          }
          WI.LoadFile(II, (II => {
            try {
              Function(II).apply(null), RI && RI()
            } catch (WI) {
              sI && sI("LoadScript Error", WI)
            }
          }), void 0, void 0, !1, ((II, RI) => {
            sI && sI("LoadScript Error", RI)
          }))
        }
      }
      static _LoadScriptWeb(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(II), RI && RI()
          } catch (MI) {
            sI?.(`Unable to load script '${II}' in worker`, MI)
          }
          return
        }
        if (!(0, TI.l)()) return void sI?.(`Cannot load script '${II}' outside of a window or a worker`);
        const eI = document.getElementsByTagName("head")[0],
          gI = document.createElement("script");
        QI ? (gI.setAttribute("type", "module"), gI.innerText = II) : (gI.setAttribute("type", "text/javascript"), gI.setAttribute("src", II)), WI && (gI.id = WI), gI.onload = () => {
          RI && RI()
        }, gI.onerror = RI => {
          sI && sI(`Unable to load script '${II}'`, RI)
        }, eI.appendChild(gI)
      }
      static async LoadScriptAsync(II, RI) {
        return await new Promise(((sI, WI) => {
          this.LoadScript(II, (() => {
            sI()
          }), ((II, RI) => {
            WI(RI || new Error(II))
          }), RI)
        }))
      }
      static ReadFileAsDataURL(II, RI, sI) {
        const WI = new FileReader,
          TI = {
            onCompleteObservable: new QI.d,
            abort: () => WI.abort()
          };
        return WI.onloadend = () => {
          TI.onCompleteObservable.notifyObservers(TI)
        }, WI.onload = II => {
          RI(II.target.result)
        }, WI.onprogress = sI, WI.readAsDataURL(II), TI
      }
      static ReadFile(II, RI, sI, WI, QI) {
        return (0, cI.n)(II, RI, sI, WI, QI)
      }
      static FileAsURL(II) {
        const RI = new Blob([II]);
        return window.URL.createObjectURL(RI)
      }
      static Format(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return II.toFixed(RI)
      }
      static DeepCopy(II, RI, sI, WI) {
        gI.c.DeepCopy(II, RI, sI, WI)
      }
      static IsEmpty(II) {
        for (const RI in II)
          if (Object.prototype.hasOwnProperty.call(II, RI)) return !1;
        return !0
      }
      static RegisterTopRootEvents(II, RI) {
        for (let WI = 0; WI < RI.length; WI++) {
          const QI = RI[WI];
          II.addEventListener(QI.name, QI.handler, !1);
          try {
            window.parent && window.parent.addEventListener(QI.name, QI.handler, !1)
          } catch (sI) {}
        }
      }
      static UnregisterTopRootEvents(II, RI) {
        for (let WI = 0; WI < RI.length; WI++) {
          const QI = RI[WI];
          II.removeEventListener(QI.name, QI.handler);
          try {
            II.parent && II.parent.removeEventListener(QI.name, QI.handler)
          } catch (sI) {}
        }
      }
      static async DumpFramebuffer(II, RI, sI, WI) {
        throw (0, OI.l)("DumpTools")
      }
      static DumpData(II, RI, sI, WI) {
        throw (0, OI.l)("DumpTools")
      }
      static async DumpDataAsync(II, RI, sI) {
        throw (0, OI.l)("DumpTools")
      }
      static _IsOffScreenCanvas(II) {
        return void 0 !== II.convertToBlob
      }
      static ToBlob(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          QI = arguments.length > 3 ? arguments[3] : void 0;
        WI._IsOffScreenCanvas(II) || II.toBlob || (II.toBlob = function(II, RI, sI) {
          setTimeout((() => {
            const WI = atob(this.toDataURL(RI, sI).split(",")[1]),
              QI = WI.length,
              TI = new Uint8Array(QI);
            for (let II = 0; II < QI; II++) TI[II] = WI.charCodeAt(II);
            II(new Blob([TI]))
          }))
        }), WI._IsOffScreenCanvas(II) ? II.convertToBlob({
          type: sI,
          quality: QI
        }).then((II => RI(II))) : II.toBlob((function(II) {
          RI(II)
        }), sI, QI)
      }
      static DownloadBlob(II, RI) {
        if ("download" in document.createElement("a")) {
          if (!RI) {
            const II = new Date;
            RI = "screenshot_" + ((II.getFullYear() + "-" + (II.getMonth() + 1)).slice(2) + "-" + II.getDate() + "_" + II.getHours() + "-" + ("0" + II.getMinutes()).slice(-2)) + ".png"
          }
          WI.Download(II, RI)
        } else if (II && "undefined" !== typeof URL) {
          const RI = URL.createObjectURL(II),
            sI = window.open("");
          if (!sI) return;
          const WI = sI.document.createElement("img");
          WI.onload = function() {
            URL.revokeObjectURL(RI)
          }, WI.src = RI, sI.document.body.appendChild(WI)
        }
      }
      static EncodeScreenshotCanvasData(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          QI = arguments.length > 3 ? arguments[3] : void 0,
          TI = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof QI && RI) {
          if (RI) {
            if (WI._IsOffScreenCanvas(II)) return void II.convertToBlob({
              type: sI,
              quality: TI
            }).then((II => {
              const sI = new FileReader;
              sI.readAsDataURL(II), sI.onloadend = () => {
                const II = sI.result;
                RI(II)
              }
            }));
            const QI = II.toDataURL(sI, TI);
            RI(QI)
          }
        } else this.ToBlob(II, (function(II) {
          II && WI.DownloadBlob(II, QI), RI && RI("")
        }), sI, TI)
      }
      static Download(II, RI) {
        if ("undefined" === typeof URL) return;
        const sI = window.URL.createObjectURL(II),
          WI = document.createElement("a");
        document.body.appendChild(WI), WI.style.display = "none", WI.href = sI, WI.download = RI, WI.addEventListener("click", (() => {
          WI.parentElement && WI.parentElement.removeChild(WI)
        })), WI.click(), window.URL.revokeObjectURL(sI)
      }
      static BackCompatCameraNoPreventDefault(II) {
        return "boolean" === typeof II[0] ? II[0] : "boolean" === typeof II[1] && II[1]
      }
      static CreateScreenshot(II, RI, sI, WI) {
        throw (0, OI.l)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(II, RI, sI) {
        throw (0, OI.l)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(II, RI, sI, WI) {
        throw (0, OI.l)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(II, RI, sI) {
        throw (0, OI.l)("ScreenshotTools")
      }
      static RandomId() {
        return (0, qI.e)()
      }
      static IsBase64(II) {
        return (0, cI.i)(II)
      }
      static DecodeBase64(II) {
        return (0, cI.d)(II)
      }
      static get errorsCount() {
        return eI.c.errorsCount
      }
      static Log(II) {
        eI.c.Log(II)
      }
      static Warn(II) {
        eI.c.Warn(II)
      }
      static Error(II) {
        eI.c.Error(II)
      }
      static get LogCache() {
        return eI.c.LogCache
      }
      static ClearLogCache() {
        eI.c.ClearLogCache()
      }
      static set LogLevels(II) {
        eI.c.LogLevels = II
      }
      static set PerformanceLogLevel(II) {
        (II & WI.PerformanceUserMarkLogLevel) !== WI.PerformanceUserMarkLogLevel ? (II & WI.PerformanceConsoleLogLevel) !== WI.PerformanceConsoleLogLevel ? (WI.StartPerformanceCounter = WI._StartPerformanceCounterDisabled, WI.EndPerformanceCounter = WI._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), WI.StartPerformanceCounter = WI._StartMarkNative, WI.EndPerformanceCounter = WI._EndMarkNative) : (WI.StartPerformanceCounter = WI._StartPerformanceConsole, WI.EndPerformanceCounter = WI._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), WI.StartPerformanceCounter = WI._StartMarkNative, WI.EndPerformanceCounter = WI._EndMarkNative) : (WI.StartPerformanceCounter = WI._StartUserMark, WI.EndPerformanceCounter = WI._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(II, RI) {}
      static _EndPerformanceCounterDisabled(II, RI) {}
      static _StartUserMark(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!WI._Performance) {
          if (!(0, TI.l)()) return;
          WI._Performance = window.performance
        }
        RI && WI._Performance.mark && WI._Performance.mark(II + "-Begin")
      }
      static _EndUserMark(II) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && WI._Performance.mark && (WI._Performance.mark(II + "-End"), WI._Performance.measure(II, II + "-Begin", II + "-End"))
      }
      static _StartPerformanceConsole(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        RI && (WI._StartUserMark(II, RI), console.time && console.time(II))
      }
      static _EndPerformanceConsole(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        RI && (WI._EndUserMark(II, RI), console.timeEnd(II))
      }
      static _StartMarkNative(II) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (WI._NativePerformanceCounterHandles.has(II)) WI.Warn(`Performance counter with name ${II} is already started.`);
          else {
            const RI = _native.startPerformanceCounter(II);
            WI._NativePerformanceCounterHandles.set(II, RI)
          }
      }
      static _EndMarkNative(II) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const RI = WI._NativePerformanceCounterHandles.get(II);
          RI ? (_native.endPerformanceCounter(RI), WI._NativePerformanceCounterHandles.delete(II)) : WI.Warn(`Performance counter with name ${II} was not started.`)
        }
      }
      static get Now() {
        return MI.d.Now
      }
      static GetClassName(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = null;
        if (!RI && II.getClassName) sI = II.getClassName();
        else {
          if (II instanceof Object) {
            sI = (RI ? II : Object.getPrototypeOf(II)).constructor.__bjsclassName__
          }
          sI || (sI = typeof II)
        }
        return sI
      }
      static First(II, RI) {
        for (const sI of II)
          if (RI(sI)) return sI;
        return null
      }
      static getFullClassName(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = null,
          WI = null;
        if (!RI && II.getClassName) sI = II.getClassName();
        else {
          if (II instanceof Object) {
            const QI = RI ? II : Object.getPrototypeOf(II);
            sI = QI.constructor.__bjsclassName__, WI = QI.constructor.__bjsmoduleName__
          }
          sI || (sI = typeof II)
        }
        return sI ? (null != WI ? WI + "." : "") + sI : null
      }
      static async DelayAsync(II) {
        await new Promise((RI => {
          setTimeout((() => {
            RI()
          }), II)
        }))
      }
      static IsSafari() {
        return !!(0, TI.i)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function EI(II, RI) {
      return sI => {
        sI.__bjsclassName__ = II, sI.__bjsmoduleName__ = null != RI ? RI : null
      }
    }
    WI = wI, wI.AssetBaseUrl = "", wI.UseCustomRequestHeaders = !1, wI.CustomRequestHeaders = lI.c.CustomRequestHeaders, wI.GetDOMTextContent = TI.b, wI._DefaultCdnUrl = "https://cdn.babylonjs.com", wI._CdnVersion = "9.28.0", wI._DefaultAssetsUrl = "https://assets.babylonjs.com/core", wI.LoadScript = "undefined" === typeof _native ? WI._LoadScriptWeb : WI._LoadScriptNative, wI.GetAbsoluteUrl = "object" === typeof document ? II => {
      const RI = document.createElement("a");
      return RI.href = II, RI.href
    } : "function" === typeof URL && "object" === typeof location ? II => new URL(II, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, wI.NoneLogLevel = eI.c.NoneLogLevel, wI.MessageLogLevel = eI.c.MessageLogLevel, wI.WarningLogLevel = eI.c.WarningLogLevel, wI.ErrorLogLevel = eI.c.ErrorLogLevel, wI.AllLogLevel = eI.c.AllLogLevel, wI.IsWindowObjectExist = TI.l, wI.PerformanceNoneLogLevel = 0, wI.PerformanceUserMarkLogLevel = 1, wI.PerformanceConsoleLogLevel = 2, wI._NativePerformanceCounterHandles = new Map, wI.StartPerformanceCounter = WI._StartPerformanceCounterDisabled, wI.EndPerformanceCounter = WI._EndPerformanceCounterDisabled;
    class kI {
      constructor(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = II, this.index = WI - 1, this._done = !1, this._fn = RI, this._successCallback = sI
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(II, RI, sI) {
        const WI = new kI(II, RI, sI, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return WI.executeNext(), WI
      }
      static SyncAsyncForLoop(II, RI, sI, WI, QI) {
        let TI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return kI.Run(Math.ceil(II / RI), (WI => {
          QI && QI() ? WI.breakLoop() : setTimeout((() => {
            for (let TI = 0; TI < RI; ++TI) {
              const eI = WI.index * RI + TI;
              if (eI >= II) break;
              if (sI(eI), QI && QI()) {
                WI.breakLoop();
                break
              }
            }
            WI.executeNext()
          }), TI)
        }), WI)
      }
    }
    let bI = !1;

    function xI() {
      bI || (bI = !0, wI.Mix = XI.h, wI.IsExponentOfTwo = XI.f, AI.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);