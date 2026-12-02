export const id = 306;
export const ids = [306];
export const modules = {
  43446: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV
    });
    var tV = PV(41666),
      pV = PV(40011);
    class fV {
      static Instantiate(VV) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[VV]) return this.RegisteredExternalClasses[VV];
        const XV = (0, pV.d)(VV);
        if (XV) return XV;
        tV.d.Warn(VV + " not found, you may have missed an import.");
        const PV = VV.split(".");
        let fV = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let tV = 0, pV = PV.length; tV < pV; tV++) fV = fV[PV[tV]];
        return "function" !== typeof fV ? null : fV
      }
    }
    fV.RegisteredExternalClasses = {}
  },
  43247: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(43203);
    class pV {
      static get Now() {
        return (0, tV.k)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  43274: (VV, XV, PV) => {
    function tV(VV) {
      let XV = 1;
      do {
        XV *= 2
      } while (XV < VV);
      return XV === VV
    }

    function pV(VV, XV, PV) {
      return VV * (1 - PV) + XV * PV
    }

    function fV(VV) {
      const XV = IV(VV),
        PV = SV(VV);
      return XV - VV > VV - PV ? PV : XV
    }

    function IV(VV) {
      return VV--, VV |= VV >> 1, VV |= VV >> 2, VV |= VV >> 4, VV |= VV >> 8, VV |= VV >> 16, ++VV
    }

    function SV(VV) {
      return VV |= VV >> 1, VV |= VV >> 2, VV |= VV >> 4, VV |= VV >> 8, (VV |= VV >> 16) - (VV >> 1)
    }

    function gV(VV, XV) {
      let PV;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          PV = SV(VV);
          break;
        case 2:
          PV = fV(VV);
          break;
        default:
          PV = IV(VV)
      }
      return Math.min(PV, XV)
    }
    PV.d(XV, {
      b: () => SV,
      c: () => gV,
      d: () => tV,
      f: () => pV,
      j: () => fV
    })
  },
  43439: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => sV,
      h: () => UV,
      i: () => nV,
      l: () => eV
    });
    var tV, pV = PV(39997),
      fV = PV(43203),
      IV = PV(41666),
      SV = PV(41663),
      gV = PV(43247),
      jV = PV(43221),
      ZV = PV(43386),
      cV = PV(39991),
      bV = PV(43377),
      kV = PV(43232),
      LV = PV(43446),
      TV = PV(40790),
      wV = PV(43274);
    class nV {
      static get BaseUrl() {
        return bV.e.BaseUrl
      }
      static set BaseUrl(VV) {
        bV.e.BaseUrl = VV
      }
      static get CleanUrl() {
        return bV.e.CleanUrl
      }
      static set CleanUrl(VV) {
        bV.e.CleanUrl = VV
      }
      static IsAbsoluteUrl(VV) {
        return 0 === VV.indexOf("//") || -1 !== VV.indexOf("://") && (-1 !== VV.indexOf(".") && (-1 !== VV.indexOf("/") && (!(VV.indexOf(":") > VV.indexOf("/")) && (VV.indexOf("://") < VV.indexOf(".") || (0 === VV.indexOf("data:") || 0 === VV.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(VV) {
        bV.e.ScriptBaseUrl = VV
      }
      static get ScriptBaseUrl() {
        return bV.e.ScriptBaseUrl
      }
      static set CDNBaseUrl(VV) {
        tV.ScriptBaseUrl = VV, tV.AssetBaseUrl = VV
      }
      static set ScriptPreprocessUrl(VV) {
        bV.e.ScriptPreprocessUrl = VV
      }
      static get ScriptPreprocessUrl() {
        return bV.e.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return bV.e.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(VV) {
        bV.e.DefaultRetryStrategy = VV
      }
      static get CorsBehavior() {
        return bV.e.CorsBehavior
      }
      static set CorsBehavior(VV) {
        bV.e.CorsBehavior = VV
      }
      static get UseFallbackTexture() {
        return cV.c.UseFallbackTexture
      }
      static set UseFallbackTexture(VV) {
        cV.c.UseFallbackTexture = VV
      }
      static get RegisteredExternalClasses() {
        return LV.e.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(VV) {
        LV.e.RegisteredExternalClasses = VV
      }
      static get fallbackTexture() {
        return cV.c.FallbackTexture
      }
      static set fallbackTexture(VV) {
        cV.c.FallbackTexture = VV
      }
      static FetchToRef(VV, XV, PV, tV, pV, fV) {
        const IV = 4 * ((Math.abs(VV) * PV % PV | 0) + (Math.abs(XV) * tV % tV | 0) * PV);
        fV.r = pV[IV] / 255, fV.g = pV[IV + 1] / 255, fV.b = pV[IV + 2] / 255, fV.a = pV[IV + 3] / 255
      }
      static Mix(VV, XV, PV) {
        return 0
      }
      static Instantiate(VV) {
        return LV.e.Instantiate(VV)
      }
      static SetImmediate(VV) {
        kV.b.SetImmediate(VV)
      }
      static IsExponentOfTwo(VV) {
        return !0
      }
      static FloatRound(VV) {
        return Math.fround(VV)
      }
      static GetFilename(VV) {
        const XV = VV.lastIndexOf("/");
        return XV < 0 ? VV : VV.substring(XV + 1)
      }
      static GetFolderPath(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const PV = VV.lastIndexOf("/");
        return PV < 0 ? XV ? VV : "" : VV.substring(0, PV + 1)
      }
      static ToDegrees(VV) {
        return 180 * VV / Math.PI
      }
      static ToRadians(VV) {
        return VV * Math.PI / 180
      }
      static SmoothAngleChange(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const tV = this.ToRadians(VV),
          pV = this.ToRadians(XV);
        return this.ToDegrees(Math.atan2((1 - PV) * Math.sin(pV) + PV * Math.sin(tV), (1 - PV) * Math.cos(pV) + PV * Math.cos(tV)))
      }
      static MakeArray(VV, XV) {
        return !0 === XV || void 0 !== VV && null != VV ? Array.isArray(VV) ? VV : [VV] : null
      }
      static GetPointerPrefix(VV) {
        return (0, fV.k)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(VV, XV) {
        (0, bV.v)(VV, XV)
      }
      static SetReferrerPolicyBehavior(VV, XV) {
        XV.referrerPolicy = VV
      }
      static get PreprocessUrl() {
        return bV.e.PreprocessUrl
      }
      static set PreprocessUrl(VV) {
        bV.e.PreprocessUrl = VV
      }
      static LoadImage(VV, XV, PV, tV, pV, fV) {
        return (0, bV.o)(VV, XV, PV, tV, pV, fV)
      }
      static LoadFile(VV, XV, PV, tV, pV, fV) {
        return (0, bV.n)(VV, XV, PV, tV, pV, fV)
      }
      static async LoadFileAsync(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((PV, tV) => {
          (0, bV.n)(VV, (VV => {
            PV(VV)
          }), void 0, void 0, XV, ((VV, XV) => {
            tV(XV)
          }))
        }))
      }
      static GetAssetUrl(VV) {
        if (!VV) return "";
        if (tV.AssetBaseUrl && VV.startsWith(tV._DefaultAssetsUrl)) {
          const XV = tV.AssetBaseUrl.endsWith("/") ? tV.AssetBaseUrl.slice(0, -1) : tV.AssetBaseUrl;
          return VV.replace(tV._DefaultAssetsUrl, XV)
        }
        return VV
      }
      static GetBabylonScriptURL(VV, XV) {
        if (!VV) return "";
        if (VV.startsWith(tV._DefaultCdnUrl))
          if (tV.ScriptBaseUrl) {
            const XV = tV.ScriptBaseUrl.endsWith("/") ? tV.ScriptBaseUrl.slice(0, -1) : tV.ScriptBaseUrl;
            VV = VV.replace(tV._DefaultCdnUrl, XV)
          } else if (tV._CdnVersion) {
          const XV = `${tV._DefaultCdnUrl}/v${tV._CdnVersion}`;
          VV.startsWith(XV) || (VV = VV.replace(tV._DefaultCdnUrl, XV))
        }
        return VV = tV.ScriptPreprocessUrl(VV), XV && !tV.IsAbsoluteUrl(VV) && (VV = tV.GetAbsoluteUrl(VV)), VV
      }
      static LoadBabylonScript(VV, XV, PV, pV) {
        VV = tV.GetBabylonScriptURL(VV), tV.LoadScript(VV, XV, PV)
      }
      static async LoadBabylonScriptAsync(VV) {
        return VV = tV.GetBabylonScriptURL(VV), await tV.LoadScriptAsync(VV)
      }
      static _LoadScriptNative(VV, XV, PV, pV) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const VV = "Loading a script as an ES module is not supported in Babylon Native";
            return void PV?.(VV, new Error(VV))
          }
          tV.LoadFile(VV, (VV => {
            try {
              Function(VV).apply(null), XV && XV()
            } catch (tV) {
              PV && PV("LoadScript Error", tV)
            }
          }), void 0, void 0, !1, ((VV, XV) => {
            PV && PV("LoadScript Error", XV)
          }))
        }
      }
      static _LoadScriptWeb(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(VV), XV && XV()
          } catch (gV) {
            PV?.(`Unable to load script '${VV}' in worker`, gV)
          }
          return
        }
        if (!(0, fV.k)()) return void PV?.(`Cannot load script '${VV}' outside of a window or a worker`);
        const IV = document.getElementsByTagName("head")[0],
          SV = document.createElement("script");
        pV ? (SV.setAttribute("type", "module"), SV.innerText = VV) : (SV.setAttribute("type", "text/javascript"), SV.setAttribute("src", VV)), tV && (SV.id = tV), SV.onload = () => {
          XV && XV()
        }, SV.onerror = XV => {
          PV && PV(`Unable to load script '${VV}'`, XV)
        }, IV.appendChild(SV)
      }
      static async LoadScriptAsync(VV, XV) {
        return await new Promise(((PV, tV) => {
          this.LoadScript(VV, (() => {
            PV()
          }), ((VV, XV) => {
            tV(XV || new Error(VV))
          }), XV)
        }))
      }
      static ReadFileAsDataURL(VV, XV, PV) {
        const tV = new FileReader,
          fV = {
            onCompleteObservable: new pV.b,
            abort: () => tV.abort()
          };
        return tV.onloadend = () => {
          fV.onCompleteObservable.notifyObservers(fV)
        }, tV.onload = VV => {
          XV(VV.target.result)
        }, tV.onprogress = PV, tV.readAsDataURL(VV), fV
      }
      static ReadFile(VV, XV, PV, tV, pV) {
        return (0, bV.p)(VV, XV, PV, tV, pV)
      }
      static FileAsURL(VV) {
        const XV = new Blob([VV]);
        return window.URL.createObjectURL(XV)
      }
      static Format(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return VV.toFixed(XV)
      }
      static DeepCopy(VV, XV, PV, tV) {
        SV.d.DeepCopy(VV, XV, PV, tV)
      }
      static IsEmpty(VV) {
        for (const XV in VV)
          if (Object.prototype.hasOwnProperty.call(VV, XV)) return !1;
        return !0
      }
      static RegisterTopRootEvents(VV, XV) {
        for (let tV = 0; tV < XV.length; tV++) {
          const pV = XV[tV];
          VV.addEventListener(pV.name, pV.handler, !1);
          try {
            window.parent && window.parent.addEventListener(pV.name, pV.handler, !1)
          } catch (PV) {}
        }
      }
      static UnregisterTopRootEvents(VV, XV) {
        for (let tV = 0; tV < XV.length; tV++) {
          const pV = XV[tV];
          VV.removeEventListener(pV.name, pV.handler);
          try {
            VV.parent && VV.parent.removeEventListener(pV.name, pV.handler)
          } catch (PV) {}
        }
      }
      static async DumpFramebuffer(VV, XV, PV, tV) {
        throw (0, jV.l)("DumpTools")
      }
      static DumpData(VV, XV, PV, tV) {
        throw (0, jV.l)("DumpTools")
      }
      static async DumpDataAsync(VV, XV, PV) {
        throw (0, jV.l)("DumpTools")
      }
      static _IsOffScreenCanvas(VV) {
        return void 0 !== VV.convertToBlob
      }
      static ToBlob(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          pV = arguments.length > 3 ? arguments[3] : void 0;
        tV._IsOffScreenCanvas(VV) || VV.toBlob || (VV.toBlob = function(VV, XV, PV) {
          setTimeout((() => {
            const tV = atob(this.toDataURL(XV, PV).split(",")[1]),
              pV = tV.length,
              fV = new Uint8Array(pV);
            for (let VV = 0; VV < pV; VV++) fV[VV] = tV.charCodeAt(VV);
            VV(new Blob([fV]))
          }))
        }), tV._IsOffScreenCanvas(VV) ? VV.convertToBlob({
          type: PV,
          quality: pV
        }).then((VV => XV(VV))) : VV.toBlob((function(VV) {
          XV(VV)
        }), PV, pV)
      }
      static DownloadBlob(VV, XV) {
        if ("download" in document.createElement("a")) {
          if (!XV) {
            const VV = new Date;
            XV = "screenshot_" + ((VV.getFullYear() + "-" + (VV.getMonth() + 1)).slice(2) + "-" + VV.getDate() + "_" + VV.getHours() + "-" + ("0" + VV.getMinutes()).slice(-2)) + ".png"
          }
          tV.Download(VV, XV)
        } else if (VV && "undefined" !== typeof URL) {
          const XV = URL.createObjectURL(VV),
            PV = window.open("");
          if (!PV) return;
          const tV = PV.document.createElement("img");
          tV.onload = function() {
            URL.revokeObjectURL(XV)
          }, tV.src = XV, PV.document.body.appendChild(tV)
        }
      }
      static EncodeScreenshotCanvasData(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          pV = arguments.length > 3 ? arguments[3] : void 0,
          fV = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof pV && XV) {
          if (XV) {
            if (tV._IsOffScreenCanvas(VV)) return void VV.convertToBlob({
              type: PV,
              quality: fV
            }).then((VV => {
              const PV = new FileReader;
              PV.readAsDataURL(VV), PV.onloadend = () => {
                const VV = PV.result;
                XV(VV)
              }
            }));
            const pV = VV.toDataURL(PV, fV);
            XV(pV)
          }
        } else this.ToBlob(VV, (function(VV) {
          VV && tV.DownloadBlob(VV, pV), XV && XV("")
        }), PV, fV)
      }
      static Download(VV, XV) {
        if ("undefined" === typeof URL) return;
        const PV = window.URL.createObjectURL(VV),
          tV = document.createElement("a");
        document.body.appendChild(tV), tV.style.display = "none", tV.href = PV, tV.download = XV, tV.addEventListener("click", (() => {
          tV.parentElement && tV.parentElement.removeChild(tV)
        })), tV.click(), window.URL.revokeObjectURL(PV)
      }
      static BackCompatCameraNoPreventDefault(VV) {
        return "boolean" === typeof VV[0] ? VV[0] : "boolean" === typeof VV[1] && VV[1]
      }
      static CreateScreenshot(VV, XV, PV, tV) {
        throw (0, jV.l)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(VV, XV, PV) {
        throw (0, jV.l)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(VV, XV, PV, tV) {
        throw (0, jV.l)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(VV, XV, PV) {
        throw (0, jV.l)("ScreenshotTools")
      }
      static RandomId() {
        return (0, TV.b)()
      }
      static IsBase64(VV) {
        return (0, bV.j)(VV)
      }
      static DecodeBase64(VV) {
        return (0, bV.d)(VV)
      }
      static get errorsCount() {
        return IV.d.errorsCount
      }
      static Log(VV) {
        IV.d.Log(VV)
      }
      static Warn(VV) {
        IV.d.Warn(VV)
      }
      static Error(VV) {
        IV.d.Error(VV)
      }
      static get LogCache() {
        return IV.d.LogCache
      }
      static ClearLogCache() {
        IV.d.ClearLogCache()
      }
      static set LogLevels(VV) {
        IV.d.LogLevels = VV
      }
      static set PerformanceLogLevel(VV) {
        (VV & tV.PerformanceUserMarkLogLevel) !== tV.PerformanceUserMarkLogLevel ? (VV & tV.PerformanceConsoleLogLevel) !== tV.PerformanceConsoleLogLevel ? (tV.StartPerformanceCounter = tV._StartPerformanceCounterDisabled, tV.EndPerformanceCounter = tV._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), tV.StartPerformanceCounter = tV._StartMarkNative, tV.EndPerformanceCounter = tV._EndMarkNative) : (tV.StartPerformanceCounter = tV._StartPerformanceConsole, tV.EndPerformanceCounter = tV._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), tV.StartPerformanceCounter = tV._StartMarkNative, tV.EndPerformanceCounter = tV._EndMarkNative) : (tV.StartPerformanceCounter = tV._StartUserMark, tV.EndPerformanceCounter = tV._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(VV, XV) {}
      static _EndPerformanceCounterDisabled(VV, XV) {}
      static _StartUserMark(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!tV._Performance) {
          if (!(0, fV.k)()) return;
          tV._Performance = window.performance
        }
        XV && tV._Performance.mark && tV._Performance.mark(VV + "-Begin")
      }
      static _EndUserMark(VV) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && tV._Performance.mark && (tV._Performance.mark(VV + "-End"), tV._Performance.measure(VV, VV + "-Begin", VV + "-End"))
      }
      static _StartPerformanceConsole(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        XV && (tV._StartUserMark(VV, XV), console.time && console.time(VV))
      }
      static _EndPerformanceConsole(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        XV && (tV._EndUserMark(VV, XV), console.timeEnd(VV))
      }
      static _StartMarkNative(VV) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (tV._NativePerformanceCounterHandles.has(VV)) tV.Warn(`Performance counter with name ${VV} is already started.`);
          else {
            const XV = _native.startPerformanceCounter(VV);
            tV._NativePerformanceCounterHandles.set(VV, XV)
          }
      }
      static _EndMarkNative(VV) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const XV = tV._NativePerformanceCounterHandles.get(VV);
          XV ? (_native.endPerformanceCounter(XV), tV._NativePerformanceCounterHandles.delete(VV)) : tV.Warn(`Performance counter with name ${VV} was not started.`)
        }
      }
      static get Now() {
        return gV.d.Now
      }
      static GetClassName(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = null;
        if (!XV && VV.getClassName) PV = VV.getClassName();
        else {
          if (VV instanceof Object) {
            PV = (XV ? VV : Object.getPrototypeOf(VV)).constructor.__bjsclassName__
          }
          PV || (PV = typeof VV)
        }
        return PV
      }
      static First(VV, XV) {
        for (const PV of VV)
          if (XV(PV)) return PV;
        return null
      }
      static getFullClassName(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = null,
          tV = null;
        if (!XV && VV.getClassName) PV = VV.getClassName();
        else {
          if (VV instanceof Object) {
            const pV = XV ? VV : Object.getPrototypeOf(VV);
            PV = pV.constructor.__bjsclassName__, tV = pV.constructor.__bjsmoduleName__
          }
          PV || (PV = typeof VV)
        }
        return PV ? (null != tV ? tV + "." : "") + PV : null
      }
      static async DelayAsync(VV) {
        await new Promise((XV => {
          setTimeout((() => {
            XV()
          }), VV)
        }))
      }
      static IsSafari() {
        return !!(0, fV.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function eV(VV, XV) {
      return PV => {
        PV.__bjsclassName__ = VV, PV.__bjsmoduleName__ = null != XV ? XV : null
      }
    }
    tV = nV, nV.AssetBaseUrl = "", nV.UseCustomRequestHeaders = !1, nV.CustomRequestHeaders = ZV.e.CustomRequestHeaders, nV.GetDOMTextContent = fV.d, nV._DefaultCdnUrl = "https://cdn.babylonjs.com", nV._CdnVersion = "9.28.0", nV._DefaultAssetsUrl = "https://assets.babylonjs.com/core", nV.LoadScript = "undefined" === typeof _native ? tV._LoadScriptWeb : tV._LoadScriptNative, nV.GetAbsoluteUrl = "object" === typeof document ? VV => {
      const XV = document.createElement("a");
      return XV.href = VV, XV.href
    } : "function" === typeof URL && "object" === typeof location ? VV => new URL(VV, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, nV.NoneLogLevel = IV.d.NoneLogLevel, nV.MessageLogLevel = IV.d.MessageLogLevel, nV.WarningLogLevel = IV.d.WarningLogLevel, nV.ErrorLogLevel = IV.d.ErrorLogLevel, nV.AllLogLevel = IV.d.AllLogLevel, nV.IsWindowObjectExist = fV.k, nV.PerformanceNoneLogLevel = 0, nV.PerformanceUserMarkLogLevel = 1, nV.PerformanceConsoleLogLevel = 2, nV._NativePerformanceCounterHandles = new Map, nV.StartPerformanceCounter = tV._StartPerformanceCounterDisabled, nV.EndPerformanceCounter = tV._EndPerformanceCounterDisabled;
    class sV {
      constructor(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = VV, this.index = tV - 1, this._done = !1, this._fn = XV, this._successCallback = PV
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(VV, XV, PV) {
        const tV = new sV(VV, XV, PV, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return tV.executeNext(), tV
      }
      static SyncAsyncForLoop(VV, XV, PV, tV, pV) {
        let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return sV.Run(Math.ceil(VV / XV), (tV => {
          pV && pV() ? tV.breakLoop() : setTimeout((() => {
            for (let fV = 0; fV < XV; ++fV) {
              const IV = tV.index * XV + fV;
              if (IV >= VV) break;
              if (PV(IV), pV && pV()) {
                tV.breakLoop();
                break
              }
            }
            tV.executeNext()
          }), fV)
        }), tV)
      }
    }
    let YV = !1;

    function UV() {
      YV || (YV = !0, nV.Mix = wV.f, nV.IsExponentOfTwo = wV.d, cV.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);