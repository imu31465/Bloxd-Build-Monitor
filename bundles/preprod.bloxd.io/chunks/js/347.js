/*! For license information please see kq0h7.347.eacdcae6.chunk.js.LICENSE.txt */
export const id = 347;
export const ids = [347];
export const modules = {
  43754: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      getAnalytics: () => tD,
      getGoogleAnalyticsClientId: () => bD,
      initializeAnalytics: () => oD,
      isSupported: () => vD,
      logEvent: () => MM,
      setAnalyticsCollectionEnabled: () => OM,
      setConsent: () => TM,
      setCurrentScreen: () => VD,
      setDefaultEventParameters: () => DM,
      setUserId: () => GD,
      setUserProperties: () => nD,
      settings: () => mD
    });
    var TO = MO(43728),
      SO = MO(43748),
      HO = MO(43739),
      IO = MO(43732);
    let uO, kO;
    const aO = new WeakMap,
      QO = new WeakMap,
      LO = new WeakMap,
      gO = new WeakMap,
      zO = new WeakMap;
    let EO = {
      get(OO, DO, MO) {
        if (OO instanceof IDBTransaction) {
          if ("done" === DO) return QO.get(OO);
          if ("objectStoreNames" === DO) return OO.objectStoreNames || LO.get(OO);
          if ("store" === DO) return MO.objectStoreNames[1] ? void 0 : MO.objectStore(MO.objectStoreNames[0])
        }
        return XO(OO[DO])
      },
      set: (OO, DO, MO) => (OO[DO] = MO, !0),
      has: (OO, DO) => OO instanceof IDBTransaction && ("done" === DO || "store" === DO) || DO in OO
    };

    function PO(OO) {
      return OO !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (kO || (kO = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(OO) ? function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        return OO.apply(pO(this), MO), XO(aO.get(this))
      } : function() {
        for (var DO = arguments.length, MO = new Array(DO), TO = 0; TO < DO; TO++) MO[TO] = arguments[TO];
        return XO(OO.apply(pO(this), MO))
      } : function(DO) {
        for (var MO = arguments.length, TO = new Array(MO > 1 ? MO - 1 : 0), SO = 1; SO < MO; SO++) TO[SO - 1] = arguments[SO];
        const HO = OO.call(pO(this), DO, ...TO);
        return LO.set(HO, DO.sort ? DO.sort() : [DO]), XO(HO)
      }
    }

    function xO(OO) {
      return "function" === typeof OO ? PO(OO) : (OO instanceof IDBTransaction && function(OO) {
        if (QO.has(OO)) return;
        const DO = new Promise(((DO, MO) => {
          const TO = () => {
              OO.removeEventListener("complete", SO), OO.removeEventListener("error", HO), OO.removeEventListener("abort", HO)
            },
            SO = () => {
              DO(), TO()
            },
            HO = () => {
              MO(OO.error || new DOMException("AbortError", "AbortError")), TO()
            };
          OO.addEventListener("complete", SO), OO.addEventListener("error", HO), OO.addEventListener("abort", HO)
        }));
        QO.set(OO, DO)
      }(OO), DO = OO, (uO || (uO = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((OO => DO instanceof OO)) ? new Proxy(OO, EO) : OO);
      var DO
    }

    function XO(OO) {
      if (OO instanceof IDBRequest) return function(OO) {
        const DO = new Promise(((DO, MO) => {
          const TO = () => {
              OO.removeEventListener("success", SO), OO.removeEventListener("error", HO)
            },
            SO = () => {
              DO(XO(OO.result)), TO()
            },
            HO = () => {
              MO(OO.error), TO()
            };
          OO.addEventListener("success", SO), OO.addEventListener("error", HO)
        }));
        return DO.then((DO => {
          DO instanceof IDBCursor && aO.set(DO, OO)
        })).catch((() => {})), zO.set(DO, OO), DO
      }(OO);
      if (gO.has(OO)) return gO.get(OO);
      const DO = xO(OO);
      return DO !== OO && (gO.set(OO, DO), zO.set(DO, OO)), DO
    }
    const pO = OO => zO.get(OO);
    const wO = ["get", "getKey", "getAll", "getAllKeys", "count"],
      CO = ["put", "add", "delete", "clear"],
      ZO = new Map;

    function KO(OO, DO) {
      if (!(OO instanceof IDBDatabase) || DO in OO || "string" !== typeof DO) return;
      if (ZO.get(DO)) return ZO.get(DO);
      const MO = DO.replace(/FromIndex$/, ""),
        TO = DO !== MO,
        SO = CO.includes(MO);
      if (!(MO in (TO ? IDBIndex : IDBObjectStore).prototype) || !SO && !wO.includes(MO)) return;
      const HO = async function(OO) {
        const DO = this.transaction(OO, SO ? "readwrite" : "readonly");
        let HO = DO.store;
        for (var IO = arguments.length, uO = new Array(IO > 1 ? IO - 1 : 0), kO = 1; kO < IO; kO++) uO[kO - 1] = arguments[kO];
        return TO && (HO = HO.index(uO.shift())), (await Promise.all([HO[MO](...uO), SO && DO.done]))[0]
      };
      return ZO.set(DO, HO), HO
    }
    EO = (OO => ({
      ...OO,
      get: (DO, MO, TO) => KO(DO, MO) || OO.get(DO, MO, TO),
      has: (DO, MO) => !!KO(DO, MO) || OO.has(DO, MO)
    }))(EO);
    const UO = "@firebase/installations",
      sO = "0.6.4",
      AO = 1e4,
      RO = `w:${sO}`,
      jO = "FIS_v2",
      eO = 36e5,
      yO = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      iO = new HO.c("installations", "Installations", yO);

    function YO(OO) {
      return OO instanceof HO.f && OO.code.includes("request-failed")
    }

    function WO(OO) {
      let {
        projectId: DO
      } = OO;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${DO}/installations`
    }

    function fO(OO) {
      return {
        token: OO.token,
        requestStatus: 2,
        expiresIn: (DO = OO.expiresIn, Number(DO.replace("s", "000"))),
        creationTime: Date.now()
      };
      var DO
    }
    async function NO(OO, DO) {
      const MO = (await DO.json()).error;
      return iO.create("request-failed", {
        requestName: OO,
        serverCode: MO.code,
        serverMessage: MO.message,
        serverStatus: MO.status
      })
    }

    function lO(OO) {
      let {
        apiKey: DO
      } = OO;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": DO
      })
    }

    function dO(OO, DO) {
      let {
        refreshToken: MO
      } = DO;
      const TO = lO(OO);
      return TO.append("Authorization", function(OO) {
        return `${jO} ${OO}`
      }(MO)), TO
    }
    async function qO(OO) {
      const DO = await OO();
      return DO.status >= 500 && DO.status < 600 ? OO() : DO
    }

    function hO(OO) {
      return new Promise((DO => {
        setTimeout(DO, OO)
      }))
    }
    const rO = /^[cdef][\w-]{21}$/;

    function cO() {
      try {
        const OO = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(OO), OO[0] = 112 + OO[0] % 16;
        const DO = function(OO) {
          const DO = (MO = OO, btoa(String.fromCharCode(...MO)).replace(/\+/g, "-").replace(/\//g, "_"));
          var MO;
          return DO.substr(0, 22)
        }(OO);
        return rO.test(DO) ? DO : ""
      } catch (OO) {
        return ""
      }
    }

    function JO(OO) {
      return `${OO.appName}!${OO.appId}`
    }
    const BO = new Map;

    function mO(OO, DO) {
      const MO = JO(OO);
      FO(MO, DO),
        function(OO, DO) {
          const MO = oO();
          MO && MO.postMessage({
            key: OO,
            fid: DO
          });
          vO()
        }(MO, DO)
    }

    function FO(OO, DO) {
      const MO = BO.get(OO);
      if (MO)
        for (const TO of MO) TO(DO)
    }
    let tO = null;

    function oO() {
      return !tO && "BroadcastChannel" in self && (tO = new BroadcastChannel("[Firebase] FID Change"), tO.onmessage = OO => {
        FO(OO.data.key, OO.data.fid)
      }), tO
    }

    function vO() {
      0 === BO.size && tO && (tO.close(), tO = null)
    }
    const VO = "firebase-installations-store";
    let bO = null;

    function GO() {
      return bO || (bO = function(OO, DO) {
        let {
          blocked: MO,
          upgrade: TO,
          blocking: SO,
          terminated: HO
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const IO = indexedDB.open(OO, DO),
          uO = XO(IO);
        return TO && IO.addEventListener("upgradeneeded", (OO => {
          TO(XO(IO.result), OO.oldVersion, OO.newVersion, XO(IO.transaction))
        })), MO && IO.addEventListener("blocked", (() => MO())), uO.then((OO => {
          HO && OO.addEventListener("close", (() => HO())), SO && OO.addEventListener("versionchange", (() => SO()))
        })).catch((() => {})), uO
      }("firebase-installations-database", 1, {
        upgrade: (OO, DO) => {
          if (0 === DO) OO.createObjectStore(VO)
        }
      })), bO
    }
    async function nO(OO, DO) {
      const MO = JO(OO),
        TO = (await GO()).transaction(VO, "readwrite"),
        SO = TO.objectStore(VO),
        HO = await SO.get(MO);
      return await SO.put(DO, MO), await TO.done, HO && HO.fid === DO.fid || mO(OO, DO.fid), DO
    }
    async function OD(OO) {
      const DO = JO(OO),
        MO = (await GO()).transaction(VO, "readwrite");
      await MO.objectStore(VO).delete(DO), await MO.done
    }
    async function DD(OO, DO) {
      const MO = JO(OO),
        TO = (await GO()).transaction(VO, "readwrite"),
        SO = TO.objectStore(VO),
        HO = await SO.get(MO),
        IO = DO(HO);
      return void 0 === IO ? await SO.delete(MO) : await SO.put(IO, MO), await TO.done, !IO || HO && HO.fid === IO.fid || mO(OO, IO.fid), IO
    }
    async function MD(OO) {
      let DO;
      const MO = await DD(OO.appConfig, (MO => {
        const TO = function(OO) {
            const DO = OO || {
              fid: cO(),
              registrationStatus: 0
            };
            return HD(DO)
          }(MO),
          SO = function(OO, DO) {
            if (0 === DO.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: DO,
                  registrationPromise: Promise.reject(iO.create("app-offline"))
                }
              }
              const MO = {
                  fid: DO.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                TO = async function(OO, DO) {
                  try {
                    const MO = await async function(OO, DO) {
                      let {
                        appConfig: MO,
                        heartbeatServiceProvider: TO
                      } = OO, {
                        fid: SO
                      } = DO;
                      const HO = WO(MO),
                        IO = lO(MO),
                        uO = TO.getImmediate({
                          optional: !0
                        });
                      if (uO) {
                        const OO = await uO.getHeartbeatsHeader();
                        OO && IO.append("x-firebase-client", OO)
                      }
                      const kO = {
                          fid: SO,
                          authVersion: jO,
                          appId: MO.appId,
                          sdkVersion: RO
                        },
                        aO = {
                          method: "POST",
                          headers: IO,
                          body: JSON.stringify(kO)
                        },
                        QO = await qO((() => fetch(HO, aO)));
                      if (QO.ok) {
                        const OO = await QO.json();
                        return {
                          fid: OO.fid || SO,
                          registrationStatus: 2,
                          refreshToken: OO.refreshToken,
                          authToken: fO(OO.authToken)
                        }
                      }
                      throw await NO("Create Installation", QO)
                    }(OO, DO);
                    return nO(OO.appConfig, MO)
                  } catch (MO) {
                    throw YO(MO) && 409 === MO.customData.serverCode ? await OD(OO.appConfig) : await nO(OO.appConfig, {
                      fid: DO.fid,
                      registrationStatus: 0
                    }), MO
                  }
                }(OO, MO);
              return {
                installationEntry: MO,
                registrationPromise: TO
              }
            }
            return 1 === DO.registrationStatus ? {
              installationEntry: DO,
              registrationPromise: TD(OO)
            } : {
              installationEntry: DO
            }
          }(OO, TO);
        return DO = SO.registrationPromise, SO.installationEntry
      }));
      return "" === MO.fid ? {
        installationEntry: await DO
      } : {
        installationEntry: MO,
        registrationPromise: DO
      }
    }
    async function TD(OO) {
      let DO = await SD(OO.appConfig);
      for (; 1 === DO.registrationStatus;) await hO(100), DO = await SD(OO.appConfig);
      if (0 === DO.registrationStatus) {
        const {
          installationEntry: DO,
          registrationPromise: MO
        } = await MD(OO);
        return MO || DO
      }
      return DO
    }

    function SD(OO) {
      return DD(OO, (OO => {
        if (!OO) throw iO.create("installation-not-found");
        return HD(OO)
      }))
    }

    function HD(OO) {
      return 1 === (DO = OO).registrationStatus && DO.registrationTime + AO < Date.now() ? {
        fid: OO.fid,
        registrationStatus: 0
      } : OO;
      var DO
    }
    async function ID(OO, DO) {
      let {
        appConfig: MO,
        heartbeatServiceProvider: TO
      } = OO;
      const SO = function(OO, DO) {
          let {
            fid: MO
          } = DO;
          return `${WO(OO)}/${MO}/authTokens:generate`
        }(MO, DO),
        HO = dO(MO, DO),
        IO = TO.getImmediate({
          optional: !0
        });
      if (IO) {
        const OO = await IO.getHeartbeatsHeader();
        OO && HO.append("x-firebase-client", OO)
      }
      const uO = {
          installation: {
            sdkVersion: RO,
            appId: MO.appId
          }
        },
        kO = {
          method: "POST",
          headers: HO,
          body: JSON.stringify(uO)
        },
        aO = await qO((() => fetch(SO, kO)));
      if (aO.ok) {
        return fO(await aO.json())
      }
      throw await NO("Generate Auth Token", aO)
    }
    async function uD(OO) {
      let DO, MO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const TO = await DD(OO.appConfig, (TO => {
        if (!aD(TO)) throw iO.create("not-registered");
        const SO = TO.authToken;
        if (!MO && function(OO) {
            return 2 === OO.requestStatus && ! function(OO) {
              const DO = Date.now();
              return DO < OO.creationTime || OO.creationTime + OO.expiresIn < DO + eO
            }(OO)
          }(SO)) return TO;
        if (1 === SO.requestStatus) return DO = async function(OO, DO) {
          let MO = await kD(OO.appConfig);
          for (; 1 === MO.authToken.requestStatus;) await hO(100), MO = await kD(OO.appConfig);
          const TO = MO.authToken;
          return 0 === TO.requestStatus ? uD(OO, DO) : TO
        }(OO, MO), TO;
        {
          if (!navigator.onLine) throw iO.create("app-offline");
          const MO = function(OO) {
            const DO = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, OO), {
              authToken: DO
            })
          }(TO);
          return DO = async function(OO, DO) {
            try {
              const MO = await ID(OO, DO),
                TO = Object.assign(Object.assign({}, DO), {
                  authToken: MO
                });
              return await nO(OO.appConfig, TO), MO
            } catch (MO) {
              if (!YO(MO) || 401 !== MO.customData.serverCode && 404 !== MO.customData.serverCode) {
                const MO = Object.assign(Object.assign({}, DO), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await nO(OO.appConfig, MO)
              } else await OD(OO.appConfig);
              throw MO
            }
          }(OO, MO), MO
        }
      }));
      return DO ? await DO : TO.authToken
    }

    function kD(OO) {
      return DD(OO, (OO => {
        if (!aD(OO)) throw iO.create("not-registered");
        const DO = OO.authToken;
        return 1 === (MO = DO).requestStatus && MO.requestTime + AO < Date.now() ? Object.assign(Object.assign({}, OO), {
          authToken: {
            requestStatus: 0
          }
        }) : OO;
        var MO
      }))
    }

    function aD(OO) {
      return void 0 !== OO && 2 === OO.registrationStatus
    }
    async function QD(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const MO = OO;
      await async function(OO) {
        const {
          registrationPromise: DO
        } = await MD(OO);
        DO && await DO
      }(MO);
      return (await uD(MO, DO)).token
    }

    function LD(OO) {
      return iO.create("missing-app-config-values", {
        valueName: OO
      })
    }
    const gD = "installations",
      zD = OO => {
        const DO = OO.getProvider("app").getImmediate(),
          MO = function(OO) {
            if (!OO || !OO.options) throw LD("App Configuration");
            if (!OO.name) throw LD("App Name");
            const DO = ["projectId", "apiKey", "appId"];
            for (const MO of DO)
              if (!OO.options[MO]) throw LD(MO);
            return {
              appName: OO.name,
              projectId: OO.options.projectId,
              apiKey: OO.options.apiKey,
              appId: OO.options.appId
            }
          }(DO);
        return {
          app: DO,
          appConfig: MO,
          heartbeatServiceProvider: (0, TO.v)(DO, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      ED = OO => {
        const DO = OO.getProvider("app").getImmediate(),
          MO = (0, TO.v)(DO, gD).getImmediate();
        return {
          getId: () => async function(OO) {
            const DO = OO,
              {
                installationEntry: MO,
                registrationPromise: TO
              } = await MD(DO);
            return TO ? TO.catch(console.error) : uD(DO).catch(console.error), MO.fid
          }(MO),
          getToken: OO => QD(MO, OO)
        }
      };
    (0, TO.z)(new IO.f(gD, zD, "PUBLIC")), (0, TO.z)(new IO.f("installations-internal", ED, "PRIVATE")), (0, TO.O)(UO, sO), (0, TO.O)(UO, sO, "esm2017");
    const PD = "analytics",
      xD = "https://www.googletagmanager.com/gtag/js",
      XD = new SO.i("@firebase/analytics"),
      pD = {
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
      wD = new HO.c("analytics", "Analytics", pD);

    function CD(OO) {
      if (!OO.startsWith(xD)) {
        const DO = wD.create("invalid-gtag-resource", {
          gtagURL: OO
        });
        return XD.warn(DO.message), ""
      }
      return OO
    }

    function ZD(OO) {
      return Promise.all(OO.map((OO => OO.catch((OO => OO)))))
    }

    function KD(OO, DO) {
      const MO = function(OO, DO) {
          let MO;
          return window.trustedTypes && (MO = window.trustedTypes.createPolicy(OO, DO)), MO
        }("firebase-js-sdk-policy", {
          createScriptURL: CD
        }),
        TO = document.createElement("script"),
        SO = `${xD}?l=${OO}&id=${DO}`;
      TO.src = MO ? null === MO || void 0 === MO ? void 0 : MO.createScriptURL(SO) : SO, TO.async = !0, document.head.appendChild(TO)
    }

    function UD(OO, DO, MO, TO) {
      return async function(SO) {
        try {
          for (var HO = arguments.length, IO = new Array(HO > 1 ? HO - 1 : 0), uO = 1; uO < HO; uO++) IO[uO - 1] = arguments[uO];
          if ("event" === SO) {
            const [TO, SO] = IO;
            await async function(OO, DO, MO, TO, SO) {
              try {
                let HO = [];
                if (SO && SO.send_to) {
                  let OO = SO.send_to;
                  Array.isArray(OO) || (OO = [OO]);
                  const TO = await ZD(MO);
                  for (const MO of OO) {
                    const OO = TO.find((OO => OO.measurementId === MO)),
                      SO = OO && DO[OO.appId];
                    if (!SO) {
                      HO = [];
                      break
                    }
                    HO.push(SO)
                  }
                }
                0 === HO.length && (HO = Object.values(DO)), await Promise.all(HO), OO("event", TO, SO || {})
              } catch (HO) {
                XD.error(HO)
              }
            }(OO, DO, MO, TO, SO)
          } else if ("config" === SO) {
            const [SO, HO] = IO;
            await async function(OO, DO, MO, TO, SO, HO) {
              const IO = TO[SO];
              try {
                if (IO) await DO[IO];
                else {
                  const OO = (await ZD(MO)).find((OO => OO.measurementId === SO));
                  OO && await DO[OO.appId]
                }
              } catch (uO) {
                XD.error(uO)
              }
              OO("config", SO, HO)
            }(OO, DO, MO, TO, SO, HO)
          } else if ("consent" === SO) {
            const [DO] = IO;
            OO("consent", "update", DO)
          } else if ("get" === SO) {
            const [DO, MO, TO] = IO;
            OO("get", DO, MO, TO)
          } else if ("set" === SO) {
            const [DO] = IO;
            OO("set", DO)
          } else OO(SO, ...IO)
        } catch (kO) {
          XD.error(kO)
        }
      }
    }
    const sD = new class {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = OO, this.intervalMillis = DO
      }
      getThrottleMetadata(OO) {
        return this.throttleMetadata[OO]
      }
      setThrottleMetadata(OO, DO) {
        this.throttleMetadata[OO] = DO
      }
      deleteThrottleMetadata(OO) {
        delete this.throttleMetadata[OO]
      }
    };

    function AD(OO) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": OO
      })
    }
    async function RD(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD,
        MO = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: TO,
        apiKey: SO,
        measurementId: HO
      } = OO.options;
      if (!TO) throw wD.create("no-app-id");
      if (!SO) {
        if (HO) return {
          measurementId: HO,
          appId: TO
        };
        throw wD.create("no-api-key")
      }
      const IO = DO.getThrottleMetadata(TO) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        uO = new eD;
      return setTimeout((async () => {
        uO.abort()
      }), void 0 !== MO ? MO : 6e4), jD({
        appId: TO,
        apiKey: SO,
        measurementId: HO
      }, IO, uO, DO)
    }
    async function jD(OO, DO, MO) {
      let {
        throttleEndTimeMillis: TO,
        backoffCount: SO
      } = DO, IO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sD;
      var uO;
      const {
        appId: kO,
        measurementId: aO
      } = OO;
      try {
        await
        function(OO, DO) {
          return new Promise(((MO, TO) => {
            const SO = Math.max(DO - Date.now(), 0),
              HO = setTimeout(MO, SO);
            OO.addEventListener((() => {
              clearTimeout(HO), TO(wD.create("fetch-throttle", {
                throttleEndTimeMillis: DO
              }))
            }))
          }))
        }(MO, TO)
      } catch (QO) {
        if (aO) return XD.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${aO} provided in the "measurementId" field in the local Firebase config. [${null===QO||void 0===QO?void 0:QO.message}]`), {
          appId: kO,
          measurementId: aO
        };
        throw QO
      }
      try {
        const DO = await async function(OO) {
          var DO;
          const {
            appId: MO,
            apiKey: TO
          } = OO, SO = {
            method: "GET",
            headers: AD(TO)
          }, HO = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", MO), IO = await fetch(HO, SO);
          if (200 !== IO.status && 304 !== IO.status) {
            let OO = "";
            try {
              const MO = await IO.json();
              (null === (DO = MO.error) || void 0 === DO ? void 0 : DO.message) && (OO = MO.error.message)
            } catch (uO) {}
            throw wD.create("config-fetch-failed", {
              httpStatus: IO.status,
              responseMessage: OO
            })
          }
          return IO.json()
        }(OO);
        return IO.deleteThrottleMetadata(kO), DO
      } catch (QO) {
        const DO = QO;
        if (! function(OO) {
            if (!(OO instanceof HO.f) || !OO.customData) return !1;
            const DO = Number(OO.customData.httpStatus);
            return 429 === DO || 500 === DO || 503 === DO || 504 === DO
          }(DO)) {
          if (IO.deleteThrottleMetadata(kO), aO) return XD.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${aO} provided in the "measurementId" field in the local Firebase config. [${null===DO||void 0===DO?void 0:DO.message}]`), {
            appId: kO,
            measurementId: aO
          };
          throw QO
        }
        const TO = 503 === Number(null === (uO = null === DO || void 0 === DO ? void 0 : DO.customData) || void 0 === uO ? void 0 : uO.httpStatus) ? (0, HO.o)(SO, IO.intervalMillis, 30) : (0, HO.o)(SO, IO.intervalMillis),
          LO = {
            throttleEndTimeMillis: Date.now() + TO,
            backoffCount: SO + 1
          };
        return IO.setThrottleMetadata(kO, LO), XD.debug(`Calling attemptFetch again in ${TO} millis`), jD(OO, LO, MO, IO)
      }
    }
    class eD {
      constructor() {
        this.listeners = []
      }
      addEventListener(OO) {
        this.listeners.push(OO)
      }
      abort() {
        this.listeners.forEach((OO => OO()))
      }
    }
    let yD, iD;

    function YD(OO) {
      iD = OO
    }

    function WD(OO) {
      yD = OO
    }
    async function fD(OO, DO, MO, TO, SO, IO, uO) {
      var kO;
      const aO = RD(OO);
      aO.then((DO => {
        MO[DO.measurementId] = DO.appId, OO.options.measurementId && DO.measurementId !== OO.options.measurementId && XD.warn(`The measurement ID in the local Firebase config (${OO.options.measurementId}) does not match the measurement ID fetched from the server (${DO.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((OO => XD.error(OO))), DO.push(aO);
      const QO = async function() {
        if (!(0, HO.U)()) return XD.warn(wD.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, HO.gb)()
        } catch (OO) {
          return XD.warn(wD.create("indexeddb-unavailable", {
            errorInfo: null === OO || void 0 === OO ? void 0 : OO.toString()
          }).message), !1
        }
        return !0
      }().then((OO => OO ? TO.getId() : void 0)), [LO, gO] = await Promise.all([aO, QO]);
      (function(OO) {
        const DO = window.document.getElementsByTagName("script");
        for (const MO of Object.values(DO))
          if (MO.src && MO.src.includes(xD) && MO.src.includes(OO)) return MO;
        return null
      })(IO) || KD(IO, LO.measurementId), iD && (SO("consent", "default", iD), YD(void 0)), SO("js", new Date);
      const zO = null !== (kO = null === uO || void 0 === uO ? void 0 : uO.config) && void 0 !== kO ? kO : {};
      return zO.origin = "firebase", zO.update = !0, null != gO && (zO.firebase_id = gO), SO("config", LO.measurementId, zO), yD && (SO("set", yD), WD(void 0)), LO.measurementId
    }
    class ND {
      constructor(OO) {
        this.app = OO
      }
      _delete() {
        return delete lD[this.app.options.appId], Promise.resolve()
      }
    }
    let lD = {},
      dD = [];
    const qD = {};
    let hD, rD, cD = "dataLayer",
      JD = "gtag",
      BD = !1;

    function mD(OO) {
      if (BD) throw wD.create("already-initialized");
      OO.dataLayerName && (cD = OO.dataLayerName), OO.gtagName && (JD = OO.gtagName)
    }

    function FD(OO, DO, MO) {
      ! function() {
        const OO = [];
        if ((0, HO.L)() && OO.push("This is a browser extension environment."), (0, HO.h)() || OO.push("Cookies are not available."), OO.length > 0) {
          const DO = OO.map(((OO, DO) => `(${DO+1}) ${OO}`)).join(" "),
            MO = wD.create("invalid-analytics-context", {
              errorInfo: DO
            });
          XD.warn(MO.message)
        }
      }();
      const TO = OO.options.appId;
      if (!TO) throw wD.create("no-app-id");
      if (!OO.options.apiKey) {
        if (!OO.options.measurementId) throw wD.create("no-api-key");
        XD.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${OO.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != lD[TO]) throw wD.create("already-exists", {
        id: TO
      });
      if (!BD) {
        ! function(OO) {
          let DO = [];
          Array.isArray(window[OO]) ? DO = window[OO] : window[OO] = DO
        }(cD);
        const {
          wrappedGtag: OO,
          gtagCore: DO
        } = function(OO, DO, MO, TO, SO) {
          let HO = function() {
            for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
            window[TO].push(arguments)
          };
          return window[SO] && "function" === typeof window[SO] && (HO = window[SO]), window[SO] = UD(HO, OO, DO, MO), {
            gtagCore: HO,
            wrappedGtag: window[SO]
          }
        }(lD, dD, qD, cD, JD);
        rD = OO, hD = DO, BD = !0
      }
      lD[TO] = fD(OO, dD, qD, DO, hD, cD, MO);
      return new ND(OO)
    }

    function tD() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, TO.I)();
      OO = (0, HO.G)(OO);
      const DO = (0, TO.v)(OO, PD);
      return DO.isInitialized() ? DO.getImmediate() : oD(OO)
    }

    function oD(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const MO = (0, TO.v)(OO, PD);
      if (MO.isInitialized()) {
        const OO = MO.getImmediate();
        if ((0, HO.s)(DO, MO.getOptions())) return OO;
        throw wD.create("already-initialized")
      }
      return MO.initialize({
        options: DO
      })
    }
    async function vD() {
      if ((0, HO.L)()) return !1;
      if (!(0, HO.h)()) return !1;
      if (!(0, HO.U)()) return !1;
      try {
        return await (0, HO.gb)()
      } catch (OO) {
        return !1
      }
    }

    function VD(OO, DO, MO) {
      OO = (0, HO.G)(OO), async function(OO, DO, MO, TO) {
        if (TO && TO.global) return OO("set", {
          screen_name: MO
        }), Promise.resolve();
        OO("config", await DO, {
          update: !0,
          screen_name: MO
        })
      }(rD, lD[OO.app.options.appId], DO, MO).catch((OO => XD.error(OO)))
    }
    async function bD(OO) {
      return OO = (0, HO.G)(OO), async function(OO, DO) {
        const MO = await DO;
        return new Promise(((DO, TO) => {
          OO("get", MO, "client_id", (OO => {
            OO || TO(wD.create("no-client-id")), DO(OO)
          }))
        }))
      }(rD, lD[OO.app.options.appId])
    }

    function GD(OO, DO, MO) {
      OO = (0, HO.G)(OO), async function(OO, DO, MO, TO) {
        if (TO && TO.global) return OO("set", {
          user_id: MO
        }), Promise.resolve();
        OO("config", await DO, {
          update: !0,
          user_id: MO
        })
      }(rD, lD[OO.app.options.appId], DO, MO).catch((OO => XD.error(OO)))
    }

    function nD(OO, DO, MO) {
      OO = (0, HO.G)(OO), async function(OO, DO, MO, TO) {
        if (TO && TO.global) {
          const DO = {};
          for (const OO of Object.keys(MO)) DO[`user_properties.${OO}`] = MO[OO];
          return OO("set", DO), Promise.resolve()
        }
        OO("config", await DO, {
          update: !0,
          user_properties: MO
        })
      }(rD, lD[OO.app.options.appId], DO, MO).catch((OO => XD.error(OO)))
    }

    function OM(OO, DO) {
      OO = (0, HO.G)(OO), async function(OO, DO) {
        const MO = await OO;
        window[`ga-disable-${MO}`] = !DO
      }(lD[OO.app.options.appId], DO).catch((OO => XD.error(OO)))
    }

    function DM(OO) {
      rD ? rD("set", OO) : WD(OO)
    }

    function MM(OO, DO, MO, TO) {
      OO = (0, HO.G)(OO), async function(OO, DO, MO, TO, SO) {
        if (SO && SO.global) OO("event", MO, TO);
        else {
          const SO = await DO;
          OO("event", MO, Object.assign(Object.assign({}, TO), {
            send_to: SO
          }))
        }
      }(rD, lD[OO.app.options.appId], DO, MO, TO).catch((OO => XD.error(OO)))
    }

    function TM(OO) {
      rD ? rD("consent", "update", OO) : YD(OO)
    }
    const SM = "@firebase/analytics",
      HM = "0.10.0";
    (0, TO.z)(new IO.f(PD, ((OO, DO) => {
      let {
        options: MO
      } = DO;
      return FD(OO.getProvider("app").getImmediate(), OO.getProvider("installations-internal").getImmediate(), MO)
    }), "PUBLIC")), (0, TO.z)(new IO.f("analytics-internal", (function(OO) {
      try {
        const DO = OO.getProvider(PD).getImmediate();
        return {
          logEvent: (OO, MO, TO) => MM(DO, OO, MO, TO)
        }
      } catch (DO) {
        throw wD.create("interop-component-reg-failed", {
          reason: DO
        })
      }
    }), "PRIVATE")), (0, TO.O)(SM, HM), (0, TO.O)(SM, HM, "esm2017")
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);