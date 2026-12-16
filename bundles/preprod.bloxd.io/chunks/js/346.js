/*! For license information please see kqlyxh.346.5700c824.chunk.js.LICENSE.txt */
export const id = 346;
export const ids = [346];
export const modules = {
  44159: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      getAnalytics: () => RJ,
      getGoogleAnalyticsClientId: () => vJ,
      initializeAnalytics: () => QJ,
      isSupported: () => UJ,
      logEvent: () => ii,
      setAnalyticsCollectionEnabled: () => Ii,
      setConsent: () => ri,
      setCurrentScreen: () => lJ,
      setDefaultEventParameters: () => Ji,
      setUserId: () => zJ,
      setUserProperties: () => BJ,
      settings: () => OJ
    });
    var pI = iI(44130),
      rI = iI(44150),
      mI = iI(44142),
      EI = iI(44133);
    let gI, wI;
    const MI = new WeakMap,
      uI = new WeakMap,
      xI = new WeakMap,
      kI = new WeakMap,
      eI = new WeakMap;
    let PI = {
      get(II, JI, iI) {
        if (II instanceof IDBTransaction) {
          if ("done" === JI) return uI.get(II);
          if ("objectStoreNames" === JI) return II.objectStoreNames || xI.get(II);
          if ("store" === JI) return iI.objectStoreNames[1] ? void 0 : iI.objectStore(iI.objectStoreNames[0])
        }
        return XI(II[JI])
      },
      set: (II, JI, iI) => (II[JI] = iI, !0),
      has: (II, JI) => II instanceof IDBTransaction && ("done" === JI || "store" === JI) || JI in II
    };

    function DI(II) {
      return II !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (wI || (wI = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(II) ? function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        return II.apply(HI(this), iI), XI(MI.get(this))
      } : function() {
        for (var JI = arguments.length, iI = new Array(JI), pI = 0; pI < JI; pI++) iI[pI] = arguments[pI];
        return XI(II.apply(HI(this), iI))
      } : function(JI) {
        for (var iI = arguments.length, pI = new Array(iI > 1 ? iI - 1 : 0), rI = 1; rI < iI; rI++) pI[rI - 1] = arguments[rI];
        const mI = II.call(HI(this), JI, ...pI);
        return xI.set(mI, JI.sort ? JI.sort() : [JI]), XI(mI)
      }
    }

    function LI(II) {
      return "function" === typeof II ? DI(II) : (II instanceof IDBTransaction && function(II) {
        if (uI.has(II)) return;
        const JI = new Promise(((JI, iI) => {
          const pI = () => {
              II.removeEventListener("complete", rI), II.removeEventListener("error", mI), II.removeEventListener("abort", mI)
            },
            rI = () => {
              JI(), pI()
            },
            mI = () => {
              iI(II.error || new DOMException("AbortError", "AbortError")), pI()
            };
          II.addEventListener("complete", rI), II.addEventListener("error", mI), II.addEventListener("abort", mI)
        }));
        uI.set(II, JI)
      }(II), JI = II, (gI || (gI = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((II => JI instanceof II)) ? new Proxy(II, PI) : II);
      var JI
    }

    function XI(II) {
      if (II instanceof IDBRequest) return function(II) {
        const JI = new Promise(((JI, iI) => {
          const pI = () => {
              II.removeEventListener("success", rI), II.removeEventListener("error", mI)
            },
            rI = () => {
              JI(XI(II.result)), pI()
            },
            mI = () => {
              iI(II.error), pI()
            };
          II.addEventListener("success", rI), II.addEventListener("error", mI)
        }));
        return JI.then((JI => {
          JI instanceof IDBCursor && MI.set(JI, II)
        })).catch((() => {})), eI.set(JI, II), JI
      }(II);
      if (kI.has(II)) return kI.get(II);
      const JI = LI(II);
      return JI !== II && (kI.set(II, JI), eI.set(JI, II)), JI
    }
    const HI = II => eI.get(II);
    const qI = ["get", "getKey", "getAll", "getAllKeys", "count"],
      hI = ["put", "add", "delete", "clear"],
      ZI = new Map;

    function KI(II, JI) {
      if (!(II instanceof IDBDatabase) || JI in II || "string" !== typeof JI) return;
      if (ZI.get(JI)) return ZI.get(JI);
      const iI = JI.replace(/FromIndex$/, ""),
        pI = JI !== iI,
        rI = hI.includes(iI);
      if (!(iI in (pI ? IDBIndex : IDBObjectStore).prototype) || !rI && !qI.includes(iI)) return;
      const mI = async function(II) {
        const JI = this.transaction(II, rI ? "readwrite" : "readonly");
        let mI = JI.store;
        for (var EI = arguments.length, gI = new Array(EI > 1 ? EI - 1 : 0), wI = 1; wI < EI; wI++) gI[wI - 1] = arguments[wI];
        return pI && (mI = mI.index(gI.shift())), (await Promise.all([mI[iI](...gI), rI && JI.done]))[0]
      };
      return ZI.set(JI, mI), mI
    }
    PI = (II => ({
      ...II,
      get: (JI, iI, pI) => KI(JI, iI) || II.get(JI, iI, pI),
      has: (JI, iI) => !!KI(JI, iI) || II.has(JI, iI)
    }))(PI);
    const yI = "@firebase/installations",
      cI = "0.6.4",
      nI = 1e4,
      CI = `w:${cI}`,
      FI = "FIS_v2",
      NI = 36e5,
      AI = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      VI = new mI.e("installations", "Installations", AI);

    function bI(II) {
      return II instanceof mI.i && II.code.includes("request-failed")
    }

    function WI(II) {
      let {
        projectId: JI
      } = II;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${JI}/installations`
    }

    function GI(II) {
      return {
        token: II.token,
        requestStatus: 2,
        expiresIn: (JI = II.expiresIn, Number(JI.replace("s", "000"))),
        creationTime: Date.now()
      };
      var JI
    }
    async function jI(II, JI) {
      const iI = (await JI.json()).error;
      return VI.create("request-failed", {
        requestName: II,
        serverCode: iI.code,
        serverMessage: iI.message,
        serverStatus: iI.status
      })
    }

    function oI(II) {
      let {
        apiKey: JI
      } = II;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": JI
      })
    }

    function fI(II, JI) {
      let {
        refreshToken: iI
      } = JI;
      const pI = oI(II);
      return pI.append("Authorization", function(II) {
        return `${FI} ${II}`
      }(iI)), pI
    }
    async function sI(II) {
      const JI = await II();
      return JI.status >= 500 && JI.status < 600 ? II() : JI
    }

    function tI(II) {
      return new Promise((JI => {
        setTimeout(JI, II)
      }))
    }
    const SI = /^[cdef][\w-]{21}$/;

    function TI() {
      try {
        const II = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(II), II[0] = 112 + II[0] % 16;
        const JI = function(II) {
          const JI = (iI = II, btoa(String.fromCharCode(...iI)).replace(/\+/g, "-").replace(/\//g, "_"));
          var iI;
          return JI.substr(0, 22)
        }(II);
        return SI.test(JI) ? JI : ""
      } catch (II) {
        return ""
      }
    }

    function dI(II) {
      return `${II.appName}!${II.appId}`
    }
    const aI = new Map;

    function OI(II, JI) {
      const iI = dI(II);
      YI(iI, JI),
        function(II, JI) {
          const iI = QI();
          iI && iI.postMessage({
            key: II,
            fid: JI
          });
          UI()
        }(iI, JI)
    }

    function YI(II, JI) {
      const iI = aI.get(II);
      if (iI)
        for (const pI of iI) pI(JI)
    }
    let RI = null;

    function QI() {
      return !RI && "BroadcastChannel" in self && (RI = new BroadcastChannel("[Firebase] FID Change"), RI.onmessage = II => {
        YI(II.data.key, II.data.fid)
      }), RI
    }

    function UI() {
      0 === aI.size && RI && (RI.close(), RI = null)
    }
    const lI = "firebase-installations-store";
    let vI = null;

    function zI() {
      return vI || (vI = function(II, JI) {
        let {
          blocked: iI,
          upgrade: pI,
          blocking: rI,
          terminated: mI
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const EI = indexedDB.open(II, JI),
          gI = XI(EI);
        return pI && EI.addEventListener("upgradeneeded", (II => {
          pI(XI(EI.result), II.oldVersion, II.newVersion, XI(EI.transaction))
        })), iI && EI.addEventListener("blocked", (() => iI())), gI.then((II => {
          mI && II.addEventListener("close", (() => mI())), rI && II.addEventListener("versionchange", (() => rI()))
        })).catch((() => {})), gI
      }("firebase-installations-database", 1, {
        upgrade: (II, JI) => {
          if (0 === JI) II.createObjectStore(lI)
        }
      })), vI
    }
    async function BI(II, JI) {
      const iI = dI(II),
        pI = (await zI()).transaction(lI, "readwrite"),
        rI = pI.objectStore(lI),
        mI = await rI.get(iI);
      return await rI.put(JI, iI), await pI.done, mI && mI.fid === JI.fid || OI(II, JI.fid), JI
    }
    async function IJ(II) {
      const JI = dI(II),
        iI = (await zI()).transaction(lI, "readwrite");
      await iI.objectStore(lI).delete(JI), await iI.done
    }
    async function JJ(II, JI) {
      const iI = dI(II),
        pI = (await zI()).transaction(lI, "readwrite"),
        rI = pI.objectStore(lI),
        mI = await rI.get(iI),
        EI = JI(mI);
      return void 0 === EI ? await rI.delete(iI) : await rI.put(EI, iI), await pI.done, !EI || mI && mI.fid === EI.fid || OI(II, EI.fid), EI
    }
    async function iJ(II) {
      let JI;
      const iI = await JJ(II.appConfig, (iI => {
        const pI = function(II) {
            const JI = II || {
              fid: TI(),
              registrationStatus: 0
            };
            return mJ(JI)
          }(iI),
          rI = function(II, JI) {
            if (0 === JI.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: JI,
                  registrationPromise: Promise.reject(VI.create("app-offline"))
                }
              }
              const iI = {
                  fid: JI.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                pI = async function(II, JI) {
                  try {
                    const iI = await async function(II, JI) {
                      let {
                        appConfig: iI,
                        heartbeatServiceProvider: pI
                      } = II, {
                        fid: rI
                      } = JI;
                      const mI = WI(iI),
                        EI = oI(iI),
                        gI = pI.getImmediate({
                          optional: !0
                        });
                      if (gI) {
                        const II = await gI.getHeartbeatsHeader();
                        II && EI.append("x-firebase-client", II)
                      }
                      const wI = {
                          fid: rI,
                          authVersion: FI,
                          appId: iI.appId,
                          sdkVersion: CI
                        },
                        MI = {
                          method: "POST",
                          headers: EI,
                          body: JSON.stringify(wI)
                        },
                        uI = await sI((() => fetch(mI, MI)));
                      if (uI.ok) {
                        const II = await uI.json();
                        return {
                          fid: II.fid || rI,
                          registrationStatus: 2,
                          refreshToken: II.refreshToken,
                          authToken: GI(II.authToken)
                        }
                      }
                      throw await jI("Create Installation", uI)
                    }(II, JI);
                    return BI(II.appConfig, iI)
                  } catch (iI) {
                    throw bI(iI) && 409 === iI.customData.serverCode ? await IJ(II.appConfig) : await BI(II.appConfig, {
                      fid: JI.fid,
                      registrationStatus: 0
                    }), iI
                  }
                }(II, iI);
              return {
                installationEntry: iI,
                registrationPromise: pI
              }
            }
            return 1 === JI.registrationStatus ? {
              installationEntry: JI,
              registrationPromise: pJ(II)
            } : {
              installationEntry: JI
            }
          }(II, pI);
        return JI = rI.registrationPromise, rI.installationEntry
      }));
      return "" === iI.fid ? {
        installationEntry: await JI
      } : {
        installationEntry: iI,
        registrationPromise: JI
      }
    }
    async function pJ(II) {
      let JI = await rJ(II.appConfig);
      for (; 1 === JI.registrationStatus;) await tI(100), JI = await rJ(II.appConfig);
      if (0 === JI.registrationStatus) {
        const {
          installationEntry: JI,
          registrationPromise: iI
        } = await iJ(II);
        return iI || JI
      }
      return JI
    }

    function rJ(II) {
      return JJ(II, (II => {
        if (!II) throw VI.create("installation-not-found");
        return mJ(II)
      }))
    }

    function mJ(II) {
      return 1 === (JI = II).registrationStatus && JI.registrationTime + nI < Date.now() ? {
        fid: II.fid,
        registrationStatus: 0
      } : II;
      var JI
    }
    async function EJ(II, JI) {
      let {
        appConfig: iI,
        heartbeatServiceProvider: pI
      } = II;
      const rI = function(II, JI) {
          let {
            fid: iI
          } = JI;
          return `${WI(II)}/${iI}/authTokens:generate`
        }(iI, JI),
        mI = fI(iI, JI),
        EI = pI.getImmediate({
          optional: !0
        });
      if (EI) {
        const II = await EI.getHeartbeatsHeader();
        II && mI.append("x-firebase-client", II)
      }
      const gI = {
          installation: {
            sdkVersion: CI,
            appId: iI.appId
          }
        },
        wI = {
          method: "POST",
          headers: mI,
          body: JSON.stringify(gI)
        },
        MI = await sI((() => fetch(rI, wI)));
      if (MI.ok) {
        return GI(await MI.json())
      }
      throw await jI("Generate Auth Token", MI)
    }
    async function gJ(II) {
      let JI, iI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const pI = await JJ(II.appConfig, (pI => {
        if (!MJ(pI)) throw VI.create("not-registered");
        const rI = pI.authToken;
        if (!iI && function(II) {
            return 2 === II.requestStatus && ! function(II) {
              const JI = Date.now();
              return JI < II.creationTime || II.creationTime + II.expiresIn < JI + NI
            }(II)
          }(rI)) return pI;
        if (1 === rI.requestStatus) return JI = async function(II, JI) {
          let iI = await wJ(II.appConfig);
          for (; 1 === iI.authToken.requestStatus;) await tI(100), iI = await wJ(II.appConfig);
          const pI = iI.authToken;
          return 0 === pI.requestStatus ? gJ(II, JI) : pI
        }(II, iI), pI;
        {
          if (!navigator.onLine) throw VI.create("app-offline");
          const iI = function(II) {
            const JI = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, II), {
              authToken: JI
            })
          }(pI);
          return JI = async function(II, JI) {
            try {
              const iI = await EJ(II, JI),
                pI = Object.assign(Object.assign({}, JI), {
                  authToken: iI
                });
              return await BI(II.appConfig, pI), iI
            } catch (iI) {
              if (!bI(iI) || 401 !== iI.customData.serverCode && 404 !== iI.customData.serverCode) {
                const iI = Object.assign(Object.assign({}, JI), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await BI(II.appConfig, iI)
              } else await IJ(II.appConfig);
              throw iI
            }
          }(II, iI), iI
        }
      }));
      return JI ? await JI : pI.authToken
    }

    function wJ(II) {
      return JJ(II, (II => {
        if (!MJ(II)) throw VI.create("not-registered");
        const JI = II.authToken;
        return 1 === (iI = JI).requestStatus && iI.requestTime + nI < Date.now() ? Object.assign(Object.assign({}, II), {
          authToken: {
            requestStatus: 0
          }
        }) : II;
        var iI
      }))
    }

    function MJ(II) {
      return void 0 !== II && 2 === II.registrationStatus
    }
    async function uJ(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const iI = II;
      await async function(II) {
        const {
          registrationPromise: JI
        } = await iJ(II);
        JI && await JI
      }(iI);
      return (await gJ(iI, JI)).token
    }

    function xJ(II) {
      return VI.create("missing-app-config-values", {
        valueName: II
      })
    }
    const kJ = "installations",
      eJ = II => {
        const JI = II.getProvider("app").getImmediate(),
          iI = function(II) {
            if (!II || !II.options) throw xJ("App Configuration");
            if (!II.name) throw xJ("App Name");
            const JI = ["projectId", "apiKey", "appId"];
            for (const iI of JI)
              if (!II.options[iI]) throw xJ(iI);
            return {
              appName: II.name,
              projectId: II.options.projectId,
              apiKey: II.options.apiKey,
              appId: II.options.appId
            }
          }(JI);
        return {
          app: JI,
          appConfig: iI,
          heartbeatServiceProvider: (0, pI.w)(JI, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      PJ = II => {
        const JI = II.getProvider("app").getImmediate(),
          iI = (0, pI.w)(JI, kJ).getImmediate();
        return {
          getId: () => async function(II) {
            const JI = II,
              {
                installationEntry: iI,
                registrationPromise: pI
              } = await iJ(JI);
            return pI ? pI.catch(console.error) : gJ(JI).catch(console.error), iI.fid
          }(iI),
          getToken: II => uJ(iI, II)
        }
      };
    (0, pI.z)(new EI.f(kJ, eJ, "PUBLIC")), (0, pI.z)(new EI.f("installations-internal", PJ, "PRIVATE")), (0, pI.O)(yI, cI), (0, pI.O)(yI, cI, "esm2017");
    const DJ = "analytics",
      LJ = "https://www.googletagmanager.com/gtag/js",
      XJ = new rI.e("@firebase/analytics"),
      HJ = {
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
      qJ = new mI.e("analytics", "Analytics", HJ);

    function hJ(II) {
      if (!II.startsWith(LJ)) {
        const JI = qJ.create("invalid-gtag-resource", {
          gtagURL: II
        });
        return XJ.warn(JI.message), ""
      }
      return II
    }

    function ZJ(II) {
      return Promise.all(II.map((II => II.catch((II => II)))))
    }

    function KJ(II, JI) {
      const iI = function(II, JI) {
          let iI;
          return window.trustedTypes && (iI = window.trustedTypes.createPolicy(II, JI)), iI
        }("firebase-js-sdk-policy", {
          createScriptURL: hJ
        }),
        pI = document.createElement("script"),
        rI = `${LJ}?l=${II}&id=${JI}`;
      pI.src = iI ? null === iI || void 0 === iI ? void 0 : iI.createScriptURL(rI) : rI, pI.async = !0, document.head.appendChild(pI)
    }

    function yJ(II, JI, iI, pI) {
      return async function(rI) {
        try {
          for (var mI = arguments.length, EI = new Array(mI > 1 ? mI - 1 : 0), gI = 1; gI < mI; gI++) EI[gI - 1] = arguments[gI];
          if ("event" === rI) {
            const [pI, rI] = EI;
            await async function(II, JI, iI, pI, rI) {
              try {
                let mI = [];
                if (rI && rI.send_to) {
                  let II = rI.send_to;
                  Array.isArray(II) || (II = [II]);
                  const pI = await ZJ(iI);
                  for (const iI of II) {
                    const II = pI.find((II => II.measurementId === iI)),
                      rI = II && JI[II.appId];
                    if (!rI) {
                      mI = [];
                      break
                    }
                    mI.push(rI)
                  }
                }
                0 === mI.length && (mI = Object.values(JI)), await Promise.all(mI), II("event", pI, rI || {})
              } catch (mI) {
                XJ.error(mI)
              }
            }(II, JI, iI, pI, rI)
          } else if ("config" === rI) {
            const [rI, mI] = EI;
            await async function(II, JI, iI, pI, rI, mI) {
              const EI = pI[rI];
              try {
                if (EI) await JI[EI];
                else {
                  const II = (await ZJ(iI)).find((II => II.measurementId === rI));
                  II && await JI[II.appId]
                }
              } catch (gI) {
                XJ.error(gI)
              }
              II("config", rI, mI)
            }(II, JI, iI, pI, rI, mI)
          } else if ("consent" === rI) {
            const [JI] = EI;
            II("consent", "update", JI)
          } else if ("get" === rI) {
            const [JI, iI, pI] = EI;
            II("get", JI, iI, pI)
          } else if ("set" === rI) {
            const [JI] = EI;
            II("set", JI)
          } else II(rI, ...EI)
        } catch (wI) {
          XJ.error(wI)
        }
      }
    }
    const cJ = new class {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = II, this.intervalMillis = JI
      }
      getThrottleMetadata(II) {
        return this.throttleMetadata[II]
      }
      setThrottleMetadata(II, JI) {
        this.throttleMetadata[II] = JI
      }
      deleteThrottleMetadata(II) {
        delete this.throttleMetadata[II]
      }
    };

    function nJ(II) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": II
      })
    }
    async function CJ(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cJ,
        iI = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: pI,
        apiKey: rI,
        measurementId: mI
      } = II.options;
      if (!pI) throw qJ.create("no-app-id");
      if (!rI) {
        if (mI) return {
          measurementId: mI,
          appId: pI
        };
        throw qJ.create("no-api-key")
      }
      const EI = JI.getThrottleMetadata(pI) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        gI = new NJ;
      return setTimeout((async () => {
        gI.abort()
      }), void 0 !== iI ? iI : 6e4), FJ({
        appId: pI,
        apiKey: rI,
        measurementId: mI
      }, EI, gI, JI)
    }
    async function FJ(II, JI, iI) {
      let {
        throttleEndTimeMillis: pI,
        backoffCount: rI
      } = JI, EI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cJ;
      var gI;
      const {
        appId: wI,
        measurementId: MI
      } = II;
      try {
        await
        function(II, JI) {
          return new Promise(((iI, pI) => {
            const rI = Math.max(JI - Date.now(), 0),
              mI = setTimeout(iI, rI);
            II.addEventListener((() => {
              clearTimeout(mI), pI(qJ.create("fetch-throttle", {
                throttleEndTimeMillis: JI
              }))
            }))
          }))
        }(iI, pI)
      } catch (uI) {
        if (MI) return XJ.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${MI} provided in the "measurementId" field in the local Firebase config. [${null===uI||void 0===uI?void 0:uI.message}]`), {
          appId: wI,
          measurementId: MI
        };
        throw uI
      }
      try {
        const JI = await async function(II) {
          var JI;
          const {
            appId: iI,
            apiKey: pI
          } = II, rI = {
            method: "GET",
            headers: nJ(pI)
          }, mI = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", iI), EI = await fetch(mI, rI);
          if (200 !== EI.status && 304 !== EI.status) {
            let II = "";
            try {
              const iI = await EI.json();
              (null === (JI = iI.error) || void 0 === JI ? void 0 : JI.message) && (II = iI.error.message)
            } catch (gI) {}
            throw qJ.create("config-fetch-failed", {
              httpStatus: EI.status,
              responseMessage: II
            })
          }
          return EI.json()
        }(II);
        return EI.deleteThrottleMetadata(wI), JI
      } catch (uI) {
        const JI = uI;
        if (! function(II) {
            if (!(II instanceof mI.i) || !II.customData) return !1;
            const JI = Number(II.customData.httpStatus);
            return 429 === JI || 500 === JI || 503 === JI || 504 === JI
          }(JI)) {
          if (EI.deleteThrottleMetadata(wI), MI) return XJ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${MI} provided in the "measurementId" field in the local Firebase config. [${null===JI||void 0===JI?void 0:JI.message}]`), {
            appId: wI,
            measurementId: MI
          };
          throw uI
        }
        const pI = 503 === Number(null === (gI = null === JI || void 0 === JI ? void 0 : JI.customData) || void 0 === gI ? void 0 : gI.httpStatus) ? (0, mI.w)(rI, EI.intervalMillis, 30) : (0, mI.w)(rI, EI.intervalMillis),
          xI = {
            throttleEndTimeMillis: Date.now() + pI,
            backoffCount: rI + 1
          };
        return EI.setThrottleMetadata(wI, xI), XJ.debug(`Calling attemptFetch again in ${pI} millis`), FJ(II, xI, iI, EI)
      }
    }
    class NJ {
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
    let AJ, VJ;

    function bJ(II) {
      VJ = II
    }

    function WJ(II) {
      AJ = II
    }
    async function GJ(II, JI, iI, pI, rI, EI, gI) {
      var wI;
      const MI = CJ(II);
      MI.then((JI => {
        iI[JI.measurementId] = JI.appId, II.options.measurementId && JI.measurementId !== II.options.measurementId && XJ.warn(`The measurement ID in the local Firebase config (${II.options.measurementId}) does not match the measurement ID fetched from the server (${JI.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((II => XJ.error(II))), JI.push(MI);
      const uI = async function() {
        if (!(0, mI.Y)()) return XJ.warn(qJ.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, mI.jb)()
        } catch (II) {
          return XJ.warn(qJ.create("indexeddb-unavailable", {
            errorInfo: null === II || void 0 === II ? void 0 : II.toString()
          }).message), !1
        }
        return !0
      }().then((II => II ? pI.getId() : void 0)), [xI, kI] = await Promise.all([MI, uI]);
      (function(II) {
        const JI = window.document.getElementsByTagName("script");
        for (const iI of Object.values(JI))
          if (iI.src && iI.src.includes(LJ) && iI.src.includes(II)) return iI;
        return null
      })(EI) || KJ(EI, xI.measurementId), VJ && (rI("consent", "default", VJ), bJ(void 0)), rI("js", new Date);
      const eI = null !== (wI = null === gI || void 0 === gI ? void 0 : gI.config) && void 0 !== wI ? wI : {};
      return eI.origin = "firebase", eI.update = !0, null != kI && (eI.firebase_id = kI), rI("config", xI.measurementId, eI), AJ && (rI("set", AJ), WJ(void 0)), xI.measurementId
    }
    class jJ {
      constructor(II) {
        this.app = II
      }
      _delete() {
        return delete oJ[this.app.options.appId], Promise.resolve()
      }
    }
    let oJ = {},
      fJ = [];
    const sJ = {};
    let tJ, SJ, TJ = "dataLayer",
      dJ = "gtag",
      aJ = !1;

    function OJ(II) {
      if (aJ) throw qJ.create("already-initialized");
      II.dataLayerName && (TJ = II.dataLayerName), II.gtagName && (dJ = II.gtagName)
    }

    function YJ(II, JI, iI) {
      ! function() {
        const II = [];
        if ((0, mI.R)() && II.push("This is a browser extension environment."), (0, mI.m)() || II.push("Cookies are not available."), II.length > 0) {
          const JI = II.map(((II, JI) => `(${JI+1}) ${II}`)).join(" "),
            iI = qJ.create("invalid-analytics-context", {
              errorInfo: JI
            });
          XJ.warn(iI.message)
        }
      }();
      const pI = II.options.appId;
      if (!pI) throw qJ.create("no-app-id");
      if (!II.options.apiKey) {
        if (!II.options.measurementId) throw qJ.create("no-api-key");
        XJ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${II.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != oJ[pI]) throw qJ.create("already-exists", {
        id: pI
      });
      if (!aJ) {
        ! function(II) {
          let JI = [];
          Array.isArray(window[II]) ? JI = window[II] : window[II] = JI
        }(TJ);
        const {
          wrappedGtag: II,
          gtagCore: JI
        } = function(II, JI, iI, pI, rI) {
          let mI = function() {
            for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
            window[pI].push(arguments)
          };
          return window[rI] && "function" === typeof window[rI] && (mI = window[rI]), window[rI] = yJ(mI, II, JI, iI), {
            gtagCore: mI,
            wrappedGtag: window[rI]
          }
        }(oJ, fJ, sJ, TJ, dJ);
        SJ = II, tJ = JI, aJ = !0
      }
      oJ[pI] = GJ(II, fJ, sJ, JI, tJ, TJ, iI);
      return new jJ(II)
    }

    function RJ() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, pI.J)();
      II = (0, mI.O)(II);
      const JI = (0, pI.w)(II, DJ);
      return JI.isInitialized() ? JI.getImmediate() : QJ(II)
    }

    function QJ(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const iI = (0, pI.w)(II, DJ);
      if (iI.isInitialized()) {
        const II = iI.getImmediate();
        if ((0, mI.B)(JI, iI.getOptions())) return II;
        throw qJ.create("already-initialized")
      }
      return iI.initialize({
        options: JI
      })
    }
    async function UJ() {
      if ((0, mI.R)()) return !1;
      if (!(0, mI.m)()) return !1;
      if (!(0, mI.Y)()) return !1;
      try {
        return await (0, mI.jb)()
      } catch (II) {
        return !1
      }
    }

    function lJ(II, JI, iI) {
      II = (0, mI.O)(II), async function(II, JI, iI, pI) {
        if (pI && pI.global) return II("set", {
          screen_name: iI
        }), Promise.resolve();
        II("config", await JI, {
          update: !0,
          screen_name: iI
        })
      }(SJ, oJ[II.app.options.appId], JI, iI).catch((II => XJ.error(II)))
    }
    async function vJ(II) {
      return II = (0, mI.O)(II), async function(II, JI) {
        const iI = await JI;
        return new Promise(((JI, pI) => {
          II("get", iI, "client_id", (II => {
            II || pI(qJ.create("no-client-id")), JI(II)
          }))
        }))
      }(SJ, oJ[II.app.options.appId])
    }

    function zJ(II, JI, iI) {
      II = (0, mI.O)(II), async function(II, JI, iI, pI) {
        if (pI && pI.global) return II("set", {
          user_id: iI
        }), Promise.resolve();
        II("config", await JI, {
          update: !0,
          user_id: iI
        })
      }(SJ, oJ[II.app.options.appId], JI, iI).catch((II => XJ.error(II)))
    }

    function BJ(II, JI, iI) {
      II = (0, mI.O)(II), async function(II, JI, iI, pI) {
        if (pI && pI.global) {
          const JI = {};
          for (const II of Object.keys(iI)) JI[`user_properties.${II}`] = iI[II];
          return II("set", JI), Promise.resolve()
        }
        II("config", await JI, {
          update: !0,
          user_properties: iI
        })
      }(SJ, oJ[II.app.options.appId], JI, iI).catch((II => XJ.error(II)))
    }

    function Ii(II, JI) {
      II = (0, mI.O)(II), async function(II, JI) {
        const iI = await II;
        window[`ga-disable-${iI}`] = !JI
      }(oJ[II.app.options.appId], JI).catch((II => XJ.error(II)))
    }

    function Ji(II) {
      SJ ? SJ("set", II) : WJ(II)
    }

    function ii(II, JI, iI, pI) {
      II = (0, mI.O)(II), async function(II, JI, iI, pI, rI) {
        if (rI && rI.global) II("event", iI, pI);
        else {
          const rI = await JI;
          II("event", iI, Object.assign(Object.assign({}, pI), {
            send_to: rI
          }))
        }
      }(SJ, oJ[II.app.options.appId], JI, iI, pI).catch((II => XJ.error(II)))
    }

    function ri(II) {
      SJ ? SJ("consent", "update", II) : bJ(II)
    }
    const mi = "@firebase/analytics",
      Ei = "0.10.0";
    (0, pI.z)(new EI.f(DJ, ((II, JI) => {
      let {
        options: iI
      } = JI;
      return YJ(II.getProvider("app").getImmediate(), II.getProvider("installations-internal").getImmediate(), iI)
    }), "PUBLIC")), (0, pI.z)(new EI.f("analytics-internal", (function(II) {
      try {
        const JI = II.getProvider(DJ).getImmediate();
        return {
          logEvent: (II, iI, pI) => ii(JI, II, iI, pI)
        }
      } catch (JI) {
        throw qJ.create("interop-component-reg-failed", {
          reason: JI
        })
      }
    }), "PRIVATE")), (0, pI.O)(mi, Ei), (0, pI.O)(mi, Ei, "esm2017")
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);