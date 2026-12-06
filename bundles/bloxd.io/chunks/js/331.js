/*! For license information please see g2svyd.331.5c23c08c.chunk.js.LICENSE.txt */
export const id = 331;
export const ids = [331];
export const modules = {
  44088: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      getAnalytics: () => dC,
      getGoogleAnalyticsClientId: () => jC,
      initializeAnalytics: () => eC,
      isSupported: () => NC,
      logEvent: () => ot,
      setAnalyticsCollectionEnabled: () => tt,
      setConsent: () => Et,
      setCurrentScreen: () => mC,
      setDefaultEventParameters: () => kt,
      setUserId: () => st,
      setUserProperties: () => Ct,
      settings: () => IC
    });
    var ks = ts(44070),
      os = ts(44084),
      Es = ts(44082),
      Ps = ts(44078);
    let Os, zs;
    const hs = new WeakMap,
      ps = new WeakMap,
      xs = new WeakMap,
      Ds = new WeakMap,
      qs = new WeakMap;
    let fs = {
      get(ss, Cs, ts) {
        if (ss instanceof IDBTransaction) {
          if ("done" === Cs) return ps.get(ss);
          if ("objectStoreNames" === Cs) return ss.objectStoreNames || xs.get(ss);
          if ("store" === Cs) return ts.objectStoreNames[1] ? void 0 : ts.objectStore(ts.objectStoreNames[0])
        }
        return Ms(ss[Cs])
      },
      set: (ss, Cs, ts) => (ss[Cs] = ts, !0),
      has: (ss, Cs) => ss instanceof IDBTransaction && ("done" === Cs || "store" === Cs) || Cs in ss
    };

    function Hs(ss) {
      return ss !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (zs || (zs = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ss) ? function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        return ss.apply(ws(this), ts), Ms(hs.get(this))
      } : function() {
        for (var Cs = arguments.length, ts = new Array(Cs), ks = 0; ks < Cs; ks++) ts[ks] = arguments[ks];
        return Ms(ss.apply(ws(this), ts))
      } : function(Cs) {
        for (var ts = arguments.length, ks = new Array(ts > 1 ? ts - 1 : 0), os = 1; os < ts; os++) ks[os - 1] = arguments[os];
        const Es = ss.call(ws(this), Cs, ...ks);
        return xs.set(Es, Cs.sort ? Cs.sort() : [Cs]), Ms(Es)
      }
    }

    function Ts(ss) {
      return "function" === typeof ss ? Hs(ss) : (ss instanceof IDBTransaction && function(ss) {
        if (ps.has(ss)) return;
        const Cs = new Promise(((Cs, ts) => {
          const ks = () => {
              ss.removeEventListener("complete", os), ss.removeEventListener("error", Es), ss.removeEventListener("abort", Es)
            },
            os = () => {
              Cs(), ks()
            },
            Es = () => {
              ts(ss.error || new DOMException("AbortError", "AbortError")), ks()
            };
          ss.addEventListener("complete", os), ss.addEventListener("error", Es), ss.addEventListener("abort", Es)
        }));
        ps.set(ss, Cs)
      }(ss), Cs = ss, (Os || (Os = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ss => Cs instanceof ss)) ? new Proxy(ss, fs) : ss);
      var Cs
    }

    function Ms(ss) {
      if (ss instanceof IDBRequest) return function(ss) {
        const Cs = new Promise(((Cs, ts) => {
          const ks = () => {
              ss.removeEventListener("success", os), ss.removeEventListener("error", Es)
            },
            os = () => {
              Cs(Ms(ss.result)), ks()
            },
            Es = () => {
              ts(ss.error), ks()
            };
          ss.addEventListener("success", os), ss.addEventListener("error", Es)
        }));
        return Cs.then((Cs => {
          Cs instanceof IDBCursor && hs.set(Cs, ss)
        })).catch((() => {})), qs.set(Cs, ss), Cs
      }(ss);
      if (Ds.has(ss)) return Ds.get(ss);
      const Cs = Ts(ss);
      return Cs !== ss && (Ds.set(ss, Cs), qs.set(Cs, ss)), Cs
    }
    const ws = ss => qs.get(ss);
    const Xs = ["get", "getKey", "getAll", "getAllKeys", "count"],
      As = ["put", "add", "delete", "clear"],
      Ss = new Map;

    function us(ss, Cs) {
      if (!(ss instanceof IDBDatabase) || Cs in ss || "string" !== typeof Cs) return;
      if (Ss.get(Cs)) return Ss.get(Cs);
      const ts = Cs.replace(/FromIndex$/, ""),
        ks = Cs !== ts,
        os = As.includes(ts);
      if (!(ts in (ks ? IDBIndex : IDBObjectStore).prototype) || !os && !Xs.includes(ts)) return;
      const Es = async function(ss) {
        const Cs = this.transaction(ss, os ? "readwrite" : "readonly");
        let Es = Cs.store;
        for (var Ps = arguments.length, Os = new Array(Ps > 1 ? Ps - 1 : 0), zs = 1; zs < Ps; zs++) Os[zs - 1] = arguments[zs];
        return ks && (Es = Es.index(Os.shift())), (await Promise.all([Es[ts](...Os), os && Cs.done]))[0]
      };
      return Ss.set(Cs, Es), Es
    }
    fs = (ss => ({
      ...ss,
      get: (Cs, ts, ks) => us(Cs, ts) || ss.get(Cs, ts, ks),
      has: (Cs, ts) => !!us(Cs, ts) || ss.has(Cs, ts)
    }))(fs);
    const ns = "@firebase/installations",
      vs = "0.6.4",
      ls = 1e4,
      Vs = `w:${vs}`,
      Gs = "FIS_v2",
      as = 36e5,
      Fs = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Bs = new Es.d("installations", "Installations", Fs);

    function bs(ss) {
      return ss instanceof Es.e && ss.code.includes("request-failed")
    }

    function cs(ss) {
      let {
        projectId: Cs
      } = ss;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Cs}/installations`
    }

    function Ks(ss) {
      return {
        token: ss.token,
        requestStatus: 2,
        expiresIn: (Cs = ss.expiresIn, Number(Cs.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Cs
    }
    async function Rs(ss, Cs) {
      const ts = (await Cs.json()).error;
      return Bs.create("request-failed", {
        requestName: ss,
        serverCode: ts.code,
        serverMessage: ts.message,
        serverStatus: ts.status
      })
    }

    function Ls(ss) {
      let {
        apiKey: Cs
      } = ss;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Cs
      })
    }

    function gs(ss, Cs) {
      let {
        refreshToken: ts
      } = Cs;
      const ks = Ls(ss);
      return ks.append("Authorization", function(ss) {
        return `${Gs} ${ss}`
      }(ts)), ks
    }
    async function Us(ss) {
      const Cs = await ss();
      return Cs.status >= 500 && Cs.status < 600 ? ss() : Cs
    }

    function ys(ss) {
      return new Promise((Cs => {
        setTimeout(Cs, ss)
      }))
    }
    const Ws = /^[cdef][\w-]{21}$/;

    function is() {
      try {
        const ss = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ss), ss[0] = 112 + ss[0] % 16;
        const Cs = function(ss) {
          const Cs = (ts = ss, btoa(String.fromCharCode(...ts)).replace(/\+/g, "-").replace(/\//g, "_"));
          var ts;
          return Cs.substr(0, 22)
        }(ss);
        return Ws.test(Cs) ? Cs : ""
      } catch (ss) {
        return ""
      }
    }

    function rs(ss) {
      return `${ss.appName}!${ss.appId}`
    }
    const Zs = new Map;

    function Qs(ss, Cs) {
      const ts = rs(ss);
      Is(ts, Cs),
        function(ss, Cs) {
          const ts = ds();
          ts && ts.postMessage({
            key: ss,
            fid: Cs
          });
          es()
        }(ts, Cs)
    }

    function Is(ss, Cs) {
      const ts = Zs.get(ss);
      if (ts)
        for (const ks of ts) ks(Cs)
    }
    let Ys = null;

    function ds() {
      return !Ys && "BroadcastChannel" in self && (Ys = new BroadcastChannel("[Firebase] FID Change"), Ys.onmessage = ss => {
        Is(ss.data.key, ss.data.fid)
      }), Ys
    }

    function es() {
      0 === Zs.size && Ys && (Ys.close(), Ys = null)
    }
    const Ns = "firebase-installations-store";
    let ms = null;

    function sC() {
      return ms || (ms = function(ss, Cs) {
        let {
          blocked: ts,
          upgrade: ks,
          blocking: os,
          terminated: Es
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Ps = indexedDB.open(ss, Cs),
          Os = Ms(Ps);
        return ks && Ps.addEventListener("upgradeneeded", (ss => {
          ks(Ms(Ps.result), ss.oldVersion, ss.newVersion, Ms(Ps.transaction))
        })), ts && Ps.addEventListener("blocked", (() => ts())), Os.then((ss => {
          Es && ss.addEventListener("close", (() => Es())), os && ss.addEventListener("versionchange", (() => os()))
        })).catch((() => {})), Os
      }("firebase-installations-database", 1, {
        upgrade: (ss, Cs) => {
          if (0 === Cs) ss.createObjectStore(Ns)
        }
      })), ms
    }
    async function CC(ss, Cs) {
      const ts = rs(ss),
        ks = (await sC()).transaction(Ns, "readwrite"),
        os = ks.objectStore(Ns),
        Es = await os.get(ts);
      return await os.put(Cs, ts), await ks.done, Es && Es.fid === Cs.fid || Qs(ss, Cs.fid), Cs
    }
    async function tC(ss) {
      const Cs = rs(ss),
        ts = (await sC()).transaction(Ns, "readwrite");
      await ts.objectStore(Ns).delete(Cs), await ts.done
    }
    async function kC(ss, Cs) {
      const ts = rs(ss),
        ks = (await sC()).transaction(Ns, "readwrite"),
        os = ks.objectStore(Ns),
        Es = await os.get(ts),
        Ps = Cs(Es);
      return void 0 === Ps ? await os.delete(ts) : await os.put(Ps, ts), await ks.done, !Ps || Es && Es.fid === Ps.fid || Qs(ss, Ps.fid), Ps
    }
    async function oC(ss) {
      let Cs;
      const ts = await kC(ss.appConfig, (ts => {
        const ks = function(ss) {
            const Cs = ss || {
              fid: is(),
              registrationStatus: 0
            };
            return OC(Cs)
          }(ts),
          os = function(ss, Cs) {
            if (0 === Cs.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Cs,
                  registrationPromise: Promise.reject(Bs.create("app-offline"))
                }
              }
              const ts = {
                  fid: Cs.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                ks = async function(ss, Cs) {
                  try {
                    const ts = await async function(ss, Cs) {
                      let {
                        appConfig: ts,
                        heartbeatServiceProvider: ks
                      } = ss, {
                        fid: os
                      } = Cs;
                      const Es = cs(ts),
                        Ps = Ls(ts),
                        Os = ks.getImmediate({
                          optional: !0
                        });
                      if (Os) {
                        const ss = await Os.getHeartbeatsHeader();
                        ss && Ps.append("x-firebase-client", ss)
                      }
                      const zs = {
                          fid: os,
                          authVersion: Gs,
                          appId: ts.appId,
                          sdkVersion: Vs
                        },
                        hs = {
                          method: "POST",
                          headers: Ps,
                          body: JSON.stringify(zs)
                        },
                        ps = await Us((() => fetch(Es, hs)));
                      if (ps.ok) {
                        const ss = await ps.json();
                        return {
                          fid: ss.fid || os,
                          registrationStatus: 2,
                          refreshToken: ss.refreshToken,
                          authToken: Ks(ss.authToken)
                        }
                      }
                      throw await Rs("Create Installation", ps)
                    }(ss, Cs);
                    return CC(ss.appConfig, ts)
                  } catch (ts) {
                    throw bs(ts) && 409 === ts.customData.serverCode ? await tC(ss.appConfig) : await CC(ss.appConfig, {
                      fid: Cs.fid,
                      registrationStatus: 0
                    }), ts
                  }
                }(ss, ts);
              return {
                installationEntry: ts,
                registrationPromise: ks
              }
            }
            return 1 === Cs.registrationStatus ? {
              installationEntry: Cs,
              registrationPromise: EC(ss)
            } : {
              installationEntry: Cs
            }
          }(ss, ks);
        return Cs = os.registrationPromise, os.installationEntry
      }));
      return "" === ts.fid ? {
        installationEntry: await Cs
      } : {
        installationEntry: ts,
        registrationPromise: Cs
      }
    }
    async function EC(ss) {
      let Cs = await PC(ss.appConfig);
      for (; 1 === Cs.registrationStatus;) await ys(100), Cs = await PC(ss.appConfig);
      if (0 === Cs.registrationStatus) {
        const {
          installationEntry: Cs,
          registrationPromise: ts
        } = await oC(ss);
        return ts || Cs
      }
      return Cs
    }

    function PC(ss) {
      return kC(ss, (ss => {
        if (!ss) throw Bs.create("installation-not-found");
        return OC(ss)
      }))
    }

    function OC(ss) {
      return 1 === (Cs = ss).registrationStatus && Cs.registrationTime + ls < Date.now() ? {
        fid: ss.fid,
        registrationStatus: 0
      } : ss;
      var Cs
    }
    async function zC(ss, Cs) {
      let {
        appConfig: ts,
        heartbeatServiceProvider: ks
      } = ss;
      const os = function(ss, Cs) {
          let {
            fid: ts
          } = Cs;
          return `${cs(ss)}/${ts}/authTokens:generate`
        }(ts, Cs),
        Es = gs(ts, Cs),
        Ps = ks.getImmediate({
          optional: !0
        });
      if (Ps) {
        const ss = await Ps.getHeartbeatsHeader();
        ss && Es.append("x-firebase-client", ss)
      }
      const Os = {
          installation: {
            sdkVersion: Vs,
            appId: ts.appId
          }
        },
        zs = {
          method: "POST",
          headers: Es,
          body: JSON.stringify(Os)
        },
        hs = await Us((() => fetch(os, zs)));
      if (hs.ok) {
        return Ks(await hs.json())
      }
      throw await Rs("Generate Auth Token", hs)
    }
    async function hC(ss) {
      let Cs, ts = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const ks = await kC(ss.appConfig, (ks => {
        if (!xC(ks)) throw Bs.create("not-registered");
        const os = ks.authToken;
        if (!ts && function(ss) {
            return 2 === ss.requestStatus && ! function(ss) {
              const Cs = Date.now();
              return Cs < ss.creationTime || ss.creationTime + ss.expiresIn < Cs + as
            }(ss)
          }(os)) return ks;
        if (1 === os.requestStatus) return Cs = async function(ss, Cs) {
          let ts = await pC(ss.appConfig);
          for (; 1 === ts.authToken.requestStatus;) await ys(100), ts = await pC(ss.appConfig);
          const ks = ts.authToken;
          return 0 === ks.requestStatus ? hC(ss, Cs) : ks
        }(ss, ts), ks;
        {
          if (!navigator.onLine) throw Bs.create("app-offline");
          const ts = function(ss) {
            const Cs = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ss), {
              authToken: Cs
            })
          }(ks);
          return Cs = async function(ss, Cs) {
            try {
              const ts = await zC(ss, Cs),
                ks = Object.assign(Object.assign({}, Cs), {
                  authToken: ts
                });
              return await CC(ss.appConfig, ks), ts
            } catch (ts) {
              if (!bs(ts) || 401 !== ts.customData.serverCode && 404 !== ts.customData.serverCode) {
                const ts = Object.assign(Object.assign({}, Cs), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await CC(ss.appConfig, ts)
              } else await tC(ss.appConfig);
              throw ts
            }
          }(ss, ts), ts
        }
      }));
      return Cs ? await Cs : ks.authToken
    }

    function pC(ss) {
      return kC(ss, (ss => {
        if (!xC(ss)) throw Bs.create("not-registered");
        const Cs = ss.authToken;
        return 1 === (ts = Cs).requestStatus && ts.requestTime + ls < Date.now() ? Object.assign(Object.assign({}, ss), {
          authToken: {
            requestStatus: 0
          }
        }) : ss;
        var ts
      }))
    }

    function xC(ss) {
      return void 0 !== ss && 2 === ss.registrationStatus
    }
    async function DC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const ts = ss;
      await async function(ss) {
        const {
          registrationPromise: Cs
        } = await oC(ss);
        Cs && await Cs
      }(ts);
      return (await hC(ts, Cs)).token
    }

    function qC(ss) {
      return Bs.create("missing-app-config-values", {
        valueName: ss
      })
    }
    const fC = "installations",
      HC = ss => {
        const Cs = ss.getProvider("app").getImmediate(),
          ts = function(ss) {
            if (!ss || !ss.options) throw qC("App Configuration");
            if (!ss.name) throw qC("App Name");
            const Cs = ["projectId", "apiKey", "appId"];
            for (const ts of Cs)
              if (!ss.options[ts]) throw qC(ts);
            return {
              appName: ss.name,
              projectId: ss.options.projectId,
              apiKey: ss.options.apiKey,
              appId: ss.options.appId
            }
          }(Cs);
        return {
          app: Cs,
          appConfig: ts,
          heartbeatServiceProvider: (0, ks.w)(Cs, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      TC = ss => {
        const Cs = ss.getProvider("app").getImmediate(),
          ts = (0, ks.w)(Cs, fC).getImmediate();
        return {
          getId: () => async function(ss) {
            const Cs = ss,
              {
                installationEntry: ts,
                registrationPromise: ks
              } = await oC(Cs);
            return ks ? ks.catch(console.error) : hC(Cs).catch(console.error), ts.fid
          }(ts),
          getToken: ss => DC(ts, ss)
        }
      };
    (0, ks.A)(new Ps.g(fC, HC, "PUBLIC")), (0, ks.A)(new Ps.g("installations-internal", TC, "PRIVATE")), (0, ks.L)(ns, vs), (0, ks.L)(ns, vs, "esm2017");
    const MC = "analytics",
      wC = "https://www.googletagmanager.com/gtag/js",
      XC = new os.i("@firebase/analytics"),
      AC = {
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
      SC = new Es.d("analytics", "Analytics", AC);

    function uC(ss) {
      if (!ss.startsWith(wC)) {
        const Cs = SC.create("invalid-gtag-resource", {
          gtagURL: ss
        });
        return XC.warn(Cs.message), ""
      }
      return ss
    }

    function nC(ss) {
      return Promise.all(ss.map((ss => ss.catch((ss => ss)))))
    }

    function vC(ss, Cs) {
      const ts = function(ss, Cs) {
          let ts;
          return window.trustedTypes && (ts = window.trustedTypes.createPolicy(ss, Cs)), ts
        }("firebase-js-sdk-policy", {
          createScriptURL: uC
        }),
        ks = document.createElement("script"),
        os = `${wC}?l=${ss}&id=${Cs}`;
      ks.src = ts ? null === ts || void 0 === ts ? void 0 : ts.createScriptURL(os) : os, ks.async = !0, document.head.appendChild(ks)
    }

    function lC(ss, Cs, ts, ks) {
      return async function(os) {
        try {
          for (var Es = arguments.length, Ps = new Array(Es > 1 ? Es - 1 : 0), Os = 1; Os < Es; Os++) Ps[Os - 1] = arguments[Os];
          if ("event" === os) {
            const [ks, os] = Ps;
            await async function(ss, Cs, ts, ks, os) {
              try {
                let Es = [];
                if (os && os.send_to) {
                  let ss = os.send_to;
                  Array.isArray(ss) || (ss = [ss]);
                  const ks = await nC(ts);
                  for (const ts of ss) {
                    const ss = ks.find((ss => ss.measurementId === ts)),
                      os = ss && Cs[ss.appId];
                    if (!os) {
                      Es = [];
                      break
                    }
                    Es.push(os)
                  }
                }
                0 === Es.length && (Es = Object.values(Cs)), await Promise.all(Es), ss("event", ks, os || {})
              } catch (Es) {
                XC.error(Es)
              }
            }(ss, Cs, ts, ks, os)
          } else if ("config" === os) {
            const [os, Es] = Ps;
            await async function(ss, Cs, ts, ks, os, Es) {
              const Ps = ks[os];
              try {
                if (Ps) await Cs[Ps];
                else {
                  const ss = (await nC(ts)).find((ss => ss.measurementId === os));
                  ss && await Cs[ss.appId]
                }
              } catch (Os) {
                XC.error(Os)
              }
              ss("config", os, Es)
            }(ss, Cs, ts, ks, os, Es)
          } else if ("consent" === os) {
            const [Cs] = Ps;
            ss("consent", "update", Cs)
          } else if ("get" === os) {
            const [Cs, ts, ks] = Ps;
            ss("get", Cs, ts, ks)
          } else if ("set" === os) {
            const [Cs] = Ps;
            ss("set", Cs)
          } else ss(os, ...Ps)
        } catch (zs) {
          XC.error(zs)
        }
      }
    }
    const VC = new class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ss, this.intervalMillis = Cs
      }
      getThrottleMetadata(ss) {
        return this.throttleMetadata[ss]
      }
      setThrottleMetadata(ss, Cs) {
        this.throttleMetadata[ss] = Cs
      }
      deleteThrottleMetadata(ss) {
        delete this.throttleMetadata[ss]
      }
    };

    function GC(ss) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ss
      })
    }
    async function aC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VC,
        ts = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: ks,
        apiKey: os,
        measurementId: Es
      } = ss.options;
      if (!ks) throw SC.create("no-app-id");
      if (!os) {
        if (Es) return {
          measurementId: Es,
          appId: ks
        };
        throw SC.create("no-api-key")
      }
      const Ps = Cs.getThrottleMetadata(ks) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Os = new BC;
      return setTimeout((async () => {
        Os.abort()
      }), void 0 !== ts ? ts : 6e4), FC({
        appId: ks,
        apiKey: os,
        measurementId: Es
      }, Ps, Os, Cs)
    }
    async function FC(ss, Cs, ts) {
      let {
        throttleEndTimeMillis: ks,
        backoffCount: os
      } = Cs, Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VC;
      var Os;
      const {
        appId: zs,
        measurementId: hs
      } = ss;
      try {
        await
        function(ss, Cs) {
          return new Promise(((ts, ks) => {
            const os = Math.max(Cs - Date.now(), 0),
              Es = setTimeout(ts, os);
            ss.addEventListener((() => {
              clearTimeout(Es), ks(SC.create("fetch-throttle", {
                throttleEndTimeMillis: Cs
              }))
            }))
          }))
        }(ts, ks)
      } catch (ps) {
        if (hs) return XC.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${hs} provided in the "measurementId" field in the local Firebase config. [${null===ps||void 0===ps?void 0:ps.message}]`), {
          appId: zs,
          measurementId: hs
        };
        throw ps
      }
      try {
        const Cs = await async function(ss) {
          var Cs;
          const {
            appId: ts,
            apiKey: ks
          } = ss, os = {
            method: "GET",
            headers: GC(ks)
          }, Es = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", ts), Ps = await fetch(Es, os);
          if (200 !== Ps.status && 304 !== Ps.status) {
            let ss = "";
            try {
              const ts = await Ps.json();
              (null === (Cs = ts.error) || void 0 === Cs ? void 0 : Cs.message) && (ss = ts.error.message)
            } catch (Os) {}
            throw SC.create("config-fetch-failed", {
              httpStatus: Ps.status,
              responseMessage: ss
            })
          }
          return Ps.json()
        }(ss);
        return Ps.deleteThrottleMetadata(zs), Cs
      } catch (ps) {
        const Cs = ps;
        if (! function(ss) {
            if (!(ss instanceof Es.e) || !ss.customData) return !1;
            const Cs = Number(ss.customData.httpStatus);
            return 429 === Cs || 500 === Cs || 503 === Cs || 504 === Cs
          }(Cs)) {
          if (Ps.deleteThrottleMetadata(zs), hs) return XC.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${hs} provided in the "measurementId" field in the local Firebase config. [${null===Cs||void 0===Cs?void 0:Cs.message}]`), {
            appId: zs,
            measurementId: hs
          };
          throw ps
        }
        const ks = 503 === Number(null === (Os = null === Cs || void 0 === Cs ? void 0 : Cs.customData) || void 0 === Os ? void 0 : Os.httpStatus) ? (0, Es.k)(os, Ps.intervalMillis, 30) : (0, Es.k)(os, Ps.intervalMillis),
          xs = {
            throttleEndTimeMillis: Date.now() + ks,
            backoffCount: os + 1
          };
        return Ps.setThrottleMetadata(zs, xs), XC.debug(`Calling attemptFetch again in ${ks} millis`), FC(ss, xs, ts, Ps)
      }
    }
    class BC {
      constructor() {
        this.listeners = []
      }
      addEventListener(ss) {
        this.listeners.push(ss)
      }
      abort() {
        this.listeners.forEach((ss => ss()))
      }
    }
    let bC, cC;

    function KC(ss) {
      cC = ss
    }

    function RC(ss) {
      bC = ss
    }
    async function LC(ss, Cs, ts, ks, os, Ps, Os) {
      var zs;
      const hs = aC(ss);
      hs.then((Cs => {
        ts[Cs.measurementId] = Cs.appId, ss.options.measurementId && Cs.measurementId !== ss.options.measurementId && XC.warn(`The measurement ID in the local Firebase config (${ss.options.measurementId}) does not match the measurement ID fetched from the server (${Cs.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ss => XC.error(ss))), Cs.push(hs);
      const ps = async function() {
        if (!(0, Es.K)()) return XC.warn(SC.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Es.T)()
        } catch (ss) {
          return XC.warn(SC.create("indexeddb-unavailable", {
            errorInfo: null === ss || void 0 === ss ? void 0 : ss.toString()
          }).message), !1
        }
        return !0
      }().then((ss => ss ? ks.getId() : void 0)), [xs, Ds] = await Promise.all([hs, ps]);
      (function(ss) {
        const Cs = window.document.getElementsByTagName("script");
        for (const ts of Object.values(Cs))
          if (ts.src && ts.src.includes(wC) && ts.src.includes(ss)) return ts;
        return null
      })(Ps) || vC(Ps, xs.measurementId), cC && (os("consent", "default", cC), KC(void 0)), os("js", new Date);
      const qs = null !== (zs = null === Os || void 0 === Os ? void 0 : Os.config) && void 0 !== zs ? zs : {};
      return qs.origin = "firebase", qs.update = !0, null != Ds && (qs.firebase_id = Ds), os("config", xs.measurementId, qs), bC && (os("set", bC), RC(void 0)), xs.measurementId
    }
    class gC {
      constructor(ss) {
        this.app = ss
      }
      _delete() {
        return delete UC[this.app.options.appId], Promise.resolve()
      }
    }
    let UC = {},
      yC = [];
    const WC = {};
    let iC, rC, ZC = "dataLayer",
      QC = "gtag",
      JC = !1;

    function IC(ss) {
      if (JC) throw SC.create("already-initialized");
      ss.dataLayerName && (ZC = ss.dataLayerName), ss.gtagName && (QC = ss.gtagName)
    }

    function YC(ss, Cs, ts) {
      ! function() {
        const ss = [];
        if ((0, Es.E)() && ss.push("This is a browser extension environment."), (0, Es.f)() || ss.push("Cookies are not available."), ss.length > 0) {
          const Cs = ss.map(((ss, Cs) => `(${Cs+1}) ${ss}`)).join(" "),
            ts = SC.create("invalid-analytics-context", {
              errorInfo: Cs
            });
          XC.warn(ts.message)
        }
      }();
      const ks = ss.options.appId;
      if (!ks) throw SC.create("no-app-id");
      if (!ss.options.apiKey) {
        if (!ss.options.measurementId) throw SC.create("no-api-key");
        XC.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ss.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != UC[ks]) throw SC.create("already-exists", {
        id: ks
      });
      if (!JC) {
        ! function(ss) {
          let Cs = [];
          Array.isArray(window[ss]) ? Cs = window[ss] : window[ss] = Cs
        }(ZC);
        const {
          wrappedGtag: ss,
          gtagCore: Cs
        } = function(ss, Cs, ts, ks, os) {
          let Es = function() {
            for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
            window[ks].push(arguments)
          };
          return window[os] && "function" === typeof window[os] && (Es = window[os]), window[os] = lC(Es, ss, Cs, ts), {
            gtagCore: Es,
            wrappedGtag: window[os]
          }
        }(UC, yC, WC, ZC, QC);
        rC = ss, iC = Cs, JC = !0
      }
      UC[ks] = LC(ss, yC, WC, Cs, iC, ZC, ts);
      return new gC(ss)
    }

    function dC() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ks.F)();
      ss = (0, Es.B)(ss);
      const Cs = (0, ks.w)(ss, MC);
      return Cs.isInitialized() ? Cs.getImmediate() : eC(ss)
    }

    function eC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const ts = (0, ks.w)(ss, MC);
      if (ts.isInitialized()) {
        const ss = ts.getImmediate();
        if ((0, Es.p)(Cs, ts.getOptions())) return ss;
        throw SC.create("already-initialized")
      }
      return ts.initialize({
        options: Cs
      })
    }
    async function NC() {
      if ((0, Es.E)()) return !1;
      if (!(0, Es.f)()) return !1;
      if (!(0, Es.K)()) return !1;
      try {
        return await (0, Es.T)()
      } catch (ss) {
        return !1
      }
    }

    function mC(ss, Cs, ts) {
      ss = (0, Es.B)(ss), async function(ss, Cs, ts, ks) {
        if (ks && ks.global) return ss("set", {
          screen_name: ts
        }), Promise.resolve();
        ss("config", await Cs, {
          update: !0,
          screen_name: ts
        })
      }(rC, UC[ss.app.options.appId], Cs, ts).catch((ss => XC.error(ss)))
    }
    async function jC(ss) {
      return ss = (0, Es.B)(ss), async function(ss, Cs) {
        const ts = await Cs;
        return new Promise(((Cs, ks) => {
          ss("get", ts, "client_id", (ss => {
            ss || ks(SC.create("no-client-id")), Cs(ss)
          }))
        }))
      }(rC, UC[ss.app.options.appId])
    }

    function st(ss, Cs, ts) {
      ss = (0, Es.B)(ss), async function(ss, Cs, ts, ks) {
        if (ks && ks.global) return ss("set", {
          user_id: ts
        }), Promise.resolve();
        ss("config", await Cs, {
          update: !0,
          user_id: ts
        })
      }(rC, UC[ss.app.options.appId], Cs, ts).catch((ss => XC.error(ss)))
    }

    function Ct(ss, Cs, ts) {
      ss = (0, Es.B)(ss), async function(ss, Cs, ts, ks) {
        if (ks && ks.global) {
          const Cs = {};
          for (const ss of Object.keys(ts)) Cs[`user_properties.${ss}`] = ts[ss];
          return ss("set", Cs), Promise.resolve()
        }
        ss("config", await Cs, {
          update: !0,
          user_properties: ts
        })
      }(rC, UC[ss.app.options.appId], Cs, ts).catch((ss => XC.error(ss)))
    }

    function tt(ss, Cs) {
      ss = (0, Es.B)(ss), async function(ss, Cs) {
        const ts = await ss;
        window[`ga-disable-${ts}`] = !Cs
      }(UC[ss.app.options.appId], Cs).catch((ss => XC.error(ss)))
    }

    function kt(ss) {
      rC ? rC("set", ss) : RC(ss)
    }

    function ot(ss, Cs, ts, ks) {
      ss = (0, Es.B)(ss), async function(ss, Cs, ts, ks, os) {
        if (os && os.global) ss("event", ts, ks);
        else {
          const os = await Cs;
          ss("event", ts, Object.assign(Object.assign({}, ks), {
            send_to: os
          }))
        }
      }(rC, UC[ss.app.options.appId], Cs, ts, ks).catch((ss => XC.error(ss)))
    }

    function Et(ss) {
      rC ? rC("consent", "update", ss) : KC(ss)
    }
    const Pt = "@firebase/analytics",
      Ot = "0.10.0";
    (0, ks.A)(new Ps.g(MC, ((ss, Cs) => {
      let {
        options: ts
      } = Cs;
      return YC(ss.getProvider("app").getImmediate(), ss.getProvider("installations-internal").getImmediate(), ts)
    }), "PUBLIC")), (0, ks.A)(new Ps.g("analytics-internal", (function(ss) {
      try {
        const Cs = ss.getProvider(MC).getImmediate();
        return {
          logEvent: (ss, ts, ks) => ot(Cs, ss, ts, ks)
        }
      } catch (Cs) {
        throw SC.create("interop-component-reg-failed", {
          reason: Cs
        })
      }
    }), "PRIVATE")), (0, ks.L)(Pt, Ot), (0, ks.L)(Pt, Ot, "esm2017")
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);