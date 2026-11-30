/*! For license information please see u1vbvt.311.e58947fa.chunk.js.LICENSE.txt */
export const id = 311;
export const ids = [311];
export const modules = {
  43054: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      getAnalytics: () => fD,
      getGoogleAnalyticsClientId: () => YD,
      initializeAnalytics: () => GD,
      isSupported: () => gD,
      logEvent: () => ll,
      setAnalyticsCollectionEnabled: () => Cl,
      setConsent: () => ol,
      setCurrentScreen: () => zD,
      setDefaultEventParameters: () => Dl,
      setUserId: () => ND,
      setUserProperties: () => pD,
      settings: () => WD
    });
    var oC = lC(43035),
      aC = lC(43047),
      PC = lC(43045),
      AC = lC(43043);
    let KC, LC;
    const vC = new WeakMap,
      bC = new WeakMap,
      cC = new WeakMap,
      hC = new WeakMap,
      kC = new WeakMap;
    let QC = {
      get(CC, DC, lC) {
        if (CC instanceof IDBTransaction) {
          if ("done" === DC) return bC.get(CC);
          if ("objectStoreNames" === DC) return CC.objectStoreNames || cC.get(CC);
          if ("store" === DC) return lC.objectStoreNames[1] ? void 0 : lC.objectStore(lC.objectStoreNames[0])
        }
        return iC(CC[DC])
      },
      set: (CC, DC, lC) => (CC[DC] = lC, !0),
      has: (CC, DC) => CC instanceof IDBTransaction && ("done" === DC || "store" === DC) || DC in CC
    };

    function rC(CC) {
      return CC !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (LC || (LC = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(CC) ? function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        return CC.apply(XC(this), lC), iC(vC.get(this))
      } : function() {
        for (var DC = arguments.length, lC = new Array(DC), oC = 0; oC < DC; oC++) lC[oC] = arguments[oC];
        return iC(CC.apply(XC(this), lC))
      } : function(DC) {
        for (var lC = arguments.length, oC = new Array(lC > 1 ? lC - 1 : 0), aC = 1; aC < lC; aC++) oC[aC - 1] = arguments[aC];
        const PC = CC.call(XC(this), DC, ...oC);
        return cC.set(PC, DC.sort ? DC.sort() : [DC]), iC(PC)
      }
    }

    function yC(CC) {
      return "function" === typeof CC ? rC(CC) : (CC instanceof IDBTransaction && function(CC) {
        if (bC.has(CC)) return;
        const DC = new Promise(((DC, lC) => {
          const oC = () => {
              CC.removeEventListener("complete", aC), CC.removeEventListener("error", PC), CC.removeEventListener("abort", PC)
            },
            aC = () => {
              DC(), oC()
            },
            PC = () => {
              lC(CC.error || new DOMException("AbortError", "AbortError")), oC()
            };
          CC.addEventListener("complete", aC), CC.addEventListener("error", PC), CC.addEventListener("abort", PC)
        }));
        bC.set(CC, DC)
      }(CC), DC = CC, (KC || (KC = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((CC => DC instanceof CC)) ? new Proxy(CC, QC) : CC);
      var DC
    }

    function iC(CC) {
      if (CC instanceof IDBRequest) return function(CC) {
        const DC = new Promise(((DC, lC) => {
          const oC = () => {
              CC.removeEventListener("success", aC), CC.removeEventListener("error", PC)
            },
            aC = () => {
              DC(iC(CC.result)), oC()
            },
            PC = () => {
              lC(CC.error), oC()
            };
          CC.addEventListener("success", aC), CC.addEventListener("error", PC)
        }));
        return DC.then((DC => {
          DC instanceof IDBCursor && vC.set(DC, CC)
        })).catch((() => {})), kC.set(DC, CC), DC
      }(CC);
      if (hC.has(CC)) return hC.get(CC);
      const DC = yC(CC);
      return DC !== CC && (hC.set(CC, DC), kC.set(DC, CC)), DC
    }
    const XC = CC => kC.get(CC);
    const RC = ["get", "getKey", "getAll", "getAllKeys", "count"],
      EC = ["put", "add", "delete", "clear"],
      xC = new Map;

    function nC(CC, DC) {
      if (!(CC instanceof IDBDatabase) || DC in CC || "string" !== typeof DC) return;
      if (xC.get(DC)) return xC.get(DC);
      const lC = DC.replace(/FromIndex$/, ""),
        oC = DC !== lC,
        aC = EC.includes(lC);
      if (!(lC in (oC ? IDBIndex : IDBObjectStore).prototype) || !aC && !RC.includes(lC)) return;
      const PC = async function(CC) {
        const DC = this.transaction(CC, aC ? "readwrite" : "readonly");
        let PC = DC.store;
        for (var AC = arguments.length, KC = new Array(AC > 1 ? AC - 1 : 0), LC = 1; LC < AC; LC++) KC[LC - 1] = arguments[LC];
        return oC && (PC = PC.index(KC.shift())), (await Promise.all([PC[lC](...KC), aC && DC.done]))[0]
      };
      return xC.set(DC, PC), PC
    }
    QC = (CC => ({
      ...CC,
      get: (DC, lC, oC) => nC(DC, lC) || CC.get(DC, lC, oC),
      has: (DC, lC) => !!nC(DC, lC) || CC.has(DC, lC)
    }))(QC);
    const wC = "@firebase/installations",
      uC = "0.6.4",
      jC = 1e4,
      SC = `w:${uC}`,
      BC = "FIS_v2",
      sC = 36e5,
      ZC = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      UC = new PC.f("installations", "Installations", ZC);

    function TC(CC) {
      return CC instanceof PC.i && CC.code.includes("request-failed")
    }

    function dC(CC) {
      let {
        projectId: DC
      } = CC;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${DC}/installations`
    }

    function MC(CC) {
      return {
        token: CC.token,
        requestStatus: 2,
        expiresIn: (DC = CC.expiresIn, Number(DC.replace("s", "000"))),
        creationTime: Date.now()
      };
      var DC
    }
    async function IC(CC, DC) {
      const lC = (await DC.json()).error;
      return UC.create("request-failed", {
        requestName: CC,
        serverCode: lC.code,
        serverMessage: lC.message,
        serverStatus: lC.status
      })
    }

    function eC(CC) {
      let {
        apiKey: DC
      } = CC;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": DC
      })
    }

    function qC(CC, DC) {
      let {
        refreshToken: lC
      } = DC;
      const oC = eC(CC);
      return oC.append("Authorization", function(CC) {
        return `${BC} ${CC}`
      }(lC)), oC
    }
    async function tC(CC) {
      const DC = await CC();
      return DC.status >= 500 && DC.status < 600 ? CC() : DC
    }

    function FC(CC) {
      return new Promise((DC => {
        setTimeout(DC, CC)
      }))
    }
    const JC = /^[cdef][\w-]{21}$/;

    function OC() {
      try {
        const CC = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(CC), CC[0] = 112 + CC[0] % 16;
        const DC = function(CC) {
          const DC = (lC = CC, btoa(String.fromCharCode(...lC)).replace(/\+/g, "-").replace(/\//g, "_"));
          var lC;
          return DC.substr(0, 22)
        }(CC);
        return JC.test(DC) ? DC : ""
      } catch (CC) {
        return ""
      }
    }

    function VC(CC) {
      return `${CC.appName}!${CC.appId}`
    }
    const HC = new Map;

    function WC(CC, DC) {
      const lC = VC(CC);
      mC(lC, DC),
        function(CC, DC) {
          const lC = GC();
          lC && lC.postMessage({
            key: CC,
            fid: DC
          });
          gC()
        }(lC, DC)
    }

    function mC(CC, DC) {
      const lC = HC.get(CC);
      if (lC)
        for (const oC of lC) oC(DC)
    }
    let fC = null;

    function GC() {
      return !fC && "BroadcastChannel" in self && (fC = new BroadcastChannel("[Firebase] FID Change"), fC.onmessage = CC => {
        mC(CC.data.key, CC.data.fid)
      }), fC
    }

    function gC() {
      0 === HC.size && fC && (fC.close(), fC = null)
    }
    const zC = "firebase-installations-store";
    let YC = null;

    function NC() {
      return YC || (YC = function(CC, DC) {
        let {
          blocked: lC,
          upgrade: oC,
          blocking: aC,
          terminated: PC
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const AC = indexedDB.open(CC, DC),
          KC = iC(AC);
        return oC && AC.addEventListener("upgradeneeded", (CC => {
          oC(iC(AC.result), CC.oldVersion, CC.newVersion, iC(AC.transaction))
        })), lC && AC.addEventListener("blocked", (() => lC())), KC.then((CC => {
          PC && CC.addEventListener("close", (() => PC())), aC && CC.addEventListener("versionchange", (() => aC()))
        })).catch((() => {})), KC
      }("firebase-installations-database", 1, {
        upgrade: (CC, DC) => {
          if (0 === DC) CC.createObjectStore(zC)
        }
      })), YC
    }
    async function pC(CC, DC) {
      const lC = VC(CC),
        oC = (await NC()).transaction(zC, "readwrite"),
        aC = oC.objectStore(zC),
        PC = await aC.get(lC);
      return await aC.put(DC, lC), await oC.done, PC && PC.fid === DC.fid || WC(CC, DC.fid), DC
    }
    async function CD(CC) {
      const DC = VC(CC),
        lC = (await NC()).transaction(zC, "readwrite");
      await lC.objectStore(zC).delete(DC), await lC.done
    }
    async function DD(CC, DC) {
      const lC = VC(CC),
        oC = (await NC()).transaction(zC, "readwrite"),
        aC = oC.objectStore(zC),
        PC = await aC.get(lC),
        AC = DC(PC);
      return void 0 === AC ? await aC.delete(lC) : await aC.put(AC, lC), await oC.done, !AC || PC && PC.fid === AC.fid || WC(CC, AC.fid), AC
    }
    async function lD(CC) {
      let DC;
      const lC = await DD(CC.appConfig, (lC => {
        const oC = function(CC) {
            const DC = CC || {
              fid: OC(),
              registrationStatus: 0
            };
            return PD(DC)
          }(lC),
          aC = function(CC, DC) {
            if (0 === DC.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: DC,
                  registrationPromise: Promise.reject(UC.create("app-offline"))
                }
              }
              const lC = {
                  fid: DC.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                oC = async function(CC, DC) {
                  try {
                    const lC = await async function(CC, DC) {
                      let {
                        appConfig: lC,
                        heartbeatServiceProvider: oC
                      } = CC, {
                        fid: aC
                      } = DC;
                      const PC = dC(lC),
                        AC = eC(lC),
                        KC = oC.getImmediate({
                          optional: !0
                        });
                      if (KC) {
                        const CC = await KC.getHeartbeatsHeader();
                        CC && AC.append("x-firebase-client", CC)
                      }
                      const LC = {
                          fid: aC,
                          authVersion: BC,
                          appId: lC.appId,
                          sdkVersion: SC
                        },
                        vC = {
                          method: "POST",
                          headers: AC,
                          body: JSON.stringify(LC)
                        },
                        bC = await tC((() => fetch(PC, vC)));
                      if (bC.ok) {
                        const CC = await bC.json();
                        return {
                          fid: CC.fid || aC,
                          registrationStatus: 2,
                          refreshToken: CC.refreshToken,
                          authToken: MC(CC.authToken)
                        }
                      }
                      throw await IC("Create Installation", bC)
                    }(CC, DC);
                    return pC(CC.appConfig, lC)
                  } catch (lC) {
                    throw TC(lC) && 409 === lC.customData.serverCode ? await CD(CC.appConfig) : await pC(CC.appConfig, {
                      fid: DC.fid,
                      registrationStatus: 0
                    }), lC
                  }
                }(CC, lC);
              return {
                installationEntry: lC,
                registrationPromise: oC
              }
            }
            return 1 === DC.registrationStatus ? {
              installationEntry: DC,
              registrationPromise: oD(CC)
            } : {
              installationEntry: DC
            }
          }(CC, oC);
        return DC = aC.registrationPromise, aC.installationEntry
      }));
      return "" === lC.fid ? {
        installationEntry: await DC
      } : {
        installationEntry: lC,
        registrationPromise: DC
      }
    }
    async function oD(CC) {
      let DC = await aD(CC.appConfig);
      for (; 1 === DC.registrationStatus;) await FC(100), DC = await aD(CC.appConfig);
      if (0 === DC.registrationStatus) {
        const {
          installationEntry: DC,
          registrationPromise: lC
        } = await lD(CC);
        return lC || DC
      }
      return DC
    }

    function aD(CC) {
      return DD(CC, (CC => {
        if (!CC) throw UC.create("installation-not-found");
        return PD(CC)
      }))
    }

    function PD(CC) {
      return 1 === (DC = CC).registrationStatus && DC.registrationTime + jC < Date.now() ? {
        fid: CC.fid,
        registrationStatus: 0
      } : CC;
      var DC
    }
    async function AD(CC, DC) {
      let {
        appConfig: lC,
        heartbeatServiceProvider: oC
      } = CC;
      const aC = function(CC, DC) {
          let {
            fid: lC
          } = DC;
          return `${dC(CC)}/${lC}/authTokens:generate`
        }(lC, DC),
        PC = qC(lC, DC),
        AC = oC.getImmediate({
          optional: !0
        });
      if (AC) {
        const CC = await AC.getHeartbeatsHeader();
        CC && PC.append("x-firebase-client", CC)
      }
      const KC = {
          installation: {
            sdkVersion: SC,
            appId: lC.appId
          }
        },
        LC = {
          method: "POST",
          headers: PC,
          body: JSON.stringify(KC)
        },
        vC = await tC((() => fetch(aC, LC)));
      if (vC.ok) {
        return MC(await vC.json())
      }
      throw await IC("Generate Auth Token", vC)
    }
    async function KD(CC) {
      let DC, lC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const oC = await DD(CC.appConfig, (oC => {
        if (!vD(oC)) throw UC.create("not-registered");
        const aC = oC.authToken;
        if (!lC && function(CC) {
            return 2 === CC.requestStatus && ! function(CC) {
              const DC = Date.now();
              return DC < CC.creationTime || CC.creationTime + CC.expiresIn < DC + sC
            }(CC)
          }(aC)) return oC;
        if (1 === aC.requestStatus) return DC = async function(CC, DC) {
          let lC = await LD(CC.appConfig);
          for (; 1 === lC.authToken.requestStatus;) await FC(100), lC = await LD(CC.appConfig);
          const oC = lC.authToken;
          return 0 === oC.requestStatus ? KD(CC, DC) : oC
        }(CC, lC), oC;
        {
          if (!navigator.onLine) throw UC.create("app-offline");
          const lC = function(CC) {
            const DC = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, CC), {
              authToken: DC
            })
          }(oC);
          return DC = async function(CC, DC) {
            try {
              const lC = await AD(CC, DC),
                oC = Object.assign(Object.assign({}, DC), {
                  authToken: lC
                });
              return await pC(CC.appConfig, oC), lC
            } catch (lC) {
              if (!TC(lC) || 401 !== lC.customData.serverCode && 404 !== lC.customData.serverCode) {
                const lC = Object.assign(Object.assign({}, DC), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await pC(CC.appConfig, lC)
              } else await CD(CC.appConfig);
              throw lC
            }
          }(CC, lC), lC
        }
      }));
      return DC ? await DC : oC.authToken
    }

    function LD(CC) {
      return DD(CC, (CC => {
        if (!vD(CC)) throw UC.create("not-registered");
        const DC = CC.authToken;
        return 1 === (lC = DC).requestStatus && lC.requestTime + jC < Date.now() ? Object.assign(Object.assign({}, CC), {
          authToken: {
            requestStatus: 0
          }
        }) : CC;
        var lC
      }))
    }

    function vD(CC) {
      return void 0 !== CC && 2 === CC.registrationStatus
    }
    async function bD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const lC = CC;
      await async function(CC) {
        const {
          registrationPromise: DC
        } = await lD(CC);
        DC && await DC
      }(lC);
      return (await KD(lC, DC)).token
    }

    function cD(CC) {
      return UC.create("missing-app-config-values", {
        valueName: CC
      })
    }
    const hD = "installations",
      kD = CC => {
        const DC = CC.getProvider("app").getImmediate(),
          lC = function(CC) {
            if (!CC || !CC.options) throw cD("App Configuration");
            if (!CC.name) throw cD("App Name");
            const DC = ["projectId", "apiKey", "appId"];
            for (const lC of DC)
              if (!CC.options[lC]) throw cD(lC);
            return {
              appName: CC.name,
              projectId: CC.options.projectId,
              apiKey: CC.options.apiKey,
              appId: CC.options.appId
            }
          }(DC);
        return {
          app: DC,
          appConfig: lC,
          heartbeatServiceProvider: (0, oC.p)(DC, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      QD = CC => {
        const DC = CC.getProvider("app").getImmediate(),
          lC = (0, oC.p)(DC, hD).getImmediate();
        return {
          getId: () => async function(CC) {
            const DC = CC,
              {
                installationEntry: lC,
                registrationPromise: oC
              } = await lD(DC);
            return oC ? oC.catch(console.error) : KD(DC).catch(console.error), lC.fid
          }(lC),
          getToken: CC => bD(lC, CC)
        }
      };
    (0, oC.q)(new AC.e(hD, kD, "PUBLIC")), (0, oC.q)(new AC.e("installations-internal", QD, "PRIVATE")), (0, oC.I)(wC, uC), (0, oC.I)(wC, uC, "esm2017");
    const rD = "analytics",
      yD = "https://www.googletagmanager.com/gtag/js",
      iD = new aC.f("@firebase/analytics"),
      XD = {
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
      RD = new PC.f("analytics", "Analytics", XD);

    function ED(CC) {
      if (!CC.startsWith(yD)) {
        const DC = RD.create("invalid-gtag-resource", {
          gtagURL: CC
        });
        return iD.warn(DC.message), ""
      }
      return CC
    }

    function xD(CC) {
      return Promise.all(CC.map((CC => CC.catch((CC => CC)))))
    }

    function nD(CC, DC) {
      const lC = function(CC, DC) {
          let lC;
          return window.trustedTypes && (lC = window.trustedTypes.createPolicy(CC, DC)), lC
        }("firebase-js-sdk-policy", {
          createScriptURL: ED
        }),
        oC = document.createElement("script"),
        aC = `${yD}?l=${CC}&id=${DC}`;
      oC.src = lC ? null === lC || void 0 === lC ? void 0 : lC.createScriptURL(aC) : aC, oC.async = !0, document.head.appendChild(oC)
    }

    function wD(CC, DC, lC, oC) {
      return async function(aC) {
        try {
          for (var PC = arguments.length, AC = new Array(PC > 1 ? PC - 1 : 0), KC = 1; KC < PC; KC++) AC[KC - 1] = arguments[KC];
          if ("event" === aC) {
            const [oC, aC] = AC;
            await async function(CC, DC, lC, oC, aC) {
              try {
                let PC = [];
                if (aC && aC.send_to) {
                  let CC = aC.send_to;
                  Array.isArray(CC) || (CC = [CC]);
                  const oC = await xD(lC);
                  for (const lC of CC) {
                    const CC = oC.find((CC => CC.measurementId === lC)),
                      aC = CC && DC[CC.appId];
                    if (!aC) {
                      PC = [];
                      break
                    }
                    PC.push(aC)
                  }
                }
                0 === PC.length && (PC = Object.values(DC)), await Promise.all(PC), CC("event", oC, aC || {})
              } catch (PC) {
                iD.error(PC)
              }
            }(CC, DC, lC, oC, aC)
          } else if ("config" === aC) {
            const [aC, PC] = AC;
            await async function(CC, DC, lC, oC, aC, PC) {
              const AC = oC[aC];
              try {
                if (AC) await DC[AC];
                else {
                  const CC = (await xD(lC)).find((CC => CC.measurementId === aC));
                  CC && await DC[CC.appId]
                }
              } catch (KC) {
                iD.error(KC)
              }
              CC("config", aC, PC)
            }(CC, DC, lC, oC, aC, PC)
          } else if ("consent" === aC) {
            const [DC] = AC;
            CC("consent", "update", DC)
          } else if ("get" === aC) {
            const [DC, lC, oC] = AC;
            CC("get", DC, lC, oC)
          } else if ("set" === aC) {
            const [DC] = AC;
            CC("set", DC)
          } else CC(aC, ...AC)
        } catch (LC) {
          iD.error(LC)
        }
      }
    }
    const uD = new class {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = CC, this.intervalMillis = DC
      }
      getThrottleMetadata(CC) {
        return this.throttleMetadata[CC]
      }
      setThrottleMetadata(CC, DC) {
        this.throttleMetadata[CC] = DC
      }
      deleteThrottleMetadata(CC) {
        delete this.throttleMetadata[CC]
      }
    };

    function jD(CC) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": CC
      })
    }
    async function SD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD,
        lC = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: oC,
        apiKey: aC,
        measurementId: PC
      } = CC.options;
      if (!oC) throw RD.create("no-app-id");
      if (!aC) {
        if (PC) return {
          measurementId: PC,
          appId: oC
        };
        throw RD.create("no-api-key")
      }
      const AC = DC.getThrottleMetadata(oC) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        KC = new sD;
      return setTimeout((async () => {
        KC.abort()
      }), void 0 !== lC ? lC : 6e4), BD({
        appId: oC,
        apiKey: aC,
        measurementId: PC
      }, AC, KC, DC)
    }
    async function BD(CC, DC, lC) {
      let {
        throttleEndTimeMillis: oC,
        backoffCount: aC
      } = DC, AC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uD;
      var KC;
      const {
        appId: LC,
        measurementId: vC
      } = CC;
      try {
        await
        function(CC, DC) {
          return new Promise(((lC, oC) => {
            const aC = Math.max(DC - Date.now(), 0),
              PC = setTimeout(lC, aC);
            CC.addEventListener((() => {
              clearTimeout(PC), oC(RD.create("fetch-throttle", {
                throttleEndTimeMillis: DC
              }))
            }))
          }))
        }(lC, oC)
      } catch (bC) {
        if (vC) return iD.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${vC} provided in the "measurementId" field in the local Firebase config. [${null===bC||void 0===bC?void 0:bC.message}]`), {
          appId: LC,
          measurementId: vC
        };
        throw bC
      }
      try {
        const DC = await async function(CC) {
          var DC;
          const {
            appId: lC,
            apiKey: oC
          } = CC, aC = {
            method: "GET",
            headers: jD(oC)
          }, PC = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", lC), AC = await fetch(PC, aC);
          if (200 !== AC.status && 304 !== AC.status) {
            let CC = "";
            try {
              const lC = await AC.json();
              (null === (DC = lC.error) || void 0 === DC ? void 0 : DC.message) && (CC = lC.error.message)
            } catch (KC) {}
            throw RD.create("config-fetch-failed", {
              httpStatus: AC.status,
              responseMessage: CC
            })
          }
          return AC.json()
        }(CC);
        return AC.deleteThrottleMetadata(LC), DC
      } catch (bC) {
        const DC = bC;
        if (! function(CC) {
            if (!(CC instanceof PC.i) || !CC.customData) return !1;
            const DC = Number(CC.customData.httpStatus);
            return 429 === DC || 500 === DC || 503 === DC || 504 === DC
          }(DC)) {
          if (AC.deleteThrottleMetadata(LC), vC) return iD.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${vC} provided in the "measurementId" field in the local Firebase config. [${null===DC||void 0===DC?void 0:DC.message}]`), {
            appId: LC,
            measurementId: vC
          };
          throw bC
        }
        const oC = 503 === Number(null === (KC = null === DC || void 0 === DC ? void 0 : DC.customData) || void 0 === KC ? void 0 : KC.httpStatus) ? (0, PC.s)(aC, AC.intervalMillis, 30) : (0, PC.s)(aC, AC.intervalMillis),
          cC = {
            throttleEndTimeMillis: Date.now() + oC,
            backoffCount: aC + 1
          };
        return AC.setThrottleMetadata(LC, cC), iD.debug(`Calling attemptFetch again in ${oC} millis`), BD(CC, cC, lC, AC)
      }
    }
    class sD {
      constructor() {
        this.listeners = []
      }
      addEventListener(CC) {
        this.listeners.push(CC)
      }
      abort() {
        this.listeners.forEach((CC => CC()))
      }
    }
    let ZD, UD;

    function TD(CC) {
      UD = CC
    }

    function dD(CC) {
      ZD = CC
    }
    async function MD(CC, DC, lC, oC, aC, AC, KC) {
      var LC;
      const vC = SD(CC);
      vC.then((DC => {
        lC[DC.measurementId] = DC.appId, CC.options.measurementId && DC.measurementId !== CC.options.measurementId && iD.warn(`The measurement ID in the local Firebase config (${CC.options.measurementId}) does not match the measurement ID fetched from the server (${DC.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((CC => iD.error(CC))), DC.push(vC);
      const bC = async function() {
        if (!(0, PC._)()) return iD.warn(RD.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, PC.lb)()
        } catch (CC) {
          return iD.warn(RD.create("indexeddb-unavailable", {
            errorInfo: null === CC || void 0 === CC ? void 0 : CC.toString()
          }).message), !1
        }
        return !0
      }().then((CC => CC ? oC.getId() : void 0)), [cC, hC] = await Promise.all([vC, bC]);
      (function(CC) {
        const DC = window.document.getElementsByTagName("script");
        for (const lC of Object.values(DC))
          if (lC.src && lC.src.includes(yD) && lC.src.includes(CC)) return lC;
        return null
      })(AC) || nD(AC, cC.measurementId), UD && (aC("consent", "default", UD), TD(void 0)), aC("js", new Date);
      const kC = null !== (LC = null === KC || void 0 === KC ? void 0 : KC.config) && void 0 !== LC ? LC : {};
      return kC.origin = "firebase", kC.update = !0, null != hC && (kC.firebase_id = hC), aC("config", cC.measurementId, kC), ZD && (aC("set", ZD), dD(void 0)), cC.measurementId
    }
    class ID {
      constructor(CC) {
        this.app = CC
      }
      _delete() {
        return delete eD[this.app.options.appId], Promise.resolve()
      }
    }
    let eD = {},
      qD = [];
    const tD = {};
    let FD, JD, OD = "dataLayer",
      VD = "gtag",
      HD = !1;

    function WD(CC) {
      if (HD) throw RD.create("already-initialized");
      CC.dataLayerName && (OD = CC.dataLayerName), CC.gtagName && (VD = CC.gtagName)
    }

    function mD(CC, DC, lC) {
      ! function() {
        const CC = [];
        if ((0, PC.R)() && CC.push("This is a browser extension environment."), (0, PC.m)() || CC.push("Cookies are not available."), CC.length > 0) {
          const DC = CC.map(((CC, DC) => `(${DC+1}) ${CC}`)).join(" "),
            lC = RD.create("invalid-analytics-context", {
              errorInfo: DC
            });
          iD.warn(lC.message)
        }
      }();
      const oC = CC.options.appId;
      if (!oC) throw RD.create("no-app-id");
      if (!CC.options.apiKey) {
        if (!CC.options.measurementId) throw RD.create("no-api-key");
        iD.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${CC.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != eD[oC]) throw RD.create("already-exists", {
        id: oC
      });
      if (!HD) {
        ! function(CC) {
          let DC = [];
          Array.isArray(window[CC]) ? DC = window[CC] : window[CC] = DC
        }(OD);
        const {
          wrappedGtag: CC,
          gtagCore: DC
        } = function(CC, DC, lC, oC, aC) {
          let PC = function() {
            for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
            window[oC].push(arguments)
          };
          return window[aC] && "function" === typeof window[aC] && (PC = window[aC]), window[aC] = wD(PC, CC, DC, lC), {
            gtagCore: PC,
            wrappedGtag: window[aC]
          }
        }(eD, qD, tD, OD, VD);
        JD = CC, FD = DC, HD = !0
      }
      eD[oC] = MD(CC, qD, tD, DC, FD, OD, lC);
      return new ID(CC)
    }

    function fD() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, oC.x)();
      CC = (0, PC.O)(CC);
      const DC = (0, oC.p)(CC, rD);
      return DC.isInitialized() ? DC.getImmediate() : GD(CC)
    }

    function GD(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const lC = (0, oC.p)(CC, rD);
      if (lC.isInitialized()) {
        const CC = lC.getImmediate();
        if ((0, PC.A)(DC, lC.getOptions())) return CC;
        throw RD.create("already-initialized")
      }
      return lC.initialize({
        options: DC
      })
    }
    async function gD() {
      if ((0, PC.R)()) return !1;
      if (!(0, PC.m)()) return !1;
      if (!(0, PC._)()) return !1;
      try {
        return await (0, PC.lb)()
      } catch (CC) {
        return !1
      }
    }

    function zD(CC, DC, lC) {
      CC = (0, PC.O)(CC), async function(CC, DC, lC, oC) {
        if (oC && oC.global) return CC("set", {
          screen_name: lC
        }), Promise.resolve();
        CC("config", await DC, {
          update: !0,
          screen_name: lC
        })
      }(JD, eD[CC.app.options.appId], DC, lC).catch((CC => iD.error(CC)))
    }
    async function YD(CC) {
      return CC = (0, PC.O)(CC), async function(CC, DC) {
        const lC = await DC;
        return new Promise(((DC, oC) => {
          CC("get", lC, "client_id", (CC => {
            CC || oC(RD.create("no-client-id")), DC(CC)
          }))
        }))
      }(JD, eD[CC.app.options.appId])
    }

    function ND(CC, DC, lC) {
      CC = (0, PC.O)(CC), async function(CC, DC, lC, oC) {
        if (oC && oC.global) return CC("set", {
          user_id: lC
        }), Promise.resolve();
        CC("config", await DC, {
          update: !0,
          user_id: lC
        })
      }(JD, eD[CC.app.options.appId], DC, lC).catch((CC => iD.error(CC)))
    }

    function pD(CC, DC, lC) {
      CC = (0, PC.O)(CC), async function(CC, DC, lC, oC) {
        if (oC && oC.global) {
          const DC = {};
          for (const CC of Object.keys(lC)) DC[`user_properties.${CC}`] = lC[CC];
          return CC("set", DC), Promise.resolve()
        }
        CC("config", await DC, {
          update: !0,
          user_properties: lC
        })
      }(JD, eD[CC.app.options.appId], DC, lC).catch((CC => iD.error(CC)))
    }

    function Cl(CC, DC) {
      CC = (0, PC.O)(CC), async function(CC, DC) {
        const lC = await CC;
        window[`ga-disable-${lC}`] = !DC
      }(eD[CC.app.options.appId], DC).catch((CC => iD.error(CC)))
    }

    function Dl(CC) {
      JD ? JD("set", CC) : dD(CC)
    }

    function ll(CC, DC, lC, oC) {
      CC = (0, PC.O)(CC), async function(CC, DC, lC, oC, aC) {
        if (aC && aC.global) CC("event", lC, oC);
        else {
          const aC = await DC;
          CC("event", lC, Object.assign(Object.assign({}, oC), {
            send_to: aC
          }))
        }
      }(JD, eD[CC.app.options.appId], DC, lC, oC).catch((CC => iD.error(CC)))
    }

    function ol(CC) {
      JD ? JD("consent", "update", CC) : TD(CC)
    }
    const al = "@firebase/analytics",
      Pl = "0.10.0";
    (0, oC.q)(new AC.e(rD, ((CC, DC) => {
      let {
        options: lC
      } = DC;
      return mD(CC.getProvider("app").getImmediate(), CC.getProvider("installations-internal").getImmediate(), lC)
    }), "PUBLIC")), (0, oC.q)(new AC.e("analytics-internal", (function(CC) {
      try {
        const DC = CC.getProvider(rD).getImmediate();
        return {
          logEvent: (CC, lC, oC) => ll(DC, CC, lC, oC)
        }
      } catch (DC) {
        throw RD.create("interop-component-reg-failed", {
          reason: DC
        })
      }
    }), "PRIVATE")), (0, oC.I)(al, Pl), (0, oC.I)(al, Pl, "esm2017")
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);