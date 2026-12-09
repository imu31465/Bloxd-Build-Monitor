/*! For license information please see pj3onf.340.e2b4f0aa.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  44970: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      getAnalytics: () => XQ,
      getGoogleAnalyticsClientId: () => uQ,
      initializeAnalytics: () => xQ,
      isSupported: () => EQ,
      logEvent: () => jj,
      setAnalyticsCollectionEnabled: () => ej,
      setConsent: () => lj,
      setCurrentScreen: () => VQ,
      setDefaultEventParameters: () => Qj,
      setUserId: () => ZQ,
      setUserProperties: () => DQ,
      settings: () => kQ
    });
    var le = je(44953),
      Me = je(44967),
      ae = je(44961),
      Re = je(44955);
    let ne, Ye;
    const re = new WeakMap,
      oe = new WeakMap,
      Ke = new WeakMap,
      ie = new WeakMap,
      Ae = new WeakMap;
    let we = {
      get(ee, Qe, je) {
        if (ee instanceof IDBTransaction) {
          if ("done" === Qe) return oe.get(ee);
          if ("objectStoreNames" === Qe) return ee.objectStoreNames || Ke.get(ee);
          if ("store" === Qe) return je.objectStoreNames[1] ? void 0 : je.objectStore(je.objectStoreNames[0])
        }
        return Pe(ee[Qe])
      },
      set: (ee, Qe, je) => (ee[Qe] = je, !0),
      has: (ee, Qe) => ee instanceof IDBTransaction && ("done" === Qe || "store" === Qe) || Qe in ee
    };

    function fe(ee) {
      return ee !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (Ye || (Ye = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(ee) ? function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        return ee.apply(me(this), je), Pe(re.get(this))
      } : function() {
        for (var Qe = arguments.length, je = new Array(Qe), le = 0; le < Qe; le++) je[le] = arguments[le];
        return Pe(ee.apply(me(this), je))
      } : function(Qe) {
        for (var je = arguments.length, le = new Array(je > 1 ? je - 1 : 0), Me = 1; Me < je; Me++) le[Me - 1] = arguments[Me];
        const ae = ee.call(me(this), Qe, ...le);
        return Ke.set(ae, Qe.sort ? Qe.sort() : [Qe]), Pe(ae)
      }
    }

    function Ne(ee) {
      return "function" === typeof ee ? fe(ee) : (ee instanceof IDBTransaction && function(ee) {
        if (oe.has(ee)) return;
        const Qe = new Promise(((Qe, je) => {
          const le = () => {
              ee.removeEventListener("complete", Me), ee.removeEventListener("error", ae), ee.removeEventListener("abort", ae)
            },
            Me = () => {
              Qe(), le()
            },
            ae = () => {
              je(ee.error || new DOMException("AbortError", "AbortError")), le()
            };
          ee.addEventListener("complete", Me), ee.addEventListener("error", ae), ee.addEventListener("abort", ae)
        }));
        oe.set(ee, Qe)
      }(ee), Qe = ee, (ne || (ne = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((ee => Qe instanceof ee)) ? new Proxy(ee, we) : ee);
      var Qe
    }

    function Pe(ee) {
      if (ee instanceof IDBRequest) return function(ee) {
        const Qe = new Promise(((Qe, je) => {
          const le = () => {
              ee.removeEventListener("success", Me), ee.removeEventListener("error", ae)
            },
            Me = () => {
              Qe(Pe(ee.result)), le()
            },
            ae = () => {
              je(ee.error), le()
            };
          ee.addEventListener("success", Me), ee.addEventListener("error", ae)
        }));
        return Qe.then((Qe => {
          Qe instanceof IDBCursor && re.set(Qe, ee)
        })).catch((() => {})), Ae.set(Qe, ee), Qe
      }(ee);
      if (ie.has(ee)) return ie.get(ee);
      const Qe = Ne(ee);
      return Qe !== ee && (ie.set(ee, Qe), Ae.set(Qe, ee)), Qe
    }
    const me = ee => Ae.get(ee);
    const pe = ["get", "getKey", "getAll", "getAllKeys", "count"],
      ce = ["put", "add", "delete", "clear"],
      ve = new Map;

    function Se(ee, Qe) {
      if (!(ee instanceof IDBDatabase) || Qe in ee || "string" !== typeof Qe) return;
      if (ve.get(Qe)) return ve.get(Qe);
      const je = Qe.replace(/FromIndex$/, ""),
        le = Qe !== je,
        Me = ce.includes(je);
      if (!(je in (le ? IDBIndex : IDBObjectStore).prototype) || !Me && !pe.includes(je)) return;
      const ae = async function(ee) {
        const Qe = this.transaction(ee, Me ? "readwrite" : "readonly");
        let ae = Qe.store;
        for (var Re = arguments.length, ne = new Array(Re > 1 ? Re - 1 : 0), Ye = 1; Ye < Re; Ye++) ne[Ye - 1] = arguments[Ye];
        return le && (ae = ae.index(ne.shift())), (await Promise.all([ae[je](...ne), Me && Qe.done]))[0]
      };
      return ve.set(Qe, ae), ae
    }
    we = (ee => ({
      ...ee,
      get: (Qe, je, le) => Se(Qe, je) || ee.get(Qe, je, le),
      has: (Qe, je) => !!Se(Qe, je) || ee.has(Qe, je)
    }))(we);
    const he = "@firebase/installations",
      Ge = "0.6.4",
      Fe = 1e4,
      ge = `w:${Ge}`,
      te = "FIS_v2",
      Be = 36e5,
      ze = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      Le = new ae.d("installations", "Installations", ze);

    function Te(ee) {
      return ee instanceof ae.g && ee.code.includes("request-failed")
    }

    function Ue(ee) {
      let {
        projectId: Qe
      } = ee;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${Qe}/installations`
    }

    function qe(ee) {
      return {
        token: ee.token,
        requestStatus: 2,
        expiresIn: (Qe = ee.expiresIn, Number(Qe.replace("s", "000"))),
        creationTime: Date.now()
      };
      var Qe
    }
    async function Je(ee, Qe) {
      const je = (await Qe.json()).error;
      return Le.create("request-failed", {
        requestName: ee,
        serverCode: je.code,
        serverMessage: je.message,
        serverStatus: je.status
      })
    }

    function We(ee) {
      let {
        apiKey: Qe
      } = ee;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": Qe
      })
    }

    function Ce(ee, Qe) {
      let {
        refreshToken: je
      } = Qe;
      const le = We(ee);
      return le.append("Authorization", function(ee) {
        return `${te} ${ee}`
      }(je)), le
    }
    async function ye(ee) {
      const Qe = await ee();
      return Qe.status >= 500 && Qe.status < 600 ? ee() : Qe
    }

    function Ie(ee) {
      return new Promise((Qe => {
        setTimeout(Qe, ee)
      }))
    }
    const He = /^[cdef][\w-]{21}$/;

    function se() {
      try {
        const ee = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(ee), ee[0] = 112 + ee[0] % 16;
        const Qe = function(ee) {
          const Qe = (je = ee, btoa(String.fromCharCode(...je)).replace(/\+/g, "-").replace(/\//g, "_"));
          var je;
          return Qe.substr(0, 22)
        }(ee);
        return He.test(Qe) ? Qe : ""
      } catch (ee) {
        return ""
      }
    }

    function be(ee) {
      return `${ee.appName}!${ee.appId}`
    }
    const de = new Map;

    function ke(ee, Qe) {
      const je = be(ee);
      Oe(je, Qe),
        function(ee, Qe) {
          const je = xe();
          je && je.postMessage({
            key: ee,
            fid: Qe
          });
          Ee()
        }(je, Qe)
    }

    function Oe(ee, Qe) {
      const je = de.get(ee);
      if (je)
        for (const le of je) le(Qe)
    }
    let Xe = null;

    function xe() {
      return !Xe && "BroadcastChannel" in self && (Xe = new BroadcastChannel("[Firebase] FID Change"), Xe.onmessage = ee => {
        Oe(ee.data.key, ee.data.fid)
      }), Xe
    }

    function Ee() {
      0 === de.size && Xe && (Xe.close(), Xe = null)
    }
    const Ve = "firebase-installations-store";
    let ue = null;

    function Ze() {
      return ue || (ue = function(ee, Qe) {
        let {
          blocked: je,
          upgrade: le,
          blocking: Me,
          terminated: ae
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Re = indexedDB.open(ee, Qe),
          ne = Pe(Re);
        return le && Re.addEventListener("upgradeneeded", (ee => {
          le(Pe(Re.result), ee.oldVersion, ee.newVersion, Pe(Re.transaction))
        })), je && Re.addEventListener("blocked", (() => je())), ne.then((ee => {
          ae && ee.addEventListener("close", (() => ae())), Me && ee.addEventListener("versionchange", (() => Me()))
        })).catch((() => {})), ne
      }("firebase-installations-database", 1, {
        upgrade: (ee, Qe) => {
          if (0 === Qe) ee.createObjectStore(Ve)
        }
      })), ue
    }
    async function De(ee, Qe) {
      const je = be(ee),
        le = (await Ze()).transaction(Ve, "readwrite"),
        Me = le.objectStore(Ve),
        ae = await Me.get(je);
      return await Me.put(Qe, je), await le.done, ae && ae.fid === Qe.fid || ke(ee, Qe.fid), Qe
    }
    async function eQ(ee) {
      const Qe = be(ee),
        je = (await Ze()).transaction(Ve, "readwrite");
      await je.objectStore(Ve).delete(Qe), await je.done
    }
    async function QQ(ee, Qe) {
      const je = be(ee),
        le = (await Ze()).transaction(Ve, "readwrite"),
        Me = le.objectStore(Ve),
        ae = await Me.get(je),
        Re = Qe(ae);
      return void 0 === Re ? await Me.delete(je) : await Me.put(Re, je), await le.done, !Re || ae && ae.fid === Re.fid || ke(ee, Re.fid), Re
    }
    async function jQ(ee) {
      let Qe;
      const je = await QQ(ee.appConfig, (je => {
        const le = function(ee) {
            const Qe = ee || {
              fid: se(),
              registrationStatus: 0
            };
            return aQ(Qe)
          }(je),
          Me = function(ee, Qe) {
            if (0 === Qe.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: Qe,
                  registrationPromise: Promise.reject(Le.create("app-offline"))
                }
              }
              const je = {
                  fid: Qe.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                le = async function(ee, Qe) {
                  try {
                    const je = await async function(ee, Qe) {
                      let {
                        appConfig: je,
                        heartbeatServiceProvider: le
                      } = ee, {
                        fid: Me
                      } = Qe;
                      const ae = Ue(je),
                        Re = We(je),
                        ne = le.getImmediate({
                          optional: !0
                        });
                      if (ne) {
                        const ee = await ne.getHeartbeatsHeader();
                        ee && Re.append("x-firebase-client", ee)
                      }
                      const Ye = {
                          fid: Me,
                          authVersion: te,
                          appId: je.appId,
                          sdkVersion: ge
                        },
                        re = {
                          method: "POST",
                          headers: Re,
                          body: JSON.stringify(Ye)
                        },
                        oe = await ye((() => fetch(ae, re)));
                      if (oe.ok) {
                        const ee = await oe.json();
                        return {
                          fid: ee.fid || Me,
                          registrationStatus: 2,
                          refreshToken: ee.refreshToken,
                          authToken: qe(ee.authToken)
                        }
                      }
                      throw await Je("Create Installation", oe)
                    }(ee, Qe);
                    return De(ee.appConfig, je)
                  } catch (je) {
                    throw Te(je) && 409 === je.customData.serverCode ? await eQ(ee.appConfig) : await De(ee.appConfig, {
                      fid: Qe.fid,
                      registrationStatus: 0
                    }), je
                  }
                }(ee, je);
              return {
                installationEntry: je,
                registrationPromise: le
              }
            }
            return 1 === Qe.registrationStatus ? {
              installationEntry: Qe,
              registrationPromise: lQ(ee)
            } : {
              installationEntry: Qe
            }
          }(ee, le);
        return Qe = Me.registrationPromise, Me.installationEntry
      }));
      return "" === je.fid ? {
        installationEntry: await Qe
      } : {
        installationEntry: je,
        registrationPromise: Qe
      }
    }
    async function lQ(ee) {
      let Qe = await MQ(ee.appConfig);
      for (; 1 === Qe.registrationStatus;) await Ie(100), Qe = await MQ(ee.appConfig);
      if (0 === Qe.registrationStatus) {
        const {
          installationEntry: Qe,
          registrationPromise: je
        } = await jQ(ee);
        return je || Qe
      }
      return Qe
    }

    function MQ(ee) {
      return QQ(ee, (ee => {
        if (!ee) throw Le.create("installation-not-found");
        return aQ(ee)
      }))
    }

    function aQ(ee) {
      return 1 === (Qe = ee).registrationStatus && Qe.registrationTime + Fe < Date.now() ? {
        fid: ee.fid,
        registrationStatus: 0
      } : ee;
      var Qe
    }
    async function RQ(ee, Qe) {
      let {
        appConfig: je,
        heartbeatServiceProvider: le
      } = ee;
      const Me = function(ee, Qe) {
          let {
            fid: je
          } = Qe;
          return `${Ue(ee)}/${je}/authTokens:generate`
        }(je, Qe),
        ae = Ce(je, Qe),
        Re = le.getImmediate({
          optional: !0
        });
      if (Re) {
        const ee = await Re.getHeartbeatsHeader();
        ee && ae.append("x-firebase-client", ee)
      }
      const ne = {
          installation: {
            sdkVersion: ge,
            appId: je.appId
          }
        },
        Ye = {
          method: "POST",
          headers: ae,
          body: JSON.stringify(ne)
        },
        re = await ye((() => fetch(Me, Ye)));
      if (re.ok) {
        return qe(await re.json())
      }
      throw await Je("Generate Auth Token", re)
    }
    async function nQ(ee) {
      let Qe, je = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const le = await QQ(ee.appConfig, (le => {
        if (!rQ(le)) throw Le.create("not-registered");
        const Me = le.authToken;
        if (!je && function(ee) {
            return 2 === ee.requestStatus && ! function(ee) {
              const Qe = Date.now();
              return Qe < ee.creationTime || ee.creationTime + ee.expiresIn < Qe + Be
            }(ee)
          }(Me)) return le;
        if (1 === Me.requestStatus) return Qe = async function(ee, Qe) {
          let je = await YQ(ee.appConfig);
          for (; 1 === je.authToken.requestStatus;) await Ie(100), je = await YQ(ee.appConfig);
          const le = je.authToken;
          return 0 === le.requestStatus ? nQ(ee, Qe) : le
        }(ee, je), le;
        {
          if (!navigator.onLine) throw Le.create("app-offline");
          const je = function(ee) {
            const Qe = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, ee), {
              authToken: Qe
            })
          }(le);
          return Qe = async function(ee, Qe) {
            try {
              const je = await RQ(ee, Qe),
                le = Object.assign(Object.assign({}, Qe), {
                  authToken: je
                });
              return await De(ee.appConfig, le), je
            } catch (je) {
              if (!Te(je) || 401 !== je.customData.serverCode && 404 !== je.customData.serverCode) {
                const je = Object.assign(Object.assign({}, Qe), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await De(ee.appConfig, je)
              } else await eQ(ee.appConfig);
              throw je
            }
          }(ee, je), je
        }
      }));
      return Qe ? await Qe : le.authToken
    }

    function YQ(ee) {
      return QQ(ee, (ee => {
        if (!rQ(ee)) throw Le.create("not-registered");
        const Qe = ee.authToken;
        return 1 === (je = Qe).requestStatus && je.requestTime + Fe < Date.now() ? Object.assign(Object.assign({}, ee), {
          authToken: {
            requestStatus: 0
          }
        }) : ee;
        var je
      }))
    }

    function rQ(ee) {
      return void 0 !== ee && 2 === ee.registrationStatus
    }
    async function oQ(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const je = ee;
      await async function(ee) {
        const {
          registrationPromise: Qe
        } = await jQ(ee);
        Qe && await Qe
      }(je);
      return (await nQ(je, Qe)).token
    }

    function KQ(ee) {
      return Le.create("missing-app-config-values", {
        valueName: ee
      })
    }
    const iQ = "installations",
      AQ = ee => {
        const Qe = ee.getProvider("app").getImmediate(),
          je = function(ee) {
            if (!ee || !ee.options) throw KQ("App Configuration");
            if (!ee.name) throw KQ("App Name");
            const Qe = ["projectId", "apiKey", "appId"];
            for (const je of Qe)
              if (!ee.options[je]) throw KQ(je);
            return {
              appName: ee.name,
              projectId: ee.options.projectId,
              apiKey: ee.options.apiKey,
              appId: ee.options.appId
            }
          }(Qe);
        return {
          app: Qe,
          appConfig: je,
          heartbeatServiceProvider: (0, le.w)(Qe, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      wQ = ee => {
        const Qe = ee.getProvider("app").getImmediate(),
          je = (0, le.w)(Qe, iQ).getImmediate();
        return {
          getId: () => async function(ee) {
            const Qe = ee,
              {
                installationEntry: je,
                registrationPromise: le
              } = await jQ(Qe);
            return le ? le.catch(console.error) : nQ(Qe).catch(console.error), je.fid
          }(je),
          getToken: ee => oQ(je, ee)
        }
      };
    (0, le.A)(new Re.f(iQ, AQ, "PUBLIC")), (0, le.A)(new Re.f("installations-internal", wQ, "PRIVATE")), (0, le.T)(he, Ge), (0, le.T)(he, Ge, "esm2017");
    const fQ = "analytics",
      NQ = "https://www.googletagmanager.com/gtag/js",
      PQ = new Me.f("@firebase/analytics"),
      mQ = {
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
      pQ = new ae.d("analytics", "Analytics", mQ);

    function cQ(ee) {
      if (!ee.startsWith(NQ)) {
        const Qe = pQ.create("invalid-gtag-resource", {
          gtagURL: ee
        });
        return PQ.warn(Qe.message), ""
      }
      return ee
    }

    function vQ(ee) {
      return Promise.all(ee.map((ee => ee.catch((ee => ee)))))
    }

    function SQ(ee, Qe) {
      const je = function(ee, Qe) {
          let je;
          return window.trustedTypes && (je = window.trustedTypes.createPolicy(ee, Qe)), je
        }("firebase-js-sdk-policy", {
          createScriptURL: cQ
        }),
        le = document.createElement("script"),
        Me = `${NQ}?l=${ee}&id=${Qe}`;
      le.src = je ? null === je || void 0 === je ? void 0 : je.createScriptURL(Me) : Me, le.async = !0, document.head.appendChild(le)
    }

    function hQ(ee, Qe, je, le) {
      return async function(Me) {
        try {
          for (var ae = arguments.length, Re = new Array(ae > 1 ? ae - 1 : 0), ne = 1; ne < ae; ne++) Re[ne - 1] = arguments[ne];
          if ("event" === Me) {
            const [le, Me] = Re;
            await async function(ee, Qe, je, le, Me) {
              try {
                let ae = [];
                if (Me && Me.send_to) {
                  let ee = Me.send_to;
                  Array.isArray(ee) || (ee = [ee]);
                  const le = await vQ(je);
                  for (const je of ee) {
                    const ee = le.find((ee => ee.measurementId === je)),
                      Me = ee && Qe[ee.appId];
                    if (!Me) {
                      ae = [];
                      break
                    }
                    ae.push(Me)
                  }
                }
                0 === ae.length && (ae = Object.values(Qe)), await Promise.all(ae), ee("event", le, Me || {})
              } catch (ae) {
                PQ.error(ae)
              }
            }(ee, Qe, je, le, Me)
          } else if ("config" === Me) {
            const [Me, ae] = Re;
            await async function(ee, Qe, je, le, Me, ae) {
              const Re = le[Me];
              try {
                if (Re) await Qe[Re];
                else {
                  const ee = (await vQ(je)).find((ee => ee.measurementId === Me));
                  ee && await Qe[ee.appId]
                }
              } catch (ne) {
                PQ.error(ne)
              }
              ee("config", Me, ae)
            }(ee, Qe, je, le, Me, ae)
          } else if ("consent" === Me) {
            const [Qe] = Re;
            ee("consent", "update", Qe)
          } else if ("get" === Me) {
            const [Qe, je, le] = Re;
            ee("get", Qe, je, le)
          } else if ("set" === Me) {
            const [Qe] = Re;
            ee("set", Qe)
          } else ee(Me, ...Re)
        } catch (Ye) {
          PQ.error(Ye)
        }
      }
    }
    const GQ = new class {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = ee, this.intervalMillis = Qe
      }
      getThrottleMetadata(ee) {
        return this.throttleMetadata[ee]
      }
      setThrottleMetadata(ee, Qe) {
        this.throttleMetadata[ee] = Qe
      }
      deleteThrottleMetadata(ee) {
        delete this.throttleMetadata[ee]
      }
    };

    function FQ(ee) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": ee
      })
    }
    async function gQ(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GQ,
        je = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: le,
        apiKey: Me,
        measurementId: ae
      } = ee.options;
      if (!le) throw pQ.create("no-app-id");
      if (!Me) {
        if (ae) return {
          measurementId: ae,
          appId: le
        };
        throw pQ.create("no-api-key")
      }
      const Re = Qe.getThrottleMetadata(le) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        ne = new BQ;
      return setTimeout((async () => {
        ne.abort()
      }), void 0 !== je ? je : 6e4), tQ({
        appId: le,
        apiKey: Me,
        measurementId: ae
      }, Re, ne, Qe)
    }
    async function tQ(ee, Qe, je) {
      let {
        throttleEndTimeMillis: le,
        backoffCount: Me
      } = Qe, Re = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : GQ;
      var ne;
      const {
        appId: Ye,
        measurementId: re
      } = ee;
      try {
        await
        function(ee, Qe) {
          return new Promise(((je, le) => {
            const Me = Math.max(Qe - Date.now(), 0),
              ae = setTimeout(je, Me);
            ee.addEventListener((() => {
              clearTimeout(ae), le(pQ.create("fetch-throttle", {
                throttleEndTimeMillis: Qe
              }))
            }))
          }))
        }(je, le)
      } catch (oe) {
        if (re) return PQ.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${re} provided in the "measurementId" field in the local Firebase config. [${null===oe||void 0===oe?void 0:oe.message}]`), {
          appId: Ye,
          measurementId: re
        };
        throw oe
      }
      try {
        const Qe = await async function(ee) {
          var Qe;
          const {
            appId: je,
            apiKey: le
          } = ee, Me = {
            method: "GET",
            headers: FQ(le)
          }, ae = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", je), Re = await fetch(ae, Me);
          if (200 !== Re.status && 304 !== Re.status) {
            let ee = "";
            try {
              const je = await Re.json();
              (null === (Qe = je.error) || void 0 === Qe ? void 0 : Qe.message) && (ee = je.error.message)
            } catch (ne) {}
            throw pQ.create("config-fetch-failed", {
              httpStatus: Re.status,
              responseMessage: ee
            })
          }
          return Re.json()
        }(ee);
        return Re.deleteThrottleMetadata(Ye), Qe
      } catch (oe) {
        const Qe = oe;
        if (! function(ee) {
            if (!(ee instanceof ae.g) || !ee.customData) return !1;
            const Qe = Number(ee.customData.httpStatus);
            return 429 === Qe || 500 === Qe || 503 === Qe || 504 === Qe
          }(Qe)) {
          if (Re.deleteThrottleMetadata(Ye), re) return PQ.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${re} provided in the "measurementId" field in the local Firebase config. [${null===Qe||void 0===Qe?void 0:Qe.message}]`), {
            appId: Ye,
            measurementId: re
          };
          throw oe
        }
        const le = 503 === Number(null === (ne = null === Qe || void 0 === Qe ? void 0 : Qe.customData) || void 0 === ne ? void 0 : ne.httpStatus) ? (0, ae.r)(Me, Re.intervalMillis, 30) : (0, ae.r)(Me, Re.intervalMillis),
          Ke = {
            throttleEndTimeMillis: Date.now() + le,
            backoffCount: Me + 1
          };
        return Re.setThrottleMetadata(Ye, Ke), PQ.debug(`Calling attemptFetch again in ${le} millis`), tQ(ee, Ke, je, Re)
      }
    }
    class BQ {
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
    let zQ, LQ;

    function TQ(ee) {
      LQ = ee
    }

    function UQ(ee) {
      zQ = ee
    }
    async function qQ(ee, Qe, je, le, Me, Re, ne) {
      var Ye;
      const re = gQ(ee);
      re.then((Qe => {
        je[Qe.measurementId] = Qe.appId, ee.options.measurementId && Qe.measurementId !== ee.options.measurementId && PQ.warn(`The measurement ID in the local Firebase config (${ee.options.measurementId}) does not match the measurement ID fetched from the server (${Qe.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((ee => PQ.error(ee))), Qe.push(re);
      const oe = async function() {
        if (!(0, ae.O)()) return PQ.warn(pQ.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, ae._)()
        } catch (ee) {
          return PQ.warn(pQ.create("indexeddb-unavailable", {
            errorInfo: null === ee || void 0 === ee ? void 0 : ee.toString()
          }).message), !1
        }
        return !0
      }().then((ee => ee ? le.getId() : void 0)), [Ke, ie] = await Promise.all([re, oe]);
      (function(ee) {
        const Qe = window.document.getElementsByTagName("script");
        for (const je of Object.values(Qe))
          if (je.src && je.src.includes(NQ) && je.src.includes(ee)) return je;
        return null
      })(Re) || SQ(Re, Ke.measurementId), LQ && (Me("consent", "default", LQ), TQ(void 0)), Me("js", new Date);
      const Ae = null !== (Ye = null === ne || void 0 === ne ? void 0 : ne.config) && void 0 !== Ye ? Ye : {};
      return Ae.origin = "firebase", Ae.update = !0, null != ie && (Ae.firebase_id = ie), Me("config", Ke.measurementId, Ae), zQ && (Me("set", zQ), UQ(void 0)), Ke.measurementId
    }
    class JQ {
      constructor(ee) {
        this.app = ee
      }
      _delete() {
        return delete WQ[this.app.options.appId], Promise.resolve()
      }
    }
    let WQ = {},
      CQ = [];
    const yQ = {};
    let IQ, HQ, sQ = "dataLayer",
      bQ = "gtag",
      dQ = !1;

    function kQ(ee) {
      if (dQ) throw pQ.create("already-initialized");
      ee.dataLayerName && (sQ = ee.dataLayerName), ee.gtagName && (bQ = ee.gtagName)
    }

    function OQ(ee, Qe, je) {
      ! function() {
        const ee = [];
        if ((0, ae.H)() && ee.push("This is a browser extension environment."), (0, ae.j)() || ee.push("Cookies are not available."), ee.length > 0) {
          const Qe = ee.map(((ee, Qe) => `(${Qe+1}) ${ee}`)).join(" "),
            je = pQ.create("invalid-analytics-context", {
              errorInfo: Qe
            });
          PQ.warn(je.message)
        }
      }();
      const le = ee.options.appId;
      if (!le) throw pQ.create("no-app-id");
      if (!ee.options.apiKey) {
        if (!ee.options.measurementId) throw pQ.create("no-api-key");
        PQ.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${ee.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != WQ[le]) throw pQ.create("already-exists", {
        id: le
      });
      if (!dQ) {
        ! function(ee) {
          let Qe = [];
          Array.isArray(window[ee]) ? Qe = window[ee] : window[ee] = Qe
        }(sQ);
        const {
          wrappedGtag: ee,
          gtagCore: Qe
        } = function(ee, Qe, je, le, Me) {
          let ae = function() {
            for (var ee = arguments.length, Qe = new Array(ee), je = 0; je < ee; je++) Qe[je] = arguments[je];
            window[le].push(arguments)
          };
          return window[Me] && "function" === typeof window[Me] && (ae = window[Me]), window[Me] = hQ(ae, ee, Qe, je), {
            gtagCore: ae,
            wrappedGtag: window[Me]
          }
        }(WQ, CQ, yQ, sQ, bQ);
        HQ = ee, IQ = Qe, dQ = !0
      }
      WQ[le] = qQ(ee, CQ, yQ, Qe, IQ, sQ, je);
      return new JQ(ee)
    }

    function XQ() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, le.I)();
      ee = (0, ae.D)(ee);
      const Qe = (0, le.w)(ee, fQ);
      return Qe.isInitialized() ? Qe.getImmediate() : xQ(ee)
    }

    function xQ(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const je = (0, le.w)(ee, fQ);
      if (je.isInitialized()) {
        const ee = je.getImmediate();
        if ((0, ae.w)(Qe, je.getOptions())) return ee;
        throw pQ.create("already-initialized")
      }
      return je.initialize({
        options: Qe
      })
    }
    async function EQ() {
      if ((0, ae.H)()) return !1;
      if (!(0, ae.j)()) return !1;
      if (!(0, ae.O)()) return !1;
      try {
        return await (0, ae._)()
      } catch (ee) {
        return !1
      }
    }

    function VQ(ee, Qe, je) {
      ee = (0, ae.D)(ee), async function(ee, Qe, je, le) {
        if (le && le.global) return ee("set", {
          screen_name: je
        }), Promise.resolve();
        ee("config", await Qe, {
          update: !0,
          screen_name: je
        })
      }(HQ, WQ[ee.app.options.appId], Qe, je).catch((ee => PQ.error(ee)))
    }
    async function uQ(ee) {
      return ee = (0, ae.D)(ee), async function(ee, Qe) {
        const je = await Qe;
        return new Promise(((Qe, le) => {
          ee("get", je, "client_id", (ee => {
            ee || le(pQ.create("no-client-id")), Qe(ee)
          }))
        }))
      }(HQ, WQ[ee.app.options.appId])
    }

    function ZQ(ee, Qe, je) {
      ee = (0, ae.D)(ee), async function(ee, Qe, je, le) {
        if (le && le.global) return ee("set", {
          user_id: je
        }), Promise.resolve();
        ee("config", await Qe, {
          update: !0,
          user_id: je
        })
      }(HQ, WQ[ee.app.options.appId], Qe, je).catch((ee => PQ.error(ee)))
    }

    function DQ(ee, Qe, je) {
      ee = (0, ae.D)(ee), async function(ee, Qe, je, le) {
        if (le && le.global) {
          const Qe = {};
          for (const ee of Object.keys(je)) Qe[`user_properties.${ee}`] = je[ee];
          return ee("set", Qe), Promise.resolve()
        }
        ee("config", await Qe, {
          update: !0,
          user_properties: je
        })
      }(HQ, WQ[ee.app.options.appId], Qe, je).catch((ee => PQ.error(ee)))
    }

    function ej(ee, Qe) {
      ee = (0, ae.D)(ee), async function(ee, Qe) {
        const je = await ee;
        window[`ga-disable-${je}`] = !Qe
      }(WQ[ee.app.options.appId], Qe).catch((ee => PQ.error(ee)))
    }

    function Qj(ee) {
      HQ ? HQ("set", ee) : UQ(ee)
    }

    function jj(ee, Qe, je, le) {
      ee = (0, ae.D)(ee), async function(ee, Qe, je, le, Me) {
        if (Me && Me.global) ee("event", je, le);
        else {
          const Me = await Qe;
          ee("event", je, Object.assign(Object.assign({}, le), {
            send_to: Me
          }))
        }
      }(HQ, WQ[ee.app.options.appId], Qe, je, le).catch((ee => PQ.error(ee)))
    }

    function lj(ee) {
      HQ ? HQ("consent", "update", ee) : TQ(ee)
    }
    const Mj = "@firebase/analytics",
      aj = "0.10.0";
    (0, le.A)(new Re.f(fQ, ((ee, Qe) => {
      let {
        options: je
      } = Qe;
      return OQ(ee.getProvider("app").getImmediate(), ee.getProvider("installations-internal").getImmediate(), je)
    }), "PUBLIC")), (0, le.A)(new Re.f("analytics-internal", (function(ee) {
      try {
        const Qe = ee.getProvider(fQ).getImmediate();
        return {
          logEvent: (ee, je, le) => jj(Qe, ee, je, le)
        }
      } catch (Qe) {
        throw pQ.create("interop-component-reg-failed", {
          reason: Qe
        })
      }
    }), "PRIVATE")), (0, le.T)(Mj, aj), (0, le.T)(Mj, aj, "esm2017")
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);