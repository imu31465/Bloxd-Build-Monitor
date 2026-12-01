export const id = 303;
export const ids = [303];
export const modules = {
  43107: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(41287),
      fe = Pe(39593);
    class Ee {
      static Instantiate(ee) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ee]) return this.RegisteredExternalClasses[ee];
        const Me = (0, fe.e)(ee);
        if (Me) return Me;
        Be.d.Warn(ee + " not found, you may have missed an import.");
        const Pe = ee.split(".");
        let Ee = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let Be = 0, fe = Pe.length; Be < fe; Be++) Ee = Ee[Pe[Be]];
        return "function" !== typeof Ee ? null : Ee
      }
    }
    Ee.RegisteredExternalClasses = {}
  },
  42920: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(42879);
    class fe {
      static get Now() {
        return (0, Be.i)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  42944: (ee, Me, Pe) => {
    function Be(ee) {
      let Me = 1;
      do {
        Me *= 2
      } while (Me < ee);
      return Me === ee
    }

    function fe(ee, Me, Pe) {
      return ee * (1 - Pe) + Me * Pe
    }

    function Ee(ee) {
      const Me = Ne(ee),
        Pe = Qe(ee);
      return Me - ee > ee - Pe ? Pe : Me
    }

    function Ne(ee) {
      return ee--, ee |= ee >> 1, ee |= ee >> 2, ee |= ee >> 4, ee |= ee >> 8, ee |= ee >> 16, ++ee
    }

    function Qe(ee) {
      return ee |= ee >> 1, ee |= ee >> 2, ee |= ee >> 4, ee |= ee >> 8, (ee |= ee >> 16) - (ee >> 1)
    }

    function Fe(ee, Me) {
      let Pe;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          Pe = Qe(ee);
          break;
        case 2:
          Pe = Ee(ee);
          break;
        default:
          Pe = Ne(ee)
      }
      return Math.min(Pe, Me)
    }
    Pe.d(Me, {
      d: () => Qe,
      f: () => Fe,
      h: () => Be,
      l: () => fe,
      n: () => Ee
    })
  },
  43104: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ze,
      c: () => re,
      f: () => Re,
      g: () => ue
    });
    var Be, fe = Pe(39579),
      Ee = Pe(42879),
      Ne = Pe(41287),
      Qe = Pe(41285),
      Fe = Pe(42920),
      ge = Pe(42895),
      Ue = Pe(43062),
      Ke = Pe(39574),
      ke = Pe(43056),
      ie = Pe(42909),
      de = Pe(43107),
      me = Pe(40391),
      Oe = Pe(42944);
    class Re {
      static get BaseUrl() {
        return ke.g.BaseUrl
      }
      static set BaseUrl(ee) {
        ke.g.BaseUrl = ee
      }
      static get CleanUrl() {
        return ke.g.CleanUrl
      }
      static set CleanUrl(ee) {
        ke.g.CleanUrl = ee
      }
      static IsAbsoluteUrl(ee) {
        return 0 === ee.indexOf("//") || -1 !== ee.indexOf("://") && (-1 !== ee.indexOf(".") && (-1 !== ee.indexOf("/") && (!(ee.indexOf(":") > ee.indexOf("/")) && (ee.indexOf("://") < ee.indexOf(".") || (0 === ee.indexOf("data:") || 0 === ee.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(ee) {
        ke.g.ScriptBaseUrl = ee
      }
      static get ScriptBaseUrl() {
        return ke.g.ScriptBaseUrl
      }
      static set CDNBaseUrl(ee) {
        Be.ScriptBaseUrl = ee, Be.AssetBaseUrl = ee
      }
      static set ScriptPreprocessUrl(ee) {
        ke.g.ScriptPreprocessUrl = ee
      }
      static get ScriptPreprocessUrl() {
        return ke.g.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return ke.g.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(ee) {
        ke.g.DefaultRetryStrategy = ee
      }
      static get CorsBehavior() {
        return ke.g.CorsBehavior
      }
      static set CorsBehavior(ee) {
        ke.g.CorsBehavior = ee
      }
      static get UseFallbackTexture() {
        return Ke.c.UseFallbackTexture
      }
      static set UseFallbackTexture(ee) {
        Ke.c.UseFallbackTexture = ee
      }
      static get RegisteredExternalClasses() {
        return de.c.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(ee) {
        de.c.RegisteredExternalClasses = ee
      }
      static get fallbackTexture() {
        return Ke.c.FallbackTexture
      }
      static set fallbackTexture(ee) {
        Ke.c.FallbackTexture = ee
      }
      static FetchToRef(ee, Me, Pe, Be, fe, Ee) {
        const Ne = 4 * ((Math.abs(ee) * Pe % Pe | 0) + (Math.abs(Me) * Be % Be | 0) * Pe);
        Ee.r = fe[Ne] / 255, Ee.g = fe[Ne + 1] / 255, Ee.b = fe[Ne + 2] / 255, Ee.a = fe[Ne + 3] / 255
      }
      static Mix(ee, Me, Pe) {
        return 0
      }
      static Instantiate(ee) {
        return de.c.Instantiate(ee)
      }
      static SetImmediate(ee) {
        ie.e.SetImmediate(ee)
      }
      static IsExponentOfTwo(ee) {
        return !0
      }
      static FloatRound(ee) {
        return Math.fround(ee)
      }
      static GetFilename(ee) {
        const Me = ee.lastIndexOf("/");
        return Me < 0 ? ee : ee.substring(Me + 1)
      }
      static GetFolderPath(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Pe = ee.lastIndexOf("/");
        return Pe < 0 ? Me ? ee : "" : ee.substring(0, Pe + 1)
      }
      static ToDegrees(ee) {
        return 180 * ee / Math.PI
      }
      static ToRadians(ee) {
        return ee * Math.PI / 180
      }
      static SmoothAngleChange(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const Be = this.ToRadians(ee),
          fe = this.ToRadians(Me);
        return this.ToDegrees(Math.atan2((1 - Pe) * Math.sin(fe) + Pe * Math.sin(Be), (1 - Pe) * Math.cos(fe) + Pe * Math.cos(Be)))
      }
      static MakeArray(ee, Me) {
        return !0 === Me || void 0 !== ee && null != ee ? Array.isArray(ee) ? ee : [ee] : null
      }
      static GetPointerPrefix(ee) {
        return (0, Ee.i)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(ee, Me) {
        (0, ke.x)(ee, Me)
      }
      static SetReferrerPolicyBehavior(ee, Me) {
        Me.referrerPolicy = ee
      }
      static get PreprocessUrl() {
        return ke.g.PreprocessUrl
      }
      static set PreprocessUrl(ee) {
        ke.g.PreprocessUrl = ee
      }
      static LoadImage(ee, Me, Pe, Be, fe, Ee) {
        return (0, ke.n)(ee, Me, Pe, Be, fe, Ee)
      }
      static LoadFile(ee, Me, Pe, Be, fe, Ee) {
        return (0, ke.m)(ee, Me, Pe, Be, fe, Ee)
      }
      static async LoadFileAsync(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((Pe, Be) => {
          (0, ke.m)(ee, (ee => {
            Pe(ee)
          }), void 0, void 0, Me, ((ee, Me) => {
            Be(Me)
          }))
        }))
      }
      static GetAssetUrl(ee) {
        if (!ee) return "";
        if (Be.AssetBaseUrl && ee.startsWith(Be._DefaultAssetsUrl)) {
          const Me = Be.AssetBaseUrl.endsWith("/") ? Be.AssetBaseUrl.slice(0, -1) : Be.AssetBaseUrl;
          return ee.replace(Be._DefaultAssetsUrl, Me)
        }
        return ee
      }
      static GetBabylonScriptURL(ee, Me) {
        if (!ee) return "";
        if (ee.startsWith(Be._DefaultCdnUrl))
          if (Be.ScriptBaseUrl) {
            const Me = Be.ScriptBaseUrl.endsWith("/") ? Be.ScriptBaseUrl.slice(0, -1) : Be.ScriptBaseUrl;
            ee = ee.replace(Be._DefaultCdnUrl, Me)
          } else if (Be._CdnVersion) {
          const Me = `${Be._DefaultCdnUrl}/v${Be._CdnVersion}`;
          ee.startsWith(Me) || (ee = ee.replace(Be._DefaultCdnUrl, Me))
        }
        return ee = Be.ScriptPreprocessUrl(ee), Me && !Be.IsAbsoluteUrl(ee) && (ee = Be.GetAbsoluteUrl(ee)), ee
      }
      static LoadBabylonScript(ee, Me, Pe, fe) {
        ee = Be.GetBabylonScriptURL(ee), Be.LoadScript(ee, Me, Pe)
      }
      static async LoadBabylonScriptAsync(ee) {
        return ee = Be.GetBabylonScriptURL(ee), await Be.LoadScriptAsync(ee)
      }
      static _LoadScriptNative(ee, Me, Pe, fe) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const ee = "Loading a script as an ES module is not supported in Babylon Native";
            return void Pe?.(ee, new Error(ee))
          }
          Be.LoadFile(ee, (ee => {
            try {
              Function(ee).apply(null), Me && Me()
            } catch (Be) {
              Pe && Pe("LoadScript Error", Be)
            }
          }), void 0, void 0, !1, ((ee, Me) => {
            Pe && Pe("LoadScript Error", Me)
          }))
        }
      }
      static _LoadScriptWeb(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(ee), Me && Me()
          } catch (Fe) {
            Pe?.(`Unable to load script '${ee}' in worker`, Fe)
          }
          return
        }
        if (!(0, Ee.i)()) return void Pe?.(`Cannot load script '${ee}' outside of a window or a worker`);
        const Ne = document.getElementsByTagName("head")[0],
          Qe = document.createElement("script");
        fe ? (Qe.setAttribute("type", "module"), Qe.innerText = ee) : (Qe.setAttribute("type", "text/javascript"), Qe.setAttribute("src", ee)), Be && (Qe.id = Be), Qe.onload = () => {
          Me && Me()
        }, Qe.onerror = Me => {
          Pe && Pe(`Unable to load script '${ee}'`, Me)
        }, Ne.appendChild(Qe)
      }
      static async LoadScriptAsync(ee, Me) {
        return await new Promise(((Pe, Be) => {
          this.LoadScript(ee, (() => {
            Pe()
          }), ((ee, Me) => {
            Be(Me || new Error(ee))
          }), Me)
        }))
      }
      static ReadFileAsDataURL(ee, Me, Pe) {
        const Be = new FileReader,
          Ee = {
            onCompleteObservable: new fe.d,
            abort: () => Be.abort()
          };
        return Be.onloadend = () => {
          Ee.onCompleteObservable.notifyObservers(Ee)
        }, Be.onload = ee => {
          Me(ee.target.result)
        }, Be.onprogress = Pe, Be.readAsDataURL(ee), Ee
      }
      static ReadFile(ee, Me, Pe, Be, fe) {
        return (0, ke.p)(ee, Me, Pe, Be, fe)
      }
      static FileAsURL(ee) {
        const Me = new Blob([ee]);
        return window.URL.createObjectURL(Me)
      }
      static Format(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return ee.toFixed(Me)
      }
      static DeepCopy(ee, Me, Pe, Be) {
        Qe.c.DeepCopy(ee, Me, Pe, Be)
      }
      static IsEmpty(ee) {
        for (const Me in ee)
          if (Object.prototype.hasOwnProperty.call(ee, Me)) return !1;
        return !0
      }
      static RegisterTopRootEvents(ee, Me) {
        for (let Be = 0; Be < Me.length; Be++) {
          const fe = Me[Be];
          ee.addEventListener(fe.name, fe.handler, !1);
          try {
            window.parent && window.parent.addEventListener(fe.name, fe.handler, !1)
          } catch (Pe) {}
        }
      }
      static UnregisterTopRootEvents(ee, Me) {
        for (let Be = 0; Be < Me.length; Be++) {
          const fe = Me[Be];
          ee.removeEventListener(fe.name, fe.handler);
          try {
            ee.parent && ee.parent.removeEventListener(fe.name, fe.handler)
          } catch (Pe) {}
        }
      }
      static async DumpFramebuffer(ee, Me, Pe, Be) {
        throw (0, ge.j)("DumpTools")
      }
      static DumpData(ee, Me, Pe, Be) {
        throw (0, ge.j)("DumpTools")
      }
      static async DumpDataAsync(ee, Me, Pe) {
        throw (0, ge.j)("DumpTools")
      }
      static _IsOffScreenCanvas(ee) {
        return void 0 !== ee.convertToBlob
      }
      static ToBlob(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          fe = arguments.length > 3 ? arguments[3] : void 0;
        Be._IsOffScreenCanvas(ee) || ee.toBlob || (ee.toBlob = function(ee, Me, Pe) {
          setTimeout((() => {
            const Be = atob(this.toDataURL(Me, Pe).split(",")[1]),
              fe = Be.length,
              Ee = new Uint8Array(fe);
            for (let ee = 0; ee < fe; ee++) Ee[ee] = Be.charCodeAt(ee);
            ee(new Blob([Ee]))
          }))
        }), Be._IsOffScreenCanvas(ee) ? ee.convertToBlob({
          type: Pe,
          quality: fe
        }).then((ee => Me(ee))) : ee.toBlob((function(ee) {
          Me(ee)
        }), Pe, fe)
      }
      static DownloadBlob(ee, Me) {
        if ("download" in document.createElement("a")) {
          if (!Me) {
            const ee = new Date;
            Me = "screenshot_" + ((ee.getFullYear() + "-" + (ee.getMonth() + 1)).slice(2) + "-" + ee.getDate() + "_" + ee.getHours() + "-" + ("0" + ee.getMinutes()).slice(-2)) + ".png"
          }
          Be.Download(ee, Me)
        } else if (ee && "undefined" !== typeof URL) {
          const Me = URL.createObjectURL(ee),
            Pe = window.open("");
          if (!Pe) return;
          const Be = Pe.document.createElement("img");
          Be.onload = function() {
            URL.revokeObjectURL(Me)
          }, Be.src = Me, Pe.document.body.appendChild(Be)
        }
      }
      static EncodeScreenshotCanvasData(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          fe = arguments.length > 3 ? arguments[3] : void 0,
          Ee = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof fe && Me) {
          if (Me) {
            if (Be._IsOffScreenCanvas(ee)) return void ee.convertToBlob({
              type: Pe,
              quality: Ee
            }).then((ee => {
              const Pe = new FileReader;
              Pe.readAsDataURL(ee), Pe.onloadend = () => {
                const ee = Pe.result;
                Me(ee)
              }
            }));
            const fe = ee.toDataURL(Pe, Ee);
            Me(fe)
          }
        } else this.ToBlob(ee, (function(ee) {
          ee && Be.DownloadBlob(ee, fe), Me && Me("")
        }), Pe, Ee)
      }
      static Download(ee, Me) {
        if ("undefined" === typeof URL) return;
        const Pe = window.URL.createObjectURL(ee),
          Be = document.createElement("a");
        document.body.appendChild(Be), Be.style.display = "none", Be.href = Pe, Be.download = Me, Be.addEventListener("click", (() => {
          Be.parentElement && Be.parentElement.removeChild(Be)
        })), Be.click(), window.URL.revokeObjectURL(Pe)
      }
      static BackCompatCameraNoPreventDefault(ee) {
        return "boolean" === typeof ee[0] ? ee[0] : "boolean" === typeof ee[1] && ee[1]
      }
      static CreateScreenshot(ee, Me, Pe, Be) {
        throw (0, ge.j)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(ee, Me, Pe) {
        throw (0, ge.j)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(ee, Me, Pe, Be) {
        throw (0, ge.j)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(ee, Me, Pe) {
        throw (0, ge.j)("ScreenshotTools")
      }
      static RandomId() {
        return (0, me.e)()
      }
      static IsBase64(ee) {
        return (0, ke.j)(ee)
      }
      static DecodeBase64(ee) {
        return (0, ke.d)(ee)
      }
      static get errorsCount() {
        return Ne.d.errorsCount
      }
      static Log(ee) {
        Ne.d.Log(ee)
      }
      static Warn(ee) {
        Ne.d.Warn(ee)
      }
      static Error(ee) {
        Ne.d.Error(ee)
      }
      static get LogCache() {
        return Ne.d.LogCache
      }
      static ClearLogCache() {
        Ne.d.ClearLogCache()
      }
      static set LogLevels(ee) {
        Ne.d.LogLevels = ee
      }
      static set PerformanceLogLevel(ee) {
        (ee & Be.PerformanceUserMarkLogLevel) !== Be.PerformanceUserMarkLogLevel ? (ee & Be.PerformanceConsoleLogLevel) !== Be.PerformanceConsoleLogLevel ? (Be.StartPerformanceCounter = Be._StartPerformanceCounterDisabled, Be.EndPerformanceCounter = Be._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), Be.StartPerformanceCounter = Be._StartMarkNative, Be.EndPerformanceCounter = Be._EndMarkNative) : (Be.StartPerformanceCounter = Be._StartPerformanceConsole, Be.EndPerformanceCounter = Be._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), Be.StartPerformanceCounter = Be._StartMarkNative, Be.EndPerformanceCounter = Be._EndMarkNative) : (Be.StartPerformanceCounter = Be._StartUserMark, Be.EndPerformanceCounter = Be._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(ee, Me) {}
      static _EndPerformanceCounterDisabled(ee, Me) {}
      static _StartUserMark(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!Be._Performance) {
          if (!(0, Ee.i)()) return;
          Be._Performance = window.performance
        }
        Me && Be._Performance.mark && Be._Performance.mark(ee + "-Begin")
      }
      static _EndUserMark(ee) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && Be._Performance.mark && (Be._Performance.mark(ee + "-End"), Be._Performance.measure(ee, ee + "-Begin", ee + "-End"))
      }
      static _StartPerformanceConsole(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Me && (Be._StartUserMark(ee, Me), console.time && console.time(ee))
      }
      static _EndPerformanceConsole(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Me && (Be._EndUserMark(ee, Me), console.timeEnd(ee))
      }
      static _StartMarkNative(ee) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (Be._NativePerformanceCounterHandles.has(ee)) Be.Warn(`Performance counter with name ${ee} is already started.`);
          else {
            const Me = _native.startPerformanceCounter(ee);
            Be._NativePerformanceCounterHandles.set(ee, Me)
          }
      }
      static _EndMarkNative(ee) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const Me = Be._NativePerformanceCounterHandles.get(ee);
          Me ? (_native.endPerformanceCounter(Me), Be._NativePerformanceCounterHandles.delete(ee)) : Be.Warn(`Performance counter with name ${ee} was not started.`)
        }
      }
      static get Now() {
        return Fe.d.Now
      }
      static GetClassName(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = null;
        if (!Me && ee.getClassName) Pe = ee.getClassName();
        else {
          if (ee instanceof Object) {
            Pe = (Me ? ee : Object.getPrototypeOf(ee)).constructor.__bjsclassName__
          }
          Pe || (Pe = typeof ee)
        }
        return Pe
      }
      static First(ee, Me) {
        for (const Pe of ee)
          if (Me(Pe)) return Pe;
        return null
      }
      static getFullClassName(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = null,
          Be = null;
        if (!Me && ee.getClassName) Pe = ee.getClassName();
        else {
          if (ee instanceof Object) {
            const fe = Me ? ee : Object.getPrototypeOf(ee);
            Pe = fe.constructor.__bjsclassName__, Be = fe.constructor.__bjsmoduleName__
          }
          Pe || (Pe = typeof ee)
        }
        return Pe ? (null != Be ? Be + "." : "") + Pe : null
      }
      static async DelayAsync(ee) {
        await new Promise((Me => {
          setTimeout((() => {
            Me()
          }), ee)
        }))
      }
      static IsSafari() {
        return !!(0, Ee.g)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function ue(ee, Me) {
      return Pe => {
        Pe.__bjsclassName__ = ee, Pe.__bjsmoduleName__ = null != Me ? Me : null
      }
    }
    Be = Re, Re.AssetBaseUrl = "", Re.UseCustomRequestHeaders = !1, Re.CustomRequestHeaders = Ue.b.CustomRequestHeaders, Re.GetDOMTextContent = Ee.c, Re._DefaultCdnUrl = "https://cdn.babylonjs.com", Re._CdnVersion = "9.28.0", Re._DefaultAssetsUrl = "https://assets.babylonjs.com/core", Re.LoadScript = "undefined" === typeof _native ? Be._LoadScriptWeb : Be._LoadScriptNative, Re.GetAbsoluteUrl = "object" === typeof document ? ee => {
      const Me = document.createElement("a");
      return Me.href = ee, Me.href
    } : "function" === typeof URL && "object" === typeof location ? ee => new URL(ee, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, Re.NoneLogLevel = Ne.d.NoneLogLevel, Re.MessageLogLevel = Ne.d.MessageLogLevel, Re.WarningLogLevel = Ne.d.WarningLogLevel, Re.ErrorLogLevel = Ne.d.ErrorLogLevel, Re.AllLogLevel = Ne.d.AllLogLevel, Re.IsWindowObjectExist = Ee.i, Re.PerformanceNoneLogLevel = 0, Re.PerformanceUserMarkLogLevel = 1, Re.PerformanceConsoleLogLevel = 2, Re._NativePerformanceCounterHandles = new Map, Re.StartPerformanceCounter = Be._StartPerformanceCounterDisabled, Re.EndPerformanceCounter = Be._EndPerformanceCounterDisabled;
    class Ze {
      constructor(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = ee, this.index = Be - 1, this._done = !1, this._fn = Me, this._successCallback = Pe
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(ee, Me, Pe) {
        const Be = new Ze(ee, Me, Pe, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return Be.executeNext(), Be
      }
      static SyncAsyncForLoop(ee, Me, Pe, Be, fe) {
        let Ee = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return Ze.Run(Math.ceil(ee / Me), (Be => {
          fe && fe() ? Be.breakLoop() : setTimeout((() => {
            for (let Ee = 0; Ee < Me; ++Ee) {
              const Ne = Be.index * Me + Ee;
              if (Ne >= ee) break;
              if (Pe(Ne), fe && fe()) {
                Be.breakLoop();
                break
              }
            }
            Be.executeNext()
          }), Ee)
        }), Be)
      }
    }
    let Se = !1;

    function re() {
      Se || (Se = !0, Re.Mix = Oe.l, Re.IsExponentOfTwo = Oe.h, Ke.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);