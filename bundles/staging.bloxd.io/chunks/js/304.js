export const id = 304;
export const ids = [304];
export const modules = {
  42875: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr
    });
    var pr = tr(41029),
      sr = tr(39332);
    class Kr {
      static Instantiate(rr) {
        if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[rr]) return this.RegisteredExternalClasses[rr];
        const Lr = (0, sr.d)(rr);
        if (Lr) return Lr;
        pr.b.Warn(rr + " not found, you may have missed an import.");
        const tr = rr.split(".");
        let Kr = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
        for (let pr = 0, sr = tr.length; pr < sr; pr++) Kr = Kr[tr[pr]];
        return "function" !== typeof Kr ? null : Kr
      }
    }
    Kr.RegisteredExternalClasses = {}
  },
  42683: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr
    });
    var pr = tr(42648);
    class sr {
      static get Now() {
        return (0, pr.n)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
      }
    }
  },
  42704: (rr, Lr, tr) => {
    function pr(rr) {
      let Lr = 1;
      do {
        Lr *= 2
      } while (Lr < rr);
      return Lr === rr
    }

    function sr(rr, Lr, tr) {
      return rr * (1 - tr) + Lr * tr
    }

    function Kr(rr) {
      const Lr = Cr(rr),
        tr = br(rr);
      return Lr - rr > rr - tr ? tr : Lr
    }

    function Cr(rr) {
      return rr--, rr |= rr >> 1, rr |= rr >> 2, rr |= rr >> 4, rr |= rr >> 8, rr |= rr >> 16, ++rr
    }

    function br(rr) {
      return rr |= rr >> 1, rr |= rr >> 2, rr |= rr >> 4, rr |= rr >> 8, (rr |= rr >> 16) - (rr >> 1)
    }

    function kr(rr, Lr) {
      let tr;
      switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
        case 1:
          tr = br(rr);
          break;
        case 2:
          tr = Kr(rr);
          break;
        default:
          tr = Cr(rr)
      }
      return Math.min(tr, Lr)
    }
    tr.d(Lr, {
      c: () => br,
      d: () => kr,
      g: () => pr,
      i: () => sr,
      m: () => Kr
    })
  },
  42866: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => wr,
      g: () => jr,
      j: () => Zr,
      n: () => vr
    });
    var pr, sr = tr(39312),
      Kr = tr(42648),
      Cr = tr(41029),
      br = tr(41024),
      kr = tr(42683),
      Sr = tr(42666),
      Rr = tr(42813),
      Nr = tr(39303),
      yr = tr(42811),
      qr = tr(42678),
      Br = tr(42875),
      ar = tr(40150),
      er = tr(42704);
    class Zr {
      static get BaseUrl() {
        return yr.g.BaseUrl
      }
      static set BaseUrl(rr) {
        yr.g.BaseUrl = rr
      }
      static get CleanUrl() {
        return yr.g.CleanUrl
      }
      static set CleanUrl(rr) {
        yr.g.CleanUrl = rr
      }
      static IsAbsoluteUrl(rr) {
        return 0 === rr.indexOf("//") || -1 !== rr.indexOf("://") && (-1 !== rr.indexOf(".") && (-1 !== rr.indexOf("/") && (!(rr.indexOf(":") > rr.indexOf("/")) && (rr.indexOf("://") < rr.indexOf(".") || (0 === rr.indexOf("data:") || 0 === rr.indexOf("blob:"))))))
      }
      static set ScriptBaseUrl(rr) {
        yr.g.ScriptBaseUrl = rr
      }
      static get ScriptBaseUrl() {
        return yr.g.ScriptBaseUrl
      }
      static set CDNBaseUrl(rr) {
        pr.ScriptBaseUrl = rr, pr.AssetBaseUrl = rr
      }
      static set ScriptPreprocessUrl(rr) {
        yr.g.ScriptPreprocessUrl = rr
      }
      static get ScriptPreprocessUrl() {
        return yr.g.ScriptPreprocessUrl
      }
      static get DefaultRetryStrategy() {
        return yr.g.DefaultRetryStrategy
      }
      static set DefaultRetryStrategy(rr) {
        yr.g.DefaultRetryStrategy = rr
      }
      static get CorsBehavior() {
        return yr.g.CorsBehavior
      }
      static set CorsBehavior(rr) {
        yr.g.CorsBehavior = rr
      }
      static get UseFallbackTexture() {
        return Nr.c.UseFallbackTexture
      }
      static set UseFallbackTexture(rr) {
        Nr.c.UseFallbackTexture = rr
      }
      static get RegisteredExternalClasses() {
        return Br.d.RegisteredExternalClasses
      }
      static set RegisteredExternalClasses(rr) {
        Br.d.RegisteredExternalClasses = rr
      }
      static get fallbackTexture() {
        return Nr.c.FallbackTexture
      }
      static set fallbackTexture(rr) {
        Nr.c.FallbackTexture = rr
      }
      static FetchToRef(rr, Lr, tr, pr, sr, Kr) {
        const Cr = 4 * ((Math.abs(rr) * tr % tr | 0) + (Math.abs(Lr) * pr % pr | 0) * tr);
        Kr.r = sr[Cr] / 255, Kr.g = sr[Cr + 1] / 255, Kr.b = sr[Cr + 2] / 255, Kr.a = sr[Cr + 3] / 255
      }
      static Mix(rr, Lr, tr) {
        return 0
      }
      static Instantiate(rr) {
        return Br.d.Instantiate(rr)
      }
      static SetImmediate(rr) {
        qr.c.SetImmediate(rr)
      }
      static IsExponentOfTwo(rr) {
        return !0
      }
      static FloatRound(rr) {
        return Math.fround(rr)
      }
      static GetFilename(rr) {
        const Lr = rr.lastIndexOf("/");
        return Lr < 0 ? rr : rr.substring(Lr + 1)
      }
      static GetFolderPath(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const tr = rr.lastIndexOf("/");
        return tr < 0 ? Lr ? rr : "" : rr.substring(0, tr + 1)
      }
      static ToDegrees(rr) {
        return 180 * rr / Math.PI
      }
      static ToRadians(rr) {
        return rr * Math.PI / 180
      }
      static SmoothAngleChange(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
        const pr = this.ToRadians(rr),
          sr = this.ToRadians(Lr);
        return this.ToDegrees(Math.atan2((1 - tr) * Math.sin(sr) + tr * Math.sin(pr), (1 - tr) * Math.cos(sr) + tr * Math.cos(pr)))
      }
      static MakeArray(rr, Lr) {
        return !0 === Lr || void 0 !== rr && null != rr ? Array.isArray(rr) ? rr : [rr] : null
      }
      static GetPointerPrefix(rr) {
        return (0, Kr.n)() && !window.PointerEvent ? "mouse" : "pointer"
      }
      static SetCorsBehavior(rr, Lr) {
        (0, yr.F)(rr, Lr)
      }
      static SetReferrerPolicyBehavior(rr, Lr) {
        Lr.referrerPolicy = rr
      }
      static get PreprocessUrl() {
        return yr.g.PreprocessUrl
      }
      static set PreprocessUrl(rr) {
        yr.g.PreprocessUrl = rr
      }
      static LoadImage(rr, Lr, tr, pr, sr, Kr) {
        return (0, yr.u)(rr, Lr, tr, pr, sr, Kr)
      }
      static LoadFile(rr, Lr, tr, pr, sr, Kr) {
        return (0, yr.q)(rr, Lr, tr, pr, sr, Kr)
      }
      static async LoadFileAsync(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return await new Promise(((tr, pr) => {
          (0, yr.q)(rr, (rr => {
            tr(rr)
          }), void 0, void 0, Lr, ((rr, Lr) => {
            pr(Lr)
          }))
        }))
      }
      static GetAssetUrl(rr) {
        if (!rr) return "";
        if (pr.AssetBaseUrl && rr.startsWith(pr._DefaultAssetsUrl)) {
          const Lr = pr.AssetBaseUrl.endsWith("/") ? pr.AssetBaseUrl.slice(0, -1) : pr.AssetBaseUrl;
          return rr.replace(pr._DefaultAssetsUrl, Lr)
        }
        return rr
      }
      static GetBabylonScriptURL(rr, Lr) {
        if (!rr) return "";
        if (rr.startsWith(pr._DefaultCdnUrl))
          if (pr.ScriptBaseUrl) {
            const Lr = pr.ScriptBaseUrl.endsWith("/") ? pr.ScriptBaseUrl.slice(0, -1) : pr.ScriptBaseUrl;
            rr = rr.replace(pr._DefaultCdnUrl, Lr)
          } else if (pr._CdnVersion) {
          const Lr = `${pr._DefaultCdnUrl}/v${pr._CdnVersion}`;
          rr.startsWith(Lr) || (rr = rr.replace(pr._DefaultCdnUrl, Lr))
        }
        return rr = pr.ScriptPreprocessUrl(rr), Lr && !pr.IsAbsoluteUrl(rr) && (rr = pr.GetAbsoluteUrl(rr)), rr
      }
      static LoadBabylonScript(rr, Lr, tr, sr) {
        rr = pr.GetBabylonScriptURL(rr), pr.LoadScript(rr, Lr, tr)
      }
      static async LoadBabylonScriptAsync(rr) {
        return rr = pr.GetBabylonScriptURL(rr), await pr.LoadScriptAsync(rr)
      }
      static _LoadScriptNative(rr, Lr, tr, sr) {
        if (_native) {
          if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
            const rr = "Loading a script as an ES module is not supported in Babylon Native";
            return void tr?.(rr, new Error(rr))
          }
          pr.LoadFile(rr, (rr => {
            try {
              Function(rr).apply(null), Lr && Lr()
            } catch (pr) {
              tr && tr("LoadScript Error", pr)
            }
          }), void 0, void 0, !1, ((rr, Lr) => {
            tr && tr("LoadScript Error", Lr)
          }))
        }
      }
      static _LoadScriptWeb(rr, Lr, tr, pr) {
        let sr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if ("function" === typeof importScripts) {
          try {
            importScripts(rr), Lr && Lr()
          } catch (kr) {
            tr?.(`Unable to load script '${rr}' in worker`, kr)
          }
          return
        }
        if (!(0, Kr.n)()) return void tr?.(`Cannot load script '${rr}' outside of a window or a worker`);
        const Cr = document.getElementsByTagName("head")[0],
          br = document.createElement("script");
        sr ? (br.setAttribute("type", "module"), br.innerText = rr) : (br.setAttribute("type", "text/javascript"), br.setAttribute("src", rr)), pr && (br.id = pr), br.onload = () => {
          Lr && Lr()
        }, br.onerror = Lr => {
          tr && tr(`Unable to load script '${rr}'`, Lr)
        }, Cr.appendChild(br)
      }
      static async LoadScriptAsync(rr, Lr) {
        return await new Promise(((tr, pr) => {
          this.LoadScript(rr, (() => {
            tr()
          }), ((rr, Lr) => {
            pr(Lr || new Error(rr))
          }), Lr)
        }))
      }
      static ReadFileAsDataURL(rr, Lr, tr) {
        const pr = new FileReader,
          Kr = {
            onCompleteObservable: new sr.c,
            abort: () => pr.abort()
          };
        return pr.onloadend = () => {
          Kr.onCompleteObservable.notifyObservers(Kr)
        }, pr.onload = rr => {
          Lr(rr.target.result)
        }, pr.onprogress = tr, pr.readAsDataURL(rr), Kr
      }
      static ReadFile(rr, Lr, tr, pr, sr) {
        return (0, yr.y)(rr, Lr, tr, pr, sr)
      }
      static FileAsURL(rr) {
        const Lr = new Blob([rr]);
        return window.URL.createObjectURL(Lr)
      }
      static Format(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        return rr.toFixed(Lr)
      }
      static DeepCopy(rr, Lr, tr, pr) {
        br.e.DeepCopy(rr, Lr, tr, pr)
      }
      static IsEmpty(rr) {
        for (const Lr in rr)
          if (Object.prototype.hasOwnProperty.call(rr, Lr)) return !1;
        return !0
      }
      static RegisterTopRootEvents(rr, Lr) {
        for (let pr = 0; pr < Lr.length; pr++) {
          const sr = Lr[pr];
          rr.addEventListener(sr.name, sr.handler, !1);
          try {
            window.parent && window.parent.addEventListener(sr.name, sr.handler, !1)
          } catch (tr) {}
        }
      }
      static UnregisterTopRootEvents(rr, Lr) {
        for (let pr = 0; pr < Lr.length; pr++) {
          const sr = Lr[pr];
          rr.removeEventListener(sr.name, sr.handler);
          try {
            rr.parent && rr.parent.removeEventListener(sr.name, sr.handler)
          } catch (tr) {}
        }
      }
      static async DumpFramebuffer(rr, Lr, tr, pr) {
        throw (0, Sr.k)("DumpTools")
      }
      static DumpData(rr, Lr, tr, pr) {
        throw (0, Sr.k)("DumpTools")
      }
      static async DumpDataAsync(rr, Lr, tr) {
        throw (0, Sr.k)("DumpTools")
      }
      static _IsOffScreenCanvas(rr) {
        return void 0 !== rr.convertToBlob
      }
      static ToBlob(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          sr = arguments.length > 3 ? arguments[3] : void 0;
        pr._IsOffScreenCanvas(rr) || rr.toBlob || (rr.toBlob = function(rr, Lr, tr) {
          setTimeout((() => {
            const pr = atob(this.toDataURL(Lr, tr).split(",")[1]),
              sr = pr.length,
              Kr = new Uint8Array(sr);
            for (let rr = 0; rr < sr; rr++) Kr[rr] = pr.charCodeAt(rr);
            rr(new Blob([Kr]))
          }))
        }), pr._IsOffScreenCanvas(rr) ? rr.convertToBlob({
          type: tr,
          quality: sr
        }).then((rr => Lr(rr))) : rr.toBlob((function(rr) {
          Lr(rr)
        }), tr, sr)
      }
      static DownloadBlob(rr, Lr) {
        if ("download" in document.createElement("a")) {
          if (!Lr) {
            const rr = new Date;
            Lr = "screenshot_" + ((rr.getFullYear() + "-" + (rr.getMonth() + 1)).slice(2) + "-" + rr.getDate() + "_" + rr.getHours() + "-" + ("0" + rr.getMinutes()).slice(-2)) + ".png"
          }
          pr.Download(rr, Lr)
        } else if (rr && "undefined" !== typeof URL) {
          const Lr = URL.createObjectURL(rr),
            tr = window.open("");
          if (!tr) return;
          const pr = tr.document.createElement("img");
          pr.onload = function() {
            URL.revokeObjectURL(Lr)
          }, pr.src = Lr, tr.document.body.appendChild(pr)
        }
      }
      static EncodeScreenshotCanvasData(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
          sr = arguments.length > 3 ? arguments[3] : void 0,
          Kr = arguments.length > 4 ? arguments[4] : void 0;
        if ("string" !== typeof sr && Lr) {
          if (Lr) {
            if (pr._IsOffScreenCanvas(rr)) return void rr.convertToBlob({
              type: tr,
              quality: Kr
            }).then((rr => {
              const tr = new FileReader;
              tr.readAsDataURL(rr), tr.onloadend = () => {
                const rr = tr.result;
                Lr(rr)
              }
            }));
            const sr = rr.toDataURL(tr, Kr);
            Lr(sr)
          }
        } else this.ToBlob(rr, (function(rr) {
          rr && pr.DownloadBlob(rr, sr), Lr && Lr("")
        }), tr, Kr)
      }
      static Download(rr, Lr) {
        if ("undefined" === typeof URL) return;
        const tr = window.URL.createObjectURL(rr),
          pr = document.createElement("a");
        document.body.appendChild(pr), pr.style.display = "none", pr.href = tr, pr.download = Lr, pr.addEventListener("click", (() => {
          pr.parentElement && pr.parentElement.removeChild(pr)
        })), pr.click(), window.URL.revokeObjectURL(tr)
      }
      static BackCompatCameraNoPreventDefault(rr) {
        return "boolean" === typeof rr[0] ? rr[0] : "boolean" === typeof rr[1] && rr[1]
      }
      static CreateScreenshot(rr, Lr, tr, pr) {
        throw (0, Sr.k)("ScreenshotTools")
      }
      static async CreateScreenshotAsync(rr, Lr, tr) {
        throw (0, Sr.k)("ScreenshotTools")
      }
      static CreateScreenshotUsingRenderTarget(rr, Lr, tr, pr) {
        throw (0, Sr.k)("ScreenshotTools")
      }
      static async CreateScreenshotUsingRenderTargetAsync(rr, Lr, tr) {
        throw (0, Sr.k)("ScreenshotTools")
      }
      static RandomId() {
        return (0, ar.d)()
      }
      static IsBase64(rr) {
        return (0, yr.m)(rr)
      }
      static DecodeBase64(rr) {
        return (0, yr.c)(rr)
      }
      static get errorsCount() {
        return Cr.b.errorsCount
      }
      static Log(rr) {
        Cr.b.Log(rr)
      }
      static Warn(rr) {
        Cr.b.Warn(rr)
      }
      static Error(rr) {
        Cr.b.Error(rr)
      }
      static get LogCache() {
        return Cr.b.LogCache
      }
      static ClearLogCache() {
        Cr.b.ClearLogCache()
      }
      static set LogLevels(rr) {
        Cr.b.LogLevels = rr
      }
      static set PerformanceLogLevel(rr) {
        (rr & pr.PerformanceUserMarkLogLevel) !== pr.PerformanceUserMarkLogLevel ? (rr & pr.PerformanceConsoleLogLevel) !== pr.PerformanceConsoleLogLevel ? (pr.StartPerformanceCounter = pr._StartPerformanceCounterDisabled, pr.EndPerformanceCounter = pr._EndPerformanceCounterDisabled, _native?.disablePerformanceLogging?.()) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(2), pr.StartPerformanceCounter = pr._StartMarkNative, pr.EndPerformanceCounter = pr._EndMarkNative) : (pr.StartPerformanceCounter = pr._StartPerformanceConsole, pr.EndPerformanceCounter = pr._EndPerformanceConsole) : _native?.enablePerformanceLogging ? (_native.enablePerformanceLogging(1), pr.StartPerformanceCounter = pr._StartMarkNative, pr.EndPerformanceCounter = pr._EndMarkNative) : (pr.StartPerformanceCounter = pr._StartUserMark, pr.EndPerformanceCounter = pr._EndUserMark)
      }
      static _StartPerformanceCounterDisabled(rr, Lr) {}
      static _EndPerformanceCounterDisabled(rr, Lr) {}
      static _StartUserMark(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!pr._Performance) {
          if (!(0, Kr.n)()) return;
          pr._Performance = window.performance
        }
        Lr && pr._Performance.mark && pr._Performance.mark(rr + "-Begin")
      }
      static _EndUserMark(rr) {
        (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && pr._Performance.mark && (pr._Performance.mark(rr + "-End"), pr._Performance.measure(rr, rr + "-Begin", rr + "-End"))
      }
      static _StartPerformanceConsole(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Lr && (pr._StartUserMark(rr, Lr), console.time && console.time(rr))
      }
      static _EndPerformanceConsole(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        Lr && (pr._EndUserMark(rr, Lr), console.timeEnd(rr))
      }
      static _StartMarkNative(rr) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
          if (pr._NativePerformanceCounterHandles.has(rr)) pr.Warn(`Performance counter with name ${rr} is already started.`);
          else {
            const Lr = _native.startPerformanceCounter(rr);
            pr._NativePerformanceCounterHandles.set(rr, Lr)
          }
      }
      static _EndMarkNative(rr) {
        if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
          const Lr = pr._NativePerformanceCounterHandles.get(rr);
          Lr ? (_native.endPerformanceCounter(Lr), pr._NativePerformanceCounterHandles.delete(rr)) : pr.Warn(`Performance counter with name ${rr} was not started.`)
        }
      }
      static get Now() {
        return kr.b.Now
      }
      static GetClassName(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = null;
        if (!Lr && rr.getClassName) tr = rr.getClassName();
        else {
          if (rr instanceof Object) {
            tr = (Lr ? rr : Object.getPrototypeOf(rr)).constructor.__bjsclassName__
          }
          tr || (tr = typeof rr)
        }
        return tr
      }
      static First(rr, Lr) {
        for (const tr of rr)
          if (Lr(tr)) return tr;
        return null
      }
      static getFullClassName(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = null,
          pr = null;
        if (!Lr && rr.getClassName) tr = rr.getClassName();
        else {
          if (rr instanceof Object) {
            const sr = Lr ? rr : Object.getPrototypeOf(rr);
            tr = sr.constructor.__bjsclassName__, pr = sr.constructor.__bjsmoduleName__
          }
          tr || (tr = typeof rr)
        }
        return tr ? (null != pr ? pr + "." : "") + tr : null
      }
      static async DelayAsync(rr) {
        await new Promise((Lr => {
          setTimeout((() => {
            Lr()
          }), rr)
        }))
      }
      static IsSafari() {
        return !!(0, Kr.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
      }
    }

    function vr(rr, Lr) {
      return tr => {
        tr.__bjsclassName__ = rr, tr.__bjsmoduleName__ = null != Lr ? Lr : null
      }
    }
    pr = Zr, Zr.AssetBaseUrl = "", Zr.UseCustomRequestHeaders = !1, Zr.CustomRequestHeaders = Rr.e.CustomRequestHeaders, Zr.GetDOMTextContent = Kr.e, Zr._DefaultCdnUrl = "https://cdn.babylonjs.com", Zr._CdnVersion = "9.28.0", Zr._DefaultAssetsUrl = "https://assets.babylonjs.com/core", Zr.LoadScript = "undefined" === typeof _native ? pr._LoadScriptWeb : pr._LoadScriptNative, Zr.GetAbsoluteUrl = "object" === typeof document ? rr => {
      const Lr = document.createElement("a");
      return Lr.href = rr, Lr.href
    } : "function" === typeof URL && "object" === typeof location ? rr => new URL(rr, location.origin).href : () => {
      throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
    }, Zr.NoneLogLevel = Cr.b.NoneLogLevel, Zr.MessageLogLevel = Cr.b.MessageLogLevel, Zr.WarningLogLevel = Cr.b.WarningLogLevel, Zr.ErrorLogLevel = Cr.b.ErrorLogLevel, Zr.AllLogLevel = Cr.b.AllLogLevel, Zr.IsWindowObjectExist = Kr.n, Zr.PerformanceNoneLogLevel = 0, Zr.PerformanceUserMarkLogLevel = 1, Zr.PerformanceConsoleLogLevel = 2, Zr._NativePerformanceCounterHandles = new Map, Zr.StartPerformanceCounter = pr._StartPerformanceCounterDisabled, Zr.EndPerformanceCounter = pr._EndPerformanceCounterDisabled;
    class wr {
      constructor(rr, Lr, tr) {
        let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.iterations = rr, this.index = pr - 1, this._done = !1, this._fn = Lr, this._successCallback = tr
      }
      executeNext() {
        this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
      }
      breakLoop() {
        this._done = !0, this._successCallback()
      }
      static Run(rr, Lr, tr) {
        const pr = new wr(rr, Lr, tr, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
        return pr.executeNext(), pr
      }
      static SyncAsyncForLoop(rr, Lr, tr, pr, sr) {
        let Kr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        return wr.Run(Math.ceil(rr / Lr), (pr => {
          sr && sr() ? pr.breakLoop() : setTimeout((() => {
            for (let Kr = 0; Kr < Lr; ++Kr) {
              const Cr = pr.index * Lr + Kr;
              if (Cr >= rr) break;
              if (tr(Cr), sr && sr()) {
                pr.breakLoop();
                break
              }
            }
            pr.executeNext()
          }), Kr)
        }), pr)
      }
    }
    let xr = !1;

    function jr() {
      xr || (xr = !0, Zr.Mix = er.i, Zr.IsExponentOfTwo = er.g, Nr.c.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAEMABAIDAwMCBAMDAwQEBAQFCQYFBQUFCwgIBgkNCw0NDQsMDA4QFBEODxMPDAwSGBITFRYXFxcOERkbGRYaFBYXFv/bAEMBBAQEBQUFCgYGChYPDA8WFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFhYWFv/AABEIAQABAAMBIgACEQEDEQH/xAAfAAABBQEBAQEBAQAAAAAAAAAAAQIDBAUGBwgJCgv/xAC1EAACAQMDAgQDBQUEBAAAAX0BAgMABBEFEiExQQYTUWEHInEUMoGRoQgjQrHBFVLR8CQzYnKCCQoWFxgZGiUmJygpKjQ1Njc4OTpDREVGR0hJSlNUVVZXWFlaY2RlZmdoaWpzdHV2d3h5eoOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4eLj5OXm5+jp6vHy8/T19vf4+fr/xAAfAQADAQEBAQEBAQEBAAAAAAAAAQIDBAUGBwgJCgv/xAC1EQACAQIEBAMEBwUEBAABAncAAQIDEQQFITEGEkFRB2FxEyIygQgUQpGhscEJIzNS8BVictEKFiQ04SXxFxgZGiYnKCkqNTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqCg4SFhoeIiYqSk5SVlpeYmZqio6Slpqeoqaqys7S1tre4ubrCw8TFxsfIycrS09TV1tfY2dri4+Tl5ufo6ery8/T19vf4+fr/2gAMAwEAAhEDEQA/APH6KKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76CiiigD5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BQooooA+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/voKKKKAPl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FCiiigD6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++gooooA+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gUKKKKAPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76Pl+iiivuj+BT6gooor4U/vo+X6KKK+6P4FPqCiiivhT++j5fooor7o/gU+oKKKK+FP76P//Z")
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);