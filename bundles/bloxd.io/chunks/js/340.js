/*! For license information please see f5x29.340.3b91f6e5.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  43800: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      getAnalytics: () => lJ,
      getGoogleAnalyticsClientId: () => wJ,
      initializeAnalytics: () => OJ,
      isSupported: () => QJ,
      logEvent: () => FF,
      setAnalyticsCollectionEnabled: () => DF,
      setConsent: () => kF,
      setCurrentScreen: () => XJ,
      setDefaultEventParameters: () => JF,
      setUserId: () => WJ,
      setUserProperties: () => AJ,
      settings: () => vJ
    });
    var kD = FD(43784),
      sD = FD(43798),
      UD = FD(43793),
      xD = FD(43788);
    let dD, uD;
    const pD = new WeakMap,
      zD = new WeakMap,
      jD = new WeakMap,
      tD = new WeakMap,
      eD = new WeakMap;
    let yD = {
      get(DD, JD, FD) {
        if (DD instanceof IDBTransaction) {
          if ("done" === JD) return zD.get(DD);
          if ("objectStoreNames" === JD) return DD.objectStoreNames || jD.get(DD);
          if ("store" === JD) return FD.objectStoreNames[1] ? void 0 : FD.objectStore(FD.objectStoreNames[0])
        }
        return GD(DD[JD])
      },
      set: (DD, JD, FD) => (DD[JD] = FD, !0),
      has: (DD, JD) => DD instanceof IDBTransaction && ("done" === JD || "store" === JD) || JD in DD
    };

    function hD(DD) {
      return DD !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (uD || (uD = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(DD) ? function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        return DD.apply(BD(this), FD), GD(pD.get(this))
      } : function() {
        for (var JD = arguments.length, FD = new Array(JD), kD = 0; kD < JD; kD++) FD[kD] = arguments[kD];
        return GD(DD.apply(BD(this), FD))
      } : function(JD) {
        for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
        const UD = DD.call(BD(this), JD, ...kD);
        return jD.set(UD, JD.sort ? JD.sort() : [JD]), GD(UD)
      }
    }

    function rD(DD) {
      return "function" === typeof DD ? hD(DD) : (DD instanceof IDBTransaction && function(DD) {
        if (zD.has(DD)) return;
        const JD = new Promise(((JD, FD) => {
          const kD = () => {
              DD.removeEventListener("complete", sD), DD.removeEventListener("error", UD), DD.removeEventListener("abort", UD)
            },
            sD = () => {
              JD(), kD()
            },
            UD = () => {
              FD(DD.error || new DOMException("AbortError", "AbortError")), kD()
            };
          DD.addEventListener("complete", sD), DD.addEventListener("error", UD), DD.addEventListener("abort", UD)
        }));
        zD.set(DD, JD)
      }(DD), JD = DD, (dD || (dD = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((DD => JD instanceof DD)) ? new Proxy(DD, yD) : DD);
      var JD
    }

    function GD(DD) {
      if (DD instanceof IDBRequest) return function(DD) {
        const JD = new Promise(((JD, FD) => {
          const kD = () => {
              DD.removeEventListener("success", sD), DD.removeEventListener("error", UD)
            },
            sD = () => {
              JD(GD(DD.result)), kD()
            },
            UD = () => {
              FD(DD.error), kD()
            };
          DD.addEventListener("success", sD), DD.addEventListener("error", UD)
        }));
        return JD.then((JD => {
          JD instanceof IDBCursor && pD.set(JD, DD)
        })).catch((() => {})), eD.set(JD, DD), JD
      }(DD);
      if (tD.has(DD)) return tD.get(DD);
      const JD = rD(DD);
      return JD !== DD && (tD.set(DD, JD), eD.set(JD, DD)), JD
    }
    const BD = DD => eD.get(DD);
    const LD = ["get", "getKey", "getAll", "getAllKeys", "count"],
      SD = ["put", "add", "delete", "clear"],
      fD = new Map;

    function nD(DD, JD) {
      if (!(DD instanceof IDBDatabase) || JD in DD || "string" !== typeof JD) return;
      if (fD.get(JD)) return fD.get(JD);
      const FD = JD.replace(/FromIndex$/, ""),
        kD = JD !== FD,
        sD = SD.includes(FD);
      if (!(FD in (kD ? IDBIndex : IDBObjectStore).prototype) || !sD && !LD.includes(FD)) return;
      const UD = async function(DD) {
        const JD = this.transaction(DD, sD ? "readwrite" : "readonly");
        let UD = JD.store;
        for (var xD = arguments.length, dD = new Array(xD > 1 ? xD - 1 : 0), uD = 1; uD < xD; uD++) dD[uD - 1] = arguments[uD];
        return kD && (UD = UD.index(dD.shift())), (await Promise.all([UD[FD](...dD), sD && JD.done]))[0]
      };
      return fD.set(JD, UD), UD
    }
    yD = (DD => ({
      ...DD,
      get: (JD, FD, kD) => nD(JD, FD) || DD.get(JD, FD, kD),
      has: (JD, FD) => !!nD(JD, FD) || DD.has(JD, FD)
    }))(yD);
    const qD = "@firebase/installations",
      ID = "0.6.4",
      cD = 1e4,
      CD = `w:${ID}`,
      ZD = "FIS_v2",
      VD = 36e5,
      bD = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      TD = new UD.h("installations", "Installations", bD);

    function iD(DD) {
      return DD instanceof UD.i && DD.code.includes("request-failed")
    }

    function mD(DD) {
      let {
        projectId: JD
      } = DD;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${JD}/installations`
    }

    function KD(DD) {
      return {
        token: DD.token,
        requestStatus: 2,
        expiresIn: (JD = DD.expiresIn, Number(JD.replace("s", "000"))),
        creationTime: Date.now()
      };
      var JD
    }
    async function ED(DD, JD) {
      const FD = (await JD.json()).error;
      return TD.create("request-failed", {
        requestName: DD,
        serverCode: FD.code,
        serverMessage: FD.message,
        serverStatus: FD.status
      })
    }

    function YD(DD) {
      let {
        apiKey: JD
      } = DD;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": JD
      })
    }

    function MD(DD, JD) {
      let {
        refreshToken: FD
      } = JD;
      const kD = YD(DD);
      return kD.append("Authorization", function(DD) {
        return `${ZD} ${DD}`
      }(FD)), kD
    }
    async function ND(DD) {
      const JD = await DD();
      return JD.status >= 500 && JD.status < 600 ? DD() : JD
    }

    function aD(DD) {
      return new Promise((JD => {
        setTimeout(JD, DD)
      }))
    }
    const RD = /^[cdef][\w-]{21}$/;

    function HD() {
      try {
        const DD = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(DD), DD[0] = 112 + DD[0] % 16;
        const JD = function(DD) {
          const JD = (FD = DD, btoa(String.fromCharCode(...FD)).replace(/\+/g, "-").replace(/\//g, "_"));
          var FD;
          return JD.substr(0, 22)
        }(DD);
        return RD.test(JD) ? JD : ""
      } catch (DD) {
        return ""
      }
    }

    function oD(DD) {
      return `${DD.appName}!${DD.appId}`
    }
    const gD = new Map;

    function vD(DD, JD) {
      const FD = oD(DD);
      PD(FD, JD),
        function(DD, JD) {
          const FD = OD();
          FD && FD.postMessage({
            key: DD,
            fid: JD
          });
          QD()
        }(FD, JD)
    }

    function PD(DD, JD) {
      const FD = gD.get(DD);
      if (FD)
        for (const kD of FD) kD(JD)
    }
    let lD = null;

    function OD() {
      return !lD && "BroadcastChannel" in self && (lD = new BroadcastChannel("[Firebase] FID Change"), lD.onmessage = DD => {
        PD(DD.data.key, DD.data.fid)
      }), lD
    }

    function QD() {
      0 === gD.size && lD && (lD.close(), lD = null)
    }
    const XD = "firebase-installations-store";
    let wD = null;

    function WD() {
      return wD || (wD = function(DD, JD) {
        let {
          blocked: FD,
          upgrade: kD,
          blocking: sD,
          terminated: UD
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const xD = indexedDB.open(DD, JD),
          dD = GD(xD);
        return kD && xD.addEventListener("upgradeneeded", (DD => {
          kD(GD(xD.result), DD.oldVersion, DD.newVersion, GD(xD.transaction))
        })), FD && xD.addEventListener("blocked", (() => FD())), dD.then((DD => {
          UD && DD.addEventListener("close", (() => UD())), sD && DD.addEventListener("versionchange", (() => sD()))
        })).catch((() => {})), dD
      }("firebase-installations-database", 1, {
        upgrade: (DD, JD) => {
          if (0 === JD) DD.createObjectStore(XD)
        }
      })), wD
    }
    async function AD(DD, JD) {
      const FD = oD(DD),
        kD = (await WD()).transaction(XD, "readwrite"),
        sD = kD.objectStore(XD),
        UD = await sD.get(FD);
      return await sD.put(JD, FD), await kD.done, UD && UD.fid === JD.fid || vD(DD, JD.fid), JD
    }
    async function DJ(DD) {
      const JD = oD(DD),
        FD = (await WD()).transaction(XD, "readwrite");
      await FD.objectStore(XD).delete(JD), await FD.done
    }
    async function JJ(DD, JD) {
      const FD = oD(DD),
        kD = (await WD()).transaction(XD, "readwrite"),
        sD = kD.objectStore(XD),
        UD = await sD.get(FD),
        xD = JD(UD);
      return void 0 === xD ? await sD.delete(FD) : await sD.put(xD, FD), await kD.done, !xD || UD && UD.fid === xD.fid || vD(DD, xD.fid), xD
    }
    async function FJ(DD) {
      let JD;
      const FD = await JJ(DD.appConfig, (FD => {
        const kD = function(DD) {
            const JD = DD || {
              fid: HD(),
              registrationStatus: 0
            };
            return UJ(JD)
          }(FD),
          sD = function(DD, JD) {
            if (0 === JD.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: JD,
                  registrationPromise: Promise.reject(TD.create("app-offline"))
                }
              }
              const FD = {
                  fid: JD.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                kD = async function(DD, JD) {
                  try {
                    const FD = await async function(DD, JD) {
                      let {
                        appConfig: FD,
                        heartbeatServiceProvider: kD
                      } = DD, {
                        fid: sD
                      } = JD;
                      const UD = mD(FD),
                        xD = YD(FD),
                        dD = kD.getImmediate({
                          optional: !0
                        });
                      if (dD) {
                        const DD = await dD.getHeartbeatsHeader();
                        DD && xD.append("x-firebase-client", DD)
                      }
                      const uD = {
                          fid: sD,
                          authVersion: ZD,
                          appId: FD.appId,
                          sdkVersion: CD
                        },
                        pD = {
                          method: "POST",
                          headers: xD,
                          body: JSON.stringify(uD)
                        },
                        zD = await ND((() => fetch(UD, pD)));
                      if (zD.ok) {
                        const DD = await zD.json();
                        return {
                          fid: DD.fid || sD,
                          registrationStatus: 2,
                          refreshToken: DD.refreshToken,
                          authToken: KD(DD.authToken)
                        }
                      }
                      throw await ED("Create Installation", zD)
                    }(DD, JD);
                    return AD(DD.appConfig, FD)
                  } catch (FD) {
                    throw iD(FD) && 409 === FD.customData.serverCode ? await DJ(DD.appConfig) : await AD(DD.appConfig, {
                      fid: JD.fid,
                      registrationStatus: 0
                    }), FD
                  }
                }(DD, FD);
              return {
                installationEntry: FD,
                registrationPromise: kD
              }
            }
            return 1 === JD.registrationStatus ? {
              installationEntry: JD,
              registrationPromise: kJ(DD)
            } : {
              installationEntry: JD
            }
          }(DD, kD);
        return JD = sD.registrationPromise, sD.installationEntry
      }));
      return "" === FD.fid ? {
        installationEntry: await JD
      } : {
        installationEntry: FD,
        registrationPromise: JD
      }
    }
    async function kJ(DD) {
      let JD = await sJ(DD.appConfig);
      for (; 1 === JD.registrationStatus;) await aD(100), JD = await sJ(DD.appConfig);
      if (0 === JD.registrationStatus) {
        const {
          installationEntry: JD,
          registrationPromise: FD
        } = await FJ(DD);
        return FD || JD
      }
      return JD
    }

    function sJ(DD) {
      return JJ(DD, (DD => {
        if (!DD) throw TD.create("installation-not-found");
        return UJ(DD)
      }))
    }

    function UJ(DD) {
      return 1 === (JD = DD).registrationStatus && JD.registrationTime + cD < Date.now() ? {
        fid: DD.fid,
        registrationStatus: 0
      } : DD;
      var JD
    }
    async function xJ(DD, JD) {
      let {
        appConfig: FD,
        heartbeatServiceProvider: kD
      } = DD;
      const sD = function(DD, JD) {
          let {
            fid: FD
          } = JD;
          return `${mD(DD)}/${FD}/authTokens:generate`
        }(FD, JD),
        UD = MD(FD, JD),
        xD = kD.getImmediate({
          optional: !0
        });
      if (xD) {
        const DD = await xD.getHeartbeatsHeader();
        DD && UD.append("x-firebase-client", DD)
      }
      const dD = {
          installation: {
            sdkVersion: CD,
            appId: FD.appId
          }
        },
        uD = {
          method: "POST",
          headers: UD,
          body: JSON.stringify(dD)
        },
        pD = await ND((() => fetch(sD, uD)));
      if (pD.ok) {
        return KD(await pD.json())
      }
      throw await ED("Generate Auth Token", pD)
    }
    async function dJ(DD) {
      let JD, FD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const kD = await JJ(DD.appConfig, (kD => {
        if (!pJ(kD)) throw TD.create("not-registered");
        const sD = kD.authToken;
        if (!FD && function(DD) {
            return 2 === DD.requestStatus && ! function(DD) {
              const JD = Date.now();
              return JD < DD.creationTime || DD.creationTime + DD.expiresIn < JD + VD
            }(DD)
          }(sD)) return kD;
        if (1 === sD.requestStatus) return JD = async function(DD, JD) {
          let FD = await uJ(DD.appConfig);
          for (; 1 === FD.authToken.requestStatus;) await aD(100), FD = await uJ(DD.appConfig);
          const kD = FD.authToken;
          return 0 === kD.requestStatus ? dJ(DD, JD) : kD
        }(DD, FD), kD;
        {
          if (!navigator.onLine) throw TD.create("app-offline");
          const FD = function(DD) {
            const JD = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, DD), {
              authToken: JD
            })
          }(kD);
          return JD = async function(DD, JD) {
            try {
              const FD = await xJ(DD, JD),
                kD = Object.assign(Object.assign({}, JD), {
                  authToken: FD
                });
              return await AD(DD.appConfig, kD), FD
            } catch (FD) {
              if (!iD(FD) || 401 !== FD.customData.serverCode && 404 !== FD.customData.serverCode) {
                const FD = Object.assign(Object.assign({}, JD), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await AD(DD.appConfig, FD)
              } else await DJ(DD.appConfig);
              throw FD
            }
          }(DD, FD), FD
        }
      }));
      return JD ? await JD : kD.authToken
    }

    function uJ(DD) {
      return JJ(DD, (DD => {
        if (!pJ(DD)) throw TD.create("not-registered");
        const JD = DD.authToken;
        return 1 === (FD = JD).requestStatus && FD.requestTime + cD < Date.now() ? Object.assign(Object.assign({}, DD), {
          authToken: {
            requestStatus: 0
          }
        }) : DD;
        var FD
      }))
    }

    function pJ(DD) {
      return void 0 !== DD && 2 === DD.registrationStatus
    }
    async function zJ(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const FD = DD;
      await async function(DD) {
        const {
          registrationPromise: JD
        } = await FJ(DD);
        JD && await JD
      }(FD);
      return (await dJ(FD, JD)).token
    }

    function jJ(DD) {
      return TD.create("missing-app-config-values", {
        valueName: DD
      })
    }
    const tJ = "installations",
      eJ = DD => {
        const JD = DD.getProvider("app").getImmediate(),
          FD = function(DD) {
            if (!DD || !DD.options) throw jJ("App Configuration");
            if (!DD.name) throw jJ("App Name");
            const JD = ["projectId", "apiKey", "appId"];
            for (const FD of JD)
              if (!DD.options[FD]) throw jJ(FD);
            return {
              appName: DD.name,
              projectId: DD.options.projectId,
              apiKey: DD.options.apiKey,
              appId: DD.options.appId
            }
          }(JD);
        return {
          app: JD,
          appConfig: FD,
          heartbeatServiceProvider: (0, kD.y)(JD, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      yJ = DD => {
        const JD = DD.getProvider("app").getImmediate(),
          FD = (0, kD.y)(JD, tJ).getImmediate();
        return {
          getId: () => async function(DD) {
            const JD = DD,
              {
                installationEntry: FD,
                registrationPromise: kD
              } = await FJ(JD);
            return kD ? kD.catch(console.error) : dJ(JD).catch(console.error), FD.fid
          }(FD),
          getToken: DD => zJ(FD, DD)
        }
      };
    (0, kD.z)(new xD.e(tJ, eJ, "PUBLIC")), (0, kD.z)(new xD.e("installations-internal", yJ, "PRIVATE")), (0, kD.W)(qD, ID), (0, kD.W)(qD, ID, "esm2017");
    const hJ = "analytics",
      rJ = "https://www.googletagmanager.com/gtag/js",
      GJ = new sD.e("@firebase/analytics"),
      BJ = {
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
      LJ = new UD.h("analytics", "Analytics", BJ);

    function SJ(DD) {
      if (!DD.startsWith(rJ)) {
        const JD = LJ.create("invalid-gtag-resource", {
          gtagURL: DD
        });
        return GJ.warn(JD.message), ""
      }
      return DD
    }

    function fJ(DD) {
      return Promise.all(DD.map((DD => DD.catch((DD => DD)))))
    }

    function nJ(DD, JD) {
      const FD = function(DD, JD) {
          let FD;
          return window.trustedTypes && (FD = window.trustedTypes.createPolicy(DD, JD)), FD
        }("firebase-js-sdk-policy", {
          createScriptURL: SJ
        }),
        kD = document.createElement("script"),
        sD = `${rJ}?l=${DD}&id=${JD}`;
      kD.src = FD ? null === FD || void 0 === FD ? void 0 : FD.createScriptURL(sD) : sD, kD.async = !0, document.head.appendChild(kD)
    }

    function qJ(DD, JD, FD, kD) {
      return async function(sD) {
        try {
          for (var UD = arguments.length, xD = new Array(UD > 1 ? UD - 1 : 0), dD = 1; dD < UD; dD++) xD[dD - 1] = arguments[dD];
          if ("event" === sD) {
            const [kD, sD] = xD;
            await async function(DD, JD, FD, kD, sD) {
              try {
                let UD = [];
                if (sD && sD.send_to) {
                  let DD = sD.send_to;
                  Array.isArray(DD) || (DD = [DD]);
                  const kD = await fJ(FD);
                  for (const FD of DD) {
                    const DD = kD.find((DD => DD.measurementId === FD)),
                      sD = DD && JD[DD.appId];
                    if (!sD) {
                      UD = [];
                      break
                    }
                    UD.push(sD)
                  }
                }
                0 === UD.length && (UD = Object.values(JD)), await Promise.all(UD), DD("event", kD, sD || {})
              } catch (UD) {
                GJ.error(UD)
              }
            }(DD, JD, FD, kD, sD)
          } else if ("config" === sD) {
            const [sD, UD] = xD;
            await async function(DD, JD, FD, kD, sD, UD) {
              const xD = kD[sD];
              try {
                if (xD) await JD[xD];
                else {
                  const DD = (await fJ(FD)).find((DD => DD.measurementId === sD));
                  DD && await JD[DD.appId]
                }
              } catch (dD) {
                GJ.error(dD)
              }
              DD("config", sD, UD)
            }(DD, JD, FD, kD, sD, UD)
          } else if ("consent" === sD) {
            const [JD] = xD;
            DD("consent", "update", JD)
          } else if ("get" === sD) {
            const [JD, FD, kD] = xD;
            DD("get", JD, FD, kD)
          } else if ("set" === sD) {
            const [JD] = xD;
            DD("set", JD)
          } else DD(sD, ...xD)
        } catch (uD) {
          GJ.error(uD)
        }
      }
    }
    const IJ = new class {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = DD, this.intervalMillis = JD
      }
      getThrottleMetadata(DD) {
        return this.throttleMetadata[DD]
      }
      setThrottleMetadata(DD, JD) {
        this.throttleMetadata[DD] = JD
      }
      deleteThrottleMetadata(DD) {
        delete this.throttleMetadata[DD]
      }
    };

    function cJ(DD) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": DD
      })
    }
    async function CJ(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IJ,
        FD = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: kD,
        apiKey: sD,
        measurementId: UD
      } = DD.options;
      if (!kD) throw LJ.create("no-app-id");
      if (!sD) {
        if (UD) return {
          measurementId: UD,
          appId: kD
        };
        throw LJ.create("no-api-key")
      }
      const xD = JD.getThrottleMetadata(kD) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        dD = new VJ;
      return setTimeout((async () => {
        dD.abort()
      }), void 0 !== FD ? FD : 6e4), ZJ({
        appId: kD,
        apiKey: sD,
        measurementId: UD
      }, xD, dD, JD)
    }
    async function ZJ(DD, JD, FD) {
      let {
        throttleEndTimeMillis: kD,
        backoffCount: sD
      } = JD, xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : IJ;
      var dD;
      const {
        appId: uD,
        measurementId: pD
      } = DD;
      try {
        await
        function(DD, JD) {
          return new Promise(((FD, kD) => {
            const sD = Math.max(JD - Date.now(), 0),
              UD = setTimeout(FD, sD);
            DD.addEventListener((() => {
              clearTimeout(UD), kD(LJ.create("fetch-throttle", {
                throttleEndTimeMillis: JD
              }))
            }))
          }))
        }(FD, kD)
      } catch (zD) {
        if (pD) return GJ.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${pD} provided in the "measurementId" field in the local Firebase config. [${null===zD||void 0===zD?void 0:zD.message}]`), {
          appId: uD,
          measurementId: pD
        };
        throw zD
      }
      try {
        const JD = await async function(DD) {
          var JD;
          const {
            appId: FD,
            apiKey: kD
          } = DD, sD = {
            method: "GET",
            headers: cJ(kD)
          }, UD = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", FD), xD = await fetch(UD, sD);
          if (200 !== xD.status && 304 !== xD.status) {
            let DD = "";
            try {
              const FD = await xD.json();
              (null === (JD = FD.error) || void 0 === JD ? void 0 : JD.message) && (DD = FD.error.message)
            } catch (dD) {}
            throw LJ.create("config-fetch-failed", {
              httpStatus: xD.status,
              responseMessage: DD
            })
          }
          return xD.json()
        }(DD);
        return xD.deleteThrottleMetadata(uD), JD
      } catch (zD) {
        const JD = zD;
        if (! function(DD) {
            if (!(DD instanceof UD.i) || !DD.customData) return !1;
            const JD = Number(DD.customData.httpStatus);
            return 429 === JD || 500 === JD || 503 === JD || 504 === JD
          }(JD)) {
          if (xD.deleteThrottleMetadata(uD), pD) return GJ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${pD} provided in the "measurementId" field in the local Firebase config. [${null===JD||void 0===JD?void 0:JD.message}]`), {
            appId: uD,
            measurementId: pD
          };
          throw zD
        }
        const kD = 503 === Number(null === (dD = null === JD || void 0 === JD ? void 0 : JD.customData) || void 0 === dD ? void 0 : dD.httpStatus) ? (0, UD.q)(sD, xD.intervalMillis, 30) : (0, UD.q)(sD, xD.intervalMillis),
          jD = {
            throttleEndTimeMillis: Date.now() + kD,
            backoffCount: sD + 1
          };
        return xD.setThrottleMetadata(uD, jD), GJ.debug(`Calling attemptFetch again in ${kD} millis`), ZJ(DD, jD, FD, xD)
      }
    }
    class VJ {
      constructor() {
        this.listeners = []
      }
      addEventListener(DD) {
        this.listeners.push(DD)
      }
      abort() {
        this.listeners.forEach((DD => DD()))
      }
    }
    let bJ, TJ;

    function iJ(DD) {
      TJ = DD
    }

    function mJ(DD) {
      bJ = DD
    }
    async function KJ(DD, JD, FD, kD, sD, xD, dD) {
      var uD;
      const pD = CJ(DD);
      pD.then((JD => {
        FD[JD.measurementId] = JD.appId, DD.options.measurementId && JD.measurementId !== DD.options.measurementId && GJ.warn(`The measurement ID in the local Firebase config (${DD.options.measurementId}) does not match the measurement ID fetched from the server (${JD.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((DD => GJ.error(DD))), JD.push(pD);
      const zD = async function() {
        if (!(0, UD.X)()) return GJ.warn(LJ.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, UD.fb)()
        } catch (DD) {
          return GJ.warn(LJ.create("indexeddb-unavailable", {
            errorInfo: null === DD || void 0 === DD ? void 0 : DD.toString()
          }).message), !1
        }
        return !0
      }().then((DD => DD ? kD.getId() : void 0)), [jD, tD] = await Promise.all([pD, zD]);
      (function(DD) {
        const JD = window.document.getElementsByTagName("script");
        for (const FD of Object.values(JD))
          if (FD.src && FD.src.includes(rJ) && FD.src.includes(DD)) return FD;
        return null
      })(xD) || nJ(xD, jD.measurementId), TJ && (sD("consent", "default", TJ), iJ(void 0)), sD("js", new Date);
      const eD = null !== (uD = null === dD || void 0 === dD ? void 0 : dD.config) && void 0 !== uD ? uD : {};
      return eD.origin = "firebase", eD.update = !0, null != tD && (eD.firebase_id = tD), sD("config", jD.measurementId, eD), bJ && (sD("set", bJ), mJ(void 0)), jD.measurementId
    }
    class EJ {
      constructor(DD) {
        this.app = DD
      }
      _delete() {
        return delete YJ[this.app.options.appId], Promise.resolve()
      }
    }
    let YJ = {},
      MJ = [];
    const NJ = {};
    let aJ, RJ, HJ = "dataLayer",
      oJ = "gtag",
      gJ = !1;

    function vJ(DD) {
      if (gJ) throw LJ.create("already-initialized");
      DD.dataLayerName && (HJ = DD.dataLayerName), DD.gtagName && (oJ = DD.gtagName)
    }

    function PJ(DD, JD, FD) {
      ! function() {
        const DD = [];
        if ((0, UD.N)() && DD.push("This is a browser extension environment."), (0, UD.j)() || DD.push("Cookies are not available."), DD.length > 0) {
          const JD = DD.map(((DD, JD) => `(${JD+1}) ${DD}`)).join(" "),
            FD = LJ.create("invalid-analytics-context", {
              errorInfo: JD
            });
          GJ.warn(FD.message)
        }
      }();
      const kD = DD.options.appId;
      if (!kD) throw LJ.create("no-app-id");
      if (!DD.options.apiKey) {
        if (!DD.options.measurementId) throw LJ.create("no-api-key");
        GJ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${DD.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != YJ[kD]) throw LJ.create("already-exists", {
        id: kD
      });
      if (!gJ) {
        ! function(DD) {
          let JD = [];
          Array.isArray(window[DD]) ? JD = window[DD] : window[DD] = JD
        }(HJ);
        const {
          wrappedGtag: DD,
          gtagCore: JD
        } = function(DD, JD, FD, kD, sD) {
          let UD = function() {
            for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
            window[kD].push(arguments)
          };
          return window[sD] && "function" === typeof window[sD] && (UD = window[sD]), window[sD] = qJ(UD, DD, JD, FD), {
            gtagCore: UD,
            wrappedGtag: window[sD]
          }
        }(YJ, MJ, NJ, HJ, oJ);
        RJ = DD, aJ = JD, gJ = !0
      }
      YJ[kD] = KJ(DD, MJ, NJ, JD, aJ, HJ, FD);
      return new EJ(DD)
    }

    function lJ() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kD.O)();
      DD = (0, UD.I)(DD);
      const JD = (0, kD.y)(DD, hJ);
      return JD.isInitialized() ? JD.getImmediate() : OJ(DD)
    }

    function OJ(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FD = (0, kD.y)(DD, hJ);
      if (FD.isInitialized()) {
        const DD = FD.getImmediate();
        if ((0, UD.t)(JD, FD.getOptions())) return DD;
        throw LJ.create("already-initialized")
      }
      return FD.initialize({
        options: JD
      })
    }
    async function QJ() {
      if ((0, UD.N)()) return !1;
      if (!(0, UD.j)()) return !1;
      if (!(0, UD.X)()) return !1;
      try {
        return await (0, UD.fb)()
      } catch (DD) {
        return !1
      }
    }

    function XJ(DD, JD, FD) {
      DD = (0, UD.I)(DD), async function(DD, JD, FD, kD) {
        if (kD && kD.global) return DD("set", {
          screen_name: FD
        }), Promise.resolve();
        DD("config", await JD, {
          update: !0,
          screen_name: FD
        })
      }(RJ, YJ[DD.app.options.appId], JD, FD).catch((DD => GJ.error(DD)))
    }
    async function wJ(DD) {
      return DD = (0, UD.I)(DD), async function(DD, JD) {
        const FD = await JD;
        return new Promise(((JD, kD) => {
          DD("get", FD, "client_id", (DD => {
            DD || kD(LJ.create("no-client-id")), JD(DD)
          }))
        }))
      }(RJ, YJ[DD.app.options.appId])
    }

    function WJ(DD, JD, FD) {
      DD = (0, UD.I)(DD), async function(DD, JD, FD, kD) {
        if (kD && kD.global) return DD("set", {
          user_id: FD
        }), Promise.resolve();
        DD("config", await JD, {
          update: !0,
          user_id: FD
        })
      }(RJ, YJ[DD.app.options.appId], JD, FD).catch((DD => GJ.error(DD)))
    }

    function AJ(DD, JD, FD) {
      DD = (0, UD.I)(DD), async function(DD, JD, FD, kD) {
        if (kD && kD.global) {
          const JD = {};
          for (const DD of Object.keys(FD)) JD[`user_properties.${DD}`] = FD[DD];
          return DD("set", JD), Promise.resolve()
        }
        DD("config", await JD, {
          update: !0,
          user_properties: FD
        })
      }(RJ, YJ[DD.app.options.appId], JD, FD).catch((DD => GJ.error(DD)))
    }

    function DF(DD, JD) {
      DD = (0, UD.I)(DD), async function(DD, JD) {
        const FD = await DD;
        window[`ga-disable-${FD}`] = !JD
      }(YJ[DD.app.options.appId], JD).catch((DD => GJ.error(DD)))
    }

    function JF(DD) {
      RJ ? RJ("set", DD) : mJ(DD)
    }

    function FF(DD, JD, FD, kD) {
      DD = (0, UD.I)(DD), async function(DD, JD, FD, kD, sD) {
        if (sD && sD.global) DD("event", FD, kD);
        else {
          const sD = await JD;
          DD("event", FD, Object.assign(Object.assign({}, kD), {
            send_to: sD
          }))
        }
      }(RJ, YJ[DD.app.options.appId], JD, FD, kD).catch((DD => GJ.error(DD)))
    }

    function kF(DD) {
      RJ ? RJ("consent", "update", DD) : iJ(DD)
    }
    const sF = "@firebase/analytics",
      UF = "0.10.0";
    (0, kD.z)(new xD.e(hJ, ((DD, JD) => {
      let {
        options: FD
      } = JD;
      return PJ(DD.getProvider("app").getImmediate(), DD.getProvider("installations-internal").getImmediate(), FD)
    }), "PUBLIC")), (0, kD.z)(new xD.e("analytics-internal", (function(DD) {
      try {
        const JD = DD.getProvider(hJ).getImmediate();
        return {
          logEvent: (DD, FD, kD) => FF(JD, DD, FD, kD)
        }
      } catch (JD) {
        throw LJ.create("interop-component-reg-failed", {
          reason: JD
        })
      }
    }), "PRIVATE")), (0, kD.W)(sF, UF), (0, kD.W)(sF, UF, "esm2017")
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);