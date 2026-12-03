export const id = 317;
export const ids = [317];
export const modules = {
  43863: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = FU(42047),
      aU = FU(40440);
    class gU {
      static Instantiate(UU) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[UU]) return this.RegisteredExternalClasses[UU];
        const uU = (0, aU.c)(UU);
        if (uU) return uU;
        tU.c.Warn(UU + " not found, you may have missed an import.");
        const FU = UU.split(".");
        let gU = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let tU = 0, aU = FU.length; tU < aU; tU++) gU = gU[FU[tU]];
        return "function" !== typeof gU ? null : gU
      }
    }
    gU.RegisteredExternalClasses = {}
  },
  43681: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(43644);
    class aU {
      static get Now() {
        return (0, tU.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  43705: (UU, uU, FU) => {
    function tU(UU) {
      let uU = 1;
      do {
        uU *= 2
      } while (uU < UU);
      return uU === UU
    }

    function aU(UU, uU, FU) {
      return UU * (1 - FU) + uU * FU
    }

    function gU(UU) {
      const uU = pU(UU),
        FU = nU(UU);
      return uU - UU > UU - FU ? FU : uU
    }

    function pU(UU) {
      return UU--, UU |= UU >> 1, UU |= UU >> 2, UU |= UU >> 4, UU |= UU >> 8, UU |= UU >> 16, ++UU
    }

    function nU(UU) {
      return UU |= UU >> 1, UU |= UU >> 2, UU |= UU >> 4, UU |= UU >> 8, (UU |= UU >> 16) - (UU >> 1)
    }

    function NU(UU, uU) {
      let FU;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          FU = nU(UU);
          break;
        case 2:
          FU = gU(UU);
          break;
        default:
          FU = pU(UU)
      }
      return Math.min(FU, uU)
    }
    FU.d(uU, {
      b: () => nU,
      c: () => NU,
      g: () => tU,
      j: () => aU,
      l: () => gU
    })
  },
  43859: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => CU,
      f: () => iU,
      i: () => bU,
      m: () => qU
    });
    var tU, aU = FU(40427),
      gU = FU(43644),
      pU = FU(42047),
      nU = FU(42042),
      NU = FU(43681),
      dU = FU(43658),
      AU = FU(43813),
      oU = FU(40425),
      WU = FU(43811),
      KU = FU(43664),
      xU = FU(43863),
      LU = FU(41232),
      eU = FU(43705);
    class bU {
      static get BaseUrl() {
        return WU.c.BaseUrl
      }
      static set BaseUrl(UU) {
        WU.c.BaseUrl = UU
      }
      static get CleanUrl() {
        return WU.c.CleanUrl
      }
      static set CleanUrl(UU) {
        WU.c.CleanUrl = UU
      }
      static IsAbsoluteUrl(UU) {
        return 0 === UU.indexOf("//") || -1 !== UU.indexOf("://") && (-1 !== UU.indexOf(".") && (-1 !== UU.indexOf("/") && (!(UU.indexOf(":") > UU.indexOf("/")) && (UU.indexOf("://") < UU.indexOf(".") || (0 === UU.indexOf("data:") || 0 === UU.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(UU) {
        WU.c.ScriptBaseUrl = UU
      }
      static get ScriptBaseUrl() {
        return WU.c.ScriptBaseUrl
      }
      static set CDNBaseUrl(UU) {
        tU.ScriptBaseUrl = UU, tU.AssetBaseUrl = UU
      }
      static set ScriptPreprocessUrl(UU) {
        WU.c.ScriptPreprocessUrl = UU
      }
      static get ScriptPreprocessUrl() {
        return WU.c.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return WU.c.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(UU) {
        WU.c.DefaultRetryStrategy = UU
      }
      static get CorsBehavior() {
        return WU.c.CorsBehavior
      }
      static set CorsBehavior(UU) {
        WU.c.CorsBehavior = UU
      }
      static get UseFallbackTexture() {
        return oU.e.UseFallbackTexture
      }
      static set UseFallbackTexture(UU) {
        oU.e.UseFallbackTexture = UU
      }
      static get RegisteredExternalClasses() {
        return xU.b.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(UU) {
        xU.b.RegisteredExternalClasses = UU
      }
      static get fallbackTexture() {
        return oU.e.FallbackTexture
      }
      static set fallbackTexture(UU) {
        oU.e.FallbackTexture = UU
      }
      static FetchToRef(UU, uU, FU, tU, aU, gU) {
        const pU = 4 * ((Math.abs(UU) * FU % FU | 0) + (Math.abs(uU) * tU % tU | 0) * FU);
        gU.r = aU[pU] / 255, gU.g = aU[pU + 1] / 255, gU.b = aU[pU + 2] / 255, gU.a = aU[pU + 3] / 255
      }
      static Mix(UU, uU, FU) {
        return 0
      }
      static Instantiate(UU) {
        return xU.b.Instantiate(UU)
      }
      static SetImmediate(UU) {
        KU.b.SetImmediate(UU)
      }
      static IsExponentOfTwo(UU) {
        return !0
      }
      static FloatRound(UU) {
        return Math.fround(UU)
      }
      static GetFilename(UU) {
        const uU = UU.lastIndexOf("/");
        return uU < 0 ? UU : UU.substring(uU + 1)
      }
      static GetFolderPath(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const FU = UU.lastIndexOf("/");
        return FU < 0 ? uU ? UU : "" : UU.substring(0, FU + 1)
      }
      static ToDegrees(UU) {
        return 180 * UU / Math.PI
      }
      static ToRadians(UU) {
        return UU * Math.PI / 180
      }
      static SmoothAngleChange(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const tU = this.ToRadians(UU),
          aU = this.ToRadians(uU);
        return this.ToDegrees(Math.atan2((1 - FU) * Math.sin(aU) + FU * Math.sin(tU), (1 - FU) * Math.cos(aU) + FU * Math.cos(tU)))
      }
      static MakeArray(UU, uU) {
        return !0 === uU || void 0 !== UU && null != UU ? Array.isArray(UU) ? UU : [UU] : null
      }
      static GetPointerPrefix(UU) {
        return (0, gU.l)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(UU, uU) {
        (0, WU.A)(UU, uU)
      }
      static SetReferrerPolicyBehavior(UU, uU) {
        uU.referrerPolicy = UU
      }
      static get PreprocessUrl() {
        return WU.c.PreprocessUrl
      }
      static set PreprocessUrl(UU) {
        WU.c.PreprocessUrl = UU
      }
      static LoadImage(UU, uU, FU, tU, aU, gU) {
        return (0, WU.o)(UU, uU, FU, tU, aU, gU)
      }
      static LoadFile(UU, uU, FU, tU, aU, gU) {
        return (0, WU.k)(UU, uU, FU, tU, aU, gU)
      }
      static async LoadFileAsync(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((FU, tU) => {
          (0, WU.k)(UU, (UU => {
            FU(UU)
          }), void 0, void 0, uU, ((UU, uU) => {
            tU(uU)
          }))
        }))
      }
      static GetAssetUrl(UU) {
        if (!UU) return "";
        if (tU.AssetBaseUrl && UU.startsWith(tU._DefaultAssetsUrl)) {
          const uU = tU.AssetBaseUrl.endsWith("/") ? tU.AssetBaseUrl.slice(0, -1) : tU.AssetBaseUrl;
          return UU.replace(tU._DefaultAssetsUrl, uU)
        }
        return UU
      }
      static GetBabylonScriptURL(UU, uU) {
        if (!UU) return "";
        if (UU.startsWith(tU._DefaultCdnUrl))
          if (tU.ScriptBaseUrl) {
            const uU = tU.ScriptBaseUrl.endsWith("/") ? tU.ScriptBaseUrl.slice(0, -1) : tU.ScriptBaseUrl;
            UU = UU.replace(tU._DefaultCdnUrl, uU)
          } else if (tU._CdnVersion) {
          const uU = `${tU._DefaultCdnUrl}/v${tU._CdnVersion}`;
          UU.startsWith(uU) || (UU = UU.replace(tU._DefaultCdnUrl, uU))
        }
        return UU = tU.ScriptPreprocessUrl(UU), uU && !tU.IsAbsoluteUrl(UU) && (UU = tU.GetAbsoluteUrl(UU)), UU
      }
      static LoadBabylonScript(UU, uU, FU, aU) {
        UU = tU.GetBabylonScriptURL(UU), tU.LoadScript(UU, uU, FU)
      }
      static async LoadBabylonScriptAsync(UU) {
        return UU = tU.GetBabylonScriptURL(UU), await tU.LoadScriptAsync(UU)
      }
      static _LoadScriptNative(UU, uU, FU, aU) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const UU = "Loading a script as an ES module is not supported in Babylon Native";
            return void FU?.(UU, new Error(UU))
          }
          tU.LoadFile(UU, (UU => {
            try {
              Function(UU).apply(null), uU && uU()
            } catch (tU) {
              FU && FU("LoadScript Error", tU)
            }
          }), void 0, void 0, !1, ((UU, uU) => {
            FU && FU("LoadScript Error", uU)
          }))
        }
      }
      static _LoadScriptWeb(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(UU), uU && uU()
          } catch (NU) {
            FU?.(`Unable to load script '${UU}' in worker`, NU)
          }
          return
        }
        if (!(0, gU.l)()) return void FU?.(`Cannot load script '${UU}' outside of a window or a worker`);
        const pU = document.getElementsByTagName("head")[0],
          nU = document.createElement("script");
        aU ? (nU.setAttribute("type", "module"), nU.innerText = UU) : (nU.setAttribute("type", "text/javascript"), nU.setAttribute("src", UU)), tU && (nU.id = tU), nU.onload = () => {
          uU && uU()
        }, nU.onerror = uU => {
          FU && FU(`Unable to load script '${UU}'`, uU)
        }, pU.appendChild(nU)
      }
      static async LoadScriptAsync(UU, uU) {
        return await new Promise(((FU, tU) => {
          this.LoadScript(UU, (() => {
            FU()
          }), ((UU, uU) => {
            tU(uU || new Error(UU))
          }), uU)
        }))
      }
      static ReadFileAsDataURL(UU, uU, FU) {
        const tU = new FileReader,
          gU = {
            onCompleteObservable: new aU.c,
            abort: () => tU.abort()
          };
        return tU.onloadend = () => {
          gU.onCompleteObservable.notifyObservers(gU)
        }, tU.onload = UU => {
          uU(UU.target.result)
        }, tU.onprogress = FU, tU.readAsDataURL(UU), gU
      }
      static ReadFile(UU, uU, FU, tU, aU) {
        return (0, WU.q)(UU, uU, FU, tU, aU)
      }
      static FileAsURL(UU) {
        const uU = new Blob([UU]);
        return window.URL.createObjectURL(uU)
      }
      static Format(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return UU.toFixed(uU)
      }
      static DeepCopy(UU, uU, FU, tU) {
        nU.e.DeepCopy(UU, uU, FU, tU)
      }
      static IsEmpty(UU) {
        for (const uU in UU)
          if (Object.prototype.hasOwnProperty.call(UU, uU)) return !1;
        return !0
      }
      static RegisterTopRootEvents(UU, uU) {
        for (let tU = 0; tU < uU.length; tU++) {
          const aU = uU[tU];
          UU.addEventListener(aU.name, aU.handler, !1);
          try {
            window.parent && window.parent.addEventListener(aU.name, aU.handler, !1)
          } catch (FU) {}
        }
      }
      static UnregisterTopRootEvents(UU, uU) {
        for (let tU = 0; tU < uU.length; tU++) {
          const aU = uU[tU];
          UU.removeEventListener(aU.name, aU.handler);
          try {
            UU.parent && UU.parent.removeEventListener(aU.name, aU.handler)
          } catch (FU) {}
        }
      }
      static async DumpFramebuffer(UU, uU, FU, tU) {
        throw (0, dU.i)("DumpTools")
      }
      static DumpData(UU, uU, FU, tU) {
        throw (0, dU.i)("DumpTools")
      }
      static async DumpDataAsync(UU, uU, FU) {
        throw (0, dU.i)("DumpTools")
      }
      static _IsOffScreenCanvas(UU) {
        return void 0 !== UU.convertToBlob
      }
      static ToBlob(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          aU = arguments.length > 3 ? arguments[3] : void 0;
        tU._IsOffScreenCanvas(UU) || UU.toBlob || (UU.toBlob = function(UU, uU, FU) {
          setTimeout((() => {
            const tU = atob(this.toDataURL(uU, FU).split(",")[1]),
              aU = tU.length,
              gU = new Uint8Array(aU);
            for (let UU = 0; UU < aU; UU++) gU[UU] = tU.charCodeAt(UU);
            UU(new Blob([gU]))
          }))
        }), tU._IsOffScreenCanvas(UU) ? UU.convertToBlob({
          type: FU,
          quality: aU
        }).then((UU => uU(UU))) : UU.toBlob((function(UU) {
          uU(UU)
        }), FU, aU)
      }
      static DownloadBlob(UU, uU) {
        if ("download" in document.createElement("a")) {
          if (!uU) {
            const UU = new Date;
            uU = "screenshot_" + ((UU.getFullYear() + "-" + (UU.getMonth() + 1)).slice(2) + "-" + UU.getDate() + "_" + UU.getHours() + "-" + ("0" + UU.getMinutes()).slice(-2)) + ".png"
          }
          tU.Download(UU, uU)
        } else if (UU && "undefined" !== typeof URL) {
          const uU = URL.createObjectURL(UU),
            FU = window.open("");
          if (!FU) return;
          const tU = FU.document.createElement("img");
          tU.onload = function() {
            URL.revokeObjectURL(uU)
          }, tU.src = uU, FU.document.body.appendChild(tU)
        }
      }
      static EncodeScreenshotCanvasData(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          aU = arguments.length > 3 ? arguments[3] : void 0,
          gU = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof aU && uU) {
          if (uU) {
            if (tU._IsOffScreenCanvas(UU)) return void UU.convertToBlob({
              type: FU,
              quality: gU
            }).then((UU => {
              const FU = new FileReader;
              FU.readAsDataURL(UU), FU.onloadend = () => {
                const UU = FU.result;
                uU(UU)
              }
            }));
            const aU = UU.toDataURL(FU, gU);
            uU(aU)
          }
        } else this.ToBlob(UU, (function(UU) {
          UU && tU.DownloadBlob(UU, aU), uU && uU("")
        }), FU, gU)
      }
      static Download(UU, uU) {
        if ("undefined" === typeof URL) return;
        const FU = window.URL.createObjectURL(UU),
          tU = document.createElement("a");
        document.body.appendChild(tU), tU.style.display = "none", tU.href = FU, tU.download = uU, tU.addEventListener("click", (() => {
          tU.parentElement && tU.parentElement.removeChild(tU)
        })), tU.click(), window.URL.revokeObjectURL(FU)
      }
      static BackCompatCameraNoPreventDefault(UU) {
        return "boolean" === typeof UU[0] ? UU[0] : "boolean" === typeof UU[1] && UU[1]
      }
      static CreateScreenshot(UU, uU, FU, tU) {
        throw (0, dU.i)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(UU, uU, FU) {
        throw (0, dU.i)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(UU, uU, FU, tU) {
        throw (0, dU.i)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(UU, uU, FU) {
        throw (0, dU.i)("ScreenshotTools")
      }
      static RandomId() {
        return (0, LU.d)()
      }
      static IsBase64(UU) {
        return (0, WU.h)(UU)
      }
      static DecodeBase64(UU) {
        return (0, WU.b)(UU)
      }
      static get errorsCount() {
        return pU.c.errorsCount
      }
      static Log(UU) {
        pU.c.Log(UU)
      }
      static Warn(UU) {
        pU.c.Warn(UU)
      }
      static Error(UU) {
        pU.c.Error(UU)
      }
      static get LogCache() {
        return pU.c.LogCache
      }
      static ClearLogCache() {
        pU.c.ClearLogCache()
      }
      static set LogLevels(UU) {
        pU.c.LogLevels = UU
      }
      static set PerformanceLogLevel(UU) {
        (UU & tU.PerformanceUserMarkLogLevel) !== tU.PerformanceUserMarkLogLevel ? (UU & tU.PerformanceConsoleLogLevel) !== tU.PerformanceConsoleLogLevel ? (tU.StartPerformanceCounter = tU._StartPerformanceCounterDisabled, tU.EndPerformanceCounter = tU._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), tU.StartPerformanceCounter = tU._StartMarkNative, tU.EndPerformanceCounter = tU._EndMarkNative) : (tU.StartPerformanceCounter = tU._StartPerformanceConsole, tU.EndPerformanceCounter = tU._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), tU.StartPerformanceCounter = tU._StartMarkNative, tU.EndPerformanceCounter = tU._EndMarkNative) : (tU.StartPerformanceCounter = tU._StartUserMark, tU.EndPerformanceCounter = tU._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(UU, uU) {}
      static _EndPerformanceCounterDisabled(UU, uU) {}
      static _StartUserMark(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!tU._Performance) {
          if (!(0, gU.l)()) return;
          tU._Performance = window.performance
        }
        uU && tU._Performance.mark && tU._Performance.mark(UU + "-Begin")
      }
      static _EndUserMark(UU) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && tU._Performance.mark && (tU._Performance.mark(UU + "-End"), tU._Performance.measure(UU, UU + "-Begin", UU + "-End"))
      }
      static _StartPerformanceConsole(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        uU && (tU._StartUserMark(UU, uU), console.time && console.time(UU))
      }
      static _EndPerformanceConsole(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        uU && (tU._EndUserMark(UU, uU), console.timeEnd(UU))
      }
      static _StartMarkNative(UU) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (tU._NativePerformanceCounterHandles.has(UU)) tU.Warn(`Performance counter with name ${UU} is already started.`);
          else {
            const uU = _native.startPerformanceCounter(UU);
            tU._NativePerformanceCounterHandles.set(UU, uU)
          }
      }
      static _EndMarkNative(UU) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const uU = tU._NativePerformanceCounterHandles.get(UU);
          uU ? (_native.endPerformanceCounter(uU), tU._NativePerformanceCounterHandles.delete(UU)) : tU.Warn(`Performance counter with name ${UU} was not started.`)
        }
      }
      static get Now() {
        return NU.b.Now
      }
      static GetClassName(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = null;
        if (!uU && UU.getClassName) FU = UU.getClassName();
        else {
          if (UU instanceof Object) {
            FU = (uU ? UU : Object.getPrototypeOf(UU)).constructor.__bjsclassName__
          }
          FU || (FU = typeof UU)
        }
        return FU
      }
      static First(UU, uU) {
        for (const FU of UU)
          if (uU(FU)) return FU;
        return null
      }
      static getFullClassName(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = null,
          tU = null;
        if (!uU && UU.getClassName) FU = UU.getClassName();
        else {
          if (UU instanceof Object) {
            const aU = uU ? UU : Object.getPrototypeOf(UU);
            FU = aU.constructor.__bjsclassName__, tU = aU.constructor.__bjsmoduleName__
          }
          FU || (FU = typeof UU)
        }
        return FU ? (null != tU ? tU + "." : "") + FU : null
      }
      static async DelayAsync(UU) {
        await new Promise((uU => {
          setTimeout((() => {
            uU()
          }), UU)
        }))
      }
      static IsSafari() {
        return !!(0, gU.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function qU(UU, uU) {
      return FU => {
        FU.__bjsclassName__ = UU, FU.__bjsmoduleName__ = null != uU ? uU : null
      }
    }
    tU = bU, bU.AssetBaseUrl = "", bU.UseCustomRequestHeaders = !1, bU.CustomRequestHeaders = AU.b.CustomRequestHeaders, bU.GetDOMTextContent = gU.e, bU._DefaultCdnUrl = "https://cdn.babylonjs.com", bU._CdnVersion = "9.28.0", bU._DefaultAssetsUrl = "https://assets.babylonjs.com/core", bU.LoadScript = "undefined" === typeof _native ? tU._LoadScriptWeb : tU._LoadScriptNative, bU.GetAbsoluteUrl = "object" === typeof document ? UU => {
      const uU = document.createElement("a");
      return uU.href = UU, uU.href
    } : "function" === typeof URL && "object" === typeof location ? UU => new URL(UU, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, bU.NoneLogLevel = pU.c.NoneLogLevel, bU.MessageLogLevel = pU.c.MessageLogLevel, bU.WarningLogLevel = pU.c.WarningLogLevel, bU.ErrorLogLevel = pU.c.ErrorLogLevel, bU.AllLogLevel = pU.c.AllLogLevel, bU.IsWindowObjectExist = gU.l, bU.PerformanceNoneLogLevel = 0, bU.PerformanceUserMarkLogLevel = 1, bU.PerformanceConsoleLogLevel = 2, bU._NativePerformanceCounterHandles = new Map, bU.StartPerformanceCounter = tU._StartPerformanceCounterDisabled, bU.EndPerformanceCounter = tU._EndPerformanceCounterDisabled;
    class CU {
      constructor(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = UU, this.index = tU - 1, this._done = !1, this._fn = uU, this._successCallback = FU
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(UU, uU, FU) {
        const tU = new CU(UU, uU, FU, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return tU.executeNext(), tU
      }
      static SyncAsyncForLoop(UU, uU, FU, tU, aU) {
        let gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return CU.Run(Math.ceil(UU / uU), (tU => {
          aU && aU() ? tU.breakLoop() : setTimeout((() => {
            for (let gU = 0; gU < uU; ++gU) {
              const pU = tU.index * uU + gU;
              if (pU >= UU) break;
              if (FU(pU), aU && aU()) {
                tU.breakLoop();
                break
              }
            }
            tU.executeNext()
          }), gU)
        }), tU)
      }
    }
    let vU = !1;

    function iU() {
      vU || (vU = !0, bU.Mix = eU.j, bU.IsExponentOfTwo = eU.g, oU.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);