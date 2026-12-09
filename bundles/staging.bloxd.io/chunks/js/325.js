export const id = 325;
export const ids = [325];
export const modules = {
  44529: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(42668),
      Me = je(40959);
    class ae {
      static Instantiate(ee) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ee]) return this.RegisteredExternalClasses[ee];
        const Qe = (0, Me.c)(ee);
        if (Qe) return Qe;
        le.d.Warn(ee + " not found, you may have missed an import.");
        const je = ee.split(".");
        let ae = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let le = 0, Me = je.length; le < Me; le++) ae = ae[je[le]];
        return "function" !== typeof ae ? null : ae
      }
    }
    ae.RegisteredExternalClasses = {}
  },
  44334: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    var le = je(44295);
    class Me {
      static get Now() {
        return (0, le.j)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  44362: (ee, Qe, je) => {
    function le(ee) {
      let Qe = 1;
      do {
        Qe *= 2
      } while (Qe < ee);
      return Qe === ee
    }

    function Me(ee, Qe, je) {
      return ee * (1 - je) + Qe * je
    }

    function ae(ee) {
      const Qe = Re(ee),
        je = ne(ee);
      return Qe - ee > ee - je ? je : Qe
    }

    function Re(ee) {
      return ee--, ee |= ee >> 1, ee |= ee >> 2, ee |= ee >> 4, ee |= ee >> 8, ee |= ee >> 16, ++ee
    }

    function ne(ee) {
      return ee |= ee >> 1, ee |= ee >> 2, ee |= ee >> 4, ee |= ee >> 8, (ee |= ee >> 16) - (ee >> 1)
    }

    function Ye(ee, Qe) {
      let je;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          je = ne(ee);
          break;
        case 2:
          je = ae(ee);
          break;
        default:
          je = Re(ee)
      }
      return Math.min(je, Qe)
    }
    je.d(Qe, {
      d: () => ne,
      g: () => Ye,
      i: () => le,
      j: () => Me,
      n: () => ae
    })
  },
  44522: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => pe,
      d: () => ve,
      f: () => Pe,
      g: () => me
    });
    var le, Me = je(40942),
      ae = je(44295),
      Re = je(42668),
      ne = je(42664),
      Ye = je(44334),
      re = je(44307),
      oe = je(44467),
      Ke = je(40933),
      ie = je(44462),
      Ae = je(44319),
      we = je(44529),
      fe = je(41789),
      Ne = je(44362);
    class Pe {
      static get BaseUrl() {
        return ie.f.BaseUrl
      }
      static set BaseUrl(ee) {
        ie.f.BaseUrl = ee
      }
      static get CleanUrl() {
        return ie.f.CleanUrl
      }
      static set CleanUrl(ee) {
        ie.f.CleanUrl = ee
      }
      static IsAbsoluteUrl(ee) {
        return 0 === ee.indexOf("//") || -1 !== ee.indexOf("://") && (-1 !== ee.indexOf(".") && (-1 !== ee.indexOf("/") && (!(ee.indexOf(":") > ee.indexOf("/")) && (ee.indexOf("://") < ee.indexOf(".") || (0 === ee.indexOf("data:") || 0 === ee.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(ee) {
        ie.f.ScriptBaseUrl = ee
      }
      static get ScriptBaseUrl() {
        return ie.f.ScriptBaseUrl
      }
      static set CDNBaseUrl(ee) {
        le.ScriptBaseUrl = ee, le.AssetBaseUrl = ee
      }
      static set ScriptPreprocessUrl(ee) {
        ie.f.ScriptPreprocessUrl = ee
      }
      static get ScriptPreprocessUrl() {
        return ie.f.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return ie.f.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(ee) {
        ie.f.DefaultRetryStrategy = ee
      }
      static get CorsBehavior() {
        return ie.f.CorsBehavior
      }
      static set CorsBehavior(ee) {
        ie.f.CorsBehavior = ee
      }
      static get UseFallbackTexture() {
        return Ke.b.UseFallbackTexture
      }
      static set UseFallbackTexture(ee) {
        Ke.b.UseFallbackTexture = ee
      }
      static get RegisteredExternalClasses() {
        return we.b.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(ee) {
        we.b.RegisteredExternalClasses = ee
      }
      static get fallbackTexture() {
        return Ke.b.FallbackTexture
      }
      static set fallbackTexture(ee) {
        Ke.b.FallbackTexture = ee
      }
      static FetchToRef(ee, Qe, je, le, Me, ae) {
        const Re = 4 * ((Math.abs(ee) * je % je | 0) + (Math.abs(Qe) * le % le | 0) * je);
        ae.r = Me[Re] / 255, ae.g = Me[Re + 1] / 255, ae.b = Me[Re + 2] / 255, ae.a = Me[Re + 3] / 255
      }
      static Mix(ee, Qe, je) {
        return 0
      }
      static Instantiate(ee) {
        return we.b.Instantiate(ee)
      }
      static SetImmediate(ee) {
        Ae.e.SetImmediate(ee)
      }
      static IsExponentOfTwo(ee) {
        return !0
      }
      static FloatRound(ee) {
        return Math.fround(ee)
      }
      static GetFilename(ee) {
        const Qe = ee.lastIndexOf("/");
        return Qe < 0 ? ee : ee.substring(Qe + 1)
      }
      static GetFolderPath(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const je = ee.lastIndexOf("/");
        return je < 0 ? Qe ? ee : "" : ee.substring(0, je + 1)
      }
      static ToDegrees(ee) {
        return 180 * ee / Math.PI
      }
      static ToRadians(ee) {
        return ee * Math.PI / 180
      }
      static SmoothAngleChange(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const le = this.ToRadians(ee),
          Me = this.ToRadians(Qe);
        return this.ToDegrees(Math.atan2((1 - je) * Math.sin(Me) + je * Math.sin(le), (1 - je) * Math.cos(Me) + je * Math.cos(le)))
      }
      static MakeArray(ee, Qe) {
        return !0 === Qe || void 0 !== ee && null != ee ? Array.isArray(ee) ? ee : [ee] : null
      }
      static GetPointerPrefix(ee) {
        return (0, ae.j)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(ee, Qe) {
        (0, ie.y)(ee, Qe)
      }
      static SetReferrerPolicyBehavior(ee, Qe) {
        Qe.referrerPolicy = ee
      }
      static get PreprocessUrl() {
        return ie.f.PreprocessUrl
      }
      static set PreprocessUrl(ee) {
        ie.f.PreprocessUrl = ee
      }
      static LoadImage(ee, Qe, je, le, Me, ae) {
        return (0, ie.p)(ee, Qe, je, le, Me, ae)
      }
      static LoadFile(ee, Qe, je, le, Me, ae) {
        return (0, ie.o)(ee, Qe, je, le, Me, ae)
      }
      static async LoadFileAsync(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((je, le) => {
          (0, ie.o)(ee, (ee => {
            je(ee)
          }), void 0, void 0, Qe, ((ee, Qe) => {
            le(Qe)
          }))
        }))
      }
      static GetAssetUrl(ee) {
        if (!ee) return "";
        if (le.AssetBaseUrl && ee.startsWith(le._DefaultAssetsUrl)) {
          const Qe = le.AssetBaseUrl.endsWith("/") ? le.AssetBaseUrl.slice(0, -1) : le.AssetBaseUrl;
          return ee.replace(le._DefaultAssetsUrl, Qe)
        }
        return ee
      }
      static GetBabylonScriptURL(ee, Qe) {
        if (!ee) return "";
        if (ee.startsWith(le._DefaultCdnUrl))
          if (le.ScriptBaseUrl) {
            const Qe = le.ScriptBaseUrl.endsWith("/") ? le.ScriptBaseUrl.slice(0, -1) : le.ScriptBaseUrl;
            ee = ee.replace(le._DefaultCdnUrl, Qe)
          } else if (le._CdnVersion) {
          const Qe = `${le._DefaultCdnUrl}/v${le._CdnVersion}`;
          ee.startsWith(Qe) || (ee = ee.replace(le._DefaultCdnUrl, Qe))
        }
        return ee = le.ScriptPreprocessUrl(ee), Qe && !le.IsAbsoluteUrl(ee) && (ee = le.GetAbsoluteUrl(ee)), ee
      }
      static LoadBabylonScript(ee, Qe, je, Me) {
        ee = le.GetBabylonScriptURL(ee), le.LoadScript(ee, Qe, je)
      }
      static async LoadBabylonScriptAsync(ee) {
        return ee = le.GetBabylonScriptURL(ee), await le.LoadScriptAsync(ee)
      }
      static _LoadScriptNative(ee, Qe, je, Me) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const ee = "Loading a script as an ES module is not supported in Babylon Native";
            return void je?.(ee, new Error(ee))
          }
          le.LoadFile(ee, (ee => {
            try {
              Function(ee).apply(null), Qe && Qe()
            } catch (le) {
              je && je("LoadScript Error", le)
            }
          }), void 0, void 0, !1, ((ee, Qe) => {
            je && je("LoadScript Error", Qe)
          }))
        }
      }
      static _LoadScriptWeb(ee, Qe, je, le) {
        let Me = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(ee), Qe && Qe()
          } catch (Ye) {
            je?.(`Unable to load script '${ee}' in worker`, Ye)
          }
          return
        }
        if (!(0, ae.j)()) return void je?.(`Cannot load script '${ee}' outside of a window or a worker`);
        const Re = document.getElementsByTagName("head")[0],
          ne = document.createElement("script");
        Me ? (ne.setAttribute("type", "module"), ne.innerText = ee) : (ne.setAttribute("type", "text/javascript"), ne.setAttribute("src", ee)), le && (ne.id = le), ne.onload = () => {
          Qe && Qe()
        }, ne.onerror = Qe => {
          je && je(`Unable to load script '${ee}'`, Qe)
        }, Re.appendChild(ne)
      }
      static async LoadScriptAsync(ee, Qe) {
        return await new Promise(((je, le) => {
          this.LoadScript(ee, (() => {
            je()
          }), ((ee, Qe) => {
            le(Qe || new Error(ee))
          }), Qe)
        }))
      }
      static ReadFileAsDataURL(ee, Qe, je) {
        const le = new FileReader,
          ae = {
            onCompleteObservable: new Me.e,
            abort: () => le.abort()
          };
        return le.onloadend = () => {
          ae.onCompleteObservable.notifyObservers(ae)
        }, le.onload = ee => {
          Qe(ee.target.result)
        }, le.onprogress = je, le.readAsDataURL(ee), ae
      }
      static ReadFile(ee, Qe, je, le, Me) {
        return (0, ie.q)(ee, Qe, je, le, Me)
      }
      static FileAsURL(ee) {
        const Qe = new Blob([ee]);
        return window.URL.createObjectURL(Qe)
      }
      static Format(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return ee.toFixed(Qe)
      }
      static DeepCopy(ee, Qe, je, le) {
        ne.c.DeepCopy(ee, Qe, je, le)
      }
      static IsEmpty(ee) {
        for (const Qe in ee)
          if (Object.prototype.hasOwnProperty.call(ee, Qe)) return !1;
        return !0
      }
      static RegisterTopRootEvents(ee, Qe) {
        for (let le = 0; le < Qe.length; le++) {
          const Me = Qe[le];
          ee.addEventListener(Me.name, Me.handler, !1);
          try {
            window.parent && window.parent.addEventListener(Me.name, Me.handler, !1)
          } catch (je) {}
        }
      }
      static UnregisterTopRootEvents(ee, Qe) {
        for (let le = 0; le < Qe.length; le++) {
          const Me = Qe[le];
          ee.removeEventListener(Me.name, Me.handler);
          try {
            ee.parent && ee.parent.removeEventListener(Me.name, Me.handler)
          } catch (je) {}
        }
      }
      static async DumpFramebuffer(ee, Qe, je, le) {
        throw (0, re.m)("DumpTools")
      }
      static DumpData(ee, Qe, je, le) {
        throw (0, re.m)("DumpTools")
      }
      static async DumpDataAsync(ee, Qe, je) {
        throw (0, re.m)("DumpTools")
      }
      static _IsOffScreenCanvas(ee) {
        return void 0 !== ee.convertToBlob
      }
      static ToBlob(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Me = arguments.length > 3 ? arguments[3] : void 0;
        le._IsOffScreenCanvas(ee) || ee.toBlob || (ee.toBlob = function(ee, Qe, je) {
          setTimeout((() => {
            const le = atob(this.toDataURL(Qe, je).split(",")[1]),
              Me = le.length,
              ae = new Uint8Array(Me);
            for (let ee = 0; ee < Me; ee++) ae[ee] = le.charCodeAt(ee);
            ee(new Blob([ae]))
          }))
        }), le._IsOffScreenCanvas(ee) ? ee.convertToBlob({
          type: je,
          quality: Me
        }).then((ee => Qe(ee))) : ee.toBlob((function(ee) {
          Qe(ee)
        }), je, Me)
      }
      static DownloadBlob(ee, Qe) {
        if ("download" in document.createElement("a")) {
          if (!Qe) {
            const ee = new Date;
            Qe = "screenshot_" + ((ee.getFullYear() + "-" + (ee.getMonth() + 1)).slice(2) + "-" + ee.getDate() + "_" + ee.getHours() + "-" + ("0" + ee.getMinutes()).slice(-2)) + ".png"
          }
          le.Download(ee, Qe)
        } else if (ee && "undefined" !== typeof URL) {
          const Qe = URL.createObjectURL(ee),
            je = window.open("");
          if (!je) return;
          const le = je.document.createElement("img");
          le.onload = function() {
            URL.revokeObjectURL(Qe)
          }, le.src = Qe, je.document.body.appendChild(le)
        }
      }
      static EncodeScreenshotCanvasData(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Me = arguments.length > 3 ? arguments[3] : void 0,
          ae = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof Me && Qe) {
          if (Qe) {
            if (le._IsOffScreenCanvas(ee)) return void ee.convertToBlob({
              type: je,
              quality: ae
            }).then((ee => {
              const je = new FileReader;
              je.readAsDataURL(ee), je.onloadend = () => {
                const ee = je.result;
                Qe(ee)
              }
            }));
            const Me = ee.toDataURL(je, ae);
            Qe(Me)
          }
        } else this.ToBlob(ee, (function(ee) {
          ee && le.DownloadBlob(ee, Me), Qe && Qe("")
        }), je, ae)
      }
      static Download(ee, Qe) {
        if ("undefined" === typeof URL) return;
        const je = window.URL.createObjectURL(ee),
          le = document.createElement("a");
        document.body.appendChild(le), le.style.display = "none", le.href = je, le.download = Qe, le.addEventListener("click", (() => {
          le.parentElement && le.parentElement.removeChild(le)
        })), le.click(), window.URL.revokeObjectURL(je)
      }
      static BackCompatCameraNoPreventDefault(ee) {
        return "boolean" === typeof ee[0] ? ee[0] : "boolean" === typeof ee[1] && ee[1]
      }
      static CreateScreenshot(ee, Qe, je, le) {
        throw (0, re.m)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(ee, Qe, je) {
        throw (0, re.m)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(ee, Qe, je, le) {
        throw (0, re.m)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(ee, Qe, je) {
        throw (0, re.m)("ScreenshotTools")
      }
      static RandomId() {
        return (0, fe.d)()
      }
      static IsBase64(ee) {
        return (0, ie.l)(ee)
      }
      static DecodeBase64(ee) {
        return (0, ie.b)(ee)
      }
      static get errorsCount() {
        return Re.d.errorsCount
      }
      static Log(ee) {
        Re.d.Log(ee)
      }
      static Warn(ee) {
        Re.d.Warn(ee)
      }
      static Error(ee) {
        Re.d.Error(ee)
      }
      static get LogCache() {
        return Re.d.LogCache
      }
      static ClearLogCache() {
        Re.d.ClearLogCache()
      }
      static set LogLevels(ee) {
        Re.d.LogLevels = ee
      }
      static set PerformanceLogLevel(ee) {
        (ee & le.PerformanceUserMarkLogLevel) !== le.PerformanceUserMarkLogLevel ? (ee & le.PerformanceConsoleLogLevel) !== le.PerformanceConsoleLogLevel ? (le.StartPerformanceCounter = le._StartPerformanceCounterDisabled, le.EndPerformanceCounter = le._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), le.StartPerformanceCounter = le._StartMarkNative, le.EndPerformanceCounter = le._EndMarkNative) : (le.StartPerformanceCounter = le._StartPerformanceConsole, le.EndPerformanceCounter = le._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), le.StartPerformanceCounter = le._StartMarkNative, le.EndPerformanceCounter = le._EndMarkNative) : (le.StartPerformanceCounter = le._StartUserMark, le.EndPerformanceCounter = le._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(ee, Qe) {}
      static _EndPerformanceCounterDisabled(ee, Qe) {}
      static _StartUserMark(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!le._Performance) {
          if (!(0, ae.j)()) return;
          le._Performance = window.performance
        }
        Qe && le._Performance.mark && le._Performance.mark(ee + "-Begin")
      }
      static _EndUserMark(ee) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && le._Performance.mark && (le._Performance.mark(ee + "-End"), le._Performance.measure(ee, ee + "-Begin", ee + "-End"))
      }
      static _StartPerformanceConsole(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Qe && (le._StartUserMark(ee, Qe), console.time && console.time(ee))
      }
      static _EndPerformanceConsole(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Qe && (le._EndUserMark(ee, Qe), console.timeEnd(ee))
      }
      static _StartMarkNative(ee) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (le._NativePerformanceCounterHandles.has(ee)) le.Warn(`Performance counter with name ${ee} is already started.`);
          else {
            const Qe = _native.startPerformanceCounter(ee);
            le._NativePerformanceCounterHandles.set(ee, Qe)
          }
      }
      static _EndMarkNative(ee) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const Qe = le._NativePerformanceCounterHandles.get(ee);
          Qe ? (_native.endPerformanceCounter(Qe), le._NativePerformanceCounterHandles.delete(ee)) : le.Warn(`Performance counter with name ${ee} was not started.`)
        }
      }
      static get Now() {
        return Ye.d.Now
      }
      static GetClassName(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = null;
        if (!Qe && ee.getClassName) je = ee.getClassName();
        else {
          if (ee instanceof Object) {
            je = (Qe ? ee : Object.getPrototypeOf(ee)).constructor.__bjsclassName__
          }
          je || (je = typeof ee)
        }
        return je
      }
      static First(ee, Qe) {
        for (const je of ee)
          if (Qe(je)) return je;
        return null
      }
      static getFullClassName(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = null,
          le = null;
        if (!Qe && ee.getClassName) je = ee.getClassName();
        else {
          if (ee instanceof Object) {
            const Me = Qe ? ee : Object.getPrototypeOf(ee);
            je = Me.constructor.__bjsclassName__, le = Me.constructor.__bjsmoduleName__
          }
          je || (je = typeof ee)
        }
        return je ? (null != le ? le + "." : "") + je : null
      }
      static async DelayAsync(ee) {
        await new Promise((Qe => {
          setTimeout((() => {
            Qe()
          }), ee)
        }))
      }
      static IsSafari() {
        return !!(0, ae.h)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function me(ee, Qe) {
      return je => {
        je.__bjsclassName__ = ee, je.__bjsmoduleName__ = null != Qe ? Qe : null
      }
    }
    le = Pe, Pe.AssetBaseUrl = "", Pe.UseCustomRequestHeaders = !1, Pe.CustomRequestHeaders = oe.b.CustomRequestHeaders, Pe.GetDOMTextContent = ae.b, Pe._DefaultCdnUrl = "https://cdn.babylonjs.com", Pe._CdnVersion = "9.28.0", Pe._DefaultAssetsUrl = "https://assets.babylonjs.com/core", Pe.LoadScript = "undefined" === typeof _native ? le._LoadScriptWeb : le._LoadScriptNative, Pe.GetAbsoluteUrl = "object" === typeof document ? ee => {
      const Qe = document.createElement("a");
      return Qe.href = ee, Qe.href
    } : "function" === typeof URL && "object" === typeof location ? ee => new URL(ee, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, Pe.NoneLogLevel = Re.d.NoneLogLevel, Pe.MessageLogLevel = Re.d.MessageLogLevel, Pe.WarningLogLevel = Re.d.WarningLogLevel, Pe.ErrorLogLevel = Re.d.ErrorLogLevel, Pe.AllLogLevel = Re.d.AllLogLevel, Pe.IsWindowObjectExist = ae.j, Pe.PerformanceNoneLogLevel = 0, Pe.PerformanceUserMarkLogLevel = 1, Pe.PerformanceConsoleLogLevel = 2, Pe._NativePerformanceCounterHandles = new Map, Pe.StartPerformanceCounter = le._StartPerformanceCounterDisabled, Pe.EndPerformanceCounter = le._EndPerformanceCounterDisabled;
    class pe {
      constructor(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = ee, this.index = le - 1, this._done = !1, this._fn = Qe, this._successCallback = je
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(ee, Qe, je) {
        const le = new pe(ee, Qe, je, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return le.executeNext(), le
      }
      static SyncAsyncForLoop(ee, Qe, je, le, Me) {
        let ae = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return pe.Run(Math.ceil(ee / Qe), (le => {
          Me && Me() ? le.breakLoop() : setTimeout((() => {
            for (let ae = 0; ae < Qe; ++ae) {
              const Re = le.index * Qe + ae;
              if (Re >= ee) break;
              if (je(Re), Me && Me()) {
                le.breakLoop();
                break
              }
            }
            le.executeNext()
          }), ae)
        }), le)
      }
    }
    let ce = !1;

    function ve() {
      ce || (ce = !0, Pe.Mix = Ne.j, Pe.IsExponentOfTwo = Ne.i, Ke.b.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);