export const id = 297;
export const ids = [297];
export const modules = {
  42660: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(40814),
      aC = lC(39182);
    class PC {
      static Instantiate(CC) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[CC]) return this.RegisteredExternalClasses[CC];
        const DC = (0, aC.e)(CC);
        if (DC) return DC;
        oC.c.Warn(CC + " not found, you may have missed an import.");
        const lC = CC.split(".");
        let PC = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let oC = 0, aC = lC.length; oC < aC; oC++) PC = PC[lC[oC]];
        return "function" !== typeof PC ? null : PC
      }
    }
    PC.RegisteredExternalClasses = {}
  },
  42430: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(42389);
    class aC {
      static get Now() {
        return (0, oC.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  42459: (CC, DC, lC) => {
    function oC(CC) {
      let DC = 1;
      do {
        DC *= 2
      } while (DC < CC);
      return DC === CC
    }

    function aC(CC, DC, lC) {
      return CC * (1 - lC) + DC * lC
    }

    function PC(CC) {
      const DC = AC(CC),
        lC = KC(CC);
      return DC - CC > CC - lC ? lC : DC
    }

    function AC(CC) {
      return CC--, CC |= CC >> 1, CC |= CC >> 2, CC |= CC >> 4, CC |= CC >> 8, CC |= CC >> 16, ++CC
    }

    function KC(CC) {
      return CC |= CC >> 1, CC |= CC >> 2, CC |= CC >> 4, CC |= CC >> 8, (CC |= CC >> 16) - (CC >> 1)
    }

    function LC(CC, DC) {
      let lC;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          lC = KC(CC);
          break;
        case 2:
          lC = PC(CC);
          break;
        default:
          lC = AC(CC)
      }
      return Math.min(lC, DC)
    }
    lC.d(DC, {
      e: () => KC,
      i: () => LC,
      j: () => oC,
      n: () => aC,
      q: () => PC
    })
  },
  42651: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => RC,
      h: () => xC,
      j: () => iC,
      k: () => XC
    });
    var oC, aC = lC(39174),
      PC = lC(42389),
      AC = lC(40814),
      KC = lC(40806),
      LC = lC(42430),
      vC = lC(42405),
      bC = lC(42594),
      cC = lC(39165),
      hC = lC(42585),
      kC = lC(42417),
      QC = lC(42660),
      rC = lC(40003),
      yC = lC(42459);
    class iC {
      static get BaseUrl() {
        return hC.e.BaseUrl
      }
      static set BaseUrl(CC) {
        hC.e.BaseUrl = CC
      }
      static get CleanUrl() {
        return hC.e.CleanUrl
      }
      static set CleanUrl(CC) {
        hC.e.CleanUrl = CC
      }
      static IsAbsoluteUrl(CC) {
        return 0 === CC.indexOf("//") || -1 !== CC.indexOf("://") && (-1 !== CC.indexOf(".") && (-1 !== CC.indexOf("/") && (!(CC.indexOf(":") > CC.indexOf("/")) && (CC.indexOf("://") < CC.indexOf(".") || (0 === CC.indexOf("data:") || 0 === CC.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(CC) {
        hC.e.ScriptBaseUrl = CC
      }
      static get ScriptBaseUrl() {
        return hC.e.ScriptBaseUrl
      }
      static set CDNBaseUrl(CC) {
        oC.ScriptBaseUrl = CC, oC.AssetBaseUrl = CC
      }
      static set ScriptPreprocessUrl(CC) {
        hC.e.ScriptPreprocessUrl = CC
      }
      static get ScriptPreprocessUrl() {
        return hC.e.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return hC.e.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(CC) {
        hC.e.DefaultRetryStrategy = CC
      }
      static get CorsBehavior() {
        return hC.e.CorsBehavior
      }
      static set CorsBehavior(CC) {
        hC.e.CorsBehavior = CC
      }
      static get UseFallbackTexture() {
        return cC.b.UseFallbackTexture
      }
      static set UseFallbackTexture(CC) {
        cC.b.UseFallbackTexture = CC
      }
      static get RegisteredExternalClasses() {
        return QC.c.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(CC) {
        QC.c.RegisteredExternalClasses = CC
      }
      static get fallbackTexture() {
        return cC.b.FallbackTexture
      }
      static set fallbackTexture(CC) {
        cC.b.FallbackTexture = CC
      }
      static FetchToRef(CC, DC, lC, oC, aC, PC) {
        const AC = 4 * ((Math.abs(CC) * lC % lC | 0) + (Math.abs(DC) * oC % oC | 0) * lC);
        PC.r = aC[AC] / 255, PC.g = aC[AC + 1] / 255, PC.b = aC[AC + 2] / 255, PC.a = aC[AC + 3] / 255
      }
      static Mix(CC, DC, lC) {
        return 0
      }
      static Instantiate(CC) {
        return QC.c.Instantiate(CC)
      }
      static SetImmediate(CC) {
        kC.d.SetImmediate(CC)
      }
      static IsExponentOfTwo(CC) {
        return !0
      }
      static FloatRound(CC) {
        return Math.fround(CC)
      }
      static GetFilename(CC) {
        const DC = CC.lastIndexOf("/");
        return DC < 0 ? CC : CC.substring(DC + 1)
      }
      static GetFolderPath(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const lC = CC.lastIndexOf("/");
        return lC < 0 ? DC ? CC : "" : CC.substring(0, lC + 1)
      }
      static ToDegrees(CC) {
        return 180 * CC / Math.PI
      }
      static ToRadians(CC) {
        return CC * Math.PI / 180
      }
      static SmoothAngleChange(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const oC = this.ToRadians(CC),
          aC = this.ToRadians(DC);
        return this.ToDegrees(Math.atan2((1 - lC) * Math.sin(aC) + lC * Math.sin(oC), (1 - lC) * Math.cos(aC) + lC * Math.cos(oC)))
      }
      static MakeArray(CC, DC) {
        return !0 === DC || void 0 !== CC && null != CC ? Array.isArray(CC) ? CC : [CC] : null
      }
      static GetPointerPrefix(CC) {
        return (0, PC.l)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(CC, DC) {
        (0, hC.v)(CC, DC)
      }
      static SetReferrerPolicyBehavior(CC, DC) {
        DC.referrerPolicy = CC
      }
      static get PreprocessUrl() {
        return hC.e.PreprocessUrl
      }
      static set PreprocessUrl(CC) {
        hC.e.PreprocessUrl = CC
      }
      static LoadImage(CC, DC, lC, oC, aC, PC) {
        return (0, hC.n)(CC, DC, lC, oC, aC, PC)
      }
      static LoadFile(CC, DC, lC, oC, aC, PC) {
        return (0, hC.k)(CC, DC, lC, oC, aC, PC)
      }
      static async LoadFileAsync(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((lC, oC) => {
          (0, hC.k)(CC, (CC => {
            lC(CC)
          }), void 0, void 0, DC, ((CC, DC) => {
            oC(DC)
          }))
        }))
      }
      static GetAssetUrl(CC) {
        if (!CC) return "";
        if (oC.AssetBaseUrl && CC.startsWith(oC._DefaultAssetsUrl)) {
          const DC = oC.AssetBaseUrl.endsWith("/") ? oC.AssetBaseUrl.slice(0, -1) : oC.AssetBaseUrl;
          return CC.replace(oC._DefaultAssetsUrl, DC)
        }
        return CC
      }
      static GetBabylonScriptURL(CC, DC) {
        if (!CC) return "";
        if (CC.startsWith(oC._DefaultCdnUrl))
          if (oC.ScriptBaseUrl) {
            const DC = oC.ScriptBaseUrl.endsWith("/") ? oC.ScriptBaseUrl.slice(0, -1) : oC.ScriptBaseUrl;
            CC = CC.replace(oC._DefaultCdnUrl, DC)
          } else if (oC._CdnVersion) {
          const DC = `${oC._DefaultCdnUrl}/v${oC._CdnVersion}`;
          CC.startsWith(DC) || (CC = CC.replace(oC._DefaultCdnUrl, DC))
        }
        return CC = oC.ScriptPreprocessUrl(CC), DC && !oC.IsAbsoluteUrl(CC) && (CC = oC.GetAbsoluteUrl(CC)), CC
      }
      static LoadBabylonScript(CC, DC, lC, aC) {
        CC = oC.GetBabylonScriptURL(CC), oC.LoadScript(CC, DC, lC)
      }
      static async LoadBabylonScriptAsync(CC) {
        return CC = oC.GetBabylonScriptURL(CC), await oC.LoadScriptAsync(CC)
      }
      static _LoadScriptNative(CC, DC, lC, aC) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const CC = "Loading a script as an ES module is not supported in Babylon Native";
            return void lC?.(CC, new Error(CC))
          }
          oC.LoadFile(CC, (CC => {
            try {
              Function(CC).apply(null), DC && DC()
            } catch (oC) {
              lC && lC("LoadScript Error", oC)
            }
          }), void 0, void 0, !1, ((CC, DC) => {
            lC && lC("LoadScript Error", DC)
          }))
        }
      }
      static _LoadScriptWeb(CC, DC, lC, oC) {
        let aC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(CC), DC && DC()
          } catch (LC) {
            lC?.(`Unable to load script '${CC}' in worker`, LC)
          }
          return
        }
        if (!(0, PC.l)()) return void lC?.(`Cannot load script '${CC}' outside of a window or a worker`);
        const AC = document.getElementsByTagName("head")[0],
          KC = document.createElement("script");
        aC ? (KC.setAttribute("type", "module"), KC.innerText = CC) : (KC.setAttribute("type", "text/javascript"), KC.setAttribute("src", CC)), oC && (KC.id = oC), KC.onload = () => {
          DC && DC()
        }, KC.onerror = DC => {
          lC && lC(`Unable to load script '${CC}'`, DC)
        }, AC.appendChild(KC)
      }
      static async LoadScriptAsync(CC, DC) {
        return await new Promise(((lC, oC) => {
          this.LoadScript(CC, (() => {
            lC()
          }), ((CC, DC) => {
            oC(DC || new Error(CC))
          }), DC)
        }))
      }
      static ReadFileAsDataURL(CC, DC, lC) {
        const oC = new FileReader,
          PC = {
            onCompleteObservable: new aC.c,
            abort: () => oC.abort()
          };
        return oC.onloadend = () => {
          PC.onCompleteObservable.notifyObservers(PC)
        }, oC.onload = CC => {
          DC(CC.target.result)
        }, oC.onprogress = lC, oC.readAsDataURL(CC), PC
      }
      static ReadFile(CC, DC, lC, oC, aC) {
        return (0, hC.o)(CC, DC, lC, oC, aC)
      }
      static FileAsURL(CC) {
        const DC = new Blob([CC]);
        return window.URL.createObjectURL(DC)
      }
      static Format(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return CC.toFixed(DC)
      }
      static DeepCopy(CC, DC, lC, oC) {
        KC.c.DeepCopy(CC, DC, lC, oC)
      }
      static IsEmpty(CC) {
        for (const DC in CC)
          if (Object.prototype.hasOwnProperty.call(CC, DC)) return !1;
        return !0
      }
      static RegisterTopRootEvents(CC, DC) {
        for (let oC = 0; oC < DC.length; oC++) {
          const aC = DC[oC];
          CC.addEventListener(aC.name, aC.handler, !1);
          try {
            window.parent && window.parent.addEventListener(aC.name, aC.handler, !1)
          } catch (lC) {}
        }
      }
      static UnregisterTopRootEvents(CC, DC) {
        for (let oC = 0; oC < DC.length; oC++) {
          const aC = DC[oC];
          CC.removeEventListener(aC.name, aC.handler);
          try {
            CC.parent && CC.parent.removeEventListener(aC.name, aC.handler)
          } catch (lC) {}
        }
      }
      static async DumpFramebuffer(CC, DC, lC, oC) {
        throw (0, vC.l)("DumpTools")
      }
      static DumpData(CC, DC, lC, oC) {
        throw (0, vC.l)("DumpTools")
      }
      static async DumpDataAsync(CC, DC, lC) {
        throw (0, vC.l)("DumpTools")
      }
      static _IsOffScreenCanvas(CC) {
        return void 0 !== CC.convertToBlob
      }
      static ToBlob(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          aC = arguments.length > 3 ? arguments[3] : void 0;
        oC._IsOffScreenCanvas(CC) || CC.toBlob || (CC.toBlob = function(CC, DC, lC) {
          setTimeout((() => {
            const oC = atob(this.toDataURL(DC, lC).split(",")[1]),
              aC = oC.length,
              PC = new Uint8Array(aC);
            for (let CC = 0; CC < aC; CC++) PC[CC] = oC.charCodeAt(CC);
            CC(new Blob([PC]))
          }))
        }), oC._IsOffScreenCanvas(CC) ? CC.convertToBlob({
          type: lC,
          quality: aC
        }).then((CC => DC(CC))) : CC.toBlob((function(CC) {
          DC(CC)
        }), lC, aC)
      }
      static DownloadBlob(CC, DC) {
        if ("download" in document.createElement("a")) {
          if (!DC) {
            const CC = new Date;
            DC = "screenshot_" + ((CC.getFullYear() + "-" + (CC.getMonth() + 1)).slice(2) + "-" + CC.getDate() + "_" + CC.getHours() + "-" + ("0" + CC.getMinutes()).slice(-2)) + ".png"
          }
          oC.Download(CC, DC)
        } else if (CC && "undefined" !== typeof URL) {
          const DC = URL.createObjectURL(CC),
            lC = window.open("");
          if (!lC) return;
          const oC = lC.document.createElement("img");
          oC.onload = function() {
            URL.revokeObjectURL(DC)
          }, oC.src = DC, lC.document.body.appendChild(oC)
        }
      }
      static EncodeScreenshotCanvasData(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          aC = arguments.length > 3 ? arguments[3] : void 0,
          PC = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof aC && DC) {
          if (DC) {
            if (oC._IsOffScreenCanvas(CC)) return void CC.convertToBlob({
              type: lC,
              quality: PC
            }).then((CC => {
              const lC = new FileReader;
              lC.readAsDataURL(CC), lC.onloadend = () => {
                const CC = lC.result;
                DC(CC)
              }
            }));
            const aC = CC.toDataURL(lC, PC);
            DC(aC)
          }
        } else this.ToBlob(CC, (function(CC) {
          CC && oC.DownloadBlob(CC, aC), DC && DC("")
        }), lC, PC)
      }
      static Download(CC, DC) {
        if ("undefined" === typeof URL) return;
        const lC = window.URL.createObjectURL(CC),
          oC = document.createElement("a");
        document.body.appendChild(oC), oC.style.display = "none", oC.href = lC, oC.download = DC, oC.addEventListener("click", (() => {
          oC.parentElement && oC.parentElement.removeChild(oC)
        })), oC.click(), window.URL.revokeObjectURL(lC)
      }
      static BackCompatCameraNoPreventDefault(CC) {
        return "boolean" === typeof CC[0] ? CC[0] : "boolean" === typeof CC[1] && CC[1]
      }
      static CreateScreenshot(CC, DC, lC, oC) {
        throw (0, vC.l)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(CC, DC, lC) {
        throw (0, vC.l)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(CC, DC, lC, oC) {
        throw (0, vC.l)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(CC, DC, lC) {
        throw (0, vC.l)("ScreenshotTools")
      }
      static RandomId() {
        return (0, rC.e)()
      }
      static IsBase64(CC) {
        return (0, hC.j)(CC)
      }
      static DecodeBase64(CC) {
        return (0, hC.d)(CC)
      }
      static get errorsCount() {
        return AC.c.errorsCount
      }
      static Log(CC) {
        AC.c.Log(CC)
      }
      static Warn(CC) {
        AC.c.Warn(CC)
      }
      static Error(CC) {
        AC.c.Error(CC)
      }
      static get LogCache() {
        return AC.c.LogCache
      }
      static ClearLogCache() {
        AC.c.ClearLogCache()
      }
      static set LogLevels(CC) {
        AC.c.LogLevels = CC
      }
      static set PerformanceLogLevel(CC) {
        (CC & oC.PerformanceUserMarkLogLevel) !== oC.PerformanceUserMarkLogLevel ? (CC & oC.PerformanceConsoleLogLevel) !== oC.PerformanceConsoleLogLevel ? (oC.StartPerformanceCounter = oC._StartPerformanceCounterDisabled, oC.EndPerformanceCounter = oC._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), oC.StartPerformanceCounter = oC._StartMarkNative, oC.EndPerformanceCounter = oC._EndMarkNative) : (oC.StartPerformanceCounter = oC._StartPerformanceConsole, oC.EndPerformanceCounter = oC._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), oC.StartPerformanceCounter = oC._StartMarkNative, oC.EndPerformanceCounter = oC._EndMarkNative) : (oC.StartPerformanceCounter = oC._StartUserMark, oC.EndPerformanceCounter = oC._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(CC, DC) {}
      static _EndPerformanceCounterDisabled(CC, DC) {}
      static _StartUserMark(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!oC._Performance) {
          if (!(0, PC.l)()) return;
          oC._Performance = window.performance
        }
        DC && oC._Performance.mark && oC._Performance.mark(CC + "-Begin")
      }
      static _EndUserMark(CC) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && oC._Performance.mark && (oC._Performance.mark(CC + "-End"), oC._Performance.measure(CC, CC + "-Begin", CC + "-End"))
      }
      static _StartPerformanceConsole(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        DC && (oC._StartUserMark(CC, DC), console.time && console.time(CC))
      }
      static _EndPerformanceConsole(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        DC && (oC._EndUserMark(CC, DC), console.timeEnd(CC))
      }
      static _StartMarkNative(CC) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (oC._NativePerformanceCounterHandles.has(CC)) oC.Warn(`Performance counter with name ${CC} is already started.`);
          else {
            const DC = _native.startPerformanceCounter(CC);
            oC._NativePerformanceCounterHandles.set(CC, DC)
          }
      }
      static _EndMarkNative(CC) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const DC = oC._NativePerformanceCounterHandles.get(CC);
          DC ? (_native.endPerformanceCounter(DC), oC._NativePerformanceCounterHandles.delete(CC)) : oC.Warn(`Performance counter with name ${CC} was not started.`)
        }
      }
      static get Now() {
        return LC.c.Now
      }
      static GetClassName(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = null;
        if (!DC && CC.getClassName) lC = CC.getClassName();
        else {
          if (CC instanceof Object) {
            lC = (DC ? CC : Object.getPrototypeOf(CC)).constructor.__bjsclassName__
          }
          lC || (lC = typeof CC)
        }
        return lC
      }
      static First(CC, DC) {
        for (const lC of CC)
          if (DC(lC)) return lC;
        return null
      }
      static getFullClassName(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = null,
          oC = null;
        if (!DC && CC.getClassName) lC = CC.getClassName();
        else {
          if (CC instanceof Object) {
            const aC = DC ? CC : Object.getPrototypeOf(CC);
            lC = aC.constructor.__bjsclassName__, oC = aC.constructor.__bjsmoduleName__
          }
          lC || (lC = typeof CC)
        }
        return lC ? (null != oC ? oC + "." : "") + lC : null
      }
      static async DelayAsync(CC) {
        await new Promise((DC => {
          setTimeout((() => {
            DC()
          }), CC)
        }))
      }
      static IsSafari() {
        return !!(0, PC.i)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function XC(CC, DC) {
      return lC => {
        lC.__bjsclassName__ = CC, lC.__bjsmoduleName__ = null != DC ? DC : null
      }
    }
    oC = iC, iC.AssetBaseUrl = "", iC.UseCustomRequestHeaders = !1, iC.CustomRequestHeaders = bC.e.CustomRequestHeaders, iC.GetDOMTextContent = PC.b, iC._DefaultCdnUrl = "https://cdn.babylonjs.com", iC._CdnVersion = "9.28.0", iC._DefaultAssetsUrl = "https://assets.babylonjs.com/core", iC.LoadScript = "undefined" === typeof _native ? oC._LoadScriptWeb : oC._LoadScriptNative, iC.GetAbsoluteUrl = "object" === typeof document ? CC => {
      const DC = document.createElement("a");
      return DC.href = CC, DC.href
    } : "function" === typeof URL && "object" === typeof location ? CC => new URL(CC, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, iC.NoneLogLevel = AC.c.NoneLogLevel, iC.MessageLogLevel = AC.c.MessageLogLevel, iC.WarningLogLevel = AC.c.WarningLogLevel, iC.ErrorLogLevel = AC.c.ErrorLogLevel, iC.AllLogLevel = AC.c.AllLogLevel, iC.IsWindowObjectExist = PC.l, iC.PerformanceNoneLogLevel = 0, iC.PerformanceUserMarkLogLevel = 1, iC.PerformanceConsoleLogLevel = 2, iC._NativePerformanceCounterHandles = new Map, iC.StartPerformanceCounter = oC._StartPerformanceCounterDisabled, iC.EndPerformanceCounter = oC._EndPerformanceCounterDisabled;
    class RC {
      constructor(CC, DC, lC) {
        let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = CC, this.index = oC - 1, this._done = !1, this._fn = DC, this._successCallback = lC
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(CC, DC, lC) {
        const oC = new RC(CC, DC, lC, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return oC.executeNext(), oC
      }
      static SyncAsyncForLoop(CC, DC, lC, oC, aC) {
        let PC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return RC.Run(Math.ceil(CC / DC), (oC => {
          aC && aC() ? oC.breakLoop() : setTimeout((() => {
            for (let PC = 0; PC < DC; ++PC) {
              const AC = oC.index * DC + PC;
              if (AC >= CC) break;
              if (lC(AC), aC && aC()) {
                oC.breakLoop();
                break
              }
            }
            oC.executeNext()
          }), PC)
        }), oC)
      }
    }
    let EC = !1;

    function xC() {
      EC || (EC = !0, iC.Mix = yC.n, iC.IsExponentOfTwo = yC.j, cC.b.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);