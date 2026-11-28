export const id = 291;
export const ids = [291];
export const modules = {
  42051: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(40256),
      sJ = cJ(38627);
    class nJ {
      static Instantiate(JJ) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[JJ]) return this.RegisteredExternalClasses[JJ];
        const ZJ = (0, sJ.b)(JJ);
        if (ZJ) return ZJ;
        eJ.b.Warn(JJ + " not found, you may have missed an import.");
        const cJ = JJ.split(".");
        let nJ = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let eJ = 0, sJ = cJ.length; eJ < sJ; eJ++) nJ = nJ[cJ[eJ]];
        return "function" !== typeof nJ ? null : nJ
      }
    }
    nJ.RegisteredExternalClasses = {}
  },
  41866: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ
    });
    var eJ = cJ(41819);
    class sJ {
      static get Now() {
        return (0, eJ.m)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  41890: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      let ZJ = 1;
      do {
        ZJ *= 2
      } while (ZJ < JJ);
      return ZJ === JJ
    }

    function sJ(JJ, ZJ, cJ) {
      return JJ * (1 - cJ) + ZJ * cJ
    }

    function nJ(JJ) {
      const ZJ = WJ(JJ),
        cJ = PJ(JJ);
      return ZJ - JJ > JJ - cJ ? cJ : ZJ
    }

    function WJ(JJ) {
      return JJ--, JJ |= JJ >> 1, JJ |= JJ >> 2, JJ |= JJ >> 4, JJ |= JJ >> 8, JJ |= JJ >> 16, ++JJ
    }

    function PJ(JJ) {
      return JJ |= JJ >> 1, JJ |= JJ >> 2, JJ |= JJ >> 4, JJ |= JJ >> 8, (JJ |= JJ >> 16) - (JJ >> 1)
    }

    function xJ(JJ, ZJ) {
      let cJ;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          cJ = PJ(JJ);
          break;
        case 2:
          cJ = nJ(JJ);
          break;
        default:
          cJ = WJ(JJ)
      }
      return Math.min(cJ, ZJ)
    }
    cJ.d(ZJ, {
      d: () => PJ,
      h: () => xJ,
      i: () => eJ,
      k: () => sJ,
      o: () => nJ
    })
  },
  42042: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => jJ,
      e: () => wJ,
      h: () => pJ,
      j: () => qJ
    });
    var eJ, sJ = cJ(38612),
      nJ = cJ(41819),
      WJ = cJ(40256),
      PJ = cJ(40249),
      xJ = cJ(41866),
      FJ = cJ(41835),
      iJ = cJ(41992),
      hJ = cJ(38604),
      SJ = cJ(41988),
      RJ = cJ(41849),
      CJ = cJ(42051),
      tJ = cJ(39407),
      gJ = cJ(41890);
    class pJ {
      static get BaseUrl() {
        return SJ.e.BaseUrl
      }
      static set BaseUrl(JJ) {
        SJ.e.BaseUrl = JJ
      }
      static get CleanUrl() {
        return SJ.e.CleanUrl
      }
      static set CleanUrl(JJ) {
        SJ.e.CleanUrl = JJ
      }
      static IsAbsoluteUrl(JJ) {
        return 0 === JJ.indexOf("//") || -1 !== JJ.indexOf("://") && (-1 !== JJ.indexOf(".") && (-1 !== JJ.indexOf("/") && (!(JJ.indexOf(":") > JJ.indexOf("/")) && (JJ.indexOf("://") < JJ.indexOf(".") || (0 === JJ.indexOf("data:") || 0 === JJ.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(JJ) {
        SJ.e.ScriptBaseUrl = JJ
      }
      static get ScriptBaseUrl() {
        return SJ.e.ScriptBaseUrl
      }
      static set CDNBaseUrl(JJ) {
        eJ.ScriptBaseUrl = JJ, eJ.AssetBaseUrl = JJ
      }
      static set ScriptPreprocessUrl(JJ) {
        SJ.e.ScriptPreprocessUrl = JJ
      }
      static get ScriptPreprocessUrl() {
        return SJ.e.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return SJ.e.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(JJ) {
        SJ.e.DefaultRetryStrategy = JJ
      }
      static get CorsBehavior() {
        return SJ.e.CorsBehavior
      }
      static set CorsBehavior(JJ) {
        SJ.e.CorsBehavior = JJ
      }
      static get UseFallbackTexture() {
        return hJ.d.UseFallbackTexture
      }
      static set UseFallbackTexture(JJ) {
        hJ.d.UseFallbackTexture = JJ
      }
      static get RegisteredExternalClasses() {
        return CJ.b.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(JJ) {
        CJ.b.RegisteredExternalClasses = JJ
      }
      static get fallbackTexture() {
        return hJ.d.FallbackTexture
      }
      static set fallbackTexture(JJ) {
        hJ.d.FallbackTexture = JJ
      }
      static FetchToRef(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = 4 * ((Math.abs(JJ) * cJ % cJ | 0) + (Math.abs(ZJ) * eJ % eJ | 0) * cJ);
        nJ.r = sJ[WJ] / 255, nJ.g = sJ[WJ + 1] / 255, nJ.b = sJ[WJ + 2] / 255, nJ.a = sJ[WJ + 3] / 255
      }
      static Mix(JJ, ZJ, cJ) {
        return 0
      }
      static Instantiate(JJ) {
        return CJ.b.Instantiate(JJ)
      }
      static SetImmediate(JJ) {
        RJ.c.SetImmediate(JJ)
      }
      static IsExponentOfTwo(JJ) {
        return !0
      }
      static FloatRound(JJ) {
        return Math.fround(JJ)
      }
      static GetFilename(JJ) {
        const ZJ = JJ.lastIndexOf("/");
        return ZJ < 0 ? JJ : JJ.substring(ZJ + 1)
      }
      static GetFolderPath(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const cJ = JJ.lastIndexOf("/");
        return cJ < 0 ? ZJ ? JJ : "" : JJ.substring(0, cJ + 1)
      }
      static ToDegrees(JJ) {
        return 180 * JJ / Math.PI
      }
      static ToRadians(JJ) {
        return JJ * Math.PI / 180
      }
      static SmoothAngleChange(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const eJ = this.ToRadians(JJ),
          sJ = this.ToRadians(ZJ);
        return this.ToDegrees(Math.atan2((1 - cJ) * Math.sin(sJ) + cJ * Math.sin(eJ), (1 - cJ) * Math.cos(sJ) + cJ * Math.cos(eJ)))
      }
      static MakeArray(JJ, ZJ) {
        return !0 === ZJ || void 0 !== JJ && null != JJ ? Array.isArray(JJ) ? JJ : [JJ] : null
      }
      static GetPointerPrefix(JJ) {
        return (0, nJ.m)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(JJ, ZJ) {
        (0, SJ.A)(JJ, ZJ)
      }
      static SetReferrerPolicyBehavior(JJ, ZJ) {
        ZJ.referrerPolicy = JJ
      }
      static get PreprocessUrl() {
        return SJ.e.PreprocessUrl
      }
      static set PreprocessUrl(JJ) {
        SJ.e.PreprocessUrl = JJ
      }
      static LoadImage(JJ, ZJ, cJ, eJ, sJ, nJ) {
        return (0, SJ.r)(JJ, ZJ, cJ, eJ, sJ, nJ)
      }
      static LoadFile(JJ, ZJ, cJ, eJ, sJ, nJ) {
        return (0, SJ.o)(JJ, ZJ, cJ, eJ, sJ, nJ)
      }
      static async LoadFileAsync(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((cJ, eJ) => {
          (0, SJ.o)(JJ, (JJ => {
            cJ(JJ)
          }), void 0, void 0, ZJ, ((JJ, ZJ) => {
            eJ(ZJ)
          }))
        }))
      }
      static GetAssetUrl(JJ) {
        if (!JJ) return "";
        if (eJ.AssetBaseUrl && JJ.startsWith(eJ._DefaultAssetsUrl)) {
          const ZJ = eJ.AssetBaseUrl.endsWith("/") ? eJ.AssetBaseUrl.slice(0, -1) : eJ.AssetBaseUrl;
          return JJ.replace(eJ._DefaultAssetsUrl, ZJ)
        }
        return JJ
      }
      static GetBabylonScriptURL(JJ, ZJ) {
        if (!JJ) return "";
        if (JJ.startsWith(eJ._DefaultCdnUrl))
          if (eJ.ScriptBaseUrl) {
            const ZJ = eJ.ScriptBaseUrl.endsWith("/") ? eJ.ScriptBaseUrl.slice(0, -1) : eJ.ScriptBaseUrl;
            JJ = JJ.replace(eJ._DefaultCdnUrl, ZJ)
          } else if (eJ._CdnVersion) {
          const ZJ = `${eJ._DefaultCdnUrl}/v${eJ._CdnVersion}`;
          JJ.startsWith(ZJ) || (JJ = JJ.replace(eJ._DefaultCdnUrl, ZJ))
        }
        return JJ = eJ.ScriptPreprocessUrl(JJ), ZJ && !eJ.IsAbsoluteUrl(JJ) && (JJ = eJ.GetAbsoluteUrl(JJ)), JJ
      }
      static LoadBabylonScript(JJ, ZJ, cJ, sJ) {
        JJ = eJ.GetBabylonScriptURL(JJ), eJ.LoadScript(JJ, ZJ, cJ)
      }
      static async LoadBabylonScriptAsync(JJ) {
        return JJ = eJ.GetBabylonScriptURL(JJ), await eJ.LoadScriptAsync(JJ)
      }
      static _LoadScriptNative(JJ, ZJ, cJ, sJ) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const JJ = "Loading a script as an ES module is not supported in Babylon Native";
            return void cJ?.(JJ, new Error(JJ))
          }
          eJ.LoadFile(JJ, (JJ => {
            try {
              Function(JJ).apply(null), ZJ && ZJ()
            } catch (eJ) {
              cJ && cJ("LoadScript Error", eJ)
            }
          }), void 0, void 0, !1, ((JJ, ZJ) => {
            cJ && cJ("LoadScript Error", ZJ)
          }))
        }
      }
      static _LoadScriptWeb(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(JJ), ZJ && ZJ()
          } catch (xJ) {
            cJ?.(`Unable to load script '${JJ}' in worker`, xJ)
          }
          return
        }
        if (!(0, nJ.m)()) return void cJ?.(`Cannot load script '${JJ}' outside of a window or a worker`);
        const WJ = document.getElementsByTagName("head")[0],
          PJ = document.createElement("script");
        sJ ? (PJ.setAttribute("type", "module"), PJ.innerText = JJ) : (PJ.setAttribute("type", "text/javascript"), PJ.setAttribute("src", JJ)), eJ && (PJ.id = eJ), PJ.onload = () => {
          ZJ && ZJ()
        }, PJ.onerror = ZJ => {
          cJ && cJ(`Unable to load script '${JJ}'`, ZJ)
        }, WJ.appendChild(PJ)
      }
      static async LoadScriptAsync(JJ, ZJ) {
        return await new Promise(((cJ, eJ) => {
          this.LoadScript(JJ, (() => {
            cJ()
          }), ((JJ, ZJ) => {
            eJ(ZJ || new Error(JJ))
          }), ZJ)
        }))
      }
      static ReadFileAsDataURL(JJ, ZJ, cJ) {
        const eJ = new FileReader,
          nJ = {
            onCompleteObservable: new sJ.e,
            abort: () => eJ.abort()
          };
        return eJ.onloadend = () => {
          nJ.onCompleteObservable.notifyObservers(nJ)
        }, eJ.onload = JJ => {
          ZJ(JJ.target.result)
        }, eJ.onprogress = cJ, eJ.readAsDataURL(JJ), nJ
      }
      static ReadFile(JJ, ZJ, cJ, eJ, sJ) {
        return (0, SJ.s)(JJ, ZJ, cJ, eJ, sJ)
      }
      static FileAsURL(JJ) {
        const ZJ = new Blob([JJ]);
        return window.URL.createObjectURL(ZJ)
      }
      static Format(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return JJ.toFixed(ZJ)
      }
      static DeepCopy(JJ, ZJ, cJ, eJ) {
        PJ.b.DeepCopy(JJ, ZJ, cJ, eJ)
      }
      static IsEmpty(JJ) {
        for (const ZJ in JJ)
          if (Object.prototype.hasOwnProperty.call(JJ, ZJ)) return !1;
        return !0
      }
      static RegisterTopRootEvents(JJ, ZJ) {
        for (let eJ = 0; eJ < ZJ.length; eJ++) {
          const sJ = ZJ[eJ];
          JJ.addEventListener(sJ.name, sJ.handler, !1);
          try {
            window.parent && window.parent.addEventListener(sJ.name, sJ.handler, !1)
          } catch (cJ) {}
        }
      }
      static UnregisterTopRootEvents(JJ, ZJ) {
        for (let eJ = 0; eJ < ZJ.length; eJ++) {
          const sJ = ZJ[eJ];
          JJ.removeEventListener(sJ.name, sJ.handler);
          try {
            JJ.parent && JJ.parent.removeEventListener(sJ.name, sJ.handler)
          } catch (cJ) {}
        }
      }
      static async DumpFramebuffer(JJ, ZJ, cJ, eJ) {
        throw (0, FJ.h)("DumpTools")
      }
      static DumpData(JJ, ZJ, cJ, eJ) {
        throw (0, FJ.h)("DumpTools")
      }
      static async DumpDataAsync(JJ, ZJ, cJ) {
        throw (0, FJ.h)("DumpTools")
      }
      static _IsOffScreenCanvas(JJ) {
        return void 0 !== JJ.convertToBlob
      }
      static ToBlob(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          sJ = arguments.length > 3 ? arguments[3] : void 0;
        eJ._IsOffScreenCanvas(JJ) || JJ.toBlob || (JJ.toBlob = function(JJ, ZJ, cJ) {
          setTimeout((() => {
            const eJ = atob(this.toDataURL(ZJ, cJ).split(",")[1]),
              sJ = eJ.length,
              nJ = new Uint8Array(sJ);
            for (let JJ = 0; JJ < sJ; JJ++) nJ[JJ] = eJ.charCodeAt(JJ);
            JJ(new Blob([nJ]))
          }))
        }), eJ._IsOffScreenCanvas(JJ) ? JJ.convertToBlob({
          type: cJ,
          quality: sJ
        }).then((JJ => ZJ(JJ))) : JJ.toBlob((function(JJ) {
          ZJ(JJ)
        }), cJ, sJ)
      }
      static DownloadBlob(JJ, ZJ) {
        if ("download" in document.createElement("a")) {
          if (!ZJ) {
            const JJ = new Date;
            ZJ = "screenshot_" + ((JJ.getFullYear() + "-" + (JJ.getMonth() + 1)).slice(2) + "-" + JJ.getDate() + "_" + JJ.getHours() + "-" + ("0" + JJ.getMinutes()).slice(-2)) + ".png"
          }
          eJ.Download(JJ, ZJ)
        } else if (JJ && "undefined" !== typeof URL) {
          const ZJ = URL.createObjectURL(JJ),
            cJ = window.open("");
          if (!cJ) return;
          const eJ = cJ.document.createElement("img");
          eJ.onload = function() {
            URL.revokeObjectURL(ZJ)
          }, eJ.src = ZJ, cJ.document.body.appendChild(eJ)
        }
      }
      static EncodeScreenshotCanvasData(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          sJ = arguments.length > 3 ? arguments[3] : void 0,
          nJ = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof sJ && ZJ) {
          if (ZJ) {
            if (eJ._IsOffScreenCanvas(JJ)) return void JJ.convertToBlob({
              type: cJ,
              quality: nJ
            }).then((JJ => {
              const cJ = new FileReader;
              cJ.readAsDataURL(JJ), cJ.onloadend = () => {
                const JJ = cJ.result;
                ZJ(JJ)
              }
            }));
            const sJ = JJ.toDataURL(cJ, nJ);
            ZJ(sJ)
          }
        } else this.ToBlob(JJ, (function(JJ) {
          JJ && eJ.DownloadBlob(JJ, sJ), ZJ && ZJ("")
        }), cJ, nJ)
      }
      static Download(JJ, ZJ) {
        if ("undefined" === typeof URL) return;
        const cJ = window.URL.createObjectURL(JJ),
          eJ = document.createElement("a");
        document.body.appendChild(eJ), eJ.style.display = "none", eJ.href = cJ, eJ.download = ZJ, eJ.addEventListener("click", (() => {
          eJ.parentElement && eJ.parentElement.removeChild(eJ)
        })), eJ.click(), window.URL.revokeObjectURL(cJ)
      }
      static BackCompatCameraNoPreventDefault(JJ) {
        return "boolean" === typeof JJ[0] ? JJ[0] : "boolean" === typeof JJ[1] && JJ[1]
      }
      static CreateScreenshot(JJ, ZJ, cJ, eJ) {
        throw (0, FJ.h)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(JJ, ZJ, cJ) {
        throw (0, FJ.h)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(JJ, ZJ, cJ, eJ) {
        throw (0, FJ.h)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(JJ, ZJ, cJ) {
        throw (0, FJ.h)("ScreenshotTools")
      }
      static RandomId() {
        return (0, tJ.c)()
      }
      static IsBase64(JJ) {
        return (0, SJ.k)(JJ)
      }
      static DecodeBase64(JJ) {
        return (0, SJ.c)(JJ)
      }
      static get errorsCount() {
        return WJ.b.errorsCount
      }
      static Log(JJ) {
        WJ.b.Log(JJ)
      }
      static Warn(JJ) {
        WJ.b.Warn(JJ)
      }
      static Error(JJ) {
        WJ.b.Error(JJ)
      }
      static get LogCache() {
        return WJ.b.LogCache
      }
      static ClearLogCache() {
        WJ.b.ClearLogCache()
      }
      static set LogLevels(JJ) {
        WJ.b.LogLevels = JJ
      }
      static set PerformanceLogLevel(JJ) {
        (JJ & eJ.PerformanceUserMarkLogLevel) !== eJ.PerformanceUserMarkLogLevel ? (JJ & eJ.PerformanceConsoleLogLevel) !== eJ.PerformanceConsoleLogLevel ? (eJ.StartPerformanceCounter = eJ._StartPerformanceCounterDisabled, eJ.EndPerformanceCounter = eJ._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), eJ.StartPerformanceCounter = eJ._StartMarkNative, eJ.EndPerformanceCounter = eJ._EndMarkNative) : (eJ.StartPerformanceCounter = eJ._StartPerformanceConsole, eJ.EndPerformanceCounter = eJ._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), eJ.StartPerformanceCounter = eJ._StartMarkNative, eJ.EndPerformanceCounter = eJ._EndMarkNative) : (eJ.StartPerformanceCounter = eJ._StartUserMark, eJ.EndPerformanceCounter = eJ._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(JJ, ZJ) {}
      static _EndPerformanceCounterDisabled(JJ, ZJ) {}
      static _StartUserMark(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!eJ._Performance) {
          if (!(0, nJ.m)()) return;
          eJ._Performance = window.performance
        }
        ZJ && eJ._Performance.mark && eJ._Performance.mark(JJ + "-Begin")
      }
      static _EndUserMark(JJ) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && eJ._Performance.mark && (eJ._Performance.mark(JJ + "-End"), eJ._Performance.measure(JJ, JJ + "-Begin", JJ + "-End"))
      }
      static _StartPerformanceConsole(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        ZJ && (eJ._StartUserMark(JJ, ZJ), console.time && console.time(JJ))
      }
      static _EndPerformanceConsole(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        ZJ && (eJ._EndUserMark(JJ, ZJ), console.timeEnd(JJ))
      }
      static _StartMarkNative(JJ) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (eJ._NativePerformanceCounterHandles.has(JJ)) eJ.Warn(`Performance counter with name ${JJ} is already started.`);
          else {
            const ZJ = _native.startPerformanceCounter(JJ);
            eJ._NativePerformanceCounterHandles.set(JJ, ZJ)
          }
      }
      static _EndMarkNative(JJ) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const ZJ = eJ._NativePerformanceCounterHandles.get(JJ);
          ZJ ? (_native.endPerformanceCounter(ZJ), eJ._NativePerformanceCounterHandles.delete(JJ)) : eJ.Warn(`Performance counter with name ${JJ} was not started.`)
        }
      }
      static get Now() {
        return xJ.b.Now
      }
      static GetClassName(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = null;
        if (!ZJ && JJ.getClassName) cJ = JJ.getClassName();
        else {
          if (JJ instanceof Object) {
            cJ = (ZJ ? JJ : Object.getPrototypeOf(JJ)).constructor.__bjsclassName__
          }
          cJ || (cJ = typeof JJ)
        }
        return cJ
      }
      static First(JJ, ZJ) {
        for (const cJ of JJ)
          if (ZJ(cJ)) return cJ;
        return null
      }
      static getFullClassName(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = null,
          eJ = null;
        if (!ZJ && JJ.getClassName) cJ = JJ.getClassName();
        else {
          if (JJ instanceof Object) {
            const sJ = ZJ ? JJ : Object.getPrototypeOf(JJ);
            cJ = sJ.constructor.__bjsclassName__, eJ = sJ.constructor.__bjsmoduleName__
          }
          cJ || (cJ = typeof JJ)
        }
        return cJ ? (null != eJ ? eJ + "." : "") + cJ : null
      }
      static async DelayAsync(JJ) {
        await new Promise((ZJ => {
          setTimeout((() => {
            ZJ()
          }), JJ)
        }))
      }
      static IsSafari() {
        return !!(0, nJ.i)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function qJ(JJ, ZJ) {
      return cJ => {
        cJ.__bjsclassName__ = JJ, cJ.__bjsmoduleName__ = null != ZJ ? ZJ : null
      }
    }
    eJ = pJ, pJ.AssetBaseUrl = "", pJ.UseCustomRequestHeaders = !1, pJ.CustomRequestHeaders = iJ.b.CustomRequestHeaders, pJ.GetDOMTextContent = nJ.c, pJ._DefaultCdnUrl = "https://cdn.babylonjs.com", pJ._CdnVersion = "9.28.0", pJ._DefaultAssetsUrl = "https://assets.babylonjs.com/core", pJ.LoadScript = "undefined" === typeof _native ? eJ._LoadScriptWeb : eJ._LoadScriptNative, pJ.GetAbsoluteUrl = "object" === typeof document ? JJ => {
      const ZJ = document.createElement("a");
      return ZJ.href = JJ, ZJ.href
    } : "function" === typeof URL && "object" === typeof location ? JJ => new URL(JJ, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, pJ.NoneLogLevel = WJ.b.NoneLogLevel, pJ.MessageLogLevel = WJ.b.MessageLogLevel, pJ.WarningLogLevel = WJ.b.WarningLogLevel, pJ.ErrorLogLevel = WJ.b.ErrorLogLevel, pJ.AllLogLevel = WJ.b.AllLogLevel, pJ.IsWindowObjectExist = nJ.m, pJ.PerformanceNoneLogLevel = 0, pJ.PerformanceUserMarkLogLevel = 1, pJ.PerformanceConsoleLogLevel = 2, pJ._NativePerformanceCounterHandles = new Map, pJ.StartPerformanceCounter = eJ._StartPerformanceCounterDisabled, pJ.EndPerformanceCounter = eJ._EndPerformanceCounterDisabled;
    class jJ {
      constructor(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = JJ, this.index = eJ - 1, this._done = !1, this._fn = ZJ, this._successCallback = cJ
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(JJ, ZJ, cJ) {
        const eJ = new jJ(JJ, ZJ, cJ, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return eJ.executeNext(), eJ
      }
      static SyncAsyncForLoop(JJ, ZJ, cJ, eJ, sJ) {
        let nJ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return jJ.Run(Math.ceil(JJ / ZJ), (eJ => {
          sJ && sJ() ? eJ.breakLoop() : setTimeout((() => {
            for (let nJ = 0; nJ < ZJ; ++nJ) {
              const WJ = eJ.index * ZJ + nJ;
              if (WJ >= JJ) break;
              if (cJ(WJ), sJ && sJ()) {
                eJ.breakLoop();
                break
              }
            }
            eJ.executeNext()
          }), nJ)
        }), eJ)
      }
    }
    let IJ = !1;

    function wJ() {
      IJ || (IJ = !0, pJ.Mix = gJ.k, pJ.IsExponentOfTwo = gJ.i, hJ.d.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);