export const id = 303;
export const ids = [303];
export const modules = {
  42915: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF
    });
    var HF = pF(41093),
      oF = pF(39443);
    class vF {
      static Instantiate(FF) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[FF]) return this.RegisteredExternalClasses[FF];
        const jF = (0, oF.c)(FF);
        if (jF) return jF;
        HF.e.Warn(FF + " not found, you may have missed an import.");
        const pF = FF.split(".");
        let vF = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let HF = 0, oF = pF.length; HF < oF; HF++) vF = vF[pF[HF]];
        return "function" !== typeof vF ? null : vF
      }
    }
    vF.RegisteredExternalClasses = {}
  },
  42717: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    var HF = pF(42680);
    class oF {
      static get Now() {
        return (0, HF.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  42745: (FF, jF, pF) => {
    function HF(FF) {
      let jF = 1;
      do {
        jF *= 2
      } while (jF < FF);
      return jF === FF
    }

    function oF(FF, jF, pF) {
      return FF * (1 - pF) + jF * pF
    }

    function vF(FF) {
      const jF = WF(FF),
        pF = tF(FF);
      return jF - FF > FF - pF ? pF : jF
    }

    function WF(FF) {
      return FF--, FF |= FF >> 1, FF |= FF >> 2, FF |= FF >> 4, FF |= FF >> 8, FF |= FF >> 16, ++FF
    }

    function tF(FF) {
      return FF |= FF >> 1, FF |= FF >> 2, FF |= FF >> 4, FF |= FF >> 8, (FF |= FF >> 16) - (FF >> 1)
    }

    function KF(FF, jF) {
      let pF;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          pF = tF(FF);
          break;
        case 2:
          pF = vF(FF);
          break;
        default:
          pF = WF(FF)
      }
      return Math.min(pF, jF)
    }
    pF.d(jF, {
      b: () => tF,
      f: () => KF,
      h: () => HF,
      i: () => oF,
      m: () => vF
    })
  },
  42910: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => RF,
      h: () => hF,
      l: () => yF,
      m: () => JF
    });
    var HF, oF = pF(39429),
      vF = pF(42680),
      WF = pF(41093),
      tF = pF(41087),
      KF = pF(42717),
      zF = pF(42697),
      CF = pF(42860),
      qF = pF(39427),
      gF = pF(42853),
      iF = pF(42701),
      lF = pF(42915),
      sF = pF(40227),
      ZF = pF(42745);
    class yF {
      static get BaseUrl() {
        return gF.f.BaseUrl
      }
      static set BaseUrl(FF) {
        gF.f.BaseUrl = FF
      }
      static get CleanUrl() {
        return gF.f.CleanUrl
      }
      static set CleanUrl(FF) {
        gF.f.CleanUrl = FF
      }
      static IsAbsoluteUrl(FF) {
        return 0 === FF.indexOf("//") || -1 !== FF.indexOf("://") && (-1 !== FF.indexOf(".") && (-1 !== FF.indexOf("/") && (!(FF.indexOf(":") > FF.indexOf("/")) && (FF.indexOf("://") < FF.indexOf(".") || (0 === FF.indexOf("data:") || 0 === FF.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(FF) {
        gF.f.ScriptBaseUrl = FF
      }
      static get ScriptBaseUrl() {
        return gF.f.ScriptBaseUrl
      }
      static set CDNBaseUrl(FF) {
        HF.ScriptBaseUrl = FF, HF.AssetBaseUrl = FF
      }
      static set ScriptPreprocessUrl(FF) {
        gF.f.ScriptPreprocessUrl = FF
      }
      static get ScriptPreprocessUrl() {
        return gF.f.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return gF.f.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(FF) {
        gF.f.DefaultRetryStrategy = FF
      }
      static get CorsBehavior() {
        return gF.f.CorsBehavior
      }
      static set CorsBehavior(FF) {
        gF.f.CorsBehavior = FF
      }
      static get UseFallbackTexture() {
        return qF.e.UseFallbackTexture
      }
      static set UseFallbackTexture(FF) {
        qF.e.UseFallbackTexture = FF
      }
      static get RegisteredExternalClasses() {
        return lF.e.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(FF) {
        lF.e.RegisteredExternalClasses = FF
      }
      static get fallbackTexture() {
        return qF.e.FallbackTexture
      }
      static set fallbackTexture(FF) {
        qF.e.FallbackTexture = FF
      }
      static FetchToRef(FF, jF, pF, HF, oF, vF) {
        const WF = 4 * ((Math.abs(FF) * pF % pF | 0) + (Math.abs(jF) * HF % HF | 0) * pF);
        vF.r = oF[WF] / 255, vF.g = oF[WF + 1] / 255, vF.b = oF[WF + 2] / 255, vF.a = oF[WF + 3] / 255
      }
      static Mix(FF, jF, pF) {
        return 0
      }
      static Instantiate(FF) {
        return lF.e.Instantiate(FF)
      }
      static SetImmediate(FF) {
        iF.e.SetImmediate(FF)
      }
      static IsExponentOfTwo(FF) {
        return !0
      }
      static FloatRound(FF) {
        return Math.fround(FF)
      }
      static GetFilename(FF) {
        const jF = FF.lastIndexOf("/");
        return jF < 0 ? FF : FF.substring(jF + 1)
      }
      static GetFolderPath(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const pF = FF.lastIndexOf("/");
        return pF < 0 ? jF ? FF : "" : FF.substring(0, pF + 1)
      }
      static ToDegrees(FF) {
        return 180 * FF / Math.PI
      }
      static ToRadians(FF) {
        return FF * Math.PI / 180
      }
      static SmoothAngleChange(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const HF = this.ToRadians(FF),
          oF = this.ToRadians(jF);
        return this.ToDegrees(Math.atan2((1 - pF) * Math.sin(oF) + pF * Math.sin(HF), (1 - pF) * Math.cos(oF) + pF * Math.cos(HF)))
      }
      static MakeArray(FF, jF) {
        return !0 === jF || void 0 !== FF && null != FF ? Array.isArray(FF) ? FF : [FF] : null
      }
      static GetPointerPrefix(FF) {
        return (0, vF.l)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(FF, jF) {
        (0, gF.H)(FF, jF)
      }
      static SetReferrerPolicyBehavior(FF, jF) {
        jF.referrerPolicy = FF
      }
      static get PreprocessUrl() {
        return gF.f.PreprocessUrl
      }
      static set PreprocessUrl(FF) {
        gF.f.PreprocessUrl = FF
      }
      static LoadImage(FF, jF, pF, HF, oF, vF) {
        return (0, gF.u)(FF, jF, pF, HF, oF, vF)
      }
      static LoadFile(FF, jF, pF, HF, oF, vF) {
        return (0, gF.q)(FF, jF, pF, HF, oF, vF)
      }
      static async LoadFileAsync(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((pF, HF) => {
          (0, gF.q)(FF, (FF => {
            pF(FF)
          }), void 0, void 0, jF, ((FF, jF) => {
            HF(jF)
          }))
        }))
      }
      static GetAssetUrl(FF) {
        if (!FF) return "";
        if (HF.AssetBaseUrl && FF.startsWith(HF._DefaultAssetsUrl)) {
          const jF = HF.AssetBaseUrl.endsWith("/") ? HF.AssetBaseUrl.slice(0, -1) : HF.AssetBaseUrl;
          return FF.replace(HF._DefaultAssetsUrl, jF)
        }
        return FF
      }
      static GetBabylonScriptURL(FF, jF) {
        if (!FF) return "";
        if (FF.startsWith(HF._DefaultCdnUrl))
          if (HF.ScriptBaseUrl) {
            const jF = HF.ScriptBaseUrl.endsWith("/") ? HF.ScriptBaseUrl.slice(0, -1) : HF.ScriptBaseUrl;
            FF = FF.replace(HF._DefaultCdnUrl, jF)
          } else if (HF._CdnVersion) {
          const jF = `${HF._DefaultCdnUrl}/v${HF._CdnVersion}`;
          FF.startsWith(jF) || (FF = FF.replace(HF._DefaultCdnUrl, jF))
        }
        return FF = HF.ScriptPreprocessUrl(FF), jF && !HF.IsAbsoluteUrl(FF) && (FF = HF.GetAbsoluteUrl(FF)), FF
      }
      static LoadBabylonScript(FF, jF, pF, oF) {
        FF = HF.GetBabylonScriptURL(FF), HF.LoadScript(FF, jF, pF)
      }
      static async LoadBabylonScriptAsync(FF) {
        return FF = HF.GetBabylonScriptURL(FF), await HF.LoadScriptAsync(FF)
      }
      static _LoadScriptNative(FF, jF, pF, oF) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const FF = "Loading a script as an ES module is not supported in Babylon Native";
            return void pF?.(FF, new Error(FF))
          }
          HF.LoadFile(FF, (FF => {
            try {
              Function(FF).apply(null), jF && jF()
            } catch (HF) {
              pF && pF("LoadScript Error", HF)
            }
          }), void 0, void 0, !1, ((FF, jF) => {
            pF && pF("LoadScript Error", jF)
          }))
        }
      }
      static _LoadScriptWeb(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(FF), jF && jF()
          } catch (KF) {
            pF?.(`Unable to load script '${FF}' in worker`, KF)
          }
          return
        }
        if (!(0, vF.l)()) return void pF?.(`Cannot load script '${FF}' outside of a window or a worker`);
        const WF = document.getElementsByTagName("head")[0],
          tF = document.createElement("script");
        oF ? (tF.setAttribute("type", "module"), tF.innerText = FF) : (tF.setAttribute("type", "text/javascript"), tF.setAttribute("src", FF)), HF && (tF.id = HF), tF.onload = () => {
          jF && jF()
        }, tF.onerror = jF => {
          pF && pF(`Unable to load script '${FF}'`, jF)
        }, WF.appendChild(tF)
      }
      static async LoadScriptAsync(FF, jF) {
        return await new Promise(((pF, HF) => {
          this.LoadScript(FF, (() => {
            pF()
          }), ((FF, jF) => {
            HF(jF || new Error(FF))
          }), jF)
        }))
      }
      static ReadFileAsDataURL(FF, jF, pF) {
        const HF = new FileReader,
          vF = {
            onCompleteObservable: new oF.d,
            abort: () => HF.abort()
          };
        return HF.onloadend = () => {
          vF.onCompleteObservable.notifyObservers(vF)
        }, HF.onload = FF => {
          jF(FF.target.result)
        }, HF.onprogress = pF, HF.readAsDataURL(FF), vF
      }
      static ReadFile(FF, jF, pF, HF, oF) {
        return (0, gF.y)(FF, jF, pF, HF, oF)
      }
      static FileAsURL(FF) {
        const jF = new Blob([FF]);
        return window.URL.createObjectURL(jF)
      }
      static Format(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return FF.toFixed(jF)
      }
      static DeepCopy(FF, jF, pF, HF) {
        tF.b.DeepCopy(FF, jF, pF, HF)
      }
      static IsEmpty(FF) {
        for (const jF in FF)
          if (Object.prototype.hasOwnProperty.call(FF, jF)) return !1;
        return !0
      }
      static RegisterTopRootEvents(FF, jF) {
        for (let HF = 0; HF < jF.length; HF++) {
          const oF = jF[HF];
          FF.addEventListener(oF.name, oF.handler, !1);
          try {
            window.parent && window.parent.addEventListener(oF.name, oF.handler, !1)
          } catch (pF) {}
        }
      }
      static UnregisterTopRootEvents(FF, jF) {
        for (let HF = 0; HF < jF.length; HF++) {
          const oF = jF[HF];
          FF.removeEventListener(oF.name, oF.handler);
          try {
            FF.parent && FF.parent.removeEventListener(oF.name, oF.handler)
          } catch (pF) {}
        }
      }
      static async DumpFramebuffer(FF, jF, pF, HF) {
        throw (0, zF.l)("DumpTools")
      }
      static DumpData(FF, jF, pF, HF) {
        throw (0, zF.l)("DumpTools")
      }
      static async DumpDataAsync(FF, jF, pF) {
        throw (0, zF.l)("DumpTools")
      }
      static _IsOffScreenCanvas(FF) {
        return void 0 !== FF.convertToBlob
      }
      static ToBlob(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          oF = arguments.length > 3 ? arguments[3] : void 0;
        HF._IsOffScreenCanvas(FF) || FF.toBlob || (FF.toBlob = function(FF, jF, pF) {
          setTimeout((() => {
            const HF = atob(this.toDataURL(jF, pF).split(",")[1]),
              oF = HF.length,
              vF = new Uint8Array(oF);
            for (let FF = 0; FF < oF; FF++) vF[FF] = HF.charCodeAt(FF);
            FF(new Blob([vF]))
          }))
        }), HF._IsOffScreenCanvas(FF) ? FF.convertToBlob({
          type: pF,
          quality: oF
        }).then((FF => jF(FF))) : FF.toBlob((function(FF) {
          jF(FF)
        }), pF, oF)
      }
      static DownloadBlob(FF, jF) {
        if ("download" in document.createElement("a")) {
          if (!jF) {
            const FF = new Date;
            jF = "screenshot_" + ((FF.getFullYear() + "-" + (FF.getMonth() + 1)).slice(2) + "-" + FF.getDate() + "_" + FF.getHours() + "-" + ("0" + FF.getMinutes()).slice(-2)) + ".png"
          }
          HF.Download(FF, jF)
        } else if (FF && "undefined" !== typeof URL) {
          const jF = URL.createObjectURL(FF),
            pF = window.open("");
          if (!pF) return;
          const HF = pF.document.createElement("img");
          HF.onload = function() {
            URL.revokeObjectURL(jF)
          }, HF.src = jF, pF.document.body.appendChild(HF)
        }
      }
      static EncodeScreenshotCanvasData(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          oF = arguments.length > 3 ? arguments[3] : void 0,
          vF = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof oF && jF) {
          if (jF) {
            if (HF._IsOffScreenCanvas(FF)) return void FF.convertToBlob({
              type: pF,
              quality: vF
            }).then((FF => {
              const pF = new FileReader;
              pF.readAsDataURL(FF), pF.onloadend = () => {
                const FF = pF.result;
                jF(FF)
              }
            }));
            const oF = FF.toDataURL(pF, vF);
            jF(oF)
          }
        } else this.ToBlob(FF, (function(FF) {
          FF && HF.DownloadBlob(FF, oF), jF && jF("")
        }), pF, vF)
      }
      static Download(FF, jF) {
        if ("undefined" === typeof URL) return;
        const pF = window.URL.createObjectURL(FF),
          HF = document.createElement("a");
        document.body.appendChild(HF), HF.style.display = "none", HF.href = pF, HF.download = jF, HF.addEventListener("click", (() => {
          HF.parentElement && HF.parentElement.removeChild(HF)
        })), HF.click(), window.URL.revokeObjectURL(pF)
      }
      static BackCompatCameraNoPreventDefault(FF) {
        return "boolean" === typeof FF[0] ? FF[0] : "boolean" === typeof FF[1] && FF[1]
      }
      static CreateScreenshot(FF, jF, pF, HF) {
        throw (0, zF.l)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(FF, jF, pF) {
        throw (0, zF.l)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(FF, jF, pF, HF) {
        throw (0, zF.l)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(FF, jF, pF) {
        throw (0, zF.l)("ScreenshotTools")
      }
      static RandomId() {
        return (0, sF.b)()
      }
      static IsBase64(FF) {
        return (0, gF.m)(FF)
      }
      static DecodeBase64(FF) {
        return (0, gF.e)(FF)
      }
      static get errorsCount() {
        return WF.e.errorsCount
      }
      static Log(FF) {
        WF.e.Log(FF)
      }
      static Warn(FF) {
        WF.e.Warn(FF)
      }
      static Error(FF) {
        WF.e.Error(FF)
      }
      static get LogCache() {
        return WF.e.LogCache
      }
      static ClearLogCache() {
        WF.e.ClearLogCache()
      }
      static set LogLevels(FF) {
        WF.e.LogLevels = FF
      }
      static set PerformanceLogLevel(FF) {
        (FF & HF.PerformanceUserMarkLogLevel) !== HF.PerformanceUserMarkLogLevel ? (FF & HF.PerformanceConsoleLogLevel) !== HF.PerformanceConsoleLogLevel ? (HF.StartPerformanceCounter = HF._StartPerformanceCounterDisabled, HF.EndPerformanceCounter = HF._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), HF.StartPerformanceCounter = HF._StartMarkNative, HF.EndPerformanceCounter = HF._EndMarkNative) : (HF.StartPerformanceCounter = HF._StartPerformanceConsole, HF.EndPerformanceCounter = HF._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), HF.StartPerformanceCounter = HF._StartMarkNative, HF.EndPerformanceCounter = HF._EndMarkNative) : (HF.StartPerformanceCounter = HF._StartUserMark, HF.EndPerformanceCounter = HF._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(FF, jF) {}
      static _EndPerformanceCounterDisabled(FF, jF) {}
      static _StartUserMark(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!HF._Performance) {
          if (!(0, vF.l)()) return;
          HF._Performance = window.performance
        }
        jF && HF._Performance.mark && HF._Performance.mark(FF + "-Begin")
      }
      static _EndUserMark(FF) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && HF._Performance.mark && (HF._Performance.mark(FF + "-End"), HF._Performance.measure(FF, FF + "-Begin", FF + "-End"))
      }
      static _StartPerformanceConsole(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        jF && (HF._StartUserMark(FF, jF), console.time && console.time(FF))
      }
      static _EndPerformanceConsole(FF) {
        let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        jF && (HF._EndUserMark(FF, jF), console.timeEnd(FF))
      }
      static _StartMarkNative(FF) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (HF._NativePerformanceCounterHandles.has(FF)) HF.Warn(`Performance counter with name ${FF} is already started.`);
          else {
            const jF = _native.startPerformanceCounter(FF);
            HF._NativePerformanceCounterHandles.set(FF, jF)
          }
      }
      static _EndMarkNative(FF) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const jF = HF._NativePerformanceCounterHandles.get(FF);
          jF ? (_native.endPerformanceCounter(jF), HF._NativePerformanceCounterHandles.delete(FF)) : HF.Warn(`Performance counter with name ${FF} was not started.`)
        }
      }
      static get Now() {
        return KF.c.Now
      }
      static GetClassName(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = null;
        if (!jF && FF.getClassName) pF = FF.getClassName();
        else {
          if (FF instanceof Object) {
            pF = (jF ? FF : Object.getPrototypeOf(FF)).constructor.__bjsclassName__
          }
          pF || (pF = typeof FF)
        }
        return pF
      }
      static First(FF, jF) {
        for (const pF of FF)
          if (jF(pF)) return pF;
        return null
      }
      static getFullClassName(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          pF = null,
          HF = null;
        if (!jF && FF.getClassName) pF = FF.getClassName();
        else {
          if (FF instanceof Object) {
            const oF = jF ? FF : Object.getPrototypeOf(FF);
            pF = oF.constructor.__bjsclassName__, HF = oF.constructor.__bjsmoduleName__
          }
          pF || (pF = typeof FF)
        }
        return pF ? (null != HF ? HF + "." : "") + pF : null
      }
      static async DelayAsync(FF) {
        await new Promise((jF => {
          setTimeout((() => {
            jF()
          }), FF)
        }))
      }
      static IsSafari() {
        return !!(0, vF.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function JF(FF, jF) {
      return pF => {
        pF.__bjsclassName__ = FF, pF.__bjsmoduleName__ = null != jF ? jF : null
      }
    }
    HF = yF, yF.AssetBaseUrl = "", yF.UseCustomRequestHeaders = !1, yF.CustomRequestHeaders = CF.e.CustomRequestHeaders, yF.GetDOMTextContent = vF.d, yF._DefaultCdnUrl = "https://cdn.babylonjs.com", yF._CdnVersion = "9.28.0", yF._DefaultAssetsUrl = "https://assets.babylonjs.com/core", yF.LoadScript = "undefined" === typeof _native ? HF._LoadScriptWeb : HF._LoadScriptNative, yF.GetAbsoluteUrl = "object" === typeof document ? FF => {
      const jF = document.createElement("a");
      return jF.href = FF, jF.href
    } : "function" === typeof URL && "object" === typeof location ? FF => new URL(FF, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, yF.NoneLogLevel = WF.e.NoneLogLevel, yF.MessageLogLevel = WF.e.MessageLogLevel, yF.WarningLogLevel = WF.e.WarningLogLevel, yF.ErrorLogLevel = WF.e.ErrorLogLevel, yF.AllLogLevel = WF.e.AllLogLevel, yF.IsWindowObjectExist = vF.l, yF.PerformanceNoneLogLevel = 0, yF.PerformanceUserMarkLogLevel = 1, yF.PerformanceConsoleLogLevel = 2, yF._NativePerformanceCounterHandles = new Map, yF.StartPerformanceCounter = HF._StartPerformanceCounterDisabled, yF.EndPerformanceCounter = HF._EndPerformanceCounterDisabled;
    class RF {
      constructor(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = FF, this.index = HF - 1, this._done = !1, this._fn = jF, this._successCallback = pF
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(FF, jF, pF) {
        const HF = new RF(FF, jF, pF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return HF.executeNext(), HF
      }
      static SyncAsyncForLoop(FF, jF, pF, HF, oF) {
        let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return RF.Run(Math.ceil(FF / jF), (HF => {
          oF && oF() ? HF.breakLoop() : setTimeout((() => {
            for (let vF = 0; vF < jF; ++vF) {
              const WF = HF.index * jF + vF;
              if (WF >= FF) break;
              if (pF(WF), oF && oF()) {
                HF.breakLoop();
                break
              }
            }
            HF.executeNext()
          }), vF)
        }), HF)
      }
    }
    let DF = !1;

    function hF() {
      DF || (DF = !0, yF.Mix = ZF.i, yF.IsExponentOfTwo = ZF.h, qF.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);