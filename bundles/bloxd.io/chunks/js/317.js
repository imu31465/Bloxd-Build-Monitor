/*! For license information please see 1zrnn8.317.2befb0a4.chunk.js.LICENSE.txt */
export const id = 317;
export const ids = [317];
export const modules = {
  43538: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      getAnalytics: () => zM,
      getGoogleAnalyticsClientId: () => sM,
      initializeAnalytics: () => pM,
      isSupported: () => cM,
      logEvent: () => PP,
      setAnalyticsCollectionEnabled: () => eP,
      setConsent: () => BP,
      setCurrentScreen: () => jM,
      setDefaultEventParameters: () => MP,
      setUserId: () => hM,
      setUserProperties: () => tM,
      settings: () => HM
    });
    var Be = Pe(43515),
      fe = Pe(43533),
      Ee = Pe(43528),
      Ne = Pe(43523);
    let Qe, Fe;
    const ge = new WeakMap,
      Ue = new WeakMap,
      Ke = new WeakMap,
      ke = new WeakMap,
      ie = new WeakMap;
    let de = {
      get(ee, Me, Pe) {
        if (ee instanceof IDBTransaction) {
          if ("done" === Me) return Ue.get(ee);
          if ("objectStoreNames" === Me) return ee.objectStoreNames || Ke.get(ee);
          if ("store" === Me) return Pe.objectStoreNames[1] ? void 0 : Pe.objectStore(Pe.objectStoreNames[0])
        }
        return Re(ee[Me])
      },
      set: (ee, Me, Pe) => (ee[Me] = Pe, !0),
      has: (ee, Me) => ee instanceof IDBTransaction && ("done" === Me || "store" === Me) || Me in ee
    };

    function me(ee) {
      return ee !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Fe || (Fe = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ee) ? function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        return ee.apply(ue(this), Pe), Re(ge.get(this))
      } : function() {
        for (var Me = arguments.length, Pe = new Array(Me), Be = 0; Be < Me; Be++) Pe[Be] = arguments[Be];
        return Re(ee.apply(ue(this), Pe))
      } : function(Me) {
        for (var Pe = arguments.length, Be = new Array(Pe > 1 ? Pe - 1 : 0), fe = 1; fe < Pe; fe++) Be[fe - 1] = arguments[fe];
        const Ee = ee.call(ue(this), Me, ...Be);
        return Ke.set(Ee, Me.sort ? Me.sort() : [Me]), Re(Ee)
      }
    }

    function Oe(ee) {
      return "function" === typeof ee ? me(ee) : (ee instanceof IDBTransaction && function(ee) {
        if (Ue.has(ee)) return;
        const Me = new Promise(((Me, Pe) => {
          const Be = () => {
              ee.removeEventListener("complete", fe), ee.removeEventListener("error", Ee), ee.removeEventListener("abort", Ee)
            },
            fe = () => {
              Me(), Be()
            },
            Ee = () => {
              Pe(ee.error || new DOMException("AbortError", "AbortError")), Be()
            };
          ee.addEventListener("complete", fe), ee.addEventListener("error", Ee), ee.addEventListener("abort", Ee)
        }));
        Ue.set(ee, Me)
      }(ee), Me = ee, (Qe || (Qe = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ee => Me instanceof ee)) ? new Proxy(ee, de) : ee);
      var Me
    }

    function Re(ee) {
      if (ee instanceof IDBRequest) return function(ee) {
        const Me = new Promise(((Me, Pe) => {
          const Be = () => {
              ee.removeEventListener("success", fe), ee.removeEventListener("error", Ee)
            },
            fe = () => {
              Me(Re(ee.result)), Be()
            },
            Ee = () => {
              Pe(ee.error), Be()
            };
          ee.addEventListener("success", fe), ee.addEventListener("error", Ee)
        }));
        return Me.then((Me => {
          Me instanceof IDBCursor && ge.set(Me, ee)
        })).catch((() => {})), ie.set(Me, ee), Me
      }(ee);
      if (ke.has(ee)) return ke.get(ee);
      const Me = Oe(ee);
      return Me !== ee && (ke.set(ee, Me), ie.set(Me, ee)), Me
    }
    const ue = ee => ie.get(ee);
    const Ze = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Se = ["put", "add", "delete", "clear"],
      re = new Map;

    function Ie(ee, Me) {
      if (!(ee instanceof IDBDatabase) || Me in ee || "string" !== typeof Me) return;
      if (re.get(Me)) return re.get(Me);
      const Pe = Me.replace(/FromIndex$/, ""),
        Be = Me !== Pe,
        fe = Se.includes(Pe);
      if (!(Pe in (Be ? IDBIndex : IDBObjectStore).prototype) || !fe && !Ze.includes(Pe)) return;
      const Ee = async function(ee) {
        const Me = this.transaction(ee, fe ? "readwrite" : "readonly");
        let Ee = Me.store;
        for (var Ne = arguments.length, Qe = new Array(Ne > 1 ? Ne - 1 : 0), Fe = 1; Fe < Ne; Fe++) Qe[Fe - 1] = arguments[Fe];
        return Be && (Ee = Ee.index(Qe.shift())), (await Promise.all([Ee[Pe](...Qe), fe && Me.done]))[0]
      };
      return re.set(Me, Ee), Ee
    }
    de = (ee => ({
      ...ee,
      get: (Me, Pe, Be) => Ie(Me, Pe) || ee.get(Me, Pe, Be),
      has: (Me, Pe) => !!Ie(Me, Pe) || ee.has(Me, Pe)
    }))(de);
    const De = "@firebase/installations",
      be = "0.6.4",
      ve = 1e4,
      ne = `w:${be}`,
      Ae = "FIS_v2",
      ae = 36e5,
      oe = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      we = new Ee.f("installations", "Installations", oe);

    function Je(ee) {
      return ee instanceof Ee.g && ee.code.includes("request-failed")
    }

    function Xe(ee) {
      let {
        projectId: Me
      } = ee;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Me}/installations`
    }

    function le(ee) {
      return {
        token: ee.token,
        requestStatus: 2,
        expiresIn: (Me = ee.expiresIn, Number(Me.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Me
    }
    async function Ge(ee, Me) {
      const Pe = (await Me.json()).error;
      return we.create("request-failed", {
        requestName: ee,
        serverCode: Pe.code,
        serverMessage: Pe.message,
        serverStatus: Pe.status
      })
    }

    function Ve(ee) {
      let {
        apiKey: Me
      } = ee;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Me
      })
    }

    function ye(ee, Me) {
      let {
        refreshToken: Pe
      } = Me;
      const Be = Ve(ee);
      return Be.append("Authorization", function(ee) {
        return `${Ae} ${ee}`
      }(Pe)), Be
    }
    async function Le(ee) {
      const Me = await ee();
      return Me.status >= 500 && Me.status < 600 ? ee() : Me
    }

    function Ce(ee) {
      return new Promise((Me => {
        setTimeout(Me, ee)
      }))
    }
    const We = /^[cdef][\w-]{21}$/;

    function Ye() {
      try {
        const ee = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ee), ee[0] = 112 + ee[0] % 16;
        const Me = function(ee) {
          const Me = (Pe = ee, btoa(String.fromCharCode(...Pe)).replace(/\+/g, "-").replace(/\//g, "_"));
          var Pe;
          return Me.substr(0, 22)
        }(ee);
        return We.test(Me) ? Me : ""
      } catch (ee) {
        return ""
      }
    }

    function Te(ee) {
      return `${ee.appName}!${ee.appId}`
    }
    const xe = new Map;

    function He(ee, Me) {
      const Pe = Te(ee);
      qe(Pe, Me),
        function(ee, Me) {
          const Pe = pe();
          Pe && Pe.postMessage({
            key: ee,
            fid: Me
          });
          ce()
        }(Pe, Me)
    }

    function qe(ee, Me) {
      const Pe = xe.get(ee);
      if (Pe)
        for (const Be of Pe) Be(Me)
    }
    let ze = null;

    function pe() {
      return !ze && "BroadcastChannel" in self && (ze = new BroadcastChannel("[Firebase] FID Change"), ze.onmessage = ee => {
        qe(ee.data.key, ee.data.fid)
      }), ze
    }

    function ce() {
      0 === xe.size && ze && (ze.close(), ze = null)
    }
    const je = "firebase-installations-store";
    let se = null;

    function he() {
      return se || (se = function(ee, Me) {
        let {
          blocked: Pe,
          upgrade: Be,
          blocking: fe,
          terminated: Ee
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Ne = indexedDB.open(ee, Me),
          Qe = Re(Ne);
        return Be && Ne.addEventListener("upgradeneeded", (ee => {
          Be(Re(Ne.result), ee.oldVersion, ee.newVersion, Re(Ne.transaction))
        })), Pe && Ne.addEventListener("blocked", (() => Pe())), Qe.then((ee => {
          Ee && ee.addEventListener("close", (() => Ee())), fe && ee.addEventListener("versionchange", (() => fe()))
        })).catch((() => {})), Qe
      }("firebase-installations-database", 1, {
        upgrade: (ee, Me) => {
          if (0 === Me) ee.createObjectStore(je)
        }
      })), se
    }
    async function te(ee, Me) {
      const Pe = Te(ee),
        Be = (await he()).transaction(je, "readwrite"),
        fe = Be.objectStore(je),
        Ee = await fe.get(Pe);
      return await fe.put(Me, Pe), await Be.done, Ee && Ee.fid === Me.fid || He(ee, Me.fid), Me
    }
    async function eM(ee) {
      const Me = Te(ee),
        Pe = (await he()).transaction(je, "readwrite");
      await Pe.objectStore(je).delete(Me), await Pe.done
    }
    async function MM(ee, Me) {
      const Pe = Te(ee),
        Be = (await he()).transaction(je, "readwrite"),
        fe = Be.objectStore(je),
        Ee = await fe.get(Pe),
        Ne = Me(Ee);
      return void 0 === Ne ? await fe.delete(Pe) : await fe.put(Ne, Pe), await Be.done, !Ne || Ee && Ee.fid === Ne.fid || He(ee, Ne.fid), Ne
    }
    async function PM(ee) {
      let Me;
      const Pe = await MM(ee.appConfig, (Pe => {
        const Be = function(ee) {
            const Me = ee || {
              fid: Ye(),
              registrationStatus: 0
            };
            return EM(Me)
          }(Pe),
          fe = function(ee, Me) {
            if (0 === Me.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Me,
                  registrationPromise: Promise.reject(we.create("app-offline"))
                }
              }
              const Pe = {
                  fid: Me.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                Be = async function(ee, Me) {
                  try {
                    const Pe = await async function(ee, Me) {
                      let {
                        appConfig: Pe,
                        heartbeatServiceProvider: Be
                      } = ee, {
                        fid: fe
                      } = Me;
                      const Ee = Xe(Pe),
                        Ne = Ve(Pe),
                        Qe = Be.getImmediate({
                          optional: !0
                        });
                      if (Qe) {
                        const ee = await Qe.getHeartbeatsHeader();
                        ee && Ne.append("x-firebase-client", ee)
                      }
                      const Fe = {
                          fid: fe,
                          authVersion: Ae,
                          appId: Pe.appId,
                          sdkVersion: ne
                        },
                        ge = {
                          method: "POST",
                          headers: Ne,
                          body: JSON.stringify(Fe)
                        },
                        Ue = await Le((() => fetch(Ee, ge)));
                      if (Ue.ok) {
                        const ee = await Ue.json();
                        return {
                          fid: ee.fid || fe,
                          registrationStatus: 2,
                          refreshToken: ee.refreshToken,
                          authToken: le(ee.authToken)
                        }
                      }
                      throw await Ge("Create Installation", Ue)
                    }(ee, Me);
                    return te(ee.appConfig, Pe)
                  } catch (Pe) {
                    throw Je(Pe) && 409 === Pe.customData.serverCode ? await eM(ee.appConfig) : await te(ee.appConfig, {
                      fid: Me.fid,
                      registrationStatus: 0
                    }), Pe
                  }
                }(ee, Pe);
              return {
                installationEntry: Pe,
                registrationPromise: Be
              }
            }
            return 1 === Me.registrationStatus ? {
              installationEntry: Me,
              registrationPromise: BM(ee)
            } : {
              installationEntry: Me
            }
          }(ee, Be);
        return Me = fe.registrationPromise, fe.installationEntry
      }));
      return "" === Pe.fid ? {
        installationEntry: await Me
      } : {
        installationEntry: Pe,
        registrationPromise: Me
      }
    }
    async function BM(ee) {
      let Me = await fM(ee.appConfig);
      for (; 1 === Me.registrationStatus;) await Ce(100), Me = await fM(ee.appConfig);
      if (0 === Me.registrationStatus) {
        const {
          installationEntry: Me,
          registrationPromise: Pe
        } = await PM(ee);
        return Pe || Me
      }
      return Me
    }

    function fM(ee) {
      return MM(ee, (ee => {
        if (!ee) throw we.create("installation-not-found");
        return EM(ee)
      }))
    }

    function EM(ee) {
      return 1 === (Me = ee).registrationStatus && Me.registrationTime + ve < Date.now() ? {
        fid: ee.fid,
        registrationStatus: 0
      } : ee;
      var Me
    }
    async function NM(ee, Me) {
      let {
        appConfig: Pe,
        heartbeatServiceProvider: Be
      } = ee;
      const fe = function(ee, Me) {
          let {
            fid: Pe
          } = Me;
          return `${Xe(ee)}/${Pe}/authTokens:generate`
        }(Pe, Me),
        Ee = ye(Pe, Me),
        Ne = Be.getImmediate({
          optional: !0
        });
      if (Ne) {
        const ee = await Ne.getHeartbeatsHeader();
        ee && Ee.append("x-firebase-client", ee)
      }
      const Qe = {
          installation: {
            sdkVersion: ne,
            appId: Pe.appId
          }
        },
        Fe = {
          method: "POST",
          headers: Ee,
          body: JSON.stringify(Qe)
        },
        ge = await Le((() => fetch(fe, Fe)));
      if (ge.ok) {
        return le(await ge.json())
      }
      throw await Ge("Generate Auth Token", ge)
    }
    async function QM(ee) {
      let Me, Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Be = await MM(ee.appConfig, (Be => {
        if (!gM(Be)) throw we.create("not-registered");
        const fe = Be.authToken;
        if (!Pe && function(ee) {
            return 2 === ee.requestStatus && ! function(ee) {
              const Me = Date.now();
              return Me < ee.creationTime || ee.creationTime + ee.expiresIn < Me + ae
            }(ee)
          }(fe)) return Be;
        if (1 === fe.requestStatus) return Me = async function(ee, Me) {
          let Pe = await FM(ee.appConfig);
          for (; 1 === Pe.authToken.requestStatus;) await Ce(100), Pe = await FM(ee.appConfig);
          const Be = Pe.authToken;
          return 0 === Be.requestStatus ? QM(ee, Me) : Be
        }(ee, Pe), Be;
        {
          if (!navigator.onLine) throw we.create("app-offline");
          const Pe = function(ee) {
            const Me = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ee), {
              authToken: Me
            })
          }(Be);
          return Me = async function(ee, Me) {
            try {
              const Pe = await NM(ee, Me),
                Be = Object.assign(Object.assign({}, Me), {
                  authToken: Pe
                });
              return await te(ee.appConfig, Be), Pe
            } catch (Pe) {
              if (!Je(Pe) || 401 !== Pe.customData.serverCode && 404 !== Pe.customData.serverCode) {
                const Pe = Object.assign(Object.assign({}, Me), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await te(ee.appConfig, Pe)
              } else await eM(ee.appConfig);
              throw Pe
            }
          }(ee, Pe), Pe
        }
      }));
      return Me ? await Me : Be.authToken
    }

    function FM(ee) {
      return MM(ee, (ee => {
        if (!gM(ee)) throw we.create("not-registered");
        const Me = ee.authToken;
        return 1 === (Pe = Me).requestStatus && Pe.requestTime + ve < Date.now() ? Object.assign(Object.assign({}, ee), {
          authToken: {
            requestStatus: 0
          }
        }) : ee;
        var Pe
      }))
    }

    function gM(ee) {
      return void 0 !== ee && 2 === ee.registrationStatus
    }
    async function UM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const Pe = ee;
      await async function(ee) {
        const {
          registrationPromise: Me
        } = await PM(ee);
        Me && await Me
      }(Pe);
      return (await QM(Pe, Me)).token
    }

    function KM(ee) {
      return we.create("missing-app-config-values", {
        valueName: ee
      })
    }
    const kM = "installations",
      iM = ee => {
        const Me = ee.getProvider("app").getImmediate(),
          Pe = function(ee) {
            if (!ee || !ee.options) throw KM("App Configuration");
            if (!ee.name) throw KM("App Name");
            const Me = ["projectId", "apiKey", "appId"];
            for (const Pe of Me)
              if (!ee.options[Pe]) throw KM(Pe);
            return {
              appName: ee.name,
              projectId: ee.options.projectId,
              apiKey: ee.options.apiKey,
              appId: ee.options.appId
            }
          }(Me);
        return {
          app: Me,
          appConfig: Pe,
          heartbeatServiceProvider: (0, Be.y)(Me, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      dM = ee => {
        const Me = ee.getProvider("app").getImmediate(),
          Pe = (0, Be.y)(Me, kM).getImmediate();
        return {
          getId: () => async function(ee) {
            const Me = ee,
              {
                installationEntry: Pe,
                registrationPromise: Be
              } = await PM(Me);
            return Be ? Be.catch(console.error) : QM(Me).catch(console.error), Pe.fid
          }(Pe),
          getToken: ee => UM(Pe, ee)
        }
      };
    (0, Be.C)(new Ne.g(kM, iM, "PUBLIC")), (0, Be.C)(new Ne.g("installations-internal", dM, "PRIVATE")), (0, Be.P)(De, be), (0, Be.P)(De, be, "esm2017");
    const mM = "analytics",
      OM = "https://www.googletagmanager.com/gtag/js",
      RM = new fe.f("@firebase/analytics"),
      uM = {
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
      ZM = new Ee.f("analytics", "Analytics", uM);

    function SM(ee) {
      if (!ee.startsWith(OM)) {
        const Me = ZM.create("invalid-gtag-resource", {
          gtagURL: ee
        });
        return RM.warn(Me.message), ""
      }
      return ee
    }

    function rM(ee) {
      return Promise.all(ee.map((ee => ee.catch((ee => ee)))))
    }

    function IM(ee, Me) {
      const Pe = function(ee, Me) {
          let Pe;
          return window.trustedTypes && (Pe = window.trustedTypes.createPolicy(ee, Me)), Pe
        }("firebase-js-sdk-policy", {
          createScriptURL: SM
        }),
        Be = document.createElement("script"),
        fe = `${OM}?l=${ee}&id=${Me}`;
      Be.src = Pe ? null === Pe || void 0 === Pe ? void 0 : Pe.createScriptURL(fe) : fe, Be.async = !0, document.head.appendChild(Be)
    }

    function DM(ee, Me, Pe, Be) {
      return async function(fe) {
        try {
          for (var Ee = arguments.length, Ne = new Array(Ee > 1 ? Ee - 1 : 0), Qe = 1; Qe < Ee; Qe++) Ne[Qe - 1] = arguments[Qe];
          if ("event" === fe) {
            const [Be, fe] = Ne;
            await async function(ee, Me, Pe, Be, fe) {
              try {
                let Ee = [];
                if (fe && fe.send_to) {
                  let ee = fe.send_to;
                  Array.isArray(ee) || (ee = [ee]);
                  const Be = await rM(Pe);
                  for (const Pe of ee) {
                    const ee = Be.find((ee => ee.measurementId === Pe)),
                      fe = ee && Me[ee.appId];
                    if (!fe) {
                      Ee = [];
                      break
                    }
                    Ee.push(fe)
                  }
                }
                0 === Ee.length && (Ee = Object.values(Me)), await Promise.all(Ee), ee("event", Be, fe || {})
              } catch (Ee) {
                RM.error(Ee)
              }
            }(ee, Me, Pe, Be, fe)
          } else if ("config" === fe) {
            const [fe, Ee] = Ne;
            await async function(ee, Me, Pe, Be, fe, Ee) {
              const Ne = Be[fe];
              try {
                if (Ne) await Me[Ne];
                else {
                  const ee = (await rM(Pe)).find((ee => ee.measurementId === fe));
                  ee && await Me[ee.appId]
                }
              } catch (Qe) {
                RM.error(Qe)
              }
              ee("config", fe, Ee)
            }(ee, Me, Pe, Be, fe, Ee)
          } else if ("consent" === fe) {
            const [Me] = Ne;
            ee("consent", "update", Me)
          } else if ("get" === fe) {
            const [Me, Pe, Be] = Ne;
            ee("get", Me, Pe, Be)
          } else if ("set" === fe) {
            const [Me] = Ne;
            ee("set", Me)
          } else ee(fe, ...Ne)
        } catch (Fe) {
          RM.error(Fe)
        }
      }
    }
    const bM = new class {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ee, this.intervalMillis = Me
      }
      getThrottleMetadata(ee) {
        return this.throttleMetadata[ee]
      }
      setThrottleMetadata(ee, Me) {
        this.throttleMetadata[ee] = Me
      }
      deleteThrottleMetadata(ee) {
        delete this.throttleMetadata[ee]
      }
    };

    function vM(ee) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ee
      })
    }
    async function nM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bM,
        Pe = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: Be,
        apiKey: fe,
        measurementId: Ee
      } = ee.options;
      if (!Be) throw ZM.create("no-app-id");
      if (!fe) {
        if (Ee) return {
          measurementId: Ee,
          appId: Be
        };
        throw ZM.create("no-api-key")
      }
      const Ne = Me.getThrottleMetadata(Be) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        Qe = new aM;
      return setTimeout((async () => {
        Qe.abort()
      }), void 0 !== Pe ? Pe : 6e4), AM({
        appId: Be,
        apiKey: fe,
        measurementId: Ee
      }, Ne, Qe, Me)
    }
    async function AM(ee, Me, Pe) {
      let {
        throttleEndTimeMillis: Be,
        backoffCount: fe
      } = Me, Ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bM;
      var Qe;
      const {
        appId: Fe,
        measurementId: ge
      } = ee;
      try {
        await
        function(ee, Me) {
          return new Promise(((Pe, Be) => {
            const fe = Math.max(Me - Date.now(), 0),
              Ee = setTimeout(Pe, fe);
            ee.addEventListener((() => {
              clearTimeout(Ee), Be(ZM.create("fetch-throttle", {
                throttleEndTimeMillis: Me
              }))
            }))
          }))
        }(Pe, Be)
      } catch (Ue) {
        if (ge) return RM.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${ge} provided in the "measurementId" field in the local Firebase config. [${null===Ue||void 0===Ue?void 0:Ue.message}]`), {
          appId: Fe,
          measurementId: ge
        };
        throw Ue
      }
      try {
        const Me = await async function(ee) {
          var Me;
          const {
            appId: Pe,
            apiKey: Be
          } = ee, fe = {
            method: "GET",
            headers: vM(Be)
          }, Ee = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", Pe), Ne = await fetch(Ee, fe);
          if (200 !== Ne.status && 304 !== Ne.status) {
            let ee = "";
            try {
              const Pe = await Ne.json();
              (null === (Me = Pe.error) || void 0 === Me ? void 0 : Me.message) && (ee = Pe.error.message)
            } catch (Qe) {}
            throw ZM.create("config-fetch-failed", {
              httpStatus: Ne.status,
              responseMessage: ee
            })
          }
          return Ne.json()
        }(ee);
        return Ne.deleteThrottleMetadata(Fe), Me
      } catch (Ue) {
        const Me = Ue;
        if (! function(ee) {
            if (!(ee instanceof Ee.g) || !ee.customData) return !1;
            const Me = Number(ee.customData.httpStatus);
            return 429 === Me || 500 === Me || 503 === Me || 504 === Me
          }(Me)) {
          if (Ne.deleteThrottleMetadata(Fe), ge) return RM.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${ge} provided in the "measurementId" field in the local Firebase config. [${null===Me||void 0===Me?void 0:Me.message}]`), {
            appId: Fe,
            measurementId: ge
          };
          throw Ue
        }
        const Be = 503 === Number(null === (Qe = null === Me || void 0 === Me ? void 0 : Me.customData) || void 0 === Qe ? void 0 : Qe.httpStatus) ? (0, Ee.t)(fe, Ne.intervalMillis, 30) : (0, Ee.t)(fe, Ne.intervalMillis),
          Ke = {
            throttleEndTimeMillis: Date.now() + Be,
            backoffCount: fe + 1
          };
        return Ne.setThrottleMetadata(Fe, Ke), RM.debug(`Calling attemptFetch again in ${Be} millis`), AM(ee, Ke, Pe, Ne)
      }
    }
    class aM {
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
    let oM, wM;

    function JM(ee) {
      wM = ee
    }

    function XM(ee) {
      oM = ee
    }
    async function lM(ee, Me, Pe, Be, fe, Ne, Qe) {
      var Fe;
      const ge = nM(ee);
      ge.then((Me => {
        Pe[Me.measurementId] = Me.appId, ee.options.measurementId && Me.measurementId !== ee.options.measurementId && RM.warn(`The measurement ID in the local Firebase config (${ee.options.measurementId}) does not match the measurement ID fetched from the server (${Me.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ee => RM.error(ee))), Me.push(ge);
      const Ue = async function() {
        if (!(0, Ee.S)()) return RM.warn(ZM.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, Ee.$)()
        } catch (ee) {
          return RM.warn(ZM.create("indexeddb-unavailable", {
            errorInfo: null === ee || void 0 === ee ? void 0 : ee.toString()
          }).message), !1
        }
        return !0
      }().then((ee => ee ? Be.getId() : void 0)), [Ke, ke] = await Promise.all([ge, Ue]);
      (function(ee) {
        const Me = window.document.getElementsByTagName("script");
        for (const Pe of Object.values(Me))
          if (Pe.src && Pe.src.includes(OM) && Pe.src.includes(ee)) return Pe;
        return null
      })(Ne) || IM(Ne, Ke.measurementId), wM && (fe("consent", "default", wM), JM(void 0)), fe("js", new Date);
      const ie = null !== (Fe = null === Qe || void 0 === Qe ? void 0 : Qe.config) && void 0 !== Fe ? Fe : {};
      return ie.origin = "firebase", ie.update = !0, null != ke && (ie.firebase_id = ke), fe("config", Ke.measurementId, ie), oM && (fe("set", oM), XM(void 0)), Ke.measurementId
    }
    class GM {
      constructor(ee) {
        this.app = ee
      }
      _delete() {
        return delete VM[this.app.options.appId], Promise.resolve()
      }
    }
    let VM = {},
      yM = [];
    const LM = {};
    let CM, WM, YM = "dataLayer",
      TM = "gtag",
      xM = !1;

    function HM(ee) {
      if (xM) throw ZM.create("already-initialized");
      ee.dataLayerName && (YM = ee.dataLayerName), ee.gtagName && (TM = ee.gtagName)
    }

    function qM(ee, Me, Pe) {
      ! function() {
        const ee = [];
        if ((0, Ee.L)() && ee.push("This is a browser extension environment."), (0, Ee.k)() || ee.push("Cookies are not available."), ee.length > 0) {
          const Me = ee.map(((ee, Me) => `(${Me+1}) ${ee}`)).join(" "),
            Pe = ZM.create("invalid-analytics-context", {
              errorInfo: Me
            });
          RM.warn(Pe.message)
        }
      }();
      const Be = ee.options.appId;
      if (!Be) throw ZM.create("no-app-id");
      if (!ee.options.apiKey) {
        if (!ee.options.measurementId) throw ZM.create("no-api-key");
        RM.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ee.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != VM[Be]) throw ZM.create("already-exists", {
        id: Be
      });
      if (!xM) {
        ! function(ee) {
          let Me = [];
          Array.isArray(window[ee]) ? Me = window[ee] : window[ee] = Me
        }(YM);
        const {
          wrappedGtag: ee,
          gtagCore: Me
        } = function(ee, Me, Pe, Be, fe) {
          let Ee = function() {
            for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
            window[Be].push(arguments)
          };
          return window[fe] && "function" === typeof window[fe] && (Ee = window[fe]), window[fe] = DM(Ee, ee, Me, Pe), {
            gtagCore: Ee,
            wrappedGtag: window[fe]
          }
        }(VM, yM, LM, YM, TM);
        WM = ee, CM = Me, xM = !0
      }
      VM[Be] = lM(ee, yM, LM, Me, CM, YM, Pe);
      return new GM(ee)
    }

    function zM() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Be.H)();
      ee = (0, Ee.I)(ee);
      const Me = (0, Be.y)(ee, mM);
      return Me.isInitialized() ? Me.getImmediate() : pM(ee)
    }

    function pM(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Pe = (0, Be.y)(ee, mM);
      if (Pe.isInitialized()) {
        const ee = Pe.getImmediate();
        if ((0, Ee.x)(Me, Pe.getOptions())) return ee;
        throw ZM.create("already-initialized")
      }
      return Pe.initialize({
        options: Me
      })
    }
    async function cM() {
      if ((0, Ee.L)()) return !1;
      if (!(0, Ee.k)()) return !1;
      if (!(0, Ee.S)()) return !1;
      try {
        return await (0, Ee.$)()
      } catch (ee) {
        return !1
      }
    }

    function jM(ee, Me, Pe) {
      ee = (0, Ee.I)(ee), async function(ee, Me, Pe, Be) {
        if (Be && Be.global) return ee("set", {
          screen_name: Pe
        }), Promise.resolve();
        ee("config", await Me, {
          update: !0,
          screen_name: Pe
        })
      }(WM, VM[ee.app.options.appId], Me, Pe).catch((ee => RM.error(ee)))
    }
    async function sM(ee) {
      return ee = (0, Ee.I)(ee), async function(ee, Me) {
        const Pe = await Me;
        return new Promise(((Me, Be) => {
          ee("get", Pe, "client_id", (ee => {
            ee || Be(ZM.create("no-client-id")), Me(ee)
          }))
        }))
      }(WM, VM[ee.app.options.appId])
    }

    function hM(ee, Me, Pe) {
      ee = (0, Ee.I)(ee), async function(ee, Me, Pe, Be) {
        if (Be && Be.global) return ee("set", {
          user_id: Pe
        }), Promise.resolve();
        ee("config", await Me, {
          update: !0,
          user_id: Pe
        })
      }(WM, VM[ee.app.options.appId], Me, Pe).catch((ee => RM.error(ee)))
    }

    function tM(ee, Me, Pe) {
      ee = (0, Ee.I)(ee), async function(ee, Me, Pe, Be) {
        if (Be && Be.global) {
          const Me = {};
          for (const ee of Object.keys(Pe)) Me[`user_properties.${ee}`] = Pe[ee];
          return ee("set", Me), Promise.resolve()
        }
        ee("config", await Me, {
          update: !0,
          user_properties: Pe
        })
      }(WM, VM[ee.app.options.appId], Me, Pe).catch((ee => RM.error(ee)))
    }

    function eP(ee, Me) {
      ee = (0, Ee.I)(ee), async function(ee, Me) {
        const Pe = await ee;
        window[`ga-disable-${Pe}`] = !Me
      }(VM[ee.app.options.appId], Me).catch((ee => RM.error(ee)))
    }

    function MP(ee) {
      WM ? WM("set", ee) : XM(ee)
    }

    function PP(ee, Me, Pe, Be) {
      ee = (0, Ee.I)(ee), async function(ee, Me, Pe, Be, fe) {
        if (fe && fe.global) ee("event", Pe, Be);
        else {
          const fe = await Me;
          ee("event", Pe, Object.assign(Object.assign({}, Be), {
            send_to: fe
          }))
        }
      }(WM, VM[ee.app.options.appId], Me, Pe, Be).catch((ee => RM.error(ee)))
    }

    function BP(ee) {
      WM ? WM("consent", "update", ee) : JM(ee)
    }
    const fP = "@firebase/analytics",
      EP = "0.10.0";
    (0, Be.C)(new Ne.g(mM, ((ee, Me) => {
      let {
        options: Pe
      } = Me;
      return qM(ee.getProvider("app").getImmediate(), ee.getProvider("installations-internal").getImmediate(), Pe)
    }), "PUBLIC")), (0, Be.C)(new Ne.g("analytics-internal", (function(ee) {
      try {
        const Me = ee.getProvider(mM).getImmediate();
        return {
          logEvent: (ee, Pe, Be) => PP(Me, ee, Pe, Be)
        }
      } catch (Me) {
        throw ZM.create("interop-component-reg-failed", {
          reason: Me
        })
      }
    }), "PRIVATE")), (0, Be.P)(fP, EP), (0, Be.P)(fP, EP, "esm2017")
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);