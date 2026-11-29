export const id = 291;
export const ids = [291];
export const modules = {
  42071: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX
    });
    var fX = CX(40278),
      aX = CX(38593);
    class nX {
      static Instantiate(XX) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[XX]) return this.RegisteredExternalClasses[XX];
        const RX = (0, aX.e)(XX);
        if (RX) return RX;
        fX.e.Warn(XX + " not found, you may have missed an import.");
        const CX = XX.split(".");
        let nX = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let fX = 0, aX = CX.length; fX < aX; fX++) nX = nX[CX[fX]];
        return "function" !== typeof nX ? null : nX
      }
    }
    nX.RegisteredExternalClasses = {}
  },
  41882: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX
    });
    var fX = CX(41840);
    class aX {
      static get Now() {
        return (0, fX.j)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  41911: (XX, RX, CX) => {
    function fX(XX) {
      let RX = 1;
      do {
        RX *= 2
      } while (RX < XX);
      return RX === XX
    }

    function aX(XX, RX, CX) {
      return XX * (1 - CX) + RX * CX
    }

    function nX(XX) {
      const RX = AX(XX),
        CX = oX(XX);
      return RX - XX > XX - CX ? CX : RX
    }

    function AX(XX) {
      return XX--, XX |= XX >> 1, XX |= XX >> 2, XX |= XX >> 4, XX |= XX >> 8, XX |= XX >> 16, ++XX
    }

    function oX(XX) {
      return XX |= XX >> 1, XX |= XX >> 2, XX |= XX >> 4, XX |= XX >> 8, (XX |= XX >> 16) - (XX >> 1)
    }

    function iX(XX, RX) {
      let CX;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          CX = oX(XX);
          break;
        case 2:
          CX = nX(XX);
          break;
        default:
          CX = AX(XX)
      }
      return Math.min(CX, RX)
    }
    CX.d(RX, {
      d: () => oX,
      h: () => iX,
      i: () => fX,
      l: () => aX,
      m: () => nX
    })
  },
  42064: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => TX,
      f: () => jX,
      h: () => bX,
      l: () => QX
    });
    var fX, aX = CX(38580),
      nX = CX(41840),
      AX = CX(40278),
      oX = CX(40274),
      iX = CX(41882),
      LX = CX(41861),
      cX = CX(42025),
      dX = CX(38574),
      hX = CX(42016),
      PX = CX(41873),
      GX = CX(42071),
      NX = CX(39424),
      eX = CX(41911);
    class bX {
      static get BaseUrl() {
        return hX.g.BaseUrl
      }
      static set BaseUrl(XX) {
        hX.g.BaseUrl = XX
      }
      static get CleanUrl() {
        return hX.g.CleanUrl
      }
      static set CleanUrl(XX) {
        hX.g.CleanUrl = XX
      }
      static IsAbsoluteUrl(XX) {
        return 0 === XX.indexOf("//") || -1 !== XX.indexOf("://") && (-1 !== XX.indexOf(".") && (-1 !== XX.indexOf("/") && (!(XX.indexOf(":") > XX.indexOf("/")) && (XX.indexOf("://") < XX.indexOf(".") || (0 === XX.indexOf("data:") || 0 === XX.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(XX) {
        hX.g.ScriptBaseUrl = XX
      }
      static get ScriptBaseUrl() {
        return hX.g.ScriptBaseUrl
      }
      static set CDNBaseUrl(XX) {
        fX.ScriptBaseUrl = XX, fX.AssetBaseUrl = XX
      }
      static set ScriptPreprocessUrl(XX) {
        hX.g.ScriptPreprocessUrl = XX
      }
      static get ScriptPreprocessUrl() {
        return hX.g.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return hX.g.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(XX) {
        hX.g.DefaultRetryStrategy = XX
      }
      static get CorsBehavior() {
        return hX.g.CorsBehavior
      }
      static set CorsBehavior(XX) {
        hX.g.CorsBehavior = XX
      }
      static get UseFallbackTexture() {
        return dX.b.UseFallbackTexture
      }
      static set UseFallbackTexture(XX) {
        dX.b.UseFallbackTexture = XX
      }
      static get RegisteredExternalClasses() {
        return GX.c.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(XX) {
        GX.c.RegisteredExternalClasses = XX
      }
      static get fallbackTexture() {
        return dX.b.FallbackTexture
      }
      static set fallbackTexture(XX) {
        dX.b.FallbackTexture = XX
      }
      static FetchToRef(XX, RX, CX, fX, aX, nX) {
        const AX = 4 * ((Math.abs(XX) * CX % CX | 0) + (Math.abs(RX) * fX % fX | 0) * CX);
        nX.r = aX[AX] / 255, nX.g = aX[AX + 1] / 255, nX.b = aX[AX + 2] / 255, nX.a = aX[AX + 3] / 255
      }
      static Mix(XX, RX, CX) {
        return 0
      }
      static Instantiate(XX) {
        return GX.c.Instantiate(XX)
      }
      static SetImmediate(XX) {
        PX.c.SetImmediate(XX)
      }
      static IsExponentOfTwo(XX) {
        return !0
      }
      static FloatRound(XX) {
        return Math.fround(XX)
      }
      static GetFilename(XX) {
        const RX = XX.lastIndexOf("/");
        return RX < 0 ? XX : XX.substring(RX + 1)
      }
      static GetFolderPath(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const CX = XX.lastIndexOf("/");
        return CX < 0 ? RX ? XX : "" : XX.substring(0, CX + 1)
      }
      static ToDegrees(XX) {
        return 180 * XX / Math.PI
      }
      static ToRadians(XX) {
        return XX * Math.PI / 180
      }
      static SmoothAngleChange(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const fX = this.ToRadians(XX),
          aX = this.ToRadians(RX);
        return this.ToDegrees(Math.atan2((1 - CX) * Math.sin(aX) + CX * Math.sin(fX), (1 - CX) * Math.cos(aX) + CX * Math.cos(fX)))
      }
      static MakeArray(XX, RX) {
        return !0 === RX || void 0 !== XX && null != XX ? Array.isArray(XX) ? XX : [XX] : null
      }
      static GetPointerPrefix(XX) {
        return (0, nX.j)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(XX, RX) {
        (0, hX.z)(XX, RX)
      }
      static SetReferrerPolicyBehavior(XX, RX) {
        RX.referrerPolicy = XX
      }
      static get PreprocessUrl() {
        return hX.g.PreprocessUrl
      }
      static set PreprocessUrl(XX) {
        hX.g.PreprocessUrl = XX
      }
      static LoadImage(XX, RX, CX, fX, aX, nX) {
        return (0, hX.r)(XX, RX, CX, fX, aX, nX)
      }
      static LoadFile(XX, RX, CX, fX, aX, nX) {
        return (0, hX.o)(XX, RX, CX, fX, aX, nX)
      }
      static async LoadFileAsync(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((CX, fX) => {
          (0, hX.o)(XX, (XX => {
            CX(XX)
          }), void 0, void 0, RX, ((XX, RX) => {
            fX(RX)
          }))
        }))
      }
      static GetAssetUrl(XX) {
        if (!XX) return "";
        if (fX.AssetBaseUrl && XX.startsWith(fX._DefaultAssetsUrl)) {
          const RX = fX.AssetBaseUrl.endsWith("/") ? fX.AssetBaseUrl.slice(0, -1) : fX.AssetBaseUrl;
          return XX.replace(fX._DefaultAssetsUrl, RX)
        }
        return XX
      }
      static GetBabylonScriptURL(XX, RX) {
        if (!XX) return "";
        if (XX.startsWith(fX._DefaultCdnUrl))
          if (fX.ScriptBaseUrl) {
            const RX = fX.ScriptBaseUrl.endsWith("/") ? fX.ScriptBaseUrl.slice(0, -1) : fX.ScriptBaseUrl;
            XX = XX.replace(fX._DefaultCdnUrl, RX)
          } else if (fX._CdnVersion) {
          const RX = `${fX._DefaultCdnUrl}/v${fX._CdnVersion}`;
          XX.startsWith(RX) || (XX = XX.replace(fX._DefaultCdnUrl, RX))
        }
        return XX = fX.ScriptPreprocessUrl(XX), RX && !fX.IsAbsoluteUrl(XX) && (XX = fX.GetAbsoluteUrl(XX)), XX
      }
      static LoadBabylonScript(XX, RX, CX, aX) {
        XX = fX.GetBabylonScriptURL(XX), fX.LoadScript(XX, RX, CX)
      }
      static async LoadBabylonScriptAsync(XX) {
        return XX = fX.GetBabylonScriptURL(XX), await fX.LoadScriptAsync(XX)
      }
      static _LoadScriptNative(XX, RX, CX, aX) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const XX = "Loading a script as an ES module is not supported in Babylon Native";
            return void CX?.(XX, new Error(XX))
          }
          fX.LoadFile(XX, (XX => {
            try {
              Function(XX).apply(null), RX && RX()
            } catch (fX) {
              CX && CX("LoadScript Error", fX)
            }
          }), void 0, void 0, !1, ((XX, RX) => {
            CX && CX("LoadScript Error", RX)
          }))
        }
      }
      static _LoadScriptWeb(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(XX), RX && RX()
          } catch (iX) {
            CX?.(`Unable to load script '${XX}' in worker`, iX)
          }
          return
        }
        if (!(0, nX.j)()) return void CX?.(`Cannot load script '${XX}' outside of a window or a worker`);
        const AX = document.getElementsByTagName("head")[0],
          oX = document.createElement("script");
        aX ? (oX.setAttribute("type", "module"), oX.innerText = XX) : (oX.setAttribute("type", "text/javascript"), oX.setAttribute("src", XX)), fX && (oX.id = fX), oX.onload = () => {
          RX && RX()
        }, oX.onerror = RX => {
          CX && CX(`Unable to load script '${XX}'`, RX)
        }, AX.appendChild(oX)
      }
      static async LoadScriptAsync(XX, RX) {
        return await new Promise(((CX, fX) => {
          this.LoadScript(XX, (() => {
            CX()
          }), ((XX, RX) => {
            fX(RX || new Error(XX))
          }), RX)
        }))
      }
      static ReadFileAsDataURL(XX, RX, CX) {
        const fX = new FileReader,
          nX = {
            onCompleteObservable: new aX.d,
            abort: () => fX.abort()
          };
        return fX.onloadend = () => {
          nX.onCompleteObservable.notifyObservers(nX)
        }, fX.onload = XX => {
          RX(XX.target.result)
        }, fX.onprogress = CX, fX.readAsDataURL(XX), nX
      }
      static ReadFile(XX, RX, CX, fX, aX) {
        return (0, hX.s)(XX, RX, CX, fX, aX)
      }
      static FileAsURL(XX) {
        const RX = new Blob([XX]);
        return window.URL.createObjectURL(RX)
      }
      static Format(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return XX.toFixed(RX)
      }
      static DeepCopy(XX, RX, CX, fX) {
        oX.e.DeepCopy(XX, RX, CX, fX)
      }
      static IsEmpty(XX) {
        for (const RX in XX)
          if (Object.prototype.hasOwnProperty.call(XX, RX)) return !1;
        return !0
      }
      static RegisterTopRootEvents(XX, RX) {
        for (let fX = 0; fX < RX.length; fX++) {
          const aX = RX[fX];
          XX.addEventListener(aX.name, aX.handler, !1);
          try {
            window.parent && window.parent.addEventListener(aX.name, aX.handler, !1)
          } catch (CX) {}
        }
      }
      static UnregisterTopRootEvents(XX, RX) {
        for (let fX = 0; fX < RX.length; fX++) {
          const aX = RX[fX];
          XX.removeEventListener(aX.name, aX.handler);
          try {
            XX.parent && XX.parent.removeEventListener(aX.name, aX.handler)
          } catch (CX) {}
        }
      }
      static async DumpFramebuffer(XX, RX, CX, fX) {
        throw (0, LX.j)("DumpTools")
      }
      static DumpData(XX, RX, CX, fX) {
        throw (0, LX.j)("DumpTools")
      }
      static async DumpDataAsync(XX, RX, CX) {
        throw (0, LX.j)("DumpTools")
      }
      static _IsOffScreenCanvas(XX) {
        return void 0 !== XX.convertToBlob
      }
      static ToBlob(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          aX = arguments.length > 3 ? arguments[3] : void 0;
        fX._IsOffScreenCanvas(XX) || XX.toBlob || (XX.toBlob = function(XX, RX, CX) {
          setTimeout((() => {
            const fX = atob(this.toDataURL(RX, CX).split(",")[1]),
              aX = fX.length,
              nX = new Uint8Array(aX);
            for (let XX = 0; XX < aX; XX++) nX[XX] = fX.charCodeAt(XX);
            XX(new Blob([nX]))
          }))
        }), fX._IsOffScreenCanvas(XX) ? XX.convertToBlob({
          type: CX,
          quality: aX
        }).then((XX => RX(XX))) : XX.toBlob((function(XX) {
          RX(XX)
        }), CX, aX)
      }
      static DownloadBlob(XX, RX) {
        if ("download" in document.createElement("a")) {
          if (!RX) {
            const XX = new Date;
            RX = "screenshot_" + ((XX.getFullYear() + "-" + (XX.getMonth() + 1)).slice(2) + "-" + XX.getDate() + "_" + XX.getHours() + "-" + ("0" + XX.getMinutes()).slice(-2)) + ".png"
          }
          fX.Download(XX, RX)
        } else if (XX && "undefined" !== typeof URL) {
          const RX = URL.createObjectURL(XX),
            CX = window.open("");
          if (!CX) return;
          const fX = CX.document.createElement("img");
          fX.onload = function() {
            URL.revokeObjectURL(RX)
          }, fX.src = RX, CX.document.body.appendChild(fX)
        }
      }
      static EncodeScreenshotCanvasData(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          aX = arguments.length > 3 ? arguments[3] : void 0,
          nX = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof aX && RX) {
          if (RX) {
            if (fX._IsOffScreenCanvas(XX)) return void XX.convertToBlob({
              type: CX,
              quality: nX
            }).then((XX => {
              const CX = new FileReader;
              CX.readAsDataURL(XX), CX.onloadend = () => {
                const XX = CX.result;
                RX(XX)
              }
            }));
            const aX = XX.toDataURL(CX, nX);
            RX(aX)
          }
        } else this.ToBlob(XX, (function(XX) {
          XX && fX.DownloadBlob(XX, aX), RX && RX("")
        }), CX, nX)
      }
      static Download(XX, RX) {
        if ("undefined" === typeof URL) return;
        const CX = window.URL.createObjectURL(XX),
          fX = document.createElement("a");
        document.body.appendChild(fX), fX.style.display = "none", fX.href = CX, fX.download = RX, fX.addEventListener("click", (() => {
          fX.parentElement && fX.parentElement.removeChild(fX)
        })), fX.click(), window.URL.revokeObjectURL(CX)
      }
      static BackCompatCameraNoPreventDefault(XX) {
        return "boolean" === typeof XX[0] ? XX[0] : "boolean" === typeof XX[1] && XX[1]
      }
      static CreateScreenshot(XX, RX, CX, fX) {
        throw (0, LX.j)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(XX, RX, CX) {
        throw (0, LX.j)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(XX, RX, CX, fX) {
        throw (0, LX.j)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(XX, RX, CX) {
        throw (0, LX.j)("ScreenshotTools")
      }
      static RandomId() {
        return (0, NX.e)()
      }
      static IsBase64(XX) {
        return (0, hX.n)(XX)
      }
      static DecodeBase64(XX) {
        return (0, hX.e)(XX)
      }
      static get errorsCount() {
        return AX.e.errorsCount
      }
      static Log(XX) {
        AX.e.Log(XX)
      }
      static Warn(XX) {
        AX.e.Warn(XX)
      }
      static Error(XX) {
        AX.e.Error(XX)
      }
      static get LogCache() {
        return AX.e.LogCache
      }
      static ClearLogCache() {
        AX.e.ClearLogCache()
      }
      static set LogLevels(XX) {
        AX.e.LogLevels = XX
      }
      static set PerformanceLogLevel(XX) {
        (XX & fX.PerformanceUserMarkLogLevel) !== fX.PerformanceUserMarkLogLevel ? (XX & fX.PerformanceConsoleLogLevel) !== fX.PerformanceConsoleLogLevel ? (fX.StartPerformanceCounter = fX._StartPerformanceCounterDisabled, fX.EndPerformanceCounter = fX._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), fX.StartPerformanceCounter = fX._StartMarkNative, fX.EndPerformanceCounter = fX._EndMarkNative) : (fX.StartPerformanceCounter = fX._StartPerformanceConsole, fX.EndPerformanceCounter = fX._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), fX.StartPerformanceCounter = fX._StartMarkNative, fX.EndPerformanceCounter = fX._EndMarkNative) : (fX.StartPerformanceCounter = fX._StartUserMark, fX.EndPerformanceCounter = fX._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(XX, RX) {}
      static _EndPerformanceCounterDisabled(XX, RX) {}
      static _StartUserMark(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!fX._Performance) {
          if (!(0, nX.j)()) return;
          fX._Performance = window.performance
        }
        RX && fX._Performance.mark && fX._Performance.mark(XX + "-Begin")
      }
      static _EndUserMark(XX) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && fX._Performance.mark && (fX._Performance.mark(XX + "-End"), fX._Performance.measure(XX, XX + "-Begin", XX + "-End"))
      }
      static _StartPerformanceConsole(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        RX && (fX._StartUserMark(XX, RX), console.time && console.time(XX))
      }
      static _EndPerformanceConsole(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        RX && (fX._EndUserMark(XX, RX), console.timeEnd(XX))
      }
      static _StartMarkNative(XX) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (fX._NativePerformanceCounterHandles.has(XX)) fX.Warn(`Performance counter with name ${XX} is already started.`);
          else {
            const RX = _native.startPerformanceCounter(XX);
            fX._NativePerformanceCounterHandles.set(XX, RX)
          }
      }
      static _EndMarkNative(XX) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const RX = fX._NativePerformanceCounterHandles.get(XX);
          RX ? (_native.endPerformanceCounter(RX), fX._NativePerformanceCounterHandles.delete(XX)) : fX.Warn(`Performance counter with name ${XX} was not started.`)
        }
      }
      static get Now() {
        return iX.d.Now
      }
      static GetClassName(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = null;
        if (!RX && XX.getClassName) CX = XX.getClassName();
        else {
          if (XX instanceof Object) {
            CX = (RX ? XX : Object.getPrototypeOf(XX)).constructor.__bjsclassName__
          }
          CX || (CX = typeof XX)
        }
        return CX
      }
      static First(XX, RX) {
        for (const CX of XX)
          if (RX(CX)) return CX;
        return null
      }
      static getFullClassName(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = null,
          fX = null;
        if (!RX && XX.getClassName) CX = XX.getClassName();
        else {
          if (XX instanceof Object) {
            const aX = RX ? XX : Object.getPrototypeOf(XX);
            CX = aX.constructor.__bjsclassName__, fX = aX.constructor.__bjsmoduleName__
          }
          CX || (CX = typeof XX)
        }
        return CX ? (null != fX ? fX + "." : "") + CX : null
      }
      static async DelayAsync(XX) {
        await new Promise((RX => {
          setTimeout((() => {
            RX()
          }), XX)
        }))
      }
      static IsSafari() {
        return !!(0, nX.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function QX(XX, RX) {
      return CX => {
        CX.__bjsclassName__ = XX, CX.__bjsmoduleName__ = null != RX ? RX : null
      }
    }
    fX = bX, bX.AssetBaseUrl = "", bX.UseCustomRequestHeaders = !1, bX.CustomRequestHeaders = cX.c.CustomRequestHeaders, bX.GetDOMTextContent = nX.d, bX._DefaultCdnUrl = "https://cdn.babylonjs.com", bX._CdnVersion = "9.28.0", bX._DefaultAssetsUrl = "https://assets.babylonjs.com/core", bX.LoadScript = "undefined" === typeof _native ? fX._LoadScriptWeb : fX._LoadScriptNative, bX.GetAbsoluteUrl = "object" === typeof document ? XX => {
      const RX = document.createElement("a");
      return RX.href = XX, RX.href
    } : "function" === typeof URL && "object" === typeof location ? XX => new URL(XX, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, bX.NoneLogLevel = AX.e.NoneLogLevel, bX.MessageLogLevel = AX.e.MessageLogLevel, bX.WarningLogLevel = AX.e.WarningLogLevel, bX.ErrorLogLevel = AX.e.ErrorLogLevel, bX.AllLogLevel = AX.e.AllLogLevel, bX.IsWindowObjectExist = nX.j, bX.PerformanceNoneLogLevel = 0, bX.PerformanceUserMarkLogLevel = 1, bX.PerformanceConsoleLogLevel = 2, bX._NativePerformanceCounterHandles = new Map, bX.StartPerformanceCounter = fX._StartPerformanceCounterDisabled, bX.EndPerformanceCounter = fX._EndPerformanceCounterDisabled;
    class TX {
      constructor(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = XX, this.index = fX - 1, this._done = !1, this._fn = RX, this._successCallback = CX
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(XX, RX, CX) {
        const fX = new TX(XX, RX, CX, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return fX.executeNext(), fX
      }
      static SyncAsyncForLoop(XX, RX, CX, fX, aX) {
        let nX = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return TX.Run(Math.ceil(XX / RX), (fX => {
          aX && aX() ? fX.breakLoop() : setTimeout((() => {
            for (let nX = 0; nX < RX; ++nX) {
              const AX = fX.index * RX + nX;
              if (AX >= XX) break;
              if (CX(AX), aX && aX()) {
                fX.breakLoop();
                break
              }
            }
            fX.executeNext()
          }), nX)
        }), fX)
      }
    }
    let uX = !1;

    function jX() {
      uX || (uX = !0, bX.Mix = eX.l, bX.IsExponentOfTwo = eX.i, dX.b.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);