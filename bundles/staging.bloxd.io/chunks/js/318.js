/*! For license information please see 31brog.318.fb1fa25f.chunk.js.LICENSE.txt */
export const id = 318;
export const ids = [318];
export const modules = {
  43300: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      getAnalytics: () => hL,
      getGoogleAnalyticsClientId: () => VL,
      initializeAnalytics: () => mL,
      isSupported: () => GL,
      logEvent: () => tt,
      setAnalyticsCollectionEnabled: () => rt,
      setConsent: () => pt,
      setCurrentScreen: () => QL,
      setDefaultEventParameters: () => Lt,
      setUserId: () => zL,
      setUserProperties: () => UL,
      settings: () => XL
    });
    var pr = tr(43282),
      sr = tr(43292),
      Kr = tr(43289),
      Cr = tr(43286);
    let br, kr;
    const Sr = new WeakMap,
      Rr = new WeakMap,
      Nr = new WeakMap,
      yr = new WeakMap,
      qr = new WeakMap;
    let Br = {
      get(rr, Lr, tr) {
        if (rr instanceof IDBTransaction) {
          if ("done" === Lr) return Rr.get(rr);
          if ("objectStoreNames" === Lr) return rr.objectStoreNames || Nr.get(rr);
          if ("store" === Lr) return tr.objectStoreNames[1] ? void 0 : tr.objectStore(tr.objectStoreNames[0])
        }
        return Zr(rr[Lr])
      },
      set: (rr, Lr, tr) => (rr[Lr] = tr, !0),
      has: (rr, Lr) => rr instanceof IDBTransaction && ("done" === Lr || "store" === Lr) || Lr in rr
    };

    function ar(rr) {
      return rr !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (kr || (kr = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(rr) ? function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        return rr.apply(vr(this), tr), Zr(Sr.get(this))
      } : function() {
        for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
        return Zr(rr.apply(vr(this), tr))
      } : function(Lr) {
        for (var tr = arguments.length, pr = new Array(tr > 1 ? tr - 1 : 0), sr = 1; sr < tr; sr++) pr[sr - 1] = arguments[sr];
        const Kr = rr.call(vr(this), Lr, ...pr);
        return Nr.set(Kr, Lr.sort ? Lr.sort() : [Lr]), Zr(Kr)
      }
    }

    function er(rr) {
      return "function" === typeof rr ? ar(rr) : (rr instanceof IDBTransaction && function(rr) {
        if (Rr.has(rr)) return;
        const Lr = new Promise(((Lr, tr) => {
          const pr = () => {
              rr.removeEventListener("complete", sr), rr.removeEventListener("error", Kr), rr.removeEventListener("abort", Kr)
            },
            sr = () => {
              Lr(), pr()
            },
            Kr = () => {
              tr(rr.error || new DOMException("AbortError", "AbortError")), pr()
            };
          rr.addEventListener("complete", sr), rr.addEventListener("error", Kr), rr.addEventListener("abort", Kr)
        }));
        Rr.set(rr, Lr)
      }(rr), Lr = rr, (br || (br = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((rr => Lr instanceof rr)) ? new Proxy(rr, Br) : rr);
      var Lr
    }

    function Zr(rr) {
      if (rr instanceof IDBRequest) return function(rr) {
        const Lr = new Promise(((Lr, tr) => {
          const pr = () => {
              rr.removeEventListener("success", sr), rr.removeEventListener("error", Kr)
            },
            sr = () => {
              Lr(Zr(rr.result)), pr()
            },
            Kr = () => {
              tr(rr.error), pr()
            };
          rr.addEventListener("success", sr), rr.addEventListener("error", Kr)
        }));
        return Lr.then((Lr => {
          Lr instanceof IDBCursor && Sr.set(Lr, rr)
        })).catch((() => {})), qr.set(Lr, rr), Lr
      }(rr);
      if (yr.has(rr)) return yr.get(rr);
      const Lr = er(rr);
      return Lr !== rr && (yr.set(rr, Lr), qr.set(Lr, rr)), Lr
    }
    const vr = rr => qr.get(rr);
    const wr = ["get", "getKey", "getAll", "getAllKeys", "count"],
      xr = ["put", "add", "delete", "clear"],
      jr = new Map;

    function gr(rr, Lr) {
      if (!(rr instanceof IDBDatabase) || Lr in rr || "string" !== typeof Lr) return;
      if (jr.get(Lr)) return jr.get(Lr);
      const tr = Lr.replace(/FromIndex$/, ""),
        pr = Lr !== tr,
        sr = xr.includes(tr);
      if (!(tr in (pr ? IDBIndex : IDBObjectStore).prototype) || !sr && !wr.includes(tr)) return;
      const Kr = async function(rr) {
        const Lr = this.transaction(rr, sr ? "readwrite" : "readonly");
        let Kr = Lr.store;
        for (var Cr = arguments.length, br = new Array(Cr > 1 ? Cr - 1 : 0), kr = 1; kr < Cr; kr++) br[kr - 1] = arguments[kr];
        return pr && (Kr = Kr.index(br.shift())), (await Promise.all([Kr[tr](...br), sr && Lr.done]))[0]
      };
      return jr.set(Lr, Kr), Kr
    }
    Br = (rr => ({
      ...rr,
      get: (Lr, tr, pr) => gr(Lr, tr) || rr.get(Lr, tr, pr),
      has: (Lr, tr) => !!gr(Lr, tr) || rr.has(Lr, tr)
    }))(Br);
    const cr = "@firebase/installations",
      lr = "0.6.4",
      fr = 1e4,
      ur = `w:${lr}`,
      Hr = "FIS_v2",
      Er = 36e5,
      Yr = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Fr = new Kr.h("installations", "Installations", Yr);

    function ir(rr) {
      return rr instanceof Kr.j && rr.code.includes("request-failed")
    }

    function nr(rr) {
      let {
        projectId: Lr
      } = rr;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Lr}/installations`
    }

    function Dr(rr) {
      return {
        token: rr.token,
        requestStatus: 2,
        expiresIn: (Lr = rr.expiresIn, Number(Lr.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Lr
    }
    async function Tr(rr, Lr) {
      const tr = (await Lr.json()).error;
      return Fr.create("request-failed", {
        requestName: rr,
        serverCode: tr.code,
        serverMessage: tr.message,
        serverStatus: tr.status
      })
    }

    function Jr(rr) {
      let {
        apiKey: Lr
      } = rr;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Lr
      })
    }

    function Wr(rr, Lr) {
      let {
        refreshToken: tr
      } = Lr;
      const pr = Jr(rr);
      return pr.append("Authorization", function(rr) {
        return `${Hr} ${rr}`
      }(tr)), pr
    }
    async function Pr(rr) {
      const Lr = await rr();
      return Lr.status >= 500 && Lr.status < 600 ? rr() : Lr
    }

    function or(rr) {
      return new Promise((Lr => {
        setTimeout(Lr, rr)
      }))
    }
    const Or = /^[cdef][\w-]{21}$/;

    function Ar() {
      try {
        const rr = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(rr), rr[0] = 112 + rr[0] % 16;
        const Lr = function(rr) {
          const Lr = (tr = rr, btoa(String.fromCharCode(...tr)).replace(/\+/g, "-").replace(/\//g, "_"));
          var tr;
          return Lr.substr(0, 22)
        }(rr);
        return Or.test(Lr) ? Lr : ""
      } catch (rr) {
        return ""
      }
    }

    function dr(rr) {
      return `${rr.appName}!${rr.appId}`
    }
    const Ir = new Map;

    function Xr(rr, Lr) {
      const tr = dr(rr);
      Mr(tr, Lr),
        function(rr, Lr) {
          const tr = mr();
          tr && tr.postMessage({
            key: rr,
            fid: Lr
          });
          Gr()
        }(tr, Lr)
    }

    function Mr(rr, Lr) {
      const tr = Ir.get(rr);
      if (tr)
        for (const pr of tr) pr(Lr)
    }
    let hr = null;

    function mr() {
      return !hr && "BroadcastChannel" in self && (hr = new BroadcastChannel("[Firebase] FID Change"), hr.onmessage = rr => {
        Mr(rr.data.key, rr.data.fid)
      }), hr
    }

    function Gr() {
      0 === Ir.size && hr && (hr.close(), hr = null)
    }
    const Qr = "firebase-installations-store";
    let Vr = null;

    function zr() {
      return Vr || (Vr = function(rr, Lr) {
        let {
          blocked: tr,
          upgrade: pr,
          blocking: sr,
          terminated: Kr
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Cr = indexedDB.open(rr, Lr),
          br = Zr(Cr);
        return pr && Cr.addEventListener("upgradeneeded", (rr => {
          pr(Zr(Cr.result), rr.oldVersion, rr.newVersion, Zr(Cr.transaction))
        })), tr && Cr.addEventListener("blocked", (() => tr())), br.then((rr => {
          Kr && rr.addEventListener("close", (() => Kr())), sr && rr.addEventListener("versionchange", (() => sr()))
        })).catch((() => {})), br
      }("firebase-installations-database", 1, {
        upgrade: (rr, Lr) => {
          if (0 === Lr) rr.createObjectStore(Qr)
        }
      })), Vr
    }
    async function Ur(rr, Lr) {
      const tr = dr(rr),
        pr = (await zr()).transaction(Qr, "readwrite"),
        sr = pr.objectStore(Qr),
        Kr = await sr.get(tr);
      return await sr.put(Lr, tr), await pr.done, Kr && Kr.fid === Lr.fid || Xr(rr, Lr.fid), Lr
    }
    async function rL(rr) {
      const Lr = dr(rr),
        tr = (await zr()).transaction(Qr, "readwrite");
      await tr.objectStore(Qr).delete(Lr), await tr.done
    }
    async function LL(rr, Lr) {
      const tr = dr(rr),
        pr = (await zr()).transaction(Qr, "readwrite"),
        sr = pr.objectStore(Qr),
        Kr = await sr.get(tr),
        Cr = Lr(Kr);
      return void 0 === Cr ? await sr.delete(tr) : await sr.put(Cr, tr), await pr.done, !Cr || Kr && Kr.fid === Cr.fid || Xr(rr, Cr.fid), Cr
    }
    async function tL(rr) {
      let Lr;
      const tr = await LL(rr.appConfig, (tr => {
        const pr = function(rr) {
            const Lr = rr || {
              fid: Ar(),
              registrationStatus: 0
            };
            return KL(Lr)
          }(tr),
          sr = function(rr, Lr) {
            if (0 === Lr.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Lr,
                  registrationPromise: Promise.reject(Fr.create("app-offline"))
                }
              }
              const tr = {
                  fid: Lr.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                pr = async function(rr, Lr) {
                  try {
                    const tr = await async function(rr, Lr) {
                      let {
                        appConfig: tr,
                        heartbeatServiceProvider: pr
                      } = rr, {
                        fid: sr
                      } = Lr;
                      const Kr = nr(tr),
                        Cr = Jr(tr),
                        br = pr.getImmediate({
                          optional: !0
                        });
                      if (br) {
                        const rr = await br.getHeartbeatsHeader();
                        rr && Cr.append("x-firebase-client", rr)
                      }
                      const kr = {
                          fid: sr,
                          authVersion: Hr,
                          appId: tr.appId,
                          sdkVersion: ur
                        },
                        Sr = {
                          method: "POST",
                          headers: Cr,
                          body: JSON.stringify(kr)
                        },
                        Rr = await Pr((() => fetch(Kr, Sr)));
                      if (Rr.ok) {
                        const rr = await Rr.json();
                        return {
                          fid: rr.fid || sr,
                          registrationStatus: 2,
                          refreshToken: rr.refreshToken,
                          authToken: Dr(rr.authToken)
                        }
                      }
                      throw await Tr("Create Installation", Rr)
                    }(rr, Lr);
                    return Ur(rr.appConfig, tr)
                  } catch (tr) {
                    throw ir(tr) && 409 === tr.customData.serverCode ? await rL(rr.appConfig) : await Ur(rr.appConfig, {
                      fid: Lr.fid,
                      registrationStatus: 0
                    }), tr
                  }
                }(rr, tr);
              return {
                installationEntry: tr,
                registrationPromise: pr
              }
            }
            return 1 === Lr.registrationStatus ? {
              installationEntry: Lr,
              registrationPromise: pL(rr)
            } : {
              installationEntry: Lr
            }
          }(rr, pr);
        return Lr = sr.registrationPromise, sr.installationEntry
      }));
      return "" === tr.fid ? {
        installationEntry: await Lr
      } : {
        installationEntry: tr,
        registrationPromise: Lr
      }
    }
    async function pL(rr) {
      let Lr = await sL(rr.appConfig);
      for (; 1 === Lr.registrationStatus;) await or(100), Lr = await sL(rr.appConfig);
      if (0 === Lr.registrationStatus) {
        const {
          installationEntry: Lr,
          registrationPromise: tr
        } = await tL(rr);
        return tr || Lr
      }
      return Lr
    }

    function sL(rr) {
      return LL(rr, (rr => {
        if (!rr) throw Fr.create("installation-not-found");
        return KL(rr)
      }))
    }

    function KL(rr) {
      return 1 === (Lr = rr).registrationStatus && Lr.registrationTime + fr < Date.now() ? {
        fid: rr.fid,
        registrationStatus: 0
      } : rr;
      var Lr
    }
    async function CL(rr, Lr) {
      let {
        appConfig: tr,
        heartbeatServiceProvider: pr
      } = rr;
      const sr = function(rr, Lr) {
          let {
            fid: tr
          } = Lr;
          return `${nr(rr)}/${tr}/authTokens:generate`
        }(tr, Lr),
        Kr = Wr(tr, Lr),
        Cr = pr.getImmediate({
          optional: !0
        });
      if (Cr) {
        const rr = await Cr.getHeartbeatsHeader();
        rr && Kr.append("x-firebase-client", rr)
      }
      const br = {
          installation: {
            sdkVersion: ur,
            appId: tr.appId
          }
        },
        kr = {
          method: "POST",
          headers: Kr,
          body: JSON.stringify(br)
        },
        Sr = await Pr((() => fetch(sr, kr)));
      if (Sr.ok) {
        return Dr(await Sr.json())
      }
      throw await Tr("Generate Auth Token", Sr)
    }
    async function bL(rr) {
      let Lr, tr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const pr = await LL(rr.appConfig, (pr => {
        if (!SL(pr)) throw Fr.create("not-registered");
        const sr = pr.authToken;
        if (!tr && function(rr) {
            return 2 === rr.requestStatus && ! function(rr) {
              const Lr = Date.now();
              return Lr < rr.creationTime || rr.creationTime + rr.expiresIn < Lr + Er
            }(rr)
          }(sr)) return pr;
        if (1 === sr.requestStatus) return Lr = async function(rr, Lr) {
          let tr = await kL(rr.appConfig);
          for (; 1 === tr.authToken.requestStatus;) await or(100), tr = await kL(rr.appConfig);
          const pr = tr.authToken;
          return 0 === pr.requestStatus ? bL(rr, Lr) : pr
        }(rr, tr), pr;
        {
          if (!navigator.onLine) throw Fr.create("app-offline");
          const tr = function(rr) {
            const Lr = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, rr), {
              authToken: Lr
            })
          }(pr);
          return Lr = async function(rr, Lr) {
            try {
              const tr = await CL(rr, Lr),
                pr = Object.assign(Object.assign({}, Lr), {
                  authToken: tr
                });
              return await Ur(rr.appConfig, pr), tr
            } catch (tr) {
              if (!ir(tr) || 401 !== tr.customData.serverCode && 404 !== tr.customData.serverCode) {
                const tr = Object.assign(Object.assign({}, Lr), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await Ur(rr.appConfig, tr)
              } else await rL(rr.appConfig);
              throw tr
            }
          }(rr, tr), tr
        }
      }));
      return Lr ? await Lr : pr.authToken
    }

    function kL(rr) {
      return LL(rr, (rr => {
        if (!SL(rr)) throw Fr.create("not-registered");
        const Lr = rr.authToken;
        return 1 === (tr = Lr).requestStatus && tr.requestTime + fr < Date.now() ? Object.assign(Object.assign({}, rr), {
          authToken: {
            requestStatus: 0
          }
        }) : rr;
        var tr
      }))
    }

    function SL(rr) {
      return void 0 !== rr && 2 === rr.registrationStatus
    }
    async function RL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const tr = rr;
      await async function(rr) {
        const {
          registrationPromise: Lr
        } = await tL(rr);
        Lr && await Lr
      }(tr);
      return (await bL(tr, Lr)).token
    }

    function NL(rr) {
      return Fr.create("missing-app-config-values", {
        valueName: rr
      })
    }
    const yL = "installations",
      qL = rr => {
        const Lr = rr.getProvider("app").getImmediate(),
          tr = function(rr) {
            if (!rr || !rr.options) throw NL("App Configuration");
            if (!rr.name) throw NL("App Name");
            const Lr = ["projectId", "apiKey", "appId"];
            for (const tr of Lr)
              if (!rr.options[tr]) throw NL(tr);
            return {
              appName: rr.name,
              projectId: rr.options.projectId,
              apiKey: rr.options.apiKey,
              appId: rr.options.appId
            }
          }(Lr);
        return {
          app: Lr,
          appConfig: tr,
          heartbeatServiceProvider: (0, pr.z)(Lr, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      BL = rr => {
        const Lr = rr.getProvider("app").getImmediate(),
          tr = (0, pr.z)(Lr, yL).getImmediate();
        return {
          getId: () => async function(rr) {
            const Lr = rr,
              {
                installationEntry: tr,
                registrationPromise: pr
              } = await tL(Lr);
            return pr ? pr.catch(console.error) : bL(Lr).catch(console.error), tr.fid
          }(tr),
          getToken: rr => RL(tr, rr)
        }
      };
    (0, pr.D)(new Cr.g(yL, qL, "PUBLIC")), (0, pr.D)(new Cr.g("installations-internal", BL, "PRIVATE")), (0, pr.X)(cr, lr), (0, pr.X)(cr, lr, "esm2017");
    const aL = "analytics",
      eL = "https://www.googletagmanager.com/gtag/js",
      ZL = new sr.c("@firebase/analytics"),
      vL = {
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
      wL = new Kr.h("analytics", "Analytics", vL);

    function xL(rr) {
      if (!rr.startsWith(eL)) {
        const Lr = wL.create("invalid-gtag-resource", {
          gtagURL: rr
        });
        return ZL.warn(Lr.message), ""
      }
      return rr
    }

    function jL(rr) {
      return Promise.all(rr.map((rr => rr.catch((rr => rr)))))
    }

    function gL(rr, Lr) {
      const tr = function(rr, Lr) {
          let tr;
          return window.trustedTypes && (tr = window.trustedTypes.createPolicy(rr, Lr)), tr
        }("firebase-js-sdk-policy", {
          createScriptURL: xL
        }),
        pr = document.createElement("script"),
        sr = `${eL}?l=${rr}&id=${Lr}`;
      pr.src = tr ? null === tr || void 0 === tr ? void 0 : tr.createScriptURL(sr) : sr, pr.async = !0, document.head.appendChild(pr)
    }

    function cL(rr, Lr, tr, pr) {
      return async function(sr) {
        try {
          for (var Kr = arguments.length, Cr = new Array(Kr > 1 ? Kr - 1 : 0), br = 1; br < Kr; br++) Cr[br - 1] = arguments[br];
          if ("event" === sr) {
            const [pr, sr] = Cr;
            await async function(rr, Lr, tr, pr, sr) {
              try {
                let Kr = [];
                if (sr && sr.send_to) {
                  let rr = sr.send_to;
                  Array.isArray(rr) || (rr = [rr]);
                  const pr = await jL(tr);
                  for (const tr of rr) {
                    const rr = pr.find((rr => rr.measurementId === tr)),
                      sr = rr && Lr[rr.appId];
                    if (!sr) {
                      Kr = [];
                      break
                    }
                    Kr.push(sr)
                  }
                }
                0 === Kr.length && (Kr = Object.values(Lr)), await Promise.all(Kr), rr("event", pr, sr || {})
              } catch (Kr) {
                ZL.error(Kr)
              }
            }(rr, Lr, tr, pr, sr)
          } else if ("config" === sr) {
            const [sr, Kr] = Cr;
            await async function(rr, Lr, tr, pr, sr, Kr) {
              const Cr = pr[sr];
              try {
                if (Cr) await Lr[Cr];
                else {
                  const rr = (await jL(tr)).find((rr => rr.measurementId === sr));
                  rr && await Lr[rr.appId]
                }
              } catch (br) {
                ZL.error(br)
              }
              rr("config", sr, Kr)
            }(rr, Lr, tr, pr, sr, Kr)
          } else if ("consent" === sr) {
            const [Lr] = Cr;
            rr("consent", "update", Lr)
          } else if ("get" === sr) {
            const [Lr, tr, pr] = Cr;
            rr("get", Lr, tr, pr)
          } else if ("set" === sr) {
            const [Lr] = Cr;
            rr("set", Lr)
          } else rr(sr, ...Cr)
        } catch (kr) {
          ZL.error(kr)
        }
      }
    }
    const lL = new class {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = rr, this.intervalMillis = Lr
      }
      getThrottleMetadata(rr) {
        return this.throttleMetadata[rr]
      }
      setThrottleMetadata(rr, Lr) {
        this.throttleMetadata[rr] = Lr
      }
      deleteThrottleMetadata(rr) {
        delete this.throttleMetadata[rr]
      }
    };

    function fL(rr) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": rr
      })
    }
    async function uL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lL,
        tr = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: pr,
        apiKey: sr,
        measurementId: Kr
      } = rr.options;
      if (!pr) throw wL.create("no-app-id");
      if (!sr) {
        if (Kr) return {
          measurementId: Kr,
          appId: pr
        };
        throw wL.create("no-api-key")
      }
      const Cr = Lr.getThrottleMetadata(pr) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        br = new EL;
      return setTimeout((async () => {
        br.abort()
      }), void 0 !== tr ? tr : 6e4), HL({
        appId: pr,
        apiKey: sr,
        measurementId: Kr
      }, Cr, br, Lr)
    }
    async function HL(rr, Lr, tr) {
      let {
        throttleEndTimeMillis: pr,
        backoffCount: sr
      } = Lr, Cr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lL;
      var br;
      const {
        appId: kr,
        measurementId: Sr
      } = rr;
      try {
        await
        function(rr, Lr) {
          return new Promise(((tr, pr) => {
            const sr = Math.max(Lr - Date.now(), 0),
              Kr = setTimeout(tr, sr);
            rr.addEventListener((() => {
              clearTimeout(Kr), pr(wL.create("fetch-throttle", {
                throttleEndTimeMillis: Lr
              }))
            }))
          }))
        }(tr, pr)
      } catch (Rr) {
        if (Sr) return ZL.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Sr} provided in the "measurementId" field in the local Firebase config. [${null===Rr||void 0===Rr?void 0:Rr.message}]`), {
          appId: kr,
          measurementId: Sr
        };
        throw Rr
      }
      try {
        const Lr = await async function(rr) {
          var Lr;
          const {
            appId: tr,
            apiKey: pr
          } = rr, sr = {
            method: "GET",
            headers: fL(pr)
          }, Kr = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", tr), Cr = await fetch(Kr, sr);
          if (200 !== Cr.status && 304 !== Cr.status) {
            let rr = "";
            try {
              const tr = await Cr.json();
              (null === (Lr = tr.error) || void 0 === Lr ? void 0 : Lr.message) && (rr = tr.error.message)
            } catch (br) {}
            throw wL.create("config-fetch-failed", {
              httpStatus: Cr.status,
              responseMessage: rr
            })
          }
          return Cr.json()
        }(rr);
        return Cr.deleteThrottleMetadata(kr), Lr
      } catch (Rr) {
        const Lr = Rr;
        if (! function(rr) {
            if (!(rr instanceof Kr.j) || !rr.customData) return !1;
            const Lr = Number(rr.customData.httpStatus);
            return 429 === Lr || 500 === Lr || 503 === Lr || 504 === Lr
          }(Lr)) {
          if (Cr.deleteThrottleMetadata(kr), Sr) return ZL.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${Sr} provided in the "measurementId" field in the local Firebase config. [${null===Lr||void 0===Lr?void 0:Lr.message}]`), {
            appId: kr,
            measurementId: Sr
          };
          throw Rr
        }
        const pr = 503 === Number(null === (br = null === Lr || void 0 === Lr ? void 0 : Lr.customData) || void 0 === br ? void 0 : br.httpStatus) ? (0, Kr.v)(sr, Cr.intervalMillis, 30) : (0, Kr.v)(sr, Cr.intervalMillis),
          Nr = {
            throttleEndTimeMillis: Date.now() + pr,
            backoffCount: sr + 1
          };
        return Cr.setThrottleMetadata(kr, Nr), ZL.debug(`Calling attemptFetch again in ${pr} millis`), HL(rr, Nr, tr, Cr)
      }
    }
    class EL {
      constructor() {
        this.listeners = []
      }
      addEventListener(rr) {
        this.listeners.push(rr)
      }
      abort() {
        this.listeners.forEach((rr => rr()))
      }
    }
    let YL, FL;

    function iL(rr) {
      FL = rr
    }

    function nL(rr) {
      YL = rr
    }
    async function DL(rr, Lr, tr, pr, sr, Cr, br) {
      var kr;
      const Sr = uL(rr);
      Sr.then((Lr => {
        tr[Lr.measurementId] = Lr.appId, rr.options.measurementId && Lr.measurementId !== rr.options.measurementId && ZL.warn(`The measurement ID in the local Firebase config (${rr.options.measurementId}) does not match the measurement ID fetched from the server (${Lr.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((rr => ZL.error(rr))), Lr.push(Sr);
      const Rr = async function() {
        if (!(0, Kr.ab)()) return ZL.warn(wL.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Kr.pb)()
        } catch (rr) {
          return ZL.warn(wL.create("indexeddb-unavailable", {
            errorInfo: null === rr || void 0 === rr ? void 0 : rr.toString()
          }).message), !1
        }
        return !0
      }().then((rr => rr ? pr.getId() : void 0)), [Nr, yr] = await Promise.all([Sr, Rr]);
      (function(rr) {
        const Lr = window.document.getElementsByTagName("script");
        for (const tr of Object.values(Lr))
          if (tr.src && tr.src.includes(eL) && tr.src.includes(rr)) return tr;
        return null
      })(Cr) || gL(Cr, Nr.measurementId), FL && (sr("consent", "default", FL), iL(void 0)), sr("js", new Date);
      const qr = null !== (kr = null === br || void 0 === br ? void 0 : br.config) && void 0 !== kr ? kr : {};
      return qr.origin = "firebase", qr.update = !0, null != yr && (qr.firebase_id = yr), sr("config", Nr.measurementId, qr), YL && (sr("set", YL), nL(void 0)), Nr.measurementId
    }
    class TL {
      constructor(rr) {
        this.app = rr
      }
      _delete() {
        return delete JL[this.app.options.appId], Promise.resolve()
      }
    }
    let JL = {},
      WL = [];
    const PL = {};
    let oL, OL, AL = "dataLayer",
      dL = "gtag",
      IL = !1;

    function XL(rr) {
      if (IL) throw wL.create("already-initialized");
      rr.dataLayerName && (AL = rr.dataLayerName), rr.gtagName && (dL = rr.gtagName)
    }

    function ML(rr, Lr, tr) {
      ! function() {
        const rr = [];
        if ((0, Kr.S)() && rr.push("This is a browser extension environment."), (0, Kr.m)() || rr.push("Cookies are not available."), rr.length > 0) {
          const Lr = rr.map(((rr, Lr) => `(${Lr+1}) ${rr}`)).join(" "),
            tr = wL.create("invalid-analytics-context", {
              errorInfo: Lr
            });
          ZL.warn(tr.message)
        }
      }();
      const pr = rr.options.appId;
      if (!pr) throw wL.create("no-app-id");
      if (!rr.options.apiKey) {
        if (!rr.options.measurementId) throw wL.create("no-api-key");
        ZL.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${rr.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != JL[pr]) throw wL.create("already-exists", {
        id: pr
      });
      if (!IL) {
        ! function(rr) {
          let Lr = [];
          Array.isArray(window[rr]) ? Lr = window[rr] : window[rr] = Lr
        }(AL);
        const {
          wrappedGtag: rr,
          gtagCore: Lr
        } = function(rr, Lr, tr, pr, sr) {
          let Kr = function() {
            for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
            window[pr].push(arguments)
          };
          return window[sr] && "function" === typeof window[sr] && (Kr = window[sr]), window[sr] = cL(Kr, rr, Lr, tr), {
            gtagCore: Kr,
            wrappedGtag: window[sr]
          }
        }(JL, WL, PL, AL, dL);
        OL = rr, oL = Lr, IL = !0
      }
      JL[pr] = DL(rr, WL, PL, Lr, oL, AL, tr);
      return new TL(rr)
    }

    function hL() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pr.Q)();
      rr = (0, Kr.N)(rr);
      const Lr = (0, pr.z)(rr, aL);
      return Lr.isInitialized() ? Lr.getImmediate() : mL(rr)
    }

    function mL(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const tr = (0, pr.z)(rr, aL);
      if (tr.isInitialized()) {
        const rr = tr.getImmediate();
        if ((0, Kr.C)(Lr, tr.getOptions())) return rr;
        throw wL.create("already-initialized")
      }
      return tr.initialize({
        options: Lr
      })
    }
    async function GL() {
      if ((0, Kr.S)()) return !1;
      if (!(0, Kr.m)()) return !1;
      if (!(0, Kr.ab)()) return !1;
      try {
        return await (0, Kr.pb)()
      } catch (rr) {
        return !1
      }
    }

    function QL(rr, Lr, tr) {
      rr = (0, Kr.N)(rr), async function(rr, Lr, tr, pr) {
        if (pr && pr.global) return rr("set", {
          screen_name: tr
        }), Promise.resolve();
        rr("config", await Lr, {
          update: !0,
          screen_name: tr
        })
      }(OL, JL[rr.app.options.appId], Lr, tr).catch((rr => ZL.error(rr)))
    }
    async function VL(rr) {
      return rr = (0, Kr.N)(rr), async function(rr, Lr) {
        const tr = await Lr;
        return new Promise(((Lr, pr) => {
          rr("get", tr, "client_id", (rr => {
            rr || pr(wL.create("no-client-id")), Lr(rr)
          }))
        }))
      }(OL, JL[rr.app.options.appId])
    }

    function zL(rr, Lr, tr) {
      rr = (0, Kr.N)(rr), async function(rr, Lr, tr, pr) {
        if (pr && pr.global) return rr("set", {
          user_id: tr
        }), Promise.resolve();
        rr("config", await Lr, {
          update: !0,
          user_id: tr
        })
      }(OL, JL[rr.app.options.appId], Lr, tr).catch((rr => ZL.error(rr)))
    }

    function UL(rr, Lr, tr) {
      rr = (0, Kr.N)(rr), async function(rr, Lr, tr, pr) {
        if (pr && pr.global) {
          const Lr = {};
          for (const rr of Object.keys(tr)) Lr[`user_properties.${rr}`] = tr[rr];
          return rr("set", Lr), Promise.resolve()
        }
        rr("config", await Lr, {
          update: !0,
          user_properties: tr
        })
      }(OL, JL[rr.app.options.appId], Lr, tr).catch((rr => ZL.error(rr)))
    }

    function rt(rr, Lr) {
      rr = (0, Kr.N)(rr), async function(rr, Lr) {
        const tr = await rr;
        window[`ga-disable-${tr}`] = !Lr
      }(JL[rr.app.options.appId], Lr).catch((rr => ZL.error(rr)))
    }

    function Lt(rr) {
      OL ? OL("set", rr) : nL(rr)
    }

    function tt(rr, Lr, tr, pr) {
      rr = (0, Kr.N)(rr), async function(rr, Lr, tr, pr, sr) {
        if (sr && sr.global) rr("event", tr, pr);
        else {
          const sr = await Lr;
          rr("event", tr, Object.assign(Object.assign({}, pr), {
            send_to: sr
          }))
        }
      }(OL, JL[rr.app.options.appId], Lr, tr, pr).catch((rr => ZL.error(rr)))
    }

    function pt(rr) {
      OL ? OL("consent", "update", rr) : iL(rr)
    }
    const st = "@firebase/analytics",
      Kt = "0.10.0";
    (0, pr.D)(new Cr.g(aL, ((rr, Lr) => {
      let {
        options: tr
      } = Lr;
      return ML(rr.getProvider("app").getImmediate(), rr.getProvider("installations-internal").getImmediate(), tr)
    }), "PUBLIC")), (0, pr.D)(new Cr.g("analytics-internal", (function(rr) {
      try {
        const Lr = rr.getProvider(aL).getImmediate();
        return {
          logEvent: (rr, tr, pr) => tt(Lr, rr, tr, pr)
        }
      } catch (Lr) {
        throw wL.create("interop-component-reg-failed", {
          reason: Lr
        })
      }
    }), "PRIVATE")), (0, pr.X)(st, Kt), (0, pr.X)(st, Kt, "esm2017")
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);