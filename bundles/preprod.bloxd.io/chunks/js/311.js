/*! For license information please see bvbs3a.311.61879a70.chunk.js.LICENSE.txt */
export const id = 311;
export const ids = [311];
export const modules = {
  42043: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      getAnalytics: () => OE,
      getGoogleAnalyticsClientId: () => NE,
      initializeAnalytics: () => WE,
      isSupported: () => iE,
      logEvent: () => HH,
      setAnalyticsCollectionEnabled: () => xH,
      setConsent: () => KH,
      setCurrentScreen: () => zE,
      setDefaultEventParameters: () => EH,
      setUserId: () => CE,
      setUserProperties: () => sE,
      settings: () => mE
    });
    var Kx = Hx(42022),
      rx = Hx(42040),
      vx = Hx(42031),
      Bx = Hx(42027);
    let ox, fx;
    const cx = new WeakMap,
      Tx = new WeakMap,
      px = new WeakMap,
      hx = new WeakMap,
      Px = new WeakMap;
    let Zx = {
      get(xx, Ex, Hx) {
        if (xx instanceof IDBTransaction) {
          if ("done" === Ex) return Tx.get(xx);
          if ("objectStoreNames" === Ex) return xx.objectStoreNames || px.get(xx);
          if ("store" === Ex) return Hx.objectStoreNames[1] ? void 0 : Hx.objectStore(Hx.objectStoreNames[0])
        }
        return Sx(xx[Ex])
      },
      set: (xx, Ex, Hx) => (xx[Ex] = Hx, !0),
      has: (xx, Ex) => xx instanceof IDBTransaction && ("done" === Ex || "store" === Ex) || Ex in xx
    };

    function jx(xx) {
      return xx !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (fx || (fx = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(xx) ? function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        return xx.apply(dx(this), Hx), Sx(cx.get(this))
      } : function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        return Sx(xx.apply(dx(this), Hx))
      } : function(Ex) {
        for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
        const vx = xx.call(dx(this), Ex, ...Kx);
        return px.set(vx, Ex.sort ? Ex.sort() : [Ex]), Sx(vx)
      }
    }

    function Yx(xx) {
      return "function" === typeof xx ? jx(xx) : (xx instanceof IDBTransaction && function(xx) {
        if (Tx.has(xx)) return;
        const Ex = new Promise(((Ex, Hx) => {
          const Kx = () => {
              xx.removeEventListener("complete", rx), xx.removeEventListener("error", vx), xx.removeEventListener("abort", vx)
            },
            rx = () => {
              Ex(), Kx()
            },
            vx = () => {
              Hx(xx.error || new DOMException("AbortError", "AbortError")), Kx()
            };
          xx.addEventListener("complete", rx), xx.addEventListener("error", vx), xx.addEventListener("abort", vx)
        }));
        Tx.set(xx, Ex)
      }(xx), Ex = xx, (ox || (ox = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((xx => Ex instanceof xx)) ? new Proxy(xx, Zx) : xx);
      var Ex
    }

    function Sx(xx) {
      if (xx instanceof IDBRequest) return function(xx) {
        const Ex = new Promise(((Ex, Hx) => {
          const Kx = () => {
              xx.removeEventListener("success", rx), xx.removeEventListener("error", vx)
            },
            rx = () => {
              Ex(Sx(xx.result)), Kx()
            },
            vx = () => {
              Hx(xx.error), Kx()
            };
          xx.addEventListener("success", rx), xx.addEventListener("error", vx)
        }));
        return Ex.then((Ex => {
          Ex instanceof IDBCursor && cx.set(Ex, xx)
        })).catch((() => {})), Px.set(Ex, xx), Ex
      }(xx);
      if (hx.has(xx)) return hx.get(xx);
      const Ex = Yx(xx);
      return Ex !== xx && (hx.set(xx, Ex), Px.set(Ex, xx)), Ex
    }
    const dx = xx => Px.get(xx);
    const Gx = ["get", "getKey", "getAll", "getAllKeys", "count"],
      ux = ["put", "add", "delete", "clear"],
      ax = new Map;

    function Rx(xx, Ex) {
      if (!(xx instanceof IDBDatabase) || Ex in xx || "string" !== typeof Ex) return;
      if (ax.get(Ex)) return ax.get(Ex);
      const Hx = Ex.replace(/FromIndex$/, ""),
        Kx = Ex !== Hx,
        rx = ux.includes(Hx);
      if (!(Hx in (Kx ? IDBIndex : IDBObjectStore).prototype) || !rx && !Gx.includes(Hx)) return;
      const vx = async function(xx) {
        const Ex = this.transaction(xx, rx ? "readwrite" : "readonly");
        let vx = Ex.store;
        for (var Bx = arguments.length, ox = new Array(Bx > 1 ? Bx - 1 : 0), fx = 1; fx < Bx; fx++) ox[fx - 1] = arguments[fx];
        return Kx && (vx = vx.index(ox.shift())), (await Promise.all([vx[Hx](...ox), rx && Ex.done]))[0]
      };
      return ax.set(Ex, vx), vx
    }
    Zx = (xx => ({
      ...xx,
      get: (Ex, Hx, Kx) => Rx(Ex, Hx) || xx.get(Ex, Hx, Kx),
      has: (Ex, Hx) => !!Rx(Ex, Hx) || xx.has(Ex, Hx)
    }))(Zx);
    const tx = "@firebase/installations",
      Ax = "0.6.4",
      bx = 1e4,
      Qx = `w:${Ax}`,
      nx = "FIS_v2",
      wx = 36e5,
      Dx = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Fx = new vx.f("installations", "Installations", Dx);

    function Xx(xx) {
      return xx instanceof vx.j && xx.code.includes("request-failed")
    }

    function qx(xx) {
      let {
        projectId: Ex
      } = xx;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Ex}/installations`
    }

    function gx(xx) {
      return {
        token: xx.token,
        requestStatus: 2,
        expiresIn: (Ex = xx.expiresIn, Number(Ex.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Ex
    }
    async function Vx(xx, Ex) {
      const Hx = (await Ex.json()).error;
      return Fx.create("request-failed", {
        requestName: xx,
        serverCode: Hx.code,
        serverMessage: Hx.message,
        serverStatus: Hx.status
      })
    }

    function Ix(xx) {
      let {
        apiKey: Ex
      } = xx;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Ex
      })
    }

    function lx(xx, Ex) {
      let {
        refreshToken: Hx
      } = Ex;
      const Kx = Ix(xx);
      return Kx.append("Authorization", function(xx) {
        return `${nx} ${xx}`
      }(Hx)), Kx
    }
    async function yx(xx) {
      const Ex = await xx();
      return Ex.status >= 500 && Ex.status < 600 ? xx() : Ex
    }

    function Ux(xx) {
      return new Promise((Ex => {
        setTimeout(Ex, xx)
      }))
    }
    const kx = /^[cdef][\w-]{21}$/;

    function Mx() {
      try {
        const xx = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(xx), xx[0] = 112 + xx[0] % 16;
        const Ex = function(xx) {
          const Ex = (Hx = xx, btoa(String.fromCharCode(...Hx)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Hx;
          return Ex.substr(0, 22)
        }(xx);
        return kx.test(Ex) ? Ex : ""
      } catch (xx) {
        return ""
      }
    }

    function Jx(xx) {
      return `${xx.appName}!${xx.appId}`
    }
    const ex = new Map;

    function mx(xx, Ex) {
      const Hx = Jx(xx);
      Lx(Hx, Ex),
        function(xx, Ex) {
          const Hx = Wx();
          Hx && Hx.postMessage({
            key: xx,
            fid: Ex
          });
          ix()
        }(Hx, Ex)
    }

    function Lx(xx, Ex) {
      const Hx = ex.get(xx);
      if (Hx)
        for (const Kx of Hx) Kx(Ex)
    }
    let Ox = null;

    function Wx() {
      return !Ox && "BroadcastChannel" in self && (Ox = new BroadcastChannel("[Firebase] FID Change"), Ox.onmessage = xx => {
        Lx(xx.data.key, xx.data.fid)
      }), Ox
    }

    function ix() {
      0 === ex.size && Ox && (Ox.close(), Ox = null)
    }
    const zx = "firebase-installations-store";
    let Nx = null;

    function Cx() {
      return Nx || (Nx = function(xx, Ex) {
        let {
          blocked: Hx,
          upgrade: Kx,
          blocking: rx,
          terminated: vx
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Bx = indexedDB.open(xx, Ex),
          ox = Sx(Bx);
        return Kx && Bx.addEventListener("upgradeneeded", (xx => {
          Kx(Sx(Bx.result), xx.oldVersion, xx.newVersion, Sx(Bx.transaction))
        })), Hx && Bx.addEventListener("blocked", (() => Hx())), ox.then((xx => {
          vx && xx.addEventListener("close", (() => vx())), rx && xx.addEventListener("versionchange", (() => rx()))
        })).catch((() => {})), ox
      }("firebase-installations-database", 1, {
        upgrade: (xx, Ex) => {
          if (0 === Ex) xx.createObjectStore(zx)
        }
      })), Nx
    }
    async function sx(xx, Ex) {
      const Hx = Jx(xx),
        Kx = (await Cx()).transaction(zx, "readwrite"),
        rx = Kx.objectStore(zx),
        vx = await rx.get(Hx);
      return await rx.put(Ex, Hx), await Kx.done, vx && vx.fid === Ex.fid || mx(xx, Ex.fid), Ex
    }
    async function xE(xx) {
      const Ex = Jx(xx),
        Hx = (await Cx()).transaction(zx, "readwrite");
      await Hx.objectStore(zx).delete(Ex), await Hx.done
    }
    async function EE(xx, Ex) {
      const Hx = Jx(xx),
        Kx = (await Cx()).transaction(zx, "readwrite"),
        rx = Kx.objectStore(zx),
        vx = await rx.get(Hx),
        Bx = Ex(vx);
      return void 0 === Bx ? await rx.delete(Hx) : await rx.put(Bx, Hx), await Kx.done, !Bx || vx && vx.fid === Bx.fid || mx(xx, Bx.fid), Bx
    }
    async function HE(xx) {
      let Ex;
      const Hx = await EE(xx.appConfig, (Hx => {
        const Kx = function(xx) {
            const Ex = xx || {
              fid: Mx(),
              registrationStatus: 0
            };
            return vE(Ex)
          }(Hx),
          rx = function(xx, Ex) {
            if (0 === Ex.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Ex,
                  registrationPromise: Promise.reject(Fx.create("app-offline"))
                }
              }
              const Hx = {
                  fid: Ex.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Kx = async function(xx, Ex) {
                  try {
                    const Hx = await async function(xx, Ex) {
                      let {
                        appConfig: Hx,
                        heartbeatServiceProvider: Kx
                      } = xx, {
                        fid: rx
                      } = Ex;
                      const vx = qx(Hx),
                        Bx = Ix(Hx),
                        ox = Kx.getImmediate({
                          optional: !0
                        });
                      if (ox) {
                        const xx = await ox.getHeartbeatsHeader();
                        xx && Bx.append("x-firebase-client", xx)
                      }
                      const fx = {
                          fid: rx,
                          authVersion: nx,
                          appId: Hx.appId,
                          sdkVersion: Qx
                        },
                        cx = {
                          method: "POST",
                          headers: Bx,
                          body: JSON.stringify(fx)
                        },
                        Tx = await yx((() => fetch(vx, cx)));
                      if (Tx.ok) {
                        const xx = await Tx.json();
                        return {
                          fid: xx.fid || rx,
                          registrationStatus: 2,
                          refreshToken: xx.refreshToken,
                          authToken: gx(xx.authToken)
                        }
                      }
                      throw await Vx("Create Installation", Tx)
                    }(xx, Ex);
                    return sx(xx.appConfig, Hx)
                  } catch (Hx) {
                    throw Xx(Hx) && 409 === Hx.customData.serverCode ? await xE(xx.appConfig) : await sx(xx.appConfig, {
                      fid: Ex.fid,
                      registrationStatus: 0
                    }), Hx
                  }
                }(xx, Hx);
              return {
                installationEntry: Hx,
                registrationPromise: Kx
              }
            }
            return 1 === Ex.registrationStatus ? {
              installationEntry: Ex,
              registrationPromise: KE(xx)
            } : {
              installationEntry: Ex
            }
          }(xx, Kx);
        return Ex = rx.registrationPromise, rx.installationEntry
      }));
      return "" === Hx.fid ? {
        installationEntry: await Ex
      } : {
        installationEntry: Hx,
        registrationPromise: Ex
      }
    }
    async function KE(xx) {
      let Ex = await rE(xx.appConfig);
      for (; 1 === Ex.registrationStatus;) await Ux(100), Ex = await rE(xx.appConfig);
      if (0 === Ex.registrationStatus) {
        const {
          installationEntry: Ex,
          registrationPromise: Hx
        } = await HE(xx);
        return Hx || Ex
      }
      return Ex
    }

    function rE(xx) {
      return EE(xx, (xx => {
        if (!xx) throw Fx.create("installation-not-found");
        return vE(xx)
      }))
    }

    function vE(xx) {
      return 1 === (Ex = xx).registrationStatus && Ex.registrationTime + bx < Date.now() ? {
        fid: xx.fid,
        registrationStatus: 0
      } : xx;
      var Ex
    }
    async function BE(xx, Ex) {
      let {
        appConfig: Hx,
        heartbeatServiceProvider: Kx
      } = xx;
      const rx = function(xx, Ex) {
          let {
            fid: Hx
          } = Ex;
          return `${qx(xx)}/${Hx}/authTokens:generate`
        }(Hx, Ex),
        vx = lx(Hx, Ex),
        Bx = Kx.getImmediate({
          optional: !0
        });
      if (Bx) {
        const xx = await Bx.getHeartbeatsHeader();
        xx && vx.append("x-firebase-client", xx)
      }
      const ox = {
          installation: {
            sdkVersion: Qx,
            appId: Hx.appId
          }
        },
        fx = {
          method: "POST",
          headers: vx,
          body: JSON.stringify(ox)
        },
        cx = await yx((() => fetch(rx, fx)));
      if (cx.ok) {
        return gx(await cx.json())
      }
      throw await Vx("Generate Auth Token", cx)
    }
    async function oE(xx) {
      let Ex, Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Kx = await EE(xx.appConfig, (Kx => {
        if (!cE(Kx)) throw Fx.create("not-registered");
        const rx = Kx.authToken;
        if (!Hx && function(xx) {
            return 2 === xx.requestStatus && ! function(xx) {
              const Ex = Date.now();
              return Ex < xx.creationTime || xx.creationTime + xx.expiresIn < Ex + wx
            }(xx)
          }(rx)) return Kx;
        if (1 === rx.requestStatus) return Ex = async function(xx, Ex) {
          let Hx = await fE(xx.appConfig);
          for (; 1 === Hx.authToken.requestStatus;) await Ux(100), Hx = await fE(xx.appConfig);
          const Kx = Hx.authToken;
          return 0 === Kx.requestStatus ? oE(xx, Ex) : Kx
        }(xx, Hx), Kx;
        {
          if (!navigator.onLine) throw Fx.create("app-offline");
          const Hx = function(xx) {
            const Ex = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, xx), {
              authToken: Ex
            })
          }(Kx);
          return Ex = async function(xx, Ex) {
            try {
              const Hx = await BE(xx, Ex),
                Kx = Object.assign(Object.assign({}, Ex), {
                  authToken: Hx
                });
              return await sx(xx.appConfig, Kx), Hx
            } catch (Hx) {
              if (!Xx(Hx) || 401 !== Hx.customData.serverCode && 404 !== Hx.customData.serverCode) {
                const Hx = Object.assign(Object.assign({}, Ex), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await sx(xx.appConfig, Hx)
              } else await xE(xx.appConfig);
              throw Hx
            }
          }(xx, Hx), Hx
        }
      }));
      return Ex ? await Ex : Kx.authToken
    }

    function fE(xx) {
      return EE(xx, (xx => {
        if (!cE(xx)) throw Fx.create("not-registered");
        const Ex = xx.authToken;
        return 1 === (Hx = Ex).requestStatus && Hx.requestTime + bx < Date.now() ? Object.assign(Object.assign({}, xx), {
          authToken: {
            requestStatus: 0
          }
        }) : xx;
        var Hx
      }))
    }

    function cE(xx) {
      return void 0 !== xx && 2 === xx.registrationStatus
    }
    async function TE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Hx = xx;
      await async function(xx) {
        const {
          registrationPromise: Ex
        } = await HE(xx);
        Ex && await Ex
      }(Hx);
      return (await oE(Hx, Ex)).token
    }

    function pE(xx) {
      return Fx.create("missing-app-config-values", {
        valueName: xx
      })
    }
    const hE = "installations",
      PE = xx => {
        const Ex = xx.getProvider("app").getImmediate(),
          Hx = function(xx) {
            if (!xx || !xx.options) throw pE("App Configuration");
            if (!xx.name) throw pE("App Name");
            const Ex = ["projectId", "apiKey", "appId"];
            for (const Hx of Ex)
              if (!xx.options[Hx]) throw pE(Hx);
            return {
              appName: xx.name,
              projectId: xx.options.projectId,
              apiKey: xx.options.apiKey,
              appId: xx.options.appId
            }
          }(Ex);
        return {
          app: Ex,
          appConfig: Hx,
          heartbeatServiceProvider: (0, Kx.A)(Ex, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      ZE = xx => {
        const Ex = xx.getProvider("app").getImmediate(),
          Hx = (0, Kx.A)(Ex, hE).getImmediate();
        return {
          getId: () => async function(xx) {
            const Ex = xx,
              {
                installationEntry: Hx,
                registrationPromise: Kx
              } = await HE(Ex);
            return Kx ? Kx.catch(console.error) : oE(Ex).catch(console.error), Hx.fid
          }(Hx),
          getToken: xx => TE(Hx, xx)
        }
      };
    (0, Kx.D)(new Bx.f(hE, PE, "PUBLIC")), (0, Kx.D)(new Bx.f("installations-internal", ZE, "PRIVATE")), (0, Kx.T)(tx, Ax), (0, Kx.T)(tx, Ax, "esm2017");
    const jE = "analytics",
      YE = "https://www.googletagmanager.com/gtag/js",
      SE = new rx.g("@firebase/analytics"),
      dE = {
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
      GE = new vx.f("analytics", "Analytics", dE);

    function uE(xx) {
      if (!xx.startsWith(YE)) {
        const Ex = GE.create("invalid-gtag-resource", {
          gtagURL: xx
        });
        return SE.warn(Ex.message), ""
      }
      return xx
    }

    function aE(xx) {
      return Promise.all(xx.map((xx => xx.catch((xx => xx)))))
    }

    function RE(xx, Ex) {
      const Hx = function(xx, Ex) {
          let Hx;
          return window.trustedTypes && (Hx = window.trustedTypes.createPolicy(xx, Ex)), Hx
        }("firebase-js-sdk-policy", {
          createScriptURL: uE
        }),
        Kx = document.createElement("script"),
        rx = `${YE}?l=${xx}&id=${Ex}`;
      Kx.src = Hx ? null === Hx || void 0 === Hx ? void 0 : Hx.createScriptURL(rx) : rx, Kx.async = !0, document.head.appendChild(Kx)
    }

    function tE(xx, Ex, Hx, Kx) {
      return async function(rx) {
        try {
          for (var vx = arguments.length, Bx = new Array(vx > 1 ? vx - 1 : 0), ox = 1; ox < vx; ox++) Bx[ox - 1] = arguments[ox];
          if ("event" === rx) {
            const [Kx, rx] = Bx;
            await async function(xx, Ex, Hx, Kx, rx) {
              try {
                let vx = [];
                if (rx && rx.send_to) {
                  let xx = rx.send_to;
                  Array.isArray(xx) || (xx = [xx]);
                  const Kx = await aE(Hx);
                  for (const Hx of xx) {
                    const xx = Kx.find((xx => xx.measurementId === Hx)),
                      rx = xx && Ex[xx.appId];
                    if (!rx) {
                      vx = [];
                      break
                    }
                    vx.push(rx)
                  }
                }
                0 === vx.length && (vx = Object.values(Ex)), await Promise.all(vx), xx("event", Kx, rx || {})
              } catch (vx) {
                SE.error(vx)
              }
            }(xx, Ex, Hx, Kx, rx)
          } else if ("config" === rx) {
            const [rx, vx] = Bx;
            await async function(xx, Ex, Hx, Kx, rx, vx) {
              const Bx = Kx[rx];
              try {
                if (Bx) await Ex[Bx];
                else {
                  const xx = (await aE(Hx)).find((xx => xx.measurementId === rx));
                  xx && await Ex[xx.appId]
                }
              } catch (ox) {
                SE.error(ox)
              }
              xx("config", rx, vx)
            }(xx, Ex, Hx, Kx, rx, vx)
          } else if ("consent" === rx) {
            const [Ex] = Bx;
            xx("consent", "update", Ex)
          } else if ("get" === rx) {
            const [Ex, Hx, Kx] = Bx;
            xx("get", Ex, Hx, Kx)
          } else if ("set" === rx) {
            const [Ex] = Bx;
            xx("set", Ex)
          } else xx(rx, ...Bx)
        } catch (fx) {
          SE.error(fx)
        }
      }
    }
    const AE = new class {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = xx, this.intervalMillis = Ex
      }
      getThrottleMetadata(xx) {
        return this.throttleMetadata[xx]
      }
      setThrottleMetadata(xx, Ex) {
        this.throttleMetadata[xx] = Ex
      }
      deleteThrottleMetadata(xx) {
        delete this.throttleMetadata[xx]
      }
    };

    function bE(xx) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": xx
      })
    }
    async function QE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AE,
        Hx = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Kx,
        apiKey: rx,
        measurementId: vx
      } = xx.options;
      if (!Kx) throw GE.create("no-app-id");
      if (!rx) {
        if (vx) return {
          measurementId: vx,
          appId: Kx
        };
        throw GE.create("no-api-key")
      }
      const Bx = Ex.getThrottleMetadata(Kx) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        ox = new wE;
      return setTimeout((async () => {
        ox.abort()
      }), void 0 !== Hx ? Hx : 6e4), nE({
        appId: Kx,
        apiKey: rx,
        measurementId: vx
      }, Bx, ox, Ex)
    }
    async function nE(xx, Ex, Hx) {
      let {
        throttleEndTimeMillis: Kx,
        backoffCount: rx
      } = Ex, Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : AE;
      var ox;
      const {
        appId: fx,
        measurementId: cx
      } = xx;
      try {
        await
        function(xx, Ex) {
          return new Promise(((Hx, Kx) => {
            const rx = Math.max(Ex - Date.now(), 0),
              vx = setTimeout(Hx, rx);
            xx.addEventListener((() => {
              clearTimeout(vx), Kx(GE.create("fetch-throttle", {
                throttleEndTimeMillis: Ex
              }))
            }))
          }))
        }(Hx, Kx)
      } catch (Tx) {
        if (cx) return SE.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${cx} provided in the "measurementId" field in the local Firebase config. [${null===Tx||void 0===Tx?void 0:Tx.message}]`), {
          appId: fx,
          measurementId: cx
        };
        throw Tx
      }
      try {
        const Ex = await async function(xx) {
          var Ex;
          const {
            appId: Hx,
            apiKey: Kx
          } = xx, rx = {
            method: "GET",
            headers: bE(Kx)
          }, vx = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Hx), Bx = await fetch(vx, rx);
          if (200 !== Bx.status && 304 !== Bx.status) {
            let xx = "";
            try {
              const Hx = await Bx.json();
              (null === (Ex = Hx.error) || void 0 === Ex ? void 0 : Ex.message) && (xx = Hx.error.message)
            } catch (ox) {}
            throw GE.create("config-fetch-failed", {
              httpStatus: Bx.status,
              responseMessage: xx
            })
          }
          return Bx.json()
        }(xx);
        return Bx.deleteThrottleMetadata(fx), Ex
      } catch (Tx) {
        const Ex = Tx;
        if (! function(xx) {
            if (!(xx instanceof vx.j) || !xx.customData) return !1;
            const Ex = Number(xx.customData.httpStatus);
            return 429 === Ex || 500 === Ex || 503 === Ex || 504 === Ex
          }(Ex)) {
          if (Bx.deleteThrottleMetadata(fx), cx) return SE.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${cx} provided in the "measurementId" field in the local Firebase config. [${null===Ex||void 0===Ex?void 0:Ex.message}]`), {
            appId: fx,
            measurementId: cx
          };
          throw Tx
        }
        const Kx = 503 === Number(null === (ox = null === Ex || void 0 === Ex ? void 0 : Ex.customData) || void 0 === ox ? void 0 : ox.httpStatus) ? (0, vx.t)(rx, Bx.intervalMillis, 30) : (0, vx.t)(rx, Bx.intervalMillis),
          px = {
            throttleEndTimeMillis: Date.now() + Kx,
            backoffCount: rx + 1
          };
        return Bx.setThrottleMetadata(fx, px), SE.debug(`Calling attemptFetch again in ${Kx} millis`), nE(xx, px, Hx, Bx)
      }
    }
    class wE {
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
    let DE, FE;

    function XE(xx) {
      FE = xx
    }

    function qE(xx) {
      DE = xx
    }
    async function gE(xx, Ex, Hx, Kx, rx, Bx, ox) {
      var fx;
      const cx = QE(xx);
      cx.then((Ex => {
        Hx[Ex.measurementId] = Ex.appId, xx.options.measurementId && Ex.measurementId !== xx.options.measurementId && SE.warn(`The measurement ID in the local Firebase config (${xx.options.measurementId}) does not match the measurement ID fetched from the server (${Ex.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((xx => SE.error(xx))), Ex.push(cx);
      const Tx = async function() {
        if (!(0, vx.W)()) return SE.warn(GE.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, vx.hb)()
        } catch (xx) {
          return SE.warn(GE.create("indexeddb-unavailable", {
            errorInfo: null === xx || void 0 === xx ? void 0 : xx.toString()
          }).message), !1
        }
        return !0
      }().then((xx => xx ? Kx.getId() : void 0)), [px, hx] = await Promise.all([cx, Tx]);
      (function(xx) {
        const Ex = window.document.getElementsByTagName("script");
        for (const Hx of Object.values(Ex))
          if (Hx.src && Hx.src.includes(YE) && Hx.src.includes(xx)) return Hx;
        return null
      })(Bx) || RE(Bx, px.measurementId), FE && (rx("consent", "default", FE), XE(void 0)), rx("js", new Date);
      const Px = null !== (fx = null === ox || void 0 === ox ? void 0 : ox.config) && void 0 !== fx ? fx : {};
      return Px.origin = "firebase", Px.update = !0, null != hx && (Px.firebase_id = hx), rx("config", px.measurementId, Px), DE && (rx("set", DE), qE(void 0)), px.measurementId
    }
    class VE {
      constructor(xx) {
        this.app = xx
      }
      _delete() {
        return delete IE[this.app.options.appId], Promise.resolve()
      }
    }
    let IE = {},
      lE = [];
    const yE = {};
    let UE, kE, ME = "dataLayer",
      JE = "gtag",
      eE = !1;

    function mE(xx) {
      if (eE) throw GE.create("already-initialized");
      xx.dataLayerName && (ME = xx.dataLayerName), xx.gtagName && (JE = xx.gtagName)
    }

    function LE(xx, Ex, Hx) {
      ! function() {
        const xx = [];
        if ((0, vx.O)() && xx.push("This is a browser extension environment."), (0, vx.m)() || xx.push("Cookies are not available."), xx.length > 0) {
          const Ex = xx.map(((xx, Ex) => `(${Ex+1}) ${xx}`)).join(" "),
            Hx = GE.create("invalid-analytics-context", {
              errorInfo: Ex
            });
          SE.warn(Hx.message)
        }
      }();
      const Kx = xx.options.appId;
      if (!Kx) throw GE.create("no-app-id");
      if (!xx.options.apiKey) {
        if (!xx.options.measurementId) throw GE.create("no-api-key");
        SE.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${xx.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != IE[Kx]) throw GE.create("already-exists", {
        id: Kx
      });
      if (!eE) {
        ! function(xx) {
          let Ex = [];
          Array.isArray(window[xx]) ? Ex = window[xx] : window[xx] = Ex
        }(ME);
        const {
          wrappedGtag: xx,
          gtagCore: Ex
        } = function(xx, Ex, Hx, Kx, rx) {
          let vx = function() {
            for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
            window[Kx].push(arguments)
          };
          return window[rx] && "function" === typeof window[rx] && (vx = window[rx]), window[rx] = tE(vx, xx, Ex, Hx), {
            gtagCore: vx,
            wrappedGtag: window[rx]
          }
        }(IE, lE, yE, ME, JE);
        kE = xx, UE = Ex, eE = !0
      }
      IE[Kx] = gE(xx, lE, yE, Ex, UE, ME, Hx);
      return new VE(xx)
    }

    function OE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Kx.M)();
      xx = (0, vx.J)(xx);
      const Ex = (0, Kx.A)(xx, jE);
      return Ex.isInitialized() ? Ex.getImmediate() : WE(xx)
    }

    function WE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Hx = (0, Kx.A)(xx, jE);
      if (Hx.isInitialized()) {
        const xx = Hx.getImmediate();
        if ((0, vx.y)(Ex, Hx.getOptions())) return xx;
        throw GE.create("already-initialized")
      }
      return Hx.initialize({
        options: Ex
      })
    }
    async function iE() {
      if ((0, vx.O)()) return !1;
      if (!(0, vx.m)()) return !1;
      if (!(0, vx.W)()) return !1;
      try {
        return await (0, vx.hb)()
      } catch (xx) {
        return !1
      }
    }

    function zE(xx, Ex, Hx) {
      xx = (0, vx.J)(xx), async function(xx, Ex, Hx, Kx) {
        if (Kx && Kx.global) return xx("set", {
          screen_name: Hx
        }), Promise.resolve();
        xx("config", await Ex, {
          update: !0,
          screen_name: Hx
        })
      }(kE, IE[xx.app.options.appId], Ex, Hx).catch((xx => SE.error(xx)))
    }
    async function NE(xx) {
      return xx = (0, vx.J)(xx), async function(xx, Ex) {
        const Hx = await Ex;
        return new Promise(((Ex, Kx) => {
          xx("get", Hx, "client_id", (xx => {
            xx || Kx(GE.create("no-client-id")), Ex(xx)
          }))
        }))
      }(kE, IE[xx.app.options.appId])
    }

    function CE(xx, Ex, Hx) {
      xx = (0, vx.J)(xx), async function(xx, Ex, Hx, Kx) {
        if (Kx && Kx.global) return xx("set", {
          user_id: Hx
        }), Promise.resolve();
        xx("config", await Ex, {
          update: !0,
          user_id: Hx
        })
      }(kE, IE[xx.app.options.appId], Ex, Hx).catch((xx => SE.error(xx)))
    }

    function sE(xx, Ex, Hx) {
      xx = (0, vx.J)(xx), async function(xx, Ex, Hx, Kx) {
        if (Kx && Kx.global) {
          const Ex = {};
          for (const xx of Object.keys(Hx)) Ex[`user_properties.${xx}`] = Hx[xx];
          return xx("set", Ex), Promise.resolve()
        }
        xx("config", await Ex, {
          update: !0,
          user_properties: Hx
        })
      }(kE, IE[xx.app.options.appId], Ex, Hx).catch((xx => SE.error(xx)))
    }

    function xH(xx, Ex) {
      xx = (0, vx.J)(xx), async function(xx, Ex) {
        const Hx = await xx;
        window[`ga-disable-${Hx}`] = !Ex
      }(IE[xx.app.options.appId], Ex).catch((xx => SE.error(xx)))
    }

    function EH(xx) {
      kE ? kE("set", xx) : qE(xx)
    }

    function HH(xx, Ex, Hx, Kx) {
      xx = (0, vx.J)(xx), async function(xx, Ex, Hx, Kx, rx) {
        if (rx && rx.global) xx("event", Hx, Kx);
        else {
          const rx = await Ex;
          xx("event", Hx, Object.assign(Object.assign({}, Kx), {
            send_to: rx
          }))
        }
      }(kE, IE[xx.app.options.appId], Ex, Hx, Kx).catch((xx => SE.error(xx)))
    }

    function KH(xx) {
      kE ? kE("consent", "update", xx) : XE(xx)
    }
    const rH = "@firebase/analytics",
      vH = "0.10.0";
    (0, Kx.D)(new Bx.f(jE, ((xx, Ex) => {
      let {
        options: Hx
      } = Ex;
      return LE(xx.getProvider("app").getImmediate(), xx.getProvider("installations-internal").getImmediate(), Hx)
    }), "PUBLIC")), (0, Kx.D)(new Bx.f("analytics-internal", (function(xx) {
      try {
        const Ex = xx.getProvider(jE).getImmediate();
        return {
          logEvent: (xx, Hx, Kx) => HH(Ex, xx, Hx, Kx)
        }
      } catch (Ex) {
        throw GE.create("interop-component-reg-failed", {
          reason: Ex
        })
      }
    }), "PRIVATE")), (0, Kx.T)(rH, vH), (0, Kx.T)(rH, vH, "esm2017")
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);