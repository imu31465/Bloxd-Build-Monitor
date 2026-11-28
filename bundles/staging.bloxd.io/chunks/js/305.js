/*! For license information please see 75ii39.305.3d30b422.chunk.js.LICENSE.txt */
export const id = 305;
export const ids = [305];
export const modules = {
  42505: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      getAnalytics: () => rZ,
      getGoogleAnalyticsClientId: () => UZ,
      initializeAnalytics: () => mZ,
      isSupported: () => fZ,
      logEvent: () => cc,
      setAnalyticsCollectionEnabled: () => Jc,
      setConsent: () => ec,
      setCurrentScreen: () => XZ,
      setDefaultEventParameters: () => Zc,
      setUserId: () => TZ,
      setUserProperties: () => oZ,
      settings: () => DZ
    });
    var eJ = cJ(42483),
      sJ = cJ(42502),
      nJ = cJ(42493),
      WJ = cJ(42486);
    let PJ, xJ;
    const FJ = new WeakMap,
      iJ = new WeakMap,
      hJ = new WeakMap,
      SJ = new WeakMap,
      RJ = new WeakMap;
    let CJ = {
      get(JJ, ZJ, cJ) {
        if (JJ instanceof IDBTransaction) {
          if ("done" === ZJ) return iJ.get(JJ);
          if ("objectStoreNames" === ZJ) return JJ.objectStoreNames || hJ.get(JJ);
          if ("store" === ZJ) return cJ.objectStoreNames[1] ? void 0 : cJ.objectStore(cJ.objectStoreNames[0])
        }
        return pJ(JJ[ZJ])
      },
      set: (JJ, ZJ, cJ) => (JJ[ZJ] = cJ, !0),
      has: (JJ, ZJ) => JJ instanceof IDBTransaction && ("done" === ZJ || "store" === ZJ) || ZJ in JJ
    };

    function tJ(JJ) {
      return JJ !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (xJ || (xJ = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(JJ) ? function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return JJ.apply(qJ(this), cJ), pJ(FJ.get(this))
      } : function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return pJ(JJ.apply(qJ(this), cJ))
      } : function(ZJ) {
        for (var cJ = arguments.length, eJ = new Array(cJ > 1 ? cJ - 1 : 0), sJ = 1; sJ < cJ; sJ++) eJ[sJ - 1] = arguments[sJ];
        const nJ = JJ.call(qJ(this), ZJ, ...eJ);
        return hJ.set(nJ, ZJ.sort ? ZJ.sort() : [ZJ]), pJ(nJ)
      }
    }

    function gJ(JJ) {
      return "function" === typeof JJ ? tJ(JJ) : (JJ instanceof IDBTransaction && function(JJ) {
        if (iJ.has(JJ)) return;
        const ZJ = new Promise(((ZJ, cJ) => {
          const eJ = () => {
              JJ.removeEventListener("complete", sJ), JJ.removeEventListener("error", nJ), JJ.removeEventListener("abort", nJ)
            },
            sJ = () => {
              ZJ(), eJ()
            },
            nJ = () => {
              cJ(JJ.error || new DOMException("AbortError", "AbortError")), eJ()
            };
          JJ.addEventListener("complete", sJ), JJ.addEventListener("error", nJ), JJ.addEventListener("abort", nJ)
        }));
        iJ.set(JJ, ZJ)
      }(JJ), ZJ = JJ, (PJ || (PJ = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((JJ => ZJ instanceof JJ)) ? new Proxy(JJ, CJ) : JJ);
      var ZJ
    }

    function pJ(JJ) {
      if (JJ instanceof IDBRequest) return function(JJ) {
        const ZJ = new Promise(((ZJ, cJ) => {
          const eJ = () => {
              JJ.removeEventListener("success", sJ), JJ.removeEventListener("error", nJ)
            },
            sJ = () => {
              ZJ(pJ(JJ.result)), eJ()
            },
            nJ = () => {
              cJ(JJ.error), eJ()
            };
          JJ.addEventListener("success", sJ), JJ.addEventListener("error", nJ)
        }));
        return ZJ.then((ZJ => {
          ZJ instanceof IDBCursor && FJ.set(ZJ, JJ)
        })).catch((() => {})), RJ.set(ZJ, JJ), ZJ
      }(JJ);
      if (SJ.has(JJ)) return SJ.get(JJ);
      const ZJ = gJ(JJ);
      return ZJ !== JJ && (SJ.set(JJ, ZJ), RJ.set(ZJ, JJ)), ZJ
    }
    const qJ = JJ => RJ.get(JJ);
    const jJ = ["get", "getKey", "getAll", "getAllKeys", "count"],
      IJ = ["put", "add", "delete", "clear"],
      wJ = new Map;

    function LJ(JJ, ZJ) {
      if (!(JJ instanceof IDBDatabase) || ZJ in JJ || "string" !== typeof ZJ) return;
      if (wJ.get(ZJ)) return wJ.get(ZJ);
      const cJ = ZJ.replace(/FromIndex$/, ""),
        eJ = ZJ !== cJ,
        sJ = IJ.includes(cJ);
      if (!(cJ in (eJ ? IDBIndex : IDBObjectStore).prototype) || !sJ && !jJ.includes(cJ)) return;
      const nJ = async function(JJ) {
        const ZJ = this.transaction(JJ, sJ ? "readwrite" : "readonly");
        let nJ = ZJ.store;
        for (var WJ = arguments.length, PJ = new Array(WJ > 1 ? WJ - 1 : 0), xJ = 1; xJ < WJ; xJ++) PJ[xJ - 1] = arguments[xJ];
        return eJ && (nJ = nJ.index(PJ.shift())), (await Promise.all([nJ[cJ](...PJ), sJ && ZJ.done]))[0]
      };
      return wJ.set(ZJ, nJ), nJ
    }
    CJ = (JJ => ({
      ...JJ,
      get: (ZJ, cJ, eJ) => LJ(ZJ, cJ) || JJ.get(ZJ, cJ, eJ),
      has: (ZJ, cJ) => !!LJ(ZJ, cJ) || JJ.has(ZJ, cJ)
    }))(CJ);
    const AJ = "@firebase/installations",
      bJ = "0.6.4",
      EJ = 1e4,
      HJ = `w:${bJ}`,
      aJ = "FIS_v2",
      vJ = 36e5,
      zJ = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      QJ = new nJ.h("installations", "Installations", zJ);

    function VJ(JJ) {
      return JJ instanceof nJ.i && JJ.code.includes("request-failed")
    }

    function GJ(JJ) {
      let {
        projectId: ZJ
      } = JJ;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${ZJ}/installations`
    }

    function kJ(JJ) {
      return {
        token: JJ.token,
        requestStatus: 2,
        expiresIn: (ZJ = JJ.expiresIn, Number(ZJ.replace("s", "000"))),
        creationTime: Date.now()
      };
      var ZJ
    }
    async function dJ(JJ, ZJ) {
      const cJ = (await ZJ.json()).error;
      return QJ.create("request-failed", {
        requestName: JJ,
        serverCode: cJ.code,
        serverMessage: cJ.message,
        serverStatus: cJ.status
      })
    }

    function MJ(JJ) {
      let {
        apiKey: ZJ
      } = JJ;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": ZJ
      })
    }

    function YJ(JJ, ZJ) {
      let {
        refreshToken: cJ
      } = ZJ;
      const eJ = MJ(JJ);
      return eJ.append("Authorization", function(JJ) {
        return `${aJ} ${JJ}`
      }(cJ)), eJ
    }
    async function uJ(JJ) {
      const ZJ = await JJ();
      return ZJ.status >= 500 && ZJ.status < 600 ? JJ() : ZJ
    }

    function OJ(JJ) {
      return new Promise((ZJ => {
        setTimeout(ZJ, JJ)
      }))
    }
    const KJ = /^[cdef][\w-]{21}$/;

    function lJ() {
      try {
        const JJ = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(JJ), JJ[0] = 112 + JJ[0] % 16;
        const ZJ = function(JJ) {
          const ZJ = (cJ = JJ, btoa(String.fromCharCode(...cJ)).replace(/\+/g, "-").replace(/\//g, "_"));
          var cJ;
          return ZJ.substr(0, 22)
        }(JJ);
        return KJ.test(ZJ) ? ZJ : ""
      } catch (JJ) {
        return ""
      }
    }

    function NJ(JJ) {
      return `${JJ.appName}!${JJ.appId}`
    }
    const yJ = new Map;

    function DJ(JJ, ZJ) {
      const cJ = NJ(JJ);
      BJ(cJ, ZJ),
        function(JJ, ZJ) {
          const cJ = mJ();
          cJ && cJ.postMessage({
            key: JJ,
            fid: ZJ
          });
          fJ()
        }(cJ, ZJ)
    }

    function BJ(JJ, ZJ) {
      const cJ = yJ.get(JJ);
      if (cJ)
        for (const eJ of cJ) eJ(ZJ)
    }
    let rJ = null;

    function mJ() {
      return !rJ && "BroadcastChannel" in self && (rJ = new BroadcastChannel("[Firebase] FID Change"), rJ.onmessage = JJ => {
        BJ(JJ.data.key, JJ.data.fid)
      }), rJ
    }

    function fJ() {
      0 === yJ.size && rJ && (rJ.close(), rJ = null)
    }
    const XJ = "firebase-installations-store";
    let UJ = null;

    function TJ() {
      return UJ || (UJ = function(JJ, ZJ) {
        let {
          blocked: cJ,
          upgrade: eJ,
          blocking: sJ,
          terminated: nJ
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const WJ = indexedDB.open(JJ, ZJ),
          PJ = pJ(WJ);
        return eJ && WJ.addEventListener("upgradeneeded", (JJ => {
          eJ(pJ(WJ.result), JJ.oldVersion, JJ.newVersion, pJ(WJ.transaction))
        })), cJ && WJ.addEventListener("blocked", (() => cJ())), PJ.then((JJ => {
          nJ && JJ.addEventListener("close", (() => nJ())), sJ && JJ.addEventListener("versionchange", (() => sJ()))
        })).catch((() => {})), PJ
      }("firebase-installations-database", 1, {
        upgrade: (JJ, ZJ) => {
          if (0 === ZJ) JJ.createObjectStore(XJ)
        }
      })), UJ
    }
    async function oJ(JJ, ZJ) {
      const cJ = NJ(JJ),
        eJ = (await TJ()).transaction(XJ, "readwrite"),
        sJ = eJ.objectStore(XJ),
        nJ = await sJ.get(cJ);
      return await sJ.put(ZJ, cJ), await eJ.done, nJ && nJ.fid === ZJ.fid || DJ(JJ, ZJ.fid), ZJ
    }
    async function JZ(JJ) {
      const ZJ = NJ(JJ),
        cJ = (await TJ()).transaction(XJ, "readwrite");
      await cJ.objectStore(XJ).delete(ZJ), await cJ.done
    }
    async function ZZ(JJ, ZJ) {
      const cJ = NJ(JJ),
        eJ = (await TJ()).transaction(XJ, "readwrite"),
        sJ = eJ.objectStore(XJ),
        nJ = await sJ.get(cJ),
        WJ = ZJ(nJ);
      return void 0 === WJ ? await sJ.delete(cJ) : await sJ.put(WJ, cJ), await eJ.done, !WJ || nJ && nJ.fid === WJ.fid || DJ(JJ, WJ.fid), WJ
    }
    async function cZ(JJ) {
      let ZJ;
      const cJ = await ZZ(JJ.appConfig, (cJ => {
        const eJ = function(JJ) {
            const ZJ = JJ || {
              fid: lJ(),
              registrationStatus: 0
            };
            return nZ(ZJ)
          }(cJ),
          sJ = function(JJ, ZJ) {
            if (0 === ZJ.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: ZJ,
                  registrationPromise: Promise.reject(QJ.create("app-offline"))
                }
              }
              const cJ = {
                  fid: ZJ.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                eJ = async function(JJ, ZJ) {
                  try {
                    const cJ = await async function(JJ, ZJ) {
                      let {
                        appConfig: cJ,
                        heartbeatServiceProvider: eJ
                      } = JJ, {
                        fid: sJ
                      } = ZJ;
                      const nJ = GJ(cJ),
                        WJ = MJ(cJ),
                        PJ = eJ.getImmediate({
                          optional: !0
                        });
                      if (PJ) {
                        const JJ = await PJ.getHeartbeatsHeader();
                        JJ && WJ.append("x-firebase-client", JJ)
                      }
                      const xJ = {
                          fid: sJ,
                          authVersion: aJ,
                          appId: cJ.appId,
                          sdkVersion: HJ
                        },
                        FJ = {
                          method: "POST",
                          headers: WJ,
                          body: JSON.stringify(xJ)
                        },
                        iJ = await uJ((() => fetch(nJ, FJ)));
                      if (iJ.ok) {
                        const JJ = await iJ.json();
                        return {
                          fid: JJ.fid || sJ,
                          registrationStatus: 2,
                          refreshToken: JJ.refreshToken,
                          authToken: kJ(JJ.authToken)
                        }
                      }
                      throw await dJ("Create Installation", iJ)
                    }(JJ, ZJ);
                    return oJ(JJ.appConfig, cJ)
                  } catch (cJ) {
                    throw VJ(cJ) && 409 === cJ.customData.serverCode ? await JZ(JJ.appConfig) : await oJ(JJ.appConfig, {
                      fid: ZJ.fid,
                      registrationStatus: 0
                    }), cJ
                  }
                }(JJ, cJ);
              return {
                installationEntry: cJ,
                registrationPromise: eJ
              }
            }
            return 1 === ZJ.registrationStatus ? {
              installationEntry: ZJ,
              registrationPromise: eZ(JJ)
            } : {
              installationEntry: ZJ
            }
          }(JJ, eJ);
        return ZJ = sJ.registrationPromise, sJ.installationEntry
      }));
      return "" === cJ.fid ? {
        installationEntry: await ZJ
      } : {
        installationEntry: cJ,
        registrationPromise: ZJ
      }
    }
    async function eZ(JJ) {
      let ZJ = await sZ(JJ.appConfig);
      for (; 1 === ZJ.registrationStatus;) await OJ(100), ZJ = await sZ(JJ.appConfig);
      if (0 === ZJ.registrationStatus) {
        const {
          installationEntry: ZJ,
          registrationPromise: cJ
        } = await cZ(JJ);
        return cJ || ZJ
      }
      return ZJ
    }

    function sZ(JJ) {
      return ZZ(JJ, (JJ => {
        if (!JJ) throw QJ.create("installation-not-found");
        return nZ(JJ)
      }))
    }

    function nZ(JJ) {
      return 1 === (ZJ = JJ).registrationStatus && ZJ.registrationTime + EJ < Date.now() ? {
        fid: JJ.fid,
        registrationStatus: 0
      } : JJ;
      var ZJ
    }
    async function WZ(JJ, ZJ) {
      let {
        appConfig: cJ,
        heartbeatServiceProvider: eJ
      } = JJ;
      const sJ = function(JJ, ZJ) {
          let {
            fid: cJ
          } = ZJ;
          return `${GJ(JJ)}/${cJ}/authTokens:generate`
        }(cJ, ZJ),
        nJ = YJ(cJ, ZJ),
        WJ = eJ.getImmediate({
          optional: !0
        });
      if (WJ) {
        const JJ = await WJ.getHeartbeatsHeader();
        JJ && nJ.append("x-firebase-client", JJ)
      }
      const PJ = {
          installation: {
            sdkVersion: HJ,
            appId: cJ.appId
          }
        },
        xJ = {
          method: "POST",
          headers: nJ,
          body: JSON.stringify(PJ)
        },
        FJ = await uJ((() => fetch(sJ, xJ)));
      if (FJ.ok) {
        return kJ(await FJ.json())
      }
      throw await dJ("Generate Auth Token", FJ)
    }
    async function PZ(JJ) {
      let ZJ, cJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const eJ = await ZZ(JJ.appConfig, (eJ => {
        if (!FZ(eJ)) throw QJ.create("not-registered");
        const sJ = eJ.authToken;
        if (!cJ && function(JJ) {
            return 2 === JJ.requestStatus && ! function(JJ) {
              const ZJ = Date.now();
              return ZJ < JJ.creationTime || JJ.creationTime + JJ.expiresIn < ZJ + vJ
            }(JJ)
          }(sJ)) return eJ;
        if (1 === sJ.requestStatus) return ZJ = async function(JJ, ZJ) {
          let cJ = await xZ(JJ.appConfig);
          for (; 1 === cJ.authToken.requestStatus;) await OJ(100), cJ = await xZ(JJ.appConfig);
          const eJ = cJ.authToken;
          return 0 === eJ.requestStatus ? PZ(JJ, ZJ) : eJ
        }(JJ, cJ), eJ;
        {
          if (!navigator.onLine) throw QJ.create("app-offline");
          const cJ = function(JJ) {
            const ZJ = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, JJ), {
              authToken: ZJ
            })
          }(eJ);
          return ZJ = async function(JJ, ZJ) {
            try {
              const cJ = await WZ(JJ, ZJ),
                eJ = Object.assign(Object.assign({}, ZJ), {
                  authToken: cJ
                });
              return await oJ(JJ.appConfig, eJ), cJ
            } catch (cJ) {
              if (!VJ(cJ) || 401 !== cJ.customData.serverCode && 404 !== cJ.customData.serverCode) {
                const cJ = Object.assign(Object.assign({}, ZJ), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await oJ(JJ.appConfig, cJ)
              } else await JZ(JJ.appConfig);
              throw cJ
            }
          }(JJ, cJ), cJ
        }
      }));
      return ZJ ? await ZJ : eJ.authToken
    }

    function xZ(JJ) {
      return ZZ(JJ, (JJ => {
        if (!FZ(JJ)) throw QJ.create("not-registered");
        const ZJ = JJ.authToken;
        return 1 === (cJ = ZJ).requestStatus && cJ.requestTime + EJ < Date.now() ? Object.assign(Object.assign({}, JJ), {
          authToken: {
            requestStatus: 0
          }
        }) : JJ;
        var cJ
      }))
    }

    function FZ(JJ) {
      return void 0 !== JJ && 2 === JJ.registrationStatus
    }
    async function iZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const cJ = JJ;
      await async function(JJ) {
        const {
          registrationPromise: ZJ
        } = await cZ(JJ);
        ZJ && await ZJ
      }(cJ);
      return (await PZ(cJ, ZJ)).token
    }

    function hZ(JJ) {
      return QJ.create("missing-app-config-values", {
        valueName: JJ
      })
    }
    const SZ = "installations",
      RZ = JJ => {
        const ZJ = JJ.getProvider("app").getImmediate(),
          cJ = function(JJ) {
            if (!JJ || !JJ.options) throw hZ("App Configuration");
            if (!JJ.name) throw hZ("App Name");
            const ZJ = ["projectId", "apiKey", "appId"];
            for (const cJ of ZJ)
              if (!JJ.options[cJ]) throw hZ(cJ);
            return {
              appName: JJ.name,
              projectId: JJ.options.projectId,
              apiKey: JJ.options.apiKey,
              appId: JJ.options.appId
            }
          }(ZJ);
        return {
          app: ZJ,
          appConfig: cJ,
          heartbeatServiceProvider: (0, eJ.z)(ZJ, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      CZ = JJ => {
        const ZJ = JJ.getProvider("app").getImmediate(),
          cJ = (0, eJ.z)(ZJ, SZ).getImmediate();
        return {
          getId: () => async function(JJ) {
            const ZJ = JJ,
              {
                installationEntry: cJ,
                registrationPromise: eJ
              } = await cZ(ZJ);
            return eJ ? eJ.catch(console.error) : PZ(ZJ).catch(console.error), cJ.fid
          }(cJ),
          getToken: JJ => iZ(cJ, JJ)
        }
      };
    (0, eJ.B)(new WJ.g(SZ, RZ, "PUBLIC")), (0, eJ.B)(new WJ.g("installations-internal", CZ, "PRIVATE")), (0, eJ.R)(AJ, bJ), (0, eJ.R)(AJ, bJ, "esm2017");
    const tZ = "analytics",
      gZ = "https://www.googletagmanager.com/gtag/js",
      pZ = new sJ.d("@firebase/analytics"),
      qZ = {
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
      jZ = new nJ.h("analytics", "Analytics", qZ);

    function IZ(JJ) {
      if (!JJ.startsWith(gZ)) {
        const ZJ = jZ.create("invalid-gtag-resource", {
          gtagURL: JJ
        });
        return pZ.warn(ZJ.message), ""
      }
      return JJ
    }

    function wZ(JJ) {
      return Promise.all(JJ.map((JJ => JJ.catch((JJ => JJ)))))
    }

    function LZ(JJ, ZJ) {
      const cJ = function(JJ, ZJ) {
          let cJ;
          return window.trustedTypes && (cJ = window.trustedTypes.createPolicy(JJ, ZJ)), cJ
        }("firebase-js-sdk-policy", {
          createScriptURL: IZ
        }),
        eJ = document.createElement("script"),
        sJ = `${gZ}?l=${JJ}&id=${ZJ}`;
      eJ.src = cJ ? null === cJ || void 0 === cJ ? void 0 : cJ.createScriptURL(sJ) : sJ, eJ.async = !0, document.head.appendChild(eJ)
    }

    function AZ(JJ, ZJ, cJ, eJ) {
      return async function(sJ) {
        try {
          for (var nJ = arguments.length, WJ = new Array(nJ > 1 ? nJ - 1 : 0), PJ = 1; PJ < nJ; PJ++) WJ[PJ - 1] = arguments[PJ];
          if ("event" === sJ) {
            const [eJ, sJ] = WJ;
            await async function(JJ, ZJ, cJ, eJ, sJ) {
              try {
                let nJ = [];
                if (sJ && sJ.send_to) {
                  let JJ = sJ.send_to;
                  Array.isArray(JJ) || (JJ = [JJ]);
                  const eJ = await wZ(cJ);
                  for (const cJ of JJ) {
                    const JJ = eJ.find((JJ => JJ.measurementId === cJ)),
                      sJ = JJ && ZJ[JJ.appId];
                    if (!sJ) {
                      nJ = [];
                      break
                    }
                    nJ.push(sJ)
                  }
                }
                0 === nJ.length && (nJ = Object.values(ZJ)), await Promise.all(nJ), JJ("event", eJ, sJ || {})
              } catch (nJ) {
                pZ.error(nJ)
              }
            }(JJ, ZJ, cJ, eJ, sJ)
          } else if ("config" === sJ) {
            const [sJ, nJ] = WJ;
            await async function(JJ, ZJ, cJ, eJ, sJ, nJ) {
              const WJ = eJ[sJ];
              try {
                if (WJ) await ZJ[WJ];
                else {
                  const JJ = (await wZ(cJ)).find((JJ => JJ.measurementId === sJ));
                  JJ && await ZJ[JJ.appId]
                }
              } catch (PJ) {
                pZ.error(PJ)
              }
              JJ("config", sJ, nJ)
            }(JJ, ZJ, cJ, eJ, sJ, nJ)
          } else if ("consent" === sJ) {
            const [ZJ] = WJ;
            JJ("consent", "update", ZJ)
          } else if ("get" === sJ) {
            const [ZJ, cJ, eJ] = WJ;
            JJ("get", ZJ, cJ, eJ)
          } else if ("set" === sJ) {
            const [ZJ] = WJ;
            JJ("set", ZJ)
          } else JJ(sJ, ...WJ)
        } catch (xJ) {
          pZ.error(xJ)
        }
      }
    }
    const bZ = new class {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = JJ, this.intervalMillis = ZJ
      }
      getThrottleMetadata(JJ) {
        return this.throttleMetadata[JJ]
      }
      setThrottleMetadata(JJ, ZJ) {
        this.throttleMetadata[JJ] = ZJ
      }
      deleteThrottleMetadata(JJ) {
        delete this.throttleMetadata[JJ]
      }
    };

    function EZ(JJ) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": JJ
      })
    }
    async function HZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bZ,
        cJ = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: eJ,
        apiKey: sJ,
        measurementId: nJ
      } = JJ.options;
      if (!eJ) throw jZ.create("no-app-id");
      if (!sJ) {
        if (nJ) return {
          measurementId: nJ,
          appId: eJ
        };
        throw jZ.create("no-api-key")
      }
      const WJ = ZJ.getThrottleMetadata(eJ) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        PJ = new vZ;
      return setTimeout((async () => {
        PJ.abort()
      }), void 0 !== cJ ? cJ : 6e4), aZ({
        appId: eJ,
        apiKey: sJ,
        measurementId: nJ
      }, WJ, PJ, ZJ)
    }
    async function aZ(JJ, ZJ, cJ) {
      let {
        throttleEndTimeMillis: eJ,
        backoffCount: sJ
      } = ZJ, WJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bZ;
      var PJ;
      const {
        appId: xJ,
        measurementId: FJ
      } = JJ;
      try {
        await
        function(JJ, ZJ) {
          return new Promise(((cJ, eJ) => {
            const sJ = Math.max(ZJ - Date.now(), 0),
              nJ = setTimeout(cJ, sJ);
            JJ.addEventListener((() => {
              clearTimeout(nJ), eJ(jZ.create("fetch-throttle", {
                throttleEndTimeMillis: ZJ
              }))
            }))
          }))
        }(cJ, eJ)
      } catch (iJ) {
        if (FJ) return pZ.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${FJ} provided in the "measurementId" field in the local Firebase config. [${null===iJ||void 0===iJ?void 0:iJ.message}]`), {
          appId: xJ,
          measurementId: FJ
        };
        throw iJ
      }
      try {
        const ZJ = await async function(JJ) {
          var ZJ;
          const {
            appId: cJ,
            apiKey: eJ
          } = JJ, sJ = {
            method: "GET",
            headers: EZ(eJ)
          }, nJ = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", cJ), WJ = await fetch(nJ, sJ);
          if (200 !== WJ.status && 304 !== WJ.status) {
            let JJ = "";
            try {
              const cJ = await WJ.json();
              (null === (ZJ = cJ.error) || void 0 === ZJ ? void 0 : ZJ.message) && (JJ = cJ.error.message)
            } catch (PJ) {}
            throw jZ.create("config-fetch-failed", {
              httpStatus: WJ.status,
              responseMessage: JJ
            })
          }
          return WJ.json()
        }(JJ);
        return WJ.deleteThrottleMetadata(xJ), ZJ
      } catch (iJ) {
        const ZJ = iJ;
        if (! function(JJ) {
            if (!(JJ instanceof nJ.i) || !JJ.customData) return !1;
            const ZJ = Number(JJ.customData.httpStatus);
            return 429 === ZJ || 500 === ZJ || 503 === ZJ || 504 === ZJ
          }(ZJ)) {
          if (WJ.deleteThrottleMetadata(xJ), FJ) return pZ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${FJ} provided in the "measurementId" field in the local Firebase config. [${null===ZJ||void 0===ZJ?void 0:ZJ.message}]`), {
            appId: xJ,
            measurementId: FJ
          };
          throw iJ
        }
        const eJ = 503 === Number(null === (PJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.customData) || void 0 === PJ ? void 0 : PJ.httpStatus) ? (0, nJ.u)(sJ, WJ.intervalMillis, 30) : (0, nJ.u)(sJ, WJ.intervalMillis),
          hJ = {
            throttleEndTimeMillis: Date.now() + eJ,
            backoffCount: sJ + 1
          };
        return WJ.setThrottleMetadata(xJ, hJ), pZ.debug(`Calling attemptFetch again in ${eJ} millis`), aZ(JJ, hJ, cJ, WJ)
      }
    }
    class vZ {
      constructor() {
        this.listeners = []
      }
      addEventListener(JJ) {
        this.listeners.push(JJ)
      }
      abort() {
        this.listeners.forEach((JJ => JJ()))
      }
    }
    let zZ, QZ;

    function VZ(JJ) {
      QZ = JJ
    }

    function GZ(JJ) {
      zZ = JJ
    }
    async function kZ(JJ, ZJ, cJ, eJ, sJ, WJ, PJ) {
      var xJ;
      const FJ = HZ(JJ);
      FJ.then((ZJ => {
        cJ[ZJ.measurementId] = ZJ.appId, JJ.options.measurementId && ZJ.measurementId !== JJ.options.measurementId && pZ.warn(`The measurement ID in the local Firebase config (${JJ.options.measurementId}) does not match the measurement ID fetched from the server (${ZJ.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((JJ => pZ.error(JJ))), ZJ.push(FJ);
      const iJ = async function() {
        if (!(0, nJ.ab)()) return pZ.warn(jZ.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, nJ.mb)()
        } catch (JJ) {
          return pZ.warn(jZ.create("indexeddb-unavailable", {
            errorInfo: null === JJ || void 0 === JJ ? void 0 : JJ.toString()
          }).message), !1
        }
        return !0
      }().then((JJ => JJ ? eJ.getId() : void 0)), [hJ, SJ] = await Promise.all([FJ, iJ]);
      (function(JJ) {
        const ZJ = window.document.getElementsByTagName("script");
        for (const cJ of Object.values(ZJ))
          if (cJ.src && cJ.src.includes(gZ) && cJ.src.includes(JJ)) return cJ;
        return null
      })(WJ) || LZ(WJ, hJ.measurementId), QZ && (sJ("consent", "default", QZ), VZ(void 0)), sJ("js", new Date);
      const RJ = null !== (xJ = null === PJ || void 0 === PJ ? void 0 : PJ.config) && void 0 !== xJ ? xJ : {};
      return RJ.origin = "firebase", RJ.update = !0, null != SJ && (RJ.firebase_id = SJ), sJ("config", hJ.measurementId, RJ), zZ && (sJ("set", zZ), GZ(void 0)), hJ.measurementId
    }
    class dZ {
      constructor(JJ) {
        this.app = JJ
      }
      _delete() {
        return delete MZ[this.app.options.appId], Promise.resolve()
      }
    }
    let MZ = {},
      YZ = [];
    const uZ = {};
    let OZ, KZ, lZ = "dataLayer",
      NZ = "gtag",
      yZ = !1;

    function DZ(JJ) {
      if (yZ) throw jZ.create("already-initialized");
      JJ.dataLayerName && (lZ = JJ.dataLayerName), JJ.gtagName && (NZ = JJ.gtagName)
    }

    function BZ(JJ, ZJ, cJ) {
      ! function() {
        const JJ = [];
        if ((0, nJ.Q)() && JJ.push("This is a browser extension environment."), (0, nJ.l)() || JJ.push("Cookies are not available."), JJ.length > 0) {
          const ZJ = JJ.map(((JJ, ZJ) => `(${ZJ+1}) ${JJ}`)).join(" "),
            cJ = jZ.create("invalid-analytics-context", {
              errorInfo: ZJ
            });
          pZ.warn(cJ.message)
        }
      }();
      const eJ = JJ.options.appId;
      if (!eJ) throw jZ.create("no-app-id");
      if (!JJ.options.apiKey) {
        if (!JJ.options.measurementId) throw jZ.create("no-api-key");
        pZ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${JJ.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != MZ[eJ]) throw jZ.create("already-exists", {
        id: eJ
      });
      if (!yZ) {
        ! function(JJ) {
          let ZJ = [];
          Array.isArray(window[JJ]) ? ZJ = window[JJ] : window[JJ] = ZJ
        }(lZ);
        const {
          wrappedGtag: JJ,
          gtagCore: ZJ
        } = function(JJ, ZJ, cJ, eJ, sJ) {
          let nJ = function() {
            for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
            window[eJ].push(arguments)
          };
          return window[sJ] && "function" === typeof window[sJ] && (nJ = window[sJ]), window[sJ] = AZ(nJ, JJ, ZJ, cJ), {
            gtagCore: nJ,
            wrappedGtag: window[sJ]
          }
        }(MZ, YZ, uZ, lZ, NZ);
        KZ = JJ, OZ = ZJ, yZ = !0
      }
      MZ[eJ] = kZ(JJ, YZ, uZ, ZJ, OZ, lZ, cJ);
      return new dZ(JJ)
    }

    function rZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eJ.I)();
      JJ = (0, nJ.K)(JJ);
      const ZJ = (0, eJ.z)(JJ, tZ);
      return ZJ.isInitialized() ? ZJ.getImmediate() : mZ(JJ)
    }

    function mZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const cJ = (0, eJ.z)(JJ, tZ);
      if (cJ.isInitialized()) {
        const JJ = cJ.getImmediate();
        if ((0, nJ.z)(ZJ, cJ.getOptions())) return JJ;
        throw jZ.create("already-initialized")
      }
      return cJ.initialize({
        options: ZJ
      })
    }
    async function fZ() {
      if ((0, nJ.Q)()) return !1;
      if (!(0, nJ.l)()) return !1;
      if (!(0, nJ.ab)()) return !1;
      try {
        return await (0, nJ.mb)()
      } catch (JJ) {
        return !1
      }
    }

    function XZ(JJ, ZJ, cJ) {
      JJ = (0, nJ.K)(JJ), async function(JJ, ZJ, cJ, eJ) {
        if (eJ && eJ.global) return JJ("set", {
          screen_name: cJ
        }), Promise.resolve();
        JJ("config", await ZJ, {
          update: !0,
          screen_name: cJ
        })
      }(KZ, MZ[JJ.app.options.appId], ZJ, cJ).catch((JJ => pZ.error(JJ)))
    }
    async function UZ(JJ) {
      return JJ = (0, nJ.K)(JJ), async function(JJ, ZJ) {
        const cJ = await ZJ;
        return new Promise(((ZJ, eJ) => {
          JJ("get", cJ, "client_id", (JJ => {
            JJ || eJ(jZ.create("no-client-id")), ZJ(JJ)
          }))
        }))
      }(KZ, MZ[JJ.app.options.appId])
    }

    function TZ(JJ, ZJ, cJ) {
      JJ = (0, nJ.K)(JJ), async function(JJ, ZJ, cJ, eJ) {
        if (eJ && eJ.global) return JJ("set", {
          user_id: cJ
        }), Promise.resolve();
        JJ("config", await ZJ, {
          update: !0,
          user_id: cJ
        })
      }(KZ, MZ[JJ.app.options.appId], ZJ, cJ).catch((JJ => pZ.error(JJ)))
    }

    function oZ(JJ, ZJ, cJ) {
      JJ = (0, nJ.K)(JJ), async function(JJ, ZJ, cJ, eJ) {
        if (eJ && eJ.global) {
          const ZJ = {};
          for (const JJ of Object.keys(cJ)) ZJ[`user_properties.${JJ}`] = cJ[JJ];
          return JJ("set", ZJ), Promise.resolve()
        }
        JJ("config", await ZJ, {
          update: !0,
          user_properties: cJ
        })
      }(KZ, MZ[JJ.app.options.appId], ZJ, cJ).catch((JJ => pZ.error(JJ)))
    }

    function Jc(JJ, ZJ) {
      JJ = (0, nJ.K)(JJ), async function(JJ, ZJ) {
        const cJ = await JJ;
        window[`ga-disable-${cJ}`] = !ZJ
      }(MZ[JJ.app.options.appId], ZJ).catch((JJ => pZ.error(JJ)))
    }

    function Zc(JJ) {
      KZ ? KZ("set", JJ) : GZ(JJ)
    }

    function cc(JJ, ZJ, cJ, eJ) {
      JJ = (0, nJ.K)(JJ), async function(JJ, ZJ, cJ, eJ, sJ) {
        if (sJ && sJ.global) JJ("event", cJ, eJ);
        else {
          const sJ = await ZJ;
          JJ("event", cJ, Object.assign(Object.assign({}, eJ), {
            send_to: sJ
          }))
        }
      }(KZ, MZ[JJ.app.options.appId], ZJ, cJ, eJ).catch((JJ => pZ.error(JJ)))
    }

    function ec(JJ) {
      KZ ? KZ("consent", "update", JJ) : VZ(JJ)
    }
    const sc = "@firebase/analytics",
      nc = "0.10.0";
    (0, eJ.B)(new WJ.g(tZ, ((JJ, ZJ) => {
      let {
        options: cJ
      } = ZJ;
      return BZ(JJ.getProvider("app").getImmediate(), JJ.getProvider("installations-internal").getImmediate(), cJ)
    }), "PUBLIC")), (0, eJ.B)(new WJ.g("analytics-internal", (function(JJ) {
      try {
        const ZJ = JJ.getProvider(tZ).getImmediate();
        return {
          logEvent: (JJ, cJ, eJ) => cc(ZJ, JJ, cJ, eJ)
        }
      } catch (ZJ) {
        throw jZ.create("interop-component-reg-failed", {
          reason: ZJ
        })
      }
    }), "PRIVATE")), (0, eJ.R)(sc, nc), (0, eJ.R)(sc, nc, "esm2017")
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);