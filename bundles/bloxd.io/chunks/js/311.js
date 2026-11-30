/*! For license information please see qj933q.311.d970147c.chunk.js.LICENSE.txt */
export const id = 311;
export const ids = [311];
export const modules = {
  42922: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      getAnalytics: () => XQ,
      getGoogleAnalyticsClientId: () => SQ,
      initializeAnalytics: () => RQ,
      isSupported: () => PQ,
      logEvent: () => wf,
      setAnalyticsCollectionEnabled: () => ff,
      setConsent: () => Df,
      setCurrentScreen: () => oQ,
      setDefaultEventParameters: () => Tf,
      setUserId: () => sf,
      setUserProperties: () => Qf,
      settings: () => bQ
    });
    var Ts = fs(42897),
      ws = fs(42913),
      Ds = fs(42907),
      Ks = fs(42899);
    let ls, Fs;
    const vs = new WeakMap,
      Us = new WeakMap,
      Hs = new WeakMap,
      as = new WeakMap,
      Bs = new WeakMap;
    let Os = {
      get(ss, Qs, fs) {
        if (ss instanceof IDBTransaction) {
          if ("done" === Qs) return Us.get(ss);
          if ("objectStoreNames" === Qs) return ss.objectStoreNames || Hs.get(ss);
          if ("store" === Qs) return fs.objectStoreNames[1] ? void 0 : fs.objectStore(fs.objectStoreNames[0])
        }
        return ys(ss[Qs])
      },
      set: (ss, Qs, fs) => (ss[Qs] = fs, !0),
      has: (ss, Qs) => ss instanceof IDBTransaction && ("done" === Qs || "store" === Qs) || Qs in ss
    };

    function As(ss) {
      return ss !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Fs || (Fs = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ss) ? function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        return ss.apply(es(this), fs), ys(vs.get(this))
      } : function() {
        for (var Qs = arguments.length, fs = new Array(Qs), Ts = 0; Ts < Qs; Ts++) fs[Ts] = arguments[Ts];
        return ys(ss.apply(es(this), fs))
      } : function(Qs) {
        for (var fs = arguments.length, Ts = new Array(fs > 1 ? fs - 1 : 0), ws = 1; ws < fs; ws++) Ts[ws - 1] = arguments[ws];
        const Ds = ss.call(es(this), Qs, ...Ts);
        return Hs.set(Ds, Qs.sort ? Qs.sort() : [Qs]), ys(Ds)
      }
    }

    function Ms(ss) {
      return "function" === typeof ss ? As(ss) : (ss instanceof IDBTransaction && function(ss) {
        if (Us.has(ss)) return;
        const Qs = new Promise(((Qs, fs) => {
          const Ts = () => {
              ss.removeEventListener("complete", ws), ss.removeEventListener("error", Ds), ss.removeEventListener("abort", Ds)
            },
            ws = () => {
              Qs(), Ts()
            },
            Ds = () => {
              fs(ss.error || new DOMException("AbortError", "AbortError")), Ts()
            };
          ss.addEventListener("complete", ws), ss.addEventListener("error", Ds), ss.addEventListener("abort", Ds)
        }));
        Us.set(ss, Qs)
      }(ss), Qs = ss, (ls || (ls = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ss => Qs instanceof ss)) ? new Proxy(ss, Os) : ss);
      var Qs
    }

    function ys(ss) {
      if (ss instanceof IDBRequest) return function(ss) {
        const Qs = new Promise(((Qs, fs) => {
          const Ts = () => {
              ss.removeEventListener("success", ws), ss.removeEventListener("error", Ds)
            },
            ws = () => {
              Qs(ys(ss.result)), Ts()
            },
            Ds = () => {
              fs(ss.error), Ts()
            };
          ss.addEventListener("success", ws), ss.addEventListener("error", Ds)
        }));
        return Qs.then((Qs => {
          Qs instanceof IDBCursor && vs.set(Qs, ss)
        })).catch((() => {})), Bs.set(Qs, ss), Qs
      }(ss);
      if (as.has(ss)) return as.get(ss);
      const Qs = Ms(ss);
      return Qs !== ss && (as.set(ss, Qs), Bs.set(Qs, ss)), Qs
    }
    const es = ss => Bs.get(ss);
    const ns = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Ns = ["put", "add", "delete", "clear"],
      cs = new Map;

    function Gs(ss, Qs) {
      if (!(ss instanceof IDBDatabase) || Qs in ss || "string" !== typeof Qs) return;
      if (cs.get(Qs)) return cs.get(Qs);
      const fs = Qs.replace(/FromIndex$/, ""),
        Ts = Qs !== fs,
        ws = Ns.includes(fs);
      if (!(fs in (Ts ? IDBIndex : IDBObjectStore).prototype) || !ws && !ns.includes(fs)) return;
      const Ds = async function(ss) {
        const Qs = this.transaction(ss, ws ? "readwrite" : "readonly");
        let Ds = Qs.store;
        for (var Ks = arguments.length, ls = new Array(Ks > 1 ? Ks - 1 : 0), Fs = 1; Fs < Ks; Fs++) ls[Fs - 1] = arguments[Fs];
        return Ts && (Ds = Ds.index(ls.shift())), (await Promise.all([Ds[fs](...ls), ws && Qs.done]))[0]
      };
      return cs.set(Qs, Ds), Ds
    }
    Os = (ss => ({
      ...ss,
      get: (Qs, fs, Ts) => Gs(Qs, fs) || ss.get(Qs, fs, Ts),
      has: (Qs, fs) => !!Gs(Qs, fs) || ss.has(Qs, fs)
    }))(Os);
    const Cs = "@firebase/installations",
      ks = "0.6.4",
      hs = 1e4,
      Zs = `w:${ks}`,
      Ls = "FIS_v2",
      ds = 36e5,
      ts = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      rs = new Ds.f("installations", "Installations", ts);

    function us(ss) {
      return ss instanceof Ds.g && ss.code.includes("request-failed")
    }

    function Is(ss) {
      let {
        projectId: Qs
      } = ss;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Qs}/installations`
    }

    function ps(ss) {
      return {
        token: ss.token,
        requestStatus: 2,
        expiresIn: (Qs = ss.expiresIn, Number(Qs.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Qs
    }
    async function xs(ss, Qs) {
      const fs = (await Qs.json()).error;
      return rs.create("request-failed", {
        requestName: ss,
        serverCode: fs.code,
        serverMessage: fs.message,
        serverStatus: fs.status
      })
    }

    function qs(ss) {
      let {
        apiKey: Qs
      } = ss;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Qs
      })
    }

    function ms(ss, Qs) {
      let {
        refreshToken: fs
      } = Qs;
      const Ts = qs(ss);
      return Ts.append("Authorization", function(ss) {
        return `${Ls} ${ss}`
      }(fs)), Ts
    }
    async function is(ss) {
      const Qs = await ss();
      return Qs.status >= 500 && Qs.status < 600 ? ss() : Qs
    }

    function Vs(ss) {
      return new Promise((Qs => {
        setTimeout(Qs, ss)
      }))
    }
    const Es = /^[cdef][\w-]{21}$/;

    function zs() {
      try {
        const ss = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ss), ss[0] = 112 + ss[0] % 16;
        const Qs = function(ss) {
          const Qs = (fs = ss, btoa(String.fromCharCode(...fs)).replace(/\+/g, "-").replace(/\//g, "_"));
          var fs;
          return Qs.substr(0, 22)
        }(ss);
        return Es.test(Qs) ? Qs : ""
      } catch (ss) {
        return ""
      }
    }

    function Ys(ss) {
      return `${ss.appName}!${ss.appId}`
    }
    const gs = new Map;

    function bs(ss, Qs) {
      const fs = Ys(ss);
      Ws(fs, Qs),
        function(ss, Qs) {
          const fs = Rs();
          fs && fs.postMessage({
            key: ss,
            fid: Qs
          });
          Ps()
        }(fs, Qs)
    }

    function Ws(ss, Qs) {
      const fs = gs.get(ss);
      if (fs)
        for (const Ts of fs) Ts(Qs)
    }
    let Xs = null;

    function Rs() {
      return !Xs && "BroadcastChannel" in self && (Xs = new BroadcastChannel("[Firebase] FID Change"), Xs.onmessage = ss => {
        Ws(ss.data.key, ss.data.fid)
      }), Xs
    }

    function Ps() {
      0 === gs.size && Xs && (Xs.close(), Xs = null)
    }
    const os = "firebase-installations-store";
    let Ss = null;

    function sQ() {
      return Ss || (Ss = function(ss, Qs) {
        let {
          blocked: fs,
          upgrade: Ts,
          blocking: ws,
          terminated: Ds
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Ks = indexedDB.open(ss, Qs),
          ls = ys(Ks);
        return Ts && Ks.addEventListener("upgradeneeded", (ss => {
          Ts(ys(Ks.result), ss.oldVersion, ss.newVersion, ys(Ks.transaction))
        })), fs && Ks.addEventListener("blocked", (() => fs())), ls.then((ss => {
          Ds && ss.addEventListener("close", (() => Ds())), ws && ss.addEventListener("versionchange", (() => ws()))
        })).catch((() => {})), ls
      }("firebase-installations-database", 1, {
        upgrade: (ss, Qs) => {
          if (0 === Qs) ss.createObjectStore(os)
        }
      })), Ss
    }
    async function QQ(ss, Qs) {
      const fs = Ys(ss),
        Ts = (await sQ()).transaction(os, "readwrite"),
        ws = Ts.objectStore(os),
        Ds = await ws.get(fs);
      return await ws.put(Qs, fs), await Ts.done, Ds && Ds.fid === Qs.fid || bs(ss, Qs.fid), Qs
    }
    async function fQ(ss) {
      const Qs = Ys(ss),
        fs = (await sQ()).transaction(os, "readwrite");
      await fs.objectStore(os).delete(Qs), await fs.done
    }
    async function TQ(ss, Qs) {
      const fs = Ys(ss),
        Ts = (await sQ()).transaction(os, "readwrite"),
        ws = Ts.objectStore(os),
        Ds = await ws.get(fs),
        Ks = Qs(Ds);
      return void 0 === Ks ? await ws.delete(fs) : await ws.put(Ks, fs), await Ts.done, !Ks || Ds && Ds.fid === Ks.fid || bs(ss, Ks.fid), Ks
    }
    async function wQ(ss) {
      let Qs;
      const fs = await TQ(ss.appConfig, (fs => {
        const Ts = function(ss) {
            const Qs = ss || {
              fid: zs(),
              registrationStatus: 0
            };
            return lQ(Qs)
          }(fs),
          ws = function(ss, Qs) {
            if (0 === Qs.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Qs,
                  registrationPromise: Promise.reject(rs.create("app-offline"))
                }
              }
              const fs = {
                  fid: Qs.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Ts = async function(ss, Qs) {
                  try {
                    const fs = await async function(ss, Qs) {
                      let {
                        appConfig: fs,
                        heartbeatServiceProvider: Ts
                      } = ss, {
                        fid: ws
                      } = Qs;
                      const Ds = Is(fs),
                        Ks = qs(fs),
                        ls = Ts.getImmediate({
                          optional: !0
                        });
                      if (ls) {
                        const ss = await ls.getHeartbeatsHeader();
                        ss && Ks.append("x-firebase-client", ss)
                      }
                      const Fs = {
                          fid: ws,
                          authVersion: Ls,
                          appId: fs.appId,
                          sdkVersion: Zs
                        },
                        vs = {
                          method: "POST",
                          headers: Ks,
                          body: JSON.stringify(Fs)
                        },
                        Us = await is((() => fetch(Ds, vs)));
                      if (Us.ok) {
                        const ss = await Us.json();
                        return {
                          fid: ss.fid || ws,
                          registrationStatus: 2,
                          refreshToken: ss.refreshToken,
                          authToken: ps(ss.authToken)
                        }
                      }
                      throw await xs("Create Installation", Us)
                    }(ss, Qs);
                    return QQ(ss.appConfig, fs)
                  } catch (fs) {
                    throw us(fs) && 409 === fs.customData.serverCode ? await fQ(ss.appConfig) : await QQ(ss.appConfig, {
                      fid: Qs.fid,
                      registrationStatus: 0
                    }), fs
                  }
                }(ss, fs);
              return {
                installationEntry: fs,
                registrationPromise: Ts
              }
            }
            return 1 === Qs.registrationStatus ? {
              installationEntry: Qs,
              registrationPromise: DQ(ss)
            } : {
              installationEntry: Qs
            }
          }(ss, Ts);
        return Qs = ws.registrationPromise, ws.installationEntry
      }));
      return "" === fs.fid ? {
        installationEntry: await Qs
      } : {
        installationEntry: fs,
        registrationPromise: Qs
      }
    }
    async function DQ(ss) {
      let Qs = await KQ(ss.appConfig);
      for (; 1 === Qs.registrationStatus;) await Vs(100), Qs = await KQ(ss.appConfig);
      if (0 === Qs.registrationStatus) {
        const {
          installationEntry: Qs,
          registrationPromise: fs
        } = await wQ(ss);
        return fs || Qs
      }
      return Qs
    }

    function KQ(ss) {
      return TQ(ss, (ss => {
        if (!ss) throw rs.create("installation-not-found");
        return lQ(ss)
      }))
    }

    function lQ(ss) {
      return 1 === (Qs = ss).registrationStatus && Qs.registrationTime + hs < Date.now() ? {
        fid: ss.fid,
        registrationStatus: 0
      } : ss;
      var Qs
    }
    async function FQ(ss, Qs) {
      let {
        appConfig: fs,
        heartbeatServiceProvider: Ts
      } = ss;
      const ws = function(ss, Qs) {
          let {
            fid: fs
          } = Qs;
          return `${Is(ss)}/${fs}/authTokens:generate`
        }(fs, Qs),
        Ds = ms(fs, Qs),
        Ks = Ts.getImmediate({
          optional: !0
        });
      if (Ks) {
        const ss = await Ks.getHeartbeatsHeader();
        ss && Ds.append("x-firebase-client", ss)
      }
      const ls = {
          installation: {
            sdkVersion: Zs,
            appId: fs.appId
          }
        },
        Fs = {
          method: "POST",
          headers: Ds,
          body: JSON.stringify(ls)
        },
        vs = await is((() => fetch(ws, Fs)));
      if (vs.ok) {
        return ps(await vs.json())
      }
      throw await xs("Generate Auth Token", vs)
    }
    async function vQ(ss) {
      let Qs, fs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ts = await TQ(ss.appConfig, (Ts => {
        if (!HQ(Ts)) throw rs.create("not-registered");
        const ws = Ts.authToken;
        if (!fs && function(ss) {
            return 2 === ss.requestStatus && ! function(ss) {
              const Qs = Date.now();
              return Qs < ss.creationTime || ss.creationTime + ss.expiresIn < Qs + ds
            }(ss)
          }(ws)) return Ts;
        if (1 === ws.requestStatus) return Qs = async function(ss, Qs) {
          let fs = await UQ(ss.appConfig);
          for (; 1 === fs.authToken.requestStatus;) await Vs(100), fs = await UQ(ss.appConfig);
          const Ts = fs.authToken;
          return 0 === Ts.requestStatus ? vQ(ss, Qs) : Ts
        }(ss, fs), Ts;
        {
          if (!navigator.onLine) throw rs.create("app-offline");
          const fs = function(ss) {
            const Qs = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ss), {
              authToken: Qs
            })
          }(Ts);
          return Qs = async function(ss, Qs) {
            try {
              const fs = await FQ(ss, Qs),
                Ts = Object.assign(Object.assign({}, Qs), {
                  authToken: fs
                });
              return await QQ(ss.appConfig, Ts), fs
            } catch (fs) {
              if (!us(fs) || 401 !== fs.customData.serverCode && 404 !== fs.customData.serverCode) {
                const fs = Object.assign(Object.assign({}, Qs), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await QQ(ss.appConfig, fs)
              } else await fQ(ss.appConfig);
              throw fs
            }
          }(ss, fs), fs
        }
      }));
      return Qs ? await Qs : Ts.authToken
    }

    function UQ(ss) {
      return TQ(ss, (ss => {
        if (!HQ(ss)) throw rs.create("not-registered");
        const Qs = ss.authToken;
        return 1 === (fs = Qs).requestStatus && fs.requestTime + hs < Date.now() ? Object.assign(Object.assign({}, ss), {
          authToken: {
            requestStatus: 0
          }
        }) : ss;
        var fs
      }))
    }

    function HQ(ss) {
      return void 0 !== ss && 2 === ss.registrationStatus
    }
    async function aQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const fs = ss;
      await async function(ss) {
        const {
          registrationPromise: Qs
        } = await wQ(ss);
        Qs && await Qs
      }(fs);
      return (await vQ(fs, Qs)).token
    }

    function BQ(ss) {
      return rs.create("missing-app-config-values", {
        valueName: ss
      })
    }
    const OQ = "installations",
      AQ = ss => {
        const Qs = ss.getProvider("app").getImmediate(),
          fs = function(ss) {
            if (!ss || !ss.options) throw BQ("App Configuration");
            if (!ss.name) throw BQ("App Name");
            const Qs = ["projectId", "apiKey", "appId"];
            for (const fs of Qs)
              if (!ss.options[fs]) throw BQ(fs);
            return {
              appName: ss.name,
              projectId: ss.options.projectId,
              apiKey: ss.options.apiKey,
              appId: ss.options.appId
            }
          }(Qs);
        return {
          app: Qs,
          appConfig: fs,
          heartbeatServiceProvider: (0, Ts.w)(Qs, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      MQ = ss => {
        const Qs = ss.getProvider("app").getImmediate(),
          fs = (0, Ts.w)(Qs, OQ).getImmediate();
        return {
          getId: () => async function(ss) {
            const Qs = ss,
              {
                installationEntry: fs,
                registrationPromise: Ts
              } = await wQ(Qs);
            return Ts ? Ts.catch(console.error) : vQ(Qs).catch(console.error), fs.fid
          }(fs),
          getToken: ss => aQ(fs, ss)
        }
      };
    (0, Ts.y)(new Ks.h(OQ, AQ, "PUBLIC")), (0, Ts.y)(new Ks.h("installations-internal", MQ, "PRIVATE")), (0, Ts.R)(Cs, ks), (0, Ts.R)(Cs, ks, "esm2017");
    const yQ = "analytics",
      eQ = "https://www.googletagmanager.com/gtag/js",
      nQ = new ws.e("@firebase/analytics"),
      NQ = {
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
      cQ = new Ds.f("analytics", "Analytics", NQ);

    function GQ(ss) {
      if (!ss.startsWith(eQ)) {
        const Qs = cQ.create("invalid-gtag-resource", {
          gtagURL: ss
        });
        return nQ.warn(Qs.message), ""
      }
      return ss
    }

    function jQ(ss) {
      return Promise.all(ss.map((ss => ss.catch((ss => ss)))))
    }

    function CQ(ss, Qs) {
      const fs = function(ss, Qs) {
          let fs;
          return window.trustedTypes && (fs = window.trustedTypes.createPolicy(ss, Qs)), fs
        }("firebase-js-sdk-policy", {
          createScriptURL: GQ
        }),
        Ts = document.createElement("script"),
        ws = `${eQ}?l=${ss}&id=${Qs}`;
      Ts.src = fs ? null === fs || void 0 === fs ? void 0 : fs.createScriptURL(ws) : ws, Ts.async = !0, document.head.appendChild(Ts)
    }

    function kQ(ss, Qs, fs, Ts) {
      return async function(ws) {
        try {
          for (var Ds = arguments.length, Ks = new Array(Ds > 1 ? Ds - 1 : 0), ls = 1; ls < Ds; ls++) Ks[ls - 1] = arguments[ls];
          if ("event" === ws) {
            const [Ts, ws] = Ks;
            await async function(ss, Qs, fs, Ts, ws) {
              try {
                let Ds = [];
                if (ws && ws.send_to) {
                  let ss = ws.send_to;
                  Array.isArray(ss) || (ss = [ss]);
                  const Ts = await jQ(fs);
                  for (const fs of ss) {
                    const ss = Ts.find((ss => ss.measurementId === fs)),
                      ws = ss && Qs[ss.appId];
                    if (!ws) {
                      Ds = [];
                      break
                    }
                    Ds.push(ws)
                  }
                }
                0 === Ds.length && (Ds = Object.values(Qs)), await Promise.all(Ds), ss("event", Ts, ws || {})
              } catch (Ds) {
                nQ.error(Ds)
              }
            }(ss, Qs, fs, Ts, ws)
          } else if ("config" === ws) {
            const [ws, Ds] = Ks;
            await async function(ss, Qs, fs, Ts, ws, Ds) {
              const Ks = Ts[ws];
              try {
                if (Ks) await Qs[Ks];
                else {
                  const ss = (await jQ(fs)).find((ss => ss.measurementId === ws));
                  ss && await Qs[ss.appId]
                }
              } catch (ls) {
                nQ.error(ls)
              }
              ss("config", ws, Ds)
            }(ss, Qs, fs, Ts, ws, Ds)
          } else if ("consent" === ws) {
            const [Qs] = Ks;
            ss("consent", "update", Qs)
          } else if ("get" === ws) {
            const [Qs, fs, Ts] = Ks;
            ss("get", Qs, fs, Ts)
          } else if ("set" === ws) {
            const [Qs] = Ks;
            ss("set", Qs)
          } else ss(ws, ...Ks)
        } catch (Fs) {
          nQ.error(Fs)
        }
      }
    }
    const hQ = new class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ss, this.intervalMillis = Qs
      }
      getThrottleMetadata(ss) {
        return this.throttleMetadata[ss]
      }
      setThrottleMetadata(ss, Qs) {
        this.throttleMetadata[ss] = Qs
      }
      deleteThrottleMetadata(ss) {
        delete this.throttleMetadata[ss]
      }
    };

    function ZQ(ss) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ss
      })
    }
    async function LQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hQ,
        fs = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Ts,
        apiKey: ws,
        measurementId: Ds
      } = ss.options;
      if (!Ts) throw cQ.create("no-app-id");
      if (!ws) {
        if (Ds) return {
          measurementId: Ds,
          appId: Ts
        };
        throw cQ.create("no-api-key")
      }
      const Ks = Qs.getThrottleMetadata(Ts) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        ls = new tQ;
      return setTimeout((async () => {
        ls.abort()
      }), void 0 !== fs ? fs : 6e4), dQ({
        appId: Ts,
        apiKey: ws,
        measurementId: Ds
      }, Ks, ls, Qs)
    }
    async function dQ(ss, Qs, fs) {
      let {
        throttleEndTimeMillis: Ts,
        backoffCount: ws
      } = Qs, Ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hQ;
      var ls;
      const {
        appId: Fs,
        measurementId: vs
      } = ss;
      try {
        await
        function(ss, Qs) {
          return new Promise(((fs, Ts) => {
            const ws = Math.max(Qs - Date.now(), 0),
              Ds = setTimeout(fs, ws);
            ss.addEventListener((() => {
              clearTimeout(Ds), Ts(cQ.create("fetch-throttle", {
                throttleEndTimeMillis: Qs
              }))
            }))
          }))
        }(fs, Ts)
      } catch (Us) {
        if (vs) return nQ.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${vs} provided in the "measurementId" field in the local Firebase config. [${null===Us||void 0===Us?void 0:Us.message}]`), {
          appId: Fs,
          measurementId: vs
        };
        throw Us
      }
      try {
        const Qs = await async function(ss) {
          var Qs;
          const {
            appId: fs,
            apiKey: Ts
          } = ss, ws = {
            method: "GET",
            headers: ZQ(Ts)
          }, Ds = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", fs), Ks = await fetch(Ds, ws);
          if (200 !== Ks.status && 304 !== Ks.status) {
            let ss = "";
            try {
              const fs = await Ks.json();
              (null === (Qs = fs.error) || void 0 === Qs ? void 0 : Qs.message) && (ss = fs.error.message)
            } catch (ls) {}
            throw cQ.create("config-fetch-failed", {
              httpStatus: Ks.status,
              responseMessage: ss
            })
          }
          return Ks.json()
        }(ss);
        return Ks.deleteThrottleMetadata(Fs), Qs
      } catch (Us) {
        const Qs = Us;
        if (! function(ss) {
            if (!(ss instanceof Ds.g) || !ss.customData) return !1;
            const Qs = Number(ss.customData.httpStatus);
            return 429 === Qs || 500 === Qs || 503 === Qs || 504 === Qs
          }(Qs)) {
          if (Ks.deleteThrottleMetadata(Fs), vs) return nQ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${vs} provided in the "measurementId" field in the local Firebase config. [${null===Qs||void 0===Qs?void 0:Qs.message}]`), {
            appId: Fs,
            measurementId: vs
          };
          throw Us
        }
        const Ts = 503 === Number(null === (ls = null === Qs || void 0 === Qs ? void 0 : Qs.customData) || void 0 === ls ? void 0 : ls.httpStatus) ? (0, Ds.u)(ws, Ks.intervalMillis, 30) : (0, Ds.u)(ws, Ks.intervalMillis),
          Hs = {
            throttleEndTimeMillis: Date.now() + Ts,
            backoffCount: ws + 1
          };
        return Ks.setThrottleMetadata(Fs, Hs), nQ.debug(`Calling attemptFetch again in ${Ts} millis`), dQ(ss, Hs, fs, Ks)
      }
    }
    class tQ {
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
    let JQ, rQ;

    function uQ(ss) {
      rQ = ss
    }

    function IQ(ss) {
      JQ = ss
    }
    async function pQ(ss, Qs, fs, Ts, ws, Ks, ls) {
      var Fs;
      const vs = LQ(ss);
      vs.then((Qs => {
        fs[Qs.measurementId] = Qs.appId, ss.options.measurementId && Qs.measurementId !== ss.options.measurementId && nQ.warn(`The measurement ID in the local Firebase config (${ss.options.measurementId}) does not match the measurement ID fetched from the server (${Qs.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ss => nQ.error(ss))), Qs.push(vs);
      const Us = async function() {
        if (!(0, Ds.S)()) return nQ.warn(cQ.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Ds.fb)()
        } catch (ss) {
          return nQ.warn(cQ.create("indexeddb-unavailable", {
            errorInfo: null === ss || void 0 === ss ? void 0 : ss.toString()
          }).message), !1
        }
        return !0
      }().then((ss => ss ? Ts.getId() : void 0)), [Hs, as] = await Promise.all([vs, Us]);
      (function(ss) {
        const Qs = window.document.getElementsByTagName("script");
        for (const fs of Object.values(Qs))
          if (fs.src && fs.src.includes(eQ) && fs.src.includes(ss)) return fs;
        return null
      })(Ks) || CQ(Ks, Hs.measurementId), rQ && (ws("consent", "default", rQ), uQ(void 0)), ws("js", new Date);
      const Bs = null !== (Fs = null === ls || void 0 === ls ? void 0 : ls.config) && void 0 !== Fs ? Fs : {};
      return Bs.origin = "firebase", Bs.update = !0, null != as && (Bs.firebase_id = as), ws("config", Hs.measurementId, Bs), JQ && (ws("set", JQ), IQ(void 0)), Hs.measurementId
    }
    class xQ {
      constructor(ss) {
        this.app = ss
      }
      _delete() {
        return delete qQ[this.app.options.appId], Promise.resolve()
      }
    }
    let qQ = {},
      mQ = [];
    const iQ = {};
    let VQ, EQ, zQ = "dataLayer",
      YQ = "gtag",
      gQ = !1;

    function bQ(ss) {
      if (gQ) throw cQ.create("already-initialized");
      ss.dataLayerName && (zQ = ss.dataLayerName), ss.gtagName && (YQ = ss.gtagName)
    }

    function WQ(ss, Qs, fs) {
      ! function() {
        const ss = [];
        if ((0, Ds.N)() && ss.push("This is a browser extension environment."), (0, Ds.i)() || ss.push("Cookies are not available."), ss.length > 0) {
          const Qs = ss.map(((ss, Qs) => `(${Qs+1}) ${ss}`)).join(" "),
            fs = cQ.create("invalid-analytics-context", {
              errorInfo: Qs
            });
          nQ.warn(fs.message)
        }
      }();
      const Ts = ss.options.appId;
      if (!Ts) throw cQ.create("no-app-id");
      if (!ss.options.apiKey) {
        if (!ss.options.measurementId) throw cQ.create("no-api-key");
        nQ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ss.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != qQ[Ts]) throw cQ.create("already-exists", {
        id: Ts
      });
      if (!gQ) {
        ! function(ss) {
          let Qs = [];
          Array.isArray(window[ss]) ? Qs = window[ss] : window[ss] = Qs
        }(zQ);
        const {
          wrappedGtag: ss,
          gtagCore: Qs
        } = function(ss, Qs, fs, Ts, ws) {
          let Ds = function() {
            for (var ss = arguments.length, Qs = new Array(ss), fs = 0; fs < ss; fs++) Qs[fs] = arguments[fs];
            window[Ts].push(arguments)
          };
          return window[ws] && "function" === typeof window[ws] && (Ds = window[ws]), window[ws] = kQ(Ds, ss, Qs, fs), {
            gtagCore: Ds,
            wrappedGtag: window[ws]
          }
        }(qQ, mQ, iQ, zQ, YQ);
        EQ = ss, VQ = Qs, gQ = !0
      }
      qQ[Ts] = pQ(ss, mQ, iQ, Qs, VQ, zQ, fs);
      return new xQ(ss)
    }

    function XQ() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ts.I)();
      ss = (0, Ds.I)(ss);
      const Qs = (0, Ts.w)(ss, yQ);
      return Qs.isInitialized() ? Qs.getImmediate() : RQ(ss)
    }

    function RQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const fs = (0, Ts.w)(ss, yQ);
      if (fs.isInitialized()) {
        const ss = fs.getImmediate();
        if ((0, Ds.y)(Qs, fs.getOptions())) return ss;
        throw cQ.create("already-initialized")
      }
      return fs.initialize({
        options: Qs
      })
    }
    async function PQ() {
      if ((0, Ds.N)()) return !1;
      if (!(0, Ds.i)()) return !1;
      if (!(0, Ds.S)()) return !1;
      try {
        return await (0, Ds.fb)()
      } catch (ss) {
        return !1
      }
    }

    function oQ(ss, Qs, fs) {
      ss = (0, Ds.I)(ss), async function(ss, Qs, fs, Ts) {
        if (Ts && Ts.global) return ss("set", {
          screen_name: fs
        }), Promise.resolve();
        ss("config", await Qs, {
          update: !0,
          screen_name: fs
        })
      }(EQ, qQ[ss.app.options.appId], Qs, fs).catch((ss => nQ.error(ss)))
    }
    async function SQ(ss) {
      return ss = (0, Ds.I)(ss), async function(ss, Qs) {
        const fs = await Qs;
        return new Promise(((Qs, Ts) => {
          ss("get", fs, "client_id", (ss => {
            ss || Ts(cQ.create("no-client-id")), Qs(ss)
          }))
        }))
      }(EQ, qQ[ss.app.options.appId])
    }

    function sf(ss, Qs, fs) {
      ss = (0, Ds.I)(ss), async function(ss, Qs, fs, Ts) {
        if (Ts && Ts.global) return ss("set", {
          user_id: fs
        }), Promise.resolve();
        ss("config", await Qs, {
          update: !0,
          user_id: fs
        })
      }(EQ, qQ[ss.app.options.appId], Qs, fs).catch((ss => nQ.error(ss)))
    }

    function Qf(ss, Qs, fs) {
      ss = (0, Ds.I)(ss), async function(ss, Qs, fs, Ts) {
        if (Ts && Ts.global) {
          const Qs = {};
          for (const ss of Object.keys(fs)) Qs[`user_properties.${ss}`] = fs[ss];
          return ss("set", Qs), Promise.resolve()
        }
        ss("config", await Qs, {
          update: !0,
          user_properties: fs
        })
      }(EQ, qQ[ss.app.options.appId], Qs, fs).catch((ss => nQ.error(ss)))
    }

    function ff(ss, Qs) {
      ss = (0, Ds.I)(ss), async function(ss, Qs) {
        const fs = await ss;
        window[`ga-disable-${fs}`] = !Qs
      }(qQ[ss.app.options.appId], Qs).catch((ss => nQ.error(ss)))
    }

    function Tf(ss) {
      EQ ? EQ("set", ss) : IQ(ss)
    }

    function wf(ss, Qs, fs, Ts) {
      ss = (0, Ds.I)(ss), async function(ss, Qs, fs, Ts, ws) {
        if (ws && ws.global) ss("event", fs, Ts);
        else {
          const ws = await Qs;
          ss("event", fs, Object.assign(Object.assign({}, Ts), {
            send_to: ws
          }))
        }
      }(EQ, qQ[ss.app.options.appId], Qs, fs, Ts).catch((ss => nQ.error(ss)))
    }

    function Df(ss) {
      EQ ? EQ("consent", "update", ss) : uQ(ss)
    }
    const Kf = "@firebase/analytics",
      lf = "0.10.0";
    (0, Ts.y)(new Ks.h(yQ, ((ss, Qs) => {
      let {
        options: fs
      } = Qs;
      return WQ(ss.getProvider("app").getImmediate(), ss.getProvider("installations-internal").getImmediate(), fs)
    }), "PUBLIC")), (0, Ts.y)(new Ks.h("analytics-internal", (function(ss) {
      try {
        const Qs = ss.getProvider(yQ).getImmediate();
        return {
          logEvent: (ss, fs, Ts) => wf(Qs, ss, fs, Ts)
        }
      } catch (Qs) {
        throw cQ.create("interop-component-reg-failed", {
          reason: Qs
        })
      }
    }), "PRIVATE")), (0, Ts.R)(Kf, lf), (0, Ts.R)(Kf, lf, "esm2017")
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);