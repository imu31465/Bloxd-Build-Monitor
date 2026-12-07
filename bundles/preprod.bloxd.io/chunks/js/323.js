export const id = 323;
export const ids = [323];
export const modules = {
  44297: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb
    });
    var Yb = Qb(42366),
      Vb = Qb(40674);
    class Hb {
      static Instantiate(bb) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[bb]) return this.RegisteredExternalClasses[bb];
        const Lb = (0, Vb.c)(bb);
        if (Lb) return Lb;
        Yb.d.Warn(bb + " not found, you may have missed an import.");
        const Qb = bb.split(".");
        let Hb = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let Yb = 0, Vb = Qb.length; Yb < Vb; Yb++) Hb = Hb[Qb[Yb]];
        return "function" !== typeof Hb ? null : Hb
      }
    }
    Hb.RegisteredExternalClasses = {}
  },
  44091: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    var Yb = Qb(44044);
    class Vb {
      static get Now() {
        return (0, Yb.g)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  44115: (bb, Lb, Qb) => {
    function Yb(bb) {
      let Lb = 1;
      do {
        Lb *= 2
      } while (Lb < bb);
      return Lb === bb
    }

    function Vb(bb, Lb, Qb) {
      return bb * (1 - Qb) + Lb * Qb
    }

    function Hb(bb) {
      const Lb = Sb(bb),
        Qb = rb(bb);
      return Lb - bb > bb - Qb ? Qb : Lb
    }

    function Sb(bb) {
      return bb--, bb |= bb >> 1, bb |= bb >> 2, bb |= bb >> 4, bb |= bb >> 8, bb |= bb >> 16, ++bb
    }

    function rb(bb) {
      return bb |= bb >> 1, bb |= bb >> 2, bb |= bb >> 4, bb |= bb >> 8, (bb |= bb >> 16) - (bb >> 1)
    }

    function fb(bb, Lb) {
      let Qb;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          Qb = rb(bb);
          break;
        case 2:
          Qb = Hb(bb);
          break;
        default:
          Qb = Sb(bb)
      }
      return Math.min(Qb, Lb)
    }
    Qb.d(Lb, {
      d: () => rb,
      g: () => fb,
      i: () => Yb,
      l: () => Vb,
      n: () => Hb
    })
  },
  44290: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => lb,
      f: () => sb,
      g: () => ib,
      k: () => ab
    });
    var Yb, Vb = Qb(40655),
      Hb = Qb(44044),
      Sb = Qb(42366),
      rb = Qb(42357),
      fb = Qb(44091),
      mb = Qb(44066),
      Ab = Qb(44234),
      Fb = Qb(40647),
      wb = Qb(44226),
      Xb = Qb(44076),
      Gb = Qb(44297),
      Tb = Qb(41507),
      kb = Qb(44115);
    class ib {
      static get BaseUrl() {
        return wb.e.BaseUrl
      }
      static set BaseUrl(bb) {
        wb.e.BaseUrl = bb
      }
      static get CleanUrl() {
        return wb.e.CleanUrl
      }
      static set CleanUrl(bb) {
        wb.e.CleanUrl = bb
      }
      static IsAbsoluteUrl(bb) {
        return 0 === bb.indexOf("//") || -1 !== bb.indexOf("://") && (-1 !== bb.indexOf(".") && (-1 !== bb.indexOf("/") && (!(bb.indexOf(":") > bb.indexOf("/")) && (bb.indexOf("://") < bb.indexOf(".") || (0 === bb.indexOf("data:") || 0 === bb.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(bb) {
        wb.e.ScriptBaseUrl = bb
      }
      static get ScriptBaseUrl() {
        return wb.e.ScriptBaseUrl
      }
      static set CDNBaseUrl(bb) {
        Yb.ScriptBaseUrl = bb, Yb.AssetBaseUrl = bb
      }
      static set ScriptPreprocessUrl(bb) {
        wb.e.ScriptPreprocessUrl = bb
      }
      static get ScriptPreprocessUrl() {
        return wb.e.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return wb.e.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(bb) {
        wb.e.DefaultRetryStrategy = bb
      }
      static get CorsBehavior() {
        return wb.e.CorsBehavior
      }
      static set CorsBehavior(bb) {
        wb.e.CorsBehavior = bb
      }
      static get UseFallbackTexture() {
        return Fb.e.UseFallbackTexture
      }
      static set UseFallbackTexture(bb) {
        Fb.e.UseFallbackTexture = bb
      }
      static get RegisteredExternalClasses() {
        return Gb.b.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(bb) {
        Gb.b.RegisteredExternalClasses = bb
      }
      static get fallbackTexture() {
        return Fb.e.FallbackTexture
      }
      static set fallbackTexture(bb) {
        Fb.e.FallbackTexture = bb
      }
      static FetchToRef(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = 4 * ((Math.abs(bb) * Qb % Qb | 0) + (Math.abs(Lb) * Yb % Yb | 0) * Qb);
        Hb.r = Vb[Sb] / 255, Hb.g = Vb[Sb + 1] / 255, Hb.b = Vb[Sb + 2] / 255, Hb.a = Vb[Sb + 3] / 255
      }
      static Mix(bb, Lb, Qb) {
        return 0
      }
      static Instantiate(bb) {
        return Gb.b.Instantiate(bb)
      }
      static SetImmediate(bb) {
        Xb.d.SetImmediate(bb)
      }
      static IsExponentOfTwo(bb) {
        return !0
      }
      static FloatRound(bb) {
        return Math.fround(bb)
      }
      static GetFilename(bb) {
        const Lb = bb.lastIndexOf("/");
        return Lb < 0 ? bb : bb.substring(Lb + 1)
      }
      static GetFolderPath(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Qb = bb.lastIndexOf("/");
        return Qb < 0 ? Lb ? bb : "" : bb.substring(0, Qb + 1)
      }
      static ToDegrees(bb) {
        return 180 * bb / Math.PI
      }
      static ToRadians(bb) {
        return bb * Math.PI / 180
      }
      static SmoothAngleChange(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const Yb = this.ToRadians(bb),
          Vb = this.ToRadians(Lb);
        return this.ToDegrees(Math.atan2((1 - Qb) * Math.sin(Vb) + Qb * Math.sin(Yb), (1 - Qb) * Math.cos(Vb) + Qb * Math.cos(Yb)))
      }
      static MakeArray(bb, Lb) {
        return !0 === Lb || void 0 !== bb && null != bb ? Array.isArray(bb) ? bb : [bb] : null
      }
      static GetPointerPrefix(bb) {
        return (0, Hb.g)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(bb, Lb) {
        (0, wb.t)(bb, Lb)
      }
      static SetReferrerPolicyBehavior(bb, Lb) {
        Lb.referrerPolicy = bb
      }
      static get PreprocessUrl() {
        return wb.e.PreprocessUrl
      }
      static set PreprocessUrl(bb) {
        wb.e.PreprocessUrl = bb
      }
      static LoadImage(bb, Lb, Qb, Yb, Vb, Hb) {
        return (0, wb.n)(bb, Lb, Qb, Yb, Vb, Hb)
      }
      static LoadFile(bb, Lb, Qb, Yb, Vb, Hb) {
        return (0, wb.k)(bb, Lb, Qb, Yb, Vb, Hb)
      }
      static async LoadFileAsync(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((Qb, Yb) => {
          (0, wb.k)(bb, (bb => {
            Qb(bb)
          }), void 0, void 0, Lb, ((bb, Lb) => {
            Yb(Lb)
          }))
        }))
      }
      static GetAssetUrl(bb) {
        if (!bb) return "";
        if (Yb.AssetBaseUrl && bb.startsWith(Yb._DefaultAssetsUrl)) {
          const Lb = Yb.AssetBaseUrl.endsWith("/") ? Yb.AssetBaseUrl.slice(0, -1) : Yb.AssetBaseUrl;
          return bb.replace(Yb._DefaultAssetsUrl, Lb)
        }
        return bb
      }
      static GetBabylonScriptURL(bb, Lb) {
        if (!bb) return "";
        if (bb.startsWith(Yb._DefaultCdnUrl))
          if (Yb.ScriptBaseUrl) {
            const Lb = Yb.ScriptBaseUrl.endsWith("/") ? Yb.ScriptBaseUrl.slice(0, -1) : Yb.ScriptBaseUrl;
            bb = bb.replace(Yb._DefaultCdnUrl, Lb)
          } else if (Yb._CdnVersion) {
          const Lb = `${Yb._DefaultCdnUrl}/v${Yb._CdnVersion}`;
          bb.startsWith(Lb) || (bb = bb.replace(Yb._DefaultCdnUrl, Lb))
        }
        return bb = Yb.ScriptPreprocessUrl(bb), Lb && !Yb.IsAbsoluteUrl(bb) && (bb = Yb.GetAbsoluteUrl(bb)), bb
      }
      static LoadBabylonScript(bb, Lb, Qb, Vb) {
        bb = Yb.GetBabylonScriptURL(bb), Yb.LoadScript(bb, Lb, Qb)
      }
      static async LoadBabylonScriptAsync(bb) {
        return bb = Yb.GetBabylonScriptURL(bb), await Yb.LoadScriptAsync(bb)
      }
      static _LoadScriptNative(bb, Lb, Qb, Vb) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const bb = "Loading a script as an ES module is not supported in Babylon Native";
            return void Qb?.(bb, new Error(bb))
          }
          Yb.LoadFile(bb, (bb => {
            try {
              Function(bb).apply(null), Lb && Lb()
            } catch (Yb) {
              Qb && Qb("LoadScript Error", Yb)
            }
          }), void 0, void 0, !1, ((bb, Lb) => {
            Qb && Qb("LoadScript Error", Lb)
          }))
        }
      }
      static _LoadScriptWeb(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(bb), Lb && Lb()
          } catch (fb) {
            Qb?.(`Unable to load script '${bb}' in worker`, fb)
          }
          return
        }
        if (!(0, Hb.g)()) return void Qb?.(`Cannot load script '${bb}' outside of a window or a worker`);
        const Sb = document.getElementsByTagName("head")[0],
          rb = document.createElement("script");
        Vb ? (rb.setAttribute("type", "module"), rb.innerText = bb) : (rb.setAttribute("type", "text/javascript"), rb.setAttribute("src", bb)), Yb && (rb.id = Yb), rb.onload = () => {
          Lb && Lb()
        }, rb.onerror = Lb => {
          Qb && Qb(`Unable to load script '${bb}'`, Lb)
        }, Sb.appendChild(rb)
      }
      static async LoadScriptAsync(bb, Lb) {
        return await new Promise(((Qb, Yb) => {
          this.LoadScript(bb, (() => {
            Qb()
          }), ((bb, Lb) => {
            Yb(Lb || new Error(bb))
          }), Lb)
        }))
      }
      static ReadFileAsDataURL(bb, Lb, Qb) {
        const Yb = new FileReader,
          Hb = {
            onCompleteObservable: new Vb.c,
            abort: () => Yb.abort()
          };
        return Yb.onloadend = () => {
          Hb.onCompleteObservable.notifyObservers(Hb)
        }, Yb.onload = bb => {
          Lb(bb.target.result)
        }, Yb.onprogress = Qb, Yb.readAsDataURL(bb), Hb
      }
      static ReadFile(bb, Lb, Qb, Yb, Vb) {
        return (0, wb.o)(bb, Lb, Qb, Yb, Vb)
      }
      static FileAsURL(bb) {
        const Lb = new Blob([bb]);
        return window.URL.createObjectURL(Lb)
      }
      static Format(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return bb.toFixed(Lb)
      }
      static DeepCopy(bb, Lb, Qb, Yb) {
        rb.d.DeepCopy(bb, Lb, Qb, Yb)
      }
      static IsEmpty(bb) {
        for (const Lb in bb)
          if (Object.prototype.hasOwnProperty.call(bb, Lb)) return !1;
        return !0
      }
      static RegisterTopRootEvents(bb, Lb) {
        for (let Yb = 0; Yb < Lb.length; Yb++) {
          const Vb = Lb[Yb];
          bb.addEventListener(Vb.name, Vb.handler, !1);
          try {
            window.parent && window.parent.addEventListener(Vb.name, Vb.handler, !1)
          } catch (Qb) {}
        }
      }
      static UnregisterTopRootEvents(bb, Lb) {
        for (let Yb = 0; Yb < Lb.length; Yb++) {
          const Vb = Lb[Yb];
          bb.removeEventListener(Vb.name, Vb.handler);
          try {
            bb.parent && bb.parent.removeEventListener(Vb.name, Vb.handler)
          } catch (Qb) {}
        }
      }
      static async DumpFramebuffer(bb, Lb, Qb, Yb) {
        throw (0, mb.h)("DumpTools")
      }
      static DumpData(bb, Lb, Qb, Yb) {
        throw (0, mb.h)("DumpTools")
      }
      static async DumpDataAsync(bb, Lb, Qb) {
        throw (0, mb.h)("DumpTools")
      }
      static _IsOffScreenCanvas(bb) {
        return void 0 !== bb.convertToBlob
      }
      static ToBlob(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Vb = arguments.length > 3 ? arguments[3] : void 0;
        Yb._IsOffScreenCanvas(bb) || bb.toBlob || (bb.toBlob = function(bb, Lb, Qb) {
          setTimeout((() => {
            const Yb = atob(this.toDataURL(Lb, Qb).split(",")[1]),
              Vb = Yb.length,
              Hb = new Uint8Array(Vb);
            for (let bb = 0; bb < Vb; bb++) Hb[bb] = Yb.charCodeAt(bb);
            bb(new Blob([Hb]))
          }))
        }), Yb._IsOffScreenCanvas(bb) ? bb.convertToBlob({
          type: Qb,
          quality: Vb
        }).then((bb => Lb(bb))) : bb.toBlob((function(bb) {
          Lb(bb)
        }), Qb, Vb)
      }
      static DownloadBlob(bb, Lb) {
        if ("download" in document.createElement("a")) {
          if (!Lb) {
            const bb = new Date;
            Lb = "screenshot_" + ((bb.getFullYear() + "-" + (bb.getMonth() + 1)).slice(2) + "-" + bb.getDate() + "_" + bb.getHours() + "-" + ("0" + bb.getMinutes()).slice(-2)) + ".png"
          }
          Yb.Download(bb, Lb)
        } else if (bb && "undefined" !== typeof URL) {
          const Lb = URL.createObjectURL(bb),
            Qb = window.open("");
          if (!Qb) return;
          const Yb = Qb.document.createElement("img");
          Yb.onload = function() {
            URL.revokeObjectURL(Lb)
          }, Yb.src = Lb, Qb.document.body.appendChild(Yb)
        }
      }
      static EncodeScreenshotCanvasData(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          Vb = arguments.length > 3 ? arguments[3] : void 0,
          Hb = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof Vb && Lb) {
          if (Lb) {
            if (Yb._IsOffScreenCanvas(bb)) return void bb.convertToBlob({
              type: Qb,
              quality: Hb
            }).then((bb => {
              const Qb = new FileReader;
              Qb.readAsDataURL(bb), Qb.onloadend = () => {
                const bb = Qb.result;
                Lb(bb)
              }
            }));
            const Vb = bb.toDataURL(Qb, Hb);
            Lb(Vb)
          }
        } else this.ToBlob(bb, (function(bb) {
          bb && Yb.DownloadBlob(bb, Vb), Lb && Lb("")
        }), Qb, Hb)
      }
      static Download(bb, Lb) {
        if ("undefined" === typeof URL) return;
        const Qb = window.URL.createObjectURL(bb),
          Yb = document.createElement("a");
        document.body.appendChild(Yb), Yb.style.display = "none", Yb.href = Qb, Yb.download = Lb, Yb.addEventListener("click", (() => {
          Yb.parentElement && Yb.parentElement.removeChild(Yb)
        })), Yb.click(), window.URL.revokeObjectURL(Qb)
      }
      static BackCompatCameraNoPreventDefault(bb) {
        return "boolean" === typeof bb[0] ? bb[0] : "boolean" === typeof bb[1] && bb[1]
      }
      static CreateScreenshot(bb, Lb, Qb, Yb) {
        throw (0, mb.h)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(bb, Lb, Qb) {
        throw (0, mb.h)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(bb, Lb, Qb, Yb) {
        throw (0, mb.h)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(bb, Lb, Qb) {
        throw (0, mb.h)("ScreenshotTools")
      }
      static RandomId() {
        return (0, Tb.b)()
      }
      static IsBase64(bb) {
        return (0, wb.g)(bb)
      }
      static DecodeBase64(bb) {
        return (0, wb.b)(bb)
      }
      static get errorsCount() {
        return Sb.d.errorsCount
      }
      static Log(bb) {
        Sb.d.Log(bb)
      }
      static Warn(bb) {
        Sb.d.Warn(bb)
      }
      static Error(bb) {
        Sb.d.Error(bb)
      }
      static get LogCache() {
        return Sb.d.LogCache
      }
      static ClearLogCache() {
        Sb.d.ClearLogCache()
      }
      static set LogLevels(bb) {
        Sb.d.LogLevels = bb
      }
      static set PerformanceLogLevel(bb) {
        (bb & Yb.PerformanceUserMarkLogLevel) !== Yb.PerformanceUserMarkLogLevel ? (bb & Yb.PerformanceConsoleLogLevel) !== Yb.PerformanceConsoleLogLevel ? (Yb.StartPerformanceCounter = Yb._StartPerformanceCounterDisabled, Yb.EndPerformanceCounter = Yb._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), Yb.StartPerformanceCounter = Yb._StartMarkNative, Yb.EndPerformanceCounter = Yb._EndMarkNative) : (Yb.StartPerformanceCounter = Yb._StartPerformanceConsole, Yb.EndPerformanceCounter = Yb._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), Yb.StartPerformanceCounter = Yb._StartMarkNative, Yb.EndPerformanceCounter = Yb._EndMarkNative) : (Yb.StartPerformanceCounter = Yb._StartUserMark, Yb.EndPerformanceCounter = Yb._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(bb, Lb) {}
      static _EndPerformanceCounterDisabled(bb, Lb) {}
      static _StartUserMark(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!Yb._Performance) {
          if (!(0, Hb.g)()) return;
          Yb._Performance = window.performance
        }
        Lb && Yb._Performance.mark && Yb._Performance.mark(bb + "-Begin")
      }
      static _EndUserMark(bb) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && Yb._Performance.mark && (Yb._Performance.mark(bb + "-End"), Yb._Performance.measure(bb, bb + "-Begin", bb + "-End"))
      }
      static _StartPerformanceConsole(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Lb && (Yb._StartUserMark(bb, Lb), console.time && console.time(bb))
      }
      static _EndPerformanceConsole(bb) {
        let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Lb && (Yb._EndUserMark(bb, Lb), console.timeEnd(bb))
      }
      static _StartMarkNative(bb) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (Yb._NativePerformanceCounterHandles.has(bb)) Yb.Warn(`Performance counter with name ${bb} is already started.`);
          else {
            const Lb = _native.startPerformanceCounter(bb);
            Yb._NativePerformanceCounterHandles.set(bb, Lb)
          }
      }
      static _EndMarkNative(bb) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const Lb = Yb._NativePerformanceCounterHandles.get(bb);
          Lb ? (_native.endPerformanceCounter(Lb), Yb._NativePerformanceCounterHandles.delete(bb)) : Yb.Warn(`Performance counter with name ${bb} was not started.`)
        }
      }
      static get Now() {
        return fb.b.Now
      }
      static GetClassName(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = null;
        if (!Lb && bb.getClassName) Qb = bb.getClassName();
        else {
          if (bb instanceof Object) {
            Qb = (Lb ? bb : Object.getPrototypeOf(bb)).constructor.__bjsclassName__
          }
          Qb || (Qb = typeof bb)
        }
        return Qb
      }
      static First(bb, Lb) {
        for (const Qb of bb)
          if (Lb(Qb)) return Qb;
        return null
      }
      static getFullClassName(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Qb = null,
          Yb = null;
        if (!Lb && bb.getClassName) Qb = bb.getClassName();
        else {
          if (bb instanceof Object) {
            const Vb = Lb ? bb : Object.getPrototypeOf(bb);
            Qb = Vb.constructor.__bjsclassName__, Yb = Vb.constructor.__bjsmoduleName__
          }
          Qb || (Qb = typeof bb)
        }
        return Qb ? (null != Yb ? Yb + "." : "") + Qb : null
      }
      static async DelayAsync(bb) {
        await new Promise((Lb => {
          setTimeout((() => {
            Lb()
          }), bb)
        }))
      }
      static IsSafari() {
        return !!(0, Hb.f)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function ab(bb, Lb) {
      return Qb => {
        Qb.__bjsclassName__ = bb, Qb.__bjsmoduleName__ = null != Lb ? Lb : null
      }
    }
    Yb = ib, ib.AssetBaseUrl = "", ib.UseCustomRequestHeaders = !1, ib.CustomRequestHeaders = Ab.e.CustomRequestHeaders, ib.GetDOMTextContent = Hb.d, ib._DefaultCdnUrl = "https://cdn.babylonjs.com", ib._CdnVersion = "9.28.0", ib._DefaultAssetsUrl = "https://assets.babylonjs.com/core", ib.LoadScript = "undefined" === typeof _native ? Yb._LoadScriptWeb : Yb._LoadScriptNative, ib.GetAbsoluteUrl = "object" === typeof document ? bb => {
      const Lb = document.createElement("a");
      return Lb.href = bb, Lb.href
    } : "function" === typeof URL && "object" === typeof location ? bb => new URL(bb, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, ib.NoneLogLevel = Sb.d.NoneLogLevel, ib.MessageLogLevel = Sb.d.MessageLogLevel, ib.WarningLogLevel = Sb.d.WarningLogLevel, ib.ErrorLogLevel = Sb.d.ErrorLogLevel, ib.AllLogLevel = Sb.d.AllLogLevel, ib.IsWindowObjectExist = Hb.g, ib.PerformanceNoneLogLevel = 0, ib.PerformanceUserMarkLogLevel = 1, ib.PerformanceConsoleLogLevel = 2, ib._NativePerformanceCounterHandles = new Map, ib.StartPerformanceCounter = Yb._StartPerformanceCounterDisabled, ib.EndPerformanceCounter = Yb._EndPerformanceCounterDisabled;
    class lb {
      constructor(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = bb, this.index = Yb - 1, this._done = !1, this._fn = Lb, this._successCallback = Qb
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(bb, Lb, Qb) {
        const Yb = new lb(bb, Lb, Qb, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return Yb.executeNext(), Yb
      }
      static SyncAsyncForLoop(bb, Lb, Qb, Yb, Vb) {
        let Hb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return lb.Run(Math.ceil(bb / Lb), (Yb => {
          Vb && Vb() ? Yb.breakLoop() : setTimeout((() => {
            for (let Hb = 0; Hb < Lb; ++Hb) {
              const Sb = Yb.index * Lb + Hb;
              if (Sb >= bb) break;
              if (Qb(Sb), Vb && Vb()) {
                Yb.breakLoop();
                break
              }
            }
            Yb.executeNext()
          }), Hb)
        }), Yb)
      }
    }
    let Nb = !1;

    function sb() {
      Nb || (Nb = !0, ib.Mix = kb.l, ib.IsExponentOfTwo = kb.i, Fb.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);