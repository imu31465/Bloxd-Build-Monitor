/*! For license information please see rsoc6a.305.fee18ffc.chunk.js.LICENSE.txt */
export const id = 305;
export const ids = [305];
export const modules = {
  42504: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      getAnalytics: () => HR,
      getGoogleAnalyticsClientId: () => ER,
      initializeAnalytics: () => sR,
      isSupported: () => OR,
      logEvent: () => CC,
      setAnalyticsCollectionEnabled: () => XC,
      setConsent: () => fC,
      setCurrentScreen: () => gR,
      setDefaultEventParameters: () => RC,
      setUserId: () => tR,
      setUserProperties: () => rR,
      settings: () => IR
    });
    var fX = CX(42486),
      aX = CX(42502),
      nX = CX(42497),
      AX = CX(42491);
    let oX, iX;
    const LX = new WeakMap,
      cX = new WeakMap,
      dX = new WeakMap,
      hX = new WeakMap,
      PX = new WeakMap;
    let GX = {
      get(XX, RX, CX) {
        if (XX instanceof IDBTransaction) {
          if ("done" === RX) return cX.get(XX);
          if ("objectStoreNames" === RX) return XX.objectStoreNames || dX.get(XX);
          if ("store" === RX) return CX.objectStoreNames[1] ? void 0 : CX.objectStore(CX.objectStoreNames[0])
        }
        return bX(XX[RX])
      },
      set: (XX, RX, CX) => (XX[RX] = CX, !0),
      has: (XX, RX) => XX instanceof IDBTransaction && ("done" === RX || "store" === RX) || RX in XX
    };

    function NX(XX) {
      return XX !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (iX || (iX = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(XX) ? function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return XX.apply(QX(this), CX), bX(LX.get(this))
      } : function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return bX(XX.apply(QX(this), CX))
      } : function(RX) {
        for (var CX = arguments.length, fX = new Array(CX > 1 ? CX - 1 : 0), aX = 1; aX < CX; aX++) fX[aX - 1] = arguments[aX];
        const nX = XX.call(QX(this), RX, ...fX);
        return dX.set(nX, RX.sort ? RX.sort() : [RX]), bX(nX)
      }
    }

    function eX(XX) {
      return "function" === typeof XX ? NX(XX) : (XX instanceof IDBTransaction && function(XX) {
        if (cX.has(XX)) return;
        const RX = new Promise(((RX, CX) => {
          const fX = () => {
              XX.removeEventListener("complete", aX), XX.removeEventListener("error", nX), XX.removeEventListener("abort", nX)
            },
            aX = () => {
              RX(), fX()
            },
            nX = () => {
              CX(XX.error || new DOMException("AbortError", "AbortError")), fX()
            };
          XX.addEventListener("complete", aX), XX.addEventListener("error", nX), XX.addEventListener("abort", nX)
        }));
        cX.set(XX, RX)
      }(XX), RX = XX, (oX || (oX = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((XX => RX instanceof XX)) ? new Proxy(XX, GX) : XX);
      var RX
    }

    function bX(XX) {
      if (XX instanceof IDBRequest) return function(XX) {
        const RX = new Promise(((RX, CX) => {
          const fX = () => {
              XX.removeEventListener("success", aX), XX.removeEventListener("error", nX)
            },
            aX = () => {
              RX(bX(XX.result)), fX()
            },
            nX = () => {
              CX(XX.error), fX()
            };
          XX.addEventListener("success", aX), XX.addEventListener("error", nX)
        }));
        return RX.then((RX => {
          RX instanceof IDBCursor && LX.set(RX, XX)
        })).catch((() => {})), PX.set(RX, XX), RX
      }(XX);
      if (hX.has(XX)) return hX.get(XX);
      const RX = eX(XX);
      return RX !== XX && (hX.set(XX, RX), PX.set(RX, XX)), RX
    }
    const QX = XX => PX.get(XX);
    const TX = ["get", "getKey", "getAll", "getAllKeys", "count"],
      uX = ["put", "add", "delete", "clear"],
      jX = new Map;

    function SX(XX, RX) {
      if (!(XX instanceof IDBDatabase) || RX in XX || "string" !== typeof RX) return;
      if (jX.get(RX)) return jX.get(RX);
      const CX = RX.replace(/FromIndex$/, ""),
        fX = RX !== CX,
        aX = uX.includes(CX);
      if (!(CX in (fX ? IDBIndex : IDBObjectStore).prototype) || !aX && !TX.includes(CX)) return;
      const nX = async function(XX) {
        const RX = this.transaction(XX, aX ? "readwrite" : "readonly");
        let nX = RX.store;
        for (var AX = arguments.length, oX = new Array(AX > 1 ? AX - 1 : 0), iX = 1; iX < AX; iX++) oX[iX - 1] = arguments[iX];
        return fX && (nX = nX.index(oX.shift())), (await Promise.all([nX[CX](...oX), aX && RX.done]))[0]
      };
      return jX.set(RX, nX), nX
    }
    GX = (XX => ({
      ...XX,
      get: (RX, CX, fX) => SX(RX, CX) || XX.get(RX, CX, fX),
      has: (RX, CX) => !!SX(RX, CX) || XX.has(RX, CX)
    }))(GX);
    const zX = "@firebase/installations",
      WX = "0.6.4",
      ZX = 1e4,
      JX = `w:${WX}`,
      pX = "FIS_v2",
      BX = 36e5,
      VX = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      MX = new nX.g("installations", "Installations", VX);

    function UX(XX) {
      return XX instanceof nX.i && XX.code.includes("request-failed")
    }

    function FX(XX) {
      let {
        projectId: RX
      } = XX;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${RX}/installations`
    }

    function xX(XX) {
      return {
        token: XX.token,
        requestStatus: 2,
        expiresIn: (RX = XX.expiresIn, Number(RX.replace("s", "000"))),
        creationTime: Date.now()
      };
      var RX
    }
    async function yX(XX, RX) {
      const CX = (await RX.json()).error;
      return MX.create("request-failed", {
        requestName: XX,
        serverCode: CX.code,
        serverMessage: CX.message,
        serverStatus: CX.status
      })
    }

    function kX(XX) {
      let {
        apiKey: RX
      } = XX;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": RX
      })
    }

    function mX(XX, RX) {
      let {
        refreshToken: CX
      } = RX;
      const fX = kX(XX);
      return fX.append("Authorization", function(XX) {
        return `${pX} ${XX}`
      }(CX)), fX
    }
    async function vX(XX) {
      const RX = await XX();
      return RX.status >= 500 && RX.status < 600 ? XX() : RX
    }

    function KX(XX) {
      return new Promise((RX => {
        setTimeout(RX, XX)
      }))
    }
    const qX = /^[cdef][\w-]{21}$/;

    function lX() {
      try {
        const XX = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(XX), XX[0] = 112 + XX[0] % 16;
        const RX = function(XX) {
          const RX = (CX = XX, btoa(String.fromCharCode(...CX)).replace(/\+/g, "-").replace(/\//g, "_"));
          var CX;
          return RX.substr(0, 22)
        }(XX);
        return qX.test(RX) ? RX : ""
      } catch (XX) {
        return ""
      }
    }

    function YX(XX) {
      return `${XX.appName}!${XX.appId}`
    }
    const DX = new Map;

    function IX(XX, RX) {
      const CX = YX(XX);
      wX(CX, RX),
        function(XX, RX) {
          const CX = sX();
          CX && CX.postMessage({
            key: XX,
            fid: RX
          });
          OX()
        }(CX, RX)
    }

    function wX(XX, RX) {
      const CX = DX.get(XX);
      if (CX)
        for (const fX of CX) fX(RX)
    }
    let HX = null;

    function sX() {
      return !HX && "BroadcastChannel" in self && (HX = new BroadcastChannel("[Firebase] FID Change"), HX.onmessage = XX => {
        wX(XX.data.key, XX.data.fid)
      }), HX
    }

    function OX() {
      0 === DX.size && HX && (HX.close(), HX = null)
    }
    const gX = "firebase-installations-store";
    let EX = null;

    function tX() {
      return EX || (EX = function(XX, RX) {
        let {
          blocked: CX,
          upgrade: fX,
          blocking: aX,
          terminated: nX
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const AX = indexedDB.open(XX, RX),
          oX = bX(AX);
        return fX && AX.addEventListener("upgradeneeded", (XX => {
          fX(bX(AX.result), XX.oldVersion, XX.newVersion, bX(AX.transaction))
        })), CX && AX.addEventListener("blocked", (() => CX())), oX.then((XX => {
          nX && XX.addEventListener("close", (() => nX())), aX && XX.addEventListener("versionchange", (() => aX()))
        })).catch((() => {})), oX
      }("firebase-installations-database", 1, {
        upgrade: (XX, RX) => {
          if (0 === RX) XX.createObjectStore(gX)
        }
      })), EX
    }
    async function rX(XX, RX) {
      const CX = YX(XX),
        fX = (await tX()).transaction(gX, "readwrite"),
        aX = fX.objectStore(gX),
        nX = await aX.get(CX);
      return await aX.put(RX, CX), await fX.done, nX && nX.fid === RX.fid || IX(XX, RX.fid), RX
    }
    async function XR(XX) {
      const RX = YX(XX),
        CX = (await tX()).transaction(gX, "readwrite");
      await CX.objectStore(gX).delete(RX), await CX.done
    }
    async function RR(XX, RX) {
      const CX = YX(XX),
        fX = (await tX()).transaction(gX, "readwrite"),
        aX = fX.objectStore(gX),
        nX = await aX.get(CX),
        AX = RX(nX);
      return void 0 === AX ? await aX.delete(CX) : await aX.put(AX, CX), await fX.done, !AX || nX && nX.fid === AX.fid || IX(XX, AX.fid), AX
    }
    async function CR(XX) {
      let RX;
      const CX = await RR(XX.appConfig, (CX => {
        const fX = function(XX) {
            const RX = XX || {
              fid: lX(),
              registrationStatus: 0
            };
            return nR(RX)
          }(CX),
          aX = function(XX, RX) {
            if (0 === RX.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: RX,
                  registrationPromise: Promise.reject(MX.create("app-offline"))
                }
              }
              const CX = {
                  fid: RX.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                fX = async function(XX, RX) {
                  try {
                    const CX = await async function(XX, RX) {
                      let {
                        appConfig: CX,
                        heartbeatServiceProvider: fX
                      } = XX, {
                        fid: aX
                      } = RX;
                      const nX = FX(CX),
                        AX = kX(CX),
                        oX = fX.getImmediate({
                          optional: !0
                        });
                      if (oX) {
                        const XX = await oX.getHeartbeatsHeader();
                        XX && AX.append("x-firebase-client", XX)
                      }
                      const iX = {
                          fid: aX,
                          authVersion: pX,
                          appId: CX.appId,
                          sdkVersion: JX
                        },
                        LX = {
                          method: "POST",
                          headers: AX,
                          body: JSON.stringify(iX)
                        },
                        cX = await vX((() => fetch(nX, LX)));
                      if (cX.ok) {
                        const XX = await cX.json();
                        return {
                          fid: XX.fid || aX,
                          registrationStatus: 2,
                          refreshToken: XX.refreshToken,
                          authToken: xX(XX.authToken)
                        }
                      }
                      throw await yX("Create Installation", cX)
                    }(XX, RX);
                    return rX(XX.appConfig, CX)
                  } catch (CX) {
                    throw UX(CX) && 409 === CX.customData.serverCode ? await XR(XX.appConfig) : await rX(XX.appConfig, {
                      fid: RX.fid,
                      registrationStatus: 0
                    }), CX
                  }
                }(XX, CX);
              return {
                installationEntry: CX,
                registrationPromise: fX
              }
            }
            return 1 === RX.registrationStatus ? {
              installationEntry: RX,
              registrationPromise: fR(XX)
            } : {
              installationEntry: RX
            }
          }(XX, fX);
        return RX = aX.registrationPromise, aX.installationEntry
      }));
      return "" === CX.fid ? {
        installationEntry: await RX
      } : {
        installationEntry: CX,
        registrationPromise: RX
      }
    }
    async function fR(XX) {
      let RX = await aR(XX.appConfig);
      for (; 1 === RX.registrationStatus;) await KX(100), RX = await aR(XX.appConfig);
      if (0 === RX.registrationStatus) {
        const {
          installationEntry: RX,
          registrationPromise: CX
        } = await CR(XX);
        return CX || RX
      }
      return RX
    }

    function aR(XX) {
      return RR(XX, (XX => {
        if (!XX) throw MX.create("installation-not-found");
        return nR(XX)
      }))
    }

    function nR(XX) {
      return 1 === (RX = XX).registrationStatus && RX.registrationTime + ZX < Date.now() ? {
        fid: XX.fid,
        registrationStatus: 0
      } : XX;
      var RX
    }
    async function AR(XX, RX) {
      let {
        appConfig: CX,
        heartbeatServiceProvider: fX
      } = XX;
      const aX = function(XX, RX) {
          let {
            fid: CX
          } = RX;
          return `${FX(XX)}/${CX}/authTokens:generate`
        }(CX, RX),
        nX = mX(CX, RX),
        AX = fX.getImmediate({
          optional: !0
        });
      if (AX) {
        const XX = await AX.getHeartbeatsHeader();
        XX && nX.append("x-firebase-client", XX)
      }
      const oX = {
          installation: {
            sdkVersion: JX,
            appId: CX.appId
          }
        },
        iX = {
          method: "POST",
          headers: nX,
          body: JSON.stringify(oX)
        },
        LX = await vX((() => fetch(aX, iX)));
      if (LX.ok) {
        return xX(await LX.json())
      }
      throw await yX("Generate Auth Token", LX)
    }
    async function oR(XX) {
      let RX, CX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const fX = await RR(XX.appConfig, (fX => {
        if (!LR(fX)) throw MX.create("not-registered");
        const aX = fX.authToken;
        if (!CX && function(XX) {
            return 2 === XX.requestStatus && ! function(XX) {
              const RX = Date.now();
              return RX < XX.creationTime || XX.creationTime + XX.expiresIn < RX + BX
            }(XX)
          }(aX)) return fX;
        if (1 === aX.requestStatus) return RX = async function(XX, RX) {
          let CX = await iR(XX.appConfig);
          for (; 1 === CX.authToken.requestStatus;) await KX(100), CX = await iR(XX.appConfig);
          const fX = CX.authToken;
          return 0 === fX.requestStatus ? oR(XX, RX) : fX
        }(XX, CX), fX;
        {
          if (!navigator.onLine) throw MX.create("app-offline");
          const CX = function(XX) {
            const RX = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, XX), {
              authToken: RX
            })
          }(fX);
          return RX = async function(XX, RX) {
            try {
              const CX = await AR(XX, RX),
                fX = Object.assign(Object.assign({}, RX), {
                  authToken: CX
                });
              return await rX(XX.appConfig, fX), CX
            } catch (CX) {
              if (!UX(CX) || 401 !== CX.customData.serverCode && 404 !== CX.customData.serverCode) {
                const CX = Object.assign(Object.assign({}, RX), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await rX(XX.appConfig, CX)
              } else await XR(XX.appConfig);
              throw CX
            }
          }(XX, CX), CX
        }
      }));
      return RX ? await RX : fX.authToken
    }

    function iR(XX) {
      return RR(XX, (XX => {
        if (!LR(XX)) throw MX.create("not-registered");
        const RX = XX.authToken;
        return 1 === (CX = RX).requestStatus && CX.requestTime + ZX < Date.now() ? Object.assign(Object.assign({}, XX), {
          authToken: {
            requestStatus: 0
          }
        }) : XX;
        var CX
      }))
    }

    function LR(XX) {
      return void 0 !== XX && 2 === XX.registrationStatus
    }
    async function cR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const CX = XX;
      await async function(XX) {
        const {
          registrationPromise: RX
        } = await CR(XX);
        RX && await RX
      }(CX);
      return (await oR(CX, RX)).token
    }

    function dR(XX) {
      return MX.create("missing-app-config-values", {
        valueName: XX
      })
    }
    const hR = "installations",
      PR = XX => {
        const RX = XX.getProvider("app").getImmediate(),
          CX = function(XX) {
            if (!XX || !XX.options) throw dR("App Configuration");
            if (!XX.name) throw dR("App Name");
            const RX = ["projectId", "apiKey", "appId"];
            for (const CX of RX)
              if (!XX.options[CX]) throw dR(CX);
            return {
              appName: XX.name,
              projectId: XX.options.projectId,
              apiKey: XX.options.apiKey,
              appId: XX.options.appId
            }
          }(RX);
        return {
          app: RX,
          appConfig: CX,
          heartbeatServiceProvider: (0, fX.x)(RX, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      GR = XX => {
        const RX = XX.getProvider("app").getImmediate(),
          CX = (0, fX.x)(RX, hR).getImmediate();
        return {
          getId: () => async function(XX) {
            const RX = XX,
              {
                installationEntry: CX,
                registrationPromise: fX
              } = await CR(RX);
            return fX ? fX.catch(console.error) : oR(RX).catch(console.error), CX.fid
          }(CX),
          getToken: XX => cR(CX, XX)
        }
      };
    (0, fX.z)(new AX.h(hR, PR, "PUBLIC")), (0, fX.z)(new AX.h("installations-internal", GR, "PRIVATE")), (0, fX.X)(zX, WX), (0, fX.X)(zX, WX, "esm2017");
    const NR = "analytics",
      eR = "https://www.googletagmanager.com/gtag/js",
      bR = new aX.g("@firebase/analytics"),
      QR = {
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
      TR = new nX.g("analytics", "Analytics", QR);

    function uR(XX) {
      if (!XX.startsWith(eR)) {
        const RX = TR.create("invalid-gtag-resource", {
          gtagURL: XX
        });
        return bR.warn(RX.message), ""
      }
      return XX
    }

    function jR(XX) {
      return Promise.all(XX.map((XX => XX.catch((XX => XX)))))
    }

    function SR(XX, RX) {
      const CX = function(XX, RX) {
          let CX;
          return window.trustedTypes && (CX = window.trustedTypes.createPolicy(XX, RX)), CX
        }("firebase-js-sdk-policy", {
          createScriptURL: uR
        }),
        fX = document.createElement("script"),
        aX = `${eR}?l=${XX}&id=${RX}`;
      fX.src = CX ? null === CX || void 0 === CX ? void 0 : CX.createScriptURL(aX) : aX, fX.async = !0, document.head.appendChild(fX)
    }

    function zR(XX, RX, CX, fX) {
      return async function(aX) {
        try {
          for (var nX = arguments.length, AX = new Array(nX > 1 ? nX - 1 : 0), oX = 1; oX < nX; oX++) AX[oX - 1] = arguments[oX];
          if ("event" === aX) {
            const [fX, aX] = AX;
            await async function(XX, RX, CX, fX, aX) {
              try {
                let nX = [];
                if (aX && aX.send_to) {
                  let XX = aX.send_to;
                  Array.isArray(XX) || (XX = [XX]);
                  const fX = await jR(CX);
                  for (const CX of XX) {
                    const XX = fX.find((XX => XX.measurementId === CX)),
                      aX = XX && RX[XX.appId];
                    if (!aX) {
                      nX = [];
                      break
                    }
                    nX.push(aX)
                  }
                }
                0 === nX.length && (nX = Object.values(RX)), await Promise.all(nX), XX("event", fX, aX || {})
              } catch (nX) {
                bR.error(nX)
              }
            }(XX, RX, CX, fX, aX)
          } else if ("config" === aX) {
            const [aX, nX] = AX;
            await async function(XX, RX, CX, fX, aX, nX) {
              const AX = fX[aX];
              try {
                if (AX) await RX[AX];
                else {
                  const XX = (await jR(CX)).find((XX => XX.measurementId === aX));
                  XX && await RX[XX.appId]
                }
              } catch (oX) {
                bR.error(oX)
              }
              XX("config", aX, nX)
            }(XX, RX, CX, fX, aX, nX)
          } else if ("consent" === aX) {
            const [RX] = AX;
            XX("consent", "update", RX)
          } else if ("get" === aX) {
            const [RX, CX, fX] = AX;
            XX("get", RX, CX, fX)
          } else if ("set" === aX) {
            const [RX] = AX;
            XX("set", RX)
          } else XX(aX, ...AX)
        } catch (iX) {
          bR.error(iX)
        }
      }
    }
    const WR = new class {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = XX, this.intervalMillis = RX
      }
      getThrottleMetadata(XX) {
        return this.throttleMetadata[XX]
      }
      setThrottleMetadata(XX, RX) {
        this.throttleMetadata[XX] = RX
      }
      deleteThrottleMetadata(XX) {
        delete this.throttleMetadata[XX]
      }
    };

    function ZR(XX) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": XX
      })
    }
    async function JR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WR,
        CX = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: fX,
        apiKey: aX,
        measurementId: nX
      } = XX.options;
      if (!fX) throw TR.create("no-app-id");
      if (!aX) {
        if (nX) return {
          measurementId: nX,
          appId: fX
        };
        throw TR.create("no-api-key")
      }
      const AX = RX.getThrottleMetadata(fX) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        oX = new BR;
      return setTimeout((async () => {
        oX.abort()
      }), void 0 !== CX ? CX : 6e4), pR({
        appId: fX,
        apiKey: aX,
        measurementId: nX
      }, AX, oX, RX)
    }
    async function pR(XX, RX, CX) {
      let {
        throttleEndTimeMillis: fX,
        backoffCount: aX
      } = RX, AX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WR;
      var oX;
      const {
        appId: iX,
        measurementId: LX
      } = XX;
      try {
        await
        function(XX, RX) {
          return new Promise(((CX, fX) => {
            const aX = Math.max(RX - Date.now(), 0),
              nX = setTimeout(CX, aX);
            XX.addEventListener((() => {
              clearTimeout(nX), fX(TR.create("fetch-throttle", {
                throttleEndTimeMillis: RX
              }))
            }))
          }))
        }(CX, fX)
      } catch (cX) {
        if (LX) return bR.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${LX} provided in the "measurementId" field in the local Firebase config. [${null===cX||void 0===cX?void 0:cX.message}]`), {
          appId: iX,
          measurementId: LX
        };
        throw cX
      }
      try {
        const RX = await async function(XX) {
          var RX;
          const {
            appId: CX,
            apiKey: fX
          } = XX, aX = {
            method: "GET",
            headers: ZR(fX)
          }, nX = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", CX), AX = await fetch(nX, aX);
          if (200 !== AX.status && 304 !== AX.status) {
            let XX = "";
            try {
              const CX = await AX.json();
              (null === (RX = CX.error) || void 0 === RX ? void 0 : RX.message) && (XX = CX.error.message)
            } catch (oX) {}
            throw TR.create("config-fetch-failed", {
              httpStatus: AX.status,
              responseMessage: XX
            })
          }
          return AX.json()
        }(XX);
        return AX.deleteThrottleMetadata(iX), RX
      } catch (cX) {
        const RX = cX;
        if (! function(XX) {
            if (!(XX instanceof nX.i) || !XX.customData) return !1;
            const RX = Number(XX.customData.httpStatus);
            return 429 === RX || 500 === RX || 503 === RX || 504 === RX
          }(RX)) {
          if (AX.deleteThrottleMetadata(iX), LX) return bR.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${LX} provided in the "measurementId" field in the local Firebase config. [${null===RX||void 0===RX?void 0:RX.message}]`), {
            appId: iX,
            measurementId: LX
          };
          throw cX
        }
        const fX = 503 === Number(null === (oX = null === RX || void 0 === RX ? void 0 : RX.customData) || void 0 === oX ? void 0 : oX.httpStatus) ? (0, nX.v)(aX, AX.intervalMillis, 30) : (0, nX.v)(aX, AX.intervalMillis),
          dX = {
            throttleEndTimeMillis: Date.now() + fX,
            backoffCount: aX + 1
          };
        return AX.setThrottleMetadata(iX, dX), bR.debug(`Calling attemptFetch again in ${fX} millis`), pR(XX, dX, CX, AX)
      }
    }
    class BR {
      constructor() {
        this.listeners = []
      }
      addEventListener(XX) {
        this.listeners.push(XX)
      }
      abort() {
        this.listeners.forEach((XX => XX()))
      }
    }
    let VR, MR;

    function UR(XX) {
      MR = XX
    }

    function FR(XX) {
      VR = XX
    }
    async function xR(XX, RX, CX, fX, aX, AX, oX) {
      var iX;
      const LX = JR(XX);
      LX.then((RX => {
        CX[RX.measurementId] = RX.appId, XX.options.measurementId && RX.measurementId !== XX.options.measurementId && bR.warn(`The measurement ID in the local Firebase config (${XX.options.measurementId}) does not match the measurement ID fetched from the server (${RX.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((XX => bR.error(XX))), RX.push(LX);
      const cX = async function() {
        if (!(0, nX.db)()) return bR.warn(TR.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, nX.pb)()
        } catch (XX) {
          return bR.warn(TR.create("indexeddb-unavailable", {
            errorInfo: null === XX || void 0 === XX ? void 0 : XX.toString()
          }).message), !1
        }
        return !0
      }().then((XX => XX ? fX.getId() : void 0)), [dX, hX] = await Promise.all([LX, cX]);
      (function(XX) {
        const RX = window.document.getElementsByTagName("script");
        for (const CX of Object.values(RX))
          if (CX.src && CX.src.includes(eR) && CX.src.includes(XX)) return CX;
        return null
      })(AX) || SR(AX, dX.measurementId), MR && (aX("consent", "default", MR), UR(void 0)), aX("js", new Date);
      const PX = null !== (iX = null === oX || void 0 === oX ? void 0 : oX.config) && void 0 !== iX ? iX : {};
      return PX.origin = "firebase", PX.update = !0, null != hX && (PX.firebase_id = hX), aX("config", dX.measurementId, PX), VR && (aX("set", VR), FR(void 0)), dX.measurementId
    }
    class yR {
      constructor(XX) {
        this.app = XX
      }
      _delete() {
        return delete kR[this.app.options.appId], Promise.resolve()
      }
    }
    let kR = {},
      mR = [];
    const vR = {};
    let KR, qR, lR = "dataLayer",
      YR = "gtag",
      DR = !1;

    function IR(XX) {
      if (DR) throw TR.create("already-initialized");
      XX.dataLayerName && (lR = XX.dataLayerName), XX.gtagName && (YR = XX.gtagName)
    }

    function wR(XX, RX, CX) {
      ! function() {
        const XX = [];
        if ((0, nX.W)() && XX.push("This is a browser extension environment."), (0, nX.l)() || XX.push("Cookies are not available."), XX.length > 0) {
          const RX = XX.map(((XX, RX) => `(${RX+1}) ${XX}`)).join(" "),
            CX = TR.create("invalid-analytics-context", {
              errorInfo: RX
            });
          bR.warn(CX.message)
        }
      }();
      const fX = XX.options.appId;
      if (!fX) throw TR.create("no-app-id");
      if (!XX.options.apiKey) {
        if (!XX.options.measurementId) throw TR.create("no-api-key");
        bR.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${XX.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != kR[fX]) throw TR.create("already-exists", {
        id: fX
      });
      if (!DR) {
        ! function(XX) {
          let RX = [];
          Array.isArray(window[XX]) ? RX = window[XX] : window[XX] = RX
        }(lR);
        const {
          wrappedGtag: XX,
          gtagCore: RX
        } = function(XX, RX, CX, fX, aX) {
          let nX = function() {
            for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
            window[fX].push(arguments)
          };
          return window[aX] && "function" === typeof window[aX] && (nX = window[aX]), window[aX] = zR(nX, XX, RX, CX), {
            gtagCore: nX,
            wrappedGtag: window[aX]
          }
        }(kR, mR, vR, lR, YR);
        qR = XX, KR = RX, DR = !0
      }
      kR[fX] = xR(XX, mR, vR, RX, KR, lR, CX);
      return new yR(XX)
    }

    function HR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, fX.M)();
      XX = (0, nX.Q)(XX);
      const RX = (0, fX.x)(XX, NR);
      return RX.isInitialized() ? RX.getImmediate() : sR(XX)
    }

    function sR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const CX = (0, fX.x)(XX, NR);
      if (CX.isInitialized()) {
        const XX = CX.getImmediate();
        if ((0, nX.B)(RX, CX.getOptions())) return XX;
        throw TR.create("already-initialized")
      }
      return CX.initialize({
        options: RX
      })
    }
    async function OR() {
      if ((0, nX.W)()) return !1;
      if (!(0, nX.l)()) return !1;
      if (!(0, nX.db)()) return !1;
      try {
        return await (0, nX.pb)()
      } catch (XX) {
        return !1
      }
    }

    function gR(XX, RX, CX) {
      XX = (0, nX.Q)(XX), async function(XX, RX, CX, fX) {
        if (fX && fX.global) return XX("set", {
          screen_name: CX
        }), Promise.resolve();
        XX("config", await RX, {
          update: !0,
          screen_name: CX
        })
      }(qR, kR[XX.app.options.appId], RX, CX).catch((XX => bR.error(XX)))
    }
    async function ER(XX) {
      return XX = (0, nX.Q)(XX), async function(XX, RX) {
        const CX = await RX;
        return new Promise(((RX, fX) => {
          XX("get", CX, "client_id", (XX => {
            XX || fX(TR.create("no-client-id")), RX(XX)
          }))
        }))
      }(qR, kR[XX.app.options.appId])
    }

    function tR(XX, RX, CX) {
      XX = (0, nX.Q)(XX), async function(XX, RX, CX, fX) {
        if (fX && fX.global) return XX("set", {
          user_id: CX
        }), Promise.resolve();
        XX("config", await RX, {
          update: !0,
          user_id: CX
        })
      }(qR, kR[XX.app.options.appId], RX, CX).catch((XX => bR.error(XX)))
    }

    function rR(XX, RX, CX) {
      XX = (0, nX.Q)(XX), async function(XX, RX, CX, fX) {
        if (fX && fX.global) {
          const RX = {};
          for (const XX of Object.keys(CX)) RX[`user_properties.${XX}`] = CX[XX];
          return XX("set", RX), Promise.resolve()
        }
        XX("config", await RX, {
          update: !0,
          user_properties: CX
        })
      }(qR, kR[XX.app.options.appId], RX, CX).catch((XX => bR.error(XX)))
    }

    function XC(XX, RX) {
      XX = (0, nX.Q)(XX), async function(XX, RX) {
        const CX = await XX;
        window[`ga-disable-${CX}`] = !RX
      }(kR[XX.app.options.appId], RX).catch((XX => bR.error(XX)))
    }

    function RC(XX) {
      qR ? qR("set", XX) : FR(XX)
    }

    function CC(XX, RX, CX, fX) {
      XX = (0, nX.Q)(XX), async function(XX, RX, CX, fX, aX) {
        if (aX && aX.global) XX("event", CX, fX);
        else {
          const aX = await RX;
          XX("event", CX, Object.assign(Object.assign({}, fX), {
            send_to: aX
          }))
        }
      }(qR, kR[XX.app.options.appId], RX, CX, fX).catch((XX => bR.error(XX)))
    }

    function fC(XX) {
      qR ? qR("consent", "update", XX) : UR(XX)
    }
    const aC = "@firebase/analytics",
      nC = "0.10.0";
    (0, fX.z)(new AX.h(NR, ((XX, RX) => {
      let {
        options: CX
      } = RX;
      return wR(XX.getProvider("app").getImmediate(), XX.getProvider("installations-internal").getImmediate(), CX)
    }), "PUBLIC")), (0, fX.z)(new AX.h("analytics-internal", (function(XX) {
      try {
        const RX = XX.getProvider(NR).getImmediate();
        return {
          logEvent: (XX, CX, fX) => CC(RX, XX, CX, fX)
        }
      } catch (RX) {
        throw TR.create("interop-component-reg-failed", {
          reason: RX
        })
      }
    }), "PRIVATE")), (0, fX.X)(aC, nC), (0, fX.X)(aC, nC, "esm2017")
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);