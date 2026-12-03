/*! For license information please see 0vgmun.332.f30040f1.chunk.js.LICENSE.txt */
export const id = 332;
export const ids = [332];
export const modules = {
  44167: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      getAnalytics: () => uR,
      getGoogleAnalyticsClientId: () => PR,
      initializeAnalytics: () => NR,
      isSupported: () => aR,
      logEvent: () => ss,
      setAnalyticsCollectionEnabled: () => Is,
      setConsent: () => Ws,
      setCurrentScreen: () => oR,
      setDefaultEventParameters: () => Rs,
      setUserId: () => yR,
      setUserProperties: () => hR,
      settings: () => UR
    });
    var WI = sI(44147),
      QI = sI(44162),
      TI = sI(44160),
      eI = sI(44152);
    let gI, MI;
    const OI = new WeakMap,
      lI = new WeakMap,
      AI = new WeakMap,
      cI = new WeakMap,
      zI = new WeakMap;
    let JI = {
      get(II, RI, sI) {
        if (II instanceof IDBTransaction) {
          if ("done" === RI) return lI.get(II);
          if ("objectStoreNames" === RI) return II.objectStoreNames || AI.get(II);
          if ("store" === RI) return sI.objectStoreNames[1] ? void 0 : sI.objectStore(sI.objectStoreNames[0])
        }
        return wI(II[RI])
      },
      set: (II, RI, sI) => (II[RI] = sI, !0),
      has: (II, RI) => II instanceof IDBTransaction && ("done" === RI || "store" === RI) || RI in II
    };

    function qI(II) {
      return II !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (MI || (MI = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(II) ? function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        return II.apply(EI(this), sI), wI(OI.get(this))
      } : function() {
        for (var RI = arguments.length, sI = new Array(RI), WI = 0; WI < RI; WI++) sI[WI] = arguments[WI];
        return wI(II.apply(EI(this), sI))
      } : function(RI) {
        for (var sI = arguments.length, WI = new Array(sI > 1 ? sI - 1 : 0), QI = 1; QI < sI; QI++) WI[QI - 1] = arguments[QI];
        const TI = II.call(EI(this), RI, ...WI);
        return AI.set(TI, RI.sort ? RI.sort() : [RI]), wI(TI)
      }
    }

    function XI(II) {
      return "function" === typeof II ? qI(II) : (II instanceof IDBTransaction && function(II) {
        if (lI.has(II)) return;
        const RI = new Promise(((RI, sI) => {
          const WI = () => {
              II.removeEventListener("complete", QI), II.removeEventListener("error", TI), II.removeEventListener("abort", TI)
            },
            QI = () => {
              RI(), WI()
            },
            TI = () => {
              sI(II.error || new DOMException("AbortError", "AbortError")), WI()
            };
          II.addEventListener("complete", QI), II.addEventListener("error", TI), II.addEventListener("abort", TI)
        }));
        lI.set(II, RI)
      }(II), RI = II, (gI || (gI = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((II => RI instanceof II)) ? new Proxy(II, JI) : II);
      var RI
    }

    function wI(II) {
      if (II instanceof IDBRequest) return function(II) {
        const RI = new Promise(((RI, sI) => {
          const WI = () => {
              II.removeEventListener("success", QI), II.removeEventListener("error", TI)
            },
            QI = () => {
              RI(wI(II.result)), WI()
            },
            TI = () => {
              sI(II.error), WI()
            };
          II.addEventListener("success", QI), II.addEventListener("error", TI)
        }));
        return RI.then((RI => {
          RI instanceof IDBCursor && OI.set(RI, II)
        })).catch((() => {})), zI.set(RI, II), RI
      }(II);
      if (cI.has(II)) return cI.get(II);
      const RI = XI(II);
      return RI !== II && (cI.set(II, RI), zI.set(RI, II)), RI
    }
    const EI = II => zI.get(II);
    const kI = ["get", "getKey", "getAll", "getAllKeys", "count"],
      bI = ["put", "add", "delete", "clear"],
      xI = new Map;

    function SI(II, RI) {
      if (!(II instanceof IDBDatabase) || RI in II || "string" !== typeof RI) return;
      if (xI.get(RI)) return xI.get(RI);
      const sI = RI.replace(/FromIndex$/, ""),
        WI = RI !== sI,
        QI = bI.includes(sI);
      if (!(sI in (WI ? IDBIndex : IDBObjectStore).prototype) || !QI && !kI.includes(sI)) return;
      const TI = async function(II) {
        const RI = this.transaction(II, QI ? "readwrite" : "readonly");
        let TI = RI.store;
        for (var eI = arguments.length, gI = new Array(eI > 1 ? eI - 1 : 0), MI = 1; MI < eI; MI++) gI[MI - 1] = arguments[MI];
        return WI && (TI = TI.index(gI.shift())), (await Promise.all([TI[sI](...gI), QI && RI.done]))[0]
      };
      return xI.set(RI, TI), TI
    }
    JI = (II => ({
      ...II,
      get: (RI, sI, WI) => SI(RI, sI) || II.get(RI, sI, WI),
      has: (RI, sI) => !!SI(RI, sI) || II.has(RI, sI)
    }))(JI);
    const HI = "@firebase/installations",
      pI = "0.6.4",
      vI = 1e4,
      KI = `w:${pI}`,
      rI = "FIS_v2",
      dI = 36e5,
      jI = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      nI = new TI.g("installations", "Installations", jI);

    function ZI(II) {
      return II instanceof TI.j && II.code.includes("request-failed")
    }

    function LI(II) {
      let {
        projectId: RI
      } = II;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${RI}/installations`
    }

    function CI(II) {
      return {
        token: II.token,
        requestStatus: 2,
        expiresIn: (RI = II.expiresIn, Number(RI.replace("s", "000"))),
        creationTime: Date.now()
      };
      var RI
    }
    async function FI(II, RI) {
      const sI = (await RI.json()).error;
      return nI.create("request-failed", {
        requestName: II,
        serverCode: sI.code,
        serverMessage: sI.message,
        serverStatus: sI.status
      })
    }

    function iI(II) {
      let {
        apiKey: RI
      } = II;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": RI
      })
    }

    function mI(II, RI) {
      let {
        refreshToken: sI
      } = RI;
      const WI = iI(II);
      return WI.append("Authorization", function(II) {
        return `${rI} ${II}`
      }(sI)), WI
    }
    async function VI(II) {
      const RI = await II();
      return RI.status >= 500 && RI.status < 600 ? II() : RI
    }

    function DI(II) {
      return new Promise((RI => {
        setTimeout(RI, II)
      }))
    }
    const BI = /^[cdef][\w-]{21}$/;

    function tI() {
      try {
        const II = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(II), II[0] = 112 + II[0] % 16;
        const RI = function(II) {
          const RI = (sI = II, btoa(String.fromCharCode(...sI)).replace(/\+/g, "-").replace(/\//g, "_"));
          var sI;
          return RI.substr(0, 22)
        }(II);
        return BI.test(RI) ? RI : ""
      } catch (II) {
        return ""
      }
    }

    function fI(II) {
      return `${II.appName}!${II.appId}`
    }
    const YI = new Map;

    function UI(II, RI) {
      const sI = fI(II);
      GI(sI, RI),
        function(II, RI) {
          const sI = NI();
          sI && sI.postMessage({
            key: II,
            fid: RI
          });
          aI()
        }(sI, RI)
    }

    function GI(II, RI) {
      const sI = YI.get(II);
      if (sI)
        for (const WI of sI) WI(RI)
    }
    let uI = null;

    function NI() {
      return !uI && "BroadcastChannel" in self && (uI = new BroadcastChannel("[Firebase] FID Change"), uI.onmessage = II => {
        GI(II.data.key, II.data.fid)
      }), uI
    }

    function aI() {
      0 === YI.size && uI && (uI.close(), uI = null)
    }
    const oI = "firebase-installations-store";
    let PI = null;

    function yI() {
      return PI || (PI = function(II, RI) {
        let {
          blocked: sI,
          upgrade: WI,
          blocking: QI,
          terminated: TI
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const eI = indexedDB.open(II, RI),
          gI = wI(eI);
        return WI && eI.addEventListener("upgradeneeded", (II => {
          WI(wI(eI.result), II.oldVersion, II.newVersion, wI(eI.transaction))
        })), sI && eI.addEventListener("blocked", (() => sI())), gI.then((II => {
          TI && II.addEventListener("close", (() => TI())), QI && II.addEventListener("versionchange", (() => QI()))
        })).catch((() => {})), gI
      }("firebase-installations-database", 1, {
        upgrade: (II, RI) => {
          if (0 === RI) II.createObjectStore(oI)
        }
      })), PI
    }
    async function hI(II, RI) {
      const sI = fI(II),
        WI = (await yI()).transaction(oI, "readwrite"),
        QI = WI.objectStore(oI),
        TI = await QI.get(sI);
      return await QI.put(RI, sI), await WI.done, TI && TI.fid === RI.fid || UI(II, RI.fid), RI
    }
    async function IR(II) {
      const RI = fI(II),
        sI = (await yI()).transaction(oI, "readwrite");
      await sI.objectStore(oI).delete(RI), await sI.done
    }
    async function RR(II, RI) {
      const sI = fI(II),
        WI = (await yI()).transaction(oI, "readwrite"),
        QI = WI.objectStore(oI),
        TI = await QI.get(sI),
        eI = RI(TI);
      return void 0 === eI ? await QI.delete(sI) : await QI.put(eI, sI), await WI.done, !eI || TI && TI.fid === eI.fid || UI(II, eI.fid), eI
    }
    async function sR(II) {
      let RI;
      const sI = await RR(II.appConfig, (sI => {
        const WI = function(II) {
            const RI = II || {
              fid: tI(),
              registrationStatus: 0
            };
            return TR(RI)
          }(sI),
          QI = function(II, RI) {
            if (0 === RI.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: RI,
                  registrationPromise: Promise.reject(nI.create("app-offline"))
                }
              }
              const sI = {
                  fid: RI.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                WI = async function(II, RI) {
                  try {
                    const sI = await async function(II, RI) {
                      let {
                        appConfig: sI,
                        heartbeatServiceProvider: WI
                      } = II, {
                        fid: QI
                      } = RI;
                      const TI = LI(sI),
                        eI = iI(sI),
                        gI = WI.getImmediate({
                          optional: !0
                        });
                      if (gI) {
                        const II = await gI.getHeartbeatsHeader();
                        II && eI.append("x-firebase-client", II)
                      }
                      const MI = {
                          fid: QI,
                          authVersion: rI,
                          appId: sI.appId,
                          sdkVersion: KI
                        },
                        OI = {
                          method: "POST",
                          headers: eI,
                          body: JSON.stringify(MI)
                        },
                        lI = await VI((() => fetch(TI, OI)));
                      if (lI.ok) {
                        const II = await lI.json();
                        return {
                          fid: II.fid || QI,
                          registrationStatus: 2,
                          refreshToken: II.refreshToken,
                          authToken: CI(II.authToken)
                        }
                      }
                      throw await FI("Create Installation", lI)
                    }(II, RI);
                    return hI(II.appConfig, sI)
                  } catch (sI) {
                    throw ZI(sI) && 409 === sI.customData.serverCode ? await IR(II.appConfig) : await hI(II.appConfig, {
                      fid: RI.fid,
                      registrationStatus: 0
                    }), sI
                  }
                }(II, sI);
              return {
                installationEntry: sI,
                registrationPromise: WI
              }
            }
            return 1 === RI.registrationStatus ? {
              installationEntry: RI,
              registrationPromise: WR(II)
            } : {
              installationEntry: RI
            }
          }(II, WI);
        return RI = QI.registrationPromise, QI.installationEntry
      }));
      return "" === sI.fid ? {
        installationEntry: await RI
      } : {
        installationEntry: sI,
        registrationPromise: RI
      }
    }
    async function WR(II) {
      let RI = await QR(II.appConfig);
      for (; 1 === RI.registrationStatus;) await DI(100), RI = await QR(II.appConfig);
      if (0 === RI.registrationStatus) {
        const {
          installationEntry: RI,
          registrationPromise: sI
        } = await sR(II);
        return sI || RI
      }
      return RI
    }

    function QR(II) {
      return RR(II, (II => {
        if (!II) throw nI.create("installation-not-found");
        return TR(II)
      }))
    }

    function TR(II) {
      return 1 === (RI = II).registrationStatus && RI.registrationTime + vI < Date.now() ? {
        fid: II.fid,
        registrationStatus: 0
      } : II;
      var RI
    }
    async function eR(II, RI) {
      let {
        appConfig: sI,
        heartbeatServiceProvider: WI
      } = II;
      const QI = function(II, RI) {
          let {
            fid: sI
          } = RI;
          return `${LI(II)}/${sI}/authTokens:generate`
        }(sI, RI),
        TI = mI(sI, RI),
        eI = WI.getImmediate({
          optional: !0
        });
      if (eI) {
        const II = await eI.getHeartbeatsHeader();
        II && TI.append("x-firebase-client", II)
      }
      const gI = {
          installation: {
            sdkVersion: KI,
            appId: sI.appId
          }
        },
        MI = {
          method: "POST",
          headers: TI,
          body: JSON.stringify(gI)
        },
        OI = await VI((() => fetch(QI, MI)));
      if (OI.ok) {
        return CI(await OI.json())
      }
      throw await FI("Generate Auth Token", OI)
    }
    async function gR(II) {
      let RI, sI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const WI = await RR(II.appConfig, (WI => {
        if (!OR(WI)) throw nI.create("not-registered");
        const QI = WI.authToken;
        if (!sI && function(II) {
            return 2 === II.requestStatus && ! function(II) {
              const RI = Date.now();
              return RI < II.creationTime || II.creationTime + II.expiresIn < RI + dI
            }(II)
          }(QI)) return WI;
        if (1 === QI.requestStatus) return RI = async function(II, RI) {
          let sI = await MR(II.appConfig);
          for (; 1 === sI.authToken.requestStatus;) await DI(100), sI = await MR(II.appConfig);
          const WI = sI.authToken;
          return 0 === WI.requestStatus ? gR(II, RI) : WI
        }(II, sI), WI;
        {
          if (!navigator.onLine) throw nI.create("app-offline");
          const sI = function(II) {
            const RI = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, II), {
              authToken: RI
            })
          }(WI);
          return RI = async function(II, RI) {
            try {
              const sI = await eR(II, RI),
                WI = Object.assign(Object.assign({}, RI), {
                  authToken: sI
                });
              return await hI(II.appConfig, WI), sI
            } catch (sI) {
              if (!ZI(sI) || 401 !== sI.customData.serverCode && 404 !== sI.customData.serverCode) {
                const sI = Object.assign(Object.assign({}, RI), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await hI(II.appConfig, sI)
              } else await IR(II.appConfig);
              throw sI
            }
          }(II, sI), sI
        }
      }));
      return RI ? await RI : WI.authToken
    }

    function MR(II) {
      return RR(II, (II => {
        if (!OR(II)) throw nI.create("not-registered");
        const RI = II.authToken;
        return 1 === (sI = RI).requestStatus && sI.requestTime + vI < Date.now() ? Object.assign(Object.assign({}, II), {
          authToken: {
            requestStatus: 0
          }
        }) : II;
        var sI
      }))
    }

    function OR(II) {
      return void 0 !== II && 2 === II.registrationStatus
    }
    async function lR(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const sI = II;
      await async function(II) {
        const {
          registrationPromise: RI
        } = await sR(II);
        RI && await RI
      }(sI);
      return (await gR(sI, RI)).token
    }

    function AR(II) {
      return nI.create("missing-app-config-values", {
        valueName: II
      })
    }
    const cR = "installations",
      zR = II => {
        const RI = II.getProvider("app").getImmediate(),
          sI = function(II) {
            if (!II || !II.options) throw AR("App Configuration");
            if (!II.name) throw AR("App Name");
            const RI = ["projectId", "apiKey", "appId"];
            for (const sI of RI)
              if (!II.options[sI]) throw AR(sI);
            return {
              appName: II.name,
              projectId: II.options.projectId,
              apiKey: II.options.apiKey,
              appId: II.options.appId
            }
          }(RI);
        return {
          app: RI,
          appConfig: sI,
          heartbeatServiceProvider: (0, WI.s)(RI, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      JR = II => {
        const RI = II.getProvider("app").getImmediate(),
          sI = (0, WI.s)(RI, cR).getImmediate();
        return {
          getId: () => async function(II) {
            const RI = II,
              {
                installationEntry: sI,
                registrationPromise: WI
              } = await sR(RI);
            return WI ? WI.catch(console.error) : gR(RI).catch(console.error), sI.fid
          }(sI),
          getToken: II => lR(sI, II)
        }
      };
    (0, WI.w)(new eI.e(cR, zR, "PUBLIC")), (0, WI.w)(new eI.e("installations-internal", JR, "PRIVATE")), (0, WI.P)(HI, pI), (0, WI.P)(HI, pI, "esm2017");
    const qR = "analytics",
      XR = "https://www.googletagmanager.com/gtag/js",
      wR = new QI.e("@firebase/analytics"),
      ER = {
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
      kR = new TI.g("analytics", "Analytics", ER);

    function bR(II) {
      if (!II.startsWith(XR)) {
        const RI = kR.create("invalid-gtag-resource", {
          gtagURL: II
        });
        return wR.warn(RI.message), ""
      }
      return II
    }

    function xR(II) {
      return Promise.all(II.map((II => II.catch((II => II)))))
    }

    function SR(II, RI) {
      const sI = function(II, RI) {
          let sI;
          return window.trustedTypes && (sI = window.trustedTypes.createPolicy(II, RI)), sI
        }("firebase-js-sdk-policy", {
          createScriptURL: bR
        }),
        WI = document.createElement("script"),
        QI = `${XR}?l=${II}&id=${RI}`;
      WI.src = sI ? null === sI || void 0 === sI ? void 0 : sI.createScriptURL(QI) : QI, WI.async = !0, document.head.appendChild(WI)
    }

    function HR(II, RI, sI, WI) {
      return async function(QI) {
        try {
          for (var TI = arguments.length, eI = new Array(TI > 1 ? TI - 1 : 0), gI = 1; gI < TI; gI++) eI[gI - 1] = arguments[gI];
          if ("event" === QI) {
            const [WI, QI] = eI;
            await async function(II, RI, sI, WI, QI) {
              try {
                let TI = [];
                if (QI && QI.send_to) {
                  let II = QI.send_to;
                  Array.isArray(II) || (II = [II]);
                  const WI = await xR(sI);
                  for (const sI of II) {
                    const II = WI.find((II => II.measurementId === sI)),
                      QI = II && RI[II.appId];
                    if (!QI) {
                      TI = [];
                      break
                    }
                    TI.push(QI)
                  }
                }
                0 === TI.length && (TI = Object.values(RI)), await Promise.all(TI), II("event", WI, QI || {})
              } catch (TI) {
                wR.error(TI)
              }
            }(II, RI, sI, WI, QI)
          } else if ("config" === QI) {
            const [QI, TI] = eI;
            await async function(II, RI, sI, WI, QI, TI) {
              const eI = WI[QI];
              try {
                if (eI) await RI[eI];
                else {
                  const II = (await xR(sI)).find((II => II.measurementId === QI));
                  II && await RI[II.appId]
                }
              } catch (gI) {
                wR.error(gI)
              }
              II("config", QI, TI)
            }(II, RI, sI, WI, QI, TI)
          } else if ("consent" === QI) {
            const [RI] = eI;
            II("consent", "update", RI)
          } else if ("get" === QI) {
            const [RI, sI, WI] = eI;
            II("get", RI, sI, WI)
          } else if ("set" === QI) {
            const [RI] = eI;
            II("set", RI)
          } else II(QI, ...eI)
        } catch (MI) {
          wR.error(MI)
        }
      }
    }
    const pR = new class {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = II, this.intervalMillis = RI
      }
      getThrottleMetadata(II) {
        return this.throttleMetadata[II]
      }
      setThrottleMetadata(II, RI) {
        this.throttleMetadata[II] = RI
      }
      deleteThrottleMetadata(II) {
        delete this.throttleMetadata[II]
      }
    };

    function vR(II) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": II
      })
    }
    async function KR(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pR,
        sI = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: WI,
        apiKey: QI,
        measurementId: TI
      } = II.options;
      if (!WI) throw kR.create("no-app-id");
      if (!QI) {
        if (TI) return {
          measurementId: TI,
          appId: WI
        };
        throw kR.create("no-api-key")
      }
      const eI = RI.getThrottleMetadata(WI) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        gI = new dR;
      return setTimeout((async () => {
        gI.abort()
      }), void 0 !== sI ? sI : 6e4), rR({
        appId: WI,
        apiKey: QI,
        measurementId: TI
      }, eI, gI, RI)
    }
    async function rR(II, RI, sI) {
      let {
        throttleEndTimeMillis: WI,
        backoffCount: QI
      } = RI, eI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pR;
      var gI;
      const {
        appId: MI,
        measurementId: OI
      } = II;
      try {
        await
        function(II, RI) {
          return new Promise(((sI, WI) => {
            const QI = Math.max(RI - Date.now(), 0),
              TI = setTimeout(sI, QI);
            II.addEventListener((() => {
              clearTimeout(TI), WI(kR.create("fetch-throttle", {
                throttleEndTimeMillis: RI
              }))
            }))
          }))
        }(sI, WI)
      } catch (lI) {
        if (OI) return wR.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${OI} provided in the "measurementId" field in the local Firebase config. [${null===lI||void 0===lI?void 0:lI.message}]`), {
          appId: MI,
          measurementId: OI
        };
        throw lI
      }
      try {
        const RI = await async function(II) {
          var RI;
          const {
            appId: sI,
            apiKey: WI
          } = II, QI = {
            method: "GET",
            headers: vR(WI)
          }, TI = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", sI), eI = await fetch(TI, QI);
          if (200 !== eI.status && 304 !== eI.status) {
            let II = "";
            try {
              const sI = await eI.json();
              (null === (RI = sI.error) || void 0 === RI ? void 0 : RI.message) && (II = sI.error.message)
            } catch (gI) {}
            throw kR.create("config-fetch-failed", {
              httpStatus: eI.status,
              responseMessage: II
            })
          }
          return eI.json()
        }(II);
        return eI.deleteThrottleMetadata(MI), RI
      } catch (lI) {
        const RI = lI;
        if (! function(II) {
            if (!(II instanceof TI.j) || !II.customData) return !1;
            const RI = Number(II.customData.httpStatus);
            return 429 === RI || 500 === RI || 503 === RI || 504 === RI
          }(RI)) {
          if (eI.deleteThrottleMetadata(MI), OI) return wR.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${OI} provided in the "measurementId" field in the local Firebase config. [${null===RI||void 0===RI?void 0:RI.message}]`), {
            appId: MI,
            measurementId: OI
          };
          throw lI
        }
        const WI = 503 === Number(null === (gI = null === RI || void 0 === RI ? void 0 : RI.customData) || void 0 === gI ? void 0 : gI.httpStatus) ? (0, TI.r)(QI, eI.intervalMillis, 30) : (0, TI.r)(QI, eI.intervalMillis),
          AI = {
            throttleEndTimeMillis: Date.now() + WI,
            backoffCount: QI + 1
          };
        return eI.setThrottleMetadata(MI, AI), wR.debug(`Calling attemptFetch again in ${WI} millis`), rR(II, AI, sI, eI)
      }
    }
    class dR {
      constructor() {
        this.listeners = []
      }
      addEventListener(II) {
        this.listeners.push(II)
      }
      abort() {
        this.listeners.forEach((II => II()))
      }
    }
    let jR, nR;

    function ZR(II) {
      nR = II
    }

    function LR(II) {
      jR = II
    }
    async function CR(II, RI, sI, WI, QI, eI, gI) {
      var MI;
      const OI = KR(II);
      OI.then((RI => {
        sI[RI.measurementId] = RI.appId, II.options.measurementId && RI.measurementId !== II.options.measurementId && wR.warn(`The measurement ID in the local Firebase config (${II.options.measurementId}) does not match the measurement ID fetched from the server (${RI.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((II => wR.error(II))), RI.push(OI);
      const lI = async function() {
        if (!(0, TI.db)()) return wR.warn(kR.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, TI.mb)()
        } catch (II) {
          return wR.warn(kR.create("indexeddb-unavailable", {
            errorInfo: null === II || void 0 === II ? void 0 : II.toString()
          }).message), !1
        }
        return !0
      }().then((II => II ? WI.getId() : void 0)), [AI, cI] = await Promise.all([OI, lI]);
      (function(II) {
        const RI = window.document.getElementsByTagName("script");
        for (const sI of Object.values(RI))
          if (sI.src && sI.src.includes(XR) && sI.src.includes(II)) return sI;
        return null
      })(eI) || SR(eI, AI.measurementId), nR && (QI("consent", "default", nR), ZR(void 0)), QI("js", new Date);
      const zI = null !== (MI = null === gI || void 0 === gI ? void 0 : gI.config) && void 0 !== MI ? MI : {};
      return zI.origin = "firebase", zI.update = !0, null != cI && (zI.firebase_id = cI), QI("config", AI.measurementId, zI), jR && (QI("set", jR), LR(void 0)), AI.measurementId
    }
    class FR {
      constructor(II) {
        this.app = II
      }
      _delete() {
        return delete iR[this.app.options.appId], Promise.resolve()
      }
    }
    let iR = {},
      mR = [];
    const VR = {};
    let DR, BR, tR = "dataLayer",
      fR = "gtag",
      YR = !1;

    function UR(II) {
      if (YR) throw kR.create("already-initialized");
      II.dataLayerName && (tR = II.dataLayerName), II.gtagName && (fR = II.gtagName)
    }

    function GR(II, RI, sI) {
      ! function() {
        const II = [];
        if ((0, TI.V)() && II.push("This is a browser extension environment."), (0, TI.m)() || II.push("Cookies are not available."), II.length > 0) {
          const RI = II.map(((II, RI) => `(${RI+1}) ${II}`)).join(" "),
            sI = kR.create("invalid-analytics-context", {
              errorInfo: RI
            });
          wR.warn(sI.message)
        }
      }();
      const WI = II.options.appId;
      if (!WI) throw kR.create("no-app-id");
      if (!II.options.apiKey) {
        if (!II.options.measurementId) throw kR.create("no-api-key");
        wR.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${II.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != iR[WI]) throw kR.create("already-exists", {
        id: WI
      });
      if (!YR) {
        ! function(II) {
          let RI = [];
          Array.isArray(window[II]) ? RI = window[II] : window[II] = RI
        }(tR);
        const {
          wrappedGtag: II,
          gtagCore: RI
        } = function(II, RI, sI, WI, QI) {
          let TI = function() {
            for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
            window[WI].push(arguments)
          };
          return window[QI] && "function" === typeof window[QI] && (TI = window[QI]), window[QI] = HR(TI, II, RI, sI), {
            gtagCore: TI,
            wrappedGtag: window[QI]
          }
        }(iR, mR, VR, tR, fR);
        BR = II, DR = RI, YR = !0
      }
      iR[WI] = CR(II, mR, VR, RI, DR, tR, sI);
      return new FR(II)
    }

    function uR() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, WI.J)();
      II = (0, TI.O)(II);
      const RI = (0, WI.s)(II, qR);
      return RI.isInitialized() ? RI.getImmediate() : NR(II)
    }

    function NR(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const sI = (0, WI.s)(II, qR);
      if (sI.isInitialized()) {
        const II = sI.getImmediate();
        if ((0, TI.y)(RI, sI.getOptions())) return II;
        throw kR.create("already-initialized")
      }
      return sI.initialize({
        options: RI
      })
    }
    async function aR() {
      if ((0, TI.V)()) return !1;
      if (!(0, TI.m)()) return !1;
      if (!(0, TI.db)()) return !1;
      try {
        return await (0, TI.mb)()
      } catch (II) {
        return !1
      }
    }

    function oR(II, RI, sI) {
      II = (0, TI.O)(II), async function(II, RI, sI, WI) {
        if (WI && WI.global) return II("set", {
          screen_name: sI
        }), Promise.resolve();
        II("config", await RI, {
          update: !0,
          screen_name: sI
        })
      }(BR, iR[II.app.options.appId], RI, sI).catch((II => wR.error(II)))
    }
    async function PR(II) {
      return II = (0, TI.O)(II), async function(II, RI) {
        const sI = await RI;
        return new Promise(((RI, WI) => {
          II("get", sI, "client_id", (II => {
            II || WI(kR.create("no-client-id")), RI(II)
          }))
        }))
      }(BR, iR[II.app.options.appId])
    }

    function yR(II, RI, sI) {
      II = (0, TI.O)(II), async function(II, RI, sI, WI) {
        if (WI && WI.global) return II("set", {
          user_id: sI
        }), Promise.resolve();
        II("config", await RI, {
          update: !0,
          user_id: sI
        })
      }(BR, iR[II.app.options.appId], RI, sI).catch((II => wR.error(II)))
    }

    function hR(II, RI, sI) {
      II = (0, TI.O)(II), async function(II, RI, sI, WI) {
        if (WI && WI.global) {
          const RI = {};
          for (const II of Object.keys(sI)) RI[`user_properties.${II}`] = sI[II];
          return II("set", RI), Promise.resolve()
        }
        II("config", await RI, {
          update: !0,
          user_properties: sI
        })
      }(BR, iR[II.app.options.appId], RI, sI).catch((II => wR.error(II)))
    }

    function Is(II, RI) {
      II = (0, TI.O)(II), async function(II, RI) {
        const sI = await II;
        window[`ga-disable-${sI}`] = !RI
      }(iR[II.app.options.appId], RI).catch((II => wR.error(II)))
    }

    function Rs(II) {
      BR ? BR("set", II) : LR(II)
    }

    function ss(II, RI, sI, WI) {
      II = (0, TI.O)(II), async function(II, RI, sI, WI, QI) {
        if (QI && QI.global) II("event", sI, WI);
        else {
          const QI = await RI;
          II("event", sI, Object.assign(Object.assign({}, WI), {
            send_to: QI
          }))
        }
      }(BR, iR[II.app.options.appId], RI, sI, WI).catch((II => wR.error(II)))
    }

    function Ws(II) {
      BR ? BR("consent", "update", II) : ZR(II)
    }
    const Qs = "@firebase/analytics",
      Ts = "0.10.0";
    (0, WI.w)(new eI.e(qR, ((II, RI) => {
      let {
        options: sI
      } = RI;
      return GR(II.getProvider("app").getImmediate(), II.getProvider("installations-internal").getImmediate(), sI)
    }), "PUBLIC")), (0, WI.w)(new eI.e("analytics-internal", (function(II) {
      try {
        const RI = II.getProvider(qR).getImmediate();
        return {
          logEvent: (II, sI, WI) => ss(RI, II, sI, WI)
        }
      } catch (RI) {
        throw kR.create("interop-component-reg-failed", {
          reason: RI
        })
      }
    }), "PRIVATE")), (0, WI.P)(Qs, Ts), (0, WI.P)(Qs, Ts, "esm2017")
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);