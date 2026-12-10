export const id = 329;
export const ids = [329];
export const modules = {
  44877: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN
    });
    var tN = eN(42991),
      ON = eN(41304);
    class VN {
      static Instantiate(NN) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[NN]) return this.RegisteredExternalClasses[NN];
        const nN = (0, ON.c)(NN);
        if (nN) return nN;
        tN.c.Warn(NN + " not found, you may have missed an import.");
        const eN = NN.split(".");
        let VN = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let tN = 0, ON = eN.length; tN < ON; tN++) VN = VN[eN[tN]];
        return "function" !== typeof VN ? null : VN
      }
    }
    VN.RegisteredExternalClasses = {}
  },
  44681: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    var tN = eN(44648);
    class ON {
      static get Now() {
        return (0, tN.i)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  44715: (NN, nN, eN) => {
    function tN(NN) {
      let nN = 1;
      do {
        nN *= 2
      } while (nN < NN);
      return nN === NN
    }

    function ON(NN, nN, eN) {
      return NN * (1 - eN) + nN * eN
    }

    function VN(NN) {
      const nN = uN(NN),
        eN = KN(NN);
      return nN - NN > NN - eN ? eN : nN
    }

    function uN(NN) {
      return NN--, NN |= NN >> 1, NN |= NN >> 2, NN |= NN >> 4, NN |= NN >> 8, NN |= NN >> 16, ++NN
    }

    function KN(NN) {
      return NN |= NN >> 1, NN |= NN >> 2, NN |= NN >> 4, NN |= NN >> 8, (NN |= NN >> 16) - (NN >> 1)
    }

    function HN(NN, nN) {
      let eN;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          eN = KN(NN);
          break;
        case 2:
          eN = VN(NN);
          break;
        default:
          eN = uN(NN)
      }
      return Math.min(eN, nN)
    }
    eN.d(nN, {
      e: () => KN,
      f: () => HN,
      j: () => tN,
      m: () => ON,
      o: () => VN
    })
  },
  44874: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => XN,
      h: () => gN,
      l: () => hN,
      n: () => RN
    });
    var tN, ON = eN(41280),
      VN = eN(44648),
      uN = eN(42991),
      KN = eN(42986),
      HN = eN(44681),
      FN = eN(44658),
      fN = eN(44816),
      rN = eN(41274),
      dN = eN(44810),
      LN = eN(44668),
      BN = eN(44877),
      jN = eN(42121),
      TN = eN(44715);
    class hN {
      static get BaseUrl() {
        return dN.e.BaseUrl
      }
      static set BaseUrl(NN) {
        dN.e.BaseUrl = NN
      }
      static get CleanUrl() {
        return dN.e.CleanUrl
      }
      static set CleanUrl(NN) {
        dN.e.CleanUrl = NN
      }
      static IsAbsoluteUrl(NN) {
        return 0 === NN.indexOf("//") || -1 !== NN.indexOf("://") && (-1 !== NN.indexOf(".") && (-1 !== NN.indexOf("/") && (!(NN.indexOf(":") > NN.indexOf("/")) && (NN.indexOf("://") < NN.indexOf(".") || (0 === NN.indexOf("data:") || 0 === NN.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(NN) {
        dN.e.ScriptBaseUrl = NN
      }
      static get ScriptBaseUrl() {
        return dN.e.ScriptBaseUrl
      }
      static set CDNBaseUrl(NN) {
        tN.ScriptBaseUrl = NN, tN.AssetBaseUrl = NN
      }
      static set ScriptPreprocessUrl(NN) {
        dN.e.ScriptPreprocessUrl = NN
      }
      static get ScriptPreprocessUrl() {
        return dN.e.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return dN.e.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(NN) {
        dN.e.DefaultRetryStrategy = NN
      }
      static get CorsBehavior() {
        return dN.e.CorsBehavior
      }
      static set CorsBehavior(NN) {
        dN.e.CorsBehavior = NN
      }
      static get UseFallbackTexture() {
        return rN.e.UseFallbackTexture
      }
      static set UseFallbackTexture(NN) {
        rN.e.UseFallbackTexture = NN
      }
      static get RegisteredExternalClasses() {
        return BN.c.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(NN) {
        BN.c.RegisteredExternalClasses = NN
      }
      static get fallbackTexture() {
        return rN.e.FallbackTexture
      }
      static set fallbackTexture(NN) {
        rN.e.FallbackTexture = NN
      }
      static FetchToRef(NN, nN, eN, tN, ON, VN) {
        const uN = 4 * ((Math.abs(NN) * eN % eN | 0) + (Math.abs(nN) * tN % tN | 0) * eN);
        VN.r = ON[uN] / 255, VN.g = ON[uN + 1] / 255, VN.b = ON[uN + 2] / 255, VN.a = ON[uN + 3] / 255
      }
      static Mix(NN, nN, eN) {
        return 0
      }
      static Instantiate(NN) {
        return BN.c.Instantiate(NN)
      }
      static SetImmediate(NN) {
        LN.e.SetImmediate(NN)
      }
      static IsExponentOfTwo(NN) {
        return !0
      }
      static FloatRound(NN) {
        return Math.fround(NN)
      }
      static GetFilename(NN) {
        const nN = NN.lastIndexOf("/");
        return nN < 0 ? NN : NN.substring(nN + 1)
      }
      static GetFolderPath(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eN = NN.lastIndexOf("/");
        return eN < 0 ? nN ? NN : "" : NN.substring(0, eN + 1)
      }
      static ToDegrees(NN) {
        return 180 * NN / Math.PI
      }
      static ToRadians(NN) {
        return NN * Math.PI / 180
      }
      static SmoothAngleChange(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const tN = this.ToRadians(NN),
          ON = this.ToRadians(nN);
        return this.ToDegrees(Math.atan2((1 - eN) * Math.sin(ON) + eN * Math.sin(tN), (1 - eN) * Math.cos(ON) + eN * Math.cos(tN)))
      }
      static MakeArray(NN, nN) {
        return !0 === nN || void 0 !== NN && null != NN ? Array.isArray(NN) ? NN : [NN] : null
      }
      static GetPointerPrefix(NN) {
        return (0, VN.i)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(NN, nN) {
        (0, dN.B)(NN, nN)
      }
      static SetReferrerPolicyBehavior(NN, nN) {
        nN.referrerPolicy = NN
      }
      static get PreprocessUrl() {
        return dN.e.PreprocessUrl
      }
      static set PreprocessUrl(NN) {
        dN.e.PreprocessUrl = NN
      }
      static LoadImage(NN, nN, eN, tN, ON, VN) {
        return (0, dN.t)(NN, nN, eN, tN, ON, VN)
      }
      static LoadFile(NN, nN, eN, tN, ON, VN) {
        return (0, dN.p)(NN, nN, eN, tN, ON, VN)
      }
      static async LoadFileAsync(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((eN, tN) => {
          (0, dN.p)(NN, (NN => {
            eN(NN)
          }), void 0, void 0, nN, ((NN, nN) => {
            tN(nN)
          }))
        }))
      }
      static GetAssetUrl(NN) {
        if (!NN) return "";
        if (tN.AssetBaseUrl && NN.startsWith(tN._DefaultAssetsUrl)) {
          const nN = tN.AssetBaseUrl.endsWith("/") ? tN.AssetBaseUrl.slice(0, -1) : tN.AssetBaseUrl;
          return NN.replace(tN._DefaultAssetsUrl, nN)
        }
        return NN
      }
      static GetBabylonScriptURL(NN, nN) {
        if (!NN) return "";
        if (NN.startsWith(tN._DefaultCdnUrl))
          if (tN.ScriptBaseUrl) {
            const nN = tN.ScriptBaseUrl.endsWith("/") ? tN.ScriptBaseUrl.slice(0, -1) : tN.ScriptBaseUrl;
            NN = NN.replace(tN._DefaultCdnUrl, nN)
          } else if (tN._CdnVersion) {
          const nN = `${tN._DefaultCdnUrl}/v${tN._CdnVersion}`;
          NN.startsWith(nN) || (NN = NN.replace(tN._DefaultCdnUrl, nN))
        }
        return NN = tN.ScriptPreprocessUrl(NN), nN && !tN.IsAbsoluteUrl(NN) && (NN = tN.GetAbsoluteUrl(NN)), NN
      }
      static LoadBabylonScript(NN, nN, eN, ON) {
        NN = tN.GetBabylonScriptURL(NN), tN.LoadScript(NN, nN, eN)
      }
      static async LoadBabylonScriptAsync(NN) {
        return NN = tN.GetBabylonScriptURL(NN), await tN.LoadScriptAsync(NN)
      }
      static _LoadScriptNative(NN, nN, eN, ON) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const NN = "Loading a script as an ES module is not supported in Babylon Native";
            return void eN?.(NN, new Error(NN))
          }
          tN.LoadFile(NN, (NN => {
            try {
              Function(NN).apply(null), nN && nN()
            } catch (tN) {
              eN && eN("LoadScript Error", tN)
            }
          }), void 0, void 0, !1, ((NN, nN) => {
            eN && eN("LoadScript Error", nN)
          }))
        }
      }
      static _LoadScriptWeb(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(NN), nN && nN()
          } catch (HN) {
            eN?.(`Unable to load script '${NN}' in worker`, HN)
          }
          return
        }
        if (!(0, VN.i)()) return void eN?.(`Cannot load script '${NN}' outside of a window or a worker`);
        const uN = document.getElementsByTagName("head")[0],
          KN = document.createElement("script");
        ON ? (KN.setAttribute("type", "module"), KN.innerText = NN) : (KN.setAttribute("type", "text/javascript"), KN.setAttribute("src", NN)), tN && (KN.id = tN), KN.onload = () => {
          nN && nN()
        }, KN.onerror = nN => {
          eN && eN(`Unable to load script '${NN}'`, nN)
        }, uN.appendChild(KN)
      }
      static async LoadScriptAsync(NN, nN) {
        return await new Promise(((eN, tN) => {
          this.LoadScript(NN, (() => {
            eN()
          }), ((NN, nN) => {
            tN(nN || new Error(NN))
          }), nN)
        }))
      }
      static ReadFileAsDataURL(NN, nN, eN) {
        const tN = new FileReader,
          VN = {
            onCompleteObservable: new ON.c,
            abort: () => tN.abort()
          };
        return tN.onloadend = () => {
          VN.onCompleteObservable.notifyObservers(VN)
        }, tN.onload = NN => {
          nN(NN.target.result)
        }, tN.onprogress = eN, tN.readAsDataURL(NN), VN
      }
      static ReadFile(NN, nN, eN, tN, ON) {
        return (0, dN.v)(NN, nN, eN, tN, ON)
      }
      static FileAsURL(NN) {
        const nN = new Blob([NN]);
        return window.URL.createObjectURL(nN)
      }
      static Format(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return NN.toFixed(nN)
      }
      static DeepCopy(NN, nN, eN, tN) {
        KN.d.DeepCopy(NN, nN, eN, tN)
      }
      static IsEmpty(NN) {
        for (const nN in NN)
          if (Object.prototype.hasOwnProperty.call(NN, nN)) return !1;
        return !0
      }
      static RegisterTopRootEvents(NN, nN) {
        for (let tN = 0; tN < nN.length; tN++) {
          const ON = nN[tN];
          NN.addEventListener(ON.name, ON.handler, !1);
          try {
            window.parent && window.parent.addEventListener(ON.name, ON.handler, !1)
          } catch (eN) {}
        }
      }
      static UnregisterTopRootEvents(NN, nN) {
        for (let tN = 0; tN < nN.length; tN++) {
          const ON = nN[tN];
          NN.removeEventListener(ON.name, ON.handler);
          try {
            NN.parent && NN.parent.removeEventListener(ON.name, ON.handler)
          } catch (eN) {}
        }
      }
      static async DumpFramebuffer(NN, nN, eN, tN) {
        throw (0, FN.k)("DumpTools")
      }
      static DumpData(NN, nN, eN, tN) {
        throw (0, FN.k)("DumpTools")
      }
      static async DumpDataAsync(NN, nN, eN) {
        throw (0, FN.k)("DumpTools")
      }
      static _IsOffScreenCanvas(NN) {
        return void 0 !== NN.convertToBlob
      }
      static ToBlob(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          ON = arguments.length > 3 ? arguments[3] : void 0;
        tN._IsOffScreenCanvas(NN) || NN.toBlob || (NN.toBlob = function(NN, nN, eN) {
          setTimeout((() => {
            const tN = atob(this.toDataURL(nN, eN).split(",")[1]),
              ON = tN.length,
              VN = new Uint8Array(ON);
            for (let NN = 0; NN < ON; NN++) VN[NN] = tN.charCodeAt(NN);
            NN(new Blob([VN]))
          }))
        }), tN._IsOffScreenCanvas(NN) ? NN.convertToBlob({
          type: eN,
          quality: ON
        }).then((NN => nN(NN))) : NN.toBlob((function(NN) {
          nN(NN)
        }), eN, ON)
      }
      static DownloadBlob(NN, nN) {
        if ("download" in document.createElement("a")) {
          if (!nN) {
            const NN = new Date;
            nN = "screenshot_" + ((NN.getFullYear() + "-" + (NN.getMonth() + 1)).slice(2) + "-" + NN.getDate() + "_" + NN.getHours() + "-" + ("0" + NN.getMinutes()).slice(-2)) + ".png"
          }
          tN.Download(NN, nN)
        } else if (NN && "undefined" !== typeof URL) {
          const nN = URL.createObjectURL(NN),
            eN = window.open("");
          if (!eN) return;
          const tN = eN.document.createElement("img");
          tN.onload = function() {
            URL.revokeObjectURL(nN)
          }, tN.src = nN, eN.document.body.appendChild(tN)
        }
      }
      static EncodeScreenshotCanvasData(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          ON = arguments.length > 3 ? arguments[3] : void 0,
          VN = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof ON && nN) {
          if (nN) {
            if (tN._IsOffScreenCanvas(NN)) return void NN.convertToBlob({
              type: eN,
              quality: VN
            }).then((NN => {
              const eN = new FileReader;
              eN.readAsDataURL(NN), eN.onloadend = () => {
                const NN = eN.result;
                nN(NN)
              }
            }));
            const ON = NN.toDataURL(eN, VN);
            nN(ON)
          }
        } else this.ToBlob(NN, (function(NN) {
          NN && tN.DownloadBlob(NN, ON), nN && nN("")
        }), eN, VN)
      }
      static Download(NN, nN) {
        if ("undefined" === typeof URL) return;
        const eN = window.URL.createObjectURL(NN),
          tN = document.createElement("a");
        document.body.appendChild(tN), tN.style.display = "none", tN.href = eN, tN.download = nN, tN.addEventListener("click", (() => {
          tN.parentElement && tN.parentElement.removeChild(tN)
        })), tN.click(), window.URL.revokeObjectURL(eN)
      }
      static BackCompatCameraNoPreventDefault(NN) {
        return "boolean" === typeof NN[0] ? NN[0] : "boolean" === typeof NN[1] && NN[1]
      }
      static CreateScreenshot(NN, nN, eN, tN) {
        throw (0, FN.k)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(NN, nN, eN) {
        throw (0, FN.k)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(NN, nN, eN, tN) {
        throw (0, FN.k)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(NN, nN, eN) {
        throw (0, FN.k)("ScreenshotTools")
      }
      static RandomId() {
        return (0, jN.c)()
      }
      static IsBase64(NN) {
        return (0, dN.m)(NN)
      }
      static DecodeBase64(NN) {
        return (0, dN.c)(NN)
      }
      static get errorsCount() {
        return uN.c.errorsCount
      }
      static Log(NN) {
        uN.c.Log(NN)
      }
      static Warn(NN) {
        uN.c.Warn(NN)
      }
      static Error(NN) {
        uN.c.Error(NN)
      }
      static get LogCache() {
        return uN.c.LogCache
      }
      static ClearLogCache() {
        uN.c.ClearLogCache()
      }
      static set LogLevels(NN) {
        uN.c.LogLevels = NN
      }
      static set PerformanceLogLevel(NN) {
        (NN & tN.PerformanceUserMarkLogLevel) !== tN.PerformanceUserMarkLogLevel ? (NN & tN.PerformanceConsoleLogLevel) !== tN.PerformanceConsoleLogLevel ? (tN.StartPerformanceCounter = tN._StartPerformanceCounterDisabled, tN.EndPerformanceCounter = tN._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), tN.StartPerformanceCounter = tN._StartMarkNative, tN.EndPerformanceCounter = tN._EndMarkNative) : (tN.StartPerformanceCounter = tN._StartPerformanceConsole, tN.EndPerformanceCounter = tN._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), tN.StartPerformanceCounter = tN._StartMarkNative, tN.EndPerformanceCounter = tN._EndMarkNative) : (tN.StartPerformanceCounter = tN._StartUserMark, tN.EndPerformanceCounter = tN._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(NN, nN) {}
      static _EndPerformanceCounterDisabled(NN, nN) {}
      static _StartUserMark(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!tN._Performance) {
          if (!(0, VN.i)()) return;
          tN._Performance = window.performance
        }
        nN && tN._Performance.mark && tN._Performance.mark(NN + "-Begin")
      }
      static _EndUserMark(NN) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && tN._Performance.mark && (tN._Performance.mark(NN + "-End"), tN._Performance.measure(NN, NN + "-Begin", NN + "-End"))
      }
      static _StartPerformanceConsole(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        nN && (tN._StartUserMark(NN, nN), console.time && console.time(NN))
      }
      static _EndPerformanceConsole(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        nN && (tN._EndUserMark(NN, nN), console.timeEnd(NN))
      }
      static _StartMarkNative(NN) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (tN._NativePerformanceCounterHandles.has(NN)) tN.Warn(`Performance counter with name ${NN} is already started.`);
          else {
            const nN = _native.startPerformanceCounter(NN);
            tN._NativePerformanceCounterHandles.set(NN, nN)
          }
      }
      static _EndMarkNative(NN) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const nN = tN._NativePerformanceCounterHandles.get(NN);
          nN ? (_native.endPerformanceCounter(nN), tN._NativePerformanceCounterHandles.delete(NN)) : tN.Warn(`Performance counter with name ${NN} was not started.`)
        }
      }
      static get Now() {
        return HN.b.Now
      }
      static GetClassName(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = null;
        if (!nN && NN.getClassName) eN = NN.getClassName();
        else {
          if (NN instanceof Object) {
            eN = (nN ? NN : Object.getPrototypeOf(NN)).constructor.__bjsclassName__
          }
          eN || (eN = typeof NN)
        }
        return eN
      }
      static First(NN, nN) {
        for (const eN of NN)
          if (nN(eN)) return eN;
        return null
      }
      static getFullClassName(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = null,
          tN = null;
        if (!nN && NN.getClassName) eN = NN.getClassName();
        else {
          if (NN instanceof Object) {
            const ON = nN ? NN : Object.getPrototypeOf(NN);
            eN = ON.constructor.__bjsclassName__, tN = ON.constructor.__bjsmoduleName__
          }
          eN || (eN = typeof NN)
        }
        return eN ? (null != tN ? tN + "." : "") + eN : null
      }
      static async DelayAsync(NN) {
        await new Promise((nN => {
          setTimeout((() => {
            nN()
          }), NN)
        }))
      }
      static IsSafari() {
        return !!(0, VN.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function RN(NN, nN) {
      return eN => {
        eN.__bjsclassName__ = NN, eN.__bjsmoduleName__ = null != nN ? nN : null
      }
    }
    tN = hN, hN.AssetBaseUrl = "", hN.UseCustomRequestHeaders = !1, hN.CustomRequestHeaders = fN.b.CustomRequestHeaders, hN.GetDOMTextContent = VN.b, hN._DefaultCdnUrl = "https://cdn.babylonjs.com", hN._CdnVersion = "9.28.0", hN._DefaultAssetsUrl = "https://assets.babylonjs.com/core", hN.LoadScript = "undefined" === typeof _native ? tN._LoadScriptWeb : tN._LoadScriptNative, hN.GetAbsoluteUrl = "object" === typeof document ? NN => {
      const nN = document.createElement("a");
      return nN.href = NN, nN.href
    } : "function" === typeof URL && "object" === typeof location ? NN => new URL(NN, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, hN.NoneLogLevel = uN.c.NoneLogLevel, hN.MessageLogLevel = uN.c.MessageLogLevel, hN.WarningLogLevel = uN.c.WarningLogLevel, hN.ErrorLogLevel = uN.c.ErrorLogLevel, hN.AllLogLevel = uN.c.AllLogLevel, hN.IsWindowObjectExist = VN.i, hN.PerformanceNoneLogLevel = 0, hN.PerformanceUserMarkLogLevel = 1, hN.PerformanceConsoleLogLevel = 2, hN._NativePerformanceCounterHandles = new Map, hN.StartPerformanceCounter = tN._StartPerformanceCounterDisabled, hN.EndPerformanceCounter = tN._EndPerformanceCounterDisabled;
    class XN {
      constructor(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = NN, this.index = tN - 1, this._done = !1, this._fn = nN, this._successCallback = eN
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(NN, nN, eN) {
        const tN = new XN(NN, nN, eN, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return tN.executeNext(), tN
      }
      static SyncAsyncForLoop(NN, nN, eN, tN, ON) {
        let VN = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return XN.Run(Math.ceil(NN / nN), (tN => {
          ON && ON() ? tN.breakLoop() : setTimeout((() => {
            for (let VN = 0; VN < nN; ++VN) {
              const uN = tN.index * nN + VN;
              if (uN >= NN) break;
              if (eN(uN), ON && ON()) {
                tN.breakLoop();
                break
              }
            }
            tN.executeNext()
          }), VN)
        }), tN)
      }
    }
    let YN = !1;

    function gN() {
      YN || (YN = !0, hN.Mix = TN.m, hN.IsExponentOfTwo = TN.j, rN.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);