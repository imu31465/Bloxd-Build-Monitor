/*! For license information please see tjvbl.331.57bfbc58.chunk.js.LICENSE.txt */
export const id = 331;
export const ids = [331];
export const modules = {
  43994: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      getAnalytics: () => jc,
      getGoogleAnalyticsClientId: () => gc,
      initializeAnalytics: () => Nc,
      isSupported: () => wc,
      logEvent: () => II,
      setAnalyticsCollectionEnabled: () => FI,
      setConsent: () => KI,
      setCurrentScreen: () => Ec,
      setDefaultEventParameters: () => cI,
      setUserId: () => Wc,
      setUserProperties: () => vc,
      settings: () => nc
    });
    var KF = IF(43965),
      sF = IF(43985),
      AF = IF(43977),
      uF = IF(43971);
    let iF, bF;
    const oF = new WeakMap,
      rF = new WeakMap,
      GF = new WeakMap,
      kF = new WeakMap,
      QF = new WeakMap;
    let YF = {
      get(FF, cF, IF) {
        if (FF instanceof IDBTransaction) {
          if ("done" === cF) return rF.get(FF);
          if ("objectStoreNames" === cF) return FF.objectStoreNames || GF.get(FF);
          if ("store" === cF) return IF.objectStoreNames[1] ? void 0 : IF.objectStore(IF.objectStoreNames[0])
        }
        return JF(FF[cF])
      },
      set: (FF, cF, IF) => (FF[cF] = IF, !0),
      has: (FF, cF) => FF instanceof IDBTransaction && ("done" === cF || "store" === cF) || cF in FF
    };

    function zF(FF) {
      return FF !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (bF || (bF = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(FF) ? function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        return FF.apply(SF(this), IF), JF(oF.get(this))
      } : function() {
        for (var cF = arguments.length, IF = new Array(cF), KF = 0; KF < cF; KF++) IF[KF] = arguments[KF];
        return JF(FF.apply(SF(this), IF))
      } : function(cF) {
        for (var IF = arguments.length, KF = new Array(IF > 1 ? IF - 1 : 0), sF = 1; sF < IF; sF++) KF[sF - 1] = arguments[sF];
        const AF = FF.call(SF(this), cF, ...KF);
        return GF.set(AF, cF.sort ? cF.sort() : [cF]), JF(AF)
      }
    }

    function BF(FF) {
      return "function" === typeof FF ? zF(FF) : (FF instanceof IDBTransaction && function(FF) {
        if (rF.has(FF)) return;
        const cF = new Promise(((cF, IF) => {
          const KF = () => {
              FF.removeEventListener("complete", sF), FF.removeEventListener("error", AF), FF.removeEventListener("abort", AF)
            },
            sF = () => {
              cF(), KF()
            },
            AF = () => {
              IF(FF.error || new DOMException("AbortError", "AbortError")), KF()
            };
          FF.addEventListener("complete", sF), FF.addEventListener("error", AF), FF.addEventListener("abort", AF)
        }));
        rF.set(FF, cF)
      }(FF), cF = FF, (iF || (iF = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((FF => cF instanceof FF)) ? new Proxy(FF, YF) : FF);
      var cF
    }

    function JF(FF) {
      if (FF instanceof IDBRequest) return function(FF) {
        const cF = new Promise(((cF, IF) => {
          const KF = () => {
              FF.removeEventListener("success", sF), FF.removeEventListener("error", AF)
            },
            sF = () => {
              cF(JF(FF.result)), KF()
            },
            AF = () => {
              IF(FF.error), KF()
            };
          FF.addEventListener("success", sF), FF.addEventListener("error", AF)
        }));
        return cF.then((cF => {
          cF instanceof IDBCursor && oF.set(cF, FF)
        })).catch((() => {})), QF.set(cF, FF), cF
      }(FF);
      if (kF.has(FF)) return kF.get(FF);
      const cF = BF(FF);
      return cF !== FF && (kF.set(FF, cF), QF.set(cF, FF)), cF
    }
    const SF = FF => QF.get(FF);
    const VF = ["get", "getKey", "getAll", "getAllKeys", "count"],
      tF = ["put", "add", "delete", "clear"],
      RF = new Map;

    function pF(FF, cF) {
      if (!(FF instanceof IDBDatabase) || cF in FF || "string" !== typeof cF) return;
      if (RF.get(cF)) return RF.get(cF);
      const IF = cF.replace(/FromIndex$/, ""),
        KF = cF !== IF,
        sF = tF.includes(IF);
      if (!(IF in (KF ? IDBIndex : IDBObjectStore).prototype) || !sF && !VF.includes(IF)) return;
      const AF = async function(FF) {
        const cF = this.transaction(FF, sF ? "readwrite" : "readonly");
        let AF = cF.store;
        for (var uF = arguments.length, iF = new Array(uF > 1 ? uF - 1 : 0), bF = 1; bF < uF; bF++) iF[bF - 1] = arguments[bF];
        return KF && (AF = AF.index(iF.shift())), (await Promise.all([AF[IF](...iF), sF && cF.done]))[0]
      };
      return RF.set(cF, AF), AF
    }
    YF = (FF => ({
      ...FF,
      get: (cF, IF, KF) => pF(cF, IF) || FF.get(cF, IF, KF),
      has: (cF, IF) => !!pF(cF, IF) || FF.has(cF, IF)
    }))(YF);
    const fF = "@firebase/installations",
      MF = "0.6.4",
      eF = 1e4,
      DF = `w:${MF}`,
      LF = "FIS_v2",
      CF = 36e5,
      xF = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      aF = new AF.c("installations", "Installations", xF);

    function qF(FF) {
      return FF instanceof AF.f && FF.code.includes("request-failed")
    }

    function PF(FF) {
      let {
        projectId: cF
      } = FF;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${cF}/installations`
    }

    function TF(FF) {
      return {
        token: FF.token,
        requestStatus: 2,
        expiresIn: (cF = FF.expiresIn, Number(cF.replace("s", "000"))),
        creationTime: Date.now()
      };
      var cF
    }
    async function dF(FF, cF) {
      const IF = (await cF.json()).error;
      return aF.create("request-failed", {
        requestName: FF,
        serverCode: IF.code,
        serverMessage: IF.message,
        serverStatus: IF.status
      })
    }

    function XF(FF) {
      let {
        apiKey: cF
      } = FF;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": cF
      })
    }

    function yF(FF, cF) {
      let {
        refreshToken: IF
      } = cF;
      const KF = XF(FF);
      return KF.append("Authorization", function(FF) {
        return `${LF} ${FF}`
      }(IF)), KF
    }
    async function lF(FF) {
      const cF = await FF();
      return cF.status >= 500 && cF.status < 600 ? FF() : cF
    }

    function HF(FF) {
      return new Promise((cF => {
        setTimeout(cF, FF)
      }))
    }
    const OF = /^[cdef][\w-]{21}$/;

    function UF() {
      try {
        const FF = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(FF), FF[0] = 112 + FF[0] % 16;
        const cF = function(FF) {
          const cF = (IF = FF, btoa(String.fromCharCode(...IF)).replace(/\+/g, "-").replace(/\//g, "_"));
          var IF;
          return cF.substr(0, 22)
        }(FF);
        return OF.test(cF) ? cF : ""
      } catch (FF) {
        return ""
      }
    }

    function hF(FF) {
      return `${FF.appName}!${FF.appId}`
    }
    const mF = new Map;

    function nF(FF, cF) {
      const IF = hF(FF);
      ZF(IF, cF),
        function(FF, cF) {
          const IF = NF();
          IF && IF.postMessage({
            key: FF,
            fid: cF
          });
          wF()
        }(IF, cF)
    }

    function ZF(FF, cF) {
      const IF = mF.get(FF);
      if (IF)
        for (const KF of IF) KF(cF)
    }
    let jF = null;

    function NF() {
      return !jF && "BroadcastChannel" in self && (jF = new BroadcastChannel("[Firebase] FID Change"), jF.onmessage = FF => {
        ZF(FF.data.key, FF.data.fid)
      }), jF
    }

    function wF() {
      0 === mF.size && jF && (jF.close(), jF = null)
    }
    const EF = "firebase-installations-store";
    let gF = null;

    function WF() {
      return gF || (gF = function(FF, cF) {
        let {
          blocked: IF,
          upgrade: KF,
          blocking: sF,
          terminated: AF
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const uF = indexedDB.open(FF, cF),
          iF = JF(uF);
        return KF && uF.addEventListener("upgradeneeded", (FF => {
          KF(JF(uF.result), FF.oldVersion, FF.newVersion, JF(uF.transaction))
        })), IF && uF.addEventListener("blocked", (() => IF())), iF.then((FF => {
          AF && FF.addEventListener("close", (() => AF())), sF && FF.addEventListener("versionchange", (() => sF()))
        })).catch((() => {})), iF
      }("firebase-installations-database", 1, {
        upgrade: (FF, cF) => {
          if (0 === cF) FF.createObjectStore(EF)
        }
      })), gF
    }
    async function vF(FF, cF) {
      const IF = hF(FF),
        KF = (await WF()).transaction(EF, "readwrite"),
        sF = KF.objectStore(EF),
        AF = await sF.get(IF);
      return await sF.put(cF, IF), await KF.done, AF && AF.fid === cF.fid || nF(FF, cF.fid), cF
    }
    async function Fc(FF) {
      const cF = hF(FF),
        IF = (await WF()).transaction(EF, "readwrite");
      await IF.objectStore(EF).delete(cF), await IF.done
    }
    async function cc(FF, cF) {
      const IF = hF(FF),
        KF = (await WF()).transaction(EF, "readwrite"),
        sF = KF.objectStore(EF),
        AF = await sF.get(IF),
        uF = cF(AF);
      return void 0 === uF ? await sF.delete(IF) : await sF.put(uF, IF), await KF.done, !uF || AF && AF.fid === uF.fid || nF(FF, uF.fid), uF
    }
    async function Ic(FF) {
      let cF;
      const IF = await cc(FF.appConfig, (IF => {
        const KF = function(FF) {
            const cF = FF || {
              fid: UF(),
              registrationStatus: 0
            };
            return Ac(cF)
          }(IF),
          sF = function(FF, cF) {
            if (0 === cF.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: cF,
                  registrationPromise: Promise.reject(aF.create("app-offline"))
                }
              }
              const IF = {
                  fid: cF.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                KF = async function(FF, cF) {
                  try {
                    const IF = await async function(FF, cF) {
                      let {
                        appConfig: IF,
                        heartbeatServiceProvider: KF
                      } = FF, {
                        fid: sF
                      } = cF;
                      const AF = PF(IF),
                        uF = XF(IF),
                        iF = KF.getImmediate({
                          optional: !0
                        });
                      if (iF) {
                        const FF = await iF.getHeartbeatsHeader();
                        FF && uF.append("x-firebase-client", FF)
                      }
                      const bF = {
                          fid: sF,
                          authVersion: LF,
                          appId: IF.appId,
                          sdkVersion: DF
                        },
                        oF = {
                          method: "POST",
                          headers: uF,
                          body: JSON.stringify(bF)
                        },
                        rF = await lF((() => fetch(AF, oF)));
                      if (rF.ok) {
                        const FF = await rF.json();
                        return {
                          fid: FF.fid || sF,
                          registrationStatus: 2,
                          refreshToken: FF.refreshToken,
                          authToken: TF(FF.authToken)
                        }
                      }
                      throw await dF("Create Installation", rF)
                    }(FF, cF);
                    return vF(FF.appConfig, IF)
                  } catch (IF) {
                    throw qF(IF) && 409 === IF.customData.serverCode ? await Fc(FF.appConfig) : await vF(FF.appConfig, {
                      fid: cF.fid,
                      registrationStatus: 0
                    }), IF
                  }
                }(FF, IF);
              return {
                installationEntry: IF,
                registrationPromise: KF
              }
            }
            return 1 === cF.registrationStatus ? {
              installationEntry: cF,
              registrationPromise: Kc(FF)
            } : {
              installationEntry: cF
            }
          }(FF, KF);
        return cF = sF.registrationPromise, sF.installationEntry
      }));
      return "" === IF.fid ? {
        installationEntry: await cF
      } : {
        installationEntry: IF,
        registrationPromise: cF
      }
    }
    async function Kc(FF) {
      let cF = await sc(FF.appConfig);
      for (; 1 === cF.registrationStatus;) await HF(100), cF = await sc(FF.appConfig);
      if (0 === cF.registrationStatus) {
        const {
          installationEntry: cF,
          registrationPromise: IF
        } = await Ic(FF);
        return IF || cF
      }
      return cF
    }

    function sc(FF) {
      return cc(FF, (FF => {
        if (!FF) throw aF.create("installation-not-found");
        return Ac(FF)
      }))
    }

    function Ac(FF) {
      return 1 === (cF = FF).registrationStatus && cF.registrationTime + eF < Date.now() ? {
        fid: FF.fid,
        registrationStatus: 0
      } : FF;
      var cF
    }
    async function uc(FF, cF) {
      let {
        appConfig: IF,
        heartbeatServiceProvider: KF
      } = FF;
      const sF = function(FF, cF) {
          let {
            fid: IF
          } = cF;
          return `${PF(FF)}/${IF}/authTokens:generate`
        }(IF, cF),
        AF = yF(IF, cF),
        uF = KF.getImmediate({
          optional: !0
        });
      if (uF) {
        const FF = await uF.getHeartbeatsHeader();
        FF && AF.append("x-firebase-client", FF)
      }
      const iF = {
          installation: {
            sdkVersion: DF,
            appId: IF.appId
          }
        },
        bF = {
          method: "POST",
          headers: AF,
          body: JSON.stringify(iF)
        },
        oF = await lF((() => fetch(sF, bF)));
      if (oF.ok) {
        return TF(await oF.json())
      }
      throw await dF("Generate Auth Token", oF)
    }
    async function ic(FF) {
      let cF, IF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const KF = await cc(FF.appConfig, (KF => {
        if (!oc(KF)) throw aF.create("not-registered");
        const sF = KF.authToken;
        if (!IF && function(FF) {
            return 2 === FF.requestStatus && ! function(FF) {
              const cF = Date.now();
              return cF < FF.creationTime || FF.creationTime + FF.expiresIn < cF + CF
            }(FF)
          }(sF)) return KF;
        if (1 === sF.requestStatus) return cF = async function(FF, cF) {
          let IF = await bc(FF.appConfig);
          for (; 1 === IF.authToken.requestStatus;) await HF(100), IF = await bc(FF.appConfig);
          const KF = IF.authToken;
          return 0 === KF.requestStatus ? ic(FF, cF) : KF
        }(FF, IF), KF;
        {
          if (!navigator.onLine) throw aF.create("app-offline");
          const IF = function(FF) {
            const cF = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, FF), {
              authToken: cF
            })
          }(KF);
          return cF = async function(FF, cF) {
            try {
              const IF = await uc(FF, cF),
                KF = Object.assign(Object.assign({}, cF), {
                  authToken: IF
                });
              return await vF(FF.appConfig, KF), IF
            } catch (IF) {
              if (!qF(IF) || 401 !== IF.customData.serverCode && 404 !== IF.customData.serverCode) {
                const IF = Object.assign(Object.assign({}, cF), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await vF(FF.appConfig, IF)
              } else await Fc(FF.appConfig);
              throw IF
            }
          }(FF, IF), IF
        }
      }));
      return cF ? await cF : KF.authToken
    }

    function bc(FF) {
      return cc(FF, (FF => {
        if (!oc(FF)) throw aF.create("not-registered");
        const cF = FF.authToken;
        return 1 === (IF = cF).requestStatus && IF.requestTime + eF < Date.now() ? Object.assign(Object.assign({}, FF), {
          authToken: {
            requestStatus: 0
          }
        }) : FF;
        var IF
      }))
    }

    function oc(FF) {
      return void 0 !== FF && 2 === FF.registrationStatus
    }
    async function rc(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const IF = FF;
      await async function(FF) {
        const {
          registrationPromise: cF
        } = await Ic(FF);
        cF && await cF
      }(IF);
      return (await ic(IF, cF)).token
    }

    function Gc(FF) {
      return aF.create("missing-app-config-values", {
        valueName: FF
      })
    }
    const kc = "installations",
      Qc = FF => {
        const cF = FF.getProvider("app").getImmediate(),
          IF = function(FF) {
            if (!FF || !FF.options) throw Gc("App Configuration");
            if (!FF.name) throw Gc("App Name");
            const cF = ["projectId", "apiKey", "appId"];
            for (const IF of cF)
              if (!FF.options[IF]) throw Gc(IF);
            return {
              appName: FF.name,
              projectId: FF.options.projectId,
              apiKey: FF.options.apiKey,
              appId: FF.options.appId
            }
          }(cF);
        return {
          app: cF,
          appConfig: IF,
          heartbeatServiceProvider: (0, KF.u)(cF, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Yc = FF => {
        const cF = FF.getProvider("app").getImmediate(),
          IF = (0, KF.u)(cF, kc).getImmediate();
        return {
          getId: () => async function(FF) {
            const cF = FF,
              {
                installationEntry: IF,
                registrationPromise: KF
              } = await Ic(cF);
            return KF ? KF.catch(console.error) : ic(cF).catch(console.error), IF.fid
          }(IF),
          getToken: FF => rc(IF, FF)
        }
      };
    (0, KF.y)(new uF.f(kc, Qc, "PUBLIC")), (0, KF.y)(new uF.f("installations-internal", Yc, "PRIVATE")), (0, KF.Q)(fF, MF), (0, KF.Q)(fF, MF, "esm2017");
    const zc = "analytics",
      Bc = "https://www.googletagmanager.com/gtag/js",
      Jc = new sF.g("@firebase/analytics"),
      Sc = {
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
      Vc = new AF.c("analytics", "Analytics", Sc);

    function tc(FF) {
      if (!FF.startsWith(Bc)) {
        const cF = Vc.create("invalid-gtag-resource", {
          gtagURL: FF
        });
        return Jc.warn(cF.message), ""
      }
      return FF
    }

    function Rc(FF) {
      return Promise.all(FF.map((FF => FF.catch((FF => FF)))))
    }

    function pc(FF, cF) {
      const IF = function(FF, cF) {
          let IF;
          return window.trustedTypes && (IF = window.trustedTypes.createPolicy(FF, cF)), IF
        }("firebase-js-sdk-policy", {
          createScriptURL: tc
        }),
        KF = document.createElement("script"),
        sF = `${Bc}?l=${FF}&id=${cF}`;
      KF.src = IF ? null === IF || void 0 === IF ? void 0 : IF.createScriptURL(sF) : sF, KF.async = !0, document.head.appendChild(KF)
    }

    function fc(FF, cF, IF, KF) {
      return async function(sF) {
        try {
          for (var AF = arguments.length, uF = new Array(AF > 1 ? AF - 1 : 0), iF = 1; iF < AF; iF++) uF[iF - 1] = arguments[iF];
          if ("event" === sF) {
            const [KF, sF] = uF;
            await async function(FF, cF, IF, KF, sF) {
              try {
                let AF = [];
                if (sF && sF.send_to) {
                  let FF = sF.send_to;
                  Array.isArray(FF) || (FF = [FF]);
                  const KF = await Rc(IF);
                  for (const IF of FF) {
                    const FF = KF.find((FF => FF.measurementId === IF)),
                      sF = FF && cF[FF.appId];
                    if (!sF) {
                      AF = [];
                      break
                    }
                    AF.push(sF)
                  }
                }
                0 === AF.length && (AF = Object.values(cF)), await Promise.all(AF), FF("event", KF, sF || {})
              } catch (AF) {
                Jc.error(AF)
              }
            }(FF, cF, IF, KF, sF)
          } else if ("config" === sF) {
            const [sF, AF] = uF;
            await async function(FF, cF, IF, KF, sF, AF) {
              const uF = KF[sF];
              try {
                if (uF) await cF[uF];
                else {
                  const FF = (await Rc(IF)).find((FF => FF.measurementId === sF));
                  FF && await cF[FF.appId]
                }
              } catch (iF) {
                Jc.error(iF)
              }
              FF("config", sF, AF)
            }(FF, cF, IF, KF, sF, AF)
          } else if ("consent" === sF) {
            const [cF] = uF;
            FF("consent", "update", cF)
          } else if ("get" === sF) {
            const [cF, IF, KF] = uF;
            FF("get", cF, IF, KF)
          } else if ("set" === sF) {
            const [cF] = uF;
            FF("set", cF)
          } else FF(sF, ...uF)
        } catch (bF) {
          Jc.error(bF)
        }
      }
    }
    const Mc = new class {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = FF, this.intervalMillis = cF
      }
      getThrottleMetadata(FF) {
        return this.throttleMetadata[FF]
      }
      setThrottleMetadata(FF, cF) {
        this.throttleMetadata[FF] = cF
      }
      deleteThrottleMetadata(FF) {
        delete this.throttleMetadata[FF]
      }
    };

    function ec(FF) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": FF
      })
    }
    async function Dc(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Mc,
        IF = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: KF,
        apiKey: sF,
        measurementId: AF
      } = FF.options;
      if (!KF) throw Vc.create("no-app-id");
      if (!sF) {
        if (AF) return {
          measurementId: AF,
          appId: KF
        };
        throw Vc.create("no-api-key")
      }
      const uF = cF.getThrottleMetadata(KF) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        iF = new Cc;
      return setTimeout((async () => {
        iF.abort()
      }), void 0 !== IF ? IF : 6e4), Lc({
        appId: KF,
        apiKey: sF,
        measurementId: AF
      }, uF, iF, cF)
    }
    async function Lc(FF, cF, IF) {
      let {
        throttleEndTimeMillis: KF,
        backoffCount: sF
      } = cF, uF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Mc;
      var iF;
      const {
        appId: bF,
        measurementId: oF
      } = FF;
      try {
        await
        function(FF, cF) {
          return new Promise(((IF, KF) => {
            const sF = Math.max(cF - Date.now(), 0),
              AF = setTimeout(IF, sF);
            FF.addEventListener((() => {
              clearTimeout(AF), KF(Vc.create("fetch-throttle", {
                throttleEndTimeMillis: cF
              }))
            }))
          }))
        }(IF, KF)
      } catch (rF) {
        if (oF) return Jc.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${oF} provided in the "measurementId" field in the local Firebase config. [${null===rF||void 0===rF?void 0:rF.message}]`), {
          appId: bF,
          measurementId: oF
        };
        throw rF
      }
      try {
        const cF = await async function(FF) {
          var cF;
          const {
            appId: IF,
            apiKey: KF
          } = FF, sF = {
            method: "GET",
            headers: ec(KF)
          }, AF = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", IF), uF = await fetch(AF, sF);
          if (200 !== uF.status && 304 !== uF.status) {
            let FF = "";
            try {
              const IF = await uF.json();
              (null === (cF = IF.error) || void 0 === cF ? void 0 : cF.message) && (FF = IF.error.message)
            } catch (iF) {}
            throw Vc.create("config-fetch-failed", {
              httpStatus: uF.status,
              responseMessage: FF
            })
          }
          return uF.json()
        }(FF);
        return uF.deleteThrottleMetadata(bF), cF
      } catch (rF) {
        const cF = rF;
        if (! function(FF) {
            if (!(FF instanceof AF.f) || !FF.customData) return !1;
            const cF = Number(FF.customData.httpStatus);
            return 429 === cF || 500 === cF || 503 === cF || 504 === cF
          }(cF)) {
          if (uF.deleteThrottleMetadata(bF), oF) return Jc.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${oF} provided in the "measurementId" field in the local Firebase config. [${null===cF||void 0===cF?void 0:cF.message}]`), {
            appId: bF,
            measurementId: oF
          };
          throw rF
        }
        const KF = 503 === Number(null === (iF = null === cF || void 0 === cF ? void 0 : cF.customData) || void 0 === iF ? void 0 : iF.httpStatus) ? (0, AF.r)(sF, uF.intervalMillis, 30) : (0, AF.r)(sF, uF.intervalMillis),
          GF = {
            throttleEndTimeMillis: Date.now() + KF,
            backoffCount: sF + 1
          };
        return uF.setThrottleMetadata(bF, GF), Jc.debug(`Calling attemptFetch again in ${KF} millis`), Lc(FF, GF, IF, uF)
      }
    }
    class Cc {
      constructor() {
        this.listeners = []
      }
      addEventListener(FF) {
        this.listeners.push(FF)
      }
      abort() {
        this.listeners.forEach((FF => FF()))
      }
    }
    let xc, ac;

    function qc(FF) {
      ac = FF
    }

    function Pc(FF) {
      xc = FF
    }
    async function Tc(FF, cF, IF, KF, sF, uF, iF) {
      var bF;
      const oF = Dc(FF);
      oF.then((cF => {
        IF[cF.measurementId] = cF.appId, FF.options.measurementId && cF.measurementId !== FF.options.measurementId && Jc.warn(`The measurement ID in the local Firebase config (${FF.options.measurementId}) does not match the measurement ID fetched from the server (${cF.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((FF => Jc.error(FF))), cF.push(oF);
      const rF = async function() {
        if (!(0, AF.Z)()) return Jc.warn(Vc.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, AF.ib)()
        } catch (FF) {
          return Jc.warn(Vc.create("indexeddb-unavailable", {
            errorInfo: null === FF || void 0 === FF ? void 0 : FF.toString()
          }).message), !1
        }
        return !0
      }().then((FF => FF ? KF.getId() : void 0)), [GF, kF] = await Promise.all([oF, rF]);
      (function(FF) {
        const cF = window.document.getElementsByTagName("script");
        for (const IF of Object.values(cF))
          if (IF.src && IF.src.includes(Bc) && IF.src.includes(FF)) return IF;
        return null
      })(uF) || pc(uF, GF.measurementId), ac && (sF("consent", "default", ac), qc(void 0)), sF("js", new Date);
      const QF = null !== (bF = null === iF || void 0 === iF ? void 0 : iF.config) && void 0 !== bF ? bF : {};
      return QF.origin = "firebase", QF.update = !0, null != kF && (QF.firebase_id = kF), sF("config", GF.measurementId, QF), xc && (sF("set", xc), Pc(void 0)), GF.measurementId
    }
    class dc {
      constructor(FF) {
        this.app = FF
      }
      _delete() {
        return delete Xc[this.app.options.appId], Promise.resolve()
      }
    }
    let Xc = {},
      yc = [];
    const lc = {};
    let Hc, Oc, Uc = "dataLayer",
      hc = "gtag",
      mc = !1;

    function nc(FF) {
      if (mc) throw Vc.create("already-initialized");
      FF.dataLayerName && (Uc = FF.dataLayerName), FF.gtagName && (hc = FF.gtagName)
    }

    function Zc(FF, cF, IF) {
      ! function() {
        const FF = [];
        if ((0, AF.T)() && FF.push("This is a browser extension environment."), (0, AF.j)() || FF.push("Cookies are not available."), FF.length > 0) {
          const cF = FF.map(((FF, cF) => `(${cF+1}) ${FF}`)).join(" "),
            IF = Vc.create("invalid-analytics-context", {
              errorInfo: cF
            });
          Jc.warn(IF.message)
        }
      }();
      const KF = FF.options.appId;
      if (!KF) throw Vc.create("no-app-id");
      if (!FF.options.apiKey) {
        if (!FF.options.measurementId) throw Vc.create("no-api-key");
        Jc.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${FF.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Xc[KF]) throw Vc.create("already-exists", {
        id: KF
      });
      if (!mc) {
        ! function(FF) {
          let cF = [];
          Array.isArray(window[FF]) ? cF = window[FF] : window[FF] = cF
        }(Uc);
        const {
          wrappedGtag: FF,
          gtagCore: cF
        } = function(FF, cF, IF, KF, sF) {
          let AF = function() {
            for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
            window[KF].push(arguments)
          };
          return window[sF] && "function" === typeof window[sF] && (AF = window[sF]), window[sF] = fc(AF, FF, cF, IF), {
            gtagCore: AF,
            wrappedGtag: window[sF]
          }
        }(Xc, yc, lc, Uc, hc);
        Oc = FF, Hc = cF, mc = !0
      }
      Xc[KF] = Tc(FF, yc, lc, cF, Hc, Uc, IF);
      return new dc(FF)
    }

    function jc() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, KF.I)();
      FF = (0, AF.O)(FF);
      const cF = (0, KF.u)(FF, zc);
      return cF.isInitialized() ? cF.getImmediate() : Nc(FF)
    }

    function Nc(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const IF = (0, KF.u)(FF, zc);
      if (IF.isInitialized()) {
        const FF = IF.getImmediate();
        if ((0, AF.y)(cF, IF.getOptions())) return FF;
        throw Vc.create("already-initialized")
      }
      return IF.initialize({
        options: cF
      })
    }
    async function wc() {
      if ((0, AF.T)()) return !1;
      if (!(0, AF.j)()) return !1;
      if (!(0, AF.Z)()) return !1;
      try {
        return await (0, AF.ib)()
      } catch (FF) {
        return !1
      }
    }

    function Ec(FF, cF, IF) {
      FF = (0, AF.O)(FF), async function(FF, cF, IF, KF) {
        if (KF && KF.global) return FF("set", {
          screen_name: IF
        }), Promise.resolve();
        FF("config", await cF, {
          update: !0,
          screen_name: IF
        })
      }(Oc, Xc[FF.app.options.appId], cF, IF).catch((FF => Jc.error(FF)))
    }
    async function gc(FF) {
      return FF = (0, AF.O)(FF), async function(FF, cF) {
        const IF = await cF;
        return new Promise(((cF, KF) => {
          FF("get", IF, "client_id", (FF => {
            FF || KF(Vc.create("no-client-id")), cF(FF)
          }))
        }))
      }(Oc, Xc[FF.app.options.appId])
    }

    function Wc(FF, cF, IF) {
      FF = (0, AF.O)(FF), async function(FF, cF, IF, KF) {
        if (KF && KF.global) return FF("set", {
          user_id: IF
        }), Promise.resolve();
        FF("config", await cF, {
          update: !0,
          user_id: IF
        })
      }(Oc, Xc[FF.app.options.appId], cF, IF).catch((FF => Jc.error(FF)))
    }

    function vc(FF, cF, IF) {
      FF = (0, AF.O)(FF), async function(FF, cF, IF, KF) {
        if (KF && KF.global) {
          const cF = {};
          for (const FF of Object.keys(IF)) cF[`user_properties.${FF}`] = IF[FF];
          return FF("set", cF), Promise.resolve()
        }
        FF("config", await cF, {
          update: !0,
          user_properties: IF
        })
      }(Oc, Xc[FF.app.options.appId], cF, IF).catch((FF => Jc.error(FF)))
    }

    function FI(FF, cF) {
      FF = (0, AF.O)(FF), async function(FF, cF) {
        const IF = await FF;
        window[`ga-disable-${IF}`] = !cF
      }(Xc[FF.app.options.appId], cF).catch((FF => Jc.error(FF)))
    }

    function cI(FF) {
      Oc ? Oc("set", FF) : Pc(FF)
    }

    function II(FF, cF, IF, KF) {
      FF = (0, AF.O)(FF), async function(FF, cF, IF, KF, sF) {
        if (sF && sF.global) FF("event", IF, KF);
        else {
          const sF = await cF;
          FF("event", IF, Object.assign(Object.assign({}, KF), {
            send_to: sF
          }))
        }
      }(Oc, Xc[FF.app.options.appId], cF, IF, KF).catch((FF => Jc.error(FF)))
    }

    function KI(FF) {
      Oc ? Oc("consent", "update", FF) : qc(FF)
    }
    const sI = "@firebase/analytics",
      AI = "0.10.0";
    (0, KF.y)(new uF.f(zc, ((FF, cF) => {
      let {
        options: IF
      } = cF;
      return Zc(FF.getProvider("app").getImmediate(), FF.getProvider("installations-internal").getImmediate(), IF)
    }), "PUBLIC")), (0, KF.y)(new uF.f("analytics-internal", (function(FF) {
      try {
        const cF = FF.getProvider(zc).getImmediate();
        return {
          logEvent: (FF, IF, KF) => II(cF, FF, IF, KF)
        }
      } catch (cF) {
        throw Vc.create("interop-component-reg-failed", {
          reason: cF
        })
      }
    }), "PRIVATE")), (0, KF.Q)(sI, AI), (0, KF.Q)(sI, AI, "esm2017")
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);