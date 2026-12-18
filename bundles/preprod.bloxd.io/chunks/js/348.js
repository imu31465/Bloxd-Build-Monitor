/*! For license information please see wnn0nb.348.ebfb2bb7.chunk.js.LICENSE.txt */
export const id = 348;
export const ids = [348];
export const modules = {
  43646: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      getAnalytics: () => fP,
      getGoogleAnalyticsClientId: () => cP,
      initializeAnalytics: () => IP,
      isSupported: () => iP,
      logEvent: () => NN,
      setAnalyticsCollectionEnabled: () => eN,
      setConsent: () => MN,
      setCurrentScreen: () => OP,
      setDefaultEventParameters: () => PN,
      setUserId: () => aP,
      setUserProperties: () => bP,
      settings: () => BP
    });
    var Me = Ne(43619),
      qe = Ne(43641),
      ye = Ne(43632),
      Ye = Ne(43626);
    let te, le;
    const se = new WeakMap,
      Qe = new WeakMap,
      xe = new WeakMap,
      Re = new WeakMap,
      Le = new WeakMap;
    let me = {
      get(ee, Pe, Ne) {
        if (ee instanceof IDBTransaction) {
          if ("done" === Pe) return Qe.get(ee);
          if ("objectStoreNames" === Pe) return ee.objectStoreNames || xe.get(ee);
          if ("store" === Pe) return Ne.objectStoreNames[1] ? void 0 : Ne.objectStore(Ne.objectStoreNames[0])
        }
        return He(ee[Pe])
      },
      set: (ee, Pe, Ne) => (ee[Pe] = Ne, !0),
      has: (ee, Pe) => ee instanceof IDBTransaction && ("done" === Pe || "store" === Pe) || Pe in ee
    };

    function he(ee) {
      return ee !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (le || (le = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ee) ? function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        return ee.apply(Xe(this), Ne), He(se.get(this))
      } : function() {
        for (var Pe = arguments.length, Ne = new Array(Pe), Me = 0; Me < Pe; Me++) Ne[Me] = arguments[Me];
        return He(ee.apply(Xe(this), Ne))
      } : function(Pe) {
        for (var Ne = arguments.length, Me = new Array(Ne > 1 ? Ne - 1 : 0), qe = 1; qe < Ne; qe++) Me[qe - 1] = arguments[qe];
        const ye = ee.call(Xe(this), Pe, ...Me);
        return xe.set(ye, Pe.sort ? Pe.sort() : [Pe]), He(ye)
      }
    }

    function ue(ee) {
      return "function" === typeof ee ? he(ee) : (ee instanceof IDBTransaction && function(ee) {
        if (Qe.has(ee)) return;
        const Pe = new Promise(((Pe, Ne) => {
          const Me = () => {
              ee.removeEventListener("complete", qe), ee.removeEventListener("error", ye), ee.removeEventListener("abort", ye)
            },
            qe = () => {
              Pe(), Me()
            },
            ye = () => {
              Ne(ee.error || new DOMException("AbortError", "AbortError")), Me()
            };
          ee.addEventListener("complete", qe), ee.addEventListener("error", ye), ee.addEventListener("abort", ye)
        }));
        Qe.set(ee, Pe)
      }(ee), Pe = ee, (te || (te = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ee => Pe instanceof ee)) ? new Proxy(ee, me) : ee);
      var Pe
    }

    function He(ee) {
      if (ee instanceof IDBRequest) return function(ee) {
        const Pe = new Promise(((Pe, Ne) => {
          const Me = () => {
              ee.removeEventListener("success", qe), ee.removeEventListener("error", ye)
            },
            qe = () => {
              Pe(He(ee.result)), Me()
            },
            ye = () => {
              Ne(ee.error), Me()
            };
          ee.addEventListener("success", qe), ee.addEventListener("error", ye)
        }));
        return Pe.then((Pe => {
          Pe instanceof IDBCursor && se.set(Pe, ee)
        })).catch((() => {})), Le.set(Pe, ee), Pe
      }(ee);
      if (Re.has(ee)) return Re.get(ee);
      const Pe = ue(ee);
      return Pe !== ee && (Re.set(ee, Pe), Le.set(Pe, ee)), Pe
    }
    const Xe = ee => Le.get(ee);
    const de = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Ve = ["put", "add", "delete", "clear"],
      Fe = new Map;

    function Se(ee, Pe) {
      if (!(ee instanceof IDBDatabase) || Pe in ee || "string" !== typeof Pe) return;
      if (Fe.get(Pe)) return Fe.get(Pe);
      const Ne = Pe.replace(/FromIndex$/, ""),
        Me = Pe !== Ne,
        qe = Ve.includes(Ne);
      if (!(Ne in (Me ? IDBIndex : IDBObjectStore).prototype) || !qe && !de.includes(Ne)) return;
      const ye = async function(ee) {
        const Pe = this.transaction(ee, qe ? "readwrite" : "readonly");
        let ye = Pe.store;
        for (var Ye = arguments.length, te = new Array(Ye > 1 ? Ye - 1 : 0), le = 1; le < Ye; le++) te[le - 1] = arguments[le];
        return Me && (ye = ye.index(te.shift())), (await Promise.all([ye[Ne](...te), qe && Pe.done]))[0]
      };
      return Fe.set(Pe, ye), ye
    }
    me = (ee => ({
      ...ee,
      get: (Pe, Ne, Me) => Se(Pe, Ne) || ee.get(Pe, Ne, Me),
      has: (Pe, Ne) => !!Se(Pe, Ne) || ee.has(Pe, Ne)
    }))(me);
    const Ze = "@firebase/installations",
      je = "0.6.4",
      Ke = 1e4,
      ze = `w:${je}`,
      We = "FIS_v2",
      ke = 36e5,
      De = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Je = new ye.e("installations", "Installations", De);

    function ve(ee) {
      return ee instanceof ye.f && ee.code.includes("request-failed")
    }

    function pe(ee) {
      let {
        projectId: Pe
      } = ee;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Pe}/installations`
    }

    function Ae(ee) {
      return {
        token: ee.token,
        requestStatus: 2,
        expiresIn: (Pe = ee.expiresIn, Number(Pe.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Pe
    }
    async function ne(ee, Pe) {
      const Ne = (await Pe.json()).error;
      return Je.create("request-failed", {
        requestName: ee,
        serverCode: Ne.code,
        serverMessage: Ne.message,
        serverStatus: Ne.status
      })
    }

    function Ue(ee) {
      let {
        apiKey: Pe
      } = ee;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Pe
      })
    }

    function we(ee, Pe) {
      let {
        refreshToken: Ne
      } = Pe;
      const Me = Ue(ee);
      return Me.append("Authorization", function(ee) {
        return `${We} ${ee}`
      }(Ne)), Me
    }
    async function Ee(ee) {
      const Pe = await ee();
      return Pe.status >= 500 && Pe.status < 600 ? ee() : Pe
    }

    function Te(ee) {
      return new Promise((Pe => {
        setTimeout(Pe, ee)
      }))
    }
    const oe = /^[cdef][\w-]{21}$/;

    function ge() {
      try {
        const ee = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ee), ee[0] = 112 + ee[0] % 16;
        const Pe = function(ee) {
          const Pe = (Ne = ee, btoa(String.fromCharCode(...Ne)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Ne;
          return Pe.substr(0, 22)
        }(ee);
        return oe.test(Pe) ? Pe : ""
      } catch (ee) {
        return ""
      }
    }

    function Ge(ee) {
      return `${ee.appName}!${ee.appId}`
    }
    const re = new Map;

    function Be(ee, Pe) {
      const Ne = Ge(ee);
      Ce(Ne, Pe),
        function(ee, Pe) {
          const Ne = Ie();
          Ne && Ne.postMessage({
            key: ee,
            fid: Pe
          });
          ie()
        }(Ne, Pe)
    }

    function Ce(ee, Pe) {
      const Ne = re.get(ee);
      if (Ne)
        for (const Me of Ne) Me(Pe)
    }
    let fe = null;

    function Ie() {
      return !fe && "BroadcastChannel" in self && (fe = new BroadcastChannel("[Firebase] FID Change"), fe.onmessage = ee => {
        Ce(ee.data.key, ee.data.fid)
      }), fe
    }

    function ie() {
      0 === re.size && fe && (fe.close(), fe = null)
    }
    const Oe = "firebase-installations-store";
    let ce = null;

    function ae() {
      return ce || (ce = function(ee, Pe) {
        let {
          blocked: Ne,
          upgrade: Me,
          blocking: qe,
          terminated: ye
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Ye = indexedDB.open(ee, Pe),
          te = He(Ye);
        return Me && Ye.addEventListener("upgradeneeded", (ee => {
          Me(He(Ye.result), ee.oldVersion, ee.newVersion, He(Ye.transaction))
        })), Ne && Ye.addEventListener("blocked", (() => Ne())), te.then((ee => {
          ye && ee.addEventListener("close", (() => ye())), qe && ee.addEventListener("versionchange", (() => qe()))
        })).catch((() => {})), te
      }("firebase-installations-database", 1, {
        upgrade: (ee, Pe) => {
          if (0 === Pe) ee.createObjectStore(Oe)
        }
      })), ce
    }
    async function be(ee, Pe) {
      const Ne = Ge(ee),
        Me = (await ae()).transaction(Oe, "readwrite"),
        qe = Me.objectStore(Oe),
        ye = await qe.get(Ne);
      return await qe.put(Pe, Ne), await Me.done, ye && ye.fid === Pe.fid || Be(ee, Pe.fid), Pe
    }
    async function eP(ee) {
      const Pe = Ge(ee),
        Ne = (await ae()).transaction(Oe, "readwrite");
      await Ne.objectStore(Oe).delete(Pe), await Ne.done
    }
    async function PP(ee, Pe) {
      const Ne = Ge(ee),
        Me = (await ae()).transaction(Oe, "readwrite"),
        qe = Me.objectStore(Oe),
        ye = await qe.get(Ne),
        Ye = Pe(ye);
      return void 0 === Ye ? await qe.delete(Ne) : await qe.put(Ye, Ne), await Me.done, !Ye || ye && ye.fid === Ye.fid || Be(ee, Ye.fid), Ye
    }
    async function NP(ee) {
      let Pe;
      const Ne = await PP(ee.appConfig, (Ne => {
        const Me = function(ee) {
            const Pe = ee || {
              fid: ge(),
              registrationStatus: 0
            };
            return yP(Pe)
          }(Ne),
          qe = function(ee, Pe) {
            if (0 === Pe.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Pe,
                  registrationPromise: Promise.reject(Je.create("app-offline"))
                }
              }
              const Ne = {
                  fid: Pe.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Me = async function(ee, Pe) {
                  try {
                    const Ne = await async function(ee, Pe) {
                      let {
                        appConfig: Ne,
                        heartbeatServiceProvider: Me
                      } = ee, {
                        fid: qe
                      } = Pe;
                      const ye = pe(Ne),
                        Ye = Ue(Ne),
                        te = Me.getImmediate({
                          optional: !0
                        });
                      if (te) {
                        const ee = await te.getHeartbeatsHeader();
                        ee && Ye.append("x-firebase-client", ee)
                      }
                      const le = {
                          fid: qe,
                          authVersion: We,
                          appId: Ne.appId,
                          sdkVersion: ze
                        },
                        se = {
                          method: "POST",
                          headers: Ye,
                          body: JSON.stringify(le)
                        },
                        Qe = await Ee((() => fetch(ye, se)));
                      if (Qe.ok) {
                        const ee = await Qe.json();
                        return {
                          fid: ee.fid || qe,
                          registrationStatus: 2,
                          refreshToken: ee.refreshToken,
                          authToken: Ae(ee.authToken)
                        }
                      }
                      throw await ne("Create Installation", Qe)
                    }(ee, Pe);
                    return be(ee.appConfig, Ne)
                  } catch (Ne) {
                    throw ve(Ne) && 409 === Ne.customData.serverCode ? await eP(ee.appConfig) : await be(ee.appConfig, {
                      fid: Pe.fid,
                      registrationStatus: 0
                    }), Ne
                  }
                }(ee, Ne);
              return {
                installationEntry: Ne,
                registrationPromise: Me
              }
            }
            return 1 === Pe.registrationStatus ? {
              installationEntry: Pe,
              registrationPromise: MP(ee)
            } : {
              installationEntry: Pe
            }
          }(ee, Me);
        return Pe = qe.registrationPromise, qe.installationEntry
      }));
      return "" === Ne.fid ? {
        installationEntry: await Pe
      } : {
        installationEntry: Ne,
        registrationPromise: Pe
      }
    }
    async function MP(ee) {
      let Pe = await qP(ee.appConfig);
      for (; 1 === Pe.registrationStatus;) await Te(100), Pe = await qP(ee.appConfig);
      if (0 === Pe.registrationStatus) {
        const {
          installationEntry: Pe,
          registrationPromise: Ne
        } = await NP(ee);
        return Ne || Pe
      }
      return Pe
    }

    function qP(ee) {
      return PP(ee, (ee => {
        if (!ee) throw Je.create("installation-not-found");
        return yP(ee)
      }))
    }

    function yP(ee) {
      return 1 === (Pe = ee).registrationStatus && Pe.registrationTime + Ke < Date.now() ? {
        fid: ee.fid,
        registrationStatus: 0
      } : ee;
      var Pe
    }
    async function YP(ee, Pe) {
      let {
        appConfig: Ne,
        heartbeatServiceProvider: Me
      } = ee;
      const qe = function(ee, Pe) {
          let {
            fid: Ne
          } = Pe;
          return `${pe(ee)}/${Ne}/authTokens:generate`
        }(Ne, Pe),
        ye = we(Ne, Pe),
        Ye = Me.getImmediate({
          optional: !0
        });
      if (Ye) {
        const ee = await Ye.getHeartbeatsHeader();
        ee && ye.append("x-firebase-client", ee)
      }
      const te = {
          installation: {
            sdkVersion: ze,
            appId: Ne.appId
          }
        },
        le = {
          method: "POST",
          headers: ye,
          body: JSON.stringify(te)
        },
        se = await Ee((() => fetch(qe, le)));
      if (se.ok) {
        return Ae(await se.json())
      }
      throw await ne("Generate Auth Token", se)
    }
    async function tP(ee) {
      let Pe, Ne = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Me = await PP(ee.appConfig, (Me => {
        if (!sP(Me)) throw Je.create("not-registered");
        const qe = Me.authToken;
        if (!Ne && function(ee) {
            return 2 === ee.requestStatus && ! function(ee) {
              const Pe = Date.now();
              return Pe < ee.creationTime || ee.creationTime + ee.expiresIn < Pe + ke
            }(ee)
          }(qe)) return Me;
        if (1 === qe.requestStatus) return Pe = async function(ee, Pe) {
          let Ne = await lP(ee.appConfig);
          for (; 1 === Ne.authToken.requestStatus;) await Te(100), Ne = await lP(ee.appConfig);
          const Me = Ne.authToken;
          return 0 === Me.requestStatus ? tP(ee, Pe) : Me
        }(ee, Ne), Me;
        {
          if (!navigator.onLine) throw Je.create("app-offline");
          const Ne = function(ee) {
            const Pe = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ee), {
              authToken: Pe
            })
          }(Me);
          return Pe = async function(ee, Pe) {
            try {
              const Ne = await YP(ee, Pe),
                Me = Object.assign(Object.assign({}, Pe), {
                  authToken: Ne
                });
              return await be(ee.appConfig, Me), Ne
            } catch (Ne) {
              if (!ve(Ne) || 401 !== Ne.customData.serverCode && 404 !== Ne.customData.serverCode) {
                const Ne = Object.assign(Object.assign({}, Pe), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await be(ee.appConfig, Ne)
              } else await eP(ee.appConfig);
              throw Ne
            }
          }(ee, Ne), Ne
        }
      }));
      return Pe ? await Pe : Me.authToken
    }

    function lP(ee) {
      return PP(ee, (ee => {
        if (!sP(ee)) throw Je.create("not-registered");
        const Pe = ee.authToken;
        return 1 === (Ne = Pe).requestStatus && Ne.requestTime + Ke < Date.now() ? Object.assign(Object.assign({}, ee), {
          authToken: {
            requestStatus: 0
          }
        }) : ee;
        var Ne
      }))
    }

    function sP(ee) {
      return void 0 !== ee && 2 === ee.registrationStatus
    }
    async function QP(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Ne = ee;
      await async function(ee) {
        const {
          registrationPromise: Pe
        } = await NP(ee);
        Pe && await Pe
      }(Ne);
      return (await tP(Ne, Pe)).token
    }

    function xP(ee) {
      return Je.create("missing-app-config-values", {
        valueName: ee
      })
    }
    const RP = "installations",
      LP = ee => {
        const Pe = ee.getProvider("app").getImmediate(),
          Ne = function(ee) {
            if (!ee || !ee.options) throw xP("App Configuration");
            if (!ee.name) throw xP("App Name");
            const Pe = ["projectId", "apiKey", "appId"];
            for (const Ne of Pe)
              if (!ee.options[Ne]) throw xP(Ne);
            return {
              appName: ee.name,
              projectId: ee.options.projectId,
              apiKey: ee.options.apiKey,
              appId: ee.options.appId
            }
          }(Pe);
        return {
          app: Pe,
          appConfig: Ne,
          heartbeatServiceProvider: (0, Me.u)(Pe, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      mP = ee => {
        const Pe = ee.getProvider("app").getImmediate(),
          Ne = (0, Me.u)(Pe, RP).getImmediate();
        return {
          getId: () => async function(ee) {
            const Pe = ee,
              {
                installationEntry: Ne,
                registrationPromise: Me
              } = await NP(Pe);
            return Me ? Me.catch(console.error) : tP(Pe).catch(console.error), Ne.fid
          }(Ne),
          getToken: ee => QP(Ne, ee)
        }
      };
    (0, Me.v)(new Ye.i(RP, LP, "PUBLIC")), (0, Me.v)(new Ye.i("installations-internal", mP, "PRIVATE")), (0, Me.F)(Ze, je), (0, Me.F)(Ze, je, "esm2017");
    const hP = "analytics",
      uP = "https://www.googletagmanager.com/gtag/js",
      HP = new qe.g("@firebase/analytics"),
      XP = {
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
      dP = new ye.e("analytics", "Analytics", XP);

    function VP(ee) {
      if (!ee.startsWith(uP)) {
        const Pe = dP.create("invalid-gtag-resource", {
          gtagURL: ee
        });
        return HP.warn(Pe.message), ""
      }
      return ee
    }

    function FP(ee) {
      return Promise.all(ee.map((ee => ee.catch((ee => ee)))))
    }

    function SP(ee, Pe) {
      const Ne = function(ee, Pe) {
          let Ne;
          return window.trustedTypes && (Ne = window.trustedTypes.createPolicy(ee, Pe)), Ne
        }("firebase-js-sdk-policy", {
          createScriptURL: VP
        }),
        Me = document.createElement("script"),
        qe = `${uP}?l=${ee}&id=${Pe}`;
      Me.src = Ne ? null === Ne || void 0 === Ne ? void 0 : Ne.createScriptURL(qe) : qe, Me.async = !0, document.head.appendChild(Me)
    }

    function ZP(ee, Pe, Ne, Me) {
      return async function(qe) {
        try {
          for (var ye = arguments.length, Ye = new Array(ye > 1 ? ye - 1 : 0), te = 1; te < ye; te++) Ye[te - 1] = arguments[te];
          if ("event" === qe) {
            const [Me, qe] = Ye;
            await async function(ee, Pe, Ne, Me, qe) {
              try {
                let ye = [];
                if (qe && qe.send_to) {
                  let ee = qe.send_to;
                  Array.isArray(ee) || (ee = [ee]);
                  const Me = await FP(Ne);
                  for (const Ne of ee) {
                    const ee = Me.find((ee => ee.measurementId === Ne)),
                      qe = ee && Pe[ee.appId];
                    if (!qe) {
                      ye = [];
                      break
                    }
                    ye.push(qe)
                  }
                }
                0 === ye.length && (ye = Object.values(Pe)), await Promise.all(ye), ee("event", Me, qe || {})
              } catch (ye) {
                HP.error(ye)
              }
            }(ee, Pe, Ne, Me, qe)
          } else if ("config" === qe) {
            const [qe, ye] = Ye;
            await async function(ee, Pe, Ne, Me, qe, ye) {
              const Ye = Me[qe];
              try {
                if (Ye) await Pe[Ye];
                else {
                  const ee = (await FP(Ne)).find((ee => ee.measurementId === qe));
                  ee && await Pe[ee.appId]
                }
              } catch (te) {
                HP.error(te)
              }
              ee("config", qe, ye)
            }(ee, Pe, Ne, Me, qe, ye)
          } else if ("consent" === qe) {
            const [Pe] = Ye;
            ee("consent", "update", Pe)
          } else if ("get" === qe) {
            const [Pe, Ne, Me] = Ye;
            ee("get", Pe, Ne, Me)
          } else if ("set" === qe) {
            const [Pe] = Ye;
            ee("set", Pe)
          } else ee(qe, ...Ye)
        } catch (le) {
          HP.error(le)
        }
      }
    }
    const jP = new class {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ee, this.intervalMillis = Pe
      }
      getThrottleMetadata(ee) {
        return this.throttleMetadata[ee]
      }
      setThrottleMetadata(ee, Pe) {
        this.throttleMetadata[ee] = Pe
      }
      deleteThrottleMetadata(ee) {
        delete this.throttleMetadata[ee]
      }
    };

    function KP(ee) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ee
      })
    }
    async function zP(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jP,
        Ne = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Me,
        apiKey: qe,
        measurementId: ye
      } = ee.options;
      if (!Me) throw dP.create("no-app-id");
      if (!qe) {
        if (ye) return {
          measurementId: ye,
          appId: Me
        };
        throw dP.create("no-api-key")
      }
      const Ye = Pe.getThrottleMetadata(Me) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        te = new kP;
      return setTimeout((async () => {
        te.abort()
      }), void 0 !== Ne ? Ne : 6e4), WP({
        appId: Me,
        apiKey: qe,
        measurementId: ye
      }, Ye, te, Pe)
    }
    async function WP(ee, Pe, Ne) {
      let {
        throttleEndTimeMillis: Me,
        backoffCount: qe
      } = Pe, Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jP;
      var te;
      const {
        appId: le,
        measurementId: se
      } = ee;
      try {
        await
        function(ee, Pe) {
          return new Promise(((Ne, Me) => {
            const qe = Math.max(Pe - Date.now(), 0),
              ye = setTimeout(Ne, qe);
            ee.addEventListener((() => {
              clearTimeout(ye), Me(dP.create("fetch-throttle", {
                throttleEndTimeMillis: Pe
              }))
            }))
          }))
        }(Ne, Me)
      } catch (Qe) {
        if (se) return HP.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${se} provided in the "measurementId" field in the local Firebase config. [${null===Qe||void 0===Qe?void 0:Qe.message}]`), {
          appId: le,
          measurementId: se
        };
        throw Qe
      }
      try {
        const Pe = await async function(ee) {
          var Pe;
          const {
            appId: Ne,
            apiKey: Me
          } = ee, qe = {
            method: "GET",
            headers: KP(Me)
          }, ye = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Ne), Ye = await fetch(ye, qe);
          if (200 !== Ye.status && 304 !== Ye.status) {
            let ee = "";
            try {
              const Ne = await Ye.json();
              (null === (Pe = Ne.error) || void 0 === Pe ? void 0 : Pe.message) && (ee = Ne.error.message)
            } catch (te) {}
            throw dP.create("config-fetch-failed", {
              httpStatus: Ye.status,
              responseMessage: ee
            })
          }
          return Ye.json()
        }(ee);
        return Ye.deleteThrottleMetadata(le), Pe
      } catch (Qe) {
        const Pe = Qe;
        if (! function(ee) {
            if (!(ee instanceof ye.f) || !ee.customData) return !1;
            const Pe = Number(ee.customData.httpStatus);
            return 429 === Pe || 500 === Pe || 503 === Pe || 504 === Pe
          }(Pe)) {
          if (Ye.deleteThrottleMetadata(le), se) return HP.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${se} provided in the "measurementId" field in the local Firebase config. [${null===Pe||void 0===Pe?void 0:Pe.message}]`), {
            appId: le,
            measurementId: se
          };
          throw Qe
        }
        const Me = 503 === Number(null === (te = null === Pe || void 0 === Pe ? void 0 : Pe.customData) || void 0 === te ? void 0 : te.httpStatus) ? (0, ye.n)(qe, Ye.intervalMillis, 30) : (0, ye.n)(qe, Ye.intervalMillis),
          xe = {
            throttleEndTimeMillis: Date.now() + Me,
            backoffCount: qe + 1
          };
        return Ye.setThrottleMetadata(le, xe), HP.debug(`Calling attemptFetch again in ${Me} millis`), WP(ee, xe, Ne, Ye)
      }
    }
    class kP {
      constructor() {
        this.listeners = []
      }
      addEventListener(ee) {
        this.listeners.push(ee)
      }
      abort() {
        this.listeners.forEach((ee => ee()))
      }
    }
    let DP, JP;

    function vP(ee) {
      JP = ee
    }

    function pP(ee) {
      DP = ee
    }
    async function AP(ee, Pe, Ne, Me, qe, Ye, te) {
      var le;
      const se = zP(ee);
      se.then((Pe => {
        Ne[Pe.measurementId] = Pe.appId, ee.options.measurementId && Pe.measurementId !== ee.options.measurementId && HP.warn(`The measurement ID in the local Firebase config (${ee.options.measurementId}) does not match the measurement ID fetched from the server (${Pe.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ee => HP.error(ee))), Pe.push(se);
      const Qe = async function() {
        if (!(0, ye.Q)()) return HP.warn(dP.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, ye.bb)()
        } catch (ee) {
          return HP.warn(dP.create("indexeddb-unavailable", {
            errorInfo: null === ee || void 0 === ee ? void 0 : ee.toString()
          }).message), !1
        }
        return !0
      }().then((ee => ee ? Me.getId() : void 0)), [xe, Re] = await Promise.all([se, Qe]);
      (function(ee) {
        const Pe = window.document.getElementsByTagName("script");
        for (const Ne of Object.values(Pe))
          if (Ne.src && Ne.src.includes(uP) && Ne.src.includes(ee)) return Ne;
        return null
      })(Ye) || SP(Ye, xe.measurementId), JP && (qe("consent", "default", JP), vP(void 0)), qe("js", new Date);
      const Le = null !== (le = null === te || void 0 === te ? void 0 : te.config) && void 0 !== le ? le : {};
      return Le.origin = "firebase", Le.update = !0, null != Re && (Le.firebase_id = Re), qe("config", xe.measurementId, Le), DP && (qe("set", DP), pP(void 0)), xe.measurementId
    }
    class nP {
      constructor(ee) {
        this.app = ee
      }
      _delete() {
        return delete UP[this.app.options.appId], Promise.resolve()
      }
    }
    let UP = {},
      wP = [];
    const EP = {};
    let TP, oP, gP = "dataLayer",
      GP = "gtag",
      rP = !1;

    function BP(ee) {
      if (rP) throw dP.create("already-initialized");
      ee.dataLayerName && (gP = ee.dataLayerName), ee.gtagName && (GP = ee.gtagName)
    }

    function CP(ee, Pe, Ne) {
      ! function() {
        const ee = [];
        if ((0, ye.I)() && ee.push("This is a browser extension environment."), (0, ye.h)() || ee.push("Cookies are not available."), ee.length > 0) {
          const Pe = ee.map(((ee, Pe) => `(${Pe+1}) ${ee}`)).join(" "),
            Ne = dP.create("invalid-analytics-context", {
              errorInfo: Pe
            });
          HP.warn(Ne.message)
        }
      }();
      const Me = ee.options.appId;
      if (!Me) throw dP.create("no-app-id");
      if (!ee.options.apiKey) {
        if (!ee.options.measurementId) throw dP.create("no-api-key");
        HP.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ee.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != UP[Me]) throw dP.create("already-exists", {
        id: Me
      });
      if (!rP) {
        ! function(ee) {
          let Pe = [];
          Array.isArray(window[ee]) ? Pe = window[ee] : window[ee] = Pe
        }(gP);
        const {
          wrappedGtag: ee,
          gtagCore: Pe
        } = function(ee, Pe, Ne, Me, qe) {
          let ye = function() {
            for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
            window[Me].push(arguments)
          };
          return window[qe] && "function" === typeof window[qe] && (ye = window[qe]), window[qe] = ZP(ye, ee, Pe, Ne), {
            gtagCore: ye,
            wrappedGtag: window[qe]
          }
        }(UP, wP, EP, gP, GP);
        oP = ee, TP = Pe, rP = !0
      }
      UP[Me] = AP(ee, wP, EP, Pe, TP, gP, Ne);
      return new nP(ee)
    }

    function fP() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Me.A)();
      ee = (0, ye.D)(ee);
      const Pe = (0, Me.u)(ee, hP);
      return Pe.isInitialized() ? Pe.getImmediate() : IP(ee)
    }

    function IP(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ne = (0, Me.u)(ee, hP);
      if (Ne.isInitialized()) {
        const ee = Ne.getImmediate();
        if ((0, ye.r)(Pe, Ne.getOptions())) return ee;
        throw dP.create("already-initialized")
      }
      return Ne.initialize({
        options: Pe
      })
    }
    async function iP() {
      if ((0, ye.I)()) return !1;
      if (!(0, ye.h)()) return !1;
      if (!(0, ye.Q)()) return !1;
      try {
        return await (0, ye.bb)()
      } catch (ee) {
        return !1
      }
    }

    function OP(ee, Pe, Ne) {
      ee = (0, ye.D)(ee), async function(ee, Pe, Ne, Me) {
        if (Me && Me.global) return ee("set", {
          screen_name: Ne
        }), Promise.resolve();
        ee("config", await Pe, {
          update: !0,
          screen_name: Ne
        })
      }(oP, UP[ee.app.options.appId], Pe, Ne).catch((ee => HP.error(ee)))
    }
    async function cP(ee) {
      return ee = (0, ye.D)(ee), async function(ee, Pe) {
        const Ne = await Pe;
        return new Promise(((Pe, Me) => {
          ee("get", Ne, "client_id", (ee => {
            ee || Me(dP.create("no-client-id")), Pe(ee)
          }))
        }))
      }(oP, UP[ee.app.options.appId])
    }

    function aP(ee, Pe, Ne) {
      ee = (0, ye.D)(ee), async function(ee, Pe, Ne, Me) {
        if (Me && Me.global) return ee("set", {
          user_id: Ne
        }), Promise.resolve();
        ee("config", await Pe, {
          update: !0,
          user_id: Ne
        })
      }(oP, UP[ee.app.options.appId], Pe, Ne).catch((ee => HP.error(ee)))
    }

    function bP(ee, Pe, Ne) {
      ee = (0, ye.D)(ee), async function(ee, Pe, Ne, Me) {
        if (Me && Me.global) {
          const Pe = {};
          for (const ee of Object.keys(Ne)) Pe[`user_properties.${ee}`] = Ne[ee];
          return ee("set", Pe), Promise.resolve()
        }
        ee("config", await Pe, {
          update: !0,
          user_properties: Ne
        })
      }(oP, UP[ee.app.options.appId], Pe, Ne).catch((ee => HP.error(ee)))
    }

    function eN(ee, Pe) {
      ee = (0, ye.D)(ee), async function(ee, Pe) {
        const Ne = await ee;
        window[`ga-disable-${Ne}`] = !Pe
      }(UP[ee.app.options.appId], Pe).catch((ee => HP.error(ee)))
    }

    function PN(ee) {
      oP ? oP("set", ee) : pP(ee)
    }

    function NN(ee, Pe, Ne, Me) {
      ee = (0, ye.D)(ee), async function(ee, Pe, Ne, Me, qe) {
        if (qe && qe.global) ee("event", Ne, Me);
        else {
          const qe = await Pe;
          ee("event", Ne, Object.assign(Object.assign({}, Me), {
            send_to: qe
          }))
        }
      }(oP, UP[ee.app.options.appId], Pe, Ne, Me).catch((ee => HP.error(ee)))
    }

    function MN(ee) {
      oP ? oP("consent", "update", ee) : vP(ee)
    }
    const qN = "@firebase/analytics",
      yN = "0.10.0";
    (0, Me.v)(new Ye.i(hP, ((ee, Pe) => {
      let {
        options: Ne
      } = Pe;
      return CP(ee.getProvider("app").getImmediate(), ee.getProvider("installations-internal").getImmediate(), Ne)
    }), "PUBLIC")), (0, Me.v)(new Ye.i("analytics-internal", (function(ee) {
      try {
        const Pe = ee.getProvider(hP).getImmediate();
        return {
          logEvent: (ee, Ne, Me) => NN(Pe, ee, Ne, Me)
        }
      } catch (Pe) {
        throw dP.create("interop-component-reg-failed", {
          reason: Pe
        })
      }
    }), "PRIVATE")), (0, Me.F)(qN, yN), (0, Me.F)(qN, yN, "esm2017")
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);