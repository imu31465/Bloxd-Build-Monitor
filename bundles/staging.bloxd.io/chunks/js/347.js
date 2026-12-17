/*! For license information please see a7xjci.347.c5458244.chunk.js.LICENSE.txt */
export const id = 347;
export const ids = [347];
export const modules = {
  44109: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      getAnalytics: () => sj,
      getGoogleAnalyticsClientId: () => vj,
      initializeAnalytics: () => bj,
      isSupported: () => Mj,
      logEvent: () => ee,
      setAnalyticsCollectionEnabled: () => Ue,
      setConsent: () => ne,
      setCurrentScreen: () => xj,
      setDefaultEventParameters: () => je,
      setUserId: () => Pj,
      setUserProperties: () => dj,
      settings: () => mj
    });
    var nU = eU(44086),
      FU = eU(44102),
      OU = eU(44098),
      pU = eU(44095);
    let KU, TU;
    const wU = new WeakMap,
      qU = new WeakMap,
      uU = new WeakMap,
      AU = new WeakMap,
      lU = new WeakMap;
    let JU = {
      get(UU, jU, eU) {
        if (UU instanceof IDBTransaction) {
          if ("done" === jU) return qU.get(UU);
          if ("objectStoreNames" === jU) return UU.objectStoreNames || uU.get(UU);
          if ("store" === jU) return eU.objectStoreNames[1] ? void 0 : eU.objectStore(eU.objectStoreNames[0])
        }
        return zU(UU[jU])
      },
      set: (UU, jU, eU) => (UU[jU] = eU, !0),
      has: (UU, jU) => UU instanceof IDBTransaction && ("done" === jU || "store" === jU) || jU in UU
    };

    function WU(UU) {
      return UU !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (TU || (TU = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(UU) ? function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        return UU.apply(fU(this), eU), zU(wU.get(this))
      } : function() {
        for (var jU = arguments.length, eU = new Array(jU), nU = 0; nU < jU; nU++) eU[nU] = arguments[nU];
        return zU(UU.apply(fU(this), eU))
      } : function(jU) {
        for (var eU = arguments.length, nU = new Array(eU > 1 ? eU - 1 : 0), FU = 1; FU < eU; FU++) nU[FU - 1] = arguments[FU];
        const OU = UU.call(fU(this), jU, ...nU);
        return uU.set(OU, jU.sort ? jU.sort() : [jU]), zU(OU)
      }
    }

    function aU(UU) {
      return "function" === typeof UU ? WU(UU) : (UU instanceof IDBTransaction && function(UU) {
        if (qU.has(UU)) return;
        const jU = new Promise(((jU, eU) => {
          const nU = () => {
              UU.removeEventListener("complete", FU), UU.removeEventListener("error", OU), UU.removeEventListener("abort", OU)
            },
            FU = () => {
              jU(), nU()
            },
            OU = () => {
              eU(UU.error || new DOMException("AbortError", "AbortError")), nU()
            };
          UU.addEventListener("complete", FU), UU.addEventListener("error", OU), UU.addEventListener("abort", OU)
        }));
        qU.set(UU, jU)
      }(UU), jU = UU, (KU || (KU = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((UU => jU instanceof UU)) ? new Proxy(UU, JU) : UU);
      var jU
    }

    function zU(UU) {
      if (UU instanceof IDBRequest) return function(UU) {
        const jU = new Promise(((jU, eU) => {
          const nU = () => {
              UU.removeEventListener("success", FU), UU.removeEventListener("error", OU)
            },
            FU = () => {
              jU(zU(UU.result)), nU()
            },
            OU = () => {
              eU(UU.error), nU()
            };
          UU.addEventListener("success", FU), UU.addEventListener("error", OU)
        }));
        return jU.then((jU => {
          jU instanceof IDBCursor && wU.set(jU, UU)
        })).catch((() => {})), lU.set(jU, UU), jU
      }(UU);
      if (AU.has(UU)) return AU.get(UU);
      const jU = aU(UU);
      return jU !== UU && (AU.set(UU, jU), lU.set(jU, UU)), jU
    }
    const fU = UU => lU.get(UU);
    const tU = ["get", "getKey", "getAll", "getAllKeys", "count"],
      HU = ["put", "add", "delete", "clear"],
      DU = new Map;

    function RU(UU, jU) {
      if (!(UU instanceof IDBDatabase) || jU in UU || "string" !== typeof jU) return;
      if (DU.get(jU)) return DU.get(jU);
      const eU = jU.replace(/FromIndex$/, ""),
        nU = jU !== eU,
        FU = HU.includes(eU);
      if (!(eU in (nU ? IDBIndex : IDBObjectStore).prototype) || !FU && !tU.includes(eU)) return;
      const OU = async function(UU) {
        const jU = this.transaction(UU, FU ? "readwrite" : "readonly");
        let OU = jU.store;
        for (var pU = arguments.length, KU = new Array(pU > 1 ? pU - 1 : 0), TU = 1; TU < pU; TU++) KU[TU - 1] = arguments[TU];
        return nU && (OU = OU.index(KU.shift())), (await Promise.all([OU[eU](...KU), FU && jU.done]))[0]
      };
      return DU.set(jU, OU), OU
    }
    JU = (UU => ({
      ...UU,
      get: (jU, eU, nU) => RU(jU, eU) || UU.get(jU, eU, nU),
      has: (jU, eU) => !!RU(jU, eU) || UU.has(jU, eU)
    }))(JU);
    const LU = "@firebase/installations",
      SU = "0.6.4",
      cU = 1e4,
      NU = `w:${SU}`,
      XU = "FIS_v2",
      oU = 36e5,
      EU = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      BU = new OU.g("installations", "Installations", EU);

    function ZU(UU) {
      return UU instanceof OU.j && UU.code.includes("request-failed")
    }

    function rU(UU) {
      let {
        projectId: jU
      } = UU;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${jU}/installations`
    }

    function YU(UU) {
      return {
        token: UU.token,
        requestStatus: 2,
        expiresIn: (jU = UU.expiresIn, Number(jU.replace("s", "000"))),
        creationTime: Date.now()
      };
      var jU
    }
    async function IU(UU, jU) {
      const eU = (await jU.json()).error;
      return BU.create("request-failed", {
        requestName: UU,
        serverCode: eU.code,
        serverMessage: eU.message,
        serverStatus: eU.status
      })
    }

    function GU(UU) {
      let {
        apiKey: jU
      } = UU;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": jU
      })
    }

    function hU(UU, jU) {
      let {
        refreshToken: eU
      } = jU;
      const nU = GU(UU);
      return nU.append("Authorization", function(UU) {
        return `${XU} ${UU}`
      }(eU)), nU
    }
    async function VU(UU) {
      const jU = await UU();
      return jU.status >= 500 && jU.status < 600 ? UU() : jU
    }

    function yU(UU) {
      return new Promise((jU => {
        setTimeout(jU, UU)
      }))
    }
    const iU = /^[cdef][\w-]{21}$/;

    function gU() {
      try {
        const UU = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(UU), UU[0] = 112 + UU[0] % 16;
        const jU = function(UU) {
          const jU = (eU = UU, btoa(String.fromCharCode(...eU)).replace(/\+/g, "-").replace(/\//g, "_"));
          var eU;
          return jU.substr(0, 22)
        }(UU);
        return iU.test(jU) ? jU : ""
      } catch (UU) {
        return ""
      }
    }

    function QU(UU) {
      return `${UU.appName}!${UU.appId}`
    }
    const CU = new Map;

    function mU(UU, jU) {
      const eU = QU(UU);
      kU(eU, jU),
        function(UU, jU) {
          const eU = bU();
          eU && eU.postMessage({
            key: UU,
            fid: jU
          });
          MU()
        }(eU, jU)
    }

    function kU(UU, jU) {
      const eU = CU.get(UU);
      if (eU)
        for (const nU of eU) nU(jU)
    }
    let sU = null;

    function bU() {
      return !sU && "BroadcastChannel" in self && (sU = new BroadcastChannel("[Firebase] FID Change"), sU.onmessage = UU => {
        kU(UU.data.key, UU.data.fid)
      }), sU
    }

    function MU() {
      0 === CU.size && sU && (sU.close(), sU = null)
    }
    const xU = "firebase-installations-store";
    let vU = null;

    function PU() {
      return vU || (vU = function(UU, jU) {
        let {
          blocked: eU,
          upgrade: nU,
          blocking: FU,
          terminated: OU
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const pU = indexedDB.open(UU, jU),
          KU = zU(pU);
        return nU && pU.addEventListener("upgradeneeded", (UU => {
          nU(zU(pU.result), UU.oldVersion, UU.newVersion, zU(pU.transaction))
        })), eU && pU.addEventListener("blocked", (() => eU())), KU.then((UU => {
          OU && UU.addEventListener("close", (() => OU())), FU && UU.addEventListener("versionchange", (() => FU()))
        })).catch((() => {})), KU
      }("firebase-installations-database", 1, {
        upgrade: (UU, jU) => {
          if (0 === jU) UU.createObjectStore(xU)
        }
      })), vU
    }
    async function dU(UU, jU) {
      const eU = QU(UU),
        nU = (await PU()).transaction(xU, "readwrite"),
        FU = nU.objectStore(xU),
        OU = await FU.get(eU);
      return await FU.put(jU, eU), await nU.done, OU && OU.fid === jU.fid || mU(UU, jU.fid), jU
    }
    async function Uj(UU) {
      const jU = QU(UU),
        eU = (await PU()).transaction(xU, "readwrite");
      await eU.objectStore(xU).delete(jU), await eU.done
    }
    async function jj(UU, jU) {
      const eU = QU(UU),
        nU = (await PU()).transaction(xU, "readwrite"),
        FU = nU.objectStore(xU),
        OU = await FU.get(eU),
        pU = jU(OU);
      return void 0 === pU ? await FU.delete(eU) : await FU.put(pU, eU), await nU.done, !pU || OU && OU.fid === pU.fid || mU(UU, pU.fid), pU
    }
    async function ej(UU) {
      let jU;
      const eU = await jj(UU.appConfig, (eU => {
        const nU = function(UU) {
            const jU = UU || {
              fid: gU(),
              registrationStatus: 0
            };
            return Oj(jU)
          }(eU),
          FU = function(UU, jU) {
            if (0 === jU.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: jU,
                  registrationPromise: Promise.reject(BU.create("app-offline"))
                }
              }
              const eU = {
                  fid: jU.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                nU = async function(UU, jU) {
                  try {
                    const eU = await async function(UU, jU) {
                      let {
                        appConfig: eU,
                        heartbeatServiceProvider: nU
                      } = UU, {
                        fid: FU
                      } = jU;
                      const OU = rU(eU),
                        pU = GU(eU),
                        KU = nU.getImmediate({
                          optional: !0
                        });
                      if (KU) {
                        const UU = await KU.getHeartbeatsHeader();
                        UU && pU.append("x-firebase-client", UU)
                      }
                      const TU = {
                          fid: FU,
                          authVersion: XU,
                          appId: eU.appId,
                          sdkVersion: NU
                        },
                        wU = {
                          method: "POST",
                          headers: pU,
                          body: JSON.stringify(TU)
                        },
                        qU = await VU((() => fetch(OU, wU)));
                      if (qU.ok) {
                        const UU = await qU.json();
                        return {
                          fid: UU.fid || FU,
                          registrationStatus: 2,
                          refreshToken: UU.refreshToken,
                          authToken: YU(UU.authToken)
                        }
                      }
                      throw await IU("Create Installation", qU)
                    }(UU, jU);
                    return dU(UU.appConfig, eU)
                  } catch (eU) {
                    throw ZU(eU) && 409 === eU.customData.serverCode ? await Uj(UU.appConfig) : await dU(UU.appConfig, {
                      fid: jU.fid,
                      registrationStatus: 0
                    }), eU
                  }
                }(UU, eU);
              return {
                installationEntry: eU,
                registrationPromise: nU
              }
            }
            return 1 === jU.registrationStatus ? {
              installationEntry: jU,
              registrationPromise: nj(UU)
            } : {
              installationEntry: jU
            }
          }(UU, nU);
        return jU = FU.registrationPromise, FU.installationEntry
      }));
      return "" === eU.fid ? {
        installationEntry: await jU
      } : {
        installationEntry: eU,
        registrationPromise: jU
      }
    }
    async function nj(UU) {
      let jU = await Fj(UU.appConfig);
      for (; 1 === jU.registrationStatus;) await yU(100), jU = await Fj(UU.appConfig);
      if (0 === jU.registrationStatus) {
        const {
          installationEntry: jU,
          registrationPromise: eU
        } = await ej(UU);
        return eU || jU
      }
      return jU
    }

    function Fj(UU) {
      return jj(UU, (UU => {
        if (!UU) throw BU.create("installation-not-found");
        return Oj(UU)
      }))
    }

    function Oj(UU) {
      return 1 === (jU = UU).registrationStatus && jU.registrationTime + cU < Date.now() ? {
        fid: UU.fid,
        registrationStatus: 0
      } : UU;
      var jU
    }
    async function pj(UU, jU) {
      let {
        appConfig: eU,
        heartbeatServiceProvider: nU
      } = UU;
      const FU = function(UU, jU) {
          let {
            fid: eU
          } = jU;
          return `${rU(UU)}/${eU}/authTokens:generate`
        }(eU, jU),
        OU = hU(eU, jU),
        pU = nU.getImmediate({
          optional: !0
        });
      if (pU) {
        const UU = await pU.getHeartbeatsHeader();
        UU && OU.append("x-firebase-client", UU)
      }
      const KU = {
          installation: {
            sdkVersion: NU,
            appId: eU.appId
          }
        },
        TU = {
          method: "POST",
          headers: OU,
          body: JSON.stringify(KU)
        },
        wU = await VU((() => fetch(FU, TU)));
      if (wU.ok) {
        return YU(await wU.json())
      }
      throw await IU("Generate Auth Token", wU)
    }
    async function Kj(UU) {
      let jU, eU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const nU = await jj(UU.appConfig, (nU => {
        if (!wj(nU)) throw BU.create("not-registered");
        const FU = nU.authToken;
        if (!eU && function(UU) {
            return 2 === UU.requestStatus && ! function(UU) {
              const jU = Date.now();
              return jU < UU.creationTime || UU.creationTime + UU.expiresIn < jU + oU
            }(UU)
          }(FU)) return nU;
        if (1 === FU.requestStatus) return jU = async function(UU, jU) {
          let eU = await Tj(UU.appConfig);
          for (; 1 === eU.authToken.requestStatus;) await yU(100), eU = await Tj(UU.appConfig);
          const nU = eU.authToken;
          return 0 === nU.requestStatus ? Kj(UU, jU) : nU
        }(UU, eU), nU;
        {
          if (!navigator.onLine) throw BU.create("app-offline");
          const eU = function(UU) {
            const jU = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, UU), {
              authToken: jU
            })
          }(nU);
          return jU = async function(UU, jU) {
            try {
              const eU = await pj(UU, jU),
                nU = Object.assign(Object.assign({}, jU), {
                  authToken: eU
                });
              return await dU(UU.appConfig, nU), eU
            } catch (eU) {
              if (!ZU(eU) || 401 !== eU.customData.serverCode && 404 !== eU.customData.serverCode) {
                const eU = Object.assign(Object.assign({}, jU), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await dU(UU.appConfig, eU)
              } else await Uj(UU.appConfig);
              throw eU
            }
          }(UU, eU), eU
        }
      }));
      return jU ? await jU : nU.authToken
    }

    function Tj(UU) {
      return jj(UU, (UU => {
        if (!wj(UU)) throw BU.create("not-registered");
        const jU = UU.authToken;
        return 1 === (eU = jU).requestStatus && eU.requestTime + cU < Date.now() ? Object.assign(Object.assign({}, UU), {
          authToken: {
            requestStatus: 0
          }
        }) : UU;
        var eU
      }))
    }

    function wj(UU) {
      return void 0 !== UU && 2 === UU.registrationStatus
    }
    async function qj(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const eU = UU;
      await async function(UU) {
        const {
          registrationPromise: jU
        } = await ej(UU);
        jU && await jU
      }(eU);
      return (await Kj(eU, jU)).token
    }

    function uj(UU) {
      return BU.create("missing-app-config-values", {
        valueName: UU
      })
    }
    const Aj = "installations",
      lj = UU => {
        const jU = UU.getProvider("app").getImmediate(),
          eU = function(UU) {
            if (!UU || !UU.options) throw uj("App Configuration");
            if (!UU.name) throw uj("App Name");
            const jU = ["projectId", "apiKey", "appId"];
            for (const eU of jU)
              if (!UU.options[eU]) throw uj(eU);
            return {
              appName: UU.name,
              projectId: UU.options.projectId,
              apiKey: UU.options.apiKey,
              appId: UU.options.appId
            }
          }(jU);
        return {
          app: jU,
          appConfig: eU,
          heartbeatServiceProvider: (0, nU.u)(jU, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Jj = UU => {
        const jU = UU.getProvider("app").getImmediate(),
          eU = (0, nU.u)(jU, Aj).getImmediate();
        return {
          getId: () => async function(UU) {
            const jU = UU,
              {
                installationEntry: eU,
                registrationPromise: nU
              } = await ej(jU);
            return nU ? nU.catch(console.error) : Kj(jU).catch(console.error), eU.fid
          }(eU),
          getToken: UU => qj(eU, UU)
        }
      };
    (0, nU.x)(new pU.f(Aj, lj, "PUBLIC")), (0, nU.x)(new pU.f("installations-internal", Jj, "PRIVATE")), (0, nU.R)(LU, SU), (0, nU.R)(LU, SU, "esm2017");
    const Wj = "analytics",
      aj = "https://www.googletagmanager.com/gtag/js",
      zj = new FU.i("@firebase/analytics"),
      fj = {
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
      tj = new OU.g("analytics", "Analytics", fj);

    function Hj(UU) {
      if (!UU.startsWith(aj)) {
        const jU = tj.create("invalid-gtag-resource", {
          gtagURL: UU
        });
        return zj.warn(jU.message), ""
      }
      return UU
    }

    function Dj(UU) {
      return Promise.all(UU.map((UU => UU.catch((UU => UU)))))
    }

    function Rj(UU, jU) {
      const eU = function(UU, jU) {
          let eU;
          return window.trustedTypes && (eU = window.trustedTypes.createPolicy(UU, jU)), eU
        }("firebase-js-sdk-policy", {
          createScriptURL: Hj
        }),
        nU = document.createElement("script"),
        FU = `${aj}?l=${UU}&id=${jU}`;
      nU.src = eU ? null === eU || void 0 === eU ? void 0 : eU.createScriptURL(FU) : FU, nU.async = !0, document.head.appendChild(nU)
    }

    function Lj(UU, jU, eU, nU) {
      return async function(FU) {
        try {
          for (var OU = arguments.length, pU = new Array(OU > 1 ? OU - 1 : 0), KU = 1; KU < OU; KU++) pU[KU - 1] = arguments[KU];
          if ("event" === FU) {
            const [nU, FU] = pU;
            await async function(UU, jU, eU, nU, FU) {
              try {
                let OU = [];
                if (FU && FU.send_to) {
                  let UU = FU.send_to;
                  Array.isArray(UU) || (UU = [UU]);
                  const nU = await Dj(eU);
                  for (const eU of UU) {
                    const UU = nU.find((UU => UU.measurementId === eU)),
                      FU = UU && jU[UU.appId];
                    if (!FU) {
                      OU = [];
                      break
                    }
                    OU.push(FU)
                  }
                }
                0 === OU.length && (OU = Object.values(jU)), await Promise.all(OU), UU("event", nU, FU || {})
              } catch (OU) {
                zj.error(OU)
              }
            }(UU, jU, eU, nU, FU)
          } else if ("config" === FU) {
            const [FU, OU] = pU;
            await async function(UU, jU, eU, nU, FU, OU) {
              const pU = nU[FU];
              try {
                if (pU) await jU[pU];
                else {
                  const UU = (await Dj(eU)).find((UU => UU.measurementId === FU));
                  UU && await jU[UU.appId]
                }
              } catch (KU) {
                zj.error(KU)
              }
              UU("config", FU, OU)
            }(UU, jU, eU, nU, FU, OU)
          } else if ("consent" === FU) {
            const [jU] = pU;
            UU("consent", "update", jU)
          } else if ("get" === FU) {
            const [jU, eU, nU] = pU;
            UU("get", jU, eU, nU)
          } else if ("set" === FU) {
            const [jU] = pU;
            UU("set", jU)
          } else UU(FU, ...pU)
        } catch (TU) {
          zj.error(TU)
        }
      }
    }
    const Sj = new class {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = UU, this.intervalMillis = jU
      }
      getThrottleMetadata(UU) {
        return this.throttleMetadata[UU]
      }
      setThrottleMetadata(UU, jU) {
        this.throttleMetadata[UU] = jU
      }
      deleteThrottleMetadata(UU) {
        delete this.throttleMetadata[UU]
      }
    };

    function cj(UU) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": UU
      })
    }
    async function Nj(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sj,
        eU = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: nU,
        apiKey: FU,
        measurementId: OU
      } = UU.options;
      if (!nU) throw tj.create("no-app-id");
      if (!FU) {
        if (OU) return {
          measurementId: OU,
          appId: nU
        };
        throw tj.create("no-api-key")
      }
      const pU = jU.getThrottleMetadata(nU) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        KU = new oj;
      return setTimeout((async () => {
        KU.abort()
      }), void 0 !== eU ? eU : 6e4), Xj({
        appId: nU,
        apiKey: FU,
        measurementId: OU
      }, pU, KU, jU)
    }
    async function Xj(UU, jU, eU) {
      let {
        throttleEndTimeMillis: nU,
        backoffCount: FU
      } = jU, pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Sj;
      var KU;
      const {
        appId: TU,
        measurementId: wU
      } = UU;
      try {
        await
        function(UU, jU) {
          return new Promise(((eU, nU) => {
            const FU = Math.max(jU - Date.now(), 0),
              OU = setTimeout(eU, FU);
            UU.addEventListener((() => {
              clearTimeout(OU), nU(tj.create("fetch-throttle", {
                throttleEndTimeMillis: jU
              }))
            }))
          }))
        }(eU, nU)
      } catch (qU) {
        if (wU) return zj.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${wU} provided in the "measurementId" field in the local Firebase config. [${null===qU||void 0===qU?void 0:qU.message}]`), {
          appId: TU,
          measurementId: wU
        };
        throw qU
      }
      try {
        const jU = await async function(UU) {
          var jU;
          const {
            appId: eU,
            apiKey: nU
          } = UU, FU = {
            method: "GET",
            headers: cj(nU)
          }, OU = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", eU), pU = await fetch(OU, FU);
          if (200 !== pU.status && 304 !== pU.status) {
            let UU = "";
            try {
              const eU = await pU.json();
              (null === (jU = eU.error) || void 0 === jU ? void 0 : jU.message) && (UU = eU.error.message)
            } catch (KU) {}
            throw tj.create("config-fetch-failed", {
              httpStatus: pU.status,
              responseMessage: UU
            })
          }
          return pU.json()
        }(UU);
        return pU.deleteThrottleMetadata(TU), jU
      } catch (qU) {
        const jU = qU;
        if (! function(UU) {
            if (!(UU instanceof OU.j) || !UU.customData) return !1;
            const jU = Number(UU.customData.httpStatus);
            return 429 === jU || 500 === jU || 503 === jU || 504 === jU
          }(jU)) {
          if (pU.deleteThrottleMetadata(TU), wU) return zj.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${wU} provided in the "measurementId" field in the local Firebase config. [${null===jU||void 0===jU?void 0:jU.message}]`), {
            appId: TU,
            measurementId: wU
          };
          throw qU
        }
        const nU = 503 === Number(null === (KU = null === jU || void 0 === jU ? void 0 : jU.customData) || void 0 === KU ? void 0 : KU.httpStatus) ? (0, OU.r)(FU, pU.intervalMillis, 30) : (0, OU.r)(FU, pU.intervalMillis),
          uU = {
            throttleEndTimeMillis: Date.now() + nU,
            backoffCount: FU + 1
          };
        return pU.setThrottleMetadata(TU, uU), zj.debug(`Calling attemptFetch again in ${nU} millis`), Xj(UU, uU, eU, pU)
      }
    }
    class oj {
      constructor() {
        this.listeners = []
      }
      addEventListener(UU) {
        this.listeners.push(UU)
      }
      abort() {
        this.listeners.forEach((UU => UU()))
      }
    }
    let Ej, Bj;

    function Zj(UU) {
      Bj = UU
    }

    function rj(UU) {
      Ej = UU
    }
    async function Yj(UU, jU, eU, nU, FU, pU, KU) {
      var TU;
      const wU = Nj(UU);
      wU.then((jU => {
        eU[jU.measurementId] = jU.appId, UU.options.measurementId && jU.measurementId !== UU.options.measurementId && zj.warn(`The measurement ID in the local Firebase config (${UU.options.measurementId}) does not match the measurement ID fetched from the server (${jU.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((UU => zj.error(UU))), jU.push(wU);
      const qU = async function() {
        if (!(0, OU.$)()) return zj.warn(tj.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, OU.lb)()
        } catch (UU) {
          return zj.warn(tj.create("indexeddb-unavailable", {
            errorInfo: null === UU || void 0 === UU ? void 0 : UU.toString()
          }).message), !1
        }
        return !0
      }().then((UU => UU ? nU.getId() : void 0)), [uU, AU] = await Promise.all([wU, qU]);
      (function(UU) {
        const jU = window.document.getElementsByTagName("script");
        for (const eU of Object.values(jU))
          if (eU.src && eU.src.includes(aj) && eU.src.includes(UU)) return eU;
        return null
      })(pU) || Rj(pU, uU.measurementId), Bj && (FU("consent", "default", Bj), Zj(void 0)), FU("js", new Date);
      const lU = null !== (TU = null === KU || void 0 === KU ? void 0 : KU.config) && void 0 !== TU ? TU : {};
      return lU.origin = "firebase", lU.update = !0, null != AU && (lU.firebase_id = AU), FU("config", uU.measurementId, lU), Ej && (FU("set", Ej), rj(void 0)), uU.measurementId
    }
    class Ij {
      constructor(UU) {
        this.app = UU
      }
      _delete() {
        return delete Gj[this.app.options.appId], Promise.resolve()
      }
    }
    let Gj = {},
      hj = [];
    const Vj = {};
    let yj, ij, gj = "dataLayer",
      Qj = "gtag",
      Cj = !1;

    function mj(UU) {
      if (Cj) throw tj.create("already-initialized");
      UU.dataLayerName && (gj = UU.dataLayerName), UU.gtagName && (Qj = UU.gtagName)
    }

    function kj(UU, jU, eU) {
      ! function() {
        const UU = [];
        if ((0, OU.S)() && UU.push("This is a browser extension environment."), (0, OU.k)() || UU.push("Cookies are not available."), UU.length > 0) {
          const jU = UU.map(((UU, jU) => `(${jU+1}) ${UU}`)).join(" "),
            eU = tj.create("invalid-analytics-context", {
              errorInfo: jU
            });
          zj.warn(eU.message)
        }
      }();
      const nU = UU.options.appId;
      if (!nU) throw tj.create("no-app-id");
      if (!UU.options.apiKey) {
        if (!UU.options.measurementId) throw tj.create("no-api-key");
        zj.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${UU.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Gj[nU]) throw tj.create("already-exists", {
        id: nU
      });
      if (!Cj) {
        ! function(UU) {
          let jU = [];
          Array.isArray(window[UU]) ? jU = window[UU] : window[UU] = jU
        }(gj);
        const {
          wrappedGtag: UU,
          gtagCore: jU
        } = function(UU, jU, eU, nU, FU) {
          let OU = function() {
            for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
            window[nU].push(arguments)
          };
          return window[FU] && "function" === typeof window[FU] && (OU = window[FU]), window[FU] = Lj(OU, UU, jU, eU), {
            gtagCore: OU,
            wrappedGtag: window[FU]
          }
        }(Gj, hj, Vj, gj, Qj);
        ij = UU, yj = jU, Cj = !0
      }
      Gj[nU] = Yj(UU, hj, Vj, jU, yj, gj, eU);
      return new Ij(UU)
    }

    function sj() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nU.J)();
      UU = (0, OU.M)(UU);
      const jU = (0, nU.u)(UU, Wj);
      return jU.isInitialized() ? jU.getImmediate() : bj(UU)
    }

    function bj(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eU = (0, nU.u)(UU, Wj);
      if (eU.isInitialized()) {
        const UU = eU.getImmediate();
        if ((0, OU.x)(jU, eU.getOptions())) return UU;
        throw tj.create("already-initialized")
      }
      return eU.initialize({
        options: jU
      })
    }
    async function Mj() {
      if ((0, OU.S)()) return !1;
      if (!(0, OU.k)()) return !1;
      if (!(0, OU.$)()) return !1;
      try {
        return await (0, OU.lb)()
      } catch (UU) {
        return !1
      }
    }

    function xj(UU, jU, eU) {
      UU = (0, OU.M)(UU), async function(UU, jU, eU, nU) {
        if (nU && nU.global) return UU("set", {
          screen_name: eU
        }), Promise.resolve();
        UU("config", await jU, {
          update: !0,
          screen_name: eU
        })
      }(ij, Gj[UU.app.options.appId], jU, eU).catch((UU => zj.error(UU)))
    }
    async function vj(UU) {
      return UU = (0, OU.M)(UU), async function(UU, jU) {
        const eU = await jU;
        return new Promise(((jU, nU) => {
          UU("get", eU, "client_id", (UU => {
            UU || nU(tj.create("no-client-id")), jU(UU)
          }))
        }))
      }(ij, Gj[UU.app.options.appId])
    }

    function Pj(UU, jU, eU) {
      UU = (0, OU.M)(UU), async function(UU, jU, eU, nU) {
        if (nU && nU.global) return UU("set", {
          user_id: eU
        }), Promise.resolve();
        UU("config", await jU, {
          update: !0,
          user_id: eU
        })
      }(ij, Gj[UU.app.options.appId], jU, eU).catch((UU => zj.error(UU)))
    }

    function dj(UU, jU, eU) {
      UU = (0, OU.M)(UU), async function(UU, jU, eU, nU) {
        if (nU && nU.global) {
          const jU = {};
          for (const UU of Object.keys(eU)) jU[`user_properties.${UU}`] = eU[UU];
          return UU("set", jU), Promise.resolve()
        }
        UU("config", await jU, {
          update: !0,
          user_properties: eU
        })
      }(ij, Gj[UU.app.options.appId], jU, eU).catch((UU => zj.error(UU)))
    }

    function Ue(UU, jU) {
      UU = (0, OU.M)(UU), async function(UU, jU) {
        const eU = await UU;
        window[`ga-disable-${eU}`] = !jU
      }(Gj[UU.app.options.appId], jU).catch((UU => zj.error(UU)))
    }

    function je(UU) {
      ij ? ij("set", UU) : rj(UU)
    }

    function ee(UU, jU, eU, nU) {
      UU = (0, OU.M)(UU), async function(UU, jU, eU, nU, FU) {
        if (FU && FU.global) UU("event", eU, nU);
        else {
          const FU = await jU;
          UU("event", eU, Object.assign(Object.assign({}, nU), {
            send_to: FU
          }))
        }
      }(ij, Gj[UU.app.options.appId], jU, eU, nU).catch((UU => zj.error(UU)))
    }

    function ne(UU) {
      ij ? ij("consent", "update", UU) : Zj(UU)
    }
    const Fe = "@firebase/analytics",
      Oe = "0.10.0";
    (0, nU.x)(new pU.f(Wj, ((UU, jU) => {
      let {
        options: eU
      } = jU;
      return kj(UU.getProvider("app").getImmediate(), UU.getProvider("installations-internal").getImmediate(), eU)
    }), "PUBLIC")), (0, nU.x)(new pU.f("analytics-internal", (function(UU) {
      try {
        const jU = UU.getProvider(Wj).getImmediate();
        return {
          logEvent: (UU, eU, nU) => ee(jU, UU, eU, nU)
        }
      } catch (jU) {
        throw tj.create("interop-component-reg-failed", {
          reason: jU
        })
      }
    }), "PRIVATE")), (0, nU.R)(Fe, Oe), (0, nU.R)(Fe, Oe, "esm2017")
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);