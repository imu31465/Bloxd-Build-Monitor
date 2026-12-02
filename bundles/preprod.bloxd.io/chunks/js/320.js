/*! For license information please see e4gpbt.320.519d81f3.chunk.js.LICENSE.txt */
export const id = 320;
export const ids = [320];
export const modules = {
  43844: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      getAnalytics: () => RX,
      getGoogleAnalyticsClientId: () => xX,
      initializeAnalytics: () => MX,
      isSupported: () => AX,
      logEvent: () => PP,
      setAnalyticsCollectionEnabled: () => VP,
      setConsent: () => tP,
      setCurrentScreen: () => yX,
      setDefaultEventParameters: () => XP,
      setUserId: () => HX,
      setUserProperties: () => mX,
      settings: () => JX
    });
    var tV = PV(43821),
      pV = PV(43836),
      fV = PV(43829),
      IV = PV(43825);
    let SV, gV;
    const jV = new WeakMap,
      ZV = new WeakMap,
      cV = new WeakMap,
      bV = new WeakMap,
      kV = new WeakMap;
    let LV = {
      get(VV, XV, PV) {
        if (VV instanceof IDBTransaction) {
          if ("done" === XV) return ZV.get(VV);
          if ("objectStoreNames" === XV) return VV.objectStoreNames || cV.get(VV);
          if ("store" === XV) return PV.objectStoreNames[1] ? void 0 : PV.objectStore(PV.objectStoreNames[0])
        }
        return nV(VV[XV])
      },
      set: (VV, XV, PV) => (VV[XV] = PV, !0),
      has: (VV, XV) => VV instanceof IDBTransaction && ("done" === XV || "store" === XV) || XV in VV
    };

    function TV(VV) {
      return VV !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (gV || (gV = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(VV) ? function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        return VV.apply(eV(this), PV), nV(jV.get(this))
      } : function() {
        for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
        return nV(VV.apply(eV(this), PV))
      } : function(XV) {
        for (var PV = arguments.length, tV = new Array(PV > 1 ? PV - 1 : 0), pV = 1; pV < PV; pV++) tV[pV - 1] = arguments[pV];
        const fV = VV.call(eV(this), XV, ...tV);
        return cV.set(fV, XV.sort ? XV.sort() : [XV]), nV(fV)
      }
    }

    function wV(VV) {
      return "function" === typeof VV ? TV(VV) : (VV instanceof IDBTransaction && function(VV) {
        if (ZV.has(VV)) return;
        const XV = new Promise(((XV, PV) => {
          const tV = () => {
              VV.removeEventListener("complete", pV), VV.removeEventListener("error", fV), VV.removeEventListener("abort", fV)
            },
            pV = () => {
              XV(), tV()
            },
            fV = () => {
              PV(VV.error || new DOMException("AbortError", "AbortError")), tV()
            };
          VV.addEventListener("complete", pV), VV.addEventListener("error", fV), VV.addEventListener("abort", fV)
        }));
        ZV.set(VV, XV)
      }(VV), XV = VV, (SV || (SV = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((VV => XV instanceof VV)) ? new Proxy(VV, LV) : VV);
      var XV
    }

    function nV(VV) {
      if (VV instanceof IDBRequest) return function(VV) {
        const XV = new Promise(((XV, PV) => {
          const tV = () => {
              VV.removeEventListener("success", pV), VV.removeEventListener("error", fV)
            },
            pV = () => {
              XV(nV(VV.result)), tV()
            },
            fV = () => {
              PV(VV.error), tV()
            };
          VV.addEventListener("success", pV), VV.addEventListener("error", fV)
        }));
        return XV.then((XV => {
          XV instanceof IDBCursor && jV.set(XV, VV)
        })).catch((() => {})), kV.set(XV, VV), XV
      }(VV);
      if (bV.has(VV)) return bV.get(VV);
      const XV = wV(VV);
      return XV !== VV && (bV.set(VV, XV), kV.set(XV, VV)), XV
    }
    const eV = VV => kV.get(VV);
    const sV = ["get", "getKey", "getAll", "getAllKeys", "count"],
      YV = ["put", "add", "delete", "clear"],
      UV = new Map;

    function CV(VV, XV) {
      if (!(VV instanceof IDBDatabase) || XV in VV || "string" !== typeof XV) return;
      if (UV.get(XV)) return UV.get(XV);
      const PV = XV.replace(/FromIndex$/, ""),
        tV = XV !== PV,
        pV = YV.includes(PV);
      if (!(PV in (tV ? IDBIndex : IDBObjectStore).prototype) || !pV && !sV.includes(PV)) return;
      const fV = async function(VV) {
        const XV = this.transaction(VV, pV ? "readwrite" : "readonly");
        let fV = XV.store;
        for (var IV = arguments.length, SV = new Array(IV > 1 ? IV - 1 : 0), gV = 1; gV < IV; gV++) SV[gV - 1] = arguments[gV];
        return tV && (fV = fV.index(SV.shift())), (await Promise.all([fV[PV](...SV), pV && XV.done]))[0]
      };
      return UV.set(XV, fV), fV
    }
    LV = (VV => ({
      ...VV,
      get: (XV, PV, tV) => CV(XV, PV) || VV.get(XV, PV, tV),
      has: (XV, PV) => !!CV(XV, PV) || VV.has(XV, PV)
    }))(LV);
    const lV = "@firebase/installations",
      EV = "0.6.4",
      OV = 1e4,
      FV = `w:${EV}`,
      KV = "FIS_v2",
      rV = 36e5,
      WV = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      dV = new fV.i("installations", "Installations", WV);

    function aV(VV) {
      return VV instanceof fV.j && VV.code.includes("request-failed")
    }

    function iV(VV) {
      let {
        projectId: XV
      } = VV;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${XV}/installations`
    }

    function zV(VV) {
      return {
        token: VV.token,
        requestStatus: 2,
        expiresIn: (XV = VV.expiresIn, Number(XV.replace("s", "000"))),
        creationTime: Date.now()
      };
      var XV
    }
    async function uV(VV, XV) {
      const PV = (await XV.json()).error;
      return dV.create("request-failed", {
        requestName: VV,
        serverCode: PV.code,
        serverMessage: PV.message,
        serverStatus: PV.status
      })
    }

    function vV(VV) {
      let {
        apiKey: XV
      } = VV;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": XV
      })
    }

    function DV(VV, XV) {
      let {
        refreshToken: PV
      } = XV;
      const tV = vV(VV);
      return tV.append("Authorization", function(VV) {
        return `${KV} ${VV}`
      }(PV)), tV
    }
    async function BV(VV) {
      const XV = await VV();
      return XV.status >= 500 && XV.status < 600 ? VV() : XV
    }

    function QV(VV) {
      return new Promise((XV => {
        setTimeout(XV, VV)
      }))
    }
    const oV = /^[cdef][\w-]{21}$/;

    function hV() {
      try {
        const VV = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(VV), VV[0] = 112 + VV[0] % 16;
        const XV = function(VV) {
          const XV = (PV = VV, btoa(String.fromCharCode(...PV)).replace(/\+/g, "-").replace(/\//g, "_"));
          var PV;
          return XV.substr(0, 22)
        }(VV);
        return oV.test(XV) ? XV : ""
      } catch (VV) {
        return ""
      }
    }

    function qV(VV) {
      return `${VV.appName}!${VV.appId}`
    }
    const GV = new Map;

    function JV(VV, XV) {
      const PV = qV(VV);
      NV(PV, XV),
        function(VV, XV) {
          const PV = MV();
          PV && PV.postMessage({
            key: VV,
            fid: XV
          });
          AV()
        }(PV, XV)
    }

    function NV(VV, XV) {
      const PV = GV.get(VV);
      if (PV)
        for (const tV of PV) tV(XV)
    }
    let RV = null;

    function MV() {
      return !RV && "BroadcastChannel" in self && (RV = new BroadcastChannel("[Firebase] FID Change"), RV.onmessage = VV => {
        NV(VV.data.key, VV.data.fid)
      }), RV
    }

    function AV() {
      0 === GV.size && RV && (RV.close(), RV = null)
    }
    const yV = "firebase-installations-store";
    let xV = null;

    function HV() {
      return xV || (xV = function(VV, XV) {
        let {
          blocked: PV,
          upgrade: tV,
          blocking: pV,
          terminated: fV
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const IV = indexedDB.open(VV, XV),
          SV = nV(IV);
        return tV && IV.addEventListener("upgradeneeded", (VV => {
          tV(nV(IV.result), VV.oldVersion, VV.newVersion, nV(IV.transaction))
        })), PV && IV.addEventListener("blocked", (() => PV())), SV.then((VV => {
          fV && VV.addEventListener("close", (() => fV())), pV && VV.addEventListener("versionchange", (() => pV()))
        })).catch((() => {})), SV
      }("firebase-installations-database", 1, {
        upgrade: (VV, XV) => {
          if (0 === XV) VV.createObjectStore(yV)
        }
      })), xV
    }
    async function mV(VV, XV) {
      const PV = qV(VV),
        tV = (await HV()).transaction(yV, "readwrite"),
        pV = tV.objectStore(yV),
        fV = await pV.get(PV);
      return await pV.put(XV, PV), await tV.done, fV && fV.fid === XV.fid || JV(VV, XV.fid), XV
    }
    async function VX(VV) {
      const XV = qV(VV),
        PV = (await HV()).transaction(yV, "readwrite");
      await PV.objectStore(yV).delete(XV), await PV.done
    }
    async function XX(VV, XV) {
      const PV = qV(VV),
        tV = (await HV()).transaction(yV, "readwrite"),
        pV = tV.objectStore(yV),
        fV = await pV.get(PV),
        IV = XV(fV);
      return void 0 === IV ? await pV.delete(PV) : await pV.put(IV, PV), await tV.done, !IV || fV && fV.fid === IV.fid || JV(VV, IV.fid), IV
    }
    async function PX(VV) {
      let XV;
      const PV = await XX(VV.appConfig, (PV => {
        const tV = function(VV) {
            const XV = VV || {
              fid: hV(),
              registrationStatus: 0
            };
            return fX(XV)
          }(PV),
          pV = function(VV, XV) {
            if (0 === XV.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: XV,
                  registrationPromise: Promise.reject(dV.create("app-offline"))
                }
              }
              const PV = {
                  fid: XV.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                tV = async function(VV, XV) {
                  try {
                    const PV = await async function(VV, XV) {
                      let {
                        appConfig: PV,
                        heartbeatServiceProvider: tV
                      } = VV, {
                        fid: pV
                      } = XV;
                      const fV = iV(PV),
                        IV = vV(PV),
                        SV = tV.getImmediate({
                          optional: !0
                        });
                      if (SV) {
                        const VV = await SV.getHeartbeatsHeader();
                        VV && IV.append("x-firebase-client", VV)
                      }
                      const gV = {
                          fid: pV,
                          authVersion: KV,
                          appId: PV.appId,
                          sdkVersion: FV
                        },
                        jV = {
                          method: "POST",
                          headers: IV,
                          body: JSON.stringify(gV)
                        },
                        ZV = await BV((() => fetch(fV, jV)));
                      if (ZV.ok) {
                        const VV = await ZV.json();
                        return {
                          fid: VV.fid || pV,
                          registrationStatus: 2,
                          refreshToken: VV.refreshToken,
                          authToken: zV(VV.authToken)
                        }
                      }
                      throw await uV("Create Installation", ZV)
                    }(VV, XV);
                    return mV(VV.appConfig, PV)
                  } catch (PV) {
                    throw aV(PV) && 409 === PV.customData.serverCode ? await VX(VV.appConfig) : await mV(VV.appConfig, {
                      fid: XV.fid,
                      registrationStatus: 0
                    }), PV
                  }
                }(VV, PV);
              return {
                installationEntry: PV,
                registrationPromise: tV
              }
            }
            return 1 === XV.registrationStatus ? {
              installationEntry: XV,
              registrationPromise: tX(VV)
            } : {
              installationEntry: XV
            }
          }(VV, tV);
        return XV = pV.registrationPromise, pV.installationEntry
      }));
      return "" === PV.fid ? {
        installationEntry: await XV
      } : {
        installationEntry: PV,
        registrationPromise: XV
      }
    }
    async function tX(VV) {
      let XV = await pX(VV.appConfig);
      for (; 1 === XV.registrationStatus;) await QV(100), XV = await pX(VV.appConfig);
      if (0 === XV.registrationStatus) {
        const {
          installationEntry: XV,
          registrationPromise: PV
        } = await PX(VV);
        return PV || XV
      }
      return XV
    }

    function pX(VV) {
      return XX(VV, (VV => {
        if (!VV) throw dV.create("installation-not-found");
        return fX(VV)
      }))
    }

    function fX(VV) {
      return 1 === (XV = VV).registrationStatus && XV.registrationTime + OV < Date.now() ? {
        fid: VV.fid,
        registrationStatus: 0
      } : VV;
      var XV
    }
    async function IX(VV, XV) {
      let {
        appConfig: PV,
        heartbeatServiceProvider: tV
      } = VV;
      const pV = function(VV, XV) {
          let {
            fid: PV
          } = XV;
          return `${iV(VV)}/${PV}/authTokens:generate`
        }(PV, XV),
        fV = DV(PV, XV),
        IV = tV.getImmediate({
          optional: !0
        });
      if (IV) {
        const VV = await IV.getHeartbeatsHeader();
        VV && fV.append("x-firebase-client", VV)
      }
      const SV = {
          installation: {
            sdkVersion: FV,
            appId: PV.appId
          }
        },
        gV = {
          method: "POST",
          headers: fV,
          body: JSON.stringify(SV)
        },
        jV = await BV((() => fetch(pV, gV)));
      if (jV.ok) {
        return zV(await jV.json())
      }
      throw await uV("Generate Auth Token", jV)
    }
    async function SX(VV) {
      let XV, PV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const tV = await XX(VV.appConfig, (tV => {
        if (!jX(tV)) throw dV.create("not-registered");
        const pV = tV.authToken;
        if (!PV && function(VV) {
            return 2 === VV.requestStatus && ! function(VV) {
              const XV = Date.now();
              return XV < VV.creationTime || VV.creationTime + VV.expiresIn < XV + rV
            }(VV)
          }(pV)) return tV;
        if (1 === pV.requestStatus) return XV = async function(VV, XV) {
          let PV = await gX(VV.appConfig);
          for (; 1 === PV.authToken.requestStatus;) await QV(100), PV = await gX(VV.appConfig);
          const tV = PV.authToken;
          return 0 === tV.requestStatus ? SX(VV, XV) : tV
        }(VV, PV), tV;
        {
          if (!navigator.onLine) throw dV.create("app-offline");
          const PV = function(VV) {
            const XV = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, VV), {
              authToken: XV
            })
          }(tV);
          return XV = async function(VV, XV) {
            try {
              const PV = await IX(VV, XV),
                tV = Object.assign(Object.assign({}, XV), {
                  authToken: PV
                });
              return await mV(VV.appConfig, tV), PV
            } catch (PV) {
              if (!aV(PV) || 401 !== PV.customData.serverCode && 404 !== PV.customData.serverCode) {
                const PV = Object.assign(Object.assign({}, XV), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await mV(VV.appConfig, PV)
              } else await VX(VV.appConfig);
              throw PV
            }
          }(VV, PV), PV
        }
      }));
      return XV ? await XV : tV.authToken
    }

    function gX(VV) {
      return XX(VV, (VV => {
        if (!jX(VV)) throw dV.create("not-registered");
        const XV = VV.authToken;
        return 1 === (PV = XV).requestStatus && PV.requestTime + OV < Date.now() ? Object.assign(Object.assign({}, VV), {
          authToken: {
            requestStatus: 0
          }
        }) : VV;
        var PV
      }))
    }

    function jX(VV) {
      return void 0 !== VV && 2 === VV.registrationStatus
    }
    async function ZX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const PV = VV;
      await async function(VV) {
        const {
          registrationPromise: XV
        } = await PX(VV);
        XV && await XV
      }(PV);
      return (await SX(PV, XV)).token
    }

    function cX(VV) {
      return dV.create("missing-app-config-values", {
        valueName: VV
      })
    }
    const bX = "installations",
      kX = VV => {
        const XV = VV.getProvider("app").getImmediate(),
          PV = function(VV) {
            if (!VV || !VV.options) throw cX("App Configuration");
            if (!VV.name) throw cX("App Name");
            const XV = ["projectId", "apiKey", "appId"];
            for (const PV of XV)
              if (!VV.options[PV]) throw cX(PV);
            return {
              appName: VV.name,
              projectId: VV.options.projectId,
              apiKey: VV.options.apiKey,
              appId: VV.options.appId
            }
          }(XV);
        return {
          app: XV,
          appConfig: PV,
          heartbeatServiceProvider: (0, tV.t)(XV, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      LX = VV => {
        const XV = VV.getProvider("app").getImmediate(),
          PV = (0, tV.t)(XV, bX).getImmediate();
        return {
          getId: () => async function(VV) {
            const XV = VV,
              {
                installationEntry: PV,
                registrationPromise: tV
              } = await PX(XV);
            return tV ? tV.catch(console.error) : SX(XV).catch(console.error), PV.fid
          }(PV),
          getToken: VV => ZX(PV, VV)
        }
      };
    (0, tV.w)(new IV.f(bX, kX, "PUBLIC")), (0, tV.w)(new IV.f("installations-internal", LX, "PRIVATE")), (0, tV.K)(lV, EV), (0, tV.K)(lV, EV, "esm2017");
    const TX = "analytics",
      wX = "https://www.googletagmanager.com/gtag/js",
      nX = new pV.f("@firebase/analytics"),
      eX = {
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
      sX = new fV.i("analytics", "Analytics", eX);

    function YX(VV) {
      if (!VV.startsWith(wX)) {
        const XV = sX.create("invalid-gtag-resource", {
          gtagURL: VV
        });
        return nX.warn(XV.message), ""
      }
      return VV
    }

    function UX(VV) {
      return Promise.all(VV.map((VV => VV.catch((VV => VV)))))
    }

    function CX(VV, XV) {
      const PV = function(VV, XV) {
          let PV;
          return window.trustedTypes && (PV = window.trustedTypes.createPolicy(VV, XV)), PV
        }("firebase-js-sdk-policy", {
          createScriptURL: YX
        }),
        tV = document.createElement("script"),
        pV = `${wX}?l=${VV}&id=${XV}`;
      tV.src = PV ? null === PV || void 0 === PV ? void 0 : PV.createScriptURL(pV) : pV, tV.async = !0, document.head.appendChild(tV)
    }

    function lX(VV, XV, PV, tV) {
      return async function(pV) {
        try {
          for (var fV = arguments.length, IV = new Array(fV > 1 ? fV - 1 : 0), SV = 1; SV < fV; SV++) IV[SV - 1] = arguments[SV];
          if ("event" === pV) {
            const [tV, pV] = IV;
            await async function(VV, XV, PV, tV, pV) {
              try {
                let fV = [];
                if (pV && pV.send_to) {
                  let VV = pV.send_to;
                  Array.isArray(VV) || (VV = [VV]);
                  const tV = await UX(PV);
                  for (const PV of VV) {
                    const VV = tV.find((VV => VV.measurementId === PV)),
                      pV = VV && XV[VV.appId];
                    if (!pV) {
                      fV = [];
                      break
                    }
                    fV.push(pV)
                  }
                }
                0 === fV.length && (fV = Object.values(XV)), await Promise.all(fV), VV("event", tV, pV || {})
              } catch (fV) {
                nX.error(fV)
              }
            }(VV, XV, PV, tV, pV)
          } else if ("config" === pV) {
            const [pV, fV] = IV;
            await async function(VV, XV, PV, tV, pV, fV) {
              const IV = tV[pV];
              try {
                if (IV) await XV[IV];
                else {
                  const VV = (await UX(PV)).find((VV => VV.measurementId === pV));
                  VV && await XV[VV.appId]
                }
              } catch (SV) {
                nX.error(SV)
              }
              VV("config", pV, fV)
            }(VV, XV, PV, tV, pV, fV)
          } else if ("consent" === pV) {
            const [XV] = IV;
            VV("consent", "update", XV)
          } else if ("get" === pV) {
            const [XV, PV, tV] = IV;
            VV("get", XV, PV, tV)
          } else if ("set" === pV) {
            const [XV] = IV;
            VV("set", XV)
          } else VV(pV, ...IV)
        } catch (gV) {
          nX.error(gV)
        }
      }
    }
    const EX = new class {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = VV, this.intervalMillis = XV
      }
      getThrottleMetadata(VV) {
        return this.throttleMetadata[VV]
      }
      setThrottleMetadata(VV, XV) {
        this.throttleMetadata[VV] = XV
      }
      deleteThrottleMetadata(VV) {
        delete this.throttleMetadata[VV]
      }
    };

    function OX(VV) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": VV
      })
    }
    async function FX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EX,
        PV = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: tV,
        apiKey: pV,
        measurementId: fV
      } = VV.options;
      if (!tV) throw sX.create("no-app-id");
      if (!pV) {
        if (fV) return {
          measurementId: fV,
          appId: tV
        };
        throw sX.create("no-api-key")
      }
      const IV = XV.getThrottleMetadata(tV) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        SV = new rX;
      return setTimeout((async () => {
        SV.abort()
      }), void 0 !== PV ? PV : 6e4), KX({
        appId: tV,
        apiKey: pV,
        measurementId: fV
      }, IV, SV, XV)
    }
    async function KX(VV, XV, PV) {
      let {
        throttleEndTimeMillis: tV,
        backoffCount: pV
      } = XV, IV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EX;
      var SV;
      const {
        appId: gV,
        measurementId: jV
      } = VV;
      try {
        await
        function(VV, XV) {
          return new Promise(((PV, tV) => {
            const pV = Math.max(XV - Date.now(), 0),
              fV = setTimeout(PV, pV);
            VV.addEventListener((() => {
              clearTimeout(fV), tV(sX.create("fetch-throttle", {
                throttleEndTimeMillis: XV
              }))
            }))
          }))
        }(PV, tV)
      } catch (ZV) {
        if (jV) return nX.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${jV} provided in the "measurementId" field in the local Firebase config. [${null===ZV||void 0===ZV?void 0:ZV.message}]`), {
          appId: gV,
          measurementId: jV
        };
        throw ZV
      }
      try {
        const XV = await async function(VV) {
          var XV;
          const {
            appId: PV,
            apiKey: tV
          } = VV, pV = {
            method: "GET",
            headers: OX(tV)
          }, fV = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", PV), IV = await fetch(fV, pV);
          if (200 !== IV.status && 304 !== IV.status) {
            let VV = "";
            try {
              const PV = await IV.json();
              (null === (XV = PV.error) || void 0 === XV ? void 0 : XV.message) && (VV = PV.error.message)
            } catch (SV) {}
            throw sX.create("config-fetch-failed", {
              httpStatus: IV.status,
              responseMessage: VV
            })
          }
          return IV.json()
        }(VV);
        return IV.deleteThrottleMetadata(gV), XV
      } catch (ZV) {
        const XV = ZV;
        if (! function(VV) {
            if (!(VV instanceof fV.j) || !VV.customData) return !1;
            const XV = Number(VV.customData.httpStatus);
            return 429 === XV || 500 === XV || 503 === XV || 504 === XV
          }(XV)) {
          if (IV.deleteThrottleMetadata(gV), jV) return nX.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${jV} provided in the "measurementId" field in the local Firebase config. [${null===XV||void 0===XV?void 0:XV.message}]`), {
            appId: gV,
            measurementId: jV
          };
          throw ZV
        }
        const tV = 503 === Number(null === (SV = null === XV || void 0 === XV ? void 0 : XV.customData) || void 0 === SV ? void 0 : SV.httpStatus) ? (0, fV.u)(pV, IV.intervalMillis, 30) : (0, fV.u)(pV, IV.intervalMillis),
          cV = {
            throttleEndTimeMillis: Date.now() + tV,
            backoffCount: pV + 1
          };
        return IV.setThrottleMetadata(gV, cV), nX.debug(`Calling attemptFetch again in ${tV} millis`), KX(VV, cV, PV, IV)
      }
    }
    class rX {
      constructor() {
        this.listeners = []
      }
      addEventListener(VV) {
        this.listeners.push(VV)
      }
      abort() {
        this.listeners.forEach((VV => VV()))
      }
    }
    let WX, dX;

    function aX(VV) {
      dX = VV
    }

    function iX(VV) {
      WX = VV
    }
    async function zX(VV, XV, PV, tV, pV, IV, SV) {
      var gV;
      const jV = FX(VV);
      jV.then((XV => {
        PV[XV.measurementId] = XV.appId, VV.options.measurementId && XV.measurementId !== VV.options.measurementId && nX.warn(`The measurement ID in the local Firebase config (${VV.options.measurementId}) does not match the measurement ID fetched from the server (${XV.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((VV => nX.error(VV))), XV.push(jV);
      const ZV = async function() {
        if (!(0, fV._)()) return nX.warn(sX.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, fV.mb)()
        } catch (VV) {
          return nX.warn(sX.create("indexeddb-unavailable", {
            errorInfo: null === VV || void 0 === VV ? void 0 : VV.toString()
          }).message), !1
        }
        return !0
      }().then((VV => VV ? tV.getId() : void 0)), [cV, bV] = await Promise.all([jV, ZV]);
      (function(VV) {
        const XV = window.document.getElementsByTagName("script");
        for (const PV of Object.values(XV))
          if (PV.src && PV.src.includes(wX) && PV.src.includes(VV)) return PV;
        return null
      })(IV) || CX(IV, cV.measurementId), dX && (pV("consent", "default", dX), aX(void 0)), pV("js", new Date);
      const kV = null !== (gV = null === SV || void 0 === SV ? void 0 : SV.config) && void 0 !== gV ? gV : {};
      return kV.origin = "firebase", kV.update = !0, null != bV && (kV.firebase_id = bV), pV("config", cV.measurementId, kV), WX && (pV("set", WX), iX(void 0)), cV.measurementId
    }
    class uX {
      constructor(VV) {
        this.app = VV
      }
      _delete() {
        return delete vX[this.app.options.appId], Promise.resolve()
      }
    }
    let vX = {},
      DX = [];
    const BX = {};
    let QX, oX, hX = "dataLayer",
      qX = "gtag",
      GX = !1;

    function JX(VV) {
      if (GX) throw sX.create("already-initialized");
      VV.dataLayerName && (hX = VV.dataLayerName), VV.gtagName && (qX = VV.gtagName)
    }

    function NX(VV, XV, PV) {
      ! function() {
        const VV = [];
        if ((0, fV.Q)() && VV.push("This is a browser extension environment."), (0, fV.m)() || VV.push("Cookies are not available."), VV.length > 0) {
          const XV = VV.map(((VV, XV) => `(${XV+1}) ${VV}`)).join(" "),
            PV = sX.create("invalid-analytics-context", {
              errorInfo: XV
            });
          nX.warn(PV.message)
        }
      }();
      const tV = VV.options.appId;
      if (!tV) throw sX.create("no-app-id");
      if (!VV.options.apiKey) {
        if (!VV.options.measurementId) throw sX.create("no-api-key");
        nX.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${VV.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != vX[tV]) throw sX.create("already-exists", {
        id: tV
      });
      if (!GX) {
        ! function(VV) {
          let XV = [];
          Array.isArray(window[VV]) ? XV = window[VV] : window[VV] = XV
        }(hX);
        const {
          wrappedGtag: VV,
          gtagCore: XV
        } = function(VV, XV, PV, tV, pV) {
          let fV = function() {
            for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
            window[tV].push(arguments)
          };
          return window[pV] && "function" === typeof window[pV] && (fV = window[pV]), window[pV] = lX(fV, VV, XV, PV), {
            gtagCore: fV,
            wrappedGtag: window[pV]
          }
        }(vX, DX, BX, hX, qX);
        oX = VV, QX = XV, GX = !0
      }
      vX[tV] = zX(VV, DX, BX, XV, QX, hX, PV);
      return new uX(VV)
    }

    function RX() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tV.D)();
      VV = (0, fV.L)(VV);
      const XV = (0, tV.t)(VV, TX);
      return XV.isInitialized() ? XV.getImmediate() : MX(VV)
    }

    function MX(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const PV = (0, tV.t)(VV, TX);
      if (PV.isInitialized()) {
        const VV = PV.getImmediate();
        if ((0, fV.A)(XV, PV.getOptions())) return VV;
        throw sX.create("already-initialized")
      }
      return PV.initialize({
        options: XV
      })
    }
    async function AX() {
      if ((0, fV.Q)()) return !1;
      if (!(0, fV.m)()) return !1;
      if (!(0, fV._)()) return !1;
      try {
        return await (0, fV.mb)()
      } catch (VV) {
        return !1
      }
    }

    function yX(VV, XV, PV) {
      VV = (0, fV.L)(VV), async function(VV, XV, PV, tV) {
        if (tV && tV.global) return VV("set", {
          screen_name: PV
        }), Promise.resolve();
        VV("config", await XV, {
          update: !0,
          screen_name: PV
        })
      }(oX, vX[VV.app.options.appId], XV, PV).catch((VV => nX.error(VV)))
    }
    async function xX(VV) {
      return VV = (0, fV.L)(VV), async function(VV, XV) {
        const PV = await XV;
        return new Promise(((XV, tV) => {
          VV("get", PV, "client_id", (VV => {
            VV || tV(sX.create("no-client-id")), XV(VV)
          }))
        }))
      }(oX, vX[VV.app.options.appId])
    }

    function HX(VV, XV, PV) {
      VV = (0, fV.L)(VV), async function(VV, XV, PV, tV) {
        if (tV && tV.global) return VV("set", {
          user_id: PV
        }), Promise.resolve();
        VV("config", await XV, {
          update: !0,
          user_id: PV
        })
      }(oX, vX[VV.app.options.appId], XV, PV).catch((VV => nX.error(VV)))
    }

    function mX(VV, XV, PV) {
      VV = (0, fV.L)(VV), async function(VV, XV, PV, tV) {
        if (tV && tV.global) {
          const XV = {};
          for (const VV of Object.keys(PV)) XV[`user_properties.${VV}`] = PV[VV];
          return VV("set", XV), Promise.resolve()
        }
        VV("config", await XV, {
          update: !0,
          user_properties: PV
        })
      }(oX, vX[VV.app.options.appId], XV, PV).catch((VV => nX.error(VV)))
    }

    function VP(VV, XV) {
      VV = (0, fV.L)(VV), async function(VV, XV) {
        const PV = await VV;
        window[`ga-disable-${PV}`] = !XV
      }(vX[VV.app.options.appId], XV).catch((VV => nX.error(VV)))
    }

    function XP(VV) {
      oX ? oX("set", VV) : iX(VV)
    }

    function PP(VV, XV, PV, tV) {
      VV = (0, fV.L)(VV), async function(VV, XV, PV, tV, pV) {
        if (pV && pV.global) VV("event", PV, tV);
        else {
          const pV = await XV;
          VV("event", PV, Object.assign(Object.assign({}, tV), {
            send_to: pV
          }))
        }
      }(oX, vX[VV.app.options.appId], XV, PV, tV).catch((VV => nX.error(VV)))
    }

    function tP(VV) {
      oX ? oX("consent", "update", VV) : aX(VV)
    }
    const pP = "@firebase/analytics",
      fP = "0.10.0";
    (0, tV.w)(new IV.f(TX, ((VV, XV) => {
      let {
        options: PV
      } = XV;
      return NX(VV.getProvider("app").getImmediate(), VV.getProvider("installations-internal").getImmediate(), PV)
    }), "PUBLIC")), (0, tV.w)(new IV.f("analytics-internal", (function(VV) {
      try {
        const XV = VV.getProvider(TX).getImmediate();
        return {
          logEvent: (VV, PV, tV) => PP(XV, VV, PV, tV)
        }
      } catch (XV) {
        throw sX.create("interop-component-reg-failed", {
          reason: XV
        })
      }
    }), "PRIVATE")), (0, tV.K)(pP, fP), (0, tV.K)(pP, fP, "esm2017")
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);