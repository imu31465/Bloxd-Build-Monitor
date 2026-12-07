/*! For license information please see 0b7cto.338.40bc40e2.chunk.js.LICENSE.txt */
export const id = 338;
export const ids = [338];
export const modules = {
  44616: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      getAnalytics: () => rp,
      getGoogleAnalyticsClientId: () => Rp,
      initializeAnalytics: () => mp,
      isSupported: () => Ep,
      logEvent: () => Zg,
      setAnalyticsCollectionEnabled: () => pg,
      setConsent: () => Pg,
      setCurrentScreen: () => jp,
      setDefaultEventParameters: () => gg,
      setUserId: () => Ap,
      setUserProperties: () => xg,
      settings: () => Sp
    });
    var Zx = gx(44601),
      Px = gx(44614),
      Ux = gx(44612),
      bx = gx(44603);
    let Fx, fx;
    const zx = new WeakMap,
      kx = new WeakMap,
      sx = new WeakMap,
      ax = new WeakMap,
      wx = new WeakMap;
    let Nx = {
      get(xx, px, gx) {
        if (xx instanceof IDBTransaction) {
          if ("done" === px) return kx.get(xx);
          if ("objectStoreNames" === px) return xx.objectStoreNames || sx.get(xx);
          if ("store" === px) return gx.objectStoreNames[1] ? void 0 : gx.objectStore(gx.objectStoreNames[0])
        }
        return cx(xx[px])
      },
      set: (xx, px, gx) => (xx[px] = gx, !0),
      has: (xx, px) => xx instanceof IDBTransaction && ("done" === px || "store" === px) || px in xx
    };

    function lx(xx) {
      return xx !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (fx || (fx = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(xx) ? function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        return xx.apply(vx(this), gx), cx(zx.get(this))
      } : function() {
        for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
        return cx(xx.apply(vx(this), gx))
      } : function(px) {
        for (var gx = arguments.length, Zx = new Array(gx > 1 ? gx - 1 : 0), Px = 1; Px < gx; Px++) Zx[Px - 1] = arguments[Px];
        const Ux = xx.call(vx(this), px, ...Zx);
        return sx.set(Ux, px.sort ? px.sort() : [px]), cx(Ux)
      }
    }

    function Ix(xx) {
      return "function" === typeof xx ? lx(xx) : (xx instanceof IDBTransaction && function(xx) {
        if (kx.has(xx)) return;
        const px = new Promise(((px, gx) => {
          const Zx = () => {
              xx.removeEventListener("complete", Px), xx.removeEventListener("error", Ux), xx.removeEventListener("abort", Ux)
            },
            Px = () => {
              px(), Zx()
            },
            Ux = () => {
              gx(xx.error || new DOMException("AbortError", "AbortError")), Zx()
            };
          xx.addEventListener("complete", Px), xx.addEventListener("error", Ux), xx.addEventListener("abort", Ux)
        }));
        kx.set(xx, px)
      }(xx), px = xx, (Fx || (Fx = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((xx => px instanceof xx)) ? new Proxy(xx, Nx) : xx);
      var px
    }

    function cx(xx) {
      if (xx instanceof IDBRequest) return function(xx) {
        const px = new Promise(((px, gx) => {
          const Zx = () => {
              xx.removeEventListener("success", Px), xx.removeEventListener("error", Ux)
            },
            Px = () => {
              px(cx(xx.result)), Zx()
            },
            Ux = () => {
              gx(xx.error), Zx()
            };
          xx.addEventListener("success", Px), xx.addEventListener("error", Ux)
        }));
        return px.then((px => {
          px instanceof IDBCursor && zx.set(px, xx)
        })).catch((() => {})), wx.set(px, xx), px
      }(xx);
      if (ax.has(xx)) return ax.get(xx);
      const px = Ix(xx);
      return px !== xx && (ax.set(xx, px), wx.set(px, xx)), px
    }
    const vx = xx => wx.get(xx);
    const dx = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Yx = ["put", "add", "delete", "clear"],
      qx = new Map;

    function hx(xx, px) {
      if (!(xx instanceof IDBDatabase) || px in xx || "string" !== typeof px) return;
      if (qx.get(px)) return qx.get(px);
      const gx = px.replace(/FromIndex$/, ""),
        Zx = px !== gx,
        Px = Yx.includes(gx);
      if (!(gx in (Zx ? IDBIndex : IDBObjectStore).prototype) || !Px && !dx.includes(gx)) return;
      const Ux = async function(xx) {
        const px = this.transaction(xx, Px ? "readwrite" : "readonly");
        let Ux = px.store;
        for (var bx = arguments.length, Fx = new Array(bx > 1 ? bx - 1 : 0), fx = 1; fx < bx; fx++) Fx[fx - 1] = arguments[fx];
        return Zx && (Ux = Ux.index(Fx.shift())), (await Promise.all([Ux[gx](...Fx), Px && px.done]))[0]
      };
      return qx.set(px, Ux), Ux
    }
    Nx = (xx => ({
      ...xx,
      get: (px, gx, Zx) => hx(px, gx) || xx.get(px, gx, Zx),
      has: (px, gx) => !!hx(px, gx) || xx.has(px, gx)
    }))(Nx);
    const nx = "@firebase/installations",
      ox = "0.6.4",
      Lx = 1e4,
      Tx = `w:${ox}`,
      Cx = "FIS_v2",
      Hx = 36e5,
      Bx = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      ex = new Ux.e("installations", "Installations", Bx);

    function Xx(xx) {
      return xx instanceof Ux.f && xx.code.includes("request-failed")
    }

    function yx(xx) {
      let {
        projectId: px
      } = xx;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${px}/installations`
    }

    function Dx(xx) {
      return {
        token: xx.token,
        requestStatus: 2,
        expiresIn: (px = xx.expiresIn, Number(px.replace("s", "000"))),
        creationTime: Date.now()
      };
      var px
    }
    async function Jx(xx, px) {
      const gx = (await px.json()).error;
      return ex.create("request-failed", {
        requestName: xx,
        serverCode: gx.code,
        serverMessage: gx.message,
        serverStatus: gx.status
      })
    }

    function Qx(xx) {
      let {
        apiKey: px
      } = xx;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": px
      })
    }

    function Kx(xx, px) {
      let {
        refreshToken: gx
      } = px;
      const Zx = Qx(xx);
      return Zx.append("Authorization", function(xx) {
        return `${Cx} ${xx}`
      }(gx)), Zx
    }
    async function Wx(xx) {
      const px = await xx();
      return px.status >= 500 && px.status < 600 ? xx() : px
    }

    function tx(xx) {
      return new Promise((px => {
        setTimeout(px, xx)
      }))
    }
    const Ox = /^[cdef][\w-]{21}$/;

    function Vx() {
      try {
        const xx = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(xx), xx[0] = 112 + xx[0] % 16;
        const px = function(xx) {
          const px = (gx = xx, btoa(String.fromCharCode(...gx)).replace(/\+/g, "-").replace(/\//g, "_"));
          var gx;
          return px.substr(0, 22)
        }(xx);
        return Ox.test(px) ? px : ""
      } catch (xx) {
        return ""
      }
    }

    function Mx(xx) {
      return `${xx.appName}!${xx.appId}`
    }
    const Gx = new Map;

    function Sx(xx, px) {
      const gx = Mx(xx);
      ux(gx, px),
        function(xx, px) {
          const gx = rx();
          gx && gx.postMessage({
            key: xx,
            fid: px
          });
          mx()
        }(gx, px)
    }

    function ux(xx, px) {
      const gx = Gx.get(xx);
      if (gx)
        for (const Zx of gx) Zx(px)
    }
    let ix = null;

    function rx() {
      return !ix && "BroadcastChannel" in self && (ix = new BroadcastChannel("[Firebase] FID Change"), ix.onmessage = xx => {
        ux(xx.data.key, xx.data.fid)
      }), ix
    }

    function mx() {
      0 === Gx.size && ix && (ix.close(), ix = null)
    }
    const Ex = "firebase-installations-store";
    let jx = null;

    function Rx() {
      return jx || (jx = function(xx, px) {
        let {
          blocked: gx,
          upgrade: Zx,
          blocking: Px,
          terminated: Ux
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const bx = indexedDB.open(xx, px),
          Fx = cx(bx);
        return Zx && bx.addEventListener("upgradeneeded", (xx => {
          Zx(cx(bx.result), xx.oldVersion, xx.newVersion, cx(bx.transaction))
        })), gx && bx.addEventListener("blocked", (() => gx())), Fx.then((xx => {
          Ux && xx.addEventListener("close", (() => Ux())), Px && xx.addEventListener("versionchange", (() => Px()))
        })).catch((() => {})), Fx
      }("firebase-installations-database", 1, {
        upgrade: (xx, px) => {
          if (0 === px) xx.createObjectStore(Ex)
        }
      })), jx
    }
    async function Ax(xx, px) {
      const gx = Mx(xx),
        Zx = (await Rx()).transaction(Ex, "readwrite"),
        Px = Zx.objectStore(Ex),
        Ux = await Px.get(gx);
      return await Px.put(px, gx), await Zx.done, Ux && Ux.fid === px.fid || Sx(xx, px.fid), px
    }
    async function xp(xx) {
      const px = Mx(xx),
        gx = (await Rx()).transaction(Ex, "readwrite");
      await gx.objectStore(Ex).delete(px), await gx.done
    }
    async function pp(xx, px) {
      const gx = Mx(xx),
        Zx = (await Rx()).transaction(Ex, "readwrite"),
        Px = Zx.objectStore(Ex),
        Ux = await Px.get(gx),
        bx = px(Ux);
      return void 0 === bx ? await Px.delete(gx) : await Px.put(bx, gx), await Zx.done, !bx || Ux && Ux.fid === bx.fid || Sx(xx, bx.fid), bx
    }
    async function gp(xx) {
      let px;
      const gx = await pp(xx.appConfig, (gx => {
        const Zx = function(xx) {
            const px = xx || {
              fid: Vx(),
              registrationStatus: 0
            };
            return Up(px)
          }(gx),
          Px = function(xx, px) {
            if (0 === px.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: px,
                  registrationPromise: Promise.reject(ex.create("app-offline"))
                }
              }
              const gx = {
                  fid: px.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Zx = async function(xx, px) {
                  try {
                    const gx = await async function(xx, px) {
                      let {
                        appConfig: gx,
                        heartbeatServiceProvider: Zx
                      } = xx, {
                        fid: Px
                      } = px;
                      const Ux = yx(gx),
                        bx = Qx(gx),
                        Fx = Zx.getImmediate({
                          optional: !0
                        });
                      if (Fx) {
                        const xx = await Fx.getHeartbeatsHeader();
                        xx && bx.append("x-firebase-client", xx)
                      }
                      const fx = {
                          fid: Px,
                          authVersion: Cx,
                          appId: gx.appId,
                          sdkVersion: Tx
                        },
                        zx = {
                          method: "POST",
                          headers: bx,
                          body: JSON.stringify(fx)
                        },
                        kx = await Wx((() => fetch(Ux, zx)));
                      if (kx.ok) {
                        const xx = await kx.json();
                        return {
                          fid: xx.fid || Px,
                          registrationStatus: 2,
                          refreshToken: xx.refreshToken,
                          authToken: Dx(xx.authToken)
                        }
                      }
                      throw await Jx("Create Installation", kx)
                    }(xx, px);
                    return Ax(xx.appConfig, gx)
                  } catch (gx) {
                    throw Xx(gx) && 409 === gx.customData.serverCode ? await xp(xx.appConfig) : await Ax(xx.appConfig, {
                      fid: px.fid,
                      registrationStatus: 0
                    }), gx
                  }
                }(xx, gx);
              return {
                installationEntry: gx,
                registrationPromise: Zx
              }
            }
            return 1 === px.registrationStatus ? {
              installationEntry: px,
              registrationPromise: Zp(xx)
            } : {
              installationEntry: px
            }
          }(xx, Zx);
        return px = Px.registrationPromise, Px.installationEntry
      }));
      return "" === gx.fid ? {
        installationEntry: await px
      } : {
        installationEntry: gx,
        registrationPromise: px
      }
    }
    async function Zp(xx) {
      let px = await Pp(xx.appConfig);
      for (; 1 === px.registrationStatus;) await tx(100), px = await Pp(xx.appConfig);
      if (0 === px.registrationStatus) {
        const {
          installationEntry: px,
          registrationPromise: gx
        } = await gp(xx);
        return gx || px
      }
      return px
    }

    function Pp(xx) {
      return pp(xx, (xx => {
        if (!xx) throw ex.create("installation-not-found");
        return Up(xx)
      }))
    }

    function Up(xx) {
      return 1 === (px = xx).registrationStatus && px.registrationTime + Lx < Date.now() ? {
        fid: xx.fid,
        registrationStatus: 0
      } : xx;
      var px
    }
    async function bp(xx, px) {
      let {
        appConfig: gx,
        heartbeatServiceProvider: Zx
      } = xx;
      const Px = function(xx, px) {
          let {
            fid: gx
          } = px;
          return `${yx(xx)}/${gx}/authTokens:generate`
        }(gx, px),
        Ux = Kx(gx, px),
        bx = Zx.getImmediate({
          optional: !0
        });
      if (bx) {
        const xx = await bx.getHeartbeatsHeader();
        xx && Ux.append("x-firebase-client", xx)
      }
      const Fx = {
          installation: {
            sdkVersion: Tx,
            appId: gx.appId
          }
        },
        fx = {
          method: "POST",
          headers: Ux,
          body: JSON.stringify(Fx)
        },
        zx = await Wx((() => fetch(Px, fx)));
      if (zx.ok) {
        return Dx(await zx.json())
      }
      throw await Jx("Generate Auth Token", zx)
    }
    async function Fp(xx) {
      let px, gx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Zx = await pp(xx.appConfig, (Zx => {
        if (!zp(Zx)) throw ex.create("not-registered");
        const Px = Zx.authToken;
        if (!gx && function(xx) {
            return 2 === xx.requestStatus && ! function(xx) {
              const px = Date.now();
              return px < xx.creationTime || xx.creationTime + xx.expiresIn < px + Hx
            }(xx)
          }(Px)) return Zx;
        if (1 === Px.requestStatus) return px = async function(xx, px) {
          let gx = await fp(xx.appConfig);
          for (; 1 === gx.authToken.requestStatus;) await tx(100), gx = await fp(xx.appConfig);
          const Zx = gx.authToken;
          return 0 === Zx.requestStatus ? Fp(xx, px) : Zx
        }(xx, gx), Zx;
        {
          if (!navigator.onLine) throw ex.create("app-offline");
          const gx = function(xx) {
            const px = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, xx), {
              authToken: px
            })
          }(Zx);
          return px = async function(xx, px) {
            try {
              const gx = await bp(xx, px),
                Zx = Object.assign(Object.assign({}, px), {
                  authToken: gx
                });
              return await Ax(xx.appConfig, Zx), gx
            } catch (gx) {
              if (!Xx(gx) || 401 !== gx.customData.serverCode && 404 !== gx.customData.serverCode) {
                const gx = Object.assign(Object.assign({}, px), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await Ax(xx.appConfig, gx)
              } else await xp(xx.appConfig);
              throw gx
            }
          }(xx, gx), gx
        }
      }));
      return px ? await px : Zx.authToken
    }

    function fp(xx) {
      return pp(xx, (xx => {
        if (!zp(xx)) throw ex.create("not-registered");
        const px = xx.authToken;
        return 1 === (gx = px).requestStatus && gx.requestTime + Lx < Date.now() ? Object.assign(Object.assign({}, xx), {
          authToken: {
            requestStatus: 0
          }
        }) : xx;
        var gx
      }))
    }

    function zp(xx) {
      return void 0 !== xx && 2 === xx.registrationStatus
    }
    async function kp(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const gx = xx;
      await async function(xx) {
        const {
          registrationPromise: px
        } = await gp(xx);
        px && await px
      }(gx);
      return (await Fp(gx, px)).token
    }

    function sp(xx) {
      return ex.create("missing-app-config-values", {
        valueName: xx
      })
    }
    const ap = "installations",
      wp = xx => {
        const px = xx.getProvider("app").getImmediate(),
          gx = function(xx) {
            if (!xx || !xx.options) throw sp("App Configuration");
            if (!xx.name) throw sp("App Name");
            const px = ["projectId", "apiKey", "appId"];
            for (const gx of px)
              if (!xx.options[gx]) throw sp(gx);
            return {
              appName: xx.name,
              projectId: xx.options.projectId,
              apiKey: xx.options.apiKey,
              appId: xx.options.appId
            }
          }(px);
        return {
          app: px,
          appConfig: gx,
          heartbeatServiceProvider: (0, Zx.u)(px, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Np = xx => {
        const px = xx.getProvider("app").getImmediate(),
          gx = (0, Zx.u)(px, ap).getImmediate();
        return {
          getId: () => async function(xx) {
            const px = xx,
              {
                installationEntry: gx,
                registrationPromise: Zx
              } = await gp(px);
            return Zx ? Zx.catch(console.error) : Fp(px).catch(console.error), gx.fid
          }(gx),
          getToken: xx => kp(gx, xx)
        }
      };
    (0, Zx.v)(new bx.e(ap, wp, "PUBLIC")), (0, Zx.v)(new bx.e("installations-internal", Np, "PRIVATE")), (0, Zx.O)(nx, ox), (0, Zx.O)(nx, ox, "esm2017");
    const lp = "analytics",
      Ip = "https://www.googletagmanager.com/gtag/js",
      cp = new Px.e("@firebase/analytics"),
      vp = {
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
      dp = new Ux.e("analytics", "Analytics", vp);

    function Yp(xx) {
      if (!xx.startsWith(Ip)) {
        const px = dp.create("invalid-gtag-resource", {
          gtagURL: xx
        });
        return cp.warn(px.message), ""
      }
      return xx
    }

    function qp(xx) {
      return Promise.all(xx.map((xx => xx.catch((xx => xx)))))
    }

    function hp(xx, px) {
      const gx = function(xx, px) {
          let gx;
          return window.trustedTypes && (gx = window.trustedTypes.createPolicy(xx, px)), gx
        }("firebase-js-sdk-policy", {
          createScriptURL: Yp
        }),
        Zx = document.createElement("script"),
        Px = `${Ip}?l=${xx}&id=${px}`;
      Zx.src = gx ? null === gx || void 0 === gx ? void 0 : gx.createScriptURL(Px) : Px, Zx.async = !0, document.head.appendChild(Zx)
    }

    function np(xx, px, gx, Zx) {
      return async function(Px) {
        try {
          for (var Ux = arguments.length, bx = new Array(Ux > 1 ? Ux - 1 : 0), Fx = 1; Fx < Ux; Fx++) bx[Fx - 1] = arguments[Fx];
          if ("event" === Px) {
            const [Zx, Px] = bx;
            await async function(xx, px, gx, Zx, Px) {
              try {
                let Ux = [];
                if (Px && Px.send_to) {
                  let xx = Px.send_to;
                  Array.isArray(xx) || (xx = [xx]);
                  const Zx = await qp(gx);
                  for (const gx of xx) {
                    const xx = Zx.find((xx => xx.measurementId === gx)),
                      Px = xx && px[xx.appId];
                    if (!Px) {
                      Ux = [];
                      break
                    }
                    Ux.push(Px)
                  }
                }
                0 === Ux.length && (Ux = Object.values(px)), await Promise.all(Ux), xx("event", Zx, Px || {})
              } catch (Ux) {
                cp.error(Ux)
              }
            }(xx, px, gx, Zx, Px)
          } else if ("config" === Px) {
            const [Px, Ux] = bx;
            await async function(xx, px, gx, Zx, Px, Ux) {
              const bx = Zx[Px];
              try {
                if (bx) await px[bx];
                else {
                  const xx = (await qp(gx)).find((xx => xx.measurementId === Px));
                  xx && await px[xx.appId]
                }
              } catch (Fx) {
                cp.error(Fx)
              }
              xx("config", Px, Ux)
            }(xx, px, gx, Zx, Px, Ux)
          } else if ("consent" === Px) {
            const [px] = bx;
            xx("consent", "update", px)
          } else if ("get" === Px) {
            const [px, gx, Zx] = bx;
            xx("get", px, gx, Zx)
          } else if ("set" === Px) {
            const [px] = bx;
            xx("set", px)
          } else xx(Px, ...bx)
        } catch (fx) {
          cp.error(fx)
        }
      }
    }
    const op = new class {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = xx, this.intervalMillis = px
      }
      getThrottleMetadata(xx) {
        return this.throttleMetadata[xx]
      }
      setThrottleMetadata(xx, px) {
        this.throttleMetadata[xx] = px
      }
      deleteThrottleMetadata(xx) {
        delete this.throttleMetadata[xx]
      }
    };

    function Lp(xx) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": xx
      })
    }
    async function Tp(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : op,
        gx = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Zx,
        apiKey: Px,
        measurementId: Ux
      } = xx.options;
      if (!Zx) throw dp.create("no-app-id");
      if (!Px) {
        if (Ux) return {
          measurementId: Ux,
          appId: Zx
        };
        throw dp.create("no-api-key")
      }
      const bx = px.getThrottleMetadata(Zx) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Fx = new Hp;
      return setTimeout((async () => {
        Fx.abort()
      }), void 0 !== gx ? gx : 6e4), Cp({
        appId: Zx,
        apiKey: Px,
        measurementId: Ux
      }, bx, Fx, px)
    }
    async function Cp(xx, px, gx) {
      let {
        throttleEndTimeMillis: Zx,
        backoffCount: Px
      } = px, bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : op;
      var Fx;
      const {
        appId: fx,
        measurementId: zx
      } = xx;
      try {
        await
        function(xx, px) {
          return new Promise(((gx, Zx) => {
            const Px = Math.max(px - Date.now(), 0),
              Ux = setTimeout(gx, Px);
            xx.addEventListener((() => {
              clearTimeout(Ux), Zx(dp.create("fetch-throttle", {
                throttleEndTimeMillis: px
              }))
            }))
          }))
        }(gx, Zx)
      } catch (kx) {
        if (zx) return cp.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${zx} provided in the "measurementId" field in the local Firebase config. [${null===kx||void 0===kx?void 0:kx.message}]`), {
          appId: fx,
          measurementId: zx
        };
        throw kx
      }
      try {
        const px = await async function(xx) {
          var px;
          const {
            appId: gx,
            apiKey: Zx
          } = xx, Px = {
            method: "GET",
            headers: Lp(Zx)
          }, Ux = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", gx), bx = await fetch(Ux, Px);
          if (200 !== bx.status && 304 !== bx.status) {
            let xx = "";
            try {
              const gx = await bx.json();
              (null === (px = gx.error) || void 0 === px ? void 0 : px.message) && (xx = gx.error.message)
            } catch (Fx) {}
            throw dp.create("config-fetch-failed", {
              httpStatus: bx.status,
              responseMessage: xx
            })
          }
          return bx.json()
        }(xx);
        return bx.deleteThrottleMetadata(fx), px
      } catch (kx) {
        const px = kx;
        if (! function(xx) {
            if (!(xx instanceof Ux.f) || !xx.customData) return !1;
            const px = Number(xx.customData.httpStatus);
            return 429 === px || 500 === px || 503 === px || 504 === px
          }(px)) {
          if (bx.deleteThrottleMetadata(fx), zx) return cp.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${zx} provided in the "measurementId" field in the local Firebase config. [${null===px||void 0===px?void 0:px.message}]`), {
            appId: fx,
            measurementId: zx
          };
          throw kx
        }
        const Zx = 503 === Number(null === (Fx = null === px || void 0 === px ? void 0 : px.customData) || void 0 === Fx ? void 0 : Fx.httpStatus) ? (0, Ux.q)(Px, bx.intervalMillis, 30) : (0, Ux.q)(Px, bx.intervalMillis),
          sx = {
            throttleEndTimeMillis: Date.now() + Zx,
            backoffCount: Px + 1
          };
        return bx.setThrottleMetadata(fx, sx), cp.debug(`Calling attemptFetch again in ${Zx} millis`), Cp(xx, sx, gx, bx)
      }
    }
    class Hp {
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
    let Bp, ep;

    function Xp(xx) {
      ep = xx
    }

    function yp(xx) {
      Bp = xx
    }
    async function Dp(xx, px, gx, Zx, Px, bx, Fx) {
      var fx;
      const zx = Tp(xx);
      zx.then((px => {
        gx[px.measurementId] = px.appId, xx.options.measurementId && px.measurementId !== xx.options.measurementId && cp.warn(`The measurement ID in the local Firebase config (${xx.options.measurementId}) does not match the measurement ID fetched from the server (${px.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((xx => cp.error(xx))), px.push(zx);
      const kx = async function() {
        if (!(0, Ux.T)()) return cp.warn(dp.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Ux.ab)()
        } catch (xx) {
          return cp.warn(dp.create("indexeddb-unavailable", {
            errorInfo: null === xx || void 0 === xx ? void 0 : xx.toString()
          }).message), !1
        }
        return !0
      }().then((xx => xx ? Zx.getId() : void 0)), [sx, ax] = await Promise.all([zx, kx]);
      (function(xx) {
        const px = window.document.getElementsByTagName("script");
        for (const gx of Object.values(px))
          if (gx.src && gx.src.includes(Ip) && gx.src.includes(xx)) return gx;
        return null
      })(bx) || hp(bx, sx.measurementId), ep && (Px("consent", "default", ep), Xp(void 0)), Px("js", new Date);
      const wx = null !== (fx = null === Fx || void 0 === Fx ? void 0 : Fx.config) && void 0 !== fx ? fx : {};
      return wx.origin = "firebase", wx.update = !0, null != ax && (wx.firebase_id = ax), Px("config", sx.measurementId, wx), Bp && (Px("set", Bp), yp(void 0)), sx.measurementId
    }
    class Jp {
      constructor(xx) {
        this.app = xx
      }
      _delete() {
        return delete Qp[this.app.options.appId], Promise.resolve()
      }
    }
    let Qp = {},
      Kp = [];
    const Wp = {};
    let tp, Op, Vp = "dataLayer",
      Mp = "gtag",
      Gp = !1;

    function Sp(xx) {
      if (Gp) throw dp.create("already-initialized");
      xx.dataLayerName && (Vp = xx.dataLayerName), xx.gtagName && (Mp = xx.gtagName)
    }

    function ip(xx, px, gx) {
      ! function() {
        const xx = [];
        if ((0, Ux.M)() && xx.push("This is a browser extension environment."), (0, Ux.h)() || xx.push("Cookies are not available."), xx.length > 0) {
          const px = xx.map(((xx, px) => `(${px+1}) ${xx}`)).join(" "),
            gx = dp.create("invalid-analytics-context", {
              errorInfo: px
            });
          cp.warn(gx.message)
        }
      }();
      const Zx = xx.options.appId;
      if (!Zx) throw dp.create("no-app-id");
      if (!xx.options.apiKey) {
        if (!xx.options.measurementId) throw dp.create("no-api-key");
        cp.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${xx.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Qp[Zx]) throw dp.create("already-exists", {
        id: Zx
      });
      if (!Gp) {
        ! function(xx) {
          let px = [];
          Array.isArray(window[xx]) ? px = window[xx] : window[xx] = px
        }(Vp);
        const {
          wrappedGtag: xx,
          gtagCore: px
        } = function(xx, px, gx, Zx, Px) {
          let Ux = function() {
            for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
            window[Zx].push(arguments)
          };
          return window[Px] && "function" === typeof window[Px] && (Ux = window[Px]), window[Px] = np(Ux, xx, px, gx), {
            gtagCore: Ux,
            wrappedGtag: window[Px]
          }
        }(Qp, Kp, Wp, Vp, Mp);
        Op = xx, tp = px, Gp = !0
      }
      Qp[Zx] = Dp(xx, Kp, Wp, px, tp, Vp, gx);
      return new Jp(xx)
    }

    function rp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zx.H)();
      xx = (0, Ux.H)(xx);
      const px = (0, Zx.u)(xx, lp);
      return px.isInitialized() ? px.getImmediate() : mp(xx)
    }

    function mp(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const gx = (0, Zx.u)(xx, lp);
      if (gx.isInitialized()) {
        const xx = gx.getImmediate();
        if ((0, Ux.u)(px, gx.getOptions())) return xx;
        throw dp.create("already-initialized")
      }
      return gx.initialize({
        options: px
      })
    }
    async function Ep() {
      if ((0, Ux.M)()) return !1;
      if (!(0, Ux.h)()) return !1;
      if (!(0, Ux.T)()) return !1;
      try {
        return await (0, Ux.ab)()
      } catch (xx) {
        return !1
      }
    }

    function jp(xx, px, gx) {
      xx = (0, Ux.H)(xx), async function(xx, px, gx, Zx) {
        if (Zx && Zx.global) return xx("set", {
          screen_name: gx
        }), Promise.resolve();
        xx("config", await px, {
          update: !0,
          screen_name: gx
        })
      }(Op, Qp[xx.app.options.appId], px, gx).catch((xx => cp.error(xx)))
    }
    async function Rp(xx) {
      return xx = (0, Ux.H)(xx), async function(xx, px) {
        const gx = await px;
        return new Promise(((px, Zx) => {
          xx("get", gx, "client_id", (xx => {
            xx || Zx(dp.create("no-client-id")), px(xx)
          }))
        }))
      }(Op, Qp[xx.app.options.appId])
    }

    function Ap(xx, px, gx) {
      xx = (0, Ux.H)(xx), async function(xx, px, gx, Zx) {
        if (Zx && Zx.global) return xx("set", {
          user_id: gx
        }), Promise.resolve();
        xx("config", await px, {
          update: !0,
          user_id: gx
        })
      }(Op, Qp[xx.app.options.appId], px, gx).catch((xx => cp.error(xx)))
    }

    function xg(xx, px, gx) {
      xx = (0, Ux.H)(xx), async function(xx, px, gx, Zx) {
        if (Zx && Zx.global) {
          const px = {};
          for (const xx of Object.keys(gx)) px[`user_properties.${xx}`] = gx[xx];
          return xx("set", px), Promise.resolve()
        }
        xx("config", await px, {
          update: !0,
          user_properties: gx
        })
      }(Op, Qp[xx.app.options.appId], px, gx).catch((xx => cp.error(xx)))
    }

    function pg(xx, px) {
      xx = (0, Ux.H)(xx), async function(xx, px) {
        const gx = await xx;
        window[`ga-disable-${gx}`] = !px
      }(Qp[xx.app.options.appId], px).catch((xx => cp.error(xx)))
    }

    function gg(xx) {
      Op ? Op("set", xx) : yp(xx)
    }

    function Zg(xx, px, gx, Zx) {
      xx = (0, Ux.H)(xx), async function(xx, px, gx, Zx, Px) {
        if (Px && Px.global) xx("event", gx, Zx);
        else {
          const Px = await px;
          xx("event", gx, Object.assign(Object.assign({}, Zx), {
            send_to: Px
          }))
        }
      }(Op, Qp[xx.app.options.appId], px, gx, Zx).catch((xx => cp.error(xx)))
    }

    function Pg(xx) {
      Op ? Op("consent", "update", xx) : Xp(xx)
    }
    const Ug = "@firebase/analytics",
      bg = "0.10.0";
    (0, Zx.v)(new bx.e(lp, ((xx, px) => {
      let {
        options: gx
      } = px;
      return ip(xx.getProvider("app").getImmediate(), xx.getProvider("installations-internal").getImmediate(), gx)
    }), "PUBLIC")), (0, Zx.v)(new bx.e("analytics-internal", (function(xx) {
      try {
        const px = xx.getProvider(lp).getImmediate();
        return {
          logEvent: (xx, gx, Zx) => Zg(px, xx, gx, Zx)
        }
      } catch (px) {
        throw dp.create("interop-component-reg-failed", {
          reason: px
        })
      }
    }), "PRIVATE")), (0, Zx.O)(Ug, bg), (0, Zx.O)(Ug, bg, "esm2017")
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);