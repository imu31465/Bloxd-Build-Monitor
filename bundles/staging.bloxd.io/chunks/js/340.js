/*! For license information please see i61msn.340.97dc7cba.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  45075: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      getAnalytics: () => MJ,
      getGoogleAnalyticsClientId: () => VJ,
      initializeAnalytics: () => UJ,
      isSupported: () => tJ,
      logEvent: () => RR,
      setAnalyticsCollectionEnabled: () => PR,
      setConsent: () => AR,
      setCurrentScreen: () => bJ,
      setDefaultEventParameters: () => JR,
      setUserId: () => EJ,
      setUserProperties: () => uJ,
      settings: () => QJ
    });
    var AP = RP(45053),
      fP = RP(45071),
      sP = RP(45064),
      SP = RP(45062);
    let GP, lP;
    const wP = new WeakMap,
      IP = new WeakMap,
      gP = new WeakMap,
      jP = new WeakMap,
      vP = new WeakMap;
    let yP = {
      get(PP, JP, RP) {
        if (PP instanceof IDBTransaction) {
          if ("done" === JP) return IP.get(PP);
          if ("objectStoreNames" === JP) return PP.objectStoreNames || gP.get(PP);
          if ("store" === JP) return RP.objectStoreNames[1] ? void 0 : RP.objectStore(RP.objectStoreNames[0])
        }
        return xP(PP[JP])
      },
      set: (PP, JP, RP) => (PP[JP] = RP, !0),
      has: (PP, JP) => PP instanceof IDBTransaction && ("done" === JP || "store" === JP) || JP in PP
    };

    function zP(PP) {
      return PP !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (lP || (lP = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(PP) ? function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        return PP.apply(LP(this), RP), xP(wP.get(this))
      } : function() {
        for (var JP = arguments.length, RP = new Array(JP), AP = 0; AP < JP; AP++) RP[AP] = arguments[AP];
        return xP(PP.apply(LP(this), RP))
      } : function(JP) {
        for (var RP = arguments.length, AP = new Array(RP > 1 ? RP - 1 : 0), fP = 1; fP < RP; fP++) AP[fP - 1] = arguments[fP];
        const sP = PP.call(LP(this), JP, ...AP);
        return gP.set(sP, JP.sort ? JP.sort() : [JP]), xP(sP)
      }
    }

    function pP(PP) {
      return "function" === typeof PP ? zP(PP) : (PP instanceof IDBTransaction && function(PP) {
        if (IP.has(PP)) return;
        const JP = new Promise(((JP, RP) => {
          const AP = () => {
              PP.removeEventListener("complete", fP), PP.removeEventListener("error", sP), PP.removeEventListener("abort", sP)
            },
            fP = () => {
              JP(), AP()
            },
            sP = () => {
              RP(PP.error || new DOMException("AbortError", "AbortError")), AP()
            };
          PP.addEventListener("complete", fP), PP.addEventListener("error", sP), PP.addEventListener("abort", sP)
        }));
        IP.set(PP, JP)
      }(PP), JP = PP, (GP || (GP = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((PP => JP instanceof PP)) ? new Proxy(PP, yP) : PP);
      var JP
    }

    function xP(PP) {
      if (PP instanceof IDBRequest) return function(PP) {
        const JP = new Promise(((JP, RP) => {
          const AP = () => {
              PP.removeEventListener("success", fP), PP.removeEventListener("error", sP)
            },
            fP = () => {
              JP(xP(PP.result)), AP()
            },
            sP = () => {
              RP(PP.error), AP()
            };
          PP.addEventListener("success", fP), PP.addEventListener("error", sP)
        }));
        return JP.then((JP => {
          JP instanceof IDBCursor && wP.set(JP, PP)
        })).catch((() => {})), vP.set(JP, PP), JP
      }(PP);
      if (jP.has(PP)) return jP.get(PP);
      const JP = pP(PP);
      return JP !== PP && (jP.set(PP, JP), vP.set(JP, PP)), JP
    }
    const LP = PP => vP.get(PP);
    const HP = ["get", "getKey", "getAll", "getAllKeys", "count"],
      ZP = ["put", "add", "delete", "clear"],
      nP = new Map;

    function DP(PP, JP) {
      if (!(PP instanceof IDBDatabase) || JP in PP || "string" !== typeof JP) return;
      if (nP.get(JP)) return nP.get(JP);
      const RP = JP.replace(/FromIndex$/, ""),
        AP = JP !== RP,
        fP = ZP.includes(RP);
      if (!(RP in (AP ? IDBIndex : IDBObjectStore).prototype) || !fP && !HP.includes(RP)) return;
      const sP = async function(PP) {
        const JP = this.transaction(PP, fP ? "readwrite" : "readonly");
        let sP = JP.store;
        for (var SP = arguments.length, GP = new Array(SP > 1 ? SP - 1 : 0), lP = 1; lP < SP; lP++) GP[lP - 1] = arguments[lP];
        return AP && (sP = sP.index(GP.shift())), (await Promise.all([sP[RP](...GP), fP && JP.done]))[0]
      };
      return nP.set(JP, sP), sP
    }
    yP = (PP => ({
      ...PP,
      get: (JP, RP, AP) => DP(JP, RP) || PP.get(JP, RP, AP),
      has: (JP, RP) => !!DP(JP, RP) || PP.has(JP, RP)
    }))(yP);
    const TP = "@firebase/installations",
      hP = "0.6.4",
      aP = 1e4,
      YP = `w:${hP}`,
      iP = "FIS_v2",
      WP = 36e5,
      mP = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      OP = new sP.f("installations", "Installations", mP);

    function rP(PP) {
      return PP instanceof sP.j && PP.code.includes("request-failed")
    }

    function XP(PP) {
      let {
        projectId: JP
      } = PP;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${JP}/installations`
    }

    function oP(PP) {
      return {
        token: PP.token,
        requestStatus: 2,
        expiresIn: (JP = PP.expiresIn, Number(JP.replace("s", "000"))),
        creationTime: Date.now()
      };
      var JP
    }
    async function NP(PP, JP) {
      const RP = (await JP.json()).error;
      return OP.create("request-failed", {
        requestName: PP,
        serverCode: RP.code,
        serverMessage: RP.message,
        serverStatus: RP.status
      })
    }

    function cP(PP) {
      let {
        apiKey: JP
      } = PP;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": JP
      })
    }

    function FP(PP, JP) {
      let {
        refreshToken: RP
      } = JP;
      const AP = cP(PP);
      return AP.append("Authorization", function(PP) {
        return `${iP} ${PP}`
      }(RP)), AP
    }
    async function kP(PP) {
      const JP = await PP();
      return JP.status >= 500 && JP.status < 600 ? PP() : JP
    }

    function qP(PP) {
      return new Promise((JP => {
        setTimeout(JP, PP)
      }))
    }
    const eP = /^[cdef][\w-]{21}$/;

    function dP() {
      try {
        const PP = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(PP), PP[0] = 112 + PP[0] % 16;
        const JP = function(PP) {
          const JP = (RP = PP, btoa(String.fromCharCode(...RP)).replace(/\+/g, "-").replace(/\//g, "_"));
          var RP;
          return JP.substr(0, 22)
        }(PP);
        return eP.test(JP) ? JP : ""
      } catch (PP) {
        return ""
      }
    }

    function KP(PP) {
      return `${PP.appName}!${PP.appId}`
    }
    const BP = new Map;

    function QP(PP, JP) {
      const RP = KP(PP);
      CP(RP, JP),
        function(PP, JP) {
          const RP = UP();
          RP && RP.postMessage({
            key: PP,
            fid: JP
          });
          tP()
        }(RP, JP)
    }

    function CP(PP, JP) {
      const RP = BP.get(PP);
      if (RP)
        for (const AP of RP) AP(JP)
    }
    let MP = null;

    function UP() {
      return !MP && "BroadcastChannel" in self && (MP = new BroadcastChannel("[Firebase] FID Change"), MP.onmessage = PP => {
        CP(PP.data.key, PP.data.fid)
      }), MP
    }

    function tP() {
      0 === BP.size && MP && (MP.close(), MP = null)
    }
    const bP = "firebase-installations-store";
    let VP = null;

    function EP() {
      return VP || (VP = function(PP, JP) {
        let {
          blocked: RP,
          upgrade: AP,
          blocking: fP,
          terminated: sP
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const SP = indexedDB.open(PP, JP),
          GP = xP(SP);
        return AP && SP.addEventListener("upgradeneeded", (PP => {
          AP(xP(SP.result), PP.oldVersion, PP.newVersion, xP(SP.transaction))
        })), RP && SP.addEventListener("blocked", (() => RP())), GP.then((PP => {
          sP && PP.addEventListener("close", (() => sP())), fP && PP.addEventListener("versionchange", (() => fP()))
        })).catch((() => {})), GP
      }("firebase-installations-database", 1, {
        upgrade: (PP, JP) => {
          if (0 === JP) PP.createObjectStore(bP)
        }
      })), VP
    }
    async function uP(PP, JP) {
      const RP = KP(PP),
        AP = (await EP()).transaction(bP, "readwrite"),
        fP = AP.objectStore(bP),
        sP = await fP.get(RP);
      return await fP.put(JP, RP), await AP.done, sP && sP.fid === JP.fid || QP(PP, JP.fid), JP
    }
    async function PJ(PP) {
      const JP = KP(PP),
        RP = (await EP()).transaction(bP, "readwrite");
      await RP.objectStore(bP).delete(JP), await RP.done
    }
    async function JJ(PP, JP) {
      const RP = KP(PP),
        AP = (await EP()).transaction(bP, "readwrite"),
        fP = AP.objectStore(bP),
        sP = await fP.get(RP),
        SP = JP(sP);
      return void 0 === SP ? await fP.delete(RP) : await fP.put(SP, RP), await AP.done, !SP || sP && sP.fid === SP.fid || QP(PP, SP.fid), SP
    }
    async function RJ(PP) {
      let JP;
      const RP = await JJ(PP.appConfig, (RP => {
        const AP = function(PP) {
            const JP = PP || {
              fid: dP(),
              registrationStatus: 0
            };
            return sJ(JP)
          }(RP),
          fP = function(PP, JP) {
            if (0 === JP.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: JP,
                  registrationPromise: Promise.reject(OP.create("app-offline"))
                }
              }
              const RP = {
                  fid: JP.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                AP = async function(PP, JP) {
                  try {
                    const RP = await async function(PP, JP) {
                      let {
                        appConfig: RP,
                        heartbeatServiceProvider: AP
                      } = PP, {
                        fid: fP
                      } = JP;
                      const sP = XP(RP),
                        SP = cP(RP),
                        GP = AP.getImmediate({
                          optional: !0
                        });
                      if (GP) {
                        const PP = await GP.getHeartbeatsHeader();
                        PP && SP.append("x-firebase-client", PP)
                      }
                      const lP = {
                          fid: fP,
                          authVersion: iP,
                          appId: RP.appId,
                          sdkVersion: YP
                        },
                        wP = {
                          method: "POST",
                          headers: SP,
                          body: JSON.stringify(lP)
                        },
                        IP = await kP((() => fetch(sP, wP)));
                      if (IP.ok) {
                        const PP = await IP.json();
                        return {
                          fid: PP.fid || fP,
                          registrationStatus: 2,
                          refreshToken: PP.refreshToken,
                          authToken: oP(PP.authToken)
                        }
                      }
                      throw await NP("Create Installation", IP)
                    }(PP, JP);
                    return uP(PP.appConfig, RP)
                  } catch (RP) {
                    throw rP(RP) && 409 === RP.customData.serverCode ? await PJ(PP.appConfig) : await uP(PP.appConfig, {
                      fid: JP.fid,
                      registrationStatus: 0
                    }), RP
                  }
                }(PP, RP);
              return {
                installationEntry: RP,
                registrationPromise: AP
              }
            }
            return 1 === JP.registrationStatus ? {
              installationEntry: JP,
              registrationPromise: AJ(PP)
            } : {
              installationEntry: JP
            }
          }(PP, AP);
        return JP = fP.registrationPromise, fP.installationEntry
      }));
      return "" === RP.fid ? {
        installationEntry: await JP
      } : {
        installationEntry: RP,
        registrationPromise: JP
      }
    }
    async function AJ(PP) {
      let JP = await fJ(PP.appConfig);
      for (; 1 === JP.registrationStatus;) await qP(100), JP = await fJ(PP.appConfig);
      if (0 === JP.registrationStatus) {
        const {
          installationEntry: JP,
          registrationPromise: RP
        } = await RJ(PP);
        return RP || JP
      }
      return JP
    }

    function fJ(PP) {
      return JJ(PP, (PP => {
        if (!PP) throw OP.create("installation-not-found");
        return sJ(PP)
      }))
    }

    function sJ(PP) {
      return 1 === (JP = PP).registrationStatus && JP.registrationTime + aP < Date.now() ? {
        fid: PP.fid,
        registrationStatus: 0
      } : PP;
      var JP
    }
    async function SJ(PP, JP) {
      let {
        appConfig: RP,
        heartbeatServiceProvider: AP
      } = PP;
      const fP = function(PP, JP) {
          let {
            fid: RP
          } = JP;
          return `${XP(PP)}/${RP}/authTokens:generate`
        }(RP, JP),
        sP = FP(RP, JP),
        SP = AP.getImmediate({
          optional: !0
        });
      if (SP) {
        const PP = await SP.getHeartbeatsHeader();
        PP && sP.append("x-firebase-client", PP)
      }
      const GP = {
          installation: {
            sdkVersion: YP,
            appId: RP.appId
          }
        },
        lP = {
          method: "POST",
          headers: sP,
          body: JSON.stringify(GP)
        },
        wP = await kP((() => fetch(fP, lP)));
      if (wP.ok) {
        return oP(await wP.json())
      }
      throw await NP("Generate Auth Token", wP)
    }
    async function GJ(PP) {
      let JP, RP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const AP = await JJ(PP.appConfig, (AP => {
        if (!wJ(AP)) throw OP.create("not-registered");
        const fP = AP.authToken;
        if (!RP && function(PP) {
            return 2 === PP.requestStatus && ! function(PP) {
              const JP = Date.now();
              return JP < PP.creationTime || PP.creationTime + PP.expiresIn < JP + WP
            }(PP)
          }(fP)) return AP;
        if (1 === fP.requestStatus) return JP = async function(PP, JP) {
          let RP = await lJ(PP.appConfig);
          for (; 1 === RP.authToken.requestStatus;) await qP(100), RP = await lJ(PP.appConfig);
          const AP = RP.authToken;
          return 0 === AP.requestStatus ? GJ(PP, JP) : AP
        }(PP, RP), AP;
        {
          if (!navigator.onLine) throw OP.create("app-offline");
          const RP = function(PP) {
            const JP = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, PP), {
              authToken: JP
            })
          }(AP);
          return JP = async function(PP, JP) {
            try {
              const RP = await SJ(PP, JP),
                AP = Object.assign(Object.assign({}, JP), {
                  authToken: RP
                });
              return await uP(PP.appConfig, AP), RP
            } catch (RP) {
              if (!rP(RP) || 401 !== RP.customData.serverCode && 404 !== RP.customData.serverCode) {
                const RP = Object.assign(Object.assign({}, JP), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await uP(PP.appConfig, RP)
              } else await PJ(PP.appConfig);
              throw RP
            }
          }(PP, RP), RP
        }
      }));
      return JP ? await JP : AP.authToken
    }

    function lJ(PP) {
      return JJ(PP, (PP => {
        if (!wJ(PP)) throw OP.create("not-registered");
        const JP = PP.authToken;
        return 1 === (RP = JP).requestStatus && RP.requestTime + aP < Date.now() ? Object.assign(Object.assign({}, PP), {
          authToken: {
            requestStatus: 0
          }
        }) : PP;
        var RP
      }))
    }

    function wJ(PP) {
      return void 0 !== PP && 2 === PP.registrationStatus
    }
    async function IJ(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const RP = PP;
      await async function(PP) {
        const {
          registrationPromise: JP
        } = await RJ(PP);
        JP && await JP
      }(RP);
      return (await GJ(RP, JP)).token
    }

    function gJ(PP) {
      return OP.create("missing-app-config-values", {
        valueName: PP
      })
    }
    const jJ = "installations",
      vJ = PP => {
        const JP = PP.getProvider("app").getImmediate(),
          RP = function(PP) {
            if (!PP || !PP.options) throw gJ("App Configuration");
            if (!PP.name) throw gJ("App Name");
            const JP = ["projectId", "apiKey", "appId"];
            for (const RP of JP)
              if (!PP.options[RP]) throw gJ(RP);
            return {
              appName: PP.name,
              projectId: PP.options.projectId,
              apiKey: PP.options.apiKey,
              appId: PP.options.appId
            }
          }(JP);
        return {
          app: JP,
          appConfig: RP,
          heartbeatServiceProvider: (0, AP.u)(JP, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      yJ = PP => {
        const JP = PP.getProvider("app").getImmediate(),
          RP = (0, AP.u)(JP, jJ).getImmediate();
        return {
          getId: () => async function(PP) {
            const JP = PP,
              {
                installationEntry: RP,
                registrationPromise: AP
              } = await RJ(JP);
            return AP ? AP.catch(console.error) : GJ(JP).catch(console.error), RP.fid
          }(RP),
          getToken: PP => IJ(RP, PP)
        }
      };
    (0, AP.w)(new SP.h(jJ, vJ, "PUBLIC")), (0, AP.w)(new SP.h("installations-internal", yJ, "PRIVATE")), (0, AP.Q)(TP, hP), (0, AP.Q)(TP, hP, "esm2017");
    const zJ = "analytics",
      pJ = "https://www.googletagmanager.com/gtag/js",
      xJ = new fP.e("@firebase/analytics"),
      LJ = {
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
      HJ = new sP.f("analytics", "Analytics", LJ);

    function ZJ(PP) {
      if (!PP.startsWith(pJ)) {
        const JP = HJ.create("invalid-gtag-resource", {
          gtagURL: PP
        });
        return xJ.warn(JP.message), ""
      }
      return PP
    }

    function nJ(PP) {
      return Promise.all(PP.map((PP => PP.catch((PP => PP)))))
    }

    function DJ(PP, JP) {
      const RP = function(PP, JP) {
          let RP;
          return window.trustedTypes && (RP = window.trustedTypes.createPolicy(PP, JP)), RP
        }("firebase-js-sdk-policy", {
          createScriptURL: ZJ
        }),
        AP = document.createElement("script"),
        fP = `${pJ}?l=${PP}&id=${JP}`;
      AP.src = RP ? null === RP || void 0 === RP ? void 0 : RP.createScriptURL(fP) : fP, AP.async = !0, document.head.appendChild(AP)
    }

    function TJ(PP, JP, RP, AP) {
      return async function(fP) {
        try {
          for (var sP = arguments.length, SP = new Array(sP > 1 ? sP - 1 : 0), GP = 1; GP < sP; GP++) SP[GP - 1] = arguments[GP];
          if ("event" === fP) {
            const [AP, fP] = SP;
            await async function(PP, JP, RP, AP, fP) {
              try {
                let sP = [];
                if (fP && fP.send_to) {
                  let PP = fP.send_to;
                  Array.isArray(PP) || (PP = [PP]);
                  const AP = await nJ(RP);
                  for (const RP of PP) {
                    const PP = AP.find((PP => PP.measurementId === RP)),
                      fP = PP && JP[PP.appId];
                    if (!fP) {
                      sP = [];
                      break
                    }
                    sP.push(fP)
                  }
                }
                0 === sP.length && (sP = Object.values(JP)), await Promise.all(sP), PP("event", AP, fP || {})
              } catch (sP) {
                xJ.error(sP)
              }
            }(PP, JP, RP, AP, fP)
          } else if ("config" === fP) {
            const [fP, sP] = SP;
            await async function(PP, JP, RP, AP, fP, sP) {
              const SP = AP[fP];
              try {
                if (SP) await JP[SP];
                else {
                  const PP = (await nJ(RP)).find((PP => PP.measurementId === fP));
                  PP && await JP[PP.appId]
                }
              } catch (GP) {
                xJ.error(GP)
              }
              PP("config", fP, sP)
            }(PP, JP, RP, AP, fP, sP)
          } else if ("consent" === fP) {
            const [JP] = SP;
            PP("consent", "update", JP)
          } else if ("get" === fP) {
            const [JP, RP, AP] = SP;
            PP("get", JP, RP, AP)
          } else if ("set" === fP) {
            const [JP] = SP;
            PP("set", JP)
          } else PP(fP, ...SP)
        } catch (lP) {
          xJ.error(lP)
        }
      }
    }
    const hJ = new class {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = PP, this.intervalMillis = JP
      }
      getThrottleMetadata(PP) {
        return this.throttleMetadata[PP]
      }
      setThrottleMetadata(PP, JP) {
        this.throttleMetadata[PP] = JP
      }
      deleteThrottleMetadata(PP) {
        delete this.throttleMetadata[PP]
      }
    };

    function aJ(PP) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": PP
      })
    }
    async function YJ(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hJ,
        RP = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: AP,
        apiKey: fP,
        measurementId: sP
      } = PP.options;
      if (!AP) throw HJ.create("no-app-id");
      if (!fP) {
        if (sP) return {
          measurementId: sP,
          appId: AP
        };
        throw HJ.create("no-api-key")
      }
      const SP = JP.getThrottleMetadata(AP) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        GP = new WJ;
      return setTimeout((async () => {
        GP.abort()
      }), void 0 !== RP ? RP : 6e4), iJ({
        appId: AP,
        apiKey: fP,
        measurementId: sP
      }, SP, GP, JP)
    }
    async function iJ(PP, JP, RP) {
      let {
        throttleEndTimeMillis: AP,
        backoffCount: fP
      } = JP, SP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : hJ;
      var GP;
      const {
        appId: lP,
        measurementId: wP
      } = PP;
      try {
        await
        function(PP, JP) {
          return new Promise(((RP, AP) => {
            const fP = Math.max(JP - Date.now(), 0),
              sP = setTimeout(RP, fP);
            PP.addEventListener((() => {
              clearTimeout(sP), AP(HJ.create("fetch-throttle", {
                throttleEndTimeMillis: JP
              }))
            }))
          }))
        }(RP, AP)
      } catch (IP) {
        if (wP) return xJ.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${wP} provided in the "measurementId" field in the local Firebase config. [${null===IP||void 0===IP?void 0:IP.message}]`), {
          appId: lP,
          measurementId: wP
        };
        throw IP
      }
      try {
        const JP = await async function(PP) {
          var JP;
          const {
            appId: RP,
            apiKey: AP
          } = PP, fP = {
            method: "GET",
            headers: aJ(AP)
          }, sP = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", RP), SP = await fetch(sP, fP);
          if (200 !== SP.status && 304 !== SP.status) {
            let PP = "";
            try {
              const RP = await SP.json();
              (null === (JP = RP.error) || void 0 === JP ? void 0 : JP.message) && (PP = RP.error.message)
            } catch (GP) {}
            throw HJ.create("config-fetch-failed", {
              httpStatus: SP.status,
              responseMessage: PP
            })
          }
          return SP.json()
        }(PP);
        return SP.deleteThrottleMetadata(lP), JP
      } catch (IP) {
        const JP = IP;
        if (! function(PP) {
            if (!(PP instanceof sP.j) || !PP.customData) return !1;
            const JP = Number(PP.customData.httpStatus);
            return 429 === JP || 500 === JP || 503 === JP || 504 === JP
          }(JP)) {
          if (SP.deleteThrottleMetadata(lP), wP) return xJ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${wP} provided in the "measurementId" field in the local Firebase config. [${null===JP||void 0===JP?void 0:JP.message}]`), {
            appId: lP,
            measurementId: wP
          };
          throw IP
        }
        const AP = 503 === Number(null === (GP = null === JP || void 0 === JP ? void 0 : JP.customData) || void 0 === GP ? void 0 : GP.httpStatus) ? (0, sP.w)(fP, SP.intervalMillis, 30) : (0, sP.w)(fP, SP.intervalMillis),
          gP = {
            throttleEndTimeMillis: Date.now() + AP,
            backoffCount: fP + 1
          };
        return SP.setThrottleMetadata(lP, gP), xJ.debug(`Calling attemptFetch again in ${AP} millis`), iJ(PP, gP, RP, SP)
      }
    }
    class WJ {
      constructor() {
        this.listeners = []
      }
      addEventListener(PP) {
        this.listeners.push(PP)
      }
      abort() {
        this.listeners.forEach((PP => PP()))
      }
    }
    let mJ, OJ;

    function rJ(PP) {
      OJ = PP
    }

    function XJ(PP) {
      mJ = PP
    }
    async function oJ(PP, JP, RP, AP, fP, SP, GP) {
      var lP;
      const wP = YJ(PP);
      wP.then((JP => {
        RP[JP.measurementId] = JP.appId, PP.options.measurementId && JP.measurementId !== PP.options.measurementId && xJ.warn(`The measurement ID in the local Firebase config (${PP.options.measurementId}) does not match the measurement ID fetched from the server (${JP.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((PP => xJ.error(PP))), JP.push(wP);
      const IP = async function() {
        if (!(0, sP.X)()) return xJ.warn(HJ.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, sP.eb)()
        } catch (PP) {
          return xJ.warn(HJ.create("indexeddb-unavailable", {
            errorInfo: null === PP || void 0 === PP ? void 0 : PP.toString()
          }).message), !1
        }
        return !0
      }().then((PP => PP ? AP.getId() : void 0)), [gP, jP] = await Promise.all([wP, IP]);
      (function(PP) {
        const JP = window.document.getElementsByTagName("script");
        for (const RP of Object.values(JP))
          if (RP.src && RP.src.includes(pJ) && RP.src.includes(PP)) return RP;
        return null
      })(SP) || DJ(SP, gP.measurementId), OJ && (fP("consent", "default", OJ), rJ(void 0)), fP("js", new Date);
      const vP = null !== (lP = null === GP || void 0 === GP ? void 0 : GP.config) && void 0 !== lP ? lP : {};
      return vP.origin = "firebase", vP.update = !0, null != jP && (vP.firebase_id = jP), fP("config", gP.measurementId, vP), mJ && (fP("set", mJ), XJ(void 0)), gP.measurementId
    }
    class NJ {
      constructor(PP) {
        this.app = PP
      }
      _delete() {
        return delete cJ[this.app.options.appId], Promise.resolve()
      }
    }
    let cJ = {},
      FJ = [];
    const kJ = {};
    let qJ, eJ, dJ = "dataLayer",
      KJ = "gtag",
      BJ = !1;

    function QJ(PP) {
      if (BJ) throw HJ.create("already-initialized");
      PP.dataLayerName && (dJ = PP.dataLayerName), PP.gtagName && (KJ = PP.gtagName)
    }

    function CJ(PP, JP, RP) {
      ! function() {
        const PP = [];
        if ((0, sP.O)() && PP.push("This is a browser extension environment."), (0, sP.n)() || PP.push("Cookies are not available."), PP.length > 0) {
          const JP = PP.map(((PP, JP) => `(${JP+1}) ${PP}`)).join(" "),
            RP = HJ.create("invalid-analytics-context", {
              errorInfo: JP
            });
          xJ.warn(RP.message)
        }
      }();
      const AP = PP.options.appId;
      if (!AP) throw HJ.create("no-app-id");
      if (!PP.options.apiKey) {
        if (!PP.options.measurementId) throw HJ.create("no-api-key");
        xJ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${PP.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != cJ[AP]) throw HJ.create("already-exists", {
        id: AP
      });
      if (!BJ) {
        ! function(PP) {
          let JP = [];
          Array.isArray(window[PP]) ? JP = window[PP] : window[PP] = JP
        }(dJ);
        const {
          wrappedGtag: PP,
          gtagCore: JP
        } = function(PP, JP, RP, AP, fP) {
          let sP = function() {
            for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
            window[AP].push(arguments)
          };
          return window[fP] && "function" === typeof window[fP] && (sP = window[fP]), window[fP] = TJ(sP, PP, JP, RP), {
            gtagCore: sP,
            wrappedGtag: window[fP]
          }
        }(cJ, FJ, kJ, dJ, KJ);
        eJ = PP, qJ = JP, BJ = !0
      }
      cJ[AP] = oJ(PP, FJ, kJ, JP, qJ, dJ, RP);
      return new NJ(PP)
    }

    function MJ() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, AP.I)();
      PP = (0, sP.L)(PP);
      const JP = (0, AP.u)(PP, zJ);
      return JP.isInitialized() ? JP.getImmediate() : UJ(PP)
    }

    function UJ(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const RP = (0, AP.u)(PP, zJ);
      if (RP.isInitialized()) {
        const PP = RP.getImmediate();
        if ((0, sP.y)(JP, RP.getOptions())) return PP;
        throw HJ.create("already-initialized")
      }
      return RP.initialize({
        options: JP
      })
    }
    async function tJ() {
      if ((0, sP.O)()) return !1;
      if (!(0, sP.n)()) return !1;
      if (!(0, sP.X)()) return !1;
      try {
        return await (0, sP.eb)()
      } catch (PP) {
        return !1
      }
    }

    function bJ(PP, JP, RP) {
      PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
        if (AP && AP.global) return PP("set", {
          screen_name: RP
        }), Promise.resolve();
        PP("config", await JP, {
          update: !0,
          screen_name: RP
        })
      }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
    }
    async function VJ(PP) {
      return PP = (0, sP.L)(PP), async function(PP, JP) {
        const RP = await JP;
        return new Promise(((JP, AP) => {
          PP("get", RP, "client_id", (PP => {
            PP || AP(HJ.create("no-client-id")), JP(PP)
          }))
        }))
      }(eJ, cJ[PP.app.options.appId])
    }

    function EJ(PP, JP, RP) {
      PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
        if (AP && AP.global) return PP("set", {
          user_id: RP
        }), Promise.resolve();
        PP("config", await JP, {
          update: !0,
          user_id: RP
        })
      }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
    }

    function uJ(PP, JP, RP) {
      PP = (0, sP.L)(PP), async function(PP, JP, RP, AP) {
        if (AP && AP.global) {
          const JP = {};
          for (const PP of Object.keys(RP)) JP[`user_properties.${PP}`] = RP[PP];
          return PP("set", JP), Promise.resolve()
        }
        PP("config", await JP, {
          update: !0,
          user_properties: RP
        })
      }(eJ, cJ[PP.app.options.appId], JP, RP).catch((PP => xJ.error(PP)))
    }

    function PR(PP, JP) {
      PP = (0, sP.L)(PP), async function(PP, JP) {
        const RP = await PP;
        window[`ga-disable-${RP}`] = !JP
      }(cJ[PP.app.options.appId], JP).catch((PP => xJ.error(PP)))
    }

    function JR(PP) {
      eJ ? eJ("set", PP) : XJ(PP)
    }

    function RR(PP, JP, RP, AP) {
      PP = (0, sP.L)(PP), async function(PP, JP, RP, AP, fP) {
        if (fP && fP.global) PP("event", RP, AP);
        else {
          const fP = await JP;
          PP("event", RP, Object.assign(Object.assign({}, AP), {
            send_to: fP
          }))
        }
      }(eJ, cJ[PP.app.options.appId], JP, RP, AP).catch((PP => xJ.error(PP)))
    }

    function AR(PP) {
      eJ ? eJ("consent", "update", PP) : rJ(PP)
    }
    const fR = "@firebase/analytics",
      sR = "0.10.0";
    (0, AP.w)(new SP.h(zJ, ((PP, JP) => {
      let {
        options: RP
      } = JP;
      return CJ(PP.getProvider("app").getImmediate(), PP.getProvider("installations-internal").getImmediate(), RP)
    }), "PUBLIC")), (0, AP.w)(new SP.h("analytics-internal", (function(PP) {
      try {
        const JP = PP.getProvider(zJ).getImmediate();
        return {
          logEvent: (PP, RP, AP) => RR(JP, PP, RP, AP)
        }
      } catch (JP) {
        throw HJ.create("interop-component-reg-failed", {
          reason: JP
        })
      }
    }), "PRIVATE")), (0, AP.Q)(fR, sR), (0, AP.Q)(fR, sR, "esm2017")
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);