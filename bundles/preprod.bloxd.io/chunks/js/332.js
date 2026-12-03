/*! For license information please see gn1nl.332.f0732540.chunk.js.LICENSE.txt */
export const id = 332;
export const ids = [332];
export const modules = {
  44315: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      getAnalytics: () => Tu,
      getGoogleAnalyticsClientId: () => Yu,
      initializeAnalytics: () => Hu,
      isSupported: () => mu,
      logEvent: () => FF,
      setAnalyticsCollectionEnabled: () => UF,
      setConsent: () => tF,
      setCurrentScreen: () => wu,
      setDefaultEventParameters: () => uF,
      setUserId: () => Vu,
      setUserProperties: () => Du,
      settings: () => lu
    });
    var tU = FU(44288),
      aU = FU(44307),
      gU = FU(44299),
      pU = FU(44296);
    let nU, NU;
    const dU = new WeakMap,
      AU = new WeakMap,
      oU = new WeakMap,
      WU = new WeakMap,
      KU = new WeakMap;
    let xU = {
      get(UU, uU, FU) {
        if (UU instanceof IDBTransaction) {
          if ("done" === uU) return AU.get(UU);
          if ("objectStoreNames" === uU) return UU.objectStoreNames || oU.get(UU);
          if ("store" === uU) return FU.objectStoreNames[1] ? void 0 : FU.objectStore(FU.objectStoreNames[0])
        }
        return bU(UU[uU])
      },
      set: (UU, uU, FU) => (UU[uU] = FU, !0),
      has: (UU, uU) => UU instanceof IDBTransaction && ("done" === uU || "store" === uU) || uU in UU
    };

    function LU(UU) {
      return UU !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (NU || (NU = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(UU) ? function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        return UU.apply(qU(this), FU), bU(dU.get(this))
      } : function() {
        for (var uU = arguments.length, FU = new Array(uU), tU = 0; tU < uU; tU++) FU[tU] = arguments[tU];
        return bU(UU.apply(qU(this), FU))
      } : function(uU) {
        for (var FU = arguments.length, tU = new Array(FU > 1 ? FU - 1 : 0), aU = 1; aU < FU; aU++) tU[aU - 1] = arguments[aU];
        const gU = UU.call(qU(this), uU, ...tU);
        return oU.set(gU, uU.sort ? uU.sort() : [uU]), bU(gU)
      }
    }

    function eU(UU) {
      return "function" === typeof UU ? LU(UU) : (UU instanceof IDBTransaction && function(UU) {
        if (AU.has(UU)) return;
        const uU = new Promise(((uU, FU) => {
          const tU = () => {
              UU.removeEventListener("complete", aU), UU.removeEventListener("error", gU), UU.removeEventListener("abort", gU)
            },
            aU = () => {
              uU(), tU()
            },
            gU = () => {
              FU(UU.error || new DOMException("AbortError", "AbortError")), tU()
            };
          UU.addEventListener("complete", aU), UU.addEventListener("error", gU), UU.addEventListener("abort", gU)
        }));
        AU.set(UU, uU)
      }(UU), uU = UU, (nU || (nU = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((UU => uU instanceof UU)) ? new Proxy(UU, xU) : UU);
      var uU
    }

    function bU(UU) {
      if (UU instanceof IDBRequest) return function(UU) {
        const uU = new Promise(((uU, FU) => {
          const tU = () => {
              UU.removeEventListener("success", aU), UU.removeEventListener("error", gU)
            },
            aU = () => {
              uU(bU(UU.result)), tU()
            },
            gU = () => {
              FU(UU.error), tU()
            };
          UU.addEventListener("success", aU), UU.addEventListener("error", gU)
        }));
        return uU.then((uU => {
          uU instanceof IDBCursor && dU.set(uU, UU)
        })).catch((() => {})), KU.set(uU, UU), uU
      }(UU);
      if (WU.has(UU)) return WU.get(UU);
      const uU = eU(UU);
      return uU !== UU && (WU.set(UU, uU), KU.set(uU, UU)), uU
    }
    const qU = UU => KU.get(UU);
    const CU = ["get", "getKey", "getAll", "getAllKeys", "count"],
      vU = ["put", "add", "delete", "clear"],
      iU = new Map;

    function sU(UU, uU) {
      if (!(UU instanceof IDBDatabase) || uU in UU || "string" !== typeof uU) return;
      if (iU.get(uU)) return iU.get(uU);
      const FU = uU.replace(/FromIndex$/, ""),
        tU = uU !== FU,
        aU = vU.includes(FU);
      if (!(FU in (tU ? IDBIndex : IDBObjectStore).prototype) || !aU && !CU.includes(FU)) return;
      const gU = async function(UU) {
        const uU = this.transaction(UU, aU ? "readwrite" : "readonly");
        let gU = uU.store;
        for (var pU = arguments.length, nU = new Array(pU > 1 ? pU - 1 : 0), NU = 1; NU < pU; NU++) nU[NU - 1] = arguments[NU];
        return tU && (gU = gU.index(nU.shift())), (await Promise.all([gU[FU](...nU), aU && uU.done]))[0]
      };
      return iU.set(uU, gU), gU
    }
    xU = (UU => ({
      ...UU,
      get: (uU, FU, tU) => sU(uU, FU) || UU.get(uU, FU, tU),
      has: (uU, FU) => !!sU(uU, FU) || UU.has(uU, FU)
    }))(xU);
    const GU = "@firebase/installations",
      PU = "0.6.4",
      hU = 1e4,
      EU = `w:${PU}`,
      yU = "FIS_v2",
      cU = 36e5,
      zU = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      JU = new gU.h("installations", "Installations", zU);

    function SU(UU) {
      return UU instanceof gU.k && UU.code.includes("request-failed")
    }

    function ZU(UU) {
      let {
        projectId: uU
      } = UU;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${uU}/installations`
    }

    function jU(UU) {
      return {
        token: UU.token,
        requestStatus: 2,
        expiresIn: (uU = UU.expiresIn, Number(uU.replace("s", "000"))),
        creationTime: Date.now()
      };
      var uU
    }
    async function QU(UU, uU) {
      const FU = (await uU.json()).error;
      return JU.create("request-failed", {
        requestName: UU,
        serverCode: FU.code,
        serverMessage: FU.message,
        serverStatus: FU.status
      })
    }

    function rU(UU) {
      let {
        apiKey: uU
      } = UU;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": uU
      })
    }

    function IU(UU, uU) {
      let {
        refreshToken: FU
      } = uU;
      const tU = rU(UU);
      return tU.append("Authorization", function(UU) {
        return `${yU} ${UU}`
      }(FU)), tU
    }
    async function kU(UU) {
      const uU = await UU();
      return uU.status >= 500 && uU.status < 600 ? UU() : uU
    }

    function BU(UU) {
      return new Promise((uU => {
        setTimeout(uU, UU)
      }))
    }
    const MU = /^[cdef][\w-]{21}$/;

    function XU() {
      try {
        const UU = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(UU), UU[0] = 112 + UU[0] % 16;
        const uU = function(UU) {
          const uU = (FU = UU, btoa(String.fromCharCode(...FU)).replace(/\+/g, "-").replace(/\//g, "_"));
          var FU;
          return uU.substr(0, 22)
        }(UU);
        return MU.test(uU) ? uU : ""
      } catch (UU) {
        return ""
      }
    }

    function RU(UU) {
      return `${UU.appName}!${UU.appId}`
    }
    const fU = new Map;

    function lU(UU, uU) {
      const FU = RU(UU);
      OU(FU, uU),
        function(UU, uU) {
          const FU = HU();
          FU && FU.postMessage({
            key: UU,
            fid: uU
          });
          mU()
        }(FU, uU)
    }

    function OU(UU, uU) {
      const FU = fU.get(UU);
      if (FU)
        for (const tU of FU) tU(uU)
    }
    let TU = null;

    function HU() {
      return !TU && "BroadcastChannel" in self && (TU = new BroadcastChannel("[Firebase] FID Change"), TU.onmessage = UU => {
        OU(UU.data.key, UU.data.fid)
      }), TU
    }

    function mU() {
      0 === fU.size && TU && (TU.close(), TU = null)
    }
    const wU = "firebase-installations-store";
    let YU = null;

    function VU() {
      return YU || (YU = function(UU, uU) {
        let {
          blocked: FU,
          upgrade: tU,
          blocking: aU,
          terminated: gU
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const pU = indexedDB.open(UU, uU),
          nU = bU(pU);
        return tU && pU.addEventListener("upgradeneeded", (UU => {
          tU(bU(pU.result), UU.oldVersion, UU.newVersion, bU(pU.transaction))
        })), FU && pU.addEventListener("blocked", (() => FU())), nU.then((UU => {
          gU && UU.addEventListener("close", (() => gU())), aU && UU.addEventListener("versionchange", (() => aU()))
        })).catch((() => {})), nU
      }("firebase-installations-database", 1, {
        upgrade: (UU, uU) => {
          if (0 === uU) UU.createObjectStore(wU)
        }
      })), YU
    }
    async function DU(UU, uU) {
      const FU = RU(UU),
        tU = (await VU()).transaction(wU, "readwrite"),
        aU = tU.objectStore(wU),
        gU = await aU.get(FU);
      return await aU.put(uU, FU), await tU.done, gU && gU.fid === uU.fid || lU(UU, uU.fid), uU
    }
    async function Uu(UU) {
      const uU = RU(UU),
        FU = (await VU()).transaction(wU, "readwrite");
      await FU.objectStore(wU).delete(uU), await FU.done
    }
    async function uu(UU, uU) {
      const FU = RU(UU),
        tU = (await VU()).transaction(wU, "readwrite"),
        aU = tU.objectStore(wU),
        gU = await aU.get(FU),
        pU = uU(gU);
      return void 0 === pU ? await aU.delete(FU) : await aU.put(pU, FU), await tU.done, !pU || gU && gU.fid === pU.fid || lU(UU, pU.fid), pU
    }
    async function Fu(UU) {
      let uU;
      const FU = await uu(UU.appConfig, (FU => {
        const tU = function(UU) {
            const uU = UU || {
              fid: XU(),
              registrationStatus: 0
            };
            return gu(uU)
          }(FU),
          aU = function(UU, uU) {
            if (0 === uU.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: uU,
                  registrationPromise: Promise.reject(JU.create("app-offline"))
                }
              }
              const FU = {
                  fid: uU.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                tU = async function(UU, uU) {
                  try {
                    const FU = await async function(UU, uU) {
                      let {
                        appConfig: FU,
                        heartbeatServiceProvider: tU
                      } = UU, {
                        fid: aU
                      } = uU;
                      const gU = ZU(FU),
                        pU = rU(FU),
                        nU = tU.getImmediate({
                          optional: !0
                        });
                      if (nU) {
                        const UU = await nU.getHeartbeatsHeader();
                        UU && pU.append("x-firebase-client", UU)
                      }
                      const NU = {
                          fid: aU,
                          authVersion: yU,
                          appId: FU.appId,
                          sdkVersion: EU
                        },
                        dU = {
                          method: "POST",
                          headers: pU,
                          body: JSON.stringify(NU)
                        },
                        AU = await kU((() => fetch(gU, dU)));
                      if (AU.ok) {
                        const UU = await AU.json();
                        return {
                          fid: UU.fid || aU,
                          registrationStatus: 2,
                          refreshToken: UU.refreshToken,
                          authToken: jU(UU.authToken)
                        }
                      }
                      throw await QU("Create Installation", AU)
                    }(UU, uU);
                    return DU(UU.appConfig, FU)
                  } catch (FU) {
                    throw SU(FU) && 409 === FU.customData.serverCode ? await Uu(UU.appConfig) : await DU(UU.appConfig, {
                      fid: uU.fid,
                      registrationStatus: 0
                    }), FU
                  }
                }(UU, FU);
              return {
                installationEntry: FU,
                registrationPromise: tU
              }
            }
            return 1 === uU.registrationStatus ? {
              installationEntry: uU,
              registrationPromise: tu(UU)
            } : {
              installationEntry: uU
            }
          }(UU, tU);
        return uU = aU.registrationPromise, aU.installationEntry
      }));
      return "" === FU.fid ? {
        installationEntry: await uU
      } : {
        installationEntry: FU,
        registrationPromise: uU
      }
    }
    async function tu(UU) {
      let uU = await au(UU.appConfig);
      for (; 1 === uU.registrationStatus;) await BU(100), uU = await au(UU.appConfig);
      if (0 === uU.registrationStatus) {
        const {
          installationEntry: uU,
          registrationPromise: FU
        } = await Fu(UU);
        return FU || uU
      }
      return uU
    }

    function au(UU) {
      return uu(UU, (UU => {
        if (!UU) throw JU.create("installation-not-found");
        return gu(UU)
      }))
    }

    function gu(UU) {
      return 1 === (uU = UU).registrationStatus && uU.registrationTime + hU < Date.now() ? {
        fid: UU.fid,
        registrationStatus: 0
      } : UU;
      var uU
    }
    async function pu(UU, uU) {
      let {
        appConfig: FU,
        heartbeatServiceProvider: tU
      } = UU;
      const aU = function(UU, uU) {
          let {
            fid: FU
          } = uU;
          return `${ZU(UU)}/${FU}/authTokens:generate`
        }(FU, uU),
        gU = IU(FU, uU),
        pU = tU.getImmediate({
          optional: !0
        });
      if (pU) {
        const UU = await pU.getHeartbeatsHeader();
        UU && gU.append("x-firebase-client", UU)
      }
      const nU = {
          installation: {
            sdkVersion: EU,
            appId: FU.appId
          }
        },
        NU = {
          method: "POST",
          headers: gU,
          body: JSON.stringify(nU)
        },
        dU = await kU((() => fetch(aU, NU)));
      if (dU.ok) {
        return jU(await dU.json())
      }
      throw await QU("Generate Auth Token", dU)
    }
    async function nu(UU) {
      let uU, FU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const tU = await uu(UU.appConfig, (tU => {
        if (!du(tU)) throw JU.create("not-registered");
        const aU = tU.authToken;
        if (!FU && function(UU) {
            return 2 === UU.requestStatus && ! function(UU) {
              const uU = Date.now();
              return uU < UU.creationTime || UU.creationTime + UU.expiresIn < uU + cU
            }(UU)
          }(aU)) return tU;
        if (1 === aU.requestStatus) return uU = async function(UU, uU) {
          let FU = await Nu(UU.appConfig);
          for (; 1 === FU.authToken.requestStatus;) await BU(100), FU = await Nu(UU.appConfig);
          const tU = FU.authToken;
          return 0 === tU.requestStatus ? nu(UU, uU) : tU
        }(UU, FU), tU;
        {
          if (!navigator.onLine) throw JU.create("app-offline");
          const FU = function(UU) {
            const uU = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, UU), {
              authToken: uU
            })
          }(tU);
          return uU = async function(UU, uU) {
            try {
              const FU = await pu(UU, uU),
                tU = Object.assign(Object.assign({}, uU), {
                  authToken: FU
                });
              return await DU(UU.appConfig, tU), FU
            } catch (FU) {
              if (!SU(FU) || 401 !== FU.customData.serverCode && 404 !== FU.customData.serverCode) {
                const FU = Object.assign(Object.assign({}, uU), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await DU(UU.appConfig, FU)
              } else await Uu(UU.appConfig);
              throw FU
            }
          }(UU, FU), FU
        }
      }));
      return uU ? await uU : tU.authToken
    }

    function Nu(UU) {
      return uu(UU, (UU => {
        if (!du(UU)) throw JU.create("not-registered");
        const uU = UU.authToken;
        return 1 === (FU = uU).requestStatus && FU.requestTime + hU < Date.now() ? Object.assign(Object.assign({}, UU), {
          authToken: {
            requestStatus: 0
          }
        }) : UU;
        var FU
      }))
    }

    function du(UU) {
      return void 0 !== UU && 2 === UU.registrationStatus
    }
    async function Au(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const FU = UU;
      await async function(UU) {
        const {
          registrationPromise: uU
        } = await Fu(UU);
        uU && await uU
      }(FU);
      return (await nu(FU, uU)).token
    }

    function ou(UU) {
      return JU.create("missing-app-config-values", {
        valueName: UU
      })
    }
    const Wu = "installations",
      Ku = UU => {
        const uU = UU.getProvider("app").getImmediate(),
          FU = function(UU) {
            if (!UU || !UU.options) throw ou("App Configuration");
            if (!UU.name) throw ou("App Name");
            const uU = ["projectId", "apiKey", "appId"];
            for (const FU of uU)
              if (!UU.options[FU]) throw ou(FU);
            return {
              appName: UU.name,
              projectId: UU.options.projectId,
              apiKey: UU.options.apiKey,
              appId: UU.options.appId
            }
          }(uU);
        return {
          app: uU,
          appConfig: FU,
          heartbeatServiceProvider: (0, tU.w)(uU, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      xu = UU => {
        const uU = UU.getProvider("app").getImmediate(),
          FU = (0, tU.w)(uU, Wu).getImmediate();
        return {
          getId: () => async function(UU) {
            const uU = UU,
              {
                installationEntry: FU,
                registrationPromise: tU
              } = await Fu(uU);
            return tU ? tU.catch(console.error) : nu(uU).catch(console.error), FU.fid
          }(FU),
          getToken: UU => Au(FU, UU)
        }
      };
    (0, tU.y)(new pU.i(Wu, Ku, "PUBLIC")), (0, tU.y)(new pU.i("installations-internal", xu, "PRIVATE")), (0, tU.W)(GU, PU), (0, tU.W)(GU, PU, "esm2017");
    const Lu = "analytics",
      eu = "https://www.googletagmanager.com/gtag/js",
      bu = new aU.h("@firebase/analytics"),
      qu = {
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
      Cu = new gU.h("analytics", "Analytics", qu);

    function vu(UU) {
      if (!UU.startsWith(eu)) {
        const uU = Cu.create("invalid-gtag-resource", {
          gtagURL: UU
        });
        return bu.warn(uU.message), ""
      }
      return UU
    }

    function iu(UU) {
      return Promise.all(UU.map((UU => UU.catch((UU => UU)))))
    }

    function su(UU, uU) {
      const FU = function(UU, uU) {
          let FU;
          return window.trustedTypes && (FU = window.trustedTypes.createPolicy(UU, uU)), FU
        }("firebase-js-sdk-policy", {
          createScriptURL: vu
        }),
        tU = document.createElement("script"),
        aU = `${eu}?l=${UU}&id=${uU}`;
      tU.src = FU ? null === FU || void 0 === FU ? void 0 : FU.createScriptURL(aU) : aU, tU.async = !0, document.head.appendChild(tU)
    }

    function Gu(UU, uU, FU, tU) {
      return async function(aU) {
        try {
          for (var gU = arguments.length, pU = new Array(gU > 1 ? gU - 1 : 0), nU = 1; nU < gU; nU++) pU[nU - 1] = arguments[nU];
          if ("event" === aU) {
            const [tU, aU] = pU;
            await async function(UU, uU, FU, tU, aU) {
              try {
                let gU = [];
                if (aU && aU.send_to) {
                  let UU = aU.send_to;
                  Array.isArray(UU) || (UU = [UU]);
                  const tU = await iu(FU);
                  for (const FU of UU) {
                    const UU = tU.find((UU => UU.measurementId === FU)),
                      aU = UU && uU[UU.appId];
                    if (!aU) {
                      gU = [];
                      break
                    }
                    gU.push(aU)
                  }
                }
                0 === gU.length && (gU = Object.values(uU)), await Promise.all(gU), UU("event", tU, aU || {})
              } catch (gU) {
                bu.error(gU)
              }
            }(UU, uU, FU, tU, aU)
          } else if ("config" === aU) {
            const [aU, gU] = pU;
            await async function(UU, uU, FU, tU, aU, gU) {
              const pU = tU[aU];
              try {
                if (pU) await uU[pU];
                else {
                  const UU = (await iu(FU)).find((UU => UU.measurementId === aU));
                  UU && await uU[UU.appId]
                }
              } catch (nU) {
                bu.error(nU)
              }
              UU("config", aU, gU)
            }(UU, uU, FU, tU, aU, gU)
          } else if ("consent" === aU) {
            const [uU] = pU;
            UU("consent", "update", uU)
          } else if ("get" === aU) {
            const [uU, FU, tU] = pU;
            UU("get", uU, FU, tU)
          } else if ("set" === aU) {
            const [uU] = pU;
            UU("set", uU)
          } else UU(aU, ...pU)
        } catch (NU) {
          bu.error(NU)
        }
      }
    }
    const Pu = new class {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = UU, this.intervalMillis = uU
      }
      getThrottleMetadata(UU) {
        return this.throttleMetadata[UU]
      }
      setThrottleMetadata(UU, uU) {
        this.throttleMetadata[UU] = uU
      }
      deleteThrottleMetadata(UU) {
        delete this.throttleMetadata[UU]
      }
    };

    function hu(UU) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": UU
      })
    }
    async function Eu(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pu,
        FU = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: tU,
        apiKey: aU,
        measurementId: gU
      } = UU.options;
      if (!tU) throw Cu.create("no-app-id");
      if (!aU) {
        if (gU) return {
          measurementId: gU,
          appId: tU
        };
        throw Cu.create("no-api-key")
      }
      const pU = uU.getThrottleMetadata(tU) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        nU = new cu;
      return setTimeout((async () => {
        nU.abort()
      }), void 0 !== FU ? FU : 6e4), yu({
        appId: tU,
        apiKey: aU,
        measurementId: gU
      }, pU, nU, uU)
    }
    async function yu(UU, uU, FU) {
      let {
        throttleEndTimeMillis: tU,
        backoffCount: aU
      } = uU, pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pu;
      var nU;
      const {
        appId: NU,
        measurementId: dU
      } = UU;
      try {
        await
        function(UU, uU) {
          return new Promise(((FU, tU) => {
            const aU = Math.max(uU - Date.now(), 0),
              gU = setTimeout(FU, aU);
            UU.addEventListener((() => {
              clearTimeout(gU), tU(Cu.create("fetch-throttle", {
                throttleEndTimeMillis: uU
              }))
            }))
          }))
        }(FU, tU)
      } catch (AU) {
        if (dU) return bu.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${dU} provided in the "measurementId" field in the local Firebase config. [${null===AU||void 0===AU?void 0:AU.message}]`), {
          appId: NU,
          measurementId: dU
        };
        throw AU
      }
      try {
        const uU = await async function(UU) {
          var uU;
          const {
            appId: FU,
            apiKey: tU
          } = UU, aU = {
            method: "GET",
            headers: hu(tU)
          }, gU = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", FU), pU = await fetch(gU, aU);
          if (200 !== pU.status && 304 !== pU.status) {
            let UU = "";
            try {
              const FU = await pU.json();
              (null === (uU = FU.error) || void 0 === uU ? void 0 : uU.message) && (UU = FU.error.message)
            } catch (nU) {}
            throw Cu.create("config-fetch-failed", {
              httpStatus: pU.status,
              responseMessage: UU
            })
          }
          return pU.json()
        }(UU);
        return pU.deleteThrottleMetadata(NU), uU
      } catch (AU) {
        const uU = AU;
        if (! function(UU) {
            if (!(UU instanceof gU.k) || !UU.customData) return !1;
            const uU = Number(UU.customData.httpStatus);
            return 429 === uU || 500 === uU || 503 === uU || 504 === uU
          }(uU)) {
          if (pU.deleteThrottleMetadata(NU), dU) return bu.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${dU} provided in the "measurementId" field in the local Firebase config. [${null===uU||void 0===uU?void 0:uU.message}]`), {
            appId: NU,
            measurementId: dU
          };
          throw AU
        }
        const tU = 503 === Number(null === (nU = null === uU || void 0 === uU ? void 0 : uU.customData) || void 0 === nU ? void 0 : nU.httpStatus) ? (0, gU.y)(aU, pU.intervalMillis, 30) : (0, gU.y)(aU, pU.intervalMillis),
          oU = {
            throttleEndTimeMillis: Date.now() + tU,
            backoffCount: aU + 1
          };
        return pU.setThrottleMetadata(NU, oU), bu.debug(`Calling attemptFetch again in ${tU} millis`), yu(UU, oU, FU, pU)
      }
    }
    class cu {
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
    let zu, Ju;

    function Su(UU) {
      Ju = UU
    }

    function Zu(UU) {
      zu = UU
    }
    async function ju(UU, uU, FU, tU, aU, pU, nU) {
      var NU;
      const dU = Eu(UU);
      dU.then((uU => {
        FU[uU.measurementId] = uU.appId, UU.options.measurementId && uU.measurementId !== UU.options.measurementId && bu.warn(`The measurement ID in the local Firebase config (${UU.options.measurementId}) does not match the measurement ID fetched from the server (${uU.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((UU => bu.error(UU))), uU.push(dU);
      const AU = async function() {
        if (!(0, gU.Y)()) return bu.warn(Cu.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, gU.gb)()
        } catch (UU) {
          return bu.warn(Cu.create("indexeddb-unavailable", {
            errorInfo: null === UU || void 0 === UU ? void 0 : UU.toString()
          }).message), !1
        }
        return !0
      }().then((UU => UU ? tU.getId() : void 0)), [oU, WU] = await Promise.all([dU, AU]);
      (function(UU) {
        const uU = window.document.getElementsByTagName("script");
        for (const FU of Object.values(uU))
          if (FU.src && FU.src.includes(eu) && FU.src.includes(UU)) return FU;
        return null
      })(pU) || su(pU, oU.measurementId), Ju && (aU("consent", "default", Ju), Su(void 0)), aU("js", new Date);
      const KU = null !== (NU = null === nU || void 0 === nU ? void 0 : nU.config) && void 0 !== NU ? NU : {};
      return KU.origin = "firebase", KU.update = !0, null != WU && (KU.firebase_id = WU), aU("config", oU.measurementId, KU), zu && (aU("set", zu), Zu(void 0)), oU.measurementId
    }
    class Qu {
      constructor(UU) {
        this.app = UU
      }
      _delete() {
        return delete ru[this.app.options.appId], Promise.resolve()
      }
    }
    let ru = {},
      Iu = [];
    const ku = {};
    let Bu, Mu, Xu = "dataLayer",
      Ru = "gtag",
      fu = !1;

    function lu(UU) {
      if (fu) throw Cu.create("already-initialized");
      UU.dataLayerName && (Xu = UU.dataLayerName), UU.gtagName && (Ru = UU.gtagName)
    }

    function Ou(UU, uU, FU) {
      ! function() {
        const UU = [];
        if ((0, gU.R)() && UU.push("This is a browser extension environment."), (0, gU.o)() || UU.push("Cookies are not available."), UU.length > 0) {
          const uU = UU.map(((UU, uU) => `(${uU+1}) ${UU}`)).join(" "),
            FU = Cu.create("invalid-analytics-context", {
              errorInfo: uU
            });
          bu.warn(FU.message)
        }
      }();
      const tU = UU.options.appId;
      if (!tU) throw Cu.create("no-app-id");
      if (!UU.options.apiKey) {
        if (!UU.options.measurementId) throw Cu.create("no-api-key");
        bu.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${UU.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != ru[tU]) throw Cu.create("already-exists", {
        id: tU
      });
      if (!fu) {
        ! function(UU) {
          let uU = [];
          Array.isArray(window[UU]) ? uU = window[UU] : window[UU] = uU
        }(Xu);
        const {
          wrappedGtag: UU,
          gtagCore: uU
        } = function(UU, uU, FU, tU, aU) {
          let gU = function() {
            for (var UU = arguments.length, uU = new Array(UU), FU = 0; FU < UU; FU++) uU[FU] = arguments[FU];
            window[tU].push(arguments)
          };
          return window[aU] && "function" === typeof window[aU] && (gU = window[aU]), window[aU] = Gu(gU, UU, uU, FU), {
            gtagCore: gU,
            wrappedGtag: window[aU]
          }
        }(ru, Iu, ku, Xu, Ru);
        Mu = UU, Bu = uU, fu = !0
      }
      ru[tU] = ju(UU, Iu, ku, uU, Bu, Xu, FU);
      return new Qu(UU)
    }

    function Tu() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tU.L)();
      UU = (0, gU.P)(UU);
      const uU = (0, tU.w)(UU, Lu);
      return uU.isInitialized() ? uU.getImmediate() : Hu(UU)
    }

    function Hu(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FU = (0, tU.w)(UU, Lu);
      if (FU.isInitialized()) {
        const UU = FU.getImmediate();
        if ((0, gU.D)(uU, FU.getOptions())) return UU;
        throw Cu.create("already-initialized")
      }
      return FU.initialize({
        options: uU
      })
    }
    async function mu() {
      if ((0, gU.R)()) return !1;
      if (!(0, gU.o)()) return !1;
      if (!(0, gU.Y)()) return !1;
      try {
        return await (0, gU.gb)()
      } catch (UU) {
        return !1
      }
    }

    function wu(UU, uU, FU) {
      UU = (0, gU.P)(UU), async function(UU, uU, FU, tU) {
        if (tU && tU.global) return UU("set", {
          screen_name: FU
        }), Promise.resolve();
        UU("config", await uU, {
          update: !0,
          screen_name: FU
        })
      }(Mu, ru[UU.app.options.appId], uU, FU).catch((UU => bu.error(UU)))
    }
    async function Yu(UU) {
      return UU = (0, gU.P)(UU), async function(UU, uU) {
        const FU = await uU;
        return new Promise(((uU, tU) => {
          UU("get", FU, "client_id", (UU => {
            UU || tU(Cu.create("no-client-id")), uU(UU)
          }))
        }))
      }(Mu, ru[UU.app.options.appId])
    }

    function Vu(UU, uU, FU) {
      UU = (0, gU.P)(UU), async function(UU, uU, FU, tU) {
        if (tU && tU.global) return UU("set", {
          user_id: FU
        }), Promise.resolve();
        UU("config", await uU, {
          update: !0,
          user_id: FU
        })
      }(Mu, ru[UU.app.options.appId], uU, FU).catch((UU => bu.error(UU)))
    }

    function Du(UU, uU, FU) {
      UU = (0, gU.P)(UU), async function(UU, uU, FU, tU) {
        if (tU && tU.global) {
          const uU = {};
          for (const UU of Object.keys(FU)) uU[`user_properties.${UU}`] = FU[UU];
          return UU("set", uU), Promise.resolve()
        }
        UU("config", await uU, {
          update: !0,
          user_properties: FU
        })
      }(Mu, ru[UU.app.options.appId], uU, FU).catch((UU => bu.error(UU)))
    }

    function UF(UU, uU) {
      UU = (0, gU.P)(UU), async function(UU, uU) {
        const FU = await UU;
        window[`ga-disable-${FU}`] = !uU
      }(ru[UU.app.options.appId], uU).catch((UU => bu.error(UU)))
    }

    function uF(UU) {
      Mu ? Mu("set", UU) : Zu(UU)
    }

    function FF(UU, uU, FU, tU) {
      UU = (0, gU.P)(UU), async function(UU, uU, FU, tU, aU) {
        if (aU && aU.global) UU("event", FU, tU);
        else {
          const aU = await uU;
          UU("event", FU, Object.assign(Object.assign({}, tU), {
            send_to: aU
          }))
        }
      }(Mu, ru[UU.app.options.appId], uU, FU, tU).catch((UU => bu.error(UU)))
    }

    function tF(UU) {
      Mu ? Mu("consent", "update", UU) : Su(UU)
    }
    const aF = "@firebase/analytics",
      gF = "0.10.0";
    (0, tU.y)(new pU.i(Lu, ((UU, uU) => {
      let {
        options: FU
      } = uU;
      return Ou(UU.getProvider("app").getImmediate(), UU.getProvider("installations-internal").getImmediate(), FU)
    }), "PUBLIC")), (0, tU.y)(new pU.i("analytics-internal", (function(UU) {
      try {
        const uU = UU.getProvider(Lu).getImmediate();
        return {
          logEvent: (UU, FU, tU) => FF(uU, UU, FU, tU)
        }
      } catch (uU) {
        throw Cu.create("interop-component-reg-failed", {
          reason: uU
        })
      }
    }), "PRIVATE")), (0, tU.W)(aF, gF), (0, tU.W)(aF, gF, "esm2017")
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);