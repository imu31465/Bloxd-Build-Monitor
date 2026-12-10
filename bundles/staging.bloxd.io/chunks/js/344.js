/*! For license information please see usu52f.344.07be739d.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  45034: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      getAnalytics: () => Xw,
      getGoogleAnalyticsClientId: () => sG,
      initializeAnalytics: () => Aw,
      isSupported: () => dw,
      logEvent: () => cG,
      setAnalyticsCollectionEnabled: () => uG,
      setConsent: () => EG,
      setCurrentScreen: () => iw,
      setDefaultEventParameters: () => nG,
      setUserId: () => wG,
      setUserProperties: () => GG,
      settings: () => fw
    });
    var us = Gs(45012),
      ns = Gs(45027),
      cs = Gs(45023),
      Es = Gs(45021);
    let Ks, bs;
    const os = new WeakMap,
      Zs = new WeakMap,
      Us = new WeakMap,
      Ps = new WeakMap,
      xs = new WeakMap;
    let qs = {
      get(ss, ws, Gs) {
        if (ss instanceof IDBTransaction) {
          if ("done" === ws) return Zs.get(ss);
          if ("objectStoreNames" === ws) return ss.objectStoreNames || Us.get(ss);
          if ("store" === ws) return Gs.objectStoreNames[1] ? void 0 : Gs.objectStore(Gs.objectStoreNames[0])
        }
        return Ms(ss[ws])
      },
      set: (ss, ws, Gs) => (ss[ws] = Gs, !0),
      has: (ss, ws) => ss instanceof IDBTransaction && ("done" === ws || "store" === ws) || ws in ss
    };

    function ks(ss) {
      return ss !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (bs || (bs = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ss) ? function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        return ss.apply(ls(this), Gs), Ms(os.get(this))
      } : function() {
        for (var ws = arguments.length, Gs = new Array(ws), us = 0; us < ws; us++) Gs[us] = arguments[us];
        return Ms(ss.apply(ls(this), Gs))
      } : function(ws) {
        for (var Gs = arguments.length, us = new Array(Gs > 1 ? Gs - 1 : 0), ns = 1; ns < Gs; ns++) us[ns - 1] = arguments[ns];
        const cs = ss.call(ls(this), ws, ...us);
        return Us.set(cs, ws.sort ? ws.sort() : [ws]), Ms(cs)
      }
    }

    function Qs(ss) {
      return "function" === typeof ss ? ks(ss) : (ss instanceof IDBTransaction && function(ss) {
        if (Zs.has(ss)) return;
        const ws = new Promise(((ws, Gs) => {
          const us = () => {
              ss.removeEventListener("complete", ns), ss.removeEventListener("error", cs), ss.removeEventListener("abort", cs)
            },
            ns = () => {
              ws(), us()
            },
            cs = () => {
              Gs(ss.error || new DOMException("AbortError", "AbortError")), us()
            };
          ss.addEventListener("complete", ns), ss.addEventListener("error", cs), ss.addEventListener("abort", cs)
        }));
        Zs.set(ss, ws)
      }(ss), ws = ss, (Ks || (Ks = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ss => ws instanceof ss)) ? new Proxy(ss, qs) : ss);
      var ws
    }

    function Ms(ss) {
      if (ss instanceof IDBRequest) return function(ss) {
        const ws = new Promise(((ws, Gs) => {
          const us = () => {
              ss.removeEventListener("success", ns), ss.removeEventListener("error", cs)
            },
            ns = () => {
              ws(Ms(ss.result)), us()
            },
            cs = () => {
              Gs(ss.error), us()
            };
          ss.addEventListener("success", ns), ss.addEventListener("error", cs)
        }));
        return ws.then((ws => {
          ws instanceof IDBCursor && os.set(ws, ss)
        })).catch((() => {})), xs.set(ws, ss), ws
      }(ss);
      if (Ps.has(ss)) return Ps.get(ss);
      const ws = Qs(ss);
      return ws !== ss && (Ps.set(ss, ws), xs.set(ws, ss)), ws
    }
    const ls = ss => xs.get(ss);
    const Cs = ["get", "getKey", "getAll", "getAllKeys", "count"],
      ms = ["put", "add", "delete", "clear"],
      gs = new Map;

    function rs(ss, ws) {
      if (!(ss instanceof IDBDatabase) || ws in ss || "string" !== typeof ws) return;
      if (gs.get(ws)) return gs.get(ws);
      const Gs = ws.replace(/FromIndex$/, ""),
        us = ws !== Gs,
        ns = ms.includes(Gs);
      if (!(Gs in (us ? IDBIndex : IDBObjectStore).prototype) || !ns && !Cs.includes(Gs)) return;
      const cs = async function(ss) {
        const ws = this.transaction(ss, ns ? "readwrite" : "readonly");
        let cs = ws.store;
        for (var Es = arguments.length, Ks = new Array(Es > 1 ? Es - 1 : 0), bs = 1; bs < Es; bs++) Ks[bs - 1] = arguments[bs];
        return us && (cs = cs.index(Ks.shift())), (await Promise.all([cs[Gs](...Ks), ns && ws.done]))[0]
      };
      return gs.set(ws, cs), cs
    }
    qs = (ss => ({
      ...ss,
      get: (ws, Gs, us) => rs(ws, Gs) || ss.get(ws, Gs, us),
      has: (ws, Gs) => !!rs(ws, Gs) || ss.has(ws, Gs)
    }))(qs);
    const Ds = "@firebase/installations",
      ys = "0.6.4",
      Fs = 1e4,
      zs = `w:${ys}`,
      Os = "FIS_v2",
      Is = 36e5,
      es = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Bs = new cs.e("installations", "Installations", es);

    function Hs(ss) {
      return ss instanceof cs.f && ss.code.includes("request-failed")
    }

    function Ts(ss) {
      let {
        projectId: ws
      } = ss;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${ws}/installations`
    }

    function hs(ss) {
      return {
        token: ss.token,
        requestStatus: 2,
        expiresIn: (ws = ss.expiresIn, Number(ws.replace("s", "000"))),
        creationTime: Date.now()
      };
      var ws
    }
    async function Ss(ss, ws) {
      const Gs = (await ws.json()).error;
      return Bs.create("request-failed", {
        requestName: ss,
        serverCode: Gs.code,
        serverMessage: Gs.message,
        serverStatus: Gs.status
      })
    }

    function ts(ss) {
      let {
        apiKey: ws
      } = ss;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": ws
      })
    }

    function Rs(ss, ws) {
      let {
        refreshToken: Gs
      } = ws;
      const us = ts(ss);
      return us.append("Authorization", function(ss) {
        return `${Os} ${ss}`
      }(Gs)), us
    }
    async function Ws(ss) {
      const ws = await ss();
      return ws.status >= 500 && ws.status < 600 ? ss() : ws
    }

    function Vs(ss) {
      return new Promise((ws => {
        setTimeout(ws, ss)
      }))
    }
    const Ls = /^[cdef][\w-]{21}$/;

    function ps() {
      try {
        const ss = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ss), ss[0] = 112 + ss[0] % 16;
        const ws = function(ss) {
          const ws = (Gs = ss, btoa(String.fromCharCode(...Gs)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Gs;
          return ws.substr(0, 22)
        }(ss);
        return Ls.test(ws) ? ws : ""
      } catch (ss) {
        return ""
      }
    }

    function vs(ss) {
      return `${ss.appName}!${ss.appId}`
    }
    const Ys = new Map;

    function as(ss, ws) {
      const Gs = vs(ss);
      fs(Gs, ws),
        function(ss, ws) {
          const Gs = Xs();
          Gs && Gs.postMessage({
            key: ss,
            fid: ws
          });
          As()
        }(Gs, ws)
    }

    function fs(ss, ws) {
      const Gs = Ys.get(ss);
      if (Gs)
        for (const us of Gs) us(ws)
    }
    let Ns = null;

    function Xs() {
      return !Ns && "BroadcastChannel" in self && (Ns = new BroadcastChannel("[Firebase] FID Change"), Ns.onmessage = ss => {
        fs(ss.data.key, ss.data.fid)
      }), Ns
    }

    function As() {
      0 === Ys.size && Ns && (Ns.close(), Ns = null)
    }
    const ds = "firebase-installations-store";
    let is = null;

    function sw() {
      return is || (is = function(ss, ws) {
        let {
          blocked: Gs,
          upgrade: us,
          blocking: ns,
          terminated: cs
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Es = indexedDB.open(ss, ws),
          Ks = Ms(Es);
        return us && Es.addEventListener("upgradeneeded", (ss => {
          us(Ms(Es.result), ss.oldVersion, ss.newVersion, Ms(Es.transaction))
        })), Gs && Es.addEventListener("blocked", (() => Gs())), Ks.then((ss => {
          cs && ss.addEventListener("close", (() => cs())), ns && ss.addEventListener("versionchange", (() => ns()))
        })).catch((() => {})), Ks
      }("firebase-installations-database", 1, {
        upgrade: (ss, ws) => {
          if (0 === ws) ss.createObjectStore(ds)
        }
      })), is
    }
    async function ww(ss, ws) {
      const Gs = vs(ss),
        us = (await sw()).transaction(ds, "readwrite"),
        ns = us.objectStore(ds),
        cs = await ns.get(Gs);
      return await ns.put(ws, Gs), await us.done, cs && cs.fid === ws.fid || as(ss, ws.fid), ws
    }
    async function Gw(ss) {
      const ws = vs(ss),
        Gs = (await sw()).transaction(ds, "readwrite");
      await Gs.objectStore(ds).delete(ws), await Gs.done
    }
    async function uw(ss, ws) {
      const Gs = vs(ss),
        us = (await sw()).transaction(ds, "readwrite"),
        ns = us.objectStore(ds),
        cs = await ns.get(Gs),
        Es = ws(cs);
      return void 0 === Es ? await ns.delete(Gs) : await ns.put(Es, Gs), await us.done, !Es || cs && cs.fid === Es.fid || as(ss, Es.fid), Es
    }
    async function nw(ss) {
      let ws;
      const Gs = await uw(ss.appConfig, (Gs => {
        const us = function(ss) {
            const ws = ss || {
              fid: ps(),
              registrationStatus: 0
            };
            return Kw(ws)
          }(Gs),
          ns = function(ss, ws) {
            if (0 === ws.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: ws,
                  registrationPromise: Promise.reject(Bs.create("app-offline"))
                }
              }
              const Gs = {
                  fid: ws.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                us = async function(ss, ws) {
                  try {
                    const Gs = await async function(ss, ws) {
                      let {
                        appConfig: Gs,
                        heartbeatServiceProvider: us
                      } = ss, {
                        fid: ns
                      } = ws;
                      const cs = Ts(Gs),
                        Es = ts(Gs),
                        Ks = us.getImmediate({
                          optional: !0
                        });
                      if (Ks) {
                        const ss = await Ks.getHeartbeatsHeader();
                        ss && Es.append("x-firebase-client", ss)
                      }
                      const bs = {
                          fid: ns,
                          authVersion: Os,
                          appId: Gs.appId,
                          sdkVersion: zs
                        },
                        os = {
                          method: "POST",
                          headers: Es,
                          body: JSON.stringify(bs)
                        },
                        Zs = await Ws((() => fetch(cs, os)));
                      if (Zs.ok) {
                        const ss = await Zs.json();
                        return {
                          fid: ss.fid || ns,
                          registrationStatus: 2,
                          refreshToken: ss.refreshToken,
                          authToken: hs(ss.authToken)
                        }
                      }
                      throw await Ss("Create Installation", Zs)
                    }(ss, ws);
                    return ww(ss.appConfig, Gs)
                  } catch (Gs) {
                    throw Hs(Gs) && 409 === Gs.customData.serverCode ? await Gw(ss.appConfig) : await ww(ss.appConfig, {
                      fid: ws.fid,
                      registrationStatus: 0
                    }), Gs
                  }
                }(ss, Gs);
              return {
                installationEntry: Gs,
                registrationPromise: us
              }
            }
            return 1 === ws.registrationStatus ? {
              installationEntry: ws,
              registrationPromise: Ew(ss)
            } : {
              installationEntry: ws
            }
          }(ss, us);
        return ws = ns.registrationPromise, ns.installationEntry
      }));
      return "" === Gs.fid ? {
        installationEntry: await ws
      } : {
        installationEntry: Gs,
        registrationPromise: ws
      }
    }
    async function Ew(ss) {
      let ws = await Jw(ss.appConfig);
      for (; 1 === ws.registrationStatus;) await Vs(100), ws = await Jw(ss.appConfig);
      if (0 === ws.registrationStatus) {
        const {
          installationEntry: ws,
          registrationPromise: Gs
        } = await nw(ss);
        return Gs || ws
      }
      return ws
    }

    function Jw(ss) {
      return uw(ss, (ss => {
        if (!ss) throw Bs.create("installation-not-found");
        return Kw(ss)
      }))
    }

    function Kw(ss) {
      return 1 === (ws = ss).registrationStatus && ws.registrationTime + Fs < Date.now() ? {
        fid: ss.fid,
        registrationStatus: 0
      } : ss;
      var ws
    }
    async function jw(ss, ws) {
      let {
        appConfig: Gs,
        heartbeatServiceProvider: us
      } = ss;
      const ns = function(ss, ws) {
          let {
            fid: Gs
          } = ws;
          return `${Ts(ss)}/${Gs}/authTokens:generate`
        }(Gs, ws),
        cs = Rs(Gs, ws),
        Es = us.getImmediate({
          optional: !0
        });
      if (Es) {
        const ss = await Es.getHeartbeatsHeader();
        ss && cs.append("x-firebase-client", ss)
      }
      const Ks = {
          installation: {
            sdkVersion: zs,
            appId: Gs.appId
          }
        },
        bs = {
          method: "POST",
          headers: cs,
          body: JSON.stringify(Ks)
        },
        os = await Ws((() => fetch(ns, bs)));
      if (os.ok) {
        return hs(await os.json())
      }
      throw await Ss("Generate Auth Token", os)
    }
    async function bw(ss) {
      let ws, Gs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const us = await uw(ss.appConfig, (us => {
        if (!Zw(us)) throw Bs.create("not-registered");
        const ns = us.authToken;
        if (!Gs && function(ss) {
            return 2 === ss.requestStatus && ! function(ss) {
              const ws = Date.now();
              return ws < ss.creationTime || ss.creationTime + ss.expiresIn < ws + Is
            }(ss)
          }(ns)) return us;
        if (1 === ns.requestStatus) return ws = async function(ss, ws) {
          let Gs = await ow(ss.appConfig);
          for (; 1 === Gs.authToken.requestStatus;) await Vs(100), Gs = await ow(ss.appConfig);
          const us = Gs.authToken;
          return 0 === us.requestStatus ? bw(ss, ws) : us
        }(ss, Gs), us;
        {
          if (!navigator.onLine) throw Bs.create("app-offline");
          const Gs = function(ss) {
            const ws = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ss), {
              authToken: ws
            })
          }(us);
          return ws = async function(ss, ws) {
            try {
              const Gs = await jw(ss, ws),
                us = Object.assign(Object.assign({}, ws), {
                  authToken: Gs
                });
              return await ww(ss.appConfig, us), Gs
            } catch (Gs) {
              if (!Hs(Gs) || 401 !== Gs.customData.serverCode && 404 !== Gs.customData.serverCode) {
                const Gs = Object.assign(Object.assign({}, ws), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await ww(ss.appConfig, Gs)
              } else await Gw(ss.appConfig);
              throw Gs
            }
          }(ss, Gs), Gs
        }
      }));
      return ws ? await ws : us.authToken
    }

    function ow(ss) {
      return uw(ss, (ss => {
        if (!Zw(ss)) throw Bs.create("not-registered");
        const ws = ss.authToken;
        return 1 === (Gs = ws).requestStatus && Gs.requestTime + Fs < Date.now() ? Object.assign(Object.assign({}, ss), {
          authToken: {
            requestStatus: 0
          }
        }) : ss;
        var Gs
      }))
    }

    function Zw(ss) {
      return void 0 !== ss && 2 === ss.registrationStatus
    }
    async function Uw(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Gs = ss;
      await async function(ss) {
        const {
          registrationPromise: ws
        } = await nw(ss);
        ws && await ws
      }(Gs);
      return (await bw(Gs, ws)).token
    }

    function Pw(ss) {
      return Bs.create("missing-app-config-values", {
        valueName: ss
      })
    }
    const xw = "installations",
      qw = ss => {
        const ws = ss.getProvider("app").getImmediate(),
          Gs = function(ss) {
            if (!ss || !ss.options) throw Pw("App Configuration");
            if (!ss.name) throw Pw("App Name");
            const ws = ["projectId", "apiKey", "appId"];
            for (const Gs of ws)
              if (!ss.options[Gs]) throw Pw(Gs);
            return {
              appName: ss.name,
              projectId: ss.options.projectId,
              apiKey: ss.options.apiKey,
              appId: ss.options.appId
            }
          }(ws);
        return {
          app: ws,
          appConfig: Gs,
          heartbeatServiceProvider: (0, us.C)(ws, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      kw = ss => {
        const ws = ss.getProvider("app").getImmediate(),
          Gs = (0, us.C)(ws, xw).getImmediate();
        return {
          getId: () => async function(ss) {
            const ws = ss,
              {
                installationEntry: Gs,
                registrationPromise: us
              } = await nw(ws);
            return us ? us.catch(console.error) : bw(ws).catch(console.error), Gs.fid
          }(Gs),
          getToken: ss => Uw(Gs, ss)
        }
      };
    (0, us.E)(new Es.h(xw, qw, "PUBLIC")), (0, us.E)(new Es.h("installations-internal", kw, "PRIVATE")), (0, us.Y)(Ds, ys), (0, us.Y)(Ds, ys, "esm2017");
    const Qw = "analytics",
      Mw = "https://www.googletagmanager.com/gtag/js",
      lw = new ns.i("@firebase/analytics"),
      Cw = {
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
      mw = new cs.e("analytics", "Analytics", Cw);

    function gw(ss) {
      if (!ss.startsWith(Mw)) {
        const ws = mw.create("invalid-gtag-resource", {
          gtagURL: ss
        });
        return lw.warn(ws.message), ""
      }
      return ss
    }

    function rw(ss) {
      return Promise.all(ss.map((ss => ss.catch((ss => ss)))))
    }

    function Dw(ss, ws) {
      const Gs = function(ss, ws) {
          let Gs;
          return window.trustedTypes && (Gs = window.trustedTypes.createPolicy(ss, ws)), Gs
        }("firebase-js-sdk-policy", {
          createScriptURL: gw
        }),
        us = document.createElement("script"),
        ns = `${Mw}?l=${ss}&id=${ws}`;
      us.src = Gs ? null === Gs || void 0 === Gs ? void 0 : Gs.createScriptURL(ns) : ns, us.async = !0, document.head.appendChild(us)
    }

    function yw(ss, ws, Gs, us) {
      return async function(ns) {
        try {
          for (var cs = arguments.length, Es = new Array(cs > 1 ? cs - 1 : 0), Ks = 1; Ks < cs; Ks++) Es[Ks - 1] = arguments[Ks];
          if ("event" === ns) {
            const [us, ns] = Es;
            await async function(ss, ws, Gs, us, ns) {
              try {
                let cs = [];
                if (ns && ns.send_to) {
                  let ss = ns.send_to;
                  Array.isArray(ss) || (ss = [ss]);
                  const us = await rw(Gs);
                  for (const Gs of ss) {
                    const ss = us.find((ss => ss.measurementId === Gs)),
                      ns = ss && ws[ss.appId];
                    if (!ns) {
                      cs = [];
                      break
                    }
                    cs.push(ns)
                  }
                }
                0 === cs.length && (cs = Object.values(ws)), await Promise.all(cs), ss("event", us, ns || {})
              } catch (cs) {
                lw.error(cs)
              }
            }(ss, ws, Gs, us, ns)
          } else if ("config" === ns) {
            const [ns, cs] = Es;
            await async function(ss, ws, Gs, us, ns, cs) {
              const Es = us[ns];
              try {
                if (Es) await ws[Es];
                else {
                  const ss = (await rw(Gs)).find((ss => ss.measurementId === ns));
                  ss && await ws[ss.appId]
                }
              } catch (Ks) {
                lw.error(Ks)
              }
              ss("config", ns, cs)
            }(ss, ws, Gs, us, ns, cs)
          } else if ("consent" === ns) {
            const [ws] = Es;
            ss("consent", "update", ws)
          } else if ("get" === ns) {
            const [ws, Gs, us] = Es;
            ss("get", ws, Gs, us)
          } else if ("set" === ns) {
            const [ws] = Es;
            ss("set", ws)
          } else ss(ns, ...Es)
        } catch (bs) {
          lw.error(bs)
        }
      }
    }
    const Fw = new class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ss, this.intervalMillis = ws
      }
      getThrottleMetadata(ss) {
        return this.throttleMetadata[ss]
      }
      setThrottleMetadata(ss, ws) {
        this.throttleMetadata[ss] = ws
      }
      deleteThrottleMetadata(ss) {
        delete this.throttleMetadata[ss]
      }
    };

    function zw(ss) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ss
      })
    }
    async function Ow(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fw,
        Gs = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: us,
        apiKey: ns,
        measurementId: cs
      } = ss.options;
      if (!us) throw mw.create("no-app-id");
      if (!ns) {
        if (cs) return {
          measurementId: cs,
          appId: us
        };
        throw mw.create("no-api-key")
      }
      const Es = ws.getThrottleMetadata(us) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Ks = new ew;
      return setTimeout((async () => {
        Ks.abort()
      }), void 0 !== Gs ? Gs : 6e4), Iw({
        appId: us,
        apiKey: ns,
        measurementId: cs
      }, Es, Ks, ws)
    }
    async function Iw(ss, ws, Gs) {
      let {
        throttleEndTimeMillis: us,
        backoffCount: ns
      } = ws, Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fw;
      var Ks;
      const {
        appId: bs,
        measurementId: os
      } = ss;
      try {
        await
        function(ss, ws) {
          return new Promise(((Gs, us) => {
            const ns = Math.max(ws - Date.now(), 0),
              cs = setTimeout(Gs, ns);
            ss.addEventListener((() => {
              clearTimeout(cs), us(mw.create("fetch-throttle", {
                throttleEndTimeMillis: ws
              }))
            }))
          }))
        }(Gs, us)
      } catch (Zs) {
        if (os) return lw.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${os} provided in the "measurementId" field in the local Firebase config. [${null===Zs||void 0===Zs?void 0:Zs.message}]`), {
          appId: bs,
          measurementId: os
        };
        throw Zs
      }
      try {
        const ws = await async function(ss) {
          var ws;
          const {
            appId: Gs,
            apiKey: us
          } = ss, ns = {
            method: "GET",
            headers: zw(us)
          }, cs = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Gs), Es = await fetch(cs, ns);
          if (200 !== Es.status && 304 !== Es.status) {
            let ss = "";
            try {
              const Gs = await Es.json();
              (null === (ws = Gs.error) || void 0 === ws ? void 0 : ws.message) && (ss = Gs.error.message)
            } catch (Ks) {}
            throw mw.create("config-fetch-failed", {
              httpStatus: Es.status,
              responseMessage: ss
            })
          }
          return Es.json()
        }(ss);
        return Es.deleteThrottleMetadata(bs), ws
      } catch (Zs) {
        const ws = Zs;
        if (! function(ss) {
            if (!(ss instanceof cs.f) || !ss.customData) return !1;
            const ws = Number(ss.customData.httpStatus);
            return 429 === ws || 500 === ws || 503 === ws || 504 === ws
          }(ws)) {
          if (Es.deleteThrottleMetadata(bs), os) return lw.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${os} provided in the "measurementId" field in the local Firebase config. [${null===ws||void 0===ws?void 0:ws.message}]`), {
            appId: bs,
            measurementId: os
          };
          throw Zs
        }
        const us = 503 === Number(null === (Ks = null === ws || void 0 === ws ? void 0 : ws.customData) || void 0 === Ks ? void 0 : Ks.httpStatus) ? (0, cs.q)(ns, Es.intervalMillis, 30) : (0, cs.q)(ns, Es.intervalMillis),
          Us = {
            throttleEndTimeMillis: Date.now() + us,
            backoffCount: ns + 1
          };
        return Es.setThrottleMetadata(bs, Us), lw.debug(`Calling attemptFetch again in ${us} millis`), Iw(ss, Us, Gs, Es)
      }
    }
    class ew {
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
    let Bw, Hw;

    function Tw(ss) {
      Hw = ss
    }

    function hw(ss) {
      Bw = ss
    }
    async function Sw(ss, ws, Gs, us, ns, Es, Ks) {
      var bs;
      const os = Ow(ss);
      os.then((ws => {
        Gs[ws.measurementId] = ws.appId, ss.options.measurementId && ws.measurementId !== ss.options.measurementId && lw.warn(`The measurement ID in the local Firebase config (${ss.options.measurementId}) does not match the measurement ID fetched from the server (${ws.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ss => lw.error(ss))), ws.push(os);
      const Zs = async function() {
        if (!(0, cs.P)()) return lw.warn(mw.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, cs._)()
        } catch (ss) {
          return lw.warn(mw.create("indexeddb-unavailable", {
            errorInfo: null === ss || void 0 === ss ? void 0 : ss.toString()
          }).message), !1
        }
        return !0
      }().then((ss => ss ? us.getId() : void 0)), [Us, Ps] = await Promise.all([os, Zs]);
      (function(ss) {
        const ws = window.document.getElementsByTagName("script");
        for (const Gs of Object.values(ws))
          if (Gs.src && Gs.src.includes(Mw) && Gs.src.includes(ss)) return Gs;
        return null
      })(Es) || Dw(Es, Us.measurementId), Hw && (ns("consent", "default", Hw), Tw(void 0)), ns("js", new Date);
      const xs = null !== (bs = null === Ks || void 0 === Ks ? void 0 : Ks.config) && void 0 !== bs ? bs : {};
      return xs.origin = "firebase", xs.update = !0, null != Ps && (xs.firebase_id = Ps), ns("config", Us.measurementId, xs), Bw && (ns("set", Bw), hw(void 0)), Us.measurementId
    }
    class tw {
      constructor(ss) {
        this.app = ss
      }
      _delete() {
        return delete Rw[this.app.options.appId], Promise.resolve()
      }
    }
    let Rw = {},
      Ww = [];
    const Vw = {};
    let Lw, pw, vw = "dataLayer",
      Yw = "gtag",
      aw = !1;

    function fw(ss) {
      if (aw) throw mw.create("already-initialized");
      ss.dataLayerName && (vw = ss.dataLayerName), ss.gtagName && (Yw = ss.gtagName)
    }

    function Nw(ss, ws, Gs) {
      ! function() {
        const ss = [];
        if ((0, cs.L)() && ss.push("This is a browser extension environment."), (0, cs.g)() || ss.push("Cookies are not available."), ss.length > 0) {
          const ws = ss.map(((ss, ws) => `(${ws+1}) ${ss}`)).join(" "),
            Gs = mw.create("invalid-analytics-context", {
              errorInfo: ws
            });
          lw.warn(Gs.message)
        }
      }();
      const us = ss.options.appId;
      if (!us) throw mw.create("no-app-id");
      if (!ss.options.apiKey) {
        if (!ss.options.measurementId) throw mw.create("no-api-key");
        lw.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ss.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Rw[us]) throw mw.create("already-exists", {
        id: us
      });
      if (!aw) {
        ! function(ss) {
          let ws = [];
          Array.isArray(window[ss]) ? ws = window[ss] : window[ss] = ws
        }(vw);
        const {
          wrappedGtag: ss,
          gtagCore: ws
        } = function(ss, ws, Gs, us, ns) {
          let cs = function() {
            for (var ss = arguments.length, ws = new Array(ss), Gs = 0; Gs < ss; Gs++) ws[Gs] = arguments[Gs];
            window[us].push(arguments)
          };
          return window[ns] && "function" === typeof window[ns] && (cs = window[ns]), window[ns] = yw(cs, ss, ws, Gs), {
            gtagCore: cs,
            wrappedGtag: window[ns]
          }
        }(Rw, Ww, Vw, vw, Yw);
        pw = ss, Lw = ws, aw = !0
      }
      Rw[us] = Sw(ss, Ww, Vw, ws, Lw, vw, Gs);
      return new tw(ss)
    }

    function Xw() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, us.Q)();
      ss = (0, cs.E)(ss);
      const ws = (0, us.C)(ss, Qw);
      return ws.isInitialized() ? ws.getImmediate() : Aw(ss)
    }

    function Aw(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Gs = (0, us.C)(ss, Qw);
      if (Gs.isInitialized()) {
        const ss = Gs.getImmediate();
        if ((0, cs.v)(ws, Gs.getOptions())) return ss;
        throw mw.create("already-initialized")
      }
      return Gs.initialize({
        options: ws
      })
    }
    async function dw() {
      if ((0, cs.L)()) return !1;
      if (!(0, cs.g)()) return !1;
      if (!(0, cs.P)()) return !1;
      try {
        return await (0, cs._)()
      } catch (ss) {
        return !1
      }
    }

    function iw(ss, ws, Gs) {
      ss = (0, cs.E)(ss), async function(ss, ws, Gs, us) {
        if (us && us.global) return ss("set", {
          screen_name: Gs
        }), Promise.resolve();
        ss("config", await ws, {
          update: !0,
          screen_name: Gs
        })
      }(pw, Rw[ss.app.options.appId], ws, Gs).catch((ss => lw.error(ss)))
    }
    async function sG(ss) {
      return ss = (0, cs.E)(ss), async function(ss, ws) {
        const Gs = await ws;
        return new Promise(((ws, us) => {
          ss("get", Gs, "client_id", (ss => {
            ss || us(mw.create("no-client-id")), ws(ss)
          }))
        }))
      }(pw, Rw[ss.app.options.appId])
    }

    function wG(ss, ws, Gs) {
      ss = (0, cs.E)(ss), async function(ss, ws, Gs, us) {
        if (us && us.global) return ss("set", {
          user_id: Gs
        }), Promise.resolve();
        ss("config", await ws, {
          update: !0,
          user_id: Gs
        })
      }(pw, Rw[ss.app.options.appId], ws, Gs).catch((ss => lw.error(ss)))
    }

    function GG(ss, ws, Gs) {
      ss = (0, cs.E)(ss), async function(ss, ws, Gs, us) {
        if (us && us.global) {
          const ws = {};
          for (const ss of Object.keys(Gs)) ws[`user_properties.${ss}`] = Gs[ss];
          return ss("set", ws), Promise.resolve()
        }
        ss("config", await ws, {
          update: !0,
          user_properties: Gs
        })
      }(pw, Rw[ss.app.options.appId], ws, Gs).catch((ss => lw.error(ss)))
    }

    function uG(ss, ws) {
      ss = (0, cs.E)(ss), async function(ss, ws) {
        const Gs = await ss;
        window[`ga-disable-${Gs}`] = !ws
      }(Rw[ss.app.options.appId], ws).catch((ss => lw.error(ss)))
    }

    function nG(ss) {
      pw ? pw("set", ss) : hw(ss)
    }

    function cG(ss, ws, Gs, us) {
      ss = (0, cs.E)(ss), async function(ss, ws, Gs, us, ns) {
        if (ns && ns.global) ss("event", Gs, us);
        else {
          const ns = await ws;
          ss("event", Gs, Object.assign(Object.assign({}, us), {
            send_to: ns
          }))
        }
      }(pw, Rw[ss.app.options.appId], ws, Gs, us).catch((ss => lw.error(ss)))
    }

    function EG(ss) {
      pw ? pw("consent", "update", ss) : Tw(ss)
    }
    const JG = "@firebase/analytics",
      KG = "0.10.0";
    (0, us.E)(new Es.h(Qw, ((ss, ws) => {
      let {
        options: Gs
      } = ws;
      return Nw(ss.getProvider("app").getImmediate(), ss.getProvider("installations-internal").getImmediate(), Gs)
    }), "PUBLIC")), (0, us.E)(new Es.h("analytics-internal", (function(ss) {
      try {
        const ws = ss.getProvider(Qw).getImmediate();
        return {
          logEvent: (ss, Gs, us) => cG(ws, ss, Gs, us)
        }
      } catch (ws) {
        throw mw.create("interop-component-reg-failed", {
          reason: ws
        })
      }
    }), "PRIVATE")), (0, us.Y)(JG, KG), (0, us.Y)(JG, KG, "esm2017")
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);