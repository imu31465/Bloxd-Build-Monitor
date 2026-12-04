/*! For license information please see d74n7s.332.d3bc09ec.chunk.js.LICENSE.txt */
export const id = 332;
export const ids = [332];
export const modules = {
  44290: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      getAnalytics: () => nj,
      getGoogleAnalyticsClientId: () => Dj,
      initializeAnalytics: () => Mj,
      isSupported: () => tj,
      logEvent: () => fd,
      setAnalyticsCollectionEnabled: () => dd,
      setConsent: () => Jd,
      setCurrentScreen: () => hj,
      setDefaultEventParameters: () => xd,
      setUserId: () => sd,
      setUserProperties: () => jd,
      settings: () => kj
    });
    var fs = xs(44264),
      Bs = xs(44283),
      Gs = xs(44279),
      Ys = xs(44271);
    let Xs, rs;
    const Es = new WeakMap,
      qs = new WeakMap,
      Ns = new WeakMap,
      Ks = new WeakMap,
      ws = new WeakMap;
    let Ls = {
      get(ss, ds, xs) {
        if (ss instanceof IDBTransaction) {
          if ("done" === ds) return qs.get(ss);
          if ("objectStoreNames" === ds) return ss.objectStoreNames || Ns.get(ss);
          if ("store" === ds) return xs.objectStoreNames[1] ? void 0 : xs.objectStore(xs.objectStoreNames[0])
        }
        return is(ss[ds])
      },
      set: (ss, ds, xs) => (ss[ds] = xs, !0),
      has: (ss, ds) => ss instanceof IDBTransaction && ("done" === ds || "store" === ds) || ds in ss
    };

    function Vs(ss) {
      return ss !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (rs || (rs = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ss) ? function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        return ss.apply(Os(this), xs), is(Es.get(this))
      } : function() {
        for (var ds = arguments.length, xs = new Array(ds), fs = 0; fs < ds; fs++) xs[fs] = arguments[fs];
        return is(ss.apply(Os(this), xs))
      } : function(ds) {
        for (var xs = arguments.length, fs = new Array(xs > 1 ? xs - 1 : 0), Bs = 1; Bs < xs; Bs++) fs[Bs - 1] = arguments[Bs];
        const Gs = ss.call(Os(this), ds, ...fs);
        return Ns.set(Gs, ds.sort ? ds.sort() : [ds]), is(Gs)
      }
    }

    function Fs(ss) {
      return "function" === typeof ss ? Vs(ss) : (ss instanceof IDBTransaction && function(ss) {
        if (qs.has(ss)) return;
        const ds = new Promise(((ds, xs) => {
          const fs = () => {
              ss.removeEventListener("complete", Bs), ss.removeEventListener("error", Gs), ss.removeEventListener("abort", Gs)
            },
            Bs = () => {
              ds(), fs()
            },
            Gs = () => {
              xs(ss.error || new DOMException("AbortError", "AbortError")), fs()
            };
          ss.addEventListener("complete", Bs), ss.addEventListener("error", Gs), ss.addEventListener("abort", Gs)
        }));
        qs.set(ss, ds)
      }(ss), ds = ss, (Xs || (Xs = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ss => ds instanceof ss)) ? new Proxy(ss, Ls) : ss);
      var ds
    }

    function is(ss) {
      if (ss instanceof IDBRequest) return function(ss) {
        const ds = new Promise(((ds, xs) => {
          const fs = () => {
              ss.removeEventListener("success", Bs), ss.removeEventListener("error", Gs)
            },
            Bs = () => {
              ds(is(ss.result)), fs()
            },
            Gs = () => {
              xs(ss.error), fs()
            };
          ss.addEventListener("success", Bs), ss.addEventListener("error", Gs)
        }));
        return ds.then((ds => {
          ds instanceof IDBCursor && Es.set(ds, ss)
        })).catch((() => {})), ws.set(ds, ss), ds
      }(ss);
      if (Ks.has(ss)) return Ks.get(ss);
      const ds = Fs(ss);
      return ds !== ss && (Ks.set(ss, ds), ws.set(ds, ss)), ds
    }
    const Os = ss => ws.get(ss);
    const ps = ["get", "getKey", "getAll", "getAllKeys", "count"],
      us = ["put", "add", "delete", "clear"],
      gs = new Map;

    function es(ss, ds) {
      if (!(ss instanceof IDBDatabase) || ds in ss || "string" !== typeof ds) return;
      if (gs.get(ds)) return gs.get(ds);
      const xs = ds.replace(/FromIndex$/, ""),
        fs = ds !== xs,
        Bs = us.includes(xs);
      if (!(xs in (fs ? IDBIndex : IDBObjectStore).prototype) || !Bs && !ps.includes(xs)) return;
      const Gs = async function(ss) {
        const ds = this.transaction(ss, Bs ? "readwrite" : "readonly");
        let Gs = ds.store;
        for (var Ys = arguments.length, Xs = new Array(Ys > 1 ? Ys - 1 : 0), rs = 1; rs < Ys; rs++) Xs[rs - 1] = arguments[rs];
        return fs && (Gs = Gs.index(Xs.shift())), (await Promise.all([Gs[xs](...Xs), Bs && ds.done]))[0]
      };
      return gs.set(ds, Gs), Gs
    }
    Ls = (ss => ({
      ...ss,
      get: (ds, xs, fs) => es(ds, xs) || ss.get(ds, xs, fs),
      has: (ds, xs) => !!es(ds, xs) || ss.has(ds, xs)
    }))(Ls);
    const Rs = "@firebase/installations",
      Ss = "0.6.4",
      bs = 1e4,
      Ws = `w:${Ss}`,
      cs = "FIS_v2",
      Hs = 36e5,
      vs = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Us = new Gs.g("installations", "Installations", vs);

    function Ts(ss) {
      return ss instanceof Gs.i && ss.code.includes("request-failed")
    }

    function ys(ss) {
      let {
        projectId: ds
      } = ss;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${ds}/installations`
    }

    function Zs(ss) {
      return {
        token: ss.token,
        requestStatus: 2,
        expiresIn: (ds = ss.expiresIn, Number(ds.replace("s", "000"))),
        creationTime: Date.now()
      };
      var ds
    }
    async function Cs(ss, ds) {
      const xs = (await ds.json()).error;
      return Us.create("request-failed", {
        requestName: ss,
        serverCode: xs.code,
        serverMessage: xs.message,
        serverStatus: xs.status
      })
    }

    function As(ss) {
      let {
        apiKey: ds
      } = ss;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": ds
      })
    }

    function zs(ss, ds) {
      let {
        refreshToken: xs
      } = ds;
      const fs = As(ss);
      return fs.append("Authorization", function(ss) {
        return `${cs} ${ss}`
      }(xs)), fs
    }
    async function as(ss) {
      const ds = await ss();
      return ds.status >= 500 && ds.status < 600 ? ss() : ds
    }

    function ls(ss) {
      return new Promise((ds => {
        setTimeout(ds, ss)
      }))
    }
    const os = /^[cdef][\w-]{21}$/;

    function ms() {
      try {
        const ss = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ss), ss[0] = 112 + ss[0] % 16;
        const ds = function(ss) {
          const ds = (xs = ss, btoa(String.fromCharCode(...xs)).replace(/\+/g, "-").replace(/\//g, "_"));
          var xs;
          return ds.substr(0, 22)
        }(ss);
        return os.test(ds) ? ds : ""
      } catch (ss) {
        return ""
      }
    }

    function Is(ss) {
      return `${ss.appName}!${ss.appId}`
    }
    const Qs = new Map;

    function ks(ss, ds) {
      const xs = Is(ss);
      Ps(xs, ds),
        function(ss, ds) {
          const xs = Ms();
          xs && xs.postMessage({
            key: ss,
            fid: ds
          });
          ts()
        }(xs, ds)
    }

    function Ps(ss, ds) {
      const xs = Qs.get(ss);
      if (xs)
        for (const fs of xs) fs(ds)
    }
    let ns = null;

    function Ms() {
      return !ns && "BroadcastChannel" in self && (ns = new BroadcastChannel("[Firebase] FID Change"), ns.onmessage = ss => {
        Ps(ss.data.key, ss.data.fid)
      }), ns
    }

    function ts() {
      0 === Qs.size && ns && (ns.close(), ns = null)
    }
    const hs = "firebase-installations-store";
    let Ds = null;

    function sj() {
      return Ds || (Ds = function(ss, ds) {
        let {
          blocked: xs,
          upgrade: fs,
          blocking: Bs,
          terminated: Gs
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Ys = indexedDB.open(ss, ds),
          Xs = is(Ys);
        return fs && Ys.addEventListener("upgradeneeded", (ss => {
          fs(is(Ys.result), ss.oldVersion, ss.newVersion, is(Ys.transaction))
        })), xs && Ys.addEventListener("blocked", (() => xs())), Xs.then((ss => {
          Gs && ss.addEventListener("close", (() => Gs())), Bs && ss.addEventListener("versionchange", (() => Bs()))
        })).catch((() => {})), Xs
      }("firebase-installations-database", 1, {
        upgrade: (ss, ds) => {
          if (0 === ds) ss.createObjectStore(hs)
        }
      })), Ds
    }
    async function jj(ss, ds) {
      const xs = Is(ss),
        fs = (await sj()).transaction(hs, "readwrite"),
        Bs = fs.objectStore(hs),
        Gs = await Bs.get(xs);
      return await Bs.put(ds, xs), await fs.done, Gs && Gs.fid === ds.fid || ks(ss, ds.fid), ds
    }
    async function dj(ss) {
      const ds = Is(ss),
        xs = (await sj()).transaction(hs, "readwrite");
      await xs.objectStore(hs).delete(ds), await xs.done
    }
    async function xj(ss, ds) {
      const xs = Is(ss),
        fs = (await sj()).transaction(hs, "readwrite"),
        Bs = fs.objectStore(hs),
        Gs = await Bs.get(xs),
        Ys = ds(Gs);
      return void 0 === Ys ? await Bs.delete(xs) : await Bs.put(Ys, xs), await fs.done, !Ys || Gs && Gs.fid === Ys.fid || ks(ss, Ys.fid), Ys
    }
    async function fj(ss) {
      let ds;
      const xs = await xj(ss.appConfig, (xs => {
        const fs = function(ss) {
            const ds = ss || {
              fid: ms(),
              registrationStatus: 0
            };
            return Gj(ds)
          }(xs),
          Bs = function(ss, ds) {
            if (0 === ds.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: ds,
                  registrationPromise: Promise.reject(Us.create("app-offline"))
                }
              }
              const xs = {
                  fid: ds.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                fs = async function(ss, ds) {
                  try {
                    const xs = await async function(ss, ds) {
                      let {
                        appConfig: xs,
                        heartbeatServiceProvider: fs
                      } = ss, {
                        fid: Bs
                      } = ds;
                      const Gs = ys(xs),
                        Ys = As(xs),
                        Xs = fs.getImmediate({
                          optional: !0
                        });
                      if (Xs) {
                        const ss = await Xs.getHeartbeatsHeader();
                        ss && Ys.append("x-firebase-client", ss)
                      }
                      const rs = {
                          fid: Bs,
                          authVersion: cs,
                          appId: xs.appId,
                          sdkVersion: Ws
                        },
                        Es = {
                          method: "POST",
                          headers: Ys,
                          body: JSON.stringify(rs)
                        },
                        qs = await as((() => fetch(Gs, Es)));
                      if (qs.ok) {
                        const ss = await qs.json();
                        return {
                          fid: ss.fid || Bs,
                          registrationStatus: 2,
                          refreshToken: ss.refreshToken,
                          authToken: Zs(ss.authToken)
                        }
                      }
                      throw await Cs("Create Installation", qs)
                    }(ss, ds);
                    return jj(ss.appConfig, xs)
                  } catch (xs) {
                    throw Ts(xs) && 409 === xs.customData.serverCode ? await dj(ss.appConfig) : await jj(ss.appConfig, {
                      fid: ds.fid,
                      registrationStatus: 0
                    }), xs
                  }
                }(ss, xs);
              return {
                installationEntry: xs,
                registrationPromise: fs
              }
            }
            return 1 === ds.registrationStatus ? {
              installationEntry: ds,
              registrationPromise: Jj(ss)
            } : {
              installationEntry: ds
            }
          }(ss, fs);
        return ds = Bs.registrationPromise, Bs.installationEntry
      }));
      return "" === xs.fid ? {
        installationEntry: await ds
      } : {
        installationEntry: xs,
        registrationPromise: ds
      }
    }
    async function Jj(ss) {
      let ds = await Bj(ss.appConfig);
      for (; 1 === ds.registrationStatus;) await ls(100), ds = await Bj(ss.appConfig);
      if (0 === ds.registrationStatus) {
        const {
          installationEntry: ds,
          registrationPromise: xs
        } = await fj(ss);
        return xs || ds
      }
      return ds
    }

    function Bj(ss) {
      return xj(ss, (ss => {
        if (!ss) throw Us.create("installation-not-found");
        return Gj(ss)
      }))
    }

    function Gj(ss) {
      return 1 === (ds = ss).registrationStatus && ds.registrationTime + bs < Date.now() ? {
        fid: ss.fid,
        registrationStatus: 0
      } : ss;
      var ds
    }
    async function Yj(ss, ds) {
      let {
        appConfig: xs,
        heartbeatServiceProvider: fs
      } = ss;
      const Bs = function(ss, ds) {
          let {
            fid: xs
          } = ds;
          return `${ys(ss)}/${xs}/authTokens:generate`
        }(xs, ds),
        Gs = zs(xs, ds),
        Ys = fs.getImmediate({
          optional: !0
        });
      if (Ys) {
        const ss = await Ys.getHeartbeatsHeader();
        ss && Gs.append("x-firebase-client", ss)
      }
      const Xs = {
          installation: {
            sdkVersion: Ws,
            appId: xs.appId
          }
        },
        rs = {
          method: "POST",
          headers: Gs,
          body: JSON.stringify(Xs)
        },
        Es = await as((() => fetch(Bs, rs)));
      if (Es.ok) {
        return Zs(await Es.json())
      }
      throw await Cs("Generate Auth Token", Es)
    }
    async function Xj(ss) {
      let ds, xs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const fs = await xj(ss.appConfig, (fs => {
        if (!Ej(fs)) throw Us.create("not-registered");
        const Bs = fs.authToken;
        if (!xs && function(ss) {
            return 2 === ss.requestStatus && ! function(ss) {
              const ds = Date.now();
              return ds < ss.creationTime || ss.creationTime + ss.expiresIn < ds + Hs
            }(ss)
          }(Bs)) return fs;
        if (1 === Bs.requestStatus) return ds = async function(ss, ds) {
          let xs = await rj(ss.appConfig);
          for (; 1 === xs.authToken.requestStatus;) await ls(100), xs = await rj(ss.appConfig);
          const fs = xs.authToken;
          return 0 === fs.requestStatus ? Xj(ss, ds) : fs
        }(ss, xs), fs;
        {
          if (!navigator.onLine) throw Us.create("app-offline");
          const xs = function(ss) {
            const ds = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ss), {
              authToken: ds
            })
          }(fs);
          return ds = async function(ss, ds) {
            try {
              const xs = await Yj(ss, ds),
                fs = Object.assign(Object.assign({}, ds), {
                  authToken: xs
                });
              return await jj(ss.appConfig, fs), xs
            } catch (xs) {
              if (!Ts(xs) || 401 !== xs.customData.serverCode && 404 !== xs.customData.serverCode) {
                const xs = Object.assign(Object.assign({}, ds), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await jj(ss.appConfig, xs)
              } else await dj(ss.appConfig);
              throw xs
            }
          }(ss, xs), xs
        }
      }));
      return ds ? await ds : fs.authToken
    }

    function rj(ss) {
      return xj(ss, (ss => {
        if (!Ej(ss)) throw Us.create("not-registered");
        const ds = ss.authToken;
        return 1 === (xs = ds).requestStatus && xs.requestTime + bs < Date.now() ? Object.assign(Object.assign({}, ss), {
          authToken: {
            requestStatus: 0
          }
        }) : ss;
        var xs
      }))
    }

    function Ej(ss) {
      return void 0 !== ss && 2 === ss.registrationStatus
    }
    async function qj(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const xs = ss;
      await async function(ss) {
        const {
          registrationPromise: ds
        } = await fj(ss);
        ds && await ds
      }(xs);
      return (await Xj(xs, ds)).token
    }

    function Nj(ss) {
      return Us.create("missing-app-config-values", {
        valueName: ss
      })
    }
    const Kj = "installations",
      wj = ss => {
        const ds = ss.getProvider("app").getImmediate(),
          xs = function(ss) {
            if (!ss || !ss.options) throw Nj("App Configuration");
            if (!ss.name) throw Nj("App Name");
            const ds = ["projectId", "apiKey", "appId"];
            for (const xs of ds)
              if (!ss.options[xs]) throw Nj(xs);
            return {
              appName: ss.name,
              projectId: ss.options.projectId,
              apiKey: ss.options.apiKey,
              appId: ss.options.appId
            }
          }(ds);
        return {
          app: ds,
          appConfig: xs,
          heartbeatServiceProvider: (0, fs.y)(ds, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Lj = ss => {
        const ds = ss.getProvider("app").getImmediate(),
          xs = (0, fs.y)(ds, Kj).getImmediate();
        return {
          getId: () => async function(ss) {
            const ds = ss,
              {
                installationEntry: xs,
                registrationPromise: fs
              } = await fj(ds);
            return fs ? fs.catch(console.error) : Xj(ds).catch(console.error), xs.fid
          }(xs),
          getToken: ss => qj(xs, ss)
        }
      };
    (0, fs.z)(new Ys.f(Kj, wj, "PUBLIC")), (0, fs.z)(new Ys.f("installations-internal", Lj, "PRIVATE")), (0, fs.T)(Rs, Ss), (0, fs.T)(Rs, Ss, "esm2017");
    const Vj = "analytics",
      Fj = "https://www.googletagmanager.com/gtag/js",
      ij = new Bs.e("@firebase/analytics"),
      Oj = {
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
      pj = new Gs.g("analytics", "Analytics", Oj);

    function uj(ss) {
      if (!ss.startsWith(Fj)) {
        const ds = pj.create("invalid-gtag-resource", {
          gtagURL: ss
        });
        return ij.warn(ds.message), ""
      }
      return ss
    }

    function gj(ss) {
      return Promise.all(ss.map((ss => ss.catch((ss => ss)))))
    }

    function ej(ss, ds) {
      const xs = function(ss, ds) {
          let xs;
          return window.trustedTypes && (xs = window.trustedTypes.createPolicy(ss, ds)), xs
        }("firebase-js-sdk-policy", {
          createScriptURL: uj
        }),
        fs = document.createElement("script"),
        Bs = `${Fj}?l=${ss}&id=${ds}`;
      fs.src = xs ? null === xs || void 0 === xs ? void 0 : xs.createScriptURL(Bs) : Bs, fs.async = !0, document.head.appendChild(fs)
    }

    function Rj(ss, ds, xs, fs) {
      return async function(Bs) {
        try {
          for (var Gs = arguments.length, Ys = new Array(Gs > 1 ? Gs - 1 : 0), Xs = 1; Xs < Gs; Xs++) Ys[Xs - 1] = arguments[Xs];
          if ("event" === Bs) {
            const [fs, Bs] = Ys;
            await async function(ss, ds, xs, fs, Bs) {
              try {
                let Gs = [];
                if (Bs && Bs.send_to) {
                  let ss = Bs.send_to;
                  Array.isArray(ss) || (ss = [ss]);
                  const fs = await gj(xs);
                  for (const xs of ss) {
                    const ss = fs.find((ss => ss.measurementId === xs)),
                      Bs = ss && ds[ss.appId];
                    if (!Bs) {
                      Gs = [];
                      break
                    }
                    Gs.push(Bs)
                  }
                }
                0 === Gs.length && (Gs = Object.values(ds)), await Promise.all(Gs), ss("event", fs, Bs || {})
              } catch (Gs) {
                ij.error(Gs)
              }
            }(ss, ds, xs, fs, Bs)
          } else if ("config" === Bs) {
            const [Bs, Gs] = Ys;
            await async function(ss, ds, xs, fs, Bs, Gs) {
              const Ys = fs[Bs];
              try {
                if (Ys) await ds[Ys];
                else {
                  const ss = (await gj(xs)).find((ss => ss.measurementId === Bs));
                  ss && await ds[ss.appId]
                }
              } catch (Xs) {
                ij.error(Xs)
              }
              ss("config", Bs, Gs)
            }(ss, ds, xs, fs, Bs, Gs)
          } else if ("consent" === Bs) {
            const [ds] = Ys;
            ss("consent", "update", ds)
          } else if ("get" === Bs) {
            const [ds, xs, fs] = Ys;
            ss("get", ds, xs, fs)
          } else if ("set" === Bs) {
            const [ds] = Ys;
            ss("set", ds)
          } else ss(Bs, ...Ys)
        } catch (rs) {
          ij.error(rs)
        }
      }
    }
    const Sj = new class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ss, this.intervalMillis = ds
      }
      getThrottleMetadata(ss) {
        return this.throttleMetadata[ss]
      }
      setThrottleMetadata(ss, ds) {
        this.throttleMetadata[ss] = ds
      }
      deleteThrottleMetadata(ss) {
        delete this.throttleMetadata[ss]
      }
    };

    function bj(ss) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ss
      })
    }
    async function Wj(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sj,
        xs = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: fs,
        apiKey: Bs,
        measurementId: Gs
      } = ss.options;
      if (!fs) throw pj.create("no-app-id");
      if (!Bs) {
        if (Gs) return {
          measurementId: Gs,
          appId: fs
        };
        throw pj.create("no-api-key")
      }
      const Ys = ds.getThrottleMetadata(fs) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Xs = new Hj;
      return setTimeout((async () => {
        Xs.abort()
      }), void 0 !== xs ? xs : 6e4), cj({
        appId: fs,
        apiKey: Bs,
        measurementId: Gs
      }, Ys, Xs, ds)
    }
    async function cj(ss, ds, xs) {
      let {
        throttleEndTimeMillis: fs,
        backoffCount: Bs
      } = ds, Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sj;
      var Xs;
      const {
        appId: rs,
        measurementId: Es
      } = ss;
      try {
        await
        function(ss, ds) {
          return new Promise(((xs, fs) => {
            const Bs = Math.max(ds - Date.now(), 0),
              Gs = setTimeout(xs, Bs);
            ss.addEventListener((() => {
              clearTimeout(Gs), fs(pj.create("fetch-throttle", {
                throttleEndTimeMillis: ds
              }))
            }))
          }))
        }(xs, fs)
      } catch (qs) {
        if (Es) return ij.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Es} provided in the "measurementId" field in the local Firebase config. [${null===qs||void 0===qs?void 0:qs.message}]`), {
          appId: rs,
          measurementId: Es
        };
        throw qs
      }
      try {
        const ds = await async function(ss) {
          var ds;
          const {
            appId: xs,
            apiKey: fs
          } = ss, Bs = {
            method: "GET",
            headers: bj(fs)
          }, Gs = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", xs), Ys = await fetch(Gs, Bs);
          if (200 !== Ys.status && 304 !== Ys.status) {
            let ss = "";
            try {
              const xs = await Ys.json();
              (null === (ds = xs.error) || void 0 === ds ? void 0 : ds.message) && (ss = xs.error.message)
            } catch (Xs) {}
            throw pj.create("config-fetch-failed", {
              httpStatus: Ys.status,
              responseMessage: ss
            })
          }
          return Ys.json()
        }(ss);
        return Ys.deleteThrottleMetadata(rs), ds
      } catch (qs) {
        const ds = qs;
        if (! function(ss) {
            if (!(ss instanceof Gs.i) || !ss.customData) return !1;
            const ds = Number(ss.customData.httpStatus);
            return 429 === ds || 500 === ds || 503 === ds || 504 === ds
          }(ds)) {
          if (Ys.deleteThrottleMetadata(rs), Es) return ij.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Es} provided in the "measurementId" field in the local Firebase config. [${null===ds||void 0===ds?void 0:ds.message}]`), {
            appId: rs,
            measurementId: Es
          };
          throw qs
        }
        const fs = 503 === Number(null === (Xs = null === ds || void 0 === ds ? void 0 : ds.customData) || void 0 === Xs ? void 0 : Xs.httpStatus) ? (0, Gs.t)(Bs, Ys.intervalMillis, 30) : (0, Gs.t)(Bs, Ys.intervalMillis),
          Ns = {
            throttleEndTimeMillis: Date.now() + fs,
            backoffCount: Bs + 1
          };
        return Ys.setThrottleMetadata(rs, Ns), ij.debug(`Calling attemptFetch again in ${fs} millis`), cj(ss, Ns, xs, Ys)
      }
    }
    class Hj {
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
    let vj, Uj;

    function Tj(ss) {
      Uj = ss
    }

    function yj(ss) {
      vj = ss
    }
    async function Zj(ss, ds, xs, fs, Bs, Ys, Xs) {
      var rs;
      const Es = Wj(ss);
      Es.then((ds => {
        xs[ds.measurementId] = ds.appId, ss.options.measurementId && ds.measurementId !== ss.options.measurementId && ij.warn(`The measurement ID in the local Firebase config (${ss.options.measurementId}) does not match the measurement ID fetched from the server (${ds.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ss => ij.error(ss))), ds.push(Es);
      const qs = async function() {
        if (!(0, Gs.W)()) return ij.warn(pj.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Gs.jb)()
        } catch (ss) {
          return ij.warn(pj.create("indexeddb-unavailable", {
            errorInfo: null === ss || void 0 === ss ? void 0 : ss.toString()
          }).message), !1
        }
        return !0
      }().then((ss => ss ? fs.getId() : void 0)), [Ns, Ks] = await Promise.all([Es, qs]);
      (function(ss) {
        const ds = window.document.getElementsByTagName("script");
        for (const xs of Object.values(ds))
          if (xs.src && xs.src.includes(Fj) && xs.src.includes(ss)) return xs;
        return null
      })(Ys) || ej(Ys, Ns.measurementId), Uj && (Bs("consent", "default", Uj), Tj(void 0)), Bs("js", new Date);
      const ws = null !== (rs = null === Xs || void 0 === Xs ? void 0 : Xs.config) && void 0 !== rs ? rs : {};
      return ws.origin = "firebase", ws.update = !0, null != Ks && (ws.firebase_id = Ks), Bs("config", Ns.measurementId, ws), vj && (Bs("set", vj), yj(void 0)), Ns.measurementId
    }
    class Cj {
      constructor(ss) {
        this.app = ss
      }
      _delete() {
        return delete Aj[this.app.options.appId], Promise.resolve()
      }
    }
    let Aj = {},
      zj = [];
    const aj = {};
    let lj, oj, mj = "dataLayer",
      Ij = "gtag",
      Qj = !1;

    function kj(ss) {
      if (Qj) throw pj.create("already-initialized");
      ss.dataLayerName && (mj = ss.dataLayerName), ss.gtagName && (Ij = ss.gtagName)
    }

    function Pj(ss, ds, xs) {
      ! function() {
        const ss = [];
        if ((0, Gs.O)() && ss.push("This is a browser extension environment."), (0, Gs.l)() || ss.push("Cookies are not available."), ss.length > 0) {
          const ds = ss.map(((ss, ds) => `(${ds+1}) ${ss}`)).join(" "),
            xs = pj.create("invalid-analytics-context", {
              errorInfo: ds
            });
          ij.warn(xs.message)
        }
      }();
      const fs = ss.options.appId;
      if (!fs) throw pj.create("no-app-id");
      if (!ss.options.apiKey) {
        if (!ss.options.measurementId) throw pj.create("no-api-key");
        ij.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ss.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Aj[fs]) throw pj.create("already-exists", {
        id: fs
      });
      if (!Qj) {
        ! function(ss) {
          let ds = [];
          Array.isArray(window[ss]) ? ds = window[ss] : window[ss] = ds
        }(mj);
        const {
          wrappedGtag: ss,
          gtagCore: ds
        } = function(ss, ds, xs, fs, Bs) {
          let Gs = function() {
            for (var ss = arguments.length, ds = new Array(ss), xs = 0; xs < ss; xs++) ds[xs] = arguments[xs];
            window[fs].push(arguments)
          };
          return window[Bs] && "function" === typeof window[Bs] && (Gs = window[Bs]), window[Bs] = Rj(Gs, ss, ds, xs), {
            gtagCore: Gs,
            wrappedGtag: window[Bs]
          }
        }(Aj, zj, aj, mj, Ij);
        oj = ss, lj = ds, Qj = !0
      }
      Aj[fs] = Zj(ss, zj, aj, ds, lj, mj, xs);
      return new Cj(ss)
    }

    function nj() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fs.I)();
      ss = (0, Gs.K)(ss);
      const ds = (0, fs.y)(ss, Vj);
      return ds.isInitialized() ? ds.getImmediate() : Mj(ss)
    }

    function Mj(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const xs = (0, fs.y)(ss, Vj);
      if (xs.isInitialized()) {
        const ss = xs.getImmediate();
        if ((0, Gs.z)(ds, xs.getOptions())) return ss;
        throw pj.create("already-initialized")
      }
      return xs.initialize({
        options: ds
      })
    }
    async function tj() {
      if ((0, Gs.O)()) return !1;
      if (!(0, Gs.l)()) return !1;
      if (!(0, Gs.W)()) return !1;
      try {
        return await (0, Gs.jb)()
      } catch (ss) {
        return !1
      }
    }

    function hj(ss, ds, xs) {
      ss = (0, Gs.K)(ss), async function(ss, ds, xs, fs) {
        if (fs && fs.global) return ss("set", {
          screen_name: xs
        }), Promise.resolve();
        ss("config", await ds, {
          update: !0,
          screen_name: xs
        })
      }(oj, Aj[ss.app.options.appId], ds, xs).catch((ss => ij.error(ss)))
    }
    async function Dj(ss) {
      return ss = (0, Gs.K)(ss), async function(ss, ds) {
        const xs = await ds;
        return new Promise(((ds, fs) => {
          ss("get", xs, "client_id", (ss => {
            ss || fs(pj.create("no-client-id")), ds(ss)
          }))
        }))
      }(oj, Aj[ss.app.options.appId])
    }

    function sd(ss, ds, xs) {
      ss = (0, Gs.K)(ss), async function(ss, ds, xs, fs) {
        if (fs && fs.global) return ss("set", {
          user_id: xs
        }), Promise.resolve();
        ss("config", await ds, {
          update: !0,
          user_id: xs
        })
      }(oj, Aj[ss.app.options.appId], ds, xs).catch((ss => ij.error(ss)))
    }

    function jd(ss, ds, xs) {
      ss = (0, Gs.K)(ss), async function(ss, ds, xs, fs) {
        if (fs && fs.global) {
          const ds = {};
          for (const ss of Object.keys(xs)) ds[`user_properties.${ss}`] = xs[ss];
          return ss("set", ds), Promise.resolve()
        }
        ss("config", await ds, {
          update: !0,
          user_properties: xs
        })
      }(oj, Aj[ss.app.options.appId], ds, xs).catch((ss => ij.error(ss)))
    }

    function dd(ss, ds) {
      ss = (0, Gs.K)(ss), async function(ss, ds) {
        const xs = await ss;
        window[`ga-disable-${xs}`] = !ds
      }(Aj[ss.app.options.appId], ds).catch((ss => ij.error(ss)))
    }

    function xd(ss) {
      oj ? oj("set", ss) : yj(ss)
    }

    function fd(ss, ds, xs, fs) {
      ss = (0, Gs.K)(ss), async function(ss, ds, xs, fs, Bs) {
        if (Bs && Bs.global) ss("event", xs, fs);
        else {
          const Bs = await ds;
          ss("event", xs, Object.assign(Object.assign({}, fs), {
            send_to: Bs
          }))
        }
      }(oj, Aj[ss.app.options.appId], ds, xs, fs).catch((ss => ij.error(ss)))
    }

    function Jd(ss) {
      oj ? oj("consent", "update", ss) : Tj(ss)
    }
    const Bd = "@firebase/analytics",
      Gd = "0.10.0";
    (0, fs.z)(new Ys.f(Vj, ((ss, ds) => {
      let {
        options: xs
      } = ds;
      return Pj(ss.getProvider("app").getImmediate(), ss.getProvider("installations-internal").getImmediate(), xs)
    }), "PUBLIC")), (0, fs.z)(new Ys.f("analytics-internal", (function(ss) {
      try {
        const ds = ss.getProvider(Vj).getImmediate();
        return {
          logEvent: (ss, xs, fs) => fd(ds, ss, xs, fs)
        }
      } catch (ds) {
        throw pj.create("interop-component-reg-failed", {
          reason: ds
        })
      }
    }), "PRIVATE")), (0, fs.T)(Bd, Gd), (0, fs.T)(Bd, Gd, "esm2017")
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);