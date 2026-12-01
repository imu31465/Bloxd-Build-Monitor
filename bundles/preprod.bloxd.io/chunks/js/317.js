/*! For license information please see pvr3rl.317.53614930.chunk.js.LICENSE.txt */
export const id = 317;
export const ids = [317];
export const modules = {
  43308: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      getAnalytics: () => wj,
      getGoogleAnalyticsClientId: () => kj,
      initializeAnalytics: () => cj,
      isSupported: () => uj,
      logEvent: () => pp,
      setAnalyticsCollectionEnabled: () => Fp,
      setConsent: () => Hp,
      setCurrentScreen: () => rj,
      setDefaultEventParameters: () => jp,
      setUserId: () => Pj,
      setUserProperties: () => Nj,
      settings: () => Gj
    });
    var HF = pF(43283),
      oF = pF(43305),
      vF = pF(43296),
      WF = pF(43288);
    let tF, KF;
    const zF = new WeakMap,
      CF = new WeakMap,
      qF = new WeakMap,
      gF = new WeakMap,
      iF = new WeakMap;
    let lF = {
      get(FF, jF, pF) {
        if (FF instanceof IDBTransaction) {
          if ("done" === jF) return CF.get(FF);
          if ("objectStoreNames" === jF) return FF.objectStoreNames || qF.get(FF);
          if ("store" === jF) return pF.objectStoreNames[1] ? void 0 : pF.objectStore(pF.objectStoreNames[0])
        }
        return yF(FF[jF])
      },
      set: (FF, jF, pF) => (FF[jF] = pF, !0),
      has: (FF, jF) => FF instanceof IDBTransaction && ("done" === jF || "store" === jF) || jF in FF
    };

    function sF(FF) {
      return FF !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (KF || (KF = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(FF) ? function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        return FF.apply(JF(this), pF), yF(zF.get(this))
      } : function() {
        for (var jF = arguments.length, pF = new Array(jF), HF = 0; HF < jF; HF++) pF[HF] = arguments[HF];
        return yF(FF.apply(JF(this), pF))
      } : function(jF) {
        for (var pF = arguments.length, HF = new Array(pF > 1 ? pF - 1 : 0), oF = 1; oF < pF; oF++) HF[oF - 1] = arguments[oF];
        const vF = FF.call(JF(this), jF, ...HF);
        return qF.set(vF, jF.sort ? jF.sort() : [jF]), yF(vF)
      }
    }

    function ZF(FF) {
      return "function" === typeof FF ? sF(FF) : (FF instanceof IDBTransaction && function(FF) {
        if (CF.has(FF)) return;
        const jF = new Promise(((jF, pF) => {
          const HF = () => {
              FF.removeEventListener("complete", oF), FF.removeEventListener("error", vF), FF.removeEventListener("abort", vF)
            },
            oF = () => {
              jF(), HF()
            },
            vF = () => {
              pF(FF.error || new DOMException("AbortError", "AbortError")), HF()
            };
          FF.addEventListener("complete", oF), FF.addEventListener("error", vF), FF.addEventListener("abort", vF)
        }));
        CF.set(FF, jF)
      }(FF), jF = FF, (tF || (tF = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((FF => jF instanceof FF)) ? new Proxy(FF, lF) : FF);
      var jF
    }

    function yF(FF) {
      if (FF instanceof IDBRequest) return function(FF) {
        const jF = new Promise(((jF, pF) => {
          const HF = () => {
              FF.removeEventListener("success", oF), FF.removeEventListener("error", vF)
            },
            oF = () => {
              jF(yF(FF.result)), HF()
            },
            vF = () => {
              pF(FF.error), HF()
            };
          FF.addEventListener("success", oF), FF.addEventListener("error", vF)
        }));
        return jF.then((jF => {
          jF instanceof IDBCursor && zF.set(jF, FF)
        })).catch((() => {})), iF.set(jF, FF), jF
      }(FF);
      if (gF.has(FF)) return gF.get(FF);
      const jF = ZF(FF);
      return jF !== FF && (gF.set(FF, jF), iF.set(jF, FF)), jF
    }
    const JF = FF => iF.get(FF);
    const RF = ["get", "getKey", "getAll", "getAllKeys", "count"],
      DF = ["put", "add", "delete", "clear"],
      hF = new Map;

    function bF(FF, jF) {
      if (!(FF instanceof IDBDatabase) || jF in FF || "string" !== typeof jF) return;
      if (hF.get(jF)) return hF.get(jF);
      const pF = jF.replace(/FromIndex$/, ""),
        HF = jF !== pF,
        oF = DF.includes(pF);
      if (!(pF in (HF ? IDBIndex : IDBObjectStore).prototype) || !oF && !RF.includes(pF)) return;
      const vF = async function(FF) {
        const jF = this.transaction(FF, oF ? "readwrite" : "readonly");
        let vF = jF.store;
        for (var WF = arguments.length, tF = new Array(WF > 1 ? WF - 1 : 0), KF = 1; KF < WF; KF++) tF[KF - 1] = arguments[KF];
        return HF && (vF = vF.index(tF.shift())), (await Promise.all([vF[pF](...tF), oF && jF.done]))[0]
      };
      return hF.set(jF, vF), vF
    }
    lF = (FF => ({
      ...FF,
      get: (jF, pF, HF) => bF(jF, pF) || FF.get(jF, pF, HF),
      has: (jF, pF) => !!bF(jF, pF) || FF.has(jF, pF)
    }))(lF);
    const OF = "@firebase/installations",
      YF = "0.6.4",
      XF = 1e4,
      QF = `w:${YF}`,
      mF = "FIS_v2",
      IF = 36e5,
      MF = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      TF = new vF.e("installations", "Installations", MF);

    function LF(FF) {
      return FF instanceof vF.f && FF.code.includes("request-failed")
    }

    function xF(FF) {
      let {
        projectId: jF
      } = FF;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${jF}/installations`
    }

    function fF(FF) {
      return {
        token: FF.token,
        requestStatus: 2,
        expiresIn: (jF = FF.expiresIn, Number(jF.replace("s", "000"))),
        creationTime: Date.now()
      };
      var jF
    }
    async function aF(FF, jF) {
      const pF = (await jF.json()).error;
      return TF.create("request-failed", {
        requestName: FF,
        serverCode: pF.code,
        serverMessage: pF.message,
        serverStatus: pF.status
      })
    }

    function VF(FF) {
      let {
        apiKey: jF
      } = FF;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": jF
      })
    }

    function EF(FF, jF) {
      let {
        refreshToken: pF
      } = jF;
      const HF = VF(FF);
      return HF.append("Authorization", function(FF) {
        return `${mF} ${FF}`
      }(pF)), HF
    }
    async function dF(FF) {
      const jF = await FF();
      return jF.status >= 500 && jF.status < 600 ? FF() : jF
    }

    function nF(FF) {
      return new Promise((jF => {
        setTimeout(jF, FF)
      }))
    }
    const BF = /^[cdef][\w-]{21}$/;

    function AF() {
      try {
        const FF = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(FF), FF[0] = 112 + FF[0] % 16;
        const jF = function(FF) {
          const jF = (pF = FF, btoa(String.fromCharCode(...pF)).replace(/\+/g, "-").replace(/\//g, "_"));
          var pF;
          return jF.substr(0, 22)
        }(FF);
        return BF.test(jF) ? jF : ""
      } catch (FF) {
        return ""
      }
    }

    function UF(FF) {
      return `${FF.appName}!${FF.appId}`
    }
    const eF = new Map;

    function GF(FF, jF) {
      const pF = UF(FF);
      SF(pF, jF),
        function(FF, jF) {
          const pF = cF();
          pF && pF.postMessage({
            key: FF,
            fid: jF
          });
          uF()
        }(pF, jF)
    }

    function SF(FF, jF) {
      const pF = eF.get(FF);
      if (pF)
        for (const HF of pF) HF(jF)
    }
    let wF = null;

    function cF() {
      return !wF && "BroadcastChannel" in self && (wF = new BroadcastChannel("[Firebase] FID Change"), wF.onmessage = FF => {
        SF(FF.data.key, FF.data.fid)
      }), wF
    }

    function uF() {
      0 === eF.size && wF && (wF.close(), wF = null)
    }
    const rF = "firebase-installations-store";
    let kF = null;

    function PF() {
      return kF || (kF = function(FF, jF) {
        let {
          blocked: pF,
          upgrade: HF,
          blocking: oF,
          terminated: vF
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const WF = indexedDB.open(FF, jF),
          tF = yF(WF);
        return HF && WF.addEventListener("upgradeneeded", (FF => {
          HF(yF(WF.result), FF.oldVersion, FF.newVersion, yF(WF.transaction))
        })), pF && WF.addEventListener("blocked", (() => pF())), tF.then((FF => {
          vF && FF.addEventListener("close", (() => vF())), oF && FF.addEventListener("versionchange", (() => oF()))
        })).catch((() => {})), tF
      }("firebase-installations-database", 1, {
        upgrade: (FF, jF) => {
          if (0 === jF) FF.createObjectStore(rF)
        }
      })), kF
    }
    async function NF(FF, jF) {
      const pF = UF(FF),
        HF = (await PF()).transaction(rF, "readwrite"),
        oF = HF.objectStore(rF),
        vF = await oF.get(pF);
      return await oF.put(jF, pF), await HF.done, vF && vF.fid === jF.fid || GF(FF, jF.fid), jF
    }
    async function Fj(FF) {
      const jF = UF(FF),
        pF = (await PF()).transaction(rF, "readwrite");
      await pF.objectStore(rF).delete(jF), await pF.done
    }
    async function jj(FF, jF) {
      const pF = UF(FF),
        HF = (await PF()).transaction(rF, "readwrite"),
        oF = HF.objectStore(rF),
        vF = await oF.get(pF),
        WF = jF(vF);
      return void 0 === WF ? await oF.delete(pF) : await oF.put(WF, pF), await HF.done, !WF || vF && vF.fid === WF.fid || GF(FF, WF.fid), WF
    }
    async function pj(FF) {
      let jF;
      const pF = await jj(FF.appConfig, (pF => {
        const HF = function(FF) {
            const jF = FF || {
              fid: AF(),
              registrationStatus: 0
            };
            return vj(jF)
          }(pF),
          oF = function(FF, jF) {
            if (0 === jF.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: jF,
                  registrationPromise: Promise.reject(TF.create("app-offline"))
                }
              }
              const pF = {
                  fid: jF.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                HF = async function(FF, jF) {
                  try {
                    const pF = await async function(FF, jF) {
                      let {
                        appConfig: pF,
                        heartbeatServiceProvider: HF
                      } = FF, {
                        fid: oF
                      } = jF;
                      const vF = xF(pF),
                        WF = VF(pF),
                        tF = HF.getImmediate({
                          optional: !0
                        });
                      if (tF) {
                        const FF = await tF.getHeartbeatsHeader();
                        FF && WF.append("x-firebase-client", FF)
                      }
                      const KF = {
                          fid: oF,
                          authVersion: mF,
                          appId: pF.appId,
                          sdkVersion: QF
                        },
                        zF = {
                          method: "POST",
                          headers: WF,
                          body: JSON.stringify(KF)
                        },
                        CF = await dF((() => fetch(vF, zF)));
                      if (CF.ok) {
                        const FF = await CF.json();
                        return {
                          fid: FF.fid || oF,
                          registrationStatus: 2,
                          refreshToken: FF.refreshToken,
                          authToken: fF(FF.authToken)
                        }
                      }
                      throw await aF("Create Installation", CF)
                    }(FF, jF);
                    return NF(FF.appConfig, pF)
                  } catch (pF) {
                    throw LF(pF) && 409 === pF.customData.serverCode ? await Fj(FF.appConfig) : await NF(FF.appConfig, {
                      fid: jF.fid,
                      registrationStatus: 0
                    }), pF
                  }
                }(FF, pF);
              return {
                installationEntry: pF,
                registrationPromise: HF
              }
            }
            return 1 === jF.registrationStatus ? {
              installationEntry: jF,
              registrationPromise: Hj(FF)
            } : {
              installationEntry: jF
            }
          }(FF, HF);
        return jF = oF.registrationPromise, oF.installationEntry
      }));
      return "" === pF.fid ? {
        installationEntry: await jF
      } : {
        installationEntry: pF,
        registrationPromise: jF
      }
    }
    async function Hj(FF) {
      let jF = await oj(FF.appConfig);
      for (; 1 === jF.registrationStatus;) await nF(100), jF = await oj(FF.appConfig);
      if (0 === jF.registrationStatus) {
        const {
          installationEntry: jF,
          registrationPromise: pF
        } = await pj(FF);
        return pF || jF
      }
      return jF
    }

    function oj(FF) {
      return jj(FF, (FF => {
        if (!FF) throw TF.create("installation-not-found");
        return vj(FF)
      }))
    }

    function vj(FF) {
      return 1 === (jF = FF).registrationStatus && jF.registrationTime + XF < Date.now() ? {
        fid: FF.fid,
        registrationStatus: 0
      } : FF;
      var jF
    }
    async function Wj(FF, jF) {
      let {
        appConfig: pF,
        heartbeatServiceProvider: HF
      } = FF;
      const oF = function(FF, jF) {
          let {
            fid: pF
          } = jF;
          return `${xF(FF)}/${pF}/authTokens:generate`
        }(pF, jF),
        vF = EF(pF, jF),
        WF = HF.getImmediate({
          optional: !0
        });
      if (WF) {
        const FF = await WF.getHeartbeatsHeader();
        FF && vF.append("x-firebase-client", FF)
      }
      const tF = {
          installation: {
            sdkVersion: QF,
            appId: pF.appId
          }
        },
        KF = {
          method: "POST",
          headers: vF,
          body: JSON.stringify(tF)
        },
        zF = await dF((() => fetch(oF, KF)));
      if (zF.ok) {
        return fF(await zF.json())
      }
      throw await aF("Generate Auth Token", zF)
    }
    async function tj(FF) {
      let jF, pF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const HF = await jj(FF.appConfig, (HF => {
        if (!zj(HF)) throw TF.create("not-registered");
        const oF = HF.authToken;
        if (!pF && function(FF) {
            return 2 === FF.requestStatus && ! function(FF) {
              const jF = Date.now();
              return jF < FF.creationTime || FF.creationTime + FF.expiresIn < jF + IF
            }(FF)
          }(oF)) return HF;
        if (1 === oF.requestStatus) return jF = async function(FF, jF) {
          let pF = await Kj(FF.appConfig);
          for (; 1 === pF.authToken.requestStatus;) await nF(100), pF = await Kj(FF.appConfig);
          const HF = pF.authToken;
          return 0 === HF.requestStatus ? tj(FF, jF) : HF
        }(FF, pF), HF;
        {
          if (!navigator.onLine) throw TF.create("app-offline");
          const pF = function(FF) {
            const jF = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, FF), {
              authToken: jF
            })
          }(HF);
          return jF = async function(FF, jF) {
            try {
              const pF = await Wj(FF, jF),
                HF = Object.assign(Object.assign({}, jF), {
                  authToken: pF
                });
              return await NF(FF.appConfig, HF), pF
            } catch (pF) {
              if (!LF(pF) || 401 !== pF.customData.serverCode && 404 !== pF.customData.serverCode) {
                const pF = Object.assign(Object.assign({}, jF), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await NF(FF.appConfig, pF)
              } else await Fj(FF.appConfig);
              throw pF
            }
          }(FF, pF), pF
        }
      }));
      return jF ? await jF : HF.authToken
    }

    function Kj(FF) {
      return jj(FF, (FF => {
        if (!zj(FF)) throw TF.create("not-registered");
        const jF = FF.authToken;
        return 1 === (pF = jF).requestStatus && pF.requestTime + XF < Date.now() ? Object.assign(Object.assign({}, FF), {
          authToken: {
            requestStatus: 0
          }
        }) : FF;
        var pF
      }))
    }

    function zj(FF) {
      return void 0 !== FF && 2 === FF.registrationStatus
    }
    async function Cj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const pF = FF;
      await async function(FF) {
        const {
          registrationPromise: jF
        } = await pj(FF);
        jF && await jF
      }(pF);
      return (await tj(pF, jF)).token
    }

    function qj(FF) {
      return TF.create("missing-app-config-values", {
        valueName: FF
      })
    }
    const gj = "installations",
      ij = FF => {
        const jF = FF.getProvider("app").getImmediate(),
          pF = function(FF) {
            if (!FF || !FF.options) throw qj("App Configuration");
            if (!FF.name) throw qj("App Name");
            const jF = ["projectId", "apiKey", "appId"];
            for (const pF of jF)
              if (!FF.options[pF]) throw qj(pF);
            return {
              appName: FF.name,
              projectId: FF.options.projectId,
              apiKey: FF.options.apiKey,
              appId: FF.options.appId
            }
          }(jF);
        return {
          app: jF,
          appConfig: pF,
          heartbeatServiceProvider: (0, HF.u)(jF, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      lj = FF => {
        const jF = FF.getProvider("app").getImmediate(),
          pF = (0, HF.u)(jF, gj).getImmediate();
        return {
          getId: () => async function(FF) {
            const jF = FF,
              {
                installationEntry: pF,
                registrationPromise: HF
              } = await pj(jF);
            return HF ? HF.catch(console.error) : tj(jF).catch(console.error), pF.fid
          }(pF),
          getToken: FF => Cj(pF, FF)
        }
      };
    (0, HF.v)(new WF.h(gj, ij, "PUBLIC")), (0, HF.v)(new WF.h("installations-internal", lj, "PRIVATE")), (0, HF.M)(OF, YF), (0, HF.M)(OF, YF, "esm2017");
    const sj = "analytics",
      Zj = "https://www.googletagmanager.com/gtag/js",
      yj = new oF.d("@firebase/analytics"),
      Jj = {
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
      Rj = new vF.e("analytics", "Analytics", Jj);

    function Dj(FF) {
      if (!FF.startsWith(Zj)) {
        const jF = Rj.create("invalid-gtag-resource", {
          gtagURL: FF
        });
        return yj.warn(jF.message), ""
      }
      return FF
    }

    function hj(FF) {
      return Promise.all(FF.map((FF => FF.catch((FF => FF)))))
    }

    function bj(FF, jF) {
      const pF = function(FF, jF) {
          let pF;
          return window.trustedTypes && (pF = window.trustedTypes.createPolicy(FF, jF)), pF
        }("firebase-js-sdk-policy", {
          createScriptURL: Dj
        }),
        HF = document.createElement("script"),
        oF = `${Zj}?l=${FF}&id=${jF}`;
      HF.src = pF ? null === pF || void 0 === pF ? void 0 : pF.createScriptURL(oF) : oF, HF.async = !0, document.head.appendChild(HF)
    }

    function Oj(FF, jF, pF, HF) {
      return async function(oF) {
        try {
          for (var vF = arguments.length, WF = new Array(vF > 1 ? vF - 1 : 0), tF = 1; tF < vF; tF++) WF[tF - 1] = arguments[tF];
          if ("event" === oF) {
            const [HF, oF] = WF;
            await async function(FF, jF, pF, HF, oF) {
              try {
                let vF = [];
                if (oF && oF.send_to) {
                  let FF = oF.send_to;
                  Array.isArray(FF) || (FF = [FF]);
                  const HF = await hj(pF);
                  for (const pF of FF) {
                    const FF = HF.find((FF => FF.measurementId === pF)),
                      oF = FF && jF[FF.appId];
                    if (!oF) {
                      vF = [];
                      break
                    }
                    vF.push(oF)
                  }
                }
                0 === vF.length && (vF = Object.values(jF)), await Promise.all(vF), FF("event", HF, oF || {})
              } catch (vF) {
                yj.error(vF)
              }
            }(FF, jF, pF, HF, oF)
          } else if ("config" === oF) {
            const [oF, vF] = WF;
            await async function(FF, jF, pF, HF, oF, vF) {
              const WF = HF[oF];
              try {
                if (WF) await jF[WF];
                else {
                  const FF = (await hj(pF)).find((FF => FF.measurementId === oF));
                  FF && await jF[FF.appId]
                }
              } catch (tF) {
                yj.error(tF)
              }
              FF("config", oF, vF)
            }(FF, jF, pF, HF, oF, vF)
          } else if ("consent" === oF) {
            const [jF] = WF;
            FF("consent", "update", jF)
          } else if ("get" === oF) {
            const [jF, pF, HF] = WF;
            FF("get", jF, pF, HF)
          } else if ("set" === oF) {
            const [jF] = WF;
            FF("set", jF)
          } else FF(oF, ...WF)
        } catch (KF) {
          yj.error(KF)
        }
      }
    }
    const Yj = new class {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = FF, this.intervalMillis = jF
      }
      getThrottleMetadata(FF) {
        return this.throttleMetadata[FF]
      }
      setThrottleMetadata(FF, jF) {
        this.throttleMetadata[FF] = jF
      }
      deleteThrottleMetadata(FF) {
        delete this.throttleMetadata[FF]
      }
    };

    function Xj(FF) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": FF
      })
    }
    async function Qj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yj,
        pF = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: HF,
        apiKey: oF,
        measurementId: vF
      } = FF.options;
      if (!HF) throw Rj.create("no-app-id");
      if (!oF) {
        if (vF) return {
          measurementId: vF,
          appId: HF
        };
        throw Rj.create("no-api-key")
      }
      const WF = jF.getThrottleMetadata(HF) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        tF = new Ij;
      return setTimeout((async () => {
        tF.abort()
      }), void 0 !== pF ? pF : 6e4), mj({
        appId: HF,
        apiKey: oF,
        measurementId: vF
      }, WF, tF, jF)
    }
    async function mj(FF, jF, pF) {
      let {
        throttleEndTimeMillis: HF,
        backoffCount: oF
      } = jF, WF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Yj;
      var tF;
      const {
        appId: KF,
        measurementId: zF
      } = FF;
      try {
        await
        function(FF, jF) {
          return new Promise(((pF, HF) => {
            const oF = Math.max(jF - Date.now(), 0),
              vF = setTimeout(pF, oF);
            FF.addEventListener((() => {
              clearTimeout(vF), HF(Rj.create("fetch-throttle", {
                throttleEndTimeMillis: jF
              }))
            }))
          }))
        }(pF, HF)
      } catch (CF) {
        if (zF) return yj.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${zF} provided in the "measurementId" field in the local Firebase config. [${null===CF||void 0===CF?void 0:CF.message}]`), {
          appId: KF,
          measurementId: zF
        };
        throw CF
      }
      try {
        const jF = await async function(FF) {
          var jF;
          const {
            appId: pF,
            apiKey: HF
          } = FF, oF = {
            method: "GET",
            headers: Xj(HF)
          }, vF = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", pF), WF = await fetch(vF, oF);
          if (200 !== WF.status && 304 !== WF.status) {
            let FF = "";
            try {
              const pF = await WF.json();
              (null === (jF = pF.error) || void 0 === jF ? void 0 : jF.message) && (FF = pF.error.message)
            } catch (tF) {}
            throw Rj.create("config-fetch-failed", {
              httpStatus: WF.status,
              responseMessage: FF
            })
          }
          return WF.json()
        }(FF);
        return WF.deleteThrottleMetadata(KF), jF
      } catch (CF) {
        const jF = CF;
        if (! function(FF) {
            if (!(FF instanceof vF.f) || !FF.customData) return !1;
            const jF = Number(FF.customData.httpStatus);
            return 429 === jF || 500 === jF || 503 === jF || 504 === jF
          }(jF)) {
          if (WF.deleteThrottleMetadata(KF), zF) return yj.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${zF} provided in the "measurementId" field in the local Firebase config. [${null===jF||void 0===jF?void 0:jF.message}]`), {
            appId: KF,
            measurementId: zF
          };
          throw CF
        }
        const HF = 503 === Number(null === (tF = null === jF || void 0 === jF ? void 0 : jF.customData) || void 0 === tF ? void 0 : tF.httpStatus) ? (0, vF.q)(oF, WF.intervalMillis, 30) : (0, vF.q)(oF, WF.intervalMillis),
          qF = {
            throttleEndTimeMillis: Date.now() + HF,
            backoffCount: oF + 1
          };
        return WF.setThrottleMetadata(KF, qF), yj.debug(`Calling attemptFetch again in ${HF} millis`), mj(FF, qF, pF, WF)
      }
    }
    class Ij {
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
    let Mj, Tj;

    function Lj(FF) {
      Tj = FF
    }

    function xj(FF) {
      Mj = FF
    }
    async function fj(FF, jF, pF, HF, oF, WF, tF) {
      var KF;
      const zF = Qj(FF);
      zF.then((jF => {
        pF[jF.measurementId] = jF.appId, FF.options.measurementId && jF.measurementId !== FF.options.measurementId && yj.warn(`The measurement ID in the local Firebase config (${FF.options.measurementId}) does not match the measurement ID fetched from the server (${jF.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((FF => yj.error(FF))), jF.push(zF);
      const CF = async function() {
        if (!(0, vF.T)()) return yj.warn(Rj.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, vF.fb)()
        } catch (FF) {
          return yj.warn(Rj.create("indexeddb-unavailable", {
            errorInfo: null === FF || void 0 === FF ? void 0 : FF.toString()
          }).message), !1
        }
        return !0
      }().then((FF => FF ? HF.getId() : void 0)), [qF, gF] = await Promise.all([zF, CF]);
      (function(FF) {
        const jF = window.document.getElementsByTagName("script");
        for (const pF of Object.values(jF))
          if (pF.src && pF.src.includes(Zj) && pF.src.includes(FF)) return pF;
        return null
      })(WF) || bj(WF, qF.measurementId), Tj && (oF("consent", "default", Tj), Lj(void 0)), oF("js", new Date);
      const iF = null !== (KF = null === tF || void 0 === tF ? void 0 : tF.config) && void 0 !== KF ? KF : {};
      return iF.origin = "firebase", iF.update = !0, null != gF && (iF.firebase_id = gF), oF("config", qF.measurementId, iF), Mj && (oF("set", Mj), xj(void 0)), qF.measurementId
    }
    class aj {
      constructor(FF) {
        this.app = FF
      }
      _delete() {
        return delete Vj[this.app.options.appId], Promise.resolve()
      }
    }
    let Vj = {},
      Ej = [];
    const dj = {};
    let nj, Bj, Aj = "dataLayer",
      Uj = "gtag",
      ej = !1;

    function Gj(FF) {
      if (ej) throw Rj.create("already-initialized");
      FF.dataLayerName && (Aj = FF.dataLayerName), FF.gtagName && (Uj = FF.gtagName)
    }

    function Sj(FF, jF, pF) {
      ! function() {
        const FF = [];
        if ((0, vF.M)() && FF.push("This is a browser extension environment."), (0, vF.g)() || FF.push("Cookies are not available."), FF.length > 0) {
          const jF = FF.map(((FF, jF) => `(${jF+1}) ${FF}`)).join(" "),
            pF = Rj.create("invalid-analytics-context", {
              errorInfo: jF
            });
          yj.warn(pF.message)
        }
      }();
      const HF = FF.options.appId;
      if (!HF) throw Rj.create("no-app-id");
      if (!FF.options.apiKey) {
        if (!FF.options.measurementId) throw Rj.create("no-api-key");
        yj.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${FF.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Vj[HF]) throw Rj.create("already-exists", {
        id: HF
      });
      if (!ej) {
        ! function(FF) {
          let jF = [];
          Array.isArray(window[FF]) ? jF = window[FF] : window[FF] = jF
        }(Aj);
        const {
          wrappedGtag: FF,
          gtagCore: jF
        } = function(FF, jF, pF, HF, oF) {
          let vF = function() {
            for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
            window[HF].push(arguments)
          };
          return window[oF] && "function" === typeof window[oF] && (vF = window[oF]), window[oF] = Oj(vF, FF, jF, pF), {
            gtagCore: vF,
            wrappedGtag: window[oF]
          }
        }(Vj, Ej, dj, Aj, Uj);
        Bj = FF, nj = jF, ej = !0
      }
      Vj[HF] = fj(FF, Ej, dj, jF, nj, Aj, pF);
      return new aj(FF)
    }

    function wj() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, HF.D)();
      FF = (0, vF.G)(FF);
      const jF = (0, HF.u)(FF, sj);
      return jF.isInitialized() ? jF.getImmediate() : cj(FF)
    }

    function cj(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const pF = (0, HF.u)(FF, sj);
      if (pF.isInitialized()) {
        const FF = pF.getImmediate();
        if ((0, vF.w)(jF, pF.getOptions())) return FF;
        throw Rj.create("already-initialized")
      }
      return pF.initialize({
        options: jF
      })
    }
    async function uj() {
      if ((0, vF.M)()) return !1;
      if (!(0, vF.g)()) return !1;
      if (!(0, vF.T)()) return !1;
      try {
        return await (0, vF.fb)()
      } catch (FF) {
        return !1
      }
    }

    function rj(FF, jF, pF) {
      FF = (0, vF.G)(FF), async function(FF, jF, pF, HF) {
        if (HF && HF.global) return FF("set", {
          screen_name: pF
        }), Promise.resolve();
        FF("config", await jF, {
          update: !0,
          screen_name: pF
        })
      }(Bj, Vj[FF.app.options.appId], jF, pF).catch((FF => yj.error(FF)))
    }
    async function kj(FF) {
      return FF = (0, vF.G)(FF), async function(FF, jF) {
        const pF = await jF;
        return new Promise(((jF, HF) => {
          FF("get", pF, "client_id", (FF => {
            FF || HF(Rj.create("no-client-id")), jF(FF)
          }))
        }))
      }(Bj, Vj[FF.app.options.appId])
    }

    function Pj(FF, jF, pF) {
      FF = (0, vF.G)(FF), async function(FF, jF, pF, HF) {
        if (HF && HF.global) return FF("set", {
          user_id: pF
        }), Promise.resolve();
        FF("config", await jF, {
          update: !0,
          user_id: pF
        })
      }(Bj, Vj[FF.app.options.appId], jF, pF).catch((FF => yj.error(FF)))
    }

    function Nj(FF, jF, pF) {
      FF = (0, vF.G)(FF), async function(FF, jF, pF, HF) {
        if (HF && HF.global) {
          const jF = {};
          for (const FF of Object.keys(pF)) jF[`user_properties.${FF}`] = pF[FF];
          return FF("set", jF), Promise.resolve()
        }
        FF("config", await jF, {
          update: !0,
          user_properties: pF
        })
      }(Bj, Vj[FF.app.options.appId], jF, pF).catch((FF => yj.error(FF)))
    }

    function Fp(FF, jF) {
      FF = (0, vF.G)(FF), async function(FF, jF) {
        const pF = await FF;
        window[`ga-disable-${pF}`] = !jF
      }(Vj[FF.app.options.appId], jF).catch((FF => yj.error(FF)))
    }

    function jp(FF) {
      Bj ? Bj("set", FF) : xj(FF)
    }

    function pp(FF, jF, pF, HF) {
      FF = (0, vF.G)(FF), async function(FF, jF, pF, HF, oF) {
        if (oF && oF.global) FF("event", pF, HF);
        else {
          const oF = await jF;
          FF("event", pF, Object.assign(Object.assign({}, HF), {
            send_to: oF
          }))
        }
      }(Bj, Vj[FF.app.options.appId], jF, pF, HF).catch((FF => yj.error(FF)))
    }

    function Hp(FF) {
      Bj ? Bj("consent", "update", FF) : Lj(FF)
    }
    const op = "@firebase/analytics",
      vp = "0.10.0";
    (0, HF.v)(new WF.h(sj, ((FF, jF) => {
      let {
        options: pF
      } = jF;
      return Sj(FF.getProvider("app").getImmediate(), FF.getProvider("installations-internal").getImmediate(), pF)
    }), "PUBLIC")), (0, HF.v)(new WF.h("analytics-internal", (function(FF) {
      try {
        const jF = FF.getProvider(sj).getImmediate();
        return {
          logEvent: (FF, pF, HF) => pp(jF, FF, pF, HF)
        }
      } catch (jF) {
        throw Rj.create("interop-component-reg-failed", {
          reason: jF
        })
      }
    }), "PRIVATE")), (0, HF.M)(op, vp), (0, HF.M)(op, vp, "esm2017")
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);