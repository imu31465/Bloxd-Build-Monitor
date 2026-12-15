/*! For license information please see bgtm8b.326.e5bcc63a.chunk.js.LICENSE.txt */
export const id = 326;
export const ids = [326];
export const modules = {
  42766: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      getAnalytics: () => Py,
      getGoogleAnalyticsClientId: () => ey,
      initializeAnalytics: () => ry,
      isSupported: () => Wy,
      logEvent: () => EE,
      setAnalyticsCollectionEnabled: () => OE,
      setConsent: () => kE,
      setCurrentScreen: () => Ay,
      setDefaultEventParameters: () => yE,
      setUserId: () => Sy,
      setUserProperties: () => My,
      settings: () => ay
    });
    var kO = EO(42746),
      LO = EO(42762),
      zO = EO(42759),
      nO = EO(42750);
    let dO, BO;
    const HO = new WeakMap,
      QO = new WeakMap,
      hO = new WeakMap,
      VO = new WeakMap,
      tO = new WeakMap;
    let gO = {
      get(OO, yO, EO) {
        if (OO instanceof IDBTransaction) {
          if ("done" === yO) return QO.get(OO);
          if ("objectStoreNames" === yO) return OO.objectStoreNames || hO.get(OO);
          if ("store" === yO) return EO.objectStoreNames[1] ? void 0 : EO.objectStore(EO.objectStoreNames[0])
        }
        return DO(OO[yO])
      },
      set: (OO, yO, EO) => (OO[yO] = EO, !0),
      has: (OO, yO) => OO instanceof IDBTransaction && ("done" === yO || "store" === yO) || yO in OO
    };

    function wO(OO) {
      return OO !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (BO || (BO = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(OO) ? function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        return OO.apply(UO(this), EO), DO(HO.get(this))
      } : function() {
        for (var yO = arguments.length, EO = new Array(yO), kO = 0; kO < yO; kO++) EO[kO] = arguments[kO];
        return DO(OO.apply(UO(this), EO))
      } : function(yO) {
        for (var EO = arguments.length, kO = new Array(EO > 1 ? EO - 1 : 0), LO = 1; LO < EO; LO++) kO[LO - 1] = arguments[LO];
        const zO = OO.call(UO(this), yO, ...kO);
        return hO.set(zO, yO.sort ? yO.sort() : [yO]), DO(zO)
      }
    }

    function bO(OO) {
      return "function" === typeof OO ? wO(OO) : (OO instanceof IDBTransaction && function(OO) {
        if (QO.has(OO)) return;
        const yO = new Promise(((yO, EO) => {
          const kO = () => {
              OO.removeEventListener("complete", LO), OO.removeEventListener("error", zO), OO.removeEventListener("abort", zO)
            },
            LO = () => {
              yO(), kO()
            },
            zO = () => {
              EO(OO.error || new DOMException("AbortError", "AbortError")), kO()
            };
          OO.addEventListener("complete", LO), OO.addEventListener("error", zO), OO.addEventListener("abort", zO)
        }));
        QO.set(OO, yO)
      }(OO), yO = OO, (dO || (dO = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((OO => yO instanceof OO)) ? new Proxy(OO, gO) : OO);
      var yO
    }

    function DO(OO) {
      if (OO instanceof IDBRequest) return function(OO) {
        const yO = new Promise(((yO, EO) => {
          const kO = () => {
              OO.removeEventListener("success", LO), OO.removeEventListener("error", zO)
            },
            LO = () => {
              yO(DO(OO.result)), kO()
            },
            zO = () => {
              EO(OO.error), kO()
            };
          OO.addEventListener("success", LO), OO.addEventListener("error", zO)
        }));
        return yO.then((yO => {
          yO instanceof IDBCursor && HO.set(yO, OO)
        })).catch((() => {})), tO.set(yO, OO), yO
      }(OO);
      if (VO.has(OO)) return VO.get(OO);
      const yO = bO(OO);
      return yO !== OO && (VO.set(OO, yO), tO.set(yO, OO)), yO
    }
    const UO = OO => tO.get(OO);
    const RO = ["get", "getKey", "getAll", "getAllKeys", "count"],
      KO = ["put", "add", "delete", "clear"],
      cO = new Map;

    function FO(OO, yO) {
      if (!(OO instanceof IDBDatabase) || yO in OO || "string" !== typeof yO) return;
      if (cO.get(yO)) return cO.get(yO);
      const EO = yO.replace(/FromIndex$/, ""),
        kO = yO !== EO,
        LO = KO.includes(EO);
      if (!(EO in (kO ? IDBIndex : IDBObjectStore).prototype) || !LO && !RO.includes(EO)) return;
      const zO = async function(OO) {
        const yO = this.transaction(OO, LO ? "readwrite" : "readonly");
        let zO = yO.store;
        for (var nO = arguments.length, dO = new Array(nO > 1 ? nO - 1 : 0), BO = 1; BO < nO; BO++) dO[BO - 1] = arguments[BO];
        return kO && (zO = zO.index(dO.shift())), (await Promise.all([zO[EO](...dO), LO && yO.done]))[0]
      };
      return cO.set(yO, zO), zO
    }
    gO = (OO => ({
      ...OO,
      get: (yO, EO, kO) => FO(yO, EO) || OO.get(yO, EO, kO),
      has: (yO, EO) => !!FO(yO, EO) || OO.has(yO, EO)
    }))(gO);
    const fO = "@firebase/installations",
      GO = "0.6.4",
      ZO = 1e4,
      vO = `w:${GO}`,
      JO = "FIS_v2",
      pO = 36e5,
      mO = {
        "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
        "not-registered": "Firebase Installation is not registered.",
        "installation-not-found": "Firebase Installation not found.",
        "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
        "app-offline": "Could not process request. Application offline.",
        "delete-pending-registration": "Can't delete installation while there is a pending registration request."
      },
      jO = new zO.g("installations", "Installations", mO);

    function sO(OO) {
      return OO instanceof zO.j && OO.code.includes("request-failed")
    }

    function oO(OO) {
      let {
        projectId: yO
      } = OO;
      return `https://firebaseinstallations.googleapis.com/v1/projects/${yO}/installations`
    }

    function iO(OO) {
      return {
        token: OO.token,
        requestStatus: 2,
        expiresIn: (yO = OO.expiresIn, Number(yO.replace("s", "000"))),
        creationTime: Date.now()
      };
      var yO
    }
    async function lO(OO, yO) {
      const EO = (await yO.json()).error;
      return jO.create("request-failed", {
        requestName: OO,
        serverCode: EO.code,
        serverMessage: EO.message,
        serverStatus: EO.status
      })
    }

    function TO(OO) {
      let {
        apiKey: yO
      } = OO;
      return new Headers({
        "Content-Type": "application/json",
        Accept: "application/json",
        "x-goog-api-key": yO
      })
    }

    function uO(OO, yO) {
      let {
        refreshToken: EO
      } = yO;
      const kO = TO(OO);
      return kO.append("Authorization", function(OO) {
        return `${JO} ${OO}`
      }(EO)), kO
    }
    async function qO(OO) {
      const yO = await OO();
      return yO.status >= 500 && yO.status < 600 ? OO() : yO
    }

    function xO(OO) {
      return new Promise((yO => {
        setTimeout(yO, OO)
      }))
    }
    const NO = /^[cdef][\w-]{21}$/;

    function IO() {
      try {
        const OO = new Uint8Array(17);
        (self.crypto || self.msCrypto).getRandomValues(OO), OO[0] = 112 + OO[0] % 16;
        const yO = function(OO) {
          const yO = (EO = OO, btoa(String.fromCharCode(...EO)).replace(/\+/g, "-").replace(/\//g, "_"));
          var EO;
          return yO.substr(0, 22)
        }(OO);
        return NO.test(yO) ? yO : ""
      } catch (OO) {
        return ""
      }
    }

    function YO(OO) {
      return `${OO.appName}!${OO.appId}`
    }
    const XO = new Map;

    function aO(OO, yO) {
      const EO = YO(OO);
      CO(EO, yO),
        function(OO, yO) {
          const EO = rO();
          EO && EO.postMessage({
            key: OO,
            fid: yO
          });
          WO()
        }(EO, yO)
    }

    function CO(OO, yO) {
      const EO = XO.get(OO);
      if (EO)
        for (const kO of EO) kO(yO)
    }
    let PO = null;

    function rO() {
      return !PO && "BroadcastChannel" in self && (PO = new BroadcastChannel("[Firebase] FID Change"), PO.onmessage = OO => {
        CO(OO.data.key, OO.data.fid)
      }), PO
    }

    function WO() {
      0 === XO.size && PO && (PO.close(), PO = null)
    }
    const AO = "firebase-installations-store";
    let eO = null;

    function SO() {
      return eO || (eO = function(OO, yO) {
        let {
          blocked: EO,
          upgrade: kO,
          blocking: LO,
          terminated: zO
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const nO = indexedDB.open(OO, yO),
          dO = DO(nO);
        return kO && nO.addEventListener("upgradeneeded", (OO => {
          kO(DO(nO.result), OO.oldVersion, OO.newVersion, DO(nO.transaction))
        })), EO && nO.addEventListener("blocked", (() => EO())), dO.then((OO => {
          zO && OO.addEventListener("close", (() => zO())), LO && OO.addEventListener("versionchange", (() => LO()))
        })).catch((() => {})), dO
      }("firebase-installations-database", 1, {
        upgrade: (OO, yO) => {
          if (0 === yO) OO.createObjectStore(AO)
        }
      })), eO
    }
    async function MO(OO, yO) {
      const EO = YO(OO),
        kO = (await SO()).transaction(AO, "readwrite"),
        LO = kO.objectStore(AO),
        zO = await LO.get(EO);
      return await LO.put(yO, EO), await kO.done, zO && zO.fid === yO.fid || aO(OO, yO.fid), yO
    }
    async function Oy(OO) {
      const yO = YO(OO),
        EO = (await SO()).transaction(AO, "readwrite");
      await EO.objectStore(AO).delete(yO), await EO.done
    }
    async function yy(OO, yO) {
      const EO = YO(OO),
        kO = (await SO()).transaction(AO, "readwrite"),
        LO = kO.objectStore(AO),
        zO = await LO.get(EO),
        nO = yO(zO);
      return void 0 === nO ? await LO.delete(EO) : await LO.put(nO, EO), await kO.done, !nO || zO && zO.fid === nO.fid || aO(OO, nO.fid), nO
    }
    async function Ey(OO) {
      let yO;
      const EO = await yy(OO.appConfig, (EO => {
        const kO = function(OO) {
            const yO = OO || {
              fid: IO(),
              registrationStatus: 0
            };
            return zy(yO)
          }(EO),
          LO = function(OO, yO) {
            if (0 === yO.registrationStatus) {
              if (!navigator.onLine) {
                return {
                  installationEntry: yO,
                  registrationPromise: Promise.reject(jO.create("app-offline"))
                }
              }
              const EO = {
                  fid: yO.fid,
                  registrationStatus: 1,
                  registrationTime: Date.now()
                },
                kO = async function(OO, yO) {
                  try {
                    const EO = await async function(OO, yO) {
                      let {
                        appConfig: EO,
                        heartbeatServiceProvider: kO
                      } = OO, {
                        fid: LO
                      } = yO;
                      const zO = oO(EO),
                        nO = TO(EO),
                        dO = kO.getImmediate({
                          optional: !0
                        });
                      if (dO) {
                        const OO = await dO.getHeartbeatsHeader();
                        OO && nO.append("x-firebase-client", OO)
                      }
                      const BO = {
                          fid: LO,
                          authVersion: JO,
                          appId: EO.appId,
                          sdkVersion: vO
                        },
                        HO = {
                          method: "POST",
                          headers: nO,
                          body: JSON.stringify(BO)
                        },
                        QO = await qO((() => fetch(zO, HO)));
                      if (QO.ok) {
                        const OO = await QO.json();
                        return {
                          fid: OO.fid || LO,
                          registrationStatus: 2,
                          refreshToken: OO.refreshToken,
                          authToken: iO(OO.authToken)
                        }
                      }
                      throw await lO("Create Installation", QO)
                    }(OO, yO);
                    return MO(OO.appConfig, EO)
                  } catch (EO) {
                    throw sO(EO) && 409 === EO.customData.serverCode ? await Oy(OO.appConfig) : await MO(OO.appConfig, {
                      fid: yO.fid,
                      registrationStatus: 0
                    }), EO
                  }
                }(OO, EO);
              return {
                installationEntry: EO,
                registrationPromise: kO
              }
            }
            return 1 === yO.registrationStatus ? {
              installationEntry: yO,
              registrationPromise: ky(OO)
            } : {
              installationEntry: yO
            }
          }(OO, kO);
        return yO = LO.registrationPromise, LO.installationEntry
      }));
      return "" === EO.fid ? {
        installationEntry: await yO
      } : {
        installationEntry: EO,
        registrationPromise: yO
      }
    }
    async function ky(OO) {
      let yO = await Ly(OO.appConfig);
      for (; 1 === yO.registrationStatus;) await xO(100), yO = await Ly(OO.appConfig);
      if (0 === yO.registrationStatus) {
        const {
          installationEntry: yO,
          registrationPromise: EO
        } = await Ey(OO);
        return EO || yO
      }
      return yO
    }

    function Ly(OO) {
      return yy(OO, (OO => {
        if (!OO) throw jO.create("installation-not-found");
        return zy(OO)
      }))
    }

    function zy(OO) {
      return 1 === (yO = OO).registrationStatus && yO.registrationTime + ZO < Date.now() ? {
        fid: OO.fid,
        registrationStatus: 0
      } : OO;
      var yO
    }
    async function ny(OO, yO) {
      let {
        appConfig: EO,
        heartbeatServiceProvider: kO
      } = OO;
      const LO = function(OO, yO) {
          let {
            fid: EO
          } = yO;
          return `${oO(OO)}/${EO}/authTokens:generate`
        }(EO, yO),
        zO = uO(EO, yO),
        nO = kO.getImmediate({
          optional: !0
        });
      if (nO) {
        const OO = await nO.getHeartbeatsHeader();
        OO && zO.append("x-firebase-client", OO)
      }
      const dO = {
          installation: {
            sdkVersion: vO,
            appId: EO.appId
          }
        },
        BO = {
          method: "POST",
          headers: zO,
          body: JSON.stringify(dO)
        },
        HO = await qO((() => fetch(LO, BO)));
      if (HO.ok) {
        return iO(await HO.json())
      }
      throw await lO("Generate Auth Token", HO)
    }
    async function dy(OO) {
      let yO, EO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const kO = await yy(OO.appConfig, (kO => {
        if (!Hy(kO)) throw jO.create("not-registered");
        const LO = kO.authToken;
        if (!EO && function(OO) {
            return 2 === OO.requestStatus && ! function(OO) {
              const yO = Date.now();
              return yO < OO.creationTime || OO.creationTime + OO.expiresIn < yO + pO
            }(OO)
          }(LO)) return kO;
        if (1 === LO.requestStatus) return yO = async function(OO, yO) {
          let EO = await By(OO.appConfig);
          for (; 1 === EO.authToken.requestStatus;) await xO(100), EO = await By(OO.appConfig);
          const kO = EO.authToken;
          return 0 === kO.requestStatus ? dy(OO, yO) : kO
        }(OO, EO), kO;
        {
          if (!navigator.onLine) throw jO.create("app-offline");
          const EO = function(OO) {
            const yO = {
              requestStatus: 1,
              requestTime: Date.now()
            };
            return Object.assign(Object.assign({}, OO), {
              authToken: yO
            })
          }(kO);
          return yO = async function(OO, yO) {
            try {
              const EO = await ny(OO, yO),
                kO = Object.assign(Object.assign({}, yO), {
                  authToken: EO
                });
              return await MO(OO.appConfig, kO), EO
            } catch (EO) {
              if (!sO(EO) || 401 !== EO.customData.serverCode && 404 !== EO.customData.serverCode) {
                const EO = Object.assign(Object.assign({}, yO), {
                  authToken: {
                    requestStatus: 0
                  }
                });
                await MO(OO.appConfig, EO)
              } else await Oy(OO.appConfig);
              throw EO
            }
          }(OO, EO), EO
        }
      }));
      return yO ? await yO : kO.authToken
    }

    function By(OO) {
      return yy(OO, (OO => {
        if (!Hy(OO)) throw jO.create("not-registered");
        const yO = OO.authToken;
        return 1 === (EO = yO).requestStatus && EO.requestTime + ZO < Date.now() ? Object.assign(Object.assign({}, OO), {
          authToken: {
            requestStatus: 0
          }
        }) : OO;
        var EO
      }))
    }

    function Hy(OO) {
      return void 0 !== OO && 2 === OO.registrationStatus
    }
    async function Qy(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      const EO = OO;
      await async function(OO) {
        const {
          registrationPromise: yO
        } = await Ey(OO);
        yO && await yO
      }(EO);
      return (await dy(EO, yO)).token
    }

    function hy(OO) {
      return jO.create("missing-app-config-values", {
        valueName: OO
      })
    }
    const Vy = "installations",
      ty = OO => {
        const yO = OO.getProvider("app").getImmediate(),
          EO = function(OO) {
            if (!OO || !OO.options) throw hy("App Configuration");
            if (!OO.name) throw hy("App Name");
            const yO = ["projectId", "apiKey", "appId"];
            for (const EO of yO)
              if (!OO.options[EO]) throw hy(EO);
            return {
              appName: OO.name,
              projectId: OO.options.projectId,
              apiKey: OO.options.apiKey,
              appId: OO.options.appId
            }
          }(yO);
        return {
          app: yO,
          appConfig: EO,
          heartbeatServiceProvider: (0, kO.x)(yO, "heartbeat"),
          _delete: () => Promise.resolve()
        }
      },
      gy = OO => {
        const yO = OO.getProvider("app").getImmediate(),
          EO = (0, kO.x)(yO, Vy).getImmediate();
        return {
          getId: () => async function(OO) {
            const yO = OO,
              {
                installationEntry: EO,
                registrationPromise: kO
              } = await Ey(yO);
            return kO ? kO.catch(console.error) : dy(yO).catch(console.error), EO.fid
          }(EO),
          getToken: OO => Qy(EO, OO)
        }
      };
    (0, kO.B)(new nO.g(Vy, ty, "PUBLIC")), (0, kO.B)(new nO.g("installations-internal", gy, "PRIVATE")), (0, kO.U)(fO, GO), (0, kO.U)(fO, GO, "esm2017");
    const wy = "analytics",
      by = "https://www.googletagmanager.com/gtag/js",
      Dy = new LO.e("@firebase/analytics"),
      Uy = {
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
      Ry = new zO.g("analytics", "Analytics", Uy);

    function Ky(OO) {
      if (!OO.startsWith(by)) {
        const yO = Ry.create("invalid-gtag-resource", {
          gtagURL: OO
        });
        return Dy.warn(yO.message), ""
      }
      return OO
    }

    function cy(OO) {
      return Promise.all(OO.map((OO => OO.catch((OO => OO)))))
    }

    function Fy(OO, yO) {
      const EO = function(OO, yO) {
          let EO;
          return window.trustedTypes && (EO = window.trustedTypes.createPolicy(OO, yO)), EO
        }("firebase-js-sdk-policy", {
          createScriptURL: Ky
        }),
        kO = document.createElement("script"),
        LO = `${by}?l=${OO}&id=${yO}`;
      kO.src = EO ? null === EO || void 0 === EO ? void 0 : EO.createScriptURL(LO) : LO, kO.async = !0, document.head.appendChild(kO)
    }

    function fy(OO, yO, EO, kO) {
      return async function(LO) {
        try {
          for (var zO = arguments.length, nO = new Array(zO > 1 ? zO - 1 : 0), dO = 1; dO < zO; dO++) nO[dO - 1] = arguments[dO];
          if ("event" === LO) {
            const [kO, LO] = nO;
            await async function(OO, yO, EO, kO, LO) {
              try {
                let zO = [];
                if (LO && LO.send_to) {
                  let OO = LO.send_to;
                  Array.isArray(OO) || (OO = [OO]);
                  const kO = await cy(EO);
                  for (const EO of OO) {
                    const OO = kO.find((OO => OO.measurementId === EO)),
                      LO = OO && yO[OO.appId];
                    if (!LO) {
                      zO = [];
                      break
                    }
                    zO.push(LO)
                  }
                }
                0 === zO.length && (zO = Object.values(yO)), await Promise.all(zO), OO("event", kO, LO || {})
              } catch (zO) {
                Dy.error(zO)
              }
            }(OO, yO, EO, kO, LO)
          } else if ("config" === LO) {
            const [LO, zO] = nO;
            await async function(OO, yO, EO, kO, LO, zO) {
              const nO = kO[LO];
              try {
                if (nO) await yO[nO];
                else {
                  const OO = (await cy(EO)).find((OO => OO.measurementId === LO));
                  OO && await yO[OO.appId]
                }
              } catch (dO) {
                Dy.error(dO)
              }
              OO("config", LO, zO)
            }(OO, yO, EO, kO, LO, zO)
          } else if ("consent" === LO) {
            const [yO] = nO;
            OO("consent", "update", yO)
          } else if ("get" === LO) {
            const [yO, EO, kO] = nO;
            OO("get", yO, EO, kO)
          } else if ("set" === LO) {
            const [yO] = nO;
            OO("set", yO)
          } else OO(LO, ...nO)
        } catch (BO) {
          Dy.error(BO)
        }
      }
    }
    const Gy = new class {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.throttleMetadata = OO, this.intervalMillis = yO
      }
      getThrottleMetadata(OO) {
        return this.throttleMetadata[OO]
      }
      setThrottleMetadata(OO, yO) {
        this.throttleMetadata[OO] = yO
      }
      deleteThrottleMetadata(OO) {
        delete this.throttleMetadata[OO]
      }
    };

    function Zy(OO) {
      return new Headers({
        Accept: "application/json",
        "x-goog-api-key": OO
      })
    }
    async function vy(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gy,
        EO = arguments.length > 2 ? arguments[2] : void 0;
      const {
        appId: kO,
        apiKey: LO,
        measurementId: zO
      } = OO.options;
      if (!kO) throw Ry.create("no-app-id");
      if (!LO) {
        if (zO) return {
          measurementId: zO,
          appId: kO
        };
        throw Ry.create("no-api-key")
      }
      const nO = yO.getThrottleMetadata(kO) || {
          backoffCount: 0,
          throttleEndTimeMillis: Date.now()
        },
        dO = new py;
      return setTimeout((async () => {
        dO.abort()
      }), void 0 !== EO ? EO : 6e4), Jy({
        appId: kO,
        apiKey: LO,
        measurementId: zO
      }, nO, dO, yO)
    }
    async function Jy(OO, yO, EO) {
      let {
        throttleEndTimeMillis: kO,
        backoffCount: LO
      } = yO, nO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Gy;
      var dO;
      const {
        appId: BO,
        measurementId: HO
      } = OO;
      try {
        await
        function(OO, yO) {
          return new Promise(((EO, kO) => {
            const LO = Math.max(yO - Date.now(), 0),
              zO = setTimeout(EO, LO);
            OO.addEventListener((() => {
              clearTimeout(zO), kO(Ry.create("fetch-throttle", {
                throttleEndTimeMillis: yO
              }))
            }))
          }))
        }(EO, kO)
      } catch (QO) {
        if (HO) return Dy.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${HO} provided in the "measurementId" field in the local Firebase config. [${null===QO||void 0===QO?void 0:QO.message}]`), {
          appId: BO,
          measurementId: HO
        };
        throw QO
      }
      try {
        const yO = await async function(OO) {
          var yO;
          const {
            appId: EO,
            apiKey: kO
          } = OO, LO = {
            method: "GET",
            headers: Zy(kO)
          }, zO = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", EO), nO = await fetch(zO, LO);
          if (200 !== nO.status && 304 !== nO.status) {
            let OO = "";
            try {
              const EO = await nO.json();
              (null === (yO = EO.error) || void 0 === yO ? void 0 : yO.message) && (OO = EO.error.message)
            } catch (dO) {}
            throw Ry.create("config-fetch-failed", {
              httpStatus: nO.status,
              responseMessage: OO
            })
          }
          return nO.json()
        }(OO);
        return nO.deleteThrottleMetadata(BO), yO
      } catch (QO) {
        const yO = QO;
        if (! function(OO) {
            if (!(OO instanceof zO.j) || !OO.customData) return !1;
            const yO = Number(OO.customData.httpStatus);
            return 429 === yO || 500 === yO || 503 === yO || 504 === yO
          }(yO)) {
          if (nO.deleteThrottleMetadata(BO), HO) return Dy.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${HO} provided in the "measurementId" field in the local Firebase config. [${null===yO||void 0===yO?void 0:yO.message}]`), {
            appId: BO,
            measurementId: HO
          };
          throw QO
        }
        const kO = 503 === Number(null === (dO = null === yO || void 0 === yO ? void 0 : yO.customData) || void 0 === dO ? void 0 : dO.httpStatus) ? (0, zO.u)(LO, nO.intervalMillis, 30) : (0, zO.u)(LO, nO.intervalMillis),
          hO = {
            throttleEndTimeMillis: Date.now() + kO,
            backoffCount: LO + 1
          };
        return nO.setThrottleMetadata(BO, hO), Dy.debug(`Calling attemptFetch again in ${kO} millis`), Jy(OO, hO, EO, nO)
      }
    }
    class py {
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
    let my, jy;

    function sy(OO) {
      jy = OO
    }

    function oy(OO) {
      my = OO
    }
    async function iy(OO, yO, EO, kO, LO, nO, dO) {
      var BO;
      const HO = vy(OO);
      HO.then((yO => {
        EO[yO.measurementId] = yO.appId, OO.options.measurementId && yO.measurementId !== OO.options.measurementId && Dy.warn(`The measurement ID in the local Firebase config (${OO.options.measurementId}) does not match the measurement ID fetched from the server (${yO.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)
      })).catch((OO => Dy.error(OO))), yO.push(HO);
      const QO = async function() {
        if (!(0, zO.W)()) return Dy.warn(Ry.create("indexeddb-unavailable", {
          errorInfo: "IndexedDB is not available in this environment."
        }).message), !1;
        try {
          await (0, zO.jb)()
        } catch (OO) {
          return Dy.warn(Ry.create("indexeddb-unavailable", {
            errorInfo: null === OO || void 0 === OO ? void 0 : OO.toString()
          }).message), !1
        }
        return !0
      }().then((OO => OO ? kO.getId() : void 0)), [hO, VO] = await Promise.all([HO, QO]);
      (function(OO) {
        const yO = window.document.getElementsByTagName("script");
        for (const EO of Object.values(yO))
          if (EO.src && EO.src.includes(by) && EO.src.includes(OO)) return EO;
        return null
      })(nO) || Fy(nO, hO.measurementId), jy && (LO("consent", "default", jy), sy(void 0)), LO("js", new Date);
      const tO = null !== (BO = null === dO || void 0 === dO ? void 0 : dO.config) && void 0 !== BO ? BO : {};
      return tO.origin = "firebase", tO.update = !0, null != VO && (tO.firebase_id = VO), LO("config", hO.measurementId, tO), my && (LO("set", my), oy(void 0)), hO.measurementId
    }
    class ly {
      constructor(OO) {
        this.app = OO
      }
      _delete() {
        return delete Ty[this.app.options.appId], Promise.resolve()
      }
    }
    let Ty = {},
      uy = [];
    const qy = {};
    let xy, Ny, Iy = "dataLayer",
      Yy = "gtag",
      Xy = !1;

    function ay(OO) {
      if (Xy) throw Ry.create("already-initialized");
      OO.dataLayerName && (Iy = OO.dataLayerName), OO.gtagName && (Yy = OO.gtagName)
    }

    function Cy(OO, yO, EO) {
      ! function() {
        const OO = [];
        if ((0, zO.Q)() && OO.push("This is a browser extension environment."), (0, zO.m)() || OO.push("Cookies are not available."), OO.length > 0) {
          const yO = OO.map(((OO, yO) => `(${yO+1}) ${OO}`)).join(" "),
            EO = Ry.create("invalid-analytics-context", {
              errorInfo: yO
            });
          Dy.warn(EO.message)
        }
      }();
      const kO = OO.options.appId;
      if (!kO) throw Ry.create("no-app-id");
      if (!OO.options.apiKey) {
        if (!OO.options.measurementId) throw Ry.create("no-api-key");
        Dy.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${OO.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
      }
      if (null != Ty[kO]) throw Ry.create("already-exists", {
        id: kO
      });
      if (!Xy) {
        ! function(OO) {
          let yO = [];
          Array.isArray(window[OO]) ? yO = window[OO] : window[OO] = yO
        }(Iy);
        const {
          wrappedGtag: OO,
          gtagCore: yO
        } = function(OO, yO, EO, kO, LO) {
          let zO = function() {
            for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
            window[kO].push(arguments)
          };
          return window[LO] && "function" === typeof window[LO] && (zO = window[LO]), window[LO] = fy(zO, OO, yO, EO), {
            gtagCore: zO,
            wrappedGtag: window[LO]
          }
        }(Ty, uy, qy, Iy, Yy);
        Ny = OO, xy = yO, Xy = !0
      }
      Ty[kO] = iy(OO, uy, qy, yO, xy, Iy, EO);
      return new ly(OO)
    }

    function Py() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, kO.N)();
      OO = (0, zO.J)(OO);
      const yO = (0, kO.x)(OO, wy);
      return yO.isInitialized() ? yO.getImmediate() : ry(OO)
    }

    function ry(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const EO = (0, kO.x)(OO, wy);
      if (EO.isInitialized()) {
        const OO = EO.getImmediate();
        if ((0, zO.A)(yO, EO.getOptions())) return OO;
        throw Ry.create("already-initialized")
      }
      return EO.initialize({
        options: yO
      })
    }
    async function Wy() {
      if ((0, zO.Q)()) return !1;
      if (!(0, zO.m)()) return !1;
      if (!(0, zO.W)()) return !1;
      try {
        return await (0, zO.jb)()
      } catch (OO) {
        return !1
      }
    }

    function Ay(OO, yO, EO) {
      OO = (0, zO.J)(OO), async function(OO, yO, EO, kO) {
        if (kO && kO.global) return OO("set", {
          screen_name: EO
        }), Promise.resolve();
        OO("config", await yO, {
          update: !0,
          screen_name: EO
        })
      }(Ny, Ty[OO.app.options.appId], yO, EO).catch((OO => Dy.error(OO)))
    }
    async function ey(OO) {
      return OO = (0, zO.J)(OO), async function(OO, yO) {
        const EO = await yO;
        return new Promise(((yO, kO) => {
          OO("get", EO, "client_id", (OO => {
            OO || kO(Ry.create("no-client-id")), yO(OO)
          }))
        }))
      }(Ny, Ty[OO.app.options.appId])
    }

    function Sy(OO, yO, EO) {
      OO = (0, zO.J)(OO), async function(OO, yO, EO, kO) {
        if (kO && kO.global) return OO("set", {
          user_id: EO
        }), Promise.resolve();
        OO("config", await yO, {
          update: !0,
          user_id: EO
        })
      }(Ny, Ty[OO.app.options.appId], yO, EO).catch((OO => Dy.error(OO)))
    }

    function My(OO, yO, EO) {
      OO = (0, zO.J)(OO), async function(OO, yO, EO, kO) {
        if (kO && kO.global) {
          const yO = {};
          for (const OO of Object.keys(EO)) yO[`user_properties.${OO}`] = EO[OO];
          return OO("set", yO), Promise.resolve()
        }
        OO("config", await yO, {
          update: !0,
          user_properties: EO
        })
      }(Ny, Ty[OO.app.options.appId], yO, EO).catch((OO => Dy.error(OO)))
    }

    function OE(OO, yO) {
      OO = (0, zO.J)(OO), async function(OO, yO) {
        const EO = await OO;
        window[`ga-disable-${EO}`] = !yO
      }(Ty[OO.app.options.appId], yO).catch((OO => Dy.error(OO)))
    }

    function yE(OO) {
      Ny ? Ny("set", OO) : oy(OO)
    }

    function EE(OO, yO, EO, kO) {
      OO = (0, zO.J)(OO), async function(OO, yO, EO, kO, LO) {
        if (LO && LO.global) OO("event", EO, kO);
        else {
          const LO = await yO;
          OO("event", EO, Object.assign(Object.assign({}, kO), {
            send_to: LO
          }))
        }
      }(Ny, Ty[OO.app.options.appId], yO, EO, kO).catch((OO => Dy.error(OO)))
    }

    function kE(OO) {
      Ny ? Ny("consent", "update", OO) : sy(OO)
    }
    const LE = "@firebase/analytics",
      zE = "0.10.0";
    (0, kO.B)(new nO.g(wy, ((OO, yO) => {
      let {
        options: EO
      } = yO;
      return Cy(OO.getProvider("app").getImmediate(), OO.getProvider("installations-internal").getImmediate(), EO)
    }), "PUBLIC")), (0, kO.B)(new nO.g("analytics-internal", (function(OO) {
      try {
        const yO = OO.getProvider(wy).getImmediate();
        return {
          logEvent: (OO, EO, kO) => EE(yO, OO, EO, kO)
        }
      } catch (yO) {
        throw Ry.create("interop-component-reg-failed", {
          reason: yO
        })
      }
    }), "PRIVATE")), (0, kO.U)(LE, zE), (0, kO.U)(LE, zE, "esm2017")
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);