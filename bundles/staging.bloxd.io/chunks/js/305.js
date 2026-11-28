/*! For license information please see 2ftl9.305.45478128.chunk.js.LICENSE.txt */
export const id = 305;
export const ids = [305];
export const modules = {
  42371: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      getAnalytics: () => yj,
      getGoogleAnalyticsClientId: () => wj,
      initializeAnalytics: () => Lj,
      isSupported: () => kj,
      logEvent: () => db,
      setAnalyticsCollectionEnabled: () => jb,
      setConsent: () => qb,
      setCurrentScreen: () => fj,
      setDefaultEventParameters: () => bb,
      setUserId: () => Aj,
      setUserProperties: () => tb,
      settings: () => Ej
    });
    var dt = bt(42344),
      qt = bt(42368),
      Kt = bt(42360),
      Wt = bt(42353);
    let Dt, Qt;
    const Ct = new WeakMap,
      Jt = new WeakMap,
      Vt = new WeakMap,
      pt = new WeakMap,
      It = new WeakMap;
    let Tt = {
      get(tt, jt, bt) {
        if (tt instanceof IDBTransaction) {
          if ("done" === jt) return Jt.get(tt);
          if ("objectStoreNames" === jt) return tt.objectStoreNames || Vt.get(tt);
          if ("store" === jt) return bt.objectStoreNames[1] ? void 0 : bt.objectStore(bt.objectStoreNames[0])
        }
        return rt(tt[jt])
      },
      set: (tt, jt, bt) => (tt[jt] = bt, !0),
      has: (tt, jt) => tt instanceof IDBTransaction && ("done" === jt || "store" === jt) || jt in tt
    };

    function nt(tt) {
      return tt !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Qt || (Qt = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(tt) ? function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        return tt.apply(it(this), bt), rt(Ct.get(this))
      } : function() {
        for (var jt = arguments.length, bt = new Array(jt), dt = 0; dt < jt; dt++) bt[dt] = arguments[dt];
        return rt(tt.apply(it(this), bt))
      } : function(jt) {
        for (var bt = arguments.length, dt = new Array(bt > 1 ? bt - 1 : 0), qt = 1; qt < bt; qt++) dt[qt - 1] = arguments[qt];
        const Kt = tt.call(it(this), jt, ...dt);
        return Vt.set(Kt, jt.sort ? jt.sort() : [jt]), rt(Kt)
      }
    }

    function ot(tt) {
      return "function" === typeof tt ? nt(tt) : (tt instanceof IDBTransaction && function(tt) {
        if (Jt.has(tt)) return;
        const jt = new Promise(((jt, bt) => {
          const dt = () => {
              tt.removeEventListener("complete", qt), tt.removeEventListener("error", Kt), tt.removeEventListener("abort", Kt)
            },
            qt = () => {
              jt(), dt()
            },
            Kt = () => {
              bt(tt.error || new DOMException("AbortError", "AbortError")), dt()
            };
          tt.addEventListener("complete", qt), tt.addEventListener("error", Kt), tt.addEventListener("abort", Kt)
        }));
        Jt.set(tt, jt)
      }(tt), jt = tt, (Dt || (Dt = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((tt => jt instanceof tt)) ? new Proxy(tt, Tt) : tt);
      var jt
    }

    function rt(tt) {
      if (tt instanceof IDBRequest) return function(tt) {
        const jt = new Promise(((jt, bt) => {
          const dt = () => {
              tt.removeEventListener("success", qt), tt.removeEventListener("error", Kt)
            },
            qt = () => {
              jt(rt(tt.result)), dt()
            },
            Kt = () => {
              bt(tt.error), dt()
            };
          tt.addEventListener("success", qt), tt.addEventListener("error", Kt)
        }));
        return jt.then((jt => {
          jt instanceof IDBCursor && Ct.set(jt, tt)
        })).catch((() => {})), It.set(jt, tt), jt
      }(tt);
      if (pt.has(tt)) return pt.get(tt);
      const jt = ot(tt);
      return jt !== tt && (pt.set(tt, jt), It.set(jt, tt)), jt
    }
    const it = tt => It.get(tt);
    const Rt = ["get", "getKey", "getAll", "getAllKeys", "count"],
      zt = ["put", "add", "delete", "clear"],
      lt = new Map;

    function Bt(tt, jt) {
      if (!(tt instanceof IDBDatabase) || jt in tt || "string" !== typeof jt) return;
      if (lt.get(jt)) return lt.get(jt);
      const bt = jt.replace(/FromIndex$/, ""),
        dt = jt !== bt,
        qt = zt.includes(bt);
      if (!(bt in (dt ? IDBIndex : IDBObjectStore).prototype) || !qt && !Rt.includes(bt)) return;
      const Kt = async function(tt) {
        const jt = this.transaction(tt, qt ? "readwrite" : "readonly");
        let Kt = jt.store;
        for (var Wt = arguments.length, Dt = new Array(Wt > 1 ? Wt - 1 : 0), Qt = 1; Qt < Wt; Qt++) Dt[Qt - 1] = arguments[Qt];
        return dt && (Kt = Kt.index(Dt.shift())), (await Promise.all([Kt[bt](...Dt), qt && jt.done]))[0]
      };
      return lt.set(jt, Kt), Kt
    }
    Tt = (tt => ({
      ...tt,
      get: (jt, bt, dt) => Bt(jt, bt) || tt.get(jt, bt, dt),
      has: (jt, bt) => !!Bt(jt, bt) || tt.has(jt, bt)
    }))(Tt);
    const Yt = "@firebase/installations",
      Nt = "0.6.4",
      vt = 1e4,
      Ot = `w:${Nt}`,
      St = "FIS_v2",
      Mt = 36e5,
      Ht = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      ct = new Kt.e("installations", "Installations", Ht);

    function st(tt) {
      return tt instanceof Kt.i && tt.code.includes("request-failed")
    }

    function mt(tt) {
      let {
        projectId: jt
      } = tt;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${jt}/installations`
    }

    function et(tt) {
      return {
        token: tt.token,
        requestStatus: 2,
        expiresIn: (jt = tt.expiresIn, Number(jt.replace("s", "000"))),
        creationTime: Date.now()
      };
      var jt
    }
    async function Ut(tt, jt) {
      const bt = (await jt.json()).error;
      return ct.create("request-failed", {
        requestName: tt,
        serverCode: bt.code,
        serverMessage: bt.message,
        serverStatus: bt.status
      })
    }

    function Gt(tt) {
      let {
        apiKey: jt
      } = tt;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": jt
      })
    }

    function xt(tt, jt) {
      let {
        refreshToken: bt
      } = jt;
      const dt = Gt(tt);
      return dt.append("Authorization", function(tt) {
        return `${St} ${tt}`
      }(bt)), dt
    }
    async function ht(tt) {
      const jt = await tt();
      return jt.status >= 500 && jt.status < 600 ? tt() : jt
    }

    function Zt(tt) {
      return new Promise((jt => {
        setTimeout(jt, tt)
      }))
    }
    const Pt = /^[cdef][\w-]{21}$/;

    function ut() {
      try {
        const tt = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(tt), tt[0] = 112 + tt[0] % 16;
        const jt = function(tt) {
          const jt = (bt = tt, btoa(String.fromCharCode(...bt)).replace(/\+/g, "-").replace(/\//g, "_"));
          var bt;
          return jt.substr(0, 22)
        }(tt);
        return Pt.test(jt) ? jt : ""
      } catch (tt) {
        return ""
      }
    }

    function gt(tt) {
      return `${tt.appName}!${tt.appId}`
    }
    const Xt = new Map;

    function Et(tt, jt) {
      const bt = gt(tt);
      Ft(bt, jt),
        function(tt, jt) {
          const bt = Lt();
          bt && bt.postMessage({
            key: tt,
            fid: jt
          });
          kt()
        }(bt, jt)
    }

    function Ft(tt, jt) {
      const bt = Xt.get(tt);
      if (bt)
        for (const dt of bt) dt(jt)
    }
    let yt = null;

    function Lt() {
      return !yt && "BroadcastChannel" in self && (yt = new BroadcastChannel("[Firebase] FID Change"), yt.onmessage = tt => {
        Ft(tt.data.key, tt.data.fid)
      }), yt
    }

    function kt() {
      0 === Xt.size && yt && (yt.close(), yt = null)
    }
    const ft = "firebase-installations-store";
    let wt = null;

    function At() {
      return wt || (wt = function(tt, jt) {
        let {
          blocked: bt,
          upgrade: dt,
          blocking: qt,
          terminated: Kt
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Wt = indexedDB.open(tt, jt),
          Dt = rt(Wt);
        return dt && Wt.addEventListener("upgradeneeded", (tt => {
          dt(rt(Wt.result), tt.oldVersion, tt.newVersion, rt(Wt.transaction))
        })), bt && Wt.addEventListener("blocked", (() => bt())), Dt.then((tt => {
          Kt && tt.addEventListener("close", (() => Kt())), qt && tt.addEventListener("versionchange", (() => qt()))
        })).catch((() => {})), Dt
      }("firebase-installations-database", 1, {
        upgrade: (tt, jt) => {
          if (0 === jt) tt.createObjectStore(ft)
        }
      })), wt
    }
    async function tj(tt, jt) {
      const bt = gt(tt),
        dt = (await At()).transaction(ft, "readwrite"),
        qt = dt.objectStore(ft),
        Kt = await qt.get(bt);
      return await qt.put(jt, bt), await dt.done, Kt && Kt.fid === jt.fid || Et(tt, jt.fid), jt
    }
    async function jj(tt) {
      const jt = gt(tt),
        bt = (await At()).transaction(ft, "readwrite");
      await bt.objectStore(ft).delete(jt), await bt.done
    }
    async function bj(tt, jt) {
      const bt = gt(tt),
        dt = (await At()).transaction(ft, "readwrite"),
        qt = dt.objectStore(ft),
        Kt = await qt.get(bt),
        Wt = jt(Kt);
      return void 0 === Wt ? await qt.delete(bt) : await qt.put(Wt, bt), await dt.done, !Wt || Kt && Kt.fid === Wt.fid || Et(tt, Wt.fid), Wt
    }
    async function dj(tt) {
      let jt;
      const bt = await bj(tt.appConfig, (bt => {
        const dt = function(tt) {
            const jt = tt || {
              fid: ut(),
              registrationStatus: 0
            };
            return Wj(jt)
          }(bt),
          qt = function(tt, jt) {
            if (0 === jt.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: jt,
                  registrationPromise: Promise.reject(ct.create("app-offline"))
                }
              }
              const bt = {
                  fid: jt.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                dt = async function(tt, jt) {
                  try {
                    const bt = await async function(tt, jt) {
                      let {
                        appConfig: bt,
                        heartbeatServiceProvider: dt
                      } = tt, {
                        fid: qt
                      } = jt;
                      const Kt = mt(bt),
                        Wt = Gt(bt),
                        Dt = dt.getImmediate({
                          optional: !0
                        });
                      if (Dt) {
                        const tt = await Dt.getHeartbeatsHeader();
                        tt && Wt.append("x-firebase-client", tt)
                      }
                      const Qt = {
                          fid: qt,
                          authVersion: St,
                          appId: bt.appId,
                          sdkVersion: Ot
                        },
                        Ct = {
                          method: "POST",
                          headers: Wt,
                          body: JSON.stringify(Qt)
                        },
                        Jt = await ht((() => fetch(Kt, Ct)));
                      if (Jt.ok) {
                        const tt = await Jt.json();
                        return {
                          fid: tt.fid || qt,
                          registrationStatus: 2,
                          refreshToken: tt.refreshToken,
                          authToken: et(tt.authToken)
                        }
                      }
                      throw await Ut("Create Installation", Jt)
                    }(tt, jt);
                    return tj(tt.appConfig, bt)
                  } catch (bt) {
                    throw st(bt) && 409 === bt.customData.serverCode ? await jj(tt.appConfig) : await tj(tt.appConfig, {
                      fid: jt.fid,
                      registrationStatus: 0
                    }), bt
                  }
                }(tt, bt);
              return {
                installationEntry: bt,
                registrationPromise: dt
              }
            }
            return 1 === jt.registrationStatus ? {
              installationEntry: jt,
              registrationPromise: qj(tt)
            } : {
              installationEntry: jt
            }
          }(tt, dt);
        return jt = qt.registrationPromise, qt.installationEntry
      }));
      return "" === bt.fid ? {
        installationEntry: await jt
      } : {
        installationEntry: bt,
        registrationPromise: jt
      }
    }
    async function qj(tt) {
      let jt = await Kj(tt.appConfig);
      for (; 1 === jt.registrationStatus;) await Zt(100), jt = await Kj(tt.appConfig);
      if (0 === jt.registrationStatus) {
        const {
          installationEntry: jt,
          registrationPromise: bt
        } = await dj(tt);
        return bt || jt
      }
      return jt
    }

    function Kj(tt) {
      return bj(tt, (tt => {
        if (!tt) throw ct.create("installation-not-found");
        return Wj(tt)
      }))
    }

    function Wj(tt) {
      return 1 === (jt = tt).registrationStatus && jt.registrationTime + vt < Date.now() ? {
        fid: tt.fid,
        registrationStatus: 0
      } : tt;
      var jt
    }
    async function Dj(tt, jt) {
      let {
        appConfig: bt,
        heartbeatServiceProvider: dt
      } = tt;
      const qt = function(tt, jt) {
          let {
            fid: bt
          } = jt;
          return `${mt(tt)}/${bt}/authTokens:generate`
        }(bt, jt),
        Kt = xt(bt, jt),
        Wt = dt.getImmediate({
          optional: !0
        });
      if (Wt) {
        const tt = await Wt.getHeartbeatsHeader();
        tt && Kt.append("x-firebase-client", tt)
      }
      const Dt = {
          installation: {
            sdkVersion: Ot,
            appId: bt.appId
          }
        },
        Qt = {
          method: "POST",
          headers: Kt,
          body: JSON.stringify(Dt)
        },
        Ct = await ht((() => fetch(qt, Qt)));
      if (Ct.ok) {
        return et(await Ct.json())
      }
      throw await Ut("Generate Auth Token", Ct)
    }
    async function aj(tt) {
      let jt, bt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const dt = await bj(tt.appConfig, (dt => {
        if (!Cj(dt)) throw ct.create("not-registered");
        const qt = dt.authToken;
        if (!bt && function(tt) {
            return 2 === tt.requestStatus && ! function(tt) {
              const jt = Date.now();
              return jt < tt.creationTime || tt.creationTime + tt.expiresIn < jt + Mt
            }(tt)
          }(qt)) return dt;
        if (1 === qt.requestStatus) return jt = async function(tt, jt) {
          let bt = await Qj(tt.appConfig);
          for (; 1 === bt.authToken.requestStatus;) await Zt(100), bt = await Qj(tt.appConfig);
          const dt = bt.authToken;
          return 0 === dt.requestStatus ? aj(tt, jt) : dt
        }(tt, bt), dt;
        {
          if (!navigator.onLine) throw ct.create("app-offline");
          const bt = function(tt) {
            const jt = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, tt), {
              authToken: jt
            })
          }(dt);
          return jt = async function(tt, jt) {
            try {
              const bt = await Dj(tt, jt),
                dt = Object.assign(Object.assign({}, jt), {
                  authToken: bt
                });
              return await tj(tt.appConfig, dt), bt
            } catch (bt) {
              if (!st(bt) || 401 !== bt.customData.serverCode && 404 !== bt.customData.serverCode) {
                const bt = Object.assign(Object.assign({}, jt), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await tj(tt.appConfig, bt)
              } else await jj(tt.appConfig);
              throw bt
            }
          }(tt, bt), bt
        }
      }));
      return jt ? await jt : dt.authToken
    }

    function Qj(tt) {
      return bj(tt, (tt => {
        if (!Cj(tt)) throw ct.create("not-registered");
        const jt = tt.authToken;
        return 1 === (bt = jt).requestStatus && bt.requestTime + vt < Date.now() ? Object.assign(Object.assign({}, tt), {
          authToken: {
            requestStatus: 0
          }
        }) : tt;
        var bt
      }))
    }

    function Cj(tt) {
      return void 0 !== tt && 2 === tt.registrationStatus
    }
    async function Jj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const bt = tt;
      await async function(tt) {
        const {
          registrationPromise: jt
        } = await dj(tt);
        jt && await jt
      }(bt);
      return (await aj(bt, jt)).token
    }

    function Vj(tt) {
      return ct.create("missing-app-config-values", {
        valueName: tt
      })
    }
    const pj = "installations",
      Ij = tt => {
        const jt = tt.getProvider("app").getImmediate(),
          bt = function(tt) {
            if (!tt || !tt.options) throw Vj("App Configuration");
            if (!tt.name) throw Vj("App Name");
            const jt = ["projectId", "apiKey", "appId"];
            for (const bt of jt)
              if (!tt.options[bt]) throw Vj(bt);
            return {
              appName: tt.name,
              projectId: tt.options.projectId,
              apiKey: tt.options.apiKey,
              appId: tt.options.appId
            }
          }(jt);
        return {
          app: jt,
          appConfig: bt,
          heartbeatServiceProvider: (0, dt.w)(jt, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Tj = tt => {
        const jt = tt.getProvider("app").getImmediate(),
          bt = (0, dt.w)(jt, pj).getImmediate();
        return {
          getId: () => async function(tt) {
            const jt = tt,
              {
                installationEntry: bt,
                registrationPromise: dt
              } = await dj(jt);
            return dt ? dt.catch(console.error) : aj(jt).catch(console.error), bt.fid
          }(bt),
          getToken: tt => Jj(bt, tt)
        }
      };
    (0, dt.y)(new Wt.f(pj, Ij, "PUBLIC")), (0, dt.y)(new Wt.f("installations-internal", Tj, "PRIVATE")), (0, dt.Q)(Yt, Nt), (0, dt.Q)(Yt, Nt, "esm2017");
    const nj = "analytics",
      oj = "https://www.googletagmanager.com/gtag/js",
      rj = new qt.e("@firebase/analytics"),
      ij = {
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
      Rj = new Kt.e("analytics", "Analytics", ij);

    function zj(tt) {
      if (!tt.startsWith(oj)) {
        const jt = Rj.create("invalid-gtag-resource", {
          gtagURL: tt
        });
        return rj.warn(jt.message), ""
      }
      return tt
    }

    function lj(tt) {
      return Promise.all(tt.map((tt => tt.catch((tt => tt)))))
    }

    function Bj(tt, jt) {
      const bt = function(tt, jt) {
          let bt;
          return window.trustedTypes && (bt = window.trustedTypes.createPolicy(tt, jt)), bt
        }("firebase-js-sdk-policy", {
          createScriptURL: zj
        }),
        dt = document.createElement("script"),
        qt = `${oj}?l=${tt}&id=${jt}`;
      dt.src = bt ? null === bt || void 0 === bt ? void 0 : bt.createScriptURL(qt) : qt, dt.async = !0, document.head.appendChild(dt)
    }

    function Yj(tt, jt, bt, dt) {
      return async function(qt) {
        try {
          for (var Kt = arguments.length, Wt = new Array(Kt > 1 ? Kt - 1 : 0), Dt = 1; Dt < Kt; Dt++) Wt[Dt - 1] = arguments[Dt];
          if ("event" === qt) {
            const [dt, qt] = Wt;
            await async function(tt, jt, bt, dt, qt) {
              try {
                let Kt = [];
                if (qt && qt.send_to) {
                  let tt = qt.send_to;
                  Array.isArray(tt) || (tt = [tt]);
                  const dt = await lj(bt);
                  for (const bt of tt) {
                    const tt = dt.find((tt => tt.measurementId === bt)),
                      qt = tt && jt[tt.appId];
                    if (!qt) {
                      Kt = [];
                      break
                    }
                    Kt.push(qt)
                  }
                }
                0 === Kt.length && (Kt = Object.values(jt)), await Promise.all(Kt), tt("event", dt, qt || {})
              } catch (Kt) {
                rj.error(Kt)
              }
            }(tt, jt, bt, dt, qt)
          } else if ("config" === qt) {
            const [qt, Kt] = Wt;
            await async function(tt, jt, bt, dt, qt, Kt) {
              const Wt = dt[qt];
              try {
                if (Wt) await jt[Wt];
                else {
                  const tt = (await lj(bt)).find((tt => tt.measurementId === qt));
                  tt && await jt[tt.appId]
                }
              } catch (Dt) {
                rj.error(Dt)
              }
              tt("config", qt, Kt)
            }(tt, jt, bt, dt, qt, Kt)
          } else if ("consent" === qt) {
            const [jt] = Wt;
            tt("consent", "update", jt)
          } else if ("get" === qt) {
            const [jt, bt, dt] = Wt;
            tt("get", jt, bt, dt)
          } else if ("set" === qt) {
            const [jt] = Wt;
            tt("set", jt)
          } else tt(qt, ...Wt)
        } catch (Qt) {
          rj.error(Qt)
        }
      }
    }
    const Nj = new class {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = tt, this.intervalMillis = jt
      }
      getThrottleMetadata(tt) {
        return this.throttleMetadata[tt]
      }
      setThrottleMetadata(tt, jt) {
        this.throttleMetadata[tt] = jt
      }
      deleteThrottleMetadata(tt) {
        delete this.throttleMetadata[tt]
      }
    };

    function vj(tt) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": tt
      })
    }
    async function Oj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nj,
        bt = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: dt,
        apiKey: qt,
        measurementId: Kt
      } = tt.options;
      if (!dt) throw Rj.create("no-app-id");
      if (!qt) {
        if (Kt) return {
          measurementId: Kt,
          appId: dt
        };
        throw Rj.create("no-api-key")
      }
      const Wt = jt.getThrottleMetadata(dt) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Dt = new Mj;
      return setTimeout((async () => {
        Dt.abort()
      }), void 0 !== bt ? bt : 6e4), Sj({
        appId: dt,
        apiKey: qt,
        measurementId: Kt
      }, Wt, Dt, jt)
    }
    async function Sj(tt, jt, bt) {
      let {
        throttleEndTimeMillis: dt,
        backoffCount: qt
      } = jt, Wt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Nj;
      var Dt;
      const {
        appId: Qt,
        measurementId: Ct
      } = tt;
      try {
        await
        function(tt, jt) {
          return new Promise(((bt, dt) => {
            const qt = Math.max(jt - Date.now(), 0),
              Kt = setTimeout(bt, qt);
            tt.addEventListener((() => {
              clearTimeout(Kt), dt(Rj.create("fetch-throttle", {
                throttleEndTimeMillis: jt
              }))
            }))
          }))
        }(bt, dt)
      } catch (Jt) {
        if (Ct) return rj.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Ct} provided in the "measurementId" field in the local Firebase config. [${null===Jt||void 0===Jt?void 0:Jt.message}]`), {
          appId: Qt,
          measurementId: Ct
        };
        throw Jt
      }
      try {
        const jt = await async function(tt) {
          var jt;
          const {
            appId: bt,
            apiKey: dt
          } = tt, qt = {
            method: "GET",
            headers: vj(dt)
          }, Kt = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", bt), Wt = await fetch(Kt, qt);
          if (200 !== Wt.status && 304 !== Wt.status) {
            let tt = "";
            try {
              const bt = await Wt.json();
              (null === (jt = bt.error) || void 0 === jt ? void 0 : jt.message) && (tt = bt.error.message)
            } catch (Dt) {}
            throw Rj.create("config-fetch-failed", {
              httpStatus: Wt.status,
              responseMessage: tt
            })
          }
          return Wt.json()
        }(tt);
        return Wt.deleteThrottleMetadata(Qt), jt
      } catch (Jt) {
        const jt = Jt;
        if (! function(tt) {
            if (!(tt instanceof Kt.i) || !tt.customData) return !1;
            const jt = Number(tt.customData.httpStatus);
            return 429 === jt || 500 === jt || 503 === jt || 504 === jt
          }(jt)) {
          if (Wt.deleteThrottleMetadata(Qt), Ct) return rj.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Ct} provided in the "measurementId" field in the local Firebase config. [${null===jt||void 0===jt?void 0:jt.message}]`), {
            appId: Qt,
            measurementId: Ct
          };
          throw Jt
        }
        const dt = 503 === Number(null === (Dt = null === jt || void 0 === jt ? void 0 : jt.customData) || void 0 === Dt ? void 0 : Dt.httpStatus) ? (0, Kt.q)(qt, Wt.intervalMillis, 30) : (0, Kt.q)(qt, Wt.intervalMillis),
          Vt = {
            throttleEndTimeMillis: Date.now() + dt,
            backoffCount: qt + 1
          };
        return Wt.setThrottleMetadata(Qt, Vt), rj.debug(`Calling attemptFetch again in ${dt} millis`), Sj(tt, Vt, bt, Wt)
      }
    }
    class Mj {
      constructor() {
        this.listeners = []
      }
      addEventListener(tt) {
        this.listeners.push(tt)
      }
      abort() {
        this.listeners.forEach((tt => tt()))
      }
    }
    let Hj, cj;

    function sj(tt) {
      cj = tt
    }

    function mj(tt) {
      Hj = tt
    }
    async function ej(tt, jt, bt, dt, qt, Wt, Dt) {
      var Qt;
      const Ct = Oj(tt);
      Ct.then((jt => {
        bt[jt.measurementId] = jt.appId, tt.options.measurementId && jt.measurementId !== tt.options.measurementId && rj.warn(`The measurement ID in the local Firebase config (${tt.options.measurementId}) does not match the measurement ID fetched from the server (${jt.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((tt => rj.error(tt))), jt.push(Ct);
      const Jt = async function() {
        if (!(0, Kt.Z)()) return rj.warn(Rj.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Kt.ib)()
        } catch (tt) {
          return rj.warn(Rj.create("indexeddb-unavailable", {
            errorInfo: null === tt || void 0 === tt ? void 0 : tt.toString()
          }).message), !1
        }
        return !0
      }().then((tt => tt ? dt.getId() : void 0)), [Vt, pt] = await Promise.all([Ct, Jt]);
      (function(tt) {
        const jt = window.document.getElementsByTagName("script");
        for (const bt of Object.values(jt))
          if (bt.src && bt.src.includes(oj) && bt.src.includes(tt)) return bt;
        return null
      })(Wt) || Bj(Wt, Vt.measurementId), cj && (qt("consent", "default", cj), sj(void 0)), qt("js", new Date);
      const It = null !== (Qt = null === Dt || void 0 === Dt ? void 0 : Dt.config) && void 0 !== Qt ? Qt : {};
      return It.origin = "firebase", It.update = !0, null != pt && (It.firebase_id = pt), qt("config", Vt.measurementId, It), Hj && (qt("set", Hj), mj(void 0)), Vt.measurementId
    }
    class Uj {
      constructor(tt) {
        this.app = tt
      }
      _delete() {
        return delete Gj[this.app.options.appId], Promise.resolve()
      }
    }
    let Gj = {},
      xj = [];
    const hj = {};
    let Zj, Pj, uj = "dataLayer",
      gj = "gtag",
      Xj = !1;

    function Ej(tt) {
      if (Xj) throw Rj.create("already-initialized");
      tt.dataLayerName && (uj = tt.dataLayerName), tt.gtagName && (gj = tt.gtagName)
    }

    function Fj(tt, jt, bt) {
      ! function() {
        const tt = [];
        if ((0, Kt.Q)() && tt.push("This is a browser extension environment."), (0, Kt.k)() || tt.push("Cookies are not available."), tt.length > 0) {
          const jt = tt.map(((tt, jt) => `(${jt+1}) ${tt}`)).join(" "),
            bt = Rj.create("invalid-analytics-context", {
              errorInfo: jt
            });
          rj.warn(bt.message)
        }
      }();
      const dt = tt.options.appId;
      if (!dt) throw Rj.create("no-app-id");
      if (!tt.options.apiKey) {
        if (!tt.options.measurementId) throw Rj.create("no-api-key");
        rj.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${tt.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Gj[dt]) throw Rj.create("already-exists", {
        id: dt
      });
      if (!Xj) {
        ! function(tt) {
          let jt = [];
          Array.isArray(window[tt]) ? jt = window[tt] : window[tt] = jt
        }(uj);
        const {
          wrappedGtag: tt,
          gtagCore: jt
        } = function(tt, jt, bt, dt, qt) {
          let Kt = function() {
            for (var tt = arguments.length, jt = new Array(tt), bt = 0; bt < tt; bt++) jt[bt] = arguments[bt];
            window[dt].push(arguments)
          };
          return window[qt] && "function" === typeof window[qt] && (Kt = window[qt]), window[qt] = Yj(Kt, tt, jt, bt), {
            gtagCore: Kt,
            wrappedGtag: window[qt]
          }
        }(Gj, xj, hj, uj, gj);
        Pj = tt, Zj = jt, Xj = !0
      }
      Gj[dt] = ej(tt, xj, hj, jt, Zj, uj, bt);
      return new Uj(tt)
    }

    function yj() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dt.H)();
      tt = (0, Kt.M)(tt);
      const jt = (0, dt.w)(tt, nj);
      return jt.isInitialized() ? jt.getImmediate() : Lj(tt)
    }

    function Lj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const bt = (0, dt.w)(tt, nj);
      if (bt.isInitialized()) {
        const tt = bt.getImmediate();
        if ((0, Kt.w)(jt, bt.getOptions())) return tt;
        throw Rj.create("already-initialized")
      }
      return bt.initialize({
        options: jt
      })
    }
    async function kj() {
      if ((0, Kt.Q)()) return !1;
      if (!(0, Kt.k)()) return !1;
      if (!(0, Kt.Z)()) return !1;
      try {
        return await (0, Kt.ib)()
      } catch (tt) {
        return !1
      }
    }

    function fj(tt, jt, bt) {
      tt = (0, Kt.M)(tt), async function(tt, jt, bt, dt) {
        if (dt && dt.global) return tt("set", {
          screen_name: bt
        }), Promise.resolve();
        tt("config", await jt, {
          update: !0,
          screen_name: bt
        })
      }(Pj, Gj[tt.app.options.appId], jt, bt).catch((tt => rj.error(tt)))
    }
    async function wj(tt) {
      return tt = (0, Kt.M)(tt), async function(tt, jt) {
        const bt = await jt;
        return new Promise(((jt, dt) => {
          tt("get", bt, "client_id", (tt => {
            tt || dt(Rj.create("no-client-id")), jt(tt)
          }))
        }))
      }(Pj, Gj[tt.app.options.appId])
    }

    function Aj(tt, jt, bt) {
      tt = (0, Kt.M)(tt), async function(tt, jt, bt, dt) {
        if (dt && dt.global) return tt("set", {
          user_id: bt
        }), Promise.resolve();
        tt("config", await jt, {
          update: !0,
          user_id: bt
        })
      }(Pj, Gj[tt.app.options.appId], jt, bt).catch((tt => rj.error(tt)))
    }

    function tb(tt, jt, bt) {
      tt = (0, Kt.M)(tt), async function(tt, jt, bt, dt) {
        if (dt && dt.global) {
          const jt = {};
          for (const tt of Object.keys(bt)) jt[`user_properties.${tt}`] = bt[tt];
          return tt("set", jt), Promise.resolve()
        }
        tt("config", await jt, {
          update: !0,
          user_properties: bt
        })
      }(Pj, Gj[tt.app.options.appId], jt, bt).catch((tt => rj.error(tt)))
    }

    function jb(tt, jt) {
      tt = (0, Kt.M)(tt), async function(tt, jt) {
        const bt = await tt;
        window[`ga-disable-${bt}`] = !jt
      }(Gj[tt.app.options.appId], jt).catch((tt => rj.error(tt)))
    }

    function bb(tt) {
      Pj ? Pj("set", tt) : mj(tt)
    }

    function db(tt, jt, bt, dt) {
      tt = (0, Kt.M)(tt), async function(tt, jt, bt, dt, qt) {
        if (qt && qt.global) tt("event", bt, dt);
        else {
          const qt = await jt;
          tt("event", bt, Object.assign(Object.assign({}, dt), {
            send_to: qt
          }))
        }
      }(Pj, Gj[tt.app.options.appId], jt, bt, dt).catch((tt => rj.error(tt)))
    }

    function qb(tt) {
      Pj ? Pj("consent", "update", tt) : sj(tt)
    }
    const Kb = "@firebase/analytics",
      Wb = "0.10.0";
    (0, dt.y)(new Wt.f(nj, ((tt, jt) => {
      let {
        options: bt
      } = jt;
      return Fj(tt.getProvider("app").getImmediate(), tt.getProvider("installations-internal").getImmediate(), bt)
    }), "PUBLIC")), (0, dt.y)(new Wt.f("analytics-internal", (function(tt) {
      try {
        const jt = tt.getProvider(nj).getImmediate();
        return {
          logEvent: (tt, bt, dt) => db(jt, tt, bt, dt)
        }
      } catch (jt) {
        throw Rj.create("interop-component-reg-failed", {
          reason: jt
        })
      }
    }), "PRIVATE")), (0, dt.Q)(Kb, Wb), (0, dt.Q)(Kb, Wb, "esm2017")
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);