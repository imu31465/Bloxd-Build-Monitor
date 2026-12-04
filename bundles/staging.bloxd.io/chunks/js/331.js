/*! For license information please see 03psyh.331.b7e469fd.chunk.js.LICENSE.txt */
export const id = 331;
export const ids = [331];
export const modules = {
  44064: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      getAnalytics: () => VM,
      getGoogleAnalyticsClientId: () => mM,
      initializeAnalytics: () => wM,
      isSupported: () => rM,
      logEvent: () => aq,
      setAnalyticsCollectionEnabled: () => qq,
      setConsent: () => Yq,
      setCurrentScreen: () => jM,
      setDefaultEventParameters: () => Pq,
      setUserId: () => sq,
      setUserProperties: () => Mq,
      settings: () => NM
    });
    var Ps = qs(44048),
      as = qs(44060),
      Ys = qs(44055),
      bs = qs(44051);
    let gs, vs;
    const Fs = new WeakMap,
      zs = new WeakMap,
      Xs = new WeakMap,
      ds = new WeakMap,
      os = new WeakMap;
    let Bs = {
      get(ss, Ms, qs) {
        if (ss instanceof IDBTransaction) {
          if ("done" === Ms) return zs.get(ss);
          if ("objectStoreNames" === Ms) return ss.objectStoreNames || Xs.get(ss);
          if ("store" === Ms) return qs.objectStoreNames[1] ? void 0 : qs.objectStore(qs.objectStoreNames[0])
        }
        return Ds(ss[Ms])
      },
      set: (ss, Ms, qs) => (ss[Ms] = qs, !0),
      has: (ss, Ms) => ss instanceof IDBTransaction && ("done" === Ms || "store" === Ms) || Ms in ss
    };

    function Os(ss) {
      return ss !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (vs || (vs = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ss) ? function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        return ss.apply(ts(this), qs), Ds(Fs.get(this))
      } : function() {
        for (var Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        return Ds(ss.apply(ts(this), qs))
      } : function(Ms) {
        for (var qs = arguments.length, Ps = new Array(qs > 1 ? qs - 1 : 0), as = 1; as < qs; as++) Ps[as - 1] = arguments[as];
        const Ys = ss.call(ts(this), Ms, ...Ps);
        return Xs.set(Ys, Ms.sort ? Ms.sort() : [Ms]), Ds(Ys)
      }
    }

    function is(ss) {
      return "function" === typeof ss ? Os(ss) : (ss instanceof IDBTransaction && function(ss) {
        if (zs.has(ss)) return;
        const Ms = new Promise(((Ms, qs) => {
          const Ps = () => {
              ss.removeEventListener("complete", as), ss.removeEventListener("error", Ys), ss.removeEventListener("abort", Ys)
            },
            as = () => {
              Ms(), Ps()
            },
            Ys = () => {
              qs(ss.error || new DOMException("AbortError", "AbortError")), Ps()
            };
          ss.addEventListener("complete", as), ss.addEventListener("error", Ys), ss.addEventListener("abort", Ys)
        }));
        zs.set(ss, Ms)
      }(ss), Ms = ss, (gs || (gs = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ss => Ms instanceof ss)) ? new Proxy(ss, Bs) : ss);
      var Ms
    }

    function Ds(ss) {
      if (ss instanceof IDBRequest) return function(ss) {
        const Ms = new Promise(((Ms, qs) => {
          const Ps = () => {
              ss.removeEventListener("success", as), ss.removeEventListener("error", Ys)
            },
            as = () => {
              Ms(Ds(ss.result)), Ps()
            },
            Ys = () => {
              qs(ss.error), Ps()
            };
          ss.addEventListener("success", as), ss.addEventListener("error", Ys)
        }));
        return Ms.then((Ms => {
          Ms instanceof IDBCursor && Fs.set(Ms, ss)
        })).catch((() => {})), os.set(Ms, ss), Ms
      }(ss);
      if (ds.has(ss)) return ds.get(ss);
      const Ms = is(ss);
      return Ms !== ss && (ds.set(ss, Ms), os.set(Ms, ss)), Ms
    }
    const ts = ss => os.get(ss);
    const Gs = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Zs = ["put", "add", "delete", "clear"],
      Us = new Map;

    function Qs(ss, Ms) {
      if (!(ss instanceof IDBDatabase) || Ms in ss || "string" !== typeof Ms) return;
      if (Us.get(Ms)) return Us.get(Ms);
      const qs = Ms.replace(/FromIndex$/, ""),
        Ps = Ms !== qs,
        as = Zs.includes(qs);
      if (!(qs in (Ps ? IDBIndex : IDBObjectStore).prototype) || !as && !Gs.includes(qs)) return;
      const Ys = async function(ss) {
        const Ms = this.transaction(ss, as ? "readwrite" : "readonly");
        let Ys = Ms.store;
        for (var bs = arguments.length, gs = new Array(bs > 1 ? bs - 1 : 0), vs = 1; vs < bs; vs++) gs[vs - 1] = arguments[vs];
        return Ps && (Ys = Ys.index(gs.shift())), (await Promise.all([Ys[qs](...gs), as && Ms.done]))[0]
      };
      return Us.set(Ms, Ys), Ys
    }
    Bs = (ss => ({
      ...ss,
      get: (Ms, qs, Ps) => Qs(Ms, qs) || ss.get(Ms, qs, Ps),
      has: (Ms, qs) => !!Qs(Ms, qs) || ss.has(Ms, qs)
    }))(Bs);
    const Ws = "@firebase/installations",
      Es = "0.6.4",
      cs = 1e4,
      Ss = `w:${Es}`,
      ps = "FIS_v2",
      Hs = 36e5,
      Ks = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      ns = new Ys.e("installations", "Installations", Ks);

    function Is(ss) {
      return ss instanceof Ys.h && ss.code.includes("request-failed")
    }

    function ks(ss) {
      let {
        projectId: Ms
      } = ss;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Ms}/installations`
    }

    function xs(ss) {
      return {
        token: ss.token,
        requestStatus: 2,
        expiresIn: (Ms = ss.expiresIn, Number(Ms.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Ms
    }
    async function Ls(ss, Ms) {
      const qs = (await Ms.json()).error;
      return ns.create("request-failed", {
        requestName: ss,
        serverCode: qs.code,
        serverMessage: qs.message,
        serverStatus: qs.status
      })
    }

    function Ts(ss) {
      let {
        apiKey: Ms
      } = ss;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Ms
      })
    }

    function ls(ss, Ms) {
      let {
        refreshToken: qs
      } = Ms;
      const Ps = Ts(ss);
      return Ps.append("Authorization", function(ss) {
        return `${ps} ${ss}`
      }(qs)), Ps
    }
    async function As(ss) {
      const Ms = await ss();
      return Ms.status >= 500 && Ms.status < 600 ? ss() : Ms
    }

    function fs(ss) {
      return new Promise((Ms => {
        setTimeout(Ms, ss)
      }))
    }
    const Rs = /^[cdef][\w-]{21}$/;

    function ys() {
      try {
        const ss = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ss), ss[0] = 112 + ss[0] % 16;
        const Ms = function(ss) {
          const Ms = (qs = ss, btoa(String.fromCharCode(...qs)).replace(/\+/g, "-").replace(/\//g, "_"));
          var qs;
          return Ms.substr(0, 22)
        }(ss);
        return Rs.test(Ms) ? Ms : ""
      } catch (ss) {
        return ""
      }
    }

    function Cs(ss) {
      return `${ss.appName}!${ss.appId}`
    }
    const es = new Map;

    function hs(ss, Ms) {
      const qs = Cs(ss);
      Ns(qs, Ms),
        function(ss, Ms) {
          const qs = Vs();
          qs && qs.postMessage({
            key: ss,
            fid: Ms
          });
          ws()
        }(qs, Ms)
    }

    function Ns(ss, Ms) {
      const qs = es.get(ss);
      if (qs)
        for (const Ps of qs) Ps(Ms)
    }
    let us = null;

    function Vs() {
      return !us && "BroadcastChannel" in self && (us = new BroadcastChannel("[Firebase] FID Change"), us.onmessage = ss => {
        Ns(ss.data.key, ss.data.fid)
      }), us
    }

    function ws() {
      0 === es.size && us && (us.close(), us = null)
    }
    const rs = "firebase-installations-store";
    let ms = null;

    function sM() {
      return ms || (ms = function(ss, Ms) {
        let {
          blocked: qs,
          upgrade: Ps,
          blocking: as,
          terminated: Ys
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const bs = indexedDB.open(ss, Ms),
          gs = Ds(bs);
        return Ps && bs.addEventListener("upgradeneeded", (ss => {
          Ps(Ds(bs.result), ss.oldVersion, ss.newVersion, Ds(bs.transaction))
        })), qs && bs.addEventListener("blocked", (() => qs())), gs.then((ss => {
          Ys && ss.addEventListener("close", (() => Ys())), as && ss.addEventListener("versionchange", (() => as()))
        })).catch((() => {})), gs
      }("firebase-installations-database", 1, {
        upgrade: (ss, Ms) => {
          if (0 === Ms) ss.createObjectStore(rs)
        }
      })), ms
    }
    async function MM(ss, Ms) {
      const qs = Cs(ss),
        Ps = (await sM()).transaction(rs, "readwrite"),
        as = Ps.objectStore(rs),
        Ys = await as.get(qs);
      return await as.put(Ms, qs), await Ps.done, Ys && Ys.fid === Ms.fid || hs(ss, Ms.fid), Ms
    }
    async function qM(ss) {
      const Ms = Cs(ss),
        qs = (await sM()).transaction(rs, "readwrite");
      await qs.objectStore(rs).delete(Ms), await qs.done
    }
    async function PM(ss, Ms) {
      const qs = Cs(ss),
        Ps = (await sM()).transaction(rs, "readwrite"),
        as = Ps.objectStore(rs),
        Ys = await as.get(qs),
        bs = Ms(Ys);
      return void 0 === bs ? await as.delete(qs) : await as.put(bs, qs), await Ps.done, !bs || Ys && Ys.fid === bs.fid || hs(ss, bs.fid), bs
    }
    async function aM(ss) {
      let Ms;
      const qs = await PM(ss.appConfig, (qs => {
        const Ps = function(ss) {
            const Ms = ss || {
              fid: ys(),
              registrationStatus: 0
            };
            return gM(Ms)
          }(qs),
          as = function(ss, Ms) {
            if (0 === Ms.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Ms,
                  registrationPromise: Promise.reject(ns.create("app-offline"))
                }
              }
              const qs = {
                  fid: Ms.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Ps = async function(ss, Ms) {
                  try {
                    const qs = await async function(ss, Ms) {
                      let {
                        appConfig: qs,
                        heartbeatServiceProvider: Ps
                      } = ss, {
                        fid: as
                      } = Ms;
                      const Ys = ks(qs),
                        bs = Ts(qs),
                        gs = Ps.getImmediate({
                          optional: !0
                        });
                      if (gs) {
                        const ss = await gs.getHeartbeatsHeader();
                        ss && bs.append("x-firebase-client", ss)
                      }
                      const vs = {
                          fid: as,
                          authVersion: ps,
                          appId: qs.appId,
                          sdkVersion: Ss
                        },
                        Fs = {
                          method: "POST",
                          headers: bs,
                          body: JSON.stringify(vs)
                        },
                        zs = await As((() => fetch(Ys, Fs)));
                      if (zs.ok) {
                        const ss = await zs.json();
                        return {
                          fid: ss.fid || as,
                          registrationStatus: 2,
                          refreshToken: ss.refreshToken,
                          authToken: xs(ss.authToken)
                        }
                      }
                      throw await Ls("Create Installation", zs)
                    }(ss, Ms);
                    return MM(ss.appConfig, qs)
                  } catch (qs) {
                    throw Is(qs) && 409 === qs.customData.serverCode ? await qM(ss.appConfig) : await MM(ss.appConfig, {
                      fid: Ms.fid,
                      registrationStatus: 0
                    }), qs
                  }
                }(ss, qs);
              return {
                installationEntry: qs,
                registrationPromise: Ps
              }
            }
            return 1 === Ms.registrationStatus ? {
              installationEntry: Ms,
              registrationPromise: YM(ss)
            } : {
              installationEntry: Ms
            }
          }(ss, Ps);
        return Ms = as.registrationPromise, as.installationEntry
      }));
      return "" === qs.fid ? {
        installationEntry: await Ms
      } : {
        installationEntry: qs,
        registrationPromise: Ms
      }
    }
    async function YM(ss) {
      let Ms = await bM(ss.appConfig);
      for (; 1 === Ms.registrationStatus;) await fs(100), Ms = await bM(ss.appConfig);
      if (0 === Ms.registrationStatus) {
        const {
          installationEntry: Ms,
          registrationPromise: qs
        } = await aM(ss);
        return qs || Ms
      }
      return Ms
    }

    function bM(ss) {
      return PM(ss, (ss => {
        if (!ss) throw ns.create("installation-not-found");
        return gM(ss)
      }))
    }

    function gM(ss) {
      return 1 === (Ms = ss).registrationStatus && Ms.registrationTime + cs < Date.now() ? {
        fid: ss.fid,
        registrationStatus: 0
      } : ss;
      var Ms
    }
    async function vM(ss, Ms) {
      let {
        appConfig: qs,
        heartbeatServiceProvider: Ps
      } = ss;
      const as = function(ss, Ms) {
          let {
            fid: qs
          } = Ms;
          return `${ks(ss)}/${qs}/authTokens:generate`
        }(qs, Ms),
        Ys = ls(qs, Ms),
        bs = Ps.getImmediate({
          optional: !0
        });
      if (bs) {
        const ss = await bs.getHeartbeatsHeader();
        ss && Ys.append("x-firebase-client", ss)
      }
      const gs = {
          installation: {
            sdkVersion: Ss,
            appId: qs.appId
          }
        },
        vs = {
          method: "POST",
          headers: Ys,
          body: JSON.stringify(gs)
        },
        Fs = await As((() => fetch(as, vs)));
      if (Fs.ok) {
        return xs(await Fs.json())
      }
      throw await Ls("Generate Auth Token", Fs)
    }
    async function FM(ss) {
      let Ms, qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ps = await PM(ss.appConfig, (Ps => {
        if (!XM(Ps)) throw ns.create("not-registered");
        const as = Ps.authToken;
        if (!qs && function(ss) {
            return 2 === ss.requestStatus && ! function(ss) {
              const Ms = Date.now();
              return Ms < ss.creationTime || ss.creationTime + ss.expiresIn < Ms + Hs
            }(ss)
          }(as)) return Ps;
        if (1 === as.requestStatus) return Ms = async function(ss, Ms) {
          let qs = await zM(ss.appConfig);
          for (; 1 === qs.authToken.requestStatus;) await fs(100), qs = await zM(ss.appConfig);
          const Ps = qs.authToken;
          return 0 === Ps.requestStatus ? FM(ss, Ms) : Ps
        }(ss, qs), Ps;
        {
          if (!navigator.onLine) throw ns.create("app-offline");
          const qs = function(ss) {
            const Ms = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ss), {
              authToken: Ms
            })
          }(Ps);
          return Ms = async function(ss, Ms) {
            try {
              const qs = await vM(ss, Ms),
                Ps = Object.assign(Object.assign({}, Ms), {
                  authToken: qs
                });
              return await MM(ss.appConfig, Ps), qs
            } catch (qs) {
              if (!Is(qs) || 401 !== qs.customData.serverCode && 404 !== qs.customData.serverCode) {
                const qs = Object.assign(Object.assign({}, Ms), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await MM(ss.appConfig, qs)
              } else await qM(ss.appConfig);
              throw qs
            }
          }(ss, qs), qs
        }
      }));
      return Ms ? await Ms : Ps.authToken
    }

    function zM(ss) {
      return PM(ss, (ss => {
        if (!XM(ss)) throw ns.create("not-registered");
        const Ms = ss.authToken;
        return 1 === (qs = Ms).requestStatus && qs.requestTime + cs < Date.now() ? Object.assign(Object.assign({}, ss), {
          authToken: {
            requestStatus: 0
          }
        }) : ss;
        var qs
      }))
    }

    function XM(ss) {
      return void 0 !== ss && 2 === ss.registrationStatus
    }
    async function dM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const qs = ss;
      await async function(ss) {
        const {
          registrationPromise: Ms
        } = await aM(ss);
        Ms && await Ms
      }(qs);
      return (await FM(qs, Ms)).token
    }

    function oM(ss) {
      return ns.create("missing-app-config-values", {
        valueName: ss
      })
    }
    const BM = "installations",
      OM = ss => {
        const Ms = ss.getProvider("app").getImmediate(),
          qs = function(ss) {
            if (!ss || !ss.options) throw oM("App Configuration");
            if (!ss.name) throw oM("App Name");
            const Ms = ["projectId", "apiKey", "appId"];
            for (const qs of Ms)
              if (!ss.options[qs]) throw oM(qs);
            return {
              appName: ss.name,
              projectId: ss.options.projectId,
              apiKey: ss.options.apiKey,
              appId: ss.options.appId
            }
          }(Ms);
        return {
          app: Ms,
          appConfig: qs,
          heartbeatServiceProvider: (0, Ps.v)(Ms, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      JM = ss => {
        const Ms = ss.getProvider("app").getImmediate(),
          qs = (0, Ps.v)(Ms, BM).getImmediate();
        return {
          getId: () => async function(ss) {
            const Ms = ss,
              {
                installationEntry: qs,
                registrationPromise: Ps
              } = await aM(Ms);
            return Ps ? Ps.catch(console.error) : FM(Ms).catch(console.error), qs.fid
          }(qs),
          getToken: ss => dM(qs, ss)
        }
      };
    (0, Ps.y)(new bs.d(BM, OM, "PUBLIC")), (0, Ps.y)(new bs.d("installations-internal", JM, "PRIVATE")), (0, Ps.W)(Ws, Es), (0, Ps.W)(Ws, Es, "esm2017");
    const iM = "analytics",
      DM = "https://www.googletagmanager.com/gtag/js",
      tM = new as.f("@firebase/analytics"),
      GM = {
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
      ZM = new Ys.e("analytics", "Analytics", GM);

    function UM(ss) {
      if (!ss.startsWith(DM)) {
        const Ms = ZM.create("invalid-gtag-resource", {
          gtagURL: ss
        });
        return tM.warn(Ms.message), ""
      }
      return ss
    }

    function QM(ss) {
      return Promise.all(ss.map((ss => ss.catch((ss => ss)))))
    }

    function WM(ss, Ms) {
      const qs = function(ss, Ms) {
          let qs;
          return window.trustedTypes && (qs = window.trustedTypes.createPolicy(ss, Ms)), qs
        }("firebase-js-sdk-policy", {
          createScriptURL: UM
        }),
        Ps = document.createElement("script"),
        as = `${DM}?l=${ss}&id=${Ms}`;
      Ps.src = qs ? null === qs || void 0 === qs ? void 0 : qs.createScriptURL(as) : as, Ps.async = !0, document.head.appendChild(Ps)
    }

    function EM(ss, Ms, qs, Ps) {
      return async function(as) {
        try {
          for (var Ys = arguments.length, bs = new Array(Ys > 1 ? Ys - 1 : 0), gs = 1; gs < Ys; gs++) bs[gs - 1] = arguments[gs];
          if ("event" === as) {
            const [Ps, as] = bs;
            await async function(ss, Ms, qs, Ps, as) {
              try {
                let Ys = [];
                if (as && as.send_to) {
                  let ss = as.send_to;
                  Array.isArray(ss) || (ss = [ss]);
                  const Ps = await QM(qs);
                  for (const qs of ss) {
                    const ss = Ps.find((ss => ss.measurementId === qs)),
                      as = ss && Ms[ss.appId];
                    if (!as) {
                      Ys = [];
                      break
                    }
                    Ys.push(as)
                  }
                }
                0 === Ys.length && (Ys = Object.values(Ms)), await Promise.all(Ys), ss("event", Ps, as || {})
              } catch (Ys) {
                tM.error(Ys)
              }
            }(ss, Ms, qs, Ps, as)
          } else if ("config" === as) {
            const [as, Ys] = bs;
            await async function(ss, Ms, qs, Ps, as, Ys) {
              const bs = Ps[as];
              try {
                if (bs) await Ms[bs];
                else {
                  const ss = (await QM(qs)).find((ss => ss.measurementId === as));
                  ss && await Ms[ss.appId]
                }
              } catch (gs) {
                tM.error(gs)
              }
              ss("config", as, Ys)
            }(ss, Ms, qs, Ps, as, Ys)
          } else if ("consent" === as) {
            const [Ms] = bs;
            ss("consent", "update", Ms)
          } else if ("get" === as) {
            const [Ms, qs, Ps] = bs;
            ss("get", Ms, qs, Ps)
          } else if ("set" === as) {
            const [Ms] = bs;
            ss("set", Ms)
          } else ss(as, ...bs)
        } catch (vs) {
          tM.error(vs)
        }
      }
    }
    const cM = new class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ss, this.intervalMillis = Ms
      }
      getThrottleMetadata(ss) {
        return this.throttleMetadata[ss]
      }
      setThrottleMetadata(ss, Ms) {
        this.throttleMetadata[ss] = Ms
      }
      deleteThrottleMetadata(ss) {
        delete this.throttleMetadata[ss]
      }
    };

    function SM(ss) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ss
      })
    }
    async function pM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cM,
        qs = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Ps,
        apiKey: as,
        measurementId: Ys
      } = ss.options;
      if (!Ps) throw ZM.create("no-app-id");
      if (!as) {
        if (Ys) return {
          measurementId: Ys,
          appId: Ps
        };
        throw ZM.create("no-api-key")
      }
      const bs = Ms.getThrottleMetadata(Ps) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        gs = new KM;
      return setTimeout((async () => {
        gs.abort()
      }), void 0 !== qs ? qs : 6e4), HM({
        appId: Ps,
        apiKey: as,
        measurementId: Ys
      }, bs, gs, Ms)
    }
    async function HM(ss, Ms, qs) {
      let {
        throttleEndTimeMillis: Ps,
        backoffCount: as
      } = Ms, bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cM;
      var gs;
      const {
        appId: vs,
        measurementId: Fs
      } = ss;
      try {
        await
        function(ss, Ms) {
          return new Promise(((qs, Ps) => {
            const as = Math.max(Ms - Date.now(), 0),
              Ys = setTimeout(qs, as);
            ss.addEventListener((() => {
              clearTimeout(Ys), Ps(ZM.create("fetch-throttle", {
                throttleEndTimeMillis: Ms
              }))
            }))
          }))
        }(qs, Ps)
      } catch (zs) {
        if (Fs) return tM.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Fs} provided in the "measurementId" field in the local Firebase config. [${null===zs||void 0===zs?void 0:zs.message}]`), {
          appId: vs,
          measurementId: Fs
        };
        throw zs
      }
      try {
        const Ms = await async function(ss) {
          var Ms;
          const {
            appId: qs,
            apiKey: Ps
          } = ss, as = {
            method: "GET",
            headers: SM(Ps)
          }, Ys = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", qs), bs = await fetch(Ys, as);
          if (200 !== bs.status && 304 !== bs.status) {
            let ss = "";
            try {
              const qs = await bs.json();
              (null === (Ms = qs.error) || void 0 === Ms ? void 0 : Ms.message) && (ss = qs.error.message)
            } catch (gs) {}
            throw ZM.create("config-fetch-failed", {
              httpStatus: bs.status,
              responseMessage: ss
            })
          }
          return bs.json()
        }(ss);
        return bs.deleteThrottleMetadata(vs), Ms
      } catch (zs) {
        const Ms = zs;
        if (! function(ss) {
            if (!(ss instanceof Ys.h) || !ss.customData) return !1;
            const Ms = Number(ss.customData.httpStatus);
            return 429 === Ms || 500 === Ms || 503 === Ms || 504 === Ms
          }(Ms)) {
          if (bs.deleteThrottleMetadata(vs), Fs) return tM.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Fs} provided in the "measurementId" field in the local Firebase config. [${null===Ms||void 0===Ms?void 0:Ms.message}]`), {
            appId: vs,
            measurementId: Fs
          };
          throw zs
        }
        const Ps = 503 === Number(null === (gs = null === Ms || void 0 === Ms ? void 0 : Ms.customData) || void 0 === gs ? void 0 : gs.httpStatus) ? (0, Ys.t)(as, bs.intervalMillis, 30) : (0, Ys.t)(as, bs.intervalMillis),
          Xs = {
            throttleEndTimeMillis: Date.now() + Ps,
            backoffCount: as + 1
          };
        return bs.setThrottleMetadata(vs, Xs), tM.debug(`Calling attemptFetch again in ${Ps} millis`), HM(ss, Xs, qs, bs)
      }
    }
    class KM {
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
    let nM, IM;

    function kM(ss) {
      IM = ss
    }

    function xM(ss) {
      nM = ss
    }
    async function LM(ss, Ms, qs, Ps, as, bs, gs) {
      var vs;
      const Fs = pM(ss);
      Fs.then((Ms => {
        qs[Ms.measurementId] = Ms.appId, ss.options.measurementId && Ms.measurementId !== ss.options.measurementId && tM.warn(`The measurement ID in the local Firebase config (${ss.options.measurementId}) does not match the measurement ID fetched from the server (${Ms.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ss => tM.error(ss))), Ms.push(Fs);
      const zs = async function() {
        if (!(0, Ys.P)()) return tM.warn(ZM.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Ys.Y)()
        } catch (ss) {
          return tM.warn(ZM.create("indexeddb-unavailable", {
            errorInfo: null === ss || void 0 === ss ? void 0 : ss.toString()
          }).message), !1
        }
        return !0
      }().then((ss => ss ? Ps.getId() : void 0)), [Xs, ds] = await Promise.all([Fs, zs]);
      (function(ss) {
        const Ms = window.document.getElementsByTagName("script");
        for (const qs of Object.values(Ms))
          if (qs.src && qs.src.includes(DM) && qs.src.includes(ss)) return qs;
        return null
      })(bs) || WM(bs, Xs.measurementId), IM && (as("consent", "default", IM), kM(void 0)), as("js", new Date);
      const os = null !== (vs = null === gs || void 0 === gs ? void 0 : gs.config) && void 0 !== vs ? vs : {};
      return os.origin = "firebase", os.update = !0, null != ds && (os.firebase_id = ds), as("config", Xs.measurementId, os), nM && (as("set", nM), xM(void 0)), Xs.measurementId
    }
    class TM {
      constructor(ss) {
        this.app = ss
      }
      _delete() {
        return delete lM[this.app.options.appId], Promise.resolve()
      }
    }
    let lM = {},
      AM = [];
    const fM = {};
    let RM, yM, CM = "dataLayer",
      eM = "gtag",
      hM = !1;

    function NM(ss) {
      if (hM) throw ZM.create("already-initialized");
      ss.dataLayerName && (CM = ss.dataLayerName), ss.gtagName && (eM = ss.gtagName)
    }

    function uM(ss, Ms, qs) {
      ! function() {
        const ss = [];
        if ((0, Ys.J)() && ss.push("This is a browser extension environment."), (0, Ys.l)() || ss.push("Cookies are not available."), ss.length > 0) {
          const Ms = ss.map(((ss, Ms) => `(${Ms+1}) ${ss}`)).join(" "),
            qs = ZM.create("invalid-analytics-context", {
              errorInfo: Ms
            });
          tM.warn(qs.message)
        }
      }();
      const Ps = ss.options.appId;
      if (!Ps) throw ZM.create("no-app-id");
      if (!ss.options.apiKey) {
        if (!ss.options.measurementId) throw ZM.create("no-api-key");
        tM.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ss.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != lM[Ps]) throw ZM.create("already-exists", {
        id: Ps
      });
      if (!hM) {
        ! function(ss) {
          let Ms = [];
          Array.isArray(window[ss]) ? Ms = window[ss] : window[ss] = Ms
        }(CM);
        const {
          wrappedGtag: ss,
          gtagCore: Ms
        } = function(ss, Ms, qs, Ps, as) {
          let Ys = function() {
            for (var ss = arguments.length, Ms = new Array(ss), qs = 0; qs < ss; qs++) Ms[qs] = arguments[qs];
            window[Ps].push(arguments)
          };
          return window[as] && "function" === typeof window[as] && (Ys = window[as]), window[as] = EM(Ys, ss, Ms, qs), {
            gtagCore: Ys,
            wrappedGtag: window[as]
          }
        }(lM, AM, fM, CM, eM);
        yM = ss, RM = Ms, hM = !0
      }
      lM[Ps] = LM(ss, AM, fM, Ms, RM, CM, qs);
      return new TM(ss)
    }

    function VM() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ps.M)();
      ss = (0, Ys.G)(ss);
      const Ms = (0, Ps.v)(ss, iM);
      return Ms.isInitialized() ? Ms.getImmediate() : wM(ss)
    }

    function wM(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const qs = (0, Ps.v)(ss, iM);
      if (qs.isInitialized()) {
        const ss = qs.getImmediate();
        if ((0, Ys.y)(Ms, qs.getOptions())) return ss;
        throw ZM.create("already-initialized")
      }
      return qs.initialize({
        options: Ms
      })
    }
    async function rM() {
      if ((0, Ys.J)()) return !1;
      if (!(0, Ys.l)()) return !1;
      if (!(0, Ys.P)()) return !1;
      try {
        return await (0, Ys.Y)()
      } catch (ss) {
        return !1
      }
    }

    function jM(ss, Ms, qs) {
      ss = (0, Ys.G)(ss), async function(ss, Ms, qs, Ps) {
        if (Ps && Ps.global) return ss("set", {
          screen_name: qs
        }), Promise.resolve();
        ss("config", await Ms, {
          update: !0,
          screen_name: qs
        })
      }(yM, lM[ss.app.options.appId], Ms, qs).catch((ss => tM.error(ss)))
    }
    async function mM(ss) {
      return ss = (0, Ys.G)(ss), async function(ss, Ms) {
        const qs = await Ms;
        return new Promise(((Ms, Ps) => {
          ss("get", qs, "client_id", (ss => {
            ss || Ps(ZM.create("no-client-id")), Ms(ss)
          }))
        }))
      }(yM, lM[ss.app.options.appId])
    }

    function sq(ss, Ms, qs) {
      ss = (0, Ys.G)(ss), async function(ss, Ms, qs, Ps) {
        if (Ps && Ps.global) return ss("set", {
          user_id: qs
        }), Promise.resolve();
        ss("config", await Ms, {
          update: !0,
          user_id: qs
        })
      }(yM, lM[ss.app.options.appId], Ms, qs).catch((ss => tM.error(ss)))
    }

    function Mq(ss, Ms, qs) {
      ss = (0, Ys.G)(ss), async function(ss, Ms, qs, Ps) {
        if (Ps && Ps.global) {
          const Ms = {};
          for (const ss of Object.keys(qs)) Ms[`user_properties.${ss}`] = qs[ss];
          return ss("set", Ms), Promise.resolve()
        }
        ss("config", await Ms, {
          update: !0,
          user_properties: qs
        })
      }(yM, lM[ss.app.options.appId], Ms, qs).catch((ss => tM.error(ss)))
    }

    function qq(ss, Ms) {
      ss = (0, Ys.G)(ss), async function(ss, Ms) {
        const qs = await ss;
        window[`ga-disable-${qs}`] = !Ms
      }(lM[ss.app.options.appId], Ms).catch((ss => tM.error(ss)))
    }

    function Pq(ss) {
      yM ? yM("set", ss) : xM(ss)
    }

    function aq(ss, Ms, qs, Ps) {
      ss = (0, Ys.G)(ss), async function(ss, Ms, qs, Ps, as) {
        if (as && as.global) ss("event", qs, Ps);
        else {
          const as = await Ms;
          ss("event", qs, Object.assign(Object.assign({}, Ps), {
            send_to: as
          }))
        }
      }(yM, lM[ss.app.options.appId], Ms, qs, Ps).catch((ss => tM.error(ss)))
    }

    function Yq(ss) {
      yM ? yM("consent", "update", ss) : kM(ss)
    }
    const bq = "@firebase/analytics",
      gq = "0.10.0";
    (0, Ps.y)(new bs.d(iM, ((ss, Ms) => {
      let {
        options: qs
      } = Ms;
      return uM(ss.getProvider("app").getImmediate(), ss.getProvider("installations-internal").getImmediate(), qs)
    }), "PUBLIC")), (0, Ps.y)(new bs.d("analytics-internal", (function(ss) {
      try {
        const Ms = ss.getProvider(iM).getImmediate();
        return {
          logEvent: (ss, qs, Ps) => aq(Ms, ss, qs, Ps)
        }
      } catch (Ms) {
        throw ZM.create("interop-component-reg-failed", {
          reason: Ms
        })
      }
    }), "PRIVATE")), (0, Ps.W)(bq, gq), (0, Ps.W)(bq, gq, "esm2017")
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);