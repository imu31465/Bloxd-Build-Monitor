/*! For license information please see 8wx45.344.eac58cac.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  45383: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      getAnalytics: () => zp,
      getGoogleAnalyticsClientId: () => Jp,
      initializeAnalytics: () => ap,
      isSupported: () => Ep,
      logEvent: () => Rh,
      setAnalyticsCollectionEnabled: () => hh,
      setConsent: () => Ah,
      setCurrentScreen: () => Sp,
      setDefaultEventParameters: () => Lh,
      setUserId: () => th,
      setUserProperties: () => ph,
      settings: () => Vp
    });
    var Lt = ht(45357),
      Rt = ht(45380),
      At = ht(45371),
      bt = ht(45363);
    let Ut, Gt;
    const et = new WeakMap,
      kt = new WeakMap,
      mt = new WeakMap,
      Tt = new WeakMap,
      Ot = new WeakMap;
    let rt = {
      get(tt, pt, ht) {
        if (tt instanceof IDBTransaction) {
          if ("done" === pt) return kt.get(tt);
          if ("objectStoreNames" === pt) return tt.objectStoreNames || mt.get(tt);
          if ("store" === pt) return ht.objectStoreNames[1] ? void 0 : ht.objectStore(ht.objectStoreNames[0])
        }
        return it(tt[pt])
      },
      set: (tt, pt, ht) => (tt[pt] = ht, !0),
      has: (tt, pt) => tt instanceof IDBTransaction && ("done" === pt || "store" === pt) || pt in tt
    };

    function ft(tt) {
      return tt !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Gt || (Gt = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(tt) ? function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        return tt.apply(qt(this), ht), it(et.get(this))
      } : function() {
        for (var pt = arguments.length, ht = new Array(pt), Lt = 0; Lt < pt; Lt++) ht[Lt] = arguments[Lt];
        return it(tt.apply(qt(this), ht))
      } : function(pt) {
        for (var ht = arguments.length, Lt = new Array(ht > 1 ? ht - 1 : 0), Rt = 1; Rt < ht; Rt++) Lt[Rt - 1] = arguments[Rt];
        const At = tt.call(qt(this), pt, ...Lt);
        return mt.set(At, pt.sort ? pt.sort() : [pt]), it(At)
      }
    }

    function Kt(tt) {
      return "function" === typeof tt ? ft(tt) : (tt instanceof IDBTransaction && function(tt) {
        if (kt.has(tt)) return;
        const pt = new Promise(((pt, ht) => {
          const Lt = () => {
              tt.removeEventListener("complete", Rt), tt.removeEventListener("error", At), tt.removeEventListener("abort", At)
            },
            Rt = () => {
              pt(), Lt()
            },
            At = () => {
              ht(tt.error || new DOMException("AbortError", "AbortError")), Lt()
            };
          tt.addEventListener("complete", Rt), tt.addEventListener("error", At), tt.addEventListener("abort", At)
        }));
        kt.set(tt, pt)
      }(tt), pt = tt, (Ut || (Ut = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((tt => pt instanceof tt)) ? new Proxy(tt, rt) : tt);
      var pt
    }

    function it(tt) {
      if (tt instanceof IDBRequest) return function(tt) {
        const pt = new Promise(((pt, ht) => {
          const Lt = () => {
              tt.removeEventListener("success", Rt), tt.removeEventListener("error", At)
            },
            Rt = () => {
              pt(it(tt.result)), Lt()
            },
            At = () => {
              ht(tt.error), Lt()
            };
          tt.addEventListener("success", Rt), tt.addEventListener("error", At)
        }));
        return pt.then((pt => {
          pt instanceof IDBCursor && et.set(pt, tt)
        })).catch((() => {})), Ot.set(pt, tt), pt
      }(tt);
      if (Tt.has(tt)) return Tt.get(tt);
      const pt = Kt(tt);
      return pt !== tt && (Tt.set(tt, pt), Ot.set(pt, tt)), pt
    }
    const qt = tt => Ot.get(tt);
    const ot = ["get", "getKey", "getAll", "getAllKeys", "count"],
      It = ["put", "add", "delete", "clear"],
      Qt = new Map;

    function Yt(tt, pt) {
      if (!(tt instanceof IDBDatabase) || pt in tt || "string" !== typeof pt) return;
      if (Qt.get(pt)) return Qt.get(pt);
      const ht = pt.replace(/FromIndex$/, ""),
        Lt = pt !== ht,
        Rt = It.includes(ht);
      if (!(ht in (Lt ? IDBIndex : IDBObjectStore).prototype) || !Rt && !ot.includes(ht)) return;
      const At = async function(tt) {
        const pt = this.transaction(tt, Rt ? "readwrite" : "readonly");
        let At = pt.store;
        for (var bt = arguments.length, Ut = new Array(bt > 1 ? bt - 1 : 0), Gt = 1; Gt < bt; Gt++) Ut[Gt - 1] = arguments[Gt];
        return Lt && (At = At.index(Ut.shift())), (await Promise.all([At[ht](...Ut), Rt && pt.done]))[0]
      };
      return Qt.set(pt, At), At
    }
    rt = (tt => ({
      ...tt,
      get: (pt, ht, Lt) => Yt(pt, ht) || tt.get(pt, ht, Lt),
      has: (pt, ht) => !!Yt(pt, ht) || tt.has(pt, ht)
    }))(rt);
    const Bt = "@firebase/installations",
      Dt = "0.6.4",
      Mt = 1e4,
      Ct = `w:${Dt}`,
      jt = "FIS_v2",
      lt = 36e5,
      Xt = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      st = new At.g("installations", "Installations", Xt);

    function dt(tt) {
      return tt instanceof At.h && tt.code.includes("request-failed")
    }

    function Wt(tt) {
      let {
        projectId: pt
      } = tt;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${pt}/installations`
    }

    function ut(tt) {
      return {
        token: tt.token,
        requestStatus: 2,
        expiresIn: (pt = tt.expiresIn, Number(pt.replace("s", "000"))),
        creationTime: Date.now()
      };
      var pt
    }
    async function Pt(tt, pt) {
      const ht = (await pt.json()).error;
      return st.create("request-failed", {
        requestName: tt,
        serverCode: ht.code,
        serverMessage: ht.message,
        serverStatus: ht.status
      })
    }

    function gt(tt) {
      let {
        apiKey: pt
      } = tt;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": pt
      })
    }

    function Ft(tt, pt) {
      let {
        refreshToken: ht
      } = pt;
      const Lt = gt(tt);
      return Lt.append("Authorization", function(tt) {
        return `${jt} ${tt}`
      }(ht)), Lt
    }
    async function nt(tt) {
      const pt = await tt();
      return pt.status >= 500 && pt.status < 600 ? tt() : pt
    }

    function vt(tt) {
      return new Promise((pt => {
        setTimeout(pt, tt)
      }))
    }
    const Zt = /^[cdef][\w-]{21}$/;

    function yt() {
      try {
        const tt = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(tt), tt[0] = 112 + tt[0] % 16;
        const pt = function(tt) {
          const pt = (ht = tt, btoa(String.fromCharCode(...ht)).replace(/\+/g, "-").replace(/\//g, "_"));
          var ht;
          return pt.substr(0, 22)
        }(tt);
        return Zt.test(pt) ? pt : ""
      } catch (tt) {
        return ""
      }
    }

    function Nt(tt) {
      return `${tt.appName}!${tt.appId}`
    }
    const wt = new Map;

    function xt(tt, pt) {
      const ht = Nt(tt);
      Ht(ht, pt),
        function(tt, pt) {
          const ht = ct();
          ht && ht.postMessage({
            key: tt,
            fid: pt
          });
          zt()
        }(ht, pt)
    }

    function Ht(tt, pt) {
      const ht = wt.get(tt);
      if (ht)
        for (const Lt of ht) Lt(pt)
    }
    let Vt = null;

    function ct() {
      return !Vt && "BroadcastChannel" in self && (Vt = new BroadcastChannel("[Firebase] FID Change"), Vt.onmessage = tt => {
        Ht(tt.data.key, tt.data.fid)
      }), Vt
    }

    function zt() {
      0 === wt.size && Vt && (Vt.close(), Vt = null)
    }
    const Et = "firebase-installations-store";
    let St = null;

    function Jt() {
      return St || (St = function(tt, pt) {
        let {
          blocked: ht,
          upgrade: Lt,
          blocking: Rt,
          terminated: At
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const bt = indexedDB.open(tt, pt),
          Ut = it(bt);
        return Lt && bt.addEventListener("upgradeneeded", (tt => {
          Lt(it(bt.result), tt.oldVersion, tt.newVersion, it(bt.transaction))
        })), ht && bt.addEventListener("blocked", (() => ht())), Ut.then((tt => {
          At && tt.addEventListener("close", (() => At())), Rt && tt.addEventListener("versionchange", (() => Rt()))
        })).catch((() => {})), Ut
      }("firebase-installations-database", 1, {
        upgrade: (tt, pt) => {
          if (0 === pt) tt.createObjectStore(Et)
        }
      })), St
    }
    async function tp(tt, pt) {
      const ht = Nt(tt),
        Lt = (await Jt()).transaction(Et, "readwrite"),
        Rt = Lt.objectStore(Et),
        At = await Rt.get(ht);
      return await Rt.put(pt, ht), await Lt.done, At && At.fid === pt.fid || xt(tt, pt.fid), pt
    }
    async function pp(tt) {
      const pt = Nt(tt),
        ht = (await Jt()).transaction(Et, "readwrite");
      await ht.objectStore(Et).delete(pt), await ht.done
    }
    async function hp(tt, pt) {
      const ht = Nt(tt),
        Lt = (await Jt()).transaction(Et, "readwrite"),
        Rt = Lt.objectStore(Et),
        At = await Rt.get(ht),
        bt = pt(At);
      return void 0 === bt ? await Rt.delete(ht) : await Rt.put(bt, ht), await Lt.done, !bt || At && At.fid === bt.fid || xt(tt, bt.fid), bt
    }
    async function Lp(tt) {
      let pt;
      const ht = await hp(tt.appConfig, (ht => {
        const Lt = function(tt) {
            const pt = tt || {
              fid: yt(),
              registrationStatus: 0
            };
            return bp(pt)
          }(ht),
          Rt = function(tt, pt) {
            if (0 === pt.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: pt,
                  registrationPromise: Promise.reject(st.create("app-offline"))
                }
              }
              const ht = {
                  fid: pt.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Lt = async function(tt, pt) {
                  try {
                    const ht = await async function(tt, pt) {
                      let {
                        appConfig: ht,
                        heartbeatServiceProvider: Lt
                      } = tt, {
                        fid: Rt
                      } = pt;
                      const At = Wt(ht),
                        bt = gt(ht),
                        Ut = Lt.getImmediate({
                          optional: !0
                        });
                      if (Ut) {
                        const tt = await Ut.getHeartbeatsHeader();
                        tt && bt.append("x-firebase-client", tt)
                      }
                      const Gt = {
                          fid: Rt,
                          authVersion: jt,
                          appId: ht.appId,
                          sdkVersion: Ct
                        },
                        et = {
                          method: "POST",
                          headers: bt,
                          body: JSON.stringify(Gt)
                        },
                        kt = await nt((() => fetch(At, et)));
                      if (kt.ok) {
                        const tt = await kt.json();
                        return {
                          fid: tt.fid || Rt,
                          registrationStatus: 2,
                          refreshToken: tt.refreshToken,
                          authToken: ut(tt.authToken)
                        }
                      }
                      throw await Pt("Create Installation", kt)
                    }(tt, pt);
                    return tp(tt.appConfig, ht)
                  } catch (ht) {
                    throw dt(ht) && 409 === ht.customData.serverCode ? await pp(tt.appConfig) : await tp(tt.appConfig, {
                      fid: pt.fid,
                      registrationStatus: 0
                    }), ht
                  }
                }(tt, ht);
              return {
                installationEntry: ht,
                registrationPromise: Lt
              }
            }
            return 1 === pt.registrationStatus ? {
              installationEntry: pt,
              registrationPromise: Rp(tt)
            } : {
              installationEntry: pt
            }
          }(tt, Lt);
        return pt = Rt.registrationPromise, Rt.installationEntry
      }));
      return "" === ht.fid ? {
        installationEntry: await pt
      } : {
        installationEntry: ht,
        registrationPromise: pt
      }
    }
    async function Rp(tt) {
      let pt = await Ap(tt.appConfig);
      for (; 1 === pt.registrationStatus;) await vt(100), pt = await Ap(tt.appConfig);
      if (0 === pt.registrationStatus) {
        const {
          installationEntry: pt,
          registrationPromise: ht
        } = await Lp(tt);
        return ht || pt
      }
      return pt
    }

    function Ap(tt) {
      return hp(tt, (tt => {
        if (!tt) throw st.create("installation-not-found");
        return bp(tt)
      }))
    }

    function bp(tt) {
      return 1 === (pt = tt).registrationStatus && pt.registrationTime + Mt < Date.now() ? {
        fid: tt.fid,
        registrationStatus: 0
      } : tt;
      var pt
    }
    async function Up(tt, pt) {
      let {
        appConfig: ht,
        heartbeatServiceProvider: Lt
      } = tt;
      const Rt = function(tt, pt) {
          let {
            fid: ht
          } = pt;
          return `${Wt(tt)}/${ht}/authTokens:generate`
        }(ht, pt),
        At = Ft(ht, pt),
        bt = Lt.getImmediate({
          optional: !0
        });
      if (bt) {
        const tt = await bt.getHeartbeatsHeader();
        tt && At.append("x-firebase-client", tt)
      }
      const Ut = {
          installation: {
            sdkVersion: Ct,
            appId: ht.appId
          }
        },
        Gt = {
          method: "POST",
          headers: At,
          body: JSON.stringify(Ut)
        },
        et = await nt((() => fetch(Rt, Gt)));
      if (et.ok) {
        return ut(await et.json())
      }
      throw await Pt("Generate Auth Token", et)
    }
    async function Gp(tt) {
      let pt, ht = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Lt = await hp(tt.appConfig, (Lt => {
        if (!kp(Lt)) throw st.create("not-registered");
        const Rt = Lt.authToken;
        if (!ht && function(tt) {
            return 2 === tt.requestStatus && ! function(tt) {
              const pt = Date.now();
              return pt < tt.creationTime || tt.creationTime + tt.expiresIn < pt + lt
            }(tt)
          }(Rt)) return Lt;
        if (1 === Rt.requestStatus) return pt = async function(tt, pt) {
          let ht = await ep(tt.appConfig);
          for (; 1 === ht.authToken.requestStatus;) await vt(100), ht = await ep(tt.appConfig);
          const Lt = ht.authToken;
          return 0 === Lt.requestStatus ? Gp(tt, pt) : Lt
        }(tt, ht), Lt;
        {
          if (!navigator.onLine) throw st.create("app-offline");
          const ht = function(tt) {
            const pt = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, tt), {
              authToken: pt
            })
          }(Lt);
          return pt = async function(tt, pt) {
            try {
              const ht = await Up(tt, pt),
                Lt = Object.assign(Object.assign({}, pt), {
                  authToken: ht
                });
              return await tp(tt.appConfig, Lt), ht
            } catch (ht) {
              if (!dt(ht) || 401 !== ht.customData.serverCode && 404 !== ht.customData.serverCode) {
                const ht = Object.assign(Object.assign({}, pt), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await tp(tt.appConfig, ht)
              } else await pp(tt.appConfig);
              throw ht
            }
          }(tt, ht), ht
        }
      }));
      return pt ? await pt : Lt.authToken
    }

    function ep(tt) {
      return hp(tt, (tt => {
        if (!kp(tt)) throw st.create("not-registered");
        const pt = tt.authToken;
        return 1 === (ht = pt).requestStatus && ht.requestTime + Mt < Date.now() ? Object.assign(Object.assign({}, tt), {
          authToken: {
            requestStatus: 0
          }
        }) : tt;
        var ht
      }))
    }

    function kp(tt) {
      return void 0 !== tt && 2 === tt.registrationStatus
    }
    async function mp(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const ht = tt;
      await async function(tt) {
        const {
          registrationPromise: pt
        } = await Lp(tt);
        pt && await pt
      }(ht);
      return (await Gp(ht, pt)).token
    }

    function Tp(tt) {
      return st.create("missing-app-config-values", {
        valueName: tt
      })
    }
    const Op = "installations",
      rp = tt => {
        const pt = tt.getProvider("app").getImmediate(),
          ht = function(tt) {
            if (!tt || !tt.options) throw Tp("App Configuration");
            if (!tt.name) throw Tp("App Name");
            const pt = ["projectId", "apiKey", "appId"];
            for (const ht of pt)
              if (!tt.options[ht]) throw Tp(ht);
            return {
              appName: tt.name,
              projectId: tt.options.projectId,
              apiKey: tt.options.apiKey,
              appId: tt.options.appId
            }
          }(pt);
        return {
          app: pt,
          appConfig: ht,
          heartbeatServiceProvider: (0, Lt.B)(pt, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      fp = tt => {
        const pt = tt.getProvider("app").getImmediate(),
          ht = (0, Lt.B)(pt, Op).getImmediate();
        return {
          getId: () => async function(tt) {
            const pt = tt,
              {
                installationEntry: ht,
                registrationPromise: Lt
              } = await Lp(pt);
            return Lt ? Lt.catch(console.error) : Gp(pt).catch(console.error), ht.fid
          }(ht),
          getToken: tt => mp(ht, tt)
        }
      };
    (0, Lt.C)(new bt.f(Op, rp, "PUBLIC")), (0, Lt.C)(new bt.f("installations-internal", fp, "PRIVATE")), (0, Lt.R)(Bt, Dt), (0, Lt.R)(Bt, Dt, "esm2017");
    const Kp = "analytics",
      ip = "https://www.googletagmanager.com/gtag/js",
      qp = new Rt.f("@firebase/analytics"),
      op = {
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
      Ip = new At.g("analytics", "Analytics", op);

    function Qp(tt) {
      if (!tt.startsWith(ip)) {
        const pt = Ip.create("invalid-gtag-resource", {
          gtagURL: tt
        });
        return qp.warn(pt.message), ""
      }
      return tt
    }

    function Yp(tt) {
      return Promise.all(tt.map((tt => tt.catch((tt => tt)))))
    }

    function Bp(tt, pt) {
      const ht = function(tt, pt) {
          let ht;
          return window.trustedTypes && (ht = window.trustedTypes.createPolicy(tt, pt)), ht
        }("firebase-js-sdk-policy", {
          createScriptURL: Qp
        }),
        Lt = document.createElement("script"),
        Rt = `${ip}?l=${tt}&id=${pt}`;
      Lt.src = ht ? null === ht || void 0 === ht ? void 0 : ht.createScriptURL(Rt) : Rt, Lt.async = !0, document.head.appendChild(Lt)
    }

    function Dp(tt, pt, ht, Lt) {
      return async function(Rt) {
        try {
          for (var At = arguments.length, bt = new Array(At > 1 ? At - 1 : 0), Ut = 1; Ut < At; Ut++) bt[Ut - 1] = arguments[Ut];
          if ("event" === Rt) {
            const [Lt, Rt] = bt;
            await async function(tt, pt, ht, Lt, Rt) {
              try {
                let At = [];
                if (Rt && Rt.send_to) {
                  let tt = Rt.send_to;
                  Array.isArray(tt) || (tt = [tt]);
                  const Lt = await Yp(ht);
                  for (const ht of tt) {
                    const tt = Lt.find((tt => tt.measurementId === ht)),
                      Rt = tt && pt[tt.appId];
                    if (!Rt) {
                      At = [];
                      break
                    }
                    At.push(Rt)
                  }
                }
                0 === At.length && (At = Object.values(pt)), await Promise.all(At), tt("event", Lt, Rt || {})
              } catch (At) {
                qp.error(At)
              }
            }(tt, pt, ht, Lt, Rt)
          } else if ("config" === Rt) {
            const [Rt, At] = bt;
            await async function(tt, pt, ht, Lt, Rt, At) {
              const bt = Lt[Rt];
              try {
                if (bt) await pt[bt];
                else {
                  const tt = (await Yp(ht)).find((tt => tt.measurementId === Rt));
                  tt && await pt[tt.appId]
                }
              } catch (Ut) {
                qp.error(Ut)
              }
              tt("config", Rt, At)
            }(tt, pt, ht, Lt, Rt, At)
          } else if ("consent" === Rt) {
            const [pt] = bt;
            tt("consent", "update", pt)
          } else if ("get" === Rt) {
            const [pt, ht, Lt] = bt;
            tt("get", pt, ht, Lt)
          } else if ("set" === Rt) {
            const [pt] = bt;
            tt("set", pt)
          } else tt(Rt, ...bt)
        } catch (Gt) {
          qp.error(Gt)
        }
      }
    }
    const Mp = new class {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = tt, this.intervalMillis = pt
      }
      getThrottleMetadata(tt) {
        return this.throttleMetadata[tt]
      }
      setThrottleMetadata(tt, pt) {
        this.throttleMetadata[tt] = pt
      }
      deleteThrottleMetadata(tt) {
        delete this.throttleMetadata[tt]
      }
    };

    function Cp(tt) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": tt
      })
    }
    async function jp(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mp,
        ht = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Lt,
        apiKey: Rt,
        measurementId: At
      } = tt.options;
      if (!Lt) throw Ip.create("no-app-id");
      if (!Rt) {
        if (At) return {
          measurementId: At,
          appId: Lt
        };
        throw Ip.create("no-api-key")
      }
      const bt = pt.getThrottleMetadata(Lt) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Ut = new Xp;
      return setTimeout((async () => {
        Ut.abort()
      }), void 0 !== ht ? ht : 6e4), lp({
        appId: Lt,
        apiKey: Rt,
        measurementId: At
      }, bt, Ut, pt)
    }
    async function lp(tt, pt, ht) {
      let {
        throttleEndTimeMillis: Lt,
        backoffCount: Rt
      } = pt, bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Mp;
      var Ut;
      const {
        appId: Gt,
        measurementId: et
      } = tt;
      try {
        await
        function(tt, pt) {
          return new Promise(((ht, Lt) => {
            const Rt = Math.max(pt - Date.now(), 0),
              At = setTimeout(ht, Rt);
            tt.addEventListener((() => {
              clearTimeout(At), Lt(Ip.create("fetch-throttle", {
                throttleEndTimeMillis: pt
              }))
            }))
          }))
        }(ht, Lt)
      } catch (kt) {
        if (et) return qp.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${et} provided in the "measurementId" field in the local Firebase config. [${null===kt||void 0===kt?void 0:kt.message}]`), {
          appId: Gt,
          measurementId: et
        };
        throw kt
      }
      try {
        const pt = await async function(tt) {
          var pt;
          const {
            appId: ht,
            apiKey: Lt
          } = tt, Rt = {
            method: "GET",
            headers: Cp(Lt)
          }, At = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", ht), bt = await fetch(At, Rt);
          if (200 !== bt.status && 304 !== bt.status) {
            let tt = "";
            try {
              const ht = await bt.json();
              (null === (pt = ht.error) || void 0 === pt ? void 0 : pt.message) && (tt = ht.error.message)
            } catch (Ut) {}
            throw Ip.create("config-fetch-failed", {
              httpStatus: bt.status,
              responseMessage: tt
            })
          }
          return bt.json()
        }(tt);
        return bt.deleteThrottleMetadata(Gt), pt
      } catch (kt) {
        const pt = kt;
        if (! function(tt) {
            if (!(tt instanceof At.h) || !tt.customData) return !1;
            const pt = Number(tt.customData.httpStatus);
            return 429 === pt || 500 === pt || 503 === pt || 504 === pt
          }(pt)) {
          if (bt.deleteThrottleMetadata(Gt), et) return qp.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${et} provided in the "measurementId" field in the local Firebase config. [${null===pt||void 0===pt?void 0:pt.message}]`), {
            appId: Gt,
            measurementId: et
          };
          throw kt
        }
        const Lt = 503 === Number(null === (Ut = null === pt || void 0 === pt ? void 0 : pt.customData) || void 0 === Ut ? void 0 : Ut.httpStatus) ? (0, At.p)(Rt, bt.intervalMillis, 30) : (0, At.p)(Rt, bt.intervalMillis),
          mt = {
            throttleEndTimeMillis: Date.now() + Lt,
            backoffCount: Rt + 1
          };
        return bt.setThrottleMetadata(Gt, mt), qp.debug(`Calling attemptFetch again in ${Lt} millis`), lp(tt, mt, ht, bt)
      }
    }
    class Xp {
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
    let sp, dp;

    function Wp(tt) {
      dp = tt
    }

    function Pp(tt) {
      sp = tt
    }
    async function gp(tt, pt, ht, Lt, Rt, bt, Ut) {
      var Gt;
      const et = jp(tt);
      et.then((pt => {
        ht[pt.measurementId] = pt.appId, tt.options.measurementId && pt.measurementId !== tt.options.measurementId && qp.warn(`The measurement ID in the local Firebase config (${tt.options.measurementId}) does not match the measurement ID fetched from the server (${pt.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((tt => qp.error(tt))), pt.push(et);
      const kt = async function() {
        if (!(0, At.P)()) return qp.warn(Ip.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, At.cb)()
        } catch (tt) {
          return qp.warn(Ip.create("indexeddb-unavailable", {
            errorInfo: null === tt || void 0 === tt ? void 0 : tt.toString()
          }).message), !1
        }
        return !0
      }().then((tt => tt ? Lt.getId() : void 0)), [mt, Tt] = await Promise.all([et, kt]);
      (function(tt) {
        const pt = window.document.getElementsByTagName("script");
        for (const ht of Object.values(pt))
          if (ht.src && ht.src.includes(ip) && ht.src.includes(tt)) return ht;
        return null
      })(bt) || Bp(bt, mt.measurementId), dp && (Rt("consent", "default", dp), Wp(void 0)), Rt("js", new Date);
      const Ot = null !== (Gt = null === Ut || void 0 === Ut ? void 0 : Ut.config) && void 0 !== Gt ? Gt : {};
      return Ot.origin = "firebase", Ot.update = !0, null != Tt && (Ot.firebase_id = Tt), Rt("config", mt.measurementId, Ot), sp && (Rt("set", sp), Pp(void 0)), mt.measurementId
    }
    class Fp {
      constructor(tt) {
        this.app = tt
      }
      _delete() {
        return delete np[this.app.options.appId], Promise.resolve()
      }
    }
    let np = {},
      vp = [];
    const Zp = {};
    let yp, Np, wp = "dataLayer",
      xp = "gtag",
      Hp = !1;

    function Vp(tt) {
      if (Hp) throw Ip.create("already-initialized");
      tt.dataLayerName && (wp = tt.dataLayerName), tt.gtagName && (xp = tt.gtagName)
    }

    function cp(tt, pt, ht) {
      ! function() {
        const tt = [];
        if ((0, At.I)() && tt.push("This is a browser extension environment."), (0, At.i)() || tt.push("Cookies are not available."), tt.length > 0) {
          const pt = tt.map(((tt, pt) => `(${pt+1}) ${tt}`)).join(" "),
            ht = Ip.create("invalid-analytics-context", {
              errorInfo: pt
            });
          qp.warn(ht.message)
        }
      }();
      const Lt = tt.options.appId;
      if (!Lt) throw Ip.create("no-app-id");
      if (!tt.options.apiKey) {
        if (!tt.options.measurementId) throw Ip.create("no-api-key");
        qp.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${tt.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != np[Lt]) throw Ip.create("already-exists", {
        id: Lt
      });
      if (!Hp) {
        ! function(tt) {
          let pt = [];
          Array.isArray(window[tt]) ? pt = window[tt] : window[tt] = pt
        }(wp);
        const {
          wrappedGtag: tt,
          gtagCore: pt
        } = function(tt, pt, ht, Lt, Rt) {
          let At = function() {
            for (var tt = arguments.length, pt = new Array(tt), ht = 0; ht < tt; ht++) pt[ht] = arguments[ht];
            window[Lt].push(arguments)
          };
          return window[Rt] && "function" === typeof window[Rt] && (At = window[Rt]), window[Rt] = Dp(At, tt, pt, ht), {
            gtagCore: At,
            wrappedGtag: window[Rt]
          }
        }(np, vp, Zp, wp, xp);
        Np = tt, yp = pt, Hp = !0
      }
      np[Lt] = gp(tt, vp, Zp, pt, yp, wp, ht);
      return new Fp(tt)
    }

    function zp() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Lt.K)();
      tt = (0, At.F)(tt);
      const pt = (0, Lt.B)(tt, Kp);
      return pt.isInitialized() ? pt.getImmediate() : ap(tt)
    }

    function ap(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const ht = (0, Lt.B)(tt, Kp);
      if (ht.isInitialized()) {
        const tt = ht.getImmediate();
        if ((0, At.w)(pt, ht.getOptions())) return tt;
        throw Ip.create("already-initialized")
      }
      return ht.initialize({
        options: pt
      })
    }
    async function Ep() {
      if ((0, At.I)()) return !1;
      if (!(0, At.i)()) return !1;
      if (!(0, At.P)()) return !1;
      try {
        return await (0, At.cb)()
      } catch (tt) {
        return !1
      }
    }

    function Sp(tt, pt, ht) {
      tt = (0, At.F)(tt), async function(tt, pt, ht, Lt) {
        if (Lt && Lt.global) return tt("set", {
          screen_name: ht
        }), Promise.resolve();
        tt("config", await pt, {
          update: !0,
          screen_name: ht
        })
      }(Np, np[tt.app.options.appId], pt, ht).catch((tt => qp.error(tt)))
    }
    async function Jp(tt) {
      return tt = (0, At.F)(tt), async function(tt, pt) {
        const ht = await pt;
        return new Promise(((pt, Lt) => {
          tt("get", ht, "client_id", (tt => {
            tt || Lt(Ip.create("no-client-id")), pt(tt)
          }))
        }))
      }(Np, np[tt.app.options.appId])
    }

    function th(tt, pt, ht) {
      tt = (0, At.F)(tt), async function(tt, pt, ht, Lt) {
        if (Lt && Lt.global) return tt("set", {
          user_id: ht
        }), Promise.resolve();
        tt("config", await pt, {
          update: !0,
          user_id: ht
        })
      }(Np, np[tt.app.options.appId], pt, ht).catch((tt => qp.error(tt)))
    }

    function ph(tt, pt, ht) {
      tt = (0, At.F)(tt), async function(tt, pt, ht, Lt) {
        if (Lt && Lt.global) {
          const pt = {};
          for (const tt of Object.keys(ht)) pt[`user_properties.${tt}`] = ht[tt];
          return tt("set", pt), Promise.resolve()
        }
        tt("config", await pt, {
          update: !0,
          user_properties: ht
        })
      }(Np, np[tt.app.options.appId], pt, ht).catch((tt => qp.error(tt)))
    }

    function hh(tt, pt) {
      tt = (0, At.F)(tt), async function(tt, pt) {
        const ht = await tt;
        window[`ga-disable-${ht}`] = !pt
      }(np[tt.app.options.appId], pt).catch((tt => qp.error(tt)))
    }

    function Lh(tt) {
      Np ? Np("set", tt) : Pp(tt)
    }

    function Rh(tt, pt, ht, Lt) {
      tt = (0, At.F)(tt), async function(tt, pt, ht, Lt, Rt) {
        if (Rt && Rt.global) tt("event", ht, Lt);
        else {
          const Rt = await pt;
          tt("event", ht, Object.assign(Object.assign({}, Lt), {
            send_to: Rt
          }))
        }
      }(Np, np[tt.app.options.appId], pt, ht, Lt).catch((tt => qp.error(tt)))
    }

    function Ah(tt) {
      Np ? Np("consent", "update", tt) : Wp(tt)
    }
    const bh = "@firebase/analytics",
      Uh = "0.10.0";
    (0, Lt.C)(new bt.f(Kp, ((tt, pt) => {
      let {
        options: ht
      } = pt;
      return cp(tt.getProvider("app").getImmediate(), tt.getProvider("installations-internal").getImmediate(), ht)
    }), "PUBLIC")), (0, Lt.C)(new bt.f("analytics-internal", (function(tt) {
      try {
        const pt = tt.getProvider(Kp).getImmediate();
        return {
          logEvent: (tt, ht, Lt) => Rh(pt, tt, ht, Lt)
        }
      } catch (pt) {
        throw Ip.create("interop-component-reg-failed", {
          reason: pt
        })
      }
    }), "PRIVATE")), (0, Lt.R)(bh, Uh), (0, Lt.R)(bh, Uh, "esm2017")
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);