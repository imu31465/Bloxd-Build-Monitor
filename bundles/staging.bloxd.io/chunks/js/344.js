/*! For license information please see hvkwon.344.1b5a8ddc.chunk.js.LICENSE.txt */
export const id = 344;
export const ids = [344];
export const modules = {
  45282: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      getAnalytics: () => Wn,
      getGoogleAnalyticsClientId: () => Ne,
      initializeAnalytics: () => zn,
      isSupported: () => qn,
      logEvent: () => Ve,
      setAnalyticsCollectionEnabled: () => te,
      setConsent: () => ue,
      setCurrentScreen: () => An,
      setDefaultEventParameters: () => Oe,
      setUserId: () => ne,
      setUserProperties: () => ee,
      settings: () => En
    });
    var tN = eN(45266),
      ON = eN(45279),
      VN = eN(45273),
      uN = eN(45269);
    let KN, HN;
    const FN = new WeakMap,
      fN = new WeakMap,
      rN = new WeakMap,
      dN = new WeakMap,
      LN = new WeakMap;
    let BN = {
      get(NN, nN, eN) {
        if (NN instanceof IDBTransaction) {
          if ("done" === nN) return fN.get(NN);
          if ("objectStoreNames" === nN) return NN.objectStoreNames || rN.get(NN);
          if ("store" === nN) return eN.objectStoreNames[1] ? void 0 : eN.objectStore(eN.objectStoreNames[0])
        }
        return hN(NN[nN])
      },
      set: (NN, nN, eN) => (NN[nN] = eN, !0),
      has: (NN, nN) => NN instanceof IDBTransaction && ("done" === nN || "store" === nN) || nN in NN
    };

    function jN(NN) {
      return NN !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (HN || (HN = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(NN) ? function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        return NN.apply(RN(this), eN), hN(FN.get(this))
      } : function() {
        for (var nN = arguments.length, eN = new Array(nN), tN = 0; tN < nN; tN++) eN[tN] = arguments[tN];
        return hN(NN.apply(RN(this), eN))
      } : function(nN) {
        for (var eN = arguments.length, tN = new Array(eN > 1 ? eN - 1 : 0), ON = 1; ON < eN; ON++) tN[ON - 1] = arguments[ON];
        const VN = NN.call(RN(this), nN, ...tN);
        return rN.set(VN, nN.sort ? nN.sort() : [nN]), hN(VN)
      }
    }

    function TN(NN) {
      return "function" === typeof NN ? jN(NN) : (NN instanceof IDBTransaction && function(NN) {
        if (fN.has(NN)) return;
        const nN = new Promise(((nN, eN) => {
          const tN = () => {
              NN.removeEventListener("complete", ON), NN.removeEventListener("error", VN), NN.removeEventListener("abort", VN)
            },
            ON = () => {
              nN(), tN()
            },
            VN = () => {
              eN(NN.error || new DOMException("AbortError", "AbortError")), tN()
            };
          NN.addEventListener("complete", ON), NN.addEventListener("error", VN), NN.addEventListener("abort", VN)
        }));
        fN.set(NN, nN)
      }(NN), nN = NN, (KN || (KN = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((NN => nN instanceof NN)) ? new Proxy(NN, BN) : NN);
      var nN
    }

    function hN(NN) {
      if (NN instanceof IDBRequest) return function(NN) {
        const nN = new Promise(((nN, eN) => {
          const tN = () => {
              NN.removeEventListener("success", ON), NN.removeEventListener("error", VN)
            },
            ON = () => {
              nN(hN(NN.result)), tN()
            },
            VN = () => {
              eN(NN.error), tN()
            };
          NN.addEventListener("success", ON), NN.addEventListener("error", VN)
        }));
        return nN.then((nN => {
          nN instanceof IDBCursor && FN.set(nN, NN)
        })).catch((() => {})), LN.set(nN, NN), nN
      }(NN);
      if (dN.has(NN)) return dN.get(NN);
      const nN = TN(NN);
      return nN !== NN && (dN.set(NN, nN), LN.set(nN, NN)), nN
    }
    const RN = NN => LN.get(NN);
    const XN = ["get", "getKey", "getAll", "getAllKeys", "count"],
      YN = ["put", "add", "delete", "clear"],
      gN = new Map;

    function JN(NN, nN) {
      if (!(NN instanceof IDBDatabase) || nN in NN || "string" !== typeof nN) return;
      if (gN.get(nN)) return gN.get(nN);
      const eN = nN.replace(/FromIndex$/, ""),
        tN = nN !== eN,
        ON = YN.includes(eN);
      if (!(eN in (tN ? IDBIndex : IDBObjectStore).prototype) || !ON && !XN.includes(eN)) return;
      const VN = async function(NN) {
        const nN = this.transaction(NN, ON ? "readwrite" : "readonly");
        let VN = nN.store;
        for (var uN = arguments.length, KN = new Array(uN > 1 ? uN - 1 : 0), HN = 1; HN < uN; HN++) KN[HN - 1] = arguments[HN];
        return tN && (VN = VN.index(KN.shift())), (await Promise.all([VN[eN](...KN), ON && nN.done]))[0]
      };
      return gN.set(nN, VN), VN
    }
    BN = (NN => ({
      ...NN,
      get: (nN, eN, tN) => JN(nN, eN) || NN.get(nN, eN, tN),
      has: (nN, eN) => !!JN(nN, eN) || NN.has(nN, eN)
    }))(BN);
    const iN = "@firebase/installations",
      wN = "0.6.4",
      ZN = 1e4,
      bN = `w:${wN}`,
      GN = "FIS_v2",
      sN = 36e5,
      cN = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      oN = new VN.f("installations", "Installations", cN);

    function yN(NN) {
      return NN instanceof VN.g && NN.code.includes("request-failed")
    }

    function CN(NN) {
      let {
        projectId: nN
      } = NN;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${nN}/installations`
    }

    function MN(NN) {
      return {
        token: NN.token,
        requestStatus: 2,
        expiresIn: (nN = NN.expiresIn, Number(nN.replace("s", "000"))),
        creationTime: Date.now()
      };
      var nN
    }
    async function DN(NN, nN) {
      const eN = (await nN.json()).error;
      return oN.create("request-failed", {
        requestName: NN,
        serverCode: eN.code,
        serverMessage: eN.message,
        serverStatus: eN.status
      })
    }

    function pN(NN) {
      let {
        apiKey: nN
      } = NN;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": nN
      })
    }

    function vN(NN, nN) {
      let {
        refreshToken: eN
      } = nN;
      const tN = pN(NN);
      return tN.append("Authorization", function(NN) {
        return `${GN} ${NN}`
      }(eN)), tN
    }
    async function IN(NN) {
      const nN = await NN();
      return nN.status >= 500 && nN.status < 600 ? NN() : nN
    }

    function SN(NN) {
      return new Promise((nN => {
        setTimeout(nN, NN)
      }))
    }
    const kN = /^[cdef][\w-]{21}$/;

    function UN() {
      try {
        const NN = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(NN), NN[0] = 112 + NN[0] % 16;
        const nN = function(NN) {
          const nN = (eN = NN, btoa(String.fromCharCode(...eN)).replace(/\+/g, "-").replace(/\//g, "_"));
          var eN;
          return nN.substr(0, 22)
        }(NN);
        return kN.test(nN) ? nN : ""
      } catch (NN) {
        return ""
      }
    }

    function QN(NN) {
      return `${NN.appName}!${NN.appId}`
    }
    const lN = new Map;

    function xN(NN, nN) {
      const eN = QN(NN);
      aN(eN, nN),
        function(NN, nN) {
          const eN = EN();
          eN && eN.postMessage({
            key: NN,
            fid: nN
          });
          mN()
        }(eN, nN)
    }

    function aN(NN, nN) {
      const eN = lN.get(NN);
      if (eN)
        for (const tN of eN) tN(nN)
    }
    let PN = null;

    function EN() {
      return !PN && "BroadcastChannel" in self && (PN = new BroadcastChannel("[Firebase] FID Change"), PN.onmessage = NN => {
        aN(NN.data.key, NN.data.fid)
      }), PN
    }

    function mN() {
      0 === lN.size && PN && (PN.close(), PN = null)
    }
    const WN = "firebase-installations-store";
    let zN = null;

    function qN() {
      return zN || (zN = function(NN, nN) {
        let {
          blocked: eN,
          upgrade: tN,
          blocking: ON,
          terminated: VN
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const uN = indexedDB.open(NN, nN),
          KN = hN(uN);
        return tN && uN.addEventListener("upgradeneeded", (NN => {
          tN(hN(uN.result), NN.oldVersion, NN.newVersion, hN(uN.transaction))
        })), eN && uN.addEventListener("blocked", (() => eN())), KN.then((NN => {
          VN && NN.addEventListener("close", (() => VN())), ON && NN.addEventListener("versionchange", (() => ON()))
        })).catch((() => {})), KN
      }("firebase-installations-database", 1, {
        upgrade: (NN, nN) => {
          if (0 === nN) NN.createObjectStore(WN)
        }
      })), zN
    }
    async function AN(NN, nN) {
      const eN = QN(NN),
        tN = (await qN()).transaction(WN, "readwrite"),
        ON = tN.objectStore(WN),
        VN = await ON.get(eN);
      return await ON.put(nN, eN), await tN.done, VN && VN.fid === nN.fid || xN(NN, nN.fid), nN
    }
    async function Nn(NN) {
      const nN = QN(NN),
        eN = (await qN()).transaction(WN, "readwrite");
      await eN.objectStore(WN).delete(nN), await eN.done
    }
    async function nn(NN, nN) {
      const eN = QN(NN),
        tN = (await qN()).transaction(WN, "readwrite"),
        ON = tN.objectStore(WN),
        VN = await ON.get(eN),
        uN = nN(VN);
      return void 0 === uN ? await ON.delete(eN) : await ON.put(uN, eN), await tN.done, !uN || VN && VN.fid === uN.fid || xN(NN, uN.fid), uN
    }
    async function en(NN) {
      let nN;
      const eN = await nn(NN.appConfig, (eN => {
        const tN = function(NN) {
            const nN = NN || {
              fid: UN(),
              registrationStatus: 0
            };
            return Vn(nN)
          }(eN),
          ON = function(NN, nN) {
            if (0 === nN.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: nN,
                  registrationPromise: Promise.reject(oN.create("app-offline"))
                }
              }
              const eN = {
                  fid: nN.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                tN = async function(NN, nN) {
                  try {
                    const eN = await async function(NN, nN) {
                      let {
                        appConfig: eN,
                        heartbeatServiceProvider: tN
                      } = NN, {
                        fid: ON
                      } = nN;
                      const VN = CN(eN),
                        uN = pN(eN),
                        KN = tN.getImmediate({
                          optional: !0
                        });
                      if (KN) {
                        const NN = await KN.getHeartbeatsHeader();
                        NN && uN.append("x-firebase-client", NN)
                      }
                      const HN = {
                          fid: ON,
                          authVersion: GN,
                          appId: eN.appId,
                          sdkVersion: bN
                        },
                        FN = {
                          method: "POST",
                          headers: uN,
                          body: JSON.stringify(HN)
                        },
                        fN = await IN((() => fetch(VN, FN)));
                      if (fN.ok) {
                        const NN = await fN.json();
                        return {
                          fid: NN.fid || ON,
                          registrationStatus: 2,
                          refreshToken: NN.refreshToken,
                          authToken: MN(NN.authToken)
                        }
                      }
                      throw await DN("Create Installation", fN)
                    }(NN, nN);
                    return AN(NN.appConfig, eN)
                  } catch (eN) {
                    throw yN(eN) && 409 === eN.customData.serverCode ? await Nn(NN.appConfig) : await AN(NN.appConfig, {
                      fid: nN.fid,
                      registrationStatus: 0
                    }), eN
                  }
                }(NN, eN);
              return {
                installationEntry: eN,
                registrationPromise: tN
              }
            }
            return 1 === nN.registrationStatus ? {
              installationEntry: nN,
              registrationPromise: tn(NN)
            } : {
              installationEntry: nN
            }
          }(NN, tN);
        return nN = ON.registrationPromise, ON.installationEntry
      }));
      return "" === eN.fid ? {
        installationEntry: await nN
      } : {
        installationEntry: eN,
        registrationPromise: nN
      }
    }
    async function tn(NN) {
      let nN = await On(NN.appConfig);
      for (; 1 === nN.registrationStatus;) await SN(100), nN = await On(NN.appConfig);
      if (0 === nN.registrationStatus) {
        const {
          installationEntry: nN,
          registrationPromise: eN
        } = await en(NN);
        return eN || nN
      }
      return nN
    }

    function On(NN) {
      return nn(NN, (NN => {
        if (!NN) throw oN.create("installation-not-found");
        return Vn(NN)
      }))
    }

    function Vn(NN) {
      return 1 === (nN = NN).registrationStatus && nN.registrationTime + ZN < Date.now() ? {
        fid: NN.fid,
        registrationStatus: 0
      } : NN;
      var nN
    }
    async function un(NN, nN) {
      let {
        appConfig: eN,
        heartbeatServiceProvider: tN
      } = NN;
      const ON = function(NN, nN) {
          let {
            fid: eN
          } = nN;
          return `${CN(NN)}/${eN}/authTokens:generate`
        }(eN, nN),
        VN = vN(eN, nN),
        uN = tN.getImmediate({
          optional: !0
        });
      if (uN) {
        const NN = await uN.getHeartbeatsHeader();
        NN && VN.append("x-firebase-client", NN)
      }
      const KN = {
          installation: {
            sdkVersion: bN,
            appId: eN.appId
          }
        },
        HN = {
          method: "POST",
          headers: VN,
          body: JSON.stringify(KN)
        },
        FN = await IN((() => fetch(ON, HN)));
      if (FN.ok) {
        return MN(await FN.json())
      }
      throw await DN("Generate Auth Token", FN)
    }
    async function Kn(NN) {
      let nN, eN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const tN = await nn(NN.appConfig, (tN => {
        if (!Fn(tN)) throw oN.create("not-registered");
        const ON = tN.authToken;
        if (!eN && function(NN) {
            return 2 === NN.requestStatus && ! function(NN) {
              const nN = Date.now();
              return nN < NN.creationTime || NN.creationTime + NN.expiresIn < nN + sN
            }(NN)
          }(ON)) return tN;
        if (1 === ON.requestStatus) return nN = async function(NN, nN) {
          let eN = await Hn(NN.appConfig);
          for (; 1 === eN.authToken.requestStatus;) await SN(100), eN = await Hn(NN.appConfig);
          const tN = eN.authToken;
          return 0 === tN.requestStatus ? Kn(NN, nN) : tN
        }(NN, eN), tN;
        {
          if (!navigator.onLine) throw oN.create("app-offline");
          const eN = function(NN) {
            const nN = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, NN), {
              authToken: nN
            })
          }(tN);
          return nN = async function(NN, nN) {
            try {
              const eN = await un(NN, nN),
                tN = Object.assign(Object.assign({}, nN), {
                  authToken: eN
                });
              return await AN(NN.appConfig, tN), eN
            } catch (eN) {
              if (!yN(eN) || 401 !== eN.customData.serverCode && 404 !== eN.customData.serverCode) {
                const eN = Object.assign(Object.assign({}, nN), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await AN(NN.appConfig, eN)
              } else await Nn(NN.appConfig);
              throw eN
            }
          }(NN, eN), eN
        }
      }));
      return nN ? await nN : tN.authToken
    }

    function Hn(NN) {
      return nn(NN, (NN => {
        if (!Fn(NN)) throw oN.create("not-registered");
        const nN = NN.authToken;
        return 1 === (eN = nN).requestStatus && eN.requestTime + ZN < Date.now() ? Object.assign(Object.assign({}, NN), {
          authToken: {
            requestStatus: 0
          }
        }) : NN;
        var eN
      }))
    }

    function Fn(NN) {
      return void 0 !== NN && 2 === NN.registrationStatus
    }
    async function fn(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const eN = NN;
      await async function(NN) {
        const {
          registrationPromise: nN
        } = await en(NN);
        nN && await nN
      }(eN);
      return (await Kn(eN, nN)).token
    }

    function rn(NN) {
      return oN.create("missing-app-config-values", {
        valueName: NN
      })
    }
    const dn = "installations",
      Ln = NN => {
        const nN = NN.getProvider("app").getImmediate(),
          eN = function(NN) {
            if (!NN || !NN.options) throw rn("App Configuration");
            if (!NN.name) throw rn("App Name");
            const nN = ["projectId", "apiKey", "appId"];
            for (const eN of nN)
              if (!NN.options[eN]) throw rn(eN);
            return {
              appName: NN.name,
              projectId: NN.options.projectId,
              apiKey: NN.options.apiKey,
              appId: NN.options.appId
            }
          }(nN);
        return {
          app: nN,
          appConfig: eN,
          heartbeatServiceProvider: (0, tN.D)(nN, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      Bn = NN => {
        const nN = NN.getProvider("app").getImmediate(),
          eN = (0, tN.D)(nN, dn).getImmediate();
        return {
          getId: () => async function(NN) {
            const nN = NN,
              {
                installationEntry: eN,
                registrationPromise: tN
              } = await en(nN);
            return tN ? tN.catch(console.error) : Kn(nN).catch(console.error), eN.fid
          }(eN),
          getToken: NN => fn(eN, NN)
        }
      };
    (0, tN.H)(new uN.e(dn, Ln, "PUBLIC")), (0, tN.H)(new uN.e("installations-internal", Bn, "PRIVATE")), (0, tN.T)(iN, wN), (0, tN.T)(iN, wN, "esm2017");
    const jn = "analytics",
      Tn = "https://www.googletagmanager.com/gtag/js",
      hn = new ON.h("@firebase/analytics"),
      Rn = {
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
      Xn = new VN.f("analytics", "Analytics", Rn);

    function Yn(NN) {
      if (!NN.startsWith(Tn)) {
        const nN = Xn.create("invalid-gtag-resource", {
          gtagURL: NN
        });
        return hn.warn(nN.message), ""
      }
      return NN
    }

    function gn(NN) {
      return Promise.all(NN.map((NN => NN.catch((NN => NN)))))
    }

    function Jn(NN, nN) {
      const eN = function(NN, nN) {
          let eN;
          return window.trustedTypes && (eN = window.trustedTypes.createPolicy(NN, nN)), eN
        }("firebase-js-sdk-policy", {
          createScriptURL: Yn
        }),
        tN = document.createElement("script"),
        ON = `${Tn}?l=${NN}&id=${nN}`;
      tN.src = eN ? null === eN || void 0 === eN ? void 0 : eN.createScriptURL(ON) : ON, tN.async = !0, document.head.appendChild(tN)
    }

    function wn(NN, nN, eN, tN) {
      return async function(ON) {
        try {
          for (var VN = arguments.length, uN = new Array(VN > 1 ? VN - 1 : 0), KN = 1; KN < VN; KN++) uN[KN - 1] = arguments[KN];
          if ("event" === ON) {
            const [tN, ON] = uN;
            await async function(NN, nN, eN, tN, ON) {
              try {
                let VN = [];
                if (ON && ON.send_to) {
                  let NN = ON.send_to;
                  Array.isArray(NN) || (NN = [NN]);
                  const tN = await gn(eN);
                  for (const eN of NN) {
                    const NN = tN.find((NN => NN.measurementId === eN)),
                      ON = NN && nN[NN.appId];
                    if (!ON) {
                      VN = [];
                      break
                    }
                    VN.push(ON)
                  }
                }
                0 === VN.length && (VN = Object.values(nN)), await Promise.all(VN), NN("event", tN, ON || {})
              } catch (VN) {
                hn.error(VN)
              }
            }(NN, nN, eN, tN, ON)
          } else if ("config" === ON) {
            const [ON, VN] = uN;
            await async function(NN, nN, eN, tN, ON, VN) {
              const uN = tN[ON];
              try {
                if (uN) await nN[uN];
                else {
                  const NN = (await gn(eN)).find((NN => NN.measurementId === ON));
                  NN && await nN[NN.appId]
                }
              } catch (KN) {
                hn.error(KN)
              }
              NN("config", ON, VN)
            }(NN, nN, eN, tN, ON, VN)
          } else if ("consent" === ON) {
            const [nN] = uN;
            NN("consent", "update", nN)
          } else if ("get" === ON) {
            const [nN, eN, tN] = uN;
            NN("get", nN, eN, tN)
          } else if ("set" === ON) {
            const [nN] = uN;
            NN("set", nN)
          } else NN(ON, ...uN)
        } catch (HN) {
          hn.error(HN)
        }
      }
    }
    const Zn = new class {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = NN, this.intervalMillis = nN
      }
      getThrottleMetadata(NN) {
        return this.throttleMetadata[NN]
      }
      setThrottleMetadata(NN, nN) {
        this.throttleMetadata[NN] = nN
      }
      deleteThrottleMetadata(NN) {
        delete this.throttleMetadata[NN]
      }
    };

    function bn(NN) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": NN
      })
    }
    async function Gn(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zn,
        eN = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: tN,
        apiKey: ON,
        measurementId: VN
      } = NN.options;
      if (!tN) throw Xn.create("no-app-id");
      if (!ON) {
        if (VN) return {
          measurementId: VN,
          appId: tN
        };
        throw Xn.create("no-api-key")
      }
      const uN = nN.getThrottleMetadata(tN) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        KN = new cn;
      return setTimeout((async () => {
        KN.abort()
      }), void 0 !== eN ? eN : 6e4), sn({
        appId: tN,
        apiKey: ON,
        measurementId: VN
      }, uN, KN, nN)
    }
    async function sn(NN, nN, eN) {
      let {
        throttleEndTimeMillis: tN,
        backoffCount: ON
      } = nN, uN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zn;
      var KN;
      const {
        appId: HN,
        measurementId: FN
      } = NN;
      try {
        await
        function(NN, nN) {
          return new Promise(((eN, tN) => {
            const ON = Math.max(nN - Date.now(), 0),
              VN = setTimeout(eN, ON);
            NN.addEventListener((() => {
              clearTimeout(VN), tN(Xn.create("fetch-throttle", {
                throttleEndTimeMillis: nN
              }))
            }))
          }))
        }(eN, tN)
      } catch (fN) {
        if (FN) return hn.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${FN} provided in the "measurementId" field in the local Firebase config. [${null===fN||void 0===fN?void 0:fN.message}]`), {
          appId: HN,
          measurementId: FN
        };
        throw fN
      }
      try {
        const nN = await async function(NN) {
          var nN;
          const {
            appId: eN,
            apiKey: tN
          } = NN, ON = {
            method: "GET",
            headers: bn(tN)
          }, VN = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", eN), uN = await fetch(VN, ON);
          if (200 !== uN.status && 304 !== uN.status) {
            let NN = "";
            try {
              const eN = await uN.json();
              (null === (nN = eN.error) || void 0 === nN ? void 0 : nN.message) && (NN = eN.error.message)
            } catch (KN) {}
            throw Xn.create("config-fetch-failed", {
              httpStatus: uN.status,
              responseMessage: NN
            })
          }
          return uN.json()
        }(NN);
        return uN.deleteThrottleMetadata(HN), nN
      } catch (fN) {
        const nN = fN;
        if (! function(NN) {
            if (!(NN instanceof VN.g) || !NN.customData) return !1;
            const nN = Number(NN.customData.httpStatus);
            return 429 === nN || 500 === nN || 503 === nN || 504 === nN
          }(nN)) {
          if (uN.deleteThrottleMetadata(HN), FN) return hn.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${FN} provided in the "measurementId" field in the local Firebase config. [${null===nN||void 0===nN?void 0:nN.message}]`), {
            appId: HN,
            measurementId: FN
          };
          throw fN
        }
        const tN = 503 === Number(null === (KN = null === nN || void 0 === nN ? void 0 : nN.customData) || void 0 === KN ? void 0 : KN.httpStatus) ? (0, VN.q)(ON, uN.intervalMillis, 30) : (0, VN.q)(ON, uN.intervalMillis),
          rN = {
            throttleEndTimeMillis: Date.now() + tN,
            backoffCount: ON + 1
          };
        return uN.setThrottleMetadata(HN, rN), hn.debug(`Calling attemptFetch again in ${tN} millis`), sn(NN, rN, eN, uN)
      }
    }
    class cn {
      constructor() {
        this.listeners = []
      }
      addEventListener(NN) {
        this.listeners.push(NN)
      }
      abort() {
        this.listeners.forEach((NN => NN()))
      }
    }
    let yn, Cn;

    function Mn(NN) {
      Cn = NN
    }

    function Dn(NN) {
      yn = NN
    }
    async function pn(NN, nN, eN, tN, ON, uN, KN) {
      var HN;
      const FN = Gn(NN);
      FN.then((nN => {
        eN[nN.measurementId] = nN.appId, NN.options.measurementId && nN.measurementId !== NN.options.measurementId && hn.warn(`The measurement ID in the local Firebase config (${NN.options.measurementId}) does not match the measurement ID fetched from the server (${nN.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((NN => hn.error(NN))), nN.push(FN);
      const fN = async function() {
        if (!(0, VN.T)()) return hn.warn(Xn.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, VN.db)()
        } catch (NN) {
          return hn.warn(Xn.create("indexeddb-unavailable", {
            errorInfo: null === NN || void 0 === NN ? void 0 : NN.toString()
          }).message), !1
        }
        return !0
      }().then((NN => NN ? tN.getId() : void 0)), [rN, dN] = await Promise.all([FN, fN]);
      (function(NN) {
        const nN = window.document.getElementsByTagName("script");
        for (const eN of Object.values(nN))
          if (eN.src && eN.src.includes(Tn) && eN.src.includes(NN)) return eN;
        return null
      })(uN) || Jn(uN, rN.measurementId), Cn && (ON("consent", "default", Cn), Mn(void 0)), ON("js", new Date);
      const LN = null !== (HN = null === KN || void 0 === KN ? void 0 : KN.config) && void 0 !== HN ? HN : {};
      return LN.origin = "firebase", LN.update = !0, null != dN && (LN.firebase_id = dN), ON("config", rN.measurementId, LN), yn && (ON("set", yn), Dn(void 0)), rN.measurementId
    }
    class vn {
      constructor(NN) {
        this.app = NN
      }
      _delete() {
        return delete In[this.app.options.appId], Promise.resolve()
      }
    }
    let In = {},
      Sn = [];
    const kn = {};
    let Un, Qn, xn = "dataLayer",
      an = "gtag",
      Pn = !1;

    function En(NN) {
      if (Pn) throw Xn.create("already-initialized");
      NN.dataLayerName && (xn = NN.dataLayerName), NN.gtagName && (an = NN.gtagName)
    }

    function mn(NN, nN, eN) {
      ! function() {
        const NN = [];
        if ((0, VN.L)() && NN.push("This is a browser extension environment."), (0, VN.k)() || NN.push("Cookies are not available."), NN.length > 0) {
          const nN = NN.map(((NN, nN) => `(${nN+1}) ${NN}`)).join(" "),
            eN = Xn.create("invalid-analytics-context", {
              errorInfo: nN
            });
          hn.warn(eN.message)
        }
      }();
      const tN = NN.options.appId;
      if (!tN) throw Xn.create("no-app-id");
      if (!NN.options.apiKey) {
        if (!NN.options.measurementId) throw Xn.create("no-api-key");
        hn.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${NN.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != In[tN]) throw Xn.create("already-exists", {
        id: tN
      });
      if (!Pn) {
        ! function(NN) {
          let nN = [];
          Array.isArray(window[NN]) ? nN = window[NN] : window[NN] = nN
        }(xn);
        const {
          wrappedGtag: NN,
          gtagCore: nN
        } = function(NN, nN, eN, tN, ON) {
          let VN = function() {
            for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
            window[tN].push(arguments)
          };
          return window[ON] && "function" === typeof window[ON] && (VN = window[ON]), window[ON] = wn(VN, NN, nN, eN), {
            gtagCore: VN,
            wrappedGtag: window[ON]
          }
        }(In, Sn, kn, xn, an);
        Qn = NN, Un = nN, Pn = !0
      }
      In[tN] = pn(NN, Sn, kn, nN, Un, xn, eN);
      return new vn(NN)
    }

    function Wn() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, tN.O)();
      NN = (0, VN.E)(NN);
      const nN = (0, tN.D)(NN, jn);
      return nN.isInitialized() ? nN.getImmediate() : zn(NN)
    }

    function zn(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eN = (0, tN.D)(NN, jn);
      if (eN.isInitialized()) {
        const NN = eN.getImmediate();
        if ((0, VN.u)(nN, eN.getOptions())) return NN;
        throw Xn.create("already-initialized")
      }
      return eN.initialize({
        options: nN
      })
    }
    async function qn() {
      if ((0, VN.L)()) return !1;
      if (!(0, VN.k)()) return !1;
      if (!(0, VN.T)()) return !1;
      try {
        return await (0, VN.db)()
      } catch (NN) {
        return !1
      }
    }

    function An(NN, nN, eN) {
      NN = (0, VN.E)(NN), async function(NN, nN, eN, tN) {
        if (tN && tN.global) return NN("set", {
          screen_name: eN
        }), Promise.resolve();
        NN("config", await nN, {
          update: !0,
          screen_name: eN
        })
      }(Qn, In[NN.app.options.appId], nN, eN).catch((NN => hn.error(NN)))
    }
    async function Ne(NN) {
      return NN = (0, VN.E)(NN), async function(NN, nN) {
        const eN = await nN;
        return new Promise(((nN, tN) => {
          NN("get", eN, "client_id", (NN => {
            NN || tN(Xn.create("no-client-id")), nN(NN)
          }))
        }))
      }(Qn, In[NN.app.options.appId])
    }

    function ne(NN, nN, eN) {
      NN = (0, VN.E)(NN), async function(NN, nN, eN, tN) {
        if (tN && tN.global) return NN("set", {
          user_id: eN
        }), Promise.resolve();
        NN("config", await nN, {
          update: !0,
          user_id: eN
        })
      }(Qn, In[NN.app.options.appId], nN, eN).catch((NN => hn.error(NN)))
    }

    function ee(NN, nN, eN) {
      NN = (0, VN.E)(NN), async function(NN, nN, eN, tN) {
        if (tN && tN.global) {
          const nN = {};
          for (const NN of Object.keys(eN)) nN[`user_properties.${NN}`] = eN[NN];
          return NN("set", nN), Promise.resolve()
        }
        NN("config", await nN, {
          update: !0,
          user_properties: eN
        })
      }(Qn, In[NN.app.options.appId], nN, eN).catch((NN => hn.error(NN)))
    }

    function te(NN, nN) {
      NN = (0, VN.E)(NN), async function(NN, nN) {
        const eN = await NN;
        window[`ga-disable-${eN}`] = !nN
      }(In[NN.app.options.appId], nN).catch((NN => hn.error(NN)))
    }

    function Oe(NN) {
      Qn ? Qn("set", NN) : Dn(NN)
    }

    function Ve(NN, nN, eN, tN) {
      NN = (0, VN.E)(NN), async function(NN, nN, eN, tN, ON) {
        if (ON && ON.global) NN("event", eN, tN);
        else {
          const ON = await nN;
          NN("event", eN, Object.assign(Object.assign({}, tN), {
            send_to: ON
          }))
        }
      }(Qn, In[NN.app.options.appId], nN, eN, tN).catch((NN => hn.error(NN)))
    }

    function ue(NN) {
      Qn ? Qn("consent", "update", NN) : Mn(NN)
    }
    const Ke = "@firebase/analytics",
      He = "0.10.0";
    (0, tN.H)(new uN.e(jn, ((NN, nN) => {
      let {
        options: eN
      } = nN;
      return mn(NN.getProvider("app").getImmediate(), NN.getProvider("installations-internal").getImmediate(), eN)
    }), "PUBLIC")), (0, tN.H)(new uN.e("analytics-internal", (function(NN) {
      try {
        const nN = NN.getProvider(jn).getImmediate();
        return {
          logEvent: (NN, eN, tN) => Ve(nN, NN, eN, tN)
        }
      } catch (nN) {
        throw Xn.create("interop-component-reg-failed", {
          reason: nN
        })
      }
    }), "PRIVATE")), (0, tN.T)(Ke, He), (0, tN.T)(Ke, He, "esm2017")
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);