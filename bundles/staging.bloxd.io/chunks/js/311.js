/*! For license information please see 2goem.311.958e4f16.chunk.js.LICENSE.txt */
export const id = 311;
export const ids = [311];
export const modules = {
  43276: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      getAnalytics: () => BH,
      getGoogleAnalyticsClientId: () => kH,
      initializeAnalytics: () => ZH,
      isSupported: () => gH,
      logEvent: () => OO,
      setAnalyticsCollectionEnabled: () => xO,
      setConsent: () => rO,
      setCurrentScreen: () => CH,
      setDefaultEventParameters: () => HO,
      setUserId: () => yH,
      setUserProperties: () => vH,
      settings: () => VH
    });
    var rx = Ox(43260),
      Kx = Ox(43273),
      hx = Ox(43268),
      cx = Ox(43265);
    let Jx, tx;
    const Sx = new WeakMap,
      Dx = new WeakMap,
      ox = new WeakMap,
      ix = new WeakMap,
      Xx = new WeakMap;
    let Ix = {
      get(xx, Hx, Ox) {
        if (xx instanceof IDBTransaction) {
          if ("done" === Hx) return Dx.get(xx);
          if ("objectStoreNames" === Hx) return xx.objectStoreNames || ox.get(xx);
          if ("store" === Hx) return Ox.objectStoreNames[1] ? void 0 : Ox.objectStore(Ox.objectStoreNames[0])
        }
        return Ax(xx[Hx])
      },
      set: (xx, Hx, Ox) => (xx[Hx] = Ox, !0),
      has: (xx, Hx) => xx instanceof IDBTransaction && ("done" === Hx || "store" === Hx) || Hx in xx
    };

    function jx(xx) {
      return xx !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (tx || (tx = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(xx) ? function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        return xx.apply(fx(this), Ox), Ax(Sx.get(this))
      } : function() {
        for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
        return Ax(xx.apply(fx(this), Ox))
      } : function(Hx) {
        for (var Ox = arguments.length, rx = new Array(Ox > 1 ? Ox - 1 : 0), Kx = 1; Kx < Ox; Kx++) rx[Kx - 1] = arguments[Kx];
        const hx = xx.call(fx(this), Hx, ...rx);
        return ox.set(hx, Hx.sort ? Hx.sort() : [Hx]), Ax(hx)
      }
    }

    function Nx(xx) {
      return "function" === typeof xx ? jx(xx) : (xx instanceof IDBTransaction && function(xx) {
        if (Dx.has(xx)) return;
        const Hx = new Promise(((Hx, Ox) => {
          const rx = () => {
              xx.removeEventListener("complete", Kx), xx.removeEventListener("error", hx), xx.removeEventListener("abort", hx)
            },
            Kx = () => {
              Hx(), rx()
            },
            hx = () => {
              Ox(xx.error || new DOMException("AbortError", "AbortError")), rx()
            };
          xx.addEventListener("complete", Kx), xx.addEventListener("error", hx), xx.addEventListener("abort", hx)
        }));
        Dx.set(xx, Hx)
      }(xx), Hx = xx, (Jx || (Jx = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((xx => Hx instanceof xx)) ? new Proxy(xx, Ix) : xx);
      var Hx
    }

    function Ax(xx) {
      if (xx instanceof IDBRequest) return function(xx) {
        const Hx = new Promise(((Hx, Ox) => {
          const rx = () => {
              xx.removeEventListener("success", Kx), xx.removeEventListener("error", hx)
            },
            Kx = () => {
              Hx(Ax(xx.result)), rx()
            },
            hx = () => {
              Ox(xx.error), rx()
            };
          xx.addEventListener("success", Kx), xx.addEventListener("error", hx)
        }));
        return Hx.then((Hx => {
          Hx instanceof IDBCursor && Sx.set(Hx, xx)
        })).catch((() => {})), Xx.set(Hx, xx), Hx
      }(xx);
      if (ix.has(xx)) return ix.get(xx);
      const Hx = Nx(xx);
      return Hx !== xx && (ix.set(xx, Hx), Xx.set(Hx, xx)), Hx
    }
    const fx = xx => Xx.get(xx);
    const Tx = ["get", "getKey", "getAll", "getAllKeys", "count"],
      ax = ["put", "add", "delete", "clear"],
      Px = new Map;

    function zx(xx, Hx) {
      if (!(xx instanceof IDBDatabase) || Hx in xx || "string" !== typeof Hx) return;
      if (Px.get(Hx)) return Px.get(Hx);
      const Ox = Hx.replace(/FromIndex$/, ""),
        rx = Hx !== Ox,
        Kx = ax.includes(Ox);
      if (!(Ox in (rx ? IDBIndex : IDBObjectStore).prototype) || !Kx && !Tx.includes(Ox)) return;
      const hx = async function(xx) {
        const Hx = this.transaction(xx, Kx ? "readwrite" : "readonly");
        let hx = Hx.store;
        for (var cx = arguments.length, Jx = new Array(cx > 1 ? cx - 1 : 0), tx = 1; tx < cx; tx++) Jx[tx - 1] = arguments[tx];
        return rx && (hx = hx.index(Jx.shift())), (await Promise.all([hx[Ox](...Jx), Kx && Hx.done]))[0]
      };
      return Px.set(Hx, hx), hx
    }
    Ix = (xx => ({
      ...xx,
      get: (Hx, Ox, rx) => zx(Hx, Ox) || xx.get(Hx, Ox, rx),
      has: (Hx, Ox) => !!zx(Hx, Ox) || xx.has(Hx, Ox)
    }))(Ix);
    const Wx = "@firebase/installations",
      Yx = "0.6.4",
      Fx = 1e4,
      ux = `w:${Yx}`,
      dx = "FIS_v2",
      Gx = 36e5,
      bx = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Mx = new hx.f("installations", "Installations", bx);

    function Qx(xx) {
      return xx instanceof hx.h && xx.code.includes("request-failed")
    }

    function mx(xx) {
      let {
        projectId: Hx
      } = xx;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Hx}/installations`
    }

    function sx(xx) {
      return {
        token: xx.token,
        requestStatus: 2,
        expiresIn: (Hx = xx.expiresIn, Number(Hx.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Hx
    }
    async function nx(xx, Hx) {
      const Ox = (await Hx.json()).error;
      return Mx.create("request-failed", {
        requestName: xx,
        serverCode: Ox.code,
        serverMessage: Ox.message,
        serverStatus: Ox.status
      })
    }

    function lx(xx) {
      let {
        apiKey: Hx
      } = xx;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Hx
      })
    }

    function ex(xx, Hx) {
      let {
        refreshToken: Ox
      } = Hx;
      const rx = lx(xx);
      return rx.append("Authorization", function(xx) {
        return `${dx} ${xx}`
      }(Ox)), rx
    }
    async function px(xx) {
      const Hx = await xx();
      return Hx.status >= 500 && Hx.status < 600 ? xx() : Hx
    }

    function Ex(xx) {
      return new Promise((Hx => {
        setTimeout(Hx, xx)
      }))
    }
    const Rx = /^[cdef][\w-]{21}$/;

    function Ux() {
      try {
        const xx = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(xx), xx[0] = 112 + xx[0] % 16;
        const Hx = function(xx) {
          const Hx = (Ox = xx, btoa(String.fromCharCode(...Ox)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Ox;
          return Hx.substr(0, 22)
        }(xx);
        return Rx.test(Hx) ? Hx : ""
      } catch (xx) {
        return ""
      }
    }

    function qx(xx) {
      return `${xx.appName}!${xx.appId}`
    }
    const Lx = new Map;

    function Vx(xx, Hx) {
      const Ox = qx(xx);
      wx(Ox, Hx),
        function(xx, Hx) {
          const Ox = Zx();
          Ox && Ox.postMessage({
            key: xx,
            fid: Hx
          });
          gx()
        }(Ox, Hx)
    }

    function wx(xx, Hx) {
      const Ox = Lx.get(xx);
      if (Ox)
        for (const rx of Ox) rx(Hx)
    }
    let Bx = null;

    function Zx() {
      return !Bx && "BroadcastChannel" in self && (Bx = new BroadcastChannel("[Firebase] FID Change"), Bx.onmessage = xx => {
        wx(xx.data.key, xx.data.fid)
      }), Bx
    }

    function gx() {
      0 === Lx.size && Bx && (Bx.close(), Bx = null)
    }
    const Cx = "firebase-installations-store";
    let kx = null;

    function yx() {
      return kx || (kx = function(xx, Hx) {
        let {
          blocked: Ox,
          upgrade: rx,
          blocking: Kx,
          terminated: hx
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const cx = indexedDB.open(xx, Hx),
          Jx = Ax(cx);
        return rx && cx.addEventListener("upgradeneeded", (xx => {
          rx(Ax(cx.result), xx.oldVersion, xx.newVersion, Ax(cx.transaction))
        })), Ox && cx.addEventListener("blocked", (() => Ox())), Jx.then((xx => {
          hx && xx.addEventListener("close", (() => hx())), Kx && xx.addEventListener("versionchange", (() => Kx()))
        })).catch((() => {})), Jx
      }("firebase-installations-database", 1, {
        upgrade: (xx, Hx) => {
          if (0 === Hx) xx.createObjectStore(Cx)
        }
      })), kx
    }
    async function vx(xx, Hx) {
      const Ox = qx(xx),
        rx = (await yx()).transaction(Cx, "readwrite"),
        Kx = rx.objectStore(Cx),
        hx = await Kx.get(Ox);
      return await Kx.put(Hx, Ox), await rx.done, hx && hx.fid === Hx.fid || Vx(xx, Hx.fid), Hx
    }
    async function xH(xx) {
      const Hx = qx(xx),
        Ox = (await yx()).transaction(Cx, "readwrite");
      await Ox.objectStore(Cx).delete(Hx), await Ox.done
    }
    async function HH(xx, Hx) {
      const Ox = qx(xx),
        rx = (await yx()).transaction(Cx, "readwrite"),
        Kx = rx.objectStore(Cx),
        hx = await Kx.get(Ox),
        cx = Hx(hx);
      return void 0 === cx ? await Kx.delete(Ox) : await Kx.put(cx, Ox), await rx.done, !cx || hx && hx.fid === cx.fid || Vx(xx, cx.fid), cx
    }
    async function OH(xx) {
      let Hx;
      const Ox = await HH(xx.appConfig, (Ox => {
        const rx = function(xx) {
            const Hx = xx || {
              fid: Ux(),
              registrationStatus: 0
            };
            return hH(Hx)
          }(Ox),
          Kx = function(xx, Hx) {
            if (0 === Hx.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Hx,
                  registrationPromise: Promise.reject(Mx.create("app-offline"))
                }
              }
              const Ox = {
                  fid: Hx.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                rx = async function(xx, Hx) {
                  try {
                    const Ox = await async function(xx, Hx) {
                      let {
                        appConfig: Ox,
                        heartbeatServiceProvider: rx
                      } = xx, {
                        fid: Kx
                      } = Hx;
                      const hx = mx(Ox),
                        cx = lx(Ox),
                        Jx = rx.getImmediate({
                          optional: !0
                        });
                      if (Jx) {
                        const xx = await Jx.getHeartbeatsHeader();
                        xx && cx.append("x-firebase-client", xx)
                      }
                      const tx = {
                          fid: Kx,
                          authVersion: dx,
                          appId: Ox.appId,
                          sdkVersion: ux
                        },
                        Sx = {
                          method: "POST",
                          headers: cx,
                          body: JSON.stringify(tx)
                        },
                        Dx = await px((() => fetch(hx, Sx)));
                      if (Dx.ok) {
                        const xx = await Dx.json();
                        return {
                          fid: xx.fid || Kx,
                          registrationStatus: 2,
                          refreshToken: xx.refreshToken,
                          authToken: sx(xx.authToken)
                        }
                      }
                      throw await nx("Create Installation", Dx)
                    }(xx, Hx);
                    return vx(xx.appConfig, Ox)
                  } catch (Ox) {
                    throw Qx(Ox) && 409 === Ox.customData.serverCode ? await xH(xx.appConfig) : await vx(xx.appConfig, {
                      fid: Hx.fid,
                      registrationStatus: 0
                    }), Ox
                  }
                }(xx, Ox);
              return {
                installationEntry: Ox,
                registrationPromise: rx
              }
            }
            return 1 === Hx.registrationStatus ? {
              installationEntry: Hx,
              registrationPromise: rH(xx)
            } : {
              installationEntry: Hx
            }
          }(xx, rx);
        return Hx = Kx.registrationPromise, Kx.installationEntry
      }));
      return "" === Ox.fid ? {
        installationEntry: await Hx
      } : {
        installationEntry: Ox,
        registrationPromise: Hx
      }
    }
    async function rH(xx) {
      let Hx = await KH(xx.appConfig);
      for (; 1 === Hx.registrationStatus;) await Ex(100), Hx = await KH(xx.appConfig);
      if (0 === Hx.registrationStatus) {
        const {
          installationEntry: Hx,
          registrationPromise: Ox
        } = await OH(xx);
        return Ox || Hx
      }
      return Hx
    }

    function KH(xx) {
      return HH(xx, (xx => {
        if (!xx) throw Mx.create("installation-not-found");
        return hH(xx)
      }))
    }

    function hH(xx) {
      return 1 === (Hx = xx).registrationStatus && Hx.registrationTime + Fx < Date.now() ? {
        fid: xx.fid,
        registrationStatus: 0
      } : xx;
      var Hx
    }
    async function cH(xx, Hx) {
      let {
        appConfig: Ox,
        heartbeatServiceProvider: rx
      } = xx;
      const Kx = function(xx, Hx) {
          let {
            fid: Ox
          } = Hx;
          return `${mx(xx)}/${Ox}/authTokens:generate`
        }(Ox, Hx),
        hx = ex(Ox, Hx),
        cx = rx.getImmediate({
          optional: !0
        });
      if (cx) {
        const xx = await cx.getHeartbeatsHeader();
        xx && hx.append("x-firebase-client", xx)
      }
      const Jx = {
          installation: {
            sdkVersion: ux,
            appId: Ox.appId
          }
        },
        tx = {
          method: "POST",
          headers: hx,
          body: JSON.stringify(Jx)
        },
        Sx = await px((() => fetch(Kx, tx)));
      if (Sx.ok) {
        return sx(await Sx.json())
      }
      throw await nx("Generate Auth Token", Sx)
    }
    async function JH(xx) {
      let Hx, Ox = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const rx = await HH(xx.appConfig, (rx => {
        if (!SH(rx)) throw Mx.create("not-registered");
        const Kx = rx.authToken;
        if (!Ox && function(xx) {
            return 2 === xx.requestStatus && ! function(xx) {
              const Hx = Date.now();
              return Hx < xx.creationTime || xx.creationTime + xx.expiresIn < Hx + Gx
            }(xx)
          }(Kx)) return rx;
        if (1 === Kx.requestStatus) return Hx = async function(xx, Hx) {
          let Ox = await tH(xx.appConfig);
          for (; 1 === Ox.authToken.requestStatus;) await Ex(100), Ox = await tH(xx.appConfig);
          const rx = Ox.authToken;
          return 0 === rx.requestStatus ? JH(xx, Hx) : rx
        }(xx, Ox), rx;
        {
          if (!navigator.onLine) throw Mx.create("app-offline");
          const Ox = function(xx) {
            const Hx = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, xx), {
              authToken: Hx
            })
          }(rx);
          return Hx = async function(xx, Hx) {
            try {
              const Ox = await cH(xx, Hx),
                rx = Object.assign(Object.assign({}, Hx), {
                  authToken: Ox
                });
              return await vx(xx.appConfig, rx), Ox
            } catch (Ox) {
              if (!Qx(Ox) || 401 !== Ox.customData.serverCode && 404 !== Ox.customData.serverCode) {
                const Ox = Object.assign(Object.assign({}, Hx), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await vx(xx.appConfig, Ox)
              } else await xH(xx.appConfig);
              throw Ox
            }
          }(xx, Ox), Ox
        }
      }));
      return Hx ? await Hx : rx.authToken
    }

    function tH(xx) {
      return HH(xx, (xx => {
        if (!SH(xx)) throw Mx.create("not-registered");
        const Hx = xx.authToken;
        return 1 === (Ox = Hx).requestStatus && Ox.requestTime + Fx < Date.now() ? Object.assign(Object.assign({}, xx), {
          authToken: {
            requestStatus: 0
          }
        }) : xx;
        var Ox
      }))
    }

    function SH(xx) {
      return void 0 !== xx && 2 === xx.registrationStatus
    }
    async function DH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ox = xx;
      await async function(xx) {
        const {
          registrationPromise: Hx
        } = await OH(xx);
        Hx && await Hx
      }(Ox);
      return (await JH(Ox, Hx)).token
    }

    function oH(xx) {
      return Mx.create("missing-app-config-values", {
        valueName: xx
      })
    }
    const iH = "installations",
      XH = xx => {
        const Hx = xx.getProvider("app").getImmediate(),
          Ox = function(xx) {
            if (!xx || !xx.options) throw oH("App Configuration");
            if (!xx.name) throw oH("App Name");
            const Hx = ["projectId", "apiKey", "appId"];
            for (const Ox of Hx)
              if (!xx.options[Ox]) throw oH(Ox);
            return {
              appName: xx.name,
              projectId: xx.options.projectId,
              apiKey: xx.options.apiKey,
              appId: xx.options.appId
            }
          }(Hx);
        return {
          app: Hx,
          appConfig: Ox,
          heartbeatServiceProvider: (0, rx.x)(Hx, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      IH = xx => {
        const Hx = xx.getProvider("app").getImmediate(),
          Ox = (0, rx.x)(Hx, iH).getImmediate();
        return {
          getId: () => async function(xx) {
            const Hx = xx,
              {
                installationEntry: Ox,
                registrationPromise: rx
              } = await OH(Hx);
            return rx ? rx.catch(console.error) : JH(Hx).catch(console.error), Ox.fid
          }(Ox),
          getToken: xx => DH(Ox, xx)
        }
      };
    (0, rx.y)(new cx.g(iH, XH, "PUBLIC")), (0, rx.y)(new cx.g("installations-internal", IH, "PRIVATE")), (0, rx.N)(Wx, Yx), (0, rx.N)(Wx, Yx, "esm2017");
    const jH = "analytics",
      NH = "https://www.googletagmanager.com/gtag/js",
      AH = new Kx.d("@firebase/analytics"),
      fH = {
        "already-exists": "A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.",
        "already-initialized": "initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-intialized instance.",
        "already-initialized-settings": "Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.",
        "interop-component-reg-failed": "Firebase Analytics Interop Component failed to instantiate: {$reason}",
        "invalid-analytics-context": "Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
        "indexeddb-unavailable": "IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}",
        "fetch-throttle": "The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.",
        "config-fetch-failed": "Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}",
        "no-api-key": 'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',
        "no-app-id": 'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',
        "no-client-id": 'The "client_id" field is empty.',
        "invalid-gtag-resource": "Trusted Types detected an invalid gtag resource: {$gtagURL}."
      },
      TH = new hx.f("analytics", "Analytics", fH);

    function aH(xx) {
      if (!xx.startsWith(NH)) {
        const Hx = TH.create("invalid-gtag-resource", {
          gtagURL: xx
        });
        return AH.warn(Hx.message), ""
      }
      return xx
    }

    function PH(xx) {
      return Promise.all(xx.map((xx => xx.catch((xx => xx)))))
    }

    function zH(xx, Hx) {
      const Ox = function(xx, Hx) {
          let Ox;
          return window.trustedTypes && (Ox = window.trustedTypes.createPolicy(xx, Hx)), Ox
        }("firebase-js-sdk-policy", {
          createScriptURL: aH
        }),
        rx = document.createElement("script"),
        Kx = `${NH}?l=${xx}&id=${Hx}`;
      rx.src = Ox ? null === Ox || void 0 === Ox ? void 0 : Ox.createScriptURL(Kx) : Kx, rx.async = !0, document.head.appendChild(rx)
    }

    function WH(xx, Hx, Ox, rx) {
      return async function(Kx) {
        try {
          for (var hx = arguments.length, cx = new Array(hx > 1 ? hx - 1 : 0), Jx = 1; Jx < hx; Jx++) cx[Jx - 1] = arguments[Jx];
          if ("event" === Kx) {
            const [rx, Kx] = cx;
            await async function(xx, Hx, Ox, rx, Kx) {
              try {
                let hx = [];
                if (Kx && Kx.send_to) {
                  let xx = Kx.send_to;
                  Array.isArray(xx) || (xx = [xx]);
                  const rx = await PH(Ox);
                  for (const Ox of xx) {
                    const xx = rx.find((xx => xx.measurementId === Ox)),
                      Kx = xx && Hx[xx.appId];
                    if (!Kx) {
                      hx = [];
                      break
                    }
                    hx.push(Kx)
                  }
                }
                0 === hx.length && (hx = Object.values(Hx)), await Promise.all(hx), xx("event", rx, Kx || {})
              } catch (hx) {
                AH.error(hx)
              }
            }(xx, Hx, Ox, rx, Kx)
          } else if ("config" === Kx) {
            const [Kx, hx] = cx;
            await async function(xx, Hx, Ox, rx, Kx, hx) {
              const cx = rx[Kx];
              try {
                if (cx) await Hx[cx];
                else {
                  const xx = (await PH(Ox)).find((xx => xx.measurementId === Kx));
                  xx && await Hx[xx.appId]
                }
              } catch (Jx) {
                AH.error(Jx)
              }
              xx("config", Kx, hx)
            }(xx, Hx, Ox, rx, Kx, hx)
          } else if ("consent" === Kx) {
            const [Hx] = cx;
            xx("consent", "update", Hx)
          } else if ("get" === Kx) {
            const [Hx, Ox, rx] = cx;
            xx("get", Hx, Ox, rx)
          } else if ("set" === Kx) {
            const [Hx] = cx;
            xx("set", Hx)
          } else xx(Kx, ...cx)
        } catch (tx) {
          AH.error(tx)
        }
      }
    }
    const YH = new class {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = xx, this.intervalMillis = Hx
      }
      getThrottleMetadata(xx) {
        return this.throttleMetadata[xx]
      }
      setThrottleMetadata(xx, Hx) {
        this.throttleMetadata[xx] = Hx
      }
      deleteThrottleMetadata(xx) {
        delete this.throttleMetadata[xx]
      }
    };

    function FH(xx) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": xx
      })
    }
    async function uH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YH,
        Ox = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: rx,
        apiKey: Kx,
        measurementId: hx
      } = xx.options;
      if (!rx) throw TH.create("no-app-id");
      if (!Kx) {
        if (hx) return {
          measurementId: hx,
          appId: rx
        };
        throw TH.create("no-api-key")
      }
      const cx = Hx.getThrottleMetadata(rx) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Jx = new GH;
      return setTimeout((async () => {
        Jx.abort()
      }), void 0 !== Ox ? Ox : 6e4), dH({
        appId: rx,
        apiKey: Kx,
        measurementId: hx
      }, cx, Jx, Hx)
    }
    async function dH(xx, Hx, Ox) {
      let {
        throttleEndTimeMillis: rx,
        backoffCount: Kx
      } = Hx, cx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : YH;
      var Jx;
      const {
        appId: tx,
        measurementId: Sx
      } = xx;
      try {
        await
        function(xx, Hx) {
          return new Promise(((Ox, rx) => {
            const Kx = Math.max(Hx - Date.now(), 0),
              hx = setTimeout(Ox, Kx);
            xx.addEventListener((() => {
              clearTimeout(hx), rx(TH.create("fetch-throttle", {
                throttleEndTimeMillis: Hx
              }))
            }))
          }))
        }(Ox, rx)
      } catch (Dx) {
        if (Sx) return AH.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Sx} provided in the "measurementId" field in the local Firebase config. [${null===Dx||void 0===Dx?void 0:Dx.message}]`), {
          appId: tx,
          measurementId: Sx
        };
        throw Dx
      }
      try {
        const Hx = await async function(xx) {
          var Hx;
          const {
            appId: Ox,
            apiKey: rx
          } = xx, Kx = {
            method: "GET",
            headers: FH(rx)
          }, hx = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Ox), cx = await fetch(hx, Kx);
          if (200 !== cx.status && 304 !== cx.status) {
            let xx = "";
            try {
              const Ox = await cx.json();
              (null === (Hx = Ox.error) || void 0 === Hx ? void 0 : Hx.message) && (xx = Ox.error.message)
            } catch (Jx) {}
            throw TH.create("config-fetch-failed", {
              httpStatus: cx.status,
              responseMessage: xx
            })
          }
          return cx.json()
        }(xx);
        return cx.deleteThrottleMetadata(tx), Hx
      } catch (Dx) {
        const Hx = Dx;
        if (! function(xx) {
            if (!(xx instanceof hx.h) || !xx.customData) return !1;
            const Hx = Number(xx.customData.httpStatus);
            return 429 === Hx || 500 === Hx || 503 === Hx || 504 === Hx
          }(Hx)) {
          if (cx.deleteThrottleMetadata(tx), Sx) return AH.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Sx} provided in the "measurementId" field in the local Firebase config. [${null===Hx||void 0===Hx?void 0:Hx.message}]`), {
            appId: tx,
            measurementId: Sx
          };
          throw Dx
        }
        const rx = 503 === Number(null === (Jx = null === Hx || void 0 === Hx ? void 0 : Hx.customData) || void 0 === Jx ? void 0 : Jx.httpStatus) ? (0, hx.s)(Kx, cx.intervalMillis, 30) : (0, hx.s)(Kx, cx.intervalMillis),
          ox = {
            throttleEndTimeMillis: Date.now() + rx,
            backoffCount: Kx + 1
          };
        return cx.setThrottleMetadata(tx, ox), AH.debug(`Calling attemptFetch again in ${rx} millis`), dH(xx, ox, Ox, cx)
      }
    }
    class GH {
      constructor() {
        this.listeners = []
      }
      addEventListener(xx) {
        this.listeners.push(xx)
      }
      abort() {
        this.listeners.forEach((xx => xx()))
      }
    }
    let bH, MH;

    function QH(xx) {
      MH = xx
    }

    function mH(xx) {
      bH = xx
    }
    async function sH(xx, Hx, Ox, rx, Kx, cx, Jx) {
      var tx;
      const Sx = uH(xx);
      Sx.then((Hx => {
        Ox[Hx.measurementId] = Hx.appId, xx.options.measurementId && Hx.measurementId !== xx.options.measurementId && AH.warn(`The measurement ID in the local Firebase config (${xx.options.measurementId}) does not match the measurement ID fetched from the server (${Hx.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((xx => AH.error(xx))), Hx.push(Sx);
      const Dx = async function() {
        if (!(0, hx.R)()) return AH.warn(TH.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, hx.bb)()
        } catch (xx) {
          return AH.warn(TH.create("indexeddb-unavailable", {
            errorInfo: null === xx || void 0 === xx ? void 0 : xx.toString()
          }).message), !1
        }
        return !0
      }().then((xx => xx ? rx.getId() : void 0)), [ox, ix] = await Promise.all([Sx, Dx]);
      (function(xx) {
        const Hx = window.document.getElementsByTagName("script");
        for (const Ox of Object.values(Hx))
          if (Ox.src && Ox.src.includes(NH) && Ox.src.includes(xx)) return Ox;
        return null
      })(cx) || zH(cx, ox.measurementId), MH && (Kx("consent", "default", MH), QH(void 0)), Kx("js", new Date);
      const Xx = null !== (tx = null === Jx || void 0 === Jx ? void 0 : Jx.config) && void 0 !== tx ? tx : {};
      return Xx.origin = "firebase", Xx.update = !0, null != ix && (Xx.firebase_id = ix), Kx("config", ox.measurementId, Xx), bH && (Kx("set", bH), mH(void 0)), ox.measurementId
    }
    class nH {
      constructor(xx) {
        this.app = xx
      }
      _delete() {
        return delete lH[this.app.options.appId], Promise.resolve()
      }
    }
    let lH = {},
      eH = [];
    const pH = {};
    let EH, RH, UH = "dataLayer",
      qH = "gtag",
      LH = !1;

    function VH(xx) {
      if (LH) throw TH.create("already-initialized");
      xx.dataLayerName && (UH = xx.dataLayerName), xx.gtagName && (qH = xx.gtagName)
    }

    function wH(xx, Hx, Ox) {
      ! function() {
        const xx = [];
        if ((0, hx.M)() && xx.push("This is a browser extension environment."), (0, hx.k)() || xx.push("Cookies are not available."), xx.length > 0) {
          const Hx = xx.map(((xx, Hx) => `(${Hx+1}) ${xx}`)).join(" "),
            Ox = TH.create("invalid-analytics-context", {
              errorInfo: Hx
            });
          AH.warn(Ox.message)
        }
      }();
      const rx = xx.options.appId;
      if (!rx) throw TH.create("no-app-id");
      if (!xx.options.apiKey) {
        if (!xx.options.measurementId) throw TH.create("no-api-key");
        AH.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${xx.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != lH[rx]) throw TH.create("already-exists", {
        id: rx
      });
      if (!LH) {
        ! function(xx) {
          let Hx = [];
          Array.isArray(window[xx]) ? Hx = window[xx] : window[xx] = Hx
        }(UH);
        const {
          wrappedGtag: xx,
          gtagCore: Hx
        } = function(xx, Hx, Ox, rx, Kx) {
          let hx = function() {
            for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
            window[rx].push(arguments)
          };
          return window[Kx] && "function" === typeof window[Kx] && (hx = window[Kx]), window[Kx] = WH(hx, xx, Hx, Ox), {
            gtagCore: hx,
            wrappedGtag: window[Kx]
          }
        }(lH, eH, pH, UH, qH);
        RH = xx, EH = Hx, LH = !0
      }
      lH[rx] = sH(xx, eH, pH, Hx, EH, UH, Ox);
      return new nH(xx)
    }

    function BH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, rx.H)();
      xx = (0, hx.I)(xx);
      const Hx = (0, rx.x)(xx, jH);
      return Hx.isInitialized() ? Hx.getImmediate() : ZH(xx)
    }

    function ZH(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ox = (0, rx.x)(xx, jH);
      if (Ox.isInitialized()) {
        const xx = Ox.getImmediate();
        if ((0, hx.y)(Hx, Ox.getOptions())) return xx;
        throw TH.create("already-initialized")
      }
      return Ox.initialize({
        options: Hx
      })
    }
    async function gH() {
      if ((0, hx.M)()) return !1;
      if (!(0, hx.k)()) return !1;
      if (!(0, hx.R)()) return !1;
      try {
        return await (0, hx.bb)()
      } catch (xx) {
        return !1
      }
    }

    function CH(xx, Hx, Ox) {
      xx = (0, hx.I)(xx), async function(xx, Hx, Ox, rx) {
        if (rx && rx.global) return xx("set", {
          screen_name: Ox
        }), Promise.resolve();
        xx("config", await Hx, {
          update: !0,
          screen_name: Ox
        })
      }(RH, lH[xx.app.options.appId], Hx, Ox).catch((xx => AH.error(xx)))
    }
    async function kH(xx) {
      return xx = (0, hx.I)(xx), async function(xx, Hx) {
        const Ox = await Hx;
        return new Promise(((Hx, rx) => {
          xx("get", Ox, "client_id", (xx => {
            xx || rx(TH.create("no-client-id")), Hx(xx)
          }))
        }))
      }(RH, lH[xx.app.options.appId])
    }

    function yH(xx, Hx, Ox) {
      xx = (0, hx.I)(xx), async function(xx, Hx, Ox, rx) {
        if (rx && rx.global) return xx("set", {
          user_id: Ox
        }), Promise.resolve();
        xx("config", await Hx, {
          update: !0,
          user_id: Ox
        })
      }(RH, lH[xx.app.options.appId], Hx, Ox).catch((xx => AH.error(xx)))
    }

    function vH(xx, Hx, Ox) {
      xx = (0, hx.I)(xx), async function(xx, Hx, Ox, rx) {
        if (rx && rx.global) {
          const Hx = {};
          for (const xx of Object.keys(Ox)) Hx[`user_properties.${xx}`] = Ox[xx];
          return xx("set", Hx), Promise.resolve()
        }
        xx("config", await Hx, {
          update: !0,
          user_properties: Ox
        })
      }(RH, lH[xx.app.options.appId], Hx, Ox).catch((xx => AH.error(xx)))
    }

    function xO(xx, Hx) {
      xx = (0, hx.I)(xx), async function(xx, Hx) {
        const Ox = await xx;
        window[`ga-disable-${Ox}`] = !Hx
      }(lH[xx.app.options.appId], Hx).catch((xx => AH.error(xx)))
    }

    function HO(xx) {
      RH ? RH("set", xx) : mH(xx)
    }

    function OO(xx, Hx, Ox, rx) {
      xx = (0, hx.I)(xx), async function(xx, Hx, Ox, rx, Kx) {
        if (Kx && Kx.global) xx("event", Ox, rx);
        else {
          const Kx = await Hx;
          xx("event", Ox, Object.assign(Object.assign({}, rx), {
            send_to: Kx
          }))
        }
      }(RH, lH[xx.app.options.appId], Hx, Ox, rx).catch((xx => AH.error(xx)))
    }

    function rO(xx) {
      RH ? RH("consent", "update", xx) : QH(xx)
    }
    const KO = "@firebase/analytics",
      hO = "0.10.0";
    (0, rx.y)(new cx.g(jH, ((xx, Hx) => {
      let {
        options: Ox
      } = Hx;
      return wH(xx.getProvider("app").getImmediate(), xx.getProvider("installations-internal").getImmediate(), Ox)
    }), "PUBLIC")), (0, rx.y)(new cx.g("analytics-internal", (function(xx) {
      try {
        const Hx = xx.getProvider(jH).getImmediate();
        return {
          logEvent: (xx, Ox, rx) => OO(Hx, xx, Ox, rx)
        }
      } catch (Hx) {
        throw TH.create("interop-component-reg-failed", {
          reason: Hx
        })
      }
    }), "PRIVATE")), (0, rx.N)(KO, hO), (0, rx.N)(KO, hO, "esm2017")
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);